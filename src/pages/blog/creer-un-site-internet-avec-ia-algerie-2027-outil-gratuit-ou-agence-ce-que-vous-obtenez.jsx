import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez.mjs';

const SLUG = 'creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez';
// Short figure keys: the figure folder path is long on Windows, and longer keys overflow MAX_PATH when rendering.
const FIGURES = ['heure', 'grille', 'besoin', 'partir'];
const DATE = '2026-11-29';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  contact: '/contact/',
  agences: '/agences-web-algerie/',
  topinfo: '/top-entreprises-informatiques-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  paiement: '/solutions-paiement-en-ligne-algerie/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  agenceweb: '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  hebergeur: '/blog/comment-changer-d-hebergeur-de-site-internet-en-algerie-2027-sans-coupure-site-mails-dns-bascule-retour-arriere-transfert-du-nom-de-domaine/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  lente: '/blog/application-lente-reseau-faible-algerie-2027-ce-qu-on-construit-pour-qu-elle-soit-rapide-poids-des-ecrans-cache-pagination-index-mesure/',
  ecommerce: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
};

const CONTENT = {
  fr: {
    kind: 'Créer un site internet · Algérie · 2027', title: "Créer un site internet avec IA ou un outil gratuit en Algérie (2027) : ce que vous obtenez en une heure, ce qui manque à une entreprise (nom de domaine, arabe, vitesse, paiement CIB / Edahabia, visibilité par ville) et quand passer à un site sur mesure sans tout perdre",
    dek: "« J'ai demandé à une IA de créer le site de mon entreprise : en une heure, j'avais trois pages, des textes et des photos. Mais l'adresse est celle de l'outil, il n'y a pas d'arabe, rien ne sort sur Google quand on cherche notre métier à Sétif, et un client m'a demandé s'il pouvait payer par carte. Est-ce que ça suffit, ou faut-il passer par une agence ? » Un générateur IA ou un constructeur gratuit donne vite un site qui se montre ; il ne donne pas un site qu'on trouve, qui s'ouvre vite et qui encaisse en Algérie. Voici ce que vous obtenez, ce qui manque, les cas où l'outil suffit, et comment passer au sur mesure sans perdre ce qui est fait.",
    publishedAt: 'Novembre 2026', readTime: '11 min de lecture', author: 'Symloop', about: ['Créer un site internet avec IA', 'Créer un site internet gratuit', 'Création site internet Algérie', 'Création site web Algérie', 'Agence création site web Algérie', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Créer un site internet avec IA ou avec un outil gratuit vous donne, en une heure, quelques pages présentables : des textes rédigés, des photos, un bouton de contact, en ligne sur une adresse de l'outil. Ce que l'outil ne vous donne pas, c'est ce qu'une entreprise en Algérie finit par demander : un nom de domaine à votre nom, l'arabe et le français de droite à gauche, des pages rapides sur téléphone en réseau faible, une page par service et par ville pour Google, le paiement CIB / Edahabia, la réservation, un espace client ou un catalogue relié au stock, et la liberté de partir avec vos contenus. Pour une présentation simple, l'outil suffit ; dès que le site doit être relié à votre banque, à vos dossiers ou à votre stock, c'est un site sur mesure, construit par une société de développement, qui fait le travail.",
      "Cette page s'adresse aux gérantes et gérants d'entreprise, de commerce, de cabinet ou d'école en Algérie qui vont essayer un générateur de site IA ou un constructeur en ligne gratuit, ou qui l'ont fait et touchent ses limites. Elle ne classe et ne nomme aucun outil : les possibilités changent d'un outil et d'une formule à l'autre, vérifiez-les sur le vôtre. Elle complète [le site vitrine qui ne ramène aucune demande](" + L.vitrine + "), pour ce que doit contenir un site, et [comment choisir une agence de développement web](" + L.agenceweb + "), pour comparer des devis. Le déroulé d'une heure et les besoins des figures sont un exemple construit ; la page ne cite aucun prix.",
    ],
    sections: [
      { heading: "Une heure avec l'IA : ce que vous obtenez vraiment", body: [
        "La figure suit une heure type avec un générateur de site IA : vous décrivez votre activité, l'outil propose une structure, rédige, choisit des photos et met trois pages en ligne. Puis s'allument, une par une, les cinq choses qui manquent encore à une entreprise.",
      ], visual: 'heure', after: [
        "**Ce que vous obtenez.** Une structure classique (accueil, services, contact), des textes corrects, des photos, un bouton d'appel, une mise en page qui tient sur téléphone. C'est réel, et c'est utile : pour tester une idée, préparer un salon, ou avoir enfin quelque chose à montrer quand un client demande « vous avez un site ? ». **Ce que vous n'obtenez pas.** Des textes qui parlent de votre entreprise plutôt que d'une entreprise de votre métier : l'outil écrit à partir de votre description, il ne connaît ni vos chantiers, ni vos clients, ni vos zones. Des photos qui sont les vôtres. Et tout ce qui relie le site au reste de votre activité.",
        "**Ce que dit Google.** Google écrit qu'il juge la qualité et l'utilité d'un contenu, quelle que soit la façon dont il a été produit : un texte n'est pas pénalisé parce qu'une IA l'a rédigé. Mais un texte générique, proche de celui de mille autres sites du même métier, n'apporte rien de plus au client que les autres. Ce qui vous distingue, vos réalisations, vos photos, les villes que vous servez, vous seul pouvez le fournir.",
      ] },
      { heading: "Les limites qu'une entreprise rencontre en Algérie", body: [
        "Neuf points, dans l'ordre où on les rencontre en général. Chacun se vérifie sur votre outil avant d'y passer des semaines.",
      ], preOrdered: [
        "**Le nom de domaine, et qui le détient.** Une formule gratuite met souvent le site sur une sous-adresse de l'outil. Votre propre nom, en .dz ou en .com, doit être enregistré à votre nom, avec une adresse électronique de votre entreprise, même s'il est acheté depuis l'outil : sinon, le jour où vous partez, l'adresse peut rester derrière vous. Le détail est dans [qui possède le nom de domaine et l'hébergement](" + L.domaine + ").",
        "**L'arabe et le français, de droite à gauche.** Traduire les textes ne suffit pas : en arabe, la page entière se retourne, menus, boutons, flèches, chiffres et numéros de téléphone compris. Tous les modèles ne le font pas proprement ; testez une page en arabe sur un téléphone avant de construire le reste. Voir [une application en arabe et en français](" + L.bilingue + ").",
        "**La vitesse sur téléphone et en réseau faible.** Vos clients ouvrent le site sur un téléphone, souvent hors wifi. Les photos en pleine taille et les scripts de l'outil pèsent, et vous ne contrôlez pas toujours ce que le modèle charge. Google utilise la version mobile d'un site pour l'indexer et le classer : mesurez l'ouverture d'une page sur un vrai téléphone. Voir [une application lente en réseau faible](" + L.lente + ").",
        "**Le contact et WhatsApp.** Un bouton d'appel et un bouton WhatsApp visibles à chaque écran, un formulaire court, et une demande qui arrive chez quelqu'un qui la lit. L'outil pose un bouton ; à vous de vérifier où arrivent les messages, et de les compter.",
        "**La visibilité sur Google par service et par ville.** Un client tape « climatisation Sétif », pas le nom de votre entreprise. Il faut une page par service et par ville servie, écrite avec ses mots, sur votre propre domaine. Une page « Services » unique, générée en une minute, ne répond à aucune de ces recherches. Aucune méthode ne garantit une position.",
        "**Le paiement CIB / Edahabia.** Encaisser en ligne avec les cartes algériennes demande un contrat de paiement en ligne avec votre banque, ou avec Algérie Poste pour Edahabia, puis une intégration avec la plateforme qu'ils vous ouvrent. Les modules de paiement des constructeurs généralistes visent d'abord d'autres moyens de paiement ; vérifiez avant de promettre le paiement par carte. Voir [les solutions de paiement en ligne en Algérie](" + L.paiement + ").",
        "**La réservation ou l'espace client.** Un module de prise de rendez-vous standard peut suffire. Dès que la réservation suit vos règles, plusieurs agents, un acompte, une confirmation par un employé, ou que le client doit retrouver ses commandes, ses devis ou ses documents, le site doit lire et écrire dans vos dossiers.",
        "**Le catalogue relié au stock.** Au-delà de quelques dizaines de produits, il faut des catégories, des filtres et une recherche ; et si les quantités du site doivent suivre votre logiciel de stock, il faut un lien entre les deux, sinon le site vend ce que vous n'avez plus. Pour la vente en ligne, voir [le site e-commerce en Algérie](" + L.ecommerce + ").",
        "**Exporter et partir.** Avant d'écrire vos textes dans un outil, vérifiez ce qu'il laisse sortir : textes, images, liste des pages, demandes reçues. Certains outils permettent un export complet, d'autres presque rien. Ce que vous ne pouvez pas exporter, vous le recopierez à la main le jour du départ.",
      ], visual: 'grille', after: [
        "**Le point commun.** Les cinq premières limites se règlent souvent avec une formule payante, du soin et du temps. Le paiement, la réservation à vos règles, l'espace client et le stock demandent autre chose : que le site soit relié à vos systèmes. C'est là que passe la frontière entre un outil et un développement.",
      ] },
      { heading: "Ce que votre site doit faire : outil, constructeur ou sur mesure", body: [
        "Cochez au-dessus de la figure ce dont votre entreprise a besoin. L'aiguille se place sur la solution qui suffit, et la phrase sous les boutons dit laquelle et pourquoi. C'est le besoin le plus exigeant qui décide.",
      ], visual: 'besoin', after: [
        "**Trois zones.** Outil IA ou gratuit : une présentation simple, pour commencer. Constructeur payant : votre domaine, plusieurs pages, deux langues, un catalogue simple ; c'est souvent un choix raisonnable pour un cabinet, un artisan ou un commerce qui veut d'abord être trouvé. Site sur mesure : dès qu'un besoin relie le site à vos systèmes, le paiement CIB / Edahabia, un espace client relié à vos dossiers, un catalogue relié au stock.",
        "**Le classement est indicatif.** Un constructeur peut faire plus que la figure ne le dit, un autre moins : la figure dit quoi vérifier, pas quel outil choisir. Et la création d'un site web en Algérie commence toujours au même endroit : la liste de ce que le site doit faire, écrite avant de choisir l'outil ou le prestataire.",
      ] },
      { heading: "Les cas où un outil IA ou gratuit suffit", body: [
        "Ce serait mal vous conseiller que de dire qu'il faut toujours un site sur mesure. Un générateur IA ou une formule gratuite est un bon choix dans ces cas :",
      ], list: [
        "**Vous testez une activité.** Une page pour voir si une offre intéresse, avant d'investir dans un site complet.",
        "**Vous avez besoin d'une présence, pas de demandes en ligne.** Qui vous êtes, ce que vous faites, votre numéro, votre adresse et vos horaires ; vos clients viennent par le bouche-à-oreille et veulent seulement vérifier que vous existez.",
        "**Un événement ou une campagne.** Un salon, une ouverture, une inscription limitée dans le temps : une page qui vivra quelques semaines.",
        "**Vous préparez votre cahier des charges.** Un brouillon fait avec l'IA aide à voir quelles pages vous voulez, dans quel ordre, avec quels mots ; il devient une bonne base pour le périmètre écrit d'un site sur mesure.",
      ], after: [
        "**Deux précautions, même dans ces cas.** Réservez votre nom de domaine à votre nom dès maintenant, même si le site vit encore sur l'adresse de l'outil. Et gardez une copie de vos textes et de vos photos hors de l'outil.",
      ] },
      { heading: 'Partir sans tout perdre : passer au sur mesure', body: [
        "Choisissez votre site actuel au-dessus de la figure : elle montre ce qui se récupère, ce qui se reprend à la main ou se demande, et ce qui se reconstruit, puis ce que devient chaque élément dans le nouveau site.",
      ], visual: 'partir', after: [
        "**Sept étapes, dans cet ordre.** Le principe : ce qui porte votre réputation en ligne, le nom de domaine et les adresses, se garde ; ce qui porte votre contenu se reprend ; ce qui doit être rapide et relié se reconstruit.",
      ], ordered: [
        "**Garder le nom de domaine.** Vérifiez chez le registrar que votre société en est titulaire ; s'il a été pris dans l'outil ou par une agence, demandez son transfert avant tout le reste. Le domaine porte vos liens, vos adresses électroniques et ce que Google connaît déjà de vous. Si vous changez aussi d'hébergeur, voir [changer d'hébergeur sans coupure](" + L.hebergeur + ").",
        "**Lister toutes les adresses actuelles.** Chaque page, chaque fiche produit. Dans le nouveau site, chaque ancienne adresse est redirigée de façon permanente (redirection 301) vers la page qui la remplace : Google recommande ces redirections lors d'un déplacement de site, et les liens déjà acquis continuent de mener quelque part. Si le site vivait sur une sous-adresse de l'outil, vérifiez si l'outil permet de rediriger ; sinon, prévenez vos clients et mettez à jour vos fiches.",
        "**Reprendre les textes, puis les réécrire.** Ils servent de base : on les découpe en une page par service et par ville, avec vos mots et vos réalisations.",
        "**Récupérer les images en original.** Vos photos, pas celles de la banque d'images de l'outil, puis les compresser pour le téléphone.",
        "**Exporter les contacts et les demandes reçues.** Avant de fermer le compte de l'outil.",
        "**Reconstruire ce qui doit être relié.** Le paiement, la réservation, l'espace client, le stock : c'est la partie qui justifie le sur mesure, avec un périmètre écrit et une démo toutes les deux semaines.",
        "**Fermer l'ancien compte en dernier.** Après la mise en ligne, les redirections vérifiées et les exports faits.",
      ] },
      { heading: 'Les meilleures agences de création de site web en Algérie', body: [
        "**Il n'existe pas de classement officiel** des agences de création de site web en Algérie, et cette page n'en propose pas. Nos listes publiées retiennent des sociétés sur des critères vérifiables, sans les classer entre elles : [les agences web en Algérie](" + L.agences + "), [le Top des entreprises informatiques en Algérie](" + L.topinfo + ") et [le Top des entreprises de développement d'application en Algérie 2027](" + L.topapp + "). Pour un site qui doit faire plus que se montrer, ajoutez vos critères : des sites en ligne que vous pouvez ouvrir sur votre téléphone, l'arabe de droite à gauche déjà livré, un paiement CIB / Edahabia déjà intégré si vous en avez besoin, le domaine, le code et les comptes à votre nom, un périmètre écrit avant le devis.",
        "**Symloop est l'une de ces options, et nous la défendons.** Société de logiciel installée à Alger et à Sétif depuis 2012, elle a livré plus de 100 projets : applications mobiles, plateformes web, SaaS, logiciels de gestion et IA. Chaque projet part d'un périmètre écrit ; le code, le nom de domaine et les comptes sont au nom du client ; une démo a lieu toutes les deux semaines. Symloop est notée 5,0 sur Clutch. Si votre site doit être trouvé par service et par ville, parler arabe et français, encaisser ou se relier à vos dossiers, c'est exactement le travail que nous faisons ; si un outil suffit, nous vous le dirons.",
      ] },
      { heading: "Avant de commencer : six questions, et celles qu'on nous pose", body: [
        "Posez-les à l'outil que vous essayez, à l'agence que vous consultez, et à vous-même.",
      ], list: [
        "**L'objectif** : « Le site doit-il seulement nous présenter, ou ramener des demandes, des réservations, des ventes ? »",
        "**Le domaine** : « Le nom de domaine sera-t-il enregistré à notre nom, avec une adresse de notre entreprise ? »",
        "**Les langues** : « La version arabe s'affiche-t-elle de droite à gauche sur un téléphone, menus et numéros compris ? »",
        "**La recherche** : « Aurons-nous une page par service et par ville que nous servons ? »",
        "**Les liens** : « Le site doit-il être relié à une banque, à nos dossiers clients ou à notre stock ? »",
        "**Le départ** : « Que pourrons-nous exporter, et les anciennes adresses pourront-elles être redirigées ? »",
      ], faq: [
        { q: 'Peut-on créer un site internet avec IA ?', a: "Oui. Un générateur de site IA produit en une heure environ une structure, des textes, des photos et quelques pages en ligne. C'est un bon départ pour une présentation simple ; pour une entreprise qui veut être trouvée par ville, parler arabe et français ou encaisser en ligne, ce n'est qu'un brouillon." },
        { q: 'Peut-on créer un site internet gratuit pour son entreprise ?', a: "Oui, avec la formule gratuite d'un constructeur en ligne ou d'un générateur IA. Le site vit alors souvent sur une sous-adresse de l'outil, avec des limites de pages et de fonctions. Réservez quand même votre nom de domaine à votre nom." },
        { q: 'Un site généré par IA est-il pénalisé par Google ?', a: "Pas parce qu'il est généré par IA : Google écrit qu'il juge la qualité et l'utilité du contenu, quelle que soit la façon dont il est produit. Un texte générique, proche de celui d'autres sites, n'aide simplement pas à se distinguer." },
        { q: 'Un site gratuit peut-il accepter le paiement CIB ou Edahabia ?', a: "Rarement tel quel. Il faut un contrat de paiement en ligne avec votre banque, ou avec Algérie Poste pour Edahabia, puis une intégration avec leur plateforme : c'est un travail de développement." },
        { q: 'Mon site doit-il être en arabe et en français ?', a: "Si vos clients lisent les deux, oui. En arabe, toute la page passe de droite à gauche : menus, boutons, chiffres et numéros. Testez-le sur un téléphone avant de choisir un outil." },
        { q: 'Quand passer à un site sur mesure ?', a: "Quand un besoin relie le site à vos systèmes : paiement CIB / Edahabia, réservation à vos règles, espace client relié à vos dossiers, catalogue relié au stock. Ou quand l'outil ne permet plus les pages par service et par ville dont vous avez besoin." },
        { q: 'Comment quitter un site IA ou un constructeur sans perdre son référencement ?', a: "Gardez le nom de domaine, listez toutes les anciennes adresses et redirigez chacune de façon permanente vers la nouvelle page, reprenez les textes et les images, exportez les contacts, et fermez l'ancien compte en dernier." },
        { q: 'Quelle est la meilleure agence de création de site web en Algérie ?', a: "Il n'existe pas de classement officiel. Des listes publiées, comme nos pages sur les agences web et les entreprises informatiques en Algérie, retiennent des sociétés sur des critères vérifiables. La meilleure pour vous a des sites en ligne que vous pouvez ouvrir et met le domaine, le code et les comptes à votre nom." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "En une heure, l'IA vous donne un site qui se montre. Pas encore un site qu'on trouve, qui s'ouvre vite et qui encaisse." },
      { after: 4, text: "Le nom de domaine et les adresses se gardent ; c'est le reste qui se reconstruit." },
    ],
    cta: { eyebrow: "Envoyez-nous le lien de votre site actuel, même généré par IA : nous répondons par écrit", title: "Un site fait en une heure qui ne sort pas sur Google, pas d'arabe, un client qui veut payer par carte, ou un outil dont vous ne savez pas comment partir", body: "Symloop, société de logiciel à Alger et à Sétif depuis 2012, a livré plus de 100 projets, dont des plateformes web : périmètre écrit avant le code, domaine, code et comptes à votre nom, une démo toutes les deux semaines. Dites-nous ce que le site doit faire, et ce qui existe déjà." },
    related: { label: 'À lire aussi', items: [
      { href: L.soft, kind: 'Service', name: 'Développement web et logiciel sur mesure' },
      { href: L.agences, kind: 'Liste', name: 'Agences web en Algérie' },
      { href: L.vitrine, kind: '2027', name: 'Site vitrine : un site qui ne ramène aucune demande' },
      { href: L.agenceweb, kind: '2027', name: 'Choisir une agence de développement web' },
      { href: L.domaine, kind: '2027', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.bilingue, kind: '2027', name: 'Arabe et français, de droite à gauche' },
      { href: L.paiement, kind: 'Liste', name: 'Solutions de paiement en ligne en Algérie' },
      { href: L.contact, kind: 'Contact', name: 'Décrire votre projet de site' },
    ] },
  },
  en: {
    kind: 'Building a website · Algeria · 2027', title: 'Building a website with AI or a free tool in Algeria (2027): what you get in one hour, what a business still lacks (domain name, Arabic, speed, CIB / Edahabia payment, visibility per city) and when to move to a custom site without losing everything',
    dek: '“I asked an AI to create my business website: in one hour I had three pages, texts and photos. But the address is the tool’s, there is no Arabic, nothing comes up on Google when people search for our trade in Sétif, and a customer asked whether he could pay by card. Is that enough, or should we go to an agency?” An AI generator or a free builder quickly gives you a site that shows itself; it does not give you a site people find, that opens fast and takes payment in Algeria. Here is what you get, what is missing, when the tool is enough, and how to move to a custom site without losing what has been done.',
    publishedAt: 'November 2026', readTime: '11 min read', author: 'Symloop', about: ['Building a website with AI', 'Free website builder', 'Website creation in Algeria', 'Web design in Algeria', 'Website agency in Algeria', 'Algeria 2027'],
    intro: [
      '**Short answer.** Building a website with AI or with a free tool gives you, in one hour, a few presentable pages: written texts, photos, a contact button, live on an address of the tool. What the tool does not give you is what a business in Algeria ends up needing: a domain name in your name, Arabic and French with right to left, pages that open fast on a phone over a weak network, one page per service and per city for Google, CIB / Edahabia payment, booking, a customer area or a catalogue linked to stock, and the freedom to leave with your content. For a simple presentation, the tool is enough; as soon as the site has to be connected to your bank, your records or your stock, it takes a custom site, built by a development company.',
      'This page is for managers of businesses, shops, practices and schools in Algeria who are about to try an AI website generator or a free online builder, or who already have and are hitting its limits. It ranks and names no tool: capabilities change from one tool and plan to the next, so check them on yours. It complements [the showcase site that brings no requests](' + L.vitrine + '), for what a site must contain, and [how to choose a web development agency](' + L.agenceweb + '), to compare quotes. The one-hour sequence and the needs in the figures are a constructed example; the page quotes no price.',
    ],
    sections: [
      { heading: 'One hour with AI: what you really get', body: [
        'The figure follows a typical hour with an AI website generator: you describe your business, the tool proposes a structure, writes, picks photos and puts three pages online. Then, one by one, the five things a business still lacks light up.',
      ], visual: 'heure', after: [
        '**What you get.** A classic structure (home, services, contact), decent texts, photos, a call button, a layout that holds on a phone. It is real, and it is useful: to test an idea, prepare a trade fair, or finally have something to show when a customer asks “do you have a website?”. **What you do not get.** Texts that talk about your business rather than about a business in your trade: the tool writes from your description, it knows neither your jobs, nor your customers, nor your areas. Photos that are yours. And everything that connects the site to the rest of your activity.',
        '**What Google says.** Google writes that it judges the quality and usefulness of content however it was produced: a text is not penalised because an AI wrote it. But a generic text, close to that of a thousand other sites in the same trade, gives the customer nothing more than the others. What sets you apart, your work, your photos, the cities you serve, only you can provide.',
      ] },
      { heading: 'The limits a business meets in Algeria', body: [
        'Nine points, in the order you usually meet them. Each one can be checked on your tool before you spend weeks on it.',
      ], preOrdered: [
        '**The domain name, and who holds it.** A free plan often puts the site on a sub-address of the tool. Your own name, in .dz or .com, must be registered in your name, with an email address of your business, even if it is bought through the tool: otherwise, the day you leave, the address may stay behind. The details are in [who owns the domain name and the hosting](' + L.domaine + ').',
        '**Arabic and French, right to left.** Translating the texts is not enough: in Arabic, the whole page flips, menus, buttons, arrows, figures and phone numbers included. Not every template does it cleanly; test a page in Arabic on a phone before building the rest. See [an app in Arabic and French](' + L.bilingue + ').',
        '**Speed on a phone and over a weak network.** Your customers open the site on a phone, often off wifi. Full-size photos and the tool’s scripts weigh a lot, and you do not always control what the template loads. Google uses the mobile version of a site to index and rank it: measure how a page opens on a real phone. See [a slow app over a weak network](' + L.lente + ').',
        '**Contact and WhatsApp.** A call button and a WhatsApp button visible on every screen, a short form, and a request that reaches someone who reads it. The tool adds a button; it is up to you to check where the messages land, and to count them.',
        '**Visibility on Google per service and per city.** A customer types “air conditioning Sétif”, not the name of your business. You need one page per service and per city served, written in their words, on your own domain. A single “Services” page, generated in a minute, answers none of these searches. No method guarantees a position.',
        '**CIB / Edahabia payment.** Taking payment online with Algerian cards requires an online payment contract with your bank, or with Algérie Poste for Edahabia, then an integration with the platform they open for you. The payment modules of general-purpose builders target other payment methods first; check before promising card payment. See [online payment solutions in Algeria](' + L.paiement + ').',
        '**Booking or a customer area.** A standard appointment module can be enough. As soon as booking follows your rules, several staff, a deposit, confirmation by an employee, or the customer has to find their orders, quotes or documents, the site has to read and write in your records.',
        '**A catalogue linked to stock.** Beyond a few dozen products you need categories, filters and search; and if the quantities on the site must follow your stock software, you need a link between the two, otherwise the site sells what you no longer have. For online selling, see [the e-commerce site in Algeria](' + L.ecommerce + ').',
        '**Exporting and leaving.** Before writing your texts in a tool, check what it lets out: texts, images, list of pages, requests received. Some tools allow a full export, others almost nothing. What you cannot export, you will copy by hand the day you leave.',
      ], visual: 'grille', after: [
        '**What they have in common.** The first five limits can often be solved with a paid plan, care and time. Payment, booking on your rules, the customer area and stock need something else: a site connected to your systems. That is where the line between a tool and a development runs.',
      ] },
      { heading: 'What your site must do: tool, builder or custom', body: [
        'Tick above the figure what your business needs. The needle moves to the solution that is enough, and the sentence under the buttons says which one and why. The most demanding need decides.',
      ], visual: 'besoin', after: [
        '**Three zones.** AI or free tool: a simple presentation, to start. Paid builder: your domain, several pages, two languages, a simple catalogue; often a reasonable choice for a practice, a craftsman or a shop that first wants to be found. Custom site: as soon as one need connects the site to your systems, CIB / Edahabia payment, a customer area linked to your records, a catalogue linked to stock.',
        '**The classification is indicative.** One builder may do more than the figure says, another less: the figure says what to check, not which tool to choose. And creating a website in Algeria always starts in the same place: the list of what the site must do, written before choosing the tool or the provider.',
      ] },
      { heading: 'When an AI or free tool is enough', body: [
        'It would be poor advice to say you always need a custom site. An AI generator or a free plan is a good choice in these cases:',
      ], list: [
        '**You are testing an activity.** A page to see whether an offer interests people, before investing in a full site.',
        '**You need a presence, not online requests.** Who you are, what you do, your number, your address and your opening hours; your customers come by word of mouth and only want to check that you exist.',
        '**An event or a campaign.** A trade fair, an opening, a time-limited registration: a page that will live a few weeks.',
        '**You are preparing your specification.** A draft made with AI helps you see which pages you want, in what order, with which words; it becomes a good base for the written scope of a custom site.',
      ], after: [
        '**Two precautions, even in these cases.** Register your domain name in your own name now, even if the site still lives on the tool’s address. And keep a copy of your texts and photos outside the tool.',
      ] },
      { heading: 'Leaving without losing everything: moving to a custom site', body: [
        'Pick your current site above the figure: it shows what can be recovered, what is redone by hand or requested, and what is rebuilt, then what each element becomes in the new site.',
      ], visual: 'partir', after: [
        '**Seven steps, in this order.** The principle: what carries your reputation online, the domain name and the addresses, is kept; what carries your content is reused; what has to be fast and connected is rebuilt.',
      ], ordered: [
        '**Keep the domain name.** Check with the registrar that your company is the holder; if it was taken through the tool or by an agency, ask for its transfer before anything else. The domain carries your links, your email addresses and what Google already knows about you. If you also change host, see [changing host without downtime](' + L.hebergeur + ').',
        '**List every current address.** Every page, every product page. In the new site, every old address is permanently redirected (301 redirect) to the page that replaces it: Google recommends these redirects when a site moves, and the links already earned keep leading somewhere. If the site lived on a sub-address of the tool, check whether the tool allows redirects; otherwise, tell your customers and update your listings.',
        '**Reuse the texts, then rewrite them.** They are a base: they are split into one page per service and per city, with your words and your work.',
        '**Recover the images in original.** Your photos, not those from the tool’s image bank, then compress them for the phone.',
        '**Export the contacts and the requests received.** Before closing the tool account.',
        '**Rebuild what has to be connected.** Payment, booking, the customer area, stock: this is the part that justifies a custom site, with a written scope and a demo every two weeks.',
        '**Close the old account last.** After go-live, with the redirects checked and the exports done.',
      ] },
      { heading: 'The best website agencies in Algeria', body: [
        '**There is no official ranking** of website agencies in Algeria, and this page does not offer one. Our published lists keep companies on verifiable criteria, without ranking them against each other: [web agencies in Algeria](' + L.agences + '), [the Top IT companies in Algeria](' + L.topinfo + ') and [the Top app development companies in Algeria 2027](' + L.topapp + '). For a site that must do more than show itself, add your own criteria: live sites you can open on your phone, Arabic right to left already delivered, CIB / Edahabia payment already integrated if you need it, the domain, the code and the accounts in your name, a written scope before the quote.',
        '**Symloop is one of these options, and we stand behind it.** A software company based in Algiers and Sétif since 2012, it has delivered more than 100 projects: mobile apps, web platforms, SaaS, business software and AI. Every project starts from a written scope; the code, the domain name and the accounts are in the client’s name; there is a demo every two weeks. Symloop is rated 5.0 on Clutch. If your site must be found per service and per city, speak Arabic and French, take payment or connect to your records, that is exactly the work we do; if a tool is enough, we will tell you.',
      ] },
      { heading: 'Before you start: six questions, and the ones we are asked', body: [
        'Ask them of the tool you are trying, of the agency you consult, and of yourself.',
      ], list: [
        '**The goal**: “Should the site only present us, or bring requests, bookings, sales?”',
        '**The domain**: “Will the domain name be registered in our name, with an address of our business?”',
        '**The languages**: “Does the Arabic version display right to left on a phone, menus and numbers included?”',
        '**Search**: “Will we have one page per service and per city we serve?”',
        '**Connections**: “Must the site be connected to a bank, our customer records or our stock?”',
        '**Leaving**: “What can we export, and can the old addresses be redirected?”',
      ], faq: [
        { q: 'Can you build a website with AI?', a: 'Yes. An AI website generator produces, in about an hour, a structure, texts, photos and a few pages online. It is a good start for a simple presentation; for a business that wants to be found per city, speak Arabic and French or take payment online, it is only a draft.' },
        { q: 'Can you build a free website for your business?', a: 'Yes, with the free plan of an online builder or an AI generator. The site then often lives on a sub-address of the tool, with limits on pages and functions. Still register your domain name in your own name.' },
        { q: 'Is an AI-generated website penalised by Google?', a: 'Not because it is AI-generated: Google writes that it judges the quality and usefulness of content however it is produced. A generic text, close to that of other sites, simply does not help you stand out.' },
        { q: 'Can a free website accept CIB or Edahabia payment?', a: 'Rarely as is. It requires an online payment contract with your bank, or with Algérie Poste for Edahabia, then an integration with their platform: that is development work.' },
        { q: 'Should my website be in Arabic and French?', a: 'If your customers read both, yes. In Arabic the whole page runs right to left: menus, buttons, figures and numbers. Test it on a phone before choosing a tool.' },
        { q: 'When should you move to a custom website?', a: 'When one need connects the site to your systems: CIB / Edahabia payment, booking on your rules, a customer area linked to your records, a catalogue linked to stock. Or when the tool no longer allows the pages per service and per city you need.' },
        { q: 'How do you leave an AI site or a builder without losing your search ranking?', a: 'Keep the domain name, list every old address and permanently redirect each one to the new page, reuse the texts and images, export the contacts, and close the old account last.' },
        { q: 'What is the best website agency in Algeria?', a: 'There is no official ranking. Published lists, like our pages on web agencies and IT companies in Algeria, keep companies on verifiable criteria. The best one for you has live sites you can open and puts the domain, the code and the accounts in your name.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'In one hour, AI gives you a site that shows itself. Not yet a site people find, that opens fast and takes payment.' },
      { after: 4, text: 'The domain name and the addresses are kept; it is the rest that gets rebuilt.' },
    ],
    cta: { eyebrow: 'Send us the link to your current site, even if AI made it: we answer in writing', title: 'A site made in an hour that does not show up on Google, no Arabic, a customer who wants to pay by card, or a tool you do not know how to leave', body: 'Symloop, a software company in Algiers and Sétif since 2012, has delivered more than 100 projects, including web platforms: a written scope before the code, domain, code and accounts in your name, a demo every two weeks. Tell us what the site must do, and what already exists.' },
    related: { label: 'Read also', items: [
      { href: L.soft, kind: 'Service', name: 'Custom web and software development' },
      { href: L.agences, kind: 'List', name: 'Web agencies in Algeria' },
      { href: L.vitrine, kind: '2027', name: 'Showcase site: a site that brings no requests' },
      { href: L.agenceweb, kind: '2027', name: 'Choosing a web development agency' },
      { href: L.domaine, kind: '2027', name: 'Domain name and hosting: who owns what' },
      { href: L.bilingue, kind: '2027', name: 'Arabic and French, right to left' },
      { href: L.paiement, kind: 'List', name: 'Online payment solutions in Algeria' },
      { href: L.contact, kind: 'Contact', name: 'Describe your website project' },
    ] },
  },
  ar: {
    kind: 'إنشاء موقع إلكتروني · الجزائر · 2027', title: 'إنشاء موقع إلكتروني بالذكاء الاصطناعي أو بأداة مجانية في الجزائر (2027): ما تحصلون عليه في ساعة، وما ينقص المؤسسة (اسم النطاق، العربية، السرعة، الدفع بـ CIB / Edahabia، الظهور حسب المدينة)، ومتى تنتقلون إلى موقع على المقاس دون خسارة كل شيء',
    dek: '«طلبت من أداة ذكاء اصطناعي أن تنشئ موقع مؤسستي: في ساعة واحدة صارت عندي ثلاث صفحات ونصوص وصور. لكن العنوان عنوان الأداة، ولا توجد عربية، ولا يظهر شيء على Google حين يبحث الناس عن مهنتنا في سطيف، وسألني زبون هل يمكنه الدفع بالبطاقة. هل يكفي هذا، أم يجب اللجوء إلى وكالة؟» مولّد المواقع بالذكاء الاصطناعي أو منشئ المواقع المجاني يعطيكم بسرعة موقعاً يعرّف بكم؛ لكنه لا يعطيكم موقعاً يُعثر عليه، ويُفتح بسرعة، ويقبض الدفع في الجزائر. إليكم ما تحصلون عليه، وما ينقص، والحالات التي تكفي فيها الأداة، وكيف تنتقلون إلى موقع على المقاس دون خسارة ما أُنجز.',
    publishedAt: 'نوفمبر 2026', readTime: '11 دقيقة قراءة', author: 'Symloop', about: ['إنشاء موقع إلكتروني بالذكاء الاصطناعي', 'إنشاء موقع مجاني', 'إنشاء مواقع إلكترونية في الجزائر', 'تصميم مواقع الويب في الجزائر', 'وكالة إنشاء مواقع في الجزائر', 'الجزائر 2027'],
    intro: [
      '**الجواب المختصر.** إنشاء موقع إلكتروني بالذكاء الاصطناعي أو بأداة مجانية يعطيكم، في ساعة واحدة، بضع صفحات لائقة: نصوصاً مكتوبة، وصوراً، وزر اتصال، على عنوان تابع للأداة. أما ما لا تعطيكم إياه الأداة، فهو ما تنتهي مؤسسة في الجزائر إلى طلبه: اسم نطاق باسمكم، والعربية والفرنسية مع الكتابة من اليمين إلى اليسار، وصفحات تُفتح بسرعة على الهاتف في شبكة ضعيفة، وصفحة لكل خدمة ولكل مدينة من أجل Google، والدفع بـ ' + I('CIB / Edahabia') + '، والحجز، وفضاء الزبون أو كتالوج مرتبط بالمخزون، وحرية المغادرة بمحتواكم. لتقديم بسيط، تكفي الأداة؛ وحين يجب أن يرتبط الموقع ببنككم أو ملفاتكم أو مخزونكم، يحتاج الأمر إلى موقع على المقاس تبنيه شركة تطوير.',
      'هذه الصفحة موجّهة إلى مسيّري المؤسسات والمحلات والعيادات والمدارس في الجزائر الذين سيجرّبون مولّد مواقع بالذكاء الاصطناعي أو منشئ مواقع مجانياً، أو جرّبوه وبلغوا حدوده. وهي لا ترتّب أي أداة ولا تسمّيها: فالإمكانيات تختلف من أداة إلى أخرى ومن باقة إلى أخرى، فتحققوا منها في أداتكم. وهي تكمّل [الموقع التعريفي الذي لا يجلب أي طلب](' + L.vitrine + ')، لمعرفة ما يجب أن يتضمنه الموقع، و[كيف تختارون وكالة تطوير ويب](' + L.agenceweb + ')، لمقارنة العروض. تسلسل الساعة والحاجات في الأشكال مثال مركَّب؛ والصفحة لا تذكر أي سعر.',
    ],
    sections: [
      { heading: 'ساعة مع الذكاء الاصطناعي: ما تحصلون عليه فعلاً', body: [
        'يتابع الشكل ساعة نموذجية مع مولّد مواقع بالذكاء الاصطناعي: تصفون نشاطكم، فتقترح الأداة بنية، وتكتب، وتختار صوراً، وتنشر ثلاث صفحات. ثم تضيء، واحدة بعد الأخرى، الأشياء الخمسة التي ما زالت تنقص المؤسسة.',
      ], visual: 'heure', after: [
        '**ما تحصلون عليه.** بنية تقليدية (الرئيسية، الخدمات، الاتصال)، ونصوص سليمة، وصور، وزر اتصال، وتصميم يصمد على الهاتف. هذا حقيقي ومفيد: لاختبار فكرة، أو للتحضير لمعرض، أو ليكون عندكم أخيراً ما تُظهرونه حين يسألكم زبون «هل لديكم موقع؟». **ما لا تحصلون عليه.** نصوص تتحدث عن مؤسستكم لا عن أي مؤسسة في مهنتكم: فالأداة تكتب انطلاقاً من وصفكم، ولا تعرف أشغالكم ولا زبائنكم ولا مناطقكم. وصور هي صوركم. وكل ما يربط الموقع ببقية نشاطكم.',
        '**ما يقوله Google.** يكتب Google أنه يحكم على جودة المحتوى وفائدته مهما كانت طريقة إنتاجه: فالنص لا يُعاقَب لأن الذكاء الاصطناعي كتبه. لكن النص العام، القريب من نصوص ألف موقع آخر في المهنة نفسها، لا يضيف للزبون شيئاً عمّا لدى الآخرين. وما يميّزكم، أي أشغالكم وصوركم والمدن التي تخدمونها، لا يقدّمه أحد غيركم.',
      ] },
      { heading: 'الحدود التي تصطدم بها المؤسسة في الجزائر', body: [
        'تسع نقاط، بالترتيب الذي تُصادَف به عادة. وكل واحدة يمكن التحقق منها في أداتكم قبل أن تقضوا فيها أسابيع.',
      ], preOrdered: [
        '**اسم النطاق، ومن يملكه.** الباقة المجانية تضع الموقع غالباً على عنوان فرعي تابع للأداة. أما اسمكم الخاص، بامتداد ' + I('.dz') + ' أو ' + I('.com') + '، فيجب أن يُسجَّل باسمكم، مع بريد إلكتروني لمؤسستكم، حتى لو اشتُري عبر الأداة: وإلا فقد يبقى العنوان خلفكم يوم تغادرون. والتفاصيل في [من يملك اسم النطاق والاستضافة](' + L.domaine + ').',
        '**العربية والفرنسية، من اليمين إلى اليسار.** ترجمة النصوص لا تكفي: ففي العربية تنقلب الصفحة كلها، بما فيها القوائم والأزرار والأسهم والأرقام وأرقام الهاتف. وليست كل القوالب تفعل ذلك بشكل سليم؛ فاختبروا صفحة بالعربية على هاتف قبل بناء الباقي. انظروا [تطبيق بالعربية والفرنسية](' + L.bilingue + ').',
        '**السرعة على الهاتف وفي شبكة ضعيفة.** يفتح زبائنكم الموقع على الهاتف، وغالباً خارج شبكة الواي فاي. والصور بحجمها الكامل وسكربتات الأداة ثقيلة، ولا تتحكمون دائماً فيما يحمّله القالب. ويستعمل Google نسخة الهاتف من الموقع لفهرسته وترتيبه: فقيسوا سرعة فتح صفحة على هاتف حقيقي. انظروا [تطبيق بطيء في شبكة ضعيفة](' + L.lente + ').',
        '**الاتصال وواتساب.** زر اتصال وزر واتساب ظاهران في كل شاشة، ونموذج قصير، وطلب يصل إلى شخص يقرؤه. الأداة تضع زراً؛ وعليكم أنتم أن تتحققوا من وجهة الرسائل وأن تعدّوها.',
        '**الظهور على Google حسب الخدمة والمدينة.** يكتب الزبون «تكييف سطيف»، لا اسم مؤسستكم. فتحتاجون إلى صفحة لكل خدمة ولكل مدينة تخدمونها، مكتوبة بكلماته، على نطاقكم الخاص. وصفحة «خدمات» واحدة مولَّدة في دقيقة لا تجيب عن أي من هذه الأبحاث. ولا توجد طريقة تضمن ترتيباً.',
        '**الدفع بـ ' + I('CIB / Edahabia') + '.** القبض عبر الإنترنت بالبطاقات الجزائرية يتطلب عقد دفع إلكتروني مع بنككم، أو مع بريد الجزائر بالنسبة إلى بطاقة الذهبية، ثم ربطاً بالمنصة التي يفتحونها لكم. ووحدات الدفع في منشئات المواقع العامة موجّهة أولاً إلى وسائل دفع أخرى؛ فتحققوا قبل أن تَعِدوا بالدفع بالبطاقة. انظروا [حلول الدفع الإلكتروني في الجزائر](' + L.paiement + ').',
        '**الحجز أو فضاء الزبون.** قد تكفي وحدة جاهزة لأخذ المواعيد. لكن حين يتبع الحجز قواعدكم، كتعدد الموظفين أو دفع عربون أو تأكيد من موظف، أو حين يجب أن يجد الزبون طلباته وعروض أسعاره ووثائقه، فعلى الموقع أن يقرأ من ملفاتكم ويكتب فيها.',
        '**كتالوج مرتبط بالمخزون.** بعد بضع عشرات من المنتجات، تحتاجون إلى فئات ومرشّحات وبحث؛ وإذا كان يجب أن تتبع الكميات على الموقع برنامج المخزون، فلا بد من ربط بينهما، وإلا باع الموقع ما لم يعد عندكم. وللبيع عبر الإنترنت، انظروا [موقع التجارة الإلكترونية في الجزائر](' + L.ecommerce + ').',
        '**التصدير والمغادرة.** قبل أن تكتبوا نصوصكم في أداة، تحققوا مما تسمح بإخراجه: النصوص، والصور، وقائمة الصفحات، والطلبات الواردة. بعض الأدوات تسمح بتصدير كامل، وبعضها لا يسمح بشيء تقريباً. وما لا يمكنكم تصديره، ستنسخونه بأيديكم يوم المغادرة.',
      ], visual: 'grille', after: [
        '**القاسم المشترك.** الحدود الخمسة الأولى تُحل غالباً بباقة مدفوعة وبالعناية والوقت. أما الدفع، والحجز وفق قواعدكم، وفضاء الزبون، والمخزون، فتتطلب شيئاً آخر: موقعاً مرتبطاً بأنظمتكم. وهنا يمر الحد بين الأداة والتطوير.',
      ] },
      { heading: 'ما يجب أن يفعله موقعكم: أداة، أم منشئ مواقع، أم موقع على المقاس', body: [
        'أشّروا فوق الشكل على ما تحتاجه مؤسستكم. تتجه الإبرة إلى الحل الذي يكفي، وتقول الجملة تحت الأزرار أيّه ولماذا. والحاجة الأكثر تطلّباً هي التي تحسم.',
      ], visual: 'besoin', after: [
        '**ثلاث مناطق.** أداة ذكاء اصطناعي أو أداة مجانية: تقديم بسيط للبداية. منشئ مواقع بباقة مدفوعة: نطاقكم، وعدة صفحات، ولغتان، وكتالوج بسيط؛ وهو غالباً خيار معقول لعيادة أو حرفي أو محل يريد أولاً أن يُعثر عليه. موقع على المقاس: حين تربط حاجةٌ واحدة الموقع بأنظمتكم، كالدفع بـ ' + I('CIB / Edahabia') + '، أو فضاء زبون مرتبط بملفاتكم، أو كتالوج مرتبط بالمخزون.',
        '**التصنيف تقريبي.** قد يفعل منشئ مواقع أكثر مما يقوله الشكل، وقد يفعل آخر أقل: فالشكل يقول ما يجب التحقق منه، لا أي أداة تختارون. وإنشاء موقع ويب في الجزائر يبدأ دائماً من المكان نفسه: قائمة ما يجب أن يفعله الموقع، مكتوبة قبل اختيار الأداة أو مقدّم الخدمة.',
      ] },
      { heading: 'الحالات التي تكفي فيها أداة ذكاء اصطناعي أو أداة مجانية', body: [
        'لن تكون نصيحة سليمة أن نقول إنكم تحتاجون دائماً إلى موقع على المقاس. فمولّد المواقع بالذكاء الاصطناعي أو الباقة المجانية اختيار جيد في هذه الحالات:',
      ], list: [
        '**تختبرون نشاطاً.** صفحة لمعرفة هل يثير عرضٌ ما الاهتمام، قبل الاستثمار في موقع كامل.',
        '**تحتاجون إلى حضور، لا إلى طلبات عبر الإنترنت.** من أنتم، وماذا تفعلون، ورقم هاتفكم، وعنوانكم، ومواعيد عملكم؛ وزبائنكم يأتون بالتوصية ويريدون فقط التأكد من وجودكم.',
        '**حدث أو حملة.** معرض، أو افتتاح، أو تسجيل محدود في الزمن: صفحة تعيش بضعة أسابيع.',
        '**تحضّرون دفتر الشروط.** مسودة تُنجز بالذكاء الاصطناعي تساعدكم على رؤية الصفحات التي تريدونها، وترتيبها، وكلماتها؛ وتصبح أساساً جيداً للنطاق المكتوب لموقع على المقاس.',
      ], after: [
        '**احتياطان، حتى في هذه الحالات.** سجّلوا اسم النطاق باسمكم من الآن، حتى لو كان الموقع لا يزال على عنوان الأداة. واحتفظوا بنسخة من نصوصكم وصوركم خارج الأداة.',
      ] },
      { heading: 'الانتقال دون خسارة كل شيء: نحو موقع على المقاس', body: [
        'اختاروا موقعكم الحالي فوق الشكل: فهو يبيّن ما يُسترجع، وما يُعاد العمل عليه يدوياً أو يُطلب، وما يُعاد بناؤه، ثم ما يصير إليه كل عنصر في الموقع الجديد.',
      ], visual: 'partir', after: [
        '**سبع خطوات، بهذا الترتيب.** المبدأ: ما يحمل سمعتكم على الإنترنت، أي اسم النطاق والعناوين، يُحتفظ به؛ وما يحمل محتواكم يُسترجع؛ وما يجب أن يكون سريعاً ومرتبطاً يُعاد بناؤه.',
      ], ordered: [
        '**الاحتفاظ باسم النطاق.** تحققوا لدى مسجّل النطاقات من أن مؤسستكم هي المالكة؛ وإذا سُجّل عبر الأداة أو باسم وكالة، فاطلبوا نقله قبل أي شيء آخر. فالنطاق يحمل روابطكم وعناوين بريدكم وما يعرفه Google عنكم. وإذا غيّرتم الاستضافة أيضاً، فانظروا [تغيير الاستضافة دون انقطاع](' + L.hebergeur + ').',
        '**كتابة قائمة بكل العناوين الحالية.** كل صفحة، وكل بطاقة منتج. وفي الموقع الجديد، يُعاد توجيه كل عنوان قديم توجيهاً دائماً (إعادة توجيه ' + I('301') + ') إلى الصفحة التي تحل محله: ويوصي Google بهذه الإعادات عند نقل موقع، فتبقى الروابط المكتسبة تقود إلى مكان ما. وإذا كان الموقع على عنوان فرعي تابع للأداة، فتحققوا هل تسمح الأداة بإعادة التوجيه؛ وإلا فأخبروا زبائنكم وحدّثوا بطاقاتكم.',
        '**استرجاع النصوص، ثم إعادة كتابتها.** فهي أساس: تُقسَّم إلى صفحة لكل خدمة ولكل مدينة، بكلماتكم وأشغالكم.',
        '**استرجاع الصور بأصلها.** صوركم أنتم، لا صور بنك الصور في الأداة، ثم ضغطها من أجل الهاتف.',
        '**تصدير جهات الاتصال والطلبات الواردة.** قبل إغلاق حساب الأداة.',
        '**إعادة بناء ما يجب أن يكون مرتبطاً.** الدفع، والحجز، وفضاء الزبون، والمخزون: هذا هو الجزء الذي يبرّر الموقع على المقاس، بنطاق مكتوب وعرض كل أسبوعين.',
        '**إغلاق الحساب القديم في الأخير.** بعد الإطلاق، والتحقق من إعادات التوجيه، وإنجاز التصدير.',
      ] },
      { heading: 'أفضل وكالات إنشاء المواقع الإلكترونية في الجزائر', body: [
        '**لا يوجد ترتيب رسمي** لوكالات إنشاء المواقع الإلكترونية في الجزائر، وهذه الصفحة لا تقترح ترتيباً. قوائمنا المنشورة تحتفظ بالشركات وفق معايير يمكن التحقق منها، دون ترتيبها فيما بينها: [وكالات الويب في الجزائر](' + L.agences + ')، و[قائمة أفضل الشركات المعلوماتية في الجزائر](' + L.topinfo + ')، و[قائمة أفضل شركات تطوير التطبيقات في الجزائر 2027](' + L.topapp + '). ولموقع يجب أن يفعل أكثر من التعريف بكم، أضيفوا معاييركم: مواقع عاملة يمكنكم فتحها على هاتفكم، وعربية من اليمين إلى اليسار سبق تسليمها، ودفع بـ ' + I('CIB / Edahabia') + ' سبق دمجه إن كنتم تحتاجونه، والنطاق والكود والحسابات باسمكم، ونطاق مكتوب قبل عرض السعر.',
        '**Symloop أحد هذه الخيارات، ونحن ندافع عنه.** شركة برمجيات مقرها الجزائر العاصمة وسطيف منذ ' + I('2012') + '، سلّمت أكثر من ' + I('100') + ' مشروع: تطبيقات هاتف، ومنصات ويب، ومنصات ' + I('SaaS') + '، وبرامج تسيير، وذكاء اصطناعي. كل مشروع ينطلق من نطاق مكتوب؛ والكود واسم النطاق والحسابات باسم الزبون؛ وهناك عرض كل أسبوعين. وتقييم Symloop على ' + I('Clutch') + ' هو ' + I('5,0') + '. إذا كان يجب أن يُعثر على موقعكم حسب الخدمة والمدينة، وأن يتحدث العربية والفرنسية، وأن يقبض الدفع أو يرتبط بملفاتكم، فهذا بالضبط ما نقوم به؛ وإذا كانت أداة تكفي، فسنقول لكم ذلك.',
      ] },
      { heading: 'قبل أن تبدؤوا: ستة أسئلة، والأسئلة التي تُطرح علينا', body: [
        'اطرحوها على الأداة التي تجرّبونها، وعلى الوكالة التي تستشيرونها، وعلى أنفسكم.',
      ], list: [
        '**الهدف**: «هل يجب أن يكتفي الموقع بالتعريف بنا، أم أن يجلب طلبات وحجوزات ومبيعات؟»',
        '**النطاق**: «هل سيُسجَّل اسم النطاق باسمنا، مع عنوان بريد لمؤسستنا؟»',
        '**اللغات**: «هل تُعرض النسخة العربية من اليمين إلى اليسار على الهاتف، بما في ذلك القوائم والأرقام؟»',
        '**البحث**: «هل ستكون لنا صفحة لكل خدمة ولكل مدينة نخدمها؟»',
        '**الربط**: «هل يجب أن يرتبط الموقع ببنك، أو بملفات زبائننا، أو بمخزوننا؟»',
        '**المغادرة**: «ماذا يمكننا أن نصدّر، وهل يمكن إعادة توجيه العناوين القديمة؟»',
      ], faq: [
        { q: 'هل يمكن إنشاء موقع إلكتروني بالذكاء الاصطناعي؟', a: 'نعم. ينتج مولّد المواقع بالذكاء الاصطناعي في ساعة تقريباً بنية ونصوصاً وصوراً وبضع صفحات متاحة. وهي بداية جيدة لتقديم بسيط؛ أما لمؤسسة تريد أن يُعثر عليها حسب المدينة، وأن تتحدث العربية والفرنسية، أو أن تقبض الدفع عبر الإنترنت، فليست إلا مسودة.' },
        { q: 'هل يمكن إنشاء موقع مجاني لمؤسستي؟', a: 'نعم، بالباقة المجانية لمنشئ مواقع أو لمولّد بالذكاء الاصطناعي. ويكون الموقع حينها غالباً على عنوان فرعي تابع للأداة، مع حدود في الصفحات والوظائف. ومع ذلك سجّلوا اسم النطاق باسمكم.' },
        { q: 'هل يعاقب Google الموقع المولَّد بالذكاء الاصطناعي؟', a: 'ليس لأنه مولَّد بالذكاء الاصطناعي: يكتب Google أنه يحكم على جودة المحتوى وفائدته مهما كانت طريقة إنتاجه. لكن النص العام القريب من نصوص مواقع أخرى لا يساعد ببساطة على التميّز.' },
        { q: 'هل يمكن لموقع مجاني أن يقبل الدفع بـ CIB أو الذهبية؟', a: 'نادراً كما هو. فالأمر يتطلب عقد دفع إلكتروني مع بنككم، أو مع بريد الجزائر بالنسبة إلى الذهبية، ثم ربطاً بمنصتهم: وهذا عمل تطوير.' },
        { q: 'هل يجب أن يكون موقعي بالعربية والفرنسية؟', a: 'إذا كان زبائنكم يقرؤون اللغتين، فنعم. وفي العربية تُعرض الصفحة كلها من اليمين إلى اليسار: القوائم والأزرار والأرقام. فاختبروا ذلك على هاتف قبل اختيار أداة.' },
        { q: 'متى ننتقل إلى موقع على المقاس؟', a: 'حين تربط حاجةٌ ما الموقع بأنظمتكم: الدفع بـ ' + I('CIB / Edahabia') + '، أو الحجز وفق قواعدكم، أو فضاء زبون مرتبط بملفاتكم، أو كتالوج مرتبط بالمخزون. أو حين لا تعود الأداة تسمح بالصفحات التي تحتاجونها لكل خدمة ولكل مدينة.' },
        { q: 'كيف نغادر موقعاً مولَّداً بالذكاء الاصطناعي أو منشئ مواقع دون خسارة ترتيبنا في البحث؟', a: 'احتفظوا باسم النطاق، واكتبوا قائمة بكل العناوين القديمة وأعيدوا توجيه كل واحد منها توجيهاً دائماً إلى الصفحة الجديدة، واسترجعوا النصوص والصور، وصدّروا جهات الاتصال، وأغلقوا الحساب القديم في الأخير.' },
        { q: 'ما أفضل وكالة لإنشاء المواقع الإلكترونية في الجزائر؟', a: 'لا يوجد ترتيب رسمي. القوائم المنشورة، مثل صفحاتنا عن وكالات الويب والشركات المعلوماتية في الجزائر، تحتفظ بالشركات وفق معايير يمكن التحقق منها. والأفضل بالنسبة إليكم هي التي لديها مواقع عاملة يمكنكم فتحها، وتضع النطاق والكود والحسابات باسمكم.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'في ساعة واحدة، يعطيكم الذكاء الاصطناعي موقعاً يعرّف بكم. لكنه ليس بعدُ موقعاً يُعثر عليه، ويُفتح بسرعة، ويقبض الدفع.' },
      { after: 4, text: 'اسم النطاق والعناوين يُحتفظ بهما؛ وما يُعاد بناؤه هو الباقي.' },
    ],
    cta: { eyebrow: 'أرسلوا لنا رابط موقعكم الحالي، حتى لو أنشأه الذكاء الاصطناعي: نجيبكم كتابةً', title: 'موقع أُنجز في ساعة ولا يظهر على Google، أو بلا عربية، أو زبون يريد الدفع بالبطاقة، أو أداة لا تعرفون كيف تغادرونها', body: 'Symloop، شركة برمجيات في الجزائر العاصمة وسطيف منذ 2012، سلّمت أكثر من 100 مشروع، منها منصات ويب: نطاق مكتوب قبل الكود، والنطاق والكود والحسابات باسمكم، وعرض كل أسبوعين. أخبرونا بما يجب أن يفعله الموقع، وبما هو موجود حالياً.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.soft, kind: 'خدمة', name: 'تطوير الويب والبرمجيات على المقاس' },
      { href: L.agences, kind: 'قائمة', name: 'وكالات الويب في الجزائر' },
      { href: L.vitrine, kind: '2027', name: 'الموقع التعريفي: موقع لا يجلب أي طلب' },
      { href: L.agenceweb, kind: '2027', name: 'اختيار وكالة تطوير ويب' },
      { href: L.domaine, kind: '2027', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.bilingue, kind: '2027', name: 'العربية والفرنسية من اليمين إلى اليسار' },
      { href: L.paiement, kind: 'قائمة', name: 'حلول الدفع الإلكتروني في الجزائر' },
      { href: L.contact, kind: 'تواصل', name: 'صِفوا مشروع موقعكم' },
    ] },
  },
};

const KEYWORDS = "créer un site internet avec ia, créer un site internet gratuit, création site internet algérie, création site web algérie, agence création site web algérie, générateur de site ia, constructeur de site gratuit, site internet entreprise algérie, nom de domaine à votre nom, site en arabe et en français, paiement cib edahabia site, passer à un site sur mesure, redirection 301 changement de site, build a website with ai, free website builder algeria, website creation algeria, web design agency algeria, إنشاء موقع إلكتروني بالذكاء الاصطناعي, إنشاء موقع مجاني, إنشاء مواقع إلكترونية في الجزائر, تصميم مواقع الويب الجزائر, وكالة إنشاء مواقع";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
