import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/integrateur-erp-algerie-2027-choisir-son-prestataire-odoo-ou-sur-mesure-reprise-des-donnees-bascule.mjs';

const SLUG = 'integrateur-erp-algerie-2027-choisir-son-prestataire-odoo-ou-sur-mesure-reprise-des-donnees-bascule';
const FIGURES = ['choix', 'reprise', 'bascule', 'garde'];
const DATE = '2026-11-29';
const I = (x) => '⁦' + x + '⁩';

const L = {
  erp: '/blog/logiciel-erp-algerie-2027-une-seule-base-achats-stock-production-ventes-quand-il-en-faut-un-par-quels-modules-commencer-deploiement-par-vagues/',
  reprendre: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  listeErp: '/logiciels-erp-algerie/',
  odoo: '/odoo-algerie/',
  top: '/top-entreprises-informatiques-algerie/',
  service: '/services/software-engineering/',
  contact: '/contact/',
};

const CONTENT = {
  fr: {
    kind: 'Intégrateur ERP · Algérie · 2027', title: "Intégrateur ERP en Algérie (2027) : comment choisir son prestataire ERP, Odoo, ERP local ou sur mesure, une reprise des données répétée trois fois, le week-end de bascule heure par heure, le support après le démarrage, et qui garde la base et le code",
    dek: "« Nous distribuons des produits depuis deux dépôts, avec un logiciel de facturation et des tableurs. Nous avons décidé de passer à un ERP. Trois prestataires nous ont fait une démonstration, et les trois étaient parfaites. Comment choisir l'intégrateur, et comment éviter le premier matin où plus rien ne sort ? » Un intégrateur ERP se juge moins sur sa démonstration que sur la façon dont il prépare la bascule : un périmètre écrit, une reprise des données répétée jusqu'à zéro écart, un essai avec vos documents, et la base et le code laissés chez vous.",
    publishedAt: 'Novembre 2026', readTime: '13 min de lecture', author: 'Symloop', about: ['Intégrateur ERP', 'Prestataire ERP', 'Intégrateur Odoo', 'Reprise des données', 'Week-end de bascule', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Pour choisir un intégrateur ERP en Algérie, vérifiez avant le devis qu'il écrit votre périmètre processus par processus (ventes, achats, stock, production, lien avec la comptabilité) et qu'il explique pourquoi il propose un ERP existant configuré, Odoo ou un ERP local, ou un développement sur mesure. Vérifiez ensuite qu'il répète la reprise des données sur une copie jusqu'à ce que les comptes concordent, qu'il fait un essai avec vos vrais documents avant le démarrage, qu'il forme chaque rôle, qu'il s'engage sur un délai de réponse après le démarrage, et que la base de données et le code des modules sur mesure restent chez vous. Dans l'exemple de cette page, trois répétitions font passer les écarts de reprise de 737 à zéro, et le week-end de bascule n'est plus que la quatrième.",
      "Cette page s'adresse aux entreprises de distribution, d'industrie et de services qui ont décidé de passer à un ERP et doivent choisir qui en fera la mise en place, et aux fondatrices et fondateurs de la diaspora qui pilotent ce projet depuis la France. Ce qu'est un ERP et par quels modules commencer est traité dans [la page sur le logiciel ERP](" + L.erp + ") ; celle-ci porte sur le choix du prestataire et sur le déroulé du projet. Le distributeur, ses fichiers, ses écarts et son week-end sont un exemple construit. La page ne cite aucun prix et ne classe aucun prestataire.",
    ],
    sections: [
      { heading: "Sept vérifications avant de signer avec un intégrateur ERP", body: [
        "Les sept points se vérifient avant la signature, sur pièces : un document, un compte rendu, une clause du contrat.",
      ], preOrdered: [
        "**Un périmètre écrit par processus, avant le devis** : la vente, l'achat, le stock, la production s'il y en a, le lien avec la comptabilité ; pour chacun, qui fait quoi, quel document entre et quel document sort.",
        "**Un choix expliqué** entre un ERP existant configuré, Odoo ou un ERP local, et un développement sur mesure, avec la liste des écarts qui le justifie.",
        "**Une reprise des données répétée sur une copie**, avec des comptes qui doivent concorder : articles, clients, stock d'ouverture.",
        "**Un essai avec vos vrais documents** avant le démarrage : une vingtaine de documents de la semaine passée, rejoués dans le nouvel ERP.",
        "**Une formation par rôle** : le magasinier n'apprend pas les écrans de l'acheteur.",
        "**Un support après le démarrage avec un délai de réponse nommé**, écrit au contrat.",
        "**La base de données et le code des modules sur mesure chez vous**, avec les comptes administrateur et la documentation.",
      ], after: [
        "**Pourquoi juger sur la bascule plutôt que sur la démonstration.** Une démonstration montre le logiciel avec des données propres, préparées pour elle. Le démarrage le montre avec les vôtres : des articles en double, des clients sans adresse, un stock qui ne tombe pas juste. C'est à ce moment que la plupart des projets ERP déraillent, et c'est précisément ce qu'aucune démonstration ne montre. **La question à poser.** « Montrez-moi le plan de bascule d'un projet précédent et le compte rendu de ses répétitions. » Un prestataire ERP qui en a fait sait les produire, sans le nom de ses clients.",
        "**Ce qui se lit dans le devis.** Un devis qui tient en une ligne, « mise en place ERP », ne dit pas ce qui sera fait. Un devis utile suit le périmètre : un lot par processus, un lot pour la reprise avec le nombre de répétitions prévues, un lot pour les essais, un pour la formation, un pour le support. Chaque lot a un livrable que vous pouvez vérifier.",
      ] },
      { heading: "Le périmètre écrit, puis le choix : ERP existant configuré ou sur mesure", body: [
        "La figure met en face six situations et trois façons de faire : Odoo configuré, un ERP local configuré, un développement sur mesure.",
      ], visual: 'choix', after: [
        "**Le périmètre, processus par processus.** Avant tout chiffrage, l'intégrateur écrit avec vous chaque processus : la vente, du devis à l'encaissement ; l'achat, de la demande à la réception ; le stock, entre les dépôts ; la production s'il y en a ; le lien avec la comptabilité, c'est-à-dire ce que l'ERP lui transmet et sous quelle forme. Pour chacun : qui fait quoi, quel document entre, quel document sort, et ce qui se fait aujourd'hui hors des outils. Ce document vous appartient : il sert à comparer les prestataires, et il reste valable si vous en changez.",
        "**Un choix expliqué, écart par écart.** Un ERP existant configuré convient quand vos processus ressemblent à ceux de votre secteur : on paramètre, on ajoute peu. Odoo est mis en place par de nombreux intégrateurs, y compris en Algérie ; un ERP d'éditeur local a l'avantage d'un éditeur proche. Le sur mesure se justifie quand les écarts portent sur ce qui fait votre métier, des tarifs particuliers, des tournées, un terrain sans réseau, ou quand un ERP existant demanderait plus de modules spécifiques que de paramétrage. **Le signal d'alarme.** Un prestataire qui donne toujours la même réponse, quelle que soit l'entreprise. Ce que l'ERP ne remplace pas se branche : voir [l'intégration d'un logiciel existant](" + L.integrer + ").",
      ] },
      { heading: "La reprise des données, répétée trois fois sur une copie", body: [
        "La figure suit trois répétitions de la reprise, sur une copie de la base, avec trois comptes : articles, clients, lignes de stock.",
      ], visual: 'reprise', after: [
        "**Une répétition, c'est le vrai geste sur une copie.** On exporte l'ancien logiciel et les tableurs, on importe dans une base d'essai, puis on compte : autant d'articles, de clients et de lignes de stock d'un côté que de l'autre, et la même quantité totale en stock. Chaque écart a une cause, notée puis corrigée à la source. Dans l'exemple, la première répétition, six semaines avant la date visée, laisse 737 écarts : 212 articles rejetés pour une unité manquante ou une référence en double, 87 clients en double ou sans adresse, 438 lignes de stock rattachées à un article absent ou portant une quantité négative.",
        "**La deuxième** laisse 104 écarts, **la troisième** zéro. Chaque répétition chronomètre aussi l'import : 9 h 40 la première fois, 2 h 35 la troisième, ce qui permet de construire le week-end sur une durée mesurée et non estimée. **La règle.** Pas de date de bascule tant qu'une répétition complète n'a pas donné zéro écart. Le nettoyage des fiches lui-même, doublons et fiches dormantes, est détaillé dans [la page pour reprendre ses données](" + L.reprendre + ").",
      ] },
      { heading: "Le week-end de bascule, heure par heure", body: [
        "La figure suit le week-end de l'exemple, du jeudi 16 h au dimanche, avec les deux issues possibles : le go, ou le retour à l'ancien logiciel.",
      ], visual: 'bascule', after: [
        "**Pourquoi le jeudi.** En Algérie, le week-end tombe le vendredi et le samedi : on gèle l'ancien logiciel le jeudi en fin d'après-midi, et les premières factures sortent du nouveau le dimanche matin. **Le gel.** À 16 h, l'ancien logiciel passe en lecture seule. Ce qui arrive après, une livraison tardive, un retour, est noté sur une feuille et saisi dans le nouveau. **L'export final et l'import** reprennent exactement les gestes de la troisième répétition, avec le même script : rien n'est improvisé un jeudi soir.",
        "**Le vendredi**, on recompte : les trois comptes, puis 120 articles tirés au hasard, comptés au dépôt et comparés à l'écran. Le stock d'ouverture n'est validé que si les deux concordent. **Le samedi**, l'essai avec vingt documents réels, puis le go ou no-go à 16 h, sur des critères écrits d'avance : zéro écart, vingt documents justes, chaque rôle capable de se connecter. S'il manque un critère, c'est no-go : l'ancien logiciel rouvre le dimanche, sans perte, et on fixe une autre date. **Le dimanche**, l'intégrateur est sur place pour les premières commandes et les premières factures.",
      ] },
      { heading: "Vos vrais documents, une formation par rôle, un support nommé", body: [
        "**L'essai avec vos documents.** Prenez vingt documents de la semaine passée : des commandes, des bons de livraison, des factures, des réceptions de fournisseurs, un transfert entre dépôts, un retour, un avoir. L'intégrateur les rejoue dans le nouvel ERP, et le résultat se compare ligne à ligne avec l'original : mêmes quantités, mêmes totaux, même document imprimé. Un document qui ne sort pas juste est un écart à corriger avant le go, pas après.",
        "**La formation par rôle.** Le magasinier apprend la réception, le transfert et l'inventaire ; le commercial, le devis, la commande et la livraison ; l'acheteur, ses commandes fournisseurs ; la personne qui tient le lien avec la comptabilité, ses exports. Chacun s'exerce sur la base d'essai avec ses propres cas, et une fiche d'une page par rôle reste au poste. Qui peut faire quoi se règle en même temps : voir [rôles, droits et journal d'audit](" + L.roles + ").",
        "**Le support après le démarrage.** Le contrat nomme un délai de réponse, par exemple une heure pour une facture qui ne sort pas et un jour ouvré pour une question d'écran, et dit qui répond, par quel canal, à quelles heures, et combien de semaines l'équipe reste renforcée après le démarrage. « Support inclus » sans délai écrit n'engage personne.",
      ] },
      { heading: "Qui garde la base, le code et les accès", body: [
        "La figure fait passer cinq choses du côté de l'intégrateur à celui de l'entreprise ; chaque transfert se vérifie le jour du démarrage.",
      ], visual: 'garde', after: [
        "**La base de données.** Elle est hébergée à votre nom, ou sur votre serveur, et vous savez en obtenir une copie complète sans demander la permission. Une sauvegarde qui n'a jamais été restaurée n'est pas une sauvegarde : faites restaurer une copie une fois, devant vous. **Le code des modules sur mesure.** Tout ce que l'intégrateur développe pour vous, module spécifique, rapport, connecteur, est déposé dans un dépôt de code à votre nom, avec son historique. Sans ce code, une autre équipe ne peut ni corriger ni faire évoluer, et vous restez lié à un seul prestataire.",
        "**Les comptes administrateur** sont à votre nom ; l'intégrateur travaille avec son propre compte, que vous pouvez fermer. **La documentation** décrit le paramétrage, les procédures par rôle et le plan de bascule. **Les scripts de reprise** restent chez vous : ils resservent le jour où un dépôt ou une filiale rejoint l'ERP. Ces cinq points s'écrivent au contrat et se vérifient le jour du démarrage, pas le jour où vous voulez changer d'intégrateur.",
      ] },
      { heading: "Les meilleurs intégrateurs ERP en Algérie : comment les comparer", body: [
        "**Il n'existe pas de classement officiel** des intégrateurs ERP en Algérie. Une liste publiée par un prestataire, y compris celles de ce site, est une liste, pas un classement. Ce qui se compare, ce sont les sept points de cette page, vérifiés sur pièces, et des références que vous pouvez appeler : une entreprise du même secteur, de taille voisine, qui a démarré depuis plus de six mois.",
        "**Des listes sourcées pour commencer.** [Les logiciels ERP et de gestion en Algérie](" + L.listeErp + ") recense des éditeurs algériens, des intégrateurs et des solutions sur mesure ; [Odoo en Algérie](" + L.odoo + ") recense les intégrateurs Odoo, avec le niveau indiqué dans l'annuaire officiel des partenaires d'Odoo ; [les entreprises informatiques en Algérie](" + L.top + ") couvre les sociétés de développement. Chaque liste donne ses sources et sa date de vérification. Retenez-en trois ou quatre, envoyez-leur le même périmètre écrit, et comparez les réponses point par point.",
        "**Symloop, une option parmi d'autres.** Symloop est une entreprise de logiciels installée à Alger et à Sétif. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d'IA. Chaque projet part d'un périmètre écrit, le code est livré dans le dépôt du client, une démonstration a lieu toutes les deux semaines, et deux avis vérifiés par Clutch lui donnent la note de 5,0. Appliquez-lui les sept mêmes vérifications qu'aux autres.",
      ], list: [
        "**Ce que l'intégrateur doit vous remettre** : le périmètre écrit par processus ; le choix expliqué entre ERP existant configuré et sur mesure ; le compte rendu de chaque répétition de reprise ; le plan du week-end de bascule avec ses critères de go ; le résultat de l'essai sur vos documents réels ; une fiche par rôle ; le contrat de support avec son délai de réponse.",
        "**Ce que l'entreprise garde** : la base de données et ses sauvegardes, le code des modules sur mesure dans son dépôt, les comptes administrateur, la documentation, les scripts de reprise.",
        "**Ce qui est mesuré** : les écarts de reprise à chaque répétition (articles, clients, lignes de stock) ; la durée de l'import ; les documents réels justes sur vingt ; les personnes formées par rôle ; le délai de réponse tenu après le démarrage.",
        "**Ce qui fait échouer un démarrage** : une reprise jamais répétée, une date fixée avant le zéro écart, un go décidé sans critères écrits, des utilisateurs formés sur des écrans qui ne sont pas les leurs, un support sans délai.",
      ], faq: [
        { q: "Comment choisir un intégrateur ERP en Algérie ?", a: "Sur sept points vérifiables : un périmètre écrit par processus avant le devis, un choix expliqué entre un ERP existant configuré et du sur mesure, une reprise des données répétée sur une copie jusqu'à zéro écart, un essai avec vos vrais documents, une formation par rôle, un support avec un délai de réponse écrit, et la base et le code laissés chez vous." },
        { q: "Quels sont les meilleurs intégrateurs ERP en Algérie ?", a: "Il n'existe pas de classement officiel. Partez de listes sourcées, comme les logiciels ERP en Algérie ou les intégrateurs Odoo en Algérie, retenez trois ou quatre prestataires, envoyez-leur le même périmètre écrit et comparez leurs réponses sur les sept points de cette page." },
        { q: "Faut-il choisir Odoo, un ERP local ou un développement sur mesure ?", a: "Un ERP existant configuré, Odoo ou un ERP local, quand vos processus ressemblent à ceux de votre secteur. Du sur mesure quand les écarts portent sur ce qui fait votre métier. Le bon intégrateur explique son choix écart par écart, à partir de votre périmètre écrit." },
        { q: "Comment choisir un intégrateur Odoo en Algérie ?", a: "Comme tout intégrateur ERP, sur les sept points de cette page, avec deux questions de plus : son niveau dans l'annuaire officiel des partenaires d'Odoo, et qui détiendra le code des modules qu'il développe pour vous." },
        { q: "Qu'est-ce qu'une reprise des données répétée ?", a: "Le transfert complet des articles, des clients et du stock d'ouverture vers une copie du nouvel ERP, suivi d'un comptage des deux côtés. On recommence jusqu'à ce que tous les comptes concordent ; la dernière répétition donne aussi la durée réelle de l'import." },
        { q: "Comment se passe un week-end de bascule ?", a: "L'ancien logiciel est gelé le jeudi en fin de journée, les données sont exportées et importées avec le script déjà répété, recomptées le vendredi, essayées avec des documents réels le samedi, puis un go ou no-go est décidé sur des critères écrits. Les premières factures sortent le dimanche matin." },
        { q: "Que se passe-t-il si la bascule échoue ?", a: "Si un critère du go manque, l'ancien logiciel rouvre tel qu'il était au gel, les saisies notées sur papier y sont reportées, et une autre date est fixée. C'est pour cela que l'ancien logiciel est mis en lecture seule et jamais effacé." },
        { q: "Que doit contenir le devis d'un prestataire ERP ?", a: "Un lot par processus du périmètre, un lot de reprise avec le nombre de répétitions, un lot d'essais avec vos documents, la formation par rôle, et le support après le démarrage avec son délai de réponse. Chaque lot a un livrable vérifiable." },
        { q: "Qui doit détenir la base de données et le code ?", a: "L'entreprise. La base est hébergée à son nom, les modules sur mesure sont dans son dépôt de code, les comptes administrateur sont à son nom. C'est écrit au contrat et vérifié le jour du démarrage." },
        { q: "Qu'est-ce qui fait échouer une mise en place ERP ?", a: "Le plus souvent, une reprise des données jamais répétée, une date de bascule fixée avant d'avoir obtenu zéro écart, un go décidé sans critères écrits, une formation générale au lieu d'une formation par rôle, et un support sans délai de réponse." },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: "Une bascule réussie, c'est une répétition de plus, faite pour de vrai." },
      { after: 3, text: "Le go se décide sur des critères écrits, pas sur la fatigue du samedi soir." },
    ],
    cta: { eyebrow: "Envoyez-nous vos processus, vos outils actuels et la taille de vos fichiers : nous commençons par un périmètre écrit", title: "Trois démonstrations parfaites et aucun plan de bascule, une reprise jamais répétée, ou un projet ERP que vous pilotez en Algérie depuis la France", body: "Symloop construit des logiciels sur mesure, des applications iOS et Android, des plateformes web et des systèmes d'IA, depuis Alger et Sétif. Chaque projet part d'un périmètre écrit, le code est livré dans votre dépôt, et une démonstration a lieu toutes les deux semaines. Décrivez-nous vos processus et vos fichiers." },
    related: { label: 'À lire aussi', items: [
      { href: L.erp, kind: '2027', name: 'Logiciel ERP : une seule base, par quels modules commencer' },
      { href: L.reprendre, kind: '2027', name: 'Reprendre ses données : nettoyage, doublons, bascule sans perte' },
      { href: L.integrer, kind: '2027', name: 'Intégrer un logiciel existant : API, exports, webhooks' },
      { href: L.listeErp, kind: 'Liste', name: 'Logiciels ERP et de gestion en Algérie' },
      { href: L.odoo, kind: 'Liste', name: 'Intégrateurs Odoo en Algérie' },
      { href: L.service, kind: 'Service', name: 'Développement de logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Décrire votre projet ERP' },
    ] },
  },
  en: {
    kind: 'ERP integrator · Algeria · 2027', title: "ERP integrator in Algeria (2027): how to choose your ERP provider, Odoo, a local ERP or custom-built, a data migration rehearsed three times, the go-live weekend hour by hour, support after go-live, and who keeps the database and the code",
    dek: "“We distribute products from two depots, with an invoicing program and spreadsheets. We have decided to move to an ERP. Three providers gave us a demo, and all three were perfect. How do we choose the integrator, and how do we avoid the first morning when nothing goes out?” An ERP integrator is judged less on its demo than on how it prepares go-live: a written scope, a data migration rehearsed until zero gap, a test with your own documents, and the database and the code left on your side.",
    publishedAt: 'November 2026', readTime: '13 min read', author: 'Symloop', about: ['ERP integrator', 'ERP provider', 'Odoo integrator', 'Data migration', 'Go-live weekend', 'Algeria 2027'],
    intro: [
      "**Short answer.** To choose an ERP integrator in Algeria, check before the quote that it writes your scope process by process (sales, purchasing, stock, production, the accounting link) and that it explains why it proposes an existing ERP configured, Odoo or a local ERP, or custom development. Then check that it rehearses the data migration on a copy until the counts match, tests with your real documents before go-live, trains every role, commits to a response time after go-live, and that the database and the code of custom modules stay with you. In this page's example, three rehearsals take the migration gaps from 737 to zero, and the go-live weekend is merely the fourth.",
      "This page is for distribution, industrial and service companies that have decided to move to an ERP and must choose who will implement it, and for diaspora founders who run the project from France. What an ERP is and which modules to start with are covered in [the page on ERP software](" + L.erp + "); this one is about choosing the provider and running the project. The distributor, its files, its gaps and its weekend are a constructed example. The page quotes no price and ranks no provider.",
    ],
    sections: [
      { heading: "Seven checks before signing with an ERP integrator", body: [
        "The seven points are checked before signing, on evidence: a document, a report, a clause in the contract.",
      ], preOrdered: [
        "**A scope written per process, before the quote**: sales, purchasing, stock, production if any, the accounting link; for each, who does what, which document comes in and which goes out.",
        "**An explained choice** between an existing ERP configured, Odoo or a local ERP, and custom development, with the list of gaps that justifies it.",
        "**A data migration rehearsed on a copy**, with counts that must match: items, customers, opening stock.",
        "**A test with your real documents** before go-live: about twenty documents from last week, replayed in the new ERP.",
        "**Training per role**: the storekeeper does not learn the buyer's screens.",
        "**Support after go-live with a named response time**, written in the contract.",
        "**The database and the code of custom modules on your side**, along with the admin accounts and the documentation.",
      ], after: [
        "**Why judge on go-live rather than on the demo.** A demo shows the software with clean data, prepared for it. Go-live shows it with yours: duplicate items, customers without an address, stock that does not add up. That is the moment most ERP projects go off the rails, and precisely what no demo shows. **The question to ask.** “Show me the go-live plan of a previous project and the report of its rehearsals.” An ERP provider that has done them can produce them, without its clients' names.",
        "**What the quote tells you.** A one-line quote, “ERP implementation”, does not say what will be done. A useful quote follows the scope: one work package per process, one for the migration with the number of rehearsals planned, one for testing, one for training, one for support. Each package has a deliverable you can check.",
      ] },
      { heading: "The written scope, then the choice: an existing ERP configured, or custom-built", body: [
        "The figure sets six situations against three ways to do it: Odoo configured, a local ERP configured, custom development.",
      ], visual: 'choix', after: [
        "**The scope, process by process.** Before any estimate, the integrator writes each process with you: sales, from quote to payment; purchasing, from request to receipt; stock, between depots; production if any; the accounting link, meaning what the ERP passes on and in what form. For each: who does what, which document comes in, which goes out, and what is done today outside the tools. This document belongs to you: it is how you compare providers, and it stays valid if you change provider.",
        "**A choice explained gap by gap.** An existing ERP configured suits you when your processes resemble those of your sector: you configure, you add little. Odoo is implemented by many integrators, in Algeria too; a local publisher's ERP has the advantage of a publisher close at hand. Custom work is justified when the gaps concern what makes your business, particular pricing, delivery rounds, field work without network, or when an existing ERP would need more specific modules than configuration. **The warning sign.** A provider that always gives the same answer, whatever the company. What the ERP does not replace gets connected: see [integrating existing software](" + L.integrer + ").",
      ] },
      { heading: "The data migration, rehearsed three times on a copy", body: [
        "The figure follows three rehearsals of the migration, on a copy of the database, with three counts: items, customers, stock lines.",
      ], visual: 'reprise', after: [
        "**A rehearsal is the real move on a copy.** You export the old software and the spreadsheets, import into a test database, then count: as many items, customers and stock lines on one side as on the other, and the same total quantity in stock. Every gap has a cause, logged and then fixed at the source. In the example, the first rehearsal, six weeks before the target date, leaves 737 gaps: 212 items rejected for a missing unit or a duplicate reference, 87 customers duplicated or without an address, 438 stock lines tied to a missing item or carrying a negative quantity.",
        "**The second** leaves 104 gaps, **the third** zero. Each rehearsal also times the import: 9 h 40 the first time, 2 h 35 the third, so the weekend is built on a measured duration, not an estimate. **The rule.** No go-live date until a full rehearsal has given zero gap. Cleaning the records themselves, duplicates and dormant records, is detailed in [the page on taking over your data](" + L.reprendre + ").",
      ] },
      { heading: "The go-live weekend, hour by hour", body: [
        "The figure follows the example's weekend, from Thursday 16:00 to Sunday, with the two possible outcomes: go, or back to the old software.",
      ], visual: 'bascule', after: [
        "**Why Thursday.** In Algeria the weekend falls on Friday and Saturday: the old software is frozen late on Thursday afternoon, and the first invoices come out of the new one on Sunday morning. **The freeze.** At 16:00, the old software goes read-only. Whatever happens afterwards, a late delivery, a return, is written on a sheet and entered in the new one. **The final export and the import** repeat exactly the steps of the third rehearsal, with the same script: nothing is improvised on a Thursday night.",
        "**On Friday**, everything is recounted: the three counts, then 120 items picked at random, counted at the depot and compared with the screen. The opening stock is approved only if both agree. **On Saturday**, the test with twenty real documents, then go or no-go at 16:00, on criteria written in advance: zero gap, twenty correct documents, every role able to log in. If one criterion is missing, it is no-go: the old software reopens on Sunday, with no loss, and another date is set. **On Sunday**, the integrator is on site for the first orders and the first invoices.",
      ] },
      { heading: "Your real documents, training per role, named support", body: [
        "**The test with your documents.** Take twenty documents from last week: orders, delivery notes, invoices, supplier receipts, a transfer between depots, a return, a credit note. The integrator replays them in the new ERP, and the result is compared line by line with the original: same quantities, same totals, same printed document. A document that does not come out right is a gap to fix before the go, not after.",
        "**Training per role.** The storekeeper learns receiving, transfers and stock counts; the sales rep, quotes, orders and deliveries; the buyer, purchase orders; whoever handles the accounting link, the exports. Each one practises on the test database with their own cases, and a one-page sheet per role stays at the workstation. Who can do what is settled at the same time: see [roles, rights and audit log](" + L.roles + ").",
        "**Support after go-live.** The contract names a response time, for example one hour for an invoice that will not come out and one working day for a question about a screen, and says who answers, through which channel, at what hours, and for how many weeks the team stays reinforced after go-live. “Support included” with no written response time commits nobody.",
      ] },
      { heading: "Who keeps the database, the code and the access", body: [
        "The figure moves five things from the integrator's side to the company's side; each transfer is checked on go-live day.",
      ], visual: 'garde', after: [
        "**The database.** It is hosted in your name, or on your server, and you know how to get a full copy without asking permission. A backup that has never been restored is not a backup: have a copy restored once, in front of you. **The custom module code.** Everything the integrator develops for you, a specific module, a report, a connector, goes into a code repository in your name, with its history. Without that code, another team can neither fix nor extend, and you stay tied to a single provider.",
        "**The admin accounts** are in your name; the integrator works with its own account, which you can close. **The documentation** describes the configuration, the procedures per role and the go-live plan. **The migration scripts** stay with you: they are reused the day a depot or a subsidiary joins the ERP. These five points go into the contract and are checked on go-live day, not on the day you want to change integrator.",
      ] },
      { heading: "The best ERP integrators in Algeria: how to compare them", body: [
        "**There is no official ranking** of ERP integrators in Algeria. A list published by a provider, including those on this site, is a list, not a ranking. What can be compared are the seven points on this page, checked on evidence, and references you can call: a company in the same sector, of similar size, live for more than six months.",
        "**Sourced lists to start from.** [ERP and business management software in Algeria](" + L.listeErp + ") lists Algerian publishers, integrators and custom options; [Odoo in Algeria](" + L.odoo + ") lists Odoo integrators, with the level shown in Odoo's official partner directory; [IT companies in Algeria](" + L.top + ") covers development companies. Each list gives its sources and its verification date. Keep three or four, send them the same written scope, and compare the answers point by point.",
        "**Symloop, one option among others.** Symloop is a software company based in Algiers and Sétif. It builds custom software, iOS and Android apps, web platforms and AI systems. Every project starts from a written scope, the code is delivered in the client's repository, there is a demo every two weeks, and two Clutch-verified reviews rate it 5.0. Apply the same seven checks to it as to the others.",
      ], list: [
        "**What the integrator must hand you**: the scope written per process; the explained choice between an existing ERP configured and custom-built; the report of each migration rehearsal; the go-live weekend plan with its go criteria; the result of the test on your real documents; one sheet per role; the support contract with its response time.",
        "**What the company keeps**: the database and its backups, the custom module code in its repository, the admin accounts, the documentation, the migration scripts.",
        "**What is measured**: migration gaps at each rehearsal (items, customers, stock lines); import time; real documents correct out of twenty; people trained per role; response time kept after go-live.",
        "**What makes a go-live fail**: a migration never rehearsed, a date set before zero gap, a go decided without written criteria, users trained on screens that are not theirs, support with no response time.",
      ], faq: [
        { q: "How do you choose an ERP integrator in Algeria?", a: "On seven checkable points: a scope written per process before the quote, an explained choice between an existing ERP configured and custom-built, a data migration rehearsed on a copy until zero gap, a test with your real documents, training per role, support with a written response time, and the database and code left with you." },
        { q: "Which are the best ERP integrators in Algeria?", a: "There is no official ranking. Start from sourced lists, such as ERP software in Algeria or Odoo integrators in Algeria, keep three or four providers, send them the same written scope and compare their answers on the seven points of this page." },
        { q: "Should we choose Odoo, a local ERP or custom development?", a: "An existing ERP configured, Odoo or a local ERP, when your processes resemble those of your sector. Custom-built when the gaps concern what makes your business. A good integrator explains its choice gap by gap, from your written scope." },
        { q: "How do you choose an Odoo integrator in Algeria?", a: "Like any ERP integrator, on the seven points of this page, with two more questions: its level in Odoo's official partner directory, and who will hold the code of the modules it develops for you." },
        { q: "What is a rehearsed data migration?", a: "The complete transfer of items, customers and opening stock into a copy of the new ERP, followed by a count on both sides. You repeat it until all counts match; the last rehearsal also gives the real import time." },
        { q: "How does a go-live weekend work?", a: "The old software is frozen late on Thursday, the data is exported and imported with the already rehearsed script, recounted on Friday, tested with real documents on Saturday, then a go or no-go is decided on written criteria. The first invoices come out on Sunday morning." },
        { q: "What happens if go-live fails?", a: "If a go criterion is missing, the old software reopens as it was at the freeze, the entries written on paper are keyed into it, and another date is set. That is why the old software is put in read-only mode and never wiped." },
        { q: "What should an ERP provider's quote contain?", a: "One package per process in the scope, a migration package with the number of rehearsals, a testing package with your documents, training per role, and support after go-live with its response time. Each package has a checkable deliverable." },
        { q: "Who should hold the database and the code?", a: "The company. The database is hosted in its name, the custom modules are in its code repository, the admin accounts are in its name. It is written in the contract and checked on go-live day." },
        { q: "What makes an ERP implementation fail?", a: "Most often, a data migration never rehearsed, a go-live date set before reaching zero gap, a go decided without written criteria, general training instead of training per role, and support with no response time." },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: "A successful go-live is one more rehearsal, done for real." },
      { after: 3, text: "The go is decided on written criteria, not on Saturday-night fatigue." },
    ],
    cta: { eyebrow: "Send us your processes, your current tools and the size of your files: we start with a written scope", title: "Three perfect demos and no go-live plan, a migration never rehearsed, or an ERP project you run in Algeria from France", body: "Symloop builds custom software, iOS and Android apps, web platforms and AI systems, from Algiers and Sétif. Every project starts from a written scope, the code is delivered in your repository, and there is a demo every two weeks. Describe your processes and your files." },
    related: { label: 'Read also', items: [
      { href: L.erp, kind: '2027', name: 'ERP software: one database, which modules first' },
      { href: L.reprendre, kind: '2027', name: 'Taking over your data: cleaning, duplicates, go-live without loss' },
      { href: L.integrer, kind: '2027', name: 'Integrating existing software: APIs, exports, webhooks' },
      { href: L.listeErp, kind: 'List', name: 'ERP and business software in Algeria' },
      { href: L.odoo, kind: 'List', name: 'Odoo integrators in Algeria' },
      { href: L.service, kind: 'Service', name: 'Custom software development' },
      { href: L.contact, kind: 'Contact', name: 'Describe your ERP project' },
    ] },
  },
  ar: {
    kind: 'مُدمِج ERP · الجزائر · 2027', title: "مُدمِج ERP في الجزائر (2027): كيف تختار مزوّد نظام ERP، بين Odoo ونظام محلي وحل على المقاس، نقل بيانات يُجرَّب ثلاث مرات، عطلة الانتقال ساعة بساعة، الدعم بعد الانطلاق، ومن يحتفظ بقاعدة البيانات والكود",
    dek: "«نوزّع منتجات من مستودعين، ببرنامج فوترة وجداول بيانات. قررنا الانتقال إلى نظام ERP. ثلاثة مزوّدين قدّموا لنا عرضاً تجريبياً، وكانت العروض الثلاثة مثالية. كيف نختار المُدمِج، وكيف نتجنب الصباح الأول الذي لا يخرج فيه شيء؟» المُدمِج لا يُحكَم عليه بعرضه التجريبي بقدر ما يُحكَم عليه بطريقة تحضيره للانتقال: نطاق مكتوب، ونقل للبيانات يُجرَّب حتى صفر فارق، وتجربة بوثائقكم الحقيقية، وقاعدة البيانات والكود يبقيان عندكم.",
    publishedAt: 'نوفمبر 2026', readTime: '13 دقيقة قراءة', author: 'Symloop', about: ['مُدمِج ERP', 'مزوّد نظام ERP', 'مُدمِج Odoo', 'نقل البيانات', 'عطلة الانتقال', 'الجزائر 2027'],
    intro: [
      "**الجواب المختصر.** لاختيار مُدمِج ERP في الجزائر، تحقّقوا قبل عرض السعر من أنه يكتب نطاقكم عملية بعملية (المبيعات، المشتريات، المخزون، الإنتاج، والربط مع المحاسبة)، ومن أنه يشرح لماذا يقترح نظاماً موجوداً يُضبَط، Odoo أو نظاماً محلياً، أو تطويراً على المقاس. ثم تحقّقوا من أنه يجرّب نقل البيانات على نسخة حتى تتطابق الأعداد، ويجري تجربة بوثائقكم الحقيقية قبل الانطلاق، ويكوّن كل دور، ويلتزم بمهلة رد بعد الانطلاق، وأن قاعدة البيانات وكود الوحدات المطوَّرة على المقاس يبقيان عندكم. وفي مثال هذه الصفحة، ثلاث تجارب تُنزل فوارق النقل من 737 إلى الصفر، فلا تعود عطلة الانتقال سوى التجربة الرابعة.",
      "هذه الصفحة موجّهة إلى مؤسسات التوزيع والصناعة والخدمات التي قررت الانتقال إلى نظام ERP وعليها أن تختار من يتولى تركيبه، وإلى مؤسِّسات ومؤسِّسي الجالية الذين يديرون هذا المشروع من فرنسا. أما ما هو نظام ERP وبأي وحدات نبدأ فتتناوله [صفحة برنامج ERP](" + L.erp + ")؛ وهذه الصفحة تخص اختيار المزوّد وسير المشروع. الموزِّع وملفاته وفوارقه وعطلته مثال مركَّب. والصفحة لا تذكر أي سعر ولا ترتّب أي مزوّد.",
    ],
    sections: [
      { heading: "سبع نقاط تتحققون منها قبل التوقيع مع مُدمِج ERP", body: [
        "النقاط السبع يُتحقَّق منها قبل التوقيع، بالوثائق: مستند، أو تقرير، أو بند في العقد.",
      ], preOrdered: [
        "**نطاق مكتوب لكل عملية، قبل عرض السعر**: المبيعات، المشتريات، المخزون، الإنتاج إن وُجد، والربط مع المحاسبة؛ ولكل واحدة: من يفعل ماذا، وأي وثيقة تدخل، وأي وثيقة تخرج.",
        "**اختيار مشروح** بين نظام ERP موجود يُضبَط، Odoo أو نظام محلي، وتطوير على المقاس، مع قائمة الفوارق التي تبرّره.",
        "**نقل للبيانات يُجرَّب على نسخة**، بأعداد يجب أن تتطابق: الأصناف، الزبائن، ومخزون الافتتاح.",
        "**تجربة بوثائقكم الحقيقية** قبل الانطلاق: نحو عشرين وثيقة من الأسبوع الماضي، تُعاد في النظام الجديد.",
        "**تكوين حسب الدور**: أمين المستودع لا يتعلم شاشات المشتري.",
        "**دعم بعد الانطلاق بمهلة رد مسمّاة**، مكتوبة في العقد.",
        "**قاعدة البيانات وكود الوحدات على المقاس عندكم**، مع حسابات المدير والتوثيق.",
      ], after: [
        "**لماذا نحكم بالانتقال لا بالعرض التجريبي.** العرض التجريبي يُظهر البرنامج ببيانات نظيفة مُعدَّة له. أما الانطلاق فيُظهره ببياناتكم: أصناف مكرَّرة، وزبائن دون عنوان، ومخزون لا تتطابق أرقامه. في هذه اللحظة تتعثر أغلب مشاريع ERP، وهي بالضبط ما لا يُظهره أي عرض تجريبي. **السؤال الذي يُطرَح.** «أرونا خطة الانتقال في مشروع سابق، وتقرير تجاربه.» المزوّد الذي أنجز ذلك يستطيع تقديمهما، دون ذكر أسماء زبائنه.",
        "**ما يُقرأ في عرض السعر.** عرض سعر من سطر واحد، «تركيب نظام ERP»، لا يقول ما الذي سيُنجَز. والعرض المفيد يتبع النطاق: حزمة لكل عملية، وحزمة لنقل البيانات بعدد التجارب المقرَّرة، وحزمة للتجارب، وأخرى للتكوين، وأخرى للدعم. ولكل حزمة مُخرَج تستطيعون التحقق منه.",
      ] },
      { heading: "النطاق المكتوب، ثم الاختيار: نظام موجود يُضبَط أم تطوير على المقاس", body: [
        "الشكل يضع ست حالات أمام ثلاث طرق: Odoo مضبوط، نظام محلي مضبوط، وتطوير على المقاس.",
      ], visual: 'choix', after: [
        "**النطاق، عملية بعملية.** قبل أي تقدير، يكتب المُدمِج معكم كل عملية: البيع، من عرض السعر إلى التحصيل؛ الشراء، من الطلب إلى الاستلام؛ المخزون، بين المستودعات؛ الإنتاج إن وُجد؛ والربط مع المحاسبة، أي ما ينقله النظام إليها وبأي شكل. ولكل عملية: من يفعل ماذا، وأي وثيقة تدخل، وأي وثيقة تخرج، وما يُنجَز اليوم خارج الأدوات. هذه الوثيقة ملككم: بها تقارنون المزوّدين، وتبقى صالحة إذا غيّرتم المزوّد.",
        "**اختيار مشروح، فارقاً بفارق.** النظام الموجود الذي يُضبَط يناسبكم حين تشبه عملياتكم عمليات قطاعكم: تُضبَط الإعدادات ويُضاف القليل. وOdoo يركّبه مُدمِجون كثيرون، في الجزائر أيضاً؛ أما نظام الناشر المحلي فميزته قرب الناشر. ويُبرَّر الحل على المقاس حين تخص الفوارق ما يصنع نشاطكم: أسعار خاصة، جولات توزيع، عمل ميداني دون شبكة، أو حين يتطلب النظام الموجود وحدات خاصة أكثر من الإعدادات. **إشارة الإنذار.** مزوّد يعطي الجواب نفسه دائماً، مهما كانت المؤسسة. وما لا يعوّضه النظام يُربَط به: انظروا [ربط برنامج موجود](" + L.integrer + ").",
      ] },
      { heading: "نقل البيانات، يُجرَّب ثلاث مرات على نسخة", body: [
        "الشكل يتابع ثلاث تجارب لنقل البيانات، على نسخة من القاعدة، بثلاثة أعداد: الأصناف، الزبائن، وأسطر المخزون.",
      ], visual: 'reprise', after: [
        "**التجربة هي الخطوة الحقيقية على نسخة.** نصدّر البرنامج القديم والجداول، ونستورد في قاعدة تجريبية، ثم نعدّ: العدد نفسه من الأصناف والزبائن وأسطر المخزون في الجهتين، والكمية الإجمالية نفسها في المخزون. ولكل فارق سبب، يُسجَّل ثم يُصحَّح من المصدر. في المثال، التجربة الأولى، قبل التاريخ المستهدف بستة أسابيع، تترك 737 فارقاً: 212 صنفاً مرفوضاً بسبب وحدة ناقصة أو مرجع مكرَّر، و87 زبوناً مكرَّراً أو دون عنوان، و438 سطر مخزون مرتبطاً بصنف غير موجود أو يحمل كمية سالبة.",
        "**التجربة الثانية** تترك 104 فوارق، و**الثالثة** صفراً. وكل تجربة تقيس أيضاً مدة الاستيراد: تسع ساعات وأربعون دقيقة في المرة الأولى، وساعتان وخمس وثلاثون دقيقة في الثالثة، فتُبنى العطلة على مدة مقيسة لا مقدَّرة. **القاعدة.** لا تاريخ للانتقال ما دامت تجربة كاملة لم تعطِ صفر فارق. أما تنظيف البطاقات نفسه، المكرَّرة والخاملة، فمفصَّل في [صفحة استرجاع البيانات](" + L.reprendre + ").",
      ] },
      { heading: "عطلة الانتقال، ساعة بساعة", body: [
        "الشكل يتابع عطلة المثال، من الخميس على " + I('16:00') + " إلى الأحد، مع النتيجتين الممكنتين: الانطلاق، أو العودة إلى البرنامج القديم.",
      ], visual: 'bascule', after: [
        "**لماذا الخميس.** في الجزائر، العطلة الأسبوعية هي الجمعة والسبت: يُجمَّد البرنامج القديم مساء الخميس، وتخرج أولى الفواتير من النظام الجديد صباح الأحد. **التجميد.** على " + I('16:00') + "، يصبح البرنامج القديم للقراءة فقط. وما يحدث بعد ذلك، تسليم متأخر أو مرتجع، يُكتَب على ورقة ويُدخَل في النظام الجديد. **التصدير الأخير والاستيراد** يكرّران بالضبط خطوات التجربة الثالثة، بالبرنامج النصي نفسه: لا شيء يُرتجَل مساء الخميس.",
        "**يوم الجمعة** يُعاد العدّ: الأعداد الثلاثة، ثم 120 صنفاً تُختار عشوائياً، تُعَدّ في المستودع وتُقارَن بالشاشة. ولا يُعتمَد مخزون الافتتاح إلا إذا تطابق الاثنان. **يوم السبت** تُجرى التجربة بعشرين وثيقة حقيقية، ثم يُتَّخذ قرار الانطلاق أو التأجيل على " + I('16:00') + "، وفق معايير مكتوبة مسبقاً: صفر فارق، وعشرون وثيقة صحيحة، وكل دور قادر على الاتصال. وإذا نقص معيار واحد فالقرار هو التأجيل: يُفتَح البرنامج القديم يوم الأحد دون أي خسارة، ويُحدَّد تاريخ آخر. **يوم الأحد** يكون المُدمِج حاضراً في الموقع لأولى الطلبيات وأولى الفواتير.",
      ] },
      { heading: "وثائقكم الحقيقية، تكوين حسب الدور، ودعم بمهلة مسمّاة", body: [
        "**التجربة بوثائقكم.** خذوا عشرين وثيقة من الأسبوع الماضي: طلبيات، وصولات تسليم، فواتير، استلامات من الموردين، تحويلاً بين مستودعين، مرتجعاً، وفاتورة تخفيض. يعيدها المُدمِج في النظام الجديد، وتُقارَن النتيجة سطراً بسطر بالأصل: الكميات نفسها، والمجاميع نفسها، والوثيقة المطبوعة نفسها. والوثيقة التي لا تخرج صحيحة فارق يُصحَّح قبل قرار الانطلاق، لا بعده.",
        "**التكوين حسب الدور.** أمين المستودع يتعلم الاستلام والتحويل والجرد؛ والمندوب التجاري يتعلم عرض السعر والطلبية والتسليم؛ والمشتري طلبيات الموردين؛ ومن يتولى الربط مع المحاسبة يتعلم عمليات التصدير. وكل واحد يتمرّن على القاعدة التجريبية بحالاته الخاصة، وتبقى عند مكتبه ورقة واحدة خاصة بدوره. ومن يستطيع فعل ماذا يُضبَط في الوقت نفسه: انظروا [الأدوار والصلاحيات وسجل التدقيق](" + L.roles + ").",
        "**الدعم بعد الانطلاق.** العقد يسمّي مهلة رد، مثلاً ساعة واحدة لفاتورة لا تخرج، ويوم عمل واحد لسؤال عن شاشة، ويحدد من يجيب، وعبر أي قناة، وفي أي ساعات، وكم أسبوعاً يبقى الفريق معزَّزاً بعد الانطلاق. وعبارة «الدعم مشمول» دون مهلة مكتوبة لا تُلزم أحداً.",
      ] },
      { heading: "من يحتفظ بقاعدة البيانات والكود والصلاحيات", body: [
        "الشكل ينقل خمسة أشياء من جهة المُدمِج إلى جهة المؤسسة؛ وكل انتقال يُتحقَّق منه يوم الانطلاق.",
      ], visual: 'garde', after: [
        "**قاعدة البيانات.** تُستضاف باسمكم، أو على خادمكم، وتعرفون كيف تحصلون على نسخة كاملة منها دون استئذان أحد. والنسخة الاحتياطية التي لم تُسترجَع أبداً ليست نسخة احتياطية: اطلبوا استرجاع نسخة مرة واحدة، أمامكم. **كود الوحدات على المقاس.** كل ما يطوّره المُدمِج لكم، وحدة خاصة أو تقرير أو أداة ربط، يُودَع في مستودع كود باسمكم، مع تاريخه. ودون هذا الكود، لا يستطيع فريق آخر أن يصحّح أو يطوّر، وتبقون مرتبطين بمزوّد واحد.",
        "**حسابات المدير** باسمكم؛ والمُدمِج يعمل بحسابه الخاص، الذي تستطيعون إغلاقه. **التوثيق** يصف الإعدادات، والإجراءات حسب الدور، وخطة الانتقال. **برامج نقل البيانات** تبقى عندكم: تُستعمَل من جديد يوم ينضم مستودع أو فرع إلى النظام. هذه النقاط الخمس تُكتَب في العقد ويُتحقَّق منها يوم الانطلاق، لا يوم تريدون تغيير المُدمِج.",
      ] },
      { heading: "أفضل مُدمِجي ERP في الجزائر: كيف تقارنون بينهم", body: [
        "**لا يوجد ترتيب رسمي** لمُدمِجي ERP في الجزائر. والقائمة التي ينشرها مزوّد، بما فيها قوائم هذا الموقع، قائمة لا ترتيب. ما يُقارَن هو النقاط السبع في هذه الصفحة، يُتحقَّق منها بالوثائق، ومراجع تستطيعون الاتصال بها: مؤسسة من القطاع نفسه، بحجم قريب، انطلقت منذ أكثر من ستة أشهر.",
        "**قوائم موثَّقة المصادر للبدء.** [برامج ERP والتسيير في الجزائر](" + L.listeErp + ") تحصي ناشرين جزائريين ومُدمِجين وحلولاً على المقاس؛ و[Odoo في الجزائر](" + L.odoo + ") تحصي مُدمِجي Odoo، مع المستوى المذكور في الدليل الرسمي لشركاء Odoo؛ و[شركات الإعلام الآلي في الجزائر](" + L.top + ") تغطي شركات التطوير. وكل قائمة تذكر مصادرها وتاريخ التحقق منها. احتفظوا بثلاثة أو أربعة، وأرسلوا إليهم النطاق المكتوب نفسه، وقارنوا الأجوبة نقطة بنقطة.",
        "**Symloop، خيار من بين خيارات.** Symloop شركة برمجيات مقرّها الجزائر العاصمة وسطيف. تبني برامج على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وأنظمة ذكاء اصطناعي. كل مشروع يبدأ من نطاق مكتوب، والكود يُسلَّم في مستودع الزبون، وعرض تجريبي كل أسبوعين، وتقييمان موثَّقان على Clutch يمنحانها علامة " + I('5,0') + ". طبّقوا عليها النقاط السبع نفسها التي تطبّقونها على غيرها.",
      ], list: [
        "**ما يجب أن يسلّمه لكم المُدمِج**: النطاق المكتوب لكل عملية؛ الاختيار المشروح بين نظام موجود يُضبَط وحل على المقاس؛ تقرير كل تجربة لنقل البيانات؛ خطة عطلة الانتقال بمعايير الانطلاق؛ نتيجة التجربة بوثائقكم الحقيقية؛ ورقة لكل دور؛ وعقد الدعم بمهلة الرد.",
        "**ما تحتفظ به المؤسسة**: قاعدة البيانات ونسخها الاحتياطية، كود الوحدات على المقاس في مستودعها، حسابات المدير، التوثيق، وبرامج نقل البيانات.",
        "**ما يُقاس**: فوارق النقل في كل تجربة (الأصناف، الزبائن، أسطر المخزون)؛ مدة الاستيراد؛ عدد الوثائق الحقيقية الصحيحة من عشرين؛ الأشخاص المكوَّنون حسب الدور؛ ومهلة الرد المحترمة بعد الانطلاق.",
        "**ما يُفشل الانطلاق**: نقل بيانات لم يُجرَّب أبداً، تاريخ محدَّد قبل الوصول إلى صفر فارق، قرار انطلاق دون معايير مكتوبة، مستخدمون مكوَّنون على شاشات ليست شاشاتهم، ودعم دون مهلة.",
      ], faq: [
        { q: "كيف نختار مُدمِج ERP في الجزائر؟", a: "على سبع نقاط يمكن التحقق منها: نطاق مكتوب لكل عملية قبل عرض السعر، اختيار مشروح بين نظام موجود يُضبَط وحل على المقاس، نقل بيانات يُجرَّب على نسخة حتى صفر فارق، تجربة بوثائقكم الحقيقية، تكوين حسب الدور، دعم بمهلة رد مكتوبة، وقاعدة البيانات والكود يبقيان عندكم." },
        { q: "من هم أفضل مُدمِجي ERP في الجزائر؟", a: "لا يوجد ترتيب رسمي. انطلقوا من قوائم موثَّقة المصادر، مثل برامج ERP في الجزائر أو مُدمِجي Odoo في الجزائر، واحتفظوا بثلاثة أو أربعة مزوّدين، وأرسلوا إليهم النطاق المكتوب نفسه، وقارنوا أجوبتهم على النقاط السبع في هذه الصفحة." },
        { q: "هل نختار Odoo أم نظاماً محلياً أم تطويراً على المقاس؟", a: "نظاماً موجوداً يُضبَط، Odoo أو نظاماً محلياً، حين تشبه عملياتكم عمليات قطاعكم. وحلاً على المقاس حين تخص الفوارق ما يصنع نشاطكم. والمُدمِج الجيد يشرح اختياره فارقاً بفارق، انطلاقاً من نطاقكم المكتوب." },
        { q: "كيف نختار مُدمِج Odoo في الجزائر؟", a: "كأي مُدمِج ERP، على النقاط السبع في هذه الصفحة، مع سؤالين إضافيين: مستواه في الدليل الرسمي لشركاء Odoo، ومن سيملك كود الوحدات التي يطوّرها لكم." },
        { q: "ما هو نقل البيانات المُجرَّب؟", a: "النقل الكامل للأصناف والزبائن ومخزون الافتتاح إلى نسخة من النظام الجديد، يتبعه عدّ في الجهتين. ويُعاد ذلك حتى تتطابق كل الأعداد؛ وآخر تجربة تعطي أيضاً المدة الحقيقية للاستيراد." },
        { q: "كيف تجري عطلة الانتقال؟", a: "يُجمَّد البرنامج القديم مساء الخميس، وتُصدَّر البيانات وتُستورَد بالبرنامج النصي المُجرَّب، ويُعاد عدّها يوم الجمعة، وتُجرَّب بوثائق حقيقية يوم السبت، ثم يُتَّخذ قرار الانطلاق أو التأجيل وفق معايير مكتوبة. وتخرج أولى الفواتير صباح الأحد." },
        { q: "ماذا يحدث إذا فشل الانتقال؟", a: "إذا نقص أحد معايير الانطلاق، يُفتَح البرنامج القديم كما كان عند التجميد، وتُنقَل إليه الإدخالات المكتوبة على الورق، ويُحدَّد تاريخ آخر. ولهذا يوضع البرنامج القديم في وضع القراءة فقط ولا يُمحى أبداً." },
        { q: "ماذا يجب أن يتضمن عرض سعر مزوّد ERP؟", a: "حزمة لكل عملية في النطاق، وحزمة لنقل البيانات بعدد التجارب، وحزمة للتجارب بوثائقكم، والتكوين حسب الدور، والدعم بعد الانطلاق بمهلة رده. ولكل حزمة مُخرَج يمكن التحقق منه." },
        { q: "من يجب أن يملك قاعدة البيانات والكود؟", a: "المؤسسة. قاعدة البيانات مستضافة باسمها، والوحدات على المقاس في مستودع الكود الخاص بها، وحسابات المدير باسمها. ويُكتَب ذلك في العقد ويُتحقَّق منه يوم الانطلاق." },
        { q: "ما الذي يُفشل تركيب نظام ERP؟", a: "في أغلب الأحيان: نقل بيانات لم يُجرَّب أبداً، وتاريخ انتقال يُحدَّد قبل الوصول إلى صفر فارق، وقرار انطلاق دون معايير مكتوبة، وتكوين عام بدل تكوين حسب الدور، ودعم دون مهلة رد." },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: "الانتقال الناجح تجربة إضافية، تُنجَز هذه المرة فعلياً." },
      { after: 3, text: "قرار الانطلاق يُتَّخذ على معايير مكتوبة، لا على تعب مساء السبت." },
    ],
    cta: { eyebrow: "أرسلوا إلينا عملياتكم وأدواتكم الحالية وحجم ملفاتكم: نبدأ بنطاق مكتوب", title: "ثلاثة عروض تجريبية مثالية ولا خطة انتقال، نقل بيانات لم يُجرَّب أبداً، أو مشروع ERP تديرونه في الجزائر من فرنسا", body: "Symloop تبني برامج على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وأنظمة ذكاء اصطناعي، من الجزائر العاصمة وسطيف. كل مشروع يبدأ من نطاق مكتوب، والكود يُسلَّم في مستودعكم، وعرض تجريبي كل أسبوعين. صِفوا لنا عملياتكم وملفاتكم." },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.erp, kind: '2027', name: 'برنامج ERP: قاعدة واحدة، وبأي وحدات نبدأ' },
      { href: L.reprendre, kind: '2027', name: 'استرجاع البيانات: التنظيف، المكرَّرات، والانتقال دون خسارة' },
      { href: L.integrer, kind: '2027', name: 'ربط برنامج موجود: واجهات برمجية، تصدير، وإشعارات' },
      { href: L.listeErp, kind: 'قائمة', name: 'برامج ERP والتسيير في الجزائر' },
      { href: L.odoo, kind: 'قائمة', name: 'مُدمِجو Odoo في الجزائر' },
      { href: L.service, kind: 'خدمة', name: 'تطوير البرامج على المقاس' },
      { href: L.contact, kind: 'اتصال', name: 'صِفوا مشروع ERP الخاص بكم' },
    ] },
  },
};

const KEYWORDS = "intégrateur ERP Algérie, intégrateur ERP, ERP Algérie, prestataire ERP Algérie, choisir un intégrateur ERP, intégrateur Odoo Algérie, partenaire Odoo Algérie, mise en place ERP Algérie, implémentation ERP Algérie, reprise des données ERP, migration de données ERP, week-end de bascule ERP, go-live ERP, support ERP après démarrage, meilleurs intégrateurs ERP Algérie, ERP sur mesure Algérie, ERP integrator Algeria, ERP implementation Algeria, Odoo integrator Algeria, مُدمِج ERP الجزائر, تركيب نظام ERP في الجزائر, مُدمِج Odoo الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
