import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-hse-algerie-2027-application-qhse-risques-rondes-presqu-accidents-epi-plan-d-actions.mjs';

const SLUG = 'logiciel-hse-algerie-2027-application-qhse-risques-rondes-presqu-accidents-epi-plan-d-actions';
const FIGURES = ['mois', 'actions', 'risque', 'ronde', 'carte'];
const DATE = '2026-12-23';
const I = (x) => '\u2066' + x + '\u2069';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listTop: '/top-entreprises-informatiques-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listAuto: '/automatisme-industriel-algerie/',
  listAcces: '/pointeuse-controle-acces-algerie/',
  qualite: '/blog/logiciel-gestion-de-la-qualite-algerie-2027-non-conformites-actions-correctives-jamais-closes-le-meme-defaut-revient-documents-audits-internes/',
  btp: '/blog/logiciel-entreprise-batiment-btp-algerie-2027-devis-metre-suivi-de-chantier-situations-de-travaux-achats-pointage-marge-par-chantier/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  acces: '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  donnees: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'HSE et QHSE · Signalement d’un danger, presqu’accidents, plan d’actions, registre des risques, rondes d’inspection, équipements de protection, permis et briefings, visiteurs et sous-traitants, fiche d’accident, environnement, capteurs, terrain sans réseau, alertes, tableau de bord · Algérie · 2027',
    title: 'Logiciel HSE en Algérie (2027) : signalements, risques, rondes, EPI, presqu’accidents et plan d’actions, et comment il est construit',
    dek: 'Logiciel HSE : on le cherche souvent le jour où le même endroit dangereux a été signalé trois fois par message vocal et où personne ne l’a pris en charge. Les presqu’accidents se racontent à la machine à café et ne s’écrivent jamais. La ronde est une feuille remplie au bureau. On distribue des casques sans savoir qui a quoi. Les actions décidées après un accident dorment dans une présentation. Le rapport du mois éloigne le responsable HSE du terrain. Cette page explique, écran par écran, comment un outil de santé, de sécurité et d’environnement se construit autour d’équipes réelles : plusieurs sites, des gants, un réseau faible, deux langues et des sous-traitants.',
    publishedAt: 'Décembre 2026', readTime: '22 min de lecture', author: 'Symloop', about: ['Logiciel HSE', 'Application HSE', 'Logiciel QHSE', 'Logiciel gestion HSE', 'Logiciel gestion des risques', 'Logiciel plan d’action', 'Logiciel accident de travail', 'Presqu’accidents', 'Rondes d’inspection', 'Équipements de protection individuelle'],
    intro: [
      `**Un logiciel HSE est l’endroit unique où un danger vu sur le terrain devient une action avec un nom, une date, une preuve et une vérification, et où l’entreprise garde la trace de ses risques, de ses rondes, de ses équipements et de ses accidents.** HSE veut dire hygiène ou santé, sécurité et environnement ; QHSE y ajoute la qualité.`,
      `Cette page s’adresse au responsable HSE et au directeur d’une usine, d’une entreprise de travaux, d’une base logistique ou d’une société d’énergie ou de services en Algérie. Vous avez peut-être cherché « application HSE », « logiciel gestion HSE », « logiciel gestion des risques », « logiciel plan d’action » ou « logiciel accident de travail ». Ce sont les pièces d’un même outil.`,
      `**Ce que cette page ne fait pas.** Elle n’explique ni la loi, ni les déclarations, ni la conduite médicale : ces sujets reviennent au responsable HSE de l’entreprise, à son médecin et à son conseil. Elle ne donne aucun prix. L’atelier, les personnes et les nombres qui suivent sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Une flaque d’huile, trois messages, et personne', body: [
        `Un lundi, dans un atelier construit pour l’exemple, un opérateur voit de l’huile au sol près du compresseur. Il envoie un message vocal au chef d’équipe. Suivons cette flaque : elle montre où l’information se perd.`,
      ], preOrdered: [
        `**Le lundi,** le chef d’équipe écoute le message entre deux appels. Il pense que la maintenance est au courant.`,
        `**Le mardi,** quelqu’un met du sable. La flaque ne se voit plus. La fuite est toujours là.`,
        `**Le jeudi,** un deuxième message, d’une autre personne, dans un autre groupe. Un magasinier glisse, se rattrape, en rit à la pause. Rien n’est écrit.`,
        `**Le vendredi,** la feuille de ronde dit « sol propre ». Elle a été remplie au bureau.`,
        `**Le lundi suivant,** un troisième message. Chacun croyait qu’un autre s’en occupait, et chacun le croyait de bonne foi.`,
      ], after: [
        `Personne n’a menti, et presque tout le monde a fait un geste. Il manquait un seul objet : une fiche commune, ouverte tant que le danger existe. Vos trous ressemblent sans doute à ceux-là : des casques donnés sans trace, une équipe sous-traitante entrée sans consigne écrite, des actions d’après-accident restées dans une présentation, deux jours de copier-coller avant chaque rapport.`,
      ] },
      { heading: 'Ce que tient un logiciel HSE, et ce qu’il ne fait pas', body: [
        `En une phrase : **il tient ce qui a été vu, ce qui a été décidé, qui le fait, et ce qui a été vérifié.** Dans le détail, un logiciel de gestion HSE relie sept objets.`,
      ], list: [
        `**Le signalement :** un danger, un presqu’accident, une idée, avec un lieu et une photo.`,
        `**L’action :** ce qui est décidé, par qui, pour quand, avec quelle preuve.`,
        `**Le risque :** pour chaque poste et chaque tâche, ce qui peut arriver et ce qui est en place.`,
        `**La ronde :** les points à regarder, zone par zone, et ce qui a été trouvé.`,
        `**La personne :** ses équipements, ses briefings, ses habilitations internes ; jamais son dossier médical.`,
        `**L’événement :** l’accident ou l’incident, ses faits, ses causes, les actions qui en sortent.`,
        `**Le relevé :** un déchet, un compteur, un déversement, un capteur.`,
      ], after: [
        `La valeur est dans les liens. Une ronde trouve de l’huile ; l’huile ouvre une action ; l’action fait revoir le risque du poste ; le risque change la ronde de la semaine suivante. Dans quatre fichiers séparés, ces liens sont dans la tête d’une personne.`,
        `**Ce qu’il ne fait pas : il ne rend pas un site sûr.** Ce sont des personnes qui réparent la fuite, arrêtent une machine, disent non à un travail mal préparé. Un outil peut même donner une fausse tranquillité, avec des écrans verts et des sols glissants. Il aide à une condition : que ce que l’on signale soit traité.`,
      ] },
      { heading: 'Signaler un danger en quelques gestes, et recevoir une réponse', body: [
        `Un formulaire de vingt champs sera rempli par trois personnes. Le signalement doit être plus simple qu’un message vocal, sinon le message vocal gagne.`,
      ], preOrdered: [
        `**Ouvrir.** Un gros bouton « Signaler », ou un code QR collé dans la zone, qui remplit le lieu tout seul.`,
        `**Montrer.** Une photo, ou une phrase dictée. On peut entourer le danger du doigt.`,
        `**Situer.** La zone est proposée ; on corrige en touchant le plan.`,
        `**Dire si c’est urgent :** « quelqu’un peut se blesser maintenant ». Ce choix ne remplace pas l’alarme ni l’appel : l’écran affiche d’abord la consigne de l’entreprise.`,
        `**Envoyer.** Avec ou sans réseau. Le reste, la famille, la gravité, le responsable, est complété par une personne de l’équipe HSE.`,
      ], after: [
        `**Anonyme ou non ? L’entreprise décide, et l’écran le dit.** L’anonymat fait parler ceux qui craignent une remarque ; il empêche aussi de poser une question. Un bon compromis : nom visible du seul responsable HSE, et une option anonyme avec un numéro de suivi. Si l’option existe, elle doit être vraie : ni nom, ni numéro de téléphone, ni appareil gardés dans la base.`,
        `**Celui qui signale reçoit trois retours :** « reçu », « confié à la maintenance pour jeudi », « réparé, voici la photo ». Et quand la réponse est non, elle est écrite aussi, avec la raison. Sans retour, les gens signalent une fois, puis se taisent. La façon de garder une photo utilisable, avec son heure et son lieu, est expliquée dans [les photos qui font foi](${L.photos}).`,
      ] },
      { heading: 'Les presqu’accidents : quand le nombre monte, c’est d’abord bon signe', body: [
        `Un presqu’accident est un événement où personne n’a été blessé et où quelqu’un aurait pu l’être : la palette tombée à côté, le chariot arrêté juste à temps. C’est l’information la plus utile d’un site, et la plus facile à perdre, parce qu’il n’y a rien à soigner.`,
        `**Faites avancer les mois, et regardez les deux lignes se croiser.**`,
      ], visual: 'mois', after: [
        `Dans l’exemple construit, 30 dangers connus sont ouverts au départ. Le premier mois apporte 4 signalements, le sixième 24. Vu de loin, la situation empire. Vu de près, 94 signalements ont été reçus en six mois, 116 dangers ont été traités, et il en reste 8 ouverts : 30 + 94 − 116 = 8. **Le site n’est pas devenu plus dangereux. Il est devenu plus visible.**`,
        `Trois précautions pour que cette hausse arrive :`,
      ], ordered: [
        `**Prévenir la direction avant de commencer.** Un directeur surpris par la courbe demandera qu’elle baisse, et elle baissera : on cessera d’écrire.`,
        `**Ne jamais récompenser le silence.** Une prime au « zéro signalement » achète du silence. Remerciez le signalement utile.`,
        `**Regarder les deux lignes ensemble :** ce qui arrive et ce qui reste ouvert. Si les signalements montent et que les dangers ouverts montent aussi, il manque des bras, pas des signalements.`,
      ] },
      { heading: 'Logiciel plan d’action : un responsable, une date, une preuve, une vérification', body: [
        `Le plan d’actions est l’endroit où la plupart des démarches HSE s’épuisent. On décide bien, en réunion. Puis chaque action perd quelque chose en route.`,
        `**Desserrez un joint, et regardez ce qui fuit. Vingt actions entrent en haut.**`,
      ], visual: 'actions', after: [
        `Dans l’exemple construit, avec un responsable et une date, mais sans preuve ni vérification, 13 actions sur 20 sont vraiment réglées. Les quatre joints serrés, il y en a 18, et les 2 dernières sont en cours, au vu de tous. Sans aucun joint, une seule. Voici ce que fait le logiciel à chaque joint.`,
      ], ordered: [
        `**Un responsable, et un seul.** « La maintenance » n’est pas un nom. La personne reçoit l’action et peut la refuser avec une raison ; elle retourne alors à celui qui l’a donnée.`,
        `**Une date choisie, pas une date par défaut.** La repousser est permis, avec un motif visible. Une action repoussée trois fois remonte au directeur.`,
        `**Une preuve :** une photo prise du même endroit que la première, un bon de travail, une mesure. Les deux photos s’affichent côte à côte.`,
        `**Une vérification par quelqu’un d’autre,** sur place. Celui qui a réparé ne ferme pas sa propre action.`,
        `**Une réouverture si le danger revient.** Même lieu, même famille : le logiciel propose de rouvrir l’ancienne fiche, avec son histoire, au lieu d’en créer une neuve. Une fiche rouverte deux fois dit que l’on a nettoyé l’huile sans réparer la fuite.`,
        `**Une mesure en attendant.** Quand la réparation demande une pièce, l’action porte aussi ce qui protège aujourd’hui : une barrière, un arrêt, un autre passage.`,
      ] },
      { heading: 'Logiciel gestion des risques : un registre par poste et par tâche, une grille à vous', body: [
        `Un registre des risques écrit une fois et rangé dans une armoire ne protège personne. Il devient utile quand il se lit par poste (« presse 2 ») et par tâche (« changer l’outil »), et quand il change après une action.`,
        `**Une personne charge des palettes au bord d’une mezzanine. Choisissez une mesure, et regardez la note bouger.**`,
      ], visual: 'risque', after: [
        `La note est ici une probabilité de 1 à 5 multipliée par une gravité de 1 à 5. Sans rien changer : 4 × 5 = 20. Un panneau : 3 × 5 = 15, toujours dans la zone « agir maintenant ». Un garde-corps : 2 × 5 = 10 ; tomber serait aussi grave, mais devient moins probable. La palette préparée au sol : 2 × 2 = 4, et un autre risque apparaît, le chariot qui passe. Il se note à son tour. Ce que le logiciel tient autour de cette grille :`,
      ], ordered: [
        `**Votre grille, pas la sienne.** Nombre de niveaux, mots, seuils, couleurs : l’entreprise les écrit, avec une phrase qui explique chaque niveau. Sinon, deux personnes donnent deux notes au même bord.`,
        `**Une note avant, une note après.** On ne note la seconde qu’une fois la mesure vue sur place, pas quand elle est promise.`,
        `**L’ordre des questions :** peut-on supprimer la tâche ou l’éloigner ? Sinon, la protéger pour tout le monde ? Sinon, un équipement, une consigne, un panneau ?`,
        `**Une révision déclenchée** par un signalement, une machine nouvelle, un accident, ou une date que vous fixez.`,
        `**Une version par changement :** qui a noté, quand, et pourquoi la note a baissé.`,
        `**Une fiche courte pour le poste :** trois risques, trois gestes, dans la langue de l’équipe, ouverte par le code QR de la machine.`,
      ] },
      { heading: 'La ronde d’inspection : des questions par zone, sans réseau, et sans suivre personne', body: [
        `La ronde sur papier a un défaut connu : elle peut se faire assis. Une ronde sur téléphone a le même défaut, si elle n’est qu’une liste de cases. Elle doit être plus facile à faire sur place qu’au bureau.`,
        `**Voici le plan d’un atelier. Le même danger y apparaît deux fois.**`,
      ], visual: 'ronde', after: [
        `Dans l’exemple construit, l’huile près du compresseur est vue le lundi au point 6, puis le jeudi. Pour deux feuilles de papier, ce sont deux remarques. Pour le logiciel, c’est une seule action, rouverte. Voici comment la ronde se construit.`,
      ], ordered: [
        `**Des questions qui dépendent de la zone.** Au quai : la cale, l’éclairage, le passage. Au compresseur : la fuite, la pression, le bruit. Pas trente questions identiques partout.`,
        `**Trois réponses :** « bon », « à traiter », « pas regardé ». La troisième est honnête, et elle est utile.`,
        `**Une photo seulement là où elle sert :** sur une anomalie, ou sur un point que l’entreprise a choisi. Une photo obligatoire à chaque case donne des photos du plafond.`,
        `**Tout fonctionne sans réseau.** La ronde est chargée avant de partir, les réponses restent dans le téléphone et partent plus tard, une seule fois, comme expliqué dans [application hors ligne et synchronisation](${L.horsligne}).`,
        `**Une étiquette à lire à chaque point :** code QR ou puce sans contact. Elle dit que quelqu’un était là, à cette heure.`,
        `**Une question dont la réponse est sur place :** « quelle pression lisez-vous ? » On ne l’invente pas longtemps depuis un bureau.`,
        `**Le rythme des lectures.** Une ronde de 8 points prend 34 minutes le lundi et 33 le jeudi ; 8 réponses en 1 minute demandent une conversation. Le logiciel signale l’écart, une personne en parle.`,
      ] },
      { heading: 'Équipements de protection : qui a quoi, à quelle taille, depuis quand', body: [
        `Beaucoup d’entreprises savent combien de casques elles ont achetés. Peu savent qui en porte un, lequel, et depuis quand. Une carte par personne règle la question.`,
        `**Choisissez le travail prévu : l’écran compare ce qu’il demande et ce que la personne a.**`,
      ], visual: 'carte', after: [
        `Dans l’exemple construit, cette personne a ses 4 équipements valables pour décharger un camion. Pour un travail en hauteur, 3 sur 4 : la date du harnais est passée. Pour poncer, 4 sur 5 : le masque n’a jamais été remis. La carte se construit ainsi :`,
      ], ordered: [
        `**Une liste par métier et par tâche,** écrite par l’entreprise.`,
        `**Une remise signée du doigt,** avec la taille, la date et le numéro de l’équipement quand il en a un.`,
        `**Une date de remplacement ou de contrôle fixée par vous,** à partir de vos règles et de la notice du fabricant. Le logiciel ne l’invente pas.`,
        `**Un retour :** usé, perdu, trop petit. Des gants toujours trop petits ne sont pas portés ; c’est une information d’achat.`,
        `**Un stock relié à la remise :** donner une paire de chaussures 43 la retire du magasin, et le magasin sait quelles tailles commander.`,
        `**Une liste du départ :** quand une personne change de poste ou quitte l’entreprise, l’écran dit ce qu’elle rend et ce qu’il lui faut.`,
      ] },
      { heading: 'Permis de travail et briefing : les étapes avant un travail à risque', body: [
        `Souder près d’un stock, entrer dans une cuve, travailler sur une toiture ou sur une armoire électrique : avant ces travaux, l’entreprise a ses propres étapes. Le logiciel ne décide pas lesquelles. Il fait en sorte qu’aucune ne soit sautée en silence.`,
      ], preOrdered: [
        `**La demande :** quel travail, où, quand, avec quelle équipe.`,
        `**Les conditions :** la liste écrite par l’entreprise pour ce type de travail. Chaque ligne est cochée sur place, avec une photo quand elle est demandée.`,
        `**Les équipements et les personnes :** l’écran lit les cartes et montre ce qui manque.`,
        `**Le conflit :** deux travaux qui ne vont pas ensemble, au même endroit et à la même heure, s’affichent côte à côte. Quelqu’un tranche.`,
        `**L’accord :** la personne autorisée signe, pour une zone et des heures précises. Le logiciel ne signe jamais à sa place.`,
        `**Le briefing :** quelques phrases, des pictogrammes, les présents qui signent sur le même téléphone.`,
        `**La fin :** le travail est rendu, la zone regardée, le permis fermé. Un permis dont l’heure est passée sans clôture s’affiche en premier.`,
      ], after: [
        `**Une règle de construction : l’écran peut bloquer l’édition d’un permis incomplet, il ne peut pas retenir une main.** Il faut donc que le chemin complet soit court. S’il est plus long que le travail lui-même, on fera le travail sans lui. Et l’arrêt est permis à tous : un bouton « on arrête », sans justification à écrire sur le moment.`,
      ] },
      { heading: 'Visiteurs et sous-traitants : une consigne reçue, valable jusqu’à une date', body: [
        `Une équipe de sous-traitants arrive à sept heures. Le gardien a une liste de noms, le chef de projet est en route, et la consigne de sécurité sera « expliquée sur place ». Plus tard, personne ne sait dire qui l’a entendue.`,
      ], list: [
        `**Un lien avant la venue :** quelques écrans dans la langue de la personne, avec les dangers du site, les zones interdites, le point de rassemblement, et trois questions simples.`,
        `**Une validité que vous choisissez.** Le logiciel garde la date de fin et prévient avant, à la fois l’entreprise sous-traitante et votre responsable.`,
        `**Un contrôle à l’entrée :** le gardien lit un code et voit « consigne reçue » ou « à faire ici ». Il ne voit rien d’autre.`,
        `**Une version de la consigne.** Si le plan de circulation change, ceux qui ont reçu l’ancienne la revoient.`,
        `**Les présents, maintenant :** qui est entré et pas ressorti, pour faire l’appel au point de rassemblement.`,
        `**Le même droit de signaler :** un sous-traitant voit souvent ce que les habitués ne voient plus.`,
      ], after: [
        `Le lien avec un portique ou un lecteur de badges est décrit dans [pointeuse et contrôle d’accès](${L.acces}), et la vie d’un chantier avec ses équipes dans [logiciel pour entreprise de bâtiment](${L.btp}).`,
      ] },
      { heading: 'Logiciel accident de travail : une fiche qui garde les faits', body: [
        `Après un accident, on s’occupe d’abord de la personne. Aucun écran ne passe avant. Ensuite vient un moment difficile : les faits s’effacent vite, les récits se mélangent, et l’on cherche un responsable avant d’avoir compris.`,
      ], preOrdered: [
        `**Une première fiche très courte :** où, quand, qui est prévenu, la zone est-elle protégée. Elle s’ouvre depuis le téléphone du chef d’équipe.`,
        `**Les faits, séparés des avis.** « L’échelle était posée sur une palette » est un fait. « Il n’a pas fait attention » est un avis. Deux champs différents.`,
        `**Une ligne du temps :** ce qui s’est passé avant, pendant, après, avec les photos du lieu, pas de la personne.`,
        `**Les témoins, un par un,** avec leurs mots, sans que l’un lise l’autre.`,
        `**Les causes, sans chercher un coupable :** pourquoi l’échelle était-elle là ? Pourquoi n’y avait-il pas d’autre moyen ? On continue jusqu’à une chose que l’entreprise peut changer.`,
        `**Des actions reliées,** avec les mêmes quatre joints, et une question posée d’office : où ailleurs, sur nos sites, la même situation existe-t-elle ?`,
      ], after: [
        `La fiche garde aussi le lien avec les signalements passés de cette zone. C’est parfois inconfortable à lire, et c’est là que se trouve la leçon. **Ce qu’il faut déclarer, à qui et comment, n’est pas l’affaire du logiciel :** le responsable HSE, le médecin et le conseil de l’entreprise le savent. L’outil leur donne un dossier clair, daté et complet.`,
      ] },
      { heading: 'Qui voit quoi : les informations de santé, les rôles et le journal', body: [
        `Un outil HSE contient des choses sensibles : une blessure, un nom dans un témoignage, un signalement qui critique un chef. S’il est ouvert à tous, on n’y écrira plus rien de vrai.`,
      ], list: [
        `**L’opérateur** signale, voit ses signalements, ses équipements, ses consignes.`,
        `**Le chef d’équipe** voit sa zone, ses rondes, ses actions, ses permis.`,
        `**Le responsable HSE** voit les sites dont il a la charge et règle les listes, la grille et les dates.`,
        `**Le directeur** voit les tendances et ce qui est bloqué, pas les détails de santé.`,
        `**Le sous-traitant** voit sa consigne et ses propres actions.`,
        `**Les informations personnelles et médicales** sont dans une partie à part, ouverte à quelques personnes nommées. L’idéal est de ne pas les y mettre : un accident peut être analysé sans diagnostic.`,
        `**Le journal** note qui a lu une fiche sensible, qui a changé une note de risque, qui a fermé une action. Il ne s’efface pas.`,
      ], after: [
        `On décide aussi, dès le début, combien de temps chaque information est gardée et ce qui devient anonyme ensuite. La construction des droits est détaillée dans [rôles, droits et journal d’audit](${L.roles}).`,
      ] },
      { heading: 'L’environnement : déchets, compteurs, déversements', body: [
        `Le E de HSE est souvent un tableur à part, rempli par une seule personne. Il gagne à vivre dans le même outil, parce que les mêmes équipes passent devant les mêmes bacs.`,
      ], list: [
        `**Les déchets :** la famille, le poids ou le volume, la zone, l’enlèvement, le bon photographié. On voit ce qui sort, d’où, et ce qui attend trop longtemps.`,
        `**Les compteurs :** eau, électricité, carburant, gaz. On saisit le chiffre lu avec une photo du cadran ; l’écran calcule l’écart avec le relevé précédent et demande confirmation s’il est étrange.`,
        `**Les déversements :** un signalement avec deux questions de plus, le produit et la quantité estimée, puis les mêmes actions.`,
        `**Les produits stockés :** où ils sont, leur fiche ouverte par un code QR, et ceux que l’entreprise ne veut pas voir côte à côte.`,
        `**Les unités se gardent.** Un relevé en litres et un autre en mètres cubes ne s’additionnent pas sans conversion écrite.`,
      ], after: [
        `Une consommation qui monte la nuit, quand personne ne travaille, mérite une ronde. C’est l’intérêt de tout avoir au même endroit : le relevé ouvre l’action.`,
      ] },
      { heading: 'Capteurs de gaz, de bruit, de température : ce qu’ils voient, et ce qu’ils cachent', body: [
        `Un capteur regarde un point, tout le temps. Une personne regarde tout, de temps en temps. Les deux se complètent, à condition de ne pas les confondre.`,
      ], list: [
        `**Utile :** une température de local, une ventilation arrêtée, une porte coupe-feu laissée ouverte, un niveau sonore qui change, une pompe qui tourne trop longtemps.`,
        `**Trompeur :** un capteur posé là où il est facile à brancher et non là où est le danger ; un capteur jamais contrôlé ; un capteur en panne qui affiche la dernière bonne valeur.`,
        `**La règle d’affichage :** « pas de nouvelle » ne s’affiche jamais en vert. L’écran montre l’heure de la dernière mesure et la date du dernier contrôle.`,
        `**La limite à ne pas franchir :** la protection des personnes contre un gaz ou un incendie repose sur des équipements faits pour cela, avec leur propre alarme, installés et contrôlés par des spécialistes. Le logiciel HSE en garde l’historique ; il ne les remplace pas.`,
      ], after: [
        `Commencez par un seul capteur, sur un danger que vos rondes connaissent déjà. Le choix d’un intégrateur et d’une zone pilote est décrit dans [entreprise IoT en Algérie](${L.iot}).`,
      ] },
      { heading: 'Un écran pour des gants, du soleil, deux langues et pas de réseau', body: [
        `L’outil sera jugé à la porte de l’atelier, pas dans la salle de réunion. Une main dans un gant, l’autre sur une rampe, du soleil sur la vitre.`,
      ], list: [
        `**De grands boutons,** une question par écran, des contrastes forts.`,
        `**Des pictogrammes avec des mots courts,** jamais des pictogrammes seuls : une personne nouvelle ne les devine pas tous.`,
        `**L’arabe et le français au choix de chacun,** et la même fiche lisible dans les deux. Les termes du métier sont ceux de votre atelier : on les relève avec vos équipes. Ce travail est décrit dans [application en arabe et en français](${L.arabe}).`,
        `**La voix,** pour décrire ce que l’on voit, avec le texte écrit à côté, que l’on peut corriger.`,
        `**Un téléphone d’équipe :** tout le monde n’a pas le sien, et certaines zones l’interdisent. Un code court ou un badge suffit pour dire qui parle ; près d’un danger d’explosion, seul un appareil prévu pour la zone entre.`,
        `**Un état honnête :** « gardé dans le téléphone », puis « envoyé ». Jamais une roue qui tourne.`,
      ], after: [
        `Faites essayer l’écran par trois personnes de l’atelier, sans rien expliquer. Là où elles hésitent, l’écran a tort.`,
      ] },
      { heading: 'Des alertes que l’on ne finit pas par couper', body: [
        `Un responsable qui reçoit quarante notifications par jour n’en lit aucune. L’alerte importante arrive au milieu des autres et se perd. Moins d’alertes, mieux adressées.`,
      ], preOrdered: [
        `**Une alerte demande un geste.** Si personne n’a rien à faire, c’est une ligne dans le résumé du matin.`,
        `**Une personne, pas un groupe.** Chacun croit que l’autre a lu.`,
        `**Trois niveaux,** pas davantage : tout de suite, aujourd’hui, dans le résumé.`,
        `**Un bouton « je m’en occupe »** dans le message. Sans réponse, l’alerte passe à la personne suivante, selon l’ordre que vous avez écrit.`,
        `**Un regroupement :** le même capteur ou la même zone ne crie pas vingt fois.`,
        `**Une revue :** chaque mois, on regarde les alertes ignorées et on supprime celles qui ne servent pas.`,
      ], after: [
        `**Une urgence ne dépend jamais d’une notification.** L’alarme, le numéro interne et la voix passent avant. L’application enregistre ; elle ne donne pas l’alerte à la place de la sirène.`,
      ] },
      { heading: 'Le tableau de bord : ce qu’un directeur devrait regarder', body: [
        `« 180 jours sans accident ». Le panneau est fier, et il est fragile. Il ne dit pas si l’on travaille mieux, si l’on a eu de la chance, ou si l’on n’ose plus rien écrire. Dans la première figure, il affiche 30 jours le mois même où 28 dangers sont ouverts.`,
      ], list: [
        `**Les dangers ouverts, et l’âge du plus ancien.** C’est la première ligne.`,
        `**Les actions sans responsable, sans date, repoussées, rouvertes.** Quatre petits nombres qui disent où intervenir.`,
        `**Les signalements reçus par site et par équipe,** pour chercher le silence, pas pour comparer les gens. Une équipe qui n’écrit jamais mérite une visite.`,
        `**Ce qui revient :** les trois lieux et les trois familles les plus rouverts.`,
        `**Les rondes faites, en retard, à revoir.**`,
        `**Les risques les plus hauts,** et depuis quand ils le sont.`,
        `**Les accidents, toujours, avec leurs actions.** On ne les cache pas ; on ne les laisse pas seuls.`,
      ], after: [
        `Chaque nombre s’ouvre sur la liste qui le compose. Le rapport du mois sort alors de l’outil, avec des phrases à ajouter par une personne, et le responsable HSE retourne sur le terrain. **La meilleure question d’un directeur devant cet écran n’est pas « combien ? », c’est « de quoi avez-vous besoin pour fermer celle-ci ? ».**`,
      ] },
      { heading: 'QHSE : ce que la qualité ajoute, en bref', body: [
        `Un logiciel QHSE met la qualité à côté de la sécurité et de l’environnement. Les mécanismes se ressemblent : un constat, une cause, une action, une vérification. Les objets diffèrent : la qualité parle d’un produit ou d’un service non conforme, de réclamations, de documents en vigueur, d’audits.`,
        `**Partagez le plan d’actions et les rôles ; séparez les fiches.** Un défaut de peinture et un bord de mezzanine ouvert ne doivent pas attendre dans la même liste, au même rang. Pour les non-conformités, les documents et les audits internes, voyez la page consacrée au [logiciel de gestion de la qualité](${L.qualite}).`,
      ] },
      { heading: 'L’IA à sa place : trier, rapprocher, résumer, jamais décider seule', body: [
        `Un modèle de langage est à l’aise avec ce qui encombre un responsable HSE : des phrases courtes, dictées, en deux langues, avec des fautes. Il ne l’est pas avec le danger lui-même, qu’il n’a jamais vu.`,
      ], list: [
        `**Trier :** proposer la zone, la famille, l’équipe à prévenir, à partir du texte et de la photo. Une personne confirme.`,
        `**Rapprocher :** « ce signalement ressemble à deux autres, au même compresseur ». C’est ainsi que l’huile du lundi retrouve celle du jeudi.`,
        `**Traduire et mettre au propre** une phrase dictée, en gardant toujours l’original.`,
        `**Résumer le mois** à partir des fiches, avec un lien vers chacune. Une phrase sans fiche derrière elle est retirée.`,
        `**Ce qu’elle ne fait jamais seule :** donner une note de risque, autoriser un travail, fermer une action, dire qu’un lieu est sûr, désigner un responsable d’accident.`,
      ], after: [
        `Le contenu est sensible. Un modèle peut fonctionner en privé, sur vos serveurs ou en Europe, au lieu de passer par un service ouvert à tous.`,
      ] },
      { heading: 'Reprendre les tableurs et commencer par un seul atelier', body: [
        `Vous avez déjà des données : un registre des risques, une liste d’équipements, des rapports de ronde, un plan d’actions. Tout reprendre serait une erreur. Ne rien reprendre aussi.`,
      ], preOrdered: [
        `**Marchez une fois** avec l’équipe HSE et un opérateur, le plan à la main. Vous en sortez avec les zones, leurs vrais noms et les dangers déjà connus.`,
        `**Reprenez ce qui est vivant :** les actions encore ouvertes, les risques actuels, les équipements portés aujourd’hui. Les années passées restent en archive, lisibles.`,
        `**Nettoyez les noms.** « Atelier 2 », « At. 2 » et « le petit atelier » sont un seul lieu. La méthode est dans [reprendre ses données Excel](${L.donnees}).`,
        `**Ouvrez le signalement et le plan d’actions, sur un seul atelier.** Rien d’autre. Ces deux pièces donnent un résultat que les équipes voient.`,
        `**Fermez les premières actions vite et montrez-les.** La confiance se gagne avec une fuite réparée, pas avec une affiche.`,
        `**Ajoutez la ronde, puis les équipements,** puis les permis, puis les autres sites. Chaque pièce arrive quand la précédente est utilisée.`,
        `**Arrêtez l’ancien fichier,** à une date annoncée. Deux outils en parallèle, c’est deux vérités.`,
      ], after: [
        `**Un signe que le démarrage se passe bien :** des signalements viennent de personnes que l’équipe HSE ne connaissait pas.`,
      ] },
      { heading: 'Les meilleurs logiciels HSE : comment comparer, et quand en faire construire un', body: [
        `Quel est le meilleur logiciel HSE en Algérie ? Nous ne classons personne. Le bon outil est celui que votre atelier utilise encore quand personne ne le demande. Deux chemins existent.`,
      ], list: [
        `**Un produit prêt à l’emploi** convient si vos façons de faire sont proches des siennes, si vos équipes acceptent ses mots, et s’il s’utilise vraiment en arabe et sans réseau. Vous commencez avec ce qui existe déjà.`,
        `**Un logiciel construit pour vous** convient si vous avez plusieurs métiers ou plusieurs sites, vos propres permis, des sous-traitants nombreux, des outils à relier (magasin, maintenance, badges, capteurs), ou des données à garder chez vous.`,
        `**Un mélange est possible :** garder le produit de maintenance ou de personnel que vous avez, et construire autour la partie terrain qui manque.`,
        `**Pour trouver des sociétés à consulter,** partez de pages qui donnent leurs critères et leurs sources : [top des entreprises informatiques en Algérie](${L.listTop}), [développement de logiciel sur mesure](${L.listSur}), [automatisme industriel](${L.listAuto}) pour les capteurs et les automates, et [pointeuses et contrôle d’accès](${L.listAcces}) pour l’entrée du site.`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels HSE : elles situent des sociétés. Devant chaque candidat, le nôtre compris, faites huit demandes, sur un téléphone, dans l’atelier.`,
      ], ordered: [
        `**Signalez un danger avec des gants,** en arabe, sans aide.`,
        `**Coupez le réseau,** faites une ronde, rallumez : tout est-il arrivé, une seule fois ?`,
        `**Essayez de fermer votre propre action** sans preuve. L’outil devrait refuser.`,
        `**Signalez deux fois le même endroit.** Que propose l’écran ?`,
        `**Changez la grille de risques vous-même,** sans appeler personne.`,
        `**Ouvrez une fiche d’accident avec un compte de chef d’équipe.** Que voit-il de trop ?`,
        `**Demandez vos données,** toutes, photos comprises, dans un format que l’on peut relire.`,
        `**Demandez à qui appartiennent le code et les comptes,** et ce qui se passe si vous partez.`,
      ] },
      { heading: 'Symloop : l’outil HSE construit autour de vos sites', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets et construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Un outil HSE demande exactement cet assemblage : une application de terrain qui marche sans réseau, une plateforme web pour le responsable, des droits stricts, et une IA tenue à sa place. Voici ce que vous recevez en travaillant avec nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les zones, les fiches, les rôles, la grille, les langues, et ce qui n’est pas compris. Vous savez ce que vous achetez.`,
        `**Une démonstration toutes les deux semaines.** Sur un téléphone, avec vos zones et vos mots. Vos équipes corrigent l’outil pendant qu’il se construit.`,
        `**Le code et les comptes à votre nom.** L’outil vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le mobile, le web et l’IA dans la même équipe.** Le bouton « Signaler », le plan d’actions et le tableau du directeur avancent ensemble.`,
        `**Une IA privée si vous le souhaitez.** Symloop déploie un modèle de langage sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Symloop est notée 5,0 sur l’annuaire Clutch.`,
      ], after: [
        `L’atelier, les rondes et les nombres de cette page sont des exemples construits ; ils ne décrivent aucun client. Symloop est le bon choix si vous avez plusieurs sites, des équipes sur le terrain et une façon de travailler qu’un produit standard vous demanderait d’abandonner. Votre responsable HSE garde les règles ; nous construisons l’outil qui les fait vivre.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : combien de sites et quelles équipes, comment un danger se signale aujourd’hui, et le fichier que vous ne voulez plus tenir. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel HSE ?', a: `C’est l’outil où une entreprise tient ce qui touche à la santé, à la sécurité et à l’environnement : signalements de dangers, presqu’accidents, plan d’actions, registre des risques, rondes, équipements de protection, permis, accidents et relevés. Il relie ces éléments et garde qui fait quoi, pour quand, et ce qui a été vérifié.` },
        { q: 'Quelle différence entre un logiciel HSE et un logiciel QHSE ?', a: `Le logiciel QHSE ajoute la qualité : non-conformités, réclamations, documents en vigueur, audits. Le plan d’actions et les rôles peuvent être communs, mais il vaut mieux garder des fiches séparées, pour qu’un danger n’attende pas derrière un défaut de produit.` },
        { q: 'Un logiciel HSE rend-il un site plus sûr ?', a: `Pas par lui-même. Ce sont des personnes qui réparent, arrêtent et décident. Le logiciel évite qu’un danger signalé soit oublié, montre ce qui reste ouvert et ce qui revient. Si les signalements ne sont pas traités, il ne sert qu’à les compter.` },
        { q: 'Pourquoi les presqu’accidents augmentent-ils après la mise en place ?', a: `Parce que les gens commencent à les écrire. Dans l’exemple construit de la page, les signalements passent de 4 à 24 par mois tandis que les dangers ouverts passent de 28 à 8. Il faut regarder les deux lignes ensemble : ce qui arrive et ce qui reste ouvert.` },
        { q: 'Le signalement d’un danger peut-il être anonyme ?', a: `Oui, si l’entreprise le décide. L’anonymat aide ceux qui craignent une remarque, mais empêche de poser une question. On peut proposer les deux, avec un numéro de suivi pour la version anonyme. Dans ce cas, ni le nom, ni le téléphone, ni l’appareil ne doivent être enregistrés.` },
        { q: 'Comment faire un plan d’actions HSE qui avance ?', a: `Une action a un seul responsable, une date, une preuve et une vérification par une autre personne. Dans l’exemple construit, 18 actions sur 20 sont vraiment réglées avec ces quatre éléments, 13 si l’on oublie la preuve et la vérification, une seule si l’on oublie tout. Si le danger revient, on rouvre l’action.` },
        { q: 'Comment noter un risque ?', a: `Souvent en multipliant une probabilité par une gravité, sur une grille que l’entreprise définit. Dans l’exemple construit, un travail au bord d’une mezzanine ouverte vaut 4 × 5 = 20 ; un panneau le ramène à 15, un garde-corps à 10, et faire la tâche au sol à 4. On note de nouveau après avoir vu la mesure sur place.` },
        { q: 'Comment savoir si une ronde a vraiment été faite ?', a: `Une étiquette à lire à chaque point, une question dont la réponse est sur place, et le rythme des lectures. Dans l’exemple construit, une ronde de 8 points prend 34 ou 33 minutes ; 8 réponses en 1 minute demandent une conversation. Il n’est pas nécessaire de suivre la position des personnes.` },
        { q: 'L’application HSE fonctionne-t-elle sans internet ?', a: `Elle le doit. La ronde, les consignes et les cartes d’équipement sont chargées avant de partir ; les signalements et les photos restent dans le téléphone et partent quand le réseau revient, une seule fois. L’écran dit clairement ce qui est envoyé et ce qui attend.` },
        { q: 'Que doit contenir une fiche d’accident de travail ?', a: `Le lieu, l’heure, les faits séparés des avis, une ligne du temps, les témoignages, les causes que l’entreprise peut changer et les actions. Les informations de santé restent à part, pour quelques personnes nommées. Ce qu’il faut déclarer et comment se voit avec votre responsable HSE, votre médecin et votre conseil.` },
        { q: 'L’IA peut-elle évaluer un danger ?', a: `Elle peut trier les signalements, retrouver ceux qui se ressemblent, traduire et résumer. Elle ne doit pas donner seule une note de risque, autoriser un travail ou fermer une action : elle n’a pas vu le lieu. Une personne confirme toujours.` },
        { q: 'Qui peut créer un logiciel HSE en Algérie, et combien cela coûte-t-il ?', a: `Une société de développement qui sait faire à la fois une application de terrain hors ligne et une plateforme web avec des droits stricts. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour cela. Cette page ne donne aucun prix. Le périmètre dépend du nombre de sites, des modules, des langues, des outils à relier et des capteurs ; il diminue quand on commence par les signalements et le plan d’actions d’un seul atelier. Le prix s’écrit avant de signer, à côté de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Le site n’est pas devenu plus dangereux. Il est devenu plus visible.' },
      { after: 10, text: 'On cherche une cause que l’entreprise peut changer, pas une personne à accuser.' },
    ],
    cta: { eyebrow: 'Votre outil HSE', title: 'Parlons du danger que tout le monde connaît et que personne n’a pris', body: 'Envoyez trois lignes : vos sites et vos équipes, la façon dont un danger se signale aujourd’hui, et le fichier que vous ne voulez plus tenir. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.qualite, kind: 'Qualité', name: 'Logiciel de gestion de la qualité : non-conformités, actions correctives, audits' },
      { href: L.btp, kind: 'Chantier', name: 'Logiciel pour entreprise de bâtiment : devis, chantier, achats, pointage' },
      { href: L.iot, kind: 'Capteurs', name: 'Entreprise IoT en Algérie : choisir un intégrateur et une ligne pilote' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne : base locale, file d’envoi, conflits' },
      { href: L.photos, kind: 'Preuve', name: 'Des photos qui font foi : heure, lieu, envoi, accès' },
      { href: L.acces, kind: 'Accès', name: 'Pointeuse biométrique et contrôle d’accès' },
    ] },
  },
  en: {
    kind: 'HSE and QHSE · Reporting a danger, near misses, action plan, risk register, inspection rounds, protective equipment, permits and briefings, visitors and subcontractors, accident form, environment, sensors, field work without network, alerts, dashboard · Algeria · 2027',
    title: 'HSE software in Algeria (2027): reports, risks, rounds, protective equipment, near misses and action plan, and how it is built',
    dek: 'HSE software: companies often look for it the day the same dangerous spot has been reported three times by voice message and nobody has taken it on. Near misses are told at the coffee machine and never written down. The round is a sheet filled in at the office. Helmets are handed out without anyone knowing who has what. Actions decided after an accident sleep in a slide deck. The monthly report takes the HSE officer away from the field. This page explains, screen by screen, how a health, safety and environment tool is built around real teams: several sites, gloves, a weak network, two languages and subcontractors.',
    publishedAt: 'December 2026', readTime: '22 min read', author: 'Symloop', about: ['HSE software', 'HSE app', 'QHSE software', 'HSE management software', 'Risk management software', 'Action plan software', 'Work accident software', 'Near misses', 'Inspection rounds', 'Personal protective equipment'],
    intro: [
      `**HSE software is the single place where a danger seen in the field becomes an action with a name, a date, a proof and a check, and where the company keeps track of its risks, its rounds, its equipment and its accidents.** HSE stands for health, safety and environment; QHSE adds quality.`,
      `This page is for the HSE officer and the director of a factory, a contractor, a logistics base, or an energy or services company in Algeria. You may have searched in French for « logiciel HSE », « application HSE », « logiciel gestion des risques », « logiciel plan d’action » or « logiciel accident de travail ». They are parts of one and the same tool.`,
      `**What this page does not do.** It does not explain the law, the declarations or medical conduct: those belong to the company’s HSE officer, its doctor and its adviser. It gives no price. The workshop, the people and the numbers below are constructed examples.`,
    ],
    sections: [
      { heading: 'A puddle of oil, three messages, and nobody', body: [
        `One Monday, in a workshop constructed for the example, an operator sees oil on the floor near the compressor. He sends his team leader a voice message. Let us follow that puddle: it shows where information gets lost.`,
      ], preOrdered: [
        `**On Monday,** the team leader listens to the message between two calls. He thinks maintenance knows.`,
        `**On Tuesday,** somebody throws sand on it. The puddle can no longer be seen. The leak is still there.`,
        `**On Thursday,** a second message, from another person, in another group. A storekeeper slips, catches himself, laughs about it at the break. Nothing is written down.`,
        `**On Friday,** the round sheet says “floor clean”. It was filled in at the office.`,
        `**The next Monday,** a third message. Everyone thought someone else was dealing with it, and everyone thought so in good faith.`,
      ], after: [
        `Nobody lied, and almost everybody did something. One single object was missing: a shared record, open for as long as the danger exists. Your own gaps probably look like these: helmets given out with no trace, a subcontractor’s team that came in with no recorded briefing, post-accident actions left in a presentation, two days of copying and pasting before every report.`,
      ] },
      { heading: 'What HSE software holds, and what it does not do', body: [
        `In one sentence: **it holds what was seen, what was decided, who is doing it, and what was checked.** In detail, HSE management software connects seven objects.`,
      ], list: [
        `**The report:** a danger, a near miss, an idea, with a place and a photo.`,
        `**The action:** what is decided, by whom, for when, with what proof.`,
        `**The risk:** for each workplace and each task, what can happen and what is in place.`,
        `**The round:** the points to look at, area by area, and what was found.`,
        `**The person:** their equipment, their briefings, their internal authorisations; never their medical file.`,
        `**The event:** the accident or incident, its facts, its causes, the actions that come out of it.`,
        `**The reading:** a waste load, a meter, a spill, a sensor.`,
      ], after: [
        `The value is in the links. A round finds oil; the oil opens an action; the action makes someone review the risk of that workplace; the risk changes next week’s round. In four separate files, those links live in one person’s head.`,
        `**What it does not do: it does not make a site safe.** People repair the leak, stop a machine, say no to a badly prepared job. A tool can even give false comfort, with green screens and slippery floors. It helps on one condition: that what is reported gets dealt with.`,
      ] },
      { heading: 'Reporting a danger in a few taps, and getting an answer', body: [
        `A form with twenty fields will be filled in by three people. Reporting has to be simpler than a voice message, or the voice message wins.`,
      ], preOrdered: [
        `**Open.** One big “Report” button, or a QR code stuck up in the area, which fills in the place by itself.`,
        `**Show.** A photo, or a dictated sentence. You can circle the danger with a finger.`,
        `**Place.** The area is suggested; you correct it by touching the plan.`,
        `**Say whether it is urgent:** “somebody could get hurt now”. This choice does not replace the alarm or the call: the screen first shows the company’s instruction.`,
        `**Send.** With or without network. The rest, the family, the severity, the owner, is completed by someone on the HSE team.`,
      ], after: [
        `**Anonymous or not? The company decides, and the screen says so.** Anonymity lets people speak who fear a remark; it also makes it impossible to ask a question back. A good compromise: the name visible only to the HSE officer, plus an anonymous option with a tracking number. If the option exists, it must be true: no name, no phone number, no device kept in the database.`,
        `**The person who reports gets three answers back:** “received”, “given to maintenance for Thursday”, “repaired, here is the photo”. And when the answer is no, that is written too, with the reason. With no answer, people report once, then go quiet. How to keep a usable photo, with its time and place, is explained in [photos that hold up as proof](${L.photos}).`,
      ] },
      { heading: 'Near misses: when the number goes up, it is good news first', body: [
        `A near miss is an event where nobody was hurt and somebody could have been: the pallet that fell just beside, the forklift that stopped just in time. It is the most useful information on a site, and the easiest to lose, because there is nothing to treat.`,
        `**Move the months forward, and watch the two lines cross.**`,
      ], visual: 'mois', after: [
        `In the constructed example, 30 known dangers are open at the start. The first month brings 4 reports, the sixth 24. From a distance, things are getting worse. Up close, 94 reports were received in six months, 116 dangers were dealt with, and 8 are still open: 30 + 94 − 116 = 8. **The site has not become more dangerous. It has become more visible.**`,
        `Three precautions for that rise to happen:`,
      ], ordered: [
        `**Warn management before starting.** A director surprised by the curve will ask for it to go down, and it will: people will stop writing.`,
        `**Never reward silence.** A bonus for “zero reports” buys silence. Thank people for the useful report.`,
        `**Look at the two lines together:** what comes in and what stays open. If reports go up and open dangers go up too, hands are missing, not reports.`,
      ] },
      { heading: 'Action plan software: one owner, one date, one proof, one check', body: [
        `The action plan is where most HSE efforts run out of breath. Good decisions are made in the meeting. Then every action loses something on the way.`,
        `**Loosen a joint and see what leaks. Twenty actions go in at the top.**`,
      ], visual: 'actions', after: [
        `In the constructed example, with an owner and a date but no proof and no check, 13 actions out of 20 are really settled. With the four joints tight, there are 18, and the last 2 are under way, for all to see. With no joint at all, a single one. Here is what the software does at each joint.`,
      ], ordered: [
        `**One owner, and only one.** “Maintenance” is not a name. The person receives the action and can refuse it with a reason; it then goes back to whoever gave it.`,
        `**A chosen date, not a default one.** Postponing is allowed, with a visible reason. An action postponed three times goes up to the director.`,
        `**A proof:** a photo taken from the same spot as the first, a work order, a measurement. The two photos are shown side by side.`,
        `**A check by somebody else,** on the spot. The person who made the repair does not close their own action.`,
        `**Reopening if the danger comes back.** Same place, same family: the software suggests reopening the old record, with its history, instead of creating a new one. A record reopened twice says the oil was wiped and the leak was not repaired.`,
        `**A measure in the meantime.** When the repair needs a part, the action also carries what protects people today: a barrier, a shutdown, another way round.`,
      ] },
      { heading: 'Risk management software: a register by workplace and task, on your own grid', body: [
        `A risk register written once and put away in a cupboard protects nobody. It becomes useful when it reads by workplace (“press 2”) and by task (“change the tool”), and when it changes after an action.`,
        `**A person loads pallets at the edge of a mezzanine. Choose a measure, and watch the score move.**`,
      ], visual: 'risque', after: [
        `The score here is a probability from 1 to 5 multiplied by a severity from 1 to 5. Changing nothing: 4 × 5 = 20. A sign: 3 × 5 = 15, still in the “act now” area. A guard rail: 2 × 5 = 10; falling would be just as serious but becomes less likely. The pallet prepared on the ground: 2 × 2 = 4, and another risk appears, the forklift going by. It is scored in turn. What the software holds around that grid:`,
      ], ordered: [
        `**Your grid, not its own.** Number of levels, words, thresholds, colours: the company writes them, with a sentence explaining each level. Otherwise two people give two scores to the same edge.`,
        `**A score before, a score after.** The second is given only once the measure has been seen on site, not when it is promised.`,
        `**The order of the questions:** can the task be removed or moved away? If not, can it be protected for everyone? If not, an item of equipment, an instruction, a sign?`,
        `**A review triggered** by a report, a new machine, an accident, or a date you set.`,
        `**One version per change:** who scored, when, and why the score went down.`,
        `**A short sheet for the workplace:** three risks, three gestures, in the team’s language, opened by the machine’s QR code.`,
      ] },
      { heading: 'The inspection round: questions by area, no network needed, nobody followed', body: [
        `The paper round has a well-known flaw: it can be done sitting down. A round on a phone has the same flaw if it is only a list of boxes. It must be easier to do on the spot than at the office.`,
        `**Here is the plan of a workshop. The same danger appears on it twice.**`,
      ], visual: 'ronde', after: [
        `In the constructed example, the oil near the compressor is seen on Monday at point 6, then on Thursday. For two sheets of paper, those are two remarks. For the software, it is one single action, reopened. Here is how the round is built.`,
      ], ordered: [
        `**Questions that depend on the area.** At the dock: the wheel chock, the lighting, the walkway. At the compressor: the leak, the pressure, the noise. Not thirty identical questions everywhere.`,
        `**Three answers:** “good”, “to deal with”, “not looked at”. The third is honest, and useful.`,
        `**A photo only where it helps:** on an anomaly, or on a point the company has chosen. A compulsory photo for every box gives you photos of the ceiling.`,
        `**Everything works with no network.** The round is loaded before leaving, answers stay in the phone and go later, only once, as explained in [offline app and synchronisation](${L.horsligne}).`,
        `**A tag to read at each point:** a QR code or a contactless chip. It says somebody was there, at that time.`,
        `**A question whose answer is on the spot:** “what pressure do you read?” Nobody makes that up for long from an office.`,
        `**The rhythm of the readings.** A round of 8 points takes 34 minutes on Monday and 33 on Thursday; 8 answers in 1 minute call for a conversation. The software points out the gap, a person talks about it.`,
      ] },
      { heading: 'Protective equipment: who has what, in what size, since when', body: [
        `Many companies know how many helmets they bought. Few know who wears one, which one, and since when. One card per person settles the question.`,
        `**Choose the planned work: the screen compares what it calls for with what the person has.**`,
      ], visual: 'carte', after: [
        `In the constructed example, this person’s 4 items for unloading a truck are valid. For work at height, 3 out of 4: the harness is past its date. For sanding, 4 out of 5: the mask was never handed over. The card is built like this:`,
      ], ordered: [
        `**A list by trade and by task,** written by the company.`,
        `**A handover signed with a finger,** with the size, the date and the item’s number when it has one.`,
        `**A replacement or inspection date set by you,** from your own rules and the maker’s instructions. The software does not invent it.`,
        `**A return:** worn out, lost, too small. Gloves that are always too small are not worn; that is purchasing information.`,
        `**Stock connected to the handover:** giving out a pair of size 43 shoes takes it off the shelf, and the store knows which sizes to order.`,
        `**A leaving list:** when a person changes workplace or leaves the company, the screen says what they return and what they need.`,
      ] },
      { heading: 'Work permit and briefing: the steps before a risky job', body: [
        `Welding near a store, entering a tank, working on a roof or on an electrical cabinet: before such jobs, the company has its own steps. The software does not decide which ones. It makes sure none is skipped in silence.`,
      ], preOrdered: [
        `**The request:** what work, where, when, with which team.`,
        `**The conditions:** the list the company wrote for this type of work. Each line is ticked on the spot, with a photo when one is asked for.`,
        `**Equipment and people:** the screen reads the cards and shows what is missing.`,
        `**The conflict:** two jobs that do not go together, in the same place at the same hour, are shown side by side. Somebody decides.`,
        `**The agreement:** the authorised person signs, for one area and set hours. The software never signs in their place.`,
        `**The briefing:** a few sentences, pictograms, and those present signing on the same phone.`,
        `**The end:** the job is handed back, the area looked over, the permit closed. A permit past its hour and not closed is shown first.`,
      ], after: [
        `**One building rule: the screen can block an incomplete permit from being issued, it cannot hold back a hand.** So the complete path has to be short. If it takes longer than the job itself, the job will be done without it. And everyone is allowed to stop: a “we stop” button, with no justification to write at that moment.`,
      ] },
      { heading: 'Visitors and subcontractors: a briefing received, valid until a date', body: [
        `A subcontractor’s team arrives at seven. The guard has a list of names, the project manager is on the road, and the safety briefing will be “explained on site”. Later, nobody can say who heard it.`,
      ], list: [
        `**A link before the visit:** a few screens in the person’s language, with the site’s dangers, the forbidden areas, the assembly point, and three simple questions.`,
        `**A validity you choose.** The software keeps the end date and gives notice beforehand, both to the subcontractor and to your own person in charge.`,
        `**A check at the gate:** the guard reads a code and sees “briefing received” or “to do here”. The guard sees nothing else.`,
        `**A version of the briefing.** If the traffic plan changes, those who received the old one see it again.`,
        `**Who is here, now:** who came in and has not gone out, to call the roll at the assembly point.`,
        `**The same right to report:** a subcontractor often sees what regulars no longer see.`,
      ], after: [
        `The link with a turnstile or a badge reader is described in [time clock and access control](${L.acces}), and the life of a building site with its teams in [software for construction companies](${L.btp}).`,
      ] },
      { heading: 'Work accident software: a form that keeps the facts', body: [
        `After an accident, the person comes first. No screen goes before that. Then comes a difficult moment: facts fade fast, stories mix, and people look for someone responsible before they have understood.`,
      ], preOrdered: [
        `**A very short first form:** where, when, who has been told, is the area protected. It opens from the team leader’s phone.`,
        `**Facts, separate from opinions.** “The ladder was standing on a pallet” is a fact. “He was not careful” is an opinion. Two different fields.`,
        `**A timeline:** what happened before, during, after, with photos of the place, not of the person.`,
        `**Witnesses, one by one,** in their own words, without one reading the other.`,
        `**Causes, without looking for a culprit:** why was the ladder there? Why was there no other means? You go on until you reach something the company can change.`,
        `**Connected actions,** with the same four joints, and one question asked every time: where else, on our sites, does the same situation exist?`,
      ], after: [
        `The form also keeps the link with past reports from that area. It is sometimes uncomfortable to read, and that is where the lesson lies. **What must be declared, to whom and how is not the software’s business:** the company’s HSE officer, doctor and adviser know. The tool gives them a clear, dated and complete file.`,
      ] },
      { heading: 'Who sees what: health information, roles and the log', body: [
        `An HSE tool contains sensitive things: an injury, a name in a statement, a report that criticises a manager. If it is open to everyone, nothing true will be written in it any more.`,
      ], list: [
        `**The operator** reports, sees their own reports, equipment and instructions.`,
        `**The team leader** sees their area, their rounds, their actions, their permits.`,
        `**The HSE officer** sees the sites they are in charge of and sets the lists, the grid and the dates.`,
        `**The director** sees trends and what is stuck, not health details.`,
        `**The subcontractor** sees their briefing and their own actions.`,
        `**Personal and medical information** sits in a separate part, open to a few named people. Ideally it is not put there at all: an accident can be analysed without a diagnosis.`,
        `**The log** records who read a sensitive record, who changed a risk score, who closed an action. It cannot be erased.`,
      ], after: [
        `You also decide, from the start, how long each piece of information is kept and what then becomes anonymous. How rights are built is detailed in [roles, rights and audit log](${L.roles}).`,
      ] },
      { heading: 'Environment: waste, meters, spills', body: [
        `The E in HSE is often a separate spreadsheet, filled in by one person. It is better off in the same tool, because the same teams walk past the same bins.`,
      ], list: [
        `**Waste:** the family, the weight or volume, the area, the collection, the slip photographed. You see what goes out, from where, and what has been waiting too long.`,
        `**Meters:** water, electricity, fuel, gas. You type the figure you read with a photo of the dial; the screen works out the gap with the previous reading and asks for confirmation if it looks odd.`,
        `**Spills:** a report with two more questions, the product and the estimated quantity, then the same actions.`,
        `**Stored products:** where they are, their sheet opened by a QR code, and those the company does not want to see side by side.`,
        `**Units are kept.** A reading in litres and another in cubic metres are not added up without a written conversion.`,
      ], after: [
        `Consumption that rises at night, when nobody is working, deserves a round. That is the point of having everything in one place: the reading opens the action.`,
      ] },
      { heading: 'Gas, noise and temperature sensors: what they see, and what they hide', body: [
        `A sensor watches one point, all the time. A person watches everything, from time to time. The two complete each other, as long as they are not confused.`,
      ], list: [
        `**Useful:** a room temperature, a ventilation that has stopped, a fire door left open, a noise level that changes, a pump running for too long.`,
        `**Misleading:** a sensor placed where it is easy to plug in and not where the danger is; a sensor never checked; a broken sensor that shows its last good value.`,
        `**The display rule:** “no news” is never shown in green. The screen gives the time of the last measurement and the date of the last inspection.`,
        `**The limit not to cross:** protecting people against gas or fire rests on equipment made for that, with its own alarm, installed and inspected by specialists. HSE software keeps its history; it does not replace it.`,
      ], after: [
        `Start with one sensor, on a danger your rounds already know. Choosing an integrator and a pilot area is described in [IoT companies in Algeria](${L.iot}).`,
      ] },
      { heading: 'A screen for gloves, sunlight, two languages and no network', body: [
        `The tool will be judged at the workshop door, not in the meeting room. One hand in a glove, the other on a rail, sunlight on the glass.`,
      ], list: [
        `**Large buttons,** one question per screen, strong contrasts.`,
        `**Pictograms with short words,** never pictograms alone: a newcomer does not guess them all.`,
        `**Arabic or French, as each person chooses,** and the same record readable in both. The trade words are those of your own workshop: they are collected with your teams. That work is described in [an app in Arabic and in French](${L.arabe}).`,
        `**Voice,** to describe what you see, with the text written beside it, which you can correct.`,
        `**A team phone:** not everyone has their own, and some areas forbid it. A short code or a badge is enough to say who is speaking; near an explosion hazard, only a device made for that area goes in.`,
        `**An honest status:** “kept in the phone”, then “sent”. Never a wheel that spins.`,
      ], after: [
        `Have three people from the workshop try the screen, without explaining anything. Where they hesitate, the screen is wrong.`,
      ] },
      { heading: 'Alerts that people do not end up muting', body: [
        `A manager who gets forty notifications a day reads none. The important one arrives in the middle of the others and is lost. Fewer alerts, better addressed.`,
      ], preOrdered: [
        `**An alert calls for a gesture.** If nobody has anything to do, it is a line in the morning summary.`,
        `**One person, not a group.** Everyone thinks the other has read it.`,
        `**Three levels,** no more: right now, today, in the summary.`,
        `**An “I am on it” button** in the message. With no answer, the alert goes to the next person, in the order you wrote.`,
        `**Grouping:** the same sensor or the same area does not shout twenty times.`,
        `**A review:** every month, ignored alerts are looked at and the useless ones removed.`,
      ], after: [
        `**An emergency never depends on a notification.** The alarm, the internal number and the voice come first. The app records; it does not sound the alarm in place of the siren.`,
      ] },
      { heading: 'The dashboard: what a director should look at', body: [
        `“180 days without an accident.” The sign is proud, and it is fragile. It does not say whether people work better, whether they were lucky, or whether they no longer dare to write anything. In the first figure, it shows 30 days in the very month when 28 dangers are open.`,
      ], list: [
        `**Open dangers, and the age of the oldest.** That is the first line.`,
        `**Actions with no owner, with no date, postponed, reopened.** Four small numbers that say where to step in.`,
        `**Reports received by site and by team,** to look for silence, not to compare people. A team that never writes deserves a visit.`,
        `**What keeps coming back:** the three places and the three families most often reopened.`,
        `**Rounds done, late, to be looked at again.**`,
        `**The highest risks,** and since when.`,
        `**Accidents, always, with their actions.** They are not hidden; they are not left on their own either.`,
      ], after: [
        `Each number opens onto the list behind it. The monthly report then comes out of the tool, with sentences added by a person, and the HSE officer goes back to the field. **A director’s best question in front of this screen is not “how many?”, it is “what do you need to close this one?”.**`,
      ] },
      { heading: 'QHSE: what quality adds, in brief', body: [
        `QHSE software puts quality beside safety and environment. The mechanisms are alike: a finding, a cause, an action, a check. The objects differ: quality is about a product or service that does not conform, complaints, documents in force, audits.`,
        `**Share the action plan and the roles; keep the records apart.** A paint defect and an open mezzanine edge must not wait in the same list, at the same rank. For non-conformities, documents and internal audits, see the page on [quality management software](${L.qualite}).`,
      ] },
      { heading: 'AI in its place: sort, connect, summarise, never decide alone', body: [
        `A language model is at ease with what clutters an HSE officer’s day: short, dictated sentences, in two languages, with mistakes. It is not at ease with the danger itself, which it has never seen.`,
      ], list: [
        `**Sort:** suggest the area, the family, the team to tell, from the text and the photo. A person confirms.`,
        `**Connect:** “this report looks like two others, at the same compressor”. That is how Monday’s oil finds Thursday’s.`,
        `**Translate and tidy up** a dictated sentence, always keeping the original.`,
        `**Summarise the month** from the records, with a link to each one. A sentence with no record behind it is removed.`,
        `**What it never does alone:** give a risk score, authorise a job, close an action, say a place is safe, name someone responsible for an accident.`,
      ], after: [
        `The content is sensitive. A model can run privately, on your servers or in Europe, instead of going through a service open to everyone.`,
      ] },
      { heading: 'Taking over the spreadsheets and starting with a single workshop', body: [
        `You already have data: a risk register, an equipment list, round reports, an action plan. Taking everything over would be a mistake. So would taking nothing.`,
      ], preOrdered: [
        `**Walk round once** with the HSE team and an operator, plan in hand. You come out with the areas, their real names and the dangers already known.`,
        `**Take over what is alive:** actions still open, current risks, equipment worn today. Past years stay in an archive, readable.`,
        `**Clean up the names.** “Workshop 2”, “Wksp 2” and “the small workshop” are one place. The method is in [taking over your Excel data](${L.donnees}).`,
        `**Open reporting and the action plan, in one workshop only.** Nothing else. These two parts give a result the teams can see.`,
        `**Close the first actions quickly and show them.** Trust is won with a repaired leak, not with a poster.`,
        `**Add the round, then the equipment,** then permits, then the other sites. Each part arrives once the previous one is in use.`,
        `**Stop the old file,** on an announced date. Two tools side by side means two truths.`,
      ], after: [
        `**A sign that the start is going well:** reports come from people the HSE team did not know.`,
      ] },
      { heading: 'The best HSE software: how to compare, and when to have one built', body: [
        `What is the best HSE software in Algeria? We rank nobody. The right tool is the one your workshop still uses when nobody is asking for it. There are two paths.`,
      ], list: [
        `**A ready-made product** suits you if your ways of working are close to its own, if your teams accept its words, and if it can really be used in Arabic and with no network. You start with what already exists.`,
        `**Software built for you** suits you if you have several trades or several sites, your own permits, many subcontractors, tools to connect (store, maintenance, badges, sensors), or data to keep on your premises.`,
        `**A mix is possible:** keep the maintenance or staff product you have, and build around it the field part that is missing.`,
        `**To find companies to consult,** start from pages that give their criteria and their sources: [top IT companies in Algeria](${L.listTop}), [custom software development](${L.listSur}), [industrial automation](${L.listAuto}) for sensors and controllers, and [time clocks and access control](${L.listAcces}) for the site entrance.`,
      ], after: [
        `None of these pages is a list of HSE software: they describe companies. In front of every candidate, ours included, make eight requests, on a phone, in the workshop.`,
      ], ordered: [
        `**Report a danger wearing gloves,** in Arabic, with no help.`,
        `**Cut the network,** do a round, switch it back on: did everything arrive, only once?`,
        `**Try to close your own action** with no proof. The tool should refuse.`,
        `**Report the same place twice.** What does the screen suggest?`,
        `**Change the risk grid yourself,** without calling anyone.`,
        `**Open an accident form with a team leader’s account.** What do they see that they should not?`,
        `**Ask for your data,** all of it, photos included, in a format that can be read again.`,
        `**Ask who owns the code and the accounts,** and what happens if you leave.`,
      ] },
      { heading: 'Symloop: the HSE tool built around your sites', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects and builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `An HSE tool calls for exactly that combination: a field app that works with no network, a web platform for the person in charge, strict rights, and AI kept in its place. Here is what you receive when you work with us.`,
      ], list: [
        `**A written scope before starting.** The areas, the records, the roles, the grid, the languages, and what is not included. You know what you are buying.`,
        `**A demo every two weeks.** On a phone, with your areas and your words. Your teams correct the tool while it is being built.`,
        `**The code and the accounts in your name.** The tool belongs to you, and you remain free to change provider.`,
        `**Mobile, web and AI in the same team.** The “Report” button, the action plan and the director’s dashboard move forward together.`,
        `**A private AI if you want one.** Symloop deploys a language model on your servers or in Europe.`,
        `**A rating you can check.** Symloop is rated 5.0 on the Clutch directory.`,
      ], after: [
        `The workshop, the rounds and the numbers on this page are constructed examples; they describe no client. Symloop is the right choice if you have several sites, teams in the field and a way of working that a standard product would ask you to give up. Your HSE officer keeps the rules; we build the tool that brings them to life.`,
        `For the details: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: how many sites and which teams, how a danger is reported today, and the file you no longer want to keep. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is HSE software?', a: `It is the tool where a company keeps what concerns health, safety and the environment: danger reports, near misses, the action plan, the risk register, rounds, protective equipment, permits, accidents and readings. It connects these elements and keeps who does what, for when, and what has been checked.` },
        { q: 'What is the difference between HSE software and QHSE software?', a: `QHSE software adds quality: non-conformities, complaints, documents in force, audits. The action plan and the roles can be shared, but it is better to keep the records apart, so that a danger does not wait behind a product defect.` },
        { q: 'Does HSE software make a site safer?', a: `Not by itself. People repair, stop and decide. The software keeps a reported danger from being forgotten, shows what is still open and what keeps coming back. If reports are not dealt with, it only counts them.` },
        { q: 'Why do near misses go up once the tool is in place?', a: `Because people start writing them down. In the page’s constructed example, reports go from 4 to 24 a month while open dangers go from 28 to 8. The two lines have to be read together: what comes in and what stays open.` },
        { q: 'Can a danger be reported anonymously?', a: `Yes, if the company decides so. Anonymity helps those who fear a remark, but makes it impossible to ask a question back. Both can be offered, with a tracking number for the anonymous version. In that case neither the name, nor the phone number, nor the device may be recorded.` },
        { q: 'How do you make an HSE action plan that moves forward?', a: `An action has one single owner, a date, a proof and a check by another person. In the constructed example, 18 actions out of 20 are really settled with these four elements, 13 if the proof and the check are forgotten, a single one if everything is forgotten. If the danger comes back, the action is reopened.` },
        { q: 'How do you score a risk?', a: `Often by multiplying a probability by a severity, on a grid the company defines. In the constructed example, work at the edge of an open mezzanine is worth 4 × 5 = 20; a sign brings it down to 15, a guard rail to 10, and doing the task on the ground to 4. It is scored again after the measure has been seen on site.` },
        { q: 'How can you tell whether a round was really done?', a: `A tag to read at each point, a question whose answer is on the spot, and the rhythm of the readings. In the constructed example, a round of 8 points takes 34 or 33 minutes; 8 answers in 1 minute call for a conversation. There is no need to follow people’s position.` },
        { q: 'Does the HSE app work without internet?', a: `It has to. The round, the instructions and the equipment cards are loaded before leaving; reports and photos stay in the phone and go when the network is back, only once. The screen clearly says what has been sent and what is waiting.` },
        { q: 'What should a work accident form contain?', a: `The place, the time, the facts kept apart from opinions, a timeline, the statements, the causes the company can change and the actions. Health information stays separate, for a few named people. What must be declared and how is a matter for your HSE officer, your doctor and your adviser.` },
        { q: 'Can AI assess a danger?', a: `It can sort reports, find similar ones, translate and summarise. It must not give a risk score, authorise a job or close an action alone: it has not seen the place. A person always confirms.` },
        { q: 'Who can build HSE software in Algeria, and how much does it cost?', a: `A development company able to build both an offline field app and a web platform with strict rights. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for this. This page gives no price. The scope depends on the number of sites, the modules, the languages, the tools to connect and the sensors; it shrinks when you start with reporting and the action plan of a single workshop. The price is written before signing, next to what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'The site has not become more dangerous. It has become more visible.' },
      { after: 10, text: 'You look for a cause the company can change, not for a person to accuse.' },
    ],
    cta: { eyebrow: 'Your HSE tool', title: 'Let’s talk about the danger everybody knows and nobody has taken on', body: 'Send three lines: your sites and your teams, how a danger is reported today, and the file you no longer want to keep. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.qualite, kind: 'Quality', name: 'Quality management software: non-conformities, corrective actions, audits' },
      { href: L.btp, kind: 'Building site', name: 'Software for construction companies: quotes, sites, purchasing, attendance' },
      { href: L.iot, kind: 'Sensors', name: 'IoT companies in Algeria: choosing an integrator and a pilot line' },
      { href: L.horsligne, kind: 'No network', name: 'Offline app: local database, sending queue, conflicts' },
      { href: L.photos, kind: 'Proof', name: 'Photos that hold up as proof: time, place, sending, access' },
      { href: L.acces, kind: 'Access', name: 'Biometric time clock and access control' },
    ] },
  },
  ar: {
    kind: `الصحة والسلامة والبيئة · الإبلاغ عن خطر، والحوادث الوشيكة، وخطة الإجراءات، وسجلّ المخاطر، وجولات التفتيش، ومعدّات الوقاية، وأذون العمل والتعليمات، والزوّار ومؤسسات المناولة، وبطاقة الحادث، والبيئة، والحسّاسات، والميدان دون شبكة، والتنبيهات، ولوحة القيادة · الجزائر · ${I('2027')}`,
    title: `برنامج HSE للصحة والسلامة والبيئة في الجزائر (2027): البلاغات والمخاطر والجولات ومعدّات الوقاية والحوادث الوشيكة وخطة الإجراءات، وكيف يُبنى`,
    dek: `برنامج ${I('HSE')}: كثيراً ما تبحث عنه المؤسسة يوم يُبلَّغ عن المكان الخطر نفسه ثلاث مرات برسالة صوتية ولا يتولّاه أحد. الحوادث الوشيكة تُروى أمام آلة القهوة ولا تُكتب أبداً. وجولة التفتيش ورقة تُملأ في المكتب. والخوذات تُوزَّع ولا يعرف أحد من أخذ ماذا. والإجراءات التي تقرّرت بعد حادث نائمة في عرض تقديمي. وتقرير الشهر يُبعد مسؤول السلامة عن الميدان. تشرح هذه الصفحة، شاشة بعد شاشة، كيف تُبنى أداة للصحة والسلامة والبيئة حول فرق حقيقية: عدة مواقع، وقفازات، وشبكة ضعيفة، ولغتان، ومؤسسات مناولة.`,
    publishedAt: `ديسمبر ${I('2026')}`, readTime: `${I('22')} دقيقة قراءة`, author: 'Symloop', about: ['برنامج HSE', 'تطبيق HSE', 'برنامج QHSE', 'برنامج الصحة والسلامة المهنية', 'برنامج إدارة المخاطر', 'برنامج خطة الإجراءات', 'برنامج حوادث العمل', 'الحوادث الوشيكة', 'جولات التفتيش', 'معدّات الوقاية الشخصية'],
    intro: [
      `**برنامج ${I('HSE')} للصحة والسلامة والبيئة هو المكان الواحد الذي يتحوّل فيه خطر شوهد في الميدان إلى إجراء له اسم وتاريخ ودليل وتحقّق، وتحفظ فيه المؤسسة أثر مخاطرها وجولاتها ومعدّاتها وحوادثها.** الحروف ${I('HSE')} اختصار للصحة والسلامة والبيئة؛ أما ${I('QHSE')} فتضيف إليها الجودة.`,
      `هذه الصفحة موجّهة إلى مسؤول الصحة والسلامة والبيئة وإلى مدير مصنع أو مؤسسة أشغال أو قاعدة لوجستية أو شركة طاقة أو خدمات في الجزائر. ربما بحثتم عن «برنامج السلامة المهنية» أو «تطبيق ${I('HSE')}» أو «برنامج إدارة المخاطر» أو «برنامج حوادث العمل»، أو بالفرنسية عن «${I('logiciel HSE')}». هذه كلها قطع من أداة واحدة.`,
      `**ما لا تفعله هذه الصفحة.** لا تشرح القانون ولا التصريحات ولا ما يخصّ الطب: هذه الأمور تعود إلى مسؤول السلامة في المؤسسة وطبيبها ومستشارها. ولا تعطي أي سعر. والورشة والأشخاص والأعداد الواردة هنا أمثلة مركّبة.`,
    ],
    sections: [
      { heading: `بقعة زيت، وثلاث رسائل، ولا أحد`, body: [
        `في يوم اثنين، في ورشة مركّبة للمثال، يرى عامل زيتاً على الأرض قرب الضاغط. يرسل رسالة صوتية إلى رئيس الفريق. لنتتبّع هذه البقعة: فهي تُظهر أين تضيع المعلومة.`,
      ], preOrdered: [
        `**يوم الاثنين،** يسمع رئيس الفريق الرسالة بين مكالمتين. ويظنّ أن فريق الصيانة على علم.`,
        `**يوم الثلاثاء،** يضع أحدهم رملاً فوقها. لم تعد البقعة ظاهرة، والتسرّب ما زال موجوداً.`,
        `**يوم الخميس،** رسالة ثانية من شخص آخر في مجموعة أخرى. ينزلق عامل المخزن ثم يتماسك، ويضحك من ذلك في وقت الراحة. ولا يُكتب شيء.`,
        `**يوم الجمعة،** تقول ورقة الجولة «الأرض نظيفة». وقد مُلئت في المكتب.`,
        `**يوم الاثنين التالي،** رسالة ثالثة. كل واحد ظنّ أن غيره يهتمّ بالأمر، وكان ظنّه بحسن نيّة.`,
      ], after: [
        `لم يكذب أحد، وكاد الجميع يفعلون شيئاً. كان ينقص أمر واحد: بطاقة مشتركة تبقى مفتوحة ما دام الخطر موجوداً. والأغلب أن ثغراتكم تشبه هذه: خوذات سُلّمت دون أثر، وفريق مناولة دخل دون تعليمات مسجّلة، وإجراءات تقرّرت بعد حادث وبقيت في عرض تقديمي، ويومان من النسخ واللصق قبل كل تقرير.`,
      ] },
      { heading: `ما يحفظه برنامج ${I('HSE')}، وما لا يفعله`, body: [
        `في جملة واحدة: **يحفظ ما شوهد، وما تقرّر، ومن ينجزه، وما جرى التحقّق منه.** وبالتفصيل، يربط برنامج تسيير الصحة والسلامة والبيئة سبعة أشياء.`,
      ], list: [
        `**البلاغ:** خطر، أو حادث وشيك، أو فكرة، مع مكان وصورة.`,
        `**الإجراء:** ما تقرّر، ومن ينجزه، ومتى، وبأي دليل.`,
        `**الخطر المسجَّل:** لكل منصب عمل ولكل مهمة، ما قد يحدث وما هو موجود للوقاية منه.`,
        `**الجولة:** النقاط التي يجب النظر إليها، منطقة بمنطقة، وما وُجد فيها.`,
        `**الشخص:** معدّاته، والتعليمات التي تلقّاها، وما تأذن له به المؤسسة؛ ولا ملفّه الطبي أبداً.`,
        `**الواقعة:** الحادث، وقائعه وأسبابه والإجراءات التي تخرج منه.`,
        `**القراءة:** نفايات، أو عدّاد، أو انسكاب، أو حسّاس.`,
      ], after: [
        `القيمة في الروابط. جولة تجد زيتاً؛ والزيت يفتح إجراءً؛ والإجراء يدعو إلى مراجعة خطر ذلك المنصب؛ والخطر يغيّر جولة الأسبوع التالي. أما في أربعة ملفات منفصلة، فهذه الروابط موجودة في رأس شخص واحد.`,
        `**ما لا يفعله: لا يجعل الموقع آمناً.** الأشخاص هم الذين يصلحون التسرّب، ويوقفون الآلة، ويقولون لا لعمل سيّئ التحضير. بل قد تعطي الأداة طمأنينة كاذبة، بشاشات خضراء وأرض زلقة. وهي تساعد بشرط واحد: أن يُعالَج ما يُبلَّغ عنه.`,
      ] },
      { heading: `الإبلاغ عن خطر بلمسات قليلة، والحصول على جواب`, body: [
        `استمارة من عشرين خانة سيملؤها ثلاثة أشخاص. يجب أن يكون البلاغ أسهل من رسالة صوتية، وإلا فازت الرسالة الصوتية.`,
      ], preOrdered: [
        `**افتح.** زرّ كبير «بلّغ»، أو رمز ${I('QR')} ملصق في المنطقة يملأ المكان وحده.`,
        `**أظهِر.** صورة، أو جملة منطوقة. ويمكن رسم دائرة حول الخطر بالإصبع.`,
        `**حدّد المكان.** تُقترح المنطقة، وتُصحَّح بلمس المخطّط.`,
        `**قل هل الأمر عاجل:** «قد يُصاب أحد الآن». هذا الاختيار لا يعوّض الإنذار ولا المكالمة: تعرض الشاشة أولاً تعليمة المؤسسة.`,
        `**أرسل.** بشبكة أو دونها. أما الباقي، أي الصنف والخطورة والمسؤول، فيُكمله شخص من فريق السلامة.`,
      ], after: [
        `**بلاغ دون اسم أم باسم؟ المؤسسة تقرّر، والشاشة تقول ذلك.** إخفاء الاسم يشجّع من يخشى ملاحظة على الكلام؛ لكنه يمنع أيضاً من طرح سؤال عليه. والحلّ الوسط الجيّد: اسم لا يراه إلا مسؤول السلامة، وخيار دون اسم مع رقم للمتابعة. وإذا وُجد هذا الخيار فيجب أن يكون صادقاً: لا اسم ولا رقم هاتف ولا جهاز محفوظ في قاعدة البيانات.`,
        `**ومن يُبلّغ يتلقّى ثلاثة ردود:** «وصل»، ثم «أُسند إلى الصيانة ليوم الخميس»، ثم «أُصلح، وهذه الصورة». وحين يكون الجواب لا، يُكتب هو أيضاً مع السبب. ودون ردّ يُبلّغ الناس مرة ثم يسكتون. أما كيف تبقى الصورة صالحة للاستعمال، بوقتها ومكانها، فمشروح في [الصور التي يُعتدّ بها](${L.photos}).`,
      ] },
      { heading: `الحوادث الوشيكة: ارتفاع العدد خبر جيّد في البداية`, body: [
        `الحادث الوشيك واقعة لم يُصَب فيها أحد، وكان يمكن أن يُصاب: منصّة خشبية سقطت بجانب عامل، ورافعة شوكية توقّفت في آخر لحظة. وهي أنفع معلومة في الموقع، وأسهلها ضياعاً، لأنه لا شيء فيها يحتاج إلى علاج.`,
        `**قدّموا الأشهر، وانظروا إلى الخطّين وهما يتقاطعان.**`,
      ], visual: 'mois', after: [
        `في المثال المركّب، يوجد في البداية ${I('30')} خطراً معروفاً ومفتوحاً. يأتي الشهر الأول بـ${I('4')} بلاغات، والسادس بـ${I('24')}. من بعيد يبدو الوضع أسوأ. ومن قريب، وصل ${I('94')} بلاغاً في ستة أشهر، وعولج ${I('116')} خطراً، وبقيت ${I('8')} أخطار مفتوحة: ${I('30 + 94 − 116 = 8')}. **لم يصبح الموقع أكثر خطورة، بل صار أوضح للعين.**`,
        `ثلاثة احتياطات كي يحدث هذا الارتفاع:`,
      ], ordered: [
        `**أخبروا الإدارة قبل البدء.** المدير الذي يفاجئه المنحنى سيطلب أن ينخفض، وسينخفض فعلاً: سيتوقّف الناس عن الكتابة.`,
        `**لا تكافئوا الصمت أبداً.** مكافأة على «صفر بلاغ» تشتري الصمت. اشكروا البلاغ النافع.`,
        `**انظروا إلى الخطّين معاً:** ما يصل وما يبقى مفتوحاً. إذا ارتفعت البلاغات وارتفعت معها الأخطار المفتوحة، فالناقص هو الأيدي لا البلاغات.`,
      ] },
      { heading: `برنامج خطة الإجراءات: مسؤول وتاريخ ودليل وتحقّق`, body: [
        `خطة الإجراءات هي المكان الذي تتعب فيه أغلب جهود السلامة. تُتّخذ قرارات جيّدة في الاجتماع، ثم يفقد كل إجراء شيئاً في الطريق.`,
        `**أرخوا وصلة، وانظروا ماذا يتسرّب. عشرون إجراءً تدخل من الأعلى.**`,
      ], visual: 'actions', after: [
        `في المثال المركّب، بمسؤول وتاريخ لكن دون دليل ولا تحقّق، يُسوّى فعلاً ${I('13')} إجراءً من ${I('20')}. وحين تُشدّ الوصلات الأربع يصير العدد ${I('18')}، والإجراءان الباقيان قيد الإنجاز أمام أعين الجميع. ودون أي وصلة، إجراء واحد فقط. وهذا ما يفعله البرنامج عند كل وصلة.`,
      ], ordered: [
        `**مسؤول واحد لا أكثر.** «الصيانة» ليست اسماً. يتلقّى الشخص الإجراء، ويستطيع رفضه مع ذكر السبب، فيعود إلى من أسنده.`,
        `**تاريخ مختار، لا تاريخ آلي.** التأجيل مسموح بسبب ظاهر. والإجراء الذي أُجّل ثلاث مرات يصعد إلى المدير.`,
        `**دليل:** صورة من المكان نفسه الذي أُخذت منه الأولى، أو أمر عمل، أو قياس. وتُعرض الصورتان جنباً إلى جنب.`,
        `**تحقّق يقوم به شخص آخر،** في عين المكان. من أصلح لا يُغلق إجراءه بنفسه.`,
        `**إعادة فتح إذا عاد الخطر.** المكان نفسه والصنف نفسه: يقترح البرنامج إعادة فتح البطاقة القديمة بتاريخها، بدل إنشاء بطاقة جديدة. والبطاقة التي أُعيد فتحها مرتين تقول إن الزيت مُسح وإن التسرّب لم يُصلَح.`,
        `**تدبير في الانتظار.** حين يحتاج الإصلاح إلى قطعة، يحمل الإجراء أيضاً ما يحمي الناس اليوم: حاجز، أو إيقاف، أو ممرّ آخر.`,
      ] },
      { heading: `برنامج إدارة المخاطر: سجلّ لكل منصب ومهمة، وشبكة تقييم خاصة بكم`, body: [
        `سجلّ المخاطر الذي يُكتب مرة ويوضع في خزانة لا يحمي أحداً. ويصير نافعاً حين يُقرأ حسب المنصب («المكبس ${I('2')}») وحسب المهمة («تغيير الأداة»)، وحين يتغيّر بعد كل إجراء.`,
        `**شخص يحمّل المنصّات الخشبية عند حافة طابق نصفي. اختاروا إجراءً، وانظروا إلى الدرجة وهي تتحرّك.**`,
      ], visual: 'risque', after: [
        `الدرجة هنا احتمال من ${I('1')} إلى ${I('5')} مضروب في خطورة من ${I('1')} إلى ${I('5')}. دون تغيير: ${I('4 × 5 = 20')}. لافتة: ${I('3 × 5 = 15')}، وتبقى في منطقة «تصرّف الآن». حاجز واقٍ: ${I('2 × 5 = 10')}؛ السقوط يبقى بالخطورة نفسها لكنه يصير أقلّ احتمالاً. تحضير المنصّة على الأرض: ${I('2 × 2 = 4')}، ويظهر خطر آخر هو مرور الرافعة الشوكية، فيُقيَّم بدوره. وهذا ما يحفظه البرنامج حول هذه الشبكة:`,
      ], ordered: [
        `**شبكتكم أنتم، لا شبكته.** عدد المستويات والكلمات والحدود والألوان: تكتبها المؤسسة، مع جملة تشرح كل مستوى. وإلا أعطى شخصان درجتين مختلفتين للحافة نفسها.`,
        `**درجة قبل ودرجة بعد.** لا تُعطى الثانية إلا بعد رؤية الإجراء في الموقع، لا عند الوعد به.`,
        `**ترتيب الأسئلة:** هل يمكن إلغاء المهمة أو إبعادها؟ وإلا، هل يمكن حماية الجميع منها؟ وإلا، فمعدّة أو تعليمة أو لافتة؟`,
        `**مراجعة يطلقها** بلاغ، أو آلة جديدة، أو حادث، أو تاريخ تحدّدونه.`,
        `**نسخة لكل تغيير:** من قيّم، ومتى، ولماذا انخفضت الدرجة.`,
        `**ورقة قصيرة للمنصب:** ثلاثة أخطار وثلاث حركات، بلغة الفريق، تُفتح برمز ${I('QR')} الموجود على الآلة.`,
      ] },
      { heading: `جولة التفتيش: أسئلة حسب المنطقة، دون شبكة، ودون تتبّع أحد`, body: [
        `للجولة على الورق عيب معروف: يمكن أن تُنجز جلوساً. وللجولة على الهاتف العيب نفسه إذا كانت مجرّد قائمة خانات. يجب أن يكون إنجازها في المكان أسهل من إنجازها في المكتب.`,
        `**هذا مخطّط ورشة. والخطر نفسه يظهر فيه مرتين.**`,
      ], visual: 'ronde', after: [
        `في المثال المركّب، يُشاهَد الزيت قرب الضاغط يوم الاثنين عند النقطة ${I('6')}، ثم يوم الخميس. في ورقتين منفصلتين هما ملاحظتان. وفي البرنامج إجراء واحد أُعيد فتحه. وهكذا تُبنى الجولة.`,
      ], ordered: [
        `**أسئلة تتغيّر حسب المنطقة.** عند الرصيف: سنّادة العجلات، والإنارة، والممرّ. وعند الضاغط: التسرّب، والضغط، والضجيج. لا ثلاثون سؤالاً متشابهاً في كل مكان.`,
        `**ثلاثة أجوبة:** «جيّد»، و«يحتاج إلى معالجة»، و«لم أنظر إليه». والثالث صادق ونافع.`,
        `**الصورة حيث تفيد فقط:** عند خلل، أو في نقطة اختارتها المؤسسة. أما صورة إجبارية لكل خانة فتعطيكم صوراً للسقف.`,
        `**كل شيء يعمل دون شبكة.** تُحمَّل الجولة قبل الانطلاق، وتبقى الأجوبة في الهاتف وتُرسل لاحقاً مرة واحدة، كما هو مشروح في [تطبيق دون اتصال والمزامنة](${L.horsligne}).`,
        `**علامة تُقرأ عند كل نقطة:** رمز ${I('QR')} أو شريحة دون تلامس. تقول إن شخصاً كان هنا في هذه الساعة.`,
        `**سؤال جوابه في المكان:** «ما الضغط الذي تقرؤه؟» لا أحد يخترعه طويلاً من مكتبه.`,
        `**إيقاع القراءات.** جولة من ${I('8')} نقاط تدوم ${I('34')} دقيقة يوم الاثنين و${I('33')} يوم الخميس؛ أما ${I('8')} أجوبة في دقيقة واحدة فتستدعي حديثاً. البرنامج يُظهر الفارق، والشخص هو من يتحدّث عنه.`,
      ] },
      { heading: `معدّات الوقاية الشخصية: من عنده ماذا، وبأي مقاس، ومنذ متى`, body: [
        `مؤسسات كثيرة تعرف كم خوذة اشترت. وقليل منها يعرف من يلبسها، وأيّها، ومنذ متى. بطاقة لكل شخص تحلّ المسألة.`,
        `**اختاروا العمل المقرّر: تقارن الشاشة ما يتطلّبه بما يملكه الشخص.**`,
      ], visual: 'carte', after: [
        `في المثال المركّب، يملك هذا الشخص المعدّات الـ${I('4')} الصالحة لتفريغ شاحنة. وللعمل في الارتفاع ${I('3')} من ${I('4')}: تجاوز حزام الأمان تاريخه. وللصنفرة ${I('4')} من ${I('5')}: لم تُسلَّم الكمامة قط. وهكذا تُبنى البطاقة:`,
      ], ordered: [
        `**قائمة لكل مهنة ولكل مهمة،** تكتبها المؤسسة.`,
        `**تسليم موقَّع بالإصبع،** مع المقاس والتاريخ ورقم المعدّة إن كان لها رقم.`,
        `**تاريخ استبدال أو فحص تحدّدونه أنتم،** انطلاقاً من قواعدكم ومن دليل الصانع. البرنامج لا يخترعه.`,
        `**إرجاع:** بالية، أو ضائعة، أو صغيرة. القفازات الصغيرة دائماً لا يلبسها أحد؛ وهذه معلومة تهمّ المشتريات.`,
        `**مخزون مربوط بالتسليم:** تسليم حذاء مقاس ${I('43')} يُخرجه من المخزن، فيعرف المخزن أي المقاسات يطلب.`,
        `**قائمة المغادرة:** حين يغيّر شخص منصبه أو يغادر المؤسسة، تقول الشاشة ما يُرجعه وما يحتاج إليه.`,
      ] },
      { heading: `إذن العمل والتعليمات: الخطوات قبل عمل خطر`, body: [
        `التلحيم قرب مخزن، أو دخول خزّان، أو العمل على سطح أو في خزانة كهربائية: قبل هذه الأشغال للمؤسسة خطواتها الخاصة. لا يقرّر البرنامج ما هي. بل يحرص على ألّا تُتجاوز واحدة منها في صمت.`,
      ], preOrdered: [
        `**الطلب:** أي عمل، وأين، ومتى، ومع أي فريق.`,
        `**الشروط:** القائمة التي كتبتها المؤسسة لهذا النوع من الأشغال. يُؤشَّر كل سطر في المكان، مع صورة حين تُطلب.`,
        `**المعدّات والأشخاص:** تقرأ الشاشة البطاقات وتُظهر ما ينقص.`,
        `**التعارض:** عملان لا يجتمعان، في المكان نفسه والساعة نفسها، يُعرضان جنباً إلى جنب. ويفصل فيهما شخص.`,
        `**الموافقة:** يوقّع الشخص المخوَّل، لمنطقة وساعات محدّدة. ولا يوقّع البرنامج مكانه أبداً.`,
        `**التعليمات:** بضع جمل ورموز مصوّرة، ويوقّع الحاضرون على الهاتف نفسه.`,
        `**النهاية:** يُسلَّم العمل، وتُعايَن المنطقة، ويُغلق الإذن. والإذن الذي انقضت ساعته ولم يُغلق يظهر أولاً.`,
      ], after: [
        `**قاعدة في البناء: تستطيع الشاشة منع إصدار إذن ناقص، ولا تستطيع أن تمسك يداً.** لذلك يجب أن يكون المسار الكامل قصيراً. فإذا كان أطول من العمل نفسه، أُنجز العمل دونه. والتوقّف مسموح للجميع: زرّ «نتوقّف»، دون تبرير يُكتب في تلك اللحظة.`,
      ] },
      { heading: `الزوّار ومؤسسات المناولة: تعليمات مسجّلة، صالحة إلى تاريخ`, body: [
        `يصل فريق من مؤسسة مناولة (مقاول من الباطن) على السابعة. عند الحارس قائمة أسماء، ومسؤول المشروع في الطريق، وتعليمات السلامة «ستُشرح في المكان». وبعد ذلك لا يستطيع أحد أن يقول من سمعها.`,
      ], list: [
        `**رابط قبل القدوم:** شاشات قليلة بلغة الشخص، فيها أخطار الموقع، والمناطق الممنوعة، ونقطة التجمّع، وثلاثة أسئلة بسيطة.`,
        `**مدة صلاحية تختارونها.** يحفظ البرنامج تاريخ النهاية، ويُنبّه قبله مؤسسة المناولة ومسؤولكم معاً.`,
        `**مراقبة عند المدخل:** يقرأ الحارس رمزاً فيرى «تلقّى التعليمات» أو «يتلقّاها هنا». ولا يرى شيئاً آخر.`,
        `**نسخة من التعليمات.** إذا تغيّر مخطّط السير، يراها من جديد من تلقّى النسخة القديمة.`,
        `**الحاضرون الآن:** من دخل ولم يخرج، للمناداة عند نقطة التجمّع.`,
        `**الحقّ نفسه في الإبلاغ:** كثيراً ما يرى عامل المناولة ما لم يعد أهل الموقع يرونه.`,
      ], after: [
        `الربط ببوّابة أو بقارئ بطاقات موصوف في [جهاز الحضور ومراقبة الدخول](${L.acces})، وحياة الورشة بفرقها في [برنامج مؤسسات البناء](${L.btp}).`,
      ] },
      { heading: `برنامج حوادث العمل: بطاقة تحفظ الوقائع`, body: [
        `بعد الحادث، الاهتمام أولاً بالشخص، ولا شاشة تسبق ذلك. ثم تأتي لحظة صعبة: الوقائع تُنسى بسرعة، والروايات تختلط، ويُبحث عن مسؤول قبل أن يُفهم ما جرى.`,
      ], preOrdered: [
        `**بطاقة أولى قصيرة جداً:** أين، ومتى، ومن أُخبر، وهل المنطقة محميّة. تُفتح من هاتف رئيس الفريق.`,
        `**الوقائع منفصلة عن الآراء.** «كان السلّم موضوعاً على منصّة خشبية» واقعة. و«لم ينتبه» رأي. خانتان مختلفتان.`,
        `**خطّ زمني:** ما جرى قبل ذلك وأثناءه وبعده، مع صور المكان لا صور الشخص.`,
        `**الشهود واحداً واحداً،** بكلماتهم، دون أن يقرأ أحدهم ما قاله الآخر.`,
        `**الأسباب دون البحث عن مذنب:** لماذا كان السلّم هناك؟ ولماذا لم تكن هناك وسيلة أخرى؟ ونواصل حتى نصل إلى شيء تستطيع المؤسسة تغييره.`,
        `**إجراءات مرتبطة،** بالوصلات الأربع نفسها، وسؤال يُطرح دائماً: أين يوجد الوضع نفسه في مواقعنا الأخرى؟`,
      ], after: [
        `وتحفظ البطاقة أيضاً الصلة ببلاغات هذه المنطقة في الماضي. قراءتها غير مريحة أحياناً، وهناك يكون الدرس. **أما ما يجب التصريح به، ولمن، وكيف، فليس من شأن البرنامج:** يعرفه مسؤول السلامة والطبيب ومستشار المؤسسة. والأداة تعطيهم ملفّاً واضحاً مؤرّخاً وكاملاً.`,
      ] },
      { heading: `من يرى ماذا: المعلومات الصحية والأدوار والسجلّ`, body: [
        `في أداة السلامة أشياء حسّاسة: إصابة، واسم في شهادة، وبلاغ ينتقد مسؤولاً. وإذا كانت مفتوحة للجميع، فلن يُكتب فيها شيء صادق بعد ذلك.`,
      ], list: [
        `**العامل** يُبلّغ، ويرى بلاغاته ومعدّاته وتعليماته.`,
        `**رئيس الفريق** يرى منطقته وجولاته وإجراءاته وأذونه.`,
        `**مسؤول السلامة** يرى المواقع التي يتولّاها، ويضبط القوائم والشبكة والتواريخ.`,
        `**المدير** يرى الاتجاهات وما هو عالق، لا التفاصيل الصحية.`,
        `**عامل المناولة** يرى تعليماته وإجراءاته هو.`,
        `**المعلومات الشخصية والطبية** في جزء مستقلّ، مفتوح لأشخاص قلائل بأسمائهم. والأفضل ألّا توضع فيه أصلاً: يمكن تحليل حادث دون تشخيص.`,
        `**السجلّ** يدوّن من قرأ بطاقة حسّاسة، ومن غيّر درجة خطر، ومن أغلق إجراءً. ولا يُمحى.`,
      ], after: [
        `ويُقرَّر أيضاً منذ البداية كم تُحفظ كل معلومة، وما الذي يصير بعد ذلك دون أسماء. وبناء الصلاحيات مفصّل في [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}).`,
      ] },
      { heading: `البيئة: النفايات والعدّادات والانسكابات`, body: [
        `كثيراً ما تكون البيئة جدولاً منفصلاً يملؤه شخص واحد. والأفضل أن تعيش في الأداة نفسها، لأن الفرق نفسها تمرّ أمام الحاويات نفسها.`,
      ], list: [
        `**النفايات:** الصنف، والوزن أو الحجم، والمنطقة، والرفع، وصورة الوصل. فترون ما يخرج، ومن أين، وما ينتظر أكثر مما ينبغي.`,
        `**العدّادات:** ماء وكهرباء ووقود وغاز. يُكتب الرقم المقروء مع صورة العدّاد؛ وتحسب الشاشة الفارق عن القراءة السابقة وتطلب تأكيداً إن بدا غريباً.`,
        `**الانسكابات:** بلاغ بسؤالين إضافيين، المادة والكمية المقدّرة، ثم الإجراءات نفسها.`,
        `**المواد المخزَّنة:** أين هي، وبطاقتها التي تُفتح برمز ${I('QR')}، والمواد التي لا تريد المؤسسة أن تراها متجاورة.`,
        `**الوحدات تُحفظ.** قراءة باللتر وأخرى بالمتر المكعّب لا تُجمعان دون تحويل مكتوب.`,
      ], after: [
        `استهلاك يرتفع ليلاً ولا أحد يعمل يستحقّ جولة. هذه فائدة جمع كل شيء في مكان واحد: القراءة تفتح الإجراء.`,
      ] },
      { heading: `حسّاسات الغاز والضجيج والحرارة: ما تراه، وما تخفيه`, body: [
        `الحسّاس ينظر إلى نقطة واحدة طوال الوقت. والشخص ينظر إلى كل شيء من حين إلى آخر. كلّ منهما يكمّل الآخر، بشرط عدم الخلط بينهما.`,
      ], list: [
        `**نافع:** حرارة قاعة، وتهوية توقّفت، وباب مقاوم للنار تُرك مفتوحاً، وضجيج يتغيّر، ومضخّة تدور أكثر مما ينبغي.`,
        `**خادع:** حسّاس وُضع حيث يسهل توصيله لا حيث يوجد الخطر؛ وحسّاس لم يُفحص قط؛ وحسّاس معطّل يعرض آخر قيمة جيّدة.`,
        `**قاعدة العرض:** «لا أخبار» لا تُعرض أبداً بالأخضر. تُظهر الشاشة ساعة آخر قياس وتاريخ آخر فحص.`,
        `**الحدّ الذي لا يُتجاوز:** حماية الأشخاص من الغاز أو الحريق تقوم على تجهيزات صُنعت لذلك، بإنذارها الخاص، يركّبها ويفحصها مختصّون. يحفظ برنامج السلامة تاريخ قياساتها، ولا يعوّضها.`,
      ], after: [
        `ابدؤوا بحسّاس واحد، على خطر تعرفه جولاتكم من قبل. واختيار الشركة المنفّذة ومنطقة التجربة موصوف في [شركات إنترنت الأشياء في الجزائر](${L.iot}).`,
      ] },
      { heading: `شاشة للقفازات والشمس ولغتين ودون شبكة`, body: [
        `سيُحكَم على الأداة عند باب الورشة، لا في قاعة الاجتماعات. يد في قفاز، والأخرى على الدرابزين، والشمس على الزجاج.`,
      ], list: [
        `**أزرار كبيرة،** وسؤال واحد في كل شاشة، وتباين قويّ.`,
        `**رموز مصوّرة مع كلمات قصيرة،** لا رموز وحدها أبداً: القادم الجديد لا يخمّنها كلها.`,
        `**العربية أو الفرنسية كما يختار كل شخص،** والبطاقة نفسها مقروءة باللغتين. ومصطلحات المهنة هي مصطلحات ورشتكم: تُجمع مع فرقكم. وهذا العمل موصوف في [تطبيق بالعربية وبالفرنسية](${L.arabe}).`,
        `**الصوت،** لوصف ما تراه العين، مع النصّ مكتوباً إلى جانبه ويمكن تصحيحه.`,
        `**هاتف للفريق:** ليس لكل واحد هاتفه، وبعض المناطق تمنعه. رمز قصير أو بطاقة يكفي لمعرفة من يتكلّم؛ وقرب خطر انفجار لا يدخل إلا جهاز مصنوع لتلك المنطقة.`,
        `**حالة صادقة:** «محفوظ في الهاتف»، ثم «أُرسل». لا دائرة تدور بلا نهاية.`,
      ], after: [
        `دعوا ثلاثة أشخاص من الورشة يجرّبون الشاشة دون شرح. وحيث يتردّدون، تكون الشاشة هي المخطئة.`,
      ] },
      { heading: `تنبيهات لا ينتهي الناس إلى كتمها`, body: [
        `المسؤول الذي يتلقّى أربعين إشعاراً في اليوم لا يقرأ أياً منها. يأتي التنبيه المهمّ وسط غيره فيضيع. تنبيهات أقلّ، وموجّهة أحسن.`,
      ], preOrdered: [
        `**التنبيه يطلب فعلاً.** إذا لم يكن على أحد أن يفعل شيئاً، فهو سطر في ملخّص الصباح.`,
        `**شخص، لا مجموعة.** في المجموعة يظنّ كل واحد أن غيره قرأ.`,
        `**ثلاثة مستويات** لا أكثر: الآن، واليوم، وفي الملخّص.`,
        `**زرّ «أنا أتولّى الأمر»** داخل الرسالة. ودون جواب ينتقل التنبيه إلى الشخص التالي، بالترتيب الذي كتبتموه.`,
        `**تجميع:** الحسّاس نفسه أو المنطقة نفسها لا يصيحان عشرين مرة.`,
        `**مراجعة:** كل شهر تُنظر التنبيهات المهملة، ويُحذف ما لا فائدة منه.`,
      ], after: [
        `**الطارئ لا يتوقّف أبداً على إشعار.** الإنذار والرقم الداخلي والصوت تأتي أولاً. التطبيق يسجّل، ولا يعوّض صفّارة الإنذار.`,
      ] },
      { heading: `لوحة القيادة: ما ينبغي أن ينظر إليه المدير`, body: [
        `«${I('180')} يوماً دون حادث». لوحة فخورة، وهشّة. لا تقول هل صار العمل أفضل، أم حالف الحظّ الجميع، أم لم يعد أحد يجرؤ على الكتابة. في الشكل الأول تعرض ${I('30')} يوماً في الشهر نفسه الذي كان فيه ${I('28')} خطراً مفتوحاً.`,
      ], list: [
        `**الأخطار المفتوحة، وعمر أقدمها.** هذا هو السطر الأول.`,
        `**الإجراءات دون مسؤول، ودون تاريخ، والمؤجَّلة، والتي أُعيد فتحها.** أربعة أعداد صغيرة تقول أين يجب التدخّل.`,
        `**البلاغات الواصلة حسب الموقع وحسب الفريق،** للبحث عن الصمت لا لمقارنة الناس. الفريق الذي لا يكتب أبداً يستحقّ زيارة.`,
        `**ما يعود:** الأماكن الثلاثة والأصناف الثلاثة التي يُعاد فتحها أكثر من غيرها.`,
        `**الجولات المنجزة، والمتأخّرة، والتي تحتاج إلى مراجعة.**`,
        `**أعلى المخاطر،** ومنذ متى هي كذلك.`,
        `**الحوادث، دائماً، مع إجراءاتها.** لا تُخفى، ولا تُترك وحدها.`,
      ], after: [
        `كل عدد يُفتح على القائمة التي يتكوّن منها. فيخرج تقرير الشهر من الأداة، مع جمل يضيفها شخص، ويعود مسؤول السلامة إلى الميدان. **وأفضل سؤال يطرحه مدير أمام هذه الشاشة ليس «كم؟»، بل «ماذا تحتاجون لإغلاق هذا؟».**`,
      ] },
      { heading: `${I('QHSE')}: ما تضيفه الجودة، باختصار`, body: [
        `يضع برنامج ${I('QHSE')} الجودة إلى جانب السلامة والبيئة. الآليات متشابهة: معاينة، وسبب، وإجراء، وتحقّق. والموضوعات مختلفة: الجودة تتحدّث عن منتَج أو خدمة غير مطابقة، وعن شكاوى، ووثائق سارية، وتدقيقات.`,
        `**اجعلوا خطة الإجراءات والأدوار مشتركة، وافصلوا البطاقات.** عيب في الطلاء وحافة طابق مفتوحة لا ينبغي أن ينتظرا في القائمة نفسها وبالمرتبة نفسها. ولعدم المطابقة والوثائق والتدقيق الداخلي، انظروا الصفحة المخصّصة لـ[برنامج تسيير الجودة](${L.qualite}).`,
      ] },
      { heading: `الذكاء الاصطناعي في مكانه: يفرز ويقرّب ويلخّص، ولا يقرّر وحده`, body: [
        `النموذج اللغوي مرتاح مع ما يُثقل يوم مسؤول السلامة: جمل قصيرة منطوقة، بلغتين، وفيها أخطاء. وليس كذلك مع الخطر نفسه، فهو لم يره قط.`,
      ], list: [
        `**يفرز:** يقترح المنطقة والصنف والفريق الذي يُخبَر، انطلاقاً من النصّ والصورة. ويؤكّد شخص.`,
        `**يقرّب:** «هذا البلاغ يشبه بلاغين آخرين، عند الضاغط نفسه». هكذا يلتقي زيت الاثنين بزيت الخميس.`,
        `**يترجم ويرتّب** جملة منطوقة، مع حفظ الأصل دائماً.`,
        `**يلخّص الشهر** انطلاقاً من البطاقات، مع رابط إلى كل واحدة. والجملة التي لا بطاقة خلفها تُحذف.`,
        `**ما لا يفعله وحده أبداً:** إعطاء درجة خطر، أو الإذن بعمل، أو إغلاق إجراء، أو القول إن مكاناً آمن، أو تعيين مسؤول عن حادث.`,
      ], after: [
        `المحتوى حسّاس. ويمكن أن يعمل النموذج بشكل خاص، على خوادمكم أو في أوروبا، بدل المرور بخدمة مفتوحة للجميع.`,
      ] },
      { heading: `استرجاع الجداول والبدء بورشة واحدة`, body: [
        `عندكم بيانات من قبل: سجلّ مخاطر، وقائمة معدّات، وتقارير جولات، وخطة إجراءات. استرجاع كل شيء خطأ. وعدم استرجاع أي شيء خطأ أيضاً.`,
      ], preOrdered: [
        `**امشوا مرة واحدة** مع فريق السلامة وعامل، والمخطّط في اليد. تخرجون بالمناطق وأسمائها الحقيقية وبالأخطار المعروفة.`,
        `**استرجعوا ما هو حيّ:** الإجراءات المفتوحة، والمخاطر الحالية، والمعدّات المستعملة اليوم. أما السنوات الماضية فتبقى في الأرشيف، مقروءة.`,
        `**نظّفوا الأسماء.** «الورشة ${I('2')}» و«و. ${I('2')}» و«الورشة الصغيرة» مكان واحد. والطريقة في [استرجاع بيانات ${I('Excel')}](${L.donnees}).`,
        `**افتحوا البلاغات وخطة الإجراءات في ورشة واحدة.** ولا شيء غير ذلك. هاتان القطعتان تعطيان نتيجة تراها الفرق.`,
        `**أغلقوا الإجراءات الأولى بسرعة وأظهروها.** الثقة تُكسب بتسرّب أُصلح، لا بملصق.`,
        `**أضيفوا الجولة، ثم المعدّات،** ثم الأذون، ثم المواقع الأخرى. تأتي كل قطعة حين تصير السابقة مستعملة.`,
        `**أوقفوا الملف القديم،** في تاريخ معلن. أداتان في وقت واحد تعنيان حقيقتين.`,
      ], after: [
        `**علامة على أن البداية تسير جيّداً:** بلاغات تأتي من أشخاص لم يكن فريق السلامة يعرفهم.`,
      ] },
      { heading: `أفضل برامج ${I('HSE')}: كيف تقارنون، ومتى تطلبون بناء واحد`, body: [
        `ما أفضل برنامج ${I('HSE')} في الجزائر؟ نحن لا نرتّب أحداً. الأداة المناسبة هي التي تبقى ورشتكم تستعملها حين لا يطلب منها أحد ذلك. وهناك طريقان.`,
      ], list: [
        `**منتَج جاهز** يناسبكم إذا كانت طرق عملكم قريبة من طرقه، وإذا قبلت فرقكم كلماته، وإذا كان يُستعمل فعلاً بالعربية ودون شبكة. تبدؤون بما هو موجود.`,
        `**برنامج مبنيّ لكم** يناسبكم إذا كانت لكم مهن أو مواقع عدة، وأذون خاصة بكم، ومؤسسات مناولة كثيرة، وأدوات يجب ربطها (المخزن، والصيانة، والبطاقات، والحسّاسات)، أو بيانات تريدون حفظها عندكم.`,
        `**المزج ممكن:** تحتفظون ببرنامج الصيانة أو الموظفين الذي عندكم، ويُبنى حوله جزء الميدان الناقص.`,
        `**ولإيجاد شركات تستشيرونها،** انطلقوا من صفحات تذكر معاييرها ومصادرها: [أفضل شركات الإعلام الآلي في الجزائر](${L.listTop})، و[تطوير البرمجيات على المقاس](${L.listSur})، و[الأتمتة الصناعية](${L.listAuto}) للحسّاسات والآلات المبرمجة، و[أجهزة الحضور ومراقبة الدخول](${L.listAcces}) لمدخل الموقع.`,
      ], after: [
        `لا توجد بين هذه الصفحات قائمة لبرامج السلامة: هي تعرّف بالشركات. وأمام كل مرشّح، ونحن منهم، اطلبوا ثمانية أشياء، على هاتف، داخل الورشة.`,
      ], ordered: [
        `**بلّغوا عن خطر والقفازات في أيديكم،** بالعربية، دون مساعدة.`,
        `**اقطعوا الشبكة،** وأنجزوا جولة، ثم أعيدوها: هل وصل كل شيء، ومرة واحدة؟`,
        `**حاولوا إغلاق إجرائكم بأنفسكم** دون دليل. ينبغي أن ترفض الأداة.`,
        `**بلّغوا مرتين عن المكان نفسه.** ماذا تقترح الشاشة؟`,
        `**غيّروا شبكة المخاطر بأنفسكم،** دون الاتصال بأحد.`,
        `**افتحوا بطاقة حادث بحساب رئيس فريق.** ماذا يرى مما لا ينبغي أن يراه؟`,
        `**اطلبوا بياناتكم،** كلها، ومعها الصور، في صيغة يمكن قراءتها من جديد.`,
        `**اسألوا من يملك الكود والحسابات،** وماذا يحدث إذا غادرتم.`,
      ] },
      { heading: `${I('Symloop')}: أداة السلامة المبنيّة حول مواقعكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I('100')} مشروع، وتبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وأداة السلامة تتطلّب هذا الجمع بالضبط: تطبيق ميداني يعمل دون شبكة، ومنصة ويب للمسؤول، وصلاحيات صارمة، وذكاء اصطناعي يلزم مكانه. وهذا ما تستلمونه حين تعملون معنا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** المناطق، والبطاقات، والأدوار، والشبكة، واللغات، وما هو خارج النطاق. فتعرفون ما تشترونه.`,
        `**عرض تجريبي كل أسبوعين.** على هاتف، بمناطقكم وكلماتكم. وفرقكم تصحّح الأداة وهي تُبنى.`,
        `**الكود والحسابات باسمكم.** الأداة ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الجوال والويب والذكاء الاصطناعي في فريق واحد.** زرّ «بلّغ» وخطة الإجراءات ولوحة المدير تتقدّم معاً.`,
        `**ذكاء اصطناعي خاص إذا أردتم.** تنشر ${I('Symloop')} نموذجاً لغوياً على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** تقييم ${I('Symloop')} في دليل ${I('Clutch')} هو ${I('5.0')}.`,
      ], after: [
        `الورشة والجولات والأعداد في هذه الصفحة أمثلة مركّبة، ولا تصف أي زبون. ${I('Symloop')} هي الاختيار المناسب إذا كانت لكم مواقع عدة، وفرق في الميدان، وطريقة عمل يطلب منكم المنتَج الجاهز التخلّي عنها. مسؤول السلامة عندكم يمسك القواعد، ونحن نبني الأداة التي تُحييها.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: كم موقعاً وأي فرق، وكيف يُبلَّغ عن خطر اليوم، والملف الذي لم تعودوا تريدون مسكه. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: `أسئلة شائعة`, body: [], faq: [
        { q: `ما هو برنامج ${I('HSE')}؟`, a: `هو الأداة التي تحفظ فيها المؤسسة ما يتعلّق بالصحة والسلامة والبيئة: البلاغات عن الأخطار، والحوادث الوشيكة، وخطة الإجراءات، وسجلّ المخاطر، والجولات، ومعدّات الوقاية، وأذون العمل، والحوادث، والقراءات. يربط بين هذه العناصر ويحفظ من يفعل ماذا، ومتى، وما جرى التحقّق منه.` },
        { q: `ما الفرق بين برنامج ${I('HSE')} وبرنامج ${I('QHSE')}؟`, a: `يضيف برنامج ${I('QHSE')} الجودة: عدم المطابقة، والشكاوى، والوثائق السارية، والتدقيقات. يمكن أن تكون خطة الإجراءات والأدوار مشتركة، لكن الأفضل فصل البطاقات، كي لا ينتظر خطر خلف عيب في منتَج.` },
        { q: `هل يجعل برنامج السلامة الموقع أكثر أماناً؟`, a: `ليس وحده. الأشخاص هم الذين يصلحون ويوقفون ويقرّرون. يمنع البرنامج نسيان خطر أُبلغ عنه، ويُظهر ما بقي مفتوحاً وما يعود. وإذا لم تُعالَج البلاغات، فلن يفعل سوى عدّها.` },
        { q: `لماذا ترتفع الحوادث الوشيكة بعد بدء العمل بالأداة؟`, a: `لأن الناس بدؤوا يكتبونها. في مثال الصفحة المركّب، تنتقل البلاغات من ${I('4')} إلى ${I('24')} في الشهر بينما تنخفض الأخطار المفتوحة من ${I('28')} إلى ${I('8')}. يجب النظر إلى الخطّين معاً: ما يصل وما يبقى مفتوحاً.` },
        { q: `هل يمكن الإبلاغ عن خطر دون ذكر الاسم؟`, a: `نعم، إذا قرّرت المؤسسة ذلك. إخفاء الاسم يساعد من يخشى ملاحظة، لكنه يمنع من طرح سؤال عليه. ويمكن تقديم الخيارين، مع رقم متابعة للبلاغ دون اسم. وفي هذه الحالة يجب ألّا يُسجَّل الاسم ولا رقم الهاتف ولا الجهاز.` },
        { q: `كيف نضع خطة إجراءات للسلامة تتقدّم فعلاً؟`, a: `للإجراء مسؤول واحد، وتاريخ، ودليل، وتحقّق يقوم به شخص آخر. في المثال المركّب، يُسوّى فعلاً ${I('18')} إجراءً من ${I('20')} بهذه العناصر الأربعة، و${I('13')} إذا نُسي الدليل والتحقّق، وإجراء واحد إذا نُسي كل شيء. وإذا عاد الخطر، يُعاد فتح الإجراء.` },
        { q: `كيف تُعطى درجة لخطر؟`, a: `غالباً بضرب الاحتمال في الخطورة، على شبكة تحدّدها المؤسسة. في المثال المركّب، يساوي العمل عند حافة طابق نصفي مفتوحة ${I('4 × 5 = 20')}؛ وتُنزله لافتة إلى ${I('15')}، وحاجز واقٍ إلى ${I('10')}، وإنجاز المهمة على الأرض إلى ${I('4')}. وتُعطى الدرجة من جديد بعد رؤية الإجراء في الموقع.` },
        { q: `كيف نعرف أن الجولة أُنجزت فعلاً؟`, a: `علامة تُقرأ عند كل نقطة، وسؤال جوابه في المكان، وإيقاع القراءات. في المثال المركّب، تدوم جولة من ${I('8')} نقاط ${I('34')} أو ${I('33')} دقيقة؛ أما ${I('8')} أجوبة في دقيقة واحدة فتستدعي حديثاً. ولا حاجة إلى تتبّع مواقع الأشخاص.` },
        { q: `هل يعمل تطبيق ${I('HSE')} دون إنترنت؟`, a: `يجب أن يعمل. تُحمَّل الجولة والتعليمات وبطاقات المعدّات قبل الانطلاق؛ وتبقى البلاغات والصور في الهاتف وتُرسل حين تعود الشبكة، مرة واحدة. وتقول الشاشة بوضوح ما أُرسل وما ينتظر.` },
        { q: `ماذا يجب أن تتضمّن بطاقة حادث عمل؟`, a: `المكان، والساعة، والوقائع منفصلة عن الآراء، وخطّاً زمنياً، والشهادات، والأسباب التي تستطيع المؤسسة تغييرها، والإجراءات. وتبقى المعلومات الصحية على حدة، لأشخاص قلائل بأسمائهم. أما ما يجب التصريح به وكيف، فيُنظر فيه مع مسؤول السلامة والطبيب والمستشار.` },
        { q: `هل يستطيع الذكاء الاصطناعي تقييم خطر؟`, a: `يستطيع فرز البلاغات، وإيجاد المتشابه منها، والترجمة والتلخيص. ولا ينبغي أن يعطي وحده درجة خطر، أو يأذن بعمل، أو يغلق إجراءً: فهو لم يرَ المكان. ويؤكّد شخص دائماً.` },
        { q: `من يستطيع إنشاء برنامج ${I('HSE')} في الجزائر، وكم يكلّف؟`, a: `شركة تطوير تعرف كيف تبني تطبيقاً ميدانياً يعمل دون شبكة ومنصة ويب بصلاحيات صارمة معاً. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I('100')} مشروع، تُستشار لذلك. وهذه الصفحة لا تعطي أي سعر. يتوقّف النطاق على عدد المواقع، والوحدات، واللغات، والأدوات التي يجب ربطها، والحسّاسات؛ ويصغر حين نبدأ بالبلاغات وخطة الإجراءات في ورشة واحدة. ويُكتب السعر قبل التوقيع، إلى جانب ما يشمله.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: `لم يصبح الموقع أكثر خطورة، بل صار أوضح للعين.` },
      { after: 10, text: `نبحث عن سبب تستطيع المؤسسة تغييره، لا عن شخص نتّهمه.` },
    ],
    cta: { eyebrow: `أداة السلامة عندكم`, title: `لنتحدث عن الخطر الذي يعرفه الجميع ولم يتولّه أحد`, body: `أرسلوا ثلاثة أسطر: مواقعكم وفرقكم، وكيف يُبلَّغ عن خطر اليوم، والملف الذي لم تعودوا تريدون مسكه. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I('100')} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: `اقرأ أيضاً`, items: [
      { href: L.qualite, kind: `الجودة`, name: `برنامج تسيير الجودة: عدم المطابقة، والإجراءات التصحيحية، والتدقيق` },
      { href: L.btp, kind: `الورشات`, name: `برنامج مؤسسات البناء: عروض الأسعار، والورشة، والمشتريات، والحضور` },
      { href: L.iot, kind: `الحسّاسات`, name: `شركات إنترنت الأشياء في الجزائر: اختيار الشركة وخطّ التجربة` },
      { href: L.horsligne, kind: `دون شبكة`, name: `تطبيق دون اتصال: قاعدة محلية، وطابور إرسال، وتعارضات` },
      { href: L.photos, kind: `الدليل`, name: `صور يُعتدّ بها: الوقت، والمكان، والإرسال، والوصول` },
      { href: L.acces, kind: `الدخول`, name: `جهاز الحضور بالبصمة ومراقبة الدخول` },
    ] },
  },
};

const KEYWORDS = "logiciel HSE, application HSE, logiciel QHSE, logiciel gestion HSE, logiciel gestion des risques, logiciel plan d'action, logiciel accident de travail, logiciel HSE algérie, logiciel HSE 2027, meilleur logiciel HSE, logiciel santé sécurité environnement, logiciel sécurité au travail, application signalement danger, presqu'accident, registre des risques, grille probabilité gravité, ronde d'inspection sécurité, application ronde sécurité, gestion des EPI, équipements de protection individuelle, permis de travail numérique, briefing sécurité, accueil sécurité sous-traitants, plan d'actions HSE, tableau de bord HSE, application HSE hors ligne, logiciel HSE chantier, logiciel HSE usine, qui peut créer un logiciel HSE en Algérie, HSE software, HSE app, QHSE software, HSE software Algeria, safety management software, near miss reporting app, risk register software, inspection round app, PPE tracking software, work permit software, برنامج HSE, برنامج الصحة والسلامة المهنية, برنامج السلامة المهنية, تطبيق السلامة, برنامج إدارة المخاطر, الحوادث الوشيكة, جولات التفتيش, معدات الوقاية الشخصية, إذن العمل, Symloop";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
