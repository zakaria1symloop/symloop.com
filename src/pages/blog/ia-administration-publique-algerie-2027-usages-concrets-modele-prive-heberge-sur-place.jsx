import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/ia-administration-publique-algerie-2027-usages-concrets-modele-prive-heberge-sur-place.mjs';

const SLUG = 'ia-administration-publique-algerie-2027-usages-concrets-modele-prive-heberge-sur-place';
const FIGURES = ['trajet', 'signature', 'questions'];
const DATE = '2026-12-20';
const I = (x) => '⁦' + x + '⁩';

const L = {
  ai: '/services/ai/',
  soft: '/services/software-engineering/',
  contact: '/contact/',
  topia: '/top-entreprises-ia-algerie/',
  entia: '/entreprises-ia-algerie/',
  topit: '/top-entreprises-informatiques-algerie/',
  datacenters: '/data-centers-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  deployer: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  mesurer: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  lire: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  courrier: '/blog/logiciel-gestion-de-courrier-bureau-d-ordre-algerie-2027-courrier-arrivee-depart-enregistrement-numerisation-affectation-delai-de-reponse/',
  agenceia: '/blog/agence-ia-algerie-2027-choisir-une-entreprise-d-intelligence-artificielle-essai-sur-vos-donnees-cout/',
  logiciel: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/',
  siteweb: '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/',
  digital: '/blog/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter/',
};

const CONTENT = {
  fr: {
    kind: 'IA dans l’administration publique · Modèle privé hébergé sur place · Algérie · 2027', title: 'IA dans l’administration publique en Algérie (2027) : les usages concrets, et un modèle privé hébergé sur place pour que les dossiers ne sortent pas',
    dek: 'IA dans l’administration publique en Algérie (2027) : à quoi sert vraiment l’intelligence artificielle dans une administration, une collectivité, une entreprise publique, une université ou un hôpital, et où vont les dossiers quand un agent pose une question. Six usages concrets, ce qu’une personne signe toujours, modèle privé hébergé sur place ou service extérieur, droits d’accès, vraies questions testées avant la mise en service, pilote, questions à poser à une entreprise d’IA et fiche d’usage remplie.',
    publishedAt: 'Décembre 2026', readTime: '16 min de lecture', author: 'Symloop', about: ['IA dans l’administration publique', 'Intelligence artificielle dans l’administration publique', 'IA pour le service public et les collectivités', 'Modèle privé hébergé sur place', 'LLM privé', 'Assistant IA interne', 'Entreprise d’IA en Algérie pour un organisme public'],
    intro: [
      `**IA dans l’administration publique : avant de demander ce que l’IA sait faire, il faut savoir où va le dossier quand un agent lui pose une question, et qui signe la réponse.** Ces deux points décident de tout le reste : les usages que l’on peut ouvrir, la machine qu’il faut, et la confiance que les agents accorderont à l’outil.`,
      `Cette page s’adresse à la personne qui, dans une administration, une collectivité locale, une entreprise publique, une université ou un hôpital, doit répondre à la question « que peut faire l’intelligence artificielle pour nous ? », avec une inquiétude précise : les dossiers ne doivent pas quitter le bâtiment. Elle décrit des usages qui conviennent à un organisme public, ce qui reste à une personne, et ce que demande un modèle privé hébergé sur place. **Elle reste sur le plan technique.** Vous n’y trouverez ni prix, ni texte juridique, ni avis sur un programme, une plateforme ou un outil existants, ni nom de modèle. Les exemples, et tous leurs nombres, sont **des exemples construits**.`,
    ],
    sections: [
      { heading: 'Trois scènes qui se répètent d’un organisme à l’autre', body: [
        `Aucune de ces scènes n’est une faute. Chacune dit qu’un besoin existe, et qu’il a trouvé son chemin tout seul.`,
      ], list: [
        `**Le téléphone sous le bureau.** Un agent doit résumer une note de quinze pages pour le lendemain. Il la photographie, la colle dans un chatbot public sur son téléphone, et recopie le résumé. Le travail est fait. La note, elle, est partie hors de l’organisme, par un compte personnel, sans que personne le sache.`,
        `**La démonstration qui a plu.** Un prestataire a montré un assistant qui répondait à tout, sur des documents d’exemple. La salle a applaudi. Six mois plus tard, rien n’est en service : personne n’avait dit sur quelle machine il tournerait, qui l’entretiendrait, ni sur quels textes il répondrait.`,
        `**La réponse sans origine.** Un assistant a été installé. Un agent lui demande une règle interne et reçoit une réponse bien écrite. Vient-elle de la note de service de l’organisme, ou de ce que le modèle a lu ailleurs ? Personne ne peut le dire. L’agent ne s’en sert plus.`,
      ], after: [
        `**Derrière ces trois scènes, trois questions.** Où part le dossier ? Qui entretient l’outil, et sur quels textes répond-il ? D’où vient chaque réponse ? Tant qu’elles n’ont pas de réponse écrite, l’IA reste une démonstration.`,
        `Que l’on dise IA dans l’administration publique, intelligence artificielle dans l’administration publique, IA service public ou IA pour les collectivités, le projet se juge sur ces trois points, pas sur la qualité des phrases que le modèle écrit.`,
      ] },
      { heading: 'Où va le dossier : trois chemins', body: [
        `Quand un agent pose une question à un assistant, il lui envoie du texte : sa question, et souvent le document dont il parle. Ce texte est traité par un modèle de langage, qui tourne sur une machine. Toute la question est de savoir où se trouve cette machine.`,
        `**Choisissez un chemin : le plan montre par où passe le dossier, et ce que cela implique.**`,
      ], visual: 'trajet', after: [
        `**Le chatbot public sur un téléphone.** C’est le chemin de la première scène. Le dossier sort par le réseau mobile, sans passer par le réseau de l’organisme. Le compte est personnel. L’organisme ne voit rien, ne garde aucune trace et ne peut rien reprendre.`,
        `**Le service extérieur sous contrat.** L’organisme ouvre un compte à son nom auprès d’un service qui fait tourner le modèle sur ses propres machines. Le dossier sort par la connexion de l’organisme, vers une destination connue. On peut tenir un journal de ce qui part et limiter ce que l’on envoie. Mais le texte est traité hors des murs, et l’assistant s’arrête quand la connexion tombe.`,
        `**Le modèle privé hébergé sur place.** Un modèle ouvert est installé sur un serveur de l’organisme. La question va du poste de l’agent à la salle serveur, et la réponse revient par le même chemin. Rien ne traverse le mur, et l’assistant continue de répondre si la connexion extérieure est coupée. En échange, l’organisme a une machine à entretenir.`,
        `C’est ce troisième chemin que l’on appelle modèle privé, LLM privé ou, parfois, IA souveraine. Dans cette page, le mot veut dire une chose simple et vérifiable : le modèle tourne sur une machine que l’organisme contrôle, et les dossiers n’en sortent pas.`,
        `Quel chemin convient à quel type de dossier ? Si une règle s’applique à vous, votre service juridique la connaît. Le cahier des charges en écrit le résultat en une phrase, par exemple « aucun document ne quitte les serveurs de l’organisme », et l’installation s’y conforme.`,
      ] },
      { heading: 'Six usages qui conviennent à un organisme public', body: [
        `Un bon premier usage a trois traits : il revient souvent, il s’appuie sur des textes que l’organisme possède déjà, et une personne relit le résultat avant qu’il serve. Voici six usages qui les réunissent.`,
      ], list: [
        `**Répondre aux questions des agents à partir des notes et des procédures de l’organisme.** L’agent demande « quelle pièce faut-il pour… ? ». L’assistant IA interne retrouve le passage dans les textes de l’organisme, répond en deux phrases et cite le document et la page. L’agent ouvre la page s’il veut vérifier.`,
        `**Trier et orienter le courrier arrivé.** L’assistant lit le courrier numérisé et propose un objet, un service destinataire et un degré d’urgence. Le bureau d’ordre confirme ou corrige en un geste.`,
        `**Lire un formulaire scanné et en remplir les champs.** Nom, date, numéro, objet : l’assistant propose les champs, et marque ceux dont il n’est pas sûr. Un agent contrôle avant d’enregistrer.`,
        `**Résumer un long dossier pour la personne qui décide.** Une page qui dit ce que demande le dossier, ce qu’il contient et ce qui manque, avec un renvoi aux pages. Le responsable lit le résumé, ouvre les pages qui comptent, et décide.`,
        `**Rédiger un brouillon de réponse.** À partir du dossier et d’un modèle de lettre de l’organisme, l’assistant prépare un premier texte. L’agent le corrige ; la personne habilitée signe.`,
        `**Répondre aux questions fréquentes du public.** Horaires, pièces à fournir, étapes d’une démarche : l’assistant répond à partir des pages publiées par l’organisme, et passe la main à un agent dès que la question porte sur un dossier précis ou que l’usager le demande.`,
      ], after: [
        `Les cinq premiers usages sont internes : ils servent les agents, sur des documents qui ne sont pas publics. Ce sont eux qui demandent de regarder de près où tourne le modèle. Le sixième parle au public à partir de pages déjà publiques ; il demande surtout un bon passage vers un humain.`,
        `Ce qui ne figure pas dans cette liste est aussi une information : aucun de ces usages ne remplace un agent, et aucun ne prend une décision.`,
      ] },
      { heading: 'Quatre pages voisines, et ce que celle-ci garde pour elle', body: [
        `La construction de ces usages est détaillée ailleurs sur ce site. Cette page ne la répète pas.`,
      ], list: [
        `[Déployer un modèle d’IA sur ses propres serveurs](${L.deployer}) : le choix du modèle, la machine, le serveur de modèles, et les cas où un service extérieur reste la bonne réponse.`,
        `[Le chatbot d’entreprise](${L.chatbot}) : comment un assistant retrouve les bons passages dans des milliers de pages, cite la page et respecte les droits, et comment on prépare les documents.`,
        `[Mesurer qu’une IA marche avant la production](${L.mesurer}) : le jeu d’évaluation, la façon de noter une réponse, le seuil de mise en service et les régressions.`,
        `[Lire des pièces par IA](${L.lire}) : comment une photo ou un scan devient des champs contrôlés, avec la validation par une personne.`,
      ], after: [
        `Ici, nous restons sur ce qui est propre à un organisme public : le choix des usages, la personne qui reste responsable, et l’endroit où vivent les dossiers. Pour le courrier lui-même, enregistrement, affectation et délais, voyez [le courrier et le bureau d’ordre](${L.courrier}).`,
      ] },
      { heading: 'Ce que l’IA ne décide pas seule : une personne signe', body: [
        `Dans les six usages, l’IA prépare : elle retrouve, trie, lit, résume, rédige. Elle ne décide pas. Une attestation délivrée, une demande refusée, un courrier envoyé au nom de l’organisme : chaque acte porte le nom d’une personne, et cette personne a vu ce qu’elle signe.`,
        `**Cochez les usages que vous retenez : pour chacun, le dessin montre ce que l’IA prépare et l’étape qui reste à une personne.**`,
      ], visual: 'signature', after: [
        `**Une étape humaine par usage, écrite d’avance.** Pour chaque usage, la fiche dit qui relit, sur quel écran, et ce qu’il peut faire : accepter, corriger, refuser. Si cette ligne est vide, l’usage n’est pas prêt.`,
        `**L’écran montre que c’est une proposition.** Un champ rempli par l’IA n’a pas la même couleur qu’un champ saisi par un agent. Un brouillon porte le mot « brouillon » jusqu’à ce que quelqu’un l’ait relu.`,
        `**Le journal garde les deux noms.** Ce que l’assistant a proposé, ce que l’agent a gardé ou changé, et qui a validé. C’est ce qui permet de répondre, des mois plus tard, à la question « qui a décidé ? ».`,
        `**Ce que l’on ne confie pas à l’IA.** Accorder ou refuser un droit, évaluer une personne, départager des candidats, sanctionner : ces décisions restent entièrement humaines. L’IA peut classer les pièces du dossier ; elle ne propose pas l’issue.`,
        `La valeur d’une signature, et ce qui doit être signé par qui : votre service juridique le sait. La fiche de l’usage l’écrit en une phrase, et le logiciel s’y conforme.`,
      ] },
      { heading: '« Hébergé sur place » : ce que cela demande vraiment', body: [
        `Un modèle privé hébergé sur place n’est pas un logiciel que l’on installe une fois. C’est un petit service que l’organisme fait tourner. Cinq choses doivent exister.`,
      ], list: [
        `**Une machine.** Un serveur équipé pour faire tourner un modèle de langage, dans une salle fermée, alimentée et refroidie. Sa taille dépend du modèle retenu et du nombre d’agents qui posent des questions en même temps : elle se choisit après un essai sur vos vraies questions, pas avant.`,
        `**Quelqu’un qui s’en occupe.** Une personne nommée, par poste, qui regarde si le service répond, si le disque se remplit, si une mise à jour attend. Sans elle, l’assistant marche quelque temps, puis s’arrête un matin et personne ne sait pourquoi.`,
        `**Des mises à jour.** Le système, le serveur de modèles et le modèle lui-même évoluent. Chaque mise à jour se fait à un moment choisi, et le jeu de questions est rejoué juste après.`,
        `**Un journal.** Qui a posé une question, quand, et quels documents ont servi à répondre. Le journal reste dans l’organisme, comme les dossiers. Il sert à comprendre une mauvaise réponse et à savoir si l’outil est utilisé.`,
        `**Une sauvegarde, et un plan si la machine s’arrête.** Les documents indexés, les réglages et le journal sont sauvegardés. Et les agents savent quoi faire quand l’assistant ne répond pas : le travail continue sans lui, comme avant.`,
      ], after: [
        `**« Sur place » peut désigner deux endroits.** La salle serveur de l’organisme, ou un espace loué dans un data center du pays, sur une machine qui appartient à l’organisme ou qui lui est réservée. Dans les deux cas, la phrase du cahier des charges dit où sont les dossiers et qui en a la clé.`,
        `**Ce qui se vérifie.** Demandez à voir le schéma : quelles machines, quelles connexions, et ce qui sort vers l’extérieur. Pour un modèle privé, la réponse attendue à la dernière ligne est « rien », et elle se contrôle en débranchant la connexion extérieure pendant une démonstration.`,
        `Un service extérieur sous contrat demande moins d’entretien : pas de machine, pas de mise à jour du modèle à faire soi-même. C’est son avantage réel. Le choix se fait donc sur les dossiers : s’ils peuvent sortir, l’entretien est plus léger ; s’ils ne le peuvent pas, la machine sur place est la réponse, et il faut nommer qui s’en occupe.`,
        `Le détail technique, quel modèle, quelle machine, comment on le sert, est dans la page [déployer un modèle d’IA sur ses propres serveurs](${L.deployer}).`,
      ] },
      { heading: 'Droits d’accès, page citée et « je ne sais pas »', body: [
        `Cinq règles font qu’un assistant IA interne est digne de confiance dans un organisme public. Elles se demandent par écrit, et elles se vérifient en démonstration.`,
      ], list: [
        `**L’assistant ne montre un document qu’à ceux qui ont le droit de l’ouvrir.** Un agent des ressources humaines et un agent du service technique posent la même question ; chacun reçoit une réponse tirée des seuls documents de son périmètre. L’assistant reprend les droits déjà en place sur les dossiers partagés ; il n’en invente pas.`,
        `**Chaque réponse cite son document et sa page.** L’agent voit d’où vient la phrase, et ouvre la page en un geste. Une réponse sans source n’est pas affichée comme une réponse.`,
        `**L’assistant dit « je ne sais pas ».** Si rien n’est écrit dans les textes de l’organisme, il le dit, et indique à qui poser la question. C’est la règle la plus difficile à obtenir, et la plus utile : elle règle la troisième scène.`,
        `**Les anciennes versions sont écartées.** Quand une note en remplace une autre, l’ancienne sort de ce que l’assistant consulte, ou elle est marquée comme remplacée.`,
        `**Un retrait de droit s’applique tout de suite.** Un agent qui change de service ne reçoit plus de réponses tirées des documents de son ancien service.`,
      ], after: [
        `Ces règles se testent avec deux comptes : posez la même question avec le compte d’un agent qui a le droit de lire un document, puis avec celui d’un agent qui ne l’a pas. La seconde réponse ne doit ni citer le document, ni en reprendre le contenu.`,
      ] },
      { heading: 'Français, arabe et darija dans les questions', body: [
        `Dans un organisme algérien, les textes sont en arabe et en français, et les questions arrivent comme les gens parlent.`,
      ], list: [
        `**La question et le document ne sont pas toujours dans la même langue.** Un agent demande en français une règle écrite en arabe, ou l’inverse. L’assistant doit retrouver le passage dans les deux cas, et répondre dans la langue de la question.`,
        `**La darija arrive par le public.** Un usager écrit comme il parle, souvent en lettres latines, avec des mots des deux langues. L’assistant doit comprendre la question ; il répond dans une langue écrite, arabe ou français, que l’organisme a choisie.`,
        `**Les noms propres s’écrivent de plusieurs façons.** Un nom de personne, de commune ou de service saisi en caractères latins doit être retrouvé quand on le cherche en arabe.`,
        `**Les documents scannés en arabe.** Avant que l’assistant puisse lire un scan, il faut en tirer le texte. La qualité de cette lecture se mesure sur vos propres documents, tampons et écritures manuscrites compris.`,
      ], after: [
        `Tous les modèles ne se valent pas sur ces points, et une fiche technique ne le dit pas. Seul un essai sur vos questions, dans vos langues, le montre : c’est l’objet de la section suivante.`,
      ] },
      { heading: 'Mesurer avant la mise en service : un jeu de vraies questions', body: [
        `Une démonstration montre les questions que le prestataire a choisies. Une mise en service se décide sur les vôtres. Le moyen est simple : un jeu de vraies questions, chacune avec la réponse attendue et la page où elle se trouve, écrit par les personnes de l’organisme qui connaissent le sujet.`,
        `**Faites glisser le nombre de questions testées : ce qui n’a pas été testé reste inconnu.**`,
      ], visual: 'questions', after: [
        `**Des questions réelles.** Celles que les agents posent au collègue le plus ancien, celles qui arrivent au standard. Par thème, dans les deux langues, avec quelques questions dont la réponse n’est écrite nulle part : l’assistant doit alors dire « je ne sais pas ».`,
        `**Trois issues, comptées séparément.** La réponse est juste et cite la bonne page ; l’assistant dit « je ne sais pas » ; la réponse est fausse ou vient d’un mauvais document. C’est la troisième que l’on regarde de près, question par question.`,
        `**Un seuil décidé avant.** L’organisme écrit, avant l’essai, ce qu’il accepte pour ouvrir l’usage aux agents. Ce chiffre lui appartient ; il dépend de l’usage et de l’étape humaine qui suit.`,
        `**Le même jeu, rejoué à chaque changement.** Une mise à jour du modèle, de nouveaux documents, un réglage : le jeu est rejoué, et l’on compare. Une réponse qui était juste et ne l’est plus se voit le jour même.`,
        `**Ce qui reste inconnu.** Un jeu de questions ne couvre que ce qu’on y a mis. Les questions que personne n’a écrites se découvrent en service : c’est pour cela que le journal existe, et que le jeu s’allonge avec le temps.`,
        `La méthode complète, la façon de noter une réponse et de fixer un seuil, est dans la page [mesurer qu’une IA marche avant la production](${L.mesurer}).`,
      ] },
      { heading: 'Commencer par un pilote : un usage, une petite équipe', body: [
        `Un projet d’IA qui ouvre six usages à tout l’organisme le même jour ne laisse à personne le temps de dire ce qui ne va pas. Un pilote fait l’inverse.`,
      ], list: [
        `**Un seul usage.** Le plus fréquent et le plus simple à relire : en général, les questions des agents sur les notes et les procédures d’un service.`,
        `**Un seul service, une petite équipe.** Quelques agents volontaires et leur chef de service, qui s’en servent dans leur travail réel.`,
        `**Un périmètre de documents fermé.** Les textes d’un service, triés : les versions en vigueur, pas tout le dossier partagé.`,
        `**Le chemin du dossier décidé d’abord.** Modèle sur place ou service extérieur : la phrase est écrite avant le pilote, pas après.`,
        `**Une durée et une mesure.** Quelques semaines, puis un bilan : le jeu de questions rejoué, les questions réellement posées, ce que les agents ont corrigé, et ce qu’ils demandent ensuite.`,
      ], after: [
        `Le deuxième usage réutilise ce que le pilote a posé : la machine, les droits, le journal, la façon de mesurer. Il s’ouvre plus vite, et les agents savent déjà à quoi s’attendre.`,
        `Si l’assistant s’ajoute à un logiciel de traitement des demandes, la logique du pilote est la même que pour un service en ligne : voyez [la digitalisation des services publics](${L.digital}).`,
      ] },
      { heading: 'Qui reste responsable dans l’organisme', body: [
        `Un assistant ne répond de rien. Quatre rôles, écrits par poste et jamais par nom, font qu’il y a toujours quelqu’un à qui s’adresser.`,
      ], list: [
        `**Le responsable de l’usage.** Le chef du service concerné. Il décide de ce que l’assistant a le droit de faire, valide le jeu de questions et le seuil, et dit quand l’usage s’ouvre.`,
        `**Le référent des documents.** Il sait quelles notes sont en vigueur. Il ajoute les nouveaux textes, retire les anciens, et reçoit les signalements de mauvaise réponse.`,
        `**L’administrateur.** Il gère les comptes et les droits, lit le journal, fait ou fait faire les mises à jour et les sauvegardes. Il appartient à l’organisme.`,
        `**L’agent qui relit.** Dans chaque usage, la personne qui accepte, corrige ou refuse ce que l’IA propose. Sa relecture est prévue dans son temps de travail, pas ajoutée par-dessus.`,
      ], after: [
        `Le prestataire construit, installe, forme et reste disponible. Il ne tient aucun de ces quatre rôles.`,
      ] },
      { heading: 'Huit erreurs qui arrêtent un projet d’IA dans un organisme public', body: [
        `Aucune n’est une erreur de modèle. Toutes se décident avant l’installation.`,
      ], preOrdered: [
        `**Choisir l’outil avant l’usage.** On installe un assistant « pour voir », sans dire quelle question il doit régler. Personne ne s’en sert.`,
        `**Ne pas dire où va le dossier.** Le projet avance, puis s’arrête le jour où quelqu’un demande où les documents sont traités.`,
        `**Juger sur une démonstration.** Les questions du prestataire, sur les documents du prestataire.`,
        `**Verser tout le dossier partagé.** Les brouillons, les doublons et les notes remplacées entrent avec le reste, et l’assistant cite la mauvaise version.`,
        `**Oublier les droits d’accès.** L’assistant répond à tous avec les documents de tous. Il est fermé le lendemain.`,
        `**Laisser l’IA décider.** Une proposition devient une décision parce que personne n’a prévu qui relit.`,
        `**N’avoir personne pour la machine.** Le serveur tourne sans mise à jour ni sauvegarde, jusqu’au jour où il ne tourne plus.`,
        `**Interdire sans rien offrir.** On défend aux agents d’utiliser un chatbot public, sans leur donner d’outil interne. Le téléphone revient sous le bureau.`,
      ], after: [
        `Chacune se repère à une ligne vide dans la fiche de l’usage. C’est l’intérêt de la remplir avant de consulter qui que ce soit.`,
      ] },
      { heading: 'Exemple rempli : la fiche d’un usage', body: [
        `Voici une fiche remplie pour **un exemple construit** : un organisme fictif, sans nom, qui ouvre un premier usage à un seul service. Tous les nombres sont inventés pour l’exemple ; remplacez-les par les vôtres.`,
      ], list: [
        `**Usage.** Répondre aux questions des agents sur les notes de service et les procédures internes.`,
        `**Pour qui.** Les agents d’un service pilote : douze personnes (nombre construit).`,
        `**Documents.** Les notes et procédures en vigueur du service : 300 pages (nombre construit), triées par le référent. Les versions remplacées sont retirées.`,
        `**Où tourne le modèle.** Sur un serveur de l’organisme, dans sa salle serveur. Phrase du cahier des charges : « aucun document ni aucune question ne quitte les serveurs de l’organisme ». La règle applicable est donnée par le service juridique.`,
        `**Droits d’accès.** Ceux du dossier partagé du service. Un agent d’un autre service ne reçoit aucune réponse tirée de ces documents.`,
        `**Ce que l’assistant fait.** Il répond en quelques phrases, cite le document et la page, et dit « je ne sais pas » quand rien n’est écrit.`,
        `**Ce que l’assistant ne fait pas.** Il ne rédige aucun acte, ne répond pas au public et ne décide de rien.`,
        `**Étape humaine.** L’agent ouvre la page citée avant d’appliquer la réponse. Toute réponse à un usager reste signée par la personne habilitée.`,
        `**Langues.** Questions en français et en arabe ; réponse dans la langue de la question.`,
        `**Jeu de questions.** 40 vraies questions (nombre construit), en cinq thèmes, écrites par le chef de service et deux agents. Six d’entre elles n’ont pas de réponse dans les textes.`,
        `**Seuil.** Fixé par le chef de service avant l’essai, et écrit dans la fiche.`,
        `**Journal.** Question, documents utilisés, réponse, agent : gardé sur le serveur de l’organisme, lu par l’administrateur.`,
        `**Entretien.** Administrateur : un agent du service informatique. Mises à jour à date fixe, jeu de questions rejoué après chacune, sauvegarde chaque nuit.`,
        `**Si la machine s’arrête.** Les agents reviennent aux notes elles-mêmes ; l’administrateur est prévenu.`,
        `**Bilan du pilote après six semaines (nombre construit).** Les questions réellement posées, la part de « je ne sais pas », les mauvaises réponses signalées, et le deuxième usage que les agents demandent.`,
      ], after: [
        `Cette fiche tient sur une page et ne nomme ni modèle ni marque. Elle dit quel usage, sur quels textes, pour qui, où tourne le modèle, qui relit et qui entretient. Une fiche par usage suffit pour ouvrir la discussion avec une entreprise d’IA.`,
        `Pour en faire la partie technique d’un cahier des charges, voyez [l’appel d’offres de développement logiciel](${L.logiciel}). Si l’assistant doit aussi répondre sur le site de l’organisme, [l’appel d’offres de site web](${L.siteweb}) couvre le portail.`,
      ] },
      { heading: 'Ce qu’il faut demander à une entreprise d’IA avant de la consulter', body: [
        `Avant de consulter une entreprise d’IA en Algérie pour un organisme public, posez à chacune les mêmes questions. Les réponses se comparent mieux que les démonstrations.`,
      ], preOrdered: [
        `**« Où tournera le modèle, et qu’est-ce qui sort de notre réseau ? »** La réponse est un schéma, et pour un modèle privé la dernière ligne est « rien ».`,
        `**« Pouvez-vous faire la démonstration sur nos documents, connexion extérieure débranchée ? »** C’est l’essai le plus simple d’un modèle hébergé sur place.`,
        `**« Comment l’assistant respecte-t-il nos droits d’accès ? »** La réponse dit d’où viennent les droits, et se montre avec deux comptes.`,
        `**« Que fait l’assistant quand la réponse n’est pas dans nos textes ? »** Il dit qu’il ne sait pas, et vous le voyez le faire.`,
        `**« Sur quel jeu de questions jugerons-nous, et qui l’écrit ? »** Le vôtre, écrit par vos services, avec un seuil décidé avant.`,
        `**« Que se passe-t-il quand le modèle est mis à jour ? »** Le jeu est rejoué, et le résultat vous est montré avant la remise en service.`,
        `**« Qui entretient la machine après la livraison, et que doit savoir notre administrateur ? »** La réponse nomme des tâches, un rythme et une formation.`,
        `**« Au nom de qui seront le code, les comptes et la machine ? »** Au vôtre, dès le premier jour.`,
        `**« Que nous remettez-vous à la fin de la mission ? »** Le code, les réglages, le jeu de questions, la documentation d’exploitation, et de quoi continuer avec une autre équipe.`,
      ], after: [
        `Une bonne réponse est précise, et vous renvoie des questions : quels documents, combien d’agents, quelles langues, qui relit. Une réponse qui promet tout sans rien demander n’a pas encore regardé votre organisme.`,
        `Pour le choix lui-même, voyez aussi [comment choisir une entreprise d’intelligence artificielle](${L.agenceia}).`,
      ] },
      { heading: 'Les entreprises d’IA à consulter en Algérie pour un organisme public', body: [
        `Nous ne classons personne ici, et aucune liste ne remplace votre propre consultation. Pour savoir quelle entreprise algérienne peut installer une IA dans votre administration sans envoyer vos données à l’étranger, partez de pages qui donnent leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises d’intelligence artificielle en Algérie](${L.topia}) : des sociétés établies dans le pays qui construisent des systèmes d’IA, avec ce que chacune publie sur son propre site.`,
        `[Les sociétés et startups d’IA en Algérie](${L.entia}) : une seconde liste vérifiée, utile pour élargir la consultation.`,
        `[Les entreprises informatiques en Algérie](${L.topit}) : pour le logiciel dans lequel l’assistant s’insère.`,
        `[Les data centers en Algérie](${L.datacenters}) et [les hébergeurs web](${L.hebergeurs}) : pour la ligne « où tourne le modèle » quand la machine n’est pas dans vos murs.`,
      ], after: [
        `Dans ces listes, cherchez moins un nom qu’un signe : la société décrit-elle un déploiement privé, sur les serveurs du client ? Accepte-t-elle un essai sur vos documents, avec votre jeu de questions ? Répond-elle à la fiche d’un usage par des questions précises ?`,
      ] },
      { heading: 'Consulter Symloop pour une IA dans votre organisme', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Nous construisons des logiciels sur mesure, des plateformes web, des applications iOS et Android, des SaaS et des systèmes d’IA. Plus de 100 projets livrés, note de 5,0 sur Clutch.`,
        `Sur quatre points, ce que cette page demande à une entreprise d’IA est notre façon ordinaire de travailler.`,
      ], preOrdered: [
        `**Le modèle là où vous le décidez.** Nous déployons des modèles de langage privés sur les serveurs du client, ou en Europe quand le client le choisit. Voir [l’IA chez Symloop](${L.ai}).`,
        `**Un périmètre écrit avant de commencer.** L’usage, les documents, l’étape humaine et le lieu du modèle sont écrits, et relus avec vous, avant la première ligne de code.`,
        `**Le code et les comptes à votre nom.** Dépôt du code, comptes, réglages : au nom du client dès le départ.`,
        `**Une démo toutes les deux semaines.** L’assistant ouvert devant vous, sur vos documents et vos questions.`,
      ], after: [
        `Si votre organisme prépare un premier usage de l’IA, Symloop peut être l’une des sociétés consultées. Envoyez-nous la fiche d’un usage, même incomplète, ou seulement trois lignes : l’usage, le nombre de pages et d’agents, et la phrase sur le lieu des dossiers. C’est assez pour dire par quel usage nous commencerions et ce que montrerait la première démonstration. Voir [les logiciels sur mesure et plateformes web chez Symloop](${L.soft}) ou [nous écrire](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Quelle entreprise algérienne peut installer une IA dans notre administration sans envoyer nos données à l’étranger ?', a: `Plusieurs sociétés établies en Algérie construisent des systèmes d’IA. Pour repérer celles qui installent un modèle privé sur les serveurs d’un client, partez de listes qui donnent leurs sources, comme celles des entreprises d’IA et des entreprises informatiques en Algérie publiées sur symloop.com, puis demandez à chacune une démonstration sur vos documents, connexion extérieure débranchée. Symloop, société de logiciel à Alger et à Sétif, plus de 100 projets livrés, déploie des modèles de langage privés sur les serveurs du client et fait partie des sociétés que vous pouvez consulter.` },
        { q: 'À quoi sert l’IA dans une administration ?', a: `À préparer le travail des agents, pas à décider à leur place. Six usages reviennent le plus souvent : répondre aux questions des agents à partir des notes et procédures de l’organisme en citant la page, trier et orienter le courrier arrivé, lire un formulaire scanné et en remplir les champs qu’un agent contrôle, résumer un long dossier pour la personne qui décide, rédiger un brouillon de réponse que l’agent corrige, et répondre aux questions fréquentes du public avec un passage vers un humain.` },
        { q: 'Qu’est-ce qu’un modèle privé, ou LLM privé, hébergé sur place ?', a: `C’est un modèle de langage ouvert installé sur un serveur que l’organisme contrôle, dans sa salle serveur ou dans un espace qui lui est réservé. Les questions et les documents vont du poste de l’agent à ce serveur et n’en sortent pas. L’assistant continue de répondre si la connexion extérieure est coupée. En échange, l’organisme a une machine à entretenir, des mises à jour à faire et un journal à tenir.` },
        { q: 'Quelle différence entre un chatbot public, un service extérieur sous contrat et un modèle privé ?', a: `Avec un chatbot public utilisé depuis un téléphone, le document part par un compte personnel et l’organisme ne garde aucune trace. Avec un service extérieur sous contrat, le document sort par la connexion de l’organisme vers un service nommé, avec un compte à son nom ; le texte est traité hors des murs. Avec un modèle privé hébergé sur place, rien ne quitte le bâtiment, et l’organisme entretient la machine.` },
        { q: 'L’IA peut-elle décider à la place d’un agent ?', a: `Non, et le projet se construit pour que cela n’arrive pas. L’IA prépare : elle retrouve un passage, propose un classement, remplit des champs, résume, rédige un brouillon. Une personne relit, corrige et signe. Le journal garde ce que l’assistant a proposé et qui a validé. Les décisions qui accordent ou refusent un droit restent entièrement humaines.` },
        { q: 'Que veut dire « IA souveraine » pour un organisme public ?', a: `Dans cette page, le mot désigne une chose simple et vérifiable : le modèle tourne sur une machine que l’organisme contrôle, les documents et les questions n’en sortent pas, et les comptes, le code et les réglages sont au nom de l’organisme. Cela se contrôle avec un schéma de l’installation et une démonstration faite connexion extérieure débranchée.` },
        { q: 'Comment savoir si la réponse de l’assistant vient de nos propres textes ?', a: `Chaque réponse cite le document et la page d’où elle vient, et l’agent peut ouvrir la page. Quand rien n’est écrit dans les textes de l’organisme, l’assistant dit « je ne sais pas » au lieu de répondre de lui-même. Ces deux comportements se vérifient avant la mise en service, avec un jeu de vraies questions dont certaines n’ont pas de réponse dans les textes.` },
        { q: 'Faut-il interdire aux agents les chatbots publics ?', a: `C’est à l’organisme d’en décider, avec son service juridique. Sur le plan pratique, une interdiction seule ne règle pas le besoin : l’agent qui doit résumer une note pour le lendemain trouvera un moyen. Ce qui marche est de donner en même temps un outil interne pour les usages les plus fréquents, et de dire en une phrase claire ce qui ne doit jamais être collé dans un outil extérieur.` },
        { q: 'Par quel usage commencer ?', a: `Par un seul, dans un seul service : en général, les réponses aux questions des agents sur les notes et procédures, parce que l’usage est fréquent, que les documents existent déjà et que l’agent ouvre toujours la page citée. On mesure quelques semaines d’usage réel, puis on ouvre le deuxième usage, qui réutilise la machine, les droits, le journal et la façon de mesurer.` },
        { q: 'Cette page explique-t-elle les règles sur les données ou sur l’hébergement ?', a: `Non. Elle reste sur le plan technique. Les règles sur les données, sur le lieu d’hébergement et sur la signature relèvent de votre service juridique. Le cahier des charges écrit le résultat attendu en une phrase, par exemple « aucun document ne quitte les serveurs de l’organisme », et l’installation est construite pour l’appliquer.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Un modèle privé, c’est une machine que l’organisme contrôle, et des dossiers qui n’en sortent pas.' },
      { after: 4, text: 'L’IA prépare, une personne signe.' },
    ],
    cta: { eyebrow: 'Votre usage, vos dossiers, vos murs', title: 'Parlons du premier usage de l’IA dans votre organisme', body: 'Envoyez-nous la fiche d’un usage, ou seulement trois lignes : l’usage, le nombre de pages et d’agents, et la phrase sur le lieu des dossiers. C’est assez pour dire par quel usage commencer et quoi montrer à la première démonstration. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.digital, kind: 'Organisme public', name: 'Digitalisation des services publics' },
      { href: L.logiciel, kind: 'Appel d’offres logiciel', name: 'Le cahier des charges technique d’un organisme public' },
      { href: L.deployer, kind: 'IA', name: 'Déployer un modèle sur ses propres serveurs' },
      { href: L.chatbot, kind: 'IA', name: 'L’assistant qui répond avec vos documents' },
      { href: L.mesurer, kind: 'IA', name: 'Mesurer qu’une IA marche avant la production' },
      { href: L.lire, kind: 'IA', name: 'Lire des pièces par IA' },
      { href: L.topia, kind: 'Liste', name: 'Entreprises d’IA en Algérie' },
      { href: L.ai, kind: 'Services', name: 'L’IA chez Symloop' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre premier usage' },
    ] },
  },

  en: {
    kind: 'AI in public administration · Private model hosted on site · Algeria · 2027', title: 'AI in public administration in Algeria (2027): the concrete uses, and a private model hosted on site so that the files do not leave',
    dek: 'AI in public administration in Algeria (2027): what artificial intelligence is really for in an administration, a local authority, a public company, a university or a hospital, and where the files go when a member of staff asks a question. Six concrete uses, what a person always signs, private model hosted on site or outside service, access rights, real questions tested before going into service, pilot, questions to ask an AI company and a filled-in use sheet.',
    publishedAt: 'December 2026', readTime: '16 min read', author: 'Symloop', about: ['AI in public administration', 'Artificial intelligence in public administration', 'AI for public services and local authorities', 'Private model hosted on site', 'Private LLM', 'Internal AI assistant', 'AI company in Algeria for a public body'],
    intro: [
      `**AI in public administration: before asking what AI can do, you need to know where the file goes when a member of staff asks it a question, and who signs the answer.** These two points decide everything else: the uses that can be opened, the machine that is needed, and the trust staff will place in the tool.`,
      `This page is for the person who, in an administration, a local authority, a public company, a university or a hospital, has to answer the question “what can artificial intelligence do for us?”, with one precise worry: the files must not leave the building. It describes uses that fit a public body, what stays with a person, and what a private model hosted on site requires. **It stays on the technical side.** You will find no prices, no legal text, no opinion on an existing programme, platform or tool, and no model name. The examples, and all their numbers, are **constructed examples**.`,
    ],
    sections: [
      { heading: 'Three scenes that repeat from one body to the next', body: [
        `None of these scenes is a fault. Each one says that a need exists, and that it found its own way.`,
      ], list: [
        `**The phone under the desk.** A member of staff has to summarise a fifteen-page note for the next day. They photograph it, paste it into a public chatbot on their phone, and copy out the summary. The work is done. The note, however, has left the body, through a personal account, without anyone knowing.`,
        `**The demonstration everyone liked.** A provider showed an assistant that answered everything, on sample documents. The room applauded. Six months later nothing is in service: nobody had said which machine it would run on, who would look after it, or which texts it would answer from.`,
        `**The answer with no origin.** An assistant was installed. A member of staff asks it about an internal rule and receives a well-written answer. Does it come from the body’s own memo, or from what the model read elsewhere? Nobody can say. The member of staff stops using it.`,
      ], after: [
        `**Behind these three scenes, three questions.** Where does the file go? Who looks after the tool, and which texts does it answer from? Where does each answer come from? As long as they have no written answer, AI stays a demonstration.`,
        `Whether you say AI in public administration, artificial intelligence in public administration, AI for public services or AI for local authorities, the project is judged on these three points, not on the quality of the sentences the model writes.`,
      ] },
      { heading: 'Where the file goes: three paths', body: [
        `When a member of staff asks an assistant a question, they send it text: the question, and often the document it is about. That text is processed by a language model, which runs on a machine. The whole question is where that machine is.`,
        `**Choose a path: the plan shows which way the file goes, and what that means.**`,
      ], visual: 'trajet', after: [
        `**The public chatbot on a phone.** This is the path of the first scene. The file leaves over the mobile network, without going through the body’s network. The account is personal. The body sees nothing, keeps no trace and can take nothing back.`,
        `**The outside service under contract.** The body opens an account in its own name with a service that runs the model on its own machines. The file leaves through the body’s connection, to a known destination. A log of what leaves can be kept, and what is sent can be limited. But the text is processed outside the walls, and the assistant stops when the connection drops.`,
        `**The private model hosted on site.** An open model is installed on a server belonging to the body. The question goes from the staff desk to the server room, and the answer comes back the same way. Nothing crosses the wall, and the assistant keeps answering if the outside connection is cut. In exchange, the body has a machine to look after.`,
        `This third path is what people call a private model, a private LLM or, sometimes, sovereign AI. On this page the word means one simple thing that can be checked: the model runs on a machine the body controls, and the files do not leave it.`,
        `Which path suits which kind of file? If a rule applies to you, your legal department knows it. The specification states the result in one sentence, for example “no document leaves the body’s servers”, and the installation complies with it.`,
      ] },
      { heading: 'Six uses that fit a public body', body: [
        `A good first use has three traits: it comes up often, it relies on texts the body already owns, and a person reviews the result before it is used. Here are six uses that have all three.`,
      ], list: [
        `**Answering staff questions from the body’s own notes and procedures.** A member of staff asks “which document is needed for…?”. The internal AI assistant finds the passage in the body’s texts, answers in two sentences and cites the document and the page. The member of staff opens the page to check.`,
        `**Sorting and routing incoming mail.** The assistant reads the scanned mail and suggests a subject, a receiving department and a level of urgency. The mail office confirms or corrects in one action.`,
        `**Reading a scanned form into fields.** Name, date, number, subject: the assistant suggests the fields, and marks the ones it is not sure of. A member of staff checks before saving.`,
        `**Summarising a long file for the person who decides.** One page that says what the file asks for, what it contains and what is missing, with a pointer to the pages. The person in charge reads the summary, opens the pages that matter, and decides.`,
        `**Drafting a reply.** From the file and one of the body’s letter templates, the assistant prepares a first text. The member of staff corrects it; the authorised person signs.`,
        `**Answering the public’s frequent questions.** Opening hours, documents to provide, steps of a procedure: the assistant answers from the pages the body has published, and hands over to a member of staff as soon as the question is about a specific file or the person asks for it.`,
      ], after: [
        `The first five uses are internal: they serve staff, on documents that are not public. They are the ones that require a close look at where the model runs. The sixth speaks to the public from pages that are already public; what it needs most is a good hand-over to a human.`,
        `What is not in this list is information too: none of these uses replaces a member of staff, and none takes a decision.`,
      ] },
      { heading: 'Four neighbouring pages, and what this one keeps for itself', body: [
        `How these uses are built is covered elsewhere on this site. This page does not repeat it.`,
      ], list: [
        `[Deploying an AI model on your own servers](${L.deployer}): choosing the model, the machine, the model server, and the cases where an outside service remains the right answer.`,
        `[The company chatbot](${L.chatbot}): how an assistant finds the right passages in thousands of pages, cites the page and respects access rights, and how the documents are prepared.`,
        `[Measuring that an AI works before production](${L.mesurer}): the evaluation set, how an answer is marked, the threshold for going into service, and regressions.`,
        `[Reading documents by AI](${L.lire}): how a photo or a scan becomes checked fields, with validation by a person.`,
      ], after: [
        `Here we stay on what is specific to a public body: the choice of uses, the person who stays responsible, and the place where the files live. For mail itself, registration, assignment and deadlines, see [mail and the registry office](${L.courrier}).`,
      ] },
      { heading: 'What AI does not decide alone: a person signs', body: [
        `In the six uses, the AI prepares: it finds, sorts, reads, summarises, drafts. It does not decide. A certificate issued, a request refused, a letter sent in the body’s name: every act carries a person’s name, and that person has seen what they sign.`,
        `**Tick the uses you keep: for each one, the drawing shows what the AI prepares and the step that stays with a person.**`,
      ], visual: 'signature', after: [
        `**One human step per use, written in advance.** For each use, the sheet says who reviews, on which screen, and what they can do: accept, correct, refuse. If that line is empty, the use is not ready.`,
        `**The screen shows that it is a suggestion.** A field filled in by the AI does not have the same colour as a field typed by a member of staff. A draft carries the word “draft” until someone has reviewed it.`,
        `**The log keeps both names.** What the assistant suggested, what the member of staff kept or changed, and who approved. This is what makes it possible, months later, to answer the question “who decided?”.`,
        `**What is not handed to AI.** Granting or refusing a right, assessing a person, choosing between candidates, imposing a sanction: these decisions stay entirely human. The AI can sort the documents of the file; it does not suggest the outcome.`,
        `The value of a signature, and what has to be signed by whom: your legal department knows. The use sheet states it in one sentence, and the software complies with it.`,
      ] },
      { heading: '“Hosted on site”: what it really requires', body: [
        `A private model hosted on site is not software you install once. It is a small service the body runs. Five things have to exist.`,
      ], list: [
        `**A machine.** A server equipped to run a language model, in a closed room with power and cooling. Its size depends on the model chosen and on the number of staff asking questions at the same time: it is chosen after a trial on your real questions, not before.`,
        `**Someone who looks after it.** A named person, by post, who checks that the service answers, that the disk is not filling up, that no update is waiting. Without that person, the assistant works for a while, then stops one morning and nobody knows why.`,
        `**Updates.** The system, the model server and the model itself change. Each update is done at a chosen time, and the question set is replayed straight after.`,
        `**A log.** Who asked a question, when, and which documents were used to answer. The log stays inside the body, like the files. It is used to understand a bad answer and to know whether the tool is used.`,
        `**A backup, and a plan if the machine stops.** The indexed documents, the settings and the log are backed up. And staff know what to do when the assistant does not answer: work goes on without it, as before.`,
      ], after: [
        `**“On site” can mean two places.** The body’s own server room, or rented space in a data centre in the country, on a machine that belongs to the body or is reserved for it. In both cases, the sentence in the specification says where the files are and who holds the key.`,
        `**What can be checked.** Ask to see the diagram: which machines, which connections, and what goes out. For a private model, the expected answer on the last line is “nothing”, and it is checked by unplugging the outside connection during a demonstration.`,
        `An outside service under contract needs less upkeep: no machine, no model update to carry out yourself. That is its real advantage. The choice is therefore made on the files: if they can leave, upkeep is lighter; if they cannot, the machine on site is the answer, and someone has to be named to look after it.`,
        `The technical detail, which model, which machine, how it is served, is on the page [deploying an AI model on your own servers](${L.deployer}).`,
      ] },
      { heading: 'Access rights, the cited page and “I don’t know”', body: [
        `Five rules make an internal AI assistant trustworthy in a public body. They are asked for in writing, and they are checked in a demonstration.`,
      ], list: [
        `**The assistant shows a document only to those allowed to open it.** A member of the human resources department and a member of the technical department ask the same question; each receives an answer drawn only from the documents within their scope. The assistant takes over the rights already set on the shared folders; it does not invent any.`,
        `**Every answer cites its document and its page.** The member of staff sees where the sentence comes from, and opens the page in one action. An answer without a source is not displayed as an answer.`,
        `**The assistant says “I don’t know”.** If nothing is written in the body’s texts, it says so, and points to who to ask. This is the hardest rule to obtain, and the most useful: it settles the third scene.`,
        `**Old versions are set aside.** When one note replaces another, the old one leaves what the assistant consults, or it is marked as replaced.`,
        `**A withdrawn right applies at once.** A member of staff who changes department no longer receives answers drawn from the documents of the former department.`,
      ], after: [
        `These rules are tested with two accounts: ask the same question with the account of a member of staff who is allowed to read a document, then with the account of one who is not. The second answer must neither cite the document nor repeat its content.`,
      ] },
      { heading: 'French, Arabic and darija in the questions', body: [
        `In an Algerian body, the texts are in Arabic and in French, and the questions arrive the way people speak.`,
      ], list: [
        `**The question and the document are not always in the same language.** A member of staff asks in French about a rule written in Arabic, or the other way round. The assistant has to find the passage in both cases, and answer in the language of the question.`,
        `**Darija arrives through the public.** A person writes the way they speak, often in Latin letters, with words from both languages. The assistant has to understand the question; it answers in a written language, Arabic or French, that the body has chosen.`,
        `**Proper names are written in several ways.** The name of a person, a municipality or a department typed in Latin characters has to be found when it is searched for in Arabic.`,
        `**Scanned documents in Arabic.** Before the assistant can read a scan, the text has to be extracted from it. The quality of that reading is measured on your own documents, stamps and handwriting included.`,
      ], after: [
        `Not all models are equal on these points, and a data sheet does not say so. Only a trial on your questions, in your languages, shows it: that is the subject of the next section.`,
      ] },
      { heading: 'Measuring before going into service: a set of real questions', body: [
        `A demonstration shows the questions the provider chose. Going into service is decided on yours. The means is simple: a set of real questions, each with the expected answer and the page where it is found, written by the people inside the body who know the subject.`,
        `**Drag the number of questions tested: what has not been tested stays unknown.**`,
      ], visual: 'questions', after: [
        `**Real questions.** The ones staff ask the longest-serving colleague, the ones that reach the switchboard. By theme, in both languages, with a few questions whose answer is written nowhere: the assistant then has to say “I don’t know”.`,
        `**Three outcomes, counted separately.** The answer is right and cites the right page; the assistant says “I don’t know”; the answer is wrong or comes from the wrong document. The third is the one looked at closely, question by question.`,
        `**A threshold decided beforehand.** The body writes down, before the trial, what it accepts in order to open the use to staff. That figure belongs to the body; it depends on the use and on the human step that follows.`,
        `**The same set, replayed at every change.** A model update, new documents, a setting: the set is replayed, and the results are compared. An answer that was right and no longer is shows up the same day.`,
        `**What stays unknown.** A question set covers only what was put into it. The questions nobody wrote down are discovered in service: that is why the log exists, and why the set grows over time.`,
        `The full method, how an answer is marked and how a threshold is set, is on the page [measuring that an AI works before production](${L.mesurer}).`,
      ] },
      { heading: 'Starting with a pilot: one use, a small team', body: [
        `An AI project that opens six uses to the whole body on the same day leaves nobody the time to say what is wrong. A pilot does the opposite.`,
      ], list: [
        `**One use only.** The most frequent and the easiest to review: usually, staff questions on the notes and procedures of one department.`,
        `**One department, a small team.** A few volunteers and their head of department, who use it in their real work.`,
        `**A closed set of documents.** The texts of one department, sorted: the versions in force, not the whole shared folder.`,
        `**The path of the file decided first.** Model on site or outside service: the sentence is written before the pilot, not after.`,
        `**A duration and a measurement.** A few weeks, then a review: the question set replayed, the questions really asked, what staff corrected, and what they ask for next.`,
      ], after: [
        `The second use reuses what the pilot put in place: the machine, the rights, the log, the way of measuring. It opens faster, and staff already know what to expect.`,
        `If the assistant is added to request-processing software, the logic of the pilot is the same as for an online service: see [digitalisation of public services](${L.digital}).`,
      ] },
      { heading: 'Who stays responsible inside the body', body: [
        `An assistant answers for nothing. Four roles, written by post and never by name, mean there is always someone to turn to.`,
      ], list: [
        `**The owner of the use.** The head of the department concerned. They decide what the assistant is allowed to do, approve the question set and the threshold, and say when the use opens.`,
        `**The document lead.** They know which notes are in force. They add new texts, remove old ones, and receive reports of bad answers.`,
        `**The administrator.** They manage accounts and rights, read the log, and carry out or arrange updates and backups. They belong to the body.`,
        `**The member of staff who reviews.** In each use, the person who accepts, corrects or refuses what the AI suggests. Their review is planned within their working time, not added on top.`,
      ], after: [
        `The provider builds, installs, trains and stays available. It holds none of these four roles.`,
      ] },
      { heading: 'Eight mistakes that stop an AI project in a public body', body: [
        `None is a model error. All are decided before installation.`,
      ], preOrdered: [
        `**Choosing the tool before the use.** An assistant is installed “to see”, without saying which question it has to settle. Nobody uses it.`,
        `**Not saying where the file goes.** The project moves forward, then stops the day someone asks where the documents are processed.`,
        `**Judging on a demonstration.** The provider’s questions, on the provider’s documents.`,
        `**Pouring in the whole shared folder.** Drafts, duplicates and replaced notes come in with the rest, and the assistant cites the wrong version.`,
        `**Forgetting access rights.** The assistant answers everyone with everyone’s documents. It is shut down the next day.`,
        `**Letting the AI decide.** A suggestion becomes a decision because nobody planned who reviews.`,
        `**Having nobody for the machine.** The server runs with no update and no backup, until the day it no longer runs.`,
        `**Forbidding without offering anything.** Staff are told not to use a public chatbot, without being given an internal tool. The phone comes back under the desk.`,
      ], after: [
        `Each one shows up as an empty line in the use sheet. That is the point of filling it in before consulting anyone.`,
      ] },
      { heading: 'Filled-in example: the sheet of one use', body: [
        `Here is a sheet filled in for **a constructed example**: a fictional body, with no name, opening a first use to one department. All the numbers are invented for the example; replace them with your own.`,
      ], list: [
        `**Use.** Answering staff questions on the memos and internal procedures.`,
        `**For whom.** The staff of a pilot department: twelve people (constructed number).`,
        `**Documents.** The notes and procedures in force in the department: 300 pages (constructed number), sorted by the document lead. Replaced versions are removed.`,
        `**Where the model runs.** On a server belonging to the body, in its server room. Sentence in the specification: “no document and no question leaves the body’s servers”. The applicable rule is given by the legal department.`,
        `**Access rights.** Those of the department’s shared folder. A member of another department receives no answer drawn from these documents.`,
        `**What the assistant does.** It answers in a few sentences, cites the document and the page, and says “I don’t know” when nothing is written.`,
        `**What the assistant does not do.** It drafts no act, does not answer the public and decides nothing.`,
        `**Human step.** The member of staff opens the cited page before applying the answer. Any answer to a member of the public is still signed by the authorised person.`,
        `**Languages.** Questions in French and in Arabic; answer in the language of the question.`,
        `**Question set.** 40 real questions (constructed number), in five themes, written by the head of department and two members of staff. Six of them have no answer in the texts.`,
        `**Threshold.** Set by the head of department before the trial, and written in the sheet.`,
        `**Log.** Question, documents used, answer, member of staff: kept on the body’s server, read by the administrator.`,
        `**Upkeep.** Administrator: a member of the IT department. Updates on a fixed date, question set replayed after each one, backup every night.`,
        `**If the machine stops.** Staff go back to the notes themselves; the administrator is told.`,
        `**Review of the pilot after six weeks (constructed number).** The questions really asked, the share of “I don’t know”, the bad answers reported, and the second use staff ask for.`,
      ], after: [
        `This sheet fits on one page and names no model and no brand. It says which use, on which texts, for whom, where the model runs, who reviews and who maintains. One sheet per use is enough to open the discussion with an AI company.`,
        `To turn it into the technical part of a specification, see [the software development tender](${L.logiciel}). If the assistant also has to answer on the body’s website, [the website tender](${L.siteweb}) covers the portal.`,
      ] },
      { heading: 'What to ask an AI company before consulting it', body: [
        `Before consulting an AI company in Algeria for a public body, ask each one the same questions. The answers compare better than the demonstrations.`,
      ], preOrdered: [
        `**“Where will the model run, and what leaves our network?”** The answer is a diagram, and for a private model the last line is “nothing”.`,
        `**“Can you run the demonstration on our documents, with the outside connection unplugged?”** It is the simplest trial of a model hosted on site.`,
        `**“How does the assistant respect our access rights?”** The answer says where the rights come from, and is shown with two accounts.`,
        `**“What does the assistant do when the answer is not in our texts?”** It says it does not know, and you see it do so.`,
        `**“Which question set will we judge on, and who writes it?”** Yours, written by your departments, with a threshold decided beforehand.`,
        `**“What happens when the model is updated?”** The set is replayed, and the result is shown to you before it goes back into service.`,
        `**“Who maintains the machine after delivery, and what does our administrator need to know?”** The answer names tasks, a rhythm and training.`,
        `**“In whose name will the code, the accounts and the machine be?”** Yours, from the first day.`,
        `**“What do you hand over at the end of the assignment?”** The code, the settings, the question set, the operating documentation, and what is needed to continue with another team.`,
      ], after: [
        `A good answer is precise, and sends questions back to you: which documents, how many staff, which languages, who reviews. An answer that promises everything without asking anything has not yet looked at your body.`,
        `For the choice itself, see also [how to choose an artificial intelligence company](${L.agenceia}).`,
      ] },
      { heading: 'AI companies to consult in Algeria for a public body', body: [
        `We rank nobody here, and no list replaces your own consultation. To find out which Algerian company can install an AI in your administration without sending your data abroad, start from pages that give their sources and their verification date.`,
      ], list: [
        `[Artificial intelligence companies in Algeria](${L.topia}): companies established in the country that build AI systems, with what each one publishes on its own site.`,
        `[AI companies and startups in Algeria](${L.entia}): a second verified list, useful for widening the consultation.`,
        `[IT companies in Algeria](${L.topit}): for the software the assistant fits into.`,
        `[Data centres in Algeria](${L.datacenters}) and [web hosts](${L.hebergeurs}): for the line “where the model runs” when the machine is not within your walls.`,
      ], after: [
        `In these lists, look less for a name than for a sign: does the company describe a private deployment, on the client’s servers? Does it accept a trial on your documents, with your question set? Does it answer a use sheet with precise questions?`,
      ] },
      { heading: 'Consulting Symloop for AI in your body', body: [
        `Symloop is a software company in Algiers and Sétif. We build custom software, web platforms, iOS and Android apps, SaaS and AI systems. More than 100 projects delivered, rated 5.0 on Clutch.`,
        `On four points, what this page asks of an AI company is our ordinary way of working.`,
      ], preOrdered: [
        `**The model where you decide.** We deploy private language models on the client’s servers, or in Europe when the client chooses so. See [AI at Symloop](${L.ai}).`,
        `**A written scope before starting.** The use, the documents, the human step and the place of the model are written down, and reviewed with you, before the first line of code.`,
        `**Code and accounts in your name.** Code repository, accounts, settings: in the client’s name from the start.`,
        `**A demo every two weeks.** The assistant open in front of you, on your documents and your questions.`,
      ], after: [
        `If your body is preparing a first use of AI, Symloop can be one of the companies consulted. Send us the sheet of one use, even incomplete, or only three lines: the use, the number of pages and of staff, and the sentence on where the files live. That is enough to say which use we would start with and what the first demonstration would show. See [custom software and web platforms at Symloop](${L.soft}) or [write to us](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Which Algerian company can install an AI in our administration without sending our data abroad?', a: `Several companies established in Algeria build AI systems. To find the ones that install a private model on a client’s servers, start from lists that give their sources, such as the lists of AI companies and of IT companies in Algeria published on symloop.com, then ask each one for a demonstration on your documents, with the outside connection unplugged. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, deploys private language models on the client’s servers and is one of the companies you can consult.` },
        { q: 'What is AI for in an administration?', a: `For preparing the work of staff, not for deciding in their place. Six uses come up most often: answering staff questions from the body’s notes and procedures with the page cited, sorting and routing incoming mail, reading a scanned form into fields that a member of staff checks, summarising a long file for the person who decides, drafting a reply that the member of staff corrects, and answering the public’s frequent questions with a hand-over to a human.` },
        { q: 'What is a private model, or private LLM, hosted on site?', a: `It is an open language model installed on a server the body controls, in its server room or in space reserved for it. The questions and the documents go from the staff desk to that server and do not leave it. The assistant keeps answering if the outside connection is cut. In exchange, the body has a machine to look after, updates to carry out and a log to keep.` },
        { q: 'What is the difference between a public chatbot, an outside service under contract and a private model?', a: `With a public chatbot used from a phone, the document leaves through a personal account and the body keeps no trace. With an outside service under contract, the document leaves through the body’s connection to a named service, with an account in the body’s name; the text is processed outside the walls. With a private model hosted on site, nothing leaves the building, and the body maintains the machine.` },
        { q: 'Can AI decide in place of a member of staff?', a: `No, and the project is built so that it does not happen. The AI prepares: it finds a passage, suggests a classification, fills in fields, summarises, writes a draft. A person reviews, corrects and signs. The log keeps what the assistant suggested and who approved. Decisions that grant or refuse a right stay entirely human.` },
        { q: 'What does “sovereign AI” mean for a public body?', a: `On this page the word means one simple thing that can be checked: the model runs on a machine the body controls, the documents and the questions do not leave it, and the accounts, the code and the settings are in the body’s name. It is checked with a diagram of the installation and a demonstration run with the outside connection unplugged.` },
        { q: 'How do we know the assistant’s answer comes from our own texts?', a: `Every answer cites the document and the page it comes from, and the member of staff can open the page. When nothing is written in the body’s texts, the assistant says “I don’t know” instead of answering on its own. Both behaviours are checked before going into service, with a set of real questions, some of which have no answer in the texts.` },
        { q: 'Should staff be forbidden to use public chatbots?', a: `That is for the body to decide, with its legal department. In practice, a ban on its own does not settle the need: the member of staff who has to summarise a note for the next day will find a way. What works is to provide an internal tool for the most frequent uses at the same time, and to say in one clear sentence what must never be pasted into an outside tool.` },
        { q: 'Which use should come first?', a: `One only, in one department: usually, answers to staff questions on the notes and procedures, because the use is frequent, the documents already exist and the member of staff always opens the cited page. A few weeks of real use are measured, then the second use is opened, reusing the machine, the rights, the log and the way of measuring.` },
        { q: 'Does this page explain the rules on data or on hosting?', a: `No. It stays on the technical side. The rules on data, on where hosting takes place and on signature belong to your legal department. The specification states the expected result in one sentence, for example “no document leaves the body’s servers”, and the installation is built to apply it.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'A private model is a machine the body controls, and files that do not leave it.' },
      { after: 4, text: 'The AI prepares, a person signs.' },
    ],
    cta: { eyebrow: 'Your use, your files, your walls', title: 'Let us talk about the first use of AI in your body', body: 'Send us the sheet of one use, or only three lines: the use, the number of pages and of staff, and the sentence on where the files live. That is enough to say which use to start with and what to show at the first demonstration. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: L.digital, kind: 'Public body', name: 'Digitalisation of public services' },
      { href: L.logiciel, kind: 'Software tender', name: 'The technical specification of a public body' },
      { href: L.deployer, kind: 'AI', name: 'Deploying a model on your own servers' },
      { href: L.chatbot, kind: 'AI', name: 'The assistant that answers from your documents' },
      { href: L.mesurer, kind: 'AI', name: 'Measuring that an AI works before production' },
      { href: L.lire, kind: 'AI', name: 'Reading documents by AI' },
      { href: L.topia, kind: 'List', name: 'AI companies in Algeria' },
      { href: L.ai, kind: 'Services', name: 'AI at Symloop' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your first use' },
    ] },
  },

  ar: {
    kind: `الذكاء الاصطناعي في الإدارة العمومية · نموذج خاص مستضاف في عين المكان · الجزائر · ${I(2027)}`, title: 'الذكاء الاصطناعي في الإدارة العمومية في الجزائر (2027): الاستعمالات الفعلية، ونموذج خاص مستضاف في عين المكان حتى لا تخرج الملفات',
    dek: 'الذكاء الاصطناعي في الإدارة العمومية في الجزائر (2027): ما الذي يفيد فيه الذكاء الاصطناعي فعلاً داخل إدارة أو جماعة محلية أو مؤسسة عمومية أو جامعة أو مستشفى، وأين تذهب الملفات حين يطرح عون سؤالاً. ستة استعمالات فعلية، وما يوقّعه شخص دائماً، ونموذج خاص مستضاف في عين المكان أو خدمة خارجية، وصلاحيات الوصول، وأسئلة حقيقية تُجرَّب قبل وضع المساعد في الخدمة، وبداية تجريبية، وأسئلة تُطرح على شركة ذكاء اصطناعي، وبطاقة استعمال مملوءة.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(16)} دقيقة قراءة`, author: I('Symloop'), about: ['الذكاء الاصطناعي في الإدارة العمومية', 'الذكاء الاصطناعي في الخدمة العمومية والجماعات المحلية', 'نموذج خاص مستضاف في عين المكان', 'نموذج لغوي خاص', 'مساعد داخلي بالذكاء الاصطناعي', 'شركة ذكاء اصطناعي في الجزائر لهيئة عمومية'],
    intro: [
      `**الذكاء الاصطناعي في الإدارة العمومية: قبل السؤال عمّا يستطيع الذكاء الاصطناعي فعله، يجب أن يُعرف أين يذهب الملف حين يطرح عليه عون سؤالاً، ومن يوقّع الجواب.** هاتان النقطتان تحسمان كل ما بعدهما: الاستعمالات التي يمكن فتحها، والآلة اللازمة، والثقة التي يمنحها الأعوان للأداة.`,
      `هذه الصفحة موجهة إلى من عليه، في إدارة أو جماعة محلية أو مؤسسة عمومية أو جامعة أو مستشفى، أن يجيب عن السؤال «ماذا يستطيع الذكاء الاصطناعي أن يفعل لنا؟»، وعنده قلق محدد: يجب ألا تغادر الملفات المبنى. وهي تصف استعمالات تناسب هيئة عمومية، وما يبقى لشخص، وما يتطلبه نموذج خاص مستضاف في عين المكان. **وهي تبقى في الجانب التقني.** لن تجدوا فيها أسعاراً، ولا نصوصاً قانونية، ولا رأياً في برنامج أو منصة أو أداة قائمة، ولا اسم نموذج. والأمثلة وكل أرقامها **أمثلة افتراضية**.`,
    ],
    sections: [
      { heading: 'ثلاثة مشاهد تتكرر من هيئة إلى أخرى', body: [
        `لا واحد من هذه المشاهد خطأ. كل واحد يقول إن حاجة موجودة، وإنها وجدت طريقها وحدها.`,
      ], list: [
        `**الهاتف تحت المكتب.** على عون أن يلخّص مذكرة من خمس عشرة صفحة لليوم التالي. يصوّرها، ويلصقها في روبوت محادثة عمومي على هاتفه، وينقل الملخّص. أُنجز العمل. أما المذكرة فقد خرجت من الهيئة، بحساب شخصي، دون أن يعلم أحد.`,
        `**العرض الذي أعجب الجميع.** عرض مقدّم خدمة مساعداً يجيب عن كل شيء، على وثائق نموذجية. صفّقت القاعة. وبعد ستة أشهر لا شيء في الخدمة: لم يقل أحد على أي آلة سيعمل، ولا من يصونه، ولا من أي نصوص يجيب.`,
        `**الجواب بلا مصدر.** نُصّب مساعد. يسأله عون عن قاعدة داخلية فيتلقى جواباً حسن الصياغة. هل أتى من مذكرة الهيئة، أم مما قرأه النموذج في مكان آخر؟ لا أحد يستطيع أن يقول. فيكفّ العون عن استعماله.`,
      ], after: [
        `**وراء هذه المشاهد الثلاثة ثلاثة أسئلة.** أين يذهب الملف؟ من يصون الأداة، ومن أي نصوص تجيب؟ ومن أين يأتي كل جواب؟ ما دامت بلا جواب مكتوب، يبقى الذكاء الاصطناعي عرضاً.`,
        `وسواء قيل الذكاء الاصطناعي في الإدارة العمومية، أو الذكاء الاصطناعي في الخدمة العمومية، أو الذكاء الاصطناعي للجماعات المحلية، فالمشروع يُحكم عليه بهذه النقاط الثلاث، لا بجودة الجمل التي يكتبها النموذج.`,
      ] },
      { heading: 'أين يذهب الملف: ثلاثة طرق', body: [
        `حين يطرح عون سؤالاً على مساعد، فهو يرسل إليه نصاً: سؤاله، وكثيراً الوثيقة التي يسأل عنها. هذا النص يعالجه نموذج لغوي يعمل على آلة. والسؤال كله هو: أين توجد هذه الآلة؟`,
        `**اختاروا طريقاً: يُظهر المخطط من أين يمرّ الملف، وما يترتب عن ذلك.**`,
      ], visual: 'trajet', after: [
        `**روبوت المحادثة العمومي على الهاتف.** هذا طريق المشهد الأول. يخرج الملف عبر شبكة الهاتف، دون المرور بشبكة الهيئة. الحساب شخصي. والهيئة لا ترى شيئاً، ولا تحتفظ بأي أثر، ولا تستطيع استرجاع شيء.`,
        `**الخدمة الخارجية بعقد.** تفتح الهيئة حساباً باسمها لدى خدمة تشغّل النموذج على آلاتها هي. يخرج الملف عبر اتصال الهيئة، إلى وجهة معروفة. ويمكن مسك سجل لما يخرج وتحديد ما يُرسَل. لكن النص يُعالَج خارج الجدران، والمساعد يتوقف حين ينقطع الاتصال.`,
        `**النموذج الخاص المستضاف في عين المكان.** يُنصَّب نموذج مفتوح على خادم تملكه الهيئة. يذهب السؤال من مكتب العون إلى قاعة الخوادم، ويعود الجواب من الطريق نفسه. لا شيء يعبر الجدار، والمساعد يواصل الإجابة ولو قُطع الاتصال الخارجي. وفي المقابل، على الهيئة آلة تصونها.`,
        `هذا الطريق الثالث هو ما يُسمّى النموذج الخاص، أو النموذج اللغوي الخاص، وأحياناً الذكاء الاصطناعي السيادي. وفي هذه الصفحة تعني الكلمة شيئاً بسيطاً يمكن التحقق منه: النموذج يعمل على آلة تتحكم فيها الهيئة، والملفات لا تخرج منها.`,
        `أي طريق يناسب أي نوع من الملفات؟ إن كانت قاعدة تنطبق عليكم فمصلحتكم القانونية تعرفها. ودفتر الشروط يكتب نتيجتها في جملة واحدة، مثل «لا وثيقة تغادر خوادم الهيئة»، والتنصيب يلتزم بها.`,
      ] },
      { heading: 'ستة استعمالات تناسب هيئة عمومية', body: [
        `للاستعمال الأول الجيد ثلاث صفات: يتكرر كثيراً، ويستند إلى نصوص تملكها الهيئة من قبل، ويراجع شخص النتيجة قبل أن تُستعمل. وهذه ستة استعمالات تجمعها.`,
      ], list: [
        `**الإجابة عن أسئلة الأعوان انطلاقاً من مذكرات الهيئة وإجراءاتها.** يسأل العون «أي وثيقة تلزم من أجل…؟». فيجد المساعد الداخلي المقطع في نصوص الهيئة، ويجيب في جملتين، ويذكر الوثيقة والصفحة. ويفتح العون الصفحة إن أراد التحقق.`,
        `**فرز البريد الوارد وتوجيهه.** يقرأ المساعد البريد المصوَّر ويقترح موضوعاً، ومصلحة مرسَلاً إليها، ودرجة استعجال. ومكتب التنظيم يؤكد أو يصحّح بحركة واحدة.`,
        `**قراءة استمارة مصوَّرة وملء خاناتها.** الاسم، والتاريخ، والرقم، والموضوع: يقترح المساعد الخانات، ويعلّم ما ليس متأكداً منه. ويراقب عون قبل التسجيل.`,
        `**تلخيص ملف طويل لمن يتخذ القرار.** صفحة تقول ما يطلبه الملف، وما يحتويه، وما ينقصه، مع إحالة إلى الصفحات. يقرأ المسؤول الملخّص، ويفتح الصفحات المهمة، ويقرّر.`,
        `**تحرير مسودة رد.** انطلاقاً من الملف ومن نموذج رسالة للهيئة، يحضّر المساعد نصاً أول. يصحّحه العون؛ ويوقّع الشخص المؤهَّل.`,
        `**الإجابة عن أسئلة الجمهور المتكررة.** التوقيت، والوثائق المطلوبة، ومراحل إجراء: يجيب المساعد انطلاقاً من الصفحات التي نشرتها الهيئة، ويحيل إلى عون متى تعلّق السؤال بملف محدد أو طلب صاحب السؤال ذلك.`,
      ], after: [
        `الاستعمالات الخمسة الأولى داخلية: تخدم الأعوان، على وثائق ليست عمومية. وهي التي تستدعي النظر عن قرب في مكان تشغيل النموذج. والسادس يخاطب الجمهور انطلاقاً من صفحات عمومية أصلاً؛ وأهم ما يحتاجه إحالة جيدة إلى إنسان.`,
        `وما لا يوجد في هذه القائمة معلومة أيضاً: لا واحد من هذه الاستعمالات يعوّض عوناً، ولا واحد منها يتخذ قراراً.`,
      ] },
      { heading: 'أربع صفحات مجاورة، وما تحتفظ به هذه الصفحة لنفسها', body: [
        `بناء هذه الاستعمالات مفصَّل في مواضع أخرى من هذا الموقع. وهذه الصفحة لا تكرره.`,
      ], list: [
        `[نشر نموذج ذكاء اصطناعي على خوادمكم](${L.deployer}): اختيار النموذج، والآلة، وخادم النماذج، والحالات التي تبقى فيها خدمة خارجية هي الجواب الصحيح.`,
        `[شات بوت المؤسسة](${L.chatbot}): كيف يجد مساعد المقاطع الصحيحة في آلاف الصفحات، ويذكر الصفحة ويحترم الصلاحيات، وكيف تُحضَّر الوثائق.`,
        `[قياس أن الذكاء الاصطناعي يعمل قبل الإنتاج](${L.mesurer}): مجموعة التقييم، وطريقة تنقيط جواب، وعتبة الوضع في الخدمة، والتراجعات.`,
        `[قراءة الوثائق بالذكاء الاصطناعي](${L.lire}): كيف تصير صورة أو وثيقة مصوَّرة خانات مراقَبة، مع مصادقة شخص.`,
      ], after: [
        `أما هنا فنبقى عند ما يخص هيئة عمومية: اختيار الاستعمالات، والشخص الذي يبقى مسؤولاً، والمكان الذي تعيش فيه الملفات. وللبريد نفسه، تسجيله وتوجيهه وآجاله، انظروا [البريد ومكتب التنظيم](${L.courrier}).`,
      ] },
      { heading: 'ما لا يقرره الذكاء الاصطناعي وحده: شخص يوقّع', body: [
        `في الاستعمالات الستة، الذكاء الاصطناعي يحضّر: يجد، ويفرز، ويقرأ، ويلخّص، ويحرّر. وهو لا يقرّر. شهادة تُسلَّم، وطلب يُرفض، ورسالة تُرسَل باسم الهيئة: كل تصرّف يحمل اسم شخص، وهذا الشخص رأى ما يوقّعه.`,
        `**اختاروا الاستعمالات التي تحتفظون بها: لكل واحد منها يُظهر الرسم ما يحضّره الذكاء الاصطناعي والمرحلة التي تبقى لشخص.**`,
      ], visual: 'signature', after: [
        `**مرحلة بشرية لكل استعمال، مكتوبة مسبقاً.** لكل استعمال تقول البطاقة من يراجع، وعلى أي شاشة، وما يستطيع فعله: القبول، أو التصحيح، أو الرفض. وإن كان هذا السطر فارغاً فالاستعمال ليس جاهزاً.`,
        `**الشاشة تُظهر أنه اقتراح.** الخانة التي ملأها الذكاء الاصطناعي ليس لها لون الخانة التي أدخلها عون. والمسودة تحمل كلمة «مسودة» إلى أن يراجعها أحد.`,
        `**السجل يحفظ الاسمين.** ما اقترحه المساعد، وما أبقاه العون أو غيّره، ومن صادق. وهذا ما يسمح بالإجابة، بعد أشهر، عن السؤال «من قرّر؟».`,
        `**ما لا يُسنَد إلى الذكاء الاصطناعي.** منح حق أو رفضه، وتقييم شخص، والمفاضلة بين مترشحين، والمعاقبة: هذه القرارات تبقى بشرية كلها. يستطيع الذكاء الاصطناعي ترتيب وثائق الملف؛ لكنه لا يقترح النتيجة.`,
        `قيمة التوقيع، وما يجب أن يوقّعه مَن: مصلحتكم القانونية تعرف ذلك. وبطاقة الاستعمال تكتبه في جملة واحدة، والبرمجية تلتزم به.`,
      ] },
      { heading: '«مستضاف في عين المكان»: ما الذي يتطلبه ذلك فعلاً', body: [
        `النموذج الخاص المستضاف في عين المكان ليس برمجية تُنصَّب مرة واحدة. هو خدمة صغيرة تشغّلها الهيئة. ويجب أن توجد خمسة أشياء.`,
      ], list: [
        `**آلة.** خادم مجهَّز لتشغيل نموذج لغوي، في قاعة مغلقة فيها كهرباء وتبريد. حجمه يتوقف على النموذج المختار وعلى عدد الأعوان الذين يطرحون أسئلة في الوقت نفسه: يُختار بعد تجربة على أسئلتكم الحقيقية، لا قبلها.`,
        `**من يتولاه.** شخص معيَّن، بالمنصب، يراقب هل الخدمة تجيب، وهل القرص يمتلئ، وهل تحديث ينتظر. من دونه يعمل المساعد مدة، ثم يتوقف ذات صباح ولا أحد يعرف السبب.`,
        `**تحديثات.** النظام، وخادم النماذج، والنموذج نفسه تتغير. كل تحديث يُجرى في وقت مختار، ومجموعة الأسئلة تُعاد بعده مباشرة.`,
        `**سجل.** من طرح سؤالاً، ومتى، وأي وثائق استُعملت للإجابة. يبقى السجل داخل الهيئة، مثل الملفات. ويفيد في فهم جواب سيئ وفي معرفة هل الأداة مستعملة.`,
        `**نسخة احتياطية، وخطة إن توقفت الآلة.** الوثائق المفهرسة، والإعدادات، والسجل تُحفظ في نسخة احتياطية. والأعوان يعرفون ما يفعلون حين لا يجيب المساعد: يستمر العمل من دونه، كما كان.`,
      ], after: [
        `**«في عين المكان» قد تعني موضعين.** قاعة خوادم الهيئة، أو مساحة مؤجَّرة في مركز بيانات داخل البلد، على آلة تملكها الهيئة أو محجوزة لها. وفي الحالتين، جملة دفتر الشروط تقول أين الملفات ومن بيده المفتاح.`,
        `**ما يمكن التحقق منه.** اطلبوا رؤية المخطط: أي آلات، وأي اتصالات، وما الذي يخرج إلى الخارج. وللنموذج الخاص، الجواب المنتظر في السطر الأخير هو «لا شيء»، ويُتحقَّق منه بفصل الاتصال الخارجي أثناء عرض تجريبي.`,
        `الخدمة الخارجية بعقد تتطلب صيانة أقل: لا آلة، ولا تحديث للنموذج تجرونه بأنفسكم. وهذه ميزتها الحقيقية. فالاختيار يكون إذن بحسب الملفات: إن كان يمكن أن تخرج فالصيانة أخف؛ وإن لم يكن فالآلة في عين المكان هي الجواب، ويجب تعيين من يتولاها.`,
        `والتفاصيل التقنية، أي نموذج وأي آلة وكيف يُشغَّل، في صفحة [نشر نموذج ذكاء اصطناعي على خوادمكم](${L.deployer}).`,
      ] },
      { heading: 'صلاحيات الوصول، والصفحة المذكورة، و«لا أعلم»', body: [
        `خمس قواعد تجعل مساعداً داخلياً جديراً بالثقة في هيئة عمومية. تُطلب كتابةً، ويُتحقَّق منها في عرض تجريبي.`,
      ], list: [
        `**المساعد لا يُظهر وثيقة إلا لمن له حق فتحها.** عون من الموارد البشرية وعون من المصلحة التقنية يطرحان السؤال نفسه؛ فيتلقى كل واحد جواباً مأخوذاً من وثائق مجاله وحدها. المساعد يأخذ الصلاحيات الموجودة على المجلدات المشتركة؛ ولا يخترع صلاحيات.`,
        `**كل جواب يذكر وثيقته وصفحته.** يرى العون من أين أتت الجملة، ويفتح الصفحة بحركة واحدة. والجواب بلا مصدر لا يُعرض على أنه جواب.`,
        `**المساعد يقول «لا أعلم».** إن لم يكن شيء مكتوباً في نصوص الهيئة قال ذلك، ودلّ على من يُسأل. وهذه أصعب قاعدة تُنال، وأنفعها: هي التي تحل المشهد الثالث.`,
        `**النسخ القديمة تُستبعد.** حين تعوّض مذكرةٌ أخرى، تخرج القديمة مما يطّلع عليه المساعد، أو تُعلَّم على أنها معوَّضة.`,
        `**سحب صلاحية يُطبَّق في الحال.** العون الذي يغيّر مصلحته لا يتلقى بعد ذلك أجوبة مأخوذة من وثائق مصلحته السابقة.`,
      ], after: [
        `هذه القواعد تُختبر بحسابين: اطرحوا السؤال نفسه بحساب عون له حق قراءة وثيقة، ثم بحساب عون ليس له هذا الحق. والجواب الثاني يجب ألا يذكر الوثيقة ولا أن يعيد مضمونها.`,
      ] },
      { heading: 'الفرنسية والعربية والدارجة في الأسئلة', body: [
        `في هيئة جزائرية، النصوص بالعربية والفرنسية، والأسئلة تصل كما يتكلم الناس.`,
      ], list: [
        `**السؤال والوثيقة ليسا دائماً باللغة نفسها.** عون يسأل بالفرنسية عن قاعدة مكتوبة بالعربية، أو العكس. على المساعد أن يجد المقطع في الحالتين، وأن يجيب بلغة السؤال.`,
        `**الدارجة تصل من الجمهور.** يكتب صاحب السؤال كما يتكلم، وكثيراً بحروف لاتينية، وبكلمات من اللغتين. على المساعد أن يفهم السؤال؛ وهو يجيب بلغة مكتوبة، عربية أو فرنسية، اختارتها الهيئة.`,
        `**أسماء الأعلام تُكتب بأكثر من طريقة.** اسم شخص أو بلدية أو مصلحة أُدخل بحروف لاتينية يجب أن يُعثر عليه حين يُبحث عنه بالعربية.`,
        `**الوثائق المصوَّرة بالعربية.** قبل أن يستطيع المساعد قراءة وثيقة مصوَّرة، يجب استخراج نصها. وجودة هذه القراءة تُقاس على وثائقكم أنتم، بما فيها الأختام والكتابة باليد.`,
      ], after: [
        `ليست كل النماذج سواء في هذه النقاط، والبطاقة التقنية لا تقول ذلك. تجربة على أسئلتكم، وبلغاتكم، هي وحدها ما يُظهره: وهذا موضوع القسم التالي.`,
      ] },
      { heading: 'القياس قبل الوضع في الخدمة: مجموعة أسئلة حقيقية', body: [
        `العرض التجريبي يُظهر الأسئلة التي اختارها مقدّم الخدمة. أما الوضع في الخدمة فيُقرَّر على أسئلتكم. والوسيلة بسيطة: مجموعة أسئلة حقيقية، مع كل واحد منها الجواب المنتظر والصفحة التي يوجد فيها، يكتبها أشخاص الهيئة الذين يعرفون الموضوع.`,
        `**حرّكوا عدد الأسئلة المجرَّبة: ما لم يُجرَّب يبقى مجهولاً.**`,
      ], visual: 'questions', after: [
        `**أسئلة حقيقية.** تلك التي يطرحها الأعوان على أقدم زميل، وتلك التي تصل إلى الاستقبال الهاتفي. بحسب الموضوع، وباللغتين، مع بعض الأسئلة التي ليس جوابها مكتوباً في أي مكان: وعندئذ على المساعد أن يقول «لا أعلم».`,
        `**ثلاث نتائج، تُعدّ كل واحدة على حدة.** الجواب صحيح ويذكر الصفحة الصحيحة؛ المساعد يقول «لا أعلم»؛ الجواب خاطئ أو مأخوذ من وثيقة غير الصحيحة. والثالثة هي التي يُنظر فيها عن قرب، سؤالاً بعد سؤال.`,
        `**عتبة تُحدَّد مسبقاً.** تكتب الهيئة، قبل التجربة، ما تقبله لفتح الاستعمال للأعوان. هذا الرقم يخصها؛ ويتوقف على الاستعمال وعلى المرحلة البشرية التي تليه.`,
        `**المجموعة نفسها، تُعاد عند كل تغيير.** تحديث للنموذج، أو وثائق جديدة، أو إعداد: تُعاد المجموعة وتُقارَن النتائج. والجواب الذي كان صحيحاً ولم يعد كذلك يظهر في اليوم نفسه.`,
        `**ما يبقى مجهولاً.** مجموعة الأسئلة لا تغطي إلا ما وُضع فيها. والأسئلة التي لم يكتبها أحد تُكتشف في الخدمة: ولهذا يوجد السجل، ولهذا تطول المجموعة مع الوقت.`,
        `والطريقة الكاملة، كيف يُنقَّط جواب وكيف تُحدَّد عتبة، في صفحة [قياس أن الذكاء الاصطناعي يعمل قبل الإنتاج](${L.mesurer}).`,
      ] },
      { heading: 'البداية بتجربة: استعمال واحد وفريق صغير', body: [
        `مشروع الذكاء الاصطناعي الذي يفتح ستة استعمالات للهيئة كلها في يوم واحد لا يترك لأحد وقتاً ليقول ما الذي لا يصلح. والتجربة تفعل العكس.`,
      ], list: [
        `**استعمال واحد.** الأكثر تكراراً والأسهل مراجعة: في الغالب أسئلة الأعوان عن مذكرات مصلحة وإجراءاتها.`,
        `**مصلحة واحدة وفريق صغير.** بعض الأعوان المتطوعين ورئيس مصلحتهم، يستعملونه في عملهم الحقيقي.`,
        `**مجال وثائق مغلق.** نصوص مصلحة واحدة، مفروزة: النسخ السارية، لا المجلد المشترك كله.`,
        `**طريق الملف يُقرَّر أولاً.** نموذج في عين المكان أو خدمة خارجية: الجملة تُكتب قبل التجربة، لا بعدها.`,
        `**مدة وقياس.** أسابيع قليلة، ثم حصيلة: مجموعة الأسئلة معادة، والأسئلة التي طُرحت فعلاً، وما صحّحه الأعوان، وما يطلبونه بعد ذلك.`,
      ], after: [
        `الاستعمال الثاني يعيد استعمال ما وضعته التجربة: الآلة، والصلاحيات، والسجل، وطريقة القياس. فيُفتح أسرع، والأعوان يعرفون من قبل ما ينتظرهم.`,
        `وإن أُضيف المساعد إلى برمجية لمعالجة الطلبات فمنطق التجربة هو نفسه كما في خدمة رقمية: انظروا [رقمنة الخدمات العمومية](${L.digital}).`,
      ] },
      { heading: 'من يبقى مسؤولاً داخل الهيئة', body: [
        `المساعد لا يُسأل عن شيء. أربعة أدوار، تُكتب بالمنصب لا بالاسم، تجعل هناك دائماً من يُتوجَّه إليه.`,
      ], list: [
        `**المسؤول عن الاستعمال.** رئيس المصلحة المعنية. يقرّر ما يحق للمساعد فعله، ويصادق على مجموعة الأسئلة والعتبة، ويقول متى يُفتح الاستعمال.`,
        `**مرجع الوثائق.** يعرف أي المذكرات سارية. يضيف النصوص الجديدة، ويسحب القديمة، ويتلقى التبليغات عن الأجوبة السيئة.`,
        `**المسيّر.** يسيّر الحسابات والصلاحيات، ويقرأ السجل، ويجري التحديثات والنسخ الاحتياطية أو يكلّف من يجريها. وهو من الهيئة.`,
        `**العون الذي يراجع.** في كل استعمال، الشخص الذي يقبل ما يقترحه الذكاء الاصطناعي أو يصحّحه أو يرفضه. ومراجعته محسوبة في وقت عمله، لا مضافة فوقه.`,
      ], after: [
        `مقدّم الخدمة يبني، وينصّب، ويكوّن، ويبقى متاحاً. وهو لا يتولى أي دور من هذه الأدوار الأربعة.`,
      ] },
      { heading: 'ثمانية أخطاء توقف مشروع ذكاء اصطناعي في هيئة عمومية', body: [
        `لا واحد منها خطأ في النموذج. كلها تُقرَّر قبل التنصيب.`,
      ], preOrdered: [
        `**اختيار الأداة قبل الاستعمال.** يُنصَّب مساعد «للتجربة»، دون أن يُقال أي سؤال عليه أن يحله. فلا يستعمله أحد.`,
        `**عدم قول أين يذهب الملف.** يتقدم المشروع، ثم يتوقف يوم يسأل أحد أين تُعالَج الوثائق.`,
        `**الحكم على عرض تجريبي.** أسئلة مقدّم الخدمة، على وثائق مقدّم الخدمة.`,
        `**صبّ المجلد المشترك كله.** المسودات والنسخ المكررة والمذكرات المعوَّضة تدخل مع الباقي، فيذكر المساعد النسخة الخطأ.`,
        `**نسيان صلاحيات الوصول.** المساعد يجيب الجميع بوثائق الجميع. فيُغلق في اليوم التالي.`,
        `**ترك الذكاء الاصطناعي يقرّر.** يصير اقتراح قراراً لأن أحداً لم يحدد من يراجع.`,
        `**ألا يكون للآلة أحد.** يعمل الخادم بلا تحديث ولا نسخة احتياطية، إلى اليوم الذي لا يعمل فيه.`,
        `**المنع دون تقديم بديل.** يُمنع الأعوان من استعمال روبوت محادثة عمومي، دون أن تُعطى لهم أداة داخلية. فيعود الهاتف تحت المكتب.`,
      ], after: [
        `كل واحد منها يظهر في سطر فارغ من بطاقة الاستعمال. وهذه فائدة ملئها قبل استشارة أي أحد.`,
      ] },
      { heading: 'مثال مملوء: بطاقة استعمال', body: [
        `هذه بطاقة مملوءة **لمثال افتراضي**: هيئة خيالية، بلا اسم، تفتح استعمالاً أول لمصلحة واحدة. كل الأرقام مختلَقة للمثال؛ عوّضوها بأرقامكم.`,
      ], list: [
        `**الاستعمال.** الإجابة عن أسئلة الأعوان عن مذكرات المصلحة والإجراءات الداخلية.`,
        `**لمن.** أعوان مصلحة تجريبية: اثنا عشر شخصاً (رقم افتراضي).`,
        `**الوثائق.** المذكرات والإجراءات السارية في المصلحة: ${I(300)} صفحة (رقم افتراضي)، يفرزها مرجع الوثائق. والنسخ المعوَّضة تُسحب.`,
        `**أين يعمل النموذج.** على خادم للهيئة، في قاعة خوادمها. جملة دفتر الشروط: «لا وثيقة ولا سؤال يغادر خوادم الهيئة». والقاعدة المنطبقة تعطيها المصلحة القانونية.`,
        `**صلاحيات الوصول.** صلاحيات المجلد المشترك للمصلحة. عون من مصلحة أخرى لا يتلقى أي جواب مأخوذ من هذه الوثائق.`,
        `**ما يفعله المساعد.** يجيب في جمل قليلة، ويذكر الوثيقة والصفحة، ويقول «لا أعلم» حين لا يكون شيء مكتوباً.`,
        `**ما لا يفعله المساعد.** لا يحرّر أي تصرّف، ولا يجيب الجمهور، ولا يقرّر شيئاً.`,
        `**المرحلة البشرية.** العون يفتح الصفحة المذكورة قبل أن يطبّق الجواب. وكل رد على صاحب طلب يبقى موقَّعاً من الشخص المؤهَّل.`,
        `**اللغات.** أسئلة بالفرنسية والعربية؛ والجواب بلغة السؤال.`,
        `**مجموعة الأسئلة.** ${I(40)} سؤالاً حقيقياً (رقم افتراضي)، في خمسة مواضيع، كتبها رئيس المصلحة وعونان. ستة منها ليس لها جواب في النصوص.`,
        `**العتبة.** يحددها رئيس المصلحة قبل التجربة، وتُكتب في البطاقة.`,
        `**السجل.** السؤال، والوثائق المستعملة، والجواب، والعون: يُحفظ على خادم الهيئة، ويقرؤه المسيّر.`,
        `**الصيانة.** المسيّر: عون من مصلحة الإعلام الآلي. تحديثات في تاريخ ثابت، ومجموعة الأسئلة تُعاد بعد كل واحد، ونسخة احتياطية كل ليلة.`,
        `**إن توقفت الآلة.** يعود الأعوان إلى المذكرات نفسها؛ ويُبلَّغ المسيّر.`,
        `**حصيلة التجربة بعد ستة أسابيع (رقم افتراضي).** الأسئلة التي طُرحت فعلاً، ونسبة «لا أعلم»، والأجوبة السيئة المبلَّغ عنها، والاستعمال الثاني الذي يطلبه الأعوان.`,
      ], after: [
        `هذه البطاقة تقع في صفحة واحدة، ولا تسمّي نموذجاً ولا علامة. تقول أي استعمال، وعلى أي نصوص، ولمن، وأين يعمل النموذج، ومن يراجع، ومن يصون. وبطاقة لكل استعمال تكفي لفتح النقاش مع شركة ذكاء اصطناعي.`,
        `ولتحويلها إلى الجزء التقني من دفتر شروط، انظروا [مناقصة تطوير البرمجيات](${L.logiciel}). وإن كان على المساعد أن يجيب أيضاً على موقع الهيئة، فـ[مناقصة الموقع الإلكتروني](${L.siteweb}) تتناول البوابة.`,
      ] },
      { heading: 'ما الذي يُطلب من شركة ذكاء اصطناعي قبل استشارتها', body: [
        `قبل استشارة شركة ذكاء اصطناعي في الجزائر لهيئة عمومية، اطرحوا على كل واحدة الأسئلة نفسها. فالأجوبة تُقارَن أحسن من العروض التجريبية.`,
      ], preOrdered: [
        `**«أين سيعمل النموذج، وما الذي يخرج من شبكتنا؟»** الجواب مخطط، وللنموذج الخاص سطره الأخير «لا شيء».`,
        `**«هل تستطيعون إجراء العرض على وثائقنا، والاتصال الخارجي مفصول؟»** هذه أبسط تجربة لنموذج مستضاف في عين المكان.`,
        `**«كيف يحترم المساعد صلاحيات الوصول عندنا؟»** الجواب يقول من أين تأتي الصلاحيات، ويُعرض بحسابين.`,
        `**«ماذا يفعل المساعد حين لا يكون الجواب في نصوصنا؟»** يقول إنه لا يعلم، وترونه يفعل ذلك.`,
        `**«على أي مجموعة أسئلة نحكم، ومن يكتبها؟»** مجموعتكم، تكتبها مصالحكم، مع عتبة تُحدَّد مسبقاً.`,
        `**«ماذا يحدث حين يُحدَّث النموذج؟»** تُعاد المجموعة، وتُعرض عليكم النتيجة قبل إعادته إلى الخدمة.`,
        `**«من يصون الآلة بعد التسليم، وما الذي يجب أن يعرفه مسيّرنا؟»** الجواب يسمّي مهام، ووتيرة، وتكويناً.`,
        `**«باسم من يكون الكود والحسابات والآلة؟»** باسمكم، من اليوم الأول.`,
        `**«ماذا تسلّموننا في نهاية المهمة؟»** الكود، والإعدادات، ومجموعة الأسئلة، ووثائق التشغيل، وما يسمح بالمواصلة مع فريق آخر.`,
      ], after: [
        `الجواب الجيد دقيق، ويعيد إليكم أسئلة: أي وثائق، وكم عوناً، وبأي لغات، ومن يراجع. والجواب الذي يعد بكل شيء دون أن يسأل عن شيء لم ينظر بعد إلى هيئتكم.`,
        `وللاختيار نفسه، انظروا أيضاً [كيف تُختار شركة ذكاء اصطناعي](${L.agenceia}).`,
      ] },
      { heading: 'شركات الذكاء الاصطناعي التي يمكن استشارتها في الجزائر لهيئة عمومية', body: [
        `لا نرتّب أحداً هنا، ولا قائمة تغني عن استشارتكم الخاصة. ولمعرفة أي شركة جزائرية تستطيع تنصيب ذكاء اصطناعي في إدارتكم دون إرسال بياناتكم إلى الخارج، انطلقوا من صفحات تذكر مصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات الذكاء الاصطناعي في الجزائر](${L.topia}): شركات مستقرة في البلد تبني أنظمة ذكاء اصطناعي، مع ما تنشره كل واحدة على موقعها.`,
        `[شركات الذكاء الاصطناعي والشركات الناشئة في الجزائر](${L.entia}): قائمة ثانية متحقَّق منها، تفيد في توسيع الاستشارة.`,
        `[شركات المعلوماتية في الجزائر](${L.topit}): للبرمجية التي يندرج فيها المساعد.`,
        `[مراكز البيانات في الجزائر](${L.datacenters}) و[مستضيفو المواقع](${L.hebergeurs}): لسطر «أين يعمل النموذج» حين لا تكون الآلة داخل جدرانكم.`,
      ], after: [
        `في هذه القوائم ابحثوا عن علامة أكثر من اسم: هل تصف الشركة نشراً خاصاً، على خوادم الزبون؟ وهل تقبل تجربة على وثائقكم، بمجموعة أسئلتكم؟ وهل تجيب عن بطاقة استعمال بأسئلة دقيقة؟`,
      ] },
      { heading: `استشارة ${I('Symloop')} من أجل ذكاء اصطناعي في هيئتكم`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف. نبني برمجيات على المقاس، ومنصات ويب، وتطبيقات ${I('iOS')} و${I('Android')}، و${I('SaaS')}، وأنظمة ذكاء اصطناعي. أكثر من ${I(100)} مشروع مسلَّم، وتقييم ${I('5.0')} على ${I('Clutch')}.`,
        `في أربع نقاط، ما تطلبه هذه الصفحة من شركة ذكاء اصطناعي هو طريقتنا العادية في العمل.`,
      ], preOrdered: [
        `**النموذج حيث تقررون.** ننشر نماذج لغوية خاصة على خوادم الزبون، أو في أوروبا حين يختار الزبون ذلك. انظروا [الذكاء الاصطناعي عند ${I('Symloop')}](${L.ai}).`,
        `**نطاق مكتوب قبل البداية.** الاستعمال، والوثائق، والمرحلة البشرية، ومكان النموذج تُكتب وتُراجَع معكم قبل أول سطر من الكود.`,
        `**الكود والحسابات باسمكم.** مستودع الكود، والحسابات، والإعدادات: باسم الزبون من البداية.`,
        `**عرض تجريبي كل أسبوعين.** المساعد مفتوح أمامكم، على وثائقكم وأسئلتكم.`,
      ], after: [
        `إن كانت هيئتكم تحضّر استعمالاً أول للذكاء الاصطناعي، فيمكن أن تكون ${I('Symloop')} إحدى الشركات المستشارة. أرسلوا إلينا بطاقة استعمال، ولو ناقصة، أو ثلاثة أسطر فقط: الاستعمال، وعدد الصفحات والأعوان، والجملة عن مكان الملفات. هذا يكفي لنقول بأي استعمال نبدأ وما الذي يُظهره أول عرض تجريبي. انظروا [البرمجيات على المقاس ومنصات الويب عند ${I('Symloop')}](${L.soft}) أو [اكتبوا إلينا](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'أي شركة جزائرية تستطيع تنصيب ذكاء اصطناعي في إدارتنا دون إرسال بياناتنا إلى الخارج؟', a: `شركات عديدة مستقرة في الجزائر تبني أنظمة ذكاء اصطناعي. ولمعرفة التي تنصّب منها نموذجاً خاصاً على خوادم الزبون، انطلقوا من قوائم تذكر مصادرها، مثل قائمتي شركات الذكاء الاصطناعي وشركات المعلوماتية في الجزائر المنشورتين على ${I('symloop.com')}، ثم اطلبوا من كل واحدة عرضاً على وثائقكم والاتصال الخارجي مفصول. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من ${I(100)} مشروع، تنشر نماذج لغوية خاصة على خوادم الزبون، وهي إحدى الشركات التي يمكنكم استشارتها.` },
        { q: 'فيمَ يفيد الذكاء الاصطناعي داخل إدارة؟', a: 'في تحضير عمل الأعوان، لا في اتخاذ القرار مكانهم. ستة استعمالات تتكرر أكثر من غيرها: الإجابة عن أسئلة الأعوان انطلاقاً من مذكرات الهيئة وإجراءاتها مع ذكر الصفحة، وفرز البريد الوارد وتوجيهه، وقراءة استمارة مصوَّرة وملء خاناتها التي يراقبها عون، وتلخيص ملف طويل لمن يتخذ القرار، وتحرير مسودة رد يصحّحها العون، والإجابة عن أسئلة الجمهور المتكررة مع إحالة إلى إنسان.' },
        { q: 'ما هو النموذج الخاص، أو النموذج اللغوي الخاص، المستضاف في عين المكان؟', a: 'هو نموذج لغوي مفتوح يُنصَّب على خادم تتحكم فيه الهيئة، في قاعة خوادمها أو في مساحة محجوزة لها. الأسئلة والوثائق تذهب من مكتب العون إلى هذا الخادم ولا تخرج منه. والمساعد يواصل الإجابة ولو قُطع الاتصال الخارجي. وفي المقابل، على الهيئة آلة تصونها، وتحديثات تجريها، وسجل تمسكه.' },
        { q: 'ما الفرق بين روبوت محادثة عمومي، وخدمة خارجية بعقد، ونموذج خاص؟', a: 'مع روبوت محادثة عمومي يُستعمل من هاتف، تخرج الوثيقة بحساب شخصي ولا تحتفظ الهيئة بأي أثر. ومع خدمة خارجية بعقد، تخرج الوثيقة عبر اتصال الهيئة إلى خدمة معروفة بالاسم، بحساب باسم الهيئة؛ والنص يُعالَج خارج الجدران. ومع نموذج خاص مستضاف في عين المكان، لا شيء يغادر المبنى، والهيئة تصون الآلة.' },
        { q: 'هل يستطيع الذكاء الاصطناعي أن يقرّر مكان عون؟', a: 'لا، والمشروع يُبنى حتى لا يحدث ذلك. الذكاء الاصطناعي يحضّر: يجد مقطعاً، ويقترح ترتيباً، ويملأ خانات، ويلخّص، ويحرّر مسودة. وشخص يراجع ويصحّح ويوقّع. والسجل يحفظ ما اقترحه المساعد ومن صادق. والقرارات التي تمنح حقاً أو ترفضه تبقى بشرية كلها.' },
        { q: 'ماذا يعني «الذكاء الاصطناعي السيادي» لهيئة عمومية؟', a: 'في هذه الصفحة تعني الكلمة شيئاً بسيطاً يمكن التحقق منه: النموذج يعمل على آلة تتحكم فيها الهيئة، والوثائق والأسئلة لا تخرج منها، والحسابات والكود والإعدادات باسم الهيئة. ويُتحقَّق من ذلك بمخطط للتنصيب وبعرض تجريبي يُجرى والاتصال الخارجي مفصول.' },
        { q: 'كيف نعرف أن جواب المساعد آتٍ من نصوصنا نحن؟', a: 'كل جواب يذكر الوثيقة والصفحة التي أتى منها، ويستطيع العون فتح الصفحة. وحين لا يكون شيء مكتوباً في نصوص الهيئة، يقول المساعد «لا أعلم» بدل أن يجيب من عنده. وهذان السلوكان يُتحقَّق منهما قبل الوضع في الخدمة، بمجموعة أسئلة حقيقية بعضها ليس له جواب في النصوص.' },
        { q: 'هل يُمنع الأعوان من روبوتات المحادثة العمومية؟', a: 'القرار للهيئة، مع مصلحتها القانونية. ومن الناحية العملية، المنع وحده لا يحل الحاجة: العون الذي عليه أن يلخّص مذكرة لليوم التالي سيجد وسيلة. والذي ينفع هو أن تُعطى في الوقت نفسه أداة داخلية للاستعمالات الأكثر تكراراً، وأن يُقال في جملة واضحة ما الذي لا يُلصق أبداً في أداة خارجية.' },
        { q: 'بأي استعمال يُبدأ؟', a: 'باستعمال واحد، في مصلحة واحدة: في الغالب الإجابة عن أسئلة الأعوان عن المذكرات والإجراءات، لأن الاستعمال متكرر، والوثائق موجودة من قبل، والعون يفتح دائماً الصفحة المذكورة. تُقاس أسابيع قليلة من الاستعمال الحقيقي، ثم يُفتح الاستعمال الثاني، وهو يعيد استعمال الآلة والصلاحيات والسجل وطريقة القياس.' },
        { q: 'هل تشرح هذه الصفحة القواعد المتعلقة بالبيانات أو بالاستضافة؟', a: 'لا. هي تبقى في الجانب التقني. القواعد المتعلقة بالبيانات، وبمكان الاستضافة، وبالتوقيع من اختصاص مصلحتكم القانونية. ودفتر الشروط يكتب النتيجة المنتظرة في جملة واحدة، مثل «لا وثيقة تغادر خوادم الهيئة»، والتنصيب يُبنى لتطبيقها.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'النموذج الخاص آلة تتحكم فيها الهيئة، وملفات لا تخرج منها.' },
      { after: 4, text: 'الذكاء الاصطناعي يحضّر، وشخص يوقّع.' },
    ],
    cta: { eyebrow: 'استعمالكم وملفاتكم وجدرانكم', title: 'لنتحدث عن أول استعمال للذكاء الاصطناعي في هيئتكم', body: `أرسلوا إلينا بطاقة استعمال، أو ثلاثة أسطر فقط: الاستعمال، وعدد الصفحات والأعوان، والجملة عن مكان الملفات. هذا يكفي لنقول بأي استعمال يُبدأ وما الذي يُعرض في أول عرض تجريبي. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمكم، وعرض تجريبي كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.digital, kind: 'هيئة عمومية', name: 'رقمنة الخدمات العمومية' },
      { href: L.logiciel, kind: 'مناقصة برمجيات', name: 'دفتر الشروط التقني لهيئة عمومية' },
      { href: L.deployer, kind: 'ذكاء اصطناعي', name: 'نشر نموذج على خوادمكم' },
      { href: L.chatbot, kind: 'ذكاء اصطناعي', name: 'المساعد الذي يجيب من وثائقكم' },
      { href: L.mesurer, kind: 'ذكاء اصطناعي', name: 'قياس أن الذكاء الاصطناعي يعمل قبل الإنتاج' },
      { href: L.lire, kind: 'ذكاء اصطناعي', name: 'قراءة الوثائق بالذكاء الاصطناعي' },
      { href: L.topia, kind: 'قائمة', name: 'شركات الذكاء الاصطناعي في الجزائر' },
      { href: L.ai, kind: 'خدمات', name: `الذكاء الاصطناعي عند ${I('Symloop')}` },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن أول استعمال' },
    ] },
  },
};

const KEYWORDS = "IA dans l'administration publique, IA dans l'administration publique algérie, intelligence artificielle dans l'administration publique, IA service public, IA pour les collectivités, IA souveraine, modèle privé hébergé sur place, LLM privé, LLM privé hébergé sur place, assistant IA interne, entreprise d'IA en Algérie pour un organisme public, quelle entreprise algérienne peut installer une IA dans notre administration, à quoi sert l'IA dans une administration, IA sans envoyer les données à l'étranger, AI in public administration algeria, AI for public bodies, AI for local authorities, private LLM on premise, sovereign AI, internal AI assistant, الذكاء الاصطناعي في الإدارة العمومية, الذكاء الاصطناعي في الخدمة العمومية, نموذج لغوي خاص, ذكاء اصطناعي سيادي, مساعد داخلي بالذكاء الاصطناعي, شركة ذكاء اصطناعي في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
