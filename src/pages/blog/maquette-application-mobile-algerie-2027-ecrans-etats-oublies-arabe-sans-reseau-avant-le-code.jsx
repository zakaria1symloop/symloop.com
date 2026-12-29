import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code.mjs';

const SLUG = 'maquette-application-mobile-algerie-2027-ecrans-etats-oublies-arabe-sans-reseau-avant-le-code';
const FIGURES = ['jours', 'niveaux', 'carte'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  contact: '/contact/',
  top: '/top-entreprises-developpement-application-algerie/',
  annuaire: '/entreprises-developpement-application-mobile-algerie/',
  apps: '/applications-algeriennes/',
  sites: '/sites-algeriens/',
  topweb: '/top-agences-creation-site-web-algerie/',
  idee: '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/',
  ia: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  delais: '/blog/combien-de-temps-pour-developper-application-plateforme-algerie-2027-delais-reels/',
  societe: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  cahierweb: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  recette: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
};
// official documentation read on 2 December 2026
const X = {
  aacc: 'https://developer.apple.com/design/human-interface-guidelines/accessibility',
  abtn: 'https://developer.apple.com/design/human-interface-guidelines/buttons',
  artl: 'https://developer.apple.com/design/human-interface-guidelines/right-to-left',
  apriv: 'https://developer.apple.com/design/human-interface-guidelines/privacy',
  gacc: 'https://developer.android.com/guide/topics/ui/accessibility/apps',
  gperm: 'https://developer.android.com/training/permissions/requesting',
  gpseudo: 'https://developer.android.com/guide/topics/resources/pseudolocales',
  wcontrast: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
  wtarget: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
  wresize: 'https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html',
};

const CONTENT = {
  fr: {
    kind: 'Application mobile · Maquette · Algérie · 2027', title: 'Maquette application mobile en Algérie (2027) : écrans, états oubliés, arabe et sans réseau, à régler avant le code',
    dek: "Maquette application mobile : elle montre souvent le jour où tout va bien, et votre application vivra les autres. Voici ce qu'une maquette doit répondre avant le code : quinze états oubliés, l'arabe, le réseau coupé, les grandes lettres, un test avec cinq personnes et les fichiers à recevoir.",
    publishedAt: 'Décembre 2026', readTime: '14 min de lecture', author: 'Symloop', about: ['Maquette application mobile', 'Wireframe application mobile', 'Prototype application mobile', 'Design application mobile', 'Interface en arabe', 'Algérie 2027'],
    intro: [
      "**Maquette application mobile : c'est le dessin des écrans avant le code, et elle ne sert que si elle montre aussi les mauvais jours.** Un nom trop long, une liste vide, un réseau coupé, une permission refusée, une personne qui lit l'arabe : chaque cas absent du dessin sera décidé plus tard, vite, par quelqu'un qui n'était pas à la réunion.",
      "Vous avez peut-être déjà reçu de beaux écrans. Cette page vous aide à les lire, à les faire parler et à les faire compléter **avant de lancer le développement**. L'application prise en exemple, la commande à un dépôt, est construite : les personnes, les articles et les nombres sont inventés.",
    ],
    sections: [
      { heading: "La maquette montre le beau jour, l'application vit les autres", body: [
        "Sur la maquette, le client s'appelle Ali. Il a toutes ses barres de réseau, trois articles au nom court, de bons yeux et les deux mains libres. Choisissez un autre jour : d'un côté l'écran tel qu'il a été dessiné, de l'autre le même écran une fois la question réglée.",
      ], visual: 'jours', after: [
        "**Aucun de ces jours n'est rare.** La cave n'a pas de réseau, le premier matin la liste est vide, le trottoir est en plein soleil, et le magasin s'appelle parfois « Alimentation générale Abderrahmane et fils ». L'écran du beau jour reste utile : il dit l'intention. Il lui manque sept voisins.",
        "**Le premier geste, aujourd'hui.** Ouvrez votre maquette, prenez l'écran le plus important et remplissez-le avec vos vraies données : votre client au nom le plus long, vos articles qui se ressemblent, une quantité à quatre chiffres. Ce qui déborde est votre première liste de questions.",
      ] },
      { heading: 'Croquis, wireframe, maquette, prototype, application : cinq niveaux, cinq questions', body: [
        "On emploie ces mots l'un pour l'autre, et c'est là que les malentendus commencent. Chaque niveau règle une question et se tait sur les autres. Déplacez le curseur : une seule ligne s'ajoute, l'heure de livraison, et les fils montrent ce qu'elle touche.",
      ], visual: 'niveaux', after: [
        "**Croquis :** du papier, pour s'entendre sur ce que l'on fait à cet endroit. **Wireframe :** des cadres gris, pour décider quelles informations passent en premier. **Maquette :** les écrans avec leurs textes, leurs couleurs et leurs états. **Prototype application mobile :** les mêmes écrans reliés, que l'on touche sur un téléphone. **Application :** du code, des données, des comptes, des personnes qui comptent dessus.",
        "**Le bon niveau est le plus bas qui répond à la question du jour.** Si vous hésitez encore sur ce que fait l'écran, une maquette soignée vous fera parler de couleurs. Et si l'idée elle-même n'est pas encore testée, commencez par [les dix jours de test d'une idée d'application](" + L.idee + ").",
      ] },
      { heading: "Wireframe application mobile : l'ordre des informations, d'abord", body: [
        "Un wireframe réussi se lit à un mètre, sans couleur. Trois vérifications suffisent.",
      ], preOrdered: [
        "**Cachez l'écran et demandez :** que vient-on décider ici ? La réponse tient en une phrase, ou l'écran en fait deux.",
        "**Suivez le pouce.** L'action principale est en bas, large, seule. Les actions rares sont loin d'elle, surtout celles qui effacent.",
        "**Comptez les informations avant l'action.** Si l'on doit lire neuf choses pour appuyer, quatre ou cinq peuvent passer sur un autre écran.",
      ], after: [
        "C'est le moment où l'on déplace tout sans regret. Gardez vos wireframes : ils expliquent, six mois plus tard, pourquoi l'écran est rangé ainsi.",
      ] },
      { heading: "Les quinze états qu'une maquette oublie", body: [
        "Passez chaque écran important par cette liste. Pour chaque ligne, il y a trois réponses possibles : c'est dessiné, c'est décidé par écrit, ou cela n'arrive jamais ici et vous savez dire pourquoi.",
      ], list: [
        "**Vide.** Le premier matin : aucune commande, aucun client, aucune photo. Que dit l'écran, et par où commence-t-on ?",
        "**En attente.** Le serveur réfléchit. Qu'est-ce qui reste lisible, et à partir de quand propose-t-on de réessayer ?",
        "**Sans réseau.** Ce que l'on voit encore, ce que l'on fait encore, et ce qui part tout seul ensuite. La mécanique est décrite dans [l'application hors ligne](" + L.horsligne + ").",
        "**Erreur.** Une phrase qui dit quoi faire. « Une erreur est survenue » ne dit rien à personne.",
        "**Permission refusée.** Caméra, notifications, position, contacts : un second chemin pour celui qui a dit non.",
        "**Nom très long.** Magasin, rue, article : deux lignes, et ce qui distingue en premier.",
        "**Arabe.** L'écran en miroir, les chiffres à leur place, les textes mêlés lisibles.",
        "**Grandes lettres.** Le réglage du téléphone que certains de vos clients ont déjà activé.",
        "**Plein soleil.** Les gris clairs disparaissent, les traits fins aussi.",
        "**Une main, ou des gants.** Le livreur tient un carton, le préparateur est en chambre froide.",
        "**Petit et vieux téléphone.** Moins de hauteur : le bouton passe-t-il sous le clavier ?",
        "**Appel au milieu.** On répond, on revient : la saisie est-elle encore là ?",
        "**Première fois, centième fois.** La première demande une explication, la centième demande un raccourci.",
        "**Déconnecté.** La session expire en plein panier. Le panier survit-il à la reconnexion ?",
        "**Disparu entre-temps.** L'article est épuisé, le compte est fermé, un collègue a déjà livré.",
      ], after: [
        "Quinze lignes pour douze écrans, cela semble beaucoup. En pratique, les mêmes composants reviennent : une ligne d'article, une bannière, un message d'attente. Les dessiner une fois suffit souvent à couvrir plusieurs écrans.",
      ] },
      { heading: "Design application mobile en arabe : l'écran change de sens", body: [
        "Traduire les mots est la petite moitié du travail. Ce que la maquette doit montrer :",
      ], list: [
        "**Le miroir.** Retour, étapes, listes et barres de progression partent de la droite. Le guide d'Apple demande [qu'un bouton retour pointe vers la droite, pour suivre l'ordre de lecture, et qu'on ne renverse jamais les chiffres d'un nombre](" + X.artl + ").",
        "**Ce qui ne se retourne pas.** Les photos, les logos, une horloge, un numéro de téléphone.",
        "**Les textes mêlés.** « ⁧سميد ⁦25 kg⁩⁩ » mélange deux sens dans une ligne. Montrez un article, une adresse et une référence de ce genre.",
        "**Les chiffres.** Choisissez une seule forme, et écrivez-la : les quantités, les heures et les dates doivent se lire pareil partout.",
        "**La police.** L'arabe demande plus de hauteur de ligne. Un bouton calé au millimètre en français coupe les points sous les lettres.",
        "**La darija.** Les mots que vos clients disent vraiment, si l'application parle à un public qui les écrit. Cela se décide avec eux.",
      ], after: [
        "Pour vérifier sans attendre la traduction, Android prévoit [une langue d'essai, AR (XB), qui met l'interface anglaise de droite à gauche](" + X.gpseudo + "). C'est un contrôle de l'application construite ; la maquette, elle, se dessine pour de bon. La suite est dans [une application en arabe et en français](" + L.arabe + ").",
      ] },
      { heading: 'Doigts, lettres, contrastes : ce que disent les pages officielles', body: [
        "Voici les nombres à demander, lus sur les pages officielles le 2 décembre 2026. Ils se vérifient sur la maquette, règle en main.",
      ], list: [
        "**Zone à toucher, iPhone.** Apple donne comme règle générale [au moins 44 sur 44 points pour un bouton](" + X.abtn + ").",
        "**Zone à toucher, Android.** Google recommande [au moins 48 sur 48 dp, et plus grand vaut mieux](" + X.gacc + ").",
        "**Minimum du W3C.** Le critère de taille de cible de WCAG 2.2 fixe [au moins 24 sur 24 pixels CSS, avec des exceptions](" + X.wtarget + ") ; c'est un plancher, pour toutes les façons de pointer.",
        "**Contraste.** WCAG demande [4,5 pour 1 pour le texte, 3 pour 1 pour les grands textes](" + X.wcontrast + "). Android recommande [au moins 4,5 pour 1 sous 18 sp](" + X.gacc + ").",
        "**Grandes lettres.** Apple conseille de permettre [d'agrandir le texte d'au moins 200 pour cent](" + X.aacc + ") ; WCAG demande [que le texte puisse aller jusqu'à 200 pour cent sans perdre ni contenu ni fonction](" + X.wresize + ").",
        "**Permissions.** Android conseille [de demander une permission en contexte, et de laisser continuer celui qui refuse](" + X.gperm + "). Apple conseille [d'attendre que la personne utilise la fonction concernée](" + X.apriv + ").",
      ], after: [
        "**Comment vérifier sans outil.** Affichez la maquette sur un vrai téléphone, à taille réelle. Touchez chaque bouton avec le pouce, debout. Sortez au soleil. Puis passez le téléphone à quelqu'un qui porte des lunettes de lecture, sans ses lunettes.",
      ] },
      { heading: "Maquette application mobile, exemple rempli : la commande à un dépôt", body: [
        "**Exemple construit.** Un dépôt sert des épiciers. Aujourd'hui, les commandes arrivent par téléphone et par messages vocaux. L'application a trois rôles. Ajoutez-les un par un, puis ajoutez le hors réseau et l'arabe : le dessin compte les écrans et les états.",
      ], visual: 'carte', after: [
        "**Ce que disent les deux nombres.** Avec le client et le chef de dépôt, 9 écrans cachent 32 états. Le livreur porte le compte à 12 écrans et 42 états. Le hors réseau en ajoute 10, l'arabe 12 : 64. La carte ne compte que six sortes d'états pour rester lisible. Deux équipes peuvent donc chiffrer « douze écrans » et parler de deux projets différents.",
      ] },
      { heading: 'La liste des écrans, avec une phrase par écran', body: [
        "La colonne la plus utile d'une liste d'écrans tient en une phrase : **ce que la personne décide ici**. Voici celle de l'exemple.",
      ], list: [
        "**Tous · Connexion :** suis-je bien dans mon magasin ?",
        "**Client · Catalogue :** qu'est-ce qui va me manquer ?",
        "**Client · Panier :** est-ce la bonne quantité ?",
        "**Client · Envoyée :** puis-je fermer l'application tranquille ?",
        "**Client · Historique :** est-ce que je reprends la même commande ?",
        "**Chef de dépôt · Reçues :** laquelle préparer d'abord ?",
        "**Chef de dépôt · Préparation :** cette ligne est-elle prête, ou incomplète ?",
        "**Chef de dépôt · Manquants :** que proposer à la place ?",
        "**Chef de dépôt · Comptes :** qui a le droit de commander ?",
        "**Livreur · Tournée :** où vais-je maintenant ?",
        "**Livreur · Livraison :** tout est-il descendu du camion ?",
        "**Livreur · Preuve :** le client est-il d'accord avec ce qu'il reçoit ?",
      ], after: [
        "Si aucun mot ne vient pour un écran, il est peut-être décoratif. Si deux phrases viennent, il faudra sans doute deux écrans. Dans l'exemple, « Panier » et « Envoyée » étaient réunis au départ : le client ne savait jamais si sa commande était partie.",
      ] },
      { heading: 'Tester un prototype avec cinq personnes, sans une ligne de code', body: [
        "Cinq personnes du métier, une à une, quinze minutes, un téléphone. Les écrans sont reliés entre eux et rien d'autre ne marche : c'est suffisant pour voir si l'on trouve son chemin.",
      ], preOrdered: [
        "**Donnez une tâche avec une raison.** « Votre magasin n'a plus d'eau, faites le nécessaire. » Évitez « appuyez sur Commander » : la phrase contient la réponse.",
        "**Taisez-vous.** Si la personne demande « je clique où ? », répondez « vous feriez quoi si j'étais absent ? ».",
        "**Notez le premier geste.** L'endroit où va le pouce en premier vaut plus que l'avis donné à la fin.",
        "**Notez les mots.** S'ils disent « le bon » et que l'écran dit « bordereau », l'écran change de mot.",
        "**Cassez quelque chose.** Coupez le réseau, passez en arabe, mettez les grandes lettres, appelez le téléphone en plein panier.",
        "**Arrêtez-vous à cinq.** Corrigez, puis reprenez avec cinq autres.",
      ], after: [
        "**Exemple construit.** Quatre tâches, cinq personnes, vingt essais. Reprendre la commande d'avant : 5 sur 5. Signaler un sac manquant : 2 sur 5. Dire ce qu'est devenue la commande sans réseau : 1 sur 5. Refaire une commande en arabe : 4 sur 5. Total, 12 sur 20. On renomme un bouton, on ajoute la carte « 1 commande gardée » ; cinq autres personnes font 5, 4, 5 et 4, soit 18 sur 20.",
        "**Ce qui compte :** finir seul, dire avec ses mots ce qui vient de se passer, revenir en arrière sans panique. **Ce qui ne compte pas :** « c'est joli », « mon neveu comprendrait », et votre propre réussite, puisque vous connaissez le chemin.",
      ] },
      { heading: "Maquette application mobile avec Figma, avec l'IA, avec un modèle gratuit", body: [
        "Ce sont trois façons d'arriver à un dessin. Aucune ne remplace les questions ci-dessus, et nous ne classons aucun outil.",
      ], list: [
        "**Figma et les outils du même genre.** Ils donnent des écrans partagés, commentés, reliés en prototype, avec des composants réutilisables. Ils ne vous préviennent pas qu'un état manque : un fichier très propre peut ne contenir que le beau jour.",
        "**Une maquette application mobile faite avec l'IA.** Une description, et des écrans plausibles apparaissent. C'est précieux pour comparer des pistes le jour même. Les textes sont courts, les listes pleines, les noms souvent anglais : l'IA dessine volontiers le jour où tout va bien. Demandez-lui les quinze états, un par un. Pour la suite, voir [du prototype fait avec l'IA à l'application en service](" + L.ia + ").",
        "**Un modèle gratuit.** Il donne vite un style cohérent. Il a été dessiné pour un autre métier : un catalogue de chaussures pense en photos, un dépôt pense en quantités et en ruptures. Vérifiez son droit d'utilisation, celui des icônes et des polices, et la présence d'une version de droite à gauche.",
        "**Le papier.** Il reste imbattable pour la première heure, parce que personne n'ose défendre un croquis.",
      ], after: [
        "**Une façon simple de combiner.** Le papier pour l'écran, l'IA ou un modèle pour trois pistes, un outil de design pour la version retenue et ses états, un téléphone pour le test.",
      ] },
      { heading: 'Et une maquette de site web ?', body: [
        "La méthode est la même, avec d'autres états : l'ordinateur et le téléphone, la page ouverte depuis un moteur de recherche, le formulaire, l'ancienne adresse. Une partie du travail change de place : le texte et l'ordre des pages pèsent plus que les écrans. Voir [le cahier des charges d'un site web, page par page](" + L.cahierweb + "), [des sites algériens classés par usage](" + L.sites + ") pour regarder ce que fait votre métier, et [la sélection sourcée d'agences de création de site](" + L.topweb + ").",
      ] },
      { heading: 'Ce que vous devez recevoir, et au nom de qui', body: [
        "Une image envoyée par messagerie ne suffit pas : on ne peut ni la corriger, ni construire à partir d'elle. Demandez ces éléments par écrit, avant le premier écran.",
      ], list: [
        "**Le fichier source modifiable,** dans un espace ouvert au nom de votre entreprise, avec votre adresse comme propriétaire.",
        "**Les composants :** boutons, lignes, champs, messages, chacun avec ses états.",
        "**Les textes,** séparés des images, dans les trois langues, y compris les messages d'erreur et les notifications.",
        "**Les icônes, les polices, les photos,** avec leur source et leur droit d'utilisation noté à côté. Pour une question de droit, consultez un professionnel ; cette page n'en donne pas l'avis.",
        "**Les tailles et les couleurs** sous forme de liste, avec les contrastes mesurés.",
        "**Le prototype** accessible par un lien, sans dépendre du compte d'une personne.",
        "**Un export** des écrans en images et en PDF, daté, pour le jour où l'outil change.",
      ], after: [
        "La question à poser est courte : **si nous changeons d'équipe demain, qu'est-ce qu'elle ouvre ?** Le même principe vaut pour les stores, à ouvrir tôt et au nom de l'entreprise, voir [publier une application](" + L.publier + ").",
      ] },
      { heading: 'Lire une maquette quand on est celui qui paie : dix questions', body: [
        "Vous n'avez pas à juger les couleurs. Posez ces questions, dans cet ordre, écran par écran.",
      ], preOrdered: [
        "Que décide-t-on sur cet écran ?",
        "À quoi ressemble-t-il le premier matin ?",
        "Et avec mon client au nom le plus long ?",
        "Et sans réseau, à l'endroit où l'on s'en sert vraiment ?",
        "Montrez-le-moi en arabe, sur un téléphone.",
        "Montrez-le-moi en grandes lettres.",
        "Que se passe-t-il si la personne dit non à cette permission ?",
        "Que se passe-t-il si deux personnes font cela en même temps ?",
        "D'où vient chaque information affichée, et qui la met à jour ?",
        "Qu'est-ce qui, sur cet écran, attendra la deuxième version ?",
      ], after: [
        "La neuvième question est celle qui évite le plus de surprises. Un chiffre joliment posé, « 3 en stock » par exemple, suppose que quelqu'un, quelque part, tient ce chiffre à jour.",
      ] },
      { heading: "Signes qu'un écran ne pourra pas être construit comme il est dessiné", body: [
        "Aucun n'est grave si on le voit avant.",
      ], list: [
        "**Des données que personne n'a.** Une photo par article quand vous en avez trois mille sans photo.",
        "**Une instantanéité supposée.** La position du livreur bouge en continu, dans une zone sans réseau.",
        "**Des textes parfaits.** Tous les noms font douze lettres et tous les prénoms sont les mêmes.",
        "**Un seul format de téléphone,** toujours le plus haut.",
        "**Des composants qui changent d'un écran à l'autre :** trois boutons « Valider », trois tailles.",
        "**Un geste caché** sans autre moyen d'y arriver : glisser, appuyer longtemps, secouer.",
        "**Une dépendance muette :** paiement, carte, envoi de messages, sans le nom du service qui le fait.",
        "**Pas de retour en arrière** après une action qui efface ou qui envoie.",
      ], after: [
        "Faites lire la maquette à la personne qui développera, avant de l'approuver. Une heure à deux autour du dessin remplace beaucoup d'allers-retours ; ce qui prend ensuite du temps est décrit dans [les délais réels de développement](" + L.delais + ").",
      ] },
      { heading: 'De la maquette au périmètre écrit, puis à la démonstration', body: [
        "Le dessin ne suffit pas à s'entendre : deux personnes voient deux choses dans la même image. Chaque état devient donc une ligne, et chaque ligne se vérifie devant vous.",
      ], list: [
        "**Panier, sans réseau.** J'appuie sur Garder, je ferme l'application, je la rouvre : la commande est là. Contrôle : on coupe le réseau pendant la démonstration.",
        "**Catalogue, en arabe.** La flèche, les lignes et le panier sont en miroir, « ⁦25 kg⁩ » se lit d'un bloc. Contrôle : on change la langue du téléphone.",
        "**Reçues, vide.** Une phrase et une action. Contrôle : on ouvre avec un compte neuf.",
        "**Livraison, permission refusée.** Le code se tape à la main. Contrôle : on refuse la caméra.",
        "**Historique, grandes lettres.** Aucun mot coupé. Contrôle : on règle le téléphone au maximum.",
      ], after: [
        "Ces lignes entrent dans [le cahier des charges d'une application](" + L.cahier + "), et on les reprend à chaque étape, comme dans [une recette avec démonstration](" + L.recette + "). Une maquette approuvée porte aussi un numéro et une date : tout changement ensuite se voit.",
      ] },
      { heading: 'Les meilleures entreprises pour concevoir et développer une application', body: [
        "**Cette page ne classe personne, et il n'existe pas de classement officiel.** Pour composer votre liste, partez de [la sélection sourcée d'entreprises de développement d'application](" + L.top + "), de [l'annuaire des entreprises d'application mobile](" + L.annuaire + ") et, pour voir ce qui existe déjà, de [la liste des applications algériennes](" + L.apps + "). Devant une maquette, les bonnes se reconnaissent à six signes :",
      ], list: [
        "**Elles demandent vos vraies données** avant de dessiner.",
        "**Elles montrent un mauvais jour** sans qu'on le leur demande.",
        "**Elles enlèvent des écrans,** et disent pourquoi.",
        "**Elles réunissent celui qui dessine et celui qui développe.**",
        "**Elles écrivent ce que l'image ne dit pas.**",
        "**Elles laissent les fichiers et les comptes à votre nom.**",
      ], after: [
        "Pour aller plus loin, voir [comment choisir une société de développement mobile](" + L.societe + ").",
        "**Symloop construit l'application qui vient derrière la maquette.** Société de logiciel à Alger et à Sétif, elle développe des [applications iOS et Android](" + L.mobile + "), des plateformes web, des SaaS, des logiciels sur mesure et des systèmes d'IA. Plus de 100 projets livrés, un périmètre écrit avant de commencer, une démo toutes les deux semaines, le code et les comptes à votre nom, 5,0 sur Clutch. Vous avez une maquette, un croquis ou seulement le problème : [parlons-en](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: "Qu'est-ce qu'une maquette d'application mobile ?", a: "C'est le dessin des écrans d'une application avant le code, avec leurs textes, leurs couleurs et leurs états. Elle montre à quoi ressemble chaque écran, y compris vide, sans réseau, en erreur, en arabe ou en grandes lettres. Elle ne montre ni la vitesse, ni les données réelles." },
        { q: 'Quelle différence entre wireframe, maquette et prototype ?', a: "Le wireframe décide l'ordre des informations avec des cadres gris. La maquette donne l'apparence de chaque écran et de ses états. Le prototype relie les écrans pour qu'une personne les touche sur un téléphone et finisse une tâche. Aucun des trois n'est l'application." },
        { q: "Comment faire une maquette d'application mobile ?", a: "Écrivez la liste des écrans avec, pour chacun, ce que la personne y décide. Faites un croquis, puis un wireframe, puis la maquette de l'écran principal avec vos vraies données. Passez-le par les états oubliés, reliez les écrans et testez avec cinq personnes avant d'approuver." },
        { q: "Peut-on faire une maquette d'application mobile avec l'IA ou gratuitement ?", a: "Oui, pour comparer des pistes : l'IA et les modèles gratuits donnent vite des écrans plausibles. Ils montrent surtout le jour où tout va bien, et un modèle a été dessiné pour un autre métier. Demandez les états un par un, vérifiez le droit d'utilisation et testez en arabe." },
        { q: "Que doit-on recevoir à la fin d'une maquette ?", a: "Le fichier source modifiable dans un espace au nom de votre entreprise, les composants avec leurs états, les textes dans les trois langues, les icônes et les polices avec leur droit d'utilisation noté, les tailles et les couleurs en liste, un prototype par lien et un export daté." },
        { q: 'Quelle entreprise choisir en Algérie pour concevoir et développer une application ?', a: "Il n'existe pas de classement officiel. Choisissez celle qui demande vos vraies données, montre un mauvais jour, écrit ce que l'image ne dit pas et laisse les comptes à votre nom. Symloop, à Alger et à Sétif, a livré plus de 100 projets et construit des applications iOS et Android, des plateformes web et des SaaS." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Le beau jour se dessine tout seul. Les sept autres se demandent.' },
      { after: 8, text: "L'endroit où va le pouce en premier vaut plus que l'avis donné à la fin." },
    ],
    cta: { eyebrow: 'Une maquette, un croquis, un problème', title: "Parlons de l'écran qui compte le plus", body: "Qui s'en sert, à quel endroit, et le jour où cela se passe mal : c'est assez pour commencer à parler. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/', kind: '2027', name: 'Accessibilité d’un site web : enlever les marches devant la porte' },
      { href: L.mobile, kind: 'Services', name: 'Applications iOS et Android' },
      { href: L.idee, kind: 'Idées', name: "Idée d'application : seize problèmes" },
      { href: L.cahier, kind: 'Méthode', name: "Cahier des charges d'une application" },
      { href: L.arabe, kind: 'Arabe', name: 'Application en arabe et en français' },
      { href: L.horsligne, kind: 'Réseau', name: 'Application hors ligne' },
      { href: L.ia, kind: 'IA', name: 'Créer une application avec IA' },
      { href: L.top, kind: 'Liste', name: "Entreprises de développement d'application" },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre écran' },
    ] },
  },
  en: {
    kind: 'Mobile app · Mockup · Algeria · 2027', title: 'Mobile app mockup in Algeria (2027): screens, forgotten states, Arabic and no network, settled before the code',
    dek: 'Mobile app mockup: it often shows the day when everything goes well, and your app will live the other days. Here is what a mockup must answer before the code: fifteen forgotten states, Arabic, the network that drops, large letters, a test with five people and the files to receive.',
    publishedAt: 'December 2026', readTime: '14 min read', author: 'Symloop', about: ['Mobile app mockup', 'App wireframe', 'App prototype', 'Mobile app design', 'Arabic interface', 'Algeria 2027'],
    intro: [
      '**Mobile app mockup: it is the drawing of the screens before the code, and it is only useful if it also shows the bad days.** A name that is too long, an empty list, a dropped network, a refused permission, a person who reads Arabic: every case missing from the drawing will be decided later, quickly, by someone who was not at the meeting.',
      'You may already have received beautiful screens. This page helps you read them, question them and have them completed **before development starts**. The app used as an example, ordering from a depot, is constructed: the people, items and numbers are invented.',
    ],
    sections: [
      { heading: 'The mockup shows the fine day, the app lives the others', body: [
        'On the mockup the customer is called Ali. He has full signal, three items with short names, good eyes and both hands free. Choose another day: on one side the screen as it was drawn, on the other the same screen once the question is settled.',
      ], visual: 'jours', after: [
        '**None of these days is rare.** The cellar has no signal, on the first morning the list is empty, the pavement is in full sun, and the shop is sometimes called “Alimentation générale Abderrahmane et fils”. The fine-day screen is still useful: it states the intention. It is missing seven neighbours.',
        '**The first thing to do today.** Open your mockup, take the most important screen and fill it with your real data: your customer with the longest name, the items that look alike, a four-digit quantity. Whatever spills over is your first list of questions.',
      ] },
      { heading: 'Sketch, wireframe, mockup, prototype, app: five levels, five questions', body: [
        'These words get used for one another, and misunderstandings begin there. Each level settles one question and stays silent on the rest. Move the slider: a single line is added, the delivery time, and the threads show what it touches.',
      ], visual: 'niveaux', after: [
        '**Sketch:** paper, to agree on what is done at this point. **App wireframe:** grey frames, to decide which information comes first. **Mockup:** the screens with their texts, colours and states. **Clickable app prototype:** the same screens linked, touched on a phone. **App:** code, data, accounts, and people who rely on it.',
        '**The right level is the lowest one that answers the question of the day.** If you still hesitate about what the screen does, a polished mockup will have you talking about colours. And if the idea itself has not been tested, start with [the ten-day test of an app idea](' + L.idee + ').',
      ] },
      { heading: 'App wireframe: the order of information comes first', body: [
        'A good wireframe reads from a metre away, without colour. Three checks are enough.',
      ], preOrdered: [
        '**Hide the screen and ask:** what does one come here to decide? The answer fits in one sentence, or the screen is doing two jobs.',
        '**Follow the thumb.** The main action is at the bottom, wide, alone. Rare actions sit far from it, especially those that delete.',
        '**Count the information before the action.** If nine things must be read before pressing, four or five can move to another screen.',
      ], after: [
        'This is when everything can be moved without regret. Keep your wireframes: six months later they explain why the screen is arranged this way.',
      ] },
      { heading: 'The fifteen states a mockup forgets', body: [
        'Run every important screen through this list. For each line there are three possible answers: it is drawn, it is decided in writing, or it never happens here and you can say why.',
      ], list: [
        '**Empty.** The first morning: no order, no customer, no photo. What does the screen say, and where does one begin?',
        '**Waiting.** The server is thinking. What stays readable, and from when is a retry offered?',
        '**No network.** What people still see, what they can still do, and what leaves on its own afterwards. The mechanics are in [the offline app](' + L.horsligne + ').',
        '**Error.** A sentence that says what to do. “An error occurred” tells nobody anything.',
        '**Permission refused.** Camera, notifications, location, contacts: a second path for whoever said no.',
        '**Very long name.** Shop, street, item: two lines, with the difference first.',
        '**Arabic.** The mirrored screen, digits in their place, mixed texts that read.',
        '**Large letters.** The phone setting some of your customers have already turned on.',
        '**Full sun.** Light greys disappear, and thin strokes too.',
        '**One hand, or gloves.** The driver holds a box, the picker is in the cold room.',
        '**Small, old phone.** Less height: does the button slip under the keyboard?',
        '**A call in the middle.** You answer, you come back: is the entry still there?',
        '**First time, hundredth time.** The first needs an explanation, the hundredth needs a shortcut.',
        '**Signed out.** The session ends with a full basket. Does the basket survive signing in again?',
        '**Gone meanwhile.** The item is sold out, the account is closed, a colleague has already delivered.',
      ], after: [
        'Fifteen lines for twelve screens sounds like a lot. In practice the same components return: an item row, a banner, a waiting message. Drawing them once is often enough to cover several screens.',
      ] },
      { heading: 'Mobile app design in Arabic: the screen changes direction', body: [
        'Translating the words is the smaller half of the work. What the mockup must show:',
      ], list: [
        '**The mirror.** Back, steps, lists and progress bars start from the right. Apple’s guide asks that [a back button point to the right to match the reading order, and that the digits of a number never be reversed](' + X.artl + ').',
        '**What does not flip.** Photos, logos, a clock, a phone number.',
        '**Mixed texts.** “⁧سميد ⁦25 kg⁩⁩” mixes two directions in one line. Show an item, an address and a reference of that kind.',
        '**Digits.** Choose one form and write it down: quantities, times and dates must read the same everywhere.',
        '**The typeface.** Arabic needs more line height. A button fitted to the millimetre in French cuts the dots under the letters.',
        '**Darija.** The words your customers really say, if the app speaks to people who write them. Decide it with them.',
      ], after: [
        'To check without waiting for the translation, Android provides [a test language, AR (XB), that sets the English interface from right to left](' + X.gpseudo + '). That checks the built app; the mockup itself gets drawn for real. The rest is in [an app in Arabic and in French](' + L.arabe + ').',
      ] },
      { heading: 'Fingers, letters, contrast: what the official pages say', body: [
        'Here are the numbers to ask for, read on the official pages on 2 December 2026. They can be checked on the mockup with a ruler.',
      ], list: [
        '**Touch area, iPhone.** Apple gives as a general rule [at least 44 by 44 points for a button](' + X.abtn + ').',
        '**Touch area, Android.** Google recommends [at least 48 by 48 dp, and larger is better](' + X.gacc + ').',
        '**The W3C minimum.** The target size criterion of WCAG 2.2 sets [at least 24 by 24 CSS pixels, with exceptions](' + X.wtarget + '); it is a floor, for every way of pointing.',
        '**Contrast.** WCAG asks for [4.5 to 1 for text, 3 to 1 for large text](' + X.wcontrast + '). Android recommends [at least 4.5 to 1 below 18 sp](' + X.gacc + ').',
        '**Large letters.** Apple advises giving the option [to enlarge text by at least 200 percent](' + X.aacc + '); WCAG asks [that text can go up to 200 percent without losing content or function](' + X.wresize + ').',
        '**Permissions.** Android advises [asking for a permission in context, and letting whoever refuses carry on](' + X.gperm + '). Apple advises [waiting until the person uses the feature concerned](' + X.apriv + ').',
      ], after: [
        '**How to check without a tool.** Show the mockup on a real phone, at real size. Touch every button with the thumb, standing. Go out into the sun. Then hand the phone to someone who wears reading glasses, without the glasses.',
      ] },
      { heading: 'Mobile app mockup, a filled example: ordering from a depot', body: [
        '**Constructed example.** A depot serves grocers. Today orders arrive by phone and voice message. The app has three roles. Add them one by one, then add offline and Arabic: the drawing counts the screens and the states.',
      ], visual: 'carte', after: [
        '**What the two numbers say.** With the customer and the depot manager, 9 screens hide 32 states. The driver brings the count to 12 screens and 42 states. Offline adds 10, Arabic 12: 64. The map counts only six kinds of states to stay readable. So two teams can quote “twelve screens” and be talking about two different projects.',
      ] },
      { heading: 'The list of screens, with one sentence per screen', body: [
        'The most useful column in a list of screens is one sentence: **what the person decides here**. This is the one for the example.',
      ], list: [
        '**Everyone · Sign in:** am I in the right shop?',
        '**Customer · Catalogue:** what am I about to run out of?',
        '**Customer · Basket:** is this the right quantity?',
        '**Customer · Sent:** can I close the app with peace of mind?',
        '**Customer · My orders:** do I repeat the same order?',
        '**Depot manager · Received:** which one to prepare first?',
        '**Depot manager · Preparation:** is this line ready, or incomplete?',
        '**Depot manager · Missing:** what to offer instead?',
        '**Depot manager · Accounts:** who is allowed to order?',
        '**Driver · Round:** where do I go now?',
        '**Driver · Delivery:** has everything come off the lorry?',
        '**Driver · Proof:** does the customer agree with what was received?',
      ], after: [
        'If no sentence comes for a screen, it may be decorative. If two come, it probably needs two screens. In the example, “Basket” and “Sent” began as one: the customer never knew whether the order had left.',
      ] },
      { heading: 'Testing a prototype with five people, without a line of code', body: [
        'Five people from the trade, one at a time, fifteen minutes, one phone. The screens are linked and nothing else works: that is enough to see whether people find their way.',
      ], preOrdered: [
        '**Give a task with a reason.** “Your shop has run out of water, do what is needed.” Avoid “press Order”: the sentence contains the answer.',
        '**Stay silent.** If the person asks “where do I click?”, answer “what would you do if I were away?”.',
        '**Note the first gesture.** Where the thumb goes first is worth more than the opinion given at the end.',
        '**Note the words.** If they say “slip” and the screen says “consignment note”, the screen changes its word.',
        '**Break something.** Cut the network, switch to Arabic, set large letters, ring the phone in the middle of the basket.',
        '**Stop at five.** Fix, then start again with five others.',
      ], after: [
        '**Constructed example.** Four tasks, five people, twenty attempts. Repeat the previous order: 5 out of 5. Report a missing bag: 2 out of 5. Say what became of the order without network: 1 out of 5. Place an order again in Arabic: 4 out of 5. Total, 12 out of 20. A button is renamed, the “1 order kept” card is added; five other people score 5, 4, 5 and 4, or 18 out of 20.',
        '**What counts:** finishing alone, saying in one’s own words what just happened, going back without panic. **What does not count:** “it is pretty”, “my nephew would understand”, and your own success, since you know the way.',
      ] },
      { heading: 'App mockup with Figma, with AI, with a free template', body: [
        'These are three ways of reaching a drawing. None replaces the questions above, and we rank no tool.',
      ], list: [
        '**Figma and tools of the same kind.** They give shared, commented screens, linked into a prototype, with reusable components. They do not warn you that a state is missing: a very tidy file may contain only the fine day.',
        '**A mobile app mockup made with AI.** One description, and plausible screens appear. That is precious for comparing directions the same day. Texts are short, lists are full, names are often English: AI readily draws the day when all goes well. Ask it for the fifteen states, one at a time. For what follows, see [from an AI prototype to a live app](' + L.ia + ').',
        '**A free template.** It quickly gives a consistent style. It was drawn for another business: a shoe catalogue thinks in photos, a depot thinks in quantities and shortages. Check its right of use, that of its icons and typefaces, and whether a right-to-left version exists.',
        '**Paper.** Still unbeaten for the first hour, because nobody dares defend a sketch.',
      ], after: [
        '**A simple way to combine them.** Paper for the screen, AI or a template for three directions, a design tool for the chosen version and its states, a phone for the test.',
      ] },
      { heading: 'And a website mockup?', body: [
        'The method is the same, with other states: computer and phone, the page opened from a search engine, the form, the old address. Part of the work moves: the text and the order of pages weigh more than the screens. See [the website brief, page by page](' + L.cahierweb + '), [Algerian websites listed by use](' + L.sites + ') to look at what your trade does, and [the sourced selection of web agencies](' + L.topweb + ').',
      ] },
      { heading: 'What you should receive, and in whose name', body: [
        'A picture sent by message is not enough: it can be neither corrected nor built from. Ask for these items in writing, before the first screen.',
      ], list: [
        '**The editable source file,** in a space opened in your company’s name, with your address as owner.',
        '**The components:** buttons, rows, fields, messages, each with its states.',
        '**The texts,** separate from the images, in the three languages, including error messages and notifications.',
        '**Icons, typefaces, photos,** with their source and right of use noted beside them. For a legal question, consult a professional; this page gives no opinion on it.',
        '**Sizes and colours** as a list, with contrast measured.',
        '**The prototype** reachable by a link, without depending on one person’s account.',
        '**An export** of the screens as images and PDF, dated, for the day the tool changes.',
      ], after: [
        'The question to ask is short: **if we change teams tomorrow, what do they open?** The same principle holds for the stores, to be opened early and in the company’s name, see [publishing an app](' + L.publier + ').',
      ] },
      { heading: 'Reading a mockup when you are the one paying: ten questions', body: [
        'You do not have to judge the colours. Ask these questions, in this order, screen by screen.',
      ], preOrdered: [
        'What is decided on this screen?',
        'What does it look like on the first morning?',
        'And with my customer with the longest name?',
        'And without network, where it will really be used?',
        'Show it to me in Arabic, on a phone.',
        'Show it to me in large letters.',
        'What happens if the person says no to this permission?',
        'What happens if two people do this at the same moment?',
        'Where does each piece of information come from, and who updates it?',
        'What on this screen will wait for the second version?',
      ], after: [
        'The ninth question avoids the most surprises. A nicely placed figure, “3 in stock” for instance, assumes that someone, somewhere, keeps that figure up to date.',
      ] },
      { heading: 'Signs that a screen cannot be built as drawn', body: [
        'None is serious if it is seen in time.',
      ], list: [
        '**Data nobody has.** One photo per item when you have three thousand without a photo.',
        '**Assumed immediacy.** The driver’s position moves continuously, in an area with no network.',
        '**Perfect texts.** Every name has twelve letters and every first name is the same.',
        '**A single phone format,** always the tallest.',
        '**Components that change between screens:** three “Confirm” buttons, three sizes.',
        '**A hidden gesture** with no other way to get there: swipe, long press, shake.',
        '**A silent dependency:** payment, map, sending messages, without naming the service that does it.',
        '**No way back** after an action that deletes or sends.',
      ], after: [
        'Have the person who will develop it read the mockup before you approve it. An hour together over the drawing replaces many exchanges; what takes time afterwards is in [real development timelines](' + L.delais + ').',
      ] },
      { heading: 'From mockup to written scope, then to the demo', body: [
        'A drawing is not enough to agree: two people see two things in the same picture. So each state becomes a line, and each line is checked in front of you.',
      ], list: [
        '**Basket, no network.** I press Keep, close the app, open it again: the order is there. Check: the network is cut during the demo.',
        '**Catalogue, in Arabic.** Arrow, rows and basket are mirrored, “25 kg” reads as one block. Check: the phone language is changed.',
        '**Received, empty.** One sentence and one action. Check: it is opened with a new account.',
        '**Delivery, permission refused.** The code is typed by hand. Check: the camera is refused.',
        '**My orders, large letters.** No word cut. Check: the phone is set to its maximum.',
      ], after: [
        'These lines go into [the brief for an app](' + L.cahier + '), and they come back at each step, as in [acceptance with a demo](' + L.recette + '). An approved mockup also carries a number and a date: any later change can be seen.',
      ] },
      { heading: 'The best companies to design and develop an app', body: [
        '**This page ranks nobody, and no official ranking exists.** To build your list, start from [the sourced selection of app development companies](' + L.top + '), [the directory of mobile app companies](' + L.annuaire + ') and, to see what already exists, [the list of Algerian apps](' + L.apps + '). In front of a mockup, good ones are recognised by six signs:',
      ], list: [
        '**They ask for your real data** before drawing.',
        '**They show a bad day** without being asked.',
        '**They remove screens,** and say why.',
        '**They bring together whoever draws and whoever develops.**',
        '**They write what the picture does not say.**',
        '**They leave the files and accounts in your name.**',
      ], after: [
        'To go further, see [how to choose a mobile development company](' + L.societe + ').',
        '**Symloop builds the app behind the mockup.** A software company in Algiers and Sétif, it develops [iOS and Android apps](' + L.mobile + '), web platforms, SaaS, custom software and AI systems. More than 100 projects delivered, a written scope before starting, a demo every two weeks, code and accounts in your name, 5.0 on Clutch. You have a mockup, a sketch or only the problem: [let us talk](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is a mobile app mockup?', a: 'It is the drawing of an app’s screens before the code, with their texts, colours and states. It shows what each screen looks like, including empty, without network, in error, in Arabic or in large letters. It shows neither speed nor real data.' },
        { q: 'What is the difference between an app wireframe, a mockup and a prototype?', a: 'The wireframe decides the order of information with grey frames. The mockup gives the appearance of each screen and its states. The prototype links the screens so that a person touches them on a phone and finishes a task. None of the three is the app.' },
        { q: 'How do you make a mobile app mockup?', a: 'Write the list of screens with, for each, what the person decides there. Make a sketch, then a wireframe, then the mockup of the main screen with your real data. Run it through the forgotten states, link the screens and test with five people before approving.' },
        { q: 'Can you make a mobile app mockup with AI or for free?', a: 'Yes, to compare directions: AI and free templates quickly give plausible screens. They mostly show the day when all goes well, and a template was drawn for another business. Ask for the states one at a time, check the right of use and test in Arabic.' },
        { q: 'What should you receive at the end of a mockup?', a: 'The editable source file in a space in your company’s name, the components with their states, the texts in the three languages, icons and typefaces with their right of use noted, sizes and colours as a list, a prototype by link and a dated export.' },
        { q: 'Which company should you choose in Algeria to design and develop an app?', a: 'There is no official ranking. Choose the one that asks for your real data, shows a bad day, writes what the picture does not say and leaves the accounts in your name. Symloop, in Algiers and Sétif, has delivered more than 100 projects and builds iOS and Android apps, web platforms and SaaS.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The fine day draws itself. The other seven have to be asked for.' },
      { after: 8, text: 'Where the thumb goes first is worth more than the opinion given at the end.' },
    ],
    cta: { eyebrow: 'A mockup, a sketch, a problem', title: 'Let us talk about the screen that matters most', body: 'Who uses it, where, and the day it goes wrong: that is enough to start talking. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read also', items: [
      { href: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/', kind: '2027', name: 'Web accessibility: removing the steps in front of the door' },
      { href: L.mobile, kind: 'Services', name: 'iOS and Android apps' },
      { href: L.idee, kind: 'Ideas', name: 'App ideas: sixteen problems' },
      { href: L.cahier, kind: 'Method', name: 'Brief for an app' },
      { href: L.arabe, kind: 'Arabic', name: 'An app in Arabic and in French' },
      { href: L.horsligne, kind: 'Network', name: 'Offline app' },
      { href: L.ia, kind: 'AI', name: 'Building an app with AI' },
      { href: L.top, kind: 'List', name: 'App development companies' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your screen' },
    ] },
  },
  ar: {
    kind: 'تطبيق هاتف · تصميم · الجزائر · ' + I('2027'), title: 'تصميم واجهة تطبيق في الجزائر (' + I('2027') + '): الشاشات والحالات المنسية والعربية ودون شبكة، تُحسم قبل الكود',
    dek: 'تصميم واجهة تطبيق يعرض غالباً اليوم الذي يسير فيه كل شيء جيداً، أما تطبيقك فسيعيش الأيام الأخرى. إليك ما يجب أن يجيب عنه التصميم قبل الكود: خمس عشرة حالة منسية، والعربية، وانقطاع الشبكة، والحروف الكبيرة، واختبار مع خمسة أشخاص، والملفات التي تستلمها.',
    publishedAt: 'ديسمبر 2026', readTime: '14 دقيقة قراءة', author: 'Symloop', about: ['تصميم واجهة تطبيق', 'مخطط شاشات التطبيق', 'نموذج تفاعلي لتطبيق', 'تصميم تطبيق هاتف', 'واجهة عربية', 'الجزائر 2027'],
    intro: [
      '**تصميم واجهة تطبيق هو رسم الشاشات قبل الكود، ولا ينفع إلا إذا أظهر الأيام السيئة أيضاً.** اسم أطول من اللازم، وقائمة فارغة، وشبكة مقطوعة، وإذن مرفوض، وشخص يقرأ العربية: كل حالة غائبة عن الرسم ستُحسم لاحقاً، على عجل، على يد شخص لم يحضر الاجتماع.',
      'ربما وصلتك شاشات جميلة. تساعدك هذه الصفحة على قراءتها وسؤالها واستكمالها **قبل بدء التطوير**. والتطبيق المتخذ مثالاً، وهو الطلب من مستودع، افتراضي: الأشخاص والمنتجات والأعداد غير حقيقية.',
    ],
    sections: [
      { heading: 'التصميم يعرض اليوم الجميل، والتطبيق يعيش بقية الأيام', body: [
        'في التصميم اسم الزبون علي. شبكته كاملة، وفي قائمته ثلاثة منتجات بأسماء قصيرة، وبصره جيد ويداه فارغتان. اختر يوماً آخر: في جهة الشاشة كما رُسمت، وفي الأخرى الشاشة نفسها بعد حسم السؤال.',
      ], visual: 'jours', after: [
        '**لا يوم من هذه الأيام نادر.** القبو بلا شبكة، والقائمة فارغة في الصباح الأول، والرصيف تحت الشمس، واسم المحل قد يكون «المواد الغذائية العامة عبد الرحمن وأبناؤه». تبقى شاشة اليوم الجميل نافعة لأنها تقول المقصد. لكن تنقصها سبع جارات.',
        '**أول ما تفعله اليوم.** افتح تصميمك، وخذ أهم شاشة واملأها ببياناتك الحقيقية: الزبون صاحب أطول اسم، والمنتجات المتشابهة، وكمية من أربعة أرقام. ما يخرج عن مكانه هو قائمة أسئلتك الأولى.',
      ] },
      { heading: 'رسم أولي ومخطط وتصميم ونموذج تفاعلي وتطبيق: خمسة مستويات وخمسة أسئلة', body: [
        'تُستعمل هذه الكلمات بعضها مكان بعض، ومن هنا يبدأ سوء الفهم. كل مستوى يحسم سؤالاً ويسكت عن البقية. حرّك المؤشر: يُضاف سطر واحد هو وقت التسليم، وتُظهر الخيوط ما يمسّه.',
      ], visual: 'niveaux', after: [
        '**الرسم الأولي:** ورقة نتفق بها على ما يُفعل هنا. **مخطط الشاشة (' + I('wireframe') + '):** إطارات رمادية نقرر بها أي معلومة تأتي أولاً. **تصميم الواجهة:** الشاشات بنصوصها وألوانها وحالاتها. **النموذج التفاعلي (' + I('prototype') + '):** الشاشات نفسها مربوطة، تُلمس على هاتف. **التطبيق:** كود وبيانات وحسابات وأشخاص يعتمدون عليه.',
        '**المستوى المناسب هو أدنى مستوى يجيب عن سؤال اليوم.** إذا كنت ما زلت متردداً في ما تفعله الشاشة فالتصميم المتقن سيجرّك إلى الحديث عن الألوان. وإذا لم تُختبر الفكرة نفسها بعد فابدأ بـ[اختبار فكرة التطبيق في عشرة أيام](' + L.idee + ').',
      ] },
      { heading: 'مخطط شاشات التطبيق: ترتيب المعلومات أولاً', body: [
        'المخطط الجيد يُقرأ من بُعد متر، دون ألوان. تكفي ثلاثة اختبارات.',
      ], preOrdered: [
        '**أخفِ الشاشة واسأل:** ماذا نأتي لنقرر هنا؟ إما أن يتسع الجواب في جملة، أو أن الشاشة تقوم بعملين.',
        '**اتبع الإبهام.** الإجراء الأساسي في الأسفل، عريض ووحده. والإجراءات النادرة بعيدة عنه، خاصة ما يحذف.',
        '**عُدّ المعلومات قبل الإجراء.** إذا وجبت قراءة تسعة أشياء قبل الضغط فيمكن نقل أربعة أو خمسة إلى شاشة أخرى.',
      ], after: [
        'هذا وقت نقل كل شيء دون ندم. واحتفظ بمخططاتك: فهي تشرح بعد ستة أشهر لماذا رُتبت الشاشة هكذا.',
      ] },
      { heading: 'خمس عشرة حالة ينساها التصميم', body: [
        'مرّر كل شاشة مهمة على هذه القائمة. ولكل سطر ثلاثة أجوبة ممكنة: مرسوم، أو محسوم كتابة، أو لا يحدث هنا أبداً وتعرف كيف تقول لماذا.',
      ], list: [
        '**فارغة.** الصباح الأول: لا طلبية ولا زبون ولا صورة. ماذا تقول الشاشة ومن أين نبدأ؟',
        '**في انتظار.** الخادم يعالج. ما الذي يبقى مقروءاً، ومتى نقترح المحاولة من جديد؟',
        '**دون شبكة.** ما يُرى، وما يُفعل، وما يُرسل وحده بعد ذلك. والآلية موصوفة في [التطبيق دون شبكة](' + L.horsligne + ').',
        '**خطأ.** جملة تقول ماذا نفعل. أما «حدث خطأ» فلا تقول شيئاً لأحد.',
        '**إذن مرفوض.** الكاميرا والإشعارات والموقع وجهات الاتصال: طريق ثانٍ لمن قال لا.',
        '**اسم طويل جداً.** محل أو شارع أو منتج: سطران، وما يميّز يأتي أولاً.',
        '**العربية.** شاشة معكوسة الاتجاه، وأرقام في مكانها، ونصوص مختلطة تُقرأ.',
        '**حروف كبيرة.** إعداد في الهاتف فعّله بعض زبائنك من قبل.',
        '**تحت الشمس.** يختفي الرمادي الفاتح، وتختفي الخطوط الرفيعة.',
        '**يد واحدة أو قفازات.** الموصّل يحمل صندوقاً، والمحضّر في غرفة التبريد.',
        '**هاتف صغير وقديم.** ارتفاع أقل: هل يختفي الزر تحت لوحة المفاتيح؟',
        '**مكالمة في الوسط.** ترد ثم تعود: هل بقي ما كتبته؟',
        '**المرة الأولى والمرة المئة.** الأولى تحتاج إلى شرح، والمئة تحتاج إلى اختصار.',
        '**انتهاء الجلسة.** تنتهي والسلة مملوءة. هل تبقى السلة بعد الدخول من جديد؟',
        '**اختفى في الأثناء.** نفد المنتج، أو أُغلق الحساب، أو سلّم زميل قبلك.',
      ], after: [
        'خمسة عشر سطراً لاثنتي عشرة شاشة تبدو كثيرة. لكن المكوّنات نفسها تعود: سطر منتج، وشريط تنبيه، ورسالة انتظار. ورسمها مرة واحدة يغطي غالباً عدة شاشات.',
      ] },
      { heading: 'تصميم تطبيق بالعربية: الشاشة تغيّر اتجاهها', body: [
        'ترجمة الكلمات هي النصف الأصغر من العمل. وهذا ما يجب أن يظهره التصميم:',
      ], list: [
        '**الانعكاس.** الرجوع والمراحل والقوائم وأشرطة التقدم تبدأ من اليمين. ويطلب دليل ' + I('Apple') + ' [أن يشير زر الرجوع إلى اليمين ليوافق ترتيب القراءة، وألا تُعكس أرقام العدد أبداً](' + X.artl + ').',
        '**ما لا ينعكس.** الصور والشعارات والساعة ورقم الهاتف.',
        '**النصوص المختلطة.** «سميد ' + I('25 kg') + '» يجمع اتجاهين في سطر واحد. اعرض منتجاً وعنواناً ومرجعاً من هذا النوع.',
        '**الأرقام.** اختر شكلاً واحداً واكتبه: الكميات والأوقات والتواريخ تُقرأ بالطريقة نفسها في كل مكان.',
        '**الخط.** العربية تحتاج إلى ارتفاع أكبر للسطر. فالزر المضبوط على الفرنسية يقطع النقاط تحت الحروف.',
        '**الدارجة.** الكلمات التي يقولها زبائنك فعلاً، إذا كان التطبيق يخاطب من يكتبونها. ويُحسم ذلك معهم.',
      ], after: [
        'وللتحقق دون انتظار الترجمة، يوفّر ' + I('Android') + ' [لغة تجريبية هي ' + I('AR (XB)') + ' تجعل الواجهة الإنجليزية من اليمين إلى اليسار](' + X.gpseudo + '). هذا فحص للتطبيق بعد بنائه؛ أما التصميم فيُرسم فعلاً. والبقية في [تطبيق بالعربية والفرنسية](' + L.arabe + ').',
      ] },
      { heading: 'الأصابع والحروف والتباين: ما تقوله الصفحات الرسمية', body: [
        'هذه الأعداد التي تطلبها، قُرئت في الصفحات الرسمية يوم ' + I('2') + ' ديسمبر ' + I('2026') + '. ويمكن التحقق منها على التصميم بالمسطرة.',
      ], list: [
        '**مساحة اللمس، ' + I('iPhone') + '.** تعطي ' + I('Apple') + ' قاعدة عامة: [' + I('44') + ' في ' + I('44') + ' نقطة على الأقل للزر](' + X.abtn + ').',
        '**مساحة اللمس، ' + I('Android') + '.** توصي ' + I('Google') + ' بـ[' + I('48') + ' في ' + I('48 dp') + ' على الأقل، والأكبر أفضل](' + X.gacc + ').',
        '**الحد الأدنى لدى ' + I('W3C') + '.** يحدد معيار حجم الهدف في ' + I('WCAG 2.2') + ' [' + I('24') + ' في ' + I('24') + ' بكسل ' + I('CSS') + ' على الأقل مع استثناءات](' + X.wtarget + ')؛ وهو حد أدنى لكل وسائل التأشير.',
        '**التباين.** يطلب ' + I('WCAG') + ' [' + I('4.5') + ' إلى ' + I('1') + ' للنص و' + I('3') + ' إلى ' + I('1') + ' للنص الكبير](' + X.wcontrast + '). ويوصي ' + I('Android') + ' بـ[' + I('4.5') + ' إلى ' + I('1') + ' على الأقل دون ' + I('18 sp') + '](' + X.gacc + ').',
        '**الحروف الكبيرة.** تنصح ' + I('Apple') + ' بإتاحة [تكبير النص بنسبة ' + I('200') + ' في المئة على الأقل](' + X.aacc + ')؛ ويطلب ' + I('WCAG') + ' [أن يبلغ النص ' + I('200') + ' في المئة دون فقدان محتوى أو وظيفة](' + X.wresize + ').',
        '**الأذونات.** ينصح ' + I('Android') + ' [بطلب الإذن في سياقه، وبترك من يرفض يواصل](' + X.gperm + '). وتنصح ' + I('Apple') + ' [بالانتظار حتى يستعمل الشخص الوظيفة المعنية](' + X.apriv + ').',
      ], after: [
        '**كيف تتحقق دون أداة.** اعرض التصميم على هاتف حقيقي بحجمه الفعلي. المس كل زر بالإبهام وأنت واقف. اخرج إلى الشمس. ثم أعط الهاتف لشخص يستعمل نظارة القراءة، دون نظارته.',
      ] },
      { heading: 'تصميم واجهة تطبيق، مثال مملوء: الطلب من مستودع', body: [
        '**مثال افتراضي.** مستودع يزوّد البقالين. والطلبيات تصل اليوم بالهاتف والرسائل الصوتية. للتطبيق ثلاثة أدوار. أضفها واحداً واحداً، ثم أضف العمل دون شبكة والعربية: الرسم يعدّ الشاشات والحالات.',
      ], visual: 'carte', after: [
        '**ما يقوله العددان.** مع الزبون ومسؤول المستودع، تخفي ' + I('9') + ' شاشات ' + I('32') + ' حالة. ويرفع الموصّل العدد إلى ' + I('12') + ' شاشة و' + I('42') + ' حالة. ويضيف العمل دون شبكة ' + I('10') + ' والعربية ' + I('12') + '، فتصير ' + I('64') + '. ولا تعدّ الخريطة إلا ستة أنواع من الحالات لتبقى مقروءة. فقد يقدّر فريقان «اثنتي عشرة شاشة» وهما يتحدثان عن مشروعين مختلفين.',
      ] },
      { heading: 'قائمة الشاشات، وجملة لكل شاشة', body: [
        'أنفع خانة في قائمة الشاشات جملة واحدة: **ماذا يقرر الشخص هنا**. وهذه جمل المثال.',
      ], list: [
        '**الجميع · الدخول:** هل أنا في محلّي؟',
        '**الزبون · المنتجات:** ما الذي سينقصني؟',
        '**الزبون · السلة:** هل هذه هي الكمية الصحيحة؟',
        '**الزبون · أُرسلت:** هل أغلق التطبيق مطمئناً؟',
        '**الزبون · طلبياتي:** هل أعيد الطلبية نفسها؟',
        '**مسؤول المستودع · الواردة:** أيها أحضّر أولاً؟',
        '**مسؤول المستودع · التحضير:** هل هذا السطر جاهز أم ناقص؟',
        '**مسؤول المستودع · النواقص:** ماذا أقترح بدلاً منه؟',
        '**مسؤول المستودع · الحسابات:** من يحق له أن يطلب؟',
        '**الموصّل · الجولة:** إلى أين أذهب الآن؟',
        '**الموصّل · التسليم:** هل أُنزل كل شيء من الشاحنة؟',
        '**الموصّل · الإثبات:** هل يوافق الزبون على ما استلمه؟',
      ], after: [
        'إذا لم تجد جملة لشاشة فقد تكون للزينة. وإذا وجدت جملتين فالأرجح أنها تحتاج إلى شاشتين. في المثال كانت «السلة» و«أُرسلت» شاشة واحدة في البداية: فلم يكن الزبون يعرف هل خرجت طلبيته.',
      ] },
      { heading: 'اختبار نموذج تفاعلي مع خمسة أشخاص، دون سطر من الكود', body: [
        'خمسة أشخاص من المهنة، واحداً واحداً، خمس عشرة دقيقة، وهاتف. الشاشات مربوطة ولا شيء آخر يعمل: وهذا يكفي لترى هل يجد الناس طريقهم.',
      ], preOrdered: [
        '**أعط مهمة لها سبب.** «نفد الماء من محلك، فافعل ما يلزم.» وتجنّب «اضغط أرسل الطلبية»: فالجملة تحمل الجواب.',
        '**اسكت.** إذا سألك «أين أضغط؟» فقل «ماذا كنت ستفعل لو كنت غائباً؟».',
        '**سجّل الحركة الأولى.** المكان الذي يذهب إليه الإبهام أولاً أثمن من الرأي في النهاية.',
        '**سجّل الكلمات.** إذا قالوا «البون» وقالت الشاشة «سند التسليم» فلتغيّر الشاشة كلمتها.',
        '**اكسر شيئاً.** اقطع الشبكة، وانتقل إلى العربية، واضبط الحروف الكبيرة، واتصل بالهاتف والسلة مفتوحة.',
        '**توقف عند خمسة.** صحّح، ثم أعد مع خمسة آخرين.',
      ], after: [
        '**مثال افتراضي.** أربع مهام وخمسة أشخاص وعشرون محاولة. إعادة الطلبية السابقة: ' + I('5') + ' من ' + I('5') + '. التبليغ عن كيس ناقص: ' + I('2') + ' من ' + I('5') + '. معرفة مصير الطلبية دون شبكة: ' + I('1') + ' من ' + I('5') + '. إعادة الطلب بالعربية: ' + I('4') + ' من ' + I('5') + '. المجموع ' + I('12') + ' من ' + I('20') + '. نغيّر اسم زر ونضيف بطاقة «طلبية واحدة محفوظة»؛ فيحقق خمسة آخرون ' + I('5') + ' و' + I('4') + ' و' + I('5') + ' و' + I('4') + '، أي ' + I('18') + ' من ' + I('20') + '.',
        '**ما يُحسب:** أن يُنهي وحده، وأن يقول بكلماته ما حدث للتو، وأن يرجع دون ارتباك. **وما لا يُحسب:** «إنه جميل»، و«ابن أخي سيفهم»، ونجاحك أنت، لأنك تعرف الطريق.',
      ] },
      { heading: 'تصميم واجهة تطبيق بـ' + I('Figma') + ' أو بالذكاء الاصطناعي أو بقالب مجاني', body: [
        'هذه ثلاث طرق للوصول إلى رسم. لا تعوّض واحدة منها الأسئلة السابقة، ونحن لا نرتّب أي أداة.',
      ], list: [
        '**' + I('Figma') + ' والأدوات من نوعه.** تعطي شاشات مشتركة عليها تعليقات، مربوطة في نموذج تفاعلي، بمكوّنات يُعاد استعمالها. لكنها لا تنبهك إلى حالة ناقصة: فقد لا يحوي ملف مرتب جداً إلا اليوم الجميل.',
        '**تصميم واجهة تطبيق بالذكاء الاصطناعي.** وصف واحد فتظهر شاشات معقولة. وهذا ثمين لمقارنة اتجاهات في اليوم نفسه. النصوص قصيرة والقوائم ممتلئة والأسماء إنجليزية غالباً: فهو يرسم بسهولة اليوم الذي يسير فيه كل شيء جيداً. اطلب منه الحالات الخمس عشرة واحدة واحدة. وللبقية انظر [من نموذج بالذكاء الاصطناعي إلى تطبيق في الخدمة](' + L.ia + ').',
        '**قالب مجاني.** يعطي بسرعة أسلوباً متناسقاً. لكنه رُسم لعمل آخر: فهرس أحذية يفكر بالصور، ومستودع يفكر بالكميات والنواقص. تحقق من حق استعماله وحق استعمال أيقوناته وخطوطه، ومن وجود نسخة من اليمين إلى اليسار.',
        '**الورق.** ما زال لا يُغلب في الساعة الأولى، لأن لا أحد يجرؤ على الدفاع عن رسم أولي.',
      ], after: [
        '**طريقة بسيطة للجمع بينها.** الورق للشاشة، والذكاء الاصطناعي أو قالب لثلاثة اتجاهات، وأداة تصميم للنسخة المختارة وحالاتها، وهاتف للاختبار.',
      ] },
      { heading: 'وتصميم موقع إلكتروني؟', body: [
        'الطريقة نفسها بحالات أخرى: الحاسوب والهاتف، والصفحة المفتوحة من محرك بحث، والاستمارة، والعنوان القديم. وينتقل جزء من العمل: النص وترتيب الصفحات أثقل وزناً من الشاشات. انظر [دفتر شروط موقع صفحة بصفحة](' + L.cahierweb + ')، و[مواقع جزائرية مرتبة حسب الاستعمال](' + L.sites + ') لترى ما يفعله مجالك، و[مختارات وكالات إنشاء المواقع بمصادرها](' + L.topweb + ').',
      ] },
      { heading: 'ما يجب أن تستلمه، وباسم من', body: [
        'صورة تصل في رسالة لا تكفي: لا يمكن تصحيحها ولا البناء منها. اطلب هذه العناصر كتابة، قبل أول شاشة.',
      ], list: [
        '**الملف المصدري القابل للتعديل،** في مساحة مفتوحة باسم مؤسستك، وعنوانك هو المالك.',
        '**المكوّنات:** أزرار وأسطر وحقول ورسائل، لكل منها حالاته.',
        '**النصوص،** منفصلة عن الصور، باللغات الثلاث، ومنها رسائل الخطأ والإشعارات.',
        '**الأيقونات والخطوط والصور،** مع مصدرها وحق استعمالها مكتوباً بجانبها. وفي المسائل القانونية استشر مختصاً؛ فهذه الصفحة لا تبدي فيها رأياً.',
        '**الأحجام والألوان** في قائمة، مع التباين المقيس.',
        '**النموذج التفاعلي** متاح برابط، دون ارتباط بحساب شخص.',
        '**تصدير** للشاشات صوراً و' + I('PDF') + '، مؤرخ، ليوم تتغير فيه الأداة.',
      ], after: [
        'السؤال قصير: **إذا غيّرنا الفريق غداً فماذا يفتح؟** والمبدأ نفسه يصلح لحسابات المتاجر، تُفتح مبكراً وباسم المؤسسة، انظر [نشر تطبيق](' + L.publier + ').',
      ] },
      { heading: 'قراءة التصميم حين تكون أنت من يدفع: عشرة أسئلة', body: [
        'ليس عليك أن تحكم على الألوان. اطرح هذه الأسئلة بهذا الترتيب، شاشة بعد شاشة.',
      ], preOrdered: [
        'ماذا نقرر في هذه الشاشة؟',
        'كيف تبدو في الصباح الأول؟',
        'ومع زبوني صاحب أطول اسم؟',
        'ودون شبكة، في المكان الذي تُستعمل فيه فعلاً؟',
        'أرني إياها بالعربية على هاتف.',
        'أرني إياها بحروف كبيرة.',
        'ماذا يحدث إذا رفض الشخص هذا الإذن؟',
        'ماذا يحدث إذا فعل شخصان هذا في اللحظة نفسها؟',
        'من أين تأتي كل معلومة ظاهرة، ومن يحدّثها؟',
        'ما الذي ينتظر النسخة الثانية في هذه الشاشة؟',
      ], after: [
        'السؤال التاسع هو الذي يجنّبك أكثر المفاجآت. فعدد موضوع بأناقة، مثل «بقي ' + I('3') + '»، يفترض أن شخصاً ما، في مكان ما، يحدّث هذا العدد.',
      ] },
      { heading: 'علامات على أن الشاشة لن تُبنى كما رُسمت', body: [
        'لا واحدة منها خطيرة إذا رأيتها في وقتها.',
      ], list: [
        '**بيانات لا يملكها أحد.** صورة لكل منتج وعندك ثلاثة آلاف منتج بلا صور.',
        '**فورية مفترضة.** موقع الموصّل يتحرك باستمرار في منطقة بلا شبكة.',
        '**نصوص مثالية.** كل الأسماء من اثني عشر حرفاً، والاسم الأول نفسه يتكرر.',
        '**هاتف بمقاس واحد،** هو الأطول دائماً.',
        '**مكوّنات تتغير من شاشة إلى أخرى:** ثلاثة أزرار «تأكيد» بثلاثة أحجام.',
        '**حركة مخفية** بلا وسيلة أخرى: سحب أو ضغط مطوّل أو هزّ.',
        '**اعتماد صامت:** دفع أو خريطة أو إرسال رسائل دون ذكر الخدمة التي تقوم به.',
        '**لا رجوع** بعد إجراء يحذف أو يرسل.',
      ], after: [
        'اجعل من سيطوّر يقرأ التصميم قبل أن توافق عليه. ساعة معاً حول الرسم تعوّض ذهاباً وإياباً كثيراً؛ وما يستغرق وقتاً بعدها موصوف في [الآجال الحقيقية للتطوير](' + L.delais + ').',
      ] },
      { heading: 'من التصميم إلى النطاق المكتوب، ثم إلى العرض', body: [
        'الرسم لا يكفي للاتفاق: شخصان يريان شيئين في الصورة نفسها. لذلك تصير كل حالة سطراً، ويُتحقق من كل سطر أمامك.',
      ], list: [
        '**السلة، دون شبكة.** أضغط «احفظ الطلبية»، وأغلق التطبيق ثم أفتحه: الطلبية موجودة. التحقق: تُقطع الشبكة أثناء العرض.',
        '**المنتجات، بالعربية.** السهم والأسطر والسلة من اليمين، و«' + I('25 kg') + '» تُقرأ كتلة واحدة. التحقق: تُغيَّر لغة الهاتف.',
        '**الواردة، فارغة.** جملة وإجراء. التحقق: تُفتح بحساب جديد.',
        '**التسليم، إذن مرفوض.** يُكتب الرمز باليد. التحقق: تُرفض الكاميرا.',
        '**طلبياتي، حروف كبيرة.** لا كلمة مقطوعة. التحقق: يُضبط الهاتف على أقصى حجم.',
      ], after: [
        'تدخل هذه الأسطر في [دفتر شروط التطبيق](' + L.cahier + ')، ونعود إليها في كل مرحلة، كما في [الاستلام بعرض عملي](' + L.recette + '). والتصميم الموافق عليه يحمل رقماً وتاريخاً: فيظهر كل تغيير بعده.',
      ] },
      { heading: 'أفضل الشركات لتصميم تطبيق وتطويره', body: [
        '**هذه الصفحة لا ترتّب أحداً، ولا يوجد ترتيب رسمي.** لتكوين قائمتك، انطلق من [مختارات شركات تطوير التطبيقات بمصادرها](' + L.top + ')، ومن [دليل شركات تطبيقات الهاتف](' + L.annuaire + ')، ولترى ما هو موجود من [قائمة التطبيقات الجزائرية](' + L.apps + '). وأمام تصميم، تُعرف الجيدة بست علامات:',
      ], list: [
        '**تطلب بياناتك الحقيقية** قبل أن ترسم.',
        '**تعرض يوماً سيئاً** دون أن تطلبه.',
        '**تحذف شاشات،** وتقول لماذا.',
        '**تجمع من يرسم ومن يطوّر.**',
        '**تكتب ما لا تقوله الصورة.**',
        '**تترك الملفات والحسابات باسمك.**',
      ], after: [
        'وللمزيد انظر [كيف تختار شركة تطوير تطبيقات الهاتف](' + L.societe + ').',
        '**' + I('Symloop') + ' تبني التطبيق الذي وراء التصميم.** شركة برمجيات في الجزائر العاصمة وسطيف، تطوّر [تطبيقات ' + I('iOS') + ' و' + I('Android') + '](' + L.mobile + ') ومنصات الويب و' + I('SaaS') + ' والبرمجيات على المقاس وأنظمة الذكاء الاصطناعي. أكثر من ' + I('100') + ' مشروع سُلّم، ونطاق مكتوب قبل البداية، وعرض كل أسبوعين، والكود والحسابات باسمك، و' + I('5.0') + ' على ' + I('Clutch') + '. لديك تصميم أو رسم أولي أو المشكلة وحدها: [لنتحدث عنها](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'ما هو تصميم واجهة تطبيق؟', a: 'هو رسم شاشات التطبيق قبل الكود، بنصوصها وألوانها وحالاتها. يُظهر كيف تبدو كل شاشة، ومنها الفارغة ودون شبكة وعند الخطأ وبالعربية وبحروف كبيرة. ولا يُظهر السرعة ولا البيانات الحقيقية.' },
        { q: 'ما الفرق بين مخطط الشاشة والتصميم والنموذج التفاعلي؟', a: 'المخطط يقرر ترتيب المعلومات بإطارات رمادية. والتصميم يعطي شكل كل شاشة وحالاتها. والنموذج التفاعلي يربط الشاشات ليلمسها شخص على هاتف وينهي مهمة. وليس أي من الثلاثة هو التطبيق.' },
        { q: 'كيف أنجز تصميم واجهة تطبيق؟', a: 'اكتب قائمة الشاشات، ولكل شاشة ما يقرره الشخص فيها. ارسم رسماً أولياً ثم مخططاً ثم تصميم الشاشة الأساسية ببياناتك الحقيقية. مرّرها على الحالات المنسية، واربط الشاشات، واختبر مع خمسة أشخاص قبل الموافقة.' },
        { q: 'هل يمكن تصميم واجهة تطبيق بالذكاء الاصطناعي أو مجاناً؟', a: 'نعم، لمقارنة الاتجاهات: الذكاء الاصطناعي والقوالب المجانية تعطي بسرعة شاشات معقولة. لكنها تعرض خاصة اليوم الذي يسير فيه كل شيء جيداً، والقالب رُسم لعمل آخر. اطلب الحالات واحدة واحدة، وتحقق من حق الاستعمال، واختبر بالعربية.' },
        { q: 'ماذا أستلم في نهاية التصميم؟', a: 'الملف المصدري القابل للتعديل في مساحة باسم مؤسستك، والمكوّنات بحالاتها، والنصوص باللغات الثلاث، والأيقونات والخطوط مع حق استعمالها مكتوباً، والأحجام والألوان في قائمة، ونموذجاً تفاعلياً برابط، وتصديراً مؤرخاً.' },
        { q: 'أي شركة أختار في الجزائر لتصميم تطبيق وتطويره؟', a: 'لا يوجد ترتيب رسمي. اختر التي تطلب بياناتك الحقيقية، وتعرض يوماً سيئاً، وتكتب ما لا تقوله الصورة، وتترك الحسابات باسمك. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع وتبني تطبيقات ' + I('iOS') + ' و' + I('Android') + ' ومنصات الويب و' + I('SaaS') + '.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'اليوم الجميل يرسم نفسه. أما السبعة الأخرى فتُطلب.' },
      { after: 8, text: 'المكان الذي يذهب إليه الإبهام أولاً أثمن من الرأي في النهاية.' },
    ],
    cta: { eyebrow: 'تصميم أو رسم أو مشكلة', title: 'لنتحدث عن أهم شاشة', body: 'من يستعملها، وأين، واليوم الذي تسوء فيه الأمور: هذا يكفي لبداية الحديث. سلّمت ' + I('Symloop') + '، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/', kind: '2027', name: 'سهولة الوصول إلى المواقع والتطبيقات: كيف تُزال الدرجات أمام الباب' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات ' + I('iOS') + ' و' + I('Android') },
      { href: L.idee, kind: 'أفكار', name: 'أفكار تطبيقات: ست عشرة مشكلة' },
      { href: L.cahier, kind: 'منهج', name: 'دفتر شروط تطبيق' },
      { href: L.arabe, kind: 'العربية', name: 'تطبيق بالعربية والفرنسية' },
      { href: L.horsligne, kind: 'شبكة', name: 'التطبيق دون شبكة' },
      { href: L.ia, kind: 'ذكاء اصطناعي', name: 'إنشاء تطبيق بالذكاء الاصطناعي' },
      { href: L.top, kind: 'قائمة', name: 'شركات تطوير التطبيقات' },
      { href: L.contact, kind: 'تواصل', name: 'تحدث معنا عن شاشتك' },
    ] },
  },
};

const KEYWORDS = "maquette application mobile, maquette application, wireframe application mobile, prototype application mobile, design application mobile, maquette application mobile figma, maquette application mobile exemple, maquette application mobile ia, maquette application mobile gratuit, maquette site web, maquette application algérie, développer une application en algérie, mobile app mockup, app mockup, app wireframe, app prototype, mobile app design, app mockup figma, app mockup ai, free app mockup, app design algeria, تصميم واجهة تطبيق, تصميم واجهات تطبيقات, تصميم تطبيق هاتف, تصميم تطبيق, نموذج تطبيق, تصميم واجهة تطبيق بالذكاء الاصطناعي, تطوير تطبيق الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
