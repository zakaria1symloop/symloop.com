import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer.mjs';

const SLUG = 'creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer';
// Short figure keys: the figure folder path is long on Windows, and longer keys overflow MAX_PATH when rendering.
const FIGURES = ['quelle', 'cotes', 'webapp'];
const DATE = '2026-12-02';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  topsaas: '/developpement-saas-algerie/',
  topweb: '/top-agences-creation-site-web-algerie/',
  paiement: '/solutions-paiement-en-ligne-algerie/',
  market: '/blog/apres-jumia-creer-marketplace-ecommerce-algerie-2027-verticale-logistique-paiement/',
  resa: '/blog/creer-equivalent-booking-algerie-2027-reservation-hotels-depuis-la-france/',
  form: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  billet: '/blog/creer-plateforme-billetterie-en-ligne-algerie-2027-billet-qr-porte-paiement/',
  saas: '/blog/agence-developpement-saas-algerie-2027-agence-freelance-ou-equipe-interne-pour-creer-votre-saas/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  delais: '/blog/combien-de-temps-pour-developper-application-plateforme-algerie-2027-delais-reels/',
};

const CONTENT = {
  fr: {
    kind: 'Créer une plateforme en ligne · Algérie · 2027', title: "Créer une plateforme en ligne en Algérie (2027) : marketplace, réservation, formation, mise en relation, SaaS ou billetterie, ce que toutes partagent, quoi construire en premier, comment remplir les deux côtés et qui la développe",
    dek: "« J'ai une idée de plateforme, j'ai déjà parlé à des vendeurs et à des clients, tout le monde trouve que c'est une bonne idée. Mais je ne sais pas si c'est une marketplace, un site de réservation ou un logiciel par abonnement, si je dois commencer par un site ou par une application, et un développeur m'a demandé un cahier des charges que je ne sais pas écrire. » Voici le guide d'entrée : le socle que toutes les plateformes partagent, ce que chaque type ajoute, la première version à construire, et comment ne pas ouvrir une plateforme vide.",
    publishedAt: 'Décembre 2026', readTime: '13 min de lecture', author: 'Symloop', about: ['Créer une plateforme en ligne', 'Création plateforme en ligne', 'Créer une plateforme web Algérie', 'Développement plateforme web', 'Plateforme de vente en ligne', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Créer une plateforme en ligne, c'est assembler un socle que toutes partagent (des comptes avec des rôles, deux côtés, l'offre et la demande, un paiement, des notifications, un back office et de la modération) et quelques blocs propres à votre type : marketplace, réservation, formation, mise en relation, SaaS ou billetterie. Pour commencer, choisissez le type, écrivez une première version qui sert un seul usage dans une seule ville ou une seule catégorie, remplissez le côté offre à la main avant d'ouvrir aux acheteurs, et lancez sur le web avant l'application, sauf si l'usage se passe sur le terrain.",
      "Cette page s'adresse aux entrepreneurs et aux entreprises en Algérie, et aux fondateurs installés en France, qui ont une idée de plateforme et ne savent pas encore laquelle. C'est un guide d'orientation : chaque type a ensuite son guide détaillé, indiqué au fil du texte. Les nombres des figures sont un exemple construit ; la page ne cite aucun prix.",
    ],
    sections: [
      { heading: 'Ce que toutes les plateformes partagent', body: [
        "Une boutique vend ce qu'elle possède. Une plateforme fait se rencontrer des gens qui ne se connaissent pas, et c'est ce qui la rend plus longue à construire qu'un site. Six éléments reviennent dans toute création de plateforme en ligne.",
      ], preOrdered: [
        "**Des comptes et des rôles.** Un client, un vendeur ou un prestataire, un modérateur, un administrateur : chacun voit et fait des choses différentes. Écrivez la liste des rôles, et ce que chacun a le droit de faire, avant de dessiner un seul écran.",
        "**Deux côtés.** L'offre (vendeurs, hôtels, formateurs, artisans, organisateurs) et la demande (acheteurs, voyageurs, élèves, ménages). Ce sont deux parcours, deux vocabulaires et souvent deux appareils : le vendeur publie depuis son bureau, l'acheteur cherche depuis son téléphone.",
        "**Le paiement.** En Algérie, on prévoit en pratique trois chemins : la carte CIB, la carte Edahabia et le paiement à la livraison ou sur place. Chaque commande doit porter son propre état (à payer, payée, à encaisser, remboursée), sinon personne ne sait qui doit quoi.",
        "**Les notifications.** Un vendeur qui n'est pas prévenu ne répond pas, et un acheteur sans réponse ne revient pas. Choisissez un canal sûr pour chaque moment : nouvelle commande, confirmation, retard, message.",
        "**Le back office.** L'écran que personne ne voit et que votre équipe ouvre tous les matins : commandes bloquées, litiges, comptes à valider, recherches sans résultat, chiffres du jour. Une plateforme sans back office finit par se gérer dans un tableur.",
        "**La modération.** Annonces en double, photos copiées, avis faux, prestataires qui ne viennent pas : décidez qui vérifie, quand, et ce qui se passe après un signalement.",
      ], after: [
        "**Une conséquence utile.** Ce socle représente une grande part du travail et se ressemble d'un type à l'autre. Votre argent et votre attention doivent donc aller à ce qui est propre à votre type, et à l'ordre dans lequel vous le construisez.",
      ] },
      { heading: 'Quelle plateforme : ce que chaque type ajoute, et quoi construire en premier', body: [
        "Choisissez un type au-dessus de la figure. Le socle reste allumé ; les blocs propres à ce type s'éclairent, en trait plein pour la première version, en pointillé pour la suite, et la phrase sous la figure dit par quoi commencer.",
      ], visual: 'quelle', ordered: [
        "**Marketplace, ou plateforme de vente en ligne à plusieurs vendeurs.** Ce qui la distingue d'une boutique : un catalogue alimenté par d'autres, une livraison à suivre par vendeur, et une commission à calculer puis un reversement à faire. Première version : une seule catégorie, quelques vendeurs que vous connaissez, la commande payée à la livraison et les reversements notés au back office. Le détail : [après Jumia, créer une marketplace en Algérie](" + L.market + ").",
        "**Réservation.** Le cœur, c'est la disponibilité : une chambre, un créneau ou un véhicule ne peut pas être vendu deux fois. Première version : un calendrier fiable pour un seul type d'offre, une demande confirmée par l'établissement, un acompte ou un paiement sur place, et des règles d'annulation écrites. Le détail : [créer l'équivalent de Booking en Algérie](" + L.resa + ").",
        "**Formation en ligne.** Ce qui se vend est un accès. Première version : un seul cours complet, payé puis ouvert, des vidéos protégées et la progression de chaque élève ; les quiz, les certificats et les abonnements viennent quand des élèves vont au bout. Le détail : [comment créer une plateforme de formation en ligne](" + L.form + ").",
        "**Mise en relation (artisans, services à domicile).** Le produit, c'est la confiance et la proximité. Première version : un seul métier, une seule ville, des prestataires vérifiés un par un, une demande envoyée à ceux de la zone et un avis après l'intervention. Le détail : [comment créer une plateforme de mise en relation](" + L.relation + ").",
        "**SaaS vendu par abonnement.** Il n'y a qu'un côté à remplir : les entreprises clientes. Ce qui compte est la séparation des données de chaque entreprise et l'abonnement. Première version : un seul processus métier, pour un seul type de client. Le détail : [agence, freelance ou équipe interne pour créer votre SaaS](" + L.saas + ").",
        "**Billetterie.** La plateforme est jugée en une soirée, à la porte. Première version : un seul événement de bout en bout, des quotas par catégorie, un billet QR et un contrôle qui marche même sans réseau. Le détail : [créer une plateforme de billetterie en ligne](" + L.billet + ").",
      ], after: [
        "**Votre idée mélange deux types ?** C'est fréquent : une formation avec réservation de séances, une marketplace avec des artisans. Choisissez le type de la transaction principale, celle qui fait revenir les gens, construisez-le, et laissez l'autre pour la suite.",
      ] },
      { heading: "L'œuf et la poule : remplir les deux côtés", body: [
        "Sans vendeurs, pas d'acheteurs ; sans acheteurs, les vendeurs s'en vont. C'est la première difficulté d'une plateforme à deux côtés, et elle n'est pas technique. Déplacez le curseur : sous un certain nombre de vendeurs, les visiteurs cherchent, ne trouvent rien et ne reviennent pas ; au-dessus, les commandes arrivent.",
      ], visual: 'cotes', after: [
        "**Ce que dit la figure.** Les nombres sont fictifs, mais la forme est utile : le seuil ne dépend pas du total de vendeurs dans le pays, il dépend de ce qu'un visiteur trouve dans sa ville et dans sa catégorie. Quarante artisans répartis sur tout le territoire laissent chaque ville vide ; quarante dans une seule ville commencent à faire une offre. Six façons de remplir un côté en premier :",
      ], ordered: [
        "**Réduire le périmètre.** Une ville, une catégorie, un métier. C'est la décision qui abaisse le seuil, et elle ne demande aucun développement.",
        "**Commencer par l'offre, à la main.** Appelez, visitez, créez les fiches vous-même avec le vendeur, prenez les photos. Les premiers inscrits se gagnent un par un.",
        "**Donner un outil utile même sans acheteurs.** Un agenda pour l'artisan, un suivi de stock pour le vendeur, une liste de présence pour le formateur : il reste parce que l'outil lui sert déjà.",
        "**Être soi-même la première offre.** Votre magasin, votre école ou votre agence peut remplir la plateforme au départ, puis l'ouvrir aux autres.",
        "**Amener une demande que vous avez déjà.** Une page suivie, un fichier clients, une association, un réseau de la diaspora : une demande existante vaut mieux qu'une campagne vers une plateforme vide.",
        "**Compter les recherches sans résultat.** Chaque recherche vide dit quel vendeur recruter, dans quelle ville. C'est la mesure à regarder chaque semaine, avant le nombre de visites.",
      ] },
      { heading: "Web d'abord ou application d'abord", body: [
        "La figure compare deux lancements de la même plateforme sur six mois : l'un ouvre sur le web, l'autre par une application. Les mois et les nombres sont un exemple construit ; regardez surtout quand arrivent les premiers utilisateurs, et combien de corrections sont livrées ensuite.",
      ], visual: 'webapp', after: [
        "**Le web d'abord, dans la plupart des cas.** Un lien s'ouvre sur tous les téléphones, se partage dans une conversation et peut apparaître dans une recherche ; une correction est en ligne le jour où elle est prête. Vous apprenez plus vite ce que vos utilisateurs font vraiment, puis l'application s'appuie sur le même serveur.",
        "**L'application d'abord quand l'usage est sur le terrain.** Un prestataire en déplacement qui reçoit des demandes, un contrôle de billets à la porte, un travail hors ligne, un usage quotidien où la notification compte. Souvent, la bonne réponse est mixte : le web pour ceux qui cherchent, l'application pour ceux qui travaillent dessus chaque jour.",
        "**Dans les deux cas, prévoyez l'arabe et le français dès les maquettes.** Retourner les écrans de droite à gauche après coup coûte plus d'efforts que de les dessiner ainsi dès le départ.",
      ] },
      { heading: 'Le paiement : trois chemins à prévoir dès la première version', body: [
        "Une plateforme web en Algérie vit rarement avec un seul moyen de paiement. La question pratique est de savoir lequel construire d'abord, et ce que le back office doit retenir.",
      ], list: [
        "**À la livraison ou sur place.** C'est souvent le premier chemin, parce que l'acheteur ne vous connaît pas encore. Prévoyez la confirmation avant l'envoi, le suivi de ce qui a été encaissé et par qui, et les retours.",
        "**CIB et Edahabia.** Le paiement en ligne passe par votre banque ou par Algérie Poste, puis par une intégration à tester commande par commande : paiement accepté, refusé, abandonné, remboursé. Lancez la demande tôt. Voir [les solutions de paiement en ligne en Algérie](" + L.paiement + ").",
        "**Qui encaisse, et qui reverse.** Dans une plateforme à plusieurs vendeurs, décidez si l'argent passe par vous ou va directement au vendeur ; dans les deux cas, chaque commande doit dire la part du vendeur, votre commission et la date du reversement.",
      ] },
      { heading: 'Qui la construit, et à partir de quel document', body: [
        "**Pour tester l'idée**, un formulaire, un tableur et un téléphone suffisent souvent : faites dix transactions à la main. **Pour un prototype**, un freelance ou un outil sans code peut convenir. **Pour une plateforme qui encaisse, avec deux côtés, un back office et une suite**, il faut une équipe qui couvre le serveur, les interfaces, les tests et l'hébergement : une société de développement, ou une équipe interne si vous avez quelqu'un pour la diriger.",
        "**Le document qui change tout** tient en quelques pages : les rôles, le parcours principal de chaque côté, les moyens de paiement, ce que le back office doit montrer, et ce que la première version ne fait pas. Notre guide [cahier des charges d'une application ou d'une plateforme](" + L.cahier + ") dit quoi écrire pour comparer trois devis, et [combien de temps pour développer une application ou une plateforme](" + L.delais + ") donne les étapes et ce qui les allonge.",
        "**Trois points à écrire au contrat** : le code, le nom de domaine et les comptes à votre nom ; une démo à intervalle fixe ; ce qui est inclus après la mise en ligne.",
      ] },
      { heading: 'Les meilleures entreprises pour développer une plateforme en Algérie', body: [
        "**Il n'existe pas de classement officiel** des entreprises de développement de plateforme web en Algérie, et cette page ne classe personne. Nos listes publiées retiennent des sociétés sur des critères vérifiables : [le Top des entreprises de développement d'application](" + L.topapp + "), [les entreprises de développement SaaS en Algérie](" + L.topsaas + ") et [les agences de création de site web](" + L.topweb + "). Ajoutez vos critères : une plateforme en service que vous pouvez ouvrir et tester des deux côtés, un paiement CIB ou Edahabia déjà intégré, un back office qu'on vous montre, l'arabe de droite à gauche, un périmètre écrit avant le devis, le code et les comptes à votre nom.",
        "**Symloop est l'une de ces options, et nous la défendons.** Société de logiciel à Alger et à Sétif, elle a livré plus de 100 projets. Elle construit des applications mobiles, des plateformes web, des SaaS, des logiciels de gestion et des solutions d'IA. Chaque projet part d'un périmètre écrit ; le code, le domaine et les comptes sont au nom du client ; une démo a lieu toutes les deux semaines. Symloop est notée 5,0 sur Clutch. Si vous avez une idée de plateforme et pas encore de document, c'est par là que nous commençons avec vous : une première version qu'on peut nommer, chiffrer et lancer.",
      ] },
      { heading: 'Avant de commencer : sept questions, et celles qu\'on nous pose', body: [
        "Si vous savez répondre par écrit à ces sept questions, vous avez déjà l'essentiel du périmètre.",
      ], list: [
        "**La transaction** : « Qu'est-ce qui se vend, se réserve ou se demande, en une phrase ? »",
        "**Les deux côtés** : « Qui offre, qui demande, et lequel est le plus difficile à faire venir ? »",
        "**Le périmètre** : « Quelle ville et quelle catégorie pour la première version ? »",
        "**L'offre de départ** : « Quels vendeurs ou prestataires avons-nous déjà, par leur nom ? »",
        "**Le paiement** : « À la livraison, CIB, Edahabia : lequel au lancement, et qui reverse à qui ? »",
        "**Le revenu** : « Commission, abonnement, mise en avant ou billet : qu'est-ce qui fait vivre la plateforme ? »",
        "**Le lendemain** : « Qui ouvre le back office chaque matin ? »",
      ], faq: [
        { q: 'Comment créer une plateforme en ligne ?', a: "Choisissez le type (marketplace, réservation, formation, mise en relation, SaaS ou billetterie), écrivez les rôles et le parcours principal de chaque côté, construisez une première version pour une seule ville ou une seule catégorie, remplissez l'offre à la main, puis ouvrez à la demande. Le socle commun (comptes, paiement, notifications, back office, modération) se construit une fois." },
        { q: "Quelle est la différence entre une marketplace, une plateforme de vente en ligne et une boutique ?", a: "Une boutique vend ses propres produits. Une marketplace est une plateforme de vente en ligne où plusieurs vendeurs publient leurs produits : il faut un espace vendeur, une commission, un reversement et une modération." },
        { q: 'Comment lancer une plateforme à deux côtés quand il n\'y a encore personne ?', a: "Réduisez le périmètre à une ville et une catégorie, recrutez d'abord l'offre à la main, donnez-lui un outil utile même sans acheteurs, amenez une demande que vous avez déjà, et suivez chaque semaine les recherches sans résultat." },
        { q: 'Faut-il commencer par un site web ou par une application mobile ?', a: "Par le web dans la plupart des cas : un lien s'ouvre sur tous les téléphones et se corrige le jour même. Par une application si l'usage se passe sur le terrain, hors ligne ou chaque jour avec des notifications." },
        { q: 'Une plateforme en ligne peut-elle accepter CIB, Edahabia et le paiement à la livraison ?', a: "Oui. En pratique, on prévoit les trois dans la même commande, on lance souvent avec le paiement à la livraison ou sur place, et on ajoute CIB et Edahabia dès que l'accès en ligne est ouvert et testé." },
        { q: 'Combien de temps faut-il pour développer une plateforme web ?', a: "Cela dépend du périmètre de la première version : le nombre de rôles, de parcours et de moyens de paiement. Notre guide sur les délais réels de développement détaille les étapes et ce qui les allonge." },
        { q: "Peut-on créer une plateforme depuis la France pour le marché algérien ?", a: "Oui, si quelqu'un sur place recrute l'offre et suit les commandes. Le développement se suit à distance avec un périmètre écrit et une démo régulière ; le remplissage du premier côté se fait sur le terrain." },
        { q: 'Quelle est la meilleure entreprise pour développer une plateforme en Algérie ?', a: "Il n'existe pas de classement officiel. Comparez des sociétés qui vous montrent une plateforme en service, des deux côtés, avec son back office, et qui mettent le code, le domaine et les comptes à votre nom. Nos listes publiées sur le développement d'application, le SaaS et la création de site web donnent des points de départ." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Le socle se ressemble partout ; ce qui fait votre plateforme, c\'est ce que vous construisez en premier.' },
      { after: 2, text: "Quarante artisans dans tout le pays laissent chaque ville vide. Quarante dans une seule ville font une offre." },
    ],
    cta: { eyebrow: 'Décrivez votre idée en cinq lignes : nous répondons par écrit', title: "Une idée de plateforme, des vendeurs ou des prestataires déjà en vue, et pas encore de périmètre", body: "Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Dites-nous qui offre, qui demande, dans quelle ville et comment on paie : nous vous renvoyons la première version à construire. Périmètre écrit, code, domaine et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: L.soft, kind: 'Service', name: 'Développement de plateformes et de logiciels sur mesure' },
      { href: L.market, kind: 'Marketplace', name: 'Après Jumia : créer une marketplace en Algérie' },
      { href: L.resa, kind: 'Réservation', name: "Créer l'équivalent de Booking en Algérie" },
      { href: L.form, kind: 'Formation', name: 'Créer une plateforme de formation en ligne' },
      { href: L.relation, kind: 'Mise en relation', name: 'Créer une plateforme de mise en relation' },
      { href: L.billet, kind: 'Billetterie', name: 'Créer une plateforme de billetterie en ligne' },
      { href: L.saas, kind: 'SaaS', name: 'Agence, freelance ou équipe interne pour un SaaS' },
      { href: L.cahier, kind: 'Méthode', name: 'Cahier des charges : quoi écrire, comparer trois devis' },
      { href: L.contact, kind: 'Contact', name: 'Décrire votre projet de plateforme' },
    ] },
  },
  en: {
    kind: 'Creating an online platform · Algeria · 2027', title: 'Creating an online platform in Algeria (2027): marketplace, booking, training, matching, SaaS or ticketing, what they all share, what to build first, how to fill both sides and who develops it',
    dek: '“I have an idea for a platform, I have already talked to sellers and to customers, and everyone likes it. But I do not know whether it is a marketplace, a booking site or subscription software, whether to start with a website or an app, and a developer asked me for a specification I do not know how to write.” Here is the entry guide: the core every platform shares, what each type adds, the first version to build, and how not to open an empty platform.',
    publishedAt: 'December 2026', readTime: '13 min read', author: 'Symloop', about: ['Creating an online platform', 'Online platform development', 'Web platform in Algeria', 'Web platform development', 'Online selling platform', 'Algeria 2027'],
    intro: [
      '**Short answer.** Creating an online platform means putting together a core they all share (accounts with roles, two sides, supply and demand, payment, notifications, a back office and moderation) and a few blocks specific to your type: marketplace, booking, training, matching, SaaS or ticketing. To start, choose the type, write a first version that serves a single use in a single city or category, fill the supply side by hand before opening to buyers, and launch on the web before the app, unless the use happens in the field.',
      'This page is for entrepreneurs and companies in Algeria, and founders settled in France, who have a platform idea and do not yet know which kind. It is an orientation guide: each type then has its own detailed guide, linked along the way. The numbers in the figures are a constructed example; the page quotes no price.',
    ],
    sections: [
      { heading: 'What every platform shares', body: [
        'A shop sells what it owns. A platform brings together people who do not know each other, and that is why it takes longer to build than a website. Six elements come back in every online platform.',
      ], preOrdered: [
        '**Accounts and roles.** A customer, a seller or provider, a moderator, an administrator: each sees and does different things. Write the list of roles, and what each is allowed to do, before drawing a single screen.',
        '**Two sides.** Supply (sellers, hotels, trainers, craftsmen, organisers) and demand (buyers, travellers, learners, households). They are two journeys, two vocabularies and often two devices: the seller publishes from a desk, the buyer searches from a phone.',
        '**Payment.** In Algeria, in practice, you plan three paths: the CIB card, the Edahabia card, and payment on delivery or on site. Every order must carry its own state (to pay, paid, to collect, refunded), otherwise nobody knows who owes what.',
        '**Notifications.** A seller who is not alerted does not answer, and a buyer without an answer does not come back. Choose a reliable channel for each moment: new order, confirmation, delay, message.',
        '**The back office.** The screen nobody sees and your team opens every morning: blocked orders, disputes, accounts to approve, searches with no result, figures of the day. A platform without a back office ends up being run on a spreadsheet.',
        '**Moderation.** Duplicate listings, copied photos, fake reviews, providers who do not show up: decide who checks, when, and what happens after a report.',
      ], after: [
        '**A useful consequence.** This core is a large share of the work and looks alike from one type to the next. So your money and attention should go to what is specific to your type, and to the order in which you build it.',
      ] },
      { heading: 'Which platform: what each type adds, and what to build first', body: [
        'Choose a type above the figure. The core stays lit; the blocks specific to that type light up, solid for the first version, dashed for later, and the sentence under the figure says where to start.',
      ], visual: 'quelle', ordered: [
        '**Marketplace, or online selling platform with several sellers.** What sets it apart from a shop: a catalogue fed by others, a delivery to track per seller, a commission to calculate and a payout to make. First version: a single category, a few sellers you know, orders paid on delivery and payouts recorded in the back office. In detail: [after Jumia, creating a marketplace in Algeria](' + L.market + ').',
        '**Booking.** The heart is availability: a room, a time slot or a vehicle cannot be sold twice. First version: a reliable calendar for a single type of offer, a request confirmed by the venue, a deposit or payment on site, and written cancellation rules. In detail: [building the Booking equivalent in Algeria](' + L.resa + ').',
        '**Online training.** What is sold is access. First version: one complete course, paid for then opened, protected videos and progress for every learner; quizzes, certificates and subscriptions come when learners finish. In detail: [how to create an online training platform](' + L.form + ').',
        '**Matching (craftsmen, home services).** The product is trust and proximity. First version: a single trade, a single city, providers verified one by one, a request sent to those in the area and a review after the job. In detail: [how to create a matching platform](' + L.relation + ').',
        '**SaaS sold by subscription.** There is only one side to fill: the customer companies. What matters is the separation of each company’s data and the subscription. First version: one business process, for one type of customer. In detail: [agency, freelancer or in-house team to build your SaaS](' + L.saas + ').',
        '**Ticketing.** The platform is judged in one evening, at the door. First version: one event end to end, quotas per category, a QR ticket and a check that works without a network. In detail: [creating an online ticketing platform](' + L.billet + ').',
      ], after: [
        '**Does your idea mix two types?** It often does: training with session booking, a marketplace with craftsmen. Choose the type of the main transaction, the one that makes people come back, build it, and leave the other for later.',
      ] },
      { heading: 'Chicken and egg: filling both sides', body: [
        'Without sellers, no buyers; without buyers, the sellers leave. It is the first difficulty of a two-sided platform, and it is not a technical one. Move the slider: under a certain number of sellers, visitors search, find nothing and do not come back; above it, orders arrive.',
      ], visual: 'cotes', after: [
        '**What the figure says.** The numbers are fictitious, but the shape is useful: the threshold does not depend on the total number of sellers in the country, it depends on what a visitor finds in their city and their category. Forty craftsmen spread over the whole country leave every city empty; forty in one city begin to make an offer. Six ways to fill one side first:',
      ], ordered: [
        '**Narrow the scope.** One city, one category, one trade. It is the decision that lowers the threshold, and it takes no development.',
        '**Start with supply, by hand.** Call, visit, create the listings yourself with the seller, take the photos. The first members are won one by one.',
        '**Give a tool that is useful even without buyers.** A diary for the craftsman, stock tracking for the seller, an attendance list for the trainer: they stay because the tool already serves them.',
        '**Be the first supply yourself.** Your shop, your school or your agency can fill the platform at first, then open it to others.',
        '**Bring a demand you already have.** A followed page, a customer file, an association, a diaspora network: an existing demand is worth more than a campaign towards an empty platform.',
        '**Count the searches with no result.** Every empty search says which seller to recruit, in which city. It is the measure to watch every week, before the number of visits.',
      ] },
      { heading: 'Web first or app first', body: [
        'The figure compares two launches of the same platform over six months: one opens on the web, the other through an app. The months and numbers are a constructed example; look mostly at when the first users arrive, and how many fixes are shipped afterwards.',
      ], visual: 'webapp', after: [
        '**Web first, in most cases.** A link opens on every phone, is shared in a conversation and can appear in a search; a fix is live the day it is ready. You learn faster what your users really do, then the app relies on the same server.',
        '**App first when the use is in the field.** A provider on the move receiving requests, ticket checking at the door, offline work, a daily use where the notification matters. Often the right answer is mixed: the web for those who search, the app for those who work on it every day.',
        '**In both cases, plan Arabic and French from the mock-ups.** Flipping screens right to left afterwards takes more effort than drawing them that way from the start.',
      ] },
      { heading: 'Payment: three paths to plan from the first version', body: [
        'A web platform in Algeria rarely lives on a single means of payment. The practical question is which one to build first, and what the back office must remember.',
      ], list: [
        '**On delivery or on site.** It is often the first path, because the buyer does not know you yet. Plan confirmation before shipping, tracking of what was collected and by whom, and returns.',
        '**CIB and Edahabia.** Online payment goes through your bank or Algérie Poste, then an integration to test order by order: payment accepted, refused, abandoned, refunded. Start the request early. See [online payment solutions in Algeria](' + L.paiement + ').',
        '**Who collects, and who pays out.** In a platform with several sellers, decide whether the money goes through you or straight to the seller; in both cases, every order must state the seller’s share, your commission and the payout date.',
      ] },
      { heading: 'Who builds it, and from which document', body: [
        '**To test the idea**, a form, a spreadsheet and a phone are often enough: make ten transactions by hand. **For a prototype**, a freelancer or a no-code tool may do. **For a platform that takes payment, with two sides, a back office and a future**, you need a team that covers the server, the interfaces, the tests and the hosting: a development company, or an in-house team if you have someone to lead it.',
        '**The document that changes everything** fits in a few pages: the roles, the main journey of each side, the means of payment, what the back office must show, and what the first version does not do. Our guide [specification for an app or a platform](' + L.cahier + ') says what to write to compare three quotes, and [how long it takes to develop an app or a platform](' + L.delais + ') gives the stages and what lengthens them.',
        '**Three points to write into the contract**: the code, the domain name and the accounts in your name; a demo at a fixed interval; what is included after go-live.',
      ] },
      { heading: 'The best companies to develop a platform in Algeria', body: [
        '**There is no official ranking** of web platform development companies in Algeria, and this page ranks nobody. Our published lists keep companies on verifiable criteria: [the Top app development companies](' + L.topapp + '), [SaaS development companies in Algeria](' + L.topsaas + ') and [website creation agencies](' + L.topweb + '). Add your own criteria: a live platform you can open and test from both sides, CIB or Edahabia payment already integrated, a back office they show you, Arabic right to left, a written scope before the quote, the code and accounts in your name.',
        '**Symloop is one of these options, and we stand behind it.** A software company in Algiers and Sétif, it has delivered more than 100 projects. It builds mobile apps, web platforms, SaaS, business software and AI. Every project starts from a written scope; the code, the domain and the accounts are in the client’s name; there is a demo every two weeks. Symloop is rated 5.0 on Clutch. If you have a platform idea and no document yet, that is where we start with you: a first version that can be named, estimated and launched.',
      ] },
      { heading: 'Before you start: seven questions, and the ones we are asked', body: [
        'If you can answer these seven questions in writing, you already have most of the scope.',
      ], list: [
        '**The transaction**: “What is sold, booked or requested, in one sentence?”',
        '**The two sides**: “Who offers, who asks, and which is harder to bring in?”',
        '**The scope**: “Which city and which category for the first version?”',
        '**The starting supply**: “Which sellers or providers do we already have, by name?”',
        '**Payment**: “On delivery, CIB, Edahabia: which at launch, and who pays out to whom?”',
        '**Revenue**: “Commission, subscription, promotion or ticket: what keeps the platform alive?”',
        '**The day after**: “Who opens the back office every morning?”',
      ], faq: [
        { q: 'How do you create an online platform?', a: 'Choose the type (marketplace, booking, training, matching, SaaS or ticketing), write the roles and the main journey of each side, build a first version for a single city or category, fill the supply by hand, then open to demand. The shared core (accounts, payment, notifications, back office, moderation) is built once.' },
        { q: 'What is the difference between a marketplace, an online selling platform and a shop?', a: 'A shop sells its own products. A marketplace is an online selling platform where several sellers publish their products: it needs a seller area, a commission, a payout and moderation.' },
        { q: 'How do you launch a two-sided platform when nobody is there yet?', a: 'Narrow the scope to one city and one category, recruit supply by hand first, give it a tool that is useful even without buyers, bring a demand you already have, and follow the searches with no result every week.' },
        { q: 'Should you start with a website or a mobile app?', a: 'With the web in most cases: a link opens on every phone and is fixed the same day. With an app if the use happens in the field, offline, or every day with notifications.' },
        { q: 'Can an online platform accept CIB, Edahabia and cash on delivery?', a: 'Yes. In practice, the three are planned in the same order, the launch often uses payment on delivery or on site, and CIB and Edahabia are added once online access is open and tested.' },
        { q: 'How long does it take to develop a web platform?', a: 'It depends on the scope of the first version: the number of roles, journeys and means of payment. Our guide on real development times details the stages and what lengthens them.' },
        { q: 'Can you create a platform from France for the Algerian market?', a: 'Yes, if someone on site recruits the supply and follows the orders. Development is followed remotely with a written scope and a regular demo; filling the first side happens in the field.' },
        { q: 'What is the best company to develop a platform in Algeria?', a: 'There is no official ranking. Compare companies that show you a live platform, from both sides, with its back office, and that put the code, the domain and the accounts in your name. Our published lists on app development, SaaS and website creation give starting points.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'The core looks the same everywhere; what makes your platform is what you build first.' },
      { after: 2, text: 'Forty craftsmen across the country leave every city empty. Forty in one city make an offer.' },
    ],
    cta: { eyebrow: 'Describe your idea in five lines: we answer in writing', title: 'A platform idea, sellers or providers already in sight, and no scope yet', body: 'Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Tell us who offers, who asks, in which city and how people pay: we send back the first version to build. Written scope, code, domain and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read also', items: [
      { href: L.soft, kind: 'Service', name: 'Custom platform and software development' },
      { href: L.market, kind: 'Marketplace', name: 'After Jumia: building a marketplace in Algeria' },
      { href: L.resa, kind: 'Booking', name: 'Building the Booking equivalent in Algeria' },
      { href: L.form, kind: 'Training', name: 'Creating an online training platform' },
      { href: L.relation, kind: 'Matching', name: 'Creating a matching platform' },
      { href: L.billet, kind: 'Ticketing', name: 'Creating an online ticketing platform' },
      { href: L.saas, kind: 'SaaS', name: 'Agency, freelancer or in-house team for a SaaS' },
      { href: L.cahier, kind: 'Method', name: 'Specification: what to write, comparing three quotes' },
      { href: L.contact, kind: 'Contact', name: 'Describe your platform project' },
    ] },
  },
  ar: {
    kind: 'إنشاء منصة إلكترونية · الجزائر · 2027', title: 'إنشاء منصة إلكترونية في الجزائر (2027): متجر متعدد البائعين أم حجز أم تكوين أم ربط بمقدّمي الخدمات أم SaaS أم تذاكر، ما تشترك فيه كلها، وما يُبنى أولاً، وكيف يُملأ الجانبان، ومن يطوّرها',
    dek: '«عندي فكرة منصة، وتحدثت مع بائعين وزبائن، والجميع يجدها فكرة جيدة. لكنني لا أعرف هل هي متجر متعدد البائعين أم موقع حجز أم برنامج بالاشتراك، وهل أبدأ بموقع أم بتطبيق، وطلب مني مطوّر دفتر شروط لا أعرف كيف أكتبه.» إليكم دليل البداية: الأساس الذي تشترك فيه كل المنصات، وما يضيفه كل نوع، والنسخة الأولى التي تُبنى، وكيف لا تفتحون منصة فارغة.',
    publishedAt: 'ديسمبر 2026', readTime: '13 دقيقة قراءة', author: 'Symloop', about: ['إنشاء منصة إلكترونية', 'إنشاء منصة على الإنترنت', 'إنشاء منصة ويب في الجزائر', 'تطوير منصات الويب', 'منصة بيع عبر الإنترنت', 'الجزائر 2027'],
    intro: [
      '**الجواب المختصر.** إنشاء منصة إلكترونية يعني تجميع أساس تشترك فيه كل المنصات (حسابات بأدوار، وجانبان هما العرض والطلب، ودفع، وإشعارات، ولوحة إدارة، وإشراف)، ثم بضع كتل خاصة بنوع منصتكم: متجر متعدد البائعين، أو حجز، أو تكوين، أو ربط بمقدّمي الخدمات، أو ' + I('SaaS') + '، أو تذاكر. وللبداية، اختاروا النوع، واكتبوا نسخة أولى تخدم استعمالاً واحداً في مدينة واحدة أو فئة واحدة، واملؤوا جانب العرض يدوياً قبل الفتح للمشترين، وأطلقوا على الويب قبل التطبيق، إلا إذا كان الاستعمال في الميدان.',
      'هذه الصفحة موجّهة إلى رواد الأعمال والمؤسسات في الجزائر، وإلى المؤسسين المقيمين في فرنسا، ممن لديهم فكرة منصة ولا يعرفون بعدُ أي نوع هي. وهي دليل للتوجيه: فلكل نوع دليله المفصّل المشار إليه في النص. أرقام الأشكال مثال مركَّب؛ والصفحة لا تذكر أي سعر.',
    ],
    sections: [
      { heading: 'ما تشترك فيه كل المنصات', body: [
        'المتجر يبيع ما يملكه. أما المنصة فتجمع أشخاصاً لا يعرف بعضهم بعضاً، ولهذا يستغرق بناؤها وقتاً أطول من موقع. وهناك ستة عناصر تتكرر في كل منصة إلكترونية.',
      ], preOrdered: [
        '**حسابات وأدوار.** زبون، وبائع أو مقدّم خدمة، ومشرف، ومدير: كل واحد يرى أشياء مختلفة ويفعل أشياء مختلفة. اكتبوا قائمة الأدوار وما يحق لكل دور قبل رسم أي شاشة.',
        '**جانبان.** العرض (بائعون، فنادق، مكوّنون، حرفيون، منظّمون) والطلب (مشترون، مسافرون، متعلّمون، عائلات). هما مساران ولغتان، وغالباً جهازان: ينشر البائع من مكتبه، ويبحث المشتري من هاتفه.',
        '**الدفع.** في الجزائر تُحضَّر عملياً ثلاث طرق: بطاقة ' + I('CIB') + '، وبطاقة الذهبية، والدفع عند التسليم أو في المكان. ويجب أن يحمل كل طلب حالته الخاصة (للدفع، مدفوع، للتحصيل، مسترد)، وإلا فلن يعرف أحد من يدين لمن.',
        '**الإشعارات.** البائع الذي لا يُبلَّغ لا يجيب، والمشتري الذي لا يتلقى جواباً لا يعود. فاختاروا قناة موثوقة لكل لحظة: طلب جديد، تأكيد، تأخر، رسالة.',
        '**لوحة الإدارة.** الشاشة التي لا يراها أحد ويفتحها فريقكم كل صباح: طلبات متوقفة، نزاعات، حسابات للتأكيد، عمليات بحث بلا نتيجة، أرقام اليوم. والمنصة التي لا لوحة إدارة لها ينتهي بها الأمر إلى التسيير بجدول حسابات.',
        '**الإشراف.** إعلانات مكررة، صور منسوخة، تقييمات مزيفة، مقدّمو خدمات لا يحضرون: قرّروا من يتحقق، ومتى، وماذا يحدث بعد البلاغ.',
      ], after: [
        '**نتيجة مفيدة.** هذا الأساس جزء كبير من العمل، ويتشابه من نوع إلى آخر. فليذهب مالكم واهتمامكم إلى ما يخص نوع منصتكم، وإلى ترتيب بنائه.',
      ] },
      { heading: 'أي منصة: ما يضيفه كل نوع، وما يُبنى أولاً', body: [
        'اختاروا نوعاً فوق الشكل. يبقى الأساس مضاءً؛ وتضيء الكتل الخاصة بهذا النوع، بخط متصل للنسخة الأولى وبخط متقطع لما بعدها، والجملة تحت الشكل تقول من أين تبدؤون.',
      ], visual: 'quelle', ordered: [
        '**متجر متعدد البائعين، أو منصة بيع عبر الإنترنت.** ما يميّزه عن متجر عادي: كتالوج يغذّيه آخرون، وتوصيل يُتابَع لكل بائع، وعمولة تُحسب ثم تحويل يُنجز. النسخة الأولى: فئة واحدة، وبضعة بائعين تعرفونهم، وطلبات تُدفع عند التسليم، وتحويلات مسجَّلة في لوحة الإدارة. التفاصيل: [بعد جوميا: إنشاء سوق إلكترونية في الجزائر](' + L.market + ').',
        '**الحجز.** الجوهر هو التوفّر: لا يمكن بيع غرفة أو موعد أو سيارة مرتين. النسخة الأولى: تقويم موثوق لنوع واحد من العروض، وطلب تؤكده المؤسسة، وعربون أو دفع في المكان، وقواعد إلغاء مكتوبة. التفاصيل: [إنشاء معادل بوكينغ في الجزائر](' + L.resa + ').',
        '**التكوين عبر الإنترنت.** ما يُباع هو الوصول. النسخة الأولى: دورة واحدة كاملة تُدفع ثم تُفتح، وفيديوهات محمية، وتقدّم كل متعلّم؛ أما الاختبارات والشهادات والاشتراكات فتأتي حين يُتم المتعلّمون الدورة. التفاصيل: [كيف تنشئون منصة تكوين عبر الإنترنت](' + L.form + ').',
        '**الربط بمقدّمي الخدمات (حرفيون، خدمات منزلية).** المنتج هو الثقة والقرب. النسخة الأولى: مهنة واحدة، ومدينة واحدة، ومقدّمو خدمات يُتحقق منهم واحداً واحداً، وطلب يُرسَل إلى من هم في المنطقة، وتقييم بعد الخدمة. التفاصيل: [كيف تنشئون منصة ربط بمقدّمي الخدمات](' + L.relation + ').',
        '**' + I('SaaS') + ' يُباع بالاشتراك.** لا يوجد إلا جانب واحد يُملأ: المؤسسات الزبونة. والمهم هو فصل بيانات كل مؤسسة والاشتراك. النسخة الأولى: عملية مهنية واحدة، لنوع واحد من الزبائن. التفاصيل: [وكالة أم مستقل أم فريق داخلي لإنشاء منصة SaaS](' + L.saas + ').',
        '**التذاكر.** يُحكم على المنصة في سهرة واحدة، عند الباب. النسخة الأولى: فعالية واحدة من البداية إلى النهاية، وحصص لكل فئة، وتذكرة ' + I('QR') + '، ومراقبة تعمل حتى دون شبكة. التفاصيل: [إنشاء منصة تذاكر عبر الإنترنت](' + L.billet + ').',
      ], after: [
        '**هل تمزج فكرتكم بين نوعين؟** هذا شائع: تكوين مع حجز حصص، أو متجر مع حرفيين. اختاروا نوع المعاملة الرئيسية، أي التي تجعل الناس يعودون، وابنوه، واتركوا الآخر لما بعد.',
      ] },
      { heading: 'البيضة والدجاجة: ملء الجانبين', body: [
        'دون بائعين لا مشترين؛ ودون مشترين يغادر البائعون. وهذه أول صعوبة في منصة ذات جانبين، وهي ليست تقنية. حرّكوا المؤشر: تحت عدد معيّن من البائعين يبحث الزوار فلا يجدون شيئاً ولا يعودون؛ وفوقه تصل الطلبات.',
      ], visual: 'cotes', after: [
        '**ما يقوله الشكل.** الأرقام خيالية لكن الشكل مفيد: فالعتبة لا تتوقف على مجموع البائعين في البلد، بل على ما يجده الزائر في مدينته وفي فئته. أربعون حرفياً موزعون على كامل البلاد يتركون كل مدينة فارغة؛ وأربعون في مدينة واحدة يبدؤون في تكوين عرض. ست طرق لملء جانب أولاً:',
      ], ordered: [
        '**تضييق النطاق.** مدينة واحدة، وفئة واحدة، ومهنة واحدة. هذا هو القرار الذي يخفض العتبة، ولا يتطلب أي تطوير.',
        '**البدء بالعرض، يدوياً.** اتصلوا، وزوروا، وأنشئوا البطاقات بأنفسكم مع البائع، والتقطوا الصور. فالمسجَّلون الأوائل يُكسبون واحداً واحداً.',
        '**تقديم أداة مفيدة حتى دون مشترين.** مفكرة للحرفي، ومتابعة مخزون للبائع، وقائمة حضور للمكوّن: يبقى لأن الأداة تخدمه منذ الآن.',
        '**أن تكونوا أنتم العرض الأول.** يمكن لمتجركم أو مدرستكم أو وكالتكم أن تملأ المنصة في البداية، ثم تفتحوها للآخرين.',
        '**جلب طلب موجود عندكم.** صفحة متابَعة، أو ملف زبائن، أو جمعية، أو شبكة من الجالية: الطلب الموجود أفضل من حملة نحو منصة فارغة.',
        '**عدّ عمليات البحث بلا نتيجة.** كل بحث فارغ يقول أي بائع تستقطبون وفي أي مدينة. وهو المقياس الذي يُنظر إليه كل أسبوع قبل عدد الزيارات.',
      ] },
      { heading: 'الويب أولاً أم التطبيق أولاً', body: [
        'يقارن الشكل بين إطلاقين للمنصة نفسها على ستة أشهر: أحدهما على الويب والآخر عبر تطبيق. الأشهر والأرقام مثال مركَّب؛ فانظروا خصوصاً متى يصل المستخدمون الأوائل، وكم تصحيحاً يُسلَّم بعدها.',
      ], visual: 'webapp', after: [
        '**الويب أولاً في معظم الحالات.** الرابط يُفتح على كل الهواتف، ويُشارك في محادثة، ويمكن أن يظهر في البحث؛ والتصحيح يصبح متاحاً يوم يكون جاهزاً. فتتعلمون أسرع ما يفعله مستخدموكم فعلاً، ثم يعتمد التطبيق على الخادم نفسه.',
        '**التطبيق أولاً حين يكون الاستعمال في الميدان.** مقدّم خدمة متنقّل يتلقى الطلبات، أو مراقبة تذاكر عند الباب، أو عمل دون اتصال، أو استعمال يومي يهم فيه الإشعار. وكثيراً ما يكون الجواب مزيجاً: الويب لمن يبحثون، والتطبيق لمن يعملون عليه كل يوم.',
        '**وفي الحالتين، حضّروا العربية والفرنسية منذ النماذج الأولى.** قلب الشاشات من اليمين إلى اليسار لاحقاً يتطلب جهداً أكبر من رسمها كذلك منذ البداية.',
      ] },
      { heading: 'الدفع: ثلاث طرق تُحضَّر منذ النسخة الأولى', body: [
        'نادراً ما تعيش منصة ويب في الجزائر بوسيلة دفع واحدة. والسؤال العملي هو أيها يُبنى أولاً، وما الذي يجب أن تحفظه لوحة الإدارة.',
      ], list: [
        '**عند التسليم أو في المكان.** هي غالباً الطريقة الأولى، لأن المشتري لا يعرفكم بعدُ. حضّروا التأكيد قبل الإرسال، ومتابعة ما جرى تحصيله ومن حصّله، والإرجاع.',
        '**' + I('CIB') + ' والذهبية.** يمر الدفع الإلكتروني عبر بنككم أو عبر بريد الجزائر، ثم عبر ربط يُختبر طلباً طلباً: دفع مقبول، مرفوض، متروك، مسترد. ابدؤوا الطلب مبكراً. انظروا [حلول الدفع الإلكتروني في الجزائر](' + L.paiement + ').',
        '**من يقبض ومن يحوّل.** في منصة متعددة البائعين، قرّروا هل يمر المال عبركم أم يذهب مباشرة إلى البائع؛ وفي الحالتين يجب أن يبيّن كل طلب حصة البائع وعمولتكم وتاريخ التحويل.',
      ] },
      { heading: 'من يبنيها، وانطلاقاً من أي وثيقة', body: [
        '**لاختبار الفكرة** يكفي غالباً نموذج وجدول حسابات وهاتف: أنجزوا عشر معاملات يدوياً. **ولنموذج أولي** قد يناسب مستقل أو أداة دون برمجة. **أما منصة تقبض الدفع، بجانبين ولوحة إدارة ومستقبل**، فتحتاج إلى فريق يغطي الخادم والواجهات والاختبارات والاستضافة: شركة تطوير، أو فريق داخلي إن كان عندكم من يقوده.',
        '**الوثيقة التي تغيّر كل شيء** تقع في بضع صفحات: الأدوار، والمسار الرئيسي لكل جانب، ووسائل الدفع، وما يجب أن تُظهره لوحة الإدارة، وما لا تفعله النسخة الأولى. دليلنا [دفتر شروط تطبيق أو منصة](' + L.cahier + ') يقول ما يُكتب لمقارنة ثلاثة عروض، و[كم من الوقت لتطوير تطبيق أو منصة](' + L.delais + ') يعرض المراحل وما يطيلها.',
        '**ثلاث نقاط تُكتب في العقد**: الكود واسم النطاق والحسابات باسمكم؛ وعرض في مواعيد ثابتة؛ وما يشمله العمل بعد الإطلاق.',
      ] },
      { heading: 'أفضل الشركات لتطوير منصة في الجزائر', body: [
        '**لا يوجد ترتيب رسمي** لشركات تطوير منصات الويب في الجزائر، وهذه الصفحة لا ترتّب أحداً. قوائمنا المنشورة تحتفظ بالشركات وفق معايير يمكن التحقق منها: [أفضل شركات تطوير التطبيقات](' + L.topapp + ')، و[شركات تطوير SaaS في الجزائر](' + L.topsaas + ')، و[وكالات إنشاء المواقع](' + L.topweb + '). وأضيفوا معاييركم: منصة عاملة يمكنكم فتحها وتجربتها من الجانبين، ودفع ' + I('CIB') + ' أو الذهبية سبق دمجه، ولوحة إدارة تُعرض عليكم، وعربية من اليمين إلى اليسار، ونطاق مكتوب قبل عرض السعر، والكود والحسابات باسمكم.',
        '**Symloop أحد هذه الخيارات، ونحن ندافع عنه.** شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع. وهي تبني تطبيقات هاتف، ومنصات ويب، ومنصات ' + I('SaaS') + '، وبرامج تسيير، وحلول ذكاء اصطناعي. كل مشروع ينطلق من نطاق مكتوب؛ والكود والنطاق والحسابات باسم الزبون؛ وهناك عرض كل أسبوعين. وتقييم Symloop على ' + I('Clutch') + ' هو ' + I('5,0') + '. إذا كانت عندكم فكرة منصة ولا وثيقة بعدُ، فمن هنا نبدأ معكم: نسخة أولى يمكن تسميتها وتقديرها وإطلاقها.',
      ] },
      { heading: 'قبل أن تبدؤوا: سبعة أسئلة، والأسئلة التي تُطرح علينا', body: [
        'إذا استطعتم الإجابة كتابةً عن هذه الأسئلة السبعة، فعندكم معظم النطاق.',
      ], list: [
        '**المعاملة**: «ما الذي يُباع أو يُحجز أو يُطلب، في جملة واحدة؟»',
        '**الجانبان**: «من يعرض، ومن يطلب، وأيهما أصعب استقطاباً؟»',
        '**النطاق**: «أي مدينة وأي فئة للنسخة الأولى؟»',
        '**العرض الأول**: «أي بائعين أو مقدّمي خدمات عندنا من الآن، بأسمائهم؟»',
        '**الدفع**: «عند التسليم، أو ' + I('CIB') + '، أو الذهبية: أيها عند الإطلاق، ومن يحوّل لمن؟»',
        '**الإيراد**: «عمولة أم اشتراك أم إبراز أم تذكرة: ما الذي يُبقي المنصة حية؟»',
        '**اليوم التالي**: «من يفتح لوحة الإدارة كل صباح؟»',
      ], faq: [
        { q: 'كيف أنشئ منصة إلكترونية؟', a: 'اختاروا النوع (متجر متعدد البائعين، حجز، تكوين، ربط بمقدّمي الخدمات، ' + I('SaaS') + ' أو تذاكر)، واكتبوا الأدوار والمسار الرئيسي لكل جانب، وابنوا نسخة أولى لمدينة واحدة أو فئة واحدة، واملؤوا العرض يدوياً، ثم افتحوا للطلب. أما الأساس المشترك (الحسابات، الدفع، الإشعارات، لوحة الإدارة، الإشراف) فيُبنى مرة واحدة.' },
        { q: 'ما الفرق بين سوق متعددة البائعين ومنصة بيع عبر الإنترنت ومتجر؟', a: 'المتجر يبيع منتجاته. أما السوق متعددة البائعين فهي منصة بيع عبر الإنترنت ينشر فيها عدة بائعين منتجاتهم: فتحتاج إلى فضاء للبائع، وعمولة، وتحويل، وإشراف.' },
        { q: 'كيف نطلق منصة ذات جانبين ولا أحد فيها بعدُ؟', a: 'ضيّقوا النطاق إلى مدينة وفئة، واستقطبوا العرض يدوياً أولاً، وقدّموا له أداة مفيدة حتى دون مشترين، واجلبوا طلباً موجوداً عندكم، وتابعوا كل أسبوع عمليات البحث بلا نتيجة.' },
        { q: 'هل نبدأ بموقع ويب أم بتطبيق هاتف؟', a: 'بالويب في معظم الحالات: الرابط يُفتح على كل الهواتف ويُصحَّح في اليوم نفسه. وبالتطبيق إذا كان الاستعمال في الميدان أو دون اتصال أو يومياً مع إشعارات.' },
        { q: 'هل يمكن لمنصة إلكترونية أن تقبل CIB والذهبية والدفع عند التسليم؟', a: 'نعم. عملياً تُحضَّر الطرق الثلاث في الطلب نفسه، وكثيراً ما يُطلق بالدفع عند التسليم أو في المكان، ثم تُضاف ' + I('CIB') + ' والذهبية حين يُفتح الوصول الإلكتروني ويُختبر.' },
        { q: 'كم من الوقت يتطلب تطوير منصة ويب؟', a: 'يتوقف ذلك على نطاق النسخة الأولى: عدد الأدوار والمسارات ووسائل الدفع. ودليلنا عن آجال التطوير الفعلية يفصّل المراحل وما يطيلها.' },
        { q: 'هل يمكن إنشاء منصة من فرنسا للسوق الجزائرية؟', a: 'نعم، إذا كان هناك من يستقطب العرض ويتابع الطلبات في المكان. يُتابَع التطوير عن بُعد بنطاق مكتوب وعرض منتظم؛ أما ملء الجانب الأول فيكون في الميدان.' },
        { q: 'ما أفضل شركة لتطوير منصة في الجزائر؟', a: 'لا يوجد ترتيب رسمي. قارنوا شركات تُظهر لكم منصة عاملة من الجانبين مع لوحة إدارتها، وتضع الكود والنطاق والحسابات باسمكم. وقوائمنا المنشورة عن تطوير التطبيقات و' + I('SaaS') + ' وإنشاء المواقع نقاط انطلاق.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'الأساس يتشابه في كل مكان؛ وما يصنع منصتكم هو ما تبنونه أولاً.' },
      { after: 2, text: 'أربعون حرفياً في البلاد كلها يتركون كل مدينة فارغة. وأربعون في مدينة واحدة يكوّنون عرضاً.' },
    ],
    cta: { eyebrow: 'صِفوا فكرتكم في خمسة أسطر: نجيبكم كتابةً', title: 'فكرة منصة، وبائعون أو مقدّمو خدمات في الأفق، ولا نطاق مكتوب بعدُ', body: 'Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع. أخبرونا من يعرض، ومن يطلب، وفي أي مدينة، وكيف يُدفع: نرسل إليكم النسخة الأولى التي تُبنى. نطاق مكتوب، والكود والنطاق والحسابات باسمكم، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.soft, kind: 'خدمة', name: 'تطوير المنصات والبرمجيات على المقاس' },
      { href: L.market, kind: 'متجر', name: 'بعد جوميا: إنشاء سوق إلكترونية في الجزائر' },
      { href: L.resa, kind: 'حجز', name: 'إنشاء معادل بوكينغ في الجزائر' },
      { href: L.form, kind: 'تكوين', name: 'إنشاء منصة تكوين عبر الإنترنت' },
      { href: L.relation, kind: 'ربط', name: 'إنشاء منصة ربط بمقدّمي الخدمات' },
      { href: L.billet, kind: 'تذاكر', name: 'إنشاء منصة تذاكر عبر الإنترنت' },
      { href: L.saas, kind: I('SaaS'), name: 'وكالة أم مستقل أم فريق داخلي لمنصة SaaS' },
      { href: L.cahier, kind: 'منهجية', name: 'دفتر الشروط: ماذا يُكتب، ومقارنة ثلاثة عروض' },
      { href: L.contact, kind: 'تواصل', name: 'صِفوا مشروع منصتكم' },
    ] },
  },
};

const KEYWORDS = "créer une plateforme en ligne, création plateforme en ligne, créer une plateforme web algérie, développement plateforme web, plateforme de vente en ligne, créer une plateforme en ligne algérie, créer une marketplace algérie, plateforme de réservation algérie, plateforme e-learning algérie, plateforme de mise en relation, créer un saas algérie, billetterie en ligne algérie, plateforme paiement cib edahabia, entreprise développement plateforme algérie, create an online platform, web platform development algeria, marketplace development algeria, إنشاء منصة إلكترونية, إنشاء منصة إلكترونية في الجزائر, تطوير منصات الويب, منصة بيع عبر الإنترنت, شركة تطوير منصات الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
