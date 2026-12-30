import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-affichage-dynamique-algerie-2027-ecrans-magasin-restaurant-entreprise-panneau-led.mjs';

const SLUG = 'logiciel-affichage-dynamique-algerie-2027-ecrans-magasin-restaurant-entreprise-panneau-led';
const FIGURES = ['boucle', 'mots', 'pas', 'antenne', 'incidents'];
const DATE = '2026-12-26';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  saasList: '/developpement-saas-algerie/',
  mobileList: '/entreprises-developpement-application-mobile-algerie/',
  file: '/blog/systeme-de-gestion-de-file-d-attente-algerie-2027-tickets-appel-au-guichet-temps-d-attente-file-virtuelle-par-telephone-nombre-de-guichets/',
  borne: '/blog/borne-de-commande-restaurant-algerie-2027-menu-qr-code-commande-a-emporter-file-d-attente-paiement-especes-ecran-cuisine-numero-d-appel/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  tickets: '/blog/logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord/',
  api: '/blog/ouvrir-une-api-a-vos-partenaires-algerie-2027-cles-droits-quotas-webhooks-versions-documentation-sans-exposer-votre-systeme/',
  evenement: '/blog/logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  // public pages, read in December 2026
  acuite: 'https://www.yorku.ca/eye/acuity.htm',
  flash: 'https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html',
  contraste: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html',
  autoplay: 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay',
  sw: 'https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API',
  kiosque: 'https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode',
  mqtt: 'https://docs.oasis-open.org/mqtt/mqtt/v5.0/os/mqtt-v5.0-os.html',
  youtube: 'https://www.youtube.com/t/terms?hl=en',
};

const CONTENT = {
  fr: {
    kind: 'Vitrines, menus, ateliers, panneaux LED · Algérie · 2027',
    title: 'Logiciel affichage dynamique en Algérie (2027) : écrans de magasin, menu de restaurant, entreprise, panneau LED',
    dek: 'Le 3 janvier, six télévisions sont allumées dans six vitrines. Une seule dit quelque chose de juste, et personne ne s’arrête pour la lire. Un écran n’est pas écrit pour la personne qui l’a commandé, mais pour celle qui passe. Voici comment compter ses secondes, ses mots et ses points, et comment tenir la promesse chaque matin.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Logiciel affichage dynamique', 'Affichage dynamique en entreprise', 'Affichage dynamique pour restaurant', 'Affichage dynamique en vitrine', 'Application affichage dynamique', 'Logiciel écran LED', 'Panneau LED', 'Écran publicitaire en Algérie', 'Affichage dynamique sur TV', 'Menu sur écran'],
    intro: [
      `**Un logiciel affichage dynamique décide ce que montre un écran, à quelle heure, dans quel lieu, et jusqu’à quand.** Le reste, la télévision, le panneau, le petit boîtier derrière, ne fait qu’obéir.`,
      `Vous avez des magasins ou des pharmacies, avec des télévisions en vitrine nourries par des clés USB. Ou un restaurant, un café, avec le menu sur un écran. Ou une entreprise, une usine, un hôpital, où il faut informer des personnes qui n’ont pas d’adresse e-mail. Ou des panneaux LED dans la rue, dont vous louez le temps à des annonceurs. Ou une banque, une clinique, un hôtel, une école, avec des halls et des salles d’attente. Ou vous voulez vendre l’affichage par abonnement. Cette page est pour vous.`,
      `**Une seule télévision qui montre cinq images ? Une clé USB, ou un outil gratuit existant, et c’est réglé en une séance.** Franchement. La suite concerne plusieurs écrans, plusieurs lieux, plusieurs personnes qui les nourrissent. Une précision, une seule fois : les écrans visibles depuis la rue, la publicité, la musique et les films montrés en public, les caméras qui comptent une audience dépendent de règles et d’autorisations. Un avocat ou une avocate, ou l’administration compétente, vous répondra. Cette page ne les résume pas. Les six télévisions, le café, les 24 écrans et leurs 16 incidents sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Le 3 janvier, six télévisions', body: [
        `Un groupe de pharmacies, six vitrines, six télévisions. On les a posées en juin, avec soin. Tout était beau. Regardons-les un matin de janvier. La scène est inventée.`,
      ], preOrdered: [
        `**La première** annonce les horaires d’été.`,
        `**La deuxième** vante une promotion terminée depuis trois semaines.`,
        `**La troisième** affiche « Aucun signal », dans un coin, en petit.`,
        `**La quatrième** demande si l’on veut installer une mise à jour, maintenant ou plus tard.`,
        `**La cinquième** est noire.`,
        `**La sixième** marche parfaitement. Elle passe un très bon film de 90 secondes. Personne ne s’arrête 90 secondes devant une pharmacie, en janvier.`,
      ], after: [
        `Personne n’a été négligent. L’équipe d’installation a fait son travail. Les personnes au comptoir servent des clients, elles ne regardent pas leur propre vitrine de l’extérieur. **Le jour de la pose, tout était juste. Il manquait la suite.**`,
      ] },
      { heading: 'Une promesse renouvelée chaque matin', body: [
        `Une affiche en papier ment aussi, quand elle est vieille. Mais elle jaunit, elle se décolle, on voit qu’elle a vieilli. Un écran, lui, brille toujours comme au premier jour. Il dit une chose fausse avec une lumière neuve.`,
        `De ces six télévisions, gardons deux idées. Elles portent toute la page.`,
      ], list: [
        `**Un passant donne quelques secondes.** La longueur de la boucle, le nombre de mots, la taille des lettres se décident à partir de là. Pas à partir de ce que l’on aimerait dire.`,
        `**Un écran est une promesse que l’on refait chaque matin.** Il lui faut une personne responsable, une date de fin sur chaque message, et quelque chose de juste à montrer quand le réseau est coupé.`,
      ], after: [
        `Pensez à une broderie au point de croix. On compte chaque point. On ne brode pas une lettre de Molière sur un mouchoir : chaque mot coûte du fil et des heures, alors on choisit. **Votre écran mérite la même avarice.**`,
      ] },
      { heading: 'Une télévision, une clé USB : arrêtez-vous là', body: [
        `Avant de parler de logiciel, vérifions que vous en avez besoin. Répondez à voix haute.`,
      ], list: [
        `**Un seul écran, un seul lieu, cinq images qui changent chaque mois ?** Clé USB. Écrivez la date de fin dans le nom du fichier, par exemple « promo-jusqu-au-31-janvier », et un rappel dans votre téléphone.`,
        `**Deux ou trois écrans, une personne pour les nourrir, des images simples ?** Un outil d’affichage existant. Essayez-le avec le réseau coupé avant de le garder.`,
        `**Des écrans dans plusieurs villes, des messages différents selon le lieu et l’heure ?** Vous entrez dans le sujet de cette page.`,
        `**Des prix qui viennent de la caisse, un message urgent partout, des annonceurs qui paient ?** Vous y êtes en plein.`,
      ], after: [
        `**Le vrai seuil n’est pas le nombre d’écrans. C’est le moment où quelqu’un doit prendre sa voiture pour changer une image.** Ou celui où personne, au siège, ne peut dire ce que montre la vitrine de Constantine en ce moment.`,
      ] },
      { heading: 'Cinq écrans qui ne font pas le même métier', body: [
        `On dit « affichage dynamique » pour cinq choses différentes. Pour chacune, quatre questions : qui lit, combien de temps, qui la nourrit, à quoi elle est reliée.`,
      ], preOrdered: [
        `**La vitrine.** Affichage dynamique vitrine : une personne qui marche, quelques secondes, parfois à travers un reflet. Le siège écrit, le magasin ajoute un message local. Lié aux promotions et aux horaires.`,
        `**Le menu sur un écran.** Affichage dynamique restaurant : une personne debout, qui a faim, et qui veut un nom et un prix. La cuisine et la caisse le nourrissent. Lié aux plats encore disponibles. La commande, le numéro et l’écran de cuisine sont un autre sujet : [la borne de commande](${L.borne}).`,
        `**L’information interne.** Affichage dynamique entreprise : des équipes d’atelier, de cantine, de couloir, sans e-mail professionnel. Quelques minutes par jour, au même endroit. La sécurité, les ressources humaines et la production écrivent. Lié au planning et aux chiffres du jour.`,
        `**La salle d’attente et l’accueil.** Banque, clinique, hôtel, école : une personne assise, longtemps, un peu inquiète. L’accueil écrit. Lié aux horaires, aux salles, au plan des lieux. L’appel des numéros a sa propre page : [la gestion de file d’attente](${L.file}).`,
        `**Le panneau LED dans la rue, loué à des annonceurs.** Des voitures, des passants, de loin, sous le soleil. La régie écrit, chaque annonceur fournit ses images. Lié à des contrats et à une preuve de diffusion.`,
      ], after: [
        `Un même logiciel peut servir les cinq. Mais commencez par un seul métier. Celui qui se trompe le plus cher aujourd’hui, en temps ou en confiance.`,
      ] },
      { heading: 'Le passant a vingt secondes, votre boucle en dure quatre-vingt-seize', body: [
        `Un écran joue ses messages à la suite, puis recommence. Tout le monde veut sa place : la promotion, le vaccin, la carte de fidélité, le recrutement, les vœux. Chacun ajoute une image. « Une de plus, ça ne coûte rien. »`,
        `Voyons. C’est un calcul, avec nos hypothèses écrites. Chaque message dure 8 secondes. Les gens passent à n’importe quel moment, et l’écran reste sous leurs yeux pendant 20 secondes. Pour voir votre message en entier, il faut qu’il commence dans les 12 premières secondes. La part des personnes qui le voient du début à la fin est donc : 20 moins 8, divisé par la durée de la boucle, sans jamais dépasser 100 %. **Ajoutez des messages, et comptez les perles.**`,
      ], visual: 'boucle', after: [
        `Avec un seul message, 100 personnes sur 100 le voient. Avec deux, 75. Avec trois, 50. Avec six, 25. Avec douze, 12,5 : la boucle dure 96 secondes, et le passant est déjà au coin de la rue. **Le douzième message est payé par les onze autres.**`,
        `La règle pratique tient en une ligne : pour un écran que l’on voit en marchant, trois messages au plus. Il manque une place pour un quatrième ? Alors lequel des trois sort ? C’est cette question qui protège votre vitrine, pas le logiciel. Un bon outil la pose quand même : il affiche la durée de la boucle à côté du bouton « Ajouter ».`,
        `Et le film de 90 secondes de la sixième pharmacie ? Avec 20 secondes sous les yeux, personne ne le voit en entier. Découpez-le en scènes de 8 secondes, dont chacune se comprend seule, ou gardez-le pour la salle d’attente.`,
      ] },
      { heading: 'Dans la salle d’attente, tout s’inverse', body: [
        `Prenez la même boucle de douze messages, 96 secondes, et asseyez quelqu’un devant pendant 10 minutes. Elle lui revient 6,25 fois. Avec trois messages, 24 secondes, elle revient 25 fois. **Au dixième passage, la personne n’est plus informée. Elle est punie.**`,
        `Pour un public assis, il faut donc plus de messages, pas moins. Avec 30 messages différents, la boucle dure 240 secondes et revient 2,5 fois en 10 minutes. C’est vivable.`,
      ], list: [
        `**Alternez** l’utile (les documents à préparer, les horaires), le calme (une image, une photo du quartier) et ce qui vient de vous.`,
        `**Pensez au personnel.** Une personne à l’accueil voit la boucle toute la journée. Demandez-lui, au bout d’une semaine, quel message elle ne supporte plus.`,
        `**Pas de son.** Nous y revenons plus bas.`,
      ], after: [
        `Même écran, même logiciel, et le bon nombre de messages est dix fois plus grand. Voilà pourquoi un modèle de boucle unique « pour tous nos sites » ne marche pas.`,
      ] },
      { heading: 'Vingt-six mots, onze mots, quatre mots', body: [
        `Une boulangerie veut dire que son pain sort du four à 17 h. Exemple construit, trois versions. La première, 26 mots : « Chers clients, nous avons le plaisir de vous informer que, tous les jours sauf le vendredi, du pain bien chaud sort de notre four à 17 h. » La deuxième, 11 mots : « Du pain chaud tous les jours à 17 h, sauf le vendredi. » La troisième, 4 mots : « Pain chaud à 17 h ». (Nous comptons « 17 h » comme un mot.)`,
        `Notre règle de travail, à essayer sur place : une personne lit deux mots par seconde, et doit pouvoir lire deux fois. La première pour voir, la seconde pour comprendre. C’est notre règle, pas une vérité de la nature. **Choisissez où se tient votre lecteur, et regardez ce qui reste lisible.**`,
      ], visual: 'mots', after: [
        `En voiture, au carrefour, 4 secondes : 4 mots. Sur le trottoir, 8 secondes, le temps où un message reste affiché dans la boucle de tout à l’heure : 8 mots. La version de 26 mots s’arrête, pour le passant, à « nous avons le plaisir de vous ». Le pain n’est pas encore arrivé. Au comptoir, 30 secondes : les trois passent. En salle d’attente, 3 minutes : 180 mots, vous pouvez raconter l’histoire du four.`,
        `Et le vendredi ? La version courte ne le dit pas. **Alors elle ne doit pas être à l’écran le vendredi.** Ce n’est pas un problème de rédaction, c’est un problème de calendrier, et c’est exactement le travail du logiciel.`,
        `L’essai qui remplace dix réunions : mettez-vous là où le public se tient. Lancez le chronomètre. Lisez à voix haute, deux fois. Si vous n’avez pas fini, personne ne finira.`,
      ] },
      { heading: 'D’abord la distance, ensuite le panneau', body: [
        `Un panneau LED est une toile de points lumineux. L’écart entre deux points voisins s’appelle le pas, en millimètres. De près, on voit les points. De loin, ils se fondent en image, comme une broderie que l’on regarde depuis l’autre bout de la pièce.`,
        `À partir de quelle distance ? L’œil sépare deux détails quand l’angle entre eux est d’environ une minute d’arc, un soixantième de degré. C’est ainsi que se définit [une vue dite normale](${L.acuite}). La distance est donc le pas, divisé par la tangente de cet angle. C’est une approximation : la vue varie d’une personne à l’autre, et la lumière compte. Pour les caractères, nous supposons qu’il en faut 12 points de large pour bien les lire. **Choisissez un pas.**`,
      ], visual: 'pas', after: [
        `Avec un pas de 2,5 mm, les points se fondent vers 8,6 m, et un panneau de 3 mètres de large compte 1 200 points : 100 caractères sur une ligne. À 4 mm : 13,8 m, 750 points, 62 caractères. À 6 mm : 20,6 m, 500 points, 41 caractères. À 10 mm : 34,4 m, 300 points, 25 caractères.`,
        `Lisez ces nombres dans le bon sens. **On mesure d’abord où se tient le lecteur, et l’on choisit le pas ensuite.** Un panneau vu depuis l’autre côté d’un boulevard n’a pas besoin de la finesse d’un panneau de hall. Et un panneau plus fin ne corrige jamais un texte trop long : la version de 26 mots, avec ses 137 signes, ne tient sur une seule ligne d’aucun de ces quatre panneaux. « Pain chaud à 17 h », 17 signes, tient sur les quatre.`,
        `Une photo préparée pour une télévision ne marche pas non plus sur 300 points. Les détails disparaissent, comme la vapeur du pain dans la dernière broderie. Pour un logiciel écran LED, la question à poser est simple : montre-t-il l’image à la vraie taille du panneau, point par point, avant de l’envoyer ?`,
      ] },
      { heading: 'Debout, couché, en morceaux, au soleil', body: [
        `Quatre choses ne se décident pas au bureau. Elles s’essaient, sur place, avec un écran provisoire.`,
      ], list: [
        `**Couché ou debout.** Un écran en hauteur suit bien une liste ou une silhouette. Un film tourné en largeur y devient une bande étroite entre deux zones noires. Décidez l’orientation avant de produire les images.`,
        `**Un mur de plusieurs écrans.** Les bords coupent l’image. Un visage passe, un prix coupé en deux non. Et si un écran du mur tombe, que montrent les autres ?`,
        `**Le soleil.** À midi, en face d’une vitrine au sud, un écran d’intérieur devient un miroir. Venez avec une image très contrastée, à l’heure la plus dure, et prenez une photo depuis le trottoir.`,
        `**La nuit.** Un panneau réglé pour midi éblouit à minuit. La luminosité doit pouvoir baisser selon l’heure, et le logiciel doit savoir le demander.`,
      ], after: [
        `Nous ne vendons pas de panneau, et nous n’en recommandons aucun. Demandez à la société qui vend le matériel un essai à l’endroit exact, pas dans son showroom.`,
      ] },
      { heading: 'Arabe, français, tamazight : combien de fois le même message ?', body: [
        `Deux langues, deux façons de faire. Les deux ont un coût, et l’on sait maintenant le compter.`,
      ], list: [
        `**En alternance :** une image en arabe, puis la même en français. Trois messages en deux langues font six images. La boucle double, et la part des personnes qui voient une image donnée en entier passe de 50 à 25 sur 100. Avec trois langues, neuf images, 16,7 sur 100.`,
        `**Côte à côte :** les deux langues sur la même image. La boucle ne grandit pas, mais il y a deux fois plus de mots. Cela marche avec quatre mots par langue. Pas avec onze.`,
        `**Un chiffre, un dessin, une heure** se comprennent sans traduction. « 17 h » et un pain : la moitié du message est déjà dite.`,
      ], after: [
        `L’arabe commence à droite : la mise en page se retourne, l’image du produit change de côté, le prix aussi. Les lettres doivent rester liées. Un lecteur sans la bonne police écrit des lettres détachées ou des carrés vides. Essayez avec une vraie phrase, en arabe et en tifinagh, sur l’appareil réel. Le reste est dans [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'Que montre l’écran, à cette heure ?', body: [
        `Un café inventé, un écran, cinq règles. Une boucle de base, de 6 h 30 à 23 h. Le menu du petit-déjeuner, de 7 h à 11 h. Celui du déjeuner, de 11 h 30 à 15 h. Le message de fermeture, de 21 h 30 à 23 h. Et, ce jour-là, à 13 h 30, la cuisine appuie sur « plat du jour terminé », un message urgent qui dure jusqu’à la fermeture, à 22 h.`,
        `Un écran ne peut montrer qu’une chose à la fois. Il faut donc un ordre, et un seul : **l’urgent d’abord, puis le créneau horaire, puis la boucle de base. Et chaque message a un début et une fin.** Avancez l’aiguille.`,
      ], visual: 'antenne', after: [
        `À 11 h 15, il se passe une chose discrète et importante. Le petit-déjeuner est fini, le déjeuner n’a pas commencé. Sans boucle de base, l’écran serait noir pendant une demi-heure, tous les jours. La boucle remplit le trou.`,
        `À 14 h, « plat du jour terminé » passe devant le menu. Très bien, personne ne commandera pour rien. Mais regardez 16 h, puis 21 h 45. **Le message est toujours là, et il cache celui de la fermeture jusqu’à 22 h.** Le logiciel a obéi. C’est la date de fin qui était mauvaise : le message aurait dû s’arrêter à 15 h, avec le menu qu’il corrigeait.`,
        `D’où deux conseils. Un message urgent doit demander sa fin au moment de l’envoi, avec une proposition courte. Et mieux encore : le plat terminé s’efface tout seul du menu, parce que la cuisine l’a marqué dans la caisse. Pas besoin de crier, si le menu dit vrai.`,
      ] },
      { heading: '« Que montrera l’écran 14, jeudi à 18 h ? »', body: [
        `Posez cette question à tout logiciel avant de l’adopter. S’il faut ouvrir trois menus et réfléchir, vous vous tromperez un jour. Un bon outil répond par une image : l’écran 14, jeudi, 18 h, tel que le public le verra.`,
      ], list: [
        `**Des lieux et des groupes.** « Toutes les vitrines », « les magasins de l’Ouest », « les cantines ». Un écran peut être dans deux groupes, et l’ordre des priorités reste le même.`,
        `**Des créneaux avec des jours.** Le vendredi n’est pas un mardi. Prévoyez aussi le ramadan, les fêtes, les horaires d’été : un calendrier d’exceptions, préparé à l’avance, pas une nuit de corrections.`,
        `**Une fin obligatoire.** Le champ « jusqu’au » n’est pas facultatif. Pas de date, pas de publication. Même pour « nos horaires », avec une relecture tous les trois mois.`,
        `**Ce qui se passe à la fin.** Le message sort, et la personne qui l’a écrit reçoit une question : on prolonge, on remplace, ou on oublie ?`,
        `**Un aperçu du trou.** L’outil signale les heures où un écran n’a que sa boucle de base, et celles où il n’a rien du tout.`,
      ], after: [
        `Donnez aussi à chaque écran un nom que tout le monde comprend. « Vitrine droite, Sétif centre », pas « PLAYER_0014 ». Le jour où quelqu’un téléphone, il dira « celui de l’entrée ».`,
      ] },
      { heading: 'Six maillons entre votre idée et la vitrine', body: [
        `Un écran éteint, et tout le monde cherche « la panne ». Il y a six maillons, et chacun casse à sa manière.`,
      ], preOrdered: [
        `**L’écran.** Une télévision, un écran professionnel, un panneau LED. Il se met en veille, change d’entrée quand quelqu’un appuie sur la télécommande, ou se casse.`,
        `**Le lecteur.** Ce qui envoie l’image : intégré à l’écran, dans un petit boîtier, ou un ordinateur. Il chauffe, se fige, se remplit.`,
        `**L’application,** sur le lecteur. Elle choisit quoi montrer. Elle s’arrête sur un fichier qu’elle ne sait pas lire, ou elle est recouverte par un message du système.`,
        `**Le serveur,** où l’on prépare les messages. S’il tombe, on ne peut plus publier. Mais les écrans, eux, doivent continuer.`,
        `**Le réseau.** Wi-Fi du magasin, câble, carte SIM. Il coupe, il ralentit, on change le mot de passe sans penser à la télévision.`,
        `**L’électricité.** Une multiprise que l’on éteint le soir. Une coupure. Au retour, tout redémarre, ou pas.`,
      ], after: [
        `Regardez cette liste avec une idée simple en tête : **à quel maillon l’écran devient-il noir ?** Dans un système bien construit, à trois au plus : l’écran, le lecteur, le courant. Le serveur et le réseau, eux, doivent pouvoir tomber sans que le passant le sache. Un écran de vitrine est, au fond, un objet connecté, et l’on y retrouve les leçons d’[un projet IoT](${L.iot}).`,
      ] },
      { heading: 'Un mois d’incidents, et quatre garde-fous', body: [
        `Exemple construit : 24 écrans, dans huit lieux, pendant un mois. Seize incidents, dans une liste fixe. Quatre coupures de réseau, trois coupures de courant, deux lecteurs figés, deux fichiers absents ou illisibles, deux promotions périmées encore à l’écran, une horloge fausse, une télévision débranchée à la main, une dalle cassée.`,
        `Face à cela, quatre garde-fous. Les messages sont gardés sur place, dans le lecteur. L’écran repart seul après une coupure, au bon endroit et à la bonne heure. Chaque message a une date de fin. Et un écran qui n’a pas donné de nouvelles depuis 15 minutes est signalé à une personne qui a un nom. **Cochez-les. Chaque carré de lin est un incident.**`,
      ], visual: 'incidents', after: [
        `Sans aucun garde-fou, le public voit les 16 incidents. Avec la copie sur place, 10. Avec le redémarrage en plus, 6. Avec la date de fin, 4. Avec les quatre, il en reste 2 : la télévision débranchée à la main et la dalle cassée. L’alerte prévient quelqu’un, mais aucun logiciel ne rebranche une prise.`,
        `Une des trois coupures de courant est plus maligne que les autres : le courant revient, mais pas internet. Il faut alors deux garde-fous ensemble, le redémarrage et la copie sur place. Un seul des deux ne sert à rien.`,
        `Ces nombres sont les nôtres, pas les vôtres. **Tenez cette liste pendant un mois, avec vos écrans.** Un cahier suffit : le lieu, l’heure, ce que le public voyait, combien de temps. Au bout du mois, vous saurez quel garde-fou exiger en premier, et vous aurez une base pour choisir une société. Pour suivre ces incidents ensuite, regardez [un logiciel de tickets](${L.tickets}).`,
      ] },
      { heading: 'Garder les messages près de l’écran', body: [
        `Un lecteur qui va chercher chaque image sur internet au moment de la montrer est un lecteur en sursis. Le bon ordre est l’inverse : on télécharge d’abord, on vérifie que le fichier est complet, et l’on montre ensuite.`,
      ], list: [
        `**La copie sur place.** Tout le programme de la semaine est dans le lecteur. Le réseau tombe le lundi, la vitrine continue jusqu’au dimanche.`,
        `**L’ancienne version reste tant que la nouvelle n’est pas entière.** Un film téléchargé à moitié ne remplace rien.`,
        `**La nuit.** Les gros fichiers arrivent quand le magasin est fermé et que personne ne paie avec le terminal.`,
        `**Une fois par lieu.** Prenez un film de 30 Mo et nos 24 écrans : si chacun le télécharge, 24 × 30 = 720 Mo. Si un appareil par lieu le reçoit puis le partage, 8 × 30 = 240 Mo.`,
        `**Un format préparé pour l’écran.** Inutile d’envoyer un film immense à un panneau de 500 points. Le serveur prépare une version par type d’écran, une fois.`,
      ], after: [
        `Un écran doit aussi avoir un message de secours, juste en toutes circonstances : votre nom, votre téléphone, rien qui se périme. Il ne s’affiche presque jamais. Le jour où tout manque, il est là. Les techniques sont les mêmes que pour [une application hors ligne](${L.horsligne}) et pour [un réseau faible](${L.lente}).`,
      ] },
      { heading: 'Une horloge juste, une porte fermée, un vrai redémarrage', body: [
        `Quatre détails qui se découvrent trop tard, si personne ne les a essayés.`,
      ], list: [
        `**L’horloge.** Tout le programme dépend de l’heure. Un lecteur qui se croit le 1er janvier 1970 après une coupure ne montre rien, ou montre l’hiver en été. Il doit se remettre à l’heure dès que le réseau revient, garder l’heure sans réseau si possible, et signaler un écart.`,
        `**Le mode kiosque.** L’appareil n’ouvre qu’une application, la vôtre. Ni barre de menu, ni notification, ni mise à jour qui demande la permission en vitrine. Android documente un [mode verrouillé pour appareils dédiés](${L.kiosque}) qui masque les notifications et empêche d’ouvrir une application non autorisée.`,
        `**Le redémarrage.** Pas seulement « l’appareil s’allume ». L’application s’ouvre seule, retrouve l’heure, et montre le bon message, sans télécommande. Le téléviseur aussi doit se rallumer, sur la bonne entrée.`,
        `**Le redémarrage voulu.** Une fois par nuit, quand personne ne regarde, pour éviter la fatigue des semaines sans pause.`,
      ], after: [
        `L’essai est physique. Éteignez la multiprise. Attendez une minute. Rallumez, et croisez les bras. **Si quelqu’un doit toucher un bouton, ce n’est pas fini.**`,
      ] },
      { heading: '« Connecté » n’est pas une réponse', body: [
        `Le tableau de bord montre 24 pastilles vertes. Dans la vitrine de Batna, l’écran est noir depuis hier. Les deux sont vrais : l’application tourne, le lecteur parle au serveur, et le câble vers la télévision est débranché.`,
        `**Ne demandez pas « est-il connecté ? ». Demandez « que montre-t-il ? ».**`,
      ], list: [
        `**Une capture de l’image réellement produite,** toutes les quelques minutes, à côté de l’image prévue. On voit tout de suite une police manquante, un prix coupé, un écran gelé.`,
        `**L’heure de la dernière nouvelle,** en clair : « il y a 2 minutes », « hier à 18 h 04 ». Une pastille n’a pas d’âge.`,
        `**Ce que la capture ne voit pas :** la dalle cassée, le téléviseur éteint, le câble arraché. Certains écrans savent dire s’ils sont allumés. Pour les autres, une personne passe devant et prend une photo, une fois par semaine.`,
        `**Une alerte avec un nom.** « L’écran 14 ne répond plus » envoyé à une liste n’appelle personne. Envoyé à la personne de garde, avec le lieu et le téléphone du magasin, si.`,
      ], after: [
        `Et une alerte seulement si elle demande un geste. Un écran éteint à 23 h parce que le magasin est fermé n’est pas un incident. Pour choisir les chiffres qui valent un tableau, voyez [le tableau de bord en temps réel](${L.tableau}).`,
      ] },
      { heading: 'Qui a le droit d’écrire dans votre vitrine', body: [
        `Le siège veut une image nette partout. Le magasin de Béjaïa sait qu’il ferme à midi aujourd’hui. Les deux ont raison. L’outil doit donner à chacun sa place.`,
      ], list: [
        `**Le siège** tient la boucle de base, les campagnes, les couleurs.`,
        `**Le lieu** dispose d’un emplacement à lui, un seul, avec un modèle à remplir : un titre court, une heure, une phrase. Il ne peut ni changer la police, ni déplacer le logo, ni écrire une cinquième ligne. **On ne peut pas casser une mise en page que l’on ne peut pas toucher.**`,
        `**Un fournisseur** dépose une image pour une période, et ne voit rien d’autre.`,
        `**Une personne approuve** avant la publication. Elle voit l’image à la vraie taille, avec ses dates. Pour l’urgence, une autre règle, plus courte.`,
        `**Le champ compte les mots.** Au-delà de huit pour une vitrine, il prévient. Votre propre règle, appliquée sans réunion.`,
        `**Le journal** garde qui a publié, modifié ou retiré, et quand.`,
      ], after: [
        `Ces règles de rôles sont les mêmes que dans vos autres outils : [les droits et le journal](${L.roles}). Commencez avec trois rôles. On en ajoute un quatrième quand quelqu’un en a vraiment souffert.`,
      ] },
      { heading: 'Le prix sur l’écran, le prix au comptoir', body: [
        `Une cliente entre pour un article vu en vitrine. À la caisse, il coûte autre chose. Personne n’a menti : quelqu’un a changé le prix dans la caisse, et l’image a été dessinée le mois dernier. **Un prix recopié sur une image est un prix qui se trompera un jour.**`,
        `La solution est de ne pas le recopier. L’image garde un emplacement vide, et l’écran va chercher la valeur là où elle vit.`,
      ], list: [
        `**Le prix et le stock** viennent de l’ERP ou de la caisse. Prix changé, écran changé. Article épuisé, message retiré, tout seul.`,
        `**Le plat terminé** disparaît du menu quand la cuisine le marque.`,
        `**Le prochain bus, la prochaine conférence, la salle du cours** viennent du planning. Pour un salon ou un congrès, voyez aussi [la gestion d’un événement](${L.evenement}).`,
        `**Les chiffres de production** dans l’atelier : la pièce faite, la pièce prévue, les jours sans accident. Pas de classement des personnes.`,
        `**La météo, l’heure** : utiles seulement si elles changent ce que le lecteur va faire.`,
      ], after: [
        `Une règle protège tout cela : **si la source ne répond plus, l’écran ne montre pas une vieille valeur comme si elle était fraîche.** Il retire le prix, ou il passe au message suivant. Pour relier un logiciel qui n’a rien prévu : [intégrer un logiciel existant](${L.integrer}). Pour ouvrir proprement vos données : [une API pour vos partenaires](${L.api}).`,
      ] },
      { heading: 'Le message qui passe devant tous les autres', body: [
        `Une fuite dans l’atelier. Une école qui ferme plus tôt. Un rappel de produit. En une minute, tous les écrans doivent dire la même chose.`,
      ], list: [
        `**Deux ou trois personnes en ont le droit,** nommées, avec un remplaçant. Pas « l’équipe communication ».`,
        `**Des phrases prêtes,** courtes, dans vos langues, relues au calme. On choisit, on complète un lieu et une heure, on envoie.`,
        `**Une double confirmation :** « 24 écrans, 8 lieux, jusqu’à 18 h. Envoyer ? »`,
        `**Une fin,** toujours. Et un bouton pour tout retirer, aussi visible que le bouton d’envoi.`,
        `**Un compte rendu honnête :** 22 écrans l’ont affiché, 2 n’ont pas répondu, voici lesquels, téléphonez.`,
      ], after: [
        `**Un écran n’est pas un dispositif de sécurité.** Il ne remplace ni une alarme, ni une consigne d’évacuation, ni un appel. Il ajoute une voix. Essayez-le un jour calme, avec un message d’essai qui dit « ceci est un essai ».`,
      ] },
      { heading: 'Louer du temps sur un panneau LED', body: [
        `Votre produit, ici, n’est pas une image. C’est une seconde. Un écran publicitaire en Algérie, comme ailleurs, vend des secondes dans une boucle, et la même seconde ne se vend pas deux fois.`,
        `Comptons, avec des hypothèses écrites. Une boucle de 80 secondes, dix places de 8 secondes. Une heure contient 3600 ÷ 80 = 45 passages de chaque place. Un panneau allumé 16 heures donne 45 × 16 = 720 passages par jour et par place. Voilà ce que vous vendez : **720 passages, pas « une présence »**. Si vous glissez une onzième publicité pour rendre service, la boucle dure 88 secondes, et les dix autres annonceurs perdent des passages sans le savoir.`,
      ], list: [
        `**La réservation** porte une place, un panneau, une période. Deux contrats sur la même place le même jour : l’outil refuse, avec le nom du premier.`,
        `**L’image est contrôlée avant :** la bonne taille, la bonne durée, une personne qui l’approuve, une date de fin.`,
        `**Le journal de diffusion** note ce qui a été joué, où, à quelle seconde, avec des captures. Il est écrit par le lecteur, pas déduit du programme prévu.`,
        `**Les trous sont dits.** Panneau éteint deux heures : le rapport le montre, et la régie propose des passages en plus. Un rapport sans aucun trou finit par ne plus être cru.`,
        `**Un rapport par annonceur :** les passages prévus, les passages faits, des captures datées. Chacun ne voit que ses campagnes.`,
      ], after: [
        `Que le rapport dise des passages, pas des « vues ». Combien de personnes ont regardé, votre lecteur n’en sait rien.`,
      ] },
      { heading: 'Un écran que l’on peut regarder sans avoir mal', body: [
        `Une vitrine s’adresse à tout le monde : la personne âgée, l’enfant, celle qui voit mal, celle que les éclairs rendent malade.`,
      ], list: [
        `**Pas de clignotement.** Les règles d’accessibilité du web demandent de ne rien faire flasher [plus de trois fois par seconde](${L.flash}), sauf sous un seuil précis. Pour une vitrine, notre conseil est plus simple : rien ne clignote. Un message calme se lit mieux.`,
        `**Du contraste.** Les mêmes règles demandent un rapport d’au moins [4,5 pour 1 pour le texte, 3 pour 1 pour le grand](${L.contraste}). Elles sont écrites pour le web. Prenez-les comme un plancher : dehors, au soleil, il en faut plus.`,
        `**Le son coupé.** Par défaut, toujours. Un écran qui parle toute la journée fatigue surtout l’équipe. Et une information donnée seulement par la voix manque à qui n’entend pas.`,
        `**La hauteur.** Un menu au-dessus de la tête de la personne qui sert, une consigne à hauteur des yeux, y compris depuis un fauteuil.`,
        `**L’information existe aussi ailleurs.** Sur une feuille, sur un site, auprès d’une personne. Un écran que l’on rate ne doit jamais être la seule source d’un horaire ou d’une consigne.`,
      ], after: [
        `Et ne confiez rien à la couleur seule. Un rouge et un vert se ressemblent pour certaines personnes. Ajoutez un mot : « ouvert », « fermé ».`,
      ] },
      { heading: 'Un écran dans la rue est une porte publique', body: [
        `La pire image possible dans votre vitrine n’est pas l’écran noir. C’est celle que vous n’avez pas choisie. Un lecteur branché sur le réseau du magasin, avec le mot de passe d’usine, est une porte ouverte sur le trottoir et, derrière, sur votre caisse.`,
      ], list: [
        `**Changez le mot de passe d’origine,** le jour de la pose. Un mot de passe différent par appareil.`,
        `**Un réseau à part.** Les écrans ne doivent pas voir les ordinateurs, et encore moins la caisse.`,
        `**L’appareil appelle le serveur, jamais l’inverse.** Aucune porte ouverte à l’entrée.`,
        `**Des programmes et des mises à jour signés.** Le lecteur refuse ce qui ne vient pas de vous, même si quelqu’un a trouvé le chemin.`,
        `**Les prises et le port USB hors de portée.** Une clé glissée par un inconnu ne doit rien lancer.`,
        `**Un journal de qui a publié,** et une double vérification à la connexion des personnes qui publient partout.`,
        `**Un bouton pour couper un écran perdu ou volé,** et effacer ce qu’il contient.`,
      ], after: [
        `Demandez aussi où vivent vos images et vos comptes, et qui y accède : [héberger en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Est-ce que quelqu’un regarde ?', body: [
        `Bonne question. Sans caméra, on ne le sait pas exactement, et il faut le dire. Mais on peut apprendre des choses utiles.`,
      ], list: [
        `**Un code à scanner,** différent par écran et par semaine. Il compte les personnes qui ont agi, pas celles qui ont vu. Et il ne marche que là où l’on s’arrête : personne ne scanne en conduisant.`,
        `**Des ventes comparées.** Le même produit, la même semaine, dans trois magasins avec le message et trois sans. Choisis au hasard, pas « les bons d’un côté ». Une différence d’une semaine n’est qu’un indice. Recommencez en échangeant les groupes.`,
        `**Une question au comptoir :** « Comment avez-vous su ? » Une case, trois réponses. Pendant quinze jours, pas toute l’année.`,
        `**Une personne sur le trottoir, une heure, un carnet.** Combien passent, combien tournent la tête, combien s’arrêtent. C’est la mesure la plus instructive, et la moins demandée.`,
      ], after: [
        `**Ce que l’on ne peut pas affirmer :** « 40 000 personnes ont vu votre message », parce que 40 000 passent dans la rue. Ou « l’écran a fait monter les ventes », quand il y avait aussi une remise et le début du mois. Une caméra qui compte des visages est une autre affaire, avec des règles : posez la question avant, pas après.`,
      ] },
      { heading: 'Ce que l’IA peut faire avant que la personne approuve', body: [
        `Elle est bonne pour raccourcir, relire, surveiller. Elle ne sait pas si le four est en panne ce soir.`,
      ], list: [
        `**Raccourcir.** De 26 mots à quatre, trois propositions, et l’on choisit. Elle doit garder l’heure et le jour exacts. Vérifiez-les, toujours.`,
        `**Traduire,** pour qu’une personne qui parle la langue relise. Jamais directement à l’écran.`,
        `**Contrôler avant l’envoi :** une date de fin manque, le texte est trop long pour cet écran, le prix de l’image ne correspond pas à celui de la caisse.`,
        `**Regarder les captures :** un écran noir, une image gelée depuis deux heures, un message du système en plein milieu. Elle signale, une personne décide.`,
        `**Proposer un programme** à partir de vos règles, que l’on corrige avant de l’accepter.`,
      ], after: [
        `**Ce qu’on ne lui donne pas :** le bouton « Publier partout », le message urgent, et l’analyse des visages des passants. Si vous voulez confier une partie de ce travail à un agent, écrivez d’abord sa fiche de poste : [créer un agent IA](${L.agent}). Ce que nous construisons dans ce domaine est sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'Les mots de l’informatique, avec un conseil à chaque fois', body: [
        `Pour la personne à qui l’on a demandé « un système pour les écrans » entre deux portes.`,
      ], list: [
        `**Le système du lecteur : Android, Linux ou Windows.** Les trois marchent. Choisissez celui que vous savez mettre à jour et verrouiller à distance, dans cinq ans encore.`,
        `**Une page web dans un navigateur en mode kiosque.** Souple, facile à changer. Attention à deux pièges. Les navigateurs bloquent en général [la lecture automatique d’une vidéo avec du son](${L.autoplay}) : préparez-la muette. Et une page web sans réseau est une page d’erreur, sauf si on la prépare.`,
        `**Le cache local.** Un [service worker](${L.sw}) permet à une page de répondre depuis des fichiers gardés sur l’appareil quand le réseau manque. Pour de gros films, une application installée garde plus de contrôle sur le disque.`,
        `**Interroger ou écouter.** Le lecteur peut demander « du nouveau ? » toutes les minutes : simple, robuste, suffisant pour une vitrine. Ou garder une connexion ouverte, par exemple avec MQTT, pour l’urgent.`,
        `**Le battement de cœur.** « Je suis là, je montre ceci, il me reste 2 Go. » Dans [la norme MQTT](${L.mqtt}), le serveur ferme une connexion restée muette une fois et demie le délai convenu, et peut alors publier un message que l’appareil avait laissé d’avance. C’est un bon départ pour l’alerte des 15 minutes.`,
        `**Les codecs vidéo.** Un film qui passe sur votre ordinateur peut saccader sur un petit boîtier. Fixez un format, une taille et un débit par type de lecteur, et convertissez sur le serveur.`,
        `**L’heure.** Synchronisée par le réseau (NTP), avec un fuseau écrit, et des dates stockées sans ambiguïté.`,
        `**Une liste de lecture signée et numérotée.** Le lecteur sait quelle version il joue, et le serveur sait qui a pris du retard.`,
      ], after: [
        `Aucun de ces mots n’est rare. Le travail difficile est ailleurs : le fichier abîmé, le disque plein, l’heure fausse, le mardi soir où tout arrive ensemble.`,
      ] },
      { heading: 'Vous voulez vendre l’affichage par abonnement', body: [
        `Alors vos clients ne sont pas des écrans, ce sont des entreprises qui ne doivent jamais se voir entre elles. La publicité du café A dans la vitrine du café B : une seule fois suffit pour perdre les deux.`,
      ], list: [
        `**Des clients étanches,** du premier jour : comptes, images, écrans, journaux. La méthode est dans [construire un SaaS](${L.multi}).`,
        `**Un écran ajouté en deux minutes, sans vous :** il affiche un code, le client le tape, c’est relié.`,
        `**Un décompte par écran** pour la facturation, avec ce que vous appelez « actif », écrit noir sur blanc.`,
        `**Plusieurs lecteurs acceptés,** mais une liste courte, essayée. « Marche sur tout » est une promesse que vous paierez en dépannage.`,
        `**Des modèles par métier,** restaurant, pharmacie, salle de sport. C’est ce que votre client achète : ne pas partir d’une page blanche.`,
        `**Une fin d’abonnement digne.** Que montre l’écran le lendemain ? Pas un message humiliant en vitrine. Et le client emporte ses images.`,
      ], after: [
        `Commencez avec trois clients du même métier, dans la même ville, que vous pouvez aller voir. Regardez ce qu’ils publient la quatrième semaine. S’ils ne publient plus rien, ce n’est pas une fonction qui manque.`,
      ] },
      { heading: 'Quand il ne faut rien construire', body: [
        `Les produits d’affichage existants font très bien le cas courant : des images, des films, des créneaux, quelques écrans. Dans ces cas, prenez-en un.`,
      ], list: [
        `**Quelques écrans, des messages sans lien avec vos données.** Un produit existant, après l’essai du câble débranché.`,
        `**Un seul lieu, une seule personne.** Clé USB et rappel dans le téléphone. Vraiment.`,
        `**Personne pour écrire.** Aucun logiciel ne trouvera quoi dire à votre place. Nommez la personne d’abord, donnez-lui une heure par semaine.`,
        `**Un salon de trois jours.** Un ordinateur portable et une présentation en boucle.`,
        `**L’envie d’un très grand écran.** Collez d’abord une affiche en papier, à la même place, pendant deux semaines. Si personne ne la lit, l’écran ne changera rien.`,
      ], after: [
        `**Construisez quand l’écran dépend de vous :** des prix de votre caisse, un journal de diffusion pour vos annonceurs, des droits par lieu, des écrans d’atelier reliés à la production. Ou quand l’affichage est le produit que vous vendez.`,
      ] },
      { heading: 'Prendre, relier ou bâtir', body: [
        `Trois chemins. Regardez bien le deuxième avant de sauter au troisième.`,
      ], list: [
        `**Prendre un produit existant.** À vérifier : la lecture sans réseau, l’arabe sur l’appareil réel, la date de fin, les droits par lieu, l’export du journal, et ce que montrent les écrans si vous arrêtez.`,
        `**Relier.** Le produit existant garde les écrans, et un petit pont lui envoie ce qui vient de chez vous : les prix, le menu, le planning. Vous ne construisez que la partie qui n’existe nulle part.`,
        `**Construire une application affichage dynamique** à votre mesure, quand les règles sont les vôtres ou quand vous la revendez.`,
      ], after: [
        `Dans les trois cas, gardez vos images, vos textes et votre calendrier dans un format que vous pouvez emporter. Un écran se remplace. Un an de programmes, moins facilement.`,
      ] },
      { heading: 'Neuf points, et une preuve à chaque point', body: [
        `On n’avance que si la preuve est là, devant vous. Pas sur une diapositive.`,
      ], preOrdered: [
        `**Un vrai écran, dans un vrai lieu.** Preuve : on coupe le réseau devant vous, puis le courant, on rallume, et le bon message revient sans que personne ne touche à rien.`,
        `**Les secondes et les mots.** Preuve : une personne qui ne connaît pas le projet se tient sur le trottoir et répète le message.`,
        `**Le calendrier.** Preuve : on demande ce que montrera l’écran jeudi à 18 h, et la réponse est une image. On règle l’horloge sur jeudi, et c’est la même.`,
        `**Trois lieux, trois personnes.** Preuve : chacune publie son message local en suivant le modèle, sans aide, et personne ne peut casser la page de l’autre.`,
        `**La surveillance.** Preuve : on débranche un câble, et la bonne personne reçoit la bonne alerte avant 15 minutes.`,
        `**Le lien avec la caisse.** Preuve : un prix change au comptoir, il change en vitrine. On coupe le lien, et l’écran retire le prix au lieu de mentir.`,
        `**L’urgent.** Preuve : un message d’essai partout, un compte rendu exact, puis tout redevient comme avant, tout seul.`,
        `**Le journal.** Preuve : une personne note à la main ce qui passe pendant une heure, et le journal dit la même chose.`,
        `**Tous les autres écrans,** par petits groupes, et la même liste d’incidents qu’au premier mois. Preuve : elle raccourcit.`,
      ], after: [
        `Le premier point décide de tout. Une société qui le réussit devant vous a compris le métier. Une société qui propose de commencer par la page de connexion, moins.`,
      ] },
      { heading: 'La page à envoyer à toute société', body: [
        `Une page, la même pour chacune. Écrivez-la debout, devant l’un de vos écrans.`,
      ], preOrdered: [
        `**Qui passe, et combien de secondes.** Mesuré, pas imaginé.`,
        `**Ce que cette personne doit faire** après avoir lu.`,
        `**Les lieux et les écrans :** combien, où, intérieur ou rue, couchés ou debout.`,
        `**Ce qui existe déjà :** télévisions, boîtiers, panneaux, avec leurs modèles.`,
        `**Trois messages réels,** en quatre mots, dans vos langues.`,
        `**Le calendrier :** les créneaux, les jours particuliers, qui fixe la fin.`,
        `**Qui écrit, qui approuve, qui répare.** Trois noms.`,
        `**Les données à relier :** la caisse, l’ERP, le planning, et la personne qui les connaît.`,
        `**Le réseau de chaque lieu,** et ce qui se passe quand il tombe.`,
        `**L’urgent :** qui a le droit, et trois exemples.`,
        `**La preuve à fournir :** à un annonceur, à la direction, à personne.`,
        `**Votre liste d’incidents du mois,** si vous l’avez tenue.`,
        `**Ce que vous ne voulez pas :** du son, une caméra, un défilement permanent.`,
        `**Le premier écran,** celui où tout sera essayé.`,
      ], after: [
        `Pour en faire un document que l’on peut chiffrer et comparer : [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour un logiciel d’affichage dynamique en Algérie', body: [
        `Cette page ne classe personne. Et disons-le simplement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un logiciel d’affichage.** Demandez-leur. Voici des listes avec leurs sources, pour savoir à qui écrire.`,
      ], list: [
        `**Un logiciel relié à votre caisse ou à votre ERP :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Un produit que vous vendrez par abonnement :** le [développement SaaS](${L.saasList}).`,
        `**Une application pour le lecteur ou pour les personnes qui publient :** les [entreprises de développement mobile](${L.mobileList}).`,
      ], after: [
        `Puis sept questions, les mêmes pour toutes, la nôtre comprise. Posez-les devant un écran allumé.`,
      ], ordered: [
        `**« Débranchez le réseau. Que voit le passant dans une heure ? Et demain ? »**`,
        `**« Coupez le courant, remettez-le. Qui doit toucher quoi ? »** La bonne réponse est : personne, rien.`,
        `**« Que montrera l’écran 14 jeudi à 18 h ? »** Comptez les secondes avant la réponse.`,
        `**« Publiez un message sans date de fin. »** Une bonne réponse refuse.`,
        `**« Comment saurez-vous que l’écran est noir, si le lecteur se dit connecté ? »**`,
        `**« Montrez-nous cette phrase en arabe, sur l’appareil lui-même. »**`,
        `**« Nous arrêtons. Que reste-t-il chez nous : les images, le calendrier, le journal, le code ? »**`,
      ] },
      { heading: 'Symloop : montrez-nous votre trottoir', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. Elle ne vend ni n’installe de télévisions et de panneaux LED : elle écrit le logiciel qui leur dit quoi montrer.`,
        `Sa façon de travailler se compte en quatre points.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les écrans, les règles, les droits, les liens, et ce qui se passe quand chaque maillon tombe.`,
        `**Une démonstration toutes les deux semaines.** Venez avec une personne d’un magasin et de vrais messages.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur le journal ou les images par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}). Deux choses suffisent : une photo prise depuis l’endroit où se tient votre public, et le message que vous voulez lui laisser, en quatre mots. Et si une clé USB fait l’affaire, gardez la clé USB.`,
      ] },
      { heading: 'Les questions que l’on pose avant d’allumer', faq: [
        { q: 'Existe-t-il un logiciel d’affichage dynamique gratuit pour une seule télévision ?', a: `Oui, et une clé USB suffit même parfois : la télévision lit un dossier d’images en boucle. Pour changer les images à distance, essayez un outil gratuit existant, et regardez ses limites : nombre d’écrans, logo ajouté, lecture sans réseau. Un logiciel à vous se justifie avec plusieurs lieux, plusieurs personnes, ou un lien avec vos prix.` },
        { q: 'Comment transformer une télévision ordinaire en écran d’affichage dynamique, étape par étape ?', a: `Écrivez trois messages de quatre mots. Préparez les images à la taille de l’écran. Branchez un petit lecteur, ou utilisez l’application de la télévision si elle en a une. Réglez l’ouverture automatique de l’affichage au démarrage. Désactivez la mise en veille, les notifications et les mises à jour visibles. Donnez une fin à chaque message. Puis coupez le réseau, coupez le courant, rallumez, et sortez regarder depuis le trottoir. Vérifiez dans la notice combien d’heures par jour cette télévision peut rester allumée.` },
        { q: 'Panneau LED ou télévision : comment choisir ?', a: `Mesurez d’abord la distance du lecteur et la lumière. De près, à l’intérieur, une télévision montre plus de détails. De loin, en grand, en plein jour, un panneau LED se justifie. Avec un pas de 10 mm, les points se fondent vers 34,4 m, et 3 mètres de large donnent 300 points : assez pour quelques mots, pas pour une photo détaillée. Essayez à l’endroit exact avant de signer.` },
        { q: 'Les écrans peuvent-ils marcher sans internet ?', a: `Oui, si les messages sont gardés dans le lecteur, avec leur calendrier, et si l’appareil garde l’heure. Le réseau ne sert alors qu’à recevoir la suite et à donner des nouvelles. L’essai se fait devant vous : on débranche le câble, et l’on revient le lendemain. Les prix liés à la caisse, eux, ne se mettent plus à jour. L’écran doit alors les retirer.` },
        { q: 'Comment faire un menu de restaurant sur un écran ?', a: `Écrivez peu de plats par écran, avec un nom, un prix, et la taille de lettre essayée depuis la file. Séparez les menus par créneau, avec une boucle de base entre les deux. Reliez les prix et les plats terminés à la caisse, pour ne rien recopier. Évitez de faire défiler un menu : la personne qui cherche un prix ne doit pas attendre qu’il revienne. La prise de commande est un autre sujet.` },
        { q: 'À quoi sert l’affichage dynamique en entreprise ou en atelier ?', a: `À informer les personnes qui n’ont pas d’e-mail ni d’ordinateur : consignes, horaires, menu de la cantine, production du jour, nouvelles de l’équipe. Placez l’écran là où l’on s’arrête déjà, pas dans un couloir où l’on court. Donnez-lui une personne responsable par service. Et gardez l’information importante sur papier ou auprès de l’encadrement : personne ne doit dire « ce n’était que sur l’écran ».` },
        { q: 'Peut-on afficher l’arabe, le français et le tamazight ensemble ?', a: `Oui. En alternance, la boucle s’allonge : trois messages en deux langues font six images, et 25 passants sur 100 voient une image donnée en entier, au lieu de 50. Côte à côte, il faut des messages très courts. Vérifiez sur l’appareil réel que les lettres arabes sont liées, que la mise en page se retourne, et que la police contient le tifinagh.` },
        { q: 'Peut-on montrer des vidéos du web, une chaîne de télévision ou de la musique en public ?', a: `Pouvoir le faire techniquement ne veut pas dire avoir le droit de le faire. Lisez les conditions du service : celles de YouTube, par exemple, prévoient [un usage personnel et non commercial](${L.youtube}). Pour une chaîne, un film ou de la musique dans un lieu public, demandez à un avocat ou une avocate. Le plus simple reste de montrer des images que vous avez faites, ou dont vous avez l’autorisation écrite.` },
        { q: 'Faut-il une autorisation pour un écran visible depuis la rue ?', a: `Demandez-le à l’administration compétente avant d’acheter le panneau, et à un avocat ou une avocate pour les contrats d’annonceurs. Cette page ne résume aucune règle. Même réponse pour la publicité, et pour une caméra qui mesurerait le public. Côté logiciel, prévoyez de quoi respecter ce que l’on vous dira : des horaires d’extinction, une luminosité qui baisse, un journal de ce qui a été montré.` },
        { q: 'Comment prouver à un annonceur que sa publicité a été diffusée ?', a: `Avec un journal écrit par le lecteur au moment où il joue : le panneau, l’image, le début, la fin, et des captures datées. Le rapport compare les passages prévus et les passages faits, et montre les coupures. Il parle de passages, pas de personnes. Vérifiez-le une fois à la main, pendant une heure, montre au poignet, avant de l’envoyer à qui que ce soit.` },
        { q: 'Que peut faire l’IA dans l’affichage dynamique ?', a: `Raccourcir un texte, proposer une traduction à relire, vérifier qu’une date de fin est là, repérer un écran noir ou figé sur une capture, suggérer un programme. Une personne approuve. Elle ne doit ni publier seule, ni envoyer un message urgent, ni inventer un prix ou un horaire. Et l’analyse du visage des passants demande une réponse juridique avant toute réponse technique.` },
        { q: 'De quoi dépend le budget d’un logiciel d’affichage dynamique ?', a: `Du nombre de types de lecteurs à prendre en charge, et pas seulement du nombre d’écrans. Puis des liens avec la caisse ou l’ERP, des droits par lieu, de la preuve de diffusion, du travail sans réseau, des langues, et de la surveillance. Le matériel et sa pose sont à part. Personne ne peut le dire sérieusement sans un périmètre écrit. Demandez-le, avec un premier écran réel comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Le douzième message est payé par les onze autres.' },
      { after: 10, text: 'Chaque message a un début et une fin.' },
      { after: 16, text: 'Ne demandez pas s’il est connecté. Demandez ce qu’il montre.' },
    ],
    cta: { eyebrow: 'Vos écrans, vos lieux, vos passants', title: 'Que montre votre vitrine, en ce moment ?', body: 'Sortez, mettez-vous à la place de la personne qui passe, prenez une photo, et envoyez-la avec votre message en quatre mots. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.file, kind: 'Attente', name: 'La file d’attente et l’appel au guichet' },
      { href: L.borne, kind: 'Restaurant', name: 'La borne de commande et l’écran de cuisine' },
      { href: L.tableau, kind: 'Chiffres', name: 'Le tableau de bord en temps réel' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Travailler quand le réseau tombe' },
      { href: L.iot, kind: 'Objets connectés', name: 'Choisir un intégrateur IoT' },
      { href: L.multi, kind: 'SaaS', name: 'Séparer les clients d’un même logiciel' },
    ] },
  },
  en: {
    kind: 'Windows, menus, workshops, LED panels · Algeria · 2027',
    title: 'Digital signage software in Algeria (2027): shop screens, a restaurant menu board, company screens, LED panels',
    dek: 'On 3 January, six televisions are on in six shop windows. Only one says something true, and nobody stops to read it. A screen is not written for the person who ordered it, but for the person who passes. Here is how to count their seconds, their words and their points, and how to keep the promise every morning.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Digital signage software', 'Digital signage for companies', 'Restaurant menu board', 'Shop window screens', 'Digital signage app', 'LED screen software', 'LED panel', 'Advertising screen in Algeria', 'Digital signage on a TV', 'Menu on a screen'],
    intro: [
      `**Digital signage software decides what a screen shows, at what time, in which place, and until when.** Everything else, the television, the panel, the small box behind it, only obeys.`,
      `You have shops or pharmacies, with televisions in the window fed by USB keys. Or a restaurant, a café, with the menu on a screen. Or a company, a factory, a hospital, where people with no e-mail address have to be informed. Or LED panels in the street, whose time you rent to advertisers. Or a bank, a clinic, a hotel, a school, with halls and waiting rooms. Or you want to sell signage by subscription. This page is for you.`,
      `**One single television showing five pictures? A USB key, or an existing free tool, and it is settled in one sitting.** Frankly. The rest is about several screens, several places, several people who feed them. One clarification, once: screens visible from the street, advertising, music and films shown in public, cameras that count an audience depend on rules and authorisations. Those questions are to be answered by a lawyer, or by the competent administration. This page does not summarise them. The six televisions, the café, the 24 screens and their 16 incidents are constructed examples. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'On 3 January, six televisions', body: [
        `A group of pharmacies, six windows, six televisions. They were installed in June, with care. Everything was beautiful. Let us look at them one morning in January. The scene is invented.`,
      ], preOrdered: [
        `**The first** announces the summer opening hours.`,
        `**The second** praises a promotion that ended three weeks ago.`,
        `**The third** says “No signal”, in a corner, in small letters.`,
        `**The fourth** asks whether to install an update, now or later.`,
        `**The fifth** is black.`,
        `**The sixth** works perfectly. It plays a very good film of 90 seconds. Nobody stops for 90 seconds in front of a pharmacy, in January.`,
      ], after: [
        `Nobody was careless. The installation team did its job. The people at the counter serve customers, they do not look at their own window from outside. **On the day of the installation, everything was right. What was missing is what comes after.**`,
      ] },
      { heading: 'A promise renewed every morning', body: [
        `A paper poster lies too, when it is old. But it turns yellow, it comes unstuck, its age shows. A screen shines as brightly as on the first day. It says something false with a brand-new light.`,
        `From these six televisions, let us keep two ideas. They carry the whole page.`,
      ], list: [
        `**A passer-by gives a few seconds.** The length of the loop, the number of words, the size of the letters are decided from there. Not from what one would like to say.`,
        `**A screen is a promise made again every morning.** It needs a person in charge, an end date on each message, and something correct to show when the network is down.`,
      ], after: [
        `Think of a piece of cross-stitch. Every point is counted. Nobody embroiders a long letter on a handkerchief: each word costs thread and hours, so people choose. **Your screen deserves the same thrift.**`,
      ] },
      { heading: 'One television, one USB key: stop there', body: [
        `Before we talk about software, let us check that you need any. Answer out loud.`,
      ], list: [
        `**One screen, one place, five pictures that change once a month?** A USB key. Write the end date in the file name, for example “offer-until-31-January”, and a reminder in your phone.`,
        `**Two or three screens, one person to feed them, simple pictures?** An existing signage tool. Try it with the network cut before you keep it.`,
        `**Screens in several towns, different messages according to the place and the hour?** You are entering the subject of this page.`,
        `**Prices that come from the till, an urgent message everywhere, advertisers who pay?** You are right in the middle of it.`,
      ], after: [
        `**The real threshold is not the number of screens. It is the moment when somebody has to drive somewhere to change a picture.** Or the moment when nobody, at head office, can say what the window in Constantine is showing right now.`,
      ] },
      { heading: 'Five screens that do not have the same job', body: [
        `People say “digital signage” for five different things. For each one, four questions: who reads, for how long, who feeds it, what it is linked to.`,
      ], preOrdered: [
        `**The shop window.** A person walking, a few seconds, perhaps through a reflection. Head office writes, the shop adds a local message. Linked to promotions and opening hours.`,
        `**The menu board.** A person standing, hungry, who wants a name and a price. The kitchen and the till feed it. Linked to the dishes still available. The order, the number and the kitchen screen are another subject: [the ordering kiosk](${L.borne}).`,
        `**Internal information in a company.** Teams in a workshop, a canteen, a corridor, with no work e-mail. A few minutes a day, always in the same spot. Safety, human resources and production write. Linked to the schedule and to the figures of the day.`,
        `**The waiting room and the reception.** Bank, clinic, hotel, school: a person sitting, for a long time, a little worried. Reception writes. Linked to opening hours, rooms, the plan of the place. Calling numbers has its own page: [queue management](${L.file}).`,
        `**The LED panel in the street, rented to advertisers.** Cars, passers-by, from afar, in the sun. The company that owns the panel writes, each advertiser supplies its pictures. Linked to contracts and to a proof of broadcast.`,
      ], after: [
        `The same software can serve all five. But begin with a single job. The one whose mistakes cost you the most today, in time or in trust.`,
      ] },
      { heading: 'The passer-by has twenty seconds, your loop lasts ninety-six', body: [
        `A screen plays its messages one after another, then starts again. Everybody wants a place: the promotion, the vaccine, the loyalty card, the job offer, the season’s greetings. Each person adds a picture. “One more, it costs nothing.”`,
        `Let us see. This is a computation, with our assumptions written down. Each message lasts 8 seconds. People pass at any moment, and the screen stays in their view for 20 seconds. To see your message whole, it has to begin within the first 12 seconds. So the share of people who see it from beginning to end is: 20 minus 8, divided by the length of the loop, never above 100%. **Add messages, and count the beads.**`,
      ], visual: 'boucle', after: [
        `With a single message, 100 people out of 100 see it. With two, 75. With three, 50. With six, 25. With twelve, 12.5: the loop lasts 96 seconds, and the passer-by is already round the corner. **The twelfth message is paid for by the other eleven.**`,
        `The practical rule fits on one line: for a screen seen while walking, three messages at most. There is no room for a fourth? Then which of the three goes? That question protects your window, not the software. A good tool asks it all the same: it shows the length of the loop next to the “Add” button.`,
        `And the 90-second film of the sixth pharmacy? With 20 seconds in view, nobody sees it whole. Cut it into scenes of 8 seconds, each of which makes sense on its own, or keep it for the waiting room.`,
      ] },
      { heading: 'In the waiting room, everything turns round', body: [
        `Take the same loop of twelve messages, 96 seconds, and sit somebody in front of it for 10 minutes. It comes back to them 6.25 times. With three messages, 24 seconds, it comes back 25 times. **By the tenth time, the person is no longer being informed. They are being punished.**`,
        `For a seated audience, then, you need more messages, not fewer. With 30 different messages, the loop lasts 240 seconds and comes back 2.5 times in 10 minutes. That is bearable.`,
      ], list: [
        `**Alternate** the useful (documents to prepare, opening hours), the calm (a picture, a photo of the neighbourhood) and what comes from you.`,
        `**Think of the staff.** A person at reception sees the loop all day long. Ask them, after a week, which message they can no longer stand.`,
        `**No sound.** We come back to this below.`,
      ], after: [
        `The same screen, the same software, and the right number of messages is ten times larger. That is why one single loop “for all our sites” does not work.`,
      ] },
      { heading: 'Twenty-six words, eleven words, four words', body: [
        `A bakery wants to say that its bread comes out of the oven at 5 pm. Constructed example, three versions. The first, 26 words: “Dear customers, we are pleased to inform you that, every day of the week except Friday, fresh hot bread comes out of our oven at 5 pm.” The second, 11 words: “Fresh hot bread here every day at 5 pm, except on Friday.” The third, 4 words: “Hot bread at 5 pm”. (We count “5 pm” as one word.)`,
        `Our working rule, to be tried on the spot: a person reads two words a second, and has to be able to read twice. Once to see, once to understand. A rule of ours, not a law of nature. **Choose where your reader is standing, and look at what is still readable.**`,
      ], visual: 'mots', after: [
        `In a car, at the crossroads, 4 seconds: 4 words. On the pavement, 8 seconds, the time one message stays up in the loop above: 8 words. For the passer-by, the 26-word version stops at “we are pleased to inform you”. The bread has not arrived yet. At the counter, 30 seconds: all three fit. In the waiting room, 3 minutes: 180 words, you can tell the story of the oven.`,
        `And Friday? The short version does not mention it. **So it must not be on the screen on Friday.** That is not a writing problem, it is a calendar problem, and it is exactly the job of the software.`,
        `The test that replaces ten meetings: stand where the public stands. Start the stopwatch. Read aloud, twice. If you have not finished, nobody will.`,
      ] },
      { heading: 'First the distance, then the panel', body: [
        `An LED panel is a cloth of points of light. The gap between two neighbouring points is called the pitch, in millimetres. From close up, the points are visible. From afar, they melt into a picture, like a piece of embroidery seen from the other end of the room.`,
        `From what distance? The eye separates two details when the angle between them is about one minute of arc, a sixtieth of a degree. That is how [normal visual acuity](${L.acuite}) is defined. So the distance is the pitch, divided by the tangent of that angle. It is an approximation: eyesight varies from one person to another, and light matters. For the characters, we assume that one of them needs 12 points across to be easy to read. **Choose a pitch.**`,
      ], visual: 'pas', after: [
        `With a pitch of 2.5 mm, the points melt together at about 8.6 m, and a panel 3 metres wide has 1,200 points: 100 characters on a line. At 4 mm: 13.8 m, 750 points, 62 characters. At 6 mm: 20.6 m, 500 points, 41 characters. At 10 mm: 34.4 m, 300 points, 25 characters.`,
        `Read these numbers in the right direction. **First measure where the reader stands, then choose the pitch.** A panel seen from the other side of a boulevard does not need the fineness of a panel in a hall. And a finer panel never corrects a text that is too long: the 26-word version, with its 134 characters, does not fit on a single line of any of these four panels. “Hot bread at 5 pm”, 17 characters, fits on all four.`,
        `A photo prepared for a television does not work on 300 points either. The details vanish, like the steam of the bread in the last embroidery. For LED screen software, the question to ask is simple: does it show the picture at the real size of the panel, point by point, before sending it?`,
      ] },
      { heading: 'Upright, lying down, in pieces, in the sun', body: [
        `Four things are not decided in an office. They are tried, on the spot, with a temporary screen.`,
      ], list: [
        `**Landscape or portrait.** An upright screen suits a list or a standing figure. A film shot in landscape becomes a narrow strip there, between two black areas. Decide the orientation before producing the pictures.`,
        `**A video wall.** The edges cut the picture. A face survives, a price cut in two does not. And if one screen of the wall fails, what do the others show?`,
        `**The sun.** At noon, in a window facing south, an indoor screen becomes a mirror. Come with a picture that has strong contrast, at the hardest hour, and take a photo from the pavement.`,
        `**The night.** A panel set for noon dazzles at midnight. The brightness must be able to go down with the hour, and the software must know how to ask for it.`,
      ], after: [
        `We do not sell panels, and we recommend none. Ask the company that sells the equipment for a trial in the exact spot, not in its showroom.`,
      ] },
      { heading: 'Arabic, French, Tamazight: how many times the same message?', body: [
        `Two languages, two ways of doing it. Both have a cost, and we now know how to count it.`,
      ], list: [
        `**In alternation:** a picture in Arabic, then the same in French. Three messages in two languages make six pictures. The loop doubles, and the share of people who see one given picture whole goes from 50 to 25 out of 100. With three languages, nine pictures, 16.7 out of 100.`,
        `**Side by side:** both languages on the same picture. The loop does not grow, but there are twice as many words. It works with four words per language. Not with eleven.`,
        `**A figure, a drawing, an hour** need no translation. “17:00” and a loaf: half the message is already said.`,
      ], after: [
        `Arabic starts on the right: the layout turns round, the picture of the product changes side, and so does the price. The letters must stay joined. A player without the right font writes separate letters or empty squares. Try a real sentence, in Arabic and in Tifinagh, on the real device. The rest is in [an application in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'What does the screen show, at this hour?', body: [
        `An invented café, one screen, five rules. A base loop, from 6:30 to 23:00. The breakfast menu, from 7:00 to 11:00. The lunch menu, from 11:30 to 15:00. The closing message, from 21:30 to 23:00. And, on that day, at 13:30, the kitchen presses “dish of the day finished”, an urgent message that lasts until closing time, at 22:00.`,
        `A screen can only show one thing at a time. So there has to be an order, and only one: **the urgent first, then the time slot, then the base loop. And each message has a start and an end.** Move the needle.`,
      ], visual: 'antenne', after: [
        `At 11:15, something discreet and important happens. Breakfast is over, lunch has not begun. Without a base loop, the screen would be black for half an hour, every day. The loop fills the gap.`,
        `At 14:00, “dish of the day finished” goes in front of the menu. Very good, nobody will order for nothing. But look at 16:00, then 21:45. **The message is still there, and it hides the closing message until 22:00.** The software obeyed. It is the end date that was wrong: the message should have stopped at 15:00, with the menu it was correcting.`,
        `Hence two pieces of advice. An urgent message should ask for its end at the moment it is sent, with a short one suggested. And better still: the finished dish removes itself from the menu, because the kitchen marked it in the till. There is no need to shout, if the menu tells the truth.`,
      ] },
      { heading: '“What will screen 14 show on Thursday at 18:00?”', body: [
        `Ask any software this question before adopting it. If you have to open three menus and think, one day you will be wrong. A good tool answers with a picture: screen 14, Thursday, 18:00, as the public will see it.`,
      ], list: [
        `**Places and groups.** “All the windows”, “the shops in the West”, “the canteens”. A screen can be in two groups, and the order of priorities stays the same.`,
        `**Slots with days.** A Friday is not a Tuesday. Plan for Ramadan, holidays and summer hours too: a calendar of exceptions, prepared in advance, not a night of corrections.`,
        `**A compulsory end.** The “until” field is not optional. No date, no publication. Even for “our opening hours”, with a review every three months.`,
        `**What happens at the end.** The message goes out, and the person who wrote it receives a question: extend, replace, or forget?`,
        `**A view of the gaps.** The tool points out the hours when a screen has only its base loop, and those when it has nothing at all.`,
      ], after: [
        `Give each screen a name that everybody understands, too. “Right window, central Sétif”, not “PLAYER_0014”. The day somebody phones, they will say “the one at the entrance”.`,
      ] },
      { heading: 'Six links between your idea and the window', body: [
        `A dark screen, and everybody looks for “the fault”. There are six links in the chain, and each one breaks in its own way.`,
      ], preOrdered: [
        `**The display.** A television, a professional screen, an LED panel. It goes to sleep, changes input when somebody presses the remote control, or breaks.`,
        `**The player.** What sends the picture: built into the screen, in a small box, or a computer. It overheats, freezes, fills up.`,
        `**The application,** on the player. It chooses what to show. It stops on a file it cannot read, or it is covered by a system message.`,
        `**The server,** where messages are prepared. If it goes down, nobody can publish. But the screens must carry on.`,
        `**The network.** The shop’s Wi-Fi, a cable, a SIM card. It cuts out, it slows down, somebody changes the password without thinking of the television.`,
        `**The electricity.** A power strip switched off in the evening. A power cut. When it comes back, everything restarts, or not.`,
      ], after: [
        `Look at this list with one simple idea in mind: **at which link does the screen go black?** In a well-built system, at three at most: the display, the player, the power. The server and the network must be able to fail without the passer-by knowing. A window screen is, in the end, a connected object, and the lessons of [an IoT project](${L.iot}) apply to it.`,
      ] },
      { heading: 'A month of incidents, and four safeguards', body: [
        `Constructed example: 24 screens, in eight places, for one month. Sixteen incidents, in a fixed list. Four network cuts, three power cuts, two frozen players, two files missing or unreadable, two expired promotions still on the screen, one wrong clock, one television unplugged by hand, one broken panel.`,
        `Against them, four safeguards. The messages are kept on the spot, in the player. The screen restarts by itself after a cut, in the right place and at the right time. Each message has an end date. And a screen that has given no news for 15 minutes is flagged to a person who has a name. **Tick them. Each square of linen is one incident.**`,
      ], visual: 'incidents', after: [
        `With no safeguard, the public sees all 16 incidents. With the copy on the spot, 10. With the restart as well, 6. With the end date, 4. With all four, 2 are left: the television unplugged by hand and the broken panel. The alert tells somebody, but no software puts a plug back in.`,
        `One of the three power cuts is more cunning than the others: the power comes back, but the internet does not. That one takes two safeguards together, the restart and the copy on the spot. One of the two alone is useless.`,
        `These numbers are ours, not yours. **Keep this list for a month, with your own screens.** A notebook is enough: the place, the time, what the public was seeing, for how long. At the end of the month, you will know which safeguard to demand first, and you will have a basis for choosing a company. To follow these incidents afterwards, see [ticketing software](${L.tickets}).`,
      ] },
      { heading: 'Keeping the messages close to the screen', body: [
        `A player that fetches each picture from the internet at the moment of showing it is living on borrowed time. The right order is the opposite: download first, check that the file is complete, and only then show it.`,
      ], list: [
        `**The copy on the spot.** The whole week’s programme is in the player. The network fails on Monday, the window carries on until Sunday.`,
        `**The old version stays until the new one is whole.** A half-downloaded film replaces nothing.`,
        `**At night.** Large files arrive when the shop is closed and nobody is paying with the terminal.`,
        `**Once per place.** Take a film of 30 MB and our 24 screens: if each one downloads it, 24 × 30 = 720 MB. If one device per place receives it and then shares it, 8 × 30 = 240 MB.`,
        `**A format prepared for the screen.** There is no point in sending a huge film to a panel of 500 points. The server prepares one version per type of screen, once.`,
      ], after: [
        `A screen should also have a spare message, true in all circumstances: your name, your phone number, nothing that expires. It almost never appears. The day everything is missing, it is there. The techniques are the same as for [an offline application](${L.horsligne}) and for [a weak network](${L.lente}).`,
      ] },
      { heading: 'A correct clock, a closed door, a real restart', body: [
        `Four details that are discovered too late, if nobody has tried them.`,
      ], list: [
        `**The clock.** The whole programme depends on the time. A player that thinks it is 1 January 1970 after a power cut shows nothing, or shows winter in summer. It must set itself again as soon as the network returns, keep the time without a network if possible, and report a gap.`,
        `**Kiosk mode.** The device opens one application, yours. No menu bar, no notification, no update asking for permission in the window. Android documents a [locked mode for dedicated devices](${L.kiosque}) that hides notifications and prevents an application that is not authorised from opening.`,
        `**The restart.** Not only “the device comes on”. The application opens by itself, finds the time, and shows the right message, with no remote control. The television too must come back on, on the right input.`,
        `**The planned restart.** Once a night, when nobody is looking, to avoid the fatigue of weeks without a break.`,
      ], after: [
        `The test is physical. Switch off the power strip. Wait one minute. Switch it on, and fold your arms. **If somebody has to touch a button, it is not finished.**`,
      ] },
      { heading: '“Connected” is not an answer', body: [
        `The dashboard shows 24 green dots. In the window in Batna, the screen has been black since yesterday. Both are true: the application is running, the player is talking to the server, and the cable to the television is unplugged.`,
        `**Do not ask “is it connected?”. Ask “what is it showing?”.**`,
      ], list: [
        `**A capture of the picture actually produced,** every few minutes, next to the picture that was planned. A missing font, a cut price, a frozen screen are visible at once.`,
        `**The time of the last news,** in plain words: “2 minutes ago”, “yesterday at 18:04”. A dot has no age.`,
        `**What the capture does not see:** the broken panel, the television switched off, the cable torn out. Some displays can say whether they are on. For the others, a person walks past and takes a photo, once a week.`,
        `**An alert with a name.** “Screen 14 no longer answers”, sent to a list, calls nobody. Sent to the person on duty, with the place and the phone number of the shop, it does.`,
      ], after: [
        `And an alert only if it calls for an action. A screen that is off at 23:00 because the shop is closed is not an incident. To choose the figures that deserve a board, see [the real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'Who has the right to write in your window', body: [
        `Head office wants a clean image everywhere. The shop in Béjaïa knows that it closes at noon today. Both are right. The tool has to give each one its place.`,
      ], list: [
        `**Head office** holds the base loop, the campaigns, the colours.`,
        `**The place** has one spot of its own, only one, with a template to fill in: a short title, a time, a sentence. It cannot change the font, move the logo or write a fifth line. **Nobody can break a layout they cannot touch.**`,
        `**A supplier** drops off a picture for a period, and sees nothing else.`,
        `**One person approves** before publication. They see the picture at its real size, with its dates. For emergencies, another rule, a shorter one.`,
        `**The field counts the words.** Beyond eight for a window, it warns. Your own rule, applied without a meeting.`,
        `**The journal** keeps who published, changed or withdrew what, and when.`,
      ], after: [
        `These rules about roles are the same as in your other tools: [rights and the journal](${L.roles}). Begin with three roles. Add a fourth when somebody has really suffered without it.`,
      ] },
      { heading: 'The price on the screen, the price at the counter', body: [
        `A customer comes in for an item seen in the window. At the till, it costs something else. Nobody lied: somebody changed the price in the till, and the picture was drawn last month. **A price copied onto a picture is a price that will be wrong one day.**`,
        `The solution is not to copy it. The picture keeps an empty place, and the screen fetches the value where it lives.`,
      ], list: [
        `**The price and the stock** come from the ERP or the till. Price changed, screen changed. Item sold out, message withdrawn, by itself.`,
        `**The finished dish** disappears from the menu when the kitchen marks it.`,
        `**The next bus, the next talk, the room of the class** come from the schedule. For a trade fair or a congress, see also [managing an event](${L.evenement}).`,
        `**Production figures** in the workshop: parts made, parts planned, days without an accident. No ranking of people.`,
        `**The weather, the time:** useful only if they change what the reader is going to do.`,
      ], after: [
        `One rule protects all this: **if the source no longer answers, the screen does not show an old value as if it were fresh.** It withdraws the price, or moves on to the next message. To connect a software package that planned nothing for it: [integrating existing software](${L.integrer}). To open your data properly: [an API for your partners](${L.api}).`,
      ] },
      { heading: 'The message that goes in front of all the others', body: [
        `A leak in the workshop. A school that closes early. A product recall. Within a minute, all the screens must say the same thing.`,
      ], list: [
        `**Two or three people have the right to do it,** named, with a substitute. Not “the communication team”.`,
        `**Ready-made sentences,** short, in your languages, proofread on a calm day. Choose one, add a place and a time, send.`,
        `**A double confirmation:** “24 screens, 8 places, until 18:00. Send?”`,
        `**An end,** always. And a button to withdraw everything, as visible as the send button.`,
        `**An honest account:** 22 screens displayed it, 2 did not answer, here are which ones, phone them.`,
      ], after: [
        `**A screen is not a safety device.** It replaces neither an alarm, nor an evacuation instruction, nor a phone call. It adds one more voice. Try it on a calm day, with a test message that says “this is a test”.`,
      ] },
      { heading: 'Renting time on an LED panel', body: [
        `Here, your product is not a picture. It is a second. An advertising screen in Algeria, as elsewhere, sells seconds in a loop, and the same second is not sold twice.`,
        `Let us count, with the assumptions written down. A loop of 80 seconds, ten places of 8 seconds. One hour contains 3600 ÷ 80 = 45 plays of each place. A panel that is on for 16 hours gives 45 × 16 = 720 plays per day and per place. That is what you sell: **720 plays, not “a presence”**. If you slip in an eleventh advertisement as a favour, the loop lasts 88 seconds, and the ten other advertisers lose plays without knowing it.`,
      ], list: [
        `**The booking** covers a place in the loop, a panel, a period. Two contracts on the same place on the same day: the tool refuses, and names the first one.`,
        `**The picture is checked beforehand:** the right size, the right duration, a person who approves it, an end date.`,
        `**The broadcast journal** records what was played, where, at which second, with captures. It is written by the player, not deduced from the planned programme.`,
        `**The gaps are stated.** Panel off for two hours: the report shows it, and the owner of the panel offers extra plays. A report without a single gap ends up not being believed.`,
        `**One report per advertiser:** planned plays, plays made, dated captures. Each one sees only its own campaigns.`,
      ], after: [
        `Let the report speak of plays, not of “views”. How many people looked, your player does not know.`,
      ] },
      { heading: 'A screen people can look at without being hurt', body: [
        `A window speaks to everybody: an older person, a child, a person with low vision, a person made ill by flashes.`,
      ], list: [
        `**No flashing.** The accessibility rules of the web ask that nothing should flash [more than three times in one second](${L.flash}), unless it stays below a precise threshold. For a window, our advice is simpler: nothing flashes. A calm message is easier to read.`,
        `**Contrast.** The same rules ask for a ratio of at least [4.5 to 1 for text, 3 to 1 for large text](${L.contraste}). They are written for the web. Take them as a floor: outdoors, in the sun, more is needed.`,
        `**The sound off.** By default, always. A screen that talks all day tires the team first. And information given only by voice is lost for people who cannot hear.`,
        `**The height.** A menu above the head of the person serving, an instruction at eye level, including from a wheelchair.`,
        `**The information also exists elsewhere.** On a sheet, on a website, with a person. A screen somebody missed must never be the only source of a timetable or an instruction.`,
      ], after: [
        `And entrust nothing to colour alone. A red and a green look alike to some people. Add a word: “open”, “closed”.`,
      ] },
      { heading: 'A screen in the street is a public door', body: [
        `The worst possible picture in your window is not the black screen. It is the one you did not choose. A player connected to the shop’s network, with the factory password, is a door open onto the pavement and, behind it, onto your till.`,
      ], list: [
        `**Change the original password,** on the day of the installation. A different password for each device.`,
        `**A separate network.** The screens must not see the computers, and even less the till.`,
        `**The device calls the server, never the opposite.** No door left open to incoming calls.`,
        `**Signed programmes and updates.** The player refuses whatever does not come from you, even if somebody has found the way in.`,
        `**Sockets and the USB port out of reach.** A key slipped in by a stranger must launch nothing.`,
        `**A journal of who published,** and a double check at sign-in for the people who publish everywhere.`,
        `**A button to cut off a lost or stolen screen,** and to erase what it holds.`,
      ], after: [
        `Ask too where your pictures and accounts live, and who can reach them: [hosting in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'Is anybody looking?', body: [
        `A good question. Without a camera, nobody knows exactly, and it has to be said. But useful things can be learned.`,
      ], list: [
        `**A code to scan,** different for each screen and each week. It counts the people who acted, not those who saw. And it only works where people stop: nobody scans while driving.`,
        `**Compared sales.** The same product, the same week, in three shops with the message and three without. Chosen at random, not “the good ones on one side”. One week’s difference is only a clue. Do it again with the groups swapped.`,
        `**A question at the counter:** “How did you hear about it?” One box, three answers. For two weeks, not all year.`,
        `**A person on the pavement, one hour, a notebook.** How many pass, how many turn their head, how many stop. It is the most instructive measure, and it takes only a chair.`,
      ], after: [
        `**What cannot be claimed:** “40,000 people saw your message”, because 40,000 go down the street. Or “the screen raised sales”, when there was also a discount and the start of the month. A camera that counts faces is another matter, with rules: ask the question before, not after.`,
      ] },
      { heading: 'What AI can do before the person approves', body: [
        `It is good at shortening, proofreading, watching. It does not know whether the oven has broken down tonight.`,
      ], list: [
        `**Shorten.** From 26 words to four, three suggestions, and a person chooses. It must keep the exact time and day. Check them, always.`,
        `**Translate,** so that a person who speaks the language can reread. Never straight to the screen.`,
        `**Check before sending:** an end date is missing, the text is too long for this screen, the price on the picture does not match the one in the till.`,
        `**Look at the captures:** a black screen, a picture frozen for two hours, a system message right in the middle. It reports, a person decides.`,
        `**Suggest a schedule** from your rules, to be corrected before it is accepted.`,
      ], after: [
        `**What it is not given:** the “Publish everywhere” button, the urgent message, and the analysis of the faces of passers-by. If you want to hand part of this work to an agent, write its job description first: [creating an AI agent](${L.agent}). What we build in this field is on [the AI page](${L.ai}).`,
      ] },
      { heading: 'The words of the IT department, with advice each time', body: [
        `For the person who was asked for “a system for the screens” between two doors.`,
      ], list: [
        `**The system of the player: Android, Linux or Windows.** All three work. Choose the one you know how to update and lock from a distance, and still will in five years.`,
        `**A web page in a browser in kiosk mode.** Flexible, easy to change. Beware of two traps. Browsers generally block [a video that starts by itself with sound](${L.autoplay}): prepare it muted. And a web page without a network is an error page, unless it has been prepared for that.`,
        `**The local cache.** A [service worker](${L.sw}) lets a page answer from files kept on the device when the network is missing. For large films, an installed application keeps more control over the disk.`,
        `**Ask or listen.** The player can ask “anything new?” every minute: simple, sturdy, enough for a window. Or keep a connection open, for example with MQTT, for urgent messages.`,
        `**The heartbeat.** “I am here, I am showing this, I have 2 GB left.” In [the MQTT standard](${L.mqtt}), the server closes a connection that has stayed silent for one and a half times the agreed interval, and can then publish a message the device had left in advance. It is a good starting point for the 15-minute alert.`,
        `**Video codecs.** A film that plays on your computer can stutter on a small box. Fix a format, a size and a bit rate for each type of player, and convert on the server.`,
        `**The time.** Synchronised over the network (NTP), with a written time zone, and dates stored without ambiguity.`,
        `**A playlist that is signed and numbered.** The player knows which version it is playing, and the server knows who has fallen behind.`,
      ], after: [
        `None of these words is rare. The hard work is elsewhere: the damaged file, the full disk, the wrong time, the Tuesday evening when they all arrive together.`,
      ] },
      { heading: 'You want to sell signage by subscription', body: [
        `Then your customers are not screens, they are companies that must never see one another. Café A’s advertisement in café B’s window: once is enough to lose both.`,
      ], list: [
        `**Sealed customers,** from the first day: accounts, pictures, screens, journals. The method is in [building a SaaS](${L.multi}).`,
        `**A screen added in two minutes, without you:** it displays a code, the customer types it in, it is connected.`,
        `**A count per screen** for billing, with what you call “active” written down in black and white.`,
        `**Several players accepted,** but a short list, tested. “Works on everything” is a promise you will pay for in repairs.`,
        `**Templates by trade,** restaurant, pharmacy, gym. That is what your customer buys: not starting from a blank page.`,
        `**A dignified end of subscription.** What does the screen show the next day? Not a humiliating message in the window. And the customer takes their pictures with them.`,
      ], after: [
        `Begin with three customers in the same trade, in the same town, whom you can go and see. Look at what they publish in the fourth week. If they no longer publish anything, it is not a feature that is missing.`,
      ] },
      { heading: 'When nothing should be built', body: [
        `Existing signage products do the common case very well: pictures, films, time slots, a few screens. In these cases, take one.`,
      ], list: [
        `**A few screens, messages with no link to your data.** An existing product, after the test of the unplugged cable.`,
        `**One place, one person.** A USB key and a reminder in the phone. Really.`,
        `**Nobody to write.** No software will find what to say in your place. Name the person first, give them an hour a week.`,
        `**A three-day trade fair.** A laptop and a looping presentation.`,
        `**The wish for a very large screen.** First stick up a paper poster, in the same place, for two weeks. If nobody reads it, the screen will change nothing.`,
      ], after: [
        `**Build when the screen depends on you:** prices from your till, a broadcast journal for your advertisers, rights by place, workshop screens linked to production. Or when signage is the product you sell.`,
      ] },
      { heading: 'Take, connect or build', body: [
        `Three paths. Look closely at the second before jumping to the third.`,
      ], list: [
        `**Take an existing product.** To check: playing without a network, Arabic on the real device, the end date, rights by place, the export of the journal, and what the screens show if you stop.`,
        `**Connect.** The existing product keeps the screens, and a small bridge sends it what comes from you: prices, the menu, the schedule. You build only the part that exists nowhere else.`,
        `**Build a digital signage app** to your measure, when the rules are your own or when you resell it.`,
      ], after: [
        `In all three cases, keep your pictures, your texts and your calendar in a format you can take away. A screen can be replaced. A year of programmes, less easily.`,
      ] },
      { heading: 'Nine points, and a proof at each point', body: [
        `Move on only if the proof is there, in front of you. Not on a slide.`,
      ], preOrdered: [
        `**One real screen, in one real place.** Proof: the network is cut in front of you, then the power, it is switched back on, and the right message returns without anybody touching anything.`,
        `**The seconds and the words.** Proof: a person who does not know the project stands on the pavement and repeats the message.`,
        `**The calendar.** Proof: somebody asks what the screen will show on Thursday at 18:00, and the answer is a picture. The clock is set to Thursday, and it is the same one.`,
        `**Three places, three people.** Proof: each one publishes their local message by following the template, without help, and nobody can break another person’s page.`,
        `**The watch.** Proof: a cable is unplugged, and the right person receives the right alert within 15 minutes.`,
        `**The link with the till.** Proof: a price changes at the counter, it changes in the window. The link is cut, and the screen withdraws the price instead of lying.`,
        `**The urgent message.** Proof: a test message everywhere, an exact account, then everything goes back to what it was, by itself.`,
        `**The journal.** Proof: a person writes down by hand what is played for one hour, and the journal says the same thing.`,
        `**All the other screens,** in small groups, and the same list of incidents as in the first month. Proof: it gets shorter.`,
      ], after: [
        `The first point decides everything. A company that succeeds at it in front of you has understood the job. A company that suggests starting with the login page, less so.`,
      ] },
      { heading: 'The page to send to any company', body: [
        `One page, the same for each of them. Write it standing up, in front of one of your screens.`,
      ], preOrdered: [
        `**Who passes, and for how many seconds.** Measured, not imagined.`,
        `**What that person should do** after reading.`,
        `**The places and the screens:** how many, where, indoors or in the street, landscape or portrait.`,
        `**What already exists:** televisions, boxes, panels, with their models.`,
        `**Three real messages,** in four words, in your languages.`,
        `**The calendar:** the slots, the special days, who sets the end.`,
        `**Who writes, who approves, who repairs.** Three names.`,
        `**The data to connect:** the till, the ERP, the schedule, and the person who knows them.`,
        `**The network in each place,** and what happens when it fails.`,
        `**Emergencies:** who has the right, and three examples.`,
        `**The proof to supply:** to an advertiser, to management, to nobody.`,
        `**Your list of the month’s incidents,** if you have kept one.`,
        `**What you do not want:** sound, a camera, text that never stops scrolling.`,
        `**The first screen,** the one where everything will be tried.`,
      ], after: [
        `To turn it into a document that can be priced and compared: [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies for digital signage software in Algeria', body: [
        `This page ranks nobody. And let us say it simply: **we have not checked which of these companies have already built signage software.** Ask them. Here are lists with their sources, so that you know whom to write to.`,
      ], list: [
        `**Software linked to your till or your ERP:** [custom software development](${L.surMesure}).`,
        `**A product you will sell by subscription:** [SaaS development](${L.saasList}).`,
        `**An application for the player or for the people who publish:** [mobile development companies](${L.mobileList}).`,
      ], after: [
        `Then seven questions, the same for all of them, ours included. Ask them in front of a screen that is on.`,
      ], ordered: [
        `**“Unplug the network. What does the passer-by see in an hour? And tomorrow?”**`,
        `**“Cut the power, put it back. Who has to touch what?”** The right answer is: nobody, nothing.`,
        `**“What will screen 14 show on Thursday at 18:00?”** Count the seconds before the answer.`,
        `**“Publish a message with no end date.”** A good answer refuses.`,
        `**“How will you know that the screen is black, if the player says it is connected?”**`,
        `**“Show us this sentence in Arabic, on the device itself.”**`,
        `**“We are stopping. What stays with us: the pictures, the calendar, the journal, the code?”**`,
      ] },
      { heading: 'Symloop: show us your pavement', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. It neither sells nor installs televisions and LED panels: it writes the software that tells them what to show.`,
        `Its way of working is counted in four points.`,
      ], list: [
        `**A written scope before starting:** the screens, the rules, the rights, the connections, and what happens when each link fails.`,
        `**A demo every two weeks.** Come with a person from a shop and real messages.`,
        `**The code and the accounts in the client’s name.** For another rule, about the journal or the pictures for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}). Two things are enough: a photo taken from the spot where your public stands, and the message you want to leave them, in four words. And if a USB key does the job, keep the USB key.`,
      ] },
      { heading: 'The questions people ask before switching on', faq: [
        { q: 'Is there free digital signage software for a single television?', a: `Yes, and a USB key may even be enough: the television plays a folder of pictures in a loop. To change the pictures from a distance, try an existing free tool, and look at its limits: number of screens, an added logo, playing without a network. Software of your own makes sense with several places, several people, or a link with your prices.` },
        { q: 'How do I turn an ordinary TV into a digital signage screen, step by step?', a: `Write three messages of four words. Prepare the pictures at the size of the screen. Plug in a small player, or use the television’s own application if it has one. Set the signage to open automatically at start-up. Turn off sleep mode, notifications and visible updates. Give each message an end. Then cut the network, cut the power, switch it back on, and go and look from the pavement. Check in the manual how many hours a day this television may stay on.` },
        { q: 'LED panel or television: how to choose?', a: `First measure the distance of the reader and the light. From close up, indoors, a television shows more detail. From afar, large, in full daylight, an LED panel makes sense. With a pitch of 10 mm, the points melt together at about 34.4 m, and 3 metres across give 300 points: enough for a few words, not for a detailed photo. Try it in the exact spot before signing.` },
        { q: 'Can the screens work without internet?', a: `Yes, if the messages are kept in the player, with their calendar, and if the device keeps the time. The network then only serves to receive what comes next and to send news. The test is done in front of you: unplug the cable, and come back the next day. Prices linked to the till, however, are no longer updated. The screen must then withdraw them.` },
        { q: 'How do I make a restaurant menu board?', a: `Put few dishes on each screen, with a name, a price, and a letter size tried from the queue. Separate the menus by time slot, with a base loop between the two. Link prices and finished dishes to the till, so that nothing is copied by hand. Avoid scrolling a menu: a person looking for a price should not have to wait for it to come back. Taking orders is another subject.` },
        { q: 'What is digital signage for in a company or a workshop?', a: `It informs the people who have neither e-mail nor a computer: instructions, timetables, the canteen menu, the day’s production, news of the team. Put the screen where people already stop, not in a corridor where they rush. Give it one person in charge per department. And keep important information on paper or with the supervisors: nobody should have to say “it was only on the screen”.` },
        { q: 'Can Arabic, French and Tamazight be displayed together?', a: `Yes. In alternation, the loop gets longer: three messages in two languages make six pictures, and 25 passers-by out of 100 see one given picture whole, instead of 50. Side by side, the messages have to be very short. Check on the real device that Arabic letters are joined, that the layout turns round, and that the font contains Tifinagh.` },
        { q: 'Can I show videos from the web, a television channel or music in public?', a: `Being able to do it technically does not mean having the right to do it. Read the terms of the service: those of YouTube, for example, provide for [personal, non-commercial use](${L.youtube}). For a channel, a film or music in a public place, the answer should be given by a lawyer. The simplest is to show pictures you have made, or for which you have written permission.` },
        { q: 'Is an authorisation needed for a screen visible from the street?', a: `Ask the competent administration before buying the panel, and have advertisers’ contracts read by a lawyer. This page summarises no rule. The same answer goes for advertising, and for a camera that would measure the public. On the software side, plan for what you may be told to respect: switch-off hours, a brightness that goes down, a journal of what was shown.` },
        { q: 'How do I prove to an advertiser that their advertisement was broadcast?', a: `With a journal written by the player at the moment it plays: the panel, the picture, the start, the end, and dated captures. The report compares the planned plays with the plays made, and shows the cuts. It speaks of plays, not of people. Check it once by hand, for an hour, watch on the wrist, before sending it to anybody.` },
        { q: 'What can AI do in digital signage?', a: `Shorten a text, suggest a translation to be reread, check that an end date is there, spot a black or frozen screen on a capture, suggest a schedule. A person approves. It must not publish alone, send an urgent message, or invent a price or a time. And analysing the faces of passers-by calls for a legal answer before any technical one.` },
        { q: 'What does the budget of digital signage software depend on?', a: `On the number of types of player to support, and not only on the number of screens. Then on the links with the till or the ERP, rights by place, proof of broadcast, working without a network, languages, and monitoring. The equipment and its installation are separate. Nobody can say it seriously without a written scope. Ask for one, with a first real screen as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'The twelfth message is paid for by the other eleven.' },
      { after: 10, text: 'Each message has a start and an end.' },
      { after: 16, text: 'Do not ask whether it is connected. Ask what it is showing.' },
    ],
    cta: { eyebrow: 'Your screens, your places, your passers-by', title: 'What is your window showing, right now?', body: 'Go outside, stand where the passer-by stands, take a photo, and send it with your message in four words. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.file, kind: 'Waiting', name: 'The queue and the call to the counter' },
      { href: L.borne, kind: 'Restaurant', name: 'The ordering kiosk and the kitchen screen' },
      { href: L.tableau, kind: 'Figures', name: 'The real-time dashboard' },
      { href: L.horsligne, kind: 'Offline', name: 'Working when the network fails' },
      { href: L.iot, kind: 'Connected objects', name: 'Choosing an IoT integrator' },
      { href: L.multi, kind: 'SaaS', name: 'Separating the customers of one software' },
    ] },
  },
  ar: {
    kind: 'واجهات وقوائم وورشات ولوحات LED · الجزائر · 2027',
    title: 'برنامج الشاشات الإعلانية في الجزائر (2027): شاشات المحلات، وقائمة المطعم على شاشة، وشاشات المؤسسة، ولوحات LED',
    dek: 'في 3 يناير، ستة أجهزة تلفاز مضاءة في ست واجهات. واحد منها فقط يقول شيئاً صحيحاً، ولا أحد يتوقف ليقرأه. لا تُكتب الشاشة لمن طلبها، بل لمن يمرّ أمامها. إليكم كيف نعدّ ثوانيه وكلماته ونقاطه، وكيف نفي بالوعد كل صباح.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['برنامج الشاشات الإعلانية', 'برنامج شاشات العرض', 'الشاشات الإعلانية في الجزائر', 'شاشات LED', 'لوحة LED', 'شاشات المؤسسات', 'قائمة المطعم على شاشة', 'شاشة واجهة المحل', 'تطبيق الشاشات الإعلانية', 'عرض الإعلانات على التلفاز'],
    intro: [
      `**برنامج الشاشات الإعلانية يقرر ماذا تعرض الشاشة، وفي أي ساعة، وفي أي مكان، وإلى متى.** أما الباقي، التلفاز واللوحة والعلبة الصغيرة خلفهما، فلا يفعل سوى التنفيذ.`,
      `لديكم محلات أو صيدليات، في واجهاتها أجهزة تلفاز تغذيها مفاتيح USB. أو مطعم أو مقهى قائمته على شاشة. أو مؤسسة أو مصنع أو مستشفى، يجب فيه إعلام أشخاص بلا بريد إلكتروني. أو لوحات LED في الشارع تؤجّرون وقتها للمعلنين. أو بنك أو عيادة أو فندق أو مدرسة، فيها أبهاء وقاعات انتظار. أو تريدون بيع خدمة الشاشات بالاشتراك. هذه الصفحة لكم.`,
      `**تلفاز واحد يعرض خمس صور؟ يكفي مفتاح USB، أو أداة مجانية موجودة، وينتهي الأمر في جلسة واحدة.** نقولها بصراحة. أما الباقي فيخص عدة شاشات، في عدة أماكن، يغذيها عدة أشخاص. وتوضيح نقوله مرة واحدة: الشاشات المرئية من الشارع، والإعلانات، والموسيقى والأفلام التي تُعرض للجمهور، والكاميرات التي تعدّ المشاهدين، كلها تخضع لقواعد وتراخيص. يجيبكم عنها محامٍ أو محامية، أو الإدارة المختصة. وهذه الصفحة لا تلخّصها. أجهزة التلفاز الستة والمقهى والشاشات الـ24 وحوادثها الـ16 أمثلة مركّبة. أما الصفحات المذكورة فقد قرأناها في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'في 3 يناير، ستة أجهزة تلفاز', body: [
        `مجموعة صيدليات، ست واجهات، ستة أجهزة تلفاز. رُكّبت في يونيو بعناية، وكان كل شيء جميلاً. لننظر إليها في صباح من أيام يناير. المشهد من نسج الخيال.`,
      ], preOrdered: [
        `**الأول** يعلن مواقيت الصيف.`,
        `**الثاني** يمدح عرضاً انتهى قبل ثلاثة أسابيع.`,
        `**الثالث** يكتب «لا توجد إشارة»، في زاوية، بحروف صغيرة.`,
        `**الرابع** يسأل إن كنا نريد تثبيت تحديث، الآن أو لاحقاً.`,
        `**الخامس** أسود.`,
        `**السادس** يعمل على أكمل وجه. يعرض فيلماً جيداً جداً مدته 90 ثانية. ولا أحد يقف 90 ثانية أمام صيدلية في يناير.`,
      ], after: [
        `لم يهمل أحد عمله. فريق التركيب أنجز مهمته. والعاملون عند الكونتوار يخدمون الزبائن، ولا ينظرون إلى واجهتهم من الخارج. **يوم التركيب، كان كل شيء صحيحاً. ما كان ينقص هو ما يأتي بعده.**`,
      ] },
      { heading: 'وعد يتجدد كل صباح', body: [
        `الملصق الورقي يكذب هو أيضاً حين يقدُم. لكنه يصفرّ ويتقشّر، ويظهر عليه العمر. أما الشاشة فتلمع كما في يومها الأول. تقول شيئاً خاطئاً بضوء جديد.`,
        `من هذه الأجهزة الستة نحتفظ بفكرتين. عليهما تقوم الصفحة كلها.`,
      ], list: [
        `**المارّ يعطي بضع ثوانٍ.** منها نقرر طول الحلقة وعدد الكلمات وحجم الحروف. لا مما نودّ أن نقوله.`,
        `**الشاشة وعد نجدده كل صباح.** تحتاج إلى شخص مسؤول، وتاريخ نهاية لكل رسالة، وشيء صحيح تعرضه حين تنقطع الشبكة.`,
      ], after: [
        `فكّروا في التطريز بغرزة الصليب. كل غرزة تُعدّ. لا أحد يطرّز رسالة طويلة على منديل: كل كلمة ثمنها خيط وساعات، فنختار. **شاشتكم تستحق الحرص نفسه.**`,
      ] },
      { heading: 'تلفاز واحد ومفتاح USB: توقفوا هنا', body: [
        `قبل الحديث عن برنامج، لنتأكد من أنكم تحتاجون إليه. أجيبوا بصوت مسموع.`,
      ], list: [
        `**شاشة واحدة، ومكان واحد، وخمس صور تتغير كل شهر؟** مفتاح USB. اكتبوا تاريخ النهاية في اسم الملف، مثل «عرض-حتى-31-يناير»، وضعوا تذكيراً في هاتفكم.`,
        `**شاشتان أو ثلاث، وشخص واحد يغذيها، وصور بسيطة؟** أداة عرض موجودة. جرّبوها والشبكة مقطوعة قبل أن تحتفظوا بها.`,
        `**شاشات في عدة مدن، ورسائل تختلف باختلاف المكان والساعة؟** دخلتم موضوع هذه الصفحة.`,
        `**أسعار تأتي من الصندوق، ورسالة عاجلة في كل مكان، ومعلنون يدفعون؟** أنتم في قلبه.`,
      ], after: [
        `**العتبة الحقيقية ليست عدد الشاشات. إنها اللحظة التي يضطر فيها شخص إلى ركوب سيارته ليغيّر صورة.** أو اللحظة التي لا يستطيع فيها أحد في المقر أن يقول ماذا تعرض واجهة قسنطينة الآن.`,
      ] },
      { heading: 'خمس شاشات لا تؤدي العمل نفسه', body: [
        `نقول «شاشات إعلانية» عن خمسة أشياء مختلفة. ولكل واحد منها أربعة أسئلة: من يقرأ، وكم من الوقت، ومن يغذيه، وبماذا يرتبط.`,
      ], preOrdered: [
        `**واجهة المحل.** شخص يمشي، بضع ثوانٍ، وربما من خلال انعكاس على الزجاج. المقر يكتب، والمحل يضيف رسالة محلية. ترتبط بالعروض والمواقيت.`,
        `**القائمة على شاشة.** شخص واقف وجائع، يريد اسماً وسعراً. يغذيها المطبخ والصندوق. ترتبط بالأطباق التي ما زالت متوفرة. أما أخذ الطلب والرقم وشاشة المطبخ فموضوع آخر: [جهاز الطلب الذاتي](${L.borne}).`,
        `**الإعلام الداخلي في المؤسسة.** فرق في الورشة والمطعم والرواق، بلا بريد مهني. بضع دقائق في اليوم، في المكان نفسه. تكتب فيها السلامة والموارد البشرية والإنتاج. ترتبط بالجدول وبأرقام اليوم.`,
        `**قاعة الانتظار والاستقبال.** بنك أو عيادة أو فندق أو مدرسة: شخص جالس، وقتاً طويلاً، وقلق قليلاً. الاستقبال يكتب. ترتبط بالمواقيت والقاعات ومخطط المكان. ولنداء الأرقام صفحته: [تسيير الطوابير](${L.file}).`,
        `**لوحة LED في الشارع، مؤجَّرة للمعلنين.** سيارات ومارّة، من بعيد، تحت الشمس. تكتب الشركة صاحبة اللوحة، ويقدّم كل معلن صوره. ترتبط بعقود وبإثبات للبث.`,
      ], after: [
        `يمكن لبرنامج واحد أن يخدم الخمسة. لكن ابدؤوا بعمل واحد: ذاك الذي تكلفكم أخطاؤه أكثر اليوم، وقتاً أو ثقة.`,
      ] },
      { heading: 'للمارّ عشرون ثانية، وحلقتكم تدوم ستاً وتسعين', body: [
        `تعرض الشاشة رسائلها واحدة بعد الأخرى، ثم تعيد. والكل يريد مكانه: العرض، واللقاح، وبطاقة الوفاء، والتوظيف، والتهاني. كل شخص يضيف صورة. «واحدة أخرى، لا تكلف شيئاً.»`,
        `لننظر. هذا حساب، وفرضياتنا مكتوبة. كل رسالة تدوم 8 ثوانٍ. يمرّ الناس في أي لحظة، وتبقى الشاشة أمام أعينهم 20 ثانية. ولكي يرى المارّ رسالتكم كاملة، يجب أن تبدأ في أول 12 ثانية. إذن فنسبة من يرونها من أولها إلى آخرها هي: 20 ناقص 8، مقسومة على مدة الحلقة، ولا تتجاوز 100% أبداً. **أضيفوا رسائل، وعدّوا الخرز.**`,
      ], visual: 'boucle', after: [
        `مع رسالة واحدة، يراها 100 شخص من 100. مع رسالتين، 75. مع ثلاث، 50. مع ست، 25. ومع اثنتي عشرة، 12.5: تدوم الحلقة 96 ثانية، والمارّ صار عند زاوية الشارع. **الرسالة الثانية عشرة تدفع ثمنها الرسائل الإحدى عشرة الأخرى.**`,
        `والقاعدة العملية سطر واحد: لشاشة نراها ونحن نمشي، ثلاث رسائل على الأكثر. لا مكان للرابعة؟ إذن أي الثلاث تخرج؟ هذا السؤال هو الذي يحمي واجهتكم، لا البرنامج. ومع ذلك فالأداة الجيدة تطرحه: تعرض مدة الحلقة بجانب زر «إضافة».`,
        `وفيلم الصيدلية السادسة، بثوانيه الـ90؟ مع 20 ثانية أمام العين، لا يراه أحد كاملاً. قسّموه إلى مشاهد من 8 ثوانٍ، يُفهم كل منها وحده، أو احتفظوا به لقاعة الانتظار.`,
      ] },
      { heading: 'في قاعة الانتظار ينقلب كل شيء', body: [
        `خذوا الحلقة نفسها، اثنتي عشرة رسالة و96 ثانية، وأجلسوا شخصاً أمامها 10 دقائق. ستعود إليه 6.25 مرات. ومع ثلاث رسائل، أي 24 ثانية، تعود 25 مرة. **في المرة العاشرة، لم يعد الشخص يُعلَم بشيء. صار يُعاقَب.**`,
        `إذن يحتاج الجمهور الجالس إلى رسائل أكثر، لا أقل. مع 30 رسالة مختلفة، تدوم الحلقة 240 ثانية وتعود 2.5 مرة في 10 دقائق. هذا محتمل.`,
      ], list: [
        `**نوّعوا** بين المفيد (الوثائق التي يجب تحضيرها، والمواقيت)، والهادئ (صورة، أو مشهد من الحي)، وما يأتي منكم.`,
        `**فكّروا في العاملين.** من يعمل في الاستقبال يرى الحلقة طوال اليوم. اسألوه بعد أسبوع: أي رسالة لم تعد تُحتمل؟`,
        `**بلا صوت.** نعود إلى ذلك أدناه.`,
      ], after: [
        `الشاشة نفسها، والبرنامج نفسه، والعدد المناسب من الرسائل أكبر بعشر مرات. لهذا لا تنجح حلقة واحدة «لكل مواقعنا».`,
      ] },
      { heading: 'ست وعشرون كلمة، وإحدى عشرة، وأربع', body: [
        `مخبزة تريد أن تقول إن خبزها يخرج من الفرن في الخامسة مساءً. مثال مركّب، بثلاث نسخ. الأولى 26 كلمة: «زبائننا الكرام، يسعدنا أن نعلمكم أن الخبز الساخن يخرج من الفرن كل يوم في الساعة الخامسة مساءً، ما عدا يوم الجمعة، فأهلاً بكم في محلنا دائماً.» والثانية 11 كلمة: «خبز ساخن كل يوم في الساعة الخامسة مساءً، ما عدا الجمعة.» والثالثة 4 كلمات: «خبز ساخن الساعة الخامسة». (نعدّ كلمة كل ما يقع بين فراغين.)`,
        `وقاعدة عملنا، وتُجرَّب في المكان: يقرأ الشخص كلمتين في الثانية، ويجب أن يتمكن من القراءة مرتين. الأولى ليرى، والثانية ليفهم. هذه قاعدتنا نحن، وليست من قوانين الطبيعة. **اختاروا أين يقف قارئكم، وانظروا ماذا يبقى مقروءاً.**`,
      ], visual: 'mots', after: [
        `في السيارة، عند المفترق، 4 ثوانٍ: 4 كلمات. على الرصيف، 8 ثوانٍ، وهي مدة بقاء الرسالة الواحدة في الحلقة السابقة: 8 كلمات. تتوقف نسخة الـ26 كلمة، عند المارّ، في «نعلمكم أن الخبز الساخن». لم تصل الساعة بعد، ولا اليوم. وعند الكونتوار، 30 ثانية: تصلح النسخ الثلاث. وفي قاعة الانتظار، 3 دقائق: 180 كلمة، ويمكنكم أن ترووا قصة الفرن.`,
        `ويوم الجمعة؟ النسخة القصيرة لا تذكره. **إذن لا ينبغي أن تكون على الشاشة يوم الجمعة.** هذه ليست مشكلة كتابة، بل مشكلة رزنامة، وهي بالضبط عمل البرنامج.`,
        `وهذه التجربة تغني عن عشرة اجتماعات: قفوا حيث يقف الجمهور. شغّلوا الموقّت. اقرؤوا بصوت مسموع، مرتين. إن لم تنتهوا، فلن ينتهي أحد.`,
      ] },
      { heading: 'المسافة أولاً، ثم اللوحة', body: [
        `لوحة LED قماش من نقاط الضوء. والفاصل بين نقطتين متجاورتين يسمى التباعد (pitch)، ويقاس بالمليمتر. من قريب نرى النقاط. ومن بعيد تذوب في صورة، مثل تطريز ننظر إليه من آخر الغرفة.`,
        `من أي مسافة؟ تفصل العين بين تفصيلين حين تكون الزاوية بينهما نحو دقيقة قوسية واحدة، أي جزءاً من ستين من الدرجة. هكذا تُعرَّف [حدة البصر العادية](${L.acuite}). فالمسافة هي التباعد مقسوماً على ظل هذه الزاوية. وهو تقريب: البصر يختلف من شخص إلى آخر، وللضوء أثره. أما الحروف، فنفترض أن الحرف يحتاج إلى 12 نقطة عرضاً ليُقرأ جيداً. **اختاروا تباعداً.**`,
      ], visual: 'pas', after: [
        `مع تباعد 2.5 مم، تذوب النقاط عند نحو 8.6 م، وفي لوحة عرضها 3 أمتار 1200 نقطة: 100 حرف في السطر. ومع 4 مم: 13.8 م و750 نقطة و62 حرفاً. ومع 6 مم: 20.6 م و500 نقطة و41 حرفاً. ومع 10 مم: 34.4 م و300 نقطة و25 حرفاً.`,
        `اقرؤوا هذه الأرقام في الاتجاه الصحيح. **نقيس أولاً أين يقف القارئ، ثم نختار التباعد.** لوحة تُرى من الجهة الأخرى من الشارع الكبير لا تحتاج إلى دقة لوحة في بهو. ولوحة أدق لا تصلح أبداً نصاً أطول من اللازم: نسخة الـ26 كلمة، بمحارفها الـ141، لا يتسع لها سطر واحد في أي من هذه اللوحات الأربع. أما «خبز ساخن الساعة الخامسة»، وهي 23 محرفاً، فيتسع لها سطر في اللوحات الأربع كلها.`,
        `والصورة المعدّة للتلفاز لا تنجح أيضاً على 300 نقطة. تختفي التفاصيل، مثل بخار الخبز في آخر تطريز. وعند اختيار برنامج لشاشات LED، السؤال بسيط: هل يُظهر الصورة بحجم اللوحة الحقيقي، نقطة نقطة، قبل إرسالها؟`,
      ] },
      { heading: 'واقفة، ومستلقية، ومجزّأة، وتحت الشمس', body: [
        `أربعة أشياء لا تُحسم في المكتب. تُجرَّب في المكان، بشاشة مؤقتة.`,
      ], list: [
        `**أفقية أم عمودية.** الشاشة العمودية تناسب قائمة أو صورة شخص واقف. أما فيلم صُوّر أفقياً فيصير فيها شريطاً ضيقاً بين مساحتين سوداوين. قرروا الاتجاه قبل إنتاج الصور.`,
        `**جدار من عدة شاشات.** الحواف تقطع الصورة. الوجه يحتمل ذلك، والسعر المقطوع نصفين لا يحتمله. وإن تعطلت شاشة من الجدار، فماذا تعرض الأخريات؟`,
        `**الشمس.** عند الظهر، في واجهة تطل على الجنوب، تصير شاشة داخلية مرآة. تعالوا بصورة شديدة التباين، في أصعب ساعة، والتقطوا صورة من الرصيف.`,
        `**الليل.** لوحة مضبوطة على ضوء الظهر تُبهر العين عند منتصف الليل. يجب أن تنخفض الإضاءة مع الساعة، وأن يعرف البرنامج كيف يطلب ذلك.`,
      ], after: [
        `نحن لا نبيع اللوحات، ولا نوصي بأي منها. اطلبوا من الشركة التي تبيع العتاد تجربة في المكان نفسه، لا في قاعة عرضها.`,
      ] },
      { heading: 'العربية والفرنسية والأمازيغية: كم مرة نكتب الرسالة نفسها؟', body: [
        `لغتان، وطريقتان. لكل منهما كلفة، وصرنا نعرف كيف نحسبها.`,
      ], list: [
        `**بالتناوب:** صورة بالعربية، ثم الصورة نفسها بالفرنسية. ثلاث رسائل بلغتين تعطي ست صور. تتضاعف الحلقة، وتنزل نسبة من يرون صورة معيّنة كاملة من 50 إلى 25 من كل 100. ومع ثلاث لغات، تسع صور، و16.7 من كل 100.`,
        `**جنباً إلى جنب:** اللغتان على الصورة نفسها. لا تطول الحلقة، لكن الكلمات تتضاعف. ينجح هذا مع أربع كلمات لكل لغة. ولا ينجح مع إحدى عشرة.`,
        `**رقم أو رسم أو ساعة** تُفهم بلا ترجمة. «17:00» ورغيف: قيل نصف الرسالة.`,
      ], after: [
        `تبدأ العربية من اليمين: ينقلب ترتيب الصفحة، وتنتقل صورة المنتج إلى الجهة الأخرى، والسعر كذلك. ويجب أن تبقى الحروف متصلة. والمشغّل الذي لا يملك الخط المناسب يكتب حروفاً منفصلة أو مربعات فارغة. جرّبوا بجملة حقيقية، بالعربية وبالتيفيناغ، على الجهاز نفسه. والباقي في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'ماذا تعرض الشاشة في هذه الساعة؟', body: [
        `مقهى متخيَّل، وشاشة واحدة، وخمس قواعد. حلقة أساسية من 6:30 إلى 23:00. قائمة الفطور من 7:00 إلى 11:00. قائمة الغداء من 11:30 إلى 15:00. رسالة الإغلاق من 21:30 إلى 23:00. وفي ذلك اليوم، عند 13:30، يضغط المطبخ على «نفد طبق اليوم»، وهي رسالة عاجلة تدوم حتى موعد الإغلاق، عند 22:00.`,
        `لا تستطيع الشاشة أن تعرض إلا شيئاً واحداً في كل مرة. فلا بد من ترتيب، وترتيب واحد: **العاجل أولاً، ثم الفترة الزمنية، ثم الحلقة الأساسية. ولكل رسالة بداية ونهاية.** حرّكوا الإبرة.`,
      ], visual: 'antenne', after: [
        `عند 11:15 يحدث شيء خفي ومهم. انتهى الفطور، ولم يبدأ الغداء. لولا الحلقة الأساسية لبقيت الشاشة سوداء نصف ساعة، كل يوم. الحلقة تملأ الفراغ.`,
        `عند 14:00 تتقدم رسالة «نفد طبق اليوم» على القائمة. ممتاز، لن يطلب أحد شيئاً غير موجود. لكن انظروا إلى 16:00، ثم إلى 21:45. **ما زالت الرسالة هناك، وهي تحجب رسالة الإغلاق حتى 22:00.** البرنامج أطاع. تاريخ النهاية هو الذي كان خاطئاً: كان على الرسالة أن تتوقف عند 15:00، مع القائمة التي كانت تصححها.`,
        `ومن هنا نصيحتان. على الرسالة العاجلة أن تطلب نهايتها لحظة إرسالها، مع اقتراح نهاية قريبة. والأفضل من ذلك: أن يختفي الطبق النافد من القائمة وحده، لأن المطبخ سجّله في الصندوق. لا حاجة إلى الصراخ إن كانت القائمة صادقة.`,
      ] },
      { heading: '«ماذا ستعرض الشاشة 14 يوم الخميس عند 18:00؟»', body: [
        `اطرحوا هذا السؤال على أي برنامج قبل اعتماده. إن اضطررتم إلى فتح ثلاث قوائم والتفكير، فستخطئون يوماً. الأداة الجيدة تجيب بصورة: الشاشة 14، الخميس، 18:00، كما سيراها الجمهور.`,
      ], list: [
        `**أماكن ومجموعات.** «كل الواجهات»، «محلات الغرب»، «المطاعم الداخلية». يمكن للشاشة أن تكون في مجموعتين، ويبقى ترتيب الأولويات هو نفسه.`,
        `**فترات لها أيام.** الجمعة ليست كالثلاثاء. واحسبوا أيضاً حساب رمضان والأعياد ومواقيت الصيف: رزنامة استثناءات تُجهَّز مسبقاً، لا ليلة تصحيحات.`,
        `**نهاية إلزامية.** خانة «حتى تاريخ» ليست اختيارية. بلا تاريخ، لا نشر. حتى لـ«مواقيتنا»، مع مراجعة كل ثلاثة أشهر.`,
        `**ما يحدث عند النهاية.** تخرج الرسالة، ويصل إلى من كتبها سؤال: نمدد، أم نستبدل، أم ننسى؟`,
        `**رؤية الفراغات.** تشير الأداة إلى الساعات التي ليس فيها للشاشة إلا حلقتها الأساسية، والساعات التي ليس فيها شيء إطلاقاً.`,
      ], after: [
        `وأعطوا كل شاشة اسماً يفهمه الجميع. «الواجهة اليمنى، وسط سطيف»، لا «PLAYER_0014». يوم يتصل أحدهم سيقول «التي عند المدخل».`,
      ] },
      { heading: 'ست حلقات في السلسلة بين فكرتكم والواجهة', body: [
        `شاشة مطفأة، والكل يبحث عن «العطل». في السلسلة ست حلقات، ولكل واحدة طريقتها في الانكسار.`,
      ], preOrdered: [
        `**الشاشة.** تلفاز، أو شاشة مهنية، أو لوحة LED. تدخل في وضع السكون، أو يتغير مدخلها حين يضغط أحدهم على جهاز التحكم، أو تنكسر.`,
        `**المشغّل.** ما يرسل الصورة: مدمج في الشاشة، أو في علبة صغيرة، أو حاسوب. يسخن، ويتجمد، ويمتلئ.`,
        `**التطبيق،** على المشغّل. يختار ما يُعرض. يتوقف عند ملف لا يعرف قراءته، أو تغطيه رسالة من النظام.`,
        `**الخادم،** حيث نجهّز الرسائل. إن تعطل، لم يعد النشر ممكناً. لكن الشاشات يجب أن تواصل.`,
        `**الشبكة.** واي فاي المحل، أو كابل، أو شريحة هاتف. تنقطع، وتبطؤ، ويغيّر أحدهم كلمة المرور من دون أن يفكر في التلفاز.`,
        `**الكهرباء.** وصلة تُطفأ في المساء. انقطاع. وعند العودة، يشتغل كل شيء من جديد، أو لا يشتغل.`,
      ], after: [
        `انظروا إلى هذه القائمة بفكرة بسيطة: **عند أي حلقة تصير الشاشة سوداء؟** في نظام مبني جيداً، عند ثلاث على الأكثر: الشاشة والمشغّل والكهرباء. أما الخادم والشبكة، فيجب أن يتعطلا من دون أن يعلم المارّ. شاشة الواجهة هي في النهاية شيء متصل، وتنطبق عليها دروس [مشروع إنترنت الأشياء](${L.iot}).`,
      ] },
      { heading: 'شهر من الحوادث، وأربعة ضمانات', body: [
        `مثال مركّب: 24 شاشة، في ثمانية أماكن، خلال شهر. ستة عشر حادثاً في قائمة ثابتة. أربعة انقطاعات للشبكة، وثلاثة انقطاعات للكهرباء، ومشغّلان متجمدان، وملفان غائبان أو لا يُقرآن، وعرضان منتهيان ما زالا على الشاشة، وساعة خاطئة، وتلفاز فُصل باليد، ولوحة مكسورة.`,
        `وفي مواجهة ذلك أربعة ضمانات. الرسائل محفوظة في المكان، داخل المشغّل. وتعود الشاشة إلى العمل وحدها بعد الانقطاع، في الموضع الصحيح وفي الساعة الصحيحة. ولكل رسالة تاريخ نهاية. والشاشة التي لم ترسل خبراً منذ 15 دقيقة يُبلَّغ عنها شخص له اسم. **اختاروها. كل مربع من الكتان حادث.**`,
      ], visual: 'incidents', after: [
        `بلا أي ضمان، يرى الجمهور الحوادث الـ16 كلها. مع النسخة في المكان، 10. ومعها الاستئناف التلقائي، 6. ومعهما تاريخ النهاية، 4. ومع الأربعة يبقى 2: التلفاز المفصول باليد واللوحة المكسورة. التنبيه يخبر شخصاً، لكن لا برنامج يعيد القابس إلى مكانه.`,
        `وأحد انقطاعات الكهرباء الثلاثة أمكر من غيره: تعود الكهرباء ولا يعود الإنترنت. هذا يحتاج إلى ضمانين معاً، الاستئناف والنسخة في المكان. وواحد منهما وحده لا ينفع.`,
        `هذه أرقامنا، لا أرقامكم. **امسكوا هذه القائمة شهراً كاملاً مع شاشاتكم.** يكفي دفتر: المكان، والساعة، وما كان الجمهور يراه، وكم دام. في آخر الشهر ستعرفون أي ضمان تطلبونه أولاً، ويكون لديكم أساس لاختيار شركة. ولمتابعة هذه الحوادث بعد ذلك، انظروا [برنامج التذاكر](${L.tickets}).`,
      ] },
      { heading: 'إبقاء الرسائل قريبة من الشاشة', body: [
        `المشغّل الذي يجلب كل صورة من الإنترنت لحظة عرضها يعيش على وقت مستعار. الترتيب السليم هو العكس: ننزّل أولاً، ونتحقق من أن الملف كامل، ثم نعرض.`,
      ], list: [
        `**النسخة في المكان.** برنامج الأسبوع كله داخل المشغّل. تنقطع الشبكة يوم الاثنين، وتواصل الواجهة حتى الأحد.`,
        `**تبقى النسخة القديمة ما دامت الجديدة غير كاملة.** فيلم نزل نصفه لا يحل محل شيء.`,
        `**في الليل.** تصل الملفات الكبيرة حين يكون المحل مغلقاً ولا أحد يدفع بجهاز الدفع.`,
        `**مرة واحدة لكل مكان.** خذوا فيلماً حجمه 30 ميغابايت وشاشاتنا الـ24: إن نزّلته كل واحدة، 24 × 30 = 720 ميغابايت. وإن استقبله جهاز واحد في كل مكان ثم وزّعه، 8 × 30 = 240 ميغابايت.`,
        `**صيغة مجهّزة للشاشة.** لا فائدة من إرسال فيلم ضخم إلى لوحة من 500 نقطة. يجهّز الخادم نسخة لكل نوع من الشاشات، مرة واحدة.`,
      ], after: [
        `ويجب أن تكون للشاشة أيضاً رسالة احتياطية، صحيحة في كل الظروف: اسمكم، وهاتفكم، ولا شيء ينتهي. لا تكاد تظهر أبداً. ويوم يغيب كل شيء، تكون هناك. والتقنيات هي نفسها في [تطبيق يعمل بلا اتصال](${L.horsligne}) وفي [الشبكة الضعيفة](${L.lente}).`,
      ] },
      { heading: 'ساعة صحيحة، وباب مغلق، وعودة حقيقية', body: [
        `أربعة تفاصيل تُكتشف متأخرة إن لم يجرّبها أحد.`,
      ], list: [
        `**الساعة.** البرنامج كله يتوقف على الوقت. المشغّل الذي يظن نفسه في 1 يناير 1970 بعد انقطاع لا يعرض شيئاً، أو يعرض الشتاء في الصيف. يجب أن يضبط ساعته فور عودة الشبكة، وأن يحفظ الوقت من دونها إن أمكن، وأن يبلّغ عن أي فارق.`,
        `**وضع الكشك.** لا يفتح الجهاز إلا تطبيقاً واحداً، تطبيقكم. لا شريط قوائم، ولا إشعار، ولا تحديث يطلب الإذن في الواجهة. يوثّق Android [وضعاً مقفلاً للأجهزة المخصصة](${L.kiosque}) يخفي الإشعارات ويمنع فتح تطبيق غير مسموح به.`,
        `**العودة بعد الانقطاع.** ليس المهم أن «يضيء الجهاز» فقط. يفتح التطبيق وحده، ويجد الساعة، ويعرض الرسالة الصحيحة، بلا جهاز تحكم. وعلى التلفاز أيضاً أن يشتغل، وعلى المدخل الصحيح.`,
        `**إعادة التشغيل المقصودة.** مرة كل ليلة، حين لا ينظر أحد، لتجنب تعب الأسابيع بلا توقف.`,
      ], after: [
        `التجربة ملموسة. أطفئوا الوصلة. انتظروا دقيقة. أشعلوها، واكتفوا بالنظر. **إن اضطر أحد إلى لمس زر، فالعمل لم ينته.**`,
      ] },
      { heading: '«متصلة» ليست جواباً', body: [
        `تُظهر لوحة القيادة 24 نقطة خضراء. وفي واجهة باتنة، الشاشة سوداء منذ الأمس. والأمران صحيحان: التطبيق يعمل، والمشغّل يكلم الخادم، والكابل المؤدي إلى التلفاز مفصول.`,
        `**لا تسألوا «هل هي متصلة؟». اسألوا «ماذا تعرض؟».**`,
      ], list: [
        `**لقطة للصورة التي أُنتجت فعلاً،** كل بضع دقائق، إلى جانب الصورة المقررة. يظهر فوراً خط ناقص، أو سعر مقطوع، أو شاشة متجمدة.`,
        `**وقت آخر خبر،** بكلمات واضحة: «قبل دقيقتين»، «أمس عند 18:04». النقطة الملونة لا عمر لها.`,
        `**ما لا تراه اللقطة:** اللوحة المكسورة، والتلفاز المطفأ، والكابل المنزوع. تستطيع بعض الشاشات أن تقول إن كانت مضاءة. وللبقية، يمرّ شخص أمامها ويلتقط صورة، مرة في الأسبوع.`,
        `**تنبيه له اسم.** «الشاشة 14 لا تجيب» مرسلة إلى قائمة لا تنادي أحداً. أما إن أُرسلت إلى الشخص المناوب، مع المكان وهاتف المحل، فتناديه.`,
      ], after: [
        `ولا تنبيه إلا إن كان يطلب فعلاً. شاشة مطفأة عند 23:00 لأن المحل مغلق ليست حادثاً. ولاختيار الأرقام التي تستحق لوحة، انظروا [لوحة القيادة في الزمن الحقيقي](${L.tableau}).`,
      ] },
      { heading: 'من له حق الكتابة في واجهتكم', body: [
        `المقر يريد صورة نظيفة في كل مكان. ومحل بجاية يعرف أنه يغلق اليوم عند الظهر. كلاهما على حق. وعلى الأداة أن تعطي كل واحد مكانه.`,
      ], list: [
        `**المقر** يمسك الحلقة الأساسية والحملات والألوان.`,
        `**المكان** له موضع خاص به، واحد فقط، مع نموذج يملؤه: عنوان قصير، وساعة، وجملة. لا يستطيع أن يغيّر الخط، ولا أن يحرّك الشعار، ولا أن يكتب سطراً خامساً. **لا أحد يفسد تصميماً لا يستطيع أن يلمسه.**`,
        `**المورّد** يودع صورة لمدة معيّنة، ولا يرى شيئاً آخر.`,
        `**شخص يوافق** قبل النشر. يرى الصورة بحجمها الحقيقي، ومعها تواريخها. وللطوارئ قاعدة أخرى أقصر.`,
        `**الخانة تعدّ الكلمات.** بعد ثماني كلمات في الواجهة، تنبّه. قاعدتكم أنتم، تُطبَّق بلا اجتماع.`,
        `**السجل** يحفظ من نشر أو عدّل أو سحب، ومتى.`,
      ], after: [
        `قواعد الأدوار هذه هي نفسها في أدواتكم الأخرى: [الصلاحيات والسجل](${L.roles}). ابدؤوا بثلاثة أدوار. وأضيفوا رابعاً حين يعاني أحد فعلاً من غيابه.`,
      ] },
      { heading: 'السعر على الشاشة، والسعر عند الكونتوار', body: [
        `تدخل زبونة من أجل منتج رأته في الواجهة. وعند الصندوق، ثمنه مختلف. لم يكذب أحد: غيّر شخص السعر في الصندوق، والصورة رُسمت الشهر الماضي. **السعر المنقول باليد إلى صورة سعر سيخطئ يوماً.**`,
        `والحل ألا ننقله. تترك الصورة مكاناً فارغاً، وتجلب الشاشة القيمة من حيث تعيش.`,
      ], list: [
        `**السعر والمخزون** يأتيان من نظام ERP أو من الصندوق. تغيّر السعر، تغيّرت الشاشة. نفد المنتج، سُحبت الرسالة، وحدها.`,
        `**الطبق النافد** يختفي من القائمة حين يسجّله المطبخ.`,
        `**الحافلة القادمة، والمحاضرة القادمة، وقاعة الدرس** تأتي من الجدول. وللمعارض والمؤتمرات، انظروا أيضاً [تسيير الفعاليات](${L.evenement}).`,
        `**أرقام الإنتاج** في الورشة: القطع المنجزة، والقطع المقررة، والأيام بلا حادث. ولا ترتيب للأشخاص.`,
        `**الطقس والساعة:** لا ينفعان إلا إن غيّرا ما سيفعله القارئ.`,
      ], after: [
        `قاعدة واحدة تحمي كل ذلك: **إن لم يعد المصدر يجيب، فلا تعرض الشاشة قيمة قديمة كأنها جديدة.** تسحب السعر، أو تنتقل إلى الرسالة التالية. ولربط برنامج لم يحسب لذلك حساباً: [ربط برنامج موجود](${L.integrer}). ولفتح بياناتكم كما يجب: [واجهة برمجية لشركائكم](${L.api}).`,
      ] },
      { heading: 'الرسالة التي تتقدم على كل الرسائل', body: [
        `تسرب في الورشة. مدرسة تغلق مبكراً. سحب منتج. في دقيقة واحدة، يجب أن تقول الشاشات كلها الشيء نفسه.`,
      ], list: [
        `**شخصان أو ثلاثة لهم هذا الحق،** بأسمائهم، ومعهم من ينوب عنهم. لا «فريق الاتصال».`,
        `**جمل جاهزة،** قصيرة، بلغاتكم، روجعت في يوم هادئ. نختار واحدة، ونضيف مكاناً وساعة، ونرسل.`,
        `**تأكيد مزدوج:** «24 شاشة، 8 أماكن، حتى 18:00. إرسال؟»`,
        `**نهاية،** دائماً. وزر لسحب كل شيء، ظاهر مثل زر الإرسال.`,
        `**تقرير صادق:** 22 شاشة عرضتها، وشاشتان لم تجيبا، وهذان اسماهما، فاتصلوا.`,
      ], after: [
        `**الشاشة ليست جهاز سلامة.** لا تحل محل إنذار، ولا تعليمات إخلاء، ولا مكالمة. إنها تضيف صوتاً. جرّبوها في يوم هادئ، برسالة تقول «هذه تجربة».`,
      ] },
      { heading: 'تأجير الوقت على لوحة LED', body: [
        `منتجكم هنا ليس صورة، بل ثانية. الشاشات الإعلانية في الجزائر، كما في غيرها، تبيع ثواني داخل حلقة، والثانية نفسها لا تُباع مرتين.`,
        `لنحسب، بفرضيات مكتوبة. حلقة من 80 ثانية، وعشرة مواضع من 8 ثوانٍ. في الساعة 3600 ÷ 80 = 45 عرضاً لكل موضع. ولوحة تضيء 16 ساعة تعطي 45 × 16 = 720 عرضاً في اليوم لكل موضع. هذا ما تبيعونه: **720 عرضاً، لا «حضوراً»**. وإن أدخلتم إعلاناً حادي عشر على سبيل المجاملة، صارت الحلقة 88 ثانية، وخسر المعلنون العشرة الآخرون عروضاً من دون أن يعلموا.`,
      ], list: [
        `**الحجز** يخص موضعاً ولوحة ومدة. عقدان على الموضع نفسه في اليوم نفسه: ترفض الأداة، وتذكر اسم الأول.`,
        `**تُراقَب الصورة قبل البث:** الحجم الصحيح، والمدة الصحيحة، وشخص يوافق عليها، وتاريخ نهاية.`,
        `**سجل البث** يدوّن ما عُرض، وأين، وفي أي ثانية، مع لقطات. يكتبه المشغّل، ولا يُستنتج من البرنامج المقرر.`,
        `**تُذكر الفراغات.** لوحة مطفأة ساعتين: يبيّن التقرير ذلك، ويقترح صاحب اللوحة عروضاً إضافية. التقرير الذي لا فراغ فيه أبداً ينتهي بألا يصدّقه أحد.`,
        `**تقرير لكل معلن:** العروض المقررة، والعروض المنجزة، ولقطات مؤرخة. ولا يرى كل معلن إلا حملاته.`,
      ], after: [
        `وليتحدث التقرير عن عروض، لا عن «مشاهدات». كم شخصاً نظر، هذا ما لا يعرفه المشغّل.`,
      ] },
      { heading: 'شاشة ننظر إليها من دون أن تؤذينا', body: [
        `تخاطب الواجهة الجميع: كبار السن، والأطفال، ومن يرى بصعوبة، ومن يمرضه الوميض.`,
      ], list: [
        `**لا وميض.** تطلب قواعد النفاذ إلى الويب ألا يومض شيء [أكثر من ثلاث مرات في الثانية](${L.flash})، إلا تحت عتبة محددة. أما للواجهة، فنصيحتنا أبسط: لا شيء يومض. الرسالة الهادئة تُقرأ أفضل.`,
        `**تباين.** تطلب القواعد نفسها نسبة لا تقل عن [4.5 إلى 1 للنص، و3 إلى 1 للنص الكبير](${L.contraste}). كُتبت للويب. فاعتبروها حداً أدنى: في الخارج، تحت الشمس، يلزم أكثر.`,
        `**الصوت مقطوع.** هذا هو الأصل، دائماً. شاشة تتكلم طوال اليوم تتعب العاملين قبل غيرهم. ومعلومة لا تُعطى إلا بالصوت تفوت من لا يسمع.`,
        `**الارتفاع.** قائمة فوق رأس من يخدم الزبائن، وتعليمات في مستوى العين، ومن كرسي متحرك أيضاً.`,
        `**المعلومة موجودة في مكان آخر أيضاً.** على ورقة، أو على موقع، أو عند شخص. شاشة فاتتنا لا ينبغي أن تكون أبداً المصدر الوحيد لموعد أو تعليمات.`,
      ], after: [
        `ولا تتركوا شيئاً للون وحده. يتشابه الأحمر والأخضر عند بعض الناس. أضيفوا كلمة: «مفتوح»، «مغلق».`,
      ] },
      { heading: 'الشاشة في الشارع باب عام', body: [
        `أسوأ صورة ممكنة في واجهتكم ليست الشاشة السوداء. إنها الصورة التي لم تختاروها. مشغّل موصول بشبكة المحل، بكلمة مرور المصنع، باب مفتوح على الرصيف، وخلفه صندوقكم.`,
      ], list: [
        `**غيّروا كلمة المرور الأصلية،** يوم التركيب. كلمة مرور مختلفة لكل جهاز.`,
        `**شبكة منفصلة.** لا ينبغي للشاشات أن ترى الحواسيب، ولا الصندوق من باب أولى.`,
        `**الجهاز يتصل بالخادم، لا العكس أبداً.** لا باب مفتوح للداخلين.`,
        `**برامج وتحديثات موقّعة.** يرفض المشغّل ما لا يأتي منكم، حتى إن وجد أحدهم الطريق.`,
        `**المقابس ومنفذ USB بعيدة عن الأيدي.** مفتاح يدسّه غريب يجب ألا يشغّل شيئاً.`,
        `**سجل لمن نشر،** وتحقق مزدوج عند دخول من ينشرون في كل مكان.`,
        `**زر لقطع شاشة ضائعة أو مسروقة،** ومحو ما فيها.`,
      ], after: [
        `واسألوا أيضاً أين تعيش صوركم وحساباتكم، ومن يصل إليها: [الاستضافة في الجزائر أو في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'هل ينظر أحد؟', body: [
        `سؤال جيد. بلا كاميرا لا أحد يعرف ذلك بدقة، ويجب أن نقولها. لكن يمكن أن نتعلم أشياء مفيدة.`,
      ], list: [
        `**رمز يُمسح بالهاتف،** مختلف لكل شاشة ولكل أسبوع. يعدّ من تحركوا، لا من رأوا. ولا ينفع إلا حيث يتوقف الناس: لا أحد يمسح رمزاً وهو يقود.`,
        `**مبيعات مقارَنة.** المنتج نفسه، في الأسبوع نفسه، في ثلاثة محلات فيها الرسالة وثلاثة ليست فيها. تُختار عشوائياً، لا «الجيدة في جهة». وفرق أسبوع واحد مجرد إشارة. أعيدوا التجربة بعد تبديل المجموعتين.`,
        `**سؤال عند الكونتوار:** «كيف علمتم بالأمر؟» خانة واحدة، وثلاثة أجوبة. أسبوعين، لا طوال السنة.`,
        `**شخص على الرصيف، ساعة واحدة، ودفتر.** كم يمرّون، وكم يديرون رؤوسهم، وكم يتوقفون. هذا أكثر القياسات فائدة، ولا يحتاج إلا إلى كرسي.`,
      ], after: [
        `**ما لا يمكن ادعاؤه:** «40000 شخص رأوا رسالتكم»، لأن 40000 يمرّون في الشارع. أو «الشاشة رفعت المبيعات»، حين كان هناك أيضاً تخفيض وبداية الشهر. أما كاميرا تعدّ الوجوه فأمر آخر، وله قواعد: اسألوا قبلها، لا بعدها.`,
      ] },
      { heading: 'ما يستطيعه الذكاء الاصطناعي قبل أن يوافق الشخص', body: [
        `يجيد الاختصار والمراجعة والمراقبة. ولا يعرف إن كان الفرن معطلاً هذا المساء.`,
      ], list: [
        `**الاختصار.** من 26 كلمة إلى أربع، بثلاثة اقتراحات، ثم يختار شخص. وعليه أن يحفظ الساعة واليوم كما هما. تحققوا منهما دائماً.`,
        `**الترجمة،** ليراجعها شخص يتكلم اللغة. لا مباشرة إلى الشاشة أبداً.`,
        `**المراقبة قبل الإرسال:** ينقص تاريخ نهاية، أو النص أطول من اللازم لهذه الشاشة، أو سعر الصورة لا يطابق سعر الصندوق.`,
        `**النظر في اللقطات:** شاشة سوداء، أو صورة متجمدة منذ ساعتين، أو رسالة من النظام في الوسط. هو يبلّغ، والشخص يقرر.`,
        `**اقتراح برنامج** انطلاقاً من قواعدكم، نصححه قبل أن نقبله.`,
      ], after: [
        `**ما لا نعطيه إياه:** زر «النشر في كل مكان»، والرسالة العاجلة، وتحليل وجوه المارّة. وإن أردتم أن تعهدوا بجزء من هذا العمل إلى وكيل، فاكتبوا أولاً بطاقة منصبه: [إنشاء وكيل ذكاء اصطناعي](${L.agent}). وما نبنيه في هذا المجال موصوف في [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'كلمات مصلحة الإعلام الآلي، ومع كل كلمة نصيحة', body: [
        `لمن طُلب منه «نظام للشاشات» على عجل، بين بابين.`,
      ], list: [
        `**نظام المشغّل: Android أو Linux أو Windows.** الثلاثة تعمل. اختاروا ما تعرفون كيف تحدّثونه وتقفلونه عن بعد، وستعرفون ذلك بعد خمس سنوات أيضاً.`,
        `**صفحة ويب في متصفح بوضع الكشك.** مرنة، سهلة التغيير. احذروا فخين. تمنع المتصفحات عموماً [فيديو يبدأ وحده مع صوت](${L.autoplay}): جهّزوه صامتاً. وصفحة الويب بلا شبكة صفحة خطأ، إلا إن أُعدّت لذلك.`,
        `**التخزين المحلي.** يتيح [service worker](${L.sw}) لصفحة أن تجيب من ملفات محفوظة على الجهاز حين تغيب الشبكة. وللأفلام الكبيرة، يتحكم تطبيق مثبّت في القرص أكثر.`,
        `**السؤال أو الإصغاء.** يمكن للمشغّل أن يسأل «هل من جديد؟» كل دقيقة: بسيط ومتين وكافٍ لواجهة. أو أن يبقي اتصالاً مفتوحاً، ببروتوكول MQTT مثلاً، للرسائل العاجلة.`,
        `**نبض القلب.** «أنا هنا، أعرض كذا، وبقي لي 2 غيغابايت.» في [معيار MQTT](${L.mqtt})، يغلق الخادم اتصالاً بقي صامتاً مرة ونصف المدة المتفق عليها، ويمكنه عندئذ أن ينشر رسالة تركها الجهاز مسبقاً. وهي بداية جيدة لتنبيه الـ15 دقيقة.`,
        `**ترميز الفيديو.** فيلم يعمل على حاسوبكم قد يتقطع على علبة صغيرة. حددوا صيغة وحجماً ومعدل بيانات لكل نوع من المشغّلات، وحوّلوا على الخادم.`,
        `**الوقت.** يُضبط عبر الشبكة (NTP)، بمنطقة زمنية مكتوبة، وتواريخ محفوظة بلا لبس.`,
        `**قائمة عرض موقّعة ومرقّمة.** يعرف المشغّل أي نسخة يعرض، ويعرف الخادم من تأخر.`,
      ], after: [
        `لا كلمة من هذه الكلمات نادرة. العمل الصعب في مكان آخر: الملف التالف، والقرص الممتلئ، والساعة الخاطئة، ومساء الثلاثاء الذي يأتي فيه كل ذلك معاً.`,
      ] },
      { heading: 'تريدون بيع الشاشات بالاشتراك', body: [
        `إذن زبائنكم ليسوا شاشات، بل مؤسسات يجب ألا يرى بعضها بعضاً أبداً. إعلان المقهى A في واجهة المقهى B: تكفي مرة واحدة لتخسروا الاثنين.`,
      ], list: [
        `**زبائن معزولون بعضهم عن بعض،** منذ اليوم الأول: الحسابات والصور والشاشات والسجلات. والطريقة في [بناء SaaS](${L.multi}).`,
        `**شاشة تُضاف في دقيقتين من دونكم:** تعرض رمزاً، يكتبه الزبون، فتتصل.`,
        `**عدّ حسب الشاشة** للفوترة، مع كتابة ما تعنونه بكلمة «نشطة» بوضوح.`,
        `**عدة مشغّلات مقبولة،** لكن قائمة قصيرة مجرَّبة. «يعمل على كل شيء» وعد ستدفعون ثمنه في الإصلاح.`,
        `**نماذج حسب المهنة:** مطعم، صيدلية، قاعة رياضة. هذا ما يشتريه زبونكم: ألا يبدأ من صفحة بيضاء.`,
        `**نهاية لائقة للاشتراك.** ماذا تعرض الشاشة في اليوم التالي؟ لا رسالة محرجة في الواجهة. ويأخذ الزبون صوره معه.`,
      ], after: [
        `ابدؤوا بثلاثة زبائن من المهنة نفسها، في المدينة نفسها، تستطيعون زيارتهم. انظروا ماذا ينشرون في الأسبوع الرابع. فإن لم يعودوا ينشرون شيئاً، فليست وظيفة هي ما ينقص.`,
      ] },
      { heading: 'متى لا ينبغي بناء شيء', body: [
        `منتجات الشاشات الموجودة تؤدي الحالة الشائعة جيداً جداً: صور، وأفلام، وفترات، وبضع شاشات. في هذه الحالات، خذوا واحداً منها.`,
      ], list: [
        `**بضع شاشات، ورسائل لا علاقة لها ببياناتكم.** منتج موجود، بعد تجربة الكابل المفصول.`,
        `**مكان واحد وشخص واحد.** مفتاح USB وتذكير في الهاتف. حقاً.`,
        `**لا أحد ليكتب.** لن يجد أي برنامج ماذا يقول بدلاً منكم. سمّوا الشخص أولاً، وأعطوه ساعة في الأسبوع.`,
        `**معرض من ثلاثة أيام.** حاسوب محمول وعرض يتكرر.`,
        `**الرغبة في شاشة كبيرة جداً.** ألصقوا أولاً ملصقاً ورقياً في المكان نفسه مدة أسبوعين. إن لم يقرأه أحد، فلن تغيّر الشاشة شيئاً.`,
      ], after: [
        `**ابنوا حين تتوقف الشاشة عليكم أنتم:** أسعار من صندوقكم، وسجل بث لمعلنيكم، وصلاحيات لكل مكان، وشاشات ورشة مرتبطة بالإنتاج. أو حين تكون الشاشات هي المنتج الذي تبيعونه.`,
      ] },
      { heading: 'نأخذ، أو نربط، أو نبني', body: [
        `ثلاث طرق. انظروا جيداً إلى الثانية قبل القفز إلى الثالثة.`,
      ], list: [
        `**أخذ منتج موجود.** ما يجب التحقق منه: العرض بلا شبكة، والعربية على الجهاز نفسه، وتاريخ النهاية، والصلاحيات حسب المكان، وتصدير السجل، وما تعرضه الشاشات إن توقفتم.`,
        `**الربط.** يحتفظ المنتج الموجود بالشاشات، ويرسل إليه جسر صغير ما يأتي من عندكم: الأسعار، والقائمة، والجدول. ولا تبنون إلا الجزء الذي لا يوجد في أي مكان.`,
        `**بناء برنامج شاشات العرض** على مقاسكم، حين تكون القواعد قواعدكم أو حين تعيدون بيعه.`,
      ], after: [
        `وفي الحالات الثلاث، احتفظوا بصوركم ونصوصكم ورزنامتكم بصيغة تستطيعون أخذها معكم. الشاشة تُستبدل. أما سنة من البرامج فأقل سهولة.`,
      ] },
      { heading: 'تسع غرز، ومع كل غرزة دليل', body: [
        `لا نتقدم إلا إن كان الدليل هنا، أمامكم. لا على شريحة عرض.`,
      ], preOrdered: [
        `**شاشة حقيقية واحدة، في مكان حقيقي واحد.** الدليل: تُقطع الشبكة أمامكم، ثم الكهرباء، ثم تُعاد، فترجع الرسالة الصحيحة من دون أن يلمس أحد شيئاً.`,
        `**الثواني والكلمات.** الدليل: شخص لا يعرف المشروع يقف على الرصيف ويعيد الرسالة.`,
        `**الرزنامة.** الدليل: نسأل ماذا ستعرض الشاشة يوم الخميس عند 18:00، والجواب صورة. نضبط الساعة على الخميس، فإذا هي نفسها.`,
        `**ثلاثة أماكن وثلاثة أشخاص.** الدليل: ينشر كل واحد رسالته المحلية حسب النموذج، بلا مساعدة، ولا يستطيع أحد أن يفسد صفحة غيره.`,
        `**المراقبة.** الدليل: نفصل كابلاً، فيصل التنبيه الصحيح إلى الشخص الصحيح قبل 15 دقيقة.`,
        `**الربط بالصندوق.** الدليل: يتغير سعر عند الكونتوار فيتغير في الواجهة. نقطع الربط، فتسحب الشاشة السعر بدل أن تكذب.`,
        `**العاجل.** الدليل: رسالة تجربة في كل مكان، وتقرير دقيق، ثم يعود كل شيء كما كان، وحده.`,
        `**السجل.** الدليل: يدوّن شخص باليد ما يُعرض خلال ساعة، فيقول السجل الشيء نفسه.`,
        `**بقية الشاشات،** بمجموعات صغيرة، وقائمة الحوادث نفسها كما في الشهر الأول. الدليل: أنها تقصر.`,
      ], after: [
        `الغرزة الأولى تقرر كل شيء. الشركة التي تنجح فيها أمامكم فهمت العمل. والشركة التي تقترح البدء بصفحة تسجيل الدخول، أقل.`,
      ] },
      { heading: 'الصفحة التي ترسلونها إلى أي شركة', body: [
        `صفحة واحدة، هي نفسها للجميع. اكتبوها وقوفاً، أمام إحدى شاشاتكم.`,
      ], preOrdered: [
        `**من يمرّ، وكم ثانية.** مقيسة لا متخيَّلة.`,
        `**ماذا يجب أن يفعل هذا الشخص** بعد القراءة.`,
        `**الأماكن والشاشات:** كم عددها، وأين، وفي الداخل أم في الشارع، أفقية أم عمودية.`,
        `**ما هو موجود:** أجهزة تلفاز وعلب ولوحات، بطُرُزها.`,
        `**ثلاث رسائل حقيقية،** في أربع كلمات، بلغاتكم.`,
        `**الرزنامة:** الفترات، والأيام الخاصة، ومن يحدد النهاية.`,
        `**من يكتب، ومن يوافق، ومن يصلح.** ثلاثة أسماء.`,
        `**البيانات التي يجب ربطها:** الصندوق، ونظام ERP، والجدول، والشخص الذي يعرفها.`,
        `**الشبكة في كل مكان،** وما يحدث حين تنقطع.`,
        `**العاجل:** من له الحق، وثلاثة أمثلة.`,
        `**الدليل المطلوب:** لمعلن، أو للإدارة، أو لا لأحد.`,
        `**قائمة حوادث الشهر،** إن كنتم قد أمسكتموها.`,
        `**ما لا تريدونه:** صوت، أو كاميرا، أو نص لا يتوقف عن الجريان.`,
        `**الشاشة الأولى،** تلك التي سيُجرَّب فيها كل شيء.`,
      ], after: [
        `ولتحويلها إلى وثيقة يمكن تسعيرها ومقارنتها، انظروا [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لبرنامج الشاشات الإعلانية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها ببساطة: **لم نتحقق أيُّ هذه الشركات سبق لها أن بنت برنامج شاشات.** اسألوها. وهذه قوائم مع مصادرها، لتعرفوا إلى من تكتبون.`,
      ], list: [
        `**برنامج مرتبط بصندوقكم أو بنظام ERP:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**منتج ستبيعونه بالاشتراك:** [تطوير برمجيات SaaS](${L.saasList}).`,
        `**تطبيق للمشغّل أو لمن ينشرون:** [شركات تطوير تطبيقات الهاتف](${L.mobileList}).`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها للجميع، ومنهم شركتنا. اطرحوها أمام شاشة مضاءة.`,
      ], ordered: [
        `**«افصلوا الشبكة. ماذا يرى المارّ بعد ساعة؟ وغداً؟»**`,
        `**«اقطعوا الكهرباء ثم أعيدوها. من يجب أن يلمس ماذا؟»** الجواب الصحيح: لا أحد، ولا شيء.`,
        `**«ماذا ستعرض الشاشة 14 يوم الخميس عند 18:00؟»** عدّوا الثواني قبل الجواب.`,
        `**«انشروا رسالة بلا تاريخ نهاية.»** الجواب الجيد يرفض.`,
        `**«كيف ستعرفون أن الشاشة سوداء، إن كان المشغّل يقول إنه متصل؟»**`,
        `**«أرونا هذه الجملة بالعربية، على الجهاز نفسه.»**`,
        `**«سنتوقف. ماذا يبقى عندنا: الصور، والرزنامة، والسجل، والشيفرة؟»**`,
      ] },
      { heading: 'Symloop: أرونا رصيفكم', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرمجيات SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون أو في أوروبا. وهي لا تبيع أجهزة التلفاز ولا لوحات LED ولا تركّبها: إنها تكتب البرنامج الذي يقول لها ماذا تعرض.`,
        `وطريقة عملها أربع غرز.`,
      ], list: [
        `**نطاق مكتوب قبل البداية:** الشاشات، والقواعد، والصلاحيات، والروابط، وما يحدث حين تنكسر كل حلقة من السلسلة.`,
        `**عرض كل أسبوعين.** احضروا إليه مع شخص من أحد المحلات وبرسائل حقيقية.`,
        `**الشيفرة والحسابات باسم الزبون.** وإن أردتم قاعدة أخرى، عن السجل أو الصور مثلاً، فاطلبوا كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته في مصدره.`,
      ], after: [
        `انظروا [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتبوا إلينا](${L.contact}). يكفي شيئان: صورة ملتقطة من حيث يقف جمهوركم، والرسالة التي تريدون أن تتركوها له، في أربع كلمات. وإن كان مفتاح USB يؤدي الغرض، فاحتفظوا بمفتاح USB.`,
      ] },
      { heading: 'ما يُسأل قبل أن نضيء الشاشة', faq: [
        { q: 'هل يوجد برنامج شاشات إعلانية مجاني لتلفاز واحد؟', a: `نعم، وقد يكفي مفتاح USB: يعرض التلفاز مجلد صور في حلقة. ولتغيير الصور عن بعد، جرّبوا أداة مجانية موجودة، وانظروا إلى حدودها: عدد الشاشات، وشعار مضاف، والعرض بلا شبكة. أما برنامج خاص بكم فله ما يبرره مع عدة أماكن، أو عدة أشخاص، أو رابط بأسعاركم.` },
        { q: 'كيف أحوّل تلفازاً عادياً إلى شاشة إعلانية، خطوة خطوة؟', a: `اكتبوا ثلاث رسائل من أربع كلمات. جهّزوا الصور بحجم الشاشة. صِلوا مشغّلاً صغيراً، أو استعملوا تطبيق التلفاز إن كان له تطبيق. اضبطوا فتح العرض تلقائياً عند التشغيل. عطّلوا وضع السكون والإشعارات والتحديثات الظاهرة. أعطوا كل رسالة نهاية. ثم اقطعوا الشبكة، واقطعوا الكهرباء، وأعيدوها، واخرجوا لتنظروا من الرصيف. وتحققوا في دليل الاستعمال كم ساعة في اليوم يمكن أن يبقى هذا التلفاز مضاءً.` },
        { q: 'لوحة LED أم تلفاز: كيف نختار؟', a: `قيسوا أولاً مسافة القارئ والضوء. من قريب، في الداخل، يُظهر التلفاز تفاصيل أكثر. ومن بعيد، وبحجم كبير، في وضح النهار، يكون للوحة LED ما يبررها. مع تباعد 10 مم، تذوب النقاط عند نحو 34.4 م، وفي عرض 3 أمتار 300 نقطة: تكفي لبضع كلمات، لا لصورة كثيرة التفاصيل. جرّبوا في المكان نفسه قبل التوقيع.` },
        { q: 'هل تعمل الشاشات بلا إنترنت؟', a: `نعم، إن كانت الرسائل محفوظة في المشغّل مع رزنامتها، وكان الجهاز يحفظ الوقت. عندئذ لا تنفع الشبكة إلا لاستقبال الجديد وإرسال الأخبار. وتُجرى التجربة أمامكم: نفصل الكابل، ونعود في اليوم التالي. أما الأسعار المرتبطة بالصندوق فلا تعود تتحدّث، وعلى الشاشة عندئذ أن تسحبها.` },
        { q: 'كيف نضع قائمة مطعم على شاشة؟', a: `أطباق قليلة في كل شاشة، مع اسم وسعر، وحجم حروف جُرّب من مكان الطابور. افصلوا القوائم حسب الفترة، مع حلقة أساسية بينها. اربطوا الأسعار والأطباق النافدة بالصندوق، حتى لا يُنقل شيء باليد. وتجنبوا القائمة المتحركة: من يبحث عن سعر لا ينبغي أن ينتظر عودته. أما أخذ الطلبات فموضوع آخر.` },
        { q: 'ما فائدة الشاشات في المؤسسة أو الورشة؟', a: `إعلام من ليس لهم بريد إلكتروني ولا حاسوب: التعليمات، والمواقيت، وقائمة المطعم الداخلي، وإنتاج اليوم، وأخبار الفريق. ضعوا الشاشة حيث يتوقف الناس أصلاً، لا في رواق يسرعون فيه. وأعطوها شخصاً مسؤولاً في كل مصلحة. واحتفظوا بالمعلومة المهمة على ورق أو عند المشرفين: لا ينبغي أن يقول أحد «لم تكن إلا على الشاشة».` },
        { q: 'هل يمكن عرض العربية والفرنسية والأمازيغية معاً؟', a: `نعم. بالتناوب تطول الحلقة: ثلاث رسائل بلغتين تعطي ست صور، ويرى 25 مارّاً من 100 صورة معيّنة كاملة، بدل 50. وجنباً إلى جنب، يلزم أن تكون الرسائل قصيرة جداً. وتحققوا على الجهاز نفسه من أن الحروف العربية متصلة، وأن ترتيب الصفحة ينقلب، وأن الخط يحتوي على التيفيناغ.` },
        { q: 'هل يمكن عرض فيديوهات من الويب أو قناة تلفزيونية أو موسيقى أمام الجمهور؟', a: `أن يكون الأمر ممكناً تقنياً لا يعني أن لكم الحق فيه. اقرؤوا شروط الخدمة: شروط YouTube مثلاً تنص على [استعمال شخصي غير تجاري](${L.youtube}). ولقناة أو فيلم أو موسيقى في مكان عام، اسألوا محامياً أو محامية. والأبسط أن تعرضوا صوراً أنجزتموها، أو لديكم إذن مكتوب بها.` },
        { q: 'هل يلزم ترخيص لشاشة تُرى من الشارع؟', a: `اسألوا الإدارة المختصة قبل شراء اللوحة، واسألوا محامياً أو محامية عن عقود المعلنين. هذه الصفحة لا تلخّص أي قاعدة. والجواب نفسه للإعلانات، ولكاميرا تقيس الجمهور. ومن جهة البرنامج، احسبوا حساب ما سيُطلب منكم احترامه: ساعات إطفاء، وإضاءة تنخفض، وسجل بما عُرض.` },
        { q: 'كيف نثبت لمعلن أن إعلانه قد بُثّ؟', a: `بسجل يكتبه المشغّل لحظة العرض: اللوحة، والصورة، والبداية، والنهاية، ولقطات مؤرخة. يقارن التقرير العروض المقررة بالعروض المنجزة، ويبيّن الانقطاعات. ويتحدث عن عروض، لا عن أشخاص. تحققوا منه مرة باليد، مدة ساعة، والساعة في المعصم، قبل إرساله إلى أي كان.` },
        { q: 'ماذا يستطيع الذكاء الاصطناعي أن يفعل في الشاشات الإعلانية؟', a: `يختصر نصاً، ويقترح ترجمة للمراجعة، ويتحقق من وجود تاريخ نهاية، ويكتشف شاشة سوداء أو متجمدة في لقطة، ويقترح برنامجاً. ويوافق شخص على ذلك. ولا ينبغي له أن ينشر وحده، ولا أن يرسل رسالة عاجلة، ولا أن يخترع سعراً أو موعداً. وتحليل وجوه المارّة يحتاج إلى جواب قانوني قبل أي جواب تقني.` },
        { q: 'على ماذا تتوقف ميزانية برنامج الشاشات الإعلانية؟', a: `على عدد أنواع المشغّلات التي يجب دعمها، لا على عدد الشاشات وحده. ثم على الربط بالصندوق أو نظام ERP، والصلاحيات حسب المكان، وإثبات البث، والعمل بلا شبكة، واللغات، والمراقبة. أما العتاد وتركيبه فأمر منفصل. لا أحد يستطيع أن يقولها بجدية من دون نطاق مكتوب. اطلبوه، ولتكن شاشة حقيقية أولى هي الخطوة الأولى.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'الرسالة الثانية عشرة تدفع ثمنها الرسائل الإحدى عشرة الأخرى.' },
      { after: 10, text: 'لكل رسالة بداية ونهاية.' },
      { after: 16, text: 'لا تسألوا هل هي متصلة. اسألوا ماذا تعرض.' },
    ],
    cta: { eyebrow: 'شاشاتكم، وأماكنكم، والمارّة أمامكم', title: 'ماذا تعرض واجهتكم الآن؟', body: 'اخرجوا، وقفوا مكان من يمرّ، والتقطوا صورة، وأرسلوها مع رسالتكم في أربع كلمات. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البداية، وعرض كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.file, kind: 'الانتظار', name: 'الطابور والنداء إلى الشبّاك' },
      { href: L.borne, kind: 'المطعم', name: 'جهاز الطلب الذاتي وشاشة المطبخ' },
      { href: L.tableau, kind: 'الأرقام', name: 'لوحة القيادة في الزمن الحقيقي' },
      { href: L.horsligne, kind: 'بلا اتصال', name: 'العمل حين تنقطع الشبكة' },
      { href: L.iot, kind: 'الأشياء المتصلة', name: 'اختيار شركة لإنترنت الأشياء' },
      { href: L.multi, kind: 'SaaS', name: 'عزل زبائن البرنامج الواحد' },
    ] },
  },
};

const KEYWORDS = "logiciel affichage dynamique, affichage dynamique, affichage dynamique Algérie, affichage dynamique entreprise, affichage dynamique restaurant, affichage dynamique vitrine, affichage dynamique TV, application affichage dynamique, logiciel écran LED, panneau LED, écran publicitaire Algérie, menu sur écran restaurant, digital signage software, digital signage software Algeria, menu board, LED screen software, LED panel software, digital signage app, برنامج الشاشات الإعلانية, برنامج شاشات العرض, الشاشات الإعلانية في الجزائر, شاشات LED, لوحات LED, قائمة مطعم على شاشة";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
