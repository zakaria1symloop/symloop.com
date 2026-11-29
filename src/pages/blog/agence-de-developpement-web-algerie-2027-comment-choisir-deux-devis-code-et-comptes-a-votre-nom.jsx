import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom.mjs';

const SLUG = 'agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom';
const FIGURES = ['devis', 'test', 'propriete', 'mois'];
const DATE = '2026-11-29';
const I = (x) => '⁦' + x + '⁩';

const L = {
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  preuves: '/blog/quelle-societe-choisir-algerie-2027-application-avec-ia-cinq-preuves-a-exiger-avant-de-signer-ou-verifier-les-notres/',
  top: '/top-entreprises-informatiques-algerie/',
  agences: '/agences-web-algerie/',
  entreprises: '/entreprises-informatiques-algerie/',
  services: '/services/',
  contact: '/contact/',
};

const CONTENT = {
  fr: {
    kind: 'Agence web · Algérie · 2027', title: "Agence de développement web en Algérie (2027) : comment choisir une agence web quand deux devis pour le même site ne se ressemblent pas ; périmètre écrit et maquette avant le devis, code et comptes à votre nom, vitesse mesurée sur un téléphone, une démo toutes les deux semaines, et ce qui se passe après le lancement",
    dek: "« Nous devons refaire notre site et y ajouter un espace client. Nous avons reçu deux devis pour le même projet : l'un tient en une page et promet un “site complet, design moderne”, l'autre fait six pages, liste les écrans, joint une maquette et parle d'un dépôt de code à notre nom. Notre ancien prestataire garde encore le nom de domaine, et nous ne savons pas comparer. Comment choisir une agence web en Algérie ? » Une agence se choisit sur ce qu'elle accepte d'écrire avant de signer, et sur ce que vous voyez tourner dès le premier mois.",
    publishedAt: 'Novembre 2026', readTime: '12 min de lecture', author: 'Symloop', about: ['Agence de développement web', 'Choisir une agence web', 'Comparer deux devis', 'Propriété du code et des comptes', 'Vitesse sur mobile', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Pour choisir une agence de développement web en Algérie, vérifiez six points avant de signer : un périmètre écrit, une maquette avant le devis, le code dans un dépôt à votre nom, le domaine, l'hébergement et la mesure d'audience à votre nom, une vitesse mesurée sur un téléphone de milieu de gamme, et ce qui est prévu après le lancement. Ensuite, exigez une démo du site qui tourne toutes les deux semaines, dès le premier mois : la meilleure agence web pour votre projet est celle qui accepte ce test par écrit. Dans l'exemple de cette page, deux devis pour le même site sont comparés ligne par ligne ; l'un écrit cinq points sur six, l'autre aucun.",
      "Cette page s'adresse aux dirigeants et aux responsables qui s'apprêtent à confier un projet de création de site web en Algérie, ou une plateforme web, à une agence ou à une société de développement web, à Alger, Oran, Sétif ou ailleurs, et aux fondatrices et fondateurs de la diaspora qui lancent un projet ici depuis l'étranger. Les deux devis, leurs lignes et les dates sont un exemple type, fictif. La page ne compare aucun prix et ne classe aucune agence.",
    ],
    sections: [
      { heading: "Deux devis pour le même site, comparés ligne par ligne", body: [
        "La figure met côte à côte deux devis reçus la même semaine pour le même projet : un site de quatorze pages avec un espace client. Une ligne s'allume quand le devis l'écrit, reste floue quand il la promet sans la préciser, et s'éteint quand il n'en dit rien.",
      ], visual: 'devis', after: [
        "**Le devis A.** Une page, un montant, et des mots auxquels personne ne s'oppose : « site complet », « design moderne », « site rapide », « hébergement et domaine inclus ». Rien ne dit combien de pages, quels formulaires, à quoi ressemblera l'accueil, à qui appartiendra le code, ni au nom de qui sera le domaine. Trois lignes floues, trois absentes. **Ce que cela coûte plus tard.** Chaque page oubliée devient un avenant, et le jour où vous voulez changer d'agence, il faut demander le code et le domaine à celle que vous quittez.",
        "**Le devis B.** Six pages, dont une annexe qui liste les quatorze pages, les trois formulaires et les rôles de l'espace client, et une maquette de quatre écrans validée avant le chiffrage. Le code est dans un dépôt Git dont votre société est propriétaire dès la première semaine ; les comptes sont ouverts à votre nom ; la vitesse a un chiffre. Une seule ligne reste floue : « maintenance à définir après le lancement ». Avant de signer, demandez qu'elle soit écrite. **Les montants.** Ils ne sont pas montrés ici, volontairement : deux montants ne se comparent qu'à périmètre égal, et le devis A n'en a pas. Pour écrire ce périmètre vous-même, voir [le cahier des charges et la comparaison de trois devis](" + L.cahier + ").",
      ] },
      { heading: "Le test à faire avant de signer, en six points", body: [
        "Six points, à demander par écrit à chaque agence consultée. Une agence sérieuse y répond sans difficulté ; une réponse évasive sur l'un d'eux est déjà une réponse.",
      ], visual: 'test', after: [
        "**Le périmètre et la maquette.** Le périmètre est la liste de ce qui sera livré : les pages, les formulaires, les rôles, les langues, les contenus fournis par vous ou par l'agence. La maquette en montre trois ou quatre écrans clés, l'accueil, une page de service, le formulaire, l'espace client, avant le devis. Un devis chiffré sans maquette chiffre une idée ; un devis chiffré après la maquette chiffre un écran que vous avez vu. **Le code à votre nom.** Le dépôt, sur GitHub, GitLab ou un service équivalent, est créé dans une organisation dont votre société est propriétaire ; l'agence y travaille comme collaboratrice. Vous voyez l'historique chaque semaine, et vous n'avez rien à demander le jour où vous partez.",
        "**La vitesse mesurée.** Une promesse de « site rapide » ne se vérifie pas. Un chiffre, si : le devis peut écrire le temps d'affichage du contenu principal sur un téléphone de milieu de gamme, avec un objectif sous 2,5 secondes, le seuil que Google qualifie de bon pour cet indicateur (Largest Contentful Paint, documentation web.dev). Vous pouvez le vérifier vous-même avec PageSpeed Insights en mode mobile, puis sur votre propre téléphone. Pour ce qui alourdit une page, voir [le site vitrine qui ne ramène aucune demande](" + L.vitrine + "). **Les démos et l'après-lancement.** Une démo toutes les deux semaines, sur une adresse de test, et une ligne écrite pour la suite : qui corrige, sous quel délai, pendant combien de temps, et qui vous appelez quand le site ne répond plus.",
      ] },
      { heading: "Qui détient quoi : la carte des comptes", body: [
        "La figure suit cinq comptes. Au départ, dans beaucoup de projets, ils sont ouverts par l'agence, à son nom. Dans le contrat qu'il faut signer, chacun passe à votre nom, et l'agence n'y garde qu'une invitation.",
      ], visual: 'propriete', after: [
        "**Le nom de domaine.** Le registrar, la société chez qui le domaine est enregistré, doit afficher votre société comme titulaire, avec une adresse électronique de votre entreprise ; c'est le compte le plus difficile à récupérer quand il est au nom d'un ancien prestataire, voir [le nom de domaine et l'hébergement : qui possède quoi](" + L.domaine + "). **L'hébergement.** Le compte et ses factures sont à votre nom ; l'agence y est utilisatrice invitée, et vous voyez les sauvegardes. **La mesure d'audience.** La propriété est créée sur votre compte : si l'agence part, l'historique des visites reste chez vous.",
        "**L'accès administrateur.** Vous avez votre propre compte administrateur, et chaque personne de l'agence a un compte nommé, que vous pouvez retirer. Un mot de passe partagé, envoyé par message, n'est pas un accès : c'est une clé copiée. **Le jour où vous changez d'agence.** Si la carte ressemble à la figure, vous retirez cinq invitations et vous en donnez cinq à la suivante. Vous ne demandez rien à personne. **À vérifier avant la mise en ligne.** Un compte par ligne, ouvert devant vous : titulaire, adresse de contact, personnes invitées.",
      ] },
      { heading: "Le premier mois après la signature, semaine par semaine", body: [
        "Quatre semaines dans l'exemple, avec ce que vous recevez et ce que vous vérifiez à la fin de chacune. Deux d'entre elles se terminent par une démo.",
      ], visual: 'mois', after: [
        "**Semaine 1.** Le dépôt et les comptes sont créés à votre nom, la maquette est validée, et le calendrier des démos est fixé. Si la première semaine passe sans que vous soyez titulaire de rien, le reste du projet suivra le même chemin. **Semaine 2.** Première démo : les premières pages tournent sur une adresse de test, et vous les ouvrez sur votre téléphone, pas sur l'écran de l'agence. Une démo, c'est le site qui tourne ; des captures d'écran ou des diapositives n'en sont pas.",
        "**Semaine 3.** Vos textes et vos photos sont intégrés, et la vitesse est mesurée une première fois, comparée au chiffre écrit dans le devis. **Semaine 4.** Deuxième démo : les formulaires et l'espace client tournent, et vous faites vous-même un parcours complet, comme le ferait un client. **Ce que le rythme vous donne.** Si rien ne tourne au bout de deux semaines, vous le savez au bout de deux semaines, et non le jour de la livraison. Les mêmes preuves valent pour une application ou un projet avec de l'IA, voir [les cinq preuves à exiger avant de signer](" + L.preuves + ").",
      ] },
      { heading: "Les meilleures agences web en Algérie : il n'existe pas de classement officiel", body: [
        "Aucun organisme ne classe les agences web en Algérie. Les listes « top 10 » que l'on trouve en ligne sont écrites par quelqu'un, souvent par une agence qui s'y place elle-même, et rarement avec leurs critères. Une liste vaut ce que valent ses critères et ses sources : si elle ne les publie pas, elle ne vous en dit pas plus qu'une publicité.",
        "**Les critères qui comptent.** Des avis vérifiés par un tiers, sur des plateformes qui contrôlent l'identité du client ; des projets publiés que vous pouvez ouvrir vous-même, sur votre téléphone ; une réponse à votre demande qui commence par des questions sur votre périmètre plutôt que par un montant ; et les six points du test, acceptés par écrit. Qu'une agence web soit à Alger ou dans une autre ville compte moins que ces critères : les démos se suivent à distance, et le dépôt est le même où que l'on soit.",
        "**Des listes sourcées.** Trois pages publient leurs critères et leurs sources : [les entreprises informatiques en Algérie](" + L.entreprises + "), [les agences web en Algérie](" + L.agences + ") et [le top des entreprises informatiques en Algérie en 2027](" + L.top + "). Lisez-les comme un point de départ pour votre propre liste courte, puis faites passer le même test à chacune des agences retenues.",
        "**Symloop, une option parmi d'autres.** Symloop est une société de logiciels installée à Alger et à Sétif. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d'intelligence artificielle. Chaque projet commence par un périmètre écrit, le code est livré dans le dépôt du client, et une démo a lieu toutes les deux semaines. Elle a deux avis vérifiés par Clutch, notés 5,0. Faites-lui passer le même test qu'aux autres : voir [ses services](" + L.services + ").",
      ] },
      { heading: "Ce que vous devez obtenir, et les questions qu'on nous pose", body: [
        "Pour finir, la liste à garder sous la main pendant la consultation, puis les questions qui reviennent le plus souvent.",
      ], list: [
        "**Ce que vous devez obtenir avant de signer** : le périmètre écrit en annexe ; une maquette de trois ou quatre écrans ; le dépôt de code créé à votre nom ; les comptes de domaine, d'hébergement et de mesure d'audience à votre nom ; un objectif de vitesse chiffré, mesuré sur un téléphone ; le calendrier des démos ; une ligne écrite pour l'après-lancement.",
        "**Ce que vous évitez** : le devis qui ne dit pas ce que vous achetez, les pages oubliées qui deviennent des avenants, le code remis sur demande, le domaine au nom d'un ancien prestataire, le site qui met une éternité à s'ouvrir sur un téléphone, la livraison découverte le dernier jour.",
        "**Ce que vous mesurez** : les lignes écrites sur six dans chaque devis ; le titulaire de chaque compte ; le temps d'affichage du contenu principal sur un téléphone de milieu de gamme ; le nombre de démos tenues sur le nombre prévu.",
        "**Ce que fait Symloop** : un périmètre écrit au départ de chaque projet, le code livré dans votre dépôt, une démo toutes les deux semaines. Le reste du test, posez-le-nous comme à toute autre agence : [écrivez-nous](" + L.contact + ").",
      ], faq: [
        { q: "Comment choisir une agence de développement web en Algérie ?", a: "En lui demandant par écrit six points avant de signer : un périmètre écrit, une maquette avant le devis, le code dans un dépôt à votre nom, les comptes à votre nom, une vitesse mesurée sur un téléphone, et ce qui est prévu après le lancement. Puis une démo toutes les deux semaines." },
        { q: "Quelle est la meilleure agence web en Algérie ?", a: "Il n'existe pas de classement officiel. La meilleure pour votre projet est celle qui a des avis vérifiés, des projets que vous pouvez ouvrir, et qui accepte le test par écrit. Des listes qui publient leurs critères et leurs sources aident à commencer une liste courte." },
        { q: "Comment comparer deux devis de création de site web ?", a: "Ligne par ligne, et à périmètre égal : pages, formulaires, maquette, propriété du code, comptes, vitesse, après-lancement. Un devis qui n'écrit pas son périmètre ne se compare à aucun autre." },
        { q: "À qui appartient le code de mon site ?", a: "À celui qui est propriétaire du dépôt. Demandez qu'il soit créé dans une organisation à votre nom dès la première semaine, l'agence y travaillant comme collaboratrice." },
        { q: "Le nom de domaine doit-il être à mon nom ?", a: "Oui. Le registrar doit afficher votre société comme titulaire, avec une adresse électronique de votre entreprise. L'agence peut être contact technique, pas titulaire." },
        { q: "Comment vérifier qu'un site est rapide ?", a: "En mesurant le temps d'affichage du contenu principal sur un téléphone de milieu de gamme, par exemple avec PageSpeed Insights en mode mobile. Google qualifie de bon un affichage en 2,5 secondes ou moins." },
        { q: "Qu'est-ce qu'une démo toutes les deux semaines ?", a: "Le site qui tourne à une adresse de test, que vous ouvrez sur votre téléphone, avec la liste de ce qui a avancé et de ce qui reste. Des captures d'écran ne sont pas une démo." },
        { q: "Que doit prévoir le devis après le lancement ?", a: "Qui corrige les erreurs, sous quel délai, pendant combien de temps, qui vous appelez si le site ne répond plus, et comment se demandent les évolutions." },
        { q: "Faut-il choisir une agence web à Alger ?", a: "Pas nécessairement. Les démos se suivent à distance et le dépôt est le même partout ; la ville compte moins que les avis vérifiés, les projets publiés et le test accepté par écrit." },
        { q: "Que faire si mon ancien prestataire garde le domaine ou le code ?", a: "Demander par écrit le transfert du domaine et une copie complète du dépôt, puis ouvrir les nouveaux comptes à votre nom. La page sur le nom de domaine et l'hébergement détaille les étapes." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "Deux montants ne se comparent qu'à périmètre égal : un devis sans périmètre ne se compare à rien." },
      { after: 2, text: "Le jour où vous changez d'agence, vous retirez des invitations ; vous ne demandez rien à personne." },
    ],
    cta: { eyebrow: "Envoyez-nous votre projet en quelques lignes, ou le devis que vous avez reçu : nous commençons par le périmètre écrit", title: "Deux devis impossibles à comparer, un ancien prestataire qui garde le domaine, un site lent sur téléphone, ou un projet web que vous lancez en Algérie depuis l'étranger", body: "Symloop commence chaque projet par un périmètre écrit, livre le code dans votre dépôt et montre une démo toutes les deux semaines. Décrivez-nous votre site ou votre plateforme." },
    related: { label: 'À lire aussi', items: [
      { href: L.cahier, kind: '2027', name: 'Cahier des charges : quoi écrire, comparer trois devis' },
      { href: L.domaine, kind: '2027', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.vitrine, kind: '2027', name: 'Site vitrine : un site qui ramène des demandes' },
      { href: L.agences, kind: 'Liste', name: 'Agences web en Algérie' },
    ] },
  },
  en: {
    kind: 'Web agency · Algeria · 2027', title: "Web development agency in Algeria (2027): how to choose a web agency when two quotes for the same website look nothing alike; a written scope and a mock-up before the quote, code and accounts in your name, speed measured on a phone, a demo every two weeks, and what happens after launch",
    dek: "“We need to rebuild our website and add a customer area to it. We received two quotes for the same project: one fits on a single page and promises a ‘complete website, modern design’, the other runs to six pages, lists the screens, attaches a mock-up and mentions a code repository in our name. Our former provider still holds the domain name, and we do not know how to compare. How do we choose a web agency in Algeria?” An agency is chosen on what it agrees to write before signing, and on what you see running from the first month.",
    publishedAt: 'November 2026', readTime: '12 min read', author: 'Symloop', about: ['Web development agency', 'Choosing a web agency', 'Comparing two quotes', 'Ownership of code and accounts', 'Mobile speed', 'Algeria 2027'],
    intro: [
      "**Short answer.** To choose a web development agency in Algeria, check six points before signing: a written scope, a mock-up before the quote, the code in a repository in your name, the domain, hosting and analytics in your name, speed measured on a mid-range phone, and what is planned after launch. Then require a demo of the running site every two weeks, from the first month: the best web agency for your project is the one that accepts this test in writing. In this page's example, two quotes for the same website are compared line by line; one writes five points out of six, the other none.",
      "This page is for owners and managers about to hand a website creation project in Algeria, or a web platform, to an agency or a web development company, in Algiers, Oran, Sétif or elsewhere, and for diaspora founders launching a project here from abroad. The two quotes, their lines and the dates are a typical, fictitious example. The page compares no price and ranks no agency.",
    ],
    sections: [
      { heading: "Two quotes for the same website, compared line by line", body: [
        "The figure sets side by side two quotes received the same week for the same project: a fourteen-page website with a customer area. A line lights up when the quote writes it, stays vague when it promises it without detail, and goes dark when it says nothing about it.",
      ], visual: 'devis', after: [
        "**Quote A.** One page, an amount, and words nobody objects to: “complete website”, “modern design”, “fast website”, “hosting and domain included”. Nothing says how many pages, which forms, what the home page will look like, who will own the code, or in whose name the domain will be. Three vague lines, three absent. **What it costs later.** Every forgotten page becomes an amendment, and the day you want to change agency, you have to ask the one you are leaving for the code and the domain.",
        "**Quote B.** Six pages, including an appendix listing the fourteen pages, the three forms and the roles of the customer area, and a four-screen mock-up approved before pricing. The code is in a Git repository your company owns from the first week; the accounts are opened in your name; speed has a figure. Only one line stays vague: “maintenance to be defined after launch”. Before signing, ask for it in writing. **The amounts.** They are not shown here, on purpose: two amounts only compare at equal scope, and quote A has none. To write that scope yourself, see [the specification and comparing three quotes](" + L.cahier + ").",
      ] },
      { heading: "The test to run before signing, in six points", body: [
        "Six points, to ask in writing from every agency you consult. A serious agency answers them without difficulty; an evasive answer on any of them is already an answer.",
      ], visual: 'test', after: [
        "**Scope and mock-up.** The scope is the list of what will be delivered: pages, forms, roles, languages, content supplied by you or by the agency. The mock-up shows three or four key screens, the home page, a service page, the form, the customer area, before the quote. A quote priced without a mock-up prices an idea; a quote priced after the mock-up prices a screen you have seen. **Code in your name.** The repository, on GitHub, GitLab or an equivalent service, is created in an organisation your company owns; the agency works in it as a collaborator. You see the history every week, and you have nothing to ask for the day you leave.",
        "**Speed measured.** A promise of a “fast website” cannot be checked. A figure can: the quote can write the display time of the main content on a mid-range phone, with a target under 2.5 seconds, the threshold Google rates as good for this metric (Largest Contentful Paint, web.dev documentation). You can check it yourself with PageSpeed Insights in mobile mode, then on your own phone. For what makes a page heavy, see [the showcase website that brings no requests](" + L.vitrine + "). **Demos and after launch.** A demo every two weeks, on a test address, and a written line for what follows: who fixes, within what delay, for how long, and whom you call when the site stops answering.",
      ] },
      { heading: "Who holds what: the account map", body: [
        "The figure follows five accounts. At the start, in many projects, the agency opens them in its own name. In the contract you should sign, each one moves to your name, and the agency keeps only an invitation.",
      ], visual: 'propriete', after: [
        "**Domain name.** The registrar, the company where the domain is registered, must show your company as the holder, with an email address of your business; it is the hardest account to recover when it is in a former provider's name, see [domain name and hosting: who owns what](" + L.domaine + "). **Hosting.** The account and its invoices are in your name; the agency is an invited user, and you see the backups. **Analytics.** The property is created on your account: if the agency leaves, the visit history stays with you.",
        "**Admin access.** You have your own administrator account, and each person at the agency has a named account you can remove. A shared password sent in a message is not access: it is a copied key. **The day you change agency.** If the map looks like the figure, you remove five invitations and grant five to the next one. You ask nobody for anything. **To check before going live.** One account per line, opened in front of you: holder, contact address, invited people.",
      ] },
      { heading: "The first month after signing, week by week", body: [
        "Four weeks in the example, with what you receive and what you check at the end of each. Two of them end with a demo.",
      ], visual: 'mois', after: [
        "**Week 1.** The repository and the accounts are created in your name, the mock-up is approved, and the demo calendar is set. If the first week goes by without you holding anything, the rest of the project will follow the same path. **Week 2.** First demo: the first pages run on a test address, and you open them on your phone, not on the agency's screen. A demo is the site running; screenshots or slides are not one.",
        "**Week 3.** Your texts and photos are in place, and speed is measured for the first time, against the figure written in the quote. **Week 4.** Second demo: the forms and the customer area run, and you make a full journey yourself, as a customer would. **What the pace gives you.** If nothing runs after two weeks, you know it after two weeks, not on delivery day. The same proofs apply to an app or a project with AI, see [the five proofs to require before signing](" + L.preuves + ").",
      ] },
      { heading: "The best web agencies in Algeria: there is no official ranking", body: [
        "No body ranks web agencies in Algeria. The “top 10” lists found online are written by someone, often by an agency that places itself in them, and rarely with their criteria. A list is worth what its criteria and sources are worth: if it does not publish them, it tells you no more than an advertisement.",
        "**The criteria that matter.** Reviews verified by a third party, on platforms that check the client's identity; published projects you can open yourself, on your phone; an answer to your request that starts with questions about your scope rather than with an amount; and the six points of the test, accepted in writing. Whether a web agency is in Algiers or in another city matters less than these criteria: demos are followed remotely, and the repository is the same wherever you are.",
        "**Sourced lists.** Three pages publish their criteria and sources: [IT companies in Algeria](" + L.entreprises + "), [web agencies in Algeria](" + L.agences + ") and [the top IT companies in Algeria in 2027](" + L.top + "). Read them as a starting point for your own shortlist, then run the same test with each agency you keep.",
        "**Symloop, one option among others.** Symloop is a software company based in Algiers and Sétif. It builds custom software, iOS and Android apps, web platforms and AI systems. Every project starts from a written scope, the code is delivered in the client's repository, and a demo takes place every two weeks. It has two Clutch-verified reviews, rated 5.0. Run the same test with it as with the others: see [its services](" + L.services + ").",
      ] },
      { heading: "What you should obtain, and the questions we are asked", body: [
        "To finish, the list to keep at hand during the consultation, then the questions that come up most often.",
      ], list: [
        "**What you should obtain before signing**: the scope written in an appendix; a mock-up of three or four screens; the code repository created in your name; the domain, hosting and analytics accounts in your name; a speed target with a figure, measured on a phone; the demo calendar; a written line for after launch.",
        "**What you avoid**: the quote that does not say what you are buying, forgotten pages that become amendments, code handed over on request, a domain in a former provider's name, a site that takes forever to open on a phone, a delivery discovered on the last day.",
        "**What you measure**: the lines written out of six in each quote; the holder of each account; the display time of the main content on a mid-range phone; the number of demos held against the number planned.",
        "**What Symloop does**: a written scope at the start of every project, the code delivered in your repository, a demo every two weeks. Ask us the rest of the test as you would any other agency: [write to us](" + L.contact + ").",
      ], faq: [
        { q: "How do you choose a web development agency in Algeria?", a: "By asking it in writing for six points before signing: a written scope, a mock-up before the quote, the code in a repository in your name, the accounts in your name, speed measured on a phone, and what is planned after launch. Then a demo every two weeks." },
        { q: "What is the best web agency in Algeria?", a: "There is no official ranking. The best one for your project is the one with verified reviews, projects you can open, and which accepts the test in writing. Lists that publish their criteria and sources help to start a shortlist." },
        { q: "How do you compare two website quotes?", a: "Line by line, and at equal scope: pages, forms, mock-up, code ownership, accounts, speed, after launch. A quote that does not write its scope compares with no other." },
        { q: "Who owns my website's code?", a: "Whoever owns the repository. Ask for it to be created in an organisation in your name from the first week, with the agency working in it as a collaborator." },
        { q: "Should the domain name be in my name?", a: "Yes. The registrar must show your company as the holder, with an email address of your business. The agency can be the technical contact, not the holder." },
        { q: "How do you check that a website is fast?", a: "By measuring the display time of the main content on a mid-range phone, for instance with PageSpeed Insights in mobile mode. Google rates a display in 2.5 seconds or less as good." },
        { q: "What is a demo every two weeks?", a: "The site running at a test address, which you open on your phone, with the list of what has moved forward and what remains. Screenshots are not a demo." },
        { q: "What should the quote plan for after launch?", a: "Who fixes errors, within what delay, for how long, whom you call if the site stops answering, and how changes are requested." },
        { q: "Should you choose a web agency in Algiers?", a: "Not necessarily. Demos are followed remotely and the repository is the same everywhere; the city matters less than verified reviews, published projects and the test accepted in writing." },
        { q: "What if my former provider keeps the domain or the code?", a: "Ask in writing for the domain transfer and a full copy of the repository, then open the new accounts in your name. The page on domain names and hosting details the steps." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "Two amounts only compare at equal scope: a quote without a scope compares with nothing." },
      { after: 2, text: "The day you change agency, you remove invitations; you ask nobody for anything." },
    ],
    cta: { eyebrow: "Send us your project in a few lines, or the quote you received: we start with the written scope", title: "Two quotes you cannot compare, a former provider who keeps the domain, a site that is slow on a phone, or a web project you launch in Algeria from abroad", body: "Symloop starts every project from a written scope, delivers the code in your repository and shows a demo every two weeks. Describe your website or your platform." },
    related: { label: 'Read also', items: [
      { href: L.cahier, kind: '2027', name: 'Specification: what to write, comparing three quotes' },
      { href: L.domaine, kind: '2027', name: 'Domain name and hosting: who owns what' },
      { href: L.vitrine, kind: '2027', name: 'Showcase website: a site that brings requests' },
      { href: L.agences, kind: 'List', name: 'Web agencies in Algeria' },
    ] },
  },
  ar: {
    kind: 'وكالة ويب · الجزائر · 2027', title: "وكالة تطوير مواقع الويب في الجزائر (2027): كيف تختارون وكالة ويب حين لا يتشابه عرضان للموقع نفسه؛ نطاق عمل مكتوب ونموذج قبل العرض، الكود والحسابات باسمكم، سرعة مقيسة على هاتف، عرض تجريبي كل أسبوعين، وما يحدث بعد الإطلاق",
    dek: "«علينا أن نعيد بناء موقعنا وأن نضيف إليه فضاءً للعملاء. وصلنا عرضا سعر للمشروع نفسه: الأول في صفحة واحدة ويعد بـ“موقع متكامل بتصميم عصري”، والثاني في ست صفحات، يسرد الشاشات، يرفق نموذجاً، ويتحدث عن مستودع للكود باسمنا. ومزوّدنا القديم ما زال يحتفظ باسم النطاق، ولا نعرف كيف نقارن. كيف نختار وكالة ويب في الجزائر؟» الوكالة تُختار بما تقبل أن تكتبه قبل التوقيع، وبما ترونه يعمل منذ الشهر الأول.",
    publishedAt: 'نوفمبر 2026', readTime: '12 دقيقة قراءة', author: 'Symloop', about: ['وكالة تطوير مواقع الويب', 'اختيار وكالة ويب', 'مقارنة عرضي سعر', 'ملكية الكود والحسابات', 'السرعة على الهاتف', 'الجزائر 2027'],
    intro: [
      "**الجواب المختصر.** لاختيار وكالة تطوير مواقع الويب في الجزائر، تحققوا من ست نقاط قبل التوقيع: نطاق عمل مكتوب، نموذج قبل عرض السعر، الكود في مستودع باسمكم، اسم النطاق والاستضافة وقياس الزيارات باسمكم، سرعة مقيسة على هاتف متوسط المستوى، وما هو مقرر بعد الإطلاق. ثم اطلبوا عرضاً تجريبياً للموقع وهو يعمل كل أسبوعين، منذ الشهر الأول: أفضل وكالة ويب لمشروعكم هي التي تقبل هذا الاختبار كتابةً. وفي مثال هذه الصفحة، يُقارَن عرضا سعر للموقع نفسه سطراً بسطر؛ أحدهما يكتب خمس نقاط من ست، والآخر لا يكتب أياً منها.",
      "هذه الصفحة موجّهة إلى المسيّرين والمسؤولين الذين يستعدون لتكليف وكالة أو شركة تطوير مواقع ويب بمشروع إنشاء موقع ويب في الجزائر، أو بمنصة ويب، في الجزائر العاصمة أو وهران أو سطيف أو غيرها، وإلى مؤسِّسات ومؤسِّسي الجالية الذين يطلقون مشروعاً هنا من الخارج. العرضان وأسطرهما والتواريخ مثال نموذجي خيالي. والصفحة لا تقارن أي سعر ولا ترتّب أي وكالة.",
    ],
    sections: [
      { heading: "عرضا سعر للموقع نفسه، مقارنة سطراً بسطر", body: [
        "الشكل يضع جنباً إلى جنب عرضين وصلا في الأسبوع نفسه للمشروع نفسه: موقع من أربع عشرة صفحة مع فضاء للعملاء. يضيء السطر حين يكتبه العرض، ويبقى غامضاً حين يعد به دون تحديد، وينطفئ حين لا يقول عنه شيئاً.",
      ], visual: 'devis', after: [
        "**العرض أ.** صفحة واحدة، مبلغ، وكلمات لا يعترض عليها أحد: «موقع متكامل»، «تصميم عصري»، «موقع سريع»، «الاستضافة واسم النطاق مشمولان». لا شيء يقول كم صفحة، أي استمارات، كيف ستبدو الصفحة الرئيسية، لمن سيكون الكود، ولا باسم من سيكون اسم النطاق. ثلاثة أسطر غامضة، وثلاثة غائبة. **ما يكلّفه ذلك لاحقاً.** كل صفحة منسية تصبح ملحقاً للعقد، ويوم تريدون تغيير الوكالة، عليكم أن تطلبوا الكود واسم النطاق من الوكالة التي تغادرونها.",
        "**العرض ب.** ست صفحات، منها ملحق يسرد الصفحات الأربع عشرة، الاستمارات الثلاث، وأدوار فضاء العملاء، ونموذج من أربع شاشات مصادَق عليه قبل التسعير. الكود في مستودع " + I('Git') + " تملكه شركتكم منذ الأسبوع الأول؛ الحسابات مفتوحة باسمكم؛ وللسرعة رقم. سطر واحد يبقى غامضاً: «الصيانة تُحدَّد بعد الإطلاق». قبل التوقيع، اطلبوا أن يُكتَب. **المبالغ.** غير معروضة هنا عن قصد: مبلغان لا يُقارَنان إلا بنطاق عمل متساوٍ، والعرض أ ليس له نطاق عمل. ولكتابة هذا النطاق بأنفسكم، انظروا [دفتر الشروط ومقارنة ثلاثة عروض](" + L.cahier + ").",
      ] },
      { heading: "الاختبار الذي يُجرى قبل التوقيع، في ست نقاط", body: [
        "ست نقاط، تُطلَب كتابةً من كل وكالة تستشيرونها. الوكالة الجادة تجيب عنها دون صعوبة؛ والجواب المراوغ عن واحدة منها جواب في حد ذاته.",
      ], visual: 'test', after: [
        "**نطاق العمل والنموذج.** نطاق العمل هو قائمة ما سيُسلَّم: الصفحات، الاستمارات، الأدوار، اللغات، والمحتويات التي تقدّمونها أنتم أو الوكالة. والنموذج يُظهر ثلاث أو أربع شاشات أساسية، الصفحة الرئيسية، صفحة خدمة، الاستمارة، وفضاء العملاء، قبل عرض السعر. عرض مسعَّر دون نموذج يسعّر فكرة؛ وعرض مسعَّر بعد النموذج يسعّر شاشة رأيتموها. **الكود باسمكم.** المستودع، على " + I('GitHub') + " أو " + I('GitLab') + " أو خدمة مماثلة، يُنشأ في مؤسسة تملكها شركتكم؛ والوكالة تعمل فيه كمتعاونة. ترون السجل كل أسبوع، ولا تطلبون شيئاً يوم تغادرون.",
        "**السرعة المقيسة.** وعد «الموقع السريع» لا يمكن التحقق منه. أما الرقم فيمكن: يستطيع العرض أن يكتب زمن عرض المحتوى الرئيسي على هاتف متوسط المستوى، بهدف أقل من " + I('2,5') + " ثانية، وهو الحد الذي تعتبره " + I('Google') + " جيداً لهذا المؤشر (" + I('Largest Contentful Paint') + "، توثيق " + I('web.dev') + "). يمكنكم التحقق منه بأنفسكم بأداة " + I('PageSpeed Insights') + " في وضع الهاتف، ثم على هاتفكم الخاص. ولمعرفة ما يثقل الصفحة، انظروا [الموقع التعريفي الذي لا يجلب أي طلب](" + L.vitrine + "). **العروض التجريبية وما بعد الإطلاق.** عرض تجريبي كل أسبوعين، على عنوان تجريبي، وسطر مكتوب لما بعد ذلك: من يصحّح، في أي مهلة، لأي مدة، ومن تتصلون به حين لا يستجيب الموقع.",
      ] },
      { heading: "من يملك ماذا: خريطة الحسابات", body: [
        "الشكل يتابع خمسة حسابات. في البداية، وفي مشاريع كثيرة، تفتحها الوكالة باسمها. وفي العقد الذي يجب توقيعه، ينتقل كل واحد منها إلى اسمكم، ولا تحتفظ الوكالة فيه إلا بدعوة.",
      ], visual: 'propriete', after: [
        "**اسم النطاق.** المسجِّل، أي الشركة التي سُجِّل عندها اسم النطاق، يجب أن يُظهر شركتكم مالكةً له، مع عنوان بريد إلكتروني لمؤسستكم؛ وهو أصعب حساب يُسترجَع حين يكون باسم مزوّد سابق، انظروا [اسم النطاق والاستضافة: من يملك ماذا](" + L.domaine + "). **الاستضافة.** الحساب وفواتيره باسمكم؛ والوكالة مستخدِمة مدعوّة فيه، وأنتم ترون النسخ الاحتياطية. **قياس الزيارات.** الخاصية تُنشأ على حسابكم: إذا غادرت الوكالة، يبقى سجل الزيارات عندكم.",
        "**حساب المدير.** لكم حساب مدير خاص بكم، ولكل شخص في الوكالة حساب باسمه، يمكنكم سحبه. كلمة مرور مشتركة تُرسَل في رسالة ليست صلاحية دخول: إنها مفتاح منسوخ. **يوم تغيّرون الوكالة.** إذا كانت الخريطة تشبه الشكل، تسحبون خمس دعوات وتمنحون خمساً للوكالة التالية. ولا تطلبون شيئاً من أحد. **ما يُتحقَّق منه قبل الإطلاق.** حساب لكل سطر، يُفتَح أمامكم: المالك، عنوان الاتصال، والأشخاص المدعوّون.",
      ] },
      { heading: "الشهر الأول بعد التوقيع، أسبوعاً بأسبوع", body: [
        "أربعة أسابيع في المثال، مع ما تستلمونه وما تتحققون منه في نهاية كل واحد منها. اثنان منها ينتهيان بعرض تجريبي.",
      ], visual: 'mois', after: [
        "**الأسبوع 1.** المستودع والحسابات تُنشأ باسمكم، النموذج يُصادَق عليه، وجدول العروض التجريبية يُحدَّد. إذا مرّ الأسبوع الأول دون أن تملكوا شيئاً، فبقية المشروع ستسير في الطريق نفسه. **الأسبوع 2.** أول عرض تجريبي: الصفحات الأولى تعمل على عنوان تجريبي، وتفتحونها على هاتفكم، لا على شاشة الوكالة. العرض التجريبي هو الموقع وهو يعمل؛ لقطات الشاشة والشرائح ليست عرضاً تجريبياً.",
        "**الأسبوع 3.** نصوصكم وصوركم تُدمَج، والسرعة تُقاس للمرة الأولى، وتُقارَن بالرقم المكتوب في العرض. **الأسبوع 4.** ثاني عرض تجريبي: الاستمارات وفضاء العملاء تعمل، وتقومون بأنفسكم بمسار كامل، كما يفعل عميل. **ما يمنحكم إياه هذا الإيقاع.** إذا لم يعمل شيء بعد أسبوعين، فأنتم تعرفون ذلك بعد أسبوعين، لا يوم التسليم. والأدلة نفسها تصلح لتطبيق أو لمشروع فيه ذكاء اصطناعي، انظروا [الأدلة الخمسة التي تُطلَب قبل التوقيع](" + L.preuves + ").",
      ] },
      { heading: "أفضل وكالات الويب في الجزائر: لا يوجد ترتيب رسمي", body: [
        "لا توجد هيئة ترتّب وكالات الويب في الجزائر. وقوائم «أفضل 10» التي نجدها على الإنترنت يكتبها أحدٌ ما، وغالباً وكالة تضع نفسها فيها، ونادراً مع معاييرها. والقائمة تساوي ما تساويه معاييرها ومصادرها: إذا لم تنشرها، فهي لا تقول لكم أكثر مما يقوله إعلان.",
        "**المعايير المهمة.** آراء يتحقق منها طرف ثالث، على منصات تتحقق من هوية العميل؛ مشاريع منشورة يمكنكم فتحها بأنفسكم، على هاتفكم؛ جواب على طلبكم يبدأ بأسئلة عن نطاق عملكم لا بمبلغ؛ والنقاط الست للاختبار، مقبولة كتابةً. وكون وكالة الويب في الجزائر العاصمة أو في مدينة أخرى أقل أهمية من هذه المعايير: العروض التجريبية تُتابَع عن بعد، والمستودع هو نفسه أينما كنتم.",
        "**قوائم بمصادر.** ثلاث صفحات تنشر معاييرها ومصادرها: [شركات الإعلام الآلي في الجزائر](" + L.entreprises + ")، [وكالات الويب في الجزائر](" + L.agences + ")، و[أفضل شركات الإعلام الآلي في الجزائر في 2027](" + L.top + "). اقرؤوها كنقطة انطلاق لقائمتكم القصيرة، ثم أخضعوا كل وكالة تختارونها للاختبار نفسه.",
        "**Symloop، خيار من بين خيارات أخرى.** Symloop شركة برمجيات مقرها الجزائر العاصمة وسطيف. تبني برامج على المقاس، تطبيقات " + I('iOS') + " و" + I('Android') + "، منصات ويب، وأنظمة ذكاء اصطناعي. كل مشروع يبدأ بنطاق عمل مكتوب، والكود يُسلَّم في مستودع العميل، وعرض تجريبي يُقدَّم كل أسبوعين. ولها رأيان تحققت منهما " + I('Clutch') + "، بتقييم " + I('5,0') + ". أخضعوها للاختبار نفسه الذي تُخضعون له غيرها: انظروا [خدماتها](" + L.services + ").",
      ] },
      { heading: "ما يجب أن تحصلوا عليه، والأسئلة التي تُطرَح علينا", body: [
        "وفي الختام، القائمة التي تبقى في متناولكم أثناء الاستشارة، ثم الأسئلة الأكثر تكراراً.",
      ], list: [
        "**ما يجب أن تحصلوا عليه قبل التوقيع**: نطاق العمل مكتوباً في ملحق؛ نموذج من ثلاث أو أربع شاشات؛ مستودع الكود منشأً باسمكم؛ حسابات اسم النطاق والاستضافة وقياس الزيارات باسمكم؛ هدف سرعة برقم، مقيس على هاتف؛ جدول العروض التجريبية؛ وسطر مكتوب لما بعد الإطلاق.",
        "**ما تتجنبونه**: العرض الذي لا يقول ما الذي تشترونه، الصفحات المنسية التي تصبح ملاحق، الكود الذي يُسلَّم لكم عند الطلب، اسم النطاق باسم مزوّد سابق، الموقع الذي يحتاج وقتاً طويلاً ليُفتَح على الهاتف، والتسليم الذي تكتشفونه في اليوم الأخير.",
        "**ما تقيسونه**: الأسطر المكتوبة من ستة في كل عرض؛ مالك كل حساب؛ زمن عرض المحتوى الرئيسي على هاتف متوسط المستوى؛ وعدد العروض التجريبية المنجزة مقارنةً بالعدد المقرر.",
        "**ما تقوم به Symloop**: نطاق عمل مكتوب في بداية كل مشروع، الكود مسلَّماً في مستودعكم، وعرض تجريبي كل أسبوعين. أما بقية الاختبار، فاطرحوه علينا كما تطرحونه على أي وكالة أخرى: [اكتبوا لنا](" + L.contact + ").",
      ], faq: [
        { q: "كيف نختار وكالة تطوير مواقع الويب في الجزائر؟", a: "بأن نطلب منها كتابةً ست نقاط قبل التوقيع: نطاق عمل مكتوب، نموذج قبل العرض، الكود في مستودع باسمكم، الحسابات باسمكم، سرعة مقيسة على هاتف، وما هو مقرر بعد الإطلاق. ثم عرض تجريبي كل أسبوعين." },
        { q: "ما هي أفضل وكالة ويب في الجزائر؟", a: "لا يوجد ترتيب رسمي. الأفضل لمشروعكم هي التي لها آراء موثَّقة، ومشاريع يمكنكم فتحها، وتقبل الاختبار كتابةً. والقوائم التي تنشر معاييرها ومصادرها تساعد على بدء قائمة قصيرة." },
        { q: "كيف نقارن عرضين لإنشاء موقع ويب؟", a: "سطراً بسطر، وبنطاق عمل متساوٍ: الصفحات، الاستمارات، النموذج، ملكية الكود، الحسابات، السرعة، وما بعد الإطلاق. والعرض الذي لا يكتب نطاق عمله لا يُقارَن بأي عرض آخر." },
        { q: "لمن يعود كود موقعي؟", a: "لمن يملك المستودع. اطلبوا أن يُنشأ في مؤسسة باسمكم منذ الأسبوع الأول، وأن تعمل الوكالة فيه كمتعاونة." },
        { q: "هل يجب أن يكون اسم النطاق باسمي؟", a: "نعم. يجب أن يُظهر المسجِّل شركتكم مالكةً له، مع عنوان بريد إلكتروني لمؤسستكم. ويمكن للوكالة أن تكون جهة الاتصال التقنية، لا المالكة." },
        { q: "كيف نتحقق من أن الموقع سريع؟", a: "بقياس زمن عرض المحتوى الرئيسي على هاتف متوسط المستوى، مثلاً بأداة " + I('PageSpeed Insights') + " في وضع الهاتف. وتعتبر " + I('Google') + " العرض في " + I('2,5') + " ثانية أو أقل جيداً." },
        { q: "ما هو العرض التجريبي كل أسبوعين؟", a: "الموقع وهو يعمل على عنوان تجريبي، تفتحونه على هاتفكم، مع قائمة بما تقدّم وما بقي. ولقطات الشاشة ليست عرضاً تجريبياً." },
        { q: "ماذا يجب أن يتضمن العرض لما بعد الإطلاق؟", a: "من يصحّح الأخطاء، في أي مهلة، لأي مدة، بمن تتصلون إذا توقف الموقع عن الاستجابة، وكيف تُطلَب التطويرات." },
        { q: "هل يجب اختيار وكالة ويب في الجزائر العاصمة؟", a: "ليس بالضرورة. العروض التجريبية تُتابَع عن بعد والمستودع هو نفسه في كل مكان؛ والمدينة أقل أهمية من الآراء الموثَّقة والمشاريع المنشورة والاختبار المقبول كتابةً." },
        { q: "ماذا نفعل إذا احتفظ مزوّدنا القديم باسم النطاق أو بالكود؟", a: "نطلب كتابةً نقل اسم النطاق ونسخة كاملة من المستودع، ثم نفتح الحسابات الجديدة باسمنا. والصفحة الخاصة باسم النطاق والاستضافة تفصّل الخطوات." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "مبلغان لا يُقارَنان إلا بنطاق عمل متساوٍ: والعرض الذي لا نطاق له لا يُقارَن بشيء." },
      { after: 2, text: "يوم تغيّرون الوكالة، تسحبون دعوات؛ ولا تطلبون شيئاً من أحد." },
    ],
    cta: { eyebrow: "أرسلوا لنا مشروعكم في بضعة أسطر، أو العرض الذي وصلكم: نبدأ بنطاق العمل المكتوب", title: "عرضان لا يمكن مقارنتهما، مزوّد قديم يحتفظ باسم النطاق، موقع بطيء على الهاتف، أو مشروع ويب تطلقونه في الجزائر من الخارج", body: "Symloop تبدأ كل مشروع بنطاق عمل مكتوب، تسلّم الكود في مستودعكم، وتقدّم عرضاً تجريبياً كل أسبوعين. صِفوا لنا موقعكم أو منصتكم." },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.cahier, kind: '2027', name: 'دفتر الشروط: ماذا نكتب، ومقارنة ثلاثة عروض' },
      { href: L.domaine, kind: '2027', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.vitrine, kind: '2027', name: 'الموقع التعريفي: موقع يجلب الطلبات' },
      { href: L.agences, kind: 'قائمة', name: 'وكالات الويب في الجزائر' },
    ] },
  },
};

const KEYWORDS = "agence de développement web algérie, agence développement web algérie, meilleure agence web algérie, meilleures agences web algérie, agence web alger, agence web algérie, société de développement web, société de développement web algérie, création site web algérie, création de site web algérie, comment choisir une agence web, choisir une agence web algérie, comparer deux devis site web, devis création site web, propriété du code source, nom de domaine à son nom, vitesse site mobile, web development agency algeria, best web agency algeria, web agency algiers, how to choose a web development agency, وكالة تطوير مواقع الويب في الجزائر, أفضل وكالة ويب في الجزائر, إنشاء موقع ويب في الجزائر, شركة تطوير مواقع الويب";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
