import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout.mjs';

const SLUG = 'agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout';
// Short figure keys: the figure folder path is already 247 characters on Windows, and longer keys overflow MAX_PATH when rendering.
const FIGURES = ['q50', 'map', 'cpr', 'pts'];
const DATE = '2026-11-29';
const I = (x) => '⁦' + x + '⁩';

const L = {
  ai: '/services/ai/',
  top: '/top-entreprises-ia-algerie/',
  liste: '/entreprises-ia-algerie/',
  contact: '/contact/',
  mesurer: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  deployer: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  agent: '/blog/agent-ia-back-office-erp-algerie-2027-outils-lecture-ecriture-plafonds-approbation-idempotence-journal-ce-que-l-agent-a-le-droit-de-faire/',
  societe: '/blog/quelle-societe-choisir-algerie-2027-application-avec-ia-cinq-preuves-a-exiger-avant-de-signer-ou-verifier-les-notres/',
};

const CONTENT = {
  fr: {
    kind: 'Agence IA · Algérie · 2027', title: "Agence IA en Algérie (2027) : trois propositions pour le même assistant, toutes convaincantes en démonstration, impossibles à départager sur le papier ; choisir une entreprise d'intelligence artificielle avec un essai payant sur vos données, cinquante vraies questions, où vont les données, le coût par requête, le « je ne sais pas » et qui possède quoi",
    dek: "« Nous voulons un assistant qui réponde aux questions de nos clients à partir de nos documents : délais, garanties, retours, compatibilités. Trois sociétés d'IA nous ont fait une proposition. Les trois démonstrations étaient impressionnantes, les trois documents promettent la même chose, et nous ne savons pas laquelle choisir. Que faut-il vérifier ? » On ne départage pas trois propositions d'IA en les lisant : on les fait répondre aux mêmes cinquante questions, sur vos documents, et on compte les erreurs avant de signer.",
    publishedAt: 'Novembre 2026', readTime: '13 min de lecture', author: 'Symloop', about: ['Agence IA', 'Entreprise d’intelligence artificielle', 'Essai sur vos données', 'Jeu d’évaluation', 'Coût par requête', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Pour choisir une agence IA en Algérie, testez chaque proposition sur vos propres données plutôt que sur sa démonstration : un essai payant, le même extrait de vos documents pour tous, et une cinquantaine de vraies questions écrites avec vos équipes, dont le taux de réponses fausses est mesuré avant la mise en service. Demandez ensuite par écrit où tournent les données et le modèle et qui peut les voir, le coût par requête estimé à votre volume, ce que le système répond quand il ne sait pas, quelles actions passent par une validation humaine, et à qui appartiennent les instructions (les prompts), le jeu d'évaluation et le code. Dans l'exemple de cette page, les trois propositions donnent 30 %, 18 % et 4 % de réponses fausses sur les mêmes cinquante questions.",
      "Cette page s'adresse aux dirigeants et aux responsables qui ont reçu deux ou trois propositions d'une entreprise d'intelligence artificielle, d'une société IA à Alger ou ailleurs, ou d'une équipe de développement IA sur mesure en Algérie, et aux fondatrices et fondateurs de la diaspora qui achètent un projet d'IA pour une équipe ici. L'entreprise, les trois propositions et leurs résultats sont un exemple construit. La page ne traite d'aucune règle juridique et ne cite aucun prix : les coûts sont donnés en unités relatives.",
    ],
    sections: [
      { heading: "Trois propositions, cinquante questions : l'essai qui les départage", body: [
        "La figure pose les cinquante mêmes questions aux trois propositions, dans l'ordre, et colore chaque réponse.",
      ], visual: 'q50', after: [
        "**L'exemple.** Un distributeur de pièces détachées veut un assistant pour son service client. Les questions portent sur les délais de livraison, la garantie, les retours et la compatibilité des pièces ; les réponses sont dans environ trois cents pages de conditions, de procédures et de fiches techniques. **Trois propositions.** A : une démonstration sur des documents d'exemple, branchée sur l'API publique d'un éditeur de modèles. B : une plateforme d'assistant prête à l'emploi, configurée par l'agence. C : un développement sur mesure, avec un essai payant de deux semaines. Sur le papier, les trois promettent des réponses justes, en arabe et en français, « sans hallucination ».",
        "**Le résultat.** L'entreprise a donné aux trois le même extrait de documents et a gardé les questions pour elle. A répond juste à 31 questions et faux à 15 ; B, juste à 36 et faux à 9 ; C, juste à 41 et faux à 2. **Le chiffre qui compte.** Six questions n'ont pas de réponse dans les documents. A et B en inventent quatre chacune, avec la même assurance que les bonnes réponses ; C répond « je ne sais pas » aux six. Le seuil était écrit avant l'essai : moins de 5 % de réponses fausses et aucune réponse inventée. Une seule proposition le passe, et ce n'était pas la démonstration la plus brillante.",
      ] },
      { heading: "Monter l'essai : vos documents, vos questions, le même jeu pour tous", body: [
        "L'essai tient en deux à trois semaines et en six règles. Il se paie : une agence qui travaille deux semaines sur vos données le fait sérieusement, et ce que vous payez vous appartient, y compris le jeu de questions.",
      ], preOrdered: [
        "**Le même extrait de documents pour tous.** Une partie réelle de ce que l'assistant devra lire, avec ses défauts : anciennes versions, scans, tableaux. Un extrait trié à la main pour l'essai donne un résultat qui ne se reproduira pas.",
        "**Cinquante questions réelles.** Tirées des messages et des appels des deux derniers mois, écrites avec le service client, telles que les clients les posent : en arabe, en français, en darija, avec leurs fautes. Pour chacune, la réponse attendue et la page où elle se trouve.",
        "**Des questions sans réponse.** Cinq à dix questions dont la réponse n'est écrite nulle part. Ce sont elles qui montrent si le système invente.",
        "**Les questions restent chez vous.** Les agences reçoivent les documents, pas les questions : un système réglé sur les questions de l'essai réussit l'essai, pas le travail.",
        "**Trois cases, pas une note.** Chaque réponse est juste, fausse, ou « je ne sais pas ». La personne qui note est celle qui répond aux clients aujourd'hui, pas l'agence.",
        "**Le seuil avant les résultats.** Par exemple : moins de 5 % de réponses fausses, aucune réponse inventée sur les questions sans réponse. Fixé après, le seuil se règle sur la proposition qu'on préfère.",
      ], after: [
        "**Le jeu ne s'arrête pas à l'essai.** Les cinquante questions deviennent le jeu d'évaluation du projet retenu : on les complète, on les rejoue à chaque changement d'instructions, de documents ou de modèle, et la mise en service attend que le seuil tienne. La méthode détaillée est dans [mesurer qu'une IA marche avant la production](" + L.mesurer + ") ; la construction d'un assistant qui répond avec vos documents, dans [le chatbot d'entreprise](" + L.chatbot + ").",
      ] },
      { heading: "Où vont vos données : le chemin d'une question", body: [
        "La figure suit une question du client jusqu'au journal, en six étapes, et montre trois façons de les héberger.",
      ], visual: 'map', after: [
        "**Trois réponses possibles.** Tout sur vos serveurs : un modèle ouvert tourne chez vous, rien ne sort, mais il faut une machine et quelqu'un pour l'exploiter. Le modèle chez un hébergeur en Europe : la question et les passages retrouvés partent, sous un contrat à votre nom. L'API publique d'un éditeur : la question et les passages partent chez lui, selon ses conditions. **Ce qui part vraiment.** Une proposition qui envoie le document entier avec chaque question n'envoie pas la même chose qu'une proposition qui n'envoie que trois passages : demandez laquelle des deux vous lisez.",
        "**À demander par écrit.** Le schéma de la figure rempli pour votre cas ; le nom du modèle et l'endroit où il tourne ; qui, chez l'agence et chez ses fournisseurs, peut lire les questions et les journaux ; combien de temps ils sont gardés ; ce qui change si vous passez d'une option à l'autre. Une proposition qui ne sait pas répondre ne sait pas encore ce qu'elle construit. Le choix d'un modèle et d'une machine pour vos serveurs est traité dans [déployer un modèle IA sur ses serveurs](" + L.deployer + ").",
      ] },
      { heading: "Le coût par mois : demander le coût par requête, à votre volume", body: [
        "La figure fait monter le volume de 1 000 à 50 000 requêtes par mois et lit le coût de chaque requête, en unités relatives, pour trois façons de faire tourner le même assistant.",
      ], visual: 'cpr', after: [
        "**Ce qui fait le coût.** Un modèle se paie au texte qu'il lit et qu'il écrit. Envoyer le document entier avec chaque question coûte, dans l'exemple, 10 unités par requête ; n'envoyer que les passages utiles, en gardant en cache le début commun de chaque requête, 3 unités. Un modèle sur vos serveurs coûte surtout une partie fixe, 40 000 unités par mois dans l'exemple : 40,5 unités par requête à 1 000 requêtes, 1,3 à 50 000. **Le point de bascule.** Dans l'exemple, au-delà d'environ 16 000 requêtes par mois, vos serveurs coûtent le moins. Votre propre point de bascule est un calcul, pas une opinion.",
        "**À demander avant de signer.** Une estimation du coût par requête et par document à votre volume de départ et à trois fois ce volume ; trois lignes séparées, le développement, l'hébergement et le coût à l'usage ; et, après la mise en service, le coût par requête lu chaque semaine. Un forfait « tout compris » sans volume écrit repousse le coût de l'usage dans une négociation future. **Ce qui fait baisser le coût sans baisser la qualité.** Moins de texte envoyé, un cache, un modèle plus petit là où la note tient : chaque réglage se vérifie en rejouant le jeu d'évaluation.",
      ] },
      { heading: "Quand il ne sait pas, et ce qu'il n'a pas le droit de faire seul", body: [
        "**Le « je ne sais pas ».** Demandez à voir ce que le système répond quand rien n'est écrit, avant de voir ce qu'il répond quand tout va bien. La réponse attendue : il le dit, en une phrase, et transmet la question à une personne avec le contexte, c'est-à-dire la question, les passages trouvés et l'historique de la conversation. On mesure ensuite la part des questions passées à une personne et le délai de reprise. Dans l'exemple, C répond « je ne sais pas » sept fois sur cinquante : six fois à raison, une fois à tort. Ces six questions sont la liste des pages à écrire.",
        "**Les actions.** Un assistant qui répond ne fait que parler. Dès qu'il peut créer un retour, modifier une commande ou annoncer un geste commercial, chaque action passe par une validation humaine : l'assistant prépare, une personne valide, le journal garde les deux. Demandez la liste écrite de ce que le système peut lire, de ce qu'il peut écrire, et de ce qui attend une validation. La construction de ces limites est détaillée dans [l'agent IA dans le back-office](" + L.agent + ").",
      ] },
      { heading: "Qui possède quoi à la fin : instructions, jeu d'évaluation, code", body: [
        "**Trois choses à nommer dans le contrat.** Les instructions (les prompts), qui disent au modèle comment répondre et ce qu'il ne doit jamais faire ; le jeu d'évaluation, vos cinquante questions et celles qui s'y ajoutent ; le code qui relie l'application, la recherche dans vos documents et le modèle. Les trois doivent être dans votre dépôt, à votre nom, avec les clés des éditeurs et les comptes d'hébergement.",
        "**Pourquoi c'est décisif.** Les modèles changent de nom et de prix tous les six mois. Si les instructions vivent dans le compte de l'agence ou dans la console d'une plateforme, changer de modèle, d'hébergement ou de prestataire veut dire tout refaire. Si elles sont chez vous avec le jeu d'évaluation, on change de modèle, on rejoue les questions et on compare. **La question à poser.** « Si nous arrêtons dans un an, que gardons-nous, et sous quelle forme ? »",
      ] },
      { heading: "Les meilleures entreprises d'IA en Algérie", body: [
        "**Il n'existe pas de classement officiel** des entreprises d'intelligence artificielle en Algérie. Les listes publiées, y compris les nôtres, disent quelles sociétés remplissent des critères vérifiables, pas laquelle est la meilleure pour votre besoin. Notre [Top des entreprises d'IA en Algérie 2027](" + L.top + ") retient des sociétés sur quatre critères publiés : leur propre site avec une adresse en Algérie, une offre d'IA concrète décrite sur ce site, une activité depuis 2025 et une source extérieure nommée qui les cite ; il ne les classe pas entre elles. La [liste complète des entreprises d'IA en Algérie](" + L.liste + ") en recense davantage.",
        "**La meilleure entreprise d'IA pour vous** est celle qui passe votre seuil sur vos questions, sait dire où vont vos données, chiffre le coût par requête à votre volume et vous laisse le code. Une liste sert à choisir qui inviter à l'essai ; l'essai sert à choisir. **Symloop est l'une des options.** Société de logiciel à Alger et à Sétif, elle construit des agents IA et des assistants qui répondent avec les documents de l'entreprise en citant la source, en arabe, en français et en darija, avec des modèles ouverts sur vos serveurs ou des éditeurs hébergés en Europe. Chaque projet part d'un périmètre écrit ; soixante cas réels sont écrits avec votre responsable avant le code et rejoués à chaque changement ; une démonstration a lieu toutes les deux semaines ; le code est livré dans votre dépôt. Deux avis vérifiés par Clutch, notés 5,0. Soumettez-la au même essai que les autres.",
      ] },
      { heading: "Avant de signer : sept points, proposition par proposition", body: [
        "La figure reprend les sept points de cette page pour les trois propositions de l'exemple, telles qu'elles étaient écrites avant l'essai.",
      ], visual: 'pts', after: [
        "**Lire la grille.** Aucune case ne suffit seule : une proposition qui héberge tout chez vous mais ne mesure aucune erreur ne vaut pas mieux qu'une autre. Les cinq dernières lignes se vérifient sur un document ; les deux premières, seulement sur vos questions. **Prêt à l'emploi ou sur mesure.** Une plateforme d'assistant convient quand les documents sont peu nombreux et déjà rangés, et que les questions restent simples ; le développement IA sur mesure se justifie quand il faut plusieurs sources, l'arabe, le français et la darija, des documents qui restent chez vous, ou des actions dans vos logiciels. Les preuves à demander sur la société elle-même, produits livrés et avis vérifiés, sont détaillées dans [quelle société choisir pour une application avec IA](" + L.societe + ").",
      ], list: [
        "**L'essai** : « Acceptez-vous un essai payant de deux à trois semaines sur nos documents, avec nos questions, que vous ne verrez pas à l'avance ? »",
        "**L'erreur** : « Quel taux de réponses fausses mesurez-vous sur nos questions, et quel seuil proposez-vous avant la mise en service ? »",
        "**Les données** : « Où tournent le modèle et la recherche, qu'est-ce qui sort de l'entreprise avec chaque question, et qui peut le lire ? »",
        "**Le coût** : « Quel est le coût par requête et par document à notre volume, et à trois fois ce volume, séparé du développement et de l'hébergement ? »",
        "**Le doute** : « Que répond le système quand la réponse n'est pas écrite, et à qui passe la question ? »",
        "**Les actions** : « Quelles actions le système peut-il faire, et lesquelles attendent une validation humaine ? »",
        "**La propriété** : « Les instructions, le jeu d'évaluation, le code et les clés sont-ils dans notre dépôt, à notre nom ? »",
      ], faq: [
        { q: "Comment choisir une agence IA en Algérie ?", a: "En testant chaque proposition sur vos propres données : le même extrait de documents, une cinquantaine de vraies questions écrites avec vos équipes, un seuil de réponses fausses fixé avant l'essai. Puis en demandant par écrit où vont les données, le coût par requête, ce que le système dit quand il ne sait pas, quelles actions sont validées par un humain, et à qui appartiennent les instructions, le jeu d'évaluation et le code." },
        { q: "Quelle est la meilleure entreprise d'intelligence artificielle en Algérie ?", a: "Il n'existe pas de classement officiel. Des listes publiées retiennent les sociétés sur des critères vérifiables, comme notre Top des entreprises d'IA en Algérie 2027, sans les classer entre elles. La meilleure pour vous est celle qui passe votre seuil sur vos questions." },
        { q: "Pourquoi payer l'essai ?", a: "Parce qu'un essai gratuit se fait le plus souvent sur des documents d'exemple et en quelques jours. Payé, il engage l'agence à travailler sur vos vrais documents, et le jeu de questions et les résultats vous appartiennent, quelle que soit la proposition retenue." },
        { q: "Combien de questions faut-il pour comparer deux propositions ?", a: "Une cinquantaine suffit à voir un écart net, comme entre 15 et 2 réponses fausses dans l'exemple. Pour départager deux propositions séparées de deux ou trois réponses, il en faut davantage ; le jeu grandit ensuite jusqu'à la mise en service." },
        { q: "Quel taux d'erreur accepter avant la mise en service ?", a: "Celui que vous écrivez avant l'essai, selon ce que coûte une réponse fausse chez vous. Dans l'exemple : moins de 5 % de réponses fausses et aucune réponse inventée sur les questions sans réponse écrite." },
        { q: "Nos données sortent-elles de l'entreprise ?", a: "Cela dépend de la construction : rien ne sort si le modèle tourne sur vos serveurs ; la question et les passages retrouvés partent s'il tourne chez un hébergeur en Europe ou chez un éditeur. Demandez le schéma écrit pour votre cas, et qui peut lire les questions et les journaux." },
        { q: "Comment estimer à l'avance le coût d'un assistant IA ?", a: "En demandant le coût par requête et par document à votre volume de départ et à trois fois ce volume, séparé du développement et de l'hébergement. Le coût dépend surtout de la quantité de texte envoyée au modèle à chaque question." },
        { q: "Que doit faire l'assistant quand il ne sait pas ?", a: "Le dire en une phrase et transmettre la question à une personne, avec la conversation et les passages trouvés. Les questions restées sans réponse indiquent les pages à écrire." },
        { q: "À qui appartiennent les prompts, le jeu d'évaluation et le code ?", a: "À vous, si le contrat le dit et s'ils sont livrés dans votre dépôt, avec les clés et les comptes à votre nom. Sinon, changer de modèle ou de prestataire veut dire tout refaire." },
        { q: "Une démonstration suffit-elle pour choisir ?", a: "Non. Une démonstration montre les questions que l'agence a choisies, sur des documents qu'elle connaît. Dans l'exemple, la démonstration la plus convaincante donnait 30 % de réponses fausses sur les questions de l'entreprise." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "On ne départage pas trois propositions d'IA en les lisant : on leur pose les mêmes questions." },
      { after: 3, text: "Votre point de bascule est un calcul, pas une opinion." },
    ],
    cta: { eyebrow: "Envoyez-nous votre besoin et un extrait de vos documents : nous proposons l'essai, et vous gardez les questions", title: "Trois propositions qui se ressemblent, des démonstrations sur des documents d'exemple, aucun taux d'erreur, un coût d'usage non chiffré, ou un projet d'IA que vous pilotez en Algérie depuis la France", body: "Symloop construit des assistants et des agents IA sur vos documents et vos outils : jeu d'évaluation écrit avec vous avant le code, données sur vos serveurs ou en Europe, coût par requête lu chaque semaine, code dans votre dépôt. Décrivez-nous vos documents, vos questions et votre volume." },
    related: { label: 'À lire aussi', items: [
      { href: L.ai, kind: 'Service', name: 'Ce que Symloop construit en IA' },
      { href: L.top, kind: 'Liste', name: 'Top entreprises d’IA en Algérie 2027' },
      { href: L.liste, kind: 'Liste', name: 'Entreprises d’IA en Algérie : la liste complète' },
      { href: L.mesurer, kind: '2027', name: 'Mesurer qu’une IA marche avant la production' },
      { href: L.deployer, kind: '2027', name: 'Déployer un modèle IA sur ses serveurs' },
      { href: L.chatbot, kind: '2027', name: 'Chatbot d’entreprise sur vos documents' },
      { href: L.societe, kind: '2027', name: 'Quelle société choisir pour une application avec IA' },
      { href: L.contact, kind: 'Contact', name: 'Proposer un essai sur vos données' },
    ] },
  },
  en: {
    kind: 'AI agency · Algeria · 2027', title: "AI agency in Algeria (2027): three proposals for the same assistant, all convincing in the demo, impossible to tell apart on paper; choosing an artificial intelligence company with a paid trial on your data, fifty real questions, where the data goes, the cost per request, the “I don't know” and who owns what",
    dek: "“We want an assistant that answers our customers' questions from our documents: lead times, warranties, returns, compatibility. Three AI companies sent us a proposal. All three demos were impressive, all three documents promise the same thing, and we do not know which one to choose. What should we check?” Three AI proposals are not told apart by reading them: you have them answer the same fifty questions, on your documents, and you count the errors before signing.",
    publishedAt: 'November 2026', readTime: '13 min read', author: 'Symloop', about: ['AI agency', 'Artificial intelligence company', 'Trial on your data', 'Evaluation set', 'Cost per request', 'Algeria 2027'],
    intro: [
      "**Short answer.** To choose an AI agency in Algeria, test each proposal on your own data rather than on its demo: a paid trial, the same extract of your documents for everyone, and about fifty real questions written with your teams, with the rate of wrong answers measured before go-live. Then ask in writing where the data and the model run and who can see them, the cost per request estimated at your volume, what the system answers when it does not know, which actions go through human approval, and who owns the instructions (the prompts), the evaluation set and the code. In this page's example, the three proposals give 30%, 18% and 4% wrong answers on the same fifty questions.",
      "This page is for managers and executives who have received two or three proposals from an artificial intelligence company, an AI firm in Algiers or elsewhere, or a custom AI development team in Algeria, and for diaspora founders buying an AI project for a team here. The company, the three proposals and their results are a constructed example. The page covers no legal rule and quotes no price: costs are given in relative units.",
    ],
    sections: [
      { heading: "Three proposals, fifty questions: the trial that settles it", body: [
        "The figure asks the same fifty questions to the three proposals, in order, and colours each answer.",
      ], visual: 'q50', after: [
        "**The example.** A spare-parts distributor wants an assistant for its customer service. The questions are about delivery times, warranty, returns and part compatibility; the answers sit in about three hundred pages of terms, procedures and technical sheets. **Three proposals.** A: a demo on sample documents, connected to a model vendor's public API. B: a ready-made assistant platform, configured by the agency. C: custom development, with a two-week paid trial. On paper, all three promise right answers, in Arabic and French, “with no hallucination”.",
        "**The result.** The company gave all three the same extract of documents and kept the questions to itself. A answers 31 questions right and 15 wrong; B, 36 right and 9 wrong; C, 41 right and 2 wrong. **The number that matters.** Six questions have no answer in the documents. A and B invent four each, with the same confidence as the right answers; C answers “I don't know” to all six. The threshold was written before the trial: under 5% wrong answers and no invented answer. Only one proposal passes it, and it was not the most brilliant demo.",
      ] },
      { heading: "Setting up the trial: your documents, your questions, the same set for everyone", body: [
        "The trial takes two to three weeks and six rules. It is paid: an agency that works two weeks on your data does it seriously, and what you pay for belongs to you, the question set included.",
      ], preOrdered: [
        "**The same extract of documents for everyone.** A real part of what the assistant will have to read, with its flaws: old versions, scans, tables. An extract hand-sorted for the trial gives a result that will not happen again.",
        "**Fifty real questions.** Taken from the last two months of messages and calls, written with customer service, the way customers ask them: in Arabic, in French, in darija, with their typos. For each one, the expected answer and the page where it sits.",
        "**Questions with no answer.** Five to ten questions whose answer is written nowhere. They are the ones that show whether the system invents.",
        "**The questions stay with you.** The agencies receive the documents, not the questions: a system tuned on the trial questions passes the trial, not the job.",
        "**Three boxes, not a score.** Each answer is right, wrong, or “I don't know”. The person who marks it is the one who answers customers today, not the agency.",
        "**The threshold before the results.** For instance: under 5% wrong answers, no invented answer on the questions with no answer. Set afterwards, the threshold bends to the proposal you prefer.",
      ], after: [
        "**The set does not stop at the trial.** The fifty questions become the evaluation set of the chosen project: they are extended, replayed at every change of instructions, documents or model, and go-live waits until the threshold holds. The detailed method is in [measuring that an AI works before production](" + L.mesurer + "); how an assistant that answers from your documents is built, in [the company chatbot](" + L.chatbot + ").",
      ] },
      { heading: "Where your data goes: the path of one question", body: [
        "The figure follows a question from the customer to the log, in six steps, and shows three ways to host them.",
      ], visual: 'map', after: [
        "**Three possible answers.** All on your servers: an open model runs on your premises, nothing leaves, but you need a machine and someone to run it. The model at a host in Europe: the question and the retrieved passages leave, under a contract in your name. A vendor's public API: the question and the passages go to the vendor, under its terms. **What really leaves.** A proposal that sends the whole document with every question does not send the same thing as one that sends three passages: ask which of the two you are reading.",
        "**To ask in writing.** The figure's diagram filled in for your case; the name of the model and where it runs; who, at the agency and at its suppliers, can read the questions and the logs; how long they are kept; what changes if you move from one option to another. A proposal that cannot answer does not yet know what it is building. Choosing a model and a machine for your servers is covered in [deploying an AI model on your own servers](" + L.deployer + ").",
      ] },
      { heading: "The cost per month: ask for the cost per request, at your volume", body: [
        "The figure raises the volume from 1,000 to 50,000 requests a month and reads the cost of each request, in relative units, for three ways to run the same assistant.",
      ], visual: 'cpr', after: [
        "**What makes the cost.** A model is paid for the text it reads and writes. Sending the whole document with every question costs, in the example, 10 units per request; sending only the useful passages, with the common start of each request kept in a cache, 3 units. A model on your servers costs mostly a fixed part, 40,000 units a month in the example: 40.5 units per request at 1,000 requests, 1.3 at 50,000. **The tipping point.** In the example, above about 16,000 requests a month, your servers cost the least. Your own tipping point is a calculation, not an opinion.",
        "**To ask before signing.** An estimate of the cost per request and per document at your starting volume and at three times that volume; three separate lines, development, hosting and usage cost; and, after go-live, the cost per request read every week. An “all-inclusive” flat fee with no written volume pushes the usage cost into a future negotiation. **What lowers the cost without lowering quality.** Less text sent, a cache, a smaller model where the score holds: each adjustment is checked by replaying the evaluation set.",
      ] },
      { heading: "When it does not know, and what it may not do alone", body: [
        "**The “I don't know”.** Ask to see what the system answers when nothing is written, before you see what it answers when all goes well. The expected answer: it says so, in one sentence, and hands the question to a person with the context, that is the question, the passages found and the conversation history. Then you measure the share of questions handed to a person and the time to pick them up. In the example, C answers “I don't know” seven times out of fifty: six times rightly, once wrongly. Those six questions are the list of pages to write.",
        "**Actions.** An assistant that answers only talks. As soon as it can create a return, change an order or announce a commercial gesture, every action goes through human approval: the assistant prepares, a person approves, the log keeps both. Ask for the written list of what the system can read, what it can write, and what waits for approval. How these limits are built is detailed in [the AI agent in the back office](" + L.agent + ").",
      ] },
      { heading: "Who owns what at the end: instructions, evaluation set, code", body: [
        "**Three things to name in the contract.** The instructions (the prompts), which tell the model how to answer and what it must never do; the evaluation set, your fifty questions and those added to it; the code linking the application, the retrieval in your documents and the model. All three must be in your repository, in your name, with the vendors' keys and the hosting accounts.",
        "**Why it is decisive.** Models change name and price every six months. If the instructions live in the agency's account or in a platform's console, changing model, hosting or vendor means redoing everything. If they sit with you alongside the evaluation set, you change model, replay the questions and compare. **The question to ask.** “If we stop in a year, what do we keep, and in what form?”",
      ] },
      { heading: "The best AI companies in Algeria", body: [
        "**There is no official ranking** of artificial intelligence companies in Algeria. Published lists, ours included, say which companies meet verifiable criteria, not which one is best for your need. Our [Top AI companies in Algeria 2027](" + L.top + ") keeps companies on four published criteria: their own site with an address in Algeria, a concrete AI offer described on that site, activity since 2025 and a named outside source that mentions them; it does not rank them against each other. The [full list of AI companies in Algeria](" + L.liste + ") covers more.",
        "**The best AI company for you** is the one that passes your threshold on your questions, can say where your data goes, puts a number on the cost per request at your volume and leaves you the code. A list helps choose whom to invite to the trial; the trial is how you choose. **Symloop is one of the options.** A software company in Algiers and Sétif, it builds AI agents and assistants that answer from the company's documents and quote the source, in Arabic, French and darija, with open models on your servers or vendors hosted in Europe. Every project starts from a written scope; sixty real cases are written with your manager before the code and replayed at every change; there is a demo every two weeks; the code is delivered in your repository. Two Clutch-verified reviews, rated 5.0. Put it through the same trial as the others.",
      ] },
      { heading: "Before signing: seven points, proposal by proposal", body: [
        "The figure takes the seven points of this page for the three proposals of the example, as they were written before the trial.",
      ], visual: 'pts', after: [
        "**Reading the grid.** No single box is enough: a proposal that hosts everything on your premises but measures no error is no better than another. The last five rows can be checked on a document; the first two, only on your questions. **Ready-made or custom.** An assistant platform suits a small number of documents already in order and simple questions; custom AI development is justified with several sources, Arabic, French and darija, documents that stay with you, or actions in your software. The proof to ask about the company itself, delivered products and verified reviews, is detailed in [which company to choose for an app with AI](" + L.societe + ").",
      ], list: [
        "**The trial**: “Do you accept a two-to-three-week paid trial on our documents, with our questions, which you will not see in advance?”",
        "**The error**: “What rate of wrong answers do you measure on our questions, and what threshold do you propose before go-live?”",
        "**The data**: “Where do the model and the retrieval run, what leaves the company with each question, and who can read it?”",
        "**The cost**: “What is the cost per request and per document at our volume, and at three times that volume, apart from development and hosting?”",
        "**The doubt**: “What does the system answer when the answer is not written, and to whom does the question go?”",
        "**The actions**: “Which actions can the system take, and which ones wait for human approval?”",
        "**Ownership**: “Are the instructions, the evaluation set, the code and the keys in our repository, in our name?”",
      ], faq: [
        { q: "How do you choose an AI agency in Algeria?", a: "By testing each proposal on your own data: the same extract of documents, about fifty real questions written with your teams, a wrong-answer threshold set before the trial. Then by asking in writing where the data goes, the cost per request, what the system says when it does not know, which actions are approved by a person, and who owns the instructions, the evaluation set and the code." },
        { q: "What is the best artificial intelligence company in Algeria?", a: "There is no official ranking. Published lists keep companies on verifiable criteria, like our Top AI companies in Algeria 2027, without ranking them against each other. The best one for you is the one that passes your threshold on your questions." },
        { q: "Why pay for the trial?", a: "Because a free trial is most often run on sample documents in a few days. Paid, it commits the agency to working on your real documents, and the question set and the results belong to you, whichever proposal you choose." },
        { q: "How many questions do you need to compare two proposals?", a: "About fifty is enough to see a clear gap, like 15 against 2 wrong answers in the example. To separate two proposals two or three answers apart, you need more; the set then grows until go-live." },
        { q: "What error rate should you accept before go-live?", a: "The one you write down before the trial, depending on what a wrong answer costs you. In the example: under 5% wrong answers and no invented answer on the questions with no written answer." },
        { q: "Does our data leave the company?", a: "It depends on how it is built: nothing leaves if the model runs on your servers; the question and the retrieved passages leave if it runs at a host in Europe or at a vendor. Ask for the written diagram for your case, and who can read the questions and the logs." },
        { q: "How do you estimate the cost of an AI assistant in advance?", a: "By asking for the cost per request and per document at your starting volume and at three times that volume, apart from development and hosting. The cost depends mostly on the amount of text sent to the model with each question." },
        { q: "What should the assistant do when it does not know?", a: "Say so in one sentence and hand the question to a person, with the conversation and the passages found. The questions left unanswered show the pages to write." },
        { q: "Who owns the prompts, the evaluation set and the code?", a: "You do, if the contract says so and they are delivered in your repository, with the keys and accounts in your name. Otherwise, changing model or vendor means redoing everything." },
        { q: "Is a demo enough to choose?", a: "No. A demo shows the questions the agency chose, on documents it knows. In the example, the most convincing demo gave 30% wrong answers on the company's questions." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "Three AI proposals are not told apart by reading them: you ask them the same questions." },
      { after: 3, text: "Your tipping point is a calculation, not an opinion." },
    ],
    cta: { eyebrow: "Send us your need and an extract of your documents: we propose the trial, and you keep the questions", title: "Three proposals that look alike, demos on sample documents, no error rate, a usage cost with no number, or an AI project you run in Algeria from France", body: "Symloop builds AI assistants and agents on your documents and your tools: an evaluation set written with you before the code, data on your servers or in Europe, cost per request read every week, code in your repository. Describe your documents, your questions and your volume." },
    related: { label: 'Read also', items: [
      { href: L.ai, kind: 'Service', name: 'What Symloop builds in AI' },
      { href: L.top, kind: 'List', name: 'Top AI companies in Algeria 2027' },
      { href: L.liste, kind: 'List', name: 'AI companies in Algeria: the full list' },
      { href: L.mesurer, kind: '2027', name: 'Measuring that an AI works before production' },
      { href: L.deployer, kind: '2027', name: 'Deploying an AI model on your own servers' },
      { href: L.chatbot, kind: '2027', name: 'A company chatbot on your documents' },
      { href: L.societe, kind: '2027', name: 'Which company to choose for an app with AI' },
      { href: L.contact, kind: 'Contact', name: 'Propose a trial on your data' },
    ] },
  },
  ar: {
    kind: 'وكالة ذكاء اصطناعي · الجزائر · 2027', title: "وكالة ذكاء اصطناعي في الجزائر (2027): ثلاثة عروض للمساعد نفسه، كلها مقنعة في العرض التوضيحي، ولا يمكن التمييز بينها على الورق؛ اختيار شركة ذكاء اصطناعي بتجربة مدفوعة على بياناتكم، خمسين سؤالاً حقيقياً، إلى أين تذهب البيانات، تكلفة الطلب الواحد، «لا أعرف»، ومن يملك ماذا",
    dek: "«نريد مساعداً يجيب عن أسئلة زبائننا انطلاقاً من وثائقنا: آجال التسليم، الضمان، الإرجاع، والتوافق. قدّمت لنا ثلاث شركات ذكاء اصطناعي عروضها. كانت العروض التوضيحية الثلاثة مبهرة، والوثائق الثلاث تعد بالشيء نفسه، ولا نعرف أيها نختار. ماذا يجب أن نتحقق منه؟» لا يُفصَل بين ثلاثة عروض ذكاء اصطناعي بقراءتها: نجعلها تجيب عن الأسئلة الخمسين نفسها، على وثائقكم، ونعدّ الأخطاء قبل التوقيع.",
    publishedAt: 'نوفمبر 2026', readTime: '13 دقيقة قراءة', author: 'Symloop', about: ['وكالة ذكاء اصطناعي', 'شركة ذكاء اصطناعي', 'تجربة على بياناتكم', 'مجموعة التقييم', 'تكلفة الطلب الواحد', 'الجزائر 2027'],
    intro: [
      "**الجواب المختصر.** لاختيار وكالة ذكاء اصطناعي في الجزائر، جرّبوا كل عرض على بياناتكم أنتم لا على عرضه التوضيحي: تجربة مدفوعة، والمقتطف نفسه من وثائقكم للجميع، ونحو خمسين سؤالاً حقيقياً تُكتب مع فرقكم، وتُقاس نسبة الأجوبة الخاطئة قبل التشغيل. ثم اطلبوا كتابةً: أين تعمل البيانات والنموذج ومن يستطيع رؤيتها، وتكلفة الطلب الواحد مقدَّرة عند حجمكم، وما يجيب به النظام حين لا يعرف، وأي الأفعال تمر بموافقة بشرية، ولمن تعود التعليمات (" + I('prompts') + ") ومجموعة أسئلة التقييم والكود. وفي مثال هذه الصفحة، تعطي العروض الثلاثة " + I('30 %') + " و" + I('18 %') + " و" + I('4 %') + " من الأجوبة الخاطئة على الأسئلة الخمسين نفسها.",
      "هذه الصفحة موجّهة إلى المسيّرين والمسؤولين الذين تلقّوا عرضين أو ثلاثة من شركة ذكاء اصطناعي، في العاصمة أو في غيرها، أو من فريق تطوير ذكاء اصطناعي على المقاس في الجزائر، وإلى مؤسِّسات ومؤسِّسي الجالية الذين يشترون مشروع ذكاء اصطناعي لفريق هنا. المؤسسة والعروض الثلاثة ونتائجها مثال مركَّب. والصفحة لا تتناول أي قاعدة قانونية ولا تذكر أي سعر: التكاليف معطاة بوحدات نسبية.",
    ],
    sections: [
      { heading: "ثلاثة عروض، خمسون سؤالاً: التجربة التي تفصل بينها", body: [
        "الشكل يطرح الأسئلة الخمسين نفسها على العروض الثلاثة، بالترتيب، ويلوّن كل جواب.",
      ], visual: 'q50', after: [
        "**المثال.** موزّع قطع غيار يريد مساعداً لخدمة الزبائن. الأسئلة تخص آجال التسليم، الضمان، الإرجاع، وتوافق القطع؛ والأجوبة موجودة في نحو ثلاثمئة صفحة من الشروط والإجراءات والبطاقات التقنية. **ثلاثة عروض.** العرض أ: عرض توضيحي على وثائق نموذجية، موصول بواجهة برمجية عامة لدى مزوّد نماذج. العرض ب: منصة مساعد جاهزة للاستعمال تضبطها الوكالة. العرض ج: تطوير على المقاس، مع تجربة مدفوعة لمدة أسبوعين. وعلى الورق، تعد العروض الثلاثة بأجوبة صحيحة، بالعربية والفرنسية، «دون هلوسة».",
        "**النتيجة.** أعطت المؤسسة العروض الثلاثة المقتطف نفسه من الوثائق واحتفظت بالأسئلة لنفسها. العرض أ يجيب إجابة صحيحة عن 31 سؤالاً وخاطئة عن 15؛ والعرض ب صحيحة عن 36 وخاطئة عن 9؛ والعرض ج صحيحة عن 41 وخاطئة عن سؤالين. **الرقم المهم.** ستة أسئلة لا جواب لها في الوثائق. يختلق العرضان أ وب أربعة أجوبة لكل منهما، بالثقة نفسها التي يقدّمان بها الأجوبة الصحيحة؛ ويجيب العرض ج «لا أعرف» عن الستة. وكانت العتبة مكتوبة قبل التجربة: أقل من " + I('5 %') + " من الأجوبة الخاطئة، ولا جواب مختلَق. عرض واحد فقط يتجاوزها، ولم يكن صاحب العرض التوضيحي الأكثر بريقاً.",
      ] },
      { heading: "تنظيم التجربة: وثائقكم، أسئلتكم، والمجموعة نفسها للجميع", body: [
        "تستغرق التجربة أسبوعين إلى ثلاثة، وتقوم على ست قواعد. وهي مدفوعة: الوكالة التي تعمل أسبوعين على بياناتكم تعمل بجدية، وما تدفعون ثمنه يعود إليكم، بما في ذلك مجموعة الأسئلة.",
      ], preOrdered: [
        "**المقتطف نفسه من الوثائق للجميع.** جزء حقيقي مما سيقرؤه المساعد، بعيوبه: نسخ قديمة، وثائق ممسوحة، جداول. والمقتطف المفروز باليد من أجل التجربة يعطي نتيجة لن تتكرر.",
        "**خمسون سؤالاً حقيقياً.** مأخوذة من رسائل ومكالمات الشهرين الأخيرين، مكتوبة مع خدمة الزبائن، كما يطرحها الزبائن: بالعربية، بالفرنسية، بالدارجة، وبأخطائها. ولكل سؤال، الجواب المنتظر والصفحة التي يوجد فيها.",
        "**أسئلة بلا جواب.** من خمسة إلى عشرة أسئلة لا جواب مكتوباً لها في أي مكان. هي التي تُظهر هل يختلق النظام أم لا.",
        "**الأسئلة تبقى عندكم.** تتلقى الوكالات الوثائق، لا الأسئلة: النظام المضبوط على أسئلة التجربة ينجح في التجربة، لا في العمل.",
        "**ثلاث خانات، لا علامة.** كل جواب إما صحيح، أو خاطئ، أو «لا أعرف». ومن يصحّح هو الشخص الذي يجيب الزبائن اليوم، لا الوكالة.",
        "**العتبة قبل النتائج.** مثلاً: أقل من " + I('5 %') + " من الأجوبة الخاطئة، ولا جواب مختلَق على الأسئلة التي لا جواب لها. وإذا حُددت بعد النتائج، فإنها تُضبط على العرض المفضَّل.",
      ], after: [
        "**المجموعة لا تتوقف عند التجربة.** تصبح الأسئلة الخمسون مجموعة التقييم للمشروع المختار: تُكمَّل، وتُعاد عند كل تغيير في التعليمات أو الوثائق أو النموذج، والتشغيل ينتظر أن تصمد العتبة. الطريقة المفصّلة في [قياس نجاح الذكاء الاصطناعي قبل الإنتاج](" + L.mesurer + ")؛ وبناء مساعد يجيب بوثائقكم في [شات بوت المؤسسة](" + L.chatbot + ").",
      ] },
      { heading: "إلى أين تذهب بياناتكم: مسار سؤال واحد", body: [
        "الشكل يتابع سؤالاً من الزبون إلى السجل، في ست مراحل، ويبيّن ثلاث طرق لاستضافتها.",
      ], visual: 'map', after: [
        "**ثلاثة أجوبة ممكنة.** كل شيء على خوادمكم: نموذج مفتوح يعمل لديكم، لا شيء يخرج، لكن يلزم جهاز وشخص يشغّله. النموذج لدى مستضيف في أوروبا: السؤال والمقاطع المسترجَعة تخرج، بعقد باسمكم. واجهة برمجية عامة لدى مزوّد: السؤال والمقاطع تذهب إليه، حسب شروطه. **ما يخرج فعلاً.** العرض الذي يرسل الوثيقة كاملة مع كل سؤال لا يرسل الشيء نفسه الذي يرسله عرض يكتفي بثلاثة مقاطع: اسألوا أيهما تقرؤون.",
        "**ما يُطلب كتابةً.** مخطط الشكل مملوءاً لحالتكم؛ اسم النموذج ومكان عمله؛ من يستطيع، لدى الوكالة ولدى مزوّديها، قراءة الأسئلة والسجلات؛ كم من الوقت تُحفظ؛ وما الذي يتغير إذا انتقلتم من خيار إلى آخر. والعرض الذي لا يعرف الجواب لا يعرف بعد ما الذي يبنيه. واختيار نموذج وجهاز لخوادمكم يتناوله [نشر نموذج ذكاء اصطناعي على خوادمكم](" + L.deployer + ").",
      ] },
      { heading: "التكلفة في الشهر: اطلبوا تكلفة الطلب الواحد عند حجمكم", body: [
        "الشكل يرفع الحجم من " + I('1 000') + " إلى " + I('50 000') + " طلب في الشهر، ويقرأ تكلفة كل طلب بوحدات نسبية، لثلاث طرق لتشغيل المساعد نفسه.",
      ], visual: 'cpr', after: [
        "**ما يصنع التكلفة.** يُدفع ثمن النموذج حسب النص الذي يقرؤه ويكتبه. إرسال الوثيقة كاملة مع كل سؤال يكلّف في المثال 10 وحدات للطلب؛ وإرسال المقاطع المفيدة وحدها، مع حفظ البداية المشتركة لكل طلب في ذاكرة مؤقتة، 3 وحدات. أما النموذج على خوادمكم فيكلّف أساساً جزءاً ثابتاً، " + I('40 000') + " وحدة في الشهر في المثال: " + I('40,5') + " وحدة للطلب عند " + I('1 000') + " طلب، و" + I('1,3') + " عند " + I('50 000') + ". **نقطة التحول.** في المثال، فوق نحو " + I('16 000') + " طلب في الشهر، تكون خوادمكم الأقل تكلفة. ونقطة التحول الخاصة بكم حساب، لا رأي.",
        "**ما يُطلب قبل التوقيع.** تقدير لتكلفة الطلب الواحد والوثيقة الواحدة عند حجمكم الأولي وعند ثلاثة أضعافه؛ وثلاثة أسطر منفصلة: التطوير، الاستضافة، وتكلفة الاستعمال؛ وبعد التشغيل، تكلفة الطلب الواحد تُقرأ كل أسبوع. والمبلغ الجزافي «الشامل» دون حجم مكتوب يؤجّل تكلفة الاستعمال إلى تفاوض لاحق. **ما يخفض التكلفة دون أن يخفض الجودة.** نص أقل يُرسَل، ذاكرة مؤقتة، ونموذج أصغر حيث تصمد النتيجة: كل ضبط يُتحقَّق منه بإعادة مجموعة التقييم.",
      ] },
      { heading: "حين لا يعرف، وما لا يحق له فعله وحده", body: [
        "**«لا أعرف».** اطلبوا أن تروا ما يجيب به النظام حين لا يوجد شيء مكتوب، قبل أن تروا ما يجيب به حين يسير كل شيء على ما يرام. الجواب المنتظر: يقول ذلك في جملة واحدة، ويحيل السؤال إلى شخص مع السياق، أي السؤال والمقاطع التي وُجدت وتاريخ المحادثة. ثم تُقاس نسبة الأسئلة المحالة إلى شخص ومدة استلامها. في المثال، يجيب العرض ج «لا أعرف» سبع مرات من خمسين: ست مرات عن حق، ومرة عن خطأ. وهذه الأسئلة الستة هي قائمة الصفحات التي يجب أن تُكتب.",
        "**الأفعال.** المساعد الذي يجيب لا يفعل سوى الكلام. وحين يصبح قادراً على إنشاء إرجاع، أو تعديل طلبية، أو إعلان بادرة تجارية، يمر كل فعل بموافقة بشرية: المساعد يحضّر، والشخص يوافق، والسجل يحفظ الاثنين. اطلبوا القائمة المكتوبة لما يستطيع النظام قراءته، وما يستطيع كتابته، وما ينتظر موافقة. وبناء هذه الحدود مفصّل في [وكيل الذكاء الاصطناعي في المكتب الخلفي](" + L.agent + ").",
      ] },
      { heading: "من يملك ماذا في النهاية: التعليمات، مجموعة التقييم، الكود", body: [
        "**ثلاثة أشياء تُسمّى في العقد.** التعليمات (" + I('prompts') + ")، التي تقول للنموذج كيف يجيب وما الذي لا يفعله أبداً؛ ومجموعة التقييم، أي أسئلتكم الخمسون وما يُضاف إليها؛ والكود الذي يربط التطبيق والبحث في وثائقكم والنموذج. والثلاثة يجب أن تكون في مستودعكم، باسمكم، مع مفاتيح المزوّدين وحسابات الاستضافة.",
        "**لماذا هذا حاسم.** تتغير أسماء النماذج وأسعارها كل ستة أشهر. فإذا كانت التعليمات في حساب الوكالة أو في لوحة منصة، فتغيير النموذج أو الاستضافة أو مقدّم الخدمة يعني إعادة كل شيء. وإذا كانت عندكم مع مجموعة التقييم، فإنكم تغيّرون النموذج، وتعيدون الأسئلة، وتقارنون. **السؤال الذي يُطرح.** «إذا توقفنا بعد سنة، ماذا نحتفظ به، وبأي شكل؟»",
      ] },
      { heading: "أفضل شركات الذكاء الاصطناعي في الجزائر", body: [
        "**لا يوجد ترتيب رسمي** لشركات الذكاء الاصطناعي في الجزائر. القوائم المنشورة، ومنها قوائمنا، تقول أي الشركات تستوفي معايير يمكن التحقق منها، لا أيها الأفضل لحاجتكم. و[قائمة أفضل شركات الذكاء الاصطناعي في الجزائر 2027](" + L.top + ") التي ننشرها تحتفظ بالشركات وفق أربعة معايير منشورة: موقعها الخاص بعنوان في الجزائر، وعرض ذكاء اصطناعي ملموس موصوف في هذا الموقع، ونشاط منذ 2025، ومصدر خارجي مسمّى يذكرها؛ ولا ترتّبها فيما بينها. و[القائمة الكاملة لشركات الذكاء الاصطناعي في الجزائر](" + L.liste + ") تضم عدداً أكبر.",
        "**أفضل شركة ذكاء اصطناعي بالنسبة إليكم** هي التي تتجاوز عتبتكم على أسئلتكم، وتعرف أين تذهب بياناتكم، وتقدّر تكلفة الطلب الواحد عند حجمكم، وتترك لكم الكود. القائمة تساعد على اختيار من يُدعى إلى التجربة؛ والتجربة هي التي تحسم الاختيار. **Symloop أحد الخيارات.** شركة برمجيات في الجزائر العاصمة وسطيف، تبني وكلاء ذكاء اصطناعي ومساعدين يجيبون بوثائق المؤسسة مع ذكر المصدر، بالعربية والفرنسية والدارجة، بنماذج مفتوحة على خوادمكم أو لدى مزوّدين مستضافين في أوروبا. كل مشروع ينطلق من نطاق مكتوب؛ وتُكتب ستون حالة حقيقية مع مسؤولكم قبل الكود وتُعاد عند كل تغيير؛ وهناك عرض كل أسبوعين؛ والكود يُسلَّم في مستودعكم. رأيان موثَّقان على " + I('Clutch') + " بتقييم " + I('5,0') + ". أخضعوها للتجربة نفسها مثل غيرها.",
      ] },
      { heading: "قبل التوقيع: سبع نقاط، عرضاً بعرض", body: [
        "الشكل يأخذ النقاط السبع في هذه الصفحة للعروض الثلاثة في المثال، كما كانت مكتوبة قبل التجربة.",
      ], visual: 'pts', after: [
        "**قراءة الجدول.** لا تكفي خانة واحدة وحدها: العرض الذي يستضيف كل شيء لديكم لكنه لا يقيس أي خطأ ليس أفضل من غيره. الأسطر الخمسة الأخيرة يُتحقَّق منها على وثيقة؛ أما السطران الأولان فعلى أسئلتكم فقط. **جاهز أم على المقاس.** منصة المساعد تناسب وثائق قليلة ومرتّبة وأسئلة بسيطة؛ والتطوير على المقاس يُبرَّر حين تلزم عدة مصادر، والعربية والفرنسية والدارجة، ووثائق تبقى عندكم، أو أفعال في برامجكم. والأدلة التي تُطلب عن الشركة نفسها، من منتجات مسلَّمة وآراء موثَّقة، مفصّلة في [أي شركة تختارون لتطبيق بذكاء اصطناعي](" + L.societe + ").",
      ], list: [
        "**التجربة**: «هل تقبلون تجربة مدفوعة لمدة أسبوعين إلى ثلاثة على وثائقنا، بأسئلتنا، التي لن تروها مسبقاً؟»",
        "**الخطأ**: «ما نسبة الأجوبة الخاطئة التي تقيسونها على أسئلتنا، وما العتبة التي تقترحونها قبل التشغيل؟»",
        "**البيانات**: «أين يعمل النموذج والبحث، وما الذي يخرج من المؤسسة مع كل سؤال، ومن يستطيع قراءته؟»",
        "**التكلفة**: «ما تكلفة الطلب الواحد والوثيقة الواحدة عند حجمنا، وعند ثلاثة أضعافه، منفصلة عن التطوير والاستضافة؟»",
        "**الشك**: «بماذا يجيب النظام حين لا يكون الجواب مكتوباً، وإلى من يُحال السؤال؟»",
        "**الأفعال**: «ما الأفعال التي يستطيع النظام القيام بها، وأيها ينتظر موافقة بشرية؟»",
        "**الملكية**: «هل التعليمات ومجموعة التقييم والكود والمفاتيح في مستودعنا، وباسمنا؟»",
      ], faq: [
        { q: "كيف نختار وكالة ذكاء اصطناعي في الجزائر؟", a: "بتجربة كل عرض على بياناتكم أنتم: المقتطف نفسه من الوثائق، ونحو خمسين سؤالاً حقيقياً تُكتب مع فرقكم، وعتبة للأجوبة الخاطئة تُحدَّد قبل التجربة. ثم بطلب كتابي يبيّن أين تذهب البيانات، وتكلفة الطلب الواحد، وما يقوله النظام حين لا يعرف، وأي الأفعال يوافق عليها شخص، ولمن تعود التعليمات ومجموعة التقييم والكود." },
        { q: "ما أفضل شركة ذكاء اصطناعي في الجزائر؟", a: "لا يوجد ترتيب رسمي. القوائم المنشورة تحتفظ بالشركات وفق معايير يمكن التحقق منها، مثل قائمتنا لأفضل شركات الذكاء الاصطناعي في الجزائر 2027، دون ترتيبها فيما بينها. والأفضل بالنسبة إليكم هي التي تتجاوز عتبتكم على أسئلتكم." },
        { q: "لماذا ندفع ثمن التجربة؟", a: "لأن التجربة المجانية تُجرى في الغالب على وثائق نموذجية وفي أيام قليلة. أما المدفوعة فتُلزم الوكالة بالعمل على وثائقكم الحقيقية، وتعود إليكم مجموعة الأسئلة والنتائج، مهما كان العرض المختار." },
        { q: "كم سؤالاً يلزم للمقارنة بين عرضين؟", a: "نحو خمسين سؤالاً تكفي لرؤية فارق واضح، مثل 15 جواباً خاطئاً مقابل خطأين في المثال. وللفصل بين عرضين يفصل بينهما جوابان أو ثلاثة، يلزم أكثر؛ ثم تكبر المجموعة حتى التشغيل." },
        { q: "ما نسبة الخطأ المقبولة قبل التشغيل؟", a: "النسبة التي تكتبونها قبل التجربة، حسب ما يكلّفه الجواب الخاطئ عندكم. في المثال: أقل من " + I('5 %') + " من الأجوبة الخاطئة، ولا جواب مختلَق على الأسئلة التي لا جواب مكتوباً لها." },
        { q: "هل تخرج بياناتنا من المؤسسة؟", a: "يتوقف ذلك على طريقة البناء: لا شيء يخرج إذا كان النموذج يعمل على خوادمكم؛ ويخرج السؤال والمقاطع المسترجَعة إذا كان يعمل لدى مستضيف في أوروبا أو لدى مزوّد. اطلبوا المخطط المكتوب لحالتكم، ومن يستطيع قراءة الأسئلة والسجلات." },
        { q: "كيف نقدّر مسبقاً تكلفة مساعد ذكاء اصطناعي؟", a: "بطلب تكلفة الطلب الواحد والوثيقة الواحدة عند حجمكم الأولي وعند ثلاثة أضعافه، منفصلة عن التطوير والاستضافة. والتكلفة تتوقف أساساً على كمية النص المرسَلة إلى النموذج مع كل سؤال." },
        { q: "ماذا يجب أن يفعل المساعد حين لا يعرف؟", a: "أن يقول ذلك في جملة واحدة، ويحيل السؤال إلى شخص مع المحادثة والمقاطع التي وُجدت. والأسئلة التي بقيت دون جواب تدل على الصفحات التي يجب أن تُكتب." },
        { q: "لمن تعود التعليمات ومجموعة التقييم والكود؟", a: "لكم، إذا نصّ العقد على ذلك وسُلِّمت في مستودعكم، مع المفاتيح والحسابات باسمكم. وإلا فإن تغيير النموذج أو مقدّم الخدمة يعني إعادة كل شيء." },
        { q: "هل يكفي العرض التوضيحي للاختيار؟", a: "لا. العرض التوضيحي يُظهر الأسئلة التي اختارتها الوكالة، على وثائق تعرفها. وفي المثال، أعطى العرض التوضيحي الأكثر إقناعاً " + I('30 %') + " من الأجوبة الخاطئة على أسئلة المؤسسة." },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: "لا يُفصَل بين ثلاثة عروض ذكاء اصطناعي بقراءتها: تُطرح عليها الأسئلة نفسها." },
      { after: 3, text: "نقطة التحول الخاصة بكم حساب، لا رأي." },
    ],
    cta: { eyebrow: "أرسلوا إلينا حاجتكم ومقتطفاً من وثائقكم: نقترح التجربة، وتحتفظون بالأسئلة", title: "ثلاثة عروض متشابهة، عروض توضيحية على وثائق نموذجية، لا نسبة خطأ، تكلفة استعمال غير مقدَّرة، أو مشروع ذكاء اصطناعي تديرونه في الجزائر من فرنسا", body: "Symloop تبني مساعدين ووكلاء ذكاء اصطناعي على وثائقكم وأدواتكم: مجموعة تقييم تُكتب معكم قبل الكود، بيانات على خوادمكم أو في أوروبا، تكلفة الطلب الواحد تُقرأ كل أسبوع، والكود في مستودعكم. صِفوا لنا وثائقكم، وأسئلتكم، وحجمكم." },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.ai, kind: 'خدمة', name: 'ما تبنيه Symloop في الذكاء الاصطناعي' },
      { href: L.top, kind: 'قائمة', name: 'أفضل شركات الذكاء الاصطناعي في الجزائر 2027' },
      { href: L.liste, kind: 'قائمة', name: 'شركات الذكاء الاصطناعي في الجزائر: القائمة الكاملة' },
      { href: L.mesurer, kind: '2027', name: 'قياس نجاح الذكاء الاصطناعي قبل الإنتاج' },
      { href: L.deployer, kind: '2027', name: 'نشر نموذج ذكاء اصطناعي على خوادمكم' },
      { href: L.chatbot, kind: '2027', name: 'شات بوت المؤسسة على وثائقكم' },
      { href: L.societe, kind: '2027', name: 'أي شركة تختارون لتطبيق بذكاء اصطناعي' },
      { href: L.contact, kind: 'تواصل', name: 'اقترحوا تجربة على بياناتكم' },
    ] },
  },
};

const KEYWORDS = "agence ia algérie, agence intelligence artificielle algérie, entreprise intelligence artificielle algérie, société ia alger, société intelligence artificielle alger, meilleure entreprise ia algérie, meilleures entreprises ia algérie, développement ia sur mesure algérie, choisir une agence ia, comparer des propositions ia, essai sur vos données, jeu d'évaluation ia, taux d'erreur ia, coût par requête ia, où vont les données ia, ai agency algeria, artificial intelligence company algeria, best ai company algeria, custom ai development algeria, وكالة ذكاء اصطناعي الجزائر, شركة ذكاء اصطناعي الجزائر, أفضل شركة ذكاء اصطناعي في الجزائر, تطوير ذكاء اصطناعي على المقاس";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
