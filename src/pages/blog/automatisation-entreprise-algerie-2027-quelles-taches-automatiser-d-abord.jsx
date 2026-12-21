import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/automatisation-entreprise-algerie-2027-quelles-taches-automatiser-d-abord.mjs';

const SLUG = 'automatisation-entreprise-algerie-2027-quelles-taches-automatiser-d-abord';
const FIGURES = ['taches', 'chemins', 'seuil'];
const DATE = '2026-12-21';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listIa: '/entreprises-ia-algerie/',
  listIt: '/entreprises-informatiques-algerie/',
  listErp: '/logiciels-erp-algerie/',
  listCrm: '/logiciels-crm-algerie/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  agent: '/blog/agent-ia-entreprise-algerie-2027-par-ou-commencer-ce-qui-marche/',
  mails: '/blog/ia-pour-repondre-aux-mails-algerie-2027-agent-ia-tri-des-mails-boite-partagee-demandes-de-devis-brouillons-verifies-delai-de-premiere-reponse/',
  gescom: '/blog/logiciel-gestion-commerciale-algerie-2027-devis-commande-bon-de-livraison-facture-stock-reglements-erp-ou-pas-sans-ressaisie/',
  backoffice: '/blog/agent-ia-back-office-erp-algerie-2027-outils-lecture-ecriture-plafonds-approbation-idempotence-journal-ce-que-l-agent-a-le-droit-de-faire/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  lire: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
};

const CONTENT = {
  fr: {
    kind: 'Automatisation entreprise · Tâches, règles, IA · Algérie · 2027', title: 'Automatisation entreprise en Algérie (2027) : quelles tâches automatiser d’abord, et comment c’est construit',
    dek: 'Automatisation entreprise en Algérie : par où commencer quand les mêmes chiffres sont tapés trois fois, que les relances tiennent à la mémoire d’une personne, que le rapport du lundi prend une demi-journée et que les approbations attendent dans une discussion sur téléphone. Trois critères pour choisir la première tâche, relier les logiciels que l’on a déjà, là où une règle suffit, là où l’IA aide et là où elle n’aide pas, l’approbation par une personne, le journal, quoi mesurer, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '17 min de lecture', author: 'Symloop', about: ['Automatisation entreprise', 'Automatisation des processus en entreprise', 'Automatisation des tâches en entreprise', 'Automatiser son entreprise', 'Automatiser son entreprise avec l’IA', 'Automatisation entreprise IA', 'Entreprise d’automatisation en Algérie'],
    intro: [
      `**Automatisation entreprise : automatiser une entreprise, c’est confier à un logiciel les tâches qui se répètent toujours de la même façon, pour que les personnes gardent celles qui demandent un jugement.** Ce n’est pas d’abord une affaire d’IA. Dans beaucoup d’entreprises, le temps part ailleurs : les mêmes chiffres tapés trois fois, des relances qui tiennent à la mémoire d’une seule personne, un rapport du lundi qui prend une demi-journée à assembler, et des approbations qui attendent dans une discussion sur téléphone.`,
      `Cette page s’adresse au dirigeant d’une entreprise en Algérie, ou au fondateur installé à l’étranger, qui cherche « automatisation entreprise », « automatiser son entreprise » ou « automatiser son entreprise avec l’IA », et qui veut savoir par quelle tâche commencer et comment cela se construit vraiment. Elle parle du travail ordinaire d’abord, et de l’IA ensuite. **Elle ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La réponse courte : quelles tâches automatiser d’abord dans une entreprise', body: [
        `On ne commence ni par la tâche la plus pénible, ni par celle dont tout le monde parle. On commence par celle qui revient souvent, qui suit une règle claire, et où une erreur se rattrape.`,
      ], list: [
        `**Trois critères.** Le volume : combien d’heures par semaine. La clarté de la règle : peut-on l’écrire en quelques lignes ? Le coût d’une erreur : se rattrape-t-elle facilement ?`,
        `**Écrire la tâche avant de l’automatiser.** Telle qu’elle se fait vraiment, étape par étape. Un processus qui marche mal à la main marchera mal plus vite une fois automatisé.`,
        `**Relier avant de remplacer.** Les logiciels que vous avez déjà contiennent vos données. Les faire se parler demande souvent moins d’efforts que de tout changer.`,
        `**Une donnée, une seule saisie.** La commande est tapée une fois ; le bon de livraison, la facture et le rapport en découlent.`,
        `**Une règle quand la règle est claire, l’IA quand le document est libre.** Une relance à date fixe est une règle. Lire un bon de commande reçu en photo est un travail pour l’IA.`,
        `**Une personne approuve ce qui engage l’entreprise.** Sur un écran fait pour cela, avec des seuils écrits, pas dans une discussion.`,
        `**Un journal.** Chaque action automatique est notée : quoi, quand, sur quelle donnée, par quelle règle.`,
        `**Mesurer avant et après.** Le temps passé, le nombre de fois, les erreurs trouvées. Sans chiffre de départ, personne ne saura ce que l’automatisation a changé.`,
        `**Qui peut le construire en Algérie.** Pour régler un logiciel du marché, son intégrateur. Pour relier vos logiciels entre eux, construire un logiciel sur mesure ou y ajouter de l’IA, une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une plateforme web ou un système d’IA ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
      ], after: [
        `Que vous cherchiez « automatisation entreprise », « automatisation des processus en entreprise », « automatisation des tâches en entreprise », « automatiser son entreprise » ou « automatisation entreprise IA », la suite détaille chaque point.`,
      ] },
      { heading: 'Quatre scènes que beaucoup d’entreprises reconnaîtront', body: [
        `Voici une entreprise construite, que beaucoup reconnaîtront : un grossiste, une quinzaine de personnes, un logiciel de facturation, des fichiers Excel et un groupe de discussion sur téléphone. Tout y est inventé : c’est un exemple construit.`,
      ], list: [
        `**Les mêmes chiffres, trois fois.** Le client envoie sa commande. L’assistante la tape dans un fichier. Le magasinier la retape dans le bon de livraison. La comptable la retape dans la facture. Puis quelqu’un la recopie dans le tableur des ventes. Chaque copie est une occasion de se tromper d’une ligne.`,
        `**Les relances dans une seule tête.** Une personne sait quels clients n’ont pas payé, et quand les rappeler. Quand elle est en congé, personne ne relance.`,
        `**Le rapport du lundi.** Chaque lundi matin, quelqu’un ouvre quatre fichiers, copie des totaux, les colle dans un cinquième et l’envoie au gérant. Cela prend une demi-journée, et le rapport parle de la semaine passée.`,
        `**Les approbations dans une discussion.** Une demande d’achat part dans un groupe sur téléphone. Elle remonte sous quarante messages. Trois jours plus tard, quelqu’un demande : « c’est validé ou pas ? »`,
      ], after: [
        `Aucune de ces scènes ne demande de l’intelligence artificielle. Elles demandent qu’une donnée saisie une fois arrive là où l’on en a besoin, et qu’une règle écrite fasse ce que la mémoire fait mal.`,
        `C’est pour cela que cette page commence par le travail ordinaire. L’IA vient plus bas, à sa place.`,
      ] },
      { heading: 'Ce que veut dire automatiser : une règle, une liaison entre logiciels, ou de l’IA', body: [
        `Le mot « automatisation » recouvre trois choses différentes. Les confondre est une cause fréquente de projets déçus.`,
      ], list: [
        `**Une règle.** « Si une facture est échue depuis sept jours et n’est pas payée, envoyer un rappel. » Une condition, une action. Elle fait toujours la même chose, et on peut la lire. Les sept jours sont un exemple construit.`,
        `**Une liaison entre logiciels.** On dit aussi une intégration. Deux logiciels s’échangent une donnée sans que personne la retape : la commande enregistrée ici crée le bon de livraison là.`,
        `**De l’IA.** Un modèle qui lit un texte ou un document libre et en tire quelque chose : les champs d’un bon de commande, le sujet d’un e-mail, un brouillon de réponse. Elle sert quand on ne peut pas écrire la règle. Elle peut se tromper, donc on la relit.`,
      ], after: [
        `Un quatrième mot circule : l’agent IA. C’est un programme qui enchaîne plusieurs actions seul, avec des outils. Il vient après les trois autres, quand les données sont dans un système et que les règles sont écrites. Il a ses propres pages : [mettre un agent IA dans son entreprise](${L.agent}) et [ce qu’un agent a le droit de faire dans le back-office](${L.backoffice}).`,
        `La règle pratique tient en une phrase : la solution la plus simple qui fait le travail. Une règle écrite avant de l’IA, et de l’IA relue avant de l’IA seule.`,
      ] },
      { heading: 'Trois critères pour choisir la première tâche : le volume, la clarté de la règle, le coût d’une erreur', body: [
        `Faites la liste des tâches qui reviennent chaque semaine. Puis posez trois questions à chacune.`,
        `**Sous la liste, cochez les tâches qui existent chez vous : le dessin les place sur une carte, les classe, et entoure celle par laquelle commencer.**`,
      ], list: [
        `**Le volume.** Combien d’heures par semaine cette tâche prend-elle, toutes personnes confondues ? Une tâche qui revient une fois par mois attendra.`,
        `**La clarté de la règle.** Pouvez-vous expliquer la tâche à un nouvel employé en quelques lignes, sans « ça dépend » ? Si oui, la règle est claire. Si chaque cas est différent, elle est floue.`,
        `**Le coût d’une erreur.** Si l’automatisation se trompe une fois, que se passe-t-il ? Un rapport faux se corrige à la relecture. Une remise accordée à tort ne se reprend pas.`,
      ], visual: 'taches', after: [
        `Dans cet exemple construit, six tâches d’une entreprise fictive reçoivent un score : les heures par semaine, multipliées par la clarté de la règle (de 1 à 3), divisées par le coût d’une erreur (de 1 à 3). La ressaisie de la commande arrive en tête, avec 15 : dix heures par semaine et une règle claire.`,
        `Le rapport du lundi suit, avec 12, puis les relances, avec 6. Le tri des demandes reçues par e-mail obtient 5 : il prend du temps, mais la règle est floue. C’est un travail pour l’IA, relu par une personne.`,
        `La remise accordée à un client obtient 0,3. Elle reste à une personne : peu d’heures, une règle floue, une erreur qui coûte cher. Tout automatiser n’est pas le but.`,
        `Ces chiffres et cette formule sont inventés pour le dessin. Chez vous, les heures se mesurent, et la liste sera différente. La façon de trier, elle, reste la même.`,
      ] },
      { heading: 'Avant d’automatiser : écrire la tâche telle qu’elle se fait vraiment', body: [
        `Automatiser un processus qui marche mal, c’est le faire mal marcher plus vite. Avant toute ligne de code, on écrit la tâche. Pas telle qu’elle devrait se faire : telle qu’elle se fait.`,
      ], list: [
        `**Ce qui la déclenche.** Un e-mail, un appel, une date, un seuil de stock.`,
        `**Les étapes, une par une.** Avec la personne qui fait chacune, et le fichier ou le logiciel qu’elle ouvre.`,
        `**Les données qui passent d’une étape à l’autre.** Et chaque endroit où quelqu’un les retape.`,
        `**Les exceptions.** Le client qui commande par téléphone, le produit hors catalogue, le responsable absent. Ce sont elles qui cassent une automatisation.`,
        `**Comment on sait que c’est fini.** Et qui le vérifie.`,
      ], after: [
        `Cet exercice se fait en une séance, avec les personnes qui font le travail. Il donne souvent trois résultats. Une étape que personne ne peut justifier : on la supprime. Une donnée tapée deux fois : on note où. Une décision prise « à l’habitude » : on l’écrit, et elle devient une règle.`,
        `Parfois, il montre aussi que la tâche n’a pas besoin d’être automatisée, seulement simplifiée. C’est une bonne nouvelle.`,
      ] },
      { heading: 'Relier les logiciels que l’entreprise a déjà, avant de les remplacer', body: [
        `Votre entreprise a déjà des outils : un logiciel de facturation ou de gestion commerciale, peut-être un ERP comme Odoo, des fichiers Excel, une boîte e-mail, WhatsApp. Vos données y sont. La première question n’est pas « quel nouveau logiciel acheter », mais « ces outils peuvent-ils se parler ».`,
      ], list: [
        `**Le logiciel a une porte d’entrée pour d’autres programmes.** Les développeurs l’appellent une API. C’est le cas le plus propre : un autre programme peut y lire et y écrire, avec des droits.`,
        `**Le logiciel exporte et importe des fichiers.** Un export chaque soir, repris par un autre outil. C’est moins élégant, et cela marche.`,
        `**Un outil de scénarios fait le lien.** Zapier, Make ou n8n, par exemple, servent à relier des services entre eux. Quel que soit l’outil, il faut savoir qui s’en occupe quand un lien casse.`,
        `**Rien de tout cela.** Le logiciel est fermé. Il reste alors à le remplacer, ou à construire ce qui manque à côté.`,
      ], after: [
        `Relier a deux avantages : personne ne change ses habitudes d’un coup, et l’on voit vite un résultat. Remplacer se justifie quand l’outil ne peut ni exporter ni recevoir de données, ou quand l’entreprise a grandi au-delà de ce qu’il sait faire.`,
        `Les façons de relier une application à un logiciel existant sont détaillées ici : [intégrer le logiciel existant par API](${L.api}).`,
      ] },
      { heading: 'Une commande, trois façons de la traiter : à la main, par une règle, par l’IA avec validation', body: [
        `Prenons une seule tâche : enregistrer la commande d’un client. C’est elle qui, à la main, fait taper les mêmes chiffres trois fois.`,
        `Le principe à viser est simple : **une donnée, une seule saisie**. La commande entre une fois dans le logiciel. Le bon de livraison, la facture, le stock et le rapport la reprennent. Ce passage du devis à la facture sans ressaisie est le cœur d’un [logiciel de gestion commerciale](${L.gescom}).`,
        `Reste à savoir comment la commande entre. Il y a trois façons.`,
        `**Choisissez une façon de traiter la commande : le dessin montre ce qui arrive, qui agit à chaque étape, et ce qui reste à une personne.**`,
      ], visual: 'chemins', after: [
        `**À la main.** Une personne lit le bon de commande reçu en PDF, puis le tape dans le bon de livraison, dans la facture et dans le tableur. Trois ressaisies, aucun contrôle, aucune trace.`,
        `**Par une règle.** La commande arrive dans un formulaire, champ par champ. Une règle vérifie que le client existe, que le stock suffit et que le total est juste. Elle écrit la commande une fois et note chaque étape. Une personne ne voit que les exceptions. Cela suppose que la commande arrive toujours sous la même forme.`,
        `**Par l’IA, avec validation.** Le bon de commande arrive en PDF ou en photo, et chaque client a sa mise en page. L’IA le lit et propose les champs. Une règle les contrôle. Une personne voit le document et les champs côte à côte, corrige si besoin, et valide. Rien n’est écrit avant.`,
        `La leçon du dessin : la règle travaille sur ce qui arrive rangé, l’IA sur ce qui arrive libre. Si vous pouvez faire arriver vos commandes rangées, par un formulaire ou un espace client, vous n’avez pas besoin d’IA pour cette tâche. Cette commande et cette entreprise sont des exemples construits.`,
      ] },
      { heading: 'Là où une règle simple suffit', body: [
        `Une grande part du travail répétitif d’un bureau se règle avec des règles que l’on peut lire. En voici huit.`,
      ], list: [
        `**Les relances à date fixe.** Une facture échue et non payée déclenche un rappel, puis un second, puis une alerte à une personne.`,
        `**Les échéances.** Un contrat, une assurance, un abonnement : le logiciel prévient avant la date, pas après.`,
        `**L’aiguillage.** Une demande venue du formulaire « devis » va au commercial ; une demande « réclamation » va au service client.`,
        `**La numérotation et les modèles.** Un document prend son numéro et sa mise en page tout seul.`,
        `**Les seuils.** Un stock passé sous son minimum crée une alerte ou une proposition de commande.`,
        `**Les rapports à heure fixe.** Les mêmes chiffres, pris aux mêmes endroits, envoyés le même jour.`,
        `**Les accusés de réception.** Le client qui écrit reçoit tout de suite une réponse qui dit ce qui va se passer.`,
        `**Les tâches de suivi.** Une commande livrée crée, quelques jours plus tard, un rappel pour demander si tout va bien.`,
      ], after: [
        `Une bonne règle a trois qualités. Elle s’écrit en une phrase. Elle a un responsable, qui sait pourquoi elle existe. Et elle a une sortie : que fait-elle quand le cas ne lui ressemble pas ? La réponse est presque toujours « elle le passe à une personne ».`,
        `Les relances de devis et le suivi des règlements ont leur page : voir le [logiciel de gestion commerciale](${L.gescom}).`,
      ] },
      { heading: 'Là où l’IA est utile : lire, trier, rédiger', body: [
        `L’IA devient utile quand ce qui arrive n’a pas de forme fixe : un texte écrit par un client, un document scanné, une photo. On ne peut pas écrire une règle pour chaque mise en page. Elle rend alors quatre services.`,
      ], list: [
        `**Lire des documents.** Un bon de commande, une facture fournisseur, une pièce reçue en photo : l’IA en tire les champs, et une règle les contrôle. Le détail est ici : [lire les factures et les bons de commande par IA](${L.lire}).`,
        `**Trier des demandes.** Deux cents messages arrivent sur une boîte partagée. L’IA reconnaît une demande de devis, une réclamation, une candidature, et l’envoie à la bonne personne. Voir [l’IA pour répondre aux mails](${L.mails}). Le nombre de messages est un exemple construit.`,
        `**Rédiger un brouillon.** Une réponse, un compte rendu, un résumé de dossier. Une personne le relit et l’envoie sous son nom.`,
        `**Chercher dans vos documents.** Retrouver la bonne procédure ou le bon contrat à partir d’une question posée en langage courant, avec la page citée.`,
      ], after: [
        `Dans les quatre cas, l’IA prépare et une personne décide. C’est ce qui permet de l’utiliser sans risque dès le premier jour.`,
        `Une question se pose avant de commencer : où vont vos documents quand l’IA les lit ? Pour des données sensibles, un modèle de langage privé peut être installé sur vos serveurs ou en Europe. Cela se décide avant, pas après.`,
      ] },
      { heading: 'Là où l’IA n’est pas la bonne réponse', body: [
        `L’IA est à la mode, donc on veut la mettre partout. Voici cinq endroits où elle n’aide pas, ou pas encore.`,
      ], list: [
        `**Les calculs.** Un total, une remise selon un barème, un stock. Une règle les fait juste à chaque fois. Un modèle de langage peut se tromper d’un chiffre.`,
        `**Ce qui a déjà une règle claire.** Si la tâche s’explique en quelques lignes, écrivez la règle. Elle fera toujours la même chose, et vous pourrez la lire.`,
        `**Les décisions qui engagent l’entreprise.** Accorder un crédit, fixer un prix, refuser un client. L’IA peut préparer le dossier. Une personne signe.`,
        `**Un processus qui n’est écrit nulle part.** Si personne ne sait dire comment la tâche se fait, l’IA ne le devinera pas. On écrit d’abord.`,
        `**Des données éparpillées.** Si l’information vit dans des cahiers et des messages, il n’y a rien à lire. On la met d’abord dans un système.`,
      ], after: [
        `C’est aussi ce qui sépare cette page de celles sur les agents IA. Un agent qui agit seul dans vos logiciels suppose que tout ce qui précède existe : des données dans un système, des règles écrites, des approbations, un journal. Quand c’est le cas, voir [par où commencer avec un agent IA](${L.agent}).`,
      ] },
      { heading: 'L’approbation par une personne : où la placer, et sur quel écran', body: [
        `Automatiser ne veut pas dire retirer les personnes. Cela veut dire leur garder les décisions, et leur enlever la recopie. Encore faut-il placer l’approbation au bon endroit.`,
      ], list: [
        `**Avant ce qui ne se reprend pas.** Un paiement, un envoi au client, une commande au fournisseur, une suppression.`,
        `**Au-dessus d’un seuil écrit.** Sous un certain montant, la demande passe seule. Au-dessus, elle attend une personne. Le seuil se choisit, et se révise.`,
        `**Sur un écran fait pour cela.** La personne voit la demande, les pièces, ce que la règle ou l’IA propose, et deux boutons. Pas un message perdu dans une discussion.`,
        `**Avec un remplaçant.** Si l’approbateur est absent, la demande va à quelqu’un d’autre après un délai écrit. Sinon, l’automatisation s’arrête au premier congé.`,
        `**Avec une trace.** Qui a approuvé, quand, et ce qu’il a vu à ce moment-là.`,
      ], after: [
        `Au début, on fait tout approuver. Quand on a vu, sur plusieurs semaines, que la règle ou l’IA propose juste, on relève le seuil. On ne commence jamais par l’inverse.`,
        `Les plafonds, les approbations et les droits d’un programme qui écrit dans vos logiciels sont détaillés ici : [ce qu’un agent a le droit de faire](${L.backoffice}).`,
      ] },
      { heading: 'Le journal : savoir ce qui a été fait, par qui ou par quoi', body: [
        `Quand une personne fait une erreur, on peut lui demander ce qui s’est passé. Une automatisation ne répond pas. Il lui faut un journal.`,
      ], list: [
        `**Chaque action est notée.** Quoi, quand, sur quelle donnée, déclenchée par quelle règle.`,
        `**L’avant et l’après.** Si une valeur a été changée, le journal garde l’ancienne.`,
        `**Ce que l’IA a lu et proposé.** Et ce qu’une personne a corrigé avant de valider.`,
        `**Les échecs.** Un envoi qui n’est pas parti, un logiciel qui n’a pas répondu. Un échec silencieux est pire qu’une tâche faite à la main.`,
        `**Une alerte à une personne nommée.** Quand quelque chose casse, quelqu’un le sait le jour même.`,
      ], after: [
        `Le journal sert trois fois. Le jour où un client conteste. Le jour où un chiffre paraît faux. Et chaque mois, pour voir combien de cas sont revenus à une personne : c’est une bonne mesure de la santé d’une automatisation.`,
      ] },
      { heading: 'Combien de fois par semaine ? Là où une règle ne suffit plus, et où une liaison prend le relais', body: [
        `Toutes les tâches répétitives ne méritent pas le même effort. Cela dépend du nombre de fois où elles reviennent.`,
        `Une règle simple, posée dans un outil que vous avez déjà, enlève une partie du travail : une personne regarde encore chaque cas. Une liaison entre logiciels en enlève presque tout, mais il faut la construire et la surveiller.`,
        `**Faites varier le nombre de fois par semaine : le dessin compare le temps passé à la main, avec une règle simple, et avec une liaison entre logiciels.**`,
      ], visual: 'seuil', after: [
        `Dans cet exemple construit : à la main, la tâche prend 6 minutes à chaque fois. Avec une règle simple, 2 minutes à chaque fois, plus 30 minutes par semaine pour s’en occuper. Avec une liaison entre logiciels, une demi-minute à chaque fois, plus 100 minutes par semaine pour la surveiller et traiter les exceptions.`,
        `À 20 fois par semaine, cela donne 120 minutes à la main, 70 avec une règle et 110 avec une liaison : la règle suffit. Jusqu’à 4 fois par semaine, la main reste le plus court. À partir de 48 fois par semaine, la liaison passe devant.`,
        `Ces chiffres sont inventés, et le temps de construction n’y figure pas. Ce que le dessin montre, c’est la forme : une tâche rare ne mérite pas un projet, une tâche quotidienne mérite mieux qu’un bricolage.`,
      ] },
      { heading: 'Quoi mesurer avant, et quoi mesurer après', body: [
        `Sans chiffre de départ, une automatisation ne se juge qu’à l’impression. On mesure donc avant de construire, pendant deux à quatre semaines. Cette durée est un exemple construit : elle dépend de la tâche.`,
      ], list: [
        `**Le nombre de fois.** Combien de commandes, de relances, de demandes par semaine.`,
        `**Le temps par fois.** Mesuré sur quelques cas réels, pas estimé de mémoire.`,
        `**Le délai.** Entre l’arrivée de la demande et la fin de la tâche. Dans un exemple construit, une approbation prend deux minutes de travail et trois jours d’attente.`,
        `**Les erreurs trouvées.** Une facture refaite, une livraison erronée, une relance envoyée à un client qui avait payé.`,
        `**Les cas revenus à une personne.** Après la mise en service : combien de fois la règle ou l’IA a passé la main, et pourquoi.`,
      ], after: [
        `Après la mise en service, on reprend les mêmes chiffres, à la même fréquence. Si le temps a baissé mais que les erreurs ont monté, l’automatisation n’est pas finie.`,
        `Un dernier point compte : ce que les personnes font du temps rendu. S’il repart dans une autre recopie, c’est la tâche suivante de la liste.`,
      ] },
      { heading: 'Le rapport du lundi, sans l’assembler', body: [
        `Le rapport qui prend une demi-journée est souvent le signe que les chiffres vivent à plusieurs endroits. On ne l’automatise pas en copiant plus vite. On le remplace.`,
      ], list: [
        `**Une définition par chiffre.** « Chiffre d’affaires » : facturé ou encaissé ? Avec ou sans les retours ? Tant que ce n’est pas écrit, deux personnes sortiront deux totaux.`,
        `**Une source par chiffre.** Chaque chiffre vient d’un seul endroit, toujours le même.`,
        `**Une heure fixe.** Le rapport se fabrique seul, le lundi à l’ouverture ou chaque matin.`,
        `**La date des données.** Le rapport dit de quand datent ses chiffres. Un chiffre ancien qui a l’air frais trompe plus qu’il n’aide.`,
        `**Une alerte plutôt qu’une lecture.** Ce qui sort de l’ordinaire arrive tout seul à la bonne personne.`,
      ], after: [
        `Quand les chiffres sont à jour en permanence, le rapport du lundi devient un écran que le gérant ouvre quand il veut : voir [le tableau de bord du gérant](${L.tableau}).`,
      ] },
      { heading: 'Commencer par une seule tâche : un pilote, puis la suivante', body: [
        `Un projet qui veut tout automatiser d’un coup s’enlise. On choisit une tâche, celle qui sort en tête de votre liste, et on la mène au bout.`,
        `La durée d’un pilote dépend de la tâche et des logiciels à relier ; elle s’écrit avant de commencer, avec le périmètre. Voici les six étapes.`,
      ], ordered: [
        `**Un responsable.** Une personne de l’entreprise, pas le prestataire. Elle connaît la tâche et décide des règles.`,
        `**Un périmètre étroit.** Une tâche, un service, un type de document. Les exceptions restent à la main au début.`,
        `**Les deux façons en parallèle.** Pendant un temps, l’ancienne façon continue à côté de la nouvelle, et l’on compare les résultats.`,
        `**La bascule.** Quand les deux donnent la même chose, on arrête l’ancienne. Deux façons qui durent, c’est deux fois le travail.`,
        `**La mesure.** Les mêmes chiffres qu’avant, relus quelques semaines après.`,
        `**La tâche suivante.** Celle d’après dans la liste, avec ce que la première a appris.`,
      ] },
      { heading: 'Huit erreurs d’un projet d’automatisation', body: [
        `Elles reviennent d’un projet à l’autre, quel que soit l’outil.`,
      ], list: [
        `**Automatiser un processus cassé.** Les mêmes erreurs, plus vite et en plus grand nombre.`,
        `**Commencer par l’IA.** Alors qu’une règle de trois lignes faisait le travail.`,
        `**Pas de responsable.** Personne ne sait pourquoi la règle existe, ni qui la change quand l’entreprise change.`,
        `**Pas de journal.** Un client conteste, et personne ne peut dire ce qui est parti, ni quand.`,
        `**Pas de sortie pour les exceptions.** Le cas imprévu est traité comme les autres, ou bloque tout.`,
        `**Remplacer ce que l’on pouvait relier.** Des mois de changement de logiciel pour un problème de recopie.`,
        `**Garder les deux façons.** L’équipe continue à remplir l’ancien fichier « au cas où ».`,
        `**Ne rien mesurer.** Sans chiffre de départ, la discussion sur le résultat ne finit jamais.`,
      ] },
      { heading: 'Une fiche remplie : exemple construit pour une entreprise fictive', body: [
        `Voici une fiche d’une page, remplie pour une entreprise qui n’existe pas. **Tout y est inventé, y compris les nombres** : c’est la forme qui compte.`,
      ], list: [
        `**L’entreprise (fictive).** Un distributeur de pièces détachées, quinze personnes, un logiciel de facturation et des fichiers Excel.`,
        `**La tâche choisie.** Enregistrer les commandes des clients, aujourd’hui tapées trois fois.`,
        `**Pourquoi celle-là.** Dix heures par semaine, une règle claire, une erreur qui se rattrape avant la livraison.`,
        `**Ce qui arrive.** Des bons de commande en PDF, et des commandes par téléphone.`,
        `**La façon retenue.** Un formulaire pour les clients réguliers, donc une règle. L’IA avec validation pour les PDF. Le téléphone reste à la main.`,
        `**Les logiciels reliés.** Le formulaire, le logiciel de facturation et le tableur des ventes, qui n’est plus rempli à la main.`,
        `**Les contrôles.** Client connu, produit au catalogue, quantité en stock, total juste.`,
        `**L’approbation.** Toutes les commandes lues par l’IA au début ; ensuite, seulement celles au-dessus d’un seuil écrit.`,
        `**Le journal.** Pour chaque commande : d’où elle vient, ce qui a été lu, qui a validé, ce qui a été créé.`,
        `**Le responsable.** La responsable de l’administration des ventes ; son remplaçant est nommé.`,
        `**La mesure.** Avant : le nombre de commandes, le temps par commande, les factures refaites. Après : les mêmes, plus le nombre de commandes revenues à une personne.`,
        `**La suite.** Le rapport du lundi, qui se fabrique seul une fois les commandes dans le système.`,
      ], after: [
        `Cette fiche se remplit avant de consulter un prestataire. Si une ligne reste vide, c’est la première chose à décider.`,
      ] },
      { heading: 'Les meilleures entreprises d’automatisation en Algérie : comment juger un prestataire', body: [
        `Quelles sont les meilleures entreprises d’automatisation en Algérie ? Nous ne classons personne ici, et la réponse dépend de ce qu’il y a à automatiser. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises d’IA en Algérie](${L.listIa}) : pour lire des documents, trier des demandes ou rédiger des brouillons avec de l’IA.`,
        `[Les entreprises informatiques en Algérie](${L.listIt}) : pour relier vos logiciels ou faire construire un logiciel sur mesure.`,
        `[Les logiciels ERP en Algérie](${L.listErp}) : si la bonne réponse est un logiciel de gestion qui réunit les ventes, le stock et les achats.`,
        `[Les logiciels CRM en Algérie](${L.listCrm}) : pour le suivi des clients, des devis et des relances.`,
      ], after: [
        `Pour régler un logiciel du marché, l’intégrateur de ce logiciel est le mieux placé. Pour relier vos logiciels entre eux, construire un logiciel sur mesure ou y ajouter de l’IA, consultez une société de développement logiciel. Symloop est de celles-là.`,
        `Pour juger une société d’automatisation, cinq questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Commence-t-elle par la tâche, ou par l’outil ?** Une société sérieuse demande d’abord comment le travail se fait aujourd’hui.`,
        `**Propose-t-elle de relier avant de remplacer ?** Et dit-elle clairement quand ce n’est pas possible ?`,
        `**Sait-elle dire où l’IA ne sert à rien ?** Celle qui met de l’IA partout vend une mode.`,
        `**Montre-t-elle l’écran d’approbation et le journal ?** Ce sont eux qui permettent de contrôler une automatisation.`,
        `**À qui appartiennent le code, les comptes et les règles ?** Ils doivent être au nom de votre entreprise.`,
      ] },
      { heading: 'Symloop : une société à consulter pour automatiser le travail de votre entreprise', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Elle construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Automatiser le travail d’une entreprise, c’est construire du logiciel, et c’est le métier de Symloop. Voici ce que vous recevez en travaillant avec elle.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Un modèle de langage privé pour les données sensibles.** Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les tâches à automatiser, les logiciels à relier et la place de l’IA s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA. Pour installer un logiciel du marché sans développement, son intégrateur sera mieux placé.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [systèmes d’IA](${L.ai}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : la tâche qui vous prend le plus de temps, combien de fois par semaine elle revient, et les logiciels que vous utilisez. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce que l’automatisation d’entreprise ?', a: `C’est confier à un logiciel les tâches qui se répètent toujours de la même façon : recopier une commande d’un document à l’autre, relancer une facture échue, assembler un rapport, faire circuler une demande d’approbation. Elle prend trois formes : une règle écrite, une liaison entre deux logiciels, ou de l’IA quand le document n’a pas de forme fixe. Les personnes gardent les décisions qui demandent un jugement.` },
        { q: 'Quelles tâches automatiser en premier dans une entreprise ?', a: `Celles qui réunissent trois choses : elles prennent beaucoup d’heures par semaine, leur règle s’explique en quelques lignes, et une erreur s’y rattrape facilement. La ressaisie des commandes, les relances de factures et le rapport hebdomadaire y répondent souvent. Une décision rare, floue et coûteuse en cas d’erreur, comme accorder une remise, reste à une personne. Dans l’exemple construit de cette page, la ressaisie de la commande sort en tête.` },
        { q: 'Comment automatiser son entreprise quand on n’est pas technique ?', a: `En commençant sans logiciel. Faites la liste des tâches qui reviennent chaque semaine, notez le temps qu’elles prennent, et écrivez la première telle qu’elle se fait vraiment, étape par étape, avec les personnes qui la font. Nommez un responsable. Ensuite seulement, demandez à un prestataire comment relier les logiciels que vous avez déjà. Votre rôle est de décider des règles, pas d’écrire le code.` },
        { q: 'Faut-il de l’IA pour automatiser son entreprise ?', a: `Pas pour commencer. Beaucoup de tâches répétitives d’un bureau se règlent avec des règles et des liaisons entre logiciels. L’IA devient utile quand ce qui arrive n’a pas de forme fixe : lire un bon de commande reçu en photo, trier des e-mails, rédiger un brouillon. Elle prépare, et une personne valide. Pour les calculs et les décisions qui engagent l’entreprise, une règle ou une personne font mieux.` },
        { q: 'Comment automatiser son entreprise avec l’IA ?', a: `En lui donnant des travaux précis : lire des documents et en tirer les champs, trier les demandes qui arrivent, rédiger des brouillons. À chaque fois, une règle contrôle ce que l’IA propose, et une personne valide avant que quoi que ce soit ne soit écrit ou envoyé. On commence par tout faire valider, puis on relève le seuil quand on a vu que les propositions sont justes. Pour des données sensibles, un modèle de langage privé peut être installé sur vos serveurs ou en Europe.` },
        { q: 'Faut-il changer de logiciel pour automatiser ?', a: `Pas forcément. La première question est de savoir si vos logiciels peuvent se parler : par une API, par des exports et des imports de fichiers, ou par un outil de scénarios. Relier garde les habitudes de l’équipe et donne un résultat vite. Remplacer se justifie quand le logiciel est fermé, ou quand l’entreprise a grandi au-delà de ce qu’il sait faire.` },
        { q: 'Quelle différence entre une règle, une intégration et un agent IA ?', a: `Une règle est une condition et une action : si une facture est échue, envoyer un rappel. Une intégration, ou liaison entre logiciels, fait passer une donnée d’un logiciel à l’autre sans ressaisie. Un agent IA enchaîne plusieurs actions seul, avec des outils et des limites. Il vient en dernier : il suppose des données dans un système, des règles écrites, des approbations et un journal.` },
        { q: 'Peut-on automatiser avec Excel, Zapier, Make ou n8n ?', a: `Oui, ces outils servent à cela, et commencer avec ce que l’on a déjà est souvent raisonnable. Deux questions à se poser, quel que soit l’outil : qui s’en occupe quand un lien casse, et où est la trace de ce qui a été fait ? Quand la tâche revient tous les jours et touche vos ventes ou votre stock, il lui faut des contrôles, un journal et un responsable, quelle que soit la façon dont elle est construite.` },
        { q: 'Que faut-il mesurer avant et après une automatisation ?', a: `Cinq chiffres : le nombre de fois par semaine, le temps par fois, le délai entre la demande et la fin de la tâche, les erreurs trouvées, et, après la mise en service, le nombre de cas revenus à une personne. On les relève avant de construire, puis à la même fréquence après. Sans chiffre de départ, personne ne peut dire ce qui a changé.` },
        { q: 'Qu’est-ce qui fait échouer un projet d’automatisation ?', a: `Trois choses reviennent. Automatiser un processus qui marchait déjà mal à la main. Ne nommer aucun responsable, si bien que personne ne sait pourquoi une règle existe ni qui la change. Et ne tenir aucun journal, si bien qu’une erreur ne s’explique pas. Viennent ensuite : commencer par l’IA, vouloir tout automatiser d’un coup, et garder l’ancienne façon à côté de la nouvelle.` },
        { q: 'Qui peut automatiser les processus d’une entreprise en Algérie ?', a: `Cela dépend de ce qu’il y a à faire. Pour régler un logiciel du marché, son intégrateur. Pour relier vos logiciels, construire un logiciel sur mesure ou y ajouter de l’IA, une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une plateforme web ou un système d’IA. Cette page renvoie à des listes sourcées d’entreprises d’IA, d’entreprises informatiques, de logiciels ERP et de logiciels CRM en Algérie, qui ne classent personne.` },
        { q: 'Combien coûte l’automatisation d’une entreprise ?', a: `Cette page ne donne aucun prix, parce qu’il dépend de la tâche, du nombre de logiciels à relier et de la place de l’IA. Il s’écrit avant de signer, à côté de la liste de ce qui est compris. Pour comparer deux propositions, comparez d’abord ce qu’elles listent : la tâche décrite, les logiciels reliés, les contrôles, l’écran d’approbation, le journal, et à qui appartiennent le code et les comptes.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Une donnée saisie une fois, et une règle écrite là où la mémoire fait défaut.' },
      { after: 6, text: 'La règle travaille sur ce qui arrive rangé, l’IA sur ce qui arrive libre.' },
    ],
    cta: { eyebrow: 'Automatiser le travail de votre entreprise', title: 'Parlons de la tâche qui vous prend le plus de temps', body: 'Envoyez trois lignes : la tâche qui vous prend le plus de temps, combien de fois par semaine elle revient, et les logiciels que vous utilisez. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.agent, kind: 'Agent IA', name: 'Mettre un agent IA dans son entreprise : par où commencer' },
      { href: L.mails, kind: 'IA et e-mails', name: 'L’IA pour trier les mails et préparer les réponses' },
      { href: L.gescom, kind: 'Gestion commerciale', name: 'Du devis à la facture, sans ressaisie' },
      { href: L.backoffice, kind: 'Agent IA et ERP', name: 'Ce qu’un agent IA a le droit de faire dans votre back-office' },
      { href: L.api, kind: 'Intégration', name: 'Relier une application au logiciel existant' },
      { href: L.lire, kind: 'Documents', name: 'Lire les factures et les bons de commande par IA' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.listIa, kind: 'Liste', name: 'Entreprises d’IA en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.ai, kind: 'Services', name: 'Systèmes d’IA' },
      { href: L.contact, kind: 'Contact', name: 'Parler de la tâche qui vous prend le plus de temps' },
    ] },
  },

  en: {
    kind: 'Business automation · Tasks, rules, AI · Algeria · 2027', title: 'Business automation in Algeria (2027): which tasks to automate first, and how it is actually built',
    dek: 'Business automation in Algeria: where to start when the same figures are typed three times, reminders depend on one person’s memory, the Monday report takes half a day and approvals wait in a chat on a phone. Three criteria to choose the first task, linking the software you already have, where a rule is enough, where AI helps and where it does not, the human approval, the log, what to measure, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '17 min read', author: 'Symloop', about: ['Business automation', 'Business process automation', 'Automating tasks in a company', 'Automating your business', 'Automating your business with AI', 'AI business automation', 'Automation company in Algeria'],
    intro: [
      `**Business automation means handing to software the tasks that are always repeated in the same way, so that people keep the ones that need judgement.** It is not, first of all, a matter of AI. In many companies the time goes elsewhere: the same figures typed three times, reminders that depend on one person’s memory, a Monday report that takes half a day to assemble, and approvals that wait in a chat on a phone.`,
      `This page is for the owner of a company in Algeria, or the founder living abroad, who searches for “business automation”, “automate my business” or “automate my business with AI”, and who wants to know which task to start with and how it is actually built. It talks about ordinary work first, and about AI second. **It gives no price and promises no result; every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'The short answer: which tasks to automate first in a company', body: [
        `You do not start with the most painful task, nor with the one everybody talks about. You start with the one that comes back often, follows a clear rule, and where a mistake can be put right.`,
      ], list: [
        `**Three criteria.** The volume: how many hours a week. The clarity of the rule: can it be written in a few lines? The cost of a mistake: is it easy to put right?`,
        `**Write the task down before automating it.** As it is really done, step by step. A process that works badly by hand will work badly faster once it is automated.`,
        `**Link before you replace.** The software you already have holds your data. Getting it to talk often takes less effort than changing everything.`,
        `**One piece of data, typed once.** The order is typed once; the delivery note, the invoice and the report follow from it.`,
        `**A rule when the rule is clear, AI when the document is free-form.** A reminder on a fixed date is a rule. Reading a purchase order received as a photo is a job for AI.`,
        `**A person approves what commits the company.** On a screen made for it, with written thresholds, not in a chat.`,
        `**A log.** Every automatic action is recorded: what, when, on which data, by which rule.`,
        `**Measure before and after.** The time spent, the number of times, the mistakes found. Without a starting figure, nobody will know what the automation changed.`,
        `**Who can build it in Algeria.** To configure an off-the-shelf product, its integrator. To link your programs together, build custom software or add AI to it, a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a web platform or an AI system; this page also points to sourced lists of companies, with no ranking.`,
      ], after: [
        `Whether you searched for “business automation”, “business process automation”, “automating tasks in a company”, “automate my business” or “AI business automation”, the rest of the page details each point.`,
      ] },
      { heading: 'Four scenes many companies will recognise', body: [
        `Here is a constructed company that many will recognise: a wholesaler, about fifteen people, an invoicing program, Excel files and a group chat on a phone. Everything in it is invented: it is a constructed example.`,
      ], list: [
        `**The same figures, three times.** The customer sends an order. The assistant types it into a file. The storekeeper types it again into the delivery note. The accountant types it again into the invoice. Then somebody copies it into the sales spreadsheet. Each copy is a chance to slip by one line.`,
        `**Reminders in one person’s head.** One person knows which customers have not paid, and when to call them back. When that person is on leave, nobody sends a reminder.`,
        `**The Monday report.** Every Monday morning, somebody opens four files, copies totals, pastes them into a fifth and sends it to the manager. It takes half a day, and the report talks about last week.`,
        `**Approvals in a chat.** A purchase request goes into a group on a phone. It sinks under forty messages. Three days later, somebody asks: “is it approved or not?”`,
      ], after: [
        `None of these scenes calls for artificial intelligence. They call for data typed once to arrive where it is needed, and for a written rule to do what memory does badly.`,
        `That is why this page starts with ordinary work. AI comes further down, in its place.`,
      ] },
      { heading: 'What automating means: a rule, a link between programs, or AI', body: [
        `The word “automation” covers three different things. Mixing them up is a frequent cause of disappointing projects.`,
      ], list: [
        `**A rule.** “If an invoice has been overdue for seven days and is not paid, send a reminder.” One condition, one action. It always does the same thing, and you can read it. The seven days are a constructed example.`,
        `**A link between programs.** Also called an integration. Two programs exchange a piece of data without anybody retyping it: the order recorded here creates the delivery note there.`,
        `**AI.** A model that reads a free-form text or document and gets something out of it: the fields of a purchase order, the subject of an e-mail, a draft reply. It is useful when the rule cannot be written. It can be wrong, so somebody rereads it.`,
      ], after: [
        `A fourth word is around: the AI agent. It is a program that chains several actions by itself, with tools. It comes after the other three, once the data is in a system and the rules are written. It has its own pages: [putting an AI agent in your company](${L.agent}) and [what an agent is allowed to do in the back office](${L.backoffice}).`,
        `The practical rule fits in one sentence: the simplest solution that does the job. A written rule before AI, and reread AI before AI on its own.`,
      ] },
      { heading: 'Three criteria to choose the first task: volume, clarity of the rule, cost of a mistake', body: [
        `List the tasks that come back every week. Then ask each of them three questions.`,
        `**Under the list, tick the tasks that exist in your company: the drawing places them on a map, ranks them, and circles the one to start with.**`,
      ], list: [
        `**The volume.** How many hours a week does this task take, everybody included? A task that comes back once a month can wait.`,
        `**The clarity of the rule.** Can you explain the task to a new employee in a few lines, without “it depends”? If so, the rule is clear. If every case is different, it is fuzzy.`,
        `**The cost of a mistake.** If the automation gets it wrong once, what happens? A wrong report is corrected when it is reread. A discount granted by mistake cannot be taken back.`,
      ], visual: 'taches', after: [
        `In this constructed example, six tasks of a fictional company receive a score: the hours per week, multiplied by the clarity of the rule (1 to 3), divided by the cost of a mistake (1 to 3). Retyping the order comes first, with 15: ten hours a week and a clear rule.`,
        `The Monday report follows, with 12, then the reminders, with 6. Sorting the requests received by e-mail gets 5: it takes time, but the rule is fuzzy. It is a job for AI, reread by a person.`,
        `Granting a discount to a customer gets 0.3. It stays with a person: few hours, a fuzzy rule, an expensive mistake. Automating everything is not the goal.`,
        `These figures and this formula were invented for the drawing. In your company the hours can be measured, and the list will be different. The way of sorting stays the same.`,
      ] },
      { heading: 'Before automating: write the task down as it is really done', body: [
        `Automating a process that works badly makes it work badly faster. Before any line of code, the task is written down. Not as it should be done: as it is done.`,
      ], list: [
        `**What triggers it.** An e-mail, a call, a date, a stock threshold.`,
        `**The steps, one by one.** With the person who does each of them, and the file or program they open.`,
        `**The data that moves from one step to the next.** And every place where somebody retypes it.`,
        `**The exceptions.** The customer who orders by phone, the product that is not in the catalogue, the manager who is away. They are what breaks an automation.`,
        `**How you know it is finished.** And who checks it.`,
      ], after: [
        `This exercise is done in one sitting, with the people who do the work. It often gives three results. A step nobody can justify: it is removed. A piece of data typed twice: you note where. A decision taken “out of habit”: it is written down, and it becomes a rule.`,
        `Sometimes it also shows that the task does not need automating, only simplifying. That is good news.`,
      ] },
      { heading: 'Link the software the company already has, before replacing it', body: [
        `Your company already has tools: an invoicing or sales management program, perhaps an ERP such as Odoo, Excel files, a mailbox, WhatsApp. Your data is in them. The first question is not “which new software should we buy”, but “can these tools talk to each other”.`,
      ], list: [
        `**The program has a door for other programs.** Developers call it an API. It is the cleanest case: another program can read from it and write to it, with access rights.`,
        `**The program exports and imports files.** An export every evening, picked up by another tool. It is less elegant, and it works.`,
        `**A scenario tool makes the link.** Zapier, Make or n8n, for example, are used to connect services with each other. Whatever the tool, you need to know who looks after it when a link breaks.`,
        `**None of the above.** The program is closed. What is left is to replace it, or to build what is missing next to it.`,
      ], after: [
        `Linking has two advantages: nobody changes their habits overnight, and a result shows quickly. Replacing is justified when the tool can neither export nor receive data, or when the company has grown beyond what it can do.`,
        `The ways of linking an application to an existing program are detailed here: [integrating the existing software through an API](${L.api}).`,
      ] },
      { heading: 'One order, three ways of handling it: by hand, by a rule, by AI with approval', body: [
        `Take one single task: recording a customer’s order. Done by hand, it is the one that makes people type the same figures three times.`,
        `The principle to aim for is simple: **one piece of data, typed once**. The order enters the software once. The delivery note, the invoice, the stock and the report pick it up. This path from quote to invoice with no retyping is the heart of a [sales management program](${L.gescom}).`,
        `What remains is how the order gets in. There are three ways.`,
        `**Choose a way of handling the order: the drawing shows what arrives, who acts at each step, and what stays with a person.**`,
      ], visual: 'chemins', after: [
        `**By hand.** A person reads the purchase order received as a PDF, then types it into the delivery note, the invoice and the spreadsheet. Three retypings, no check, no trace.`,
        `**By a rule.** The order arrives in a form, field by field. A rule checks that the customer exists, that there is enough stock and that the total is right. It writes the order once and records each step. A person only sees the exceptions. This assumes the order always arrives in the same shape.`,
        `**By AI, with approval.** The purchase order arrives as a PDF or a photo, and each customer has their own layout. The AI reads it and proposes the fields. A rule checks them. A person sees the document and the fields side by side, corrects if needed, and approves. Nothing is written before that.`,
        `The lesson of the drawing: the rule works on what arrives in fields, AI on what arrives free-form. If you can make your orders arrive in fields, through a form or a customer portal, you do not need AI for this task. This order and this company are constructed examples.`,
      ] },
      { heading: 'Where a simple rule is enough', body: [
        `A large part of the repetitive work of an office is settled with rules that can be read. Here are eight.`,
      ], list: [
        `**Reminders on a fixed date.** An overdue, unpaid invoice triggers a reminder, then a second one, then an alert to a person.`,
        `**Due dates.** A contract, an insurance policy, a subscription: the software warns before the date, not after.`,
        `**Routing.** A request from the “quote” form goes to the salesperson; a “complaint” request goes to customer service.`,
        `**Numbering and templates.** A document takes its number and its layout by itself.`,
        `**Thresholds.** A stock that falls under its minimum creates an alert or an order proposal.`,
        `**Reports at a fixed time.** The same figures, taken from the same places, sent on the same day.`,
        `**Acknowledgements.** The customer who writes receives at once a reply that says what will happen.`,
        `**Follow-up tasks.** A delivered order creates, a few days later, a reminder to ask whether all is well.`,
      ], after: [
        `A good rule has three qualities. It can be written in one sentence. It has an owner, who knows why it exists. And it has a way out: what does it do when the case does not look like the others? The answer is almost always “it hands it to a person”.`,
        `Quote follow-ups and the tracking of payments have their own page: see the [sales management program](${L.gescom}).`,
      ] },
      { heading: 'Where AI is useful: reading, sorting, drafting', body: [
        `AI becomes useful when what arrives has no fixed shape: a text written by a customer, a scanned document, a photo. Nobody can write a rule for every layout. It then does four jobs.`,
      ], list: [
        `**Reading documents.** A purchase order, a supplier invoice, a document received as a photo: the AI pulls out the fields, and a rule checks them. The detail is here: [reading invoices and purchase orders with AI](${L.lire}).`,
        `**Sorting requests.** Two hundred messages arrive in a shared mailbox. The AI recognises a quote request, a complaint, a job application, and sends it to the right person. See [AI to answer e-mails](${L.mails}). The number of messages is a constructed example.`,
        `**Writing a draft.** A reply, minutes of a meeting, a summary of a file. A person rereads it and sends it under their own name.`,
        `**Searching your documents.** Finding the right procedure or the right contract from a question asked in everyday language, with the page quoted.`,
      ], after: [
        `In all four cases, the AI prepares and a person decides. That is what makes it safe to use from the first day.`,
        `One question comes before starting: where do your documents go when the AI reads them? For sensitive data, a private language model can be installed on your servers or in Europe. This is decided before, not after.`,
      ] },
      { heading: 'Where AI is not the right answer', body: [
        `AI is in fashion, so people want to put it everywhere. Here are five places where it does not help, or not yet.`,
      ], list: [
        `**Calculations.** A total, a discount from a scale, a stock level. A rule gets them right every time. A language model can get a digit wrong.`,
        `**What already has a clear rule.** If the task can be explained in a few lines, write the rule. It will always do the same thing, and you will be able to read it.`,
        `**Decisions that commit the company.** Granting credit, setting a price, turning down a customer. AI can prepare the file. A person signs.`,
        `**A process that is written nowhere.** If nobody can say how the task is done, AI will not guess it. Write it down first.`,
        `**Scattered data.** If the information lives in notebooks and messages, there is nothing to read. Put it in a system first.`,
      ], after: [
        `This is also what separates this page from the ones about AI agents. An agent that acts by itself in your software assumes that everything above exists: data in a system, written rules, approvals, a log. When that is the case, see [where to start with an AI agent](${L.agent}).`,
      ] },
      { heading: 'The human approval: where to place it, and on which screen', body: [
        `Automating does not mean removing people. It means keeping the decisions for them, and taking the copying away. The approval still has to sit in the right place.`,
      ], list: [
        `**Before what cannot be undone.** A payment, something sent to the customer, an order to a supplier, a deletion.`,
        `**Above a written threshold.** Under a certain amount, the request goes through by itself. Above it, it waits for a person. The threshold is chosen, and revised.`,
        `**On a screen made for it.** The person sees the request, the documents, what the rule or the AI proposes, and two buttons. Not a message lost in a chat.`,
        `**With a stand-in.** If the approver is away, the request goes to somebody else after a written delay. Otherwise the automation stops at the first holiday.`,
        `**With a trace.** Who approved, when, and what they saw at that moment.`,
      ], after: [
        `At the start, everything is approved by a person. Once you have seen, over several weeks, that the rule or the AI proposes correctly, the threshold is raised. You never start the other way round.`,
        `The limits, approvals and rights of a program that writes into your software are detailed here: [what an agent is allowed to do](${L.backoffice}).`,
      ] },
      { heading: 'The log: knowing what was done, and by whom or by what', body: [
        `When a person makes a mistake, you can ask them what happened. An automation does not answer. It needs a log.`,
      ], list: [
        `**Every action is recorded.** What, when, on which data, triggered by which rule.`,
        `**Before and after.** If a value was changed, the log keeps the old one.`,
        `**What the AI read and proposed.** And what a person corrected before approving.`,
        `**The failures.** A message that did not leave, a program that did not answer. A silent failure is worse than a task done by hand.`,
        `**An alert to a named person.** When something breaks, somebody knows the same day.`,
      ], after: [
        `The log is used three times. The day a customer disputes something. The day a figure looks wrong. And every month, to see how many cases went back to a person: it is a good measure of the health of an automation.`,
      ] },
      { heading: 'How many times a week? Where a rule is no longer enough, and a link takes over', body: [
        `Not every repetitive task deserves the same effort. It depends on how often it comes back.`,
        `A simple rule, set in a tool you already have, takes away part of the work: a person still looks at each case. A link between programs takes away nearly all of it, but it has to be built and watched.`,
        `**Change the number of times a week: the drawing compares the time spent by hand, with a simple rule, and with a link between programs.**`,
      ], visual: 'seuil', after: [
        `In this constructed example: by hand, the task takes 6 minutes each time. With a simple rule, 2 minutes each time, plus 30 minutes a week to look after it. With a link between programs, half a minute each time, plus 100 minutes a week to watch it and deal with the exceptions.`,
        `At 20 times a week, that gives 120 minutes by hand, 70 with a rule and 110 with a link: the rule is enough. Up to 4 times a week, doing it by hand stays the shortest. From 48 times a week, the link moves ahead.`,
        `These figures are invented, and the time spent building is not in them. What the drawing shows is the shape: a rare task does not deserve a project, a daily task deserves better than a quick fix.`,
      ] },
      { heading: 'What to measure before, and what to measure after', body: [
        `Without a starting figure, an automation can only be judged by impression. So you measure before building, for two to four weeks. That length is a constructed example: it depends on the task.`,
      ], list: [
        `**The number of times.** How many orders, reminders, requests per week.`,
        `**The time each one takes.** Measured on a few real cases, not estimated from memory.`,
        `**The delay.** Between the arrival of the request and the end of the task. In a constructed example, an approval takes two minutes of work and three days of waiting.`,
        `**The mistakes found.** An invoice redone, a wrong delivery, a reminder sent to a customer who had paid.`,
        `**The cases that went back to a person.** After going live: how many times the rule or the AI handed over, and why.`,
      ], after: [
        `After going live, the same figures are taken again, at the same rhythm. If the time went down but the mistakes went up, the automation is not finished.`,
        `One last point matters: what people do with the time given back. If it goes into another round of copying, that is the next task on the list.`,
      ] },
      { heading: 'The Monday report, without assembling it', body: [
        `A report that takes half a day is often the sign that the figures live in several places. You do not automate it by copying faster. You replace it.`,
      ], list: [
        `**One definition per figure.** “Revenue”: invoiced or collected? With or without returns? As long as that is not written down, two people will produce two totals.`,
        `**One source per figure.** Each figure comes from one place, always the same.`,
        `**A fixed time.** The report builds itself, on Monday at opening time or every morning.`,
        `**The date of the data.** The report says how old its figures are. An old figure that looks fresh misleads more than it helps.`,
        `**An alert rather than a read.** What is out of the ordinary reaches the right person by itself.`,
      ], after: [
        `When the figures are up to date all the time, the Monday report becomes a screen the manager opens whenever they want: see [the manager’s dashboard](${L.tableau}).`,
      ] },
      { heading: 'Start with one task: a pilot, then the next one', body: [
        `A project that wants to automate everything at once gets bogged down. You choose one task, the one at the top of your list, and you take it all the way.`,
        `How long a pilot takes depends on the task and on the software to be linked; it is written down before starting, with the scope. Here are the six steps.`,
      ], ordered: [
        `**An owner.** A person in the company, not the provider. They know the task and decide the rules.`,
        `**A narrow scope.** One task, one department, one type of document. The exceptions stay manual at first.`,
        `**Both ways side by side.** For a while, the old way carries on next to the new one, and the results are compared.`,
        `**The switch.** When both give the same thing, the old way stops. Two ways that last mean twice the work.`,
        `**The measurement.** The same figures as before, read again a few weeks later.`,
        `**The next task.** The following one on the list, with what the first one taught.`,
      ] },
      { heading: 'Eight mistakes of an automation project', body: [
        `They come back from one project to the next, whatever the tool.`,
      ], list: [
        `**Automating a broken process.** The same mistakes, faster and in greater number.`,
        `**Starting with AI.** When a three-line rule did the job.`,
        `**No owner.** Nobody knows why the rule exists, nor who changes it when the company changes.`,
        `**No log.** A customer disputes something, and nobody can say what was sent, or when.`,
        `**No way out for exceptions.** The unexpected case is handled like the others, or blocks everything.`,
        `**Replacing what could have been linked.** Months of changing software for a copying problem.`,
        `**Keeping both ways.** The team keeps filling in the old file “just in case”.`,
        `**Measuring nothing.** Without a starting figure, the discussion about the result never ends.`,
      ] },
      { heading: 'A filled sheet: constructed example for a fictional company', body: [
        `Here is a one-page sheet, filled in for a company that does not exist. **Everything in it is invented, including the numbers**: it is the form that matters.`,
      ], list: [
        `**The company (fictional).** A spare-parts distributor, fifteen people, an invoicing program and Excel files.`,
        `**The task chosen.** Recording customer orders, today typed three times.`,
        `**Why that one.** Ten hours a week, a clear rule, a mistake that can be put right before delivery.`,
        `**What arrives.** Purchase orders as PDF files, and orders by phone.`,
        `**The way chosen.** A form for regular customers, so a rule. AI with approval for the PDF files. The phone stays manual.`,
        `**The software linked.** The form, the invoicing program and the sales spreadsheet, which is no longer filled in by hand.`,
        `**The checks.** Known customer, product in the catalogue, quantity in stock, correct total.`,
        `**The approval.** Every order read by the AI at first; then only those above a written threshold.`,
        `**The log.** For each order: where it came from, what was read, who approved, what was created.`,
        `**The owner.** The head of sales administration; her stand-in is named.`,
        `**The measurement.** Before: the number of orders, the time per order, the invoices redone. After: the same, plus the number of orders that went back to a person.`,
        `**What comes next.** The Monday report, which builds itself once the orders are in the system.`,
      ], after: [
        `This sheet is filled in before consulting a provider. If a line stays empty, that is the first thing to decide.`,
      ] },
      { heading: 'The best automation companies in Algeria: how to judge a provider', body: [
        `Which are the best automation companies in Algeria? We rank nobody here, and the answer depends on what there is to automate. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[AI companies in Algeria](${L.listIa}): to read documents, sort requests or write drafts with AI.`,
        `[IT companies in Algeria](${L.listIt}): to link your programs or have custom software built.`,
        `[ERP software in Algeria](${L.listErp}): if the right answer is a management program that brings sales, stock and purchases together.`,
        `[CRM software in Algeria](${L.listCrm}): to follow customers, quotes and reminders.`,
      ], after: [
        `To configure an off-the-shelf product, the integrator of that product is best placed. To link your programs together, build custom software or add AI to it, consult a software development company. Symloop is one of them.`,
        `To judge an automation company, five questions are worth more than a ranking.`,
      ], ordered: [
        `**Does it start with the task, or with the tool?** A serious company first asks how the work is done today.`,
        `**Does it offer to link before replacing?** And does it say clearly when that is not possible?`,
        `**Can it say where AI is useless?** The one that puts AI everywhere is selling a fashion.`,
        `**Does it show the approval screen and the log?** They are what lets you control an automation.`,
        `**Who owns the code, the accounts and the rules?** They should be in your company’s name.`,
      ] },
      { heading: 'Symloop: a company to consult to automate the work of your company', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. It builds custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Automating the work of a company means building software, and that is Symloop’s trade. Here is what you get when you work with it.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**A private language model for sensitive data.** For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The tasks to automate, the software to link and the place of AI are written down before signing, project by project, at Symloop as with any provider. So this page describes no offer: it gives you the list of points to get in writing.`,
        `Symloop is the right choice if you want custom software, a mobile app, a web platform, a SaaS or an AI system built. To install an off-the-shelf product with no development, its integrator is better placed.`,
        `For the detail: [custom software and web platforms](${L.soft}), [AI systems](${L.ai}), and [what you get when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the task that takes most of your time, how many times a week it comes back, and the software you use. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is business automation?', a: `It means handing to software the tasks that are always repeated in the same way: copying an order from one document to the next, sending a reminder for an overdue invoice, assembling a report, moving an approval request along. It takes three forms: a written rule, a link between two programs, or AI when the document has no fixed shape. People keep the decisions that need judgement.` },
        { q: 'Which tasks should a company automate first?', a: `The ones that combine three things: they take many hours a week, their rule can be explained in a few lines, and a mistake is easy to put right. Retyping orders, invoice reminders and the weekly report often fit. A decision that is rare, fuzzy and expensive when wrong, such as granting a discount, stays with a person. In the constructed example on this page, retyping the order comes first.` },
        { q: 'How do I automate my business if I am not technical?', a: `By starting without software. List the tasks that come back every week, note the time they take, and write the first one down as it is really done, step by step, with the people who do it. Name an owner. Only then ask a provider how to link the software you already have. Your role is to decide the rules, not to write the code.` },
        { q: 'Do I need AI to automate my business?', a: `Not to begin with. Many repetitive office tasks are settled with rules and links between programs. AI becomes useful when what arrives has no fixed shape: reading a purchase order received as a photo, sorting e-mails, writing a draft. It prepares, and a person approves. For calculations and decisions that commit the company, a rule or a person does better.` },
        { q: 'How do I automate my business with AI?', a: `By giving it precise jobs: reading documents and pulling out the fields, sorting incoming requests, writing drafts. Each time, a rule checks what the AI proposes, and a person approves before anything is written or sent. You start by having everything approved, then raise the threshold once you have seen that the proposals are right. For sensitive data, a private language model can be installed on your servers or in Europe.` },
        { q: 'Do we have to change software to automate?', a: `Not necessarily. The first question is whether your programs can talk to each other: through an API, through file exports and imports, or through a scenario tool. Linking keeps the team’s habits and gives a result quickly. Replacing is justified when the program is closed, or when the company has grown beyond what it can do.` },
        { q: 'What is the difference between a rule, an integration and an AI agent?', a: `A rule is one condition and one action: if an invoice is overdue, send a reminder. An integration, or link between programs, moves a piece of data from one program to another with no retyping. An AI agent chains several actions by itself, with tools and limits. It comes last: it assumes data in a system, written rules, approvals and a log.` },
        { q: 'Can we automate with Excel, Zapier, Make or n8n?', a: `Yes, these tools are used for that, and starting with what you already have is often reasonable. Two questions to ask, whatever the tool: who looks after it when a link breaks, and where is the trace of what was done? When the task comes back every day and touches your sales or your stock, it needs checks, a log and an owner, however it is built.` },
        { q: 'What should be measured before and after an automation?', a: `Five figures: the number of times a week, the time each one takes, the delay between the request and the end of the task, the mistakes found, and, after going live, the number of cases that went back to a person. They are taken before building, then at the same rhythm afterwards. Without a starting figure, nobody can say what changed.` },
        { q: 'What makes an automation project fail?', a: `Three things come back. Automating a process that already worked badly by hand. Naming no owner, so that nobody knows why a rule exists or who changes it. And keeping no log, so that a mistake cannot be explained. Then come: starting with AI, wanting to automate everything at once, and keeping the old way next to the new one.` },
        { q: 'Who can automate a company’s processes in Algeria?', a: `It depends on what there is to do. To configure an off-the-shelf product, its integrator. To link your programs, build custom software or add AI to it, a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a web platform or an AI system. This page points to sourced lists of AI companies, IT companies, ERP software and CRM software in Algeria, which rank nobody.` },
        { q: 'How much does it cost to automate a company?', a: `This page gives no price, because it depends on the task, on the number of programs to link and on the place of AI. It is written down before signing, next to the list of what is included. To compare two proposals, first compare what they list: the task described, the software linked, the checks, the approval screen, the log, and who owns the code and the accounts.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Data typed once, and a written rule where memory fails.' },
      { after: 6, text: 'The rule works on what arrives in fields, AI on what arrives free-form.' },
    ],
    cta: { eyebrow: 'Automating the work of your company', title: 'Let’s talk about the task that takes most of your time', body: 'Send three lines: the task that takes most of your time, how many times a week it comes back, and the software you use. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, the code and the accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.agent, kind: 'AI agent', name: 'Putting an AI agent in your company: where to start' },
      { href: L.mails, kind: 'AI and e-mail', name: 'AI to sort e-mails and prepare the replies' },
      { href: L.gescom, kind: 'Sales management', name: 'From quote to invoice, with no retyping' },
      { href: L.backoffice, kind: 'AI agent and ERP', name: 'What an AI agent is allowed to do in your back office' },
      { href: L.api, kind: 'Integration', name: 'Linking an application to the existing software' },
      { href: L.lire, kind: 'Documents', name: 'Reading invoices and purchase orders with AI' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you get: a written scope, demos, the code in your name' },
      { href: L.listIa, kind: 'List', name: 'AI companies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.ai, kind: 'Services', name: 'AI systems' },
      { href: L.contact, kind: 'Contact', name: 'Talk about the task that takes most of your time' },
    ] },
  },

  ar: {
    kind: `أتمتة المؤسسة · مهام، قواعد، ذكاء اصطناعي · الجزائر · ${I(2027)}`, title: 'أتمتة المؤسسة في الجزائر (2027): أي المهام تُؤتمَت أولاً، وكيف تُبنى فعلاً',
    dek: 'أتمتة المؤسسة في الجزائر: من أين تبدؤون حين تُكتب الأرقام نفسها ثلاث مرات، ويتوقف التذكير على ذاكرة شخص واحد، ويأخذ تقرير يوم الاثنين نصف يوم، وتنتظر الموافقات في محادثة على الهاتف. ثلاثة معايير لاختيار المهمة الأولى، وربط البرامج الموجودة عندكم، وأين تكفي القاعدة، وأين يفيد الذكاء الاصطناعي وأين لا يفيد، وموافقة الشخص، والسجلّ، وما الذي يُقاس، وأي الشركات تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(17)} دقيقة قراءة`, author: I('Symloop'), about: ['أتمتة المؤسسة', 'أتمتة الشركات', 'أتمتة الإجراءات في المؤسسة', 'أتمتة المهام في المؤسسة', 'أتمتة المؤسسة بالذكاء الاصطناعي', 'شركة أتمتة في الجزائر'],
    intro: [
      `**أتمتة المؤسسة: هي أن تُسنَد إلى برنامج المهام التي تتكرر دائماً بالطريقة نفسها، كي يحتفظ الأشخاص بالمهام التي تحتاج إلى تقدير.** وليست أولاً مسألة ذكاء اصطناعي. في مؤسسات كثيرة، يذهب الوقت في أشياء أخرى: الأرقام نفسها تُكتب ثلاث مرات، والتذكير يتوقف على ذاكرة شخص واحد، وتقرير يوم الاثنين يأخذ نصف يوم لتجميعه، والموافقات تنتظر في محادثة على الهاتف.`,
      `هذه الصفحة موجّهة إلى مسيّر مؤسسة في الجزائر، أو إلى مؤسِّس مقيم في الخارج، يبحث عن «أتمتة المؤسسة» أو «أتمتة الشركات» أو «أتمتة المؤسسة بالذكاء الاصطناعي»، ويريد أن يعرف بأي مهمة يبدأ وكيف يُبنى ذلك فعلاً. وهي تتحدث عن العمل العادي أولاً، وعن الذكاء الاصطناعي بعده. **لا تعطي أي سعر ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'الجواب المختصر: أي المهام تُؤتمَت أولاً في المؤسسة', body: [
        `لا نبدأ بالمهمة الأكثر إتعاباً، ولا بالمهمة التي يتحدث عنها الجميع. نبدأ بالمهمة التي تتكرر كثيراً، وتتبع قاعدة واضحة، ويُتدارك الخطأ فيها.`,
      ], list: [
        `**ثلاثة معايير.** الحجم: كم ساعة في الأسبوع. ووضوح القاعدة: هل تُكتب في بضعة أسطر؟ وكلفة الخطأ: هل يُتدارك بسهولة؟`,
        `**اكتبوا المهمة قبل أتمتتها.** كما تُنجَز فعلاً، خطوة خطوة. الإجراء الذي يسير سيئاً باليد سيسير سيئاً بسرعة أكبر بعد أتمتته.`,
        `**اربطوا قبل أن تستبدلوا.** البرامج الموجودة عندكم فيها بياناتكم. وجعلُها تتبادل البيانات يحتاج غالباً إلى جهد أقل من تغيير كل شيء.`,
        `**المعلومة تُدخَل مرة واحدة.** تُكتب الطلبية مرة واحدة؛ ومنها يخرج وصل التسليم والفاتورة والتقرير.`,
        `**قاعدة حين تكون القاعدة واضحة، وذكاء اصطناعي حين تكون الوثيقة حرة.** التذكير في تاريخ محدد قاعدة. وقراءة وصل طلبية يصل في صورة عمل للذكاء الاصطناعي.`,
        `**شخص يوافق على ما يُلزم المؤسسة.** على شاشة مخصَّصة لذلك، وبعتبات مكتوبة، لا في محادثة.`,
        `**سجلّ.** كل عملية آلية تُسجَّل: ماذا، ومتى، وعلى أي معلومة، وبأي قاعدة.`,
        `**القياس قبل وبعد.** الوقت المستغرَق، وعدد المرات، والأخطاء المكتشَفة. وبلا رقم في البداية، لن يعرف أحد ماذا غيّرت الأتمتة.`,
        `**من يستطيع بناءها في الجزائر.** لضبط برنامج جاهز، مُدمِج هذا البرنامج. ولربط برامجكم فيما بينها، أو بناء برنامج على المقاس، أو إضافة الذكاء الاصطناعي إليه، شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو منصة ويب أو نظام ذكاء اصطناعي؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر لشركات، دون ترتيب.`,
      ], after: [
        `سواء بحثتم عن «أتمتة المؤسسة» أو «أتمتة الشركات» أو «أتمتة الإجراءات في المؤسسة» أو «أتمتة المهام في المؤسسة» أو «أتمتة المؤسسة بالذكاء الاصطناعي»، فبقية الصفحة تفصّل كل نقطة.`,
      ] },
      { heading: 'أربعة مشاهد ستتعرّف عليها مؤسسات كثيرة', body: [
        `هذه مؤسسة متخيَّلة ستتعرّف عليها مؤسسات كثيرة: تاجر جملة، ونحو خمسة عشر شخصاً، وبرنامج فوترة، وملفات ${I('Excel')}، ومجموعة محادثة على الهاتف. كل ما فيها مخترَع: هي مثال مركّب.`,
      ], list: [
        `**الأرقام نفسها، ثلاث مرات.** يرسل الزبون طلبيته. تكتبها المساعدة في ملف. ويعيد أمين المخزن كتابتها في وصل التسليم. وتعيد المحاسِبة كتابتها في الفاتورة. ثم ينسخها أحدهم في جدول المبيعات. وكل نسخة فرصة للخطأ في سطر.`,
        `**التذكير في رأس شخص واحد.** شخص واحد يعرف أي الزبائن لم يدفعوا، ومتى يُتَّصل بهم. وحين يكون في عطلة، لا أحد يذكّر.`,
        `**تقرير يوم الاثنين.** كل يوم اثنين صباحاً، يفتح أحدهم أربعة ملفات، وينسخ منها المجاميع، ويلصقها في ملف خامس، ويرسله إلى المسيّر. يأخذ ذلك نصف يوم، والتقرير يتحدث عن الأسبوع الماضي.`,
        `**الموافقات في محادثة.** طلب شراء يُرسَل في مجموعة على الهاتف. ثم يغيب تحت أربعين رسالة. وبعد ثلاثة أيام، يسأل أحدهم: «هل وافقتم أم لا؟»`,
      ], after: [
        `لا مشهد من هذه المشاهد يحتاج إلى ذكاء اصطناعي. هي تحتاج إلى أن تصل المعلومة التي أُدخلت مرة واحدة إلى حيث تُطلَب، وإلى قاعدة مكتوبة تقوم بما لا تُحسنه الذاكرة.`,
        `لذلك تبدأ هذه الصفحة بالعمل العادي. والذكاء الاصطناعي يأتي بعد ذلك، في مكانه.`,
      ] },
      { heading: 'ماذا تعني الأتمتة: قاعدة، أو ربط بين البرامج، أو ذكاء اصطناعي', body: [
        `كلمة «الأتمتة» تغطي ثلاثة أشياء مختلفة. والخلط بينها سبب متكرر لمشاريع مخيِّبة.`,
      ], list: [
        `**قاعدة.** «إذا حلّ أجل فاتورة منذ سبعة أيام ولم تُدفَع، يُرسَل تذكير.» شرط واحد، وعمل واحد. تفعل دائماً الشيء نفسه، وتستطيعون قراءتها. والأيام السبعة مثال مركّب.`,
        `**ربط بين البرامج.** ويسمّى أيضاً التكامل. برنامجان يتبادلان معلومة دون أن يعيد أحد كتابتها: الطلبية المسجَّلة هنا تُنشئ وصل التسليم هناك.`,
        `**ذكاء اصطناعي.** نموذج يقرأ نصاً أو وثيقة حرة ويستخرج منها شيئاً: خانات وصل طلبية، أو موضوع رسالة، أو مسودّة رد. يفيد حين لا تُكتب القاعدة. وقد يخطئ، فيُراجَع عمله.`,
      ], after: [
        `وهناك كلمة رابعة متداولة: وكيل الذكاء الاصطناعي. هو برنامج ينفّذ عدة أعمال متتالية وحده، بأدوات. ويأتي بعد الثلاثة الأخرى، حين تكون البيانات في نظام والقواعد مكتوبة. وله صفحاته: [وضع وكيل ذكاء اصطناعي في مؤسستكم](${L.agent}) و[ما يحق للوكيل فعله في برامج التسيير](${L.backoffice}).`,
        `والقاعدة العملية جملة واحدة: أبسط حل يُنجز العمل. قاعدة مكتوبة قبل الذكاء الاصطناعي، وذكاء اصطناعي يُراجَع قبل ذكاء اصطناعي يعمل وحده.`,
      ] },
      { heading: 'ثلاثة معايير لاختيار المهمة الأولى: الحجم، ووضوح القاعدة، وكلفة الخطأ', body: [
        `اكتبوا قائمة المهام التي تتكرر كل أسبوع. ثم اطرحوا على كل واحدة ثلاثة أسئلة.`,
        `**تحت القائمة، اختاروا المهام الموجودة عندكم: يضعها الرسم على خريطة، ويرتّبها، ويحيط بدائرة المهمة التي تبدؤون بها.**`,
      ], list: [
        `**الحجم.** كم ساعة في الأسبوع تأخذ هذه المهمة، من كل الأشخاص معاً؟ المهمة التي تتكرر مرة في الشهر تستطيع أن تنتظر.`,
        `**وضوح القاعدة.** هل تستطيعون شرح المهمة لموظف جديد في بضعة أسطر، دون «حسب الحالة»؟ إن كان نعم، فالقاعدة واضحة. وإن كانت كل حالة مختلفة، فهي غير واضحة.`,
        `**كلفة الخطأ.** إن أخطأت الأتمتة مرة، ماذا يحدث؟ التقرير الخاطئ يُصحَّح عند المراجعة. والتخفيض الممنوح خطأً لا يُستَرجع.`,
      ], visual: 'taches', after: [
        `في هذا المثال، وهو مثال مركّب، تحصل ست مهام في مؤسسة متخيَّلة على نتيجة: الساعات في الأسبوع، مضروبة في وضوح القاعدة (من ${I(1)} إلى ${I(3)})، مقسومة على كلفة الخطأ (من ${I(1)} إلى ${I(3)}). إعادة إدخال الطلبية تأتي أولاً، بنتيجة ${I(15)}: عشر ساعات في الأسبوع وقاعدة واضحة.`,
        `ويليها تقرير يوم الاثنين، بنتيجة ${I(12)}، ثم التذكير بالفواتير، بنتيجة ${I(6)}. وفرز الطلبات الواردة بالبريد الإلكتروني يحصل على ${I(5)}: يأخذ وقتاً، لكن قاعدته غير واضحة. هو عمل للذكاء الاصطناعي، يراجعه شخص.`,
        `ومنح تخفيض لزبون يحصل على ${I('0.3')}. يبقى عند شخص: ساعات قليلة، وقاعدة غير واضحة، وخطأ مكلِّف. فأتمتة كل شيء ليست الهدف.`,
        `هذه الأرقام وهذه المعادلة مخترَعة من أجل الرسم. عندكم، الساعات تُقاس، والقائمة ستكون مختلفة. أما طريقة الفرز فتبقى نفسها.`,
      ] },
      { heading: 'قبل الأتمتة: اكتبوا المهمة كما تُنجَز فعلاً', body: [
        `أتمتة إجراء يسير سيئاً تجعله يسير سيئاً بسرعة أكبر. قبل أي سطر من الكود، تُكتب المهمة. لا كما يجب أن تُنجَز: كما تُنجَز.`,
      ], list: [
        `**ما الذي يُطلقها.** رسالة، أو اتصال، أو تاريخ، أو عتبة مخزون.`,
        `**الخطوات، واحدة واحدة.** مع الشخص الذي ينجز كل واحدة، والملف أو البرنامج الذي يفتحه.`,
        `**البيانات التي تنتقل من خطوة إلى أخرى.** وكل موضع يعيد فيه أحدهم كتابتها.`,
        `**الاستثناءات.** الزبون الذي يطلب بالهاتف، والمنتَج غير الموجود في القائمة، والمسؤول الغائب. هي التي تكسر الأتمتة.`,
        `**كيف يُعرَف أنها انتهت.** ومن يتحقق من ذلك.`,
      ], after: [
        `يُنجَز هذا التمرين في جلسة واحدة، مع الأشخاص الذين يقومون بالعمل. ويعطي غالباً ثلاث نتائج. خطوة لا يستطيع أحد تبريرها: تُحذَف. ومعلومة تُكتب مرتين: يُسجَّل أين. وقرار يُتَّخذ «بالعادة»: يُكتب، فيصير قاعدة.`,
        `وأحياناً يُظهر أيضاً أن المهمة لا تحتاج إلى أتمتة، بل إلى تبسيط فقط. وهذا خبر جيد.`,
      ] },
      { heading: 'اربطوا البرامج الموجودة في المؤسسة، قبل أن تستبدلوها', body: [
        `في مؤسستكم أدوات موجودة: برنامج فوترة أو تسيير تجاري، وربما ${I('ERP')} مثل ${I('Odoo')}، وملفات ${I('Excel')}، وبريد إلكتروني، و${I('WhatsApp')}. بياناتكم فيها. والسؤال الأول ليس «أي برنامج جديد نشتري»، بل «هل تستطيع هذه الأدوات أن تتبادل البيانات».`,
      ], list: [
        `**للبرنامج باب تدخل منه برامج أخرى.** يسمّيه المطوّرون ${I('API')}. هي الحالة الأنظف: برنامج آخر يستطيع أن يقرأ منه ويكتب فيه، بصلاحيات.`,
        `**البرنامج يصدّر ملفات ويستوردها.** تصدير كل مساء، تأخذه أداة أخرى. هو أقل أناقة، ويعمل.`,
        `**أداة سيناريوهات تقوم بالربط.** ${I('Zapier')} أو ${I('Make')} أو ${I('n8n')} مثلاً تُستعمل لربط الخدمات فيما بينها. وأياً كانت الأداة، يجب أن يُعرَف من يعتني بها حين ينقطع رابط.`,
        `**لا شيء من هذا.** البرنامج مغلق. فيبقى استبداله، أو بناء ما ينقص بجانبه.`,
      ], after: [
        `للربط فائدتان: لا أحد يغيّر عاداته دفعة واحدة، والنتيجة تظهر بسرعة. والاستبدال مبرَّر حين لا تستطيع الأداة تصدير البيانات ولا استقبالها، أو حين كبرت المؤسسة أكثر مما تستطيعه.`,
        `وطرق ربط تطبيق ببرنامج موجود مفصَّلة هنا: [ربط البرنامج الموجود عبر ${I('API')}](${L.api}).`,
      ] },
      { heading: 'طلبية واحدة، وثلاث طرق لمعالجتها: باليد، أو بقاعدة، أو بالذكاء الاصطناعي مع موافقة', body: [
        `لنأخذ مهمة واحدة: تسجيل طلبية زبون. هي التي تجعل الأرقام نفسها تُكتب ثلاث مرات حين تُنجَز باليد.`,
        `المبدأ المطلوب بسيط: **المعلومة تُدخَل مرة واحدة**. تدخل الطلبية البرنامج مرة واحدة. ثم يأخذها وصل التسليم والفاتورة والمخزون والتقرير. وهذا الانتقال من عرض السعر إلى الفاتورة دون إعادة إدخال هو قلب [برنامج التسيير التجاري](${L.gescom}).`,
        `يبقى أن نعرف كيف تدخل الطلبية. وهناك ثلاث طرق.`,
        `**اختاروا طريقة لمعالجة الطلبية: يُظهر الرسم ما الذي يصل، ومن يعمل في كل خطوة، وما يبقى عند شخص.**`,
      ], visual: 'chemins', after: [
        `**باليد.** شخص يقرأ وصل الطلبية الذي وصل في ملف ${I('PDF')}، ثم يكتبه في وصل التسليم، وفي الفاتورة، وفي الجدول. ثلاث مرات من إعادة الإدخال، بلا تحقق، وبلا أثر.`,
        `**بقاعدة.** تصل الطلبية في استمارة، خانة خانة. قاعدة تتحقق من أن الزبون موجود، وأن المخزون كافٍ، وأن المجموع صحيح. تكتب الطلبية مرة واحدة وتسجّل كل خطوة. ولا يرى الشخص إلا الاستثناءات. وهذا يفترض أن تصل الطلبية دائماً بالشكل نفسه.`,
        `**بالذكاء الاصطناعي مع موافقة.** يصل وصل الطلبية في ملف ${I('PDF')} أو صورة، ولكل زبون شكله. يقرؤه الذكاء الاصطناعي ويقترح الخانات. وقاعدة تتحقق منها. وشخص يرى الوثيقة والخانات جنباً إلى جنب، فيصحّح إن لزم، ثم يوافق. ولا يُكتب شيء قبل ذلك.`,
        `درس الرسم: القاعدة تعمل على ما يصل مرتَّباً، والذكاء الاصطناعي على ما يصل حراً. فإن استطعتم أن تجعلوا طلبياتكم تصل مرتَّبة، باستمارة أو بفضاء للزبائن، فلا تحتاجون إلى ذكاء اصطناعي لهذه المهمة. وهذه الطلبية وهذه المؤسسة مثال مركّب.`,
      ] },
      { heading: 'أين تكفي قاعدة بسيطة', body: [
        `جزء كبير من العمل المتكرر في مكتب يُحَل بقواعد تستطيعون قراءتها. هذه ثمانٍ منها.`,
      ], list: [
        `**التذكير في تاريخ محدد.** فاتورة حلّ أجلها ولم تُدفَع تُطلق تذكيراً، ثم تذكيراً ثانياً، ثم تنبيهاً لشخص.`,
        `**المواعيد.** عقد، أو تأمين، أو اشتراك: البرنامج ينبّه قبل التاريخ، لا بعده.`,
        `**التوجيه.** الطلب الوارد من استمارة «عرض سعر» يذهب إلى التاجر؛ والطلب «شكوى» يذهب إلى مصلحة الزبائن.`,
        `**الترقيم والنماذج.** الوثيقة تأخذ رقمها وشكلها وحدها.`,
        `**العتبات.** المخزون الذي ينزل تحت حده الأدنى يُنشئ تنبيهاً أو اقتراح طلبية.`,
        `**التقارير في ساعة محددة.** الأرقام نفسها، تؤخذ من الأماكن نفسها، وتُرسَل في اليوم نفسه.`,
        `**إشعارات الاستلام.** الزبون الذي يكتب يستلم فوراً رداً يقول له ما الذي سيحدث.`,
        `**مهام المتابعة.** الطلبية المسلَّمة تُنشئ، بعد أيام، تذكيراً للسؤال هل كل شيء على ما يرام.`,
      ], after: [
        `للقاعدة الجيدة ثلاث صفات. تُكتب في جملة واحدة. ولها مسؤول يعرف لماذا وُجدت. ولها مخرج: ماذا تفعل حين لا تشبه الحالةُ غيرها؟ والجواب في أغلب الأحيان «تحيلها إلى شخص».`,
        `ومتابعة عروض الأسعار وتتبّع التسديدات لهما صفحتهما: انظروا [برنامج التسيير التجاري](${L.gescom}).`,
      ] },
      { heading: 'أين يفيد الذكاء الاصطناعي: القراءة، والفرز، والتحرير', body: [
        `يصير الذكاء الاصطناعي مفيداً حين لا يكون لما يصل شكل ثابت: نص كتبه زبون، أو وثيقة ممسوحة، أو صورة. لا يمكن كتابة قاعدة لكل شكل. وعندها يقدّم أربع خدمات.`,
      ], list: [
        `**قراءة الوثائق.** وصل طلبية، أو فاتورة مورّد، أو وثيقة تصل في صورة: يستخرج الذكاء الاصطناعي خاناتها، وقاعدة تتحقق منها. والتفصيل هنا: [قراءة الفواتير ووصولات الطلبيات بالذكاء الاصطناعي](${L.lire}).`,
        `**فرز الطلبات.** مئتا رسالة تصل إلى بريد مشترك. الذكاء الاصطناعي يتعرّف على طلب عرض سعر، أو شكوى، أو طلب توظيف، ويرسله إلى الشخص المناسب. انظروا [الذكاء الاصطناعي للرد على الرسائل](${L.mails}). وعدد الرسائل مثال مركّب.`,
        `**تحرير مسودّة.** رد، أو محضر، أو ملخّص ملف. يراجعها شخص ويرسلها باسمه.`,
        `**البحث في وثائقكم.** العثور على الإجراء الصحيح أو العقد الصحيح انطلاقاً من سؤال بلغة عادية، مع ذكر الصفحة.`,
      ], after: [
        `في الحالات الأربع، الذكاء الاصطناعي يحضّر وشخص يقرّر. وهذا ما يسمح باستعماله بأمان منذ اليوم الأول.`,
        `وسؤال يُطرح قبل البدء: أين تذهب وثائقكم حين يقرؤها الذكاء الاصطناعي؟ للبيانات الحساسة، يمكن تثبيت نموذج لغوي خاص على خوادمكم أو في أوروبا. ويُحسَم ذلك قبل البدء، لا بعده.`,
      ] },
      { heading: 'أين لا يكون الذكاء الاصطناعي هو الجواب الصحيح', body: [
        `الذكاء الاصطناعي رائج، فيُراد وضعه في كل مكان. هذه خمسة مواضع لا يفيد فيها، أو لا يفيد بعد.`,
      ], list: [
        `**الحسابات.** مجموع، أو تخفيض حسب سلّم، أو مخزون. القاعدة تحسبها صحيحة في كل مرة. والنموذج اللغوي قد يخطئ في رقم.`,
        `**ما له قاعدة واضحة أصلاً.** إن كانت المهمة تُشرَح في بضعة أسطر، فاكتبوا القاعدة. ستفعل دائماً الشيء نفسه، وتستطيعون قراءتها.`,
        `**القرارات التي تُلزم المؤسسة.** منح زبون أجلاً للدفع، أو تحديد سعر، أو رفض زبون. الذكاء الاصطناعي يستطيع تحضير الملف. وشخص يوقّع.`,
        `**إجراء غير مكتوب في أي مكان.** إن لم يستطع أحد أن يقول كيف تُنجَز المهمة، فلن يخمّنها الذكاء الاصطناعي. تُكتب أولاً.`,
        `**بيانات مبعثرة.** إن كانت المعلومة في دفاتر ورسائل، فلا شيء يُقرأ. توضع أولاً في نظام.`,
      ], after: [
        `وهذا أيضاً ما يفصل هذه الصفحة عن صفحات وكلاء الذكاء الاصطناعي. الوكيل الذي يعمل وحده في برامجكم يفترض وجود كل ما سبق: بيانات في نظام، وقواعد مكتوبة، وموافقات، وسجلّ. وحين يتوفر ذلك، انظروا [من أين تبدؤون مع وكيل ذكاء اصطناعي](${L.agent}).`,
      ] },
      { heading: 'موافقة الشخص: أين توضع، وعلى أي شاشة', body: [
        `الأتمتة لا تعني إبعاد الأشخاص. تعني أن تبقى لهم القرارات، وأن يُرفع عنهم النسخ. ويبقى أن توضع الموافقة في المكان الصحيح.`,
      ], list: [
        `**قبل ما لا يُستَرجع.** دفع، أو إرسال إلى الزبون، أو طلبية إلى مورّد، أو حذف.`,
        `**فوق عتبة مكتوبة.** تحت مبلغ معيّن، يمر الطلب وحده. وفوقه، ينتظر شخصاً. والعتبة تُختار، وتُراجَع.`,
        `**على شاشة مخصَّصة لذلك.** يرى الشخص الطلب، والوثائق، وما تقترحه القاعدة أو الذكاء الاصطناعي، وزرّين. لا رسالة ضائعة في محادثة.`,
        `**مع نائب.** إن غاب صاحب الموافقة، يذهب الطلب إلى شخص آخر بعد أجل مكتوب. وإلا توقفت الأتمتة عند أول عطلة.`,
        `**مع أثر.** من وافق، ومتى، وماذا رأى في تلك اللحظة.`,
      ], after: [
        `في البداية، يوافق شخص على كل شيء. وحين ترون، على مدى عدة أسابيع، أن القاعدة أو الذكاء الاصطناعي يقترحان الصواب، تُرفع العتبة. ولا يُبدأ أبداً بالعكس.`,
        `والحدود والموافقات وصلاحيات برنامج يكتب في برامجكم مفصَّلة هنا: [ما يحق للوكيل فعله](${L.backoffice}).`,
      ] },
      { heading: 'السجلّ: معرفة ما أُنجز، ومن أنجزه أو ما الذي أنجزه', body: [
        `حين يخطئ شخص، يمكن أن يُسأل عمّا حدث. والأتمتة لا تجيب. تحتاج إلى سجلّ.`,
      ], list: [
        `**كل عملية تُسجَّل.** ماذا، ومتى، وعلى أي معلومة، وبأي قاعدة.`,
        `**ما قبل وما بعد.** إن تغيّرت قيمة، يحتفظ السجلّ بالقيمة القديمة.`,
        `**ما قرأه الذكاء الاصطناعي وما اقترحه.** وما صحّحه شخص قبل الموافقة.`,
        `**الإخفاقات.** رسالة لم تُرسَل، أو برنامج لم يُجب. الإخفاق الصامت أسوأ من مهمة تُنجَز باليد.`,
        `**تنبيه لشخص مسمّى.** حين ينكسر شيء، يعلم به أحد في اليوم نفسه.`,
      ], after: [
        `يفيد السجلّ ثلاث مرات. يوم يعترض زبون. ويوم يبدو رقم خاطئاً. وكل شهر، لمعرفة كم حالة عادت إلى شخص: هو مقياس جيد لصحة الأتمتة.`,
      ] },
      { heading: 'كم مرة في الأسبوع؟ أين لا تكفي القاعدة، وأين يأخذ الربط مكانها', body: [
        `ليست كل المهام المتكررة تستحق الجهد نفسه. يتوقف ذلك على عدد مرات تكرارها.`,
        `القاعدة البسيطة، في أداة موجودة عندكم، ترفع جزءاً من العمل: يبقى شخص ينظر في كل حالة. والربط بين البرامج يرفع أغلبه، لكنه يُبنى ويُراقَب.`,
        `**غيّروا عدد المرات في الأسبوع: يقارن الرسم الوقت المستغرَق باليد، وبقاعدة بسيطة، وبربط بين البرامج.**`,
      ], visual: 'seuil', after: [
        `في هذا المثال، وهو مثال مركّب: باليد، تأخذ المهمة ${I(6)} دقائق في كل مرة. وبقاعدة بسيطة، دقيقتين في كل مرة، مع ${I(30)} دقيقة في الأسبوع للاعتناء بها. وبربط بين البرامج، نصف دقيقة في كل مرة، مع ${I(100)} دقيقة في الأسبوع لمراقبته ومعالجة الاستثناءات.`,
        `مع ${I(20)} مرة في الأسبوع، يعطي ذلك ${I(120)} دقيقة باليد، و${I(70)} بقاعدة، و${I(110)} بالربط: القاعدة تكفي. وإلى ${I(4)} مرات في الأسبوع، تبقى اليد هي الأقصر. وابتداءً من ${I(48)} مرة في الأسبوع، يتقدّم الربط.`,
        `هذه الأرقام مخترَعة، ووقت البناء غير محسوب فيها. وما يُظهره الرسم هو الشكل: المهمة النادرة لا تستحق مشروعاً، والمهمة اليومية تستحق أفضل من حل مرتجَل.`,
      ] },
      { heading: 'ماذا يُقاس قبل، وماذا يُقاس بعد', body: [
        `بلا رقم في البداية، لا يُحكَم على الأتمتة إلا بالانطباع. لذلك نقيس قبل البناء، مدة أسبوعين إلى أربعة أسابيع. وهذه المدة مثال مركّب: تتوقف على المهمة.`,
      ], list: [
        `**عدد المرات.** كم طلبية، وكم تذكيراً، وكم طلباً في الأسبوع.`,
        `**الوقت في كل مرة.** يُقاس على بضع حالات حقيقية، ولا يُقدَّر من الذاكرة.`,
        `**الأجل.** بين وصول الطلب ونهاية المهمة. في مثال مركّب، تأخذ الموافقة دقيقتين من العمل وثلاثة أيام من الانتظار.`,
        `**الأخطاء المكتشَفة.** فاتورة أُعيدت، أو تسليم خاطئ، أو تذكير أُرسل إلى زبون كان قد دفع.`,
        `**الحالات التي عادت إلى شخص.** بعد بدء التشغيل: كم مرة أحالت القاعدة أو الذكاء الاصطناعي الحالة، ولماذا.`,
      ], after: [
        `بعد بدء التشغيل، تؤخذ الأرقام نفسها، بالوتيرة نفسها. فإن نزل الوقت وصعدت الأخطاء، فالأتمتة لم تكتمل.`,
        `ونقطة أخيرة مهمة: ماذا يفعل الأشخاص بالوقت الذي عاد إليهم. إن ذهب في نسخ آخر، فتلك هي المهمة التالية في القائمة.`,
      ] },
      { heading: 'تقرير يوم الاثنين، دون تجميعه', body: [
        `التقرير الذي يأخذ نصف يوم علامة، في الغالب، على أن الأرقام تعيش في عدة أماكن. لا يُؤتمَت بنسخ أسرع. بل يُستبدَل.`,
      ], list: [
        `**تعريف واحد لكل رقم.** «رقم الأعمال»: المفوتَر أم المحصَّل؟ بالمرتجَعات أم بدونها؟ وما دام ذلك غير مكتوب، سيُخرج شخصان مجموعين.`,
        `**مصدر واحد لكل رقم.** كل رقم يأتي من مكان واحد، هو نفسه دائماً.`,
        `**ساعة محددة.** التقرير يُصنَع وحده، يوم الاثنين عند الافتتاح أو كل صباح.`,
        `**تاريخ البيانات.** التقرير يقول من أي يوم أرقامه. الرقم القديم الذي يبدو جديداً يضلّل أكثر مما يفيد.`,
        `**تنبيه بدل قراءة.** ما يخرج عن المعتاد يصل وحده إلى الشخص المناسب.`,
      ], after: [
        `وحين تكون الأرقام محدَّثة باستمرار، يصير تقرير يوم الاثنين شاشة يفتحها المسيّر متى شاء: انظروا [لوحة قيادة المسيّر](${L.tableau}).`,
      ] },
      { heading: 'البدء بمهمة واحدة: تجربة أولى، ثم المهمة التالية', body: [
        `المشروع الذي يريد أتمتة كل شيء دفعة واحدة يتعثّر. تُختار مهمة واحدة، هي الأولى في قائمتكم، وتُنجَز إلى آخرها.`,
        `ومدة التجربة تتوقف على المهمة وعلى البرامج التي تُربَط؛ وتُكتب قبل البدء، مع نطاق العمل. وهذه خطواتها الست.`,
      ], ordered: [
        `**مسؤول.** شخص من المؤسسة، لا المزوّد. يعرف المهمة ويقرّر القواعد.`,
        `**نطاق ضيق.** مهمة واحدة، ومصلحة واحدة، ونوع واحد من الوثائق. والاستثناءات تبقى باليد في البداية.`,
        `**الطريقتان جنباً إلى جنب.** لمدة، تستمر الطريقة القديمة بجانب الجديدة، وتُقارَن النتائج.`,
        `**الانتقال.** حين تعطي الطريقتان النتيجة نفسها، تُوقَف القديمة. طريقتان تدومان معناهما العمل مرتين.`,
        `**القياس.** الأرقام نفسها التي أُخذت قبل، تُقرأ من جديد بعد أسابيع.`,
        `**المهمة التالية.** التي تليها في القائمة، مع ما علّمته الأولى.`,
      ] },
      { heading: 'ثمانية أخطاء في مشروع أتمتة', body: [
        `تتكرر من مشروع إلى آخر، أياً كانت الأداة.`,
      ], list: [
        `**أتمتة إجراء مكسور.** الأخطاء نفسها، أسرع وأكثر.`,
        `**البدء بالذكاء الاصطناعي.** وقاعدة من ثلاثة أسطر كانت تكفي.`,
        `**لا مسؤول.** لا أحد يعرف لماذا وُجدت القاعدة، ولا من يغيّرها حين تتغيّر المؤسسة.`,
        `**لا سجلّ.** يعترض زبون، ولا أحد يستطيع أن يقول ما الذي أُرسل، ولا متى.`,
        `**لا مخرج للاستثناءات.** الحالة غير المتوقَّعة تُعالَج مثل غيرها، أو توقف كل شيء.`,
        `**استبدال ما كان يمكن ربطه.** أشهر من تغيير البرنامج من أجل مشكلة نسخ.`,
        `**الإبقاء على الطريقتين.** يواصل الفريق ملء الملف القديم «احتياطاً».`,
        `**عدم قياس أي شيء.** بلا رقم في البداية، لا ينتهي النقاش حول النتيجة.`,
      ] },
      { heading: 'بطاقة معبَّأة: مثال مركّب لمؤسسة متخيَّلة', body: [
        `هذه بطاقة من صفحة واحدة، معبَّأة لمؤسسة غير موجودة. **كل ما فيها مخترَع، بما في ذلك الأعداد**: هي مثال مركّب، والمهم هو الشكل.`,
      ], list: [
        `**المؤسسة (متخيَّلة).** موزّع قطع غيار، خمسة عشر شخصاً، برنامج فوترة وملفات ${I('Excel')}.`,
        `**المهمة المختارة.** تسجيل طلبيات الزبائن، وهي تُكتب اليوم ثلاث مرات.`,
        `**لماذا هذه.** عشر ساعات في الأسبوع، وقاعدة واضحة، وخطأ يُتدارك قبل التسليم.`,
        `**ما الذي يصل.** وصولات طلبيات في ملفات ${I('PDF')}، وطلبيات بالهاتف.`,
        `**الطريقة المختارة.** استمارة للزبائن الدائمين، أي قاعدة. والذكاء الاصطناعي مع موافقة لملفات ${I('PDF')}. والهاتف يبقى باليد.`,
        `**البرامج المربوطة.** الاستمارة، وبرنامج الفوترة، وجدول المبيعات الذي لم يعد يُملأ باليد.`,
        `**التحققات.** زبون معروف، ومنتَج في القائمة، وكمية في المخزون، ومجموع صحيح.`,
        `**الموافقة.** كل الطلبيات التي يقرؤها الذكاء الاصطناعي في البداية؛ ثم فقط ما فوق عتبة مكتوبة.`,
        `**السجلّ.** لكل طلبية: من أين جاءت، وما الذي قُرئ، ومن وافق، وما الذي أُنشئ.`,
        `**المسؤول.** مسؤولة إدارة المبيعات؛ ونائبها مسمّى.`,
        `**القياس.** قبل: عدد الطلبيات، والوقت لكل طلبية، والفواتير التي أُعيدت. وبعد: الأرقام نفسها، مع عدد الطلبيات التي عادت إلى شخص.`,
        `**ما يأتي بعد.** تقرير يوم الاثنين، الذي يُصنَع وحده حين تكون الطلبيات في النظام.`,
      ], after: [
        `تُعبَّأ هذه البطاقة قبل استشارة مزوّد. وإن بقي سطر فارغاً، فهو أول ما يجب حسمه.`,
      ] },
      { heading: 'أفضل شركات الأتمتة في الجزائر: كيف تحكمون على مزوّد', body: [
        `ما هي أفضل شركات الأتمتة في الجزائر؟ نحن لا نرتّب أحداً هنا، والجواب يتوقف على ما يُراد أتمتته. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات الذكاء الاصطناعي في الجزائر](${L.listIa}): لقراءة الوثائق، أو فرز الطلبات، أو تحرير المسودّات بالذكاء الاصطناعي.`,
        `[شركات المعلوماتية في الجزائر](${L.listIt}): لربط برامجكم أو لبناء برنامج على المقاس.`,
        `[برامج ${I('ERP')} في الجزائر](${L.listErp}): إن كان الجواب الصحيح برنامج تسيير يجمع المبيعات والمخزون والمشتريات.`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm}): لمتابعة الزبائن وعروض الأسعار والتذكير.`,
      ], after: [
        `لضبط برنامج جاهز، مُدمِج هذا البرنامج هو الأنسب. ولربط برامجكم فيما بينها، أو بناء برنامج على المقاس، أو إضافة الذكاء الاصطناعي إليه، استشيروا شركة تطوير برمجيات. و${I('Symloop')} واحدة منها.`,
        `وللحكم على شركة أتمتة، خمسة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل تبدأ بالمهمة، أم بالأداة؟** الشركة الجادة تسأل أولاً كيف يُنجَز العمل اليوم.`,
        `**هل تقترح الربط قبل الاستبدال؟** وهل تقول بوضوح متى لا يكون ذلك ممكناً؟`,
        `**هل تعرف أن تقول أين لا يفيد الذكاء الاصطناعي؟** التي تضع الذكاء الاصطناعي في كل مكان تبيع موضة.`,
        `**هل تُريكم شاشة الموافقة والسجلّ؟** هما ما يسمح بمراقبة الأتمتة.`,
        `**لمن الكود والحسابات والقواعد؟** يجب أن تكون باسم مؤسستكم.`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لأتمتة عمل مؤسستكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع. تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `أتمتة عمل مؤسسة معناها بناء برمجيات، وهذه مهنة ${I('Symloop')}. وهذا ما تستلمونه حين تعملون معها.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه، وما لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**نموذج لغوي خاص للبيانات الحساسة.** للبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `المهام التي تُؤتمَت، والبرامج التي تُربَط، ومكان الذكاء الاصطناعي تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي. أما لتثبيت برنامج جاهز دون تطوير، فمُدمِج ذلك البرنامج أنسب.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[أنظمة الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: المهمة التي تأخذ أكثر وقتكم، وكم مرة تتكرر في الأسبوع، والبرامج التي تستعملونها. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هي أتمتة المؤسسة؟', a: `هي أن تُسنَد إلى برنامج المهام التي تتكرر دائماً بالطريقة نفسها: نسخ طلبية من وثيقة إلى أخرى، والتذكير بفاتورة حلّ أجلها، وتجميع تقرير، وتمرير طلب موافقة. ولها ثلاثة أشكال: قاعدة مكتوبة، أو ربط بين برنامجين، أو ذكاء اصطناعي حين لا يكون للوثيقة شكل ثابت. ويحتفظ الأشخاص بالقرارات التي تحتاج إلى تقدير.` },
        { q: 'أي المهام تُؤتمَت أولاً في المؤسسة؟', a: `التي تجمع ثلاثة أشياء: تأخذ ساعات كثيرة في الأسبوع، وقاعدتها تُشرَح في بضعة أسطر، والخطأ فيها يُتدارك بسهولة. إعادة إدخال الطلبيات، والتذكير بالفواتير، والتقرير الأسبوعي تستجيب غالباً لذلك. أما القرار النادر، غير الواضح، والمكلِّف عند الخطأ، مثل منح تخفيض، فيبقى عند شخص. وفي مثال هذه الصفحة، وهو مثال مركّب، تأتي إعادة إدخال الطلبية أولاً.` },
        { q: 'كيف أُؤتمِت مؤسستي وأنا لست تقنياً؟', a: `بالبدء دون برنامج. اكتبوا قائمة المهام التي تتكرر كل أسبوع، وسجّلوا الوقت الذي تأخذه، واكتبوا الأولى كما تُنجَز فعلاً، خطوة خطوة، مع الأشخاص الذين ينجزونها. وعيّنوا مسؤولاً. وبعد ذلك فقط، اسألوا مزوّداً كيف تُربَط البرامج الموجودة عندكم. دوركم أن تقرّروا القواعد، لا أن تكتبوا الكود.` },
        { q: 'هل أحتاج إلى الذكاء الاصطناعي لأتمتة مؤسستي؟', a: `ليس في البداية. مهام متكررة كثيرة في المكتب تُحَل بقواعد وبربط بين البرامج. ويصير الذكاء الاصطناعي مفيداً حين لا يكون لما يصل شكل ثابت: قراءة وصل طلبية يصل في صورة، أو فرز الرسائل، أو تحرير مسودّة. هو يحضّر، وشخص يوافق. وللحسابات والقرارات التي تُلزم المؤسسة، القاعدة أو الشخص أفضل.` },
        { q: 'كيف تُؤتمَت المؤسسة بالذكاء الاصطناعي؟', a: `بإعطائه أعمالاً محددة: قراءة الوثائق واستخراج خاناتها، وفرز الطلبات الواردة، وتحرير المسودّات. وفي كل مرة، قاعدة تتحقق مما يقترحه، وشخص يوافق قبل أن يُكتب أو يُرسَل أي شيء. نبدأ بالموافقة على كل شيء، ثم نرفع العتبة حين نرى أن الاقتراحات صحيحة. وللبيانات الحساسة، يمكن تثبيت نموذج لغوي خاص على خوادمكم أو في أوروبا.` },
        { q: 'هل يجب تغيير البرنامج من أجل الأتمتة؟', a: `ليس بالضرورة. السؤال الأول هو هل تستطيع برامجكم أن تتبادل البيانات: عبر ${I('API')}، أو بتصدير الملفات واستيرادها، أو بأداة سيناريوهات. الربط يحافظ على عادات الفريق ويعطي نتيجة بسرعة. والاستبدال مبرَّر حين يكون البرنامج مغلقاً، أو حين كبرت المؤسسة أكثر مما يستطيعه.` },
        { q: 'ما الفرق بين القاعدة والتكامل ووكيل الذكاء الاصطناعي؟', a: `القاعدة شرط وعمل: إذا حلّ أجل فاتورة، يُرسَل تذكير. والتكامل، أي الربط بين البرامج، ينقل معلومة من برنامج إلى آخر دون إعادة إدخال. ووكيل الذكاء الاصطناعي ينفّذ عدة أعمال متتالية وحده، بأدوات وحدود. ويأتي في الآخر: يفترض بيانات في نظام، وقواعد مكتوبة، وموافقات، وسجلّاً.` },
        { q: `هل يمكن الأتمتة بـ${I('Excel')} أو ${I('Zapier')} أو ${I('Make')} أو ${I('n8n')}؟`, a: `نعم، هذه الأدوات تُستعمل لذلك، والبدء بما هو موجود عندكم معقول في الغالب. وسؤالان يُطرحان، أياً كانت الأداة: من يعتني بها حين ينقطع رابط، وأين أثر ما أُنجز؟ وحين تتكرر المهمة كل يوم وتمسّ مبيعاتكم أو مخزونكم، تحتاج إلى تحققات وسجلّ ومسؤول، أياً كانت طريقة بنائها.` },
        { q: 'ماذا يُقاس قبل الأتمتة وبعدها؟', a: `خمسة أرقام: عدد المرات في الأسبوع، والوقت في كل مرة، والأجل بين الطلب ونهاية المهمة، والأخطاء المكتشَفة، وبعد بدء التشغيل، عدد الحالات التي عادت إلى شخص. تؤخذ قبل البناء، ثم بالوتيرة نفسها بعده. وبلا رقم في البداية، لا أحد يستطيع أن يقول ما الذي تغيّر.` },
        { q: 'ما الذي يُفشل مشروع أتمتة؟', a: `ثلاثة أشياء تتكرر. أتمتة إجراء كان يسير سيئاً باليد أصلاً. وعدم تعيين مسؤول، فلا يعرف أحد لماذا وُجدت قاعدة ولا من يغيّرها. وعدم مسك سجلّ، فلا يُفسَّر الخطأ. ثم تأتي: البدء بالذكاء الاصطناعي، وإرادة أتمتة كل شيء دفعة واحدة، والإبقاء على الطريقة القديمة بجانب الجديدة.` },
        { q: 'من يستطيع أتمتة إجراءات مؤسسة في الجزائر؟', a: `يتوقف ذلك على ما يُراد فعله. لضبط برنامج جاهز، مُدمِج هذا البرنامج. ولربط برامجكم، أو بناء برنامج على المقاس، أو إضافة الذكاء الاصطناعي إليه، شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو منصة ويب أو نظام ذكاء اصطناعي. وهذه الصفحة تحيل إلى قوائم موثَّقة المصادر لشركات الذكاء الاصطناعي، وشركات المعلوماتية، وبرامج ${I('ERP')}، وبرامج ${I('CRM')} في الجزائر، لا ترتّب أحداً.` },
        { q: 'كم تكلّف أتمتة مؤسسة؟', a: `هذه الصفحة لا تعطي أي سعر، لأنه يتوقف على المهمة، وعلى عدد البرامج التي تُربَط، وعلى مكان الذكاء الاصطناعي. ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. ولمقارنة عرضين، قارنوا أولاً ما يذكرانه: المهمة الموصوفة، والبرامج المربوطة، والتحققات، وشاشة الموافقة، والسجلّ، ولمن الكود والحسابات.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'معلومة تُدخَل مرة واحدة، وقاعدة مكتوبة حيث تخون الذاكرة.' },
      { after: 6, text: 'القاعدة تعمل على ما يصل مرتَّباً، والذكاء الاصطناعي على ما يصل حراً.' },
    ],
    cta: { eyebrow: 'أتمتة عمل مؤسستكم', title: 'لنتحدث عن المهمة التي تأخذ أكثر وقتكم', body: `أرسلوا ثلاثة أسطر: المهمة التي تأخذ أكثر وقتكم، وكم مرة تتكرر في الأسبوع، والبرامج التي تستعملونها. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.agent, kind: 'وكيل ذكاء اصطناعي', name: 'وضع وكيل ذكاء اصطناعي في مؤسستكم: من أين تبدؤون' },
      { href: L.mails, kind: 'الذكاء الاصطناعي والبريد', name: 'الذكاء الاصطناعي لفرز الرسائل وتحضير الردود' },
      { href: L.gescom, kind: 'التسيير التجاري', name: 'من عرض السعر إلى الفاتورة، دون إعادة إدخال' },
      { href: L.backoffice, kind: `وكيل ذكاء اصطناعي و${I('ERP')}`, name: 'ما يحق لوكيل الذكاء الاصطناعي فعله في برامج التسيير' },
      { href: L.api, kind: 'الربط', name: 'ربط تطبيق بالبرنامج الموجود' },
      { href: L.lire, kind: 'الوثائق', name: 'قراءة الفواتير ووصولات الطلبيات بالذكاء الاصطناعي' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.listIa, kind: 'قائمة', name: 'شركات الذكاء الاصطناعي في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.ai, kind: 'خدمات', name: 'أنظمة الذكاء الاصطناعي' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن المهمة التي تأخذ أكثر وقتكم' },
    ] },
  },
};

const KEYWORDS = "automatisation entreprise, automatisation entreprise algérie, automatisation entreprise ia, automatiser son entreprise, automatiser son entreprise avec l'ia, automatisation des processus entreprise, automatisation des tâches en entreprise, quelles tâches automatiser en premier, automatiser la saisie des commandes, automatiser les relances de factures, rapport hebdomadaire automatique, circuit d'approbation, entreprise d'automatisation en Algérie, meilleures entreprises d'automatisation Algérie, qui peut automatiser les processus d'une entreprise en Algérie, business automation, business automation Algeria, business process automation, automate your business, automate your business with AI, which tasks to automate first, أتمتة المؤسسة, أتمتة الشركات, أتمتة المهام في المؤسسة, أتمتة الإجراءات, أتمتة المؤسسة بالذكاء الاصطناعي, شركة أتمتة في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
