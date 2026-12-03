import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu.mjs';

const SLUG = 'refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu';
const FIGURES = ['lundi', 'tri', 'chaine', 'panneau', 'matin', 'semaines'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  contact: '/contact/',
  top: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  cahier: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  changer: '/blog/comment-changer-d-hebergeur-de-site-internet-en-algerie-2027-sans-coupure-site-mails-dns-bascule-retour-arriere-transfert-du-nom-de-domaine/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  pirate: '/blog/site-web-pirate-que-faire-entreprise-algerie-2027-premiere-heure-site-redirige-avertissement-google-nettoyer-ou-reconstruire-sauvegarde-saine/',
  panne: '/blog/site-internet-ne-fonctionne-plus-que-faire-entreprise-algerie-2027-site-inaccessible-message-d-erreur-nom-de-domaine-certificat-hebergement/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  catalogue: '/blog/comment-creer-un-catalogue-en-ligne-en-algerie-2027-catalogue-pdf-jamais-a-jour-fiches-produits-prix-par-client-demande-de-devis-sans-boutique/',
  ecommerce: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
  siteia: '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/',
};
// official documentation read on 3 December 2026
const X = {
  move: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  redir: 'https://developers.google.com/search/docs/crawling-indexing/301-redirects',
  noindex: 'https://developers.google.com/search/docs/crawling-indexing/block-indexing',
  langs: 'https://developers.google.com/search/docs/specialty/international/localized-versions',
  http: 'https://developers.google.com/search/docs/crawling-indexing/http-network-errors',
  vitals: 'https://web.dev/articles/vitals',
};

const CONTENT = {
  fr: {
    kind: 'Site web · Refonte · Algérie · 2027', title: 'Refonte site web en Algérie (2027) : refaire son site sans disparaître de Google',
    dek: 'Refonte site web : un déménagement, avec une adresse à faire suivre. L’inventaire des anciennes adresses, le tri page par page, la carte des redirections, le contenu, le matin de la mise en ligne et les huit semaines qui suivent, avec un cahier des charges de refonte rempli.',
    publishedAt: 'Décembre 2026', readTime: '17 min de lecture', author: 'Symloop', about: ['Refonte site web', 'Refonte de site', 'Refonte site web SEO', 'Cahier des charges refonte site internet', 'Redirections permanentes', 'Algérie 2027'],
    intro: [
      `**Refonte site web : ce n’est pas un changement de décor, c’est un déménagement. Ce qui fait perdre des clients, ce n’est pas la nouvelle maison, c’est le courrier que personne n’a fait suivre.** Une refonte réussie tient en une feuille : chaque ancienne adresse, et la page où elle mène désormais.`,
      `Cette page s’adresse au gérant dont le site est vieux, pénible sur téléphone, lent ou bloqué dans un outil que plus personne ne maîtrise, et qui ramène pourtant encore quelques demandes par Google. Elle ne promet aucune position : personne ne peut le faire. Elle montre ce qui dépend de vous. L’entreprise qui sert d’exemple, un fabricant de portes industrielles de Rouiba, ses adresses et ses nombres sont **un exemple construit**. Les règles attribuées à Google viennent de sa documentation, relue le 3 décembre 2026 et liée à chaque fois.`,
    ],
    sections: [
      { heading: 'Le lundi d’après : le site est beau, le téléphone se tait', body: [
        `Le nouveau site est sorti jeudi soir. Au bureau, tout le monde l’a trouvé beau. Le dimanche, deux appels. Le lundi, un seul. Le mercredi, le commercial demande si la ligne est coupée. Elle ne l’est pas.`,
      ], visual: 'lundi', after: [
        `Le catalogue PDF envoyé il y a deux ans à un chef de chantier porte une adresse. Le camion de livraison en porte une autre, sous forme de QR code. Google en montre une troisième. Toutes menaient à des pages de l’ancien site. Le nouveau a des adresses plus propres, donc différentes, et les anciennes répondent 404.`,
        `**Ce que Google fait de ces 404 est écrit :** une adresse déjà connue qui se met à répondre par une erreur de la famille 4xx, sauf 429, [est retirée de son index](${X.http}). Il n’y a pas de punition. Il y a une porte fermée, et Google finit par effacer la porte de sa liste.`,
        `**Le geste à faire aujourd’hui,** même si la refonte est dans six mois : ouvrez votre dernier devis envoyé, votre carte de visite, votre page Facebook et l’arrière d’un de vos camions. Notez les adresses qui y figurent. Ce sont les quatre premières lignes de votre inventaire.`,
      ] },
      { heading: 'Refonte, relooking ou réparation : quatre symptômes, quatre remèdes', body: [
        `« Il faut refaire le site » désigne quatre maladies différentes. Toutes ne demandent pas une refonte.`,
      ], list: [
        `**« Il est moche. »** Couleurs datées, logo flou, mais les textes sont justes et les demandes arrivent. C’est un **relooking** : on change l’habillage, on garde les adresses et les mots. Le risque est petit, parce que rien ne déménage.`,
        `**« Il est lent et pénible sur téléphone. »** Mesurez avant de décider. Les repères publiés sur [web.dev](${X.vitals}) sont : l’élément principal affiché en 2,5 secondes au plus (LCP), une réponse au toucher en 200 millisecondes au plus (INP), un décalage de mise en page de 0,1 au plus (CLS), pour les trois quarts des ouvertures de page, téléphone et ordinateur comptés à part. Si trois images et un module en sont la cause, c’est une **réparation**.`,
        `**« On ne peut plus rien modifier. »** L’outil n’est plus mis à jour, celui qui savait est parti, changer un numéro prend une semaine. C’est une **refonte**.`,
        `**« Il ne dit plus ce que nous faisons. »** Vous fabriquez, le site dit que vous importez. Deux métiers sur trois n’y sont pas. C’est une **refonte du contenu**, qui commence sur une feuille et pas dans une maquette.`,
      ], after: [
        `**Quand ne pas refaire son site.** Vous avez la meilleure saison de l’année devant vous. Vous ne savez pas qui détient le nom de domaine : [reprenez d’abord la main](${L.domaine}). Le site est piraté ou hors ligne : soignez l’urgence, voir [site piraté](${L.pirate}) et [site qui ne fonctionne plus](${L.panne}). Le site va bien, mais personne ne répond aux demandes : une refonte n’y changera rien. Et si le problème est qu’il ne ramène rien, commencez par [comprendre pourquoi](${L.vitrine}).`,
      ] },
      { heading: 'Un seul déménagement à la fois', body: [
        `La tentation est de tout faire ensemble : nouvelle image, nouvel outil, nouvel hébergeur, nouveau nom de domaine, et l’arabe en plus. Le jour où quelque chose baisse, personne ne sait pourquoi.`,
        `**Google conseille de [changer une chose à la fois](${X.move}) :** par exemple le domaine d’abord, la mise en page ensuite. La même page suggère de choisir un moment de faible trafic. Pour une entreprise, cela donne un ordre simple.`,
      ], preOrdered: [
        `**L’hébergement, seul,** quand il faut le changer. Mêmes pages, mêmes adresses, autre serveur : c’est l’objet du [changement d’hébergeur](${L.changer}).`,
        `**La refonte,** sur le même domaine, en gardant toutes les adresses qui peuvent l’être.`,
        `**La langue ajoutée,** une fois la première version stable : les textes arabes ont besoin de temps, pas d’une date de lancement.`,
        `**Le nom de domaine en dernier,** et seulement s’il le faut vraiment. C’est le seul cas où l’on se sert de l’outil « Changement d’adresse » de Search Console ; il ne sert pas pour une refonte qui reste sur le même domaine.`,
      ], after: [
        `**Si vous devez tout faire en une fois,** par exemple parce que l’ancien outil s’arrête, gardez au moins les mots. Un texte repris tel quel dans une nouvelle page laisse une seule inconnue : l’adresse.`,
      ] },
      { heading: 'L’inventaire que personne ne fait', body: [
        `On demande « combien de pages a le site ? ». On répond « une dizaine ». Il y en a vingt-quatre qui servent à quelqu’un, et l’on ne voit que celles du menu. L’inventaire se fait en une demi-journée, dans un tableur, une adresse par ligne.`,
      ], list: [
        `**L’ancien plan du site** et le menu : ce que le site dit de lui-même.`,
        `**Search Console :** les pages qui reçoivent des clics de Google, et le rapport des liens qui pointent vers vous.`,
        `**La mesure d’audience et les journaux du serveur :** toute adresse ouverte au moins une fois sur une période qui couvre votre saison.`,
        `**La liste de l’outil d’administration :** il connaît des pages oubliées, des brouillons publiés, des doublons.`,
        `**Les fichiers :** catalogues PDF, fiches techniques, photos. Google demande de penser aussi aux images et aux téléchargements, qui [peuvent déjà recevoir des visites](${X.move}).`,
        `**Le papier et la tôle :** QR codes, brochures, cartes, enseignes, factures, cartons d’emballage.`,
        `**Les liens que vous avez posés :** Facebook, Instagram, fiches de cartographie, annuaires, signatures de courriel, annonces en cours, message d’accueil WhatsApp.`,
        `**Les adresses d’il y a longtemps :** si le site a déjà été refait, les redirections d’alors existent peut-être encore. Demandez le fichier.`,
      ], after: [
        `**Cinq colonnes suffisent :** l’ancienne adresse, d’où l’on y vient, les demandes connues sur six mois, la décision, la nouvelle adresse. Les deux dernières restent vides pour l’instant.`,
        `**La question à poser au prestataire :** « montrez-moi l’inventaire d’un projet terminé, noms masqués ». Celui qui en a un sait de quoi vous parlez.`,
      ] },
      { heading: 'Trier chaque page : garder, rediriger, fusionner, retirer', body: [
        `Chaque ligne reçoit une décision, prise par quelqu’un qui connaît le métier et pas seulement la technique. **Choisissez une situation : l’enveloppe tombe dans son bac, et la ligne de la carte s’écrit.**`,
      ], visual: 'tri', after: [
        `**Garder.** La plus belle redirection est celle dont on n’a pas besoin. Une adresse un peu laide qui ramène des demandes peut rester comme elle est.`,
        `**Rediriger.** Vers la page qui répond à la même question. Google [déconseille d’envoyer beaucoup d’anciennes adresses vers une seule page sans rapport](${X.move}), comme l’accueil : cela désoriente le visiteur et peut être traité comme une fausse page d’erreur, ce que sa documentation appelle soft 404.`,
        `**Fusionner.** Trois pages pauvres sur le même sujet deviennent une bonne page. Là, plusieurs adresses vers une seule est normal, puisque le contenu y est vraiment.`,
        `**Retirer.** Le service n’existe plus et rien ne s’en approche : une réponse 404 ou 410 est honnête. Google [traite de la même façon toutes les erreurs 4xx sauf 429](${X.http}) ; le 410 dit surtout à votre équipe que c’était voulu.`,
        `**Le faux ami :** une page « oups, introuvable » qui répond 200, le code du succès, ou une page vide. Search Console la signale comme soft 404. Demandez que la page d’erreur réponde 404, et qu’elle soit utile : téléphone, WhatsApp, les trois services principaux.`,
      ] },
      { heading: 'La carte des adresses : une ligne, un départ, une arrivée', body: [
        `Les deux colonnes vides se remplissent. Le résultat est la pièce la plus précieuse de la refonte, bien avant la maquette. Voici six lignes de l’exemple.`,
      ], list: [
        `**/porte-sectionnelle.html** reste **/porte-sectionnelle.html** : elle ramène des demandes.`,
        `**/porte-garage-alger.html** mène à **/porte-sectionnelle.html** : contenu fusionné.`,
        `**/produit.php?id=14** mène à **/portes-rapides/** : le modèle remplaçant.`,
        `**/catalogue-2021.pdf** mène à **/catalogue/** : la version à jour, voir [le catalogue en ligne](${L.catalogue}).`,
        `**/promo-camion** mène à **/devis/** : l’adresse peinte sur les camions.`,
        `**/location-nacelle.html** répond **410** : service arrêté.`,
      ], after: [
        `**Permanente, et côté serveur.** Google recommande des [redirections permanentes côté serveur](${X.move}), de type 301 ou 308. La différence avec une redirection temporaire (302, 307) compte : pour une permanente, Google [montre la nouvelle page dans ses résultats ; pour une temporaire, il garde l’ancienne](${X.redir}). Une refonte posée en 302 par habitude envoie le mauvais message.`,
        `**Combien de temps ?** Le plus longtemps possible, [en général au moins un an](${X.move}), et sans limite du point de vue de vos visiteurs. Le camion, lui, roulera cinq ans.`,
        `**Où les écrire ?** Dans la configuration du serveur ou dans l’outil de gestion, pas dans la mémoire du développeur. La carte fait partie de la livraison, dans un fichier à votre nom.`,
      ] },
      { heading: 'Une adresse, un arrêt : les chaînes de redirections', body: [
        `La refonte de 2021 avait ses redirections. Celle de 2027 en ajoute. Puis vient le passage à https, puis le www, puis la langue. Le visiteur traverse tout cela avant de lire une ligne. **Faites glisser : chaque arrêt pose un tampon.**`,
      ], visual: 'chaine', after: [
        `**Le chiffre de Google.** Googlebot suit jusqu’à dix arrêts, mais le conseil est d’[aller directement à la destination finale](${X.move}). Si c’est impossible, pas plus de trois de préférence, et moins de cinq. La même page rappelle que les chaînes ajoutent de l’attente, et que tous les navigateurs ne les supportent pas quand elles sont longues.`,
        `**Comment on les évite.** On reprend les anciennes règles, on remplace chaque arrivée intermédiaire par l’arrivée finale, et l’on essaie trois adresses de chaque génération. Une heure de travail, souvent oubliée parce que les vieilles règles « marchent encore ».`,
        `**Et les liens à l’intérieur du site** pointent droit vers les nouvelles adresses. Un menu qui passe par ses propres redirections fait payer l’attente à chaque clic.`,
      ] },
      { heading: 'Refonte site web et SEO : ce qui doit survivre au déménagement', body: [
        `Une page ne se résume pas à son adresse. Voici ce que l’on emballe avec soin, parce que c’est ce qui travaillait déjà.`,
      ], list: [
        `**Les titres et les textes qui ramènent des demandes.** Copiez-les avant tout. Une page de 600 mots qui répond à une question, remplacée par une grande photo et un slogan, n’est plus la même page.`,
        `**Les formulaires, et l’endroit où ils arrivent.** Un [formulaire](${L.formulaire}) qui part vers l’adresse d’un employé parti est une perte silencieuse. Un destinataire, une copie, un accusé de réception.`,
        `**Le téléphone et WhatsApp,** cliquables, avec le même numéro que sur vos fiches.`,
        `**Les langues reliées entre elles.** Les balises hreflang indiquent à Google les [variantes d’une page](${X.langs}) ; chaque version se cite elle-même et cite les autres, avec des adresses complètes, et si deux pages ne se citent pas mutuellement, la balise est ignorée. Après une refonte, elles doivent porter les nouvelles adresses.`,
        `**L’adresse canonique et le plan du site.** Chaque nouvelle page se désigne elle-même ; le plan ne contient que les nouvelles adresses, sans erreur ni redirection.`,
        `**Les données structurées** déjà en place : entreprise, adresse, produits, questions. On les reprend et on les vérifie.`,
        `**La mesure et la preuve de propriété.** Le code de mesure sur toutes les pages, et la validation Search Console, souvent un fichier ou une balise de l’ancien site que l’on jette avec lui.`,
        `**La vitesse.** Les trois repères de [web.dev](${X.vitals}) s’écrivent dans la commande et se contrôlent avant la mise en ligne, sur un téléphone ordinaire.`,
      ], after: [
        `**Moderniser un site internet, c’est donc d’abord savoir ce que l’on garde.** La nouveauté se voit le premier jour. Ce qui a survécu se voit la huitième semaine.`,
      ] },
      { heading: 'Le contenu : ce qui prend le plus longtemps, et que personne ne planifie', body: [
        `Le développement finit, et le site attend. Il attend la photo de l’atelier, la traduction de deux pages, la description que seul le directeur technique peut écrire. Le contenu est la longue route : il se planifie comme un chantier.`,
      ], list: [
        `**Qui écrit ?** Une personne par page, avec une date. Le meilleur texte technique vient d’une conversation d’une demi-heure enregistrée avec l’accord de celui qui sait, puis mise en ordre.`,
        `**Qui photographie ?** Une journée, une liste de vues : l’atelier, l’équipe qui accepte, trois chantiers avec l’accord des clients, les produits sur fond clair. Les images de banque se remarquent.`,
        `**Qui traduit ?** L’arabe s’écrit pour un lecteur arabe, avec les mots du métier en Algérie. Les termes techniques restent parfois en français entre parenthèses, parce que c’est ainsi qu’on les cherche.`,
        `**Qui relit ?** Une seule personne a le dernier mot par langue. Trois relecteurs font trois semaines.`,
        `**Que fait-on de ce qui manque ?** Une page sans texte n’est pas mise en ligne avec « bientôt disponible ». Elle attend, et son ancienne adresse reste servie.`,
      ], after: [
        `**Dans l’exemple construit :** douze pages, deux langues, cinq semaines de contenu pour quatre semaines de développement. Le contenu a commencé deux semaines avant la maquette, et c’est lui qui a fixé la date.`,
      ] },
      { heading: 'La répétition : une adresse d’essai fermée aux moteurs', body: [
        `On n’emménage pas pour la première fois le jour du déménagement. Le nouveau site vit d’abord sur une adresse d’essai, complète, avec sa carte de redirections. Encore faut-il qu’elle ne se retrouve pas dans Google à côté de l’ancien.`,
        `**Le mot de passe est le plus sûr.** Une adresse qui demande un accès répond par une erreur 4xx, et Google [n’indexe pas ces adresses](${X.http}). **Le noindex fonctionne aussi, à une condition :** la page ne doit pas être bloquée par robots.txt, sinon Google [ne peut pas voir la consigne](${X.noindex}) et l’adresse peut quand même apparaître. Beaucoup mettent les deux, en croyant fermer à double tour. **Cochez ce qui est prêt : les boîtes s’ouvrent, les lampes s’allument.**`,
      ], visual: 'panneau', after: [
        `**L’oubli classique.** Le noindex de l’adresse d’essai part en production avec le reste. Quand Googlebot relit la page et voit la consigne, il [la retire entièrement de ses résultats](${X.noindex}), quels que soient les liens qui y mènent. Google recommande de [préparer, avant le départ, la liste des pages dont il faudra enlever le noindex, et le robots.txt définitif](${X.move}).`,
        `**Ce que l’on répète :** la carte entière passée par un petit programme qui vérifie que chaque ancienne adresse arrive en un seul arrêt ; un formulaire par langue ; le site en arabe sur un téléphone ; l’impression d’une fiche ; la page d’erreur.`,
      ] },
      { heading: 'Le matin de la mise en ligne, heure par heure', body: [
        `Un jour calme, tôt, avec toute l’équipe joignable. Jamais un jeudi après-midi : on ne découvre pas une panne un vendredi.`,
      ], visual: 'matin', after: [
        `**Le retour arrière n’est pas un échec, c’est une sortie de secours.** Il se prépare : l’ancien site reste prêt et intact jusqu’au soir, et deux personnes savent l’activer. On écrit avant de commencer ce qui le déclenche, par exemple deux contrôles rouges à midi.`,
        `**Pas de page « en travaux » qui répond 200 toute la matinée.** Si une coupure est inévitable, gardez-la courte : les erreurs du serveur, celles qui commencent par 5, [ralentissent le passage de Google et, si elles durent, finissent par faire sortir les pages](${X.http}).`,
        `**Dès le matin, on corrige ce que l’on possède :** liens internes, Facebook, LinkedIn, fiches de cartographie, annonces. Google demande de le faire [juste après le départ](${X.move}), avec le dépôt du nouveau plan du site dans Search Console.`,
        `**Prévenez les trois personnes qui répondent au téléphone.** Ce sont elles qui entendront la première phrase utile : « votre lien ne marche plus ».`,
      ] },
      { heading: 'Les huit semaines d’après : le remous et la fuite', body: [
        `Google prévient que la visibilité [peut varier pendant le déplacement](${X.move}), et qu’un site petit ou moyen peut demander quelques semaines avant que la plupart des pages aient suivi. Une baisse n’est donc pas un drame, et elle n’est pas toujours normale. Tout est dans la forme de la courbe. **Choisissez une histoire.**`,
      ], visual: 'semaines', after: [
        `**Le relevé du lundi, dix minutes, cinq lignes :** clics venus de Google, pages indexées des deux plans du site, nouvelles 404 triées par passages, demandes reçues par formulaire, téléphone et WhatsApp, vitesse des trois pages principales.`,
        `**C’est un remous quand** la courbe descend puis remonte, que les anciennes adresses se vident pendant que les nouvelles se remplissent, et que les demandes continuent.`,
        `**C’est une alarme quand** les demandes tombent à zéro alors que les visites tiennent, quand la descente continue après la quatrième semaine (repère construit), quand une page qui ramenait des clients répond 404, ou quand l’inspection d’une page dans Search Console montre un noindex.`,
        `**Ce qu’il ne faut pas faire pendant huit semaines :** changer encore les adresses, réécrire les titres chaque lundi, refaire le menu. On corrige les erreurs, on laisse le reste se poser.`,
      ] },
      { heading: 'Refonte site WordPress, refonte site e-commerce, site en plusieurs langues', body: [
        `Les règles sont les mêmes. Trois cas ont leurs pièges propres.`,
      ], list: [
        `**Refonte de site WordPress.** Regardez la forme des liens permanents avant d’installer quoi que ce soit : la conserver évite la moitié de la carte. Inventoriez aussi les pages que l’outil fabrique tout seul, catégories, étiquettes, auteurs, fichiers joints. Comptez les extensions, et demandez pour chacune qui la met à jour. Enfin, cherchez la case qui demande aux moteurs de ne pas venir : elle est souvent restée cochée depuis l’essai.`,
        `**Refonte de site e-commerce.** Les fiches des produits en rupture ne sont pas des pages mortes : on les garde si le produit revient, on les redirige vers le remplaçant s’il ne revient pas. Les filtres créent des milliers d’adresses, qui ne vont pas toutes dans la carte. Exportez les clients, les commandes et l’historique avant le départ, et essayez une vraie commande jusqu’à la livraison. Le reste est dans [créer un site e-commerce](${L.ecommerce}).`,
        `**Site en français, arabe et anglais.** Une adresse par langue, reliées par hreflang, et le bouton de langue qui mène à la même page dans l’autre langue, pas à l’accueil. Google ne considère les versions comme des doublons [que si le contenu principal n’est pas traduit](${X.langs}) : une page « arabe » dont seul le menu est en arabe n’en est pas une.`,
        `**Site fabriqué dans un outil en ligne.** Vérifiez ce que l’on peut emporter avant de fermer le compte, voir [site avec IA ou outil gratuit](${L.siteia}).`,
      ] },
      { heading: 'Cahier des charges de refonte de site internet : une page, remplie', body: [
        `L’exemple complet d’un site neuf est dans [le cahier des charges rempli, page par page](${L.cahier}). Une refonte demande une page de plus, celle-ci. Recopiez-la et changez les mots.`,
      ], list: [
        `**Pourquoi.** « Le site ne s’ouvre pas bien sur téléphone, personne ne peut le modifier, il montre deux métiers sur cinq. Il ramène 28 demandes par semaine. » (exemple construit)`,
        `**Ce qui ne doit pas baisser.** Les demandes de devis pour portes sectionnelles et portes rapides.`,
        `**Ce qui ne change pas.** Le nom de domaine, les six adresses listées, les textes des quatre pages qui travaillent.`,
        `**L’annexe.** L’inventaire de 24 adresses, avec une décision par ligne. Arrivée en un seul arrêt, redirections permanentes côté serveur.`,
        `**Le contenu.** Douze pages : rédacteur, photographe, traducteur, relecteur et date pour chacune.`,
        `**Les contrôles avant mise en ligne.** Carte essayée en entier, noindex retiré, formulaire reçu dans les deux langues, hreflang réciproques, repères LCP, INP et CLS mesurés sur téléphone.`,
        `**Le jour.** Un dimanche de basse saison, 06:30, trois prénoms, une condition de retour arrière.`,
        `**L’après.** Huit relevés du lundi, 404 corrigées dans la semaine, carte et accès remis dans un fichier.`,
        `**La propriété.** Domaine, hébergement, code, comptes de mesure et Search Console au nom de l’entreprise.`,
      ], after: [
        `**Puis posez ces neuf questions à l’agence.** Les réponses se lisent mieux que les maquettes.`,
      ], ordered: [
        `Qui fait l’inventaire des adresses, et à partir de quelles sources ?`,
        `Quelles adresses nous conseillez-vous de ne pas changer ?`,
        `Où seront écrites les redirections, et comment les essayez-vous toutes ?`,
        `Que deviennent nos PDF, nos images et nos QR codes ?`,
        `Comment l’adresse d’essai est-elle fermée, et qui l’ouvre le jour venu ?`,
        `Qui vérifie que chaque formulaire arrive, dans chaque langue ?`,
        `Combien de temps l’ancien site reste-t-il prêt à revenir ?`,
        `À quel nom sont le domaine, le code, l’hébergement et les comptes ?`,
        `Que ferez-vous la troisième semaine, si les visites ont baissé ?`,
      ] },
      { heading: 'Les meilleures agences pour une refonte de site web en Algérie', body: [
        `**Cette page ne classe personne, et il n’existe pas de classement officiel.** Composez votre liste à partir de [la sélection sourcée d’agences de création de site web](${L.top}) et de [l’annuaire des agences web en Algérie](${L.agences}) ; côté serveurs, voir [les hébergeurs](${L.hebergeurs}). Une bonne équipe de refonte se reconnaît à ses premières questions.`,
      ], list: [
        `**Elle demande Search Console** avant de demander vos couleurs.`,
        `**Elle vous propose de garder** des pages et des adresses, ce qui réduit son travail.`,
        `**Elle parle du contenu dès le premier jour,** avec des prénoms et des dates.`,
        `**Elle refuse de promettre une position,** et accepte de promettre un inventaire.`,
        `**Elle écrit le retour arrière** dans son planning.`,
        `**Elle reste après,** au moins le temps de huit lundis.`,
      ] },
      { heading: 'Comment Symloop conduit une refonte', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des plateformes web, des [logiciels sur mesure](${L.soft}), des applications iOS et Android, des SaaS et des systèmes d’IA. Pour une refonte, le travail commence par vos anciennes adresses et non par une maquette.`,
      ], list: [
        `**Un périmètre écrit avant de commencer,** avec l’inventaire et la décision de chaque ligne.`,
        `**Une démo toutes les deux semaines,** sur l’adresse d’essai, que vous ouvrez sur votre téléphone.`,
        `**Le code et les comptes à votre nom,** pour que la prochaine équipe, même si ce n’est pas la nôtre, parte avec tout.`,
        `**Une note de 5,0 sur Clutch,** et une conversation franche quand une réparation suffit.`,
      ], after: [
        `Envoyez l’adresse de votre site et les trois pages qui vous ramènent des clients : [nous commençons par là](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Une refonte de site fait-elle perdre son référencement Google ?', a: 'Pas forcément, mais des variations sont normales pendant quelques semaines, selon la documentation de Google. Trois erreurs sont évitables : des anciennes adresses qui répondent 404, des textes utiles supprimés, un noindex oublié. Personne ne peut garantir une position.' },
        { q: 'Combien de temps garder les redirections après une refonte ?', a: 'Le plus longtemps possible, en général au moins un an selon Google. Pour vos visiteurs, gardez-les tant que l’adresse circule, par exemple sur un camion ou dans un PDF.' },
        { q: 'Faut-il une redirection 301 ou 302 ?', a: 'Pour une refonte, une redirection permanente côté serveur : 301 ou 308. Avec une redirection temporaire comme 302, Google continue de montrer l’ancienne page dans ses résultats.' },
        { q: 'Peut-on rediriger toutes les anciennes pages vers l’accueil ?', a: 'Google le déconseille : envoyer beaucoup d’adresses vers une page sans rapport désoriente les visiteurs et peut être traité comme une fausse page d’erreur (soft 404). Redirigez vers la page qui répond à la même question, ou laissez répondre 404 ou 410.' },
        { q: 'Refonte ou simple relooking : comment décider ?', a: 'Si les textes sont justes, les adresses bonnes et les demandes présentes, un relooking suffit. Une refonte se justifie quand personne ne peut plus modifier le site, quand il ne s’utilise pas sur téléphone malgré les réparations, ou quand il ne dit plus ce que vous faites.' },
        { q: 'Que mettre dans un cahier des charges de refonte de site internet ?', a: 'La raison, ce qui ne doit pas baisser, ce qui ne change pas, l’inventaire des anciennes adresses avec une décision chacune, qui fournit chaque contenu, les contrôles avant mise en ligne, le jour et la condition de retour arrière, le suivi de huit semaines et les comptes au nom de l’entreprise.' },
        { q: 'Comment faire une refonte de site WordPress sans casser les liens ?', a: 'Gardez la forme des liens permanents quand c’est possible, listez aussi catégories, étiquettes et fichiers, écrivez une redirection permanente pour chaque adresse qui change, et vérifiez le jour de la mise en ligne que la case qui écarte les moteurs est décochée.' },
        { q: 'Quand mettre en ligne le nouveau site ?', a: 'Un jour calme, en dehors de votre saison, tôt le matin, avec l’équipe joignable et l’ancien site prêt à revenir. Google suggère aussi de choisir un moment de faible trafic.' },
        { q: 'Que surveiller après une refonte de site web ?', a: 'Chaque lundi pendant huit semaines (repère construit) : clics venus de Google, pages indexées, nouvelles 404, demandes reçues et vitesse. Une baisse qui remonte est un remous ; une descente qui continue, ou des demandes à zéro, est une alarme.' },
        { q: 'Quelle agence choisir pour une refonte de site web en Algérie ?', a: 'Il n’existe pas de classement officiel. Choisissez l’équipe qui commence par vos anciennes adresses, parle du contenu et écrit le retour arrière. Symloop, à Alger et à Sétif, a livré plus de 100 projets, écrit le périmètre avant de commencer et laisse le code et les comptes au nom du client.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Personne n’a cassé le site. On a oublié de faire suivre le courrier.' },
      { after: 8, text: 'Le développement finit, et le site attend une photo.' },
    ],
    cta: { eyebrow: 'Votre refonte, adresse par adresse', title: 'Commençons par ce qui marche déjà', body: 'Envoyez-nous l’adresse de votre site, les trois pages qui vous ramènent des clients et ce qui vous gêne. C’est assez pour dire s’il faut une refonte, un relooking ou une réparation. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.cahier, kind: 'Document', name: 'Cahier des charges de site web, rempli' },
      { href: L.vitrine, kind: 'Comprendre', name: 'Un site qui ne ramène aucune demande' },
      { href: L.changer, kind: 'Bascule', name: 'Changer d’hébergeur sans coupure' },
      { href: L.domaine, kind: 'Propriété', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.formulaire, kind: 'Demandes', name: 'Un formulaire qui arrive quelque part' },
      { href: L.top, kind: 'Sélection', name: 'Agences de création de site web en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Regarder votre site ensemble' },
    ] },
  },
  en: {
    kind: 'Website · Redesign · Algeria · 2027', title: 'Website redesign in Algeria (2027): rebuilding your site without vanishing from Google',
    dek: 'Website redesign: a house move, with mail to forward. The inventory of old addresses, the page-by-page sorting, the redirect map, the content, launch morning and the eight weeks after, with a filled-in redesign brief.',
    publishedAt: 'December 2026', readTime: '17 min read', author: 'Symloop', about: ['Website redesign', 'Website redesign checklist', 'Website redesign SEO checklist', 'Redesign brief', 'Permanent redirects', 'Algeria 2027'],
    intro: [
      `**A website redesign is not a change of scenery, it is a house move. What loses customers is not the new house, it is the mail nobody forwarded.** A good redesign fits on one sheet: each old address, and the page it now leads to.`,
      `This page is for the manager whose site is old, painful on a phone, slow or stuck in a tool nobody masters any more, and which still brings a few requests through Google. It promises no position: nobody can. It shows what depends on you. The company used as an example, a maker of industrial doors in Rouiba, its addresses and its numbers are **a constructed example**. The rules attributed to Google come from its documentation, read again on 3 December 2026 and linked each time.`,
    ],
    sections: [
      { heading: 'The Monday after: a handsome site, a silent phone', body: [
        `The new site went out on Thursday evening. Everyone in the office found it handsome. On Sunday, two calls. On Monday, just one. On Wednesday the salesman asks whether the line is cut. It is not.`,
      ], visual: 'lundi', after: [
        `The PDF catalogue sent to a site manager two years ago carries an address. The delivery truck carries another, as a QR code. Google shows a third. All of them led to pages of the old site. The new one has cleaner addresses, therefore different ones, and the old ones answer 404.`,
        `**What Google does with those 404s is written down:** an address it already knew that starts answering with an error of the 4xx family, except 429, [is removed from its index](${X.http}). There is no punishment. There is a closed door, and Google ends up striking the door off its list.`,
        `**The thing to do today,** even if the redesign is six months away: open the last quote you sent, your business card, your Facebook page, and look at the back of one of your trucks. Write down the addresses you find there. Those are the first four lines of your inventory.`,
      ] },
      { heading: 'Redesign, restyling or repair: four symptoms, four remedies', body: [
        `“We need to redo the site” covers four different illnesses. Not all of them call for a redesign.`,
      ], list: [
        `**“It is ugly.”** Dated colours, a blurred logo, but the texts are right and requests come in. That is a **restyling**: change the clothes, keep the addresses and the words. The risk is small, because nothing moves house.`,
        `**“It is slow and painful on a phone.”** Measure before deciding. The reference points published on [web.dev](${X.vitals}) are: the main element shown within 2.5 seconds (LCP), a response to a tap in 200 milliseconds or less (INP), a layout shift of 0.1 or less (CLS), for three quarters of page loads, phones and desktops counted separately. If three images and one plug-in are the cause, it is a **repair**.`,
        `**“We can no longer change anything.”** The tool is no longer updated, the person who knew has left, changing a phone number takes a week. That is a **redesign**.`,
        `**“It no longer says what we do.”** You manufacture, the site says you import. Two trades out of three are missing. That is a **redesign of the content**, and it starts on a sheet of paper, not in a mock-up.`,
      ], after: [
        `**When not to redo your site.** Your best season of the year is just ahead. You do not know who holds the domain name: [take back control first](${L.domaine}). The site is hacked or offline: treat the emergency, see [hacked site](${L.pirate}) and [site that no longer works](${L.panne}). The site is fine but nobody answers the requests: a redesign will not change that. And if the trouble is that it brings nothing, start by [understanding why](${L.vitrine}).`,
      ] },
      { heading: 'One move at a time', body: [
        `The temptation is to do it all together: new look, new tool, new host, new domain name, and Arabic on top. The day something drops, nobody knows why.`,
        `**Google advises [changing one thing at a time](${X.move}):** for example the domain first, the layout afterwards. The same page suggests choosing a moment of low traffic. For a company, that gives a simple order.`,
      ], preOrdered: [
        `**Hosting, on its own,** when it has to change. Same pages, same addresses, another server: that is the subject of [changing host](${L.changer}).`,
        `**The redesign,** on the same domain, keeping every address that can be kept.`,
        `**The added language,** once the first version is stable: Arabic texts need time, not a launch date.`,
        `**The domain name last,** and only if it is truly necessary. It is the only case for the “Change of Address” tool in Search Console; it is of no use for a redesign that stays on the same domain.`,
      ], after: [
        `**If you must do everything at once,** for instance because the old tool is shutting down, at least keep the words. A text carried over as it is into a new page leaves a single unknown: the address.`,
      ] },
      { heading: 'The inventory nobody makes', body: [
        `“How many pages does the site have?” “About ten.” There are twenty-four that serve somebody, and people only see those in the menu. The inventory takes half a day, in a spreadsheet, one address per line.`,
      ], list: [
        `**The old sitemap** and the menu: what the site says about itself.`,
        `**Search Console:** the pages that receive clicks from Google, and the report of links pointing to you.`,
        `**Analytics and server logs:** any address opened at least once over a period that covers your season.`,
        `**The list in the admin tool:** it knows forgotten pages, published drafts and duplicates.`,
        `**Files:** PDF catalogues, data sheets, photos. Google asks you to think of images and downloads too, which [may already be getting visits](${X.move}).`,
        `**Paper and metal:** QR codes, brochures, cards, signs, invoices, packaging.`,
        `**The links you placed yourselves:** Facebook, Instagram, map listings, directories, email signatures, running ads, the WhatsApp greeting.`,
        `**Addresses from long ago:** if the site was already redone once, the redirects of that time may still exist. Ask for the file.`,
      ], after: [
        `**Five columns are enough:** the old address, where people come from, the requests known over six months, the decision, the new address. The last two stay empty for now.`,
        `**The question to ask the supplier:** “show me the inventory of a finished project, names hidden.” Whoever has one knows what you are talking about.`,
      ] },
      { heading: 'Sorting each page: keep, redirect, merge, retire', body: [
        `Each line receives a decision, taken by someone who knows the trade and not just the technique. **Choose a situation: the envelope falls into its tray and the line of the map writes itself.**`,
      ], visual: 'tri', after: [
        `**Keep.** The finest redirect is the one you do not need. A slightly ugly address that brings requests can stay as it is.`,
        `**Redirect.** To the page that answers the same question. Google [advises against sending many old addresses to one unrelated page](${X.move}), such as the home page: it confuses visitors and may be treated as a disguised error page, which its documentation calls a soft 404.`,
        `**Merge.** Three thin pages on the same subject become one good page. There, several addresses leading to one is normal, since the content really is there.`,
        `**Retire.** The service no longer exists and nothing comes close: a 404 or 410 answer is honest. Google [treats all 4xx errors except 429 the same way](${X.http}); the 410 mostly tells your own team that it was intended.`,
        `**The false friend:** an “oops, not found” page that answers 200, the code for success, or an empty page. Search Console reports it as a soft 404. Ask for the error page to answer 404, and to be useful: phone, WhatsApp, the three main services.`,
      ] },
      { heading: 'The address map: one line, one departure, one arrival', body: [
        `The two empty columns get filled. The result is the most precious piece of the redesign, well ahead of the mock-up. Here are six lines from the example.`,
      ], list: [
        `**/porte-sectionnelle.html** stays **/porte-sectionnelle.html**: it brings requests.`,
        `**/porte-garage-alger.html** leads to **/porte-sectionnelle.html**: merged content.`,
        `**/produit.php?id=14** leads to **/portes-rapides/**: the replacement model.`,
        `**/catalogue-2021.pdf** leads to **/catalogue/**: the current version, see [the online catalogue](${L.catalogue}).`,
        `**/promo-camion** leads to **/devis/**: the address painted on the trucks.`,
        `**/location-nacelle.html** answers **410**: service stopped.`,
      ], after: [
        `**Permanent, and on the server.** Google recommends [permanent server-side redirects](${X.move}), of the 301 or 308 type. The difference from a temporary redirect (302, 307) matters: for a permanent one, Google [shows the new page in its results; for a temporary one, it keeps the old one](${X.redir}). A redesign laid down with 302s out of habit sends the wrong message.`,
        `**For how long?** As long as possible, [generally at least one year](${X.move}), and with no end date from your visitors’ point of view. The truck will be on the road for five.`,
        `**Where are they written?** In the server configuration or in the management tool, not in the developer’s memory. The map is part of the delivery, in a file that belongs to you.`,
      ] },
      { heading: 'One address, one stop: chains of redirects', body: [
        `The 2021 redesign had its redirects. The 2027 one adds more. Then comes the switch to https, then the www, then the language. The visitor crosses all of it before reading a line. **Drag: each stop leaves a postmark.**`,
      ], visual: 'chaine', after: [
        `**Google’s figure.** Googlebot follows up to ten stops, but the advice is to [go straight to the final destination](${X.move}). If that is impossible, ideally no more than three, and fewer than five. The same page recalls that chains add waiting time, and that not every browser supports long ones.`,
        `**How to avoid them.** Take the old rules, replace each intermediate arrival with the final one, and try three addresses from each generation. An hour of work, often forgotten because the old rules “still work”.`,
        `**And the links inside the site** point straight to the new addresses. A menu that goes through its own redirects makes people wait at every click.`,
      ] },
      { heading: 'Website redesign SEO checklist: what must survive the move', body: [
        `A page is more than its address. Here is what gets packed with care, because it was already working.`,
      ], list: [
        `**The titles and texts that bring requests.** Copy them before anything else. A 600-word page that answers a question, replaced by a large photo and a slogan, is no longer the same page.`,
        `**The forms, and where they arrive.** A [form](${L.formulaire}) that goes to the address of someone who left is a silent loss. One recipient, one copy, one acknowledgement.`,
        `**Phone and WhatsApp,** clickable, with the same number as on your listings.`,
        `**The languages, linked to each other.** Hreflang tags tell Google about the [variants of a page](${X.langs}); each version lists itself and the others, with complete addresses, and if two pages do not point to each other the tag is ignored. After a redesign, they must carry the new addresses.`,
        `**The canonical address and the sitemap.** Each new page names itself; the sitemap holds only new addresses, with no errors and no redirects.`,
        `**The structured data** already in place: company, address, products, questions. Carry them over and check them.`,
        `**Measurement and proof of ownership.** The analytics code on every page, and the Search Console verification, often a file or a tag of the old site that gets thrown out with it.`,
        `**Speed.** The three reference points of [web.dev](${X.vitals}) are written into the order and checked before launch, on an ordinary phone.`,
      ], after: [
        `**Modernising a website therefore starts with knowing what you keep.** What is new shows on the first day. What survived shows in the eighth week.`,
      ] },
      { heading: 'Content: what takes longest, and what nobody plans', body: [
        `Development ends, and the site waits. It waits for the photo of the workshop, for the translation of two pages, for the description only the technical director can write. Content is the long road: plan it like a building site.`,
      ], list: [
        `**Who writes?** One person per page, with a date. The best technical text comes from a half-hour conversation, recorded with the agreement of the person who knows, then put in order.`,
        `**Who photographs?** One day, one list of shots: the workshop, the team members who agree, three sites with the customers’ agreement, the products on a plain background. Stock images are easy to spot.`,
        `**Who translates?** Arabic is written for an Arabic reader, with the words of the trade in Algeria. Technical terms sometimes stay in French between brackets, because that is how people look for them.`,
        `**Who proofreads?** One person has the last word per language. Three proofreaders make three weeks.`,
        `**What about what is missing?** A page with no text does not go live with “coming soon”. It waits, and its old address stays served.`,
      ], after: [
        `**In the constructed example:** twelve pages, two languages, five weeks of content for four weeks of development. Content began two weeks before the mock-up, and it set the date.`,
      ] },
      { heading: 'The rehearsal: a test address closed to search engines', body: [
        `Nobody should move in for the first time on moving day. The new site first lives on a test address, complete, with its redirect map. It still has to stay out of Google, next to the old one.`,
        `**A password is the safest.** An address that asks for access answers with a 4xx error, and Google [does not index those addresses](${X.http}). **Noindex works too, on one condition:** the page must not be blocked by robots.txt, otherwise Google [cannot see the instruction](${X.noindex}) and the address may still appear. Many sites use both, thinking they lock the door twice. **Tick what is ready: the boxes open, the lamps come on.**`,
      ], visual: 'panneau', after: [
        `**The classic slip.** The test address’s noindex goes into production with the rest. When Googlebot reads the page again and sees the instruction, it [drops the page entirely from its results](${X.noindex}), whatever links lead to it. Google recommends [preparing, before the move, the list of pages whose noindex will have to come off, and the final robots.txt](${X.move}).`,
        `**What gets rehearsed:** the whole map run through a small program that checks each old address arrives in a single stop; one form per language; the site in Arabic on a phone; printing a data sheet; the error page.`,
      ] },
      { heading: 'Launch morning, hour by hour', body: [
        `A quiet day, early, with the whole team within reach. Never a Thursday afternoon: in Algeria the weekend starts on Friday, and that is no day to discover a fault.`,
      ], visual: 'matin', after: [
        `**Going back is not a failure, it is a fire exit.** It is prepared: the old site stays ready and untouched until evening, and two people know how to bring it back. Write down beforehand what triggers it, for example two red checks at noon.`,
        `**No “under construction” page answering 200 all morning.** If an interruption cannot be avoided, keep it short: server errors, those starting with 5, [slow down Google’s visits and, if they last, end up taking pages out](${X.http}).`,
        `**From the first morning, correct what you own:** internal links, Facebook, LinkedIn, map listings, ads. Google asks for it [right after the move starts](${X.move}), along with submitting the new sitemap in Search Console.`,
        `**Warn the three people who answer the phone.** They will hear the first useful sentence: “your link does not work any more.”`,
      ] },
      { heading: 'The eight weeks after: ripple or leak', body: [
        `Google warns that visibility [may fluctuate during the move](${X.move}), and that a small or medium site can need a few weeks before most pages have followed. So a fall is not a disaster, and it is not always normal either. It is all in the shape of the curve. **Choose a story.**`,
      ], visual: 'semaines', after: [
        `**The Monday reading, ten minutes, five lines:** clicks from Google, indexed pages of both sitemaps, new 404s sorted by hits, requests received by form, phone and WhatsApp, speed of the three main pages.`,
        `**It is a ripple when** the curve goes down then up, the old addresses empty out while the new ones fill up, and requests keep coming.`,
        `**It is an alarm when** requests fall to zero while visits hold, when the descent goes on after the fourth week (constructed mark), when a page that brought customers answers 404, or when inspecting a page in Search Console shows a noindex.`,
        `**What not to do for eight weeks:** change the addresses again, rewrite titles every Monday, redo the menu. Fix the errors and let the rest settle.`,
      ] },
      { heading: 'WordPress redesign, online shop redesign, several languages', body: [
        `The rules are the same. Three cases have traps of their own.`,
      ], list: [
        `**WordPress redesign.** Look at the form of the permalinks before installing anything: keeping it saves half of the map. List, too, the pages the tool makes by itself, categories, tags, authors, attachments. Count the plug-ins, and ask who updates each of them. Finally, look for the box that asks search engines to stay away: it has often stayed ticked since the trial.`,
        `**Online shop redesign.** Pages of products out of stock are not dead pages: keep them if the product returns, redirect them to the replacement if it does not. Filters create thousands of addresses, which do not all belong in the map. Export customers, orders and history before the move, and try a real order through to delivery. The rest is in [building an online shop](${L.ecommerce}).`,
        `**A site in French, Arabic and English.** One address per language, linked by hreflang, and a language button that leads to the same page in the other language, not to the home page. Google only considers versions as duplicates [when the main content is left untranslated](${X.langs}): an “Arabic” page whose menu alone is in Arabic is not one.`,
        `**A site made in an online tool.** Check what you can take with you before closing the account, see [site with AI or a free tool](${L.siteia}).`,
      ] },
      { heading: 'The redesign brief: one page, filled in', body: [
        `The complete example for a new site is in [the filled-in website brief, page by page](${L.cahier}). A redesign needs one more page, this one. Copy it and change the words.`,
      ], list: [
        `**Why.** “The site opens badly on a phone, nobody can change it, it shows two trades out of five. It brings 28 requests a week.” (constructed example)`,
        `**What must not drop.** Quote requests for sectional doors and high-speed doors.`,
        `**What does not change.** The domain name, the six addresses listed, the texts of the four pages that work.`,
        `**The appendix.** The inventory of 24 addresses, with one decision per line. Arrival in a single stop, permanent server-side redirects.`,
        `**Content.** Twelve pages: writer, photographer, translator, proofreader and date for each.`,
        `**Checks before launch.** Map tried in full, noindex removed, form received in both languages, reciprocal hreflang, LCP, INP and CLS measured on a phone.`,
        `**The day.** A Sunday in the low season, 06:30, three first names, one condition for going back.`,
        `**Afterwards.** Eight Monday readings, 404s fixed within the week, map and access details handed over in a file.`,
        `**Ownership.** Domain, hosting, code, analytics and Search Console accounts in the company’s name.`,
      ], after: [
        `**Then put these nine questions to the agency.** The answers say more than the mock-ups.`,
      ], ordered: [
        `Who makes the inventory of addresses, and from which sources?`,
        `Which addresses do you advise us not to change?`,
        `Where will the redirects be written, and how do you try all of them?`,
        `What happens to our PDFs, our images and our QR codes?`,
        `How is the test address closed, and who opens the site on the day?`,
        `Who checks that each form arrives, in each language?`,
        `How long does the old site stay ready to come back?`,
        `In whose name are the domain, the code, the hosting and the accounts?`,
        `What will you do in the third week, if visits have dropped?`,
      ] },
      { heading: 'The best agencies for a website redesign in Algeria', body: [
        `**This page ranks nobody, and there is no official ranking.** Build your list from [the sourced selection of website agencies](${L.top}) and [the directory of web agencies in Algeria](${L.agences}); for servers, see [the hosting companies](${L.hebergeurs}). A good redesign team shows in its first questions.`,
      ], list: [
        `**It asks for Search Console** before asking for your colours.`,
        `**It suggests keeping** pages and addresses, which reduces its own work.`,
        `**It talks about content from day one,** with first names and dates.`,
        `**It refuses to promise a position,** and agrees to promise an inventory.`,
        `**It writes the way back** into its schedule.`,
        `**It stays afterwards,** for eight Mondays at least.`,
      ] },
      { heading: 'How Symloop runs a redesign', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds web platforms, [custom software](${L.soft}), iOS and Android apps, SaaS and AI systems. For a redesign, the work starts from your old addresses and not from a mock-up.`,
      ], list: [
        `**A written scope before starting,** with the inventory and the decision for each line.`,
        `**A demo every two weeks,** on the test address, opened on your own phone.`,
        `**Code and accounts in your name,** so that the next team, even if it is not ours, leaves with everything.`,
        `**A 5.0 rating on Clutch,** and a frank conversation when a repair is enough.`,
      ], after: [
        `Send us the address of your site and the three pages that bring you customers: [we start there](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Does a website redesign hurt SEO?', a: 'Not necessarily, but fluctuations are normal for a few weeks according to Google’s documentation. Three mistakes are avoidable: old addresses answering 404, useful texts deleted, a forgotten noindex. Nobody can guarantee a position.' },
        { q: 'How long should redirects stay after a redesign?', a: 'As long as possible, generally at least one year according to Google. For your visitors, keep them as long as the address is in circulation, for example on a truck or in a PDF.' },
        { q: 'Should I use a 301 or a 302 redirect?', a: 'For a redesign, a permanent server-side redirect: 301 or 308. With a temporary redirect such as 302, Google keeps showing the old page in its results.' },
        { q: 'Can I redirect every old page to the home page?', a: 'Google advises against it: sending many addresses to one unrelated page confuses visitors and may be treated as a disguised error page (soft 404). Redirect to the page that answers the same question, or let it answer 404 or 410.' },
        { q: 'Redesign or simple restyling: how do I decide?', a: 'If the texts are right, the addresses good and requests come in, a restyling is enough. A redesign is justified when nobody can change the site any more, when it cannot be used on a phone despite repairs, or when it no longer says what you do.' },
        { q: 'What goes into a website redesign checklist?', a: 'The reason, what must not drop, what does not change, the inventory of old addresses with a decision each, who supplies each piece of content, the checks before launch, the day and the condition for going back, eight weeks of follow-up and accounts in the company’s name.' },
        { q: 'How do I redesign a WordPress site without breaking links?', a: 'Keep the form of the permalinks when you can, list categories, tags and files as well, write a permanent redirect for each address that changes, and check on launch day that the box keeping search engines away is unticked.' },
        { q: 'When should the new site go live?', a: 'On a quiet day, outside your season, early in the morning, with the team within reach and the old site ready to come back. Google also suggests choosing a moment of low traffic.' },
        { q: 'What should I watch after a website redesign?', a: 'Every Monday for eight weeks (constructed mark): clicks from Google, indexed pages, new 404s, requests received and speed. A dip that recovers is a ripple; a descent that goes on, or requests at zero, is an alarm.' },
        { q: 'Which agency should I choose for a website redesign in Algeria?', a: 'There is no official ranking. Choose the team that starts from your old addresses, talks about content and writes down the way back. Symloop, in Algiers and Sétif, has delivered more than 100 projects, writes the scope before starting and leaves code and accounts in the client’s name.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Nobody broke the site. Somebody forgot to forward the mail.' },
      { after: 8, text: 'Development ends, and the site waits for a photo.' },
    ],
    cta: { eyebrow: 'Your redesign, address by address', title: 'Let us start with what already works', body: 'Send us the address of your site, the three pages that bring you customers and what bothers you. That is enough to say whether you need a redesign, a restyling or a repair. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Also read', items: [
      { href: L.cahier, kind: 'Document', name: 'A filled-in website brief' },
      { href: L.vitrine, kind: 'Understand', name: 'A site that brings no requests' },
      { href: L.changer, kind: 'Switch', name: 'Changing host without downtime' },
      { href: L.domaine, kind: 'Ownership', name: 'Domain and hosting: who owns what' },
      { href: L.formulaire, kind: 'Requests', name: 'A form that arrives somewhere' },
      { href: L.top, kind: 'Selection', name: 'Website agencies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Look at your site together' },
    ] },
  },
  ar: {
    kind: `موقع إلكتروني · إعادة تصميم · الجزائر · ${I(2027)}`, title: 'إعادة تصميم موقع إلكتروني في الجزائر (2027): تجديد موقعك دون أن تختفي من Google',
    dek: `إعادة تصميم موقع إلكتروني انتقال من بيت إلى بيت، مع بريد يجب تحويله: جرد العناوين القديمة، وفرز الصفحات واحدة واحدة، وخريطة التحويلات، والمحتوى، وصباح الإطلاق، والأسابيع الثمانية الموالية، مع دفتر شروط مملوء.`,
    publishedAt: 'ديسمبر 2026', readTime: 'قراءة 17 دقيقة', author: 'Symloop', about: ['إعادة تصميم موقع إلكتروني', 'تجديد موقع الشركة', 'إعادة توجيه الروابط', 'دفتر شروط إعادة تصميم موقع', 'الظهور في Google', 'الجزائر 2027'],
    intro: [
      `**إعادة تصميم موقع إلكتروني ليست تغيير ديكور، بل انتقال من بيت إلى بيت. وما يُضيّع الزبائن ليس البيت الجديد، بل البريد الذي لم يحوّله أحد.** إعادة التصميم الناجحة ورقة واحدة: كل عنوان قديم، والصفحة التي صار يقود إليها.`,
      `هذه الصفحة موجهة إلى مسيّر مؤسسة موقعها قديم أو متعب على الهاتف أو بطيء أو محبوس في أداة لم يعد أحد يتقنها، ومع ذلك ما زال يجلب بعض الطلبات عبر ${I('Google')}. لا تعد هذه الصفحة بأي مرتبة، فلا أحد يستطيع ذلك، لكنها تبين ما هو بيدك. والمؤسسة المذكورة، وهي صانع أبواب صناعية في الرويبة، وعناوينها وأعدادها **مثال افتراضي**. أما القواعد المنسوبة إلى ${I('Google')} فمن وثائقها التي أعدنا قراءتها يوم ${I(3)} ديسمبر ${I(2026)}، مع الرابط في كل مرة.`,
    ],
    sections: [
      { heading: 'يوم الاثنين الموالي: موقع جميل وهاتف صامت', body: [
        `خرج الموقع الجديد مساء الخميس. رآه كل من في المكتب جميلاً. يوم الأحد مكالمتان. يوم الاثنين مكالمة واحدة. ويوم الأربعاء سأل المندوب التجاري هل الخط مقطوع. لم يكن مقطوعاً.`,
      ], visual: 'lundi', after: [
        `كتالوج ${I('PDF')} الذي أُرسل قبل عامين إلى مسؤول ورشة يحمل عنواناً. وشاحنة التوصيل تحمل عنواناً آخر في رمز ${I('QR')}. و${I('Google')} تعرض عنواناً ثالثاً. كلها كانت تقود إلى صفحات الموقع القديم. أما الموقع الجديد فعناوينه أنظف، وبالتالي مختلفة، والقديمة تجيب بـ${I(404)}.`,
        `**ما تفعله ${I('Google')} بهذه الأخطاء مكتوب:** العنوان المعروف الذي يبدأ في الإجابة بخطأ من عائلة ${I('4xx')}، ما عدا ${I(429)}، [يُحذف من فهرسها](${X.http}). ليست عقوبة. هناك باب مغلق، و${I('Google')} تشطب الباب من قائمتها في النهاية.`,
        `**ما تفعله اليوم،** ولو كانت إعادة التصميم بعد ستة أشهر: افتح آخر عرض سعر أرسلته، وبطاقتك المهنية، وصفحتك على فيسبوك، وانظر إلى ظهر إحدى شاحناتك. دوّن العناوين التي تجدها. تلك هي الأسطر الأربعة الأولى من جردك.`,
      ] },
      { heading: 'إعادة تصميم أم تجميل أم إصلاح: أربعة أعراض وأربعة علاجات', body: [
        `جملة «يجب أن نعيد الموقع» تخفي أربعة أمراض مختلفة، ولا تحتاج كلها إلى إعادة تصميم.`,
      ], list: [
        `**«شكله قبيح».** ألوان قديمة وشعار غير واضح، لكن النصوص صحيحة والطلبات تصل. هذا **تجميل**: نغيّر الثوب ونحتفظ بالعناوين والكلمات. والخطر صغير لأن لا شيء ينتقل.`,
        `**«بطيء ومتعب على الهاتف».** قِس قبل أن تقرر. المعالم المنشورة على [${I('web.dev')}](${X.vitals}) هي: ظهور العنصر الرئيسي في ${I('2,5')} ثانية على الأكثر (${I('LCP')})، واستجابة للمسة في ${I(200)} ميلي ثانية على الأكثر (${I('INP')})، وتحرّك في التخطيط لا يتجاوز ${I('0,1')} (${I('CLS')})، وذلك لثلاثة أرباع مرات فتح الصفحة، مع حساب الهاتف والحاسوب كل على حدة. إن كان السبب ثلاث صور وإضافة واحدة فهذا **إصلاح**.`,
        `**«لم نعد نستطيع تعديل شيء».** الأداة لا تُحدَّث، ومن كان يعرف قد رحل، وتغيير رقم هاتف يأخذ أسبوعاً. هذه **إعادة تصميم**.`,
        `**«لم يعد يقول ما نفعله».** أنتم تصنعون والموقع يقول إنكم تستوردون، ونشاطان من ثلاثة غائبان. هذه **إعادة كتابة للمحتوى** تبدأ على ورقة لا في نموذج مرسوم.`,
      ], after: [
        `**متى لا تعيد تصميم موقعك.** إذا كان أفضل موسم في السنة أمامك. أو لا تعرف من يملك اسم النطاق: [استعد التحكم أولاً](${L.domaine}). أو الموقع مخترق أو متوقف: عالج الحالة العاجلة، انظر [الموقع المخترق](${L.pirate}) و[الموقع الذي توقف عن العمل](${L.panne}). أو الموقع بخير لكن لا أحد يجيب عن الطلبات: إعادة التصميم لن تغيّر ذلك. وإذا كانت المشكلة أنه لا يجلب شيئاً فابدأ [بفهم السبب](${L.vitrine}).`,
      ] },
      { heading: 'انتقال واحد في كل مرة', body: [
        `الإغراء هو أن نفعل كل شيء معاً: شكل جديد وأداة جديدة ومستضيف جديد واسم نطاق جديد، ومعها العربية. ويوم ينخفض شيء لا يعرف أحد السبب.`,
        `**تنصح ${I('Google')} [بتغيير شيء واحد في كل مرة](${X.move}):** النطاق أولاً مثلاً، ثم التخطيط بعده. وتقترح الصفحة نفسها اختيار فترة تقل فيها الزيارات. وبالنسبة إلى مؤسسة يعطي هذا ترتيباً بسيطاً.`,
      ], preOrdered: [
        `**الاستضافة وحدها،** حين يلزم تغييرها. الصفحات نفسها والعناوين نفسها وخادم آخر: هذا موضوع [تغيير المستضيف](${L.changer}).`,
        `**إعادة التصميم،** على النطاق نفسه، مع الاحتفاظ بكل عنوان يمكن الاحتفاظ به.`,
        `**اللغة المضافة،** حين تستقر النسخة الأولى: النصوص العربية تحتاج إلى وقت لا إلى تاريخ إطلاق.`,
        `**اسم النطاق في الأخير،** وفقط إذا كان ذلك ضرورياً حقاً. وهي الحالة الوحيدة التي تُستعمل فيها أداة «تغيير العنوان» في ${I('Search Console')}؛ ولا تنفع في إعادة تصميم تبقى على النطاق نفسه.`,
      ], after: [
        `**وإذا كنت مضطراً إلى فعل كل شيء دفعة واحدة،** لأن الأداة القديمة ستتوقف مثلاً، فاحتفظ بالكلمات على الأقل. النص المنقول كما هو إلى صفحة جديدة يترك مجهولاً واحداً: العنوان.`,
      ] },
      { heading: 'الجرد الذي لا يقوم به أحد', body: [
        `«كم صفحة في الموقع؟» «حوالي عشر». هناك أربع وعشرون تنفع أحداً ما، ونحن لا نرى إلا صفحات القائمة. الجرد نصف يوم في جدول، سطر لكل عنوان.`,
      ], list: [
        `**خريطة الموقع القديمة** والقائمة: ما يقوله الموقع عن نفسه.`,
        `**${I('Search Console')}:** الصفحات التي تصلها نقرات من ${I('Google')}، وتقرير الروابط التي تشير إليك.`,
        `**أداة قياس الزيارات وسجلات الخادم:** كل عنوان فُتح مرة على الأقل في فترة تغطي موسمك.`,
        `**قائمة أداة الإدارة:** هي تعرف صفحات منسية ومسودات منشورة ونسخاً مكررة.`,
        `**الملفات:** كتالوجات ${I('PDF')} وبطاقات تقنية وصور. تطلب ${I('Google')} التفكير أيضاً في الصور والملفات، فقد تكون [تصلها زيارات من قبل](${X.move}).`,
        `**الورق والحديد:** رموز ${I('QR')} والمطويات والبطاقات واللافتات والفواتير وعلب التغليف.`,
        `**الروابط التي وضعتها بنفسك:** فيسبوك وإنستغرام وبطاقات الخرائط والأدلة وتوقيعات البريد والإعلانات الجارية ورسالة الترحيب في واتساب.`,
        `**عناوين من زمن بعيد:** إذا أُعيد تصميم الموقع من قبل فقد تكون تحويلات ذلك الوقت ما زالت موجودة. اطلب الملف.`,
      ], after: [
        `**خمسة أعمدة تكفي:** العنوان القديم، ومن أين يأتي الناس إليه، والطلبات المعروفة في ستة أشهر، والقرار، والعنوان الجديد. ويبقى العمودان الأخيران فارغين الآن.`,
        `**السؤال الذي تطرحه على المزوّد:** «أرني جرد مشروع منتهٍ مع إخفاء الأسماء». من عنده واحد يعرف عمّا تتحدث.`,
      ] },
      { heading: 'فرز كل صفحة: إبقاء أو تحويل أو دمج أو سحب', body: [
        `كل سطر يأخذ قراراً يتخذه شخص يعرف المهنة لا التقنية وحدها. **اختر حالة: يسقط الظرف في صندوقه ويُكتب سطر الخريطة.**`,
      ], visual: 'tri', after: [
        `**إبقاء.** أجمل تحويل هو الذي لا تحتاج إليه. عنوان قليل الجمال يجلب طلبات يمكن أن يبقى كما هو.`,
        `**تحويل،** أي إعادة توجيه إلى الصفحة التي تجيب عن السؤال نفسه. لا تنصح ${I('Google')} [بإرسال عناوين قديمة كثيرة إلى صفحة واحدة لا صلة لها بها](${X.move})، مثل الصفحة الرئيسية: ذلك يربك الزائر وقد يُعامل كصفحة خطأ مقنّعة، تسميها وثائقها ${I('soft 404')}.`,
        `**دمج.** ثلاث صفحات فقيرة حول الموضوع نفسه تصير صفحة جيدة. وهنا من الطبيعي أن تقود عدة عناوين إلى واحد، لأن المحتوى موجود فيه فعلاً.`,
        `**سحب.** الخدمة لم تعد موجودة ولا شيء يقترب منها: جواب ${I(404)} أو ${I(410)} صادق. وتعامل ${I('Google')} [كل أخطاء ${I('4xx')} ما عدا ${I(429)} بالطريقة نفسها](${X.http})؛ أما ${I(410)} فيقول لفريقك خاصة إن الأمر مقصود.`,
        `**الصديق المزيف:** صفحة «عذراً، غير موجودة» تجيب بـ${I(200)}، وهو رمز النجاح، أو صفحة فارغة. تعلن عنها ${I('Search Console')} باسم ${I('soft 404')}. اطلب أن تجيب صفحة الخطأ بـ${I(404)}، وأن تكون نافعة: هاتف وواتساب والخدمات الثلاث الرئيسية.`,
      ] },
      { heading: 'خريطة العناوين: سطر واحد، انطلاق واحد، وصول واحد', body: [
        `يمتلئ العمودان الفارغان، والنتيجة أثمن قطعة في إعادة التصميم، قبل النموذج المرسوم بكثير. هذه ستة أسطر من المثال.`,
      ], list: [
        `**${I('/porte-sectionnelle.html')}** يبقى **${I('/porte-sectionnelle.html')}**: يجلب طلبات.`,
        `**${I('/porte-garage-alger.html')}** يقود إلى **${I('/porte-sectionnelle.html')}**: محتوى مدموج.`,
        `**${I('/produit.php?id=14')}** يقود إلى **${I(`/portes-rapides/`)}**: الطراز البديل.`,
        `**${I('/catalogue-2021.pdf')}** يقود إلى **${I(`/catalogue/`)}**: النسخة الحالية، انظر [الكتالوج على الإنترنت](${L.catalogue}).`,
        `**${I('/promo-camion')}** يقود إلى **${I(`/devis/`)}**: العنوان المرسوم على الشاحنات.`,
        `**${I('/location-nacelle.html')}** يجيب بـ**${I(410)}**: خدمة توقفت.`,
      ], after: [
        `**دائم، وعلى الخادم.** توصي ${I('Google')} [بتحويلات دائمة على مستوى الخادم](${X.move}) من نوع ${I(301)} أو ${I(308)}. والفرق عن التحويل المؤقت (${I(302)} أو ${I(307)}) مهم: في الدائم [تعرض ${I('Google')} الصفحة الجديدة في نتائجها، وفي المؤقت تُبقي القديمة](${X.redir}). إعادة تصميم وُضعت بـ${I(302)} بحكم العادة ترسل الرسالة الخطأ.`,
        `**كم من الوقت؟** أطول مدة ممكنة، [وعموماً سنة على الأقل](${X.move})، وبلا نهاية من جهة زوارك. أما الشاحنة فستسير خمس سنوات.`,
        `**أين تُكتب؟** في إعدادات الخادم أو في أداة الإدارة، لا في ذاكرة المطور. الخريطة جزء من التسليم، في ملف ملكك.`,
      ] },
      { heading: 'عنوان واحد ومحطة واحدة: سلاسل التحويلات', body: [
        `كانت لتصميم ${I(2021)} تحويلاته، وتصميم ${I(2027)} يضيف أخرى. ثم يأتي الانتقال إلى ${I('https')}، ثم ${I('www')}، ثم اللغة. ويعبر الزائر كل ذلك قبل أن يقرأ سطراً. **حرّك المؤشر: كل محطة تضع ختماً.**`,
      ], visual: 'chaine', after: [
        `**الرقم الذي تذكره ${I('Google')}.** يتبع ${I('Googlebot')} حتى عشر محطات، لكن النصيحة هي [الذهاب مباشرة إلى الوجهة النهائية](${X.move}). وإذا تعذر ذلك فيُفضَّل ألا تتجاوز ثلاثاً، وأن تبقى أقل من خمس. وتذكّر الصفحة نفسها بأن السلاسل تزيد الانتظار، وأن المتصفحات لا تدعم كلها السلاسل الطويلة.`,
        `**كيف نتجنبها.** نأخذ القواعد القديمة، ونستبدل كل وصول وسيط بالوصول النهائي، ونجرب ثلاثة عناوين من كل جيل. ساعة عمل كثيراً ما تُنسى لأن القواعد القديمة «ما زالت تعمل».`,
        `**والروابط داخل الموقع** تشير مباشرة إلى العناوين الجديدة. قائمة تمر عبر تحويلاتها تجعل الزائر ينتظر عند كل نقرة.`,
      ] },
      { heading: `إعادة تصميم الموقع و${I('SEO')}: ما يجب أن ينجو من الانتقال`, body: [
        `الصفحة أكثر من عنوانها. هذا ما نحزمه بعناية لأنه كان يعمل من قبل.`,
      ], list: [
        `**العناوين والنصوص التي تجلب الطلبات.** انسخها قبل كل شيء. صفحة من ${I(600)} كلمة تجيب عن سؤال، إذا عوّضتها صورة كبيرة وشعار، لم تعد الصفحة نفسها.`,
        `**الاستمارات والمكان الذي تصل إليه.** [استمارة](${L.formulaire}) تذهب إلى بريد موظف رحل خسارة صامتة. مستقبِل واحد ونسخة وإشعار باستلام الطلب.`,
        `**الهاتف وواتساب** قابلان للنقر، وبالرقم نفسه الموجود في بطاقاتك.`,
        `**اللغات مربوطة فيما بينها.** تدل وسوم ${I('hreflang')} ${I('Google')} على [نسخ الصفحة](${X.langs})؛ كل نسخة تذكر نفسها والأخريات بعناوين كاملة، وإذا لم تشر صفحتان إحداهما إلى الأخرى أُهمل الوسم. وبعد إعادة التصميم يجب أن تحمل الوسوم العناوين الجديدة.`,
        `**العنوان المعتمد وخريطة الموقع.** كل صفحة جديدة تسمّي نفسها؛ والخريطة لا تحوي إلا العناوين الجديدة، دون خطأ ولا تحويل.`,
        `**البيانات المنظمة** الموجودة من قبل: المؤسسة والعنوان والمنتجات والأسئلة. ننقلها ونتحقق منها.`,
        `**القياس وإثبات الملكية.** كود القياس في كل الصفحات، وإثبات ${I('Search Console')} الذي كثيراً ما يكون ملفاً أو وسماً في الموقع القديم يُرمى معه.`,
        `**السرعة.** تُكتب معالم [${I('web.dev')}](${X.vitals}) الثلاثة في الطلب وتُفحص قبل الإطلاق على هاتف عادي.`,
      ], after: [
        `**تحديث موقع المؤسسة يبدأ إذن بمعرفة ما نحتفظ به.** الجديد يُرى في اليوم الأول، وما نجا يُرى في الأسبوع الثامن.`,
      ] },
      { heading: 'المحتوى: أطول ما في الطريق، ولا يخطط له أحد', body: [
        `تنتهي البرمجة ويبقى الموقع ينتظر. ينتظر صورة الورشة، وترجمة صفحتين، ووصفاً لا يستطيع كتابته إلا المدير التقني. المحتوى هو الطريق الطويل، ويُخطط له كما يُخطط لورشة بناء.`,
      ], list: [
        `**من يكتب؟** شخص لكل صفحة، مع تاريخ. أفضل نص تقني يأتي من محادثة نصف ساعة تُسجَّل بموافقة من يعرف، ثم تُرتَّب.`,
        `**من يصوّر؟** يوم واحد وقائمة لقطات: الورشة، ومن يوافق من الفريق، وثلاث ورشات بموافقة الزبائن، والمنتجات على خلفية فاتحة. الصور الجاهزة تُعرف من أول نظرة.`,
        `**من يترجم؟** تُكتب العربية لقارئ عربي، بكلمات المهنة في الجزائر. وتبقى بعض المصطلحات التقنية بالفرنسية بين قوسين، لأن الناس يبحثون عنها هكذا.`,
        `**من يراجع؟** شخص واحد له الكلمة الأخيرة في كل لغة. ثلاثة مراجعين تعني ثلاثة أسابيع.`,
        `**وماذا نفعل بما ينقص؟** صفحة بلا نص لا تُطلق بعبارة «قريباً». تنتظر، ويبقى عنوانها القديم يعمل.`,
      ], after: [
        `**في المثال الافتراضي:** اثنتا عشرة صفحة ولغتان، وخمسة أسابيع محتوى مقابل أربعة أسابيع برمجة. بدأ المحتوى قبل النموذج المرسوم بأسبوعين، وهو الذي حدد التاريخ.`,
      ] },
      { heading: 'التجربة الأخيرة: عنوان تجريبي مغلق أمام محركات البحث', body: [
        `لا ينتقل أحد إلى بيت جديد لأول مرة يوم الانتقال. يعيش الموقع الجديد أولاً على عنوان تجريبي، كاملاً ومعه خريطة التحويلات. ويبقى ألا يظهر في ${I('Google')} بجانب القديم.`,
        `**كلمة السر هي الأسلم.** العنوان الذي يطلب إذن دخول يجيب بخطأ ${I('4xx')}، و${I('Google')} [لا تفهرس هذه العناوين](${X.http}). **و${I('noindex')} ينفع أيضاً بشرط واحد:** ألا تكون الصفحة محجوبة في ${I('robots.txt')}، وإلا [فلن ترى ${I('Google')} التعليمة](${X.noindex}) وقد يظهر العنوان رغم ذلك. كثيرون يضعون الاثنين ظناً منهم أنهم يقفلون مرتين. **ضع علامة على ما هو جاهز: تُفتح الصناديق وتضيء المصابيح.**`,
      ], visual: 'panneau', after: [
        `**النسيان المعتاد.** يخرج ${I('noindex')} العنوان التجريبي مع البقية إلى الموقع الحقيقي. وحين يعيد ${I('Googlebot')} قراءة الصفحة ويرى التعليمة [تُحذف كلياً من النتائج](${X.noindex}) مهما كانت الروابط التي تقود إليها. توصي ${I('Google')} [بأن تُحضَّر قبل الانتقال قائمة الصفحات التي سيُزال منها ${I('noindex')}، وملف ${I('robots.txt')} النهائي](${X.move}).`,
        `**ما نتدرب عليه:** الخريطة كاملة تمر عبر برنامج صغير يتحقق أن كل عنوان قديم يصل في محطة واحدة؛ واستمارة لكل لغة؛ والموقع بالعربية على هاتف؛ وطباعة بطاقة؛ وصفحة الخطأ.`,
      ] },
      { heading: 'صباح الإطلاق، ساعة بساعة', body: [
        `يوم هادئ وباكراً، والفريق كله يمكن الاتصال به. ولا يكون أبداً مساء خميس: لا أحد يريد أن يكتشف عطلاً يوم الجمعة.`,
      ], visual: 'matin', after: [
        `**الرجوع ليس فشلاً، بل مخرج نجدة.** ويُحضَّر له: يبقى الموقع القديم جاهزاً دون مساس حتى المساء، وشخصان يعرفان كيف يعيدانه. ونكتب قبل البداية ما يطلقه، مثل فحصين أحمرين عند منتصف النهار.`,
        `**لا صفحة «قيد الأشغال» تجيب بـ${I(200)} طوال الصباح.** وإذا كان الانقطاع لا مفر منه فليكن قصيراً: أخطاء الخادم التي تبدأ بـ${I(5)} [تُبطئ مرور ${I('Google')}، وإن طالت أخرجت الصفحات في النهاية](${X.http}).`,
        `**من الصباح نفسه نصحح ما نملكه:** الروابط الداخلية وفيسبوك ولينكدإن وبطاقات الخرائط والإعلانات. تطلب ${I('Google')} فعل ذلك [مباشرة بعد بدء الانتقال](${X.move})، مع إرسال خريطة الموقع الجديدة في ${I('Search Console')}.`,
        `**أخبر الأشخاص الثلاثة الذين يجيبون على الهاتف.** هم من سيسمع أول جملة نافعة: «رابطكم لم يعد يعمل».`,
      ] },
      { heading: 'الأسابيع الثمانية الموالية: التموّج والتسرّب', body: [
        `تنبّه ${I('Google')} إلى أن الظهور [قد يتغير أثناء الانتقال](${X.move})، وأن موقعاً صغيراً أو متوسطاً قد يحتاج إلى بضعة أسابيع حتى تتبع معظم الصفحات. فالانخفاض ليس كارثة، وهو ليس دائماً طبيعياً. الأمر كله في شكل المنحنى. **اختر قصة.**`,
      ], visual: 'semaines', after: [
        `**قراءة يوم الاثنين، عشر دقائق وخمسة أسطر:** النقرات من ${I('Google')}، والصفحات المفهرسة في خريطتي الموقع، وأخطاء ${I(404)} الجديدة مرتبة حسب المرور، والطلبات الواردة بالاستمارة والهاتف وواتساب، وسرعة الصفحات الثلاث الرئيسية.`,
        `**هو تموّج حين** ينزل المنحنى ثم يصعد، وتفرغ العناوين القديمة بينما تمتلئ الجديدة، وتتواصل الطلبات.`,
        `**وهو إنذار حين** تسقط الطلبات إلى الصفر والزيارات ثابتة، أو يتواصل النزول بعد الأسبوع الرابع (معلم افتراضي)، أو تجيب صفحة كانت تجلب زبائن بـ${I(404)}، أو يُظهر فحص صفحة في ${I('Search Console')} وسم ${I('noindex')}.`,
        `**ما لا نفعله طوال ثمانية أسابيع:** تغيير العناوين من جديد، وإعادة كتابة عناوين الصفحات كل اثنين، وإعادة القائمة. نصحح الأخطاء ونترك البقية تستقر.`,
      ] },
      { heading: `إعادة تصميم موقع ${I('WordPress')} ومتجر إلكتروني وموقع بعدة لغات`, body: [
        `القواعد نفسها، لكن لثلاث حالات فخاخها الخاصة.`,
      ], list: [
        `**موقع ${I('WordPress')}.** انظر إلى شكل الروابط الدائمة قبل تثبيت أي شيء: الاحتفاظ به يوفر نصف الخريطة. واجرد أيضاً الصفحات التي تصنعها الأداة وحدها: التصنيفات والوسوم والكتّاب والملفات المرفقة. وعُدّ الإضافات واسأل عن كل واحدة: من يحدّثها؟ وأخيراً ابحث عن الخانة التي تطلب من محركات البحث ألا تأتي: كثيراً ما تبقى مؤشرة منذ التجربة.`,
        `**متجر إلكتروني.** صفحات المنتجات النافدة ليست صفحات ميتة: نبقيها إذا كان المنتج سيعود، ونحوّلها إلى البديل إن لم يعد. والمرشحات تصنع آلاف العناوين التي لا تدخل كلها في الخريطة. صدّر الزبائن والطلبيات والسجل قبل الانتقال، وجرّب طلبية حقيقية حتى التوصيل. والبقية في [إنشاء متجر إلكتروني](${L.ecommerce}).`,
        `**موقع بالفرنسية والعربية والإنجليزية.** عنوان لكل لغة، مربوطة بـ${I('hreflang')}، وزر لغة يقود إلى الصفحة نفسها باللغة الأخرى لا إلى الصفحة الرئيسية. ولا تعدّ ${I('Google')} النسخ مكررة [إلا إذا بقي المحتوى الرئيسي دون ترجمة](${X.langs}): صفحة «عربية» قائمتها وحدها بالعربية ليست صفحة عربية.`,
        `**موقع مصنوع في أداة على الإنترنت.** تحقق مما يمكن أن تأخذه معك قبل إغلاق الحساب، انظر [موقع بالذكاء الاصطناعي أو بأداة مجانية](${L.siteia}).`,
      ] },
      { heading: 'دفتر شروط إعادة تصميم موقع: صفحة واحدة مملوءة', body: [
        `المثال الكامل لموقع جديد موجود في [دفتر الشروط المملوء صفحة صفحة](${L.cahier}). وإعادة التصميم تحتاج إلى صفحة إضافية هي هذه. انسخها وغيّر الكلمات.`,
      ], list: [
        `**لماذا.** «الموقع لا يُفتح جيداً على الهاتف، ولا أحد يستطيع تعديله، ويعرض نشاطين من خمسة. ويجلب ${I(28)} طلباً في الأسبوع». (مثال افتراضي)`,
        `**ما لا يجب أن ينخفض.** طلبات عروض الأسعار للأبواب المقطعية والأبواب السريعة.`,
        `**ما لا يتغير.** اسم النطاق، والعناوين الستة المذكورة، ونصوص الصفحات الأربع التي تعمل.`,
        `**الملحق.** جرد ${I(24)} عنواناً مع قرار لكل سطر. وصول في محطة واحدة، وتحويلات دائمة على الخادم.`,
        `**المحتوى.** اثنتا عشرة صفحة: لكل واحدة كاتب ومصوّر ومترجم ومراجع وتاريخ.`,
        `**الفحوص قبل الإطلاق.** الخريطة مجرّبة كاملة، و${I('noindex')} أُزيل، والاستمارة وصلت باللغتين، و${I('hreflang')} متبادل، ومعالم ${I('LCP')} و${I('INP')} و${I('CLS')} مقيسة على هاتف.`,
        `**اليوم.** أحد من الموسم الهادئ، ${I('06:30')}، ثلاثة أسماء، وشرط واحد للرجوع.`,
        `**بعد ذلك.** ثماني قراءات يوم الاثنين، وأخطاء ${I(404)} مصححة خلال الأسبوع، والخريطة وبيانات الدخول مسلّمة في ملف.`,
        `**الملكية.** النطاق والاستضافة والكود وحسابات القياس و${I('Search Console')} باسم المؤسسة.`,
      ], after: [
        `**ثم اطرح هذه الأسئلة التسعة على الوكالة.** الأجوبة تقول أكثر مما تقوله النماذج المرسومة.`,
      ], ordered: [
        `من يجرد العناوين، ومن أي مصادر؟`,
        `ما العناوين التي تنصحوننا بعدم تغييرها؟`,
        `أين ستُكتب التحويلات، وكيف تجرّبونها كلها؟`,
        `ما مصير ملفات ${I('PDF')} والصور ورموز ${I('QR')} عندنا؟`,
        `كيف يُغلق العنوان التجريبي، ومن يفتح الموقع يوم الإطلاق؟`,
        `من يتحقق أن كل استمارة تصل، بكل لغة؟`,
        `كم من الوقت يبقى الموقع القديم جاهزاً للعودة؟`,
        `باسم من النطاق والكود والاستضافة والحسابات؟`,
        `ماذا ستفعلون في الأسبوع الثالث إذا انخفضت الزيارات؟`,
      ] },
      { heading: 'أفضل الوكالات لإعادة تصميم موقع إلكتروني في الجزائر', body: [
        `**هذه الصفحة لا ترتّب أحداً، ولا يوجد ترتيب رسمي.** كوّن قائمتك من [الاختيار الموثق لوكالات إنشاء المواقع](${L.top}) ومن [دليل وكالات الويب في الجزائر](${L.agences})؛ وفيما يخص الخوادم انظر [شركات الاستضافة](${L.hebergeurs}). والفريق الجيد يُعرف من أسئلته الأولى.`,
      ], list: [
        `**يطلب ${I('Search Console')}** قبل أن يسأل عن ألوانك.`,
        `**يقترح أن تُبقي** صفحات وعناوين، وهذا يقلل عمله.`,
        `**يتحدث عن المحتوى من اليوم الأول،** بالأسماء والتواريخ.`,
        `**يرفض أن يعد بمرتبة،** ويقبل أن يعد بجرد.`,
        `**يكتب طريق الرجوع** في برنامجه الزمني.`,
        `**يبقى بعد الإطلاق،** مدة ثمانية أيام اثنين على الأقل.`,
      ] },
      { heading: `كيف تقود ${I('Symloop')} إعادة تصميم`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ${I(100)} مشروع. تبني منصات الويب و[البرمجيات على المقاس](${L.soft}) وتطبيقات ${I('iOS')} و${I('Android')} وحلول ${I('SaaS')} وأنظمة الذكاء الاصطناعي. وفي إعادة التصميم يبدأ العمل من عناوينك القديمة لا من نموذج مرسوم.`,
      ], list: [
        `**نطاق مكتوب قبل البداية،** فيه الجرد وقرار كل سطر.`,
        `**عرض كل أسبوعين،** على العنوان التجريبي، تفتحه على هاتفك.`,
        `**الكود والحسابات باسمك،** حتى ينطلق الفريق القادم ومعه كل شيء ولو لم يكن فريقنا.`,
        `**تقييم ${I('5,0')} على ${I('Clutch')}،** وحديث صريح حين يكفي الإصلاح.`,
      ], after: [
        `أرسل عنوان موقعك والصفحات الثلاث التي تجلب لك زبائن: [من هناك نبدأ](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: `هل تُفقد إعادة تصميم الموقع ترتيبه في ${I('Google')}؟`, a: `ليس بالضرورة، لكن التغيرات طبيعية لبضعة أسابيع حسب وثائق ${I('Google')}. ووهناك ثلاثة أخطاء يمكن تجنبها: عناوين قديمة تجيب بـ${I(404)} أو نصوص محذوفة أو ${I('noindex')} منسي. ولا أحد يستطيع ضمان مرتبة.` },
        { q: 'كم تبقى التحويلات بعد إعادة التصميم؟', a: `أطول مدة ممكنة، وعموماً سنة على الأقل حسب ${I('Google')}. ومن أجل زوارك أبقها ما دام العنوان متداولاً، على شاحنة أو في ملف ${I('PDF')} مثلاً.` },
        { q: `تحويل ${I(301)} أم ${I(302)}؟`, a: `في إعادة التصميم، تحويل دائم على الخادم: ${I(301)} أو ${I(308)}. ومع تحويل مؤقت مثل ${I(302)} تواصل ${I('Google')} عرض الصفحة القديمة في نتائجها.` },
        { q: 'هل يمكن تحويل كل الصفحات القديمة إلى الصفحة الرئيسية؟', a: `لا تنصح ${I('Google')} بذلك: إرسال عناوين كثيرة إلى صفحة لا صلة لها بها يربك الزوار وقد يُعامل كصفحة خطأ مقنّعة (${I('soft 404')}). حوّل إلى الصفحة التي تجيب عن السؤال نفسه، أو اتركها تجيب بـ${I(404)} أو ${I(410)}.` },
        { q: 'إعادة تصميم أم تجميل فقط: كيف أقرر؟', a: 'إذا كانت النصوص صحيحة والعناوين جيدة والطلبات تصل، فالتجميل يكفي. وتُبرَّر إعادة التصميم حين لا يستطيع أحد تعديل الموقع، أو لا يصلح على الهاتف رغم الإصلاحات، أو لم يعد يقول ما تفعله.' },
        { q: 'ماذا يوضع في دفتر شروط إعادة تصميم موقع؟', a: 'السبب، وما لا يجب أن ينخفض، وما لا يتغير، وجرد العناوين القديمة مع قرار لكل واحد، ومن يوفر كل محتوى، والفحوص قبل الإطلاق، واليوم وشرط الرجوع، ومتابعة ثمانية أسابيع، والحسابات باسم المؤسسة.' },
        { q: `كيف أعيد تصميم موقع ${I('WordPress')} دون كسر الروابط؟`, a: 'احتفظ بشكل الروابط الدائمة حين يمكن، واجرد التصنيفات والوسوم والملفات أيضاً، واكتب تحويلاً دائماً لكل عنوان يتغير، وتأكد يوم الإطلاق أن الخانة التي تُبعد محركات البحث غير مؤشرة.' },
        { q: 'متى أطلق الموقع الجديد؟', a: `في يوم هادئ خارج موسمك، في الصباح الباكر، والفريق حاضر والموقع القديم جاهز للعودة. وتقترح ${I('Google')} أيضاً اختيار فترة تقل فيها الزيارات.` },
        { q: 'ماذا أراقب بعد إعادة تصميم الموقع؟', a: `كل اثنين طوال ثمانية أسابيع (معلم افتراضي): النقرات من ${I('Google')}، والصفحات المفهرسة، وأخطاء ${I(404)} الجديدة، والطلبات الواردة، والسرعة. انخفاض يعود إلى الصعود تموّج؛ ونزول يتواصل أو طلبات عند الصفر إنذار.` },
        { q: 'أي وكالة أختار لإعادة تصميم موقع إلكتروني في الجزائر؟', a: `لا يوجد ترتيب رسمي. اختر الفريق الذي يبدأ من عناوينك القديمة ويتحدث عن المحتوى ويكتب طريق الرجوع. و${I('Symloop')}، في الجزائر العاصمة وسطيف، سلّمت أكثر من ${I(100)} مشروع، وتكتب النطاق قبل البداية، وتترك الكود والحسابات باسم الزبون.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'لم يكسر أحد الموقع. نسينا فقط تحويل البريد.' },
      { after: 8, text: 'تنتهي البرمجة ويبقى الموقع ينتظر صورة.' },
    ],
    cta: { eyebrow: 'إعادة تصميم موقعك، عنواناً عنواناً', title: 'لنبدأ بما يعمل من الآن', body: `أرسل إلينا عنوان موقعك والصفحات الثلاث التي تجلب لك زبائن وما يزعجك فيه. هذا يكفي لنقول هل تحتاج إلى إعادة تصميم أم تجميل أم إصلاح. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.cahier, kind: 'وثيقة', name: 'دفتر شروط موقع إلكتروني مملوء' },
      { href: L.vitrine, kind: 'فهم', name: 'موقع لا يجلب أي طلب' },
      { href: L.changer, kind: 'انتقال', name: 'تغيير المستضيف دون انقطاع' },
      { href: L.domaine, kind: 'ملكية', name: 'النطاق والاستضافة: من يملك ماذا' },
      { href: L.formulaire, kind: 'طلبات', name: 'استمارة تصل إلى مكان ما' },
      { href: L.top, kind: 'اختيار', name: 'وكالات إنشاء المواقع في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لننظر إلى موقعك معاً' },
    ] },
  },
};

const KEYWORDS = "refonte site web, refonte de site, refonte de site web, refonte site internet, refonte site web algérie, refonte site web seo, refonte seo, cahier des charges refonte site internet, cahier des charges refonte site web, moderniser site internet, moderniser son site web, refonte site wordpress, refonte site e-commerce, refaire son site internet, redirection 301 refonte, agence refonte site web, agence refonte site web algérie, website redesign algeria, website redesign, website redesign checklist, website redesign seo checklist, redesign website without losing seo, website redesign brief, إعادة تصميم موقع إلكتروني, إعادة تصميم موقع, تجديد موقع إلكتروني, تحديث موقع الشركة, إعادة تصميم موقع ووردبريس, إعادة توجيه الروابط 301, وكالة إعادة تصميم المواقع الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
