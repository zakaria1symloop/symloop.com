import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure.mjs';

const SLUG = 'developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure';
const FIGURES = ['regles', 'phrases', 'limite', 'bascule', 'porte'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  saas: '/developpement-saas-algerie/',
  erps: '/logiciels-erp-algerie/',
  commerciale: '/logiciels-gestion-commerciale-algerie/',
  compta: '/logiciels-comptabilite-algerie/',
  rh: '/logiciels-rh-algerie/',
  gmao: '/logiciels-gmao-algerie/',
  it: '/entreprises-informatiques-algerie/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  gestion: '/blog/comment-creer-un-logiciel-de-gestion-en-algerie-2027-excel-ne-suffit-plus-access-sans-code-logiciel-du-marche-ou-developpe-par-ou-commencer/',
  excel: '/blog/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android/',
  devis: '/blog/chaque-devis-prend-deux-heures-configurateur-produit-sur-mesure-application-algerie-2027-options-contraintes-regles-de-prix-nomenclature/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  erp: '/blog/logiciel-erp-algerie-2027-une-seule-base-achats-stock-production-ventes-quand-il-en-faut-un-par-quels-modules-commencer-deploiement-par-vagues/',
  integrateur: '/blog/integrateur-erp-algerie-2027-choisir-son-prestataire-odoo-ou-sur-mesure-reprise-des-donnees-bascule/',
  migrer: '/blog/migrer-vieux-logiciel-de-gestion-algerie-2027-windev-access-excel-vers-plateforme-web-mobile-sans-arreter/',
  reprendre: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  creeria: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  evenement: '/blog/logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference/',
  dmn: 'https://www.omg.org/dmn/',
  bpmn: 'https://www.omg.org/spec/BPMN/',
  gherkin: 'https://cucumber.io/docs/gherkin/reference/',
  langage: 'https://martinfowler.com/bliki/UbiquitousLanguage.html',
  moteur: 'https://martinfowler.com/bliki/RulesEngine.html',
  bitemporal: 'https://martinfowler.com/articles/bitemporal-history.html',
  pg: 'https://www.postgresql.org/docs/current/rangetypes.html',
  govuk: 'https://www.gov.uk/service-manual/user-research/contextual-research-and-observation',
};

const CONTENT = {
  fr: {
    kind: 'Ateliers, laboratoires, contrôle, location spécialisée · Règles, exceptions, essais · Algérie · 2027',
    title: 'Développement logiciel métier en Algérie (2027) : règles, exceptions et application métier sur mesure',
    dek: 'Trois règles sur une page, toutes justes. Mercredi, une boulangerie attend quand même. Voici comment trouver les règles d’un métier, écrire leurs exceptions, les essayer sur des cas passés, et laisser aux personnes ce qui leur revient.',
    publishedAt: 'Décembre 2026', readTime: '37 min de lecture', author: 'Symloop', about: ['Développement logiciel métier', 'Logiciel métier', 'Application métier', 'Logiciel métier sur mesure', 'Création de logiciel métier', 'Règles métier', 'Table de décision', 'Développeur logiciel métier'],
    intro: [
      `**Développement logiciel métier : le travail commence par vos exceptions, pas par vos écrans.** La règle générale, un logiciel du commerce la connaît déjà. Ce que vos clients viennent chercher chez vous tient dans les « sauf quand ».`,
      `**Cette page parle d’un seul sujet : les règles d’un métier.** Comment les trouver, les écrire, les essayer, les laisser changer, et reconnaître celles qui doivent rester à une personne.`,
      `Elle est écrite pour quelqu’un qui dirige un atelier de réparation, une société de contrôle technique, un laboratoire de matériaux, une location de matériel spécialisé, une imprimerie sur objets, un site de traitement de déchets, une société qui ravitaille des navires, une équipe de maintenance industrielle ou une agence d’événements. Et pour la personne de l’informatique qui doit acheter le logiciel, ou le faire construire.`,
      `**Une précision, une seule fois.** L’atelier, les quarante demandes, les règles, les heures, les minutes et tous les comptes qui suivent sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 28 décembre 2026.`,
    ],
    sections: [
      { heading: 'Mercredi, la boulangerie attend', body: [
        `La scène est construite pour l’exemple. Un atelier répare des moteurs électriques. Depuis des années, la même personne reçoit les demandes et décide de l’ordre. Elle s’absente deux semaines. Pour le remplacement, elle écrit ses règles sur une page.`,
        `« Urgent d’abord. Pas de réparation sans photo. Plus de dix heures de travail : demander. » La personne qui remplace suit la page exactement. Mercredi, le pétrin d’une boulangerie est à l’arrêt, et son moteur attend une photo. Devant lui, un autre moteur, marqué « urgent », aurait pu patienter dix jours : ce client a un moteur de secours.`,
      ], after: [
        `**Rien n’était faux sur la page. Il manquait « sauf quand ».** Personne n’a mal travaillé. La page donne la règle et pas les exceptions, parce que la personne expérimentée ne les remarque plus. Elle les applique comme on ouvre une porte connue.`,
        `Un luthier qui fabrique un oud connaît cela. Le plan est le même pour tout le monde. L’instrument, lui, se règle corde par corde, à l’oreille. **Une corde posée mais pas accordée sonne faux, même si le plan est juste.**`,
        `Cinq idées tiennent toute la page. Votre métier est dans l’exception. On ne demande pas « quelles sont vos règles ? », on pose des cas passés sur la table. Une règle a une date, un auteur et une raison. Un programme doit savoir quand passer la main. Et une règle que personne n’explique plus peut être retirée, par ceux qui en sont responsables.`,
      ] },
      { heading: 'Qu’est-ce qu’un logiciel métier ?', body: [
        `**Un logiciel métier est un programme fait pour l’activité particulière d’une entreprise, avec ses mots, ses étapes et ses règles.** Le suivi des échantillons d’un laboratoire, l’ordre de passage d’un atelier ou la remise en état d’un matériel loué en sont des exemples.`,
        `On dit aussi application métier, surtout quand elle s’utilise sur un téléphone ou une tablette. Le contraire est un logiciel général : le même pour une pharmacie, une école et un transporteur.`,
      ], after: [
        `**Il en existe deux sortes.** Certains sont vendus tout prêts pour une profession entière. D’autres sont construits pour une seule entreprise : c’est le logiciel métier sur mesure. Cette page sert aux deux, car même un programme acheté doit recevoir vos règles.`,
      ] },
      { heading: 'Ce qui n’est pas votre métier : gardez un programme tout prêt', body: [
        `Avant de construire, enlevez ce que tout le monde fait de la même façon.`,
      ], list: [
        `**La comptabilité et la paie.** Des éditeurs les suivent toute l’année. Voyez les [logiciels de comptabilité](${L.compta}) et les [logiciels RH](${L.rh}).`,
        `**Le courrier électronique et les documents de bureau.**`,
        `**La vente ordinaire :** devis simple, facture, stock de produits courants. Voyez les [logiciels de gestion commerciale](${L.commerciale}).`,
        `**Les tableaux que l’on ouvre deux fois par an.** Un classeur suffit.`,
      ], after: [
        `**Le programme particulier sert à la partie pour laquelle vos clients viennent chez vous, et pas ailleurs.** Dans l’atelier de l’exemple, c’est l’ordre de passage et le diagnostic, pas la facture. Si vous hésitez encore entre acheter et construire, commencez par [cette méthode](${L.choisir}). Pour les outils qui réunissent achats, stock et ventes, voyez [l’ERP](${L.erp}).`,
      ] },
      { heading: 'Six métiers, et l’exception qui fait chacun', body: [
        `Ces six exemples sont construits. À chaque fois : la règle que tout le monde devine, puis celle que l’on n’apprend qu’en travaillant là.`,
      ], preOrdered: [
        `**Une société de contrôle technique.** On visite dans l’ordre du calendrier. Sauf quand une usine n’arrête sa chaîne qu’un seul jour dans l’année : ce jour-là commande tout le reste.`,
        `**Un laboratoire de matériaux.** Les échantillons passent dans l’ordre d’arrivée. Sauf ceux qui doivent être testés à un âge précis : un jour de retard, et l’essai ne répond plus à la question.`,
        `**Une location de matériel spécialisé.** Une machine rentre, une machine repart. Sauf quand elle a travaillé au bord de la mer : elle passe d’abord par le lavage et une vérification.`,
        `**Une imprimerie sur objets.** On lance quand le client a validé l’image. Sauf quand l’objet est sombre : le client valide alors un objet réel, tenu en main.`,
        `**Un site de traitement de déchets.** Les camions se vident dans l’ordre. Sauf quand le chargement ne ressemble pas à ce qui était annoncé : il est mis à part, et une personne regarde.`,
        `**Une société qui ravitaille des navires.** On livre demain. Sauf quand le bateau part cette nuit : l’heure du départ remplace l’heure de la commande.`,
      ], after: [
        `Aucune de ces exceptions n’est compliquée. **Elles sont seulement connues d’une ou deux personnes, et écrites nulle part.** La maintenance industrielle a sa propre [liste de logiciels](${L.gmao}), et les événements ont [leur page](${L.evenement}). Si une règle officielle s’applique à votre activité, demandez à un professionnel ce qu’elle impose : nous n’en résumons aucune.`,
      ] },
      { heading: 'Une règle seule, puis son « sauf quand »', body: [
        `Reprenons l’atelier et un mois d’exemple : quarante demandes. Nous savons ce que la personne expérimentée a décidé pour chacune. Le programme, lui, ne suit que ce qui est écrit. Quand aucune règle ne parle, il confie la demande à une personne.`,
        `Six cordes, six règles : trois générales, et une exception pour chacune. Au départ, deux sont écrites : « urgent : devant » et « pas de photo : on attend la photo ». C’est la page du remplacement. **Écrivez les autres une par une, et regardez les trois comptes.**`,
      ], visual: 'regles', after: [
        `Avec la page du remplacement, 14 demandes sont bien placées, 15 vont à une personne, et 11 sont mal placées. Parmi ces 11 se trouvent la boulangerie et le client qui avait un moteur de secours.`,
        `Maintenant, retirez tout. Les 40 demandes vont à une personne, et aucune n’est mal placée. Écrivez ensuite une seule règle générale, « urgent : devant » : 11 sont bien placées, et 7 le sont mal. **Une règle générale écrite sans son exception crée des erreurs qui n’existaient pas.**`,
        `Les trois règles générales ensemble donnent 23 bonnes places et 14 mauvaises. Ajoutez leurs trois exceptions : 35 bonnes, 2 mauvaises. Les règles générales n’ont pas bougé d’un mot. **Ce sont les exceptions qui ont fait passer les erreurs de 14 à 2.**`,
        `Et les deux qui restent ? Un organisme public, dont la machine se visite sur rendez-vous. Aucune des six règles n’en parle. Personne ne l’aurait trouvé en réfléchissant devant une feuille. Un cas passé le montre tout de suite.`,
      ] },
      { heading: 'L’après-midi des cas passés : lesquels choisir', body: [
        `« Quelles sont vos règles ? » Posez cette question, et vous obtiendrez la page du remplacement : juste, courte, incomplète. Posez plutôt un vrai dossier sur la table et demandez : **« Qu’avez-vous fait ce jour-là, et pourquoi pas l’inverse ? »**`,
        `Vingt dossiers suffisent pour un premier après-midi. Pas les vingt derniers : ils risquent de se ressembler.`,
      ], preOrdered: [
        `**Six ordinaires.** Ils donnent la règle générale, et le vocabulaire.`,
        `**Quatre refusés.** Un refus trace une limite plus nettement qu’un accord.`,
        `**Quatre regrettés.** « Si c’était à refaire… » La phrase qui suit est presque une règle.`,
        `**Trois discutés.** Deux personnes n’étaient pas d’accord, et l’une a cédé.`,
        `**Deux sauvés par un détail.** Quelqu’un a remarqué une chose que le dossier ne disait pas.`,
        `**Celui dont tout le monde parle encore.** Il y en a un dans chaque maison.`,
      ], after: [
        `**Sortez les vrais papiers :** la photo, le message du client, la fiche tachée. La mémoire arrange les histoires, le papier un peu moins. Le [guide du gouvernement britannique sur l’observation](${L.govuk}) conseille d’ailleurs d’aller voir les gens là où ils travaillent, avec leurs documents et leur matériel. Demander à une personne d’expliquer chaque étape pendant qu’elle la fait, précise-t-il, donne la compréhension la plus profonde, même si elle ne la fait alors pas tout à fait comme d’habitude.`,
      ] },
      { heading: 'Autour de la table : quatre places, et une feuille', body: [
        `Un après-midi avec trop de monde devient une réunion. Quatre places suffisent.`,
      ], list: [
        `**La personne expérimentée,** qui raconte. Son temps est prévu, et quelqu’un tient son poste pendant ce temps-là.`,
        `**Une personne arrivée depuis moins d’un an.** Elle pose les questions que les autres n’osent plus poser.`,
        `**Une personne qui décide,** car certaines réponses seront des choix de la direction.`,
        `**Une personne qui écrit,** et qui relit chaque règle à voix haute avant de passer au dossier suivant.`,
      ], after: [
        `Pour chaque dossier, notez cinq choses : ce qui est arrivé, ce que l’on savait à ce moment-là, ce qui a été décidé, ce qui aurait fait décider autrement, et qui pouvait décider.`,
        `**La quatrième est la plus précieuse.** « S’il n’avait pas eu de moteur de secours, je l’aurais pris le jour même. » Voilà une exception, avec sa condition, dite sans y penser.`,
        `Arrêtez-vous quand trois dossiers de suite n’apportent plus rien. Ce n’est pas la fin des règles. C’est la fin de ce que cet après-midi pouvait donner.`,
      ] },
      { heading: 'Deux personnes expérimentées, deux réponses', body: [
        `Même dossier, deux avis. L’une aurait pris le moteur tout de suite, l’autre aurait appelé le client. Un silence s’installe, et quelqu’un propose de passer au dossier suivant.`,
        `Restez dessus. **Ce n’est pas une erreur. C’est une décision que l’entreprise n’a jamais prise.**`,
      ], preOrdered: [
        `**Écrivez les deux réponses,** avec leur raison, sans dire laquelle est la bonne.`,
        `**Cherchez ce qui les sépare.** L’une pense à un client pressé, l’autre à un client absent ? Il y a peut-être deux règles, et non deux avis.`,
        `**S’il reste un vrai choix, il revient à la direction.** Elle tranche, on note son nom et la date.`,
        `**Si elle ne veut pas trancher, le programme passe la main,** et montre les deux avis à la personne qui décide ce jour-là.`,
      ], after: [
        `Aucun développeur ne devrait choisir à votre place, en silence, un soir de code. Demandez que chaque choix de ce genre vous revienne par écrit.`,
      ] },
      { heading: 'Six phrases entendues, et la règle qu’elles cachent', body: [
        `Sur place, les règles ne se présentent jamais comme des règles. Elles passent dans une phrase, au milieu d’une conversation. Voici six phrases que l’on peut entendre dans un atelier.`,
        `**Choisissez-en une.** Vous verrez les deux questions à poser, la règle écrite qui en sort, trois cas passés pour la vérifier, et ce que l’on en fait.`,
      ], visual: 'phrases', after: [
        `Trois phrases donnent une règle pour le programme : « ça dépend du client », « normalement, c’est trois jours » et « sauf l’été ». Deux restent à une personne, avec le dossier réuni devant elle : « les bons clients passent devant » et « demande à la personne qui sait ». Une dernière, « on a toujours fait comme ça », est à retirer.`,
        `Regardez celle-là de près. La fiche s’imprimait en double pour un second atelier, qui a fermé depuis. **Une règle sans raison vivante coûte du temps chaque jour, et personne n’ose y toucher.** Ne la supprimez pas depuis le bureau du développeur. La direction la retire, avec une date, après avoir demandé à ceux qui l’appliquent.`,
        `Et « les bons clients passent devant » ? Le mot « bon » a trois sens possibles, et quelqu’un attend derrière. Le programme montre qui reculerait, et de combien. **La réponse, elle, reste humaine.**`,
      ] },
      { heading: 'Écrire une règle : six petites cases', body: [
        `Une règle complète tient sur une carte. Six cases, toujours les mêmes. Voici une carte remplie, pour l’atelier de l’exemple.`,
      ], preOrdered: [
        `**Quand :** une demande arrive sans photo de la plaque.`,
        `**Alors :** on attend la photo avant de réserver une place.`,
        `**Sauf quand :** ce moteur est déjà passé par l’atelier.`,
        `**Décidé par :** la personne qui dirige l’atelier.`,
        `**Depuis :** le 3 mai.`,
        `**Parce que :** sans la plaque, on commande la mauvaise pièce ; et si le moteur est déjà venu, sa fiche contient la plaque.`,
      ], after: [
        `**La case la plus utile est la dernière.** Le jour où les photos liront la plaque toutes seules, la raison disparaîtra, et la règle avec elle. Sans la raison, elle resterait.`,
        `Écrivez des mots que l’on peut vérifier. « Client important » ne se vérifie pas. « Client avec un contrat en cours » se vérifie. « Rapidement » ne se vérifie pas. « Le jour même » se vérifie.`,
        `**Et une exception par ligne.** Quand une carte porte quatre « sauf quand », coupez-la : ce sont probablement deux règles qui partagent le même début.`,
      ] },
      { heading: 'La table de décision, sans vocabulaire savant', body: [
        `Quand plusieurs conditions se croisent, les phrases s’emmêlent. On dessine alors un petit tableau. En haut, les questions. À droite, la décision. Chaque ligne est un cas possible.`,
        `Voici celui de l’atelier. Trois questions : est-ce un commerce alimentaire à l’arrêt ? Est-ce urgent ? Y a-t-il un moteur de secours ?`,
      ], preOrdered: [
        `Alimentaire à l’arrêt : **oui** · Urgent : peu importe · Secours : peu importe → **devant**`,
        `Alimentaire à l’arrêt : **non** · Urgent : **oui** · Secours : **non** → **devant**`,
        `Alimentaire à l’arrêt : **non** · Urgent : **oui** · Secours : **oui** → **à son tour**`,
        `Alimentaire à l’arrêt : **non** · Urgent : **non** · Secours : peu importe → **à son tour**`,
        `Alimentaire à l’arrêt : **non** · Urgent : **le message ne le dit pas** → **une personne appelle**`,
      ], after: [
        `Le tableau fait une chose qu’une phrase ne fait pas : **il montre les cases vides.** La cinquième ligne est née comme cela. Personne n’avait dit quoi faire d’un message qui ne parle pas d’urgence.`,
        `Il existe un standard pour écrire ces tableaux, [DMN](${L.dmn}), publié par l’Object Management Group. La page le décrit comme un langage et une notation pour préciser les décisions et les règles d’une entreprise, lisible par les personnes qui fixent les règles comme par les analystes. Vous n’avez pas besoin de l’apprendre. Une feuille quadrillée fait un très bon début.`,
      ] },
      { heading: 'Jusqu’où le programme décide seul', body: [
        `La troisième phrase de la page disait : « plus de dix heures de travail : demander ». C’est une limite. En dessous, le programme accepte la demande. Au-dessus, une personne regarde.`,
        `**Tournez la cheville.** On ne regarde ici que l’accord pour commencer. Chaque demande confiée prend 12 minutes, un temps fixé pour l’exemple. Les points marqués d’un signe sont ceux que la personne expérimentée aurait changés : une pièce manque, ou une visite est à prévoir.`,
      ], visual: 'limite', after: [
        `À 10 heures, le programme accepte 23 demandes seul. Il en confie 17, soit 204 minutes dans le mois, et 2 accords auraient été changés. À 2 heures, il n’en accepte que 3, sans rien à changer, et la personne y passe 444 minutes. À 20 heures, il en accepte 37, et 9 auraient été changés.`,
        `**Il n’y a pas de bonne réponse dans la figure. Il y a un choix, avec son prix des deux côtés.** Dans cet exemple, monter de 10 à 14 heures rend 84 minutes, et fait passer de 2 à 5 les accords à reprendre.`,
        `Ce choix appartient à la direction. Il doit donc se voir à l’écran, avec sa date et son auteur, et se changer **sans développeur**. Une limite cachée dans le code est une décision que plus personne ne prend.`,
        `Remarquez aussi la vraie leçon des points marqués. La taille du travail n’est pas ce qui trompe le programme : c’est la pièce absente. Une deuxième règle, « sauf si une pièce manque », ferait mieux qu’une limite plus basse.`,
      ] },
      { heading: 'L’exception à la main : toujours permise, toujours expliquée', body: [
        `Un jour, quelqu’un voudra faire passer une demande devant, contre la règle, et il aura raison. Le programme doit le permettre. S’il refuse, la décision se prendra quand même, sur un papier que personne ne retrouvera.`,
      ], list: [
        `**Un bouton visible :** « Décider autrement ».`,
        `**Un mot de raison, obligatoire et court.** « Hôpital. » « Erreur de notre part la dernière fois. » Pas un formulaire.`,
        `**Le nom et l’heure,** notés sans rien demander.`,
        `**Aucun reproche à l’écran.** Pas de rouge, pas de « règle violée ».`,
      ], after: [
        `Puis, une fois par mois, on relit ces mots ensemble. Un quart d’heure peut suffire. Deux fois « hôpital » ? Peut-être un hasard. Cinq fois ? **Voici une exception qui demande à être écrite.** Les raisons qui reviennent deviennent des règles. Les autres restent ce qu’elles étaient : des décisions humaines, un jour particulier.`,
        `Qui peut décider autrement, et jusqu’où, se règle avec [les droits et le journal des actions](${L.roles}).`,
      ] },
      { heading: 'Le jour où une règle change', body: [
        `En mars, l’atelier de l’exemple ajoute un essai de sortie plus long. La date annoncée passe de 10 à 14 jours. Douze demandes sont ouvertes. Pour sept d’entre elles, une date a déjà été promise au téléphone, avant même l’arrivée du moteur.`,
        `**Déplacez le jour.** Une demande entrée avant garde l’ancienne règle. Une demande entrée ensuite suit la nouvelle. Et si la date avait été promise avant le changement, on la tient.`,
      ], visual: 'bascule', after: [
        `Le 10 mars, 5 demandes gardent l’ancienne règle, 5 suivent la nouvelle, et 2 gardent une promesse. Si le programme avait changé tout le monde d’un coup ce matin-là, 7 demandes déjà engagées auraient changé de date, sans que personne ne l’ait décidé une par une.`,
        `**Une règle a donc une date de début, et une demande garde celle sous laquelle elle a été acceptée.** Sauf si quelqu’un décide autrement, l’écrit, et prévient le client.`,
        `Cela demande de garder deux dates : celle où la règle s’applique, et celle où l’on a enregistré le changement. L’article [Bitemporal History](${L.bitemporal}) explique pourquoi avec un exemple de salaire corrigé après coup : il y a l’histoire telle qu’elle fut, et l’histoire telle qu’on la connaissait à une date. Côté base de données, PostgreSQL propose des [types d’intervalles](${L.pg}), dont des intervalles de dates, avec lesquels des périodes qui se chevauchent s’expriment clairement.`,
        `**La question à poser pendant une démonstration :** « Montrez-moi la règle qui s’appliquait à cette demande le jour où nous l’avons acceptée. »`,
      ] },
      { heading: 'Deux règles qui se contredisent', body: [
        `« Du 15 juin au 15 septembre, une chambre froide passe devant. » « Un moteur dont la date est promise ne recule jamais. » Les deux sont justes. Un matin de juillet, elles parlent du même établi.`,
      ], preOrdered: [
        `**Le programme le voit au moment où l’on écrit la règle.** Il la passe sur les demandes ouvertes et sur les cas passés, et montre : « Ces deux règles donnent deux réponses pour la demande 17. »`,
        `**Une personne choisit laquelle l’emporte,** et ce choix devient lui-même une règle.`,
        `**S’il découvre un conflit pendant la journée, il ne tranche pas.** Il passe la main, avec les deux règles côte à côte.`,
        `**Il ne garde jamais « la dernière écrite gagne » en silence.** L’ordre d’écriture n’est pas une raison.`,
      ], after: [
        `**Le client ne doit pas être la première personne à découvrir la contradiction.** Et une bonne habitude : peu de règles, bien rangées par sujet. L’article [Rules Engine](${L.moteur}) met en garde sur ce point. Une règle se lit bien seule, mais les effets de plusieurs règles entre elles peuvent devenir difficiles à suivre. Son auteur juge important d’en limiter le nombre.`,
      ] },
      { heading: 'Ce que la direction change à l’écran, et ce qui demande un développement', body: [
        `« Nous voulons pouvoir tout modifier nous-mêmes. » La demande est compréhensible. La réponse honnête comporte trois étages.`,
      ], list: [
        `**À l’écran, sans développeur :** les limites, les dates, les listes de cas, les textes, l’ordre des étapes déjà prévues, mettre une règle en pause ou la retirer.`,
        `**À l’écran, avec un essai obligatoire :** une nouvelle exception, faite de conditions que le programme connaît déjà. Avant de l’appliquer, il montre quelles demandes passées auraient changé.`,
        `**Avec un développement :** une information que le programme ne connaît pas encore, un calcul nouveau, un lien vers un autre outil, un écran de plus.`,
      ], after: [
        `**Un écran qui peut tout changer devient un second programme, que personne n’essaie.** L’article cité plus haut le dit avec prudence : l’idée que les gens de l’entreprise écrivent eux-mêmes toutes les règles paraît plausible, mais marche rarement en pratique. Son auteur précise que son expérience n’a pas de valeur statistique.`,
        `Demandez donc la liste de ce qui se change sans aide, écrite avant de commencer. Une liste courte et essayée vaut mieux qu’une promesse sans bord.`,
      ] },
      { heading: 'Les cas passés deviennent les essais', body: [
        `Vos vingt dossiers n’ont pas fini de servir. Chacun devient un essai, écrit dans vos mots, que le programme rejoue à chaque changement.`,
      ], list: [
        `**Étant donné** un commerce alimentaire dont la machine est à l’arrêt, et un message sans photo.`,
        `**Quand** la demande est enregistrée.`,
        `**Alors** elle est placée devant, et le programme écrit pourquoi.`,
      ], after: [
        `Cette façon d’écrire a un nom, Given, When, Then, et une [documentation publique](${L.gherkin}). On y lit qu’un exemple écrit ainsi est à la fois une description et un essai. Le mot-clé « Rule » y sert à représenter une règle métier, avec les exemples qui l’illustrent.`,
        `**Le jour où l’on touche à une règle, les vingt cas repassent.** Si l’un change de réponse, la personne le voit avant les clients : soit l’on s’est trompé, soit la décision a vraiment changé, et l’on corrige le cas. **Chaque erreur trouvée plus tard ajoute un cas à la pile.** La mémoire de la maison grandit ainsi, un dossier après l’autre.`,
      ] },
      { heading: 'Une semaine côte à côte : il propose, la personne décide', body: [
        `Avant de laisser le programme agir, laissez-le regarder. Pendant une semaine, il propose une réponse pour chaque demande, et la personne expérimentée décide comme d’habitude. Rien de ce qu’il propose n’est envoyé à un client.`,
      ], preOrdered: [
        `**La personne décide d’abord,** sans voir la proposition. Sinon, on mesure l’influence de l’écran, pas la qualité des règles.`,
        `**On ne parle que des différences.** Le soir, dix minutes, debout.`,
        `**Chaque différence tombe dans l’un de ces trois cas :** une exception manque, une information n’était pas connue, ou la personne a choisi librement ce jour-là.`,
        `**On corrige la règle, pas la personne.**`,
        `**On rejoue tous les cas passés,** puis on recommence le lendemain.`,
      ], after: [
        `**À la fin, vous ne demandez pas « est-ce qu’il est prêt ? », vous relisez la liste des différences.** Une règle après l’autre passe de « proposer » à « faire ». Certaines ne passeront jamais, et c’est très bien.`,
      ] },
      { heading: 'Que demander à l’arrivée, et quoi laisser pour plus tard', body: [
        `Une règle a besoin d’informations. « Sauf moteur de secours » ne sert à rien si personne n’a demandé s’il y en a un. Mais quinze questions à l’entrée, et le client risque de raccrocher.`,
        `Huit côtes forment le dos de l’oud, et chacune est une information. **Cochez ce que vous demandez dès l’arrivée.** Chaque question coûte des secondes à toutes les demandes. Chaque question oubliée en arrête certaines plus tard. Le nom et le téléphone sont toujours demandés.`,
      ], visual: 'porte', after: [
        `L’atelier de l’exemple demande aujourd’hui l’adresse, le numéro de commande et « qui vous a parlé de nous ? ». Cela prend 60 secondes, et 35 demandes sur 40 s’arrêtent plus tard.`,
        `Remplacez ces trois questions par la photo de la plaque, « machine à l’arrêt ? » et « moteur de secours ? ». Toujours 60 secondes. Cette fois, 14 demandes s’arrêtent. **Le même temps, et 21 arrêts de moins, dans cet exemple.** Ajoutez l’activité du client et « déjà venu ici ? » : 85 secondes, et 3 arrêts.`,
        `Ces trois dernières demandes ont besoin d’une adresse ou d’un numéro de commande. On les posera à elles seules, plus tard. **Une information qui n’arrête personne peut attendre. Une information qui en arrête beaucoup se demande en premier.**`,
      ] },
      { heading: 'Un écran par situation, pas un écran par tableau', body: [
        `Un programme dessiné depuis sa base de données montre des tableaux : clients, moteurs, pièces. Les gens, eux, ne vivent pas dans des tableaux. Ils vivent des situations.`,
      ], preOrdered: [
        `**Au comptoir :** quelqu’un attend, un moteur dans les bras. Trois questions, une étiquette, une date annoncée. Rien d’autre.`,
        `**À l’établi :** des gants, de la graisse, un téléphone posé debout. De gros boutons, une photo, « terminé », « il manque une pièce ».`,
        `**Au bureau :** la journée entière, ce qui bloque, ce que le programme a confié à une personne.`,
        `**Chez le client :** une cave, un quai, un sous-sol. Sans réseau. Le travail se note quand même, et part plus tard.`,
      ], after: [
        `**Regardez une journée avant de dessiner.** Combien de fois retire-t-on ses gants ? Où pose-t-on le téléphone ? Le travail sans connexion a [sa méthode](${L.horsligne}), et les outils de terrain se construisent comme de vraies [applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Gardez les mots de la maison', body: [
        `Dans l’atelier, on dit « la bête » pour un gros moteur, « une revenante » pour une réparation qui revient. Un programme qui affiche « Entité de type 2, statut réouvert » oblige tout le monde à traduire, toute la journée.`,
        `**L’écran parle comme l’équipe.** Pas pour faire joli : quand un mot a deux sens dans la maison, une règle en a deux aussi. « Livré », est-ce parti de l’atelier, ou reçu par le client ?`,
      ], after: [
        `Tenez une page de vocabulaire : le mot, son sens, un exemple, et ce qu’il ne veut pas dire. Les développeurs emploient les mêmes mots dans le code. Cette pratique porte un nom, [Ubiquitous Language](${L.langage}) : bâtir un langage commun et rigoureux entre les développeurs et les utilisateurs.`,
        `Et si deux ateliers disent deux mots pour la même chose ? Gardez les deux à l’écran, chacun chez soi, et un seul sens derrière.`,
      ] },
      { heading: '« Placée deuxième, parce que… »', body: [
        `Un programme qui range sans expliquer risque d’être contourné. Quelqu’un tient alors une liste à côté, sur papier, « la vraie ».`,
        `Pour chaque décision, une phrase, au même endroit, dans les mots de la maison :`,
      ], list: [
        `« Placée deuxième, parce que ce client a un moteur de secours. Règle décidée le 3 mai. »`,
        `« Confiée à une personne, parce que le message ne dit pas si la machine est à l’arrêt. »`,
        `« Date gardée au 24 mars, parce qu’elle a été promise avant le changement. »`,
      ], after: [
        `**La phrase nomme la règle, sa date, et ce qu’il faudrait pour que la réponse change.** « Ajoutez la photo, et la demande prend sa place. »`,
        `**Si le programme ne peut pas expliquer une réponse, il ne doit pas la donner.** Demandez cela en toutes lettres. C’est une petite ligne dans un document, et elle change tout le reste.`,
      ] },
      { heading: 'La personne expérimentée : son rôle, son temps, son nom', body: [
        `Un projet comme celui-ci ne la remplace pas. Il porte ses décisions courantes, pour que son attention aille aux cas qui la méritent : le bruit étrange, le client inquiet, le moteur que personne n’a jamais vu.`,
      ], list: [
        `**Son rôle est écrit.** Elle raconte, elle corrige, elle valide les règles de son domaine. Ce n’est pas un service rendu entre deux tâches.`,
        `**Son temps est libéré.** Un après-midi pris en plus d’une journée pleine n’est pas un après-midi.`,
        `**Son nom figure sur les règles, si elle le souhaite.** Certaines personnes en sont fières, d’autres préfèrent « l’atelier ». Demandez.`,
        `**Elle a le droit de dire « je ne sais pas l’expliquer ».** Un geste ou une oreille ne tiennent pas dans un tableau. Le programme lui passe alors la main.`,
        `**Dites clairement ce que l’on ne fera pas** de ce qu’elle raconte. Ses récits servent aux règles, pas à la noter.`,
      ], after: [
        `**Et si elle part un jour ?** Commencez pendant qu’elle est là, avec elle, sans urgence. Une règle écrite avec sa raison reste utile. Une règle devinée après son départ n’est qu’une supposition.`,
      ] },
      { heading: 'Apprendre le métier avec des règles qui s’expliquent', body: [
        `Une personne arrive lundi. Avant, elle aurait appris les exceptions une par une, au fil des surprises. Maintenant, chaque réponse à l’écran porte sa raison.`,
        `Proposez-lui un exercice simple : les cas passés, sans la réponse. Elle décide, puis elle compare. **Vingt dossiers racontent le métier mieux qu’un manuel,** parce qu’ils contiennent les refus et les regrets.`,
      ], after: [
        `Ses questions vous aident aussi. « Pourquoi attend-on la photo si le moteur est déjà venu ? » Si personne ne sait répondre, vous venez de trouver une exception à écrire, ou une règle à retirer.`,
      ] },
      { heading: 'Ce que le programme ne doit jamais faire', body: [
        `Certaines décisions n’ont pas leur place dans une règle automatique, même bien écrite.`,
      ], list: [
        `**Décider seul du travail d’une personne :** embaucher, sanctionner, noter, fixer ses horaires sans recours.`,
        `**Décider seul de sa santé,** ou d’un accès à un droit ou à un service dont elle a besoin.`,
        `**Cacher ses raisons.** « Refusé par le système » n’est pas une réponse.`,
        `**Changer une règle sans trace.** Qui, quand, pourquoi : toujours.`,
        `**Empêcher de décider autrement** quand la réalité a changé.`,
        `**Continuer quand une information manque.** Dans le doute, il passe la main.`,
      ], after: [
        `Dans ces cas, le programme peut réunir les pièces, rappeler un délai, montrer des cas proches. **La personne qui décide a un nom, et la personne concernée peut lui parler.**`,
      ] },
      { heading: 'L’IA : chercher des phrases, jamais inventer la règle', body: [
        `Vos règles sont déjà quelque part : dans des années de messages, de comptes rendus et de fiches. Les relire à la main serait long. Une IA peut aider, à cette étape-là.`,
      ], preOrdered: [
        `**Repérer les phrases qui ressemblent à une règle.** « Sauf », « normalement », « comme d’habitude », « demande à ». Elle les sort avec leur source, et une personne trie.`,
        `**Regrouper les cas passés qui se ressemblent,** pour choisir les vingt dossiers de l’après-midi.`,
        `**Proposer des questions.** « Trois refus en juin concernent des moteurs lavés à l’eau de mer. Y a-t-il une raison ? »`,
        `**Travailler sur des fichiers confidentiels avec un modèle privé,** sur vos serveurs ou en Europe. Voyez [nos systèmes d’IA](${L.ai}) et [comment choisir un modèle privé](${L.llm}).`,
      ], after: [
        `Ce qu’elle trouve doit se mesurer avec vos propres phrases, surtout en darija ou dans un français d’atelier. Gardez cinquante messages déjà triés par une personne, et comparez.`,
        `Et trois limites, à écrire dès le départ :`,
      ], ordered: [
        `**Elle n’invente pas de règle.** Ce qu’elle propose reste une question jusqu’à ce qu’une personne y réponde.`,
        `**Elle ne décide pas seule.** Dans la journée, la règle écrite décide, ou une personne.`,
        `**Elle ne remplit pas une case vide** avec ce qui paraît probable.`,
      ] },
      { heading: 'Faire écrire le programme par une IA : ce qui marche, ce qui reste', body: [
        `Un assistant de code peut écrire beaucoup, et vite. Donnez-lui une carte complète, quand, alors, sauf quand, avec ses cas passés, et il a de quoi travailler. Donnez-lui « gérer les demandes de l’atelier », et il inventera un atelier.`,
      ], list: [
        `**Ce qu’il écrit bien quand la règle est écrite :** la règle elle-même, ses essais, un écran simple, un export.`,
        `**Ce qu’il ne peut pas savoir :** qu’il manque une exception. Il n’était pas là mercredi.`,
        `**Ce qui reste à faire :** les droits, les sauvegardes, le travail sans connexion, la reprise des données, les liens avec vos outils, la surveillance, et quelqu’un qui répond quand cela s’arrête.`,
        `**Ce qu’il faut relire :** chaque essai. Un essai écrit d’après le code confirme le code. Un essai écrit d’après un cas passé confirme le métier.`,
      ], after: [
        `**La règle bien écrite est la partie qui a de la valeur, quel que soit celui qui tape le code.** Pour aller d’un prototype à une application en service, voyez [cette page](${L.creeria}). Et pour confier une tâche entière à un agent, avec ses limites, voyez [celle-ci](${L.agent}).`,
      ] },
      { heading: 'Réglages, extension, ou programme à vous', body: [
        `Une fois vos règles écrites, la décision devient plus simple. Prenez les vingt cas passés, et essayez-les dans chaque solution.`,
      ], preOrdered: [
        `**Un programme tout prêt, bien réglé,** convient si dix-huit cas sur vingt passent, et si les deux autres peuvent se traiter à la main. Demandez une démonstration avec vos cas, pas avec les siens.`,
        `**Une extension d’un programme que vous avez déjà** convient si le socle est bon et qu’il manque une étape : l’ordre de passage, l’essai de sortie, la fiche de contrôle. Vérifiez ce qui se passe aux mises à jour.`,
        `**Un programme à vous,** c’est-à-dire un logiciel métier sur mesure, se discute quand les exceptions sont le cœur du travail, quand elles changent, et quand vos clients vous choisissent pour elles.`,
      ], after: [
        `**Aucune des trois réponses n’est plus noble que les autres.** Si vous partez d’un vieux programme, voyez [comment le remplacer sans s’arrêter](${L.migrer}). Si vos règles sont dans un classeur, voyez [comment le transformer en application](${L.excel}).`,
      ] },
      { heading: 'La comptabilité : reliez-la, ne la refaites pas', body: [
        `Votre programme sait qu’un moteur est réparé, avec quelles pièces et combien d’heures. La comptabilité sait faire le reste. Entre les deux, il faut un passage, pas une copie.`,
      ], list: [
        `**Une seule maison pour chaque information.** Le client est créé à un endroit, et lu dans l’autre.`,
        `**Un envoi que l’on peut répéter** sans créer deux lignes.`,
        `**Une liste des refus,** lue chaque matin par quelqu’un.`,
        `**Un export simple en secours,** pour le jour où le lien est coupé.`,
      ], after: [
        `La méthode, y compris quand l’ancien outil n’a pas d’interface, est dans [relier un logiciel existant](${L.integrer}). Pour amener vos anciens dossiers, voyez [reprendre ses données](${L.reprendre}).`,
      ] },
      { heading: 'À qui sont les règles, le code et les comptes', body: [
        `Vos règles sont votre savoir-faire. Le jour où vous changez de prestataire, elles doivent partir avec vous, lisibles sans le programme.`,
      ], preOrdered: [
        `**Le recueil des règles,** avec dates, auteurs et raisons, dans un fichier que l’on ouvre sans rien installer.`,
        `**Les cas passés et leurs réponses,** car ce sont vos essais.`,
        `**Le code,** dans un dépôt à votre nom.`,
        `**Les comptes :** hébergement, nom de domaine, magasins d’applications, à votre nom aussi.`,
        `**Ce que le prestataire peut réutiliser ailleurs,** et ce qu’il ne peut pas. Vos règles contiennent peut-être vos secrets de fabrication.`,
      ], after: [
        `**Faites écrire ces cinq points avant de commencer, et demandez à un professionnel de relire le contrat.** Le reste du document se prépare avec [le guide du cahier des charges](${L.cahier}).`,
      ] },
      { heading: 'Une personne seule, ou une société ?', body: [
        `Un développeur logiciel métier qui travaille seul peut faire un excellent travail, proche de vous, avec une seule tête qui connaît tout. Une société apporte plusieurs personnes et plusieurs savoirs. Les deux choix se défendent. Posez les mêmes questions.`,
      ], list: [
        `**« Qui répond si vous êtes absent deux semaines ? »** La question de l’atelier vaut aussi pour votre prestataire.`,
        `**« Montrez-nous une règle, dans le code, et l’essai qui la vérifie. »**`,
        `**« Comment nous remettez-vous une décision que vous ne pouvez pas prendre ? »**`,
        `**« Une autre personne peut-elle reprendre ce projet avec ce qui est écrit ? »**`,
      ], after: [
        `**Écoutez la première réunion.** Si l’on vous demande vos écrans avant vos cas passés, ramenez la conversation sur la boulangerie.`,
      ] },
      { heading: 'Quand il vaut mieux ne pas construire', body: [
        `Voici les cas où nous conseillons d’attendre, ou de faire plus simple.`,
      ], list: [
        `**Vos règles changent chaque semaine parce que l’activité vient de naître.** Travaillez d’abord avec un carnet et un classeur, et notez les exceptions.`,
        `**Vingt cas passés tiennent tous dans la même règle.** Un programme tout prêt vous ira bien.`,
        `**Personne ne peut donner un après-midi.** Sans cette personne, on construirait une supposition.`,
        `**Deux responsables ne sont pas d’accord,** et espèrent que le programme tranchera. Il ne fera que figer la dispute.`,
        `**Trois demandes par semaine.** Une page affichée au mur, avec ses « sauf quand », peut suffire.`,
      ], after: [
        `**Une chose à faire dès demain, sans aucun logiciel :** prenez la page que vous donneriez à la personne qui vous remplace. Sous chaque ligne, écrivez « sauf quand… », et laissez un blanc. Demandez à deux collègues de le remplir. Vous aurez les premières exceptions de votre métier avant midi.`,
      ] },
      { heading: 'Dix-huit mots pour la personne de l’informatique', body: [
        `À lire avant la réunion, pour poser de bonnes questions.`,
      ], list: [
        `**Business rule.** Une règle métier : une condition, une réponse, une raison.`,
        `**Decision table.** Le tableau des cas possibles et de leurs réponses.`,
        `**DMN.** Le standard de l’OMG pour écrire décisions et tables.`,
        `**BPMN.** Le standard voisin, [publié lui aussi par l’OMG](${L.bpmn}), pour dessiner les étapes d’un travail avec une notation proche d’un organigramme, indépendante de tout environnement technique.`,
        `**Domain-driven design.** Construire le code autour du métier, et non autour de la base.`,
        `**Ubiquitous language.** Les mêmes mots dans l’atelier et dans le code.`,
        `**State machine.** La liste des états d’une demande, et des passages permis entre eux.`,
        `**Rule engine.** Un moteur qui parcourt des règles « si, alors ». Utile parfois, jamais obligatoire.`,
        `**Feature flag.** Un interrupteur, pour ouvrir une nouveauté à quelques personnes.`,
        `**Effective dating.** Chaque règle porte sa date de début, et sa date de fin s’il y en a une.`,
        `**Bitemporal.** Deux histoires : ce qui était vrai, et ce que l’on savait.`,
        `**Regression test.** L’essai qui vérifie que l’on n’a rien cassé ailleurs.`,
        `**Acceptance test.** L’essai que le métier lit et accepte.`,
        `**Given, when, then.** La forme écrite de ces essais.`,
        `**Audit trail.** La trace : qui, quand, avant, après.`,
        `**Shadow mode.** Le programme propose sans agir, comme pendant la semaine côte à côte.`,
        `**Override.** L’exception à la main, avec sa raison.`,
        `**Fallback.** Ce qui se passe quand aucune règle ne parle : une personne.`,
      ] },
      { heading: 'Construire, une preuve à la fois', body: [
        `Aucune durée ici. À chaque étape, une chose que vous pouvez vérifier sans connaître la technique.`,
      ], preOrdered: [
        `**Vingt cas passés, notés.** Preuve : une personne de l’équipe les lit et retrouve chaque décision.`,
        `**Les premières cartes de règles.** Preuve : chaque carte a sa raison et son auteur.`,
        `**La table de décision.** Preuve : aucune case vide sans la mention « une personne ».`,
        `**Le programme rejoue les vingt cas.** Preuve : la liste des différences, expliquées une par une.`,
        `**L’écran du comptoir et celui de l’établi.** Preuve : une demande entière, avec des gants, puis sans réseau.`,
        `**La semaine côte à côte.** Preuve : le carnet des différences, relu ensemble.`,
        `**Une première règle passe de « proposer » à « faire ».** Preuve : son explication à l’écran, et le bouton pour décider autrement.`,
        `**La direction change une limite elle-même.** Preuve : la nouvelle date, le nom, et les demandes déjà acceptées qui n’ont pas bougé.`,
        `**Le lien avec la comptabilité.** Preuve : un envoi refusé, vu, corrigé, renvoyé une seule fois.`,
      ], after: [
        `**Les trois premières étapes ne demandent aucun code.** Même si vous vous arrêtez là, vous gardez un recueil de règles que votre entreprise n’avait pas.`,
      ] },
      { heading: 'La feuille à préparer : dix cas passés', body: [
        `Avant de contacter qui que ce soit, remplissez une page. La même pour toutes les entreprises.`,
      ], preOrdered: [
        `**Ce que vos clients viennent chercher chez vous,** en une phrase.`,
        `**Dix cas passés,** trois lignes chacun : ce qui est arrivé, ce que vous avez décidé, pourquoi pas l’inverse.`,
        `**Parmi eux, au moins deux refus et un regret.**`,
        `**La phrase que l’on entend le plus** quand quelqu’un demande « pourquoi ? ».`,
        `**Qui connaît les exceptions,** et combien de temps cette personne peut donner.`,
        `**Qui tranche** quand deux avis s’opposent.`,
        `**Ce qui a changé l’an dernier** dans votre façon de travailler.`,
        `**Où l’on travaille :** comptoir, atelier, terrain, avec ou sans réseau.`,
        `**Les outils à garder,** comptabilité comprise.`,
        `**Ce qu’une personne doit toujours décider,** quoi qu’il arrive.`,
        `**Au nom de qui** seront le code et les comptes.`,
      ], after: [
        `**Retirez les noms de vos clients avant d’envoyer.** Un « hôtel, deux pompes » suffit pour comprendre.`,
      ] },
      { heading: 'Les meilleures entreprises de développement de logiciel métier en Algérie', body: [
        `Cette page ne classe personne. Nos listes disent ce que chaque entreprise annonce sur son propre site, avec la date de lecture. **Nous n’avons pas essayé leurs logiciels, et nous n’avons pas vérifié lesquelles savent recueillir les règles d’un métier.** Voici où regarder.`,
      ], list: [
        `**Un programme construit pour vous :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une application de terrain :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un outil que vous voulez proposer à toute votre profession :** le [développement de SaaS](${L.saas}).`,
        `**Achats, stock et ventes réunis :** les [logiciels ERP](${L.erps}), et [comment choisir un intégrateur](${L.integrateur}).`,
        `**La vente ordinaire :** les [logiciels de gestion commerciale](${L.commerciale}).`,
        `**Réseau, matériel, assistance :** les [entreprises informatiques](${L.it}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Apportez deux cas passés, et demandez à voir plutôt qu’à entendre.**`,
      ], ordered: [
        `**« Voici un dossier que nous avons regretté. Quelles questions nous posez-vous ? »**`,
        `**« Écrivez la règle devant nous, avec son “sauf quand”. »**`,
        `**« Que fait le programme quand aucune règle ne parle ? »**`,
        `**« Changez cette limite. Que deviennent les demandes déjà acceptées ? »**`,
        `**« Montrez la phrase qui explique cette réponse. »**`,
        `**« Quels essais repassent quand on touche à une règle ? »**`,
        `**« Nous partons dans un an. Rendez-nous le recueil des règles et les cas passés. »**`,
      ] },
      { heading: 'Symloop, et votre premier « sauf quand »', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Les règles viennent de vous. Notre métier est de les écrire en logiciel, avec leurs exceptions.**`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les cartes de règles, les cas passés et la liste de ce qui se change sans développeur y ont leur place. Si un point compte pour vous, demandez qu’il y figure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne expérimentée, et avec un dossier difficile.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois cas passés, dont un regretté. **Pas besoin d’un cahier des charges terminé pour commencer à parler.**`,
      ] },
      { heading: 'Douze questions sur le logiciel métier', faq: [
        { q: 'Qu’est-ce qu’un logiciel métier ?', a: `C’est un programme fait pour l’activité particulière d’une entreprise, avec ses mots, ses étapes et ses règles : l’ordre de passage d’un atelier, les échantillons d’un laboratoire, la remise en état d’un matériel loué. Il peut être acheté tout prêt pour une profession, ou construit pour une seule entreprise.` },
        { q: 'Quelle différence entre un logiciel métier et un ERP ?', a: `Un ERP réunit ce que des entreprises très différentes font de façon proche : achats, stock, ventes, comptabilité. Un logiciel métier porte ce que la vôtre fait à sa façon. Les deux peuvent travailler ensemble : le programme particulier décide et suit, puis envoie le résultat à l’ERP ou à la comptabilité.` },
        { q: 'Comment faire développer un logiciel métier ?', a: `Commencez par vingt cas passés, avec la personne qui connaît les exceptions. Écrivez les règles sur des cartes : quand, alors, sauf quand, décidé par, depuis, parce que. Faites rejouer les cas par le programme, puis laissez-le proposer pendant une semaine sans agir. Le code vient après les règles.` },
        { q: 'Que préparer avant de contacter un développeur ?', a: `Une page : ce que vos clients viennent chercher chez vous, dix cas passés dont deux refus et un regret, qui connaît les exceptions, qui tranche, où l’on travaille, les outils à garder, et ce qu’une personne doit toujours décider. Retirez les noms des clients.` },
        { q: 'Qui écrit les règles ?', a: `La personne expérimentée les raconte, une autre les écrit et les relit à voix haute, la direction tranche quand deux avis s’opposent. Le prestataire pose les questions et signale les cases vides. Il ne devrait jamais choisir une règle à votre place sans vous le dire.` },
        { q: 'Peut-on changer les règles sans développeur ?', a: `Oui pour les limites, les dates, les listes et les pauses. Dans notre exemple, passer de 10 à 14 heures fait passer de 23 à 30 les demandes acceptées par le programme seul : ce choix revient à la direction. Une information que le programme ne connaît pas encore demande, elle, un développement.` },
        { q: 'Que faire des exceptions ?', a: `Les écrire avec leur règle, une par ligne. Dans notre exemple de quarante demandes, trois règles générales en placent mal 14 ; avec leurs trois exceptions, il en reste 2. Pour les cas jamais vus, une personne décide, note un mot de raison, et l’on relit ces mots chaque mois.` },
        { q: 'Que se passe-t-il si la personne qui sait s’en va ?', a: `Les règles écrites avec leur raison et leurs cas passés restent lisibles. Ce qui tient à l’oreille ou à la main ne s’écrit pas entièrement : prévoyez que le programme passe la main sur ces cas. Le mieux est de commencer pendant que cette personne est là, avec du temps libéré.` },
        { q: 'Une application métier marche-t-elle sans connexion ?', a: `Oui, si c’est prévu dès le départ. Les demandes du jour et les règles utiles sont gardées sur le téléphone, le travail se note, puis part quand le réseau revient. Faites l’essai dans le vrai lieu : la cave, le quai, l’atelier du fond.` },
        { q: 'Peut-on le relier à notre comptabilité ?', a: `Oui, si votre outil offre une interface prévue, un fichier d’échange ou un export. Vérifiez ce que votre outil actuel permet avant de décider. Gardez une seule maison pour chaque information, et une liste des envois refusés, lue chaque matin.` },
        { q: 'Une IA peut-elle créer un logiciel métier ?', a: `Elle peut écrire du code et des essais quand la règle est écrite. Elle ne peut pas savoir qu’il manque une exception. Il reste aussi les droits, les sauvegardes, les données, les liens avec vos outils et la surveillance. Une personne valide chaque règle.` },
        { q: 'Qui développe des logiciels métier en Algérie ?', a: `Des sociétés de logiciel et des développeurs indépendants. Cette page renvoie vers des listes avec leurs sources, sans classer personne. Symloop, à Alger et à Sétif, en fait partie. Posez les sept questions à chacun, avec deux de vos cas passés.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Une règle générale écrite sans son exception crée des erreurs qui n’existaient pas.' },
      { after: 7, text: 'Ce n’est pas une erreur. C’est une décision que l’entreprise n’a jamais prise.' },
      { after: 13, text: 'Une demande garde la règle sous laquelle elle a été acceptée.' },
    ],
    cta: { eyebrow: 'Votre premier « sauf quand »', title: 'Quel dossier votre équipe regrette-t-elle encore ?', body: 'Racontez-le en trois lignes : ce qui est arrivé, ce que vous avez décidé, pourquoi pas l’inverse. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.choisir, kind: 'Choisir', name: 'Sur mesure ou logiciel existant : comment décider' },
      { href: L.excel, kind: 'Excel', name: 'Transformer un fichier Excel en application' },
      { href: L.devis, kind: 'Devis', name: 'Un configurateur pour les devis sur mesure' },
      { href: L.roles, kind: 'Droits', name: 'Rôles, droits et journal des actions' },
      { href: L.gestion, kind: 'Gestion', name: 'Créer un logiciel de gestion' },
      { href: L.agent, kind: 'IA', name: 'Créer un agent IA, avec ses limites' },
    ] },
  },
  en: {
    kind: 'Workshops, laboratories, inspection, specialised rental · Rules, exceptions, tests · Algeria · 2027',
    title: 'Custom business software development in Algeria (2027): rules, exceptions and line of business applications',
    dek: 'Three rules on one page, all of them right. On Wednesday, a bakery waits all the same. Here is how to find the rules of a trade, write their exceptions, try them on past cases, and leave to people what belongs to people.',
    publishedAt: 'December 2026', readTime: '37 min read', author: 'Symloop', about: ['Custom business software', 'Business software development', 'Line of business application', 'Business rules', 'Decision table', 'Custom software Algeria', 'Rule engine', 'Business software developer'],
    intro: [
      `**Custom business software starts with your exceptions, not with your screens.** A ready-made program already knows the general rule. What your customers come to you for lies in the “except when”.`,
      `**This page has one subject: the rules of a trade.** How to find them, write them, test them, let them change, and recognise the ones that must stay with a person.`,
      `It is written for someone who runs a repair workshop, a technical inspection company, a materials laboratory, a specialised rental business, a company that prints on objects, a waste treatment site, a ship supply company, an industrial maintenance team or an events agency. And for the head of IT who has to buy the software, or have it built.`,
      `**One clarification, once only.** The workshop, the forty requests, the rules, the hours, the minutes and all the counts that follow are constructed examples, not measurements. The official pages cited were read on 28 December 2026.`,
    ],
    sections: [
      { heading: 'On Wednesday, the bakery waits', body: [
        `The scene is constructed for the example. A workshop repairs electric motors. For years, the same person has received the requests and decided the order. They are away for two weeks. For their replacement, they write their rules on one page.`,
        `“Urgent first. No repair without a photo. More than ten hours of work: ask.” The replacement follows the page exactly. On Wednesday, the dough mixer of a bakery is at a standstill, and its motor is waiting for a photo. Ahead of it, another motor, marked “urgent”, could have waited ten days: that customer has a spare.`,
      ], after: [
        `**Nothing on the page was false. What was missing was “except when”.** Nobody did bad work. The page gives the rule and not the exceptions, because the experienced person no longer notices them. They apply them the way one opens a familiar door.`,
        `A luthier who builds an oud knows this. The plan is the same for everybody. The instrument itself is adjusted string by string, by ear. **A string that is fitted but not tuned sounds wrong, even when the plan is right.**`,
        `Five ideas hold the whole page together. Your trade is in the exception. One does not ask “what are your rules?”, one puts past cases on the table. A rule has a date, an author and a reason. A program must know when to hand over. And a rule nobody can explain any more may be removed, by the people responsible for it.`,
      ] },
      { heading: 'What is business-specific software?', body: [
        `**Business-specific software is a program made for the particular activity of a company, with its words, its steps and its rules.** Tracking the samples of a laboratory, the order of work in a workshop or the return to service of rented equipment are examples.`,
        `People also say line of business application, or business app when it is used on a phone or a tablet. The opposite is general software: the same for a pharmacy, a school and a haulier.`,
      ], after: [
        `**There are two kinds.** Some programs are sold ready-made for a whole profession. Others are built for a single company: that is custom business software. This page serves both, because even a program you buy has to receive your rules.`,
      ] },
      { heading: 'What is not your trade: keep a ready-made program', body: [
        `Before building, take out what everybody does in the same way.`,
      ], list: [
        `**Accounting and payroll.** Publishers follow them all year round. See the [accounting software](${L.compta}) and the [HR software](${L.rh}).`,
        `**E-mail and office documents.**`,
        `**Ordinary selling:** simple quote, invoice, stock of common products. See the [sales management software](${L.commerciale}).`,
        `**The tables you open twice a year.** A spreadsheet is enough.`,
      ], after: [
        `**The specific program is for the part your customers come to you for, and not to somebody else.** In the example workshop, that is the order of work and the diagnosis, not the invoice. If you are still hesitating between buying and building, start with [this method](${L.choisir}). For tools that bring purchases, stock and sales together, see [ERP](${L.erp}).`,
      ] },
      { heading: 'Six trades, and the exception that makes each of them', body: [
        `These six examples are constructed. Each time: the rule everybody guesses, then the one you only learn by working there.`,
      ], preOrdered: [
        `**A technical inspection company.** Visits follow the calendar. Except when a factory stops its line on a single day in the year: that day rules all the others.`,
        `**A materials laboratory.** Samples go through in order of arrival. Except those that must be tested at a precise age: one day late, and the test no longer answers the question.`,
        `**A specialised rental business.** One machine comes in, one machine goes out. Except when it has worked by the sea: it goes through washing and a check first.`,
        `**A company that prints on objects.** Printing starts when the customer has approved the image. Except when the object is dark: the customer then approves a real object, held in the hand.`,
        `**A waste treatment site.** Lorries unload in turn. Except when the load does not look like what was announced: it is put aside, and a person looks.`,
        `**A ship supply company.** Delivery is tomorrow. Except when the ship leaves tonight: the hour of departure replaces the hour of the order.`,
      ], after: [
        `None of these exceptions is complicated. **They are simply known to one or two people, and written nowhere.** Industrial maintenance has its own [list of software](${L.gmao}), and events have [their page](${L.evenement}). If an official rule applies to your activity, ask a professional what it requires: we summarise none here.`,
      ] },
      { heading: 'A rule on its own, then its “except when”', body: [
        `Back to the workshop, and an example month: forty requests. We know what the experienced person decided for each of them. The program only follows what is written. When no rule speaks, it hands the request to a person.`,
        `Six strings, six rules: three general ones, and an exception for each. At the start, two are written: “urgent: first” and “no photo: wait for the photo”. That is the page for the replacement. **Write the others one by one, and watch the three counts.**`,
      ], visual: 'regles', after: [
        `With the page for the replacement, 14 requests are placed correctly, 15 go to a person, and 11 are placed wrongly. Among those 11 are the bakery, and the customer who had a spare motor.`,
        `Now remove everything. All 40 requests go to a person, and none is placed wrongly. Then write a single general rule, “urgent: first”: 11 are placed correctly, and 7 wrongly. **A general rule written without its exception creates errors that did not exist.**`,
        `The three general rules together give 23 right places and 14 wrong ones. Add their three exceptions: 35 right, 2 wrong. Not a word of the general rules has changed. **It is the exceptions that took the errors from 14 to 2.**`,
        `And the two that remain? A public body, whose machine can only be visited by appointment. None of the six rules mentions it. Nobody would have found it by thinking in front of a sheet of paper. A past case shows it straight away.`,
      ] },
      { heading: 'The afternoon of past cases: which ones to choose', body: [
        `“What are your rules?” Ask that, and you will get the page for the replacement: correct, short, incomplete. Put a real file on the table instead, and ask: **“What did you do that day, and why not the opposite?”**`,
        `Twenty files are enough for a first afternoon. Not the last twenty: they may all look alike.`,
      ], preOrdered: [
        `**Six ordinary ones.** They give the general rule, and the vocabulary.`,
        `**Four refused.** A refusal draws a limit more clearly than an agreement.`,
        `**Four regretted.** “If we had to do it again…” The sentence that follows is almost a rule.`,
        `**Three argued over.** Two people disagreed, and one gave way.`,
        `**Two saved by a detail.** Somebody noticed a thing the file did not say.`,
        `**The one everybody still talks about.** There is one in every company.`,
      ], after: [
        `**Take out the real papers:** the photo, the message from the customer, the stained sheet. Memory tidies stories up, paper a little less. The [UK government guide on observation](${L.govuk}) also advises visiting people where they work, with their own documents and equipment. Asking a person to explain each step as they go along, it says, gives the deepest understanding, even though they will then not do things exactly as they normally do.`,
      ] },
      { heading: 'Around the table: four seats, and one sheet', body: [
        `An afternoon with too many people becomes a meeting. Four seats are enough.`,
      ], list: [
        `**The experienced person,** who tells the story. Their time is planned, and somebody covers their post meanwhile.`,
        `**A person who joined less than a year ago.** They ask the questions the others no longer dare to ask.`,
        `**A person who decides,** because some answers will be choices for the management.`,
        `**A person who writes,** and who reads each rule aloud before moving to the next file.`,
      ], after: [
        `For each file, note five things: what happened, what was known at that moment, what was decided, what would have led to another decision, and who could decide.`,
        `**The fourth is the most precious.** “If they had not had a spare motor, I would have taken it the same day.” There is an exception, with its condition, said without thinking about it.`,
        `Stop when three files in a row bring nothing new. That is not the end of the rules. It is the end of what this afternoon could give.`,
      ] },
      { heading: 'Two experienced people, two answers', body: [
        `Same file, two opinions. One would have taken the motor at once, the other would have called the customer. A silence settles, and somebody suggests moving to the next file.`,
        `Stay on it. **This is not a mistake. It is a decision the company has never taken.**`,
      ], preOrdered: [
        `**Write both answers,** with their reasons, without saying which one is right.`,
        `**Look for what separates them.** Is one thinking of a customer in a hurry, the other of a customer who is away? There may be two rules, and not two opinions.`,
        `**If a real choice remains, it belongs to the management.** They settle it, and their name and the date are noted.`,
        `**If they do not want to settle it, the program hands over,** and shows both opinions to the person who decides that day.`,
      ], after: [
        `No developer should choose for you, in silence, one evening of coding. Ask for every choice of this kind to come back to you in writing.`,
      ] },
      { heading: 'Six sentences heard, and the rule they hide', body: [
        `On the spot, rules never introduce themselves as rules. They pass by in a sentence, in the middle of a conversation. Here are six sentences one may hear in a workshop.`,
        `**Choose one.** You will see the two questions to ask, the written rule that comes out, three past cases to check it, and what to do with it.`,
      ], visual: 'phrases', after: [
        `Three sentences give a rule for the program: “it depends on the customer”, “normally, it is three days” and “except in summer”. Two stay with a person, with the file gathered in front of them: “good customers go first” and “ask the person who knows”. The last one, “we have always done it this way”, is to be removed.`,
        `Look at that one closely. The sheet was printed twice for a second workshop, which has closed since. **A rule without a living reason costs time every day, and nobody dares to touch it.** Do not delete it from the developer’s desk. The management removes it, with a date, after asking the people who apply it.`,
        `And “good customers go first”? The word “good” has three possible meanings, and somebody is waiting behind. The program shows who would move back, and how far. **The answer itself stays human.**`,
      ] },
      { heading: 'Writing a rule: six small boxes', body: [
        `A complete rule fits on a card. Six boxes, always the same. Here is a filled card, for the example workshop.`,
      ], preOrdered: [
        `**When:** a request arrives without a photo of the nameplate.`,
        `**Then:** we wait for the photo before booking a place.`,
        `**Except when:** this motor has already been through the workshop.`,
        `**Decided by:** the person who runs the workshop.`,
        `**Since:** 3 May.`,
        `**Because:** without the nameplate, the wrong part gets ordered; and if the motor has been here before, its record contains the nameplate.`,
      ], after: [
        `**The most useful box is the last one.** The day photos read the nameplate by themselves, the reason will disappear, and the rule with it. Without the reason, it would stay.`,
        `Write words that can be checked. “Important customer” cannot be checked. “Customer with a contract in progress” can. “Quickly” cannot be checked. “The same day” can.`,
        `**And one exception per line.** When a card carries four “except when”, cut it: these are probably two rules that share the same beginning.`,
      ] },
      { heading: 'The decision table, without jargon', body: [
        `When several conditions cross, sentences get tangled. So one draws a small table. The questions at the top. The decision at the end. Each line is a possible case.`,
        `Here is the one for the workshop. Three questions: is it a food business at a standstill? Is it urgent? Is there a spare motor?`,
      ], preOrdered: [
        `Food business stopped: **yes** · Urgent: does not matter · Spare: does not matter → **first**`,
        `Food business stopped: **no** · Urgent: **yes** · Spare: **no** → **first**`,
        `Food business stopped: **no** · Urgent: **yes** · Spare: **yes** → **in turn**`,
        `Food business stopped: **no** · Urgent: **no** · Spare: does not matter → **in turn**`,
        `Food business stopped: **no** · Urgent: **the message does not say** → **a person calls**`,
      ], after: [
        `The table does one thing a sentence does not: **it shows the empty boxes.** The fifth line was born that way. Nobody had said what to do with a message that does not mention urgency.`,
        `There is a standard for writing these tables, [DMN](${L.dmn}), published by the Object Management Group. The page describes it as a modelling language and notation for the precise specification of business decisions and business rules, readable by the people who set the rules as well as by analysts. You do not need to learn it. A sheet of squared paper is a very good start.`,
      ] },
      { heading: 'How far the program decides alone', body: [
        `The third sentence of the page said: “more than ten hours of work: ask”. That is a limit. Below it, the program accepts the request. Above it, a person looks.`,
        `**Turn the peg.** Here we only look at the agreement to start. Each request handed over takes 12 minutes, a time fixed for the example. The dots marked with a sign are those the experienced person would have changed: a part is missing, or a visit has to be booked.`,
      ], visual: 'limite', after: [
        `At 10 hours, the program accepts 23 requests alone. It hands over 17, which makes 204 minutes in the month, and 2 agreements would have been changed. At 2 hours, it accepts only 3, with nothing to change, and the person spends 444 minutes. At 20 hours, it accepts 37, and 9 would have been changed.`,
        `**There is no right answer in the figure. There is a choice, with a price on both sides.** In this example, going from 10 to 14 hours gives back 84 minutes, and takes the agreements to be corrected from 2 to 5.`,
        `This choice belongs to the management. So it must be visible on the screen, with its date and its author, and be changed **without a developer**. A limit hidden in the code is a decision nobody takes any more.`,
        `Notice, too, the real lesson of the marked dots. The size of the job is not what misleads the program: it is the missing part. A second rule, “except if a part is missing”, would do better than a lower limit.`,
      ] },
      { heading: 'The exception by hand: always allowed, always explained', body: [
        `One day, somebody will want to move a request to the front, against the rule, and they will be right. The program must allow it. If it refuses, the decision will be taken all the same, on a piece of paper nobody will find again.`,
      ], list: [
        `**A visible button:** “Decide otherwise”.`,
        `**A word of reason, compulsory and short.** “Hospital.” “Our mistake last time.” Not a form.`,
        `**The name and the time,** noted without asking for anything.`,
        `**No blame on the screen.** No red, no “rule violated”.`,
      ], after: [
        `Then, once a month, these words are read together. A quarter of an hour may be enough. “Hospital” twice? Perhaps a coincidence. Five times? **Here is an exception that asks to be written.** The reasons that come back become rules. The others stay what they were: human decisions, on a particular day.`,
        `Who may decide otherwise, and how far, is settled with [rights and the log of actions](${L.roles}).`,
      ] },
      { heading: 'The day a rule changes', body: [
        `In March, the example workshop adds a longer final test. The announced date goes from 10 to 14 days. Twelve requests are open. For seven of them, a date had already been promised by phone, before the motor even arrived.`,
        `**Move the day.** A request that came in before keeps the old rule. A request that comes in afterwards follows the new one. And if the date had been promised before the change, it is kept.`,
      ], visual: 'bascule', after: [
        `On 10 March, 5 requests keep the old rule, 5 follow the new one, and 2 keep a promise. If the program had switched everybody at once that morning, 7 requests already under way would have changed date, without anybody deciding it one by one.`,
        `**So a rule has a start date, and a request keeps the one it was accepted under.** Unless somebody decides otherwise, writes it down, and tells the customer.`,
        `This means keeping two dates: the one on which the rule applies, and the one on which the change was recorded. The article [Bitemporal History](${L.bitemporal}) explains why with the example of a salary corrected afterwards: there is history as it was, and history as it was known on a date. On the database side, PostgreSQL offers [range types](${L.pg}), including ranges of dates, with which overlapping periods can be expressed clearly.`,
        `**The question to ask during a demonstration:** “Show me the rule that applied to this request on the day we accepted it.”`,
      ] },
      { heading: 'Two rules that contradict each other', body: [
        `“From 15 June to 15 September, a cold room goes first.” “A motor whose date is promised never moves back.” Both are right. One morning in July, they are talking about the same workbench.`,
      ], preOrdered: [
        `**The program sees it when the rule is written.** It runs it over the open requests and the past cases, and shows: “These two rules give two answers for request 17.”`,
        `**A person chooses which one prevails,** and that choice itself becomes a rule.`,
        `**If it discovers a conflict during the day, it does not settle it.** It hands over, with the two rules side by side.`,
        `**It never applies “the last one written wins” in silence.** The order of writing is not a reason.`,
      ], after: [
        `**The customer must not be the first person to discover the contradiction.** And one good habit: few rules, well arranged by subject. The article [Rules Engine](${L.moteur}) gives a warning on this point. One rule reads well alone, but the effects of several rules on each other can become hard to follow. Its author thinks it important to limit their number.`,
      ] },
      { heading: 'What the management changes on a screen, and what needs development', body: [
        `“We want to be able to change everything ourselves.” The request is understandable. The honest answer has three levels.`,
      ], list: [
        `**On the screen, without a developer:** limits, dates, lists of cases, texts, the order of steps already planned, pausing a rule or removing it.`,
        `**On the screen, with a compulsory test:** a new exception, made of conditions the program already knows. Before applying it, it shows which past requests would have changed.`,
        `**With development:** a piece of information the program does not know yet, a new calculation, a connection to another tool, one more screen.`,
      ], after: [
        `**A screen that can change everything becomes a second program, which nobody tests.** The article cited above says it with caution: the idea that business people specify the rules themselves can sound plausible, but rarely works out in practice. Its author makes clear that their experience is not a statistically valid sample.`,
        `So ask for the list of what can be changed without help, written before starting. A short, tested list is worth more than a promise without edges.`,
      ] },
      { heading: 'The past cases become the tests', body: [
        `Your twenty files still have work to do. Each one becomes a test, written in your words, which the program replays at every change.`,
      ], list: [
        `**Given** a food business whose machine is at a standstill, and a message without a photo.`,
        `**When** the request is recorded.`,
        `**Then** it is placed first, and the program writes why.`,
      ], after: [
        `This way of writing has a name, Given, When, Then, and [public documentation](${L.gherkin}). It says that an example written this way is a specification and also a test. The keyword “Rule” is there to represent one business rule, with the examples that illustrate it.`,
        `**The day somebody touches a rule, the twenty cases run again.** If one changes its answer, a person sees it before the customers do: either there is a mistake, or the decision has really changed, and the case is corrected. **Every error found later adds a case to the pile.** The memory of the company grows this way, one file after another.`,
      ] },
      { heading: 'One week side by side: it proposes, the person decides', body: [
        `Before letting the program act, let it watch. For a week, it proposes an answer for each request, and the experienced person decides as usual. Nothing it proposes is sent to a customer.`,
      ], preOrdered: [
        `**The person decides first,** without seeing the proposal. Otherwise one measures the influence of the screen, not the quality of the rules.`,
        `**Only the differences are discussed.** In the evening, ten minutes, standing up.`,
        `**Each difference falls into one of these three cases:** an exception is missing, a piece of information was not known, or the person chose freely that day.`,
        `**The rule is corrected, not the person.**`,
        `**All the past cases are replayed,** and it starts again the next day.`,
      ], after: [
        `**At the end, you do not ask “is it ready?”, you read the list of differences again.** One rule after another moves from “propose” to “do”. Some will never move, and that is perfectly fine.`,
      ] },
      { heading: 'What to ask on arrival, and what to leave for later', body: [
        `A rule needs information. “Except a spare motor” is of no use if nobody asked whether there is one. But fifteen questions at the start, and the customer may hang up.`,
        `Eight ribs form the back of the oud, and each one is a piece of information. **Tick what you ask on arrival.** Each question costs seconds to every request. Each question forgotten stops some of them later. Name and phone are always asked.`,
      ], visual: 'porte', after: [
        `The example workshop asks today for the address, the order number and “who told you about us?”. That takes 60 seconds, and 35 requests out of 40 stop later.`,
        `Replace these three questions with the photo of the nameplate, “machine stopped?” and “spare motor?”. Still 60 seconds. This time, 14 requests stop. **The same time, and 21 fewer stops, in this example.** Add the business of the customer and “been here before?”: 85 seconds, and 3 stops.`,
        `Those last three requests need an address or an order number. They alone will be asked, later. **A piece of information that stops nobody can wait. One that stops many must be asked first.**`,
      ] },
      { heading: 'One screen per situation, not one screen per table', body: [
        `A program designed from its database shows tables: customers, motors, parts. People do not live in tables. They live situations.`,
      ], preOrdered: [
        `**At the counter:** somebody is waiting, a motor in their arms. Three questions, a label, an announced date. Nothing else.`,
        `**At the workbench:** gloves, grease, a phone standing upright. Large buttons, a photo, “finished”, “a part is missing”.`,
        `**In the office:** the whole day, what is blocked, what the program has handed to a person.`,
        `**At the customer’s premises:** a cellar, a quay, a basement. No network. The work is recorded all the same, and leaves later.`,
      ], after: [
        `**Watch a day before drawing.** How many times do the gloves come off? Where is the phone put down? Working without a connection has [its own method](${L.horsligne}), and field tools are built like real [mobile applications](${L.mobile}).`,
      ] },
      { heading: 'Keep your company’s own words', body: [
        `In the workshop, a large motor is “the beast”, and a repair that comes back is “a returner”. A program that displays “Type 2 entity, status reopened” forces everybody to translate, all day long.`,
        `**The screen speaks like the team.** Not to look nice: when a word has two meanings in the company, a rule has two as well. “Delivered”: has it left the workshop, or has the customer received it?`,
      ], after: [
        `Keep a page of vocabulary: the word, its meaning, an example, and what it does not mean. The developers use the same words in the code. This practice has a name, [Ubiquitous Language](${L.langage}): building up a common, rigorous language between developers and users.`,
        `And if two workshops use two words for the same thing? Keep both on the screen, each in its own place, and a single meaning behind them.`,
      ] },
      { heading: '“Placed second, because…”', body: [
        `A program that sorts without explaining may be worked around. Somebody then keeps a list beside it, on paper, “the real one”.`,
        `For each decision, one sentence, in the same place, in your company’s own words:`,
      ], list: [
        `“Placed second, because this customer has a spare motor. Rule decided on 3 May.”`,
        `“Handed to a person, because the message does not say whether the machine is at a standstill.”`,
        `“Date kept at 24 March, because it was promised before the change.”`,
      ], after: [
        `**The sentence names the rule, its date, and what it would take for the answer to change.** “Add the photo, and the request takes its place.”`,
        `**If the program cannot explain an answer, it must not give it.** Ask for this in so many words. It is a small line in a document, and it changes everything else.`,
      ] },
      { heading: 'The experienced person: their role, their time, their name', body: [
        `A project like this one does not replace them. It carries their everyday decisions, so that their attention goes to the cases that deserve it: the strange noise, the worried customer, the motor nobody has ever seen.`,
      ], list: [
        `**Their role is written.** They tell, they correct, they approve the rules of their field. It is not a favour done between two tasks.`,
        `**Their time is freed.** An afternoon added to a full day is not an afternoon.`,
        `**Their name appears on the rules, if they wish.** Some people are proud of it, others prefer “the workshop”. Ask.`,
        `**They may say “I cannot explain it”.** A gesture or an ear does not fit in a table. The program then hands over to them.`,
        `**Say clearly what will not be done** with what they tell. Their stories serve the rules, not an appraisal.`,
      ], after: [
        `**And if they leave one day?** Start while they are here, with them, without urgency. A rule written with its reason stays useful. A rule guessed after their departure is only an assumption.`,
      ] },
      { heading: 'Learning the trade with rules that explain themselves', body: [
        `Somebody new starts on Monday. Before, they would have learned the exceptions one by one, through surprises. Now, each answer on the screen carries its reason.`,
        `Offer them a simple exercise: the past cases, without the answer. They decide, then they compare. **Twenty files tell the trade better than a manual,** because they contain the refusals and the regrets.`,
      ], after: [
        `Their questions help you too. “Why wait for the photo if the motor has been here before?” If nobody can answer, you have just found an exception to write, or a rule to remove.`,
      ] },
      { heading: 'What the program must never do', body: [
        `Some decisions have no place in an automatic rule, even a well-written one.`,
      ], list: [
        `**Decide alone about a person’s job:** hire, sanction, rate, set their hours with no way to object.`,
        `**Decide alone about their health,** or about access to a right or a service they need.`,
        `**Hide its reasons.** “Refused by the system” is not an answer.`,
        `**Change a rule without a trace.** Who, when, why: always.`,
        `**Prevent a different decision** when reality has changed.`,
        `**Carry on when a piece of information is missing.** When in doubt, it hands over.`,
      ], after: [
        `In these cases, the program may gather the documents, recall a deadline, show similar cases. **The person who decides has a name, and the person concerned can talk to them.**`,
      ] },
      { heading: 'AI: look for sentences, never invent the rule', body: [
        `Your rules are already somewhere: in years of messages, reports and job sheets. Reading them all again by hand would take long. AI can help, at that stage.`,
      ], preOrdered: [
        `**Spot the sentences that look like a rule.** “Except”, “normally”, “as usual”, “ask”. It brings them out with their source, and a person sorts them.`,
        `**Group the past cases that resemble each other,** to choose the twenty files of the afternoon.`,
        `**Propose questions.** “Three refusals in June concern motors washed with sea water. Is there a reason?”`,
        `**Work on confidential files with a private model,** on your servers or in Europe. See [our AI systems](${L.ai}) and [how to choose a private model](${L.llm}).`,
      ], after: [
        `What it finds must be measured with your own sentences, above all in Darija or in workshop French. Keep fifty messages already sorted by a person, and compare.`,
        `And three limits, to be written from the start:`,
      ], ordered: [
        `**It does not invent a rule.** What it proposes remains a question until a person answers it.`,
        `**It does not decide alone.** During the day, the written rule decides, or a person does.`,
        `**It does not fill an empty box** with what seems probable.`,
      ] },
      { heading: 'Having the program written by AI: what works, what remains', body: [
        `A coding assistant can write a lot, and fast. Give it a complete card, when, then, except when, with its past cases, and it has something to work with. Give it “manage the requests of the workshop”, and it will invent a workshop.`,
      ], list: [
        `**What it writes well when the rule is written:** the rule itself, its tests, a simple screen, an export.`,
        `**What it cannot know:** that an exception is missing. It was not there on Wednesday.`,
        `**What remains to be done:** rights, backups, work without a connection, moving the data, the links with your tools, monitoring, and somebody who answers when it stops.`,
        `**What must be read again:** every test. A test written from the code confirms the code. A test written from a past case confirms the trade.`,
      ], after: [
        `**The well-written rule is the part that has value, whoever types the code.** To go from a prototype to an application in service, see [this page](${L.creeria}). And to entrust a whole task to an agent, with its limits, see [this one](${L.agent}).`,
      ] },
      { heading: 'Settings, extension, or a program of your own', body: [
        `Once your rules are written, the decision becomes simpler. Take the twenty past cases, and try them in each solution.`,
      ], preOrdered: [
        `**A ready-made program, well set up,** is suitable if eighteen cases out of twenty go through, and if the other two can be handled by hand. Ask for a demonstration with your cases, not with theirs.`,
        `**An extension of a program you already have** is suitable if the base is good and one step is missing: the order of work, the final test, the inspection sheet. Check what happens when it is updated.`,
        `**A program of your own,** that is, custom business software, is worth discussing when the exceptions are the heart of the work, when they change, and when your customers choose you for them.`,
      ], after: [
        `**None of the three answers is nobler than the others.** If you are starting from an old program, see [how to replace it without stopping](${L.migrer}). If your rules are in a workbook, see [how to turn it into an application](${L.excel}).`,
      ] },
      { heading: 'Accounting: connect it, do not rebuild it', body: [
        `Your program knows that a motor is repaired, with which parts and how many hours. The accounting software does the rest. Between the two, there must be a passage, not a copy.`,
      ], list: [
        `**A single home for each piece of information.** The customer is created in one place, and read in the other.`,
        `**A transfer that can be repeated** without creating two lines.`,
        `**A list of refusals,** read every morning by somebody.`,
        `**A simple export as a fallback,** for the day the connection is down.`,
      ], after: [
        `The method, including when the old tool has no interface, is in [connecting existing software](${L.integrer}). To bring your old files over, see [moving your data](${L.reprendre}).`,
      ] },
      { heading: 'Who owns the rules, the code and the accounts', body: [
        `Your rules are your know-how. The day you change supplier, they must leave with you, readable without the program.`,
      ], preOrdered: [
        `**The collection of rules,** with dates, authors and reasons, in a file that opens without installing anything.`,
        `**The past cases and their answers,** because they are your tests.`,
        `**The code,** in a repository in your name.`,
        `**The accounts:** hosting, domain name, app stores, in your name too.`,
        `**What the supplier may reuse elsewhere,** and what they may not. Your rules may contain your trade secrets.`,
      ], after: [
        `**Have these five points written before starting, and ask a professional to read the contract.** The rest of the document is prepared with [the specification guide](${L.cahier}).`,
      ] },
      { heading: 'One developer alone, or a company?', body: [
        `A business software developer who works alone can do excellent work, close to you, with a single mind that knows everything. A company brings several people and several skills. Both choices can be defended. Ask the same questions.`,
      ], list: [
        `**“Who answers if you are away for two weeks?”** The question of the workshop applies to your supplier too.`,
        `**“Show us a rule, in the code, and the test that checks it.”**`,
        `**“How do you hand us a decision you cannot take?”**`,
        `**“Can another person take over this project with what is written?”**`,
      ], after: [
        `**Listen to the first meeting.** If you are asked for your screens before your past cases, bring the conversation back to the bakery.`,
      ] },
      { heading: 'When it is better not to build', body: [
        `Here are the cases where we advise waiting, or doing something simpler.`,
      ], list: [
        `**Your rules change every week because the activity has just started.** Work with a notebook and a spreadsheet first, and note the exceptions.`,
        `**Twenty past cases all fit in the same rule.** A ready-made program will suit you.`,
        `**Nobody can give an afternoon.** Without that person, one would be building an assumption.`,
        `**Two managers disagree,** and hope the program will settle it. It will only make the disagreement permanent.`,
        `**Three requests per week.** A page on the wall, with its “except when”, may be enough.`,
      ], after: [
        `**One thing to do tomorrow, without any software:** take the page you would give to the person who replaces you. Under each line, write “except when…”, and leave a blank. Ask two colleagues to fill it in. You will have the first exceptions of your trade before noon.`,
      ] },
      { heading: 'Eighteen words for the IT reader', body: [
        `To read before the meeting, in order to ask good questions.`,
      ], list: [
        `**Business rule.** A condition, an answer, a reason.`,
        `**Decision table.** The table of possible cases and their answers.`,
        `**DMN.** The OMG standard for writing decisions and tables.`,
        `**BPMN.** The neighbouring standard, [also published by the OMG](${L.bpmn}), for drawing the steps of a job with a flowchart-like notation, independent of any technical environment.`,
        `**Domain-driven design.** Building the code around the trade, and not around the database.`,
        `**Ubiquitous language.** The same words in the workshop and in the code.`,
        `**State machine.** The list of states of a request, and of the moves allowed between them.`,
        `**Rule engine.** An engine that runs through “if, then” rules. Useful sometimes, never compulsory.`,
        `**Feature flag.** A switch, to open something new to a few people.`,
        `**Effective dating.** Each rule carries its start date, and its end date if there is one.`,
        `**Bitemporal.** Two histories: what was true, and what was known.`,
        `**Regression test.** The test that checks nothing was broken elsewhere.`,
        `**Acceptance test.** The test the people of the trade read and accept.`,
        `**Given, when, then.** The written form of these tests.`,
        `**Audit trail.** The trace: who, when, before, after.`,
        `**Shadow mode.** The program proposes without acting, as in the week side by side.`,
        `**Override.** The exception by hand, with its reason.`,
        `**Fallback.** What happens when no rule speaks: a person.`,
      ] },
      { heading: 'Building, one proof at a time', body: [
        `No duration here. At each step, one thing you can check without knowing the technology.`,
      ], preOrdered: [
        `**Twenty past cases, noted.** Proof: a person from the team reads them and finds each decision again.`,
        `**The first rule cards.** Proof: each card has its reason and its author.`,
        `**The decision table.** Proof: no empty box without the words “a person”.`,
        `**The program replays the twenty cases.** Proof: the list of differences, explained one by one.`,
        `**The counter screen and the workbench screen.** Proof: a whole request, with gloves on, then without a network.`,
        `**The week side by side.** Proof: the notebook of differences, read together.`,
        `**A first rule moves from “propose” to “do”.** Proof: its explanation on the screen, and the button to decide otherwise.`,
        `**The management changes a limit by itself.** Proof: the new date, the name, and the requests already accepted, which have not moved.`,
        `**The connection with accounting.** Proof: a refused transfer, seen, corrected, sent again only once.`,
      ], after: [
        `**The first three steps need no code.** Even if you stop there, you keep a collection of rules your company did not have.`,
      ] },
      { heading: 'The sheet to prepare: ten past cases', body: [
        `Before contacting anybody, fill in one page. The same for every company.`,
      ], preOrdered: [
        `**What your customers come to you for,** in one sentence.`,
        `**Ten past cases,** three lines each: what happened, what you decided, why not the opposite.`,
        `**Among them, at least two refusals and one regret.**`,
        `**The sentence most heard** when somebody asks “why?”.`,
        `**Who knows the exceptions,** and how much time this person can give.`,
        `**Who settles it** when two opinions clash.`,
        `**What changed last year** in the way you work.`,
        `**Where the work happens:** counter, workshop, field, with or without a network.`,
        `**The tools to keep,** accounting included.`,
        `**What a person must always decide,** whatever happens.`,
        `**In whose name** the code and the accounts will be.`,
      ], after: [
        `**Remove the names of your customers before sending.** “Hotel, two pumps” is enough to understand.`,
      ] },
      { heading: 'The best companies to develop business software in Algeria', body: [
        `This page ranks nobody. Our lists say what each company announces on its own site, with the date it was read. **We have not tried their software, and we have not checked which of them know how to collect the rules of a trade.** Here is where to look.`,
      ], list: [
        `**A program built for you:** [custom software development](${L.sm}).`,
        `**A field application:** [app development companies](${L.apps}).`,
        `**A tool you want to offer to your whole profession:** [SaaS development](${L.saas}).`,
        `**Purchases, stock and sales together:** [ERP software](${L.erps}), and [how to choose an integrator](${L.integrateur}).`,
        `**Ordinary selling:** [sales management software](${L.commerciale}).`,
        `**Network, equipment, support:** [IT companies](${L.it}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **Bring two past cases, and ask to see rather than to hear.**`,
      ], ordered: [
        `**“Here is a file we regretted. Which questions do you ask us?”**`,
        `**“Write the rule in front of us, with its ‘except when’.”**`,
        `**“What does the program do when no rule speaks?”**`,
        `**“Change this limit. What happens to the requests already accepted?”**`,
        `**“Show us the sentence that explains this answer.”**`,
        `**“Which tests run again when somebody touches a rule?”**`,
        `**“We are leaving in a year. Give us back the collection of rules and the past cases.”**`,
      ] },
      { heading: 'Symloop, and your first “except when”', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **The rules come from you. Our trade is to write them as software, with their exceptions.**`,
        `Four points to know before writing to us.`,
      ], list: [
        `**A written scope before starting.** The rule cards, the past cases and the list of what can be changed without a developer have their place in it. If a point matters to you, ask for it to be included.`,
        `**A demonstration every two weeks.** Come with the experienced person, and with a difficult file.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `See [software development](${L.soft}), then [write to us](${L.contact}) with three past cases, one of them regretted. **You do not need a finished specification to start talking.**`,
      ] },
      { heading: 'Twelve questions about custom business software', faq: [
        { q: 'What is business-specific software?', a: `It is a program made for the particular activity of a company, with its words, its steps and its rules: the order of work in a workshop, the samples of a laboratory, the return to service of rented equipment. It can be bought ready-made for a profession, or built for a single company.` },
        { q: 'What is the difference between business-specific software and an ERP?', a: `An ERP brings together what very different companies do in a similar way: purchases, stock, sales, accounting. Business-specific software carries what yours does in its own way. The two can work together: the specific program decides and tracks, then sends the result to the ERP or to accounting.` },
        { q: 'How do you have custom business software developed?', a: `Start with twenty past cases, with the person who knows the exceptions. Write the rules on cards: when, then, except when, decided by, since, because. Have the program replay the cases, then let it propose for a week without acting. The code comes after the rules.` },
        { q: 'What should we prepare before contacting a developer?', a: `One page: what your customers come to you for, ten past cases including two refusals and one regret, who knows the exceptions, who settles disagreements, where the work happens, the tools to keep, and what a person must always decide. Remove the names of customers.` },
        { q: 'Who writes the rules?', a: `The experienced person tells them, somebody else writes them and reads them aloud, the management settles it when two opinions clash. The supplier asks the questions and points out the empty boxes. They should never choose a rule for you without telling you.` },
        { q: 'Can the rules be changed without a developer?', a: `Yes for limits, dates, lists and pauses. In our example, going from 10 to 14 hours takes the requests accepted by the program alone from 23 to 30: that choice belongs to the management. A piece of information the program does not know yet does need development.` },
        { q: 'What should we do with exceptions?', a: `Write them with their rule, one per line. In our example of forty requests, three general rules place 14 of them wrongly; with their three exceptions, 2 remain. For cases never seen before, a person decides, notes a word of reason, and these words are read again every month.` },
        { q: 'What happens if the person who knows leaves?', a: `Rules written with their reason and their past cases stay readable. What depends on the ear or the hand cannot be written entirely: plan for the program to hand over on those cases. The best is to start while this person is here, with time set free.` },
        { q: 'Does a line of business application work without a connection?', a: `Yes, if it is planned from the start. The requests of the day and the useful rules are kept on the phone, the work is recorded, then leaves when the network returns. Test it in the real place: the cellar, the quay, the back of the workshop.` },
        { q: 'Can it connect to our accounting software?', a: `Yes, if your tool offers an interface, an exchange file or an export. Check what your current tool allows before deciding. Keep a single home for each piece of information, and a list of refused transfers, read every morning.` },
        { q: 'Can AI build business software?', a: `It can write code and tests when the rule is written. It cannot know that an exception is missing. There also remain the rights, the backups, the data, the links with your tools and the monitoring. A person approves each rule.` },
        { q: 'Who develops business software in Algeria?', a: `Software companies and independent developers. This page links to lists with their sources, without ranking anybody. Symloop, in Algiers and Sétif, is one of them. Ask each of them the seven questions, with two of your past cases.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'A general rule written without its exception creates errors that did not exist.' },
      { after: 7, text: 'This is not a mistake. It is a decision the company has never taken.' },
      { after: 13, text: 'A request keeps the rule it was accepted under.' },
    ],
    cta: { eyebrow: 'Your first “except when”', title: 'Which file does your team still regret?', body: 'Tell it in three lines: what happened, what you decided, why not the opposite. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.choisir, kind: 'Choosing', name: 'Custom or existing software: how to decide' },
      { href: L.excel, kind: 'Excel', name: 'Turning an Excel file into an application' },
      { href: L.devis, kind: 'Quotes', name: 'A configurator for made-to-measure quotes' },
      { href: L.roles, kind: 'Rights', name: 'Roles, rights and the log of actions' },
      { href: L.gestion, kind: 'Management', name: 'Building management software' },
      { href: L.agent, kind: 'AI', name: 'Creating an AI agent, with its limits' },
    ] },
  },
  ar: {
    kind: 'ورشات ومخابر ومراقبة وكراء متخصص · قواعد واستثناءات واختبارات · الجزائر · 2027',
    title: 'تطوير برنامج خاص بمهنتك في الجزائر (2027): القواعد والاستثناءات وبرنامج تسيير على المقاس',
    dek: 'ثلاث قواعد في ورقة واحدة، وكلها صحيحة. ومع ذلك تنتظر مخبزة يوم الأربعاء. إليك كيف تجد قواعد المهنة، وتكتب استثناءاتها، وتجرّبها على حالات سابقة، وتترك للناس ما يعود إليهم.',
    publishedAt: 'ديسمبر 2026', readTime: '37 دقيقة قراءة', author: 'Symloop', about: ['تطوير برنامج خاص بمهنتك', 'برنامج مهني', 'برنامج تسيير', 'برنامج على المقاس', 'تطبيق مهني', 'قواعد العمل', 'جدول القرار', 'تطوير البرمجيات في الجزائر'],
    intro: [
      `**تطوير برنامج خاص بمهنتك يبدأ من استثناءاتك، لا من شاشاتك.** القاعدة العامة يعرفها أي برنامج جاهز. أما ما يأتي الزبائن من أجله إليك أنت، فهو في عبارة «إلا إذا».`,
      `**لهذه الصفحة موضوع واحد: قواعد المهنة.** كيف نجدها، ونكتبها، ونختبرها، ونتركها تتغيّر، ونميّز منها ما يجب أن يبقى بيد شخص.`,
      `كُتبت لمن يدير ورشة إصلاح، أو شركة مراقبة تقنية، أو مخبر مواد، أو كراء عتاد متخصص، أو مطبعة على الأشياء، أو موقعاً لمعالجة النفايات، أو شركة تموّن السفن، أو فريق صيانة صناعية، أو وكالة تنظّم التظاهرات. وكُتبت أيضاً لمسؤول الإعلام الآلي الذي عليه أن يشتري برنامج تسيير أو يكلّف من يبنيه.`,
      `**توضيح واحد، مرة واحدة.** الورشة والطلبات الأربعون والقواعد والساعات والدقائق وكل الأعداد الواردة أدناه أمثلة مركّبة، وليست قياسات. قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'يوم الأربعاء، المخبزة تنتظر', body: [
        `المشهد مركّب للمثال. ورشة تُصلح المحركات الكهربائية. منذ سنوات، يستقبل الشخص نفسه الطلبات ويقرّر ترتيبها. يغيب أسبوعين، فيكتب قواعده في ورقة واحدة لمن يعوّضه.`,
        `«المستعجل أولاً. لا إصلاح بلا صورة. أكثر من عشر ساعات عمل: اسأل.» يتبع المعوّض الورقة بدقة. ويوم الأربعاء، عجّانة مخبزة متوقفة، ومحركها ينتظر صورة. وأمامه محرك آخر كُتب عليه «مستعجل»، وكان يمكنه أن ينتظر عشرة أيام: فصاحبه يملك محركاً احتياطياً.`,
      ], after: [
        `**لم يكن في الورقة شيء خاطئ. كان ينقصها «إلا إذا».** ولم يُخطئ أحد في عمله. الورقة تعطي القاعدة دون الاستثناءات، لأن صاحب الخبرة لم يعد ينتبه إليها. فهو يطبّقها كما يفتح المرء باباً يعرفه.`,
        `صانع العود يعرف هذا. المخطط واحد عند الجميع، أما الآلة نفسها فتُضبط وتراً بعد وتر، بالأذن. **الوتر المركّب غير المضبوط يعطي صوتاً خاطئاً، ولو كان المخطط صحيحاً.**`,
        `خمس أفكار تحمل الصفحة كلها. مهنتك في الاستثناء. ولا نسأل «ما قواعدكم؟»، بل نضع حالات سابقة على الطاولة. وللقاعدة تاريخ وصاحب وسبب. وعلى البرنامج أن يعرف متى يحيل الأمر إلى شخص. والقاعدة التي لم يعد أحد يشرحها يمكن حذفها، على يد المسؤولين عنها.`,
      ] },
      { heading: 'ما هو البرنامج المهني؟', body: [
        `**البرنامج المهني برنامج صُنع لنشاط مؤسسة بعينه، بكلماتها ومراحلها وقواعدها.** ومن أمثلته تتبّع العيّنات في مخبر، وترتيب العمل في ورشة، وإعادة تجهيز العتاد المكترى.`,
        `ويُسمّى أيضاً تطبيقاً مهنياً، خاصة حين يُستعمل على هاتف أو لوحة. وعكسه برنامج عام: واحد للصيدلية والمدرسة والناقل.`,
      ], after: [
        `**وهو نوعان.** نوع يُباع جاهزاً لمهنة كاملة، ونوع يُبنى لمؤسسة واحدة: وهذا هو البرنامج على المقاس. وهذه الصفحة تنفع في الحالتين، فحتى البرنامج الذي تشتريه يجب أن يتلقى قواعدك.`,
      ] },
      { heading: 'ما ليس مهنتك: احتفظ له ببرنامج جاهز', body: [
        `قبل البناء، أخرج ما يفعله الجميع بالطريقة نفسها.`,
      ], list: [
        `**المحاسبة والأجور.** يتابعها ناشرون طوال السنة. انظر [برامج المحاسبة](${L.compta}) و[برامج الموارد البشرية](${L.rh}).`,
        `**البريد الإلكتروني ووثائق المكتب.**`,
        `**البيع العادي:** عرض أسعار بسيط، وفاتورة، ومخزون منتجات شائعة. انظر [برامج التسيير التجاري](${L.commerciale}).`,
        `**الجداول التي تُفتح مرتين في السنة.** يكفيها ملف جدول.`,
      ], after: [
        `**البرنامج الخاص هو للجزء الذي يأتي الزبائن من أجله إليك دون غيرك.** وفي ورشة المثال، هو ترتيب العمل والتشخيص، لا الفاتورة. وإذا كنت ما زلت متردداً بين الشراء والبناء، فابدأ بـ[هذه الطريقة](${L.choisir}). وللأدوات التي تجمع المشتريات والمخزون والمبيعات، انظر [نظام ERP](${L.erp}).`,
      ] },
      { heading: 'ست مهن، والاستثناء الذي يصنع كلاً منها', body: [
        `هذه الأمثلة الستة مركّبة. وفي كل مرة: القاعدة التي يخمّنها الجميع، ثم التي لا تُعرف إلا بالعمل هناك.`,
      ], preOrdered: [
        `**شركة مراقبة تقنية.** تجري الزيارات حسب ترتيب الرزنامة. إلا إذا كان المصنع لا يوقف خطه إلا يوماً واحداً في السنة: فهذا اليوم يتحكم في كل الباقي.`,
        `**مخبر مواد.** تمرّ العيّنات حسب وصولها. إلا التي يجب أن تُختبر في عمر محدد: يوم تأخير واحد، ولا يعود الاختبار يجيب عن السؤال.`,
        `**كراء عتاد متخصص.** آلة تدخل، وآلة تخرج. إلا إذا عملت قرب البحر: فإنها تمرّ أولاً بالغسل والفحص.`,
        `**مطبعة على الأشياء.** نبدأ حين يوافق الزبون على الصورة. إلا إذا كان الشيء داكن اللون: فيوافق الزبون عندئذ على قطعة حقيقية يمسكها بيده.`,
        `**موقع لمعالجة النفايات.** تُفرغ الشاحنات حسب دورها. إلا إذا كانت الحمولة لا تشبه ما أُعلن عنه: فتوضع جانباً، وينظر فيها شخص.`,
        `**شركة تموّن السفن.** التسليم غداً. إلا إذا كانت السفينة تغادر هذه الليلة: فساعة المغادرة تحلّ محل ساعة الطلب.`,
      ], after: [
        `لا شيء معقّد في هذه الاستثناءات. **لكن لا يعرفها إلا شخص أو شخصان، ولم تُكتب في أي مكان.** وللصيانة الصناعية [قائمة برامجها](${L.gmao})، وللتظاهرات [صفحتها](${L.evenement}). وإذا كانت قاعدة رسمية تنطبق على نشاطك، فاسأل مختصاً عمّا تفرضه: نحن لا نلخّص أي قاعدة منها هنا.`,
      ] },
      { heading: 'قاعدة وحدها، ثم «إلا إذا» الخاصة بها', body: [
        `لنعد إلى الورشة وإلى شهر من المثال: أربعون طلباً. نعرف ما قرّره صاحب الخبرة في كل منها. أما البرنامج فلا يتبع إلا المكتوب. وحين لا تتكلم أي قاعدة، يحيل الطلب إلى شخص.`,
        `ستة أوتار، وست قواعد: ثلاث عامة، واستثناء لكل واحدة. في البداية، اثنتان مكتوبتان: «مستعجل: في المقدمة» و«بلا صورة: ننتظر الصورة». إنها ورقة التعويض. **اكتب القواعد الأخرى واحدة بعد واحدة، وراقب الأعداد الثلاثة.**`,
      ], visual: 'regles', after: [
        `بورقة التعويض، يوضع 14 طلباً في مكانه الصحيح، ويذهب 15 إلى شخص، ويوضع 11 في غير مكانه. ومن بين هذه الأحد عشر طلبُ المخبزة، وطلب الزبون الذي كان يملك محركاً احتياطياً.`,
        `والآن، احذف كل شيء. تذهب الطلبات كلها، وعددها 40، إلى شخص، ولا يوضع أي منها في غير مكانه. ثم اكتب قاعدة عامة واحدة: «مستعجل: في المقدمة». يصحّ 11 طلباً، وتخطئ سبعة. **قاعدة عامة مكتوبة دون استثنائها تصنع أخطاء لم تكن موجودة.**`,
        `القواعد العامة الثلاث معاً تعطي 23 مكاناً صحيحاً و14 خاطئاً. أضف استثناءاتها الثلاثة: 35 صحيحاً، واثنان فقط خاطئان. لم تتغيّر كلمة واحدة في القواعد العامة. **الاستثناءات هي التي أنزلت الأخطاء من 14 إلى اثنين.**`,
        `وماذا عن الاثنين الباقيين؟ هيئة عمومية لا تُزار آلتها إلا بموعد. ولا تذكرها أي قاعدة من الست. لم يكن أحد ليجدها وهو يفكر أمام ورقة. أما الحالة السابقة فتُظهرها فوراً.`,
      ] },
      { heading: 'جلسة الحالات السابقة: أيها نختار؟', body: [
        `«ما قواعدكم؟» اطرح هذا السؤال، وستحصل على ورقة التعويض: صحيحة وقصيرة وناقصة. ضع بدلاً منه ملفاً حقيقياً على الطاولة واسأل: **«ماذا فعلتم ذلك اليوم، ولماذا لم تفعلوا العكس؟»**`,
        `عشرون ملفاً تكفي لأول جلسة، مدتها نصف يوم. لا آخر عشرين: فقد تتشابه كلها.`,
      ], preOrdered: [
        `**ستة عادية.** تعطي القاعدة العامة، والمفردات.`,
        `**أربعة مرفوضة.** الرفض يرسم الحد أوضح من القبول.`,
        `**أربعة نندم عليها.** «لو أعدنا الأمر…» والجملة التي تأتي بعدها تكاد تكون قاعدة.`,
        `**ثلاثة اختُلف فيها.** لم يتفق شخصان، وتنازل أحدهما.`,
        `**اثنان أنقذهما تفصيل صغير.** لاحظ أحدهم شيئاً لم يقله الملف.`,
        `**الملف الذي ما زال الجميع يتحدث عنه.** في كل مؤسسة واحد منه.`,
      ], after: [
        `**أخرج الأوراق الحقيقية:** الصورة، ورسالة الزبون، والبطاقة الملطّخة. الذاكرة ترتّب القصص، والورق يفعل ذلك أقل قليلاً. وينصح [دليل الحكومة البريطانية حول الملاحظة](${L.govuk}) أيضاً بزيارة الناس حيث يعملون، مع وثائقهم وعتادهم. ويوضح أن طلب شرح كل خطوة أثناء القيام بها يعطي أعمق فهم، وإن كان الشخص لا يعمل عندئذ كما يعمل في العادة تماماً.`,
      ] },
      { heading: 'حول الطاولة: أربعة مقاعد وورقة', body: [
        `إذا كثر الحاضرون، صارت الجلسة اجتماعاً. أربعة مقاعد تكفي.`,
      ], list: [
        `**صاحب الخبرة،** وهو من يحكي. وقته مبرمج، وهناك من يتولى مكانه في تلك الأثناء.`,
        `**شخص التحق منذ أقل من سنة.** يطرح الأسئلة التي لم يعد الآخرون يجرؤون على طرحها.`,
        `**شخص يقرّر،** لأن بعض الأجوبة ستكون خيارات للإدارة.`,
        `**شخص يكتب،** ويعيد قراءة كل قاعدة بصوت مرتفع قبل الانتقال إلى الملف التالي.`,
      ], after: [
        `ولكل ملف، سجّل خمسة أشياء: ما حدث، وما كان معروفاً في تلك اللحظة، وما تقرّر، وما كان سيقود إلى قرار آخر، ومن كان يستطيع أن يقرّر.`,
        `**الرابع هو الأثمن.** «لو لم يكن لديه محرك احتياطي، لأخذته في اليوم نفسه.» هذا استثناء مع شرطه، قيل دون تفكير فيه.`,
        `توقف حين لا تضيف ثلاثة ملفات متتالية أي جديد. ليست هذه نهاية القواعد، بل نهاية ما تستطيع هذه الجلسة أن تعطيه.`,
      ] },
      { heading: 'صاحبا خبرة، وجوابان', body: [
        `ملف واحد ورأيان. أحدهما كان سيأخذ المحرك فوراً، والآخر كان سيتصل بالزبون. يسود الصمت، ويقترح أحدهم الانتقال إلى الملف التالي.`,
        `ابقَ عنده. **هذا ليس خطأ. إنه قرار لم تتخذه المؤسسة قط.**`,
      ], preOrdered: [
        `**اكتب الجوابين،** مع سبب كل منهما، دون أن تقول أيهما الصحيح.`,
        `**ابحث عمّا يفصل بينهما.** هل يفكر الأول في زبون مستعجل، والثاني في زبون غائب؟ قد تكون هناك قاعدتان، لا رأيان.`,
        `**وإذا بقي خيار حقيقي، فهو يعود إلى الإدارة.** تحسم، ونسجّل اسم من حسم والتاريخ.`,
        `**وإذا لم ترد أن تحسم، يحيل البرنامج الأمر إلى شخص،** ويعرض الرأيين على من يقرّر في ذلك اليوم.`,
      ], after: [
        `لا ينبغي لأي مطوّر أن يختار مكانك، في صمت، أثناء كتابة الشيفرة. اطلب أن يعود إليك كل خيار من هذا النوع مكتوباً.`,
      ] },
      { heading: 'ست جمل مسموعة، والقاعدة التي تخفيها', body: [
        `في الميدان، لا تقدّم القواعد نفسها على أنها قواعد. إنها تمرّ في جملة، وسط الحديث. إليك ست جمل قد تُسمع في ورشة.`,
        `**اختر واحدة.** سترى السؤالين اللذين نطرحهما، والقاعدة المكتوبة التي تخرج منها، وثلاث حالات سابقة للتحقق منها، وما نفعله بها.`,
      ], visual: 'phrases', after: [
        `ثلاث جمل تعطي قاعدة للبرنامج: «حسب الزبون»، و«في العادة، ثلاثة أيام»، و«إلا في الصيف». وجملتان تبقيان بيد شخص، والملف مجموع أمامه: «الزبائن الجيدون أولاً» و«اسأل من يعرف». والأخيرة، «هكذا كنا نعمل دائماً»، تُحذف.`,
        `انظر إلى هذه الأخيرة عن قرب. كانت البطاقة تُطبع مرتين من أجل ورشة ثانية، أُغلقت منذ ذلك الحين. **القاعدة التي لم يعد لها سبب تكلّف وقتاً كل يوم، ولا يجرؤ أحد على لمسها.** لا تحذفها من مكتب المطوّر. الإدارة هي التي تحذفها، بتاريخ، بعد أن تسأل من يطبّقونها.`,
        `و«الزبائن الجيدون أولاً»؟ لكلمة «جيد» ثلاثة معانٍ ممكنة، وهناك من ينتظر خلفهم. يُظهر البرنامج من سيتأخر، وبكم يوم. **أما الجواب فيبقى إنسانياً.**`,
      ] },
      { heading: 'كتابة قاعدة: ست خانات صغيرة', body: [
        `القاعدة الكاملة تسعها بطاقة. ست خانات، هي نفسها دائماً. إليك بطاقة مملوءة، لورشة المثال.`,
      ], preOrdered: [
        `**إذا:** وصل طلب بلا صورة للوحة المحرك.`,
        `**فإن:** الورشة تنتظر الصورة قبل حجز مكان.`,
        `**إلا إذا:** سبق لهذا المحرك أن مرّ بالورشة.`,
        `**قرّرها:** من يدير الورشة.`,
        `**منذ:** 3 ماي.`,
        `**لأن:** غياب اللوحة يجعلنا نطلب قطعة خاطئة؛ وإذا سبق للمحرك أن جاء، فبطاقته تتضمن لوحته.`,
      ], after: [
        `**أنفع خانة هي الأخيرة.** يوم تقرأ الصور اللوحة وحدها، يختفي السبب، وتختفي القاعدة معه. ومن دون السبب، كانت ستبقى.`,
        `اكتب كلمات يمكن التحقق منها. «زبون مهم» لا يمكن التحقق منها، و«زبون له عقد جارٍ» يمكن. «بسرعة» لا يمكن التحقق منها، و«في اليوم نفسه» يمكن.`,
        `**واستثناء واحد في كل سطر.** وإذا حملت بطاقة أربع عبارات «إلا إذا»، فاقسمها: هما على الأرجح قاعدتان لهما بداية واحدة.`,
      ] },
      { heading: 'جدول القرار، بلا كلمات معقّدة', body: [
        `حين تتقاطع عدة شروط، تتشابك الجمل. فنرسم جدولاً صغيراً: الأسئلة أولاً، والقرار في النهاية، وكل سطر حالة ممكنة.`,
        `إليك جدول الورشة. ثلاثة أسئلة: هل هو محل غذائي متوقف؟ هل هو مستعجل؟ هل يوجد محرك احتياطي؟`,
      ], preOrdered: [
        `محل غذائي متوقف: **نعم** · مستعجل: لا يهم · احتياطي: لا يهم ← **في المقدمة**`,
        `محل غذائي متوقف: **لا** · مستعجل: **نعم** · احتياطي: **لا** ← **في المقدمة**`,
        `محل غذائي متوقف: **لا** · مستعجل: **نعم** · احتياطي: **نعم** ← **حسب دوره**`,
        `محل غذائي متوقف: **لا** · مستعجل: **لا** · احتياطي: لا يهم ← **حسب دوره**`,
        `محل غذائي متوقف: **لا** · مستعجل: **الرسالة لا تقول** ← **يتصل شخص**`,
      ], after: [
        `يفعل الجدول شيئاً لا تفعله الجملة: **يُظهر الخانات الفارغة.** هكذا وُلد السطر الخامس. لم يقل أحد ما العمل برسالة لا تتحدث عن الاستعجال.`,
        `يوجد معيار لكتابة هذه الجداول، اسمه [DMN](${L.dmn})، تنشره Object Management Group. وتصفه الصفحة بأنه لغة وطريقة ترميز لتحديد قرارات المؤسسة وقواعدها بدقة، يقرؤها من يضعون القواعد كما يقرؤها المحللون. لست بحاجة إلى تعلّمه. ورقة بمربعات بداية جيدة جداً.`,
      ] },
      { heading: 'إلى أي حد يقرّر البرنامج وحده', body: [
        `كانت الجملة الثالثة في الورقة تقول: «أكثر من عشر ساعات عمل: اسأل». هذا حد. دونه يقبل البرنامج الطلب، وفوقه ينظر شخص.`,
        `**أدر المفتاح.** لا ننظر هنا إلا في الموافقة على البدء. كل طلب يُحال إلى شخص يأخذ 12 دقيقة، وهو وقت ثابت للمثال. والنقاط التي عليها علامة هي التي كان صاحب الخبرة سيغيّرها: قطعة ناقصة، أو زيارة يجب أن تُبرمج.`,
      ], visual: 'limite', after: [
        `عند عشر ساعات، يقبل البرنامج وحده 23 طلباً، ويحيل 17، أي 204 دقائق في الشهر، وكانت موافقتان ستتغيّران. وعند ساعتين، لا يقبل إلا ثلاثة، ولا شيء فيها يحتاج إلى تغيير، ويقضي الشخص 444 دقيقة. وعند 20 ساعة، يقبل 37، وكانت تسع موافقات ستتغيّر.`,
        `**لا يوجد جواب صحيح في الشكل. يوجد خيار، وله ثمن من الجهتين.** في هذا المثال، الانتقال من 10 إلى 14 ساعة يوفّر 84 دقيقة، ويرفع الموافقات التي يجب تصحيحها من اثنتين إلى خمس.`,
        `هذا الخيار ملك للإدارة. فيجب أن يظهر على الشاشة، مع تاريخه وصاحبه، وأن يتغيّر **دون مطوّر**. الحد المخفي في الشيفرة قرار لم يعد أحد يتخذه.`,
        `ولاحظ الدرس الحقيقي للنقاط المعلّمة. ليس حجم العمل هو ما يوقع البرنامج في الخطأ، بل القطعة الغائبة. وقاعدة ثانية، «إلا إذا كانت قطعة ناقصة»، أفضل من خفض الحد.`,
      ] },
      { heading: 'الاستثناء باليد: مسموح دائماً، ومشروح دائماً', body: [
        `يوماً ما، سيريد أحدهم أن يقدّم طلباً على غيره، خلافاً للقاعدة، وسيكون على حق. يجب أن يسمح البرنامج بذلك. وإذا رفض، فسيُتخذ القرار رغم ذلك، على ورقة لن يجدها أحد.`,
      ], list: [
        `**زر ظاهر:** «قرار آخر».`,
        `**كلمة للسبب، إجبارية وقصيرة.** «مستشفى.» «خطأ منا في المرة السابقة.» لا استمارة.`,
        `**الاسم والساعة،** يُسجَّلان دون سؤال أحد.`,
        `**لا لوم على الشاشة.** لا لون أحمر، ولا عبارة «خُرقت القاعدة».`,
      ], after: [
        `ثم نقرأ هذه الكلمات معاً مرة في الشهر. قد يكفي ربع ساعة. تكرّرت كلمة «مستشفى» مرتين؟ ربما صدفة. خمس مرات؟ **هذا استثناء يطلب أن يُكتب.** الأسباب التي تعود تصبح قواعد، والأخرى تبقى كما كانت: قرارات إنسانية، في يوم خاص.`,
        `أما من يحق له أن يقرّر غير ذلك، وإلى أي حد، فيُضبط مع [الصلاحيات وسجل العمليات](${L.roles}).`,
      ] },
      { heading: 'يوم تتغيّر قاعدة', body: [
        `في مارس، تضيف ورشة المثال اختباراً أطول قبل الخروج. فينتقل الموعد المعلن من عشرة أيام إلى 14 يوماً. وهناك اثنا عشر طلباً مفتوحاً، وُعد أصحاب سبعة منها بموعد عبر الهاتف، قبل أن يصل المحرك نفسه.`,
        `**حرّك اليوم.** الطلب الذي دخل قبله يبقى على القاعدة القديمة. والطلب الذي يدخل بعده يتبع الجديدة. وإذا كان الموعد قد وُعد به قبل التغيير، فإننا نفي به.`,
      ], visual: 'bascule', after: [
        `يوم 10 مارس، تبقى خمسة طلبات على القاعدة القديمة، وتتبع خمسة القاعدة الجديدة، ويحتفظ طلبان بوعد. ولو غيّر البرنامج الجميع دفعة واحدة في ذلك الصباح، لتغيّر موعد سبعة طلبات بدأ الالتزام بها، دون أن يقرّر أحد ذلك واحداً واحداً.`,
        `**للقاعدة إذن تاريخ بداية، والطلب يبقى على القاعدة التي قُبل في ظلها.** إلا إذا قرّر أحدهم غير ذلك، وكتبه، وأخبر الزبون.`,
        `وهذا يتطلب حفظ تاريخين: تاريخ سريان القاعدة، وتاريخ تسجيل التغيير. ويشرح مقال [Bitemporal History](${L.bitemporal}) السبب بمثال راتب صُحّح لاحقاً: هناك التاريخ كما كان، والتاريخ كما كنا نعرفه في يوم معيّن. ومن جهة قاعدة البيانات، يقدّم PostgreSQL [أنواع المجالات](${L.pg})، ومنها مجالات التواريخ، وبها يمكن التعبير بوضوح عن الفترات المتداخلة.`,
        `**السؤال الذي تطرحه أثناء العرض:** «أرونا القاعدة التي كانت تنطبق على هذا الطلب يوم قبلناه.»`,
      ] },
      { heading: 'قاعدتان متناقضتان', body: [
        `«من 15 جوان إلى 15 سبتمبر، غرفة التبريد في المقدمة.» «المحرك الذي وُعد بموعده لا يتأخر أبداً.» كلتاهما صحيحة. وذات صباح من جويلية، تتحدثان عن طاولة العمل نفسها.`,
      ], preOrdered: [
        `**يراه البرنامج لحظة كتابة القاعدة.** يمرّرها على الطلبات المفتوحة وعلى الحالات السابقة، ويُظهر: «هاتان القاعدتان تعطيان جوابين للطلب رقم 17.»`,
        `**يختار شخص أيهما تغلب،** ويصبح هذا الخيار نفسه قاعدة.`,
        `**وإذا اكتشف تعارضاً أثناء اليوم، فلا يحسمه.** يحيله إلى شخص، والقاعدتان جنباً إلى جنب.`,
        `**ولا يطبّق أبداً «آخر ما كُتب يغلب» في صمت.** ترتيب الكتابة ليس سبباً.`,
      ], after: [
        `**يجب ألا يكون الزبون أول من يكتشف التناقض.** وهناك عادة حسنة: قواعد قليلة، مرتبة جيداً حسب الموضوع. وينبّه مقال [Rules Engine](${L.moteur}) إلى هذه النقطة. فالقاعدة الواحدة سهلة القراءة، لكن تأثير عدة قواعد بعضها في بعض قد يصبح صعب المتابعة. ويرى كاتبه أن من المهم الحد من عددها.`,
      ] },
      { heading: 'ما تغيّره الإدارة من الشاشة، وما يحتاج إلى تطوير', body: [
        `«نريد أن نغيّر كل شيء بأنفسنا.» الطلب مفهوم. والجواب الصادق من ثلاث درجات.`,
      ], list: [
        `**من الشاشة، دون مطوّر:** الحدود، والتواريخ، وقوائم الحالات، والنصوص، وترتيب المراحل المبرمجة سلفاً، وإيقاف قاعدة مؤقتاً أو حذفها.`,
        `**من الشاشة، مع اختبار إجباري:** استثناء جديد مكوّن من شروط يعرفها البرنامج. وقبل تطبيقه، يُظهر البرنامج أي طلبات سابقة كانت ستتغيّر.`,
        `**بتطوير:** معلومة لا يعرفها البرنامج بعد، أو حساب جديد، أو ربط بأداة أخرى، أو شاشة إضافية.`,
      ], after: [
        `**الشاشة التي تستطيع تغيير كل شيء تصبح برنامجاً ثانياً لا يختبره أحد.** ويقولها المقال المذكور أعلاه بحذر: فكرة أن يكتب أهل المؤسسة كل القواعد بأنفسهم تبدو معقولة، لكنها نادراً ما تنجح في التطبيق. ويوضح كاتبه أن تجربته ليست عيّنة ذات قيمة إحصائية.`,
        `فاطلب قائمة ما يتغيّر دون مساعدة، مكتوبة قبل البدء. قائمة قصيرة ومختبرة خير من وعد بلا حدود.`,
      ] },
      { heading: 'الحالات السابقة تصبح اختبارات', body: [
        `لم ينته دور ملفاتك العشرين. كل واحد منها يصبح اختباراً، مكتوباً بكلماتك، يعيده البرنامج عند كل تغيير.`,
      ], list: [
        `**بافتراض** محل غذائي آلته متوقفة، ورسالة بلا صورة.`,
        `**عندما** يُسجَّل الطلب.`,
        `**فإنه** يوضع في المقدمة، ويكتب البرنامج السبب.`,
      ], after: [
        `لهذه الطريقة في الكتابة اسم، Given, When, Then، ولها [وثائق منشورة](${L.gherkin}). وفيها أن المثال المكتوب هكذا وصفٌ واختبار في الوقت نفسه. وتُستعمل فيها الكلمة «Rule» لتمثيل قاعدة عمل واحدة، مع الأمثلة التي توضحها.`,
        `**يوم نلمس قاعدة، تمرّ الحالات العشرون من جديد.** وإذا تغيّر جواب إحداها، رآه شخص قبل الزبائن: إما أن هناك خطأ، وإما أن القرار تغيّر فعلاً، فنصحّح الحالة. **وكل خطأ نجده لاحقاً يضيف حالة إلى الكومة.** هكذا تكبر ذاكرة المؤسسة، ملفاً بعد ملف.`,
      ] },
      { heading: 'أسبوع جنباً إلى جنب: هو يقترح، والشخص يقرّر', body: [
        `قبل أن تترك البرنامج يتصرف، دعه يراقب. طوال أسبوع، يقترح جواباً لكل طلب، ويقرّر صاحب الخبرة كالمعتاد. ولا يُرسل شيء مما يقترحه إلى أي زبون.`,
      ], preOrdered: [
        `**الشخص يقرّر أولاً،** دون أن يرى الاقتراح. وإلا فإننا نقيس تأثير الشاشة، لا جودة القواعد.`,
        `**لا نتحدث إلا عن الفروق.** في المساء، عشر دقائق، وقوفاً.`,
        `**كل فرق يدخل في إحدى ثلاث حالات:** استثناء ناقص، أو معلومة لم تكن معروفة، أو أن الشخص اختار بحرية في ذلك اليوم.`,
        `**نصحّح القاعدة، لا الشخص.**`,
        `**نعيد كل الحالات السابقة،** ثم نبدأ من جديد في الغد.`,
      ], after: [
        `**في النهاية، لا تسأل «هل هو جاهز؟»، بل اقرأ قائمة الفروق من جديد.** تنتقل القواعد واحدة بعد أخرى من «يقترح» إلى «ينفّذ». وبعضها لن ينتقل أبداً، وهذا حسن جداً.`,
      ] },
      { heading: 'ماذا نسأل عند الوصول، وماذا نترك إلى وقت لاحق', body: [
        `القاعدة تحتاج إلى معلومات. فعبارة «إلا مع محرك احتياطي» لا تنفع إذا لم يسأل أحد عن وجوده. لكن خمسة عشر سؤالاً عند البداية قد تجعل الزبون يقفل الخط.`,
        `ثماني أضلاع تكوّن ظهر العود، وكل ضلع معلومة. **أشّر على ما تطلبه عند الوصول.** كل سؤال يكلّف ثواني في كل طلب. وكل سؤال منسي يوقف بعض الطلبات لاحقاً. أما الاسم والهاتف فيُطلبان دائماً.`,
      ], visual: 'porte', after: [
        `تطلب ورشة المثال اليوم العنوان ورقم الطلبية و«من حدّثك عنا؟». يأخذ ذلك 60 ثانية، ويتوقف 35 طلباً من أصل 40 لاحقاً.`,
        `استبدل هذه الأسئلة الثلاثة بصورة اللوحة، و«هل الآلة متوقفة؟»، و«هل يوجد محرك احتياطي؟». ما زالت 60 ثانية. لكن يتوقف هذه المرة 14 طلباً. **الوقت نفسه، وتوقفات أقل بـ21، في هذا المثال.** وأضف نشاط الزبون و«هل سبق إصلاحه هنا؟»: 85 ثانية، وثلاثة توقفات.`,
        `هذه الطلبات الثلاثة الأخيرة تحتاج إلى عنوان أو رقم طلبية. نسألها هي وحدها، لاحقاً. **المعلومة التي لا توقف أحداً يمكنها الانتظار، والتي توقف طلبات كثيرة تُطلب أولاً.**`,
      ] },
      { heading: 'شاشة لكل موقف، لا شاشة لكل جدول', body: [
        `البرنامج المرسوم انطلاقاً من قاعدة بياناته يُظهر جداول: زبائن ومحركات وقطع. أما الناس فلا يعيشون في جداول، بل يعيشون مواقف.`,
      ], preOrdered: [
        `**عند الاستقبال:** شخص ينتظر، ومحرك بين ذراعيه. ثلاثة أسئلة، وملصقة، وموعد معلن. ولا شيء آخر.`,
        `**عند طاولة العمل:** قفازات، وشحم، وهاتف موضوع واقفاً. أزرار كبيرة، وصورة، و«انتهى»، و«تنقص قطعة».`,
        `**في المكتب:** اليوم كله، وما هو متوقف، وما أحاله البرنامج إلى شخص.`,
        `**عند الزبون:** قبو، أو رصيف، أو طابق تحت الأرض. بلا شبكة. يُسجَّل العمل رغم ذلك، ويُرسل لاحقاً.`,
      ], after: [
        `**راقب يوماً كاملاً قبل أن ترسم.** كم مرة تُنزع القفازات؟ وأين يوضع الهاتف؟ للعمل دون اتصال [طريقته](${L.horsligne})، وأدوات الميدان تُبنى كما تُبنى [تطبيقات الهاتف](${L.mobile}) الحقيقية.`,
      ] },
      { heading: 'احتفظ بكلمات المؤسسة', body: [
        `في الورشة، يُسمّى المحرك الكبير «الوحش»، والإصلاح الذي يعود «العائد». والبرنامج الذي يعرض «كيان من النوع الثاني، الحالة: أُعيد فتحه» يُجبر الجميع على الترجمة طوال اليوم.`,
        `**الشاشة تتكلم مثل الفريق.** ليس للزينة: حين يكون للكلمة معنيان في المؤسسة، يكون للقاعدة معنيان أيضاً. «سُلّم»: هل خرج من الورشة، أم استلمه الزبون؟`,
      ], after: [
        `احتفظ بصفحة للمفردات: الكلمة، ومعناها، ومثال، وما لا تعنيه. ويستعمل المطوّرون الكلمات نفسها في الشيفرة. ولهذه الممارسة اسم، [Ubiquitous Language](${L.langage}): بناء لغة مشتركة ودقيقة بين المطوّرين والمستعملين.`,
        `وإذا كانت ورشتان تستعملان كلمتين للشيء نفسه؟ احتفظ بالاثنتين على الشاشة، كل واحدة في مكانها، وخلفهما معنى واحد.`,
      ] },
      { heading: '«وُضع ثانياً، لأن…»', body: [
        `البرنامج الذي يرتّب دون أن يشرح قد يتجاوزه الناس. فيمسك أحدهم قائمة إلى جانبه، على الورق، هي «القائمة الحقيقية».`,
        `لكل قرار جملة، في المكان نفسه، بكلمات المؤسسة:`,
      ], list: [
        `«وُضع ثانياً، لأن هذا الزبون يملك محركاً احتياطياً. قاعدة تقرّرت يوم 3 ماي.»`,
        `«أُحيل إلى شخص، لأن الرسالة لا تقول هل الآلة متوقفة.»`,
        `«بقي الموعد يوم 24 مارس، لأنه وُعد به قبل التغيير.»`,
      ], after: [
        `**تذكر الجملة القاعدة، وتاريخها، وما يلزم كي يتغيّر الجواب.** «أضف الصورة، ويأخذ الطلب مكانه.»`,
        `**إذا لم يستطع البرنامج أن يشرح جواباً، فلا ينبغي أن يعطيه.** اطلب ذلك بهذه الكلمات. إنه سطر صغير في وثيقة، وهو يغيّر كل الباقي.`,
      ] },
      { heading: 'صاحب الخبرة: دوره ووقته واسمه', body: [
        `مشروع كهذا لا يحلّ محله. إنه يحمل عنه قراراته اليومية، كي يذهب انتباهه إلى الحالات التي تستحقه: الصوت الغريب، والزبون القلق، والمحرك الذي لم يره أحد من قبل.`,
      ], list: [
        `**دوره مكتوب.** يحكي، ويصحّح، ويوافق على قواعد مجاله. وليست خدمة يقدّمها بين مهمتين.`,
        `**وقته محرَّر.** ساعات تُضاف إلى يوم ممتلئ ليست وقتاً محرَّراً.`,
        `**اسمه على القواعد، إذا رغب في ذلك.** بعض الناس يفخرون به، وآخرون يفضّلون «الورشة». اسأله.`,
        `**يحق له أن يقول «لا أستطيع شرح ذلك».** حركة اليد أو حاسة السمع لا يسعها جدول. فيحيل البرنامج الأمر إليه.`,
        `**قل بوضوح ما الذي لن يُفعل** بما يحكيه. قصصه تخدم القواعد، لا تقييمه.`,
      ], after: [
        `**وإذا غادر يوماً؟** ابدأ وهو هنا، معه، دون استعجال. القاعدة المكتوبة مع سببها تبقى نافعة. والقاعدة التي نخمّنها بعد رحيله ليست إلا افتراضاً.`,
      ] },
      { heading: 'تعلّم المهنة بقواعد تشرح نفسها', body: [
        `يلتحق شخص جديد يوم الاثنين. من قبل، كان سيتعلّم الاستثناءات واحداً بعد آخر، مع كل مفاجأة. والآن، يحمل كل جواب على الشاشة سببه.`,
        `اقترح عليه تمريناً بسيطاً: الحالات السابقة دون الجواب. يقرّر، ثم يقارن. **عشرون ملفاً تحكي المهنة أفضل من دليل،** لأنها تتضمن حالات الرفض والندم.`,
      ], after: [
        `أسئلته تساعدك أنت أيضاً. «لماذا ننتظر الصورة إذا سبق للمحرك أن جاء؟» إذا لم يعرف أحد الجواب، فقد وجدت استثناءً يجب أن يُكتب، أو قاعدة يجب أن تُحذف.`,
      ] },
      { heading: 'ما لا يجب أن يفعله البرنامج أبداً', body: [
        `بعض القرارات لا مكان لها في قاعدة آلية، ولو كُتبت جيداً.`,
      ], list: [
        `**أن يقرّر وحده في عمل شخص:** التوظيف، أو العقوبة، أو التقييم، أو تحديد ساعاته دون إمكانية اعتراض.`,
        `**أن يقرّر وحده في صحته،** أو في وصوله إلى حق أو خدمة يحتاج إليها.`,
        `**أن يخفي أسبابه.** «رفضه النظام» ليست جواباً.`,
        `**أن يغيّر قاعدة دون أثر.** من، ومتى، ولماذا: دائماً.`,
        `**أن يمنع قراراً آخر** حين يتغيّر الواقع.`,
        `**أن يواصل ومعلومة ناقصة.** عند الشك، يحيل الأمر إلى شخص.`,
      ], after: [
        `في هذه الحالات، يستطيع البرنامج أن يجمع الوثائق، ويذكّر بأجل، ويعرض حالات قريبة. **من يقرّر له اسم، ومن يعنيه الأمر يستطيع أن يكلّمه.**`,
      ] },
      { heading: 'الذكاء الاصطناعي: يبحث عن الجمل، ولا يخترع القاعدة', body: [
        `قواعدك موجودة في مكان ما: في سنوات من الرسائل والتقارير والبطاقات. وإعادة قراءتها باليد تأخذ وقتاً طويلاً. يستطيع الذكاء الاصطناعي أن يساعد في هذه المرحلة.`,
      ], preOrdered: [
        `**رصد الجمل التي تشبه قاعدة.** «إلا»، و«في العادة»، و«كالمعتاد»، و«اسأل». يستخرجها مع مصدرها، ويفرزها شخص.`,
        `**جمع الحالات السابقة المتشابهة،** لاختيار ملفات الجلسة العشرين.`,
        `**اقتراح أسئلة.** «ثلاث حالات رفض في جوان تخص محركات غُسلت بماء البحر. هل من سبب؟»`,
        `**العمل على ملفات سرية بنموذج خاص،** على خوادمك أو في أوروبا. انظر [أنظمة الذكاء الاصطناعي لدينا](${L.ai}) و[كيف تختار نموذجاً خاصاً](${L.llm}).`,
      ], after: [
        `ما يجده يجب أن يُقاس بجملك أنت، خاصة بالدارجة أو بلغة الورشات. احتفظ بخمسين رسالة سبق أن فرزها شخص، وقارن.`,
        `وثلاثة حدود تُكتب منذ البداية:`,
      ], ordered: [
        `**لا يخترع قاعدة.** ما يقترحه يبقى سؤالاً إلى أن يجيب عنه شخص.`,
        `**لا يقرّر وحده.** أثناء اليوم، تقرّر القاعدة المكتوبة، أو يقرّر شخص.`,
        `**لا يملأ خانة فارغة** بما يبدو محتملاً.`,
      ] },
      { heading: 'أن يكتب الذكاء الاصطناعي البرنامج: ما ينجح، وما يبقى', body: [
        `يستطيع مساعد البرمجة أن يكتب كثيراً وبسرعة. أعطه بطاقة كاملة، إذا وفإن وإلا إذا، مع حالاتها السابقة، وسيجد ما يعمل عليه. وأعطه «تسيير طلبات الورشة»، وسيخترع ورشة.`,
      ], list: [
        `**ما يكتبه جيداً حين تكون القاعدة مكتوبة:** القاعدة نفسها، واختباراتها، وشاشة بسيطة، وتصدير للبيانات.`,
        `**ما لا يستطيع أن يعرفه:** أن استثناءً ناقص. لم يكن حاضراً يوم الأربعاء.`,
        `**ما يبقى للإنجاز:** الصلاحيات، والنسخ الاحتياطية، والعمل دون اتصال، ونقل البيانات، والربط بأدواتك، والمراقبة، ومن يجيب حين يتوقف البرنامج.`,
        `**ما يجب أن يُراجَع:** كل اختبار. الاختبار المكتوب انطلاقاً من الشيفرة يؤكد الشيفرة. والمكتوب انطلاقاً من حالة سابقة يؤكد المهنة.`,
      ], after: [
        `**القاعدة المكتوبة جيداً هي الجزء الذي له قيمة، أياً كان من يكتب الشيفرة.** وللانتقال من نموذج أولي إلى تطبيق في الخدمة، انظر [هذه الصفحة](${L.creeria}). ولتكليف وكيل بمهمة كاملة، مع حدودها، انظر [هذه](${L.agent}).`,
      ] },
      { heading: 'إعدادات، أو إضافة، أو برنامج لك وحدك', body: [
        `بعد كتابة قواعدك، يصبح القرار أبسط. خذ الحالات السابقة العشرين، وجرّبها في كل حل.`,
      ], preOrdered: [
        `**برنامج جاهز مضبوط جيداً** يناسبك إذا مرّت 18 حالة من عشرين، وأمكن علاج الحالتين الباقيتين باليد. اطلب عرضاً بحالاتك أنت، لا بحالاته.`,
        `**إضافة إلى برنامج تملكه** تناسبك إذا كان الأساس جيداً وتنقصه مرحلة: ترتيب العمل، أو الاختبار الأخير، أو بطاقة المراقبة. وتحقق مما يحدث عند التحديثات.`,
        `**برنامج لك وحدك،** أي برنامج على المقاس، يستحق النقاش حين تكون الاستثناءات قلب العمل، وحين تتغيّر، وحين يختارك زبائنك من أجلها.`,
      ], after: [
        `**ليس أي من هذه الأجوبة أرقى من غيره.** وإذا كنت تنطلق من برنامج قديم، فانظر [كيف تستبدله دون توقف](${L.migrer}). وإذا كانت قواعدك في ملف جدول، فانظر [كيف تحوّله إلى تطبيق](${L.excel}).`,
      ] },
      { heading: 'المحاسبة: اربطها، ولا تُعد بناءها', body: [
        `يعرف برنامجك أن المحرك أُصلح، وبأي قطع، وفي كم ساعة. وبرنامج المحاسبة يتولى الباقي. وما يلزم بينهما ممرّ، لا نسخة.`,
      ], list: [
        `**مكان واحد لكل معلومة.** يُنشأ الزبون في مكان، ويُقرأ في الآخر.`,
        `**إرسال يمكن تكراره** دون إنشاء سطرين.`,
        `**قائمة بالإرسالات المرفوضة،** يقرؤها أحدهم كل صباح.`,
        `**تصدير بسيط للاحتياط،** ليوم ينقطع فيه الربط.`,
      ], after: [
        `الطريقة، بما فيها حالة الأداة القديمة التي لا واجهة لها، في [ربط برنامج موجود](${L.integrer}). ولنقل ملفاتك القديمة، انظر [نقل البيانات](${L.reprendre}).`,
      ] },
      { heading: 'لمن القواعد والشيفرة والحسابات', body: [
        `قواعدك هي خبرتك. ويوم تغيّر شركة التطوير، يجب أن تذهب معك، مقروءة دون البرنامج.`,
      ], preOrdered: [
        `**مجموعة القواعد،** بتواريخها وأصحابها وأسبابها، في ملف يُفتح دون تثبيت أي شيء.`,
        `**الحالات السابقة وأجوبتها،** لأنها اختباراتك.`,
        `**الشيفرة،** في مستودع باسمك.`,
        `**الحسابات:** الاستضافة، واسم النطاق، ومتاجر التطبيقات، باسمك أيضاً.`,
        `**ما يحق لشركة التطوير أن تعيد استعماله في مكان آخر،** وما لا يحق لها. قد تتضمن قواعدك أسرار صناعتك.`,
      ], after: [
        `**اطلب كتابة هذه النقاط الخمس قبل البدء، واسأل مختصاً أن يراجع العقد.** أما باقي الوثيقة فيُحضَّر مع [دليل دفتر الشروط](${L.cahier}).`,
      ] },
      { heading: 'مطوّر وحده، أم شركة؟', body: [
        `يستطيع مطوّر برامج مهنية يعمل وحده أن ينجز عملاً ممتازاً، قريباً منك، بعقل واحد يعرف كل شيء. وتأتي الشركة بعدة أشخاص وعدة خبرات. ولكل من الخيارين ما يبرّره. اطرح الأسئلة نفسها.`,
      ], list: [
        `**«من يجيب إذا غبتم أسبوعين؟»** سؤال الورشة ينطبق أيضاً على من يطوّر لك.`,
        `**«أرونا قاعدة في الشيفرة، والاختبار الذي يتحقق منها.»**`,
        `**«كيف تعيدون إلينا قراراً لا تستطيعون اتخاذه؟»**`,
        `**«هل يستطيع شخص آخر أن يتابع هذا المشروع بما هو مكتوب؟»**`,
      ], after: [
        `**أصغِ إلى الاجتماع الأول.** إذا سُئلت عن شاشاتك قبل حالاتك السابقة، فأعد الحديث إلى المخبزة.`,
      ] },
      { heading: 'متى يكون عدم البناء أفضل', body: [
        `إليك الحالات التي ننصح فيها بالانتظار، أو بما هو أبسط.`,
      ], list: [
        `**قواعدك تتغيّر كل أسبوع لأن النشاط بدأ للتوّ.** اعمل أولاً بدفتر وملف جدول، وسجّل الاستثناءات.`,
        `**الحالات السابقة العشرون تدخل كلها في قاعدة واحدة.** سيناسبك برنامج جاهز.`,
        `**لا أحد يستطيع أن يخصّص نصف يوم.** من دون هذا الشخص، سنبني افتراضاً.`,
        `**مسؤولان لا يتفقان،** ويأملان أن يحسم البرنامج بينهما. لن يفعل إلا أن يثبّت الخلاف.`,
        `**ثلاثة طلبات في الأسبوع.** قد تكفي ورقة على الحائط، مع عبارات «إلا إذا» الخاصة بها.`,
      ], after: [
        `**شيء تفعله غداً، دون أي برنامج:** خذ الورقة التي ستعطيها لمن يعوّضك. وتحت كل سطر، اكتب «إلا إذا…» واترك فراغاً. واطلب من زميلين أن يملآه. ستكون لديك أولى استثناءات مهنتك قبل منتصف النهار.`,
      ] },
      { heading: 'ثمانية عشر مصطلحاً لمسؤول الإعلام الآلي', body: [
        `تُقرأ قبل الاجتماع، لطرح أسئلة جيدة.`,
      ], list: [
        `**Business rule.** قاعدة عمل: شرط وجواب وسبب.`,
        `**Decision table.** جدول الحالات الممكنة وأجوبتها.`,
        `**DMN.** معيار OMG لكتابة القرارات والجداول.`,
        `**BPMN.** المعيار المجاور، [وتنشره OMG أيضاً](${L.bpmn})، لرسم مراحل العمل بترميز يشبه المخطط الانسيابي، مستقل عن أي بيئة تقنية.`,
        `**Domain-driven design.** بناء الشيفرة حول المهنة، لا حول قاعدة البيانات.`,
        `**Ubiquitous language.** الكلمات نفسها في الورشة وفي الشيفرة.`,
        `**State machine.** قائمة حالات الطلب، والانتقالات المسموح بها بينها.`,
        `**Rule engine.** محرك يمرّ على قواعد «إذا، فإن». ينفع أحياناً، وليس إجبارياً أبداً.`,
        `**Feature flag.** مفتاح يفتح الجديد لبعض الأشخاص.`,
        `**Effective dating.** كل قاعدة تحمل تاريخ بدايتها، وتاريخ نهايتها إن وُجد.`,
        `**Bitemporal.** تاريخان: ما كان صحيحاً، وما كنا نعرفه.`,
        `**Regression test.** اختبار يتحقق من أن شيئاً لم يفسد في مكان آخر.`,
        `**Acceptance test.** اختبار يقرؤه أهل المهنة ويقبلونه.`,
        `**Given, when, then.** الصيغة المكتوبة لهذه الاختبارات.`,
        `**Audit trail.** الأثر: من، ومتى، وقبل، وبعد.`,
        `**Shadow mode.** البرنامج يقترح ولا يتصرف، كما في أسبوع جنباً إلى جنب.`,
        `**Override.** الاستثناء باليد، مع سببه.`,
        `**Fallback.** ما يحدث حين لا تتكلم أي قاعدة: شخص يقرّر.`,
      ] },
      { heading: 'البناء، دليلاً بعد دليل', body: [
        `لا مدة هنا. في كل مرحلة، شيء تستطيع التحقق منه دون معرفة التقنية.`,
      ], preOrdered: [
        `**عشرون حالة سابقة مسجَّلة.** الدليل: يقرؤها شخص من الفريق ويجد كل قرار من جديد.`,
        `**أولى بطاقات القواعد.** الدليل: لكل بطاقة سببها وصاحبها.`,
        `**جدول القرار.** الدليل: لا خانة فارغة دون عبارة «شخص يقرّر».`,
        `**البرنامج يعيد الحالات العشرين.** الدليل: قائمة الفروق، مشروحة واحداً واحداً.`,
        `**شاشة الاستقبال وشاشة طاولة العمل.** الدليل: طلب كامل، بالقفازات، ثم دون شبكة.`,
        `**أسبوع جنباً إلى جنب.** الدليل: دفتر الفروق، مقروءاً معاً.`,
        `**أول قاعدة تنتقل من «يقترح» إلى «ينفّذ».** الدليل: شرحها على الشاشة، وزر القرار الآخر.`,
        `**الإدارة تغيّر حداً بنفسها.** الدليل: التاريخ الجديد، والاسم، والطلبات المقبولة من قبل، وهي لم تتحرك.`,
        `**الربط بالمحاسبة.** الدليل: إرسال مرفوض، رُئي، وصُحّح، وأُعيد مرة واحدة فقط.`,
      ], after: [
        `**المراحل الثلاث الأولى لا تحتاج إلى أي شيفرة.** وحتى لو توقفت عندها، تبقى لك مجموعة قواعد لم تكن مؤسستك تملكها.`,
      ] },
      { heading: 'الورقة التي تُحضَّر: عشر حالات سابقة', body: [
        `قبل أن تتصل بأي أحد، املأ صفحة واحدة. هي نفسها لكل الشركات.`,
      ], preOrdered: [
        `**ما يأتي الزبائن من أجله إليك،** في جملة واحدة.`,
        `**عشر حالات سابقة،** ثلاثة أسطر لكل منها: ما حدث، وما قرّرته، ولماذا ليس العكس.`,
        `**من بينها، حالتا رفض وحالة ندم على الأقل.**`,
        `**الجملة التي تُسمع أكثر من غيرها** حين يسأل أحدهم «لماذا؟».`,
        `**من يعرف الاستثناءات،** وكم من الوقت يستطيع أن يعطي.`,
        `**من يحسم** حين يتعارض رأيان.`,
        `**ما تغيّر في السنة الماضية** في طريقة عملك.`,
        `**أين يجري العمل:** الاستقبال، أو الورشة، أو الميدان، بشبكة أو دونها.`,
        `**الأدوات التي تبقى،** ومنها المحاسبة.`,
        `**ما يجب أن يقرّره شخص دائماً،** مهما حدث.`,
        `**باسم من** ستكون الشيفرة والحسابات.`,
      ], after: [
        `**احذف أسماء زبائنك قبل الإرسال.** «فندق بمضختين» تكفي للفهم.`,
      ] },
      { heading: 'أفضل شركات تطوير البرامج المهنية في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. قوائمنا تقول ما تعلنه كل شركة في موقعها، مع تاريخ القراءة. **لم نجرّب برامجها، ولم نتحقق من أي هذه الشركات تعرف كيف تجمع قواعد مهنة.** إليك أين تنظر.`,
      ], list: [
        `**برنامج يُبنى لك:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**تطبيق للميدان:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**أداة تريد أن تقدّمها لمهنتك كلها:** [تطوير SaaS](${L.saas}).`,
        `**المشتريات والمخزون والمبيعات معاً:** [برامج ERP](${L.erps})، و[كيف تختار من يدمجها](${L.integrateur}).`,
        `**البيع العادي:** [برامج التسيير التجاري](${L.commerciale}).`,
        `**الشبكة والعتاد والمساعدة:** [شركات الإعلام الآلي](${L.it}).`,
      ], after: [
        `ثم سبعة أسئلة، للجميع، ونحن منهم. **أحضر حالتين سابقتين، واطلب أن ترى بدل أن تسمع.**`,
      ], ordered: [
        `**«هذا ملف ندمنا عليه. ما الأسئلة التي تطرحونها علينا؟»**`,
        `**«اكتبوا القاعدة أمامنا، مع “إلا إذا” الخاصة بها.»**`,
        `**«ماذا يفعل البرنامج حين لا تتكلم أي قاعدة؟»**`,
        `**«غيّروا هذا الحد. ماذا يحدث للطلبات المقبولة من قبل؟»**`,
        `**«أرونا الجملة التي تشرح هذا الجواب.»**`,
        `**«أي اختبارات تمرّ من جديد حين نلمس قاعدة؟»**`,
        `**«سنغادر بعد سنة. أعيدوا إلينا مجموعة القواعد والحالات السابقة.»**`,
      ] },
      { heading: 'Symloop، وأول «إلا إذا» عندك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS و Android، ومنصات ويب، وأنظمة SaaS، وأنظمة ذكاء اصطناعي، ومنها ذكاء اصطناعي خاص، على خوادم الزبون أو في أوروبا. **القواعد تأتي منك أنت. ومهنتنا أن نكتبها برنامجاً، مع استثناءاتها.**`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** لبطاقات القواعد، والحالات السابقة، وقائمة ما يتغيّر دون مطوّر مكانها فيه. وإذا كانت نقطة تهمّك، فاطلب أن تُذكر فيه.`,
        `**عرض كل أسبوعين.** تعال مع صاحب الخبرة، ومع ملف صعب.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) ومعك ثلاث حالات سابقة، إحداها ندمت عليها. **لست بحاجة إلى دفتر شروط منتهٍ كي نبدأ الحديث.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن البرنامج المهني', faq: [
        { q: 'ما هو البرنامج المهني؟', a: `هو برنامج صُنع لنشاط مؤسسة بعينه، بكلماتها ومراحلها وقواعدها: ترتيب العمل في ورشة، أو عيّنات مخبر، أو إعادة تجهيز عتاد مكترى. يمكن أن يُشترى جاهزاً لمهنة كاملة، أو أن يُبنى لمؤسسة واحدة.` },
        { q: 'ما الفرق بين البرنامج المهني ونظام ERP؟', a: `يجمع ERP ما تفعله مؤسسات مختلفة جداً بطريقة متقاربة: المشتريات، والمخزون، والمبيعات، والمحاسبة. أما البرنامج المهني فيحمل ما تفعله مؤسستك بطريقتها. ويمكنهما العمل معاً: يقرّر البرنامج الخاص ويتابع، ثم يرسل النتيجة إلى ERP أو إلى المحاسبة.` },
        { q: 'كيف يتم تطوير برنامج خاص بمهنتك؟', a: `ابدأ بعشرين حالة سابقة، مع من يعرف الاستثناءات. اكتب القواعد على بطاقات: إذا، فإن، إلا إذا، قرّرها، منذ، لأن. اجعل البرنامج يعيد الحالات، ثم اتركه يقترح أسبوعاً دون أن يتصرف. الشيفرة تأتي بعد القواعد.` },
        { q: 'ماذا أحضّر قبل الاتصال بمطوّر؟', a: `صفحة واحدة: ما يأتي الزبائن من أجله إليك، وعشر حالات سابقة منها حالتا رفض وحالة ندم، ومن يعرف الاستثناءات، ومن يحسم، وأين يجري العمل، والأدوات التي تبقى، وما يجب أن يقرّره شخص دائماً. واحذف أسماء الزبائن.` },
        { q: 'من يكتب القواعد؟', a: `يحكيها صاحب الخبرة، ويكتبها شخص آخر ويقرؤها بصوت مرتفع، وتحسم الإدارة حين يتعارض رأيان. وتطرح شركة التطوير الأسئلة وتشير إلى الخانات الفارغة. ولا ينبغي أن تختار قاعدة مكانك دون أن تخبرك.` },
        { q: 'هل يمكن تغيير القواعد دون مطوّر؟', a: `نعم، بالنسبة إلى الحدود والتواريخ والقوائم والإيقاف المؤقت. في مثالنا، الانتقال من 10 إلى 14 ساعة يرفع الطلبات التي يقبلها البرنامج وحده من 23 إلى 30: وهذا خيار يعود إلى الإدارة. أما المعلومة التي لا يعرفها البرنامج بعد، فتحتاج إلى تطوير.` },
        { q: 'ماذا نفعل بالاستثناءات؟', a: `نكتبها مع قاعدتها، واحداً في كل سطر. في مثالنا المكوّن من أربعين طلباً، تضع ثلاث قواعد عامة 14 طلباً في غير مكانه، ومع استثناءاتها الثلاثة يبقى طلبان فقط. أما الحالات التي لم تُرَ من قبل، فيقرّر فيها شخص، ويكتب كلمة للسبب، ونعيد قراءة هذه الكلمات كل شهر.` },
        { q: 'ماذا يحدث إذا غادر من يعرف؟', a: `القواعد المكتوبة مع أسبابها وحالاتها السابقة تبقى مقروءة. أما ما يعتمد على السمع أو اليد فلا يُكتب كله: اجعل البرنامج يحيل هذه الحالات إلى شخص. والأفضل أن تبدأ وصاحب الخبرة هنا، بوقت محرَّر.` },
        { q: 'هل يعمل التطبيق المهني دون اتصال؟', a: `نعم، إذا كان ذلك مقرراً منذ البداية. تُحفظ طلبات اليوم والقواعد اللازمة على الهاتف، ويُسجَّل العمل، ثم يُرسل حين تعود الشبكة. جرّبه في المكان الحقيقي: القبو، أو الرصيف، أو آخر الورشة.` },
        { q: 'هل يمكن ربطه بمحاسبتنا؟', a: `نعم، إذا كانت أداتك توفّر واجهة أو ملف تبادل أو تصديراً. تحقق مما تسمح به أداتك الحالية قبل أن تقرّر. واحتفظ بمكان واحد لكل معلومة، وبقائمة للإرسالات المرفوضة تُقرأ كل صباح.` },
        { q: 'هل يستطيع الذكاء الاصطناعي أن ينشئ برنامجاً مهنياً؟', a: `يستطيع أن يكتب الشيفرة والاختبارات حين تكون القاعدة مكتوبة. ولا يستطيع أن يعرف أن استثناءً ناقص. وتبقى أيضاً الصلاحيات، والنسخ الاحتياطية، والبيانات، والربط بأدواتك، والمراقبة. ويوافق شخص على كل قاعدة.` },
        { q: 'من يطوّر البرامج المهنية في الجزائر؟', a: `شركات برمجيات ومطوّرون مستقلون. تحيل هذه الصفحة إلى قوائم مع مصادرها، دون ترتيب أحد. و Symloop، في الجزائر العاصمة وسطيف، واحدة منها. اطرح الأسئلة السبعة على كل منهم، مع حالتين من حالاتك السابقة.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'قاعدة عامة مكتوبة دون استثنائها تصنع أخطاء لم تكن موجودة.' },
      { after: 7, text: 'هذا ليس خطأ. إنه قرار لم تتخذه المؤسسة قط.' },
      { after: 13, text: 'الطلب يبقى على القاعدة التي قُبل في ظلها.' },
    ],
    cta: { eyebrow: 'أول «إلا إذا» عندك', title: 'أي ملف ما زال فريقك يندم عليه؟', body: 'احكه في ثلاثة أسطر: ما حدث، وما قرّرته، ولماذا ليس العكس. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.choisir, kind: 'الاختيار', name: 'على المقاس أم برنامج موجود: كيف تقرّر' },
      { href: L.excel, kind: 'اكسل', name: 'تحويل ملف اكسل إلى تطبيق' },
      { href: L.devis, kind: 'عروض الأسعار', name: 'أداة لإعداد عروض الأسعار على المقاس' },
      { href: L.roles, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجل العمليات' },
      { href: L.gestion, kind: 'التسيير', name: 'إنشاء برنامج تسيير' },
      { href: L.agent, kind: 'الذكاء الاصطناعي', name: 'إنشاء وكيل ذكي، مع حدوده' },
    ] },
  },
};

const KEYWORDS = "développement logiciel métier, développement logiciel métier Algérie, logiciel métier, logiciel métier sur mesure, création de logiciel métier, application métier, développeur logiciel métier, règles métier, table de décision, custom business software, custom business software development, business software development Algeria, line of business application, business rules, تطوير برنامج خاص بمهنتك, برنامج مهني, برنامج تسيير, برنامج على المقاس, تطوير البرمجيات في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
