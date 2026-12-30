import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir.mjs';

const SLUG = 'creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir';
const FIGURES = ['maison', 'besoins', 'pile'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  topweb: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  listShop: '/creer-boutique-en-ligne-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  listPay: '/solutions-paiement-en-ligne-algerie/',
  dz: '/nom-de-domaine-dz/',
  ecommerce: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  ia: '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/',
  maintenance: '/blog/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois/',
  multilingue: '/blog/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  cahier: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  landing: '/blog/landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande/',
  changer: '/blog/comment-changer-d-hebergeur-de-site-internet-en-algerie-2027-sans-coupure-site-mails-dns-bascule-retour-arriere-transfert-du-nom-de-domaine/',
  agenceweb: '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/',
  plateforme: '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/',
};

const CONTENT = {
  fr: {
    kind: 'Créer un site WordPress · WordPress, Shopify ou sur mesure · Site et boutique en ligne · Algérie · 2027', title: 'Créer un site WordPress en Algérie (2027) : WordPress, Shopify ou site sur mesure, comment choisir, ce que vous possédez et ce que chaque choix demande ensuite',
    dek: 'Créer un site WordPress en Algérie : quand c’est le bon choix, quand une boutique hébergée comme Shopify l’est, quand il faut un site sur mesure, et comment décider. Ce que sont vraiment les trois, en mots simples ; ce que vous possédez et ce que vous louez ; ce que chacun fait bien sans effort, et où il commence à en demander ; huit besoins triés ; les extensions qui s’empilent ; la vitesse sur un téléphone ; les mises à jour de chaque mois ; les moteurs de recherche ; le paiement en ligne, à vérifier le jour du choix ; l’écran de la personne qui met le site à jour ; les chemins du milieu ; douze lignes pour lire trois devis côte à côte ; ce qui tourne mal, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '19 min de lecture', author: 'Symloop', about: ['Créer un site WordPress', 'Créer un site avec WordPress', 'WordPress ou Shopify', 'Shopify ou WooCommerce', 'Créer un site Shopify', 'Site WordPress sur mesure', 'Créer un site WordPress gratuit', 'Créer un site WordPress avec IA'],
    intro: [
      `**Créer un site WordPress est le bon choix quand votre site est surtout fait de pages et d’articles que vous voulez modifier vous-même, et que quelqu’un se charge des mises à jour chaque mois.** Une boutique hébergée comme Shopify convient quand vendre est le cœur du site et que vos besoins sont courants. Un site sur mesure se justifie quand votre façon de vendre ou de travailler ne rentre dans aucun des deux.`,
      `Cette page s’adresse au dirigeant d’une entreprise ou au gérant d’un commerce en Algérie qui veut un site internet ou une boutique en ligne, qui a entendu parler de WordPress et de Shopify, et qui cherche « créer un site WordPress », « créer un site avec WordPress », « WordPress ou Shopify », « Shopify ou WooCommerce » ou « site WordPress sur mesure ». Elle dit ce que chaque voie est vraiment, ce que vous possédez dans chaque cas, et comment décider.`,
      `**Elle ne donne aucun prix, aucun tarif d’abonnement et aucun chiffre de marché. Elle ne dit pas ce que WordPress, WooCommerce ou Shopify prennent en charge en Algérie (moyens de paiement, devises, applications, transporteurs) : cela change, et se vérifie sur les pages de chaque outil le jour où vous choisissez. Elle ne traite ni de fiscalité, ni de droit. Tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'Le site que personne n’ose mettre à jour, la boutique où il manque la livraison, les trois devis : trois scènes', body: [
        `Voici trois situations construites pour l’exemple. Tout y est inventé : ce sont des exemples construits. Beaucoup de dirigeants y reconnaîtront pourtant la leur.`,
      ], list: [
        `**Le site que personne n’ose mettre à jour.** Dans cet exemple construit, il a été installé il y a trois ans, avec un thème et une vingtaine d’extensions. Depuis, la personne qui l’a monté est passée à autre chose, ce qui est normal. Personne n’a le mot de passe administrateur, les mises à jour font peur, et le site est lent sur un téléphone.`,
        `**La boutique où il manque la livraison.** Le gérant ouvre une boutique sur un service en ligne. Elle est belle, et elle marche. À la fin, il découvre que la façon dont ses clients paient et reçoivent leurs commandes ici doit s’ajouter pièce par pièce : paiement à la livraison, livraison par wilaya, confirmation par téléphone, retours.`,
        `**Les trois devis.** Trois propositions arrivent. L’une dit « WordPress », l’autre « Shopify », la troisième « sur mesure ». Elles ne parlent pas des mêmes choses, et ne se comparent pas.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une faute. Le site a été bien installé, la boutique a été bien ouverte, et les trois devis sont honnêtes. Ce qui manquait, à chaque fois, c’est une réponse à trois questions posées avant : qu’est-ce que j’achète, qu’est-ce que je possède, et qui s’en occupe ensuite. Cette page y répond.`,
      ] },
      { heading: 'La réponse courte : créer un site WordPress, ouvrir une boutique hébergée ou faire écrire un site sur mesure', body: [
        `Il n’y a pas de meilleur outil. Il y a un outil qui convient à ce que vous voulez faire, et à la personne qui s’en occupera.`,
      ], list: [
        `**Créer un site WordPress convient** pour un site vitrine, un blog, un catalogue sans paiement ou une petite boutique, quand vous voulez modifier les pages vous-même et que quelqu’un passe les mises à jour chaque mois.`,
        `**Une boutique hébergée, comme Shopify, convient** quand vendre est le cœur du site, que vos besoins sont courants, et que vous préférez louer un service plutôt qu’entretenir un logiciel. Vérifiez d’abord, sur ses propres pages, qu’elle sait faire ce que vos clients attendent ici.`,
        `**Un site sur mesure se justifie** quand vos règles commandent : une livraison, des prix ou des comptes clients qui ne ressemblent à ceux de personne, un lien avec votre logiciel de gestion, une plateforme de réservation ou une place de marché.`,
        `**Dans le doute, commencez par un outil standard.** Vous apprendrez ce dont vous avez vraiment besoin. Gardez seulement ce qui rend un déménagement possible : votre nom de domaine à votre nom, vos contenus, et un export de vos clients et de vos commandes.`,
      ], after: [
        `**Qui peut le faire en Algérie ?** Un site WordPress ou une boutique hébergée se demandent à une agence web ou à un indépendant qui en a l’habitude. Une plateforme écrite pour vous se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour une plateforme web, une application mobile ou un logiciel sur mesure ; cette page renvoie aussi à des listes sourcées d’agences et d’entreprises, sans classement.`,
        `Que vous ayez cherché « créer un site avec WordPress », « WordPress ou Shopify » ou « site WordPress sur mesure », la suite détaille chaque point. Elle commence par ce que sont vraiment les trois.`,
      ] },
      { heading: 'Ce que sont vraiment WordPress, Shopify et un site sur mesure, en mots simples', body: [
        `Les trois mots ne désignent pas la même sorte de chose. C’est pour cela que les devis ne se comparent pas.`,
      ], list: [
        `**WordPress : un logiciel que l’on installe.** C’est un logiciel de gestion de contenu. Il s’installe sur un hébergement que vous choisissez. Un thème lui donne son apparence, et des extensions lui ajoutent des fonctions : un formulaire, une galerie, une boutique.`,
        `**WooCommerce : une extension de WordPress.** Elle ajoute une boutique à un site WordPress : des produits, un panier, des commandes. « Shopify ou WooCommerce » revient donc à demander : une boutique louée, ou une boutique installée chez soi.`,
        `**Shopify : un service en ligne que l’on loue.** La boutique vit sur la plateforme du fournisseur. Vous ne vous occupez ni de l’hébergement, ni des mises à jour du logiciel : le fournisseur s’en charge, et vous utilisez ce qu’il propose.`,
        `**Un site sur mesure : un site écrit pour vous.** Des développeurs écrivent le code à partir de vos besoins. Rien n’est prévu d’avance, donc rien n’est en trop, et tout ce qu’il vous faut est à construire.`,
      ], after: [
        `Dans cette page, « WordPress » désigne le logiciel que l’on installe soi-même sur un hébergement. Shopify est cité comme exemple d’une boutique hébergée ; il en existe d’autres, que cette page ne nomme pas.`,
        `Les trois ne s’excluent pas. Une même entreprise peut avoir un site vitrine sur un outil standard et, à côté, une plateforme sur mesure pour ses clients. La suite compare ce que vous possédez dans chaque cas.`,
      ] },
      { heading: 'Ce que vous possédez, ce que vous louez, et comment vous partez', body: [
        `Un site est fait de six choses : un nom de domaine, un hébergement, un logiciel ou du code, un design, du contenu, et les données de vos clients et de vos commandes. Dans chaque voie, certaines sont à vous et d’autres sont louées.`,
        `**Choisissez une des trois voies : le dessin montre le site comme une maison, ce qui est à vous, ce qui est loué, et ce que vous emportez le jour où vous partez.**`,
      ], visual: 'maison', after: [
        `Ce dessin est un exemple construit : il décrit trois familles d’outils, pas les conditions d’un outil précis. Les conditions de chaque outil se lisent sur ses propres pages, et celles d’un site sur mesure dans votre contrat.`,
        `Partir veut dire reprendre ces six choses et les poser ailleurs. Avec un logiciel installé, le site entier se copie chez un autre hébergeur : [changer d’hébergeur sans coupure](${L.changer}). Avec une boutique hébergée, vous emportez votre nom de domaine et ce que l’export sait sortir. Sur mesure, vous emportez tout, si le code, les accès et la documentation ont été remis. Voici les six choses, une par une.`,
      ], ordered: [
        `**Le nom de domaine.** Il doit être déposé au nom de votre entreprise, dans les trois cas. C’est la seule chose que vous emportez toujours. Le détail : [nom de domaine et hébergement, qui possède quoi](${L.domaine}).`,
        `**L’hébergement.** Avec un logiciel installé ou un site sur mesure, vous le louez à un hébergeur, sur un compte à votre nom. Avec une boutique hébergée, il est compris dans le service.`,
        `**Le logiciel ou le code.** Un logiciel installé se copie d’un hébergeur à l’autre. Le logiciel d’une boutique hébergée reste chez son fournisseur. Le code d’un site sur mesure est à vous si le contrat l’écrit, et s’il vous a été remis.`,
        `**Le design.** Sur un outil standard, c’est un thème, avec sa licence. Sur une boutique hébergée, le thème reste sur la plateforme. Sur mesure, le design est fait pour vous : faites écrire qu’il vous appartient.`,
        `**Le contenu.** Vos textes, vos photos, vos fiches produits. Ils sont à vous dans les trois cas. Gardez-en une copie hors du site.`,
        `**Les clients et les commandes.** Ce sont les données qui valent le plus. Demandez à voir, avant de choisir, comment on les exporte : dans quel fichier, et avec quelles colonnes.`,
      ] },
      { heading: 'Ce que chacune des trois voies fait bien, sans effort', body: [
        `Chaque voie a un terrain où elle est simplement la bonne réponse.`,
      ], list: [
        `**WordPress : publier.** Des pages, des articles, des photos, un menu. Une personne non technique apprend à modifier une page. Beaucoup de thèmes et d’extensions existent, et beaucoup de prestataires le connaissent.`,
        `**Une boutique hébergée : vendre vite.** Le catalogue, le panier, la commande et l’espace de gestion sont là dès l’ouverture. L’hébergement et les mises à jour du logiciel ne sont pas votre affaire.`,
        `**Le sur-mesure : coller à vos règles.** Vos zones de livraison, vos prix par type de client, vos étapes de commande, vos langues, votre logiciel de gestion : le site fait ce que vous faites, dans vos mots.`,
      ], after: [
        `Si votre besoin tient dans la première ou la deuxième ligne, un outil standard suffit, et c’est une bonne nouvelle. Un site vitrine qui ramène des demandes dépend bien plus de ses pages que de son outil : [le site vitrine qui ne ramène aucune demande](${L.vitrine}).`,
      ] },
      { heading: 'Où chacune commence à demander de l’effort', body: [
        `Chaque voie a aussi un point où elle se met à demander du temps. Mieux vaut le connaître avant.`,
      ], list: [
        `**WordPress : quand les extensions s’accumulent.** Chaque fonction ajoutée est une pièce de plus, écrite par un autre éditeur, à mettre à jour et à surveiller. À partir d’un certain nombre, plus personne ne sait ce que fait chacune.`,
        `**Une boutique hébergée : quand il vous faut ce que la plateforme ne propose pas chez vous.** Un moyen de paiement, un transporteur, une règle de livraison, une langue. Il faut alors une application en plus, un contournement, ou renoncer. Vérifiez avant, sur les pages de l’outil.`,
        `**Le sur-mesure : quand il faut quelqu’un pour l’entretenir.** Un site écrit pour vous ne se met pas à jour tout seul. Il lui faut une documentation, des accès à votre nom, et une personne ou une société qui le connaît.`,
      ], after: [
        `Aucun de ces points n’est un défaut. Ce sont les conditions de chaque voie. Les deux sections suivantes les rendent concrètes : huit besoins triés, puis ce qui arrive quand les extensions s’empilent.`,
      ] },
      { heading: 'Huit besoins triés : du site vitrine à la place de marché', body: [
        `Voici huit besoins courants, et la voie qui leur convient le plus souvent. Ce tri est un exemple construit : il montre un raisonnement, pas une règle.`,
        `**Activez vos besoins : dans chacune des trois tours, un étage apparaît, prêt dans l’outil, à ajouter ou à vérifier, ou à construire.**`,
      ], visual: 'besoins', after: [
        `Dans cet exemple construit, six besoins sont proposés, et deux sont activés au départ : la boutique, puis le paiement à la livraison avec la livraison par wilaya. La tour du logiciel installé montre alors deux étages à ajouter ou à vérifier ; celle de la boutique louée, un étage prêt et un étage à ajouter ou à vérifier ; celle du sur-mesure, deux étages à construire.`,
        `« À ajouter ou à vérifier » veut dire : l’outil le propose peut-être déjà, ou une extension le fait. Cela se lit sur ses propres pages, le jour du choix. Le dessin ne dit pas ce qu’un outil précis sait faire. Voici les huit besoins, un par un.`,
      ], ordered: [
        `**Un site vitrine.** Quelques pages, un formulaire, vos coordonnées. Un site WordPress convient très bien. Le sur-mesure n’a de sens que si ce site fait partie d’une plateforme plus large.`,
        `**Un blog.** Publier des articles est ce que WordPress fait le plus simplement.`,
        `**Un catalogue sans paiement.** Des produits, des fiches, une demande de devis. Un site WordPress convient ; une boutique hébergée aussi, si vous comptez vendre en ligne plus tard.`,
        `**Une petite boutique.** Peu de produits, des besoins courants. Une boutique hébergée, ou WordPress avec WooCommerce : choisissez selon la personne qui s’en occupera.`,
        `**Une boutique avec paiement à la livraison et livraison par wilaya.** C’est ainsi que beaucoup de clients paient et reçoivent leurs commandes ici, et c’est le besoin qui demande le plus de vérifications : tarifs par wilaya, confirmation par téléphone, retours, colis refusés. Sur un outil standard, chaque point s’ajoute et se règle. Quand vos règles deviennent nombreuses, le sur-mesure reprend l’avantage. Le détail : [créer un site e-commerce en Algérie](${L.ecommerce}).`,
        `**Un site en arabe, en français et en anglais.** Les trois voies peuvent le faire. La question est de savoir si chaque page, chaque bouton et chaque message existent dans chaque langue, chacune à sa propre adresse. Sur un outil standard, c’est une fonction à ajouter ou à vérifier. Le détail : [le site multilingue](${L.multilingue}).`,
        `**Un espace client relié à votre logiciel de gestion.** Le client voit ses commandes, ses factures, son solde, tels qu’ils sont dans votre logiciel. Le lien entre les deux est du développement, quelle que soit la voie. C’est souvent la première raison de faire écrire un site.`,
        `**Une plateforme de réservation ou une place de marché.** Plusieurs vendeurs ou prestataires, des disponibilités, des commissions, des comptes de plusieurs types. Ce n’est plus un site : c’est un logiciel. Il se construit. Par où commencer : [créer une plateforme en ligne](${L.plateforme}).`,
      ] },
      { heading: 'Les extensions d’un site WordPress : ce qui s’empile, mois après mois', body: [
        `Une extension répond à un besoin sans rien faire développer. C’est la force de WordPress. Chaque extension est aussi une pièce écrite par un autre éditeur, avec son propre rythme de mises à jour.`,
        `**Faites varier le nombre d’extensions : la pile grandit, et avec elle le travail du mois, les pièces qui peuvent se gêner et le poids de la page sur un téléphone.**`,
      ], visual: 'pile', after: [
        `Dans cet exemple construit, chaque extension publie une mise à jour par mois : c’est une hypothèse du dessin, pas une mesure. Avec 5 extensions, cela fait 5 mises à jour à essayer par mois et 10 paires d’extensions qui peuvent se gêner. Avec 20 extensions, toujours dans cet exemple construit : 20 mises à jour et 190 paires. Avec 30 : 30 mises à jour et 435 paires.`,
        `Le nombre de paires est un simple calcul : chaque extension peut gêner chacune des autres. Il ne dit pas combien de conflits vous aurez. Il dit pourquoi, au-delà d’un certain nombre, plus personne ne peut tout essayer à la main. Le poids de la page est dessiné sans unité : il dépend de chaque extension, et se mesure sur votre site. Voici ce qui garde une pile basse.`,
      ], ordered: [
        `**Une extension par besoin réel.** Avant d’en installer une, écrivez le besoin en une phrase. Si une extension déjà là le couvre, n’en ajoutez pas.`,
        `**Une liste tenue à jour.** Pour chacune : à quoi elle sert, qui l’a installée, quand, et si elle a une licence à renouveler.`,
        `**Retirer ce qui ne sert plus.** Une extension désactivée mais laissée en place reste une pièce à surveiller. On la supprime, après une sauvegarde.`,
        `**Essayer les mises à jour sur une copie.** Pas sur le site que vos clients voient.`,
        `**Regarder ce que fait l’éditeur.** Une extension que son éditeur ne met plus à jour est à remplacer, calmement, avant qu’elle ne pose un problème.`,
      ] },
      { heading: 'La vitesse sur un téléphone, et ce qui ralentit un site', body: [
        `Beaucoup de vos visiteurs ouvrent le site sur un téléphone, parfois avec une connexion moyenne. Un site lent les perd avant qu’ils aient lu quoi que ce soit. Les trois voies peuvent donner un site rapide, ou un site lent.`,
      ], list: [
        `**Les images trop lourdes.** Une photo sortie de l’appareil, affichée en petit : c’est une cause que l’on retrouve sur les trois voies.`,
        `**Les scripts qui s’accumulent.** Chaque extension, chaque application, chaque outil de mesure ou de discussion ajoute des fichiers à télécharger.`,
        `**Un thème qui fait tout.** Un thème prévu pour tous les usages charge beaucoup de choses dont votre site ne se sert pas.`,
        `**Les polices et les animations.** Plusieurs polices, des vidéos en fond, des carrousels : jolis sur un grand écran, lourds sur un téléphone.`,
        `**L’hébergement.** Un hébergement trop juste, ou loin de vos visiteurs, répond lentement, quel que soit le site.`,
        `**Le sur-mesure mal fait.** Un site écrit pour vous peut être très léger, puisqu’il ne contient que le nécessaire. Il peut aussi être lourd si personne ne s’en est soucié.`,
      ], after: [
        `Cette page ne donne aucun temps de chargement : il se mesure, sur votre site, avec un téléphone ordinaire et une connexion ordinaire. Demandez cette mesure à votre prestataire, avant et après la livraison. Le poids des pages est traité ici : [le site vitrine, poids des pages et contact à chaque écran](${L.vitrine}).`,
      ] },
      { heading: 'Sécurité et mises à jour : un travail de chaque mois', body: [
        `Un site n’est jamais « fini ». Ce qui change d’une voie à l’autre, c’est qui fait le travail.`,
      ], list: [
        `**Sur un site WordPress, c’est vous.** Ou la personne que vous chargez de le faire : le logiciel, le thème, chaque extension, puis les sauvegardes et un essai de restauration.`,
        `**Sur une boutique hébergée, le fournisseur entretient sa plateforme.** Il vous reste les applications ajoutées, les accès de votre équipe, et vos propres copies du contenu et des données.`,
        `**Sur un site sur mesure, c’est écrit dans un contrat de maintenance.** Ou ce n’est fait par personne. Il n’y a pas de troisième cas.`,
        `**Dans les trois cas : les accès.** Un compte par personne, pas de mot de passe partagé, et un compte administrateur au nom de l’entreprise, dont le mot de passe est rangé à un endroit connu.`,
        `**Dans les trois cas : ce qui expire.** Le nom de domaine, le certificat, une licence, un abonnement. Chaque date est notée, avec le nom de la personne qui s’en charge.`,
      ], after: [
        `C’est le sujet d’une page entière : [la maintenance d’un site web, ce qu’il faut faire chaque mois](${L.maintenance}).`,
      ] },
      { heading: 'Google et les moteurs de recherche : les trois peuvent bien faire, ou mal', body: [
        `Un moteur de recherche lit des pages, pas un outil. Ce qui compte est ce qu’elles contiennent, et comment elles sont rangées. Les trois voies peuvent le faire bien, ou mal.`,
      ], list: [
        `**Des adresses propres.** Une adresse lisible par page, qui ne change pas. Quand elle doit changer, l’ancienne renvoie vers la nouvelle.`,
        `**Un titre et une description par page.** Écrits par vous, différents d’une page à l’autre.`,
        `**Une adresse par langue.** La page en arabe, la page en français et la page en anglais ont chacune la leur, et se désignent entre elles.`,
        `**Un contenu que le moteur peut lire.** Le texte est dans la page, pas seulement dans une image ou derrière un bouton.`,
        `**Des pages légères.** C’est le sujet de la section sur la vitesse.`,
        `**Un plan du site à jour.** Et les pages que vous ne voulez pas voir dans les résultats, clairement exclues.`,
      ], after: [
        `Demandez à voir ces six points sur un site déjà livré par votre prestataire, quelle que soit la voie. Si vous changez d’outil, les adresses sont le point à ne pas manquer : [refaire son site sans perdre Google](${L.refonte}).`,
      ] },
      { heading: 'Encaisser en ligne : ce qu’il faut vérifier le jour du choix', body: [
        `Un site peut encaisser de deux façons : à la livraison, ou en ligne. La première est une affaire d’organisation. La seconde dépend de ce que l’outil choisi sait brancher.`,
        `**Cette page ne liste pas les moyens de paiement que WordPress, WooCommerce ou Shopify prennent en charge en Algérie.** Cela change, et une liste écrite ici serait fausse un jour. Vérifiez sur les pages de l’outil, le jour où vous choisissez.`,
      ], list: [
        `**Quel moyen de paiement voulez-vous proposer ?** Nommez-le. Puis cherchez-le, par son nom, dans la documentation de l’outil.`,
        `**Le branchement existe-t-il déjà, ou faut-il le développer ?** Une extension ou une application qui existe n’est pas la même chose qu’un développement à commander.`,
        `**Qui l’entretient ?** Un branchement de paiement se met à jour, lui aussi.`,
        `**Que se passe-t-il quand un paiement échoue, ou arrive deux fois ?** Demandez à le voir, pas à l’entendre.`,
        `**Le paiement à la livraison est-il traité comme un vrai mode de paiement ?** Avec la confirmation, le suivi du colis, l’encaissement par le livreur et le retour.`,
      ], after: [
        `Le fonctionnement d’un paiement en ligne, étape par étape : [intégrer le paiement en ligne dans une application](${L.paiement}). Pour situer les acteurs, voir la liste sourcée des [solutions de paiement en ligne](${L.listPay}).`,
      ] },
      { heading: 'Qui met à jour le contenu chaque semaine, et à quoi ressemble son écran', body: [
        `Un site vit si quelqu’un y ajoute des choses : un produit, un prix, une photo, une actualité. Cette personne n’est presque jamais celle qui a signé le devis.`,
      ], list: [
        `**Nommez-la avant de choisir.** Une vendeuse, un assistant, le gérant lui-même : c’est elle qui dira si l’outil est simple.`,
        `**Faites-lui essayer l’écran d’édition.** Ajouter un produit avec ses photos, changer un prix, publier une page en arabe : quelques minutes devant l’écran valent mieux qu’une démonstration.`,
        `**Sur un site WordPress**, l’écran d’édition est celui du logiciel, plus les réglages du thème et de chaque extension. Plus il y a d’extensions, plus il y a de menus.`,
        `**Sur une boutique hébergée**, l’écran est le même pour tous les clients du service : clair pour ce qui est prévu, sans prise sur le reste.`,
        `**Sur un site sur mesure**, l’écran d’administration se construit lui aussi. Il peut être très simple, puisqu’il ne montre que vos champs. Mais il faut le demander : un site livré sans écran d’édition vous oblige à appeler un développeur pour changer un prix.`,
        `**Sur un téléphone.** Si cette personne travaille au téléphone, essayez l’écran d’édition sur un téléphone.`,
      ], after: [
        `Ce point décide plus souvent du sort d’un site que le choix de l’outil. Un site que personne n’ose modifier vieillit, quelle que soit la voie choisie.`,
      ] },
      { heading: '« Créer un site WordPress gratuit », « créer un site WordPress avec IA » : ce que ces mots veulent dire', body: [
        `Ces recherches reviennent souvent. Voici ce qu’il y a derrière.`,
      ], list: [
        `**« Gratuit ».** Le logiciel WordPress se télécharge librement. Un site, lui, a besoin d’un nom de domaine, d’un hébergement, parfois d’un thème ou d’extensions sous licence, et surtout du temps de quelqu’un. Cette page ne donne aucun tarif : ils se lisent sur les pages de chaque outil et de chaque hébergeur.`,
        `**« Avec IA ».** L’IA peut proposer un plan de pages, écrire un premier jet de textes, produire des images, aider à régler un thème. C’est utile pour démarrer. Elle ne décide pas à votre place ce que vous possédez, qui passe les mises à jour, ni si vos textes disent vrai.`,
        `**« Sans coder ».** C’est possible sur les outils standards, et c’est leur raison d’être. La limite arrive quand votre besoin sort de ce que l’outil prévoit.`,
      ], after: [
        `Ces sujets ont leur page : [créer un site internet avec l’IA, outil gratuit ou agence](${L.ia}), et, pour les applications, [l’application sans code, ce qui tient et où est le mur](${L.nocode}). Pour une seule page de vente : [la landing page](${L.landing}).`,
      ] },
      { heading: 'Les chemins du milieu : WordPress pour le contenu, un module sur mesure, ou commencer standard', body: [
        `Le choix n’est pas toujours l’un ou l’autre. Trois montages mélangent les voies.`,
      ], list: [
        `**WordPress pour le contenu, une façade sur mesure.** Votre équipe écrit dans l’écran d’édition de WordPress, qu’elle connaît. Les pages que voit le visiteur sont écrites sur mesure et lisent ce contenu. Vous gardez un écran simple et une façade légère. En échange, il y a deux pièces à entretenir.`,
        `**Une boutique standard, un module sur mesure à côté.** La boutique fait le catalogue, le panier et la commande. Un petit outil écrit pour vous fait ce qu’elle ne fait pas : le calcul de vos frais de livraison, le lien avec votre stock, l’envoi des commandes à votre transporteur. Il faut que la boutique permette ce lien : vérifiez-le sur ses pages.`,
        `**Commencer standard, déménager plus tard.** C’est souvent le plus sage. Vous vendez, vous apprenez, puis vous faites construire ce dont vous avez réellement besoin.`,
      ], after: [
        `Pour que ce déménagement reste possible, gardez cinq choses dès le premier jour.`,
      ], ordered: [
        `**Le nom de domaine à votre nom.** Il suivra, quel que soit l’outil.`,
        `**Vos adresses de pages.** Gardez-en la liste : le jour du déménagement, chaque ancienne adresse devra renvoyer vers la nouvelle.`,
        `**Vos contenus hors du site.** Les textes et les photos d’origine, dans un dossier à vous.`,
        `**Un export régulier des clients et des commandes.** Dans un fichier que vous savez ouvrir.`,
        `**La liste de ce que vous avez ajouté.** Extensions, applications, réglages : c’est le cahier des charges de la suite.`,
      ] },
      { heading: 'Lire trois devis côte à côte : douze lignes à demander dans chacun', body: [
        `Un devis « WordPress », un devis « Shopify » et un devis « sur mesure » ne se comparent pas ligne à ligne : ils ne rangent pas les mêmes choses aux mêmes endroits. Demandez à chacun de répondre aux douze mêmes lignes. Ensuite, ils se lisent côte à côte.`,
      ], after: [
        `Un exemple rempli, qui rend les devis comparables : [le cahier des charges d’un site web](${L.cahier}). Et pour le choix du prestataire : [l’agence de développement web, comment choisir](${L.agenceweb}).`,
      ], ordered: [
        `**Ce qui est construit.** La liste des pages et des fonctions, écrite. Ce qui n’y est pas n’est pas compris.`,
        `**L’outil, et pourquoi lui.** Un logiciel installé, un service loué, ou du code écrit pour vous.`,
        `**Ce qui est acheté une fois, et ce qui se paie ensuite.** Abonnements, licences de thème et d’extensions, hébergement, nom de domaine : chaque ligne avec son rythme.`,
        `**Les comptes.** Nom de domaine, hébergement, compte de la boutique, comptes de paiement : ouverts au nom de qui ?`,
        `**Les extensions ou les applications prévues.** Leur liste, et à quoi sert chacune.`,
        `**Le paiement et la livraison.** Quels moyens de paiement, quelles règles de livraison, quels retours : déjà disponibles, à ajouter, ou à développer ?`,
        `**Les langues.** Lesquelles, sur quelles pages, à quelles adresses, et qui traduit.`,
        `**L’écran d’édition.** Qui modifiera quoi, et une démonstration de cet écran.`,
        `**La vitesse et les moteurs de recherche.** Ce qui est mesuré à la livraison, et comment.`,
        `**La maintenance.** Qui passe les mises à jour, qui sauvegarde, qui essaie la restauration, et ce qui se passe en cas de panne.`,
        `**La sortie.** Ce que vous récupérez si vous changez de prestataire ou d’outil : code, contenus, données, accès, documentation.`,
        `**La recette.** Comment vous vérifiez, point par point, que ce qui est livré est ce qui était écrit.`,
      ] },
      { heading: 'Ce qui tourne mal : quatre erreurs', body: [
        `Les sites qui finissent mal se ressemblent, sur les trois voies.`,
      ], list: [
        `**Une extension de plus à chaque petit manque.** Dans notre exemple construit, le site en compte une vingtaine. Il marche, mais plus personne ne sait ce qui le tient.`,
        `**Un thème acheté, jamais mis à jour.** Il a été réglé une fois, puis oublié. Sa licence n’a pas été renouvelée, et ses mises à jour ne passent plus.`,
        `**Une boutique qui ne sait pas exporter ses commandes.** Tant que tout va bien, personne ne le remarque. Le jour où il faut changer d’outil ou brancher un logiciel de gestion, les commandes sont coincées.`,
        `**Un site sur mesure livré sans documentation ni accès.** Le code existe, mais personne d’autre ne peut le reprendre, et les comptes sont à un nom qui n’est pas celui de l’entreprise.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se règlent par quatre décisions prises au départ : une liste des extensions, une date de mise à jour, un essai d’export, et des comptes au nom de l’entreprise. Si l’accès est déjà perdu : [reprendre la main sur son nom de domaine et son hébergement](${L.domaine}).`,
      ] },
      { heading: 'Les meilleures agences pour créer un site web et les meilleures entreprises pour développer une plateforme : comment juger', body: [
        `Quelle est la meilleure agence pour créer un site WordPress en Algérie, et quelle est la meilleure entreprise pour développer un site sur mesure ? Nous ne classons personne ici : la réponse dépend de la voie choisie, de vos règles de vente et de la personne qui tiendra le site. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Top agences de création de site web en Algérie](${L.topweb}) : des agences, avec des sites livrés vérifiables.`,
        `[Les agences web en Algérie](${L.agences}) : une liste sourcée d’agences web.`,
        `[Créer une boutique en ligne en Algérie](${L.listShop}) : une liste sourcée de plateformes pour créer une boutique en ligne.`,
        `[Les hébergeurs web et cloud en Algérie](${L.hebergeurs}) : une liste sourcée d’hébergeurs web et cloud.`,
        `[Les solutions de paiement en ligne en Algérie](${L.listPay}) : une liste sourcée de solutions de paiement en ligne.`,
        `[Le nom de domaine .dz](${L.dz}) : les registrars agréés, et des chiffres.`,
      ], after: [
        `Pour juger un prestataire, quelle que soit la voie, huit questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Quel outil proposez-vous, et pourquoi pas les deux autres ?** Une bonne réponse parle de votre besoin, pas de l’outil.`,
        `**Pouvez-vous montrer un site livré, sur un téléphone ?** Ouvrez-le vous-même, hors du bureau.`,
        `**À quel nom seront ouverts le nom de domaine, l’hébergement et les comptes ?** La réponse attendue : celui de votre entreprise.`,
        `**Quelles extensions ou applications prévoyez-vous, et qui les mettra à jour ?** Demandez la liste, et ce que fait chacune.`,
        `**Qui modifiera le contenu, et sur quel écran ?** Faites essayer cet écran par la personne concernée.`,
        `**Comment sont traités le paiement à la livraison, la livraison par wilaya et les retours ?** Demandez à voir une commande complète.`,
        `**Comment sort-on ?** Demandez un export des clients et des commandes, et la liste de ce qui vous est remis.`,
        `**Que se passe-t-il après la livraison ?** Qui fait quoi chaque mois, et où est-ce écrit.`,
      ] },
      { heading: 'Symloop : une société à consulter quand il vous faut une plateforme web ou un site écrits pour vous', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les pages, les fonctions, les langues, l’hébergement, la reprise des contenus et des commandes et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un outil standard couvre déjà votre besoin, commencez par lui. Pour un site vitrine seul, une agence web des listes ci-dessus sera mieux placée.`,
        `Pour le détail : [plateformes web et logiciels sur mesure](${L.soft}), [applications mobiles](${L.mobile}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : ce que vous vendez ou proposez, l’outil déjà en place, et ce qui vous bloque aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Créer un site WordPress : est-ce le bon choix pour mon entreprise ?', a: `Oui, quand votre site est surtout fait de pages et d’articles que vous voulez modifier vous-même : un site vitrine, un blog, un catalogue sans paiement, une petite boutique. Il faut seulement que quelqu’un se charge des mises à jour et des sauvegardes chaque mois. Quand vendre est le cœur du site, regardez aussi une boutique hébergée ; quand vos règles de vente ou vos logiciels commandent, regardez un site sur mesure.` },
        { q: 'WordPress ou Shopify : lequel choisir ?', a: `Ce sont deux sortes de choses. WordPress est un logiciel que l’on installe sur un hébergement et que l’on entretient ; Shopify est un service de boutique en ligne que l’on loue, entretenu par son fournisseur. Choisissez selon trois questions : vendre est-il le cœur du site, qui passera les mises à jour, et l’outil sait-il faire ce que vos clients attendent ici pour payer et être livrés. Cette dernière réponse se lit sur les pages de chaque outil, le jour du choix.` },
        { q: 'Shopify ou WooCommerce : quelle différence ?', a: `WooCommerce est une extension qui ajoute une boutique à un site WordPress : la boutique est installée chez vous, sur votre hébergement, et vous l’entretenez. Shopify est une boutique louée : elle vit sur la plateforme de son fournisseur, qui l’entretient. Dans le premier cas vous possédez davantage et vous entretenez davantage ; dans le second, c’est l’inverse.` },
        { q: 'Quand faut-il un site sur mesure ?', a: `Quand vos règles commandent : une livraison, des prix ou des comptes clients qui ne ressemblent à ceux de personne, un lien avec votre logiciel de gestion, une plateforme de réservation ou une place de marché. Un site sur mesure ne contient que ce qu’il vous faut, mais tout y est à construire, et il lui faut quelqu’un pour l’entretenir. Si un outil standard couvre votre besoin, commencez par lui.` },
        { q: 'Qu’est-ce que je possède avec WordPress, avec une boutique hébergée et avec un site sur mesure ?', a: `Dans les trois cas, le nom de domaine s’il est déposé à votre nom, et vos contenus. Avec un logiciel installé comme WordPress, vous louez l’hébergement, et le site entier se copie ailleurs. Avec une boutique hébergée, l’hébergement, le logiciel et le thème font partie du service : vous emportez votre nom de domaine et ce que l’export sait sortir. Sur mesure, le code et le design sont à vous si le contrat l’écrit et s’ils vous ont été remis. Les conditions précises se lisent sur les pages de chaque outil et dans votre contrat.` },
        { q: 'Peut-on créer un site WordPress gratuit ?', a: `Le logiciel WordPress se télécharge librement. Un site a pourtant besoin d’un nom de domaine, d’un hébergement, parfois d’un thème ou d’extensions sous licence, et du temps de la personne qui le monte puis l’entretient. Cette page ne donne aucun tarif : ils se lisent sur les pages de chaque outil et de chaque hébergeur.` },
        { q: 'Peut-on créer un site WordPress avec l’IA ?', a: `L’IA peut proposer un plan de pages, écrire un premier jet de textes, produire des images et aider à régler un thème. C’est utile pour démarrer. Elle ne décide pas ce que vous possédez, qui passera les mises à jour, ni si vos textes disent vrai : relisez tout, et gardez vos comptes à votre nom.` },
        { q: 'WordPress, WooCommerce et Shopify gèrent-ils le paiement à la livraison, la livraison par wilaya et le paiement en ligne en Algérie ?', a: `Cette page ne le dit pas, volontairement : ce qu’un outil prend en charge dans un pays change, et se vérifie sur ses propres pages le jour où vous choisissez. Nommez le moyen de paiement et le transporteur que vous voulez, cherchez-les dans la documentation de l’outil, et demandez si le branchement existe déjà ou s’il faut le développer. Faites-vous montrer une commande complète, avec sa confirmation et son retour.` },
        { q: 'Combien d’extensions peut-on installer sur un site WordPress ?', a: `Il n’y a pas de bon nombre. Chaque extension est une pièce de plus à mettre à jour, qui peut gêner les autres et alourdir la page. La règle utile : une extension par besoin réel, une liste tenue à jour (à quoi sert chacune, qui l’a installée), et des mises à jour essayées sur une copie du site avant le site réel.` },
        { q: 'Peut-on commencer sur WordPress ou Shopify et passer au sur-mesure plus tard ?', a: `Oui, et c’est souvent le plus sage. Gardez dès le premier jour ce qui rend le déménagement possible : le nom de domaine à votre nom, la liste de vos adresses de pages, vos contenus hors du site, un export régulier des clients et des commandes, et la liste de ce que vous avez ajouté. Le jour du passage, chaque ancienne adresse renvoie vers la nouvelle.` },
        { q: 'Comment comparer un devis WordPress, un devis Shopify et un devis sur mesure ?', a: `Demandez aux trois de répondre aux douze mêmes lignes : ce qui est construit, l’outil et pourquoi, ce qui est acheté une fois et ce qui se paie ensuite, les comptes et à quel nom, les extensions ou applications prévues, le paiement et la livraison, les langues, l’écran d’édition, la vitesse et les moteurs de recherche, la maintenance, la sortie, et la recette. Ensuite seulement, ils se lisent côte à côte.` },
        { q: 'Qui peut créer un site WordPress, une boutique en ligne ou un site sur mesure en Algérie, et combien cela coûte-t-il ?', a: `Un site WordPress ou une boutique hébergée se demandent à une agence web ou à un indépendant qui en a l’habitude. Une plateforme écrite pour vous se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une plateforme web, une application mobile ou un logiciel sur mesure ; pour un site vitrine seul, une agence web sera mieux placée. Cette page ne donne aucun prix : il dépend de ce qui est construit, de l’outil et de l’entretien, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Trois questions avant de choisir : qu’est-ce que j’achète, qu’est-ce que je possède, et qui s’en occupe ensuite.' },
      { after: 3, text: 'Le nom de domaine à votre nom est la seule chose que vous emportez toujours.' },
    ],
    cta: { eyebrow: 'Votre site ou votre plateforme', title: 'Parlons de ce que votre site doit faire', body: 'Envoyez trois lignes : ce que vous vendez ou proposez, l’outil déjà en place, et ce qui vous bloque aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/', kind: '2027', name: 'Créer un journal en ligne : site d’actualité, magazine, application' },
      { href: L.ecommerce, kind: 'E-commerce', name: 'Créer un site e-commerce : paiement à la livraison, livraison par wilaya, retours' },
      { href: L.vitrine, kind: 'Site vitrine', name: 'Le site vitrine qui ne ramène aucune demande' },
      { href: L.ia, kind: 'IA', name: 'Créer un site internet avec l’IA : outil gratuit ou agence' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Maintenance d’un site web : ce qu’il faut faire chaque mois' },
      { href: L.multilingue, kind: 'Langues', name: 'Site multilingue : arabe, français, anglais, une adresse par langue' },
      { href: L.refonte, kind: 'Refonte', name: 'Refaire son site sans perdre Google' },
      { href: L.cahier, kind: 'Cahier des charges', name: 'Cahier des charges d’un site web : exemple rempli, trois devis' },
      { href: L.domaine, kind: 'Comptes', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.paiement, kind: 'Paiement', name: 'Intégrer le paiement en ligne dans une application' },
      { href: '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/', kind: 'Association', name: 'Site web pour association : adhérents, cotisations, événements, logiciel de gestion' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre site ou de votre plateforme' },
    ] },
  },
  en: {
    kind: 'Creating a WordPress site · WordPress, Shopify or custom · Website and online shop · Algeria · 2027', title: 'Creating a WordPress site in Algeria (2027): WordPress, Shopify or a custom site, how to choose, what you own and what each choice asks of you afterwards',
    dek: 'Creating a WordPress site in Algeria (“créer un site WordPress”): when it is the right choice, when a hosted shop such as Shopify is, when a custom site is needed, and how to decide. What the three really are, in plain words; what you own and what you rent; what each does well without effort, and where it starts to ask for some; eight needs sorted; extensions that pile up; speed on a phone; each month’s updates; search engines; online payment, to check on the day you choose; the screen of the person who updates the site; the middle paths; twelve lines to read three quotes side by side; what goes wrong, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '19 min read', author: 'Symloop', about: ['Creating a WordPress site', 'Create a site with WordPress', 'WordPress or Shopify', 'Shopify or WooCommerce', 'Create a Shopify site', 'Custom WordPress site', 'Free WordPress site', 'WordPress site with AI'],
    intro: [
      `**Creating a WordPress site (“créer un site WordPress” in French) is the right choice when your site is mostly pages and articles that you want to edit yourself, and someone takes care of the updates every month.** A hosted shop such as Shopify fits when selling is the heart of the site and your needs are common ones. A custom site is justified when your way of selling or working fits neither.`,
      `This page is for the head of a company or the owner of a shop in Algeria who wants a website or an online shop, has heard of WordPress and Shopify, and searches for “créer un site WordPress”, “créer un site avec WordPress”, “WordPress ou Shopify”, “Shopify ou WooCommerce” or “custom WordPress site”. It says what each way really is, what you own in each case, and how to decide.`,
      `**It gives no price, no subscription rate and no market figure. It does not say what WordPress, WooCommerce or Shopify support in Algeria (payment methods, currencies, apps, carriers): that changes, and is checked on each tool’s own pages on the day you choose. It covers neither tax nor law. Every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'The site nobody dares to update, the shop where delivery is missing, the three quotes: three scenes', body: [
        `Here are three situations built for the example. Everything in them is invented: they are constructed examples. Many owners will still recognise their own.`,
      ], list: [
        `**The site nobody dares to update.** In this constructed example, it was installed three years ago, with a theme and about twenty extensions. Since then, the person who set it up has moved on, which is normal. Nobody has the administrator password, updates frighten everyone, and the site is slow on a phone.`,
        `**The shop where delivery is missing.** The owner opens a shop on an online service. It looks good, and it works. At the end, he finds that the way his customers pay and receive their orders here has to be added piece by piece: cash on delivery, delivery by wilaya, confirmation by phone, returns.`,
        `**The three quotes.** Three proposals arrive. One says “WordPress”, another “Shopify”, the third “custom”. They do not talk about the same things, and cannot be compared.`,
      ], after: [
        `None of these scenes comes from a fault. The site was installed properly, the shop was opened properly, and the three quotes are honest. What was missing, each time, was an answer to three questions asked beforehand: what am I buying, what do I own, and who looks after it afterwards. This page answers them.`,
      ] },
      { heading: 'The short answer: creating a WordPress site, opening a hosted shop or having a custom site written', body: [
        `There is no best tool. There is a tool that fits what you want to do, and the person who will look after it.`,
      ], list: [
        `**Creating a WordPress site fits** a brochure site, a blog, a catalogue without payment or a small shop, when you want to edit the pages yourself and someone runs the updates every month.`,
        `**A hosted shop, such as Shopify, fits** when selling is the heart of the site, your needs are common ones, and you would rather rent a service than maintain software. Check first, on its own pages, that it can do what your customers expect here.`,
        `**A custom site is justified** when your rules are in command: delivery, prices or customer accounts unlike anyone else’s, a link with your management software, a booking platform or a marketplace.`,
        `**When in doubt, start with a standard tool.** You will learn what you really need. Just keep what makes a move possible: your domain name in your name, your content, and an export of your customers and your orders.`,
      ], after: [
        `**Who can do it in Algeria?** A WordPress site or a hosted shop is asked of a web agency or a freelancer used to it. A platform written for you is asked of a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for a web platform, a mobile app or custom software; this page also points to sourced lists of agencies and companies, with no ranking.`,
        `Whether you searched for “créer un site avec WordPress”, “WordPress ou Shopify” or “custom WordPress site”, what follows details each point. It starts with what the three really are.`,
      ] },
      { heading: 'What WordPress, Shopify and a custom site really are, in plain words', body: [
        `The three words do not name the same kind of thing. That is why the quotes cannot be compared.`,
      ], list: [
        `**WordPress: software you install.** It is content management software. It is installed on hosting that you choose. A theme gives it its look, and extensions add functions to it: a form, a gallery, a shop.`,
        `**WooCommerce: an extension of WordPress.** It adds a shop to a WordPress site: products, a basket, orders. “Shopify or WooCommerce” therefore comes down to asking: a rented shop, or a shop installed at home.`,
        `**Shopify: an online service you rent.** The shop lives on the provider’s platform. You take care of neither the hosting nor the software updates: the provider does, and you use what it offers.`,
        `**A custom site: a site written for you.** Developers write the code from your needs. Nothing is planned in advance, so nothing is in excess, and everything you need has to be built.`,
      ], after: [
        `On this page, “WordPress” means the software you install yourself on hosting. Shopify is cited as an example of a hosted shop; there are others, which this page does not name.`,
        `The three do not exclude each other. One company can have a brochure site on a standard tool and, beside it, a custom platform for its customers. What follows compares what you own in each case.`,
      ] },
      { heading: 'What you own, what you rent, and how you leave', body: [
        `A site is made of six things: a domain name, hosting, software or code, a design, content, and the data of your customers and your orders. On each way, some are yours and others are rented.`,
        `**Choose one of the three ways: the drawing shows the site as a house, what is yours, what is rented, and what you take with you the day you leave.**`,
      ], visual: 'maison', after: [
        `This drawing is a constructed example: it describes three families of tools, not the conditions of a given tool. Each tool’s conditions are read on its own pages, and those of a custom site in your contract.`,
        `Leaving means taking these six things back and putting them somewhere else. With installed software, the whole site is copied to another host: [changing host with no downtime](${L.changer}). With a hosted shop, you take your domain name and what the export can bring out. With a custom site, you take everything, if the code, the access and the documentation were handed over. Here are the six things, one by one.`,
      ], ordered: [
        `**The domain name.** It must be registered in your company’s name, in all three cases. It is the only thing you always take with you. The detail: [domain name and hosting, who owns what](${L.domaine}).`,
        `**The hosting.** With installed software or a custom site, you rent it from a host, on an account in your name. With a hosted shop, it is part of the service.`,
        `**The software or the code.** Installed software is copied from one host to another. The software of a hosted shop stays with its provider. The code of a custom site is yours if the contract says so, and if it was handed over to you.`,
        `**The design.** On a standard tool, it is a theme, with its licence. On a hosted shop, the theme stays on the platform. On a custom site, the design is made for you: have it written that it belongs to you.`,
        `**The content.** Your texts, your photos, your product sheets. They are yours in all three cases. Keep a copy of them outside the site.`,
        `**The customers and the orders.** This is the data worth the most. Ask to see, before choosing, how it is exported: in which file, and with which columns.`,
      ] },
      { heading: 'What each of the three ways does well, without effort', body: [
        `Each way has a ground where it is simply the right answer.`,
      ], list: [
        `**WordPress: publishing.** Pages, articles, photos, a menu. A non-technical person learns to edit a page. Many themes and extensions exist, and many providers know it.`,
        `**A hosted shop: selling quickly.** The catalogue, the basket, the order and the management space are there from the opening. Hosting and software updates are not your business.`,
        `**Custom work: fitting your rules.** Your delivery zones, your prices per type of customer, your order steps, your languages, your management software: the site does what you do, in your words.`,
      ], after: [
        `If your need fits in the first or the second line, a standard tool is enough, and that is good news. A brochure site that brings in requests depends far more on its pages than on its tool: [the brochure site that brings in no request](${L.vitrine}).`,
      ] },
      { heading: 'Where each one starts to ask for effort', body: [
        `Each way also has a point where it starts to ask for time. Better to know it beforehand.`,
      ], list: [
        `**WordPress: when extensions accumulate.** Each added function is one more part, written by another publisher, to update and to watch. Beyond a certain number, nobody knows any more what each one does.`,
        `**A hosted shop: when you need what the platform does not offer where you are.** A payment method, a carrier, a delivery rule, a language. Then it takes one more app, a workaround, or giving up. Check beforehand, on the tool’s pages.`,
        `**Custom work: when someone is needed to maintain it.** A site written for you does not update itself. It needs documentation, access in your name, and a person or a company that knows it.`,
      ], after: [
        `None of these points is a flaw. They are the conditions of each way. The next two sections make them concrete: eight needs sorted, then what happens when extensions pile up.`,
      ] },
      { heading: 'Eight needs sorted: from the brochure site to the marketplace', body: [
        `Here are eight common needs, and the way that most often fits them. This sorting is a constructed example: it shows a line of reasoning, not a rule.`,
        `**Switch your needs on: in each of the three towers, a floor appears, ready in the tool, to add or to check, or to build.**`,
      ], visual: 'besoins', after: [
        `In this constructed example, six needs are offered, and two are on at the start: the shop, then cash on delivery with delivery by wilaya. The tower of installed software then shows two floors to add or to check; that of the rented shop, one floor ready and one floor to add or to check; that of custom work, two floors to build.`,
        `“To add or to check” means: the tool may already offer it, or an extension does. That is read on its own pages, on the day you choose. The drawing does not say what a given tool can do. Here are the eight needs, one by one.`,
      ], ordered: [
        `**A brochure site.** A few pages, a form, your contact details. A WordPress site fits very well. Custom work only makes sense if this site is part of a wider platform.`,
        `**A blog.** Publishing articles is what WordPress does most simply.`,
        `**A catalogue without payment.** Products, sheets, a request for a quote. A WordPress site fits; so does a hosted shop, if you plan to sell online later.`,
        `**A small shop.** Few products, common needs. A hosted shop, or WordPress with WooCommerce: choose according to the person who will look after it.`,
        `**A shop with cash on delivery and delivery by wilaya.** This is how many customers pay and receive their orders here, and it is the need that asks for the most checks: rates per wilaya, confirmation by phone, returns, refused parcels. On a standard tool, each point is added and configured. When your rules become numerous, custom work takes the advantage back. The detail: [creating an e-commerce site in Algeria](${L.ecommerce}).`,
        `**A site in Arabic, French and English.** All three ways can do it. The question is whether every page, every button and every message exists in each language, each at its own address. On a standard tool, it is a function to add or to check. The detail: [the multilingual site](${L.multilingue}).`,
        `**A customer area linked to your management software.** The customer sees orders, invoices and balance as they are in your software. The link between the two is development, whatever the way. It is often the first reason to have a site written.`,
        `**A booking platform or a marketplace.** Several sellers or providers, availability, commissions, accounts of several types. It is no longer a site: it is software. It is built. Where to start: [creating an online platform](${L.plateforme}).`,
      ] },
      { heading: 'The extensions of a WordPress site: what piles up, month after month', body: [
        `An extension meets a need with nothing to have developed. That is the strength of WordPress. Each extension is also a part written by another publisher, with its own rhythm of updates.`,
        `**Change the number of extensions: the pile grows, and with it the month’s work, the parts that can get in each other’s way and the weight of the page on a phone.**`,
      ], visual: 'pile', after: [
        `In this constructed example, each extension publishes one update a month: that is an assumption of the drawing, not a measurement. With 5 extensions, that makes 5 updates to try each month and 10 pairs of extensions that can get in each other’s way. With 20 extensions, still in this constructed example: 20 updates and 190 pairs. With 30: 30 updates and 435 pairs.`,
        `The number of pairs is a simple calculation: each extension can get in the way of each of the others. It does not say how many conflicts you will have. It says why, beyond a certain number, nobody can try everything by hand any more. The weight of the page is drawn with no unit: it depends on each extension, and is measured on your site. Here is what keeps a pile low.`,
      ], ordered: [
        `**One extension per real need.** Before installing one, write the need in one sentence. If an extension already there covers it, do not add another.`,
        `**A list kept up to date.** For each one: what it is for, who installed it, when, and whether it has a licence to renew.`,
        `**Remove what is no longer used.** An extension switched off but left in place is still a part to watch. It is deleted, after a backup.`,
        `**Try updates on a copy.** Not on the site your customers see.`,
        `**Watch what the publisher does.** An extension its publisher no longer updates is to be replaced, calmly, before it causes a problem.`,
      ] },
      { heading: 'Speed on a phone, and what slows a site down', body: [
        `Many of your visitors open the site on a phone, sometimes with an average connection. A slow site loses them before they have read anything. All three ways can give a fast site, or a slow one.`,
      ], list: [
        `**Images that are too heavy.** A photo straight from the camera, displayed small: a cause found on all three ways.`,
        `**Scripts that accumulate.** Each extension, each app, each measuring or chat tool adds files to download.`,
        `**A theme that does everything.** A theme planned for every use loads many things your site does not use.`,
        `**Fonts and animations.** Several fonts, background videos, carousels: pretty on a large screen, heavy on a phone.`,
        `**The hosting.** Hosting that is too tight, or far from your visitors, answers slowly, whatever the site.`,
        `**Custom work done badly.** A site written for you can be very light, since it contains only what is needed. It can also be heavy if nobody cared.`,
      ], after: [
        `This page gives no loading time: it is measured, on your site, with an ordinary phone and an ordinary connection. Ask your provider for that measurement, before and after delivery. The weight of pages is covered here: [the brochure site, weight of pages and contact on every screen](${L.vitrine}).`,
      ] },
      { heading: 'Security and updates: a job for every month', body: [
        `A site is never “finished”. What changes from one way to another is who does the work.`,
      ], list: [
        `**On a WordPress site, it is you.** Or the person you put in charge: the software, the theme, each extension, then the backups and a restore test.`,
        `**On a hosted shop, the provider maintains its platform.** What is left to you is the apps you added, your team’s access, and your own copies of the content and the data.`,
        `**On a custom site, it is written in a maintenance contract.** Or nobody does it. There is no third case.`,
        `**In all three cases: access.** One account per person, no shared password, and an administrator account in the company’s name, whose password is kept in a known place.`,
        `**In all three cases: what expires.** The domain name, the certificate, a licence, a subscription. Each date is written down, with the name of the person in charge.`,
      ], after: [
        `That is the subject of a whole page: [website maintenance, what to do every month](${L.maintenance}).`,
      ] },
      { heading: 'Google and search engines: all three can do well, or badly', body: [
        `A search engine reads pages, not a tool. What counts is what they contain, and how they are arranged. All three ways can do it well, or badly.`,
      ], list: [
        `**Clean addresses.** One readable address per page, which does not change. When it has to change, the old one sends to the new one.`,
        `**A title and a description per page.** Written by you, different from one page to the next.`,
        `**One address per language.** The Arabic page, the French page and the English page each have their own, and point to each other.`,
        `**Content the engine can read.** The text is in the page, not only in an image or behind a button.`,
        `**Light pages.** That is the subject of the section on speed.`,
        `**An up-to-date sitemap.** And the pages you do not want in the results, clearly excluded.`,
      ], after: [
        `Ask to see these six points on a site your provider has already delivered, whatever the way. If you change tool, addresses are the point not to miss: [rebuilding your site without losing Google](${L.refonte}).`,
      ] },
      { heading: 'Taking payments online: what to check on the day you choose', body: [
        `A site can take payment in two ways: on delivery, or online. The first is a matter of organisation. The second depends on what the chosen tool can connect.`,
        `**This page does not list the payment methods that WordPress, WooCommerce or Shopify support in Algeria.** That changes, and a list written here would be wrong one day. Check on the tool’s pages, on the day you choose.`,
      ], list: [
        `**Which payment method do you want to offer?** Name it. Then look for it, by name, in the tool’s documentation.`,
        `**Does the connection already exist, or does it have to be developed?** An extension or an app that exists is not the same thing as development to be ordered.`,
        `**Who maintains it?** A payment connection gets updated too.`,
        `**What happens when a payment fails, or arrives twice?** Ask to see it, not to hear about it.`,
        `**Is cash on delivery treated as a real payment method?** With the confirmation, the tracking of the parcel, the collection by the courier and the return.`,
      ], after: [
        `How an online payment works, step by step: [integrating online payment into an application](${L.paiement}). To place the players, see the sourced list of [online payment solutions](${L.listPay}).`,
      ] },
      { heading: 'Who updates the content every week, and what that person’s screen looks like', body: [
        `A site lives if someone adds things to it: a product, a price, a photo, a piece of news. That person is almost never the one who signed the quote.`,
      ], list: [
        `**Name that person before choosing.** A sales assistant, an assistant, the owner: that person will say whether the tool is simple.`,
        `**Have them try the editing screen.** Adding a product with its photos, changing a price, publishing a page in Arabic: a few minutes in front of the screen are worth more than a demonstration.`,
        `**On a WordPress site**, the editing screen is that of the software, plus the settings of the theme and of each extension. The more extensions, the more menus.`,
        `**On a hosted shop**, the screen is the same for all the service’s customers: clear for what is planned, with no grip on the rest.`,
        `**On a custom site**, the administration screen is built too. It can be very simple, since it shows only your fields. But it has to be asked for: a site delivered with no editing screen forces you to call a developer to change a price.`,
        `**On a phone.** If that person works on a phone, try the editing screen on a phone.`,
      ], after: [
        `This point decides the fate of a site more often than the choice of tool. A site nobody dares to edit grows old, whatever the way chosen.`,
      ] },
      { heading: '“Free WordPress site”, “WordPress site with AI”: what these words mean', body: [
        `These searches come up often. Here is what lies behind them.`,
      ], list: [
        `**“Free”.** The WordPress software can be downloaded freely. A site, though, needs a domain name, hosting, sometimes a theme or extensions under licence, and above all someone’s time. This page gives no rate: they are read on the pages of each tool and each host.`,
        `**“With AI”.** AI can propose a plan of pages, write a first draft of texts, produce images, help configure a theme. That is useful to get started. It does not decide in your place what you own, who runs the updates, or whether your texts are true.`,
        `**“Without coding”.** It is possible on standard tools, and it is their reason for being. The limit comes when your need goes beyond what the tool plans for.`,
      ], after: [
        `These subjects have their own pages: [creating a website with AI, free tool or agency](${L.ia}), and, for applications, [the no-code application, what holds and where the wall is](${L.nocode}). For a single sales page: [the landing page](${L.landing}).`,
      ] },
      { heading: 'The middle paths: WordPress for content, a custom module, or starting standard', body: [
        `The choice is not always one or the other. Three set-ups mix the ways.`,
      ], list: [
        `**WordPress for content, a custom front.** Your team writes in the WordPress editing screen, which it knows. The pages the visitor sees are written to measure and read that content. You keep a simple screen and a light front. In exchange, there are two parts to maintain.`,
        `**A standard shop, a custom module beside it.** The shop does the catalogue, the basket and the order. A small tool written for you does what it does not: working out your delivery charges, the link with your stock, sending orders to your carrier. The shop has to allow that link: check it on its pages.`,
        `**Start standard, move later.** It is often the wisest. You sell, you learn, then you have built what you really need.`,
      ], after: [
        `So that this move stays possible, keep five things from the first day.`,
      ], ordered: [
        `**The domain name in your name.** It will follow, whatever the tool.`,
        `**Your page addresses.** Keep the list: on moving day, each old address will have to send to the new one.`,
        `**Your content outside the site.** The original texts and photos, in a folder of your own.`,
        `**A regular export of customers and orders.** In a file you know how to open.`,
        `**The list of what you added.** Extensions, apps, settings: it is the specification for what comes next.`,
      ] },
      { heading: 'Reading three quotes side by side: twelve lines to ask for in each', body: [
        `A “WordPress” quote, a “Shopify” quote and a “custom” quote cannot be compared line by line: they do not put the same things in the same places. Ask each one to answer the same twelve lines. Then they read side by side.`,
      ], after: [
        `A filled-in example, which makes quotes comparable: [the specification for a website](${L.cahier}). And for the choice of provider: [the web development agency, how to choose](${L.agenceweb}).`,
      ], ordered: [
        `**What is built.** The list of pages and functions, in writing. What is not in it is not included.`,
        `**The tool, and why that one.** Installed software, a rented service, or code written for you.`,
        `**What is bought once, and what is paid afterwards.** Subscriptions, theme and extension licences, hosting, domain name: each line with its rhythm.`,
        `**The accounts.** Domain name, hosting, shop account, payment accounts: opened in whose name?`,
        `**The extensions or apps planned.** Their list, and what each one is for.`,
        `**Payment and delivery.** Which payment methods, which delivery rules, which returns: already available, to add, or to develop?`,
        `**The languages.** Which ones, on which pages, at which addresses, and who translates.`,
        `**The editing screen.** Who will edit what, and a demonstration of that screen.`,
        `**Speed and search engines.** What is measured at delivery, and how.`,
        `**Maintenance.** Who runs the updates, who backs up, who tests the restore, and what happens in case of an outage.`,
        `**The way out.** What you get back if you change provider or tool: code, content, data, access, documentation.`,
        `**Acceptance.** How you check, point by point, that what is delivered is what was written.`,
      ] },
      { heading: 'What goes wrong: four mistakes', body: [
        `Sites that end badly look alike, on all three ways.`,
      ], list: [
        `**One more extension for every small gap.** In our constructed example, the site has about twenty. It works, but nobody knows any more what holds it together.`,
        `**A theme bought, never updated.** It was configured once, then forgotten. Its licence was not renewed, and its updates no longer come through.`,
        `**A shop that cannot export its orders.** As long as all goes well, nobody notices. The day the tool has to change or management software has to be connected, the orders are stuck.`,
        `**A custom site delivered with no documentation and no access.** The code exists, but nobody else can take it over, and the accounts are in a name that is not the company’s.`,
      ], after: [
        `None of these mistakes is technical. They are settled by four decisions taken at the start: a list of extensions, an update date, an export test, and accounts in the company’s name. If access is already lost: [taking back control of your domain name and hosting](${L.domaine}).`,
      ] },
      { heading: 'The best agencies to create a website and the best companies to develop a platform: how to judge', body: [
        `Which is the best agency to create a WordPress site in Algeria, and which is the best company to develop a custom site? We rank nobody here: the answer depends on the way chosen, your selling rules and the person who will run the site. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Top website creation agencies in Algeria](${L.topweb}): agencies, with checkable delivered sites.`,
        `[Web agencies in Algeria](${L.agences}): a sourced list of web agencies.`,
        `[Create an online store in Algeria](${L.listShop}): a sourced list of platforms to create an online store.`,
        `[Web hosting and cloud in Algeria](${L.hebergeurs}): a sourced list of web hosting and cloud providers.`,
        `[Online payment solutions in Algeria](${L.listPay}): a sourced list of online payment solutions.`,
        `[.dz domain names](${L.dz}): accredited registrars, and figures.`,
      ], after: [
        `To judge a provider, whatever the way, eight questions are worth more than a ranking.`,
      ], ordered: [
        `**Which tool do you propose, and why not the other two?** A good answer talks about your need, not about the tool.`,
        `**Can you show a delivered site, on a phone?** Open it yourself, away from the office.`,
        `**In whose name will the domain name, the hosting and the accounts be opened?** The expected answer: your company’s.`,
        `**Which extensions or apps do you plan, and who will update them?** Ask for the list, and what each one does.`,
        `**Who will edit the content, and on which screen?** Have the person concerned try that screen.`,
        `**How are cash on delivery, delivery by wilaya and returns handled?** Ask to see a complete order.`,
        `**How do we get out?** Ask for an export of customers and orders, and the list of what is handed over to you.`,
        `**What happens after delivery?** Who does what each month, and where it is written.`,
      ] },
      { heading: 'Symloop: a company to consult when you need a web platform or a site written for you', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The pages, the functions, the languages, the hosting, the takeover of content and orders and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If a standard tool already covers your need, start with it. For a brochure site alone, a web agency from the lists above will be better placed.`,
        `For the detail: [web platforms and custom software](${L.soft}), [mobile apps](${L.mobile}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: what you sell or offer, the tool already in place, and what is blocking you today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Creating a WordPress site: is it the right choice for my company?', a: `Yes, when your site is mostly pages and articles that you want to edit yourself: a brochure site, a blog, a catalogue without payment, a small shop. It only takes someone to look after the updates and the backups every month. When selling is the heart of the site, look at a hosted shop too; when your selling rules or your software are in command, look at a custom site.` },
        { q: 'WordPress or Shopify: which one to choose?', a: `They are two kinds of thing. WordPress is software you install on hosting and maintain; Shopify is an online shop service you rent, maintained by its provider. Choose by three questions: is selling the heart of the site, who will run the updates, and can the tool do what your customers expect here to pay and to be delivered. That last answer is read on each tool’s pages, on the day you choose.` },
        { q: 'Shopify or WooCommerce: what is the difference?', a: `WooCommerce is an extension that adds a shop to a WordPress site: the shop is installed at home, on your hosting, and you maintain it. Shopify is a rented shop: it lives on its provider’s platform, which maintains it. In the first case you own more and maintain more; in the second, it is the reverse.` },
        { q: 'When is a custom site needed?', a: `When your rules are in command: delivery, prices or customer accounts unlike anyone else’s, a link with your management software, a booking platform or a marketplace. A custom site contains only what you need, but everything in it has to be built, and it needs someone to maintain it. If a standard tool covers your need, start with it.` },
        { q: 'What do I own with WordPress, with a hosted shop and with a custom site?', a: `In all three cases, the domain name if it is registered in your name, and your content. With installed software such as WordPress, you rent the hosting, and the whole site can be copied elsewhere. With a hosted shop, the hosting, the software and the theme are part of the service: you take your domain name and what the export can bring out. With a custom site, the code and the design are yours if the contract says so and if they were handed over to you. The precise conditions are read on each tool’s pages and in your contract.` },
        { q: 'Can a WordPress site be created for free?', a: `The WordPress software can be downloaded freely. A site still needs a domain name, hosting, sometimes a theme or extensions under licence, and the time of the person who sets it up and then maintains it. This page gives no rate: they are read on the pages of each tool and each host.` },
        { q: 'Can a WordPress site be created with AI?', a: `AI can propose a plan of pages, write a first draft of texts, produce images and help configure a theme. That is useful to get started. It does not decide what you own, who will run the updates, or whether your texts are true: reread everything, and keep your accounts in your name.` },
        { q: 'Do WordPress, WooCommerce and Shopify handle cash on delivery, delivery by wilaya and online payment in Algeria?', a: `This page does not say, on purpose: what a tool supports in a country changes, and is checked on its own pages on the day you choose. Name the payment method and the carrier you want, look for them in the tool’s documentation, and ask whether the connection already exists or has to be developed. Have a complete order shown to you, with its confirmation and its return.` },
        { q: 'How many extensions can be installed on a WordPress site?', a: `There is no right number. Each extension is one more part to update, which can get in the way of the others and make the page heavier. The useful rule: one extension per real need, a list kept up to date (what each one is for, who installed it), and updates tried on a copy of the site before the real site.` },
        { q: 'Can we start on WordPress or Shopify and move to a custom site later?', a: `Yes, and it is often the wisest. Keep from the first day what makes the move possible: the domain name in your name, the list of your page addresses, your content outside the site, a regular export of customers and orders, and the list of what you added. On moving day, each old address sends to the new one.` },
        { q: 'How do I compare a WordPress quote, a Shopify quote and a custom quote?', a: `Ask all three to answer the same twelve lines: what is built, the tool and why, what is bought once and what is paid afterwards, the accounts and in whose name, the extensions or apps planned, payment and delivery, the languages, the editing screen, speed and search engines, maintenance, the way out, and acceptance. Only then do they read side by side.` },
        { q: 'Who can create a WordPress site, an online shop or a custom site in Algeria, and how much does it cost?', a: `A WordPress site or a hosted shop is asked of a web agency or a freelancer used to it. A platform written for you is asked of a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a web platform, a mobile app or custom software; for a brochure site alone, a web agency will be better placed. This page gives no price: it depends on what is built, on the tool and on the upkeep, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Three questions before choosing: what am I buying, what do I own, and who looks after it afterwards.' },
      { after: 3, text: 'The domain name in your name is the only thing you always take with you.' },
    ],
    cta: { eyebrow: 'Your site or your platform', title: 'Let’s talk about what your site has to do', body: 'Send three lines: what you sell or offer, the tool already in place, and what is blocking you today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/', kind: '2027', name: 'Create an online newspaper: news website, magazine, app' },
      { href: L.ecommerce, kind: 'E-commerce', name: 'Creating an e-commerce site: cash on delivery, delivery by wilaya, returns' },
      { href: L.vitrine, kind: 'Brochure site', name: 'The brochure site that brings in no request' },
      { href: L.ia, kind: 'AI', name: 'Creating a website with AI: free tool or agency' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Website maintenance: what to do every month' },
      { href: L.multilingue, kind: 'Languages', name: 'Multilingual site: Arabic, French, English, one address per language' },
      { href: L.refonte, kind: 'Redesign', name: 'Rebuilding your site without losing Google' },
      { href: L.cahier, kind: 'Specification', name: 'Website specification: a filled-in example, three quotes' },
      { href: L.domaine, kind: 'Accounts', name: 'Domain name and hosting: who owns what' },
      { href: L.paiement, kind: 'Payment', name: 'Integrating online payment into an application' },
      { href: '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/', kind: 'Associations', name: 'Website for an association: members, dues, events, management software' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your site or your platform' },
    ] },
  },
  ar: {
    kind: `إنشاء موقع ووردبريس · ووردبريس، شوبيفاي أم على المقاس · موقع ومتجر إلكتروني · الجزائر · ${I(2027)}`, title: 'إنشاء موقع ووردبريس في الجزائر (2027): ووردبريس أم شوبيفاي أم موقع على المقاس، كيف تختارون، ماذا تملكون، وماذا يطلب كل خيار بعد ذلك',
    dek: 'إنشاء موقع ووردبريس في الجزائر: متى يكون الاختيار المناسب، ومتى يكون متجر مستضاف مثل شوبيفاي هو المناسب، ومتى يلزم موقع على المقاس، وكيف تقرّرون. ما هي الثلاثة فعلاً، بكلمات بسيطة؛ ما تملكونه وما تستأجرونه؛ ما يُحسنه كل واحد دون جهد، وأين يبدأ في طلب الجهد؛ ثماني حاجات مرتّبة؛ الإضافات التي تتراكم؛ السرعة على الهاتف؛ تحديثات كل شهر؛ محركات البحث؛ الدفع عبر الإنترنت، ويُتحقَّق منه يوم الاختيار؛ شاشة من يحدّث الموقع؛ الطرق الوسطى؛ اثنا عشر سطراً لقراءة ثلاثة عروض أسعار جنباً إلى جنب؛ ما الذي يسوء، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(19)} دقيقة قراءة`, author: I('Symloop'), about: ['إنشاء موقع ووردبريس', 'إنشاء موقع بووردبريس', 'ووردبريس أم شوبيفاي', 'شوبيفاي أم ووكومرس', 'إنشاء متجر شوبيفاي', 'موقع ووردبريس على المقاس', 'إنشاء موقع ووردبريس مجاناً', 'إنشاء موقع ووردبريس بالذكاء الاصطناعي'],
    intro: [
      `**إنشاء موقع ووردبريس (${I('WordPress')}) هو الاختيار المناسب حين يكون موقعكم مكوَّناً أساساً من صفحات ومقالات تريدون تعديلها بأنفسكم، وحين يتكفّل شخص بالتحديثات كل شهر.** والمتجر المستضاف مثل شوبيفاي (${I('Shopify')}) يناسب حين يكون البيع قلب الموقع وتكون حاجاتكم معتادة. والموقع على المقاس مبرَّر حين لا تدخل طريقتكم في البيع أو في العمل في أي من الاثنين.`,
      `هذه الصفحة موجّهة إلى مسيّر مؤسسة أو صاحب محل في الجزائر يريد موقعاً إلكترونياً أو متجراً إلكترونياً، وسمع عن ووردبريس وشوبيفاي، ويبحث عن «إنشاء موقع ووردبريس» أو «ووردبريس أم شوبيفاي» أو «شوبيفاي أم ووكومرس» أو ${I('« créer un site WordPress »')} أو ${I('« WordPress ou Shopify »')}. وهي تقول ما هو كل طريق فعلاً، وما تملكونه في كل حالة، وكيف تقرّرون.`,
      `**وهي لا تعطي أي سعر، ولا أي تعريفة اشتراك، ولا أي رقم عن السوق. ولا تقول ما يدعمه ووردبريس أو ووكومرس (${I('WooCommerce')}) أو شوبيفاي في الجزائر (وسائل الدفع، والعملات، والتطبيقات، وشركات التوصيل): هذا يتغيّر، ويُتحقَّق منه في صفحات كل أداة يوم تختارون. ولا تتناول الجباية ولا القانون. وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'الموقع الذي لا يجرؤ أحد على تحديثه، والمتجر الذي ينقصه التوصيل، وعروض الأسعار الثلاثة: ثلاثة مشاهد', body: [
        `هذه ثلاث حالات مركَّبة للمثال. كل ما فيها مخترَع: هي أمثلة مركّبة. ومع ذلك سيعرف فيها كثير من المسيّرين حالتهم.`,
      ], list: [
        `**الموقع الذي لا يجرؤ أحد على تحديثه.** في هذا المثال المركّب، ثُبّت قبل ثلاث سنوات، مع قالب ونحو عشرين إضافة. ومنذ ذلك الوقت انتقل من أنشأه إلى عمل آخر، وهذا أمر عادي. ولا أحد عنده كلمة مرور المدير، والتحديثات تخيف الجميع، والموقع بطيء على الهاتف.`,
        `**المتجر الذي ينقصه التوصيل.** يفتح صاحب المحل متجراً على خدمة عبر الإنترنت. هو جميل، ويعمل. وفي النهاية يكتشف أن الطريقة التي يدفع بها زبائنه ويستلمون بها طلبياتهم هنا يجب أن تُضاف قطعة قطعة: الدفع عند الاستلام، والتوصيل حسب الولاية، والتأكيد بالهاتف، والمرتجعات.`,
        `**عروض الأسعار الثلاثة.** تصل ثلاثة عروض. الأول يقول «ووردبريس»، والثاني «شوبيفاي»، والثالث «على المقاس». وهي لا تتحدث عن الأشياء نفسها، ولا تُقارَن.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه خطأ أحد. الموقع ثُبّت جيداً، والمتجر فُتح جيداً، والعروض الثلاثة صادقة. والذي كان ناقصاً في كل مرة هو جواب عن ثلاثة أسئلة تُطرح قبل ذلك: ماذا أشتري، وماذا أملك، ومن يتكفّل به بعد ذلك. وهذه الصفحة تجيب عنها.`,
      ] },
      { heading: 'الجواب المختصر: إنشاء موقع ووردبريس، أو فتح متجر مستضاف، أو كتابة موقع على المقاس', body: [
        `لا توجد أداة هي الأفضل. توجد أداة تناسب ما تريدون فعله، وتناسب الشخص الذي سيتكفّل بها.`,
      ], list: [
        `**إنشاء موقع ووردبريس يناسب** موقعاً تعريفياً، أو مدوّنة، أو كتالوجاً دون دفع، أو متجراً صغيراً، حين تريدون تعديل الصفحات بأنفسكم وحين يُجري شخص التحديثات كل شهر.`,
        `**المتجر المستضاف، مثل شوبيفاي، يناسب** حين يكون البيع قلب الموقع، وتكون حاجاتكم معتادة، وتفضّلون استئجار خدمة على صيانة برنامج. تحقّقوا أولاً، في صفحاته هو، من أنه يستطيع ما ينتظره زبائنكم هنا.`,
        `**الموقع على المقاس مبرَّر** حين تفرض قواعدكم نفسها: توصيل أو أسعار أو حسابات زبائن لا تشبه ما عند غيركم، أو ربط ببرنامج التسيير عندكم، أو منصة حجز، أو سوق متعددة البائعين.`,
        `**عند الشك، ابدؤوا بأداة جاهزة.** ستعرفون ما تحتاجون إليه فعلاً. واحتفظوا فقط بما يجعل الانتقال ممكناً: اسم النطاق باسمكم، ومحتواكم، وتصدير لزبائنكم وطلبياتكم.`,
      ], after: [
        `**من يستطيع إنجازه في الجزائر؟** موقع ووردبريس أو المتجر المستضاف يُطلب من وكالة ويب أو من مستقل متعوّد عليه. والمنصة المكتوبة لكم تُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لمنصة ويب أو تطبيق جوال أو برنامج على المقاس؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر لوكالات وشركات، دون ترتيب.`,
        `سواء بحثتم عن «إنشاء موقع ووردبريس» أو «ووردبريس أم شوبيفاي» أو «موقع ووردبريس على المقاس»، فالبقية تفصّل كل نقطة. وهي تبدأ بما هي الثلاثة فعلاً.`,
      ] },
      { heading: 'ما هو ووردبريس وشوبيفاي والموقع على المقاس فعلاً، بكلمات بسيطة', body: [
        `الكلمات الثلاث لا تدل على النوع نفسه من الأشياء. ولهذا لا تُقارَن عروض الأسعار.`,
      ], list: [
        `**ووردبريس: برنامج يُثبَّت.** هو برنامج لتسيير المحتوى. يُثبَّت على استضافة تختارونها. والقالب يعطيه مظهره، والإضافات تزيده وظائف: استمارة، أو معرض صور، أو متجر.`,
        `**ووكومرس: إضافة لووردبريس.** تضيف متجراً إلى موقع ووردبريس: منتجات، وسلة، وطلبيات. فسؤال «شوبيفاي أم ووكومرس» يعني إذن: متجر مستأجَر، أم متجر مثبَّت عندكم.`,
        `**شوبيفاي: خدمة عبر الإنترنت تُستأجَر.** المتجر يعيش على منصة المزوّد. لا تتكفّلون بالاستضافة ولا بتحديثات البرنامج: المزوّد يتكفّل بها، وأنتم تستعملون ما يقدّمه.`,
        `**الموقع على المقاس: موقع مكتوب لكم.** مطوّرون يكتبون الكود انطلاقاً من حاجاتكم. لا شيء مهيَّأ مسبقاً، فلا شيء زائد، وكل ما تحتاجون إليه يُبنى.`,
      ], after: [
        `في هذه الصفحة، «ووردبريس» يعني البرنامج الذي يُثبَّت على استضافة. وشوبيفاي مذكور كمثال عن متجر مستضاف؛ وتوجد خدمات أخرى لا تسمّيها هذه الصفحة.`,
        `والثلاثة لا يُقصي بعضها بعضاً. قد يكون للمؤسسة نفسها موقع تعريفي على أداة جاهزة، وبجانبه منصة على المقاس لزبائنها. والبقية تقارن ما تملكونه في كل حالة.`,
      ] },
      { heading: 'ما تملكونه، وما تستأجرونه، وكيف ترحلون', body: [
        `الموقع مكوَّن من ستة أشياء: اسم نطاق، واستضافة، وبرنامج أو كود، وتصميم، ومحتوى، وبيانات زبائنكم وطلبياتكم. وفي كل طريق، بعضها ملككم وبعضها مستأجَر.`,
        `**اختاروا طريقاً من الطرق الثلاث: يُظهر الرسم الموقع على شكل بيت، وما هو ملككم، وما هو مستأجَر، وما تأخذونه يوم ترحلون.**`,
      ], visual: 'maison', after: [
        `هذا الرسم مثال مركّب: يصف ثلاث عائلات من الأدوات، لا شروط أداة بعينها. شروط كل أداة تُقرأ في صفحاتها هي، وشروط الموقع على المقاس في عقدكم.`,
        `والرحيل يعني أن تستعيدوا هذه الأشياء الستة وتضعوها في مكان آخر. مع برنامج مثبَّت، يُنسخ الموقع كله عند مستضيف آخر: [تغيير المستضيف دون انقطاع](${L.changer}). ومع متجر مستضاف، تأخذون اسم النطاق وما يستطيع التصدير إخراجه. ومع موقع على المقاس، تأخذون كل شيء، إذا سُلّم لكم الكود والصلاحيات والتوثيق. وهذه الأشياء الستة، واحداً واحداً.`,
      ], ordered: [
        `**اسم النطاق.** يجب أن يُسجَّل باسم مؤسستكم، في الحالات الثلاث. وهو الشيء الوحيد الذي تأخذونه دائماً. والتفصيل: [اسم النطاق والاستضافة، من يملك ماذا](${L.domaine}).`,
        `**الاستضافة.** مع برنامج مثبَّت أو موقع على المقاس، تستأجرونها عند مستضيف، على حساب باسمكم. ومع متجر مستضاف، هي ضمن الخدمة.`,
        `**البرنامج أو الكود.** البرنامج المثبَّت يُنسخ من مستضيف إلى آخر. وبرنامج المتجر المستضاف يبقى عند مزوّده. وكود الموقع على المقاس ملككم إذا كتب العقد ذلك، وإذا سُلّم لكم.`,
        `**التصميم.** على أداة جاهزة، هو قالب، برخصته. وعلى متجر مستضاف، يبقى القالب على المنصة. وعلى المقاس، التصميم مصنوع لكم: اطلبوا أن يُكتب أنه ملككم.`,
        `**المحتوى.** نصوصكم، وصوركم، وبطاقات منتجاتكم. هي ملككم في الحالات الثلاث. واحتفظوا بنسخة منها خارج الموقع.`,
        `**الزبائن والطلبيات.** هذه هي البيانات الأغلى. اطلبوا أن تروا، قبل الاختيار، كيف تُصدَّر: في أي ملف، وبأي أعمدة.`,
      ] },
      { heading: 'ما يُحسنه كل طريق من الطرق الثلاث، دون جهد', body: [
        `لكل طريق ميدان يكون فيه، ببساطة، الجواب المناسب.`,
      ], list: [
        `**ووردبريس: النشر.** صفحات، ومقالات، وصور، وقائمة. والشخص غير التقني يتعلّم تعديل صفحة. وتوجد قوالب وإضافات كثيرة، ويعرفه كثير من المزوّدين.`,
        `**المتجر المستضاف: البيع بسرعة.** الكتالوج والسلة والطلبية وفضاء التسيير موجودة منذ الفتح. والاستضافة وتحديثات البرنامج ليست شأنكم.`,
        `**العمل على المقاس: مطابقة قواعدكم.** مناطق التوصيل عندكم، وأسعاركم حسب نوع الزبون، ومراحل الطلبية، ولغاتكم، وبرنامج التسيير عندكم: الموقع يفعل ما تفعلونه، بكلماتكم.`,
      ], after: [
        `إذا كانت حاجتكم في السطر الأول أو الثاني، فأداة جاهزة تكفي، وهذا خبر جيد. والموقع التعريفي الذي يجلب الطلبات يتوقف على صفحاته أكثر بكثير مما يتوقف على أداته: [الموقع التعريفي الذي لا يجلب أي طلب](${L.vitrine}).`,
      ] },
      { heading: 'أين يبدأ كل طريق في طلب الجهد', body: [
        `ولكل طريق أيضاً نقطة يبدأ عندها في طلب الوقت. والأفضل معرفتها مسبقاً.`,
      ], list: [
        `**ووردبريس: حين تتراكم الإضافات.** كل وظيفة مضافة قطعة أخرى، كتبها ناشر آخر، تُحدَّث وتُراقَب. وبعد عدد معيّن، لا يعرف أحد ماذا تفعل كل واحدة.`,
        `**المتجر المستضاف: حين تحتاجون إلى ما لا تقدّمه المنصة عندكم.** وسيلة دفع، أو شركة توصيل، أو قاعدة توصيل، أو لغة. فيلزم تطبيق إضافي، أو حلّ التفافي، أو التخلي. تحقّقوا مسبقاً، في صفحات الأداة.`,
        `**العمل على المقاس: حين يلزم من يصونه.** الموقع المكتوب لكم لا يتحدّث وحده. يلزمه توثيق، وصلاحيات باسمكم، وشخص أو شركة تعرفه.`,
      ], after: [
        `لا نقطة من هذه النقاط عيب. هي شروط كل طريق. والقسمان التاليان يجعلانها ملموسة: ثماني حاجات مرتّبة، ثم ما يحدث حين تتراكم الإضافات.`,
      ] },
      { heading: 'ثماني حاجات مرتّبة: من الموقع التعريفي إلى السوق متعددة البائعين', body: [
        `هذه ثماني حاجات معتادة، والطريق الذي يناسبها في أغلب الأحيان. هذا الترتيب مثال مركّب: يُظهر طريقة تفكير، لا قاعدة.`,
        `**فعّلوا حاجاتكم: في كل برج من الأبراج الثلاثة يظهر طابق، جاهز في الأداة، أو يُضاف أو يُتحقَّق منه، أو يُبنى.**`,
      ], visual: 'besoins', after: [
        `في هذا المثال المركّب، تُقترَح ست حاجات، واثنتان مفعَّلتان في البداية: المتجر، ثم الدفع عند الاستلام مع التوصيل حسب الولاية. فيُظهر برج البرنامج المثبَّت طابقين يُضافان أو يُتحقَّق منهما؛ وبرج المتجر المستأجَر طابقاً جاهزاً وطابقاً يُضاف أو يُتحقَّق منه؛ وبرج العمل على المقاس طابقين يُبنيان.`,
        `و«يُضاف أو يُتحقَّق منه» يعني: قد تقدّمه الأداة من قبل، أو تقوم به إضافة. وهذا يُقرأ في صفحاتها هي، يوم الاختيار. والرسم لا يقول ما تستطيعه أداة بعينها. وهذه الحاجات الثماني، واحدة واحدة.`,
      ], ordered: [
        `**موقع تعريفي.** بضع صفحات، واستمارة، وبيانات الاتصال. موقع ووردبريس يناسب جداً. والعمل على المقاس لا معنى له إلا إذا كان هذا الموقع جزءاً من منصة أوسع.`,
        `**مدوّنة.** نشر المقالات هو ما يفعله ووردبريس بأبسط طريقة.`,
        `**كتالوج دون دفع.** منتجات، وبطاقات، وطلب عرض سعر. موقع ووردبريس يناسب؛ والمتجر المستضاف كذلك، إذا كنتم تنوون البيع عبر الإنترنت لاحقاً.`,
        `**متجر صغير.** منتجات قليلة، وحاجات معتادة. متجر مستضاف، أو ووردبريس مع ووكومرس: اختاروا حسب الشخص الذي سيتكفّل به.`,
        `**متجر بالدفع عند الاستلام والتوصيل حسب الولاية.** هكذا يدفع كثير من الزبائن ويستلمون طلبياتهم هنا، وهذه هي الحاجة التي تطلب أكثر تحقّق: الأسعار حسب الولاية، والتأكيد بالهاتف، والمرتجعات، والطرود المرفوضة. على أداة جاهزة، كل نقطة تُضاف وتُضبط. وحين تكثر قواعدكم، يستعيد العمل على المقاس أفضليته. والتفصيل: [إنشاء موقع تجارة إلكترونية في الجزائر](${L.ecommerce}).`,
        `**موقع بالعربية والفرنسية والإنجليزية.** الطرق الثلاث تستطيعه. والسؤال هو: هل توجد كل صفحة وكل زر وكل رسالة في كل لغة، ولكل لغة عنوانها. على أداة جاهزة، هذه وظيفة تُضاف أو يُتحقَّق منها. والتفصيل: [الموقع متعدد اللغات](${L.multilingue}).`,
        `**فضاء زبون مربوط ببرنامج التسيير عندكم.** يرى الزبون طلبياته وفواتيره ورصيده، كما هي في برنامجكم. والربط بين الاثنين تطوير، مهما كان الطريق. وهو في الغالب أول سبب لكتابة موقع.`,
        `**منصة حجز أو سوق متعددة البائعين.** عدة بائعين أو مقدّمي خدمات، وأوقات متاحة، وعمولات، وحسابات من عدة أنواع. لم يعد هذا موقعاً: هو برنامج. ويُبنى. ومن أين تبدؤون: [إنشاء منصة إلكترونية](${L.plateforme}).`,
      ] },
      { heading: 'إضافات موقع ووردبريس: ما الذي يتراكم، شهراً بعد شهر', body: [
        `الإضافة تلبّي حاجة دون تطوير أي شيء. وهذه قوة ووردبريس. وكل إضافة هي أيضاً قطعة كتبها ناشر آخر، بإيقاع تحديثاته الخاص.`,
        `**غيّروا عدد الإضافات: تكبر الكومة، ويكبر معها عمل الشهر، والقطع التي قد يعطّل بعضها بعضاً، ووزن الصفحة على الهاتف.**`,
      ], visual: 'pile', after: [
        `في هذا المثال المركّب، تنشر كل إضافة تحديثاً واحداً في الشهر: هذه فرضية الرسم، لا قياس. مع ${I(5)} إضافات، يكون ذلك ${I(5)} تحديثات تُجرَّب كل شهر و${I(10)} أزواج من الإضافات قد يعطّل بعضها بعضاً. ومع ${I(20)} إضافة، دائماً في هذا المثال المركّب: ${I(20)} تحديثاً و${I(190)} زوجاً. ومع ${I(30)}: ${I(30)} تحديثاً و${I(435)} زوجاً.`,
        `وعدد الأزواج حساب بسيط: كل إضافة قد تعطّل كل واحدة من الأخريات. وهو لا يقول كم تعارضاً سيقع عندكم. بل يقول لماذا، بعد عدد معيّن، لا يستطيع أحد أن يجرّب كل شيء باليد. ووزن الصفحة مرسوم دون وحدة: يتوقف على كل إضافة، ويُقاس على موقعكم. وهذا ما يُبقي الكومة منخفضة.`,
      ], ordered: [
        `**إضافة واحدة لكل حاجة حقيقية.** قبل تثبيت إضافة، اكتبوا الحاجة في جملة. وإذا كانت إضافة موجودة تغطيها، فلا تضيفوا أخرى.`,
        `**قائمة محدَّثة.** لكل واحدة: لماذا وُضعت، ومن ثبّتها، ومتى، وهل لها رخصة تُجدَّد.`,
        `**حذف ما لم يعد ينفع.** الإضافة المعطَّلة المتروكة في مكانها تبقى قطعة تُراقَب. تُحذف، بعد نسخة احتياطية.`,
        `**تجريب التحديثات على نسخة.** لا على الموقع الذي يراه زبائنكم.`,
        `**متابعة ما يفعله الناشر.** الإضافة التي لم يعد ناشرها يحدّثها تُستبدل، بهدوء، قبل أن تسبّب مشكلة.`,
      ] },
      { heading: 'السرعة على الهاتف، وما الذي يُبطئ الموقع', body: [
        `كثير من زوّاركم يفتحون الموقع على هاتف، وأحياناً باتصال متوسط. والموقع البطيء يخسرهم قبل أن يقرؤوا شيئاً. والطرق الثلاث قد تعطي موقعاً سريعاً، أو موقعاً بطيئاً.`,
      ], list: [
        `**الصور الثقيلة.** صورة كما خرجت من آلة التصوير، معروضة بحجم صغير: سبب يوجد في الطرق الثلاث.`,
        `**السكريبتات التي تتراكم.** كل إضافة، وكل تطبيق، وكل أداة قياس أو محادثة تزيد ملفات تُحمَّل.`,
        `**قالب يفعل كل شيء.** القالب المهيَّأ لكل الاستعمالات يحمّل أشياء كثيرة لا يستعملها موقعكم.`,
        `**الخطوط والحركات.** عدة خطوط، وفيديوهات في الخلفية، وشرائح متحركة: جميلة على شاشة كبيرة، وثقيلة على الهاتف.`,
        `**الاستضافة.** الاستضافة الضيقة، أو البعيدة عن زوّاركم، تجيب ببطء، مهما كان الموقع.`,
        `**العمل على المقاس حين يُنجَز بلا عناية.** الموقع المكتوب لكم قد يكون خفيفاً جداً، لأنه لا يحتوي إلا اللازم. وقد يكون ثقيلاً إذا لم يهتم بذلك أحد.`,
      ], after: [
        `هذه الصفحة لا تعطي أي زمن تحميل: هو يُقاس، على موقعكم، بهاتف عادي واتصال عادي. اطلبوا هذا القياس من مزوّدكم، قبل التسليم وبعده. ووزن الصفحات مشروح هنا: [الموقع التعريفي، وزن الصفحات والتواصل في كل شاشة](${L.vitrine}).`,
      ] },
      { heading: 'الأمان والتحديثات: عمل كل شهر', body: [
        `الموقع لا «ينتهي» أبداً. والذي يتغيّر من طريق إلى آخر هو من يقوم بالعمل.`,
      ], list: [
        `**على موقع ووردبريس، أنتم.** أو الشخص الذي تكلّفونه: البرنامج، والقالب، وكل إضافة، ثم النسخ الاحتياطية وتجربة استرجاع.`,
        `**على متجر مستضاف، المزوّد يصون منصته.** ويبقى لكم التطبيقات المضافة، وصلاحيات فريقكم، ونسخكم الخاصة من المحتوى والبيانات.`,
        `**على موقع على المقاس، ذلك مكتوب في عقد صيانة.** أو لا يقوم به أحد. ولا توجد حالة ثالثة.`,
        `**في الحالات الثلاث: الصلاحيات.** حساب لكل شخص، ولا كلمة مرور مشتركة، وحساب مدير باسم المؤسسة، كلمة مروره محفوظة في مكان معروف.`,
        `**في الحالات الثلاث: ما تنتهي صلاحيته.** اسم النطاق، والشهادة، ورخصة، واشتراك. كل تاريخ مكتوب، مع اسم الشخص المكلَّف به.`,
      ], after: [
        `وهذا موضوع صفحة كاملة: [صيانة الموقع الإلكتروني، ما يجب فعله كل شهر](${L.maintenance}).`,
      ] },
      { heading: `${I('Google')} ومحركات البحث: الثلاثة قد تُحسن، أو تُسيء`, body: [
        `محرك البحث يقرأ صفحات، لا أداة. والمهم ما تحتويه، وكيف هي مرتّبة. والطرق الثلاث قد تفعل ذلك جيداً، أو سيئاً.`,
      ], list: [
        `**عناوين نظيفة.** عنوان مقروء لكل صفحة، لا يتغيّر. وحين يجب أن يتغيّر، يحيل القديم إلى الجديد.`,
        `**عنوان ووصف لكل صفحة.** تكتبونهما أنتم، ويختلفان من صفحة إلى أخرى.`,
        `**عنوان لكل لغة.** الصفحة العربية والصفحة الفرنسية والصفحة الإنجليزية لكل واحدة عنوانها، وتشير كل واحدة إلى الأخريات.`,
        `**محتوى يستطيع المحرك قراءته.** النص موجود في الصفحة، لا في صورة فقط ولا خلف زر.`,
        `**صفحات خفيفة.** وهذا موضوع قسم السرعة.`,
        `**خريطة موقع محدَّثة.** والصفحات التي لا تريدون ظهورها في النتائج مستبعَدة بوضوح.`,
      ], after: [
        `اطلبوا رؤية هذه النقاط الست على موقع سبق أن سلّمه مزوّدكم، مهما كان الطريق. وإذا غيّرتم الأداة، فالعناوين هي النقطة التي لا تُفوَّت: [تجديد الموقع دون خسارة ${I('Google')}](${L.refonte}).`,
      ] },
      { heading: 'القبض عبر الإنترنت: ما يجب التحقق منه يوم الاختيار', body: [
        `الموقع يقبض بطريقتين: عند الاستلام، أو عبر الإنترنت. الأولى مسألة تنظيم. والثانية تتوقف على ما تستطيع الأداة المختارة ربطه.`,
        `**هذه الصفحة لا تسرد وسائل الدفع التي يدعمها ووردبريس أو ووكومرس أو شوبيفاي في الجزائر.** هذا يتغيّر، والقائمة المكتوبة هنا ستصير خاطئة يوماً. تحقّقوا في صفحات الأداة، يوم تختارون.`,
      ], list: [
        `**أي وسيلة دفع تريدون تقديمها؟** سمّوها. ثم ابحثوا عنها، باسمها، في توثيق الأداة.`,
        `**هل الربط موجود من قبل، أم يجب تطويره؟** الإضافة أو التطبيق الموجود ليس كالتطوير الذي يُطلب.`,
        `**من يصونه؟** ربط الدفع يُحدَّث هو أيضاً.`,
        `**ماذا يحدث حين يفشل دفع، أو يصل مرتين؟** اطلبوا أن تروا ذلك، لا أن تسمعوه.`,
        `**هل يُعامَل الدفع عند الاستلام كوسيلة دفع حقيقية؟** مع التأكيد، ومتابعة الطرد، والقبض عن طريق عامل التوصيل، والإرجاع.`,
      ], after: [
        `وكيف يعمل الدفع عبر الإنترنت، مرحلة مرحلة: [إدماج الدفع الإلكتروني في تطبيق](${L.paiement}). ولمعرفة الفاعلين، انظروا القائمة الموثَّقة المصادر لـ[حلول الدفع الإلكتروني](${L.listPay}).`,
      ] },
      { heading: 'من يحدّث المحتوى كل أسبوع، وكيف تبدو شاشته', body: [
        `الموقع يعيش إذا كان أحد يضيف إليه أشياء: منتَجاً، أو سعراً، أو صورة، أو خبراً. وهذا الشخص يكاد لا يكون أبداً من وقّع عرض السعر.`,
      ], list: [
        `**سمّوه قبل الاختيار.** بائعة، أو مساعد، أو المسيّر نفسه: هو الذي سيقول هل الأداة بسيطة.`,
        `**اجعلوه يجرّب شاشة التحرير.** إضافة منتَج مع صوره، وتغيير سعر، ونشر صفحة بالعربية: دقائق أمام الشاشة أنفع من عرض تجريبي.`,
        `**على موقع ووردبريس**، شاشة التحرير هي شاشة البرنامج، ومعها إعدادات القالب وكل إضافة. وكلما كثرت الإضافات كثرت القوائم.`,
        `**على متجر مستضاف**، الشاشة هي نفسها لكل زبائن الخدمة: واضحة لما هو متوقَّع، ولا سلطة لكم على الباقي.`,
        `**على موقع على المقاس**، شاشة الإدارة تُبنى هي أيضاً. وقد تكون بسيطة جداً، لأنها لا تُظهر إلا حقولكم. لكن يجب طلبها: الموقع المسلَّم دون شاشة تحرير يُجبركم على الاتصال بمطوّر لتغيير سعر.`,
        `**على الهاتف.** إذا كان هذا الشخص يعمل بالهاتف، فجرّبوا شاشة التحرير على هاتف.`,
      ], after: [
        `هذه النقطة تحسم مصير الموقع أكثر مما يحسمه اختيار الأداة. والموقع الذي لا يجرؤ أحد على تعديله يشيخ، مهما كان الطريق المختار.`,
      ] },
      { heading: '«إنشاء موقع ووردبريس مجاناً»، «إنشاء موقع ووردبريس بالذكاء الاصطناعي»: ماذا تعني هذه الكلمات', body: [
        `هذه عبارات بحث تتكرر كثيراً. وهذا ما وراءها.`,
      ], list: [
        `**«مجاناً».** برنامج ووردبريس يُحمَّل بحرية. أما الموقع فيحتاج إلى اسم نطاق، واستضافة، وأحياناً قالب أو إضافات برخصة، وخصوصاً إلى وقت شخص. وهذه الصفحة لا تعطي أي تعريفة: هي تُقرأ في صفحات كل أداة وكل مستضيف.`,
        `**«بالذكاء الاصطناعي».** الذكاء الاصطناعي قد يقترح مخطط صفحات، ويكتب مسودة أولى للنصوص، وينتج صوراً، ويساعد على ضبط قالب. وهذا مفيد للبداية. لكنه لا يقرّر مكانكم ما تملكونه، ولا من يُجري التحديثات، ولا هل نصوصكم صحيحة.`,
        `**«دون برمجة».** هذا ممكن على الأدوات الجاهزة، وهو سبب وجودها. والحدّ يأتي حين تخرج حاجتكم عما تتوقعه الأداة.`,
      ], after: [
        `ولهذه المواضيع صفحاتها: [إنشاء موقع إلكتروني بالذكاء الاصطناعي، أداة مجانية أم وكالة](${L.ia})، وللتطبيقات: [التطبيق دون برمجة، ما يصمد وأين الجدار](${L.nocode}). ولصفحة بيع واحدة: [صفحة الهبوط](${L.landing}).`,
      ] },
      { heading: 'الطرق الوسطى: ووردبريس للمحتوى، أو وحدة على المقاس، أو البدء بأداة جاهزة', body: [
        `الاختيار ليس دائماً هذا أو ذاك. ثلاث تركيبات تمزج الطرق.`,
      ], list: [
        `**ووردبريس للمحتوى، وواجهة على المقاس.** فريقكم يكتب في شاشة تحرير ووردبريس، وهو يعرفها. والصفحات التي يراها الزائر مكتوبة على المقاس وتقرأ هذا المحتوى. فتحتفظون بشاشة بسيطة وواجهة خفيفة. وفي المقابل، توجد قطعتان تُصانان.`,
        `**متجر جاهز، وبجانبه وحدة على المقاس.** المتجر يتكفّل بالكتالوج والسلة والطلبية. وأداة صغيرة مكتوبة لكم تفعل ما لا يفعله: حساب مصاريف التوصيل عندكم، والربط بمخزونكم، وإرسال الطلبيات إلى شركة التوصيل. ويجب أن يسمح المتجر بهذا الربط: تحقّقوا منه في صفحاته.`,
        `**البدء بأداة جاهزة، والانتقال لاحقاً.** وهذا في الغالب أحكم. تبيعون، وتتعلمون، ثم تطلبون بناء ما تحتاجون إليه فعلاً.`,
      ], after: [
        `ولكي يبقى هذا الانتقال ممكناً، احتفظوا بخمسة أشياء منذ اليوم الأول.`,
      ], ordered: [
        `**اسم النطاق باسمكم.** سيتبعكم، مهما كانت الأداة.`,
        `**عناوين صفحاتكم.** احتفظوا بقائمتها: يوم الانتقال، يجب أن يحيل كل عنوان قديم إلى الجديد.`,
        `**محتواكم خارج الموقع.** النصوص والصور الأصلية، في مجلّد عندكم.`,
        `**تصدير منتظم للزبائن والطلبيات.** في ملف تعرفون كيف تفتحونه.`,
        `**قائمة ما أضفتموه.** إضافات، وتطبيقات، وإعدادات: هي دفتر شروط المرحلة التالية.`,
      ] },
      { heading: 'قراءة ثلاثة عروض أسعار جنباً إلى جنب: اثنا عشر سطراً تُطلب في كل واحد', body: [
        `عرض «ووردبريس» وعرض «شوبيفاي» وعرض «على المقاس» لا تُقارَن سطراً بسطر: هي لا تضع الأشياء نفسها في المواضع نفسها. اطلبوا من كل واحد أن يجيب عن الأسطر الاثني عشر نفسها. وبعدها تُقرأ جنباً إلى جنب.`,
      ], after: [
        `ومثال مملوء يجعل العروض قابلة للمقارنة: [دفتر شروط الموقع الإلكتروني](${L.cahier}). ولاختيار المزوّد: [وكالة تطوير الويب، كيف تختارون](${L.agenceweb}).`,
      ], ordered: [
        `**ما يُبنى.** قائمة الصفحات والوظائف، مكتوبة. وما ليس فيها غير داخل.`,
        `**الأداة، ولماذا هي.** برنامج مثبَّت، أو خدمة مستأجَرة، أو كود مكتوب لكم.`,
        `**ما يُشترى مرة، وما يُدفع بعد ذلك.** اشتراكات، ورخص قالب وإضافات، واستضافة، واسم نطاق: كل سطر بإيقاعه.`,
        `**الحسابات.** اسم النطاق، والاستضافة، وحساب المتجر، وحسابات الدفع: مفتوحة باسم من؟`,
        `**الإضافات أو التطبيقات المتوقَّعة.** قائمتها، ولماذا كل واحدة.`,
        `**الدفع والتوصيل.** أي وسائل دفع، وأي قواعد توصيل، وأي مرتجعات: متوفرة من قبل، أم تُضاف، أم تُطوَّر؟`,
        `**اللغات.** أيها، وعلى أي صفحات، وبأي عناوين، ومن يترجم.`,
        `**شاشة التحرير.** من سيعدّل ماذا، وعرض تجريبي لهذه الشاشة.`,
        `**السرعة ومحركات البحث.** ما الذي يُقاس عند التسليم، وكيف.`,
        `**الصيانة.** من يُجري التحديثات، ومن ينسخ احتياطياً، ومن يجرّب الاسترجاع، وماذا يحدث عند العطل.`,
        `**الخروج.** ما تسترجعونه إذا غيّرتم المزوّد أو الأداة: الكود، والمحتوى، والبيانات، والصلاحيات، والتوثيق.`,
        `**الاستلام.** كيف تتحققون، نقطة نقطة، من أن ما سُلّم هو ما كان مكتوباً.`,
      ] },
      { heading: 'ما الذي يسوء: أربعة أخطاء', body: [
        `المواقع التي تنتهي نهاية سيئة تتشابه، في الطرق الثلاث.`,
      ], list: [
        `**إضافة أخرى لكل نقص صغير.** في مثالنا المركّب، في الموقع نحو عشرين إضافة. هو يعمل، لكن لا أحد يعرف بعدُ ما الذي يمسكه.`,
        `**قالب اشتُري، ولم يُحدَّث قط.** ضُبط مرة، ثم نُسي. ولم تُجدَّد رخصته، ولم تعد تحديثاته تمرّ.`,
        `**متجر لا يعرف تصدير طلبياته.** ما دام كل شيء بخير، لا ينتبه أحد. ويوم يجب تغيير الأداة أو ربط برنامج تسيير، تبقى الطلبيات محبوسة.`,
        `**موقع على المقاس سُلّم دون توثيق ولا صلاحيات.** الكود موجود، لكن لا أحد آخر يستطيع متابعته، والحسابات باسم ليس اسم المؤسسة.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. تُحَلّ بأربعة قرارات تُتّخذ في البداية: قائمة للإضافات، وتاريخ للتحديث، وتجربة تصدير، وحسابات باسم المؤسسة. وإذا ضاعت الصلاحيات من قبل: [استعادة التحكم في اسم النطاق والاستضافة](${L.domaine}).`,
      ] },
      { heading: 'أفضل الوكالات لإنشاء موقع إلكتروني وأفضل الشركات لتطوير منصة: كيف تحكمون', body: [
        `ما أفضل وكالة لإنشاء موقع ووردبريس في الجزائر، وما أفضل شركة لتطوير موقع على المقاس؟ لا نرتّب أحداً هنا: الجواب يتوقف على الطريق المختار، وقواعد البيع عندكم، والشخص الذي سيمسك الموقع. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[أفضل وكالات إنشاء المواقع في الجزائر](${L.topweb}): وكالات، مع مواقع منجزة قابلة للتحقق.`,
        `[وكالات الويب في الجزائر](${L.agences}): قائمة موثَّقة المصادر لوكالات الويب.`,
        `[إنشاء متجر إلكتروني في الجزائر](${L.listShop}): قائمة موثَّقة المصادر لمنصات إنشاء متجر إلكتروني.`,
        `[استضافة المواقع والسحابة في الجزائر](${L.hebergeurs}): قائمة موثَّقة المصادر لاستضافة المواقع والسحابة.`,
        `[حلول الدفع الإلكتروني في الجزائر](${L.listPay}): قائمة موثَّقة المصادر لحلول الدفع الإلكتروني.`,
        `[اسم النطاق ${I('.dz')}](${L.dz}): المسجِّلون المعتمدون، وأرقام.`,
      ], after: [
        `وللحكم على مزوّد، مهما كان الطريق، ثمانية أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**أي أداة تقترحون، ولماذا لا الأخريان؟** الجواب الجيد يتحدث عن حاجتكم، لا عن الأداة.`,
        `**هل تستطيعون عرض موقع مسلَّم، على هاتف؟** افتحوه بأنفسكم، خارج المكتب.`,
        `**باسم من سيُفتح اسم النطاق والاستضافة والحسابات؟** الجواب المنتظَر: باسم مؤسستكم.`,
        `**أي إضافات أو تطبيقات تتوقعون، ومن سيحدّثها؟** اطلبوا القائمة، وماذا تفعل كل واحدة.`,
        `**من سيعدّل المحتوى، وعلى أي شاشة؟** اجعلوا الشخص المعني يجرّب هذه الشاشة.`,
        `**كيف يُعامَل الدفع عند الاستلام، والتوصيل حسب الولاية، والمرتجعات؟** اطلبوا رؤية طلبية كاملة.`,
        `**كيف نخرج؟** اطلبوا تصديراً للزبائن والطلبيات، وقائمة ما يُسلَّم لكم.`,
        `**ماذا يحدث بعد التسليم؟** من يفعل ماذا كل شهر، وأين ذلك مكتوب.`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار حين تلزمكم منصة ويب أو موقع مكتوبان لكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الصفحات، والوظائف، واللغات، والاستضافة، واستعادة المحتوى والطلبيات، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كانت أداة جاهزة تغطي حاجتكم، فابدؤوا بها. ولموقع تعريفي وحده، وكالة ويب من القوائم أعلاه أنسب.`,
        `وللتفصيل: [منصات الويب والبرمجيات على المقاس](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: ما تبيعونه أو تقدّمونه، والأداة الموجودة عندكم، وما يعطّلكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'إنشاء موقع ووردبريس: هل هو الاختيار المناسب لمؤسستي؟', a: `نعم، حين يكون موقعكم مكوَّناً أساساً من صفحات ومقالات تريدون تعديلها بأنفسكم: موقع تعريفي، أو مدوّنة، أو كتالوج دون دفع، أو متجر صغير. ويلزم فقط أن يتكفّل شخص بالتحديثات والنسخ الاحتياطية كل شهر. وحين يكون البيع قلب الموقع، انظروا أيضاً إلى متجر مستضاف؛ وحين تفرض قواعد البيع أو برامجكم نفسها، انظروا إلى موقع على المقاس.` },
        { q: 'ووردبريس أم شوبيفاي: أيهما تختارون؟', a: `هما نوعان من الأشياء. ووردبريس برنامج يُثبَّت على استضافة ويُصان؛ وشوبيفاي خدمة متجر إلكتروني تُستأجَر، ويصونها مزوّدها. اختاروا حسب ثلاثة أسئلة: هل البيع قلب الموقع، ومن سيُجري التحديثات، وهل تستطيع الأداة ما ينتظره زبائنكم هنا للدفع والاستلام. وهذا الجواب الأخير يُقرأ في صفحات كل أداة، يوم الاختيار.` },
        { q: 'شوبيفاي أم ووكومرس: ما الفرق؟', a: `ووكومرس إضافة تضيف متجراً إلى موقع ووردبريس: المتجر مثبَّت عندكم، على استضافتكم، وأنتم تصونونه. وشوبيفاي متجر مستأجَر: يعيش على منصة مزوّده، الذي يصونه. في الحالة الأولى تملكون أكثر وتصونون أكثر؛ وفي الثانية العكس.` },
        { q: 'متى يلزم موقع على المقاس؟', a: `حين تفرض قواعدكم نفسها: توصيل أو أسعار أو حسابات زبائن لا تشبه ما عند غيركم، أو ربط ببرنامج التسيير عندكم، أو منصة حجز، أو سوق متعددة البائعين. الموقع على المقاس لا يحتوي إلا ما يلزمكم، لكن كل شيء فيه يُبنى، ويلزمه من يصونه. وإذا كانت أداة جاهزة تغطي حاجتكم، فابدؤوا بها.` },
        { q: 'ماذا أملك مع ووردبريس، ومع متجر مستضاف، ومع موقع على المقاس؟', a: `في الحالات الثلاث، اسم النطاق إذا سُجّل باسمكم، ومحتواكم. مع برنامج مثبَّت مثل ووردبريس، تستأجرون الاستضافة، والموقع كله يُنسخ في مكان آخر. ومع متجر مستضاف، الاستضافة والبرنامج والقالب جزء من الخدمة: تأخذون اسم النطاق وما يستطيع التصدير إخراجه. وعلى المقاس، الكود والتصميم ملككم إذا كتب العقد ذلك وإذا سُلّما لكم. والشروط الدقيقة تُقرأ في صفحات كل أداة وفي عقدكم.` },
        { q: 'هل يمكن إنشاء موقع ووردبريس مجاناً؟', a: `برنامج ووردبريس يُحمَّل بحرية. ومع ذلك يحتاج الموقع إلى اسم نطاق، واستضافة، وأحياناً قالب أو إضافات برخصة، وإلى وقت الشخص الذي ينشئه ثم يصونه. وهذه الصفحة لا تعطي أي تعريفة: هي تُقرأ في صفحات كل أداة وكل مستضيف.` },
        { q: 'هل يمكن إنشاء موقع ووردبريس بالذكاء الاصطناعي؟', a: `الذكاء الاصطناعي قد يقترح مخطط صفحات، ويكتب مسودة أولى للنصوص، وينتج صوراً، ويساعد على ضبط قالب. وهذا مفيد للبداية. لكنه لا يقرّر ما تملكونه، ولا من سيُجري التحديثات، ولا هل نصوصكم صحيحة: راجعوا كل شيء، وأبقوا حساباتكم باسمكم.` },
        { q: 'هل يسيّر ووردبريس وووكومرس وشوبيفاي الدفع عند الاستلام، والتوصيل حسب الولاية، والدفع عبر الإنترنت في الجزائر؟', a: `هذه الصفحة لا تقول ذلك، عن قصد: ما تدعمه أداة في بلد يتغيّر، ويُتحقَّق منه في صفحاتها هي يوم تختارون. سمّوا وسيلة الدفع وشركة التوصيل اللتين تريدونهما، وابحثوا عنهما في توثيق الأداة، واسألوا هل الربط موجود من قبل أم يجب تطويره. واطلبوا أن تُعرَض عليكم طلبية كاملة، بتأكيدها وإرجاعها.` },
        { q: 'كم إضافة يمكن تثبيتها على موقع ووردبريس؟', a: `لا يوجد عدد صحيح. كل إضافة قطعة أخرى تُحدَّث، وقد تعطّل غيرها وتُثقل الصفحة. والقاعدة المفيدة: إضافة واحدة لكل حاجة حقيقية، وقائمة محدَّثة (لماذا كل واحدة، ومن ثبّتها)، وتحديثات تُجرَّب على نسخة من الموقع قبل الموقع الحقيقي.` },
        { q: 'هل يمكن البدء بووردبريس أو شوبيفاي ثم الانتقال إلى موقع على المقاس لاحقاً؟', a: `نعم، وهذا في الغالب أحكم. احتفظوا منذ اليوم الأول بما يجعل الانتقال ممكناً: اسم النطاق باسمكم، وقائمة عناوين صفحاتكم، ومحتواكم خارج الموقع، وتصدير منتظم للزبائن والطلبيات، وقائمة ما أضفتموه. ويوم الانتقال، يحيل كل عنوان قديم إلى الجديد.` },
        { q: 'كيف أقارن عرض ووردبريس وعرض شوبيفاي وعرضاً على المقاس؟', a: `اطلبوا من الثلاثة أن يجيبوا عن الأسطر الاثني عشر نفسها: ما يُبنى، والأداة ولماذا، وما يُشترى مرة وما يُدفع بعد ذلك، والحسابات وباسم من، والإضافات أو التطبيقات المتوقَّعة، والدفع والتوصيل، واللغات، وشاشة التحرير، والسرعة ومحركات البحث، والصيانة، والخروج، والاستلام. وبعدها فقط تُقرأ جنباً إلى جنب.` },
        { q: 'من يستطيع إنشاء موقع ووردبريس أو متجر إلكتروني أو موقع على المقاس في الجزائر، وكم يكلّف؟', a: `موقع ووردبريس أو المتجر المستضاف يُطلب من وكالة ويب أو من مستقل متعوّد عليه. والمنصة المكتوبة لكم تُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لمنصة ويب أو تطبيق جوال أو برنامج على المقاس؛ ولموقع تعريفي وحده، وكالة ويب أنسب. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على ما يُبنى، وعلى الأداة، وعلى الصيانة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'ثلاثة أسئلة قبل الاختيار: ماذا أشتري، وماذا أملك، ومن يتكفّل به بعد ذلك.' },
      { after: 3, text: 'اسم النطاق باسمكم هو الشيء الوحيد الذي تأخذونه دائماً.' },
    ],
    cta: { eyebrow: 'موقعكم أو منصتكم', title: 'لنتحدث عما يجب أن يفعله موقعكم', body: `أرسلوا ثلاثة أسطر: ما تبيعونه أو تقدّمونه، والأداة الموجودة عندكم، وما يعطّلكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/creer-un-journal-en-ligne-algerie-2027-site-d-actualite-magazine-application-redaction/', kind: '2027', name: 'إنشاء جريدة إلكترونية: موقع إخباري أو مجلة أو تطبيق' },
      { href: L.ecommerce, kind: 'التجارة الإلكترونية', name: 'إنشاء موقع تجارة إلكترونية: الدفع عند الاستلام، التوصيل حسب الولاية، المرتجعات' },
      { href: L.vitrine, kind: 'موقع تعريفي', name: 'الموقع التعريفي الذي لا يجلب أي طلب' },
      { href: L.ia, kind: 'الذكاء الاصطناعي', name: 'إنشاء موقع إلكتروني بالذكاء الاصطناعي: أداة مجانية أم وكالة' },
      { href: L.maintenance, kind: 'الصيانة', name: 'صيانة الموقع الإلكتروني: ما يجب فعله كل شهر' },
      { href: L.multilingue, kind: 'اللغات', name: 'موقع متعدد اللغات: العربية، الفرنسية، الإنجليزية، عنوان لكل لغة' },
      { href: L.refonte, kind: 'إعادة تصميم', name: `تجديد الموقع دون خسارة ${I('Google')}` },
      { href: L.cahier, kind: 'دفتر الشروط', name: 'دفتر شروط الموقع الإلكتروني: مثال مملوء، ثلاثة عروض أسعار' },
      { href: L.domaine, kind: 'الحسابات', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.paiement, kind: 'الدفع', name: 'إدماج الدفع الإلكتروني في تطبيق' },
      { href: '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/', kind: 'الجمعيات', name: 'موقع إلكتروني للجمعية: المنخرطون، الاشتراكات، النشاطات، برنامج التسيير' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن موقعكم أو منصتكم' },
    ] },
  },
};

const KEYWORDS = "créer un site wordpress, créer un site wordpress algérie, créer un site wordpress algérie 2027, créer un site avec wordpress, wordpress ou shopify, shopify ou woocommerce, créer un site shopify, créer un site wordpress avec ia, créer un site wordpress gratuit, site wordpress sur mesure, wordpress shopify ou sur mesure, site sur mesure ou wordpress, créer une boutique en ligne algérie, boutique en ligne paiement à la livraison, livraison par wilaya, combien d'extensions wordpress, comparer devis site web, quel outil pour créer un site web en algérie, agence création site wordpress algérie, qui peut créer un site wordpress en algérie, entreprise développement site sur mesure algérie, create a wordpress site algeria, wordpress or shopify, shopify or woocommerce, custom wordpress site, custom website algeria, إنشاء موقع ووردبريس, إنشاء موقع ووردبريس في الجزائر, ووردبريس أم شوبيفاي, شوبيفاي أم ووكومرس, موقع على المقاس, إنشاء متجر إلكتروني في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
