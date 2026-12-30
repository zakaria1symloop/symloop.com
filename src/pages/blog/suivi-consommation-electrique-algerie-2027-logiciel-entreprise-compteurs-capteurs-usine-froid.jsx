import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid.mjs';

const SLUG = 'suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid';
const FIGURES = ['nuit', 'peigne', 'grilles', 'veille', 'niveaux'];
const DATE = '2026-12-26';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  saasList: '/developpement-saas-algerie/',
  auto: '/automatisme-industriel-algerie/',
  services: '/services-publics-en-ligne-algerie/',
  top: '/top-entreprises-informatiques-algerie/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  froid: '/blog/chaine-du-froid-algerie-2027-grossiste-pharma-agroalimentaire-sondes-alertes-preuve-de-livraison/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  gmao: '/blog/logiciel-gmao-cmms-maintenance-industrielle-algerie-2026/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  agent: '/blog/creer-un-agent-ia-algerie-2027-fiche-de-poste-outils-droits-tests-claude-chatgpt-copilot-n8n/',
  taches: '/blog/application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  // public pages, read in December 2026
  unesco: 'https://ich.unesco.org/en/USL/knowledge-and-skills-of-the-water-measurers-of-the-foggaras-or-water-bailiffs-of-touat-and-tidikelt-01274',
  kasria: 'https://asjp.cerist.dz/en/downArticle/278/4/2/15763',
  inrs: 'https://www.inrs.fr/risques/electriques/ce-qu-il-faut-retenir.html',
  fuites: 'https://www.energy.gov/sites/default/files/2014/05/f16/compressed_air3.pdf',
  evo: 'https://evo-world.org/en/products-services-mainmenu-en/protocols/ipmvp',
  iso: 'https://committee.iso.org/standard/79367.html',
  mqtt: 'https://mqtt.org/',
  lora: 'https://lora-alliance.org/about-lorawan/',
};

const CONTENT = {
  fr: {
    kind: 'Ateliers, froid, magasins, hôtels, bureaux · Algérie · 2027',
    title: 'Suivi consommation électrique en Algérie (2027) : logiciel pour usine, chambres froides, hôtel, bureaux et magasins',
    dek: 'La facture donne un seul nombre pour trente jours. Il appartient à la chambre froide, au compresseur, à la climatisation et à l’ordinateur oublié. Personne ne peut faire attention à un nombre qui appartient à tout le monde. Voici comment le partager, comme on partage l’eau, puis comment vérifier que l’on a vraiment économisé.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Suivi consommation électrique', 'Suivi consommation énergétique', 'Logiciel gestion énergie', 'Surveillance consommation électrique', 'Application consommation électrique', 'Compteur électrique connecté', 'Sous-compteur électrique', 'Facture électricité entreprise', 'Suivi en temps réel', 'Énergie en entreprise en Algérie'],
    intro: [
      `**Le suivi consommation électrique répond à une question que la facture laisse ouverte : qui a utilisé quoi, à quelle heure, et était-ce nécessaire ?** Un bon logiciel partage un total en parts. Chaque part reçoit un nom, et chaque nom une personne.`,
      `Vous dirigez une usine ou un atelier, en plasturgie, en agroalimentaire, avec de l’air comprimé. Ou vous avez des chambres froides, une supérette, une boulangerie. Ou un hôtel, une clinique, une école, un immeuble de bureaux. Ou plusieurs magasins, et une pile de factures que personne ne compare. Ou un site qui passe sur groupe électrogène pendant les coupures. Ou vous voulez vendre ce suivi à d’autres entreprises, par abonnement. Cette page est pour vous.`,
      `**Une précision, une seule fois.** Les tarifs, le contrat, l’énergie réactive, les aides, les obligations d’audit : c’est votre facture, votre fournisseur (Sonelgaz-Distribution) ou l’administration compétente qui répond. Cette page n’en résume rien, ne donne aucun prix du kWh et ne promet aucun pourcentage d’économie. Pour passer des kWh à l’argent, prenez le prix écrit sur votre propre facture. L’atelier, les départs, les nuits et les pièces fabriquées qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Un seul nombre pour trente jours', body: [
        `Une personne qui dirige ouvre la facture d’électricité de l’entreprise. La scène est inventée, et vous la connaissez. Il y a un nombre, un seul, pour tout le mois. Il est plus grand que le précédent.`,
        `Dans ce nombre, il y a la chambre froide. Et le compresseur. Et la climatisation, l’éclairage, le four. Et un ordinateur resté allumé derrière une porte fermée à clé. La personne lève les yeux et dit : « Il faut faire attention. » Tout le monde approuve. Le mois suivant, rien n’a changé.`,
      ], after: [
        `Personne n’a menti, personne n’a refusé. **On ne peut pas faire attention à un nombre qui appartient à tout le monde.** Dites plutôt : « La nuit dernière, l’atelier vide a utilisé 56 kWh. Qu’est-ce qui tournait ? » Cette phrase-là, quelqu’un peut se lever et y répondre.`,
        `Deux idées portent toute la page. **Partager avant d’économiser :** un total se constate, une part se surveille. **Et une courbe pose une question, une personne va chercher la réponse.** Aucun logiciel n’a jamais fermé une porte de chambre froide.`,
      ] },
      { heading: 'Chez vous, ou pour un seul appareil : trois phrases suffisent', body: [
        `Puissance en watts, multipliée par les heures d’utilisation, divisée par 1 000 : ce sont des kWh. Un radiateur de 1 500 W allumé 4 heures utilise 1 500 × 4 ÷ 1 000 = 6 kWh. Un petit wattmètre que l’on branche entre la prise et l’appareil, ou votre compteur officiel lu dimanche soir puis lundi matin, suffit : aucun logiciel n’est nécessaire.`,
      ], after: [
        `Un réfrigérateur, une climatisation, un chauffe-eau s’arrêtent et repartent seuls. Pour eux, la puissance de l’étiquette multipliée par 24 heures donne un nombre trop grand. Laissez le wattmètre une journée entière, il comptera les pauses à votre place. La suite de cette page s’adresse aux lieux où plusieurs personnes partagent un compteur.`,
      ] },
      { heading: 'Un tableau électrique ne s’ouvre pas pour voir', body: [
        `Avant toute chose, la sécurité. **Ouvrir un tableau et y poser un capteur est le travail d’un électricien ou d’une électricienne qualifiés, installation coupée et sécurisée.** Pas celui de l’équipe informatique, ni de la personne la plus bricoleuse de l’atelier. L’INRS, l’institut français de prévention, demande de [privilégier les opérations hors tension](${L.inrs}) et de former les personnes qui interviennent. Cette page ne donne donc aucune consigne de câblage.`,
      ], list: [
        `**Le compteur officiel du fournisseur ne se touche pas.** On le lit, c’est tout. Ses chiffres sont ceux qui comptent pour la facture.`,
        `**Vos propres mesures servent à décider,** pas à contester. Pour une réclamation, adressez-vous au fournisseur.`,
        `**La pose se prépare avec la production.** Couper un tableau arrête des machines : la date se choisit à plusieurs.`,
      ] },
      { heading: 'Ce qui coule quand l’atelier dort', body: [
        `Un atelier ouvre 10 heures par jour, 6 jours par semaine, 52 semaines. Exemple construit, comptez avec nous : 10 × 6 × 52 = 3 120 heures d’ouverture. Une année en contient 8 760. Il reste donc 5 640 heures où la porte est fermée. **L’atelier « qui travaille beaucoup » est vide presque deux heures sur trois.**`,
        `Pendant l’ouverture, il demande 20 kW en moyenne. Et la nuit, le vendredi, les jours fériés ? Il reste toujours quelque chose : un compresseur sous pression, des écrans, une ventilation, un chargeur. **Choisissez ce qui reste allumé, et regardez la jarre se remplir.**`,
      ], visual: 'nuit', after: [
        `Avec 4 kW, un cinquième de la puissance du jour, la jarre prend 22 560 kWh en un an. C’est 26,6 % de toute l’année. Avec 1 kW, 8,3 %. Avec 8 kW, 42 %. Le filet d’eau paraît mince, mais il coule longtemps.`,
        `Tout n’est pas à couper. Une chambre froide, une alarme, un serveur, une pompe de sécurité doivent rester en marche. La bonne question n’est pas « pourquoi y a-t-il quelque chose ? », mais « **savons-nous dire le nom de tout ce qui reste ?** »`,
      ] },
      { heading: 'Deux relevés, un soir et un matin', body: [
        `Voici le premier chiffre à avoir. Il ne demande aucun matériel. On lit, on n’ouvre rien, on ne touche à rien.`,
      ], preOrdered: [
        `**À la fermeture,** quand la dernière personne sort, lisez l’index du compteur officiel. Une photo avec l’heure suffit.`,
        `**Notez ce qui reste volontairement allumé.** Trois lignes, de mémoire.`,
        `**À l’ouverture, avant de démarrer la moindre machine,** relisez l’index.`,
        `**Soustrayez.** Exemple construit : 48 210 le soir, 48 266 le matin, donc 56 kWh. Si votre facture indique un coefficient de lecture, appliquez-le.`,
        `**Divisez par les heures.** 14 heures fermées : 56 ÷ 14 = 4 kW en moyenne.`,
        `**Refaites-le un jour de repos,** puis un autre soir. Trois mesures valent mieux qu’une impression.`,
      ], after: [
        `Comparez ce nombre avec votre petite liste. Si elle explique 1 kW et que le compteur en montre 4, vous tenez une question à 3 kW. Faites le tour un soir, avec la personne qui connaît les lieux, en écoutant. **Ce tour-là vaut plus que le premier mois de n’importe quel logiciel.**`,
      ] },
      { heading: 'Partager l’eau avant de l’économiser', body: [
        `Dans les ksour du Touat et du Tidikelt, au Sahara algérien, l’eau des foggaras arrive par des canaux et se divise dans un peigne de répartition. L’ouvrage s’appelle kasria, on écrit aussi kesria, dans [une étude universitaire algérienne](${L.kasria}). Des mesureurs d’eau calculent la part de chacun, réparent les peignes et conduisent l’eau. [L’UNESCO a inscrit leurs savoirs en 2018](${L.unesco}) sur la liste du patrimoine culturel immatériel nécessitant une sauvegarde urgente.`,
        `Nous n’empruntons qu’une image à ce savoir, avec respect. Elle est juste : **on sait ce que reçoit chaque jardin parce que l’on a d’abord partagé.** Personne ne demande aux jardins de « faire attention à l’eau » en général.`,
        `Pour l’électricité, le peigne existe déjà. C’est votre tableau, avec ses départs : un pour le froid, un pour l’air, un pour l’éclairage. Il lui manque la mesure. Un sous-compteur électrique est un petit compteur à vous, posé sur un départ, derrière le compteur du fournisseur. Il ne sert pas à facturer. Il sert à nommer.`,
      ], list: [
        `**Une part a un nom que tout le monde comprend.** « Chambres froides », pas « Départ Q7 ».`,
        `**Une part a une personne.** Celle qui peut agir, pas celle qui a le plus grand bureau.`,
        `**Une part a une raison.** Combien elle devrait utiliser, et pourquoi.`,
      ] },
      { heading: 'Trois sous-compteurs, et 74 % de l’eau a un nom', body: [
        `Faut-il mesurer partout ? Prenons un site, six départs, exemple construit. Chambres froides 34 % du total, air comprimé 22, climatisation 18, fours 12, éclairage 8, bureaux et informatique 6. Le compteur général est toujours suivi. **Posez des sous-compteurs, et regardez ce qui reste sans nom.**`,
      ], visual: 'peigne', after: [
        `Trois sous-compteurs, sur le froid, l’air et la climatisation, nomment déjà 74 %. Avec les fours, 86. Avec l’éclairage, 94. Et le sixième, sur les bureaux, ajouterait 6. Inutile : si l’on connaît le total et les cinq autres, on le trouve par soustraction.`,
        `**Le reste est un chiffre, lui aussi.** Total moins tout ce qui est mesuré : la part inconnue. Affichez-la en grand. Une part inconnue qui grossit d’un mois à l’autre dit qu’une machine a été branchée quelque part.`,
        `Vos parts seront différentes, et l’intuition se trompe volontiers. Demandez une mesure temporaire d’une semaine à une personne qualifiée, départ par départ, puis choisissez les emplacements définitifs. Une semaine, un tableau de six lignes, et vous savez où poser les trois premiers.`,
      ] },
      { heading: 'Cinq lieux, cinq premières questions', body: [
        `Un même logiciel de suivi de consommation énergétique, et cinq métiers. Pour chacun : qui lit, quelle question, quel départ mesurer d’abord.`,
      ], preOrdered: [
        `**L’atelier avec air comprimé.** La maintenance lit. Question : que fait le compresseur quand aucune machine ne travaille ? Premier départ : le compresseur. Pour les arrêts de machines et la ligne pilote, voyez [choisir un intégrateur IoT](${L.iot}).`,
        `**Les chambres froides et le magasin alimentaire.** La personne qui ouvre le matin lit. Question : le groupe froid s’est-il reposé cette nuit ? Premier départ : le froid. Les températures et la preuve de livraison ont leur page : [la chaîne du froid](${L.froid}).`,
        `**L’hôtel, la clinique, l’école, les bureaux.** L’équipe technique lit. Question : la climatisation suit-elle les personnes ou l’habitude ? Premier départ : la climatisation, puis l’eau chaude. Une clinique garde bien sûr en service tout ce dont les soins dépendent.`,
        `**Plusieurs magasins ou agences.** La direction d’exploitation lit. Question : lequel a changé, et pourquoi ? Première mesure : le compteur général de chacun, tous lus de la même façon.`,
        `**Le site avec groupe électrogène.** La personne qui commande le carburant lit. Questions : combien d’heures, combien de litres, et quels circuits le groupe alimente-t-il vraiment ? Premier départ : la sortie du groupe.`,
      ], after: [
        `Dans les cinq cas, la même règle : **un écran que personne ne doit lire ne sera lu par personne.** Écrivez le nom de la personne avant de choisir le capteur.`,
      ] },
      { heading: 'Comparer vos magasins sans en humilier un', body: [
        `Deux magasins, un mois, exemple construit. Le premier utilise 9 000 kWh, le second 6 000. Le second est-il meilleur ? Regardons mieux.`,
      ], list: [
        `**Par mètre carré :** le premier a 300 m², donc 30 kWh par m². Le second 120 m², donc 50. Le verdict se retourne.`,
        `**Par heure d’ouverture :** le premier ouvre 300 heures, donc 30 kWh par heure. Le second 200 heures, donc 30 aussi. Égalité.`,
        `**Par métier :** le second a un four à pain et une vitrine froide. Le premier vend des vêtements.`,
      ], after: [
        `Trois divisions, trois réponses, et aucune n’est fausse. **Ne publiez pas un classement. Comparez chaque lieu à lui-même, puis aux lieux qui lui ressemblent.** L’outil utile dit : « Le magasin de Blida utilise plus la nuit que le mois dernier, voici l’heure où cela commence. » Pas : « Blida est dernier. »`,
        `Et si vous choisissez quelques indicateurs pour la direction, tenez une seule définition par chiffre, comme dans [le tableau de bord en temps réel](${L.tableau}).`,
      ] },
      { heading: 'Une mesure par jour ou par minute ?', body: [
        `« Nous voulons un suivi en temps réel. » Très bien, pour répondre à quelle question ? Prenons une journée construite minute par minute. Une base de 4 kW. Un four de 24 kW qui chauffe 20 minutes, trois fois. Un compresseur de 11 kW qui tourne 6 minutes, une fois par heure d’ouverture. **Changez la grille, et regardez ce que l’on voit au travers.**`,
      ], visual: 'grilles', after: [
        `Une valeur par jour montre au plus 5,5 kW. Une par heure, 13,1. Une toutes les 10 minutes, 34,6. Une par minute, 39 : le four et le compresseur ensemble, pendant 6 minutes. La même eau est passée quatre fois, et le total n’a pas bougé : 131 kWh.`,
        `**Mesurez aussi finement que la question le demande, et pas plus.**`,
      ], },
      { heading: 'Quelle finesse pour quelle question', body: [
        `Une petite table à garder près de vous, le jour où l’on vous propose « une mesure par seconde partout ».`,
      ], list: [
        `**Une valeur par jour :** le total du mois avance-t-il comme prévu ? Ce magasin a-t-il changé ?`,
        `**Une valeur par heure :** que se passe-t-il la nuit, le vendredi, à l’ouverture ?`,
        `**Une valeur toutes les 10 minutes :** quel équipement pèse, et quand ? C’est un bon réglage de départ pour un atelier.`,
        `**Une valeur par minute :** le compresseur repart-il trop vite ? Deux gros appareils démarrent-ils ensemble ?`,
        `**Une valeur par seconde :** pour un essai court, sur une machine, avec une personne qui regarde.`,
      ], after: [
        `Une valeur par minute, c’est 1 440 par jour et 525 600 par an, pour un seul départ. Par seconde, 86 400 par jour. Tout stocker est facile. Trouver quelqu’un pour regarder l’est beaucoup moins.`,
      ] },
      { heading: 'Une courbe de nuit pose une question', body: [
        `Le même site, quatre nuits, de 20 h à 8 h. Exemple construit. La base est de 3 kW dans les quatre cas. Tout le reste est différent. **Choisissez une nuit, et résistez à l’envie de conclure.**`,
      ], visual: 'veille', after: [
        `La nuit B compte 24 départs, un toutes les 30 minutes, pour 60 kWh au lieu de 36. Aucune machine ne travaille, et pourtant l’air s’en va quelque part. Une fuite ? C’est possible. Un purgeur, une vanne restée ouverte ? Aussi. Le ministère américain de l’Énergie décrit deux façons de chercher : [un détecteur à ultrasons, qui entend le sifflement, ou de l’eau savonneuse au pinceau](${L.fuites}), plus lente. Une personne passe, elle trouve ou elle ne trouve pas.`,
        `La nuit C, le groupe froid ne s’arrête plus à partir de 2 h : 495 minutes de marche. Porte mal fermée, givre sur l’évaporateur, livraison encore tiède ? Trois causes, trois gestes, et la courbe ne choisit pas entre elles. La nuit D, la climatisation démarre à 6 h un jour fermé. Quelqu’un a peut-être oublié le calendrier. Quelqu’un était peut-être là.`,
        `**Une courbe n’accuse personne.** Un bon outil garde aussi la réponse : « Joint de porte remplacé », avec la date. Six mois plus tard, c’est la note la plus précieuse de l’écran. Si la réparation doit être suivie, elle part dans [la gestion de maintenance](${L.gmao}).`,
      ] },
      { heading: 'Une alerte qui mérite d’être envoyée', body: [
        `Vingt messages dans la nuit, et au troisième soir le téléphone est en silencieux. Une alerte utile contient quatre choses. S’il en manque une, elle ne part pas.`,
      ], list: [
        `**Un seuil.** Plus de 6 kW sur l’air comprimé.`,
        `**Une durée.** Pendant 30 minutes. Un démarrage n’est pas un incident.`,
        `**Une personne.** Celle de garde ce soir, avec un remplacement prévu.`,
        `**Un geste.** « Fermer la vanne générale d’air après avoir vérifié que rien ne travaille. » Pas « anomalie détectée ».`,
      ], after: [
        `Le reste attend. **Un résumé le matin vaut mieux que vingt messages la nuit :** trois lignes, ce qui sort de l’ordinaire, ce qui est revenu seul, ce qu’il faut aller voir.`,
        `Et l’outil doit connaître votre calendrier. Les jours fermés. Les horaires du ramadan, où la soirée travaille et le matin commence plus tard. L’été, où la climatisation a une bonne raison. Les nuits d’inventaire. Sans calendrier, il criera chaque vendredi, et plus personne n’écoutera le jour où il aura raison. Une alerte peut devenir une tâche avec un nom et une date : [la gestion des tâches](${L.taches}).`,
      ] },
      { heading: 'Avons-nous vraiment économisé ?', body: [
        `Vous avez réparé des fuites, changé des horaires. Le mois d’après, le compteur dit 27 000 kWh. Bonne nouvelle ? Impossible à dire. **Il manque une question : combien aurait-il fallu ?**`,
        `Exemple construit. On reprend les mois d’avant les travaux, et l’on regarde ce que chacun a utilisé et ce qu’il a produit. On y voit deux morceaux. Une partie fixe, 14 000 kWh, dépensée même quand on fabrique peu. Et une partie qui suit la production, 1,1 kWh par pièce. Cette règle est la référence. Elle dit ce que l’ancien site aurait utilisé pour l’activité de ce mois. **Déplacez le nombre de pièces. Le compteur, lui, ne bouge pas.**`,
      ], visual: 'niveaux', after: [
        `Avec 14 000 pièces, on attendait 29 400 kWh : le mois est meilleur de 2 400 kWh, soit 8,2 %. Avec 8 000 pièces, on en attendait 22 800 : le mois est moins bon de 4 200 kWh. **Le même compteur, le même 27 000, et le verdict opposé.**`,
        `Avec 12 000 pièces, l’écart est de 200 kWh, soit 0,7 %. C’est plus petit que l’incertitude de la règle elle-même. La réponse honnête est : on ne sait pas encore. Dans cet exemple, nous plaçons cette limite à 2 %. La vôtre se lit dans vos anciens mois, en regardant de combien la règle se trompait déjà.`,
        `Méfiez-vous aussi du « kWh par pièce » tout seul. Il descend dès que l’on fabrique plus, même sans aucun effort, parce que la partie fixe se partage entre plus de pièces.`,
      ] },
      { heading: 'Comparer juillet avec juillet, et encore', body: [
        `« Moins que le mois dernier » ne prouve rien si le mois dernier était août. L’été, la climatisation et le froid travaillent davantage. L’hiver, le chauffage. Il y a mieux que la comparaison naïve.`,
      ], list: [
        `**Choisissez ce qui fait vraiment varier votre consommation :** les pièces, les nuits d’hôtel, les heures d’ouverture, la température dehors. Une ou deux choses, pas dix.`,
        `**Écrivez la règle avant les travaux.** Après, la tentation est trop forte.`,
        `**Notez ce qui a changé par ailleurs :** une machine de plus, un samedi travaillé, un compteur remplacé.`,
        `**Dites l’économie comme une estimation,** avec son incertitude.`,
      ], after: [
        `Ce n’est pas une invention de logiciel. L’organisation EVO, qui publie le protocole IPMVP, le dit clairement : [une économie ne se mesure pas directement, puisqu’elle est une absence de consommation](${L.evo}). On compare avant et après, en corrigeant ce qui a changé. La norme [ISO 50006](${L.iso}) donne des conseils pour établir ces références et ces indicateurs.`,
      ] },
      { heading: 'Du fil à la personne, six passages', body: [
        `Voici la chaîne entière. Quand un chiffre manque, il s’est arrêté à l’un de ces six endroits.`,
      ], preOrdered: [
        `**Le capteur ou le sous-compteur.** Il mesure un départ. Posé par une personne qualifiée.`,
        `**La passerelle.** Un petit boîtier qui interroge les compteurs du site, met l’heure sur chaque valeur, et les garde.`,
        `**Le réseau.** Câble, Wi-Fi, carte SIM, ou radio à longue portée.`,
        `**Le serveur.** Il reçoit, vérifie, range, additionne.`,
        `**L’écran.** Une application consommation électrique sur le téléphone, une page web au bureau.`,
        `**La personne.** Sans elle, les cinq autres travaillent pour rien.`,
      ], after: [
        `Demandez toujours : « Si ce passage tombe, qu’est-ce qui est perdu ? » La bonne réponse, pour le réseau et le serveur, est : rien, c’est seulement en retard. Où placer ce serveur, chez vous, en Algérie ou ailleurs : [les choix d’hébergement](${L.heberger}).`,
      ] },
      { heading: 'Quand le courant coupe, le trou doit se voir', body: [
        `Un système qui mesure l’électricité vit, lui aussi, avec l’électricité. Une coupure est donc le moment qu’il doit le mieux raconter.`,
      ], list: [
        `**La passerelle a sa petite batterie.** De quoi noter l’heure de la coupure, prévenir si le réseau vit encore, et s’éteindre proprement.`,
        `**Les valeurs restent sur place,** puis partent quand le réseau revient, dans l’ordre, sans doublon. C’est la méthode de [la synchronisation hors ligne](${L.horsligne}).`,
        `**Un trou est dessiné comme un trou.** Jamais comme un zéro. Zéro veut dire « mesuré, et rien ne consommait ». Un trou veut dire « nous ne savons pas ». Confondre les deux fabrique de fausses économies.`,
        `**L’index rattrape le total.** Si le compteur compte en continu, la différence entre l’index d’avant et celui d’après donne les kWh du trou. On connaît la quantité, pas l’heure.`,
        `**L’horloge se remet à l’heure** dès que possible, et signale son écart. Une nuit décalée de six heures ressemble à un scandale.`,
      ], after: [
        `Et sur groupe électrogène ? Notez les heures de marche, les litres et les kWh produits, dans une colonne à part. Et la liste des circuits alimentés. Cette liste réserve des surprises : un éclairage de parking sur le groupe, et pas la chambre froide.`,
      ] },
      { heading: 'Commencer avec ce que vous avez déjà', body: [
        `Avant d’acheter, faites le tour. Il y a peut-être déjà des compteurs, des variateurs ou des onduleurs qui savent parler, et que personne n’écoute.`,
      ], list: [
        `**Un compteur avec un port de communication.** Il donne l’index, la puissance, la tension. Il suffit de l’interroger. Notez sa marque et son modèle, et demandez sa notice.`,
        `**Une sortie à impulsions.** Un contact qui se ferme à chaque quantité fixe d’énergie. Simple et solide. Il faut compter chaque impulsion et connaître sa valeur exacte.`,
        `**Une pince de courant.** Elle entoure un câble sans le couper. Utile pour une mesure temporaire ou un tableau plein. Elle se pose par une personne qualifiée, comme le reste.`,
        `**Un compteur électrique connecté neuf,** sur les départs choisis avec le peigne.`,
        `**Une photo avec le téléphone.** Un début honnête, vraiment. Une personne passe à heure fixe et photographie l’index. Le logiciel le lit, la personne confirme.`,
      ], after: [
        `La photo demande un seul garde-fou, et il est facile : la vérification. L’index d’hier était 48 266. Aujourd’hui, on tape 46 826. Sauf compteur remplacé, un index ne descend pas : l’application refuse, et demande de relire. C’était 48 626, deux chiffres échangés. Elle s’étonne aussi d’un saut dix fois plus grand que d’habitude. Dix sites, une photo par jour, et vous avez déjà un suivi.`,
      ] },
      { heading: 'La somme des parts contre le compteur officiel', body: [
        `Vos sous-compteurs sont posés. Croyez-les après les avoir vérifiés, pas avant. Le compteur officiel est votre témoin : lisez-le à l’œil le lundi et le lundi suivant, et comparez avec ce que dit l’écran.`,
      ], list: [
        `**Le total de l’écran s’écarte du compteur officiel.** Fixez l’écart toléré avant de regarder, avec la personne qui a posé les appareils et leurs notices.`,
        `**La somme des parts dépasse nettement le total.** Impossible. Une part est comptée deux fois, ou un départ est mal étiqueté.`,
        `**Un départ montre une puissance négative,** alors que rien ne produit. Un capteur de courant est peut-être monté à l’envers.`,
        `**Un départ montre exactement deux fois trop,** ou deux fois moins. Le rapport du transformateur de courant est peut-être mal réglé. C’est l’erreur classique : tout a l’air normal, sauf la grandeur.`,
      ], after: [
        `Un essai tout simple aide : éteignez un gros appareil connu, à une minute connue, avec l’accord de la production. La marche doit descendre sur le bon départ, à la bonne minute, de la bonne hauteur. **Trois vérifications en un geste.** Toute correction se fait par une personne qualifiée.`,
      ] },
      { heading: 'La facture, saisie une seule fois et bien', body: [
        `La facture reste la vérité comptable. Elle entre dans l’outil une fois : la période, l’index de départ, l’index de fin, les kWh, le montant, et le document joint. Le logiciel ne recalcule pas le tarif. Il compare les kWh.`,
        `Un piège attend ici : la période ne suit pas le mois. Exemple construit. Une facture couvre 28 jours et 14 000 kWh. La suivante, 33 jours et 15 840 kWh. « Ça augmente ! » Divisez par les jours : 500 kWh par jour, puis 480. **La facture a grandi, la consommation a baissé.**`,
      ], list: [
        `**Rangez par jour, pas par « facture de mars ».** L’outil répartit ensuite proprement sur les mois.`,
        `**Marquez les index estimés,** si votre facture en contient. Ils se corrigent plus tard, et le mois suivant paraît étrange.`,
        `**Plusieurs sites, une seule pile :** l’outil dit quelle facture manque, avant de dire laquelle est élevée.`,
        `**Une question sur le montant ?** Le fournisseur y répond. La page des [services publics en ligne](${L.services}) donne l’adresse officielle pour payer une facture Sonelgaz.`,
      ] },
      { heading: 'Ce qu’il faut poser à côté des kWh', body: [
        `Un kWh seul ne dit rien. Placez-le à côté de ce qui l’explique, et il se met à parler.`,
      ], list: [
        `**La production :** pièces, tonnes, fournées. Elle vient de votre logiciel, ou d’une ligne saisie chaque soir.`,
        `**Les horaires réels,** pas ceux de l’affiche. L’équipe du samedi compte.`,
        `**La température dehors,** relevée par un capteur à l’ombre ou un service météo.`,
        `**Les événements :** une panne, un inventaire, une porte changée, un mariage à l’hôtel.`,
        `**Les panneaux solaires, si vous en avez.** Trois nombres à ne pas mélanger : ce qui est produit, ce qui est utilisé sur place, et ce qui est encore acheté. La consommation du site est la somme des deux derniers. Un compteur général qui baisse au soleil ne veut pas dire que l’atelier utilise moins. Aucune promesse de rentabilité ici.`,
      ], after: [
        `**Commencez par une seule de ces lignes.** La production pour une usine, les nuits occupées pour un hôtel, les horaires pour un magasin.`,
      ] },
      { heading: 'Une courbe sait quand le bâtiment est vide', body: [
        `Regardez encore les quatre nuits. On y lit l’heure de la fermeture, celle de l’ouverture, le jour de repos. **Une personne mal intentionnée y lit la même chose.** Ces données paraissent techniques. Elles racontent vos absences.`,
      ], list: [
        `**Qui voit quoi, par site et par rôle.** Le magasin voit le sien. Le siège voit tout. Une personne qui part perd son accès le jour même : [les droits et le journal](${L.roles}).`,
        `**Un réseau à part** pour les compteurs et les passerelles, séparé des machines et des bureaux.`,
        `**Les mots de passe d’usine changés** à la pose. Un par appareil.`,
        `**La passerelle appelle le serveur, jamais l’inverse.** Aucune porte ouverte vers l’intérieur.`,
        `**Lecture seule.** Le logiciel qui lit les compteurs ne doit avoir aucun moyen d’allumer ou d’éteindre une machine. Pas un bouton caché, pas « pour plus tard » : aucun moyen.`,
      ], after: [
        `Vous voulez aussi commander à distance, couper un éclairage, décaler un chauffe-eau ? C’est légitime, et **c’est un autre projet**, avec ses propres règles de sécurité, ses verrous sur place, et des personnes du métier. Ne le glissez pas dans celui-ci.`,
        `Et ces courbes parlent d’équipements. Elles ne servent pas à noter l’équipe de nuit.`,
      ] },
      { heading: 'Ce que l’IA voit dans mille nuits, et ce qu’on ne lui confie pas', body: [
        `Personne ne lit mille courbes de nuit. Une machine le fait volontiers. Voilà sa place.`,
      ], list: [
        `**Trouver la nuit qui ne ressemble pas aux autres,** en tenant compte du jour, de la saison et du calendrier.`,
        `**L’expliquer en une phrase :** « Le froid ne s’est pas arrêté depuis 2 h, cela n’était pas arrivé ce mois-ci. » Avec la courbe à côté, pour vérifier.`,
        `**Prévoir demain** avec le calendrier et la météo, et montrer de combien elle s’est trompée hier.`,
        `**Lire une facture** en photo et remplir les champs. Une personne compare et valide.`,
        `**Répondre à une question** en français, en arabe ou en darija : « Quel magasin a le plus changé depuis l’Aïd ? » Avec les chiffres utilisés sous la réponse.`,
      ], after: [
        `**Ce qu’elle ne fait pas : couper une chambre froide.** Ni rien couper d’autre. Elle n’invente pas non plus une valeur dans un trou, et ne déclare pas une fuite « confirmée ». Elle signale, une personne va voir. Pour écrire ses limites noir sur blanc : [la fiche de poste d’un agent IA](${L.agent}). Ce que Symloop construit en IA est sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'Les mots techniques, avec un conseil pour chacun', body: [
        `Pour la personne de l’informatique à qui l’on vient de dire « il faut brancher les compteurs ».`,
      ], list: [
        `**Index et puissance.** L’index (kWh) ne fait que monter, la puissance (kW) bouge sans cesse. Enregistrez toujours l’index : lui seul permet de retrouver un total après une panne.`,
        `**Modbus.** Un langage ancien et simple des appareils industriels : on demande une case, on reçoit un nombre. Conseil : gardez la table des cases dans un fichier, avec l’unité et l’échelle. C’est là que se cachent les erreurs de facteur dix.`,
        `**M-Bus et impulsions.** Deux autres façons de lire un compteur. Conseil : pour les impulsions, comptez-les au plus près du compteur, sur un appareil qui a une batterie.`,
        `**MQTT.** Un protocole léger pour envoyer des mesures, avec [trois niveaux de qualité de service](${L.mqtt}). Conseil : choisissez « au moins une fois », et rendez le serveur capable de reconnaître un doublon.`,
        `**LoRaWAN.** Un réseau radio à basse consommation et longue portée, conçu pour [des objets sur batterie](${L.lora}). Conseil : bien pour un index de temps en temps, dans un grand site ; pas pour une valeur par seconde.`,
        `**Base de séries temporelles.** Une base faite pour des mesures datées. Conseil : votre base habituelle suffit pour commencer.`,
        `**Moyennes et durée de garde.** Les valeurs par minute quelques mois, puis des valeurs par heure pendant des années. Conseil : gardez aussi le minimum et le maximum de chaque heure, sinon les pointes disparaissent.`,
        `**L’heure en UTC.** On stocke en temps universel, on affiche à l’heure d’Alger. Aucune ambiguïté le jour où un site s’ouvre ailleurs.`,
        `**L’identité de l’appareil.** Chaque compteur a un numéro, un lieu, un départ, une date de pose. Conseil : quand on le remplace, on ferme l’ancien et l’on ouvre le nouveau. On n’efface rien.`,
      ] },
      { heading: 'Vous voulez vendre ce suivi à d’autres', body: [
        `Un logiciel gestion énergie par abonnement : l’idée est bonne, et elle a un piège. On vend des écrans, et le client ne paie longtemps que pour des réponses.`,
      ], list: [
        `**Des clients étanches,** dès la première ligne. Une usine ne doit jamais voir la nuit d’une autre. La méthode : [construire un SaaS](${L.multi}).`,
        `**Une liste courte de compteurs acceptés,** essayés un par un. « Compatible avec tout » se paie en dépannage.`,
        `**Une pose que l’on confie** à des électriciens et électriciennes partenaires, avec une fiche, une photo et un essai avant de partir.`,
        `**Un compteur muet se voit** chez vous avant que le client ne téléphone.`,
        `**Un modèle par métier :** la supérette, l’hôtel, l’atelier. Le client n’achète pas une page blanche.`,
        `**Un résumé que l’on lit sans se connecter.** Trois lignes chaque lundi. S’il manque un lundi, le client doit le remarquer.`,
        `**La sortie :** le client emporte ses mesures dans un fichier lisible.`,
      ], after: [
        `Et pas de pourcentage d’économie dans la publicité. Vous mesurez, le client agit. Montrez plutôt la page « attendu et mesuré » d’un client qui a donné son accord. Elle a plus de force qu’un slogan.`,
      ] },
      { heading: 'Quand il ne faut rien construire', body: [
        `Disons-le franchement, cela évite des regrets.`,
      ], list: [
        `**Un seul site, des besoins simples.** Les produits de gestion d’énergie existants font cela très bien. Prenez-en un.`,
        `**Des compteurs d’un seul fabricant.** Son propre outil sait les lire. Essayez-le d’abord.`,
        `**Aucune mesure encore.** Dix relevés et un tableur suffisent pour commencer. Vraiment.`,
        `**Personne pour lire.** Aucun écran ne remplacera cette personne. Nommez-la, donnez-lui un quart d’heure le lundi.`,
        `**La fuite est déjà connue.** Réparez-la. Vous mesurerez après.`,
      ], after: [
        `**Construisez quand la réponse dépend de vous :** de votre production, de vos vingt magasins et de leurs horaires, de compteurs de plusieurs marques, d’un groupe électrogène à rapprocher du carburant. Ou quand ce suivi est le produit que vous vendez.`,
      ] },
      { heading: 'Prendre, relier ou bâtir', body: [
        `Trois chemins. Celui du milieu est le moins regardé, et il mène loin.`,
      ], list: [
        `**Prendre un produit existant.** À vérifier : l’export complet des mesures, les trous montrés comme des trous, le calendrier avec le vendredi et le ramadan, l’arabe et le français, et le lieu où vivent les données.`,
        `**Relier.** Le produit existant lit les compteurs. Un petit logiciel va y chercher les kWh et les pose à côté de vos pièces, de vos horaires, de vos factures. Vous ne construisez que ce qui n’existe nulle part.`,
        `**Construire.** Quand les règles sont les vôtres : [un logiciel sur mesure](${L.sm}), qui parle à vos compteurs et à votre gestion.`,
      ], after: [
        `Dans les trois cas, gardez l’historique chez vous, dans un format que vous pouvez ouvrir. Un logiciel se remplace. Trois ans de mesures, non.`,
      ] },
      { heading: 'Huit étapes, et une preuve à chaque étape', body: [
        `On passe à la suivante quand la preuve est là. Pas quand la réunion est finie.`,
      ], preOrdered: [
        `**Un départ, une semaine.** Preuve : le total de l’écran, comparé avec un relevé fait à la main au début et à la fin.`,
        `**La coupure.** Preuve : on coupe le réseau une heure, puis l’alimentation de la passerelle. Au retour, les valeurs gardées arrivent, et le trou qui reste est montré comme un trou.`,
        `**Les trois premiers départs.** Preuve : l’écran affiche la part nommée et la part inconnue, et leur somme fait le total.`,
        `**Le calendrier.** Preuve : un vendredi passe sans alerte inutile.`,
        `**Une alerte.** Preuve : on laisse exprès un appareil allumé, et la bonne personne reçoit le bon message, avec le geste à faire.`,
        `**La référence.** Preuve : la règle « attendu » retrouve des mois passés qu’on ne lui a pas montrés, avec un écart écrit.`,
        `**Les autres sites,** un par un. Preuve : chacun est vérifié avec son compteur officiel avant d’entrer dans la comparaison.`,
        `**Un mois d’usage.** Preuve : une liste de questions posées par les courbes, avec le nom de la personne et la réponse trouvée.`,
      ], after: [
        `Si la dernière liste est vide, arrêtez-vous. Ce n’est pas un capteur qui manque.`,
      ] },
      { heading: 'Une page à envoyer à toute société', body: [
        `La même pour chacune. Écrivez-la en marchant dans les lieux, pas au bureau.`,
      ], preOrdered: [
        `**La question à laquelle vous voulez répondre.** Une seule, en une phrase.`,
        `**Les sites :** combien, où, quelle surface, quels horaires, avec le calendrier de l’année.`,
        `**Une photo de chaque tableau, porte fermée,** et la liste de ses départs.`,
        `**Les compteurs qui existent déjà,** avec leurs modèles.`,
        `**Douze factures,** ou celles que vous avez, avec leurs périodes.`,
        `**Vos deux relevés,** du soir et du matin.`,
        `**Ce qui doit rester allumé** la nuit, et pourquoi.`,
        `**Ce qui fait varier la consommation :** pièces, chambres occupées, température.`,
        `**Le réseau de chaque lieu,** et la fréquence des coupures.`,
        `**Le groupe électrogène et le solaire,** s’il y en a, et ce qu’ils alimentent.`,
        `**Qui lira, qui agira, qui posera.** Trois noms.`,
        `**Qui n’a pas le droit de voir** ces courbes.`,
        `**Où les données doivent vivre,** et combien de temps.`,
        `**Ce que vous ne voulez pas :** ici, écrivez « aucune commande à distance ».`,
      ], after: [
        `Pour en faire un document que l’on peut chiffrer et comparer : [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour un logiciel de suivi de consommation électrique en Algérie', body: [
        `Cette page ne classe personne. Et disons-le simplement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un logiciel d’énergie.** Demandez-leur. Voici des listes avec leurs sources, pour savoir à qui écrire.`,
      ], list: [
        `**Un logiciel relié à votre production et à vos factures :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Des compteurs, des automates, une armoire :** les entreprises d’[automatisme et d’informatique industrielle](${L.auto}).`,
        `**Un produit que vous vendrez par abonnement :** le [développement SaaS](${L.saasList}).`,
        `**Une société informatique plus générale :** les [entreprises informatiques, avec les critères publiés](${L.top}).`,
      ], after: [
        `Puis sept questions, les mêmes pour toutes, la nôtre comprise.`,
      ], ordered: [
        `**« Débranchez le réseau une heure. Que montre l’écran demain ? »** Un trou, puis des valeurs qui arrivent. Pas un zéro.`,
        `**« Comment prouvez-vous que votre total est juste ? »** La bonne réponse commence par notre compteur officiel.`,
        `**« Que se passe-t-il si la somme des parts dépasse le total ? »**`,
        `**« Votre logiciel peut-il éteindre une machine ? »** Pour un suivi, la bonne réponse est : non, il ne peut pas.`,
        `**« Qui pose les capteurs, et avec quelle qualification ? »**`,
        `**« Montrez-nous un mois attendu et un mois mesuré. »**`,
        `**« Nous arrêtons. Que reste-t-il chez nous : les mesures, la table des compteurs, le code ? »**`,
      ] },
      { heading: 'Symloop : envoyez-nous deux relevés', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Elle écrit le logiciel. Le matériel est posé par votre électricien ou votre électricienne.**`,
        `Sa façon de travailler tient en quatre points.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la question, les départs, les vérifications, les droits, et ce qui se passe pendant une coupure.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui lira l’écran.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur les mesures par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}). Deux choses suffisent : l’index du soir et celui du matin, et la liste de ce qui devait rester allumé. Et si dix relevés dans un tableur répondent à votre question, gardez le tableur.`,
      ] },
      { heading: 'Les questions que l’on pose devant le compteur', faq: [
        { q: 'Comment calculer la consommation électrique d’un appareil à la maison ?', a: `Multipliez la puissance en watts par les heures d’utilisation, puis divisez par 1 000. Un radiateur de 1 500 W allumé 4 heures : 6 kWh. Pour un appareil qui s’arrête et repart seul, comme un réfrigérateur, branchez un petit wattmètre pendant une journée. Pour la maison entière, lisez le compteur le soir et le matin et soustrayez. Aucun logiciel n’est nécessaire.` },
        { q: 'Qu’est-ce qu’un sous-compteur électrique ?', a: `Un compteur qui vous appartient, posé sur un seul départ de votre tableau : le froid, l’air comprimé, un étage. Il est placé après le compteur du fournisseur et ne sert pas à la facture. Il sert à savoir quelle part du total va où. Il doit être choisi et posé par une personne qualifiée.` },
        { q: 'Peut-on suivre la consommation sans toucher au tableau électrique ?', a: `Oui, pour commencer. Lisez l’index du compteur officiel à la fermeture et à l’ouverture, ou photographiez-le chaque jour à la même heure : vous aurez le total, le jour, la nuit. Un wattmètre sur prise mesure un petit appareil. Pour séparer les départs, il faut des capteurs dans le tableau, et c’est le travail d’une personne qualifiée, installation coupée.` },
        { q: 'Quels départs mesurer en premier ?', a: `Les plus gros, et ceux qui tournent quand personne n’est là. Dans notre exemple construit, trois sous-compteurs sur six départs, le froid, l’air comprimé et la climatisation, nomment 74 % du total. Vos parts seront autres : une mesure temporaire d’une semaine par une personne qualifiée les donne. Ce qui n’est pas mesuré se calcule par soustraction et s’affiche comme « sans nom ».` },
        { q: 'À quelle fréquence faut-il mesurer ? Faut-il du temps réel ?', a: `Cela dépend de la question. Une valeur par jour suffit pour suivre un magasin. Une par heure montre les nuits. Une toutes les 10 minutes est un bon départ pour un atelier. Une par minute sert à étudier un compresseur. Le total des kWh est le même partout : seule change la finesse de ce que l’on voit.` },
        { q: 'Que devient le suivi pendant une coupure de courant ou d’internet ?', a: `La passerelle garde les valeurs et les envoie plus tard. Une petite batterie lui permet de noter l’heure de la coupure. Ce qui n’a pas été mesuré doit apparaître comme un trou, jamais comme un zéro. Si le compteur a un index, la différence avant et après redonne la quantité totale. Faites cet essai avant d’accepter un système.` },
        { q: 'Comment suivre et comparer plusieurs magasins ou agences ?', a: `Lisez tous les compteurs de la même façon, puis comparez chaque lieu à son propre passé. Entre eux, divisez par la surface et par les heures d’ouverture, et regroupez les métiers semblables : un magasin avec un four à pain ne se compare pas à une boutique de vêtements. Commencez par saisir les factures avec leurs vraies périodes, en kWh par jour.` },
        { q: 'Comment savoir si nos travaux ont vraiment fait baisser la consommation ?', a: `Comparez avec ce que l’on aurait dû utiliser pour la même activité, pas avec le mois dernier. Construisez une règle avec les mois d’avant : une partie fixe, plus une partie qui suit la production ou la température. Dans notre exemple, le même compteur de 27 000 kWh est meilleur que prévu avec 14 000 pièces, et moins bon avec 8 000. Si l’écart est plus petit que l’incertitude, dites-le.` },
        { q: 'Peut-on suivre aussi un groupe électrogène et des panneaux solaires ?', a: `Oui, dans des colonnes séparées. Pour le groupe : les heures de marche, les litres, les kWh, et les circuits alimentés. Pour le solaire : ce qui est produit, ce qui est utilisé sur place, ce qui est encore acheté. Mélangés, ces nombres font croire à des baisses qui n’existent pas. Les conditions de raccordement et de contrat se demandent au fournisseur.` },
        { q: 'Le logiciel peut-il expliquer le tarif ou contester une facture d’électricité ?', a: `Non, et méfiez-vous de celui qui le promet. Il peut montrer que les kWh de la facture et vos relevés s’accordent, ou non, et sortir les dates et les index. Le tarif, le contrat, les pénalités et les réclamations se traitent avec le fournisseur, Sonelgaz-Distribution, ou l’administration compétente. Le compteur officiel fait foi pour la facture.` },
        { q: 'À quoi sert l’IA dans la surveillance de la consommation électrique ?', a: `À repérer une nuit inhabituelle parmi des centaines, à l’expliquer en une phrase, à prévoir demain avec le calendrier et la météo, à lire une facture et remplir les champs pour qu’une personne vérifie. Elle ne doit rien éteindre, surtout pas une chambre froide, ni inventer une valeur manquante, ni affirmer une panne. Elle signale, une personne va voir.` },
        { q: 'De quoi dépend le budget d’un logiciel de suivi de consommation électrique ?', a: `Du nombre de types de compteurs à lire, plus que de leur nombre. Puis du nombre de sites, du travail pendant les coupures, des liens avec la production et les factures, des droits d’accès, des alertes, des langues. Le matériel et sa pose sont à part. Personne ne peut le dire sérieusement sans un périmètre écrit. Demandez-le, avec un départ et une semaine comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'Un total se constate. Une part se surveille.' },
      { after: 11, text: 'Une courbe pose une question. Une personne va chercher la réponse.' },
      { after: 16, text: 'Un trou est dessiné comme un trou, jamais comme un zéro.' },
    ],
    cta: { eyebrow: 'Votre atelier, votre froid, vos magasins', title: 'Qu’est-ce qui tourne chez vous, à trois heures du matin ?', body: 'Lisez le compteur ce soir en partant, puis demain avant de démarrer. Envoyez-nous les deux index et la liste de ce qui devait rester allumé. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.iot, kind: 'Objets connectés', name: 'Choisir un intégrateur IoT' },
      { href: L.froid, kind: 'Froid', name: 'La chaîne du froid et la preuve de livraison' },
      { href: L.gmao, kind: 'Maintenance', name: 'La gestion de maintenance industrielle' },
      { href: L.tableau, kind: 'Chiffres', name: 'Le tableau de bord en temps réel' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Travailler quand le réseau tombe' },
      { href: L.multi, kind: 'SaaS', name: 'Séparer les clients d’un même logiciel' },
    ] },
  },
  en: {
    kind: 'Workshops, cold rooms, shops, hotels, offices · Algeria · 2027',
    title: 'Electricity consumption tracking in Algeria (2027): energy monitoring software for factories, cold rooms, hotels, offices and shops',
    dek: 'The bill gives one single number for thirty days. It belongs to the cold room, the compressor, the air conditioning and the computer someone forgot. Nobody can be careful with a number that belongs to everybody. Here is how to share it out, the way water is shared out, and then how to check that you really saved.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Electricity consumption tracking', 'Energy monitoring software', 'Energy management software', 'Electricity monitoring for companies', 'Electricity consumption app', 'Connected electricity meter', 'Sub-metering', 'Company electricity bill', 'Real-time monitoring', 'Energy in companies in Algeria'],
    intro: [
      `**Electricity consumption tracking answers a question the bill leaves open: who used what, at what time, and was it necessary?** Good software shares a total out into parts. Each part gets a name, and each name a person.`,
      `You run a factory or a workshop, in plastics, in food, with compressed air. Or you have cold rooms, a small supermarket, a bakery. Or a hotel, a clinic, a school, an office building. Or several shops, and a pile of bills that nobody compares. Or a site that switches to a generator during power cuts. Or you want to sell this monitoring to other companies, by subscription. This page is for you.`,
      `**One clarification, once.** Tariffs, the contract, reactive power, subsidies, audit obligations: the answer comes from your bill, your supplier (Sonelgaz-Distribution) or the competent administration. This page summarises none of it, gives no price for a kWh and promises no percentage of savings. To go from kWh to money, take the price written on your own bill. The workshop, the circuits, the nights and the pieces made that follow are constructed examples. The pages cited were read in December 2026.`,
    ],
    sections: [
      { heading: 'One single number for thirty days', body: [
        `The person in charge opens the company’s electricity bill. The scene is invented, and you know it. There is a number, only one, for the whole month. It is larger than the last one.`,
        `Inside that number there is the cold room. And the compressor. And the air conditioning, the lighting, the oven. And a computer left on behind a locked door. The person looks up and says: “We must be careful.” Everybody agrees. The next month, nothing has changed.`,
      ], after: [
        `Nobody lied, nobody refused. **Nobody can be careful with a number that belongs to everybody.** Say this instead: “Last night, the empty workshop used 56 kWh. What was running?” That sentence, somebody can stand up and answer.`,
        `Two ideas carry the whole page. **Divide before you save:** a total is noticed, a share is managed. **And a curve asks a question, a person goes to find the answer.** No software has ever closed the door of a cold room.`,
      ] },
      { heading: 'At home, or for one appliance: three sentences are enough', body: [
        `Power in watts, multiplied by the hours of use, divided by 1,000: that gives kWh. A heater of 1,500 W that is on for 4 hours uses 1,500 × 4 ÷ 1,000 = 6 kWh. A simple plug-in meter between the socket and the appliance, or your official meter read on Sunday evening and Monday morning, is enough: no software is needed.`,
      ], after: [
        `A refrigerator, an air conditioner, a water heater stop and start on their own. For them, the power on the label multiplied by 24 hours gives a number that is too large. Leave the plug-in meter in place for a whole day, and it will count the pauses for you. The rest of this page is for places where several people share one meter.`,
      ] },
      { heading: 'An electrical panel is not opened to have a look', body: [
        `Before anything else, safety. **Opening a panel and placing a sensor in it is work for a qualified electrician, with the installation switched off and made safe.** Not for the IT team, nor for the handiest person in the workshop. The INRS, the French institute for prevention, asks that [work be done with the power off wherever possible](${L.inrs}) and that the people who do it be trained. So this page gives no wiring instruction at all.`,
      ], list: [
        `**The supplier’s official meter is never touched.** It is read, and that is all. Its figures are the ones that count for the bill.`,
        `**Your own measurements are there to decide,** not to dispute. For a claim, contact the supplier.`,
        `**The installation is planned with production.** Switching off a panel stops machines: the date is chosen together.`,
      ] },
      { heading: 'What flows while the workshop sleeps', body: [
        `A workshop opens 10 hours a day, 6 days a week, 52 weeks. Constructed example, count with us: 10 × 6 × 52 = 3,120 opening hours. A year has 8,760. That leaves 5,640 hours when the door is closed. **The workshop that “works a lot” is empty almost two hours out of three.**`,
        `While open, it draws 20 kW on average. And at night, on Fridays, on holidays? Something always remains: a compressor under pressure, screens, a fan, a charger. **Choose what stays on, and watch the jar fill up.**`,
      ], visual: 'nuit', after: [
        `With 4 kW, a fifth of the daytime power, the jar takes in 22,560 kWh in a year. That is 26.6% of the whole year. With 1 kW, 8.3%. With 8 kW, 42%. The trickle looks thin, but it runs for a long time.`,
        `Not everything should be switched off. A cold room, an alarm, a server, a safety pump must keep running. The right question is not “why is there something?”, but “**can we name everything that remains?**”`,
      ] },
      { heading: 'Two readings, one evening and one morning', body: [
        `Here is the first figure to have. It needs no equipment. You read, you open nothing, you touch nothing.`,
      ], preOrdered: [
        `**At closing time,** when the last person leaves, write down the reading on the official meter. A photo with the time is enough.`,
        `**Write down what is left on deliberately.** Three lines, from memory.`,
        `**At opening time, before starting any machine,** read it again.`,
        `**Subtract.** Constructed example: 48,210 in the evening, 48,266 in the morning, so 56 kWh. If your bill shows a multiplier for the reading, apply it.`,
        `**Divide by the hours.** 14 hours closed: 56 ÷ 14 = 4 kW on average.`,
        `**Do it again on a day off,** then on another evening. Three measurements are worth more than an impression.`,
      ], after: [
        `Compare this number with your little list. If the list explains 1 kW and the meter shows 4, you are holding a question of 3 kW. Walk around one evening, with the person who knows the place, and listen. **That walk is worth more than the first month of any software.**`,
      ] },
      { heading: 'Divide the water before you save it', body: [
        `In the ksour of Touat and Tidikelt, in the Algerian Sahara, the water of the foggaras arrives through channels and is divided in a distribution comb. The structure is called a kasria, also written kesria, in [an Algerian university study](${L.kasria}). Water measurers calculate each person’s share, repair the combs and lead the water. [UNESCO inscribed their knowledge in 2018](${L.unesco}) on the list of intangible cultural heritage in need of urgent safeguarding.`,
        `We borrow only an image from this knowledge, with respect. It is a true one: **people know what each garden receives because the water was divided first.** Nobody asks the gardens to “be careful with water” in general.`,
        `For electricity, the comb already exists. It is your panel, with its circuits: one for the cold, one for the air, one for the lighting. What it lacks is the measuring. A sub-meter is a small meter of your own, placed on one circuit, behind the supplier’s meter. Sub-metering is not there to bill. It is there to name.`,
      ], list: [
        `**A share has a name that everybody understands.** “Cold rooms”, not “Circuit Q7”.`,
        `**A share has a person.** The one who can act, not the one with the largest office.`,
        `**A share has a reason.** How much it should use, and why.`,
      ] },
      { heading: 'Three sub-meters, and 74% of the water has a name', body: [
        `Do you have to measure everywhere? Take one site, six circuits, a constructed example. Cold rooms 34% of the total, compressed air 22, air conditioning 18, ovens 12, lighting 8, offices and IT 6. The main meter is always followed. **Place sub-meters, and look at what is left without a name.**`,
      ], visual: 'peigne', after: [
        `Three sub-meters, on the cold, the air and the air conditioning, already name 74%. With the ovens, 86. With the lighting, 94. And the sixth one, on the offices, would add 6. There is no need for it: if you know the total and the other five, subtraction gives it.`,
        `**The remainder is a figure too.** The total minus everything that is measured: the unknown share. Display it in large type. An unknown share that grows from one month to the next says that a machine has been plugged in somewhere.`,
        `Your shares will be different, and intuition is easily wrong. Ask a qualified person for a temporary measurement of one week, circuit by circuit, then choose the permanent positions. One week, a table of six lines, and you know where to place the first three.`,
      ] },
      { heading: 'Five places, five first questions', body: [
        `The same energy monitoring software, and five trades. For each one: who reads, which question, which circuit to measure first.`,
      ], preOrdered: [
        `**The workshop with compressed air.** Maintenance reads. Question: what does the compressor do when no machine is working? First circuit: the compressor. For machine stops and the pilot line, see [choosing an IoT integrator](${L.iot}).`,
        `**The cold rooms and the food shop.** The person who opens in the morning reads. Question: did the cooling unit rest last night? First circuit: the cold. Temperatures and proof of delivery have their own page: [the cold chain](${L.froid}).`,
        `**The hotel, the clinic, the school, the offices.** The technical team reads. Question: does the air conditioning follow the people or the habit? First circuit: the air conditioning, then hot water. A clinic of course keeps running everything that care depends on.`,
        `**Several shops or branches.** Operations management reads. Question: which one changed, and why? First measurement: the main meter of each one, all read in the same way.`,
        `**The site with a generator.** The person who orders the fuel reads. Questions: how many hours, how many litres, and which circuits does the generator really feed? First circuit: the output of the generator.`,
      ], after: [
        `In all five cases, the same rule: **a screen that nobody has to read will be read by nobody.** Write down the name of the person before you choose the sensor.`,
      ] },
      { heading: 'Comparing your shops without humiliating one of them', body: [
        `Two shops, one month, a constructed example. The first uses 9,000 kWh, the second 6,000. Is the second one better? Let us look more closely.`,
      ], list: [
        `**Per square metre:** the first has 300 m², so 30 kWh per m². The second has 120 m², so 50. The verdict turns round.`,
        `**Per opening hour:** the first opens 300 hours, so 30 kWh an hour. The second opens 200 hours, so 30 as well. A draw.`,
        `**By trade:** the second has a bread oven and a refrigerated display. The first sells clothes.`,
      ], after: [
        `Three divisions, three answers, and none of them is wrong. **Do not publish a ranking. Compare each place with itself, then with the places that resemble it.** The useful tool says: “The Blida shop uses more at night than last month, here is the hour at which it starts.” Not: “Blida is last.”`,
        `And if you choose a few indicators for management, keep a single definition for each figure, as in [the real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'One measurement a day or one a minute?', body: [
        `“We want real-time monitoring.” Very well, to answer which question? Take a day built minute by minute. A base of 4 kW. An oven of 24 kW that heats for 20 minutes, three times. A compressor of 11 kW that runs for 6 minutes, once in each opening hour. **Change the grating, and see what shows through it.**`,
      ], visual: 'grilles', after: [
        `One value a day shows 5.5 kW at most. One an hour, 13.1. One every 10 minutes, 34.6. One a minute, 39: the oven and the compressor together, for 6 minutes. The same water went by four times, and the total did not move: 131 kWh.`,
        `**Measure as finely as the question demands, and no more.**`,
      ] },
      { heading: 'Which step answers which question', body: [
        `A small table to keep at hand on the day somebody offers you “one measurement a second, everywhere”.`,
      ], list: [
        `**One value a day:** is the month’s total moving as planned? Has this shop changed?`,
        `**One value an hour:** what happens at night, on Friday, at opening time?`,
        `**One value every 10 minutes:** which equipment weighs, and when? It is a good starting point for a workshop.`,
        `**One value a minute:** does the compressor restart too soon? Do two large machines start together?`,
        `**One value a second:** for a short trial, on one machine, with a person watching.`,
      ], after: [
        `One value a minute is 1,440 a day and 525,600 a year, for a single circuit. One a second is 86,400 a day. Storing it all is easy. Finding somebody to look at it is much less so.`,
      ] },
      { heading: 'A night curve asks a question', body: [
        `The same site, four nights, from 20:00 to 8:00. Constructed example. The base is 3 kW in all four cases. Everything else is different. **Choose a night, and resist the urge to conclude.**`,
      ], visual: 'veille', after: [
        `Night B has 24 starts, one every 30 minutes, for 60 kWh instead of 36. No machine is working, and yet the air is going somewhere. A leak? Possibly. A drain, a valve left open? Also possible. The US Department of Energy describes two ways to search: [an ultrasonic detector, which hears the hissing, or soapy water applied with a brush](${L.fuites}), which is slower. A person goes round, and finds it or does not.`,
        `On night C, the cooling unit no longer stops from 2:00 on: 495 minutes of running. A door not quite closed, ice on the evaporator, a delivery still warm? Three causes, three actions, and the curve does not choose between them. On night D, the air conditioning starts at 6:00 on a closed day. Perhaps somebody forgot the calendar. Perhaps somebody was there.`,
        `**A curve accuses nobody.** A good tool also keeps the answer: “Door seal replaced”, with the date. Six months later, it is the most precious note on the screen. If the repair has to be followed up, it goes to [maintenance management](${L.gmao}).`,
      ] },
      { heading: 'An alert that is worth sending', body: [
        `Twenty messages in one night, and by the third evening the phone is on silent. A useful alert contains four things. If one is missing, it does not leave.`,
      ], list: [
        `**A threshold.** More than 6 kW on the compressed air.`,
        `**A duration.** For 30 minutes. A start is not an incident.`,
        `**A person.** The one on duty tonight, with a replacement planned.`,
        `**An action.** “Close the main air valve after checking that nothing is working.” Not “anomaly detected”.`,
      ], after: [
        `The rest can wait. **One summary in the morning is worth more than twenty messages at night:** three lines, what is out of the ordinary, what came back on its own, what has to be looked at.`,
        `And the tool must know your calendar. Closed days. Ramadan hours, when the evening works and the morning begins later. Summer, when the air conditioning has a good reason. Stocktaking nights. Without a calendar, it will shout every Friday, and nobody will be listening on the day it is right. An alert can become a task with a name and a date: [task management](${L.taches}).`,
      ] },
      { heading: 'Did we really save?', body: [
        `You repaired leaks and changed schedules. The month after, the meter says 27,000 kWh. Good news? Impossible to say. **One question is missing: how much should it have taken?**`,
        `Constructed example. Go back to the months before the work, and look at what each one used and what it produced. Two pieces appear. A fixed part, 14,000 kWh, spent even when little is made. And a part that follows production, 1.1 kWh per piece. This rule is the baseline. It says what the old site would have used for this month’s activity. **Move the number of pieces. The meter does not move.**`,
      ], visual: 'niveaux', after: [
        `With 14,000 pieces, 29,400 kWh were expected: the month is better by 2,400 kWh, or 8.2%. With 8,000 pieces, 22,800 were expected: the month is worse by 4,200 kWh. **The same meter, the same 27,000, and the opposite verdict.**`,
        `With 12,000 pieces, the gap is 200 kWh, or 0.7%. That is smaller than the uncertainty of the rule itself. The honest answer is: we do not know yet. In this example, we place that limit at 2%. Yours can be read in your old months, by looking at how far off the rule already was.`,
        `Beware too of “kWh per piece” on its own. It goes down as soon as you make more, without any effort at all, because the fixed part is shared among more pieces.`,
      ] },
      { heading: 'Compare July with July, and even then', body: [
        `“Less than last month” proves nothing if last month was August. In summer, air conditioning and cooling work harder. In winter, heating does. There is something better than the naive comparison.`,
      ], list: [
        `**Choose what really makes your consumption vary:** pieces, hotel nights, opening hours, the temperature outside. One or two things, not ten.`,
        `**Write the rule before the work starts.** Afterwards, the temptation is too strong.`,
        `**Note what else has changed:** one more machine, a Saturday worked, a meter replaced.`,
        `**State the saving as an estimate,** with its uncertainty.`,
      ], after: [
        `This is not an invention of software people. The organisation EVO, which publishes the IPMVP protocol, says it clearly: [a saving cannot be measured directly, since it is an absence of consumption](${L.evo}). Before and after are compared, with adjustments for what has changed. The standard [ISO 50006](${L.iso}) gives guidance on establishing these baselines and indicators.`,
      ] },
      { heading: 'From the wire to the person, six stages', body: [
        `Here is the whole chain. When a figure is missing, it stopped at one of these six places.`,
      ], preOrdered: [
        `**The sensor or the sub-meter.** It measures one circuit. Placed by a qualified person.`,
        `**The gateway.** A small box that queries the meters on the site, puts the time on each value, and keeps them.`,
        `**The network.** Cable, Wi-Fi, SIM card, or long-range radio.`,
        `**The server.** It receives, checks, files, adds up.`,
        `**The screen.** An electricity consumption app on the phone, a web page in the office.`,
        `**The person.** Without them, the other five work for nothing.`,
      ], after: [
        `Always ask: “If this stage fails, what is lost?” The right answer, for the network and the server, is: nothing, it is only late. Where to put that server, on your premises, in Algeria or elsewhere: [the hosting choices](${L.heberger}).`,
      ] },
      { heading: 'When the power fails, the gap must show', body: [
        `A system that measures electricity lives on electricity too. A power cut is therefore the moment it must report best.`,
      ], list: [
        `**The gateway has its own small battery.** Enough to note the time of the cut, to send word if the network is still alive, and to shut down cleanly.`,
        `**The values stay on the device,** then leave when the network returns, in order, with no duplicates. That is the method of [offline synchronisation](${L.horsligne}).`,
        `**A gap is drawn as a gap.** Never as a zero. Zero means “measured, and nothing was drawing power”. A gap means “we do not know”. Confusing the two produces savings that never happened.`,
        `**The meter reading recovers the total.** If the meter counts continuously, the difference between the reading before and the one after gives the kWh of the gap. You know the quantity, not the hour.`,
        `**The clock corrects itself** as soon as it can, and reports how far off it was. A night shifted by six hours looks like a scandal.`,
      ], after: [
        `And on a generator? Record the running hours, the litres and the kWh produced, in a separate column. And the list of circuits it feeds. That list holds surprises: the car park lighting is on the generator, and the cold room is not.`,
      ] },
      { heading: 'Start with what you already have', body: [
        `Before buying, take a look round. There may already be meters, drives or inverters that know how to talk, and that nobody listens to.`,
      ], list: [
        `**A meter with a communication port.** It gives the energy counted, the power, the voltage. It only has to be queried. Note its make and model, and ask for its manual.`,
        `**A pulse output.** A contact that closes each time a fixed amount of energy has gone by. Simple and solid. Every pulse has to be counted, and its exact value known.`,
        `**A current clamp.** It goes round a cable without cutting it. Useful for a temporary measurement or a full panel. It is placed by a qualified person, like the rest.`,
        `**A new connected electricity meter,** on the circuits chosen with the comb.`,
        `**A photo taken with the phone.** An honest beginning, truly. A person comes by at a fixed time and photographs the meter. The software reads it, the person confirms.`,
      ], after: [
        `The photo needs only one safeguard, and it is an easy one: checking. Yesterday’s reading was 48,266. Today somebody types 46,826. Unless the meter has been replaced, a reading does not go down: the application refuses, and asks for another look. It was 48,626, two digits swapped. It also questions a jump ten times larger than usual. Ten sites, one photo a day, and you already have monitoring.`,
      ] },
      { heading: 'The sum of the shares against the official meter', body: [
        `Your sub-meters are in place. Believe them after checking them, not before. The official meter is your witness: read it by eye on Monday and on the following Monday, and compare with what the screen says.`,
      ], list: [
        `**The total on screen drifts from the official meter.** Set the tolerated gap before looking, with the person who placed the devices and with their manuals.`,
        `**The sum of the shares clearly exceeds the total.** Impossible. A share is counted twice, or a circuit carries the wrong label.`,
        `**A circuit shows negative power,** while nothing is producing. A current sensor may be mounted the wrong way round.`,
        `**A circuit shows exactly twice too much,** or half. The ratio of the current transformer may be set wrongly. It is the classic error: everything looks normal, except the size.`,
      ], after: [
        `A very simple test helps: switch off one large, known machine, at a known minute, with the agreement of production. The step must go down on the right circuit, at the right minute, by the right height. **Three checks in one action.** Any correction is made by a qualified person.`,
      ] },
      { heading: 'The bill, entered once and entered well', body: [
        `The bill remains the accounting truth. It goes into the tool once: the period, the opening reading, the closing reading, the kWh, the amount, and the document attached. The software does not recalculate the tariff. It compares the kWh.`,
        `A trap is waiting here: the period does not follow the month. Constructed example. One bill covers 28 days and 14,000 kWh. The next, 33 days and 15,840 kWh. “It is going up!” Divide by the days: 500 kWh a day, then 480. **The bill grew, the consumption went down.**`,
      ], list: [
        `**File by day, not by “the March bill”.** The tool then spreads it properly over the months.`,
        `**Mark estimated readings,** if your bill has any. They are corrected later, and the following month looks strange.`,
        `**Several sites, one single pile:** the tool says which bill is missing before it says which one is high.`,
        `**A question about the amount?** The supplier answers it. The page on [online public services](${L.services}) gives the official address for paying a Sonelgaz bill.`,
      ] },
      { heading: 'What to place beside the kWh', body: [
        `A kWh alone says nothing. Place it beside what explains it, and it begins to speak.`,
      ], list: [
        `**Production:** pieces, tonnes, batches. It comes from your software, or from one line entered every evening.`,
        `**The real opening hours,** not those on the door. The Saturday team counts.`,
        `**The temperature outside,** taken by a sensor in the shade or from a weather service.`,
        `**Events:** a breakdown, a stocktake, a door replaced, a wedding at the hotel.`,
        `**Solar panels, if you have them.** Three numbers not to be mixed: what is produced, what is used on site, and what is still bought. The site’s consumption is the sum of the last two. A main meter that goes down in the sun does not mean that the workshop uses less. No promise of return here.`,
      ], after: [
        `**Start with just one of these lines.** Production for a factory, nights occupied for a hotel, opening hours for a shop.`,
      ] },
      { heading: 'A curve knows when the building is empty', body: [
        `Look at the four nights again. You can read in them the closing time, the opening time, the day off. **A person with bad intentions reads the same thing.** This data looks technical. It tells the story of your absences.`,
      ], list: [
        `**Who sees what, by site and by role.** The shop sees its own. Head office sees everything. A person who leaves loses access the same day: [rights and the journal](${L.roles}).`,
        `**A separate network** for the meters and the gateways, away from the machines and the offices.`,
        `**Factory passwords changed** on the day of installation. One per device.`,
        `**The gateway calls the server, never the reverse.** No door open to the inside.`,
        `**Read only.** The software that reads the meters must have no means of switching a machine on or off. Not a hidden button, not “for later”: no means at all.`,
      ], after: [
        `Do you also want to control from a distance, switch off lighting, shift a water heater? That is legitimate, and **it is another project**, with its own safety rules, its interlocks on site, and people of the trade. Do not slip it into this one.`,
        `And these curves speak about equipment. They are not there to grade the night team.`,
      ] },
      { heading: 'What AI sees in a thousand nights, and what is not entrusted to it', body: [
        `Nobody reads a thousand night curves. A machine does it willingly. That is its place.`,
      ], list: [
        `**Find the night that does not resemble the others,** taking account of the day, the season and the calendar.`,
        `**Explain it in one sentence:** “The cooling has not stopped since 2:00, this had not happened this month.” With the curve beside it, to check.`,
        `**Forecast tomorrow** from the calendar and the weather, and show how far off it was yesterday.`,
        `**Read a bill** from a photo and fill in the fields. A person compares and approves.`,
        `**Answer a question** in French, in Arabic or in Darija: “Which shop has changed most since Eid?” With the figures used shown under the answer.`,
      ], after: [
        `**What it does not do: switch off a cold room.** Nor switch off anything else. It does not invent a value in a gap either, and does not declare a leak “confirmed”. It points, a person goes to look. To write its limits in black and white: [the job description of an AI agent](${L.agent}). What Symloop builds in AI is on [the AI page](${L.ai}).`,
      ] },
      { heading: 'The technical words, with a piece of advice for each', body: [
        `For the person in IT who has just been told “the meters have to be connected”.`,
      ], list: [
        `**Reading and power.** The meter reading (kWh, also called the index) only goes up, the power (kW) moves all the time. Always record the reading: it alone lets you recover a total after a failure.`,
        `**Modbus.** An old and simple language of industrial devices: you ask for a box, you get a number. Advice: keep the table of boxes in a file, with the unit and the scale. That is where errors of a factor of ten hide.`,
        `**M-Bus and pulses.** Two other ways to read a meter. Advice: for pulses, count them as close to the meter as possible, on a device that has a battery.`,
        `**MQTT.** A light protocol for sending measurements, with [three levels of delivery guarantee](${L.mqtt}). Advice: choose “at least once”, and make the server able to recognise a duplicate.`,
        `**LoRaWAN.** A low-power, long-range radio network, designed for [battery-operated things](${L.lora}). Advice: good for a reading from time to time on a large site; not for one value a second.`,
        `**Time series database.** A database made for dated measurements. Advice: your usual database is enough to begin with.`,
        `**Averages and retention.** Minute values for a few months, then hourly values for years. Advice: also keep the minimum and the maximum of each hour, or the peaks disappear.`,
        `**Time in UTC.** Store in universal time, display in Algiers time. No ambiguity on the day a site opens elsewhere.`,
        `**The identity of the device.** Each meter has a number, a place, a circuit, a date of installation. Advice: when it is replaced, close the old one and open the new one. Nothing is erased.`,
      ] },
      { heading: 'You want to sell this monitoring to others', body: [
        `Energy management software by subscription: the idea is good, and it has a trap. You sell screens, and the customer goes on paying only for answers.`,
      ], list: [
        `**Watertight customers,** from the very first line. A factory must never see another one’s night. The method: [building a SaaS](${L.multi}).`,
        `**A short list of accepted meters,** tried one by one. “Compatible with everything” is paid for in support calls.`,
        `**An installation entrusted** to partner electricians, with a sheet, a photo and a test before leaving.`,
        `**A silent meter shows up** on your side before the customer phones.`,
        `**A template for each trade:** the small supermarket, the hotel, the workshop. The customer does not buy a blank page.`,
        `**A summary read without logging in.** Three lines every Monday. If one Monday it is missing, the customer should notice.`,
        `**The way out:** the customer takes their measurements away in a readable file.`,
      ], after: [
        `And no percentage of savings in the advertising. You measure, the customer acts. Show instead the “expected and measured” page of a customer who has agreed to it. It is stronger than a slogan.`,
      ] },
      { heading: 'When nothing should be built', body: [
        `Let us say it frankly, it avoids regrets.`,
      ], list: [
        `**One single site, simple needs.** Existing energy management products do this very well. Take one.`,
        `**Meters from a single manufacturer.** Its own tool knows how to read them. Try it first.`,
        `**No measurement yet.** Ten readings and a spreadsheet are enough to start. Truly.`,
        `**Nobody to read.** No screen will replace that person. Name them, give them a quarter of an hour on Monday.`,
        `**The leak is already known.** Repair it. Measure afterwards.`,
      ], after: [
        `**Build when the answer depends on you:** on your production, on your twenty shops and their hours, on meters of several makes, on a generator to be matched with its fuel. Or when this monitoring is the product you sell.`,
      ] },
      { heading: 'Take, connect or build', body: [
        `Three paths. The middle one is the least looked at, and it goes a long way.`,
      ], list: [
        `**Take an existing product.** To check: the full export of the measurements, gaps shown as gaps, a calendar with Friday and Ramadan, Arabic and French, and the place where the data lives.`,
        `**Connect.** The existing product reads the meters. A small piece of software fetches the kWh from it and places them beside your pieces, your hours, your bills. You build only what exists nowhere else.`,
        `**Build.** When the rules are your own: [custom software](${L.sm}) that talks to your meters and to your management system.`,
      ], after: [
        `In all three cases, keep the history with you, in a format you can open. Software can be replaced. Three years of measurements cannot.`,
      ] },
      { heading: 'Eight steps, and a proof at each step', body: [
        `You move on to the next one when the proof is there. Not when the meeting is over.`,
      ], preOrdered: [
        `**One circuit, one week.** Proof: the total on screen, compared with a reading taken by hand at the start and at the end.`,
        `**The cut.** Proof: cut the network for an hour, then the gateway’s power supply. When they return, the values kept arrive, and the gap that remains is shown as a gap.`,
        `**The first three circuits.** Proof: the screen shows the named share and the unknown share, and their sum makes the total.`,
        `**The calendar.** Proof: a Friday goes by without a useless alert.`,
        `**One alert.** Proof: leave a machine on deliberately, and the right person receives the right message, with the action to take.`,
        `**The baseline.** Proof: the “expected” rule finds past months it was not shown, with the gap written down.`,
        `**The other sites,** one by one. Proof: each is checked against its official meter before entering the comparison.`,
        `**A month of use.** Proof: a list of questions asked by the curves, with the name of the person and the answer found.`,
      ], after: [
        `If that last list is empty, stop. It is not a sensor that is missing.`,
      ] },
      { heading: 'One page to send to any company', body: [
        `The same one for each. Write it while walking round the premises, not at a desk.`,
      ], preOrdered: [
        `**The question you want answered.** Only one, in one sentence.`,
        `**The sites:** how many, where, what surface, what hours, with the calendar of the year.`,
        `**A photo of each panel, door closed,** and the list of its circuits.`,
        `**The meters that already exist,** with their models.`,
        `**Twelve bills,** or those you have, with their periods.`,
        `**Your two readings,** evening and morning.`,
        `**What must stay on** at night, and why.`,
        `**What makes consumption vary:** pieces, rooms occupied, temperature.`,
        `**The network of each place,** and how frequent the power cuts are.`,
        `**The generator and the solar panels,** if any, and what they feed.`,
        `**Who will read, who will act, who will install.** Three names.`,
        `**Who must not see** these curves.`,
        `**Where the data must live,** and for how long.`,
        `**What you do not want:** here, write “no remote control”.`,
      ], after: [
        `To turn it into a document that can be priced and compared: [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies for electricity consumption tracking software in Algeria', body: [
        `This page ranks nobody. And let us say it simply: **we have not checked which of these companies have already built energy software.** Ask them. Here are lists with their sources, so that you know whom to write to.`,
      ], list: [
        `**Software linked to your production and your bills:** [custom software development](${L.sm}).`,
        `**Meters, controllers, a cabinet:** [industrial automation and industrial IT](${L.auto}) companies.`,
        `**A product you will sell by subscription:** [SaaS development](${L.saasList}).`,
        `**A more general IT company:** [IT companies, with the criteria published](${L.top}).`,
      ], after: [
        `Then seven questions, the same for all of them, ours included.`,
      ], ordered: [
        `**“Unplug the network for an hour. What does the screen show tomorrow?”** A gap, then values that arrive. Not a zero.`,
        `**“How do you prove that your total is right?”** The right answer begins with our official meter.`,
        `**“What happens if the sum of the shares exceeds the total?”**`,
        `**“Can your software switch off a machine?”** For monitoring, the right answer is: no, it cannot.`,
        `**“Who places the sensors, and with what qualification?”**`,
        `**“Show us an expected month and a measured month.”**`,
        `**“We are stopping. What stays with us: the measurements, the table of meters, the code?”**`,
      ] },
      { heading: 'Symloop: send us two readings', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **It writes the software. The equipment is placed by your electrician.**`,
        `Its way of working comes down to four points.`,
      ], list: [
        `**A written scope before starting:** the question, the circuits, the checks, the rights, and what happens during a power cut.`,
        `**A demo every two weeks.** Come with the person who will read the screen.`,
        `**The code and the accounts in the client’s name.** For another rule, about the measurements for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}). Two things are enough: the evening reading and the morning one, and the list of what was meant to stay on. And if ten readings in a spreadsheet answer your question, keep the spreadsheet.`,
      ] },
      { heading: 'The questions people ask in front of the meter', faq: [
        { q: 'How do I calculate the electricity consumption of an appliance at home?', a: `Multiply the power in watts by the hours of use, then divide by 1,000. A heater of 1,500 W that is on for 4 hours: 6 kWh. For an appliance that stops and starts on its own, such as a refrigerator, use a simple plug-in meter for a day. For the whole home, read the meter in the evening and in the morning and subtract. No software is needed.` },
        { q: 'What is a sub-meter?', a: `A meter that belongs to you, placed on a single circuit of your panel: the cold, the compressed air, one floor. It sits after the supplier’s meter and is not used for the bill. It tells you which share of the total goes where. It must be chosen and installed by a qualified person.` },
        { q: 'Can I track consumption without touching the electrical panel?', a: `Yes, to begin with. Read the official meter at closing and at opening time, or photograph it every day at the same hour: you will have the total, the day and the night. A plug-in meter measures a small appliance. To separate the circuits, sensors are needed in the panel, and that is work for a qualified person, with the installation switched off.` },
        { q: 'Which circuits should be measured first?', a: `The largest ones, and those that run when nobody is there. In our constructed example, three sub-meters on six circuits, the cold, the compressed air and the air conditioning, name 74% of the total. Your shares will differ: a temporary measurement of one week by a qualified person gives them. Whatever is not measured is worked out by subtraction and displayed as “no name”.` },
        { q: 'How often should I measure? Do I need real time?', a: `It depends on the question. One value a day is enough to follow a shop. One an hour shows the nights. One every 10 minutes is a good start for a workshop. One a minute serves to study a compressor. The total in kWh is the same everywhere: only the fineness of what you see changes.` },
        { q: 'What happens to the monitoring during a power or internet cut?', a: `The gateway keeps the values and sends them later. A small battery lets it note the time of the cut. Whatever was not measured must appear as a gap, never as a zero. If the meter counts continuously, the difference between before and after gives back the total quantity. Try this before accepting a system.` },
        { q: 'How do I follow and compare several shops or branches?', a: `Read all the meters in the same way, then compare each place with its own past. Between them, divide by the surface and by the opening hours, and group similar trades: a shop with a bread oven is not comparable to a clothes shop. Start by entering the bills with their true periods, in kWh per day.` },
        { q: 'How do I know whether our work really reduced consumption?', a: `Compare with what should have been used for the same activity, not with last month. Build a rule from the months before: a fixed part, plus a part that follows production or temperature. In our example, the same meter reading of 27,000 kWh is better than expected with 14,000 pieces, and worse with 8,000. If the gap is smaller than the uncertainty, say so.` },
        { q: 'Can a generator and solar panels be followed as well?', a: `Yes, in separate columns. For the generator: the running hours, the litres, the kWh, and the circuits it feeds. For solar: what is produced, what is used on site, what is still bought. Mixed together, these numbers suggest reductions that do not exist. For connection and contract conditions, ask the supplier.` },
        { q: 'Can the software explain the tariff or dispute an electricity bill?', a: `No, and beware of any that promises to. It can show whether the kWh on the bill and your readings agree or not, and bring out the dates and the readings. The tariff, the contract, penalties and claims are dealt with by the supplier, Sonelgaz-Distribution, or by the competent administration. The official meter is what counts for the bill.` },
        { q: 'What is AI for in electricity monitoring?', a: `Spotting an unusual night among hundreds, explaining it in one sentence, forecasting tomorrow from the calendar and the weather, reading a bill and filling in the fields so that a person can check. It must not switch anything off, least of all a cold room, nor invent a missing value, nor assert a breakdown. It points, a person goes to look.` },
        { q: 'What does the budget of energy monitoring software depend on?', a: `On the number of types of meter to read, more than on how many there are. Then on the number of sites, working during power cuts, the links with production and with the bills, access rights, alerts, languages. The equipment and its installation are separate. Nobody can say it seriously without a written scope. Ask for one, with one circuit and one week as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'A total is noticed. A share is managed.' },
      { after: 11, text: 'A curve asks a question. A person goes to find the answer.' },
      { after: 16, text: 'A gap is drawn as a gap, never as a zero.' },
    ],
    cta: { eyebrow: 'Your workshop, your cold rooms, your shops', title: 'What is running on your premises at three in the morning?', body: 'Read the meter tonight as you leave, then tomorrow before starting anything. Send us the two readings and the list of what was meant to stay on. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.iot, kind: 'Connected objects', name: 'Choosing an IoT integrator' },
      { href: L.froid, kind: 'Cold', name: 'The cold chain and proof of delivery' },
      { href: L.gmao, kind: 'Maintenance', name: 'Industrial maintenance management' },
      { href: L.tableau, kind: 'Figures', name: 'The real-time dashboard' },
      { href: L.horsligne, kind: 'Offline', name: 'Working when the network fails' },
      { href: L.multi, kind: 'SaaS', name: 'Separating the customers of one software' },
    ] },
  },
  ar: {
    kind: 'ورشات، غرف تبريد، محلات، فنادق، مكاتب · الجزائر · 2027',
    title: 'حساب استهلاك الكهرباء في الجزائر (2027): برنامج متابعة استهلاك الكهرباء للمصنع وغرف التبريد والفندق والمكاتب والمحلات',
    dek: 'تعطيك الفاتورة رقماً واحداً عن ثلاثين يوماً. هذا الرقم ملك لغرفة التبريد، وللضاغط، وللمكيّف، وللحاسوب المنسيّ. ولا أحد يستطيع أن ينتبه إلى رقم يملكه الجميع. إليك كيف تقسّمه كما يُقسَّم الماء، ثم كيف تتأكد أنك وفّرت حقاً.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['حساب استهلاك الكهرباء', 'مراقبة استهلاك الكهرباء', 'برنامج متابعة استهلاك الكهرباء', 'برنامج إدارة الطاقة', 'تطبيق استهلاك الكهرباء', 'عداد كهرباء ذكي', 'عداد فرعي للكهرباء', 'فاتورة كهرباء المؤسسة', 'المتابعة اللحظية', 'الطاقة في المؤسسات في الجزائر'],
    intro: [
      `**حساب استهلاك الكهرباء يجيب عن سؤال تتركه الفاتورة مفتوحاً: من استهلك ماذا، وفي أي ساعة، وهل كان ذلك ضرورياً؟** البرنامج الجيد يقسّم المجموع إلى حصص. لكل حصة اسم، ولكل اسم شخص.`,
      `قد تدير مصنعاً أو ورشة، في البلاستيك أو في الأغذية، وفيها هواء مضغوط. أو لديك غرف تبريد، أو متجر مواد غذائية، أو مخبزة. أو فندق، أو عيادة، أو مدرسة، أو مبنى مكاتب. أو عدة محلات، وكومة فواتير لا يقارنها أحد. أو موقع ينتقل إلى المولّد عند انقطاع التيار. أو تريد بيع هذه المتابعة لمؤسسات أخرى بالاشتراك. هذه الصفحة لك.`,
      `**توضيح واحد، مرة واحدة.** التعريفات، والعقد، والطاقة الردّية، والإعانات، وواجبات التدقيق: الجواب عند فاتورتك، أو عند المورّد (سونلغاز للتوزيع)، أو عند الإدارة المختصة. لا تلخّص هذه الصفحة شيئاً من ذلك، ولا تذكر أي سعر للكيلوواط ساعة، ولا تعد بأي نسبة توفير. وللانتقال من الكيلوواط ساعة إلى المال، خذ السعر المكتوب على فاتورتك أنت. الورشة والخطوط والليالي والقطع المصنوعة فيما يلي أمثلة مركّبة. أما الصفحات المذكورة فقد قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'رقم واحد عن ثلاثين يوماً', body: [
        `يفتح الشخص المسؤول فاتورة كهرباء المؤسسة. المشهد متخيَّل، وأنت تعرفه. هناك رقم، رقم واحد فقط، عن الشهر كله. وهو أكبر من الرقم السابق.`,
        `في داخل هذا الرقم توجد غرفة التبريد. والضاغط. والمكيّف والإنارة والفرن. وحاسوب بقي مشتغلاً خلف باب مقفل. يرفع الشخص عينيه ويقول: «يجب أن ننتبه». يوافق الجميع. وفي الشهر التالي لم يتغيّر شيء.`,
      ], after: [
        `لم يكذب أحد، ولم يرفض أحد. **لا يمكن الانتباه إلى رقم يملكه الجميع.** قل بدلاً من ذلك: «الليلة الماضية استهلكت الورشة الفارغة 56 kWh. ماذا كان يشتغل؟» هذه الجملة يستطيع شخص ما أن ينهض ويجيب عنها.`,
        `فكرتان تحملان الصفحة كلها. **التقسيم قبل التوفير:** المجموع نكتفي بملاحظته، أما الحصة فنتولاها. **والمنحنى يطرح سؤالاً، والإنسان يذهب ليأتي بالجواب.** لم يغلق أي برنامج يوماً باب غرفة تبريد.`,
      ] },
      { heading: 'في البيت، أو لجهاز واحد: ثلاث جمل تكفي', body: [
        `القدرة بالواط، ضرب ساعات الاستعمال، تقسيم 1,000: هذه هي الكيلوواط ساعة. مدفأة قدرتها 1,500 W تشتغل 4 ساعات تستهلك 1,500 × 4 ÷ 1,000 = 6 kWh. ويكفيك جهاز قياس صغير يوضع بين المقبس والجهاز، أو قراءة عدّادك الرسمي مساء الأحد ثم صباح الاثنين: لا حاجة إلى أي برنامج.`,
      ], after: [
        `الثلاجة والمكيّف وسخّان الماء تتوقف وتعود وحدها. فإن ضربت القدرة المكتوبة على الملصق في 24 ساعة حصلت على رقم أكبر من الواقع. اترك جهاز القياس يوماً كاملاً، فيحسب فترات التوقف بدلاً عنك. أما بقية الصفحة فموجّهة إلى الأماكن التي يتقاسم فيها عدة أشخاص عدّاداً واحداً.`,
      ] },
      { heading: 'لوحة الكهرباء لا تُفتح للفرجة', body: [
        `السلامة قبل كل شيء. **فتح لوحة كهربائية ووضع مستشعر فيها عمل كهربائي مؤهَّل، والتيار مقطوع والمنشأة مؤمَّنة.** ليس عمل فريق المعلوماتية، ولا عمل أمهر الأيدي في الورشة. يطلب المعهد الفرنسي للوقاية INRS [تفضيل العمل والتيار مقطوع](${L.inrs}) وتكوين من يتدخلون. لذلك لا تعطي هذه الصفحة أي تعليمات توصيل.`,
      ], list: [
        `**عدّاد المورّد الرسمي لا يُلمس.** نقرؤه فقط. وأرقامه هي التي تُحتسب في الفاتورة.`,
        `**قياساتك أنت تساعدك على القرار،** لا على النزاع. أما الشكاوى فتوجَّه إلى المورّد.`,
        `**التركيب يُحضَّر مع الإنتاج.** قطع التيار عن لوحة يوقف آلات: يُختار الموعد معاً.`,
      ] },
      { heading: 'ما يسيل بينما الورشة نائمة', body: [
        `ورشة تفتح 10 ساعات في اليوم، 6 أيام في الأسبوع، 52 أسبوعاً. مثال مركّب، احسب معنا: 10 × 6 × 52 = 3,120 ساعة عمل. وفي السنة 8,760 ساعة. تبقى إذن 5,640 ساعة والباب مغلق. **الورشة التي «تعمل كثيراً» فارغة قرابة ساعتين من كل ثلاث.**`,
        `أثناء العمل تطلب 20 kW في المتوسط. وفي الليل، ويوم الجمعة، وفي أيام العطل؟ يبقى دائماً شيء: ضاغط تحت الضغط، شاشات، مروحة تهوية، شاحن. **اختر ما يبقى مشتغلاً، وانظر إلى الجرّة وهي تمتلئ.**`,
      ], visual: 'nuit', after: [
        `مع 4 kW، أي خُمس قدرة النهار، تأخذ الجرّة 22,560 kWh في السنة. هذا 26.6% من السنة كلها. ومع 1 kW، 8.3%. ومع 8 kW، 42%. يبدو خيط الماء رفيعاً، لكنه يسيل زمناً طويلاً.`,
        `ليس كل شيء للإطفاء. غرفة التبريد، وجهاز الإنذار، والخادم، ومضخة السلامة يجب أن تبقى مشتغلة. السؤال الصحيح ليس «لماذا يوجد شيء؟»، بل «**هل نعرف أن نسمّي كل ما يبقى؟**»`,
      ] },
      { heading: 'قراءتان، ذات مساء وذات صباح', body: [
        `إليك أول رقم تحتاج إليه. لا يتطلب أي عتاد. نقرأ، ولا نفتح شيئاً، ولا نلمس شيئاً.`,
      ], preOrdered: [
        `**عند الإغلاق،** حين يخرج آخر شخص، اقرأ مؤشر العدّاد الرسمي. تكفي صورة مع الساعة.`,
        `**اكتب ما تُرك مشتغلاً عن قصد.** ثلاثة أسطر، من الذاكرة.`,
        `**عند الفتح، وقبل تشغيل أي آلة،** اقرأ المؤشر من جديد.`,
        `**اطرح.** مثال مركّب: 48,210 مساءً، و48,266 صباحاً، إذن 56 kWh. وإن ذكرت فاتورتك معامل قراءة فطبّقه.`,
        `**اقسم على الساعات.** 14 ساعة إغلاق: 56 ÷ 14 = 4 kW في المتوسط.`,
        `**أعد ذلك في يوم راحة،** ثم في مساء آخر. ثلاثة قياسات خير من انطباع.`,
      ], after: [
        `قارن هذا الرقم بقائمتك الصغيرة. إن كانت تفسّر 1 kW والعدّاد يُظهر 4، فبين يديك سؤال حجمه 3 kW. قم بجولة ذات مساء مع من يعرف المكان، وأنصت. **هذه الجولة أثمن من الشهر الأول لأي برنامج.**`,
      ] },
      { heading: 'اقسم الماء قبل أن توفّره', body: [
        `في قصور توات وتيديكلت، في الصحراء الجزائرية، يصل ماء الفقّارات عبر السواقي وينقسم في مشط توزيع. تسمّى هذه المنشأة القسرية، كما في [دراسة جامعية جزائرية](${L.kasria}). ويحسب كيّالو الماء حصة كل واحد، ويصلحون الأمشاط، ويسوقون الماء. وقد [أدرجت اليونسكو معارفهم سنة 2018](${L.unesco}) في قائمة التراث الثقافي غير المادي الذي يحتاج إلى صون عاجل.`,
        `لا نستعير من هذه المعرفة سوى صورة، وباحترام. وهي صورة صادقة: **نعرف ما يصل إلى كل بستان لأن الماء قُسم أولاً.** لا أحد يطلب من البساتين أن «تنتبه إلى الماء» عموماً.`,
        `وفي الكهرباء، المشط موجود من قبل. إنه لوحتك وخطوطها: خط للتبريد، وخط للهواء، وخط للإنارة. ما ينقصه هو القياس. العدّاد الفرعي عدّاد صغير تملكه أنت، يوضع على خط واحد، بعد عدّاد المورّد. لا يصلح للفوترة. بل يصلح للتسمية.`,
      ], list: [
        `**للحصة اسم يفهمه الجميع.** «غرف التبريد»، لا «الخط Q7».`,
        `**للحصة شخص.** من يستطيع التصرف، لا من يملك أكبر مكتب.`,
        `**للحصة سبب.** كم ينبغي أن تستهلك، ولماذا.`,
      ] },
      { heading: 'ثلاثة عدّادات فرعية، و74% من الماء صار له اسم', body: [
        `هل يجب أن نقيس في كل مكان؟ لنأخذ موقعاً فيه ستة خطوط، مثالاً مركّباً. غرف التبريد 34% من المجموع، والهواء المضغوط 22، والتكييف 18، والأفران 12، والإنارة 8، والمكاتب والمعلوماتية 6. والعدّاد العام متابَع دائماً. **ضع عدّادات فرعية، وانظر ما الذي يبقى بلا اسم.**`,
      ], visual: 'peigne', after: [
        `ثلاثة عدّادات فرعية، على التبريد والهواء والتكييف، تسمّي وحدها 74%. ومع الأفران 86. ومع الإنارة 94. أما السادس، على المكاتب، فيضيف 6. لا داعي له: إن عرفت المجموع والخمسة الأخرى وجدته بالطرح.`,
        `**والباقي رقم أيضاً.** المجموع ناقص كل ما يُقاس: الحصة المجهولة. اعرضها بخط كبير. فالحصة المجهولة التي تكبر من شهر إلى آخر تقول إن آلة وُصلت في مكان ما.`,
        `ستكون حصصك مختلفة، والحدس يخطئ بسهولة. اطلب من شخص مؤهَّل قياساً مؤقتاً لمدة أسبوع، خطاً بعد خط، ثم اختر المواضع النهائية. أسبوع واحد، وجدول من ستة أسطر، فتعرف أين تضع الثلاثة الأولى.`,
      ] },
      { heading: 'خمسة أماكن، وخمسة أسئلة أولى', body: [
        `البرنامج نفسه لمراقبة استهلاك الكهرباء، وخمس مهن. ولكل واحدة: من يقرأ، وأي سؤال، وأي خط يُقاس أولاً.`,
      ], preOrdered: [
        `**الورشة ذات الهواء المضغوط.** تقرأ الصيانة. السؤال: ماذا يفعل الضاغط حين لا تعمل أي آلة؟ الخط الأول: الضاغط. أما توقفات الآلات والخط التجريبي فانظر [اختيار شركة إنترنت الأشياء](${L.iot}).`,
        `**غرف التبريد ومتجر الأغذية.** يقرأ من يفتح صباحاً. السؤال: هل ارتاحت وحدة التبريد هذه الليلة؟ الخط الأول: التبريد. ولدرجات الحرارة وإثبات التسليم صفحتهما: [سلسلة التبريد](${L.froid}).`,
        `**الفندق والعيادة والمدرسة والمكاتب.** يقرأ الفريق التقني. السؤال: هل يتبع التكييف الناس أم العادة؟ الخط الأول: التكييف، ثم الماء الساخن. والعيادة تُبقي طبعاً كل ما يتوقف عليه العلاج.`,
        `**عدة محلات أو وكالات.** تقرأ إدارة الاستغلال. السؤال: أيّها تغيّر، ولماذا؟ القياس الأول: العدّاد العام لكل محل، وكلها تُقرأ بالطريقة نفسها.`,
        `**الموقع ذو المولّد.** يقرأ من يطلب الوقود. الأسئلة: كم ساعة، وكم لتراً، وأي دارات يغذّيها المولّد فعلاً؟ الخط الأول: مخرج المولّد.`,
      ], after: [
        `في الحالات الخمس القاعدة نفسها: **الشاشة التي لا يُكلَّف أحد بقراءتها لن يقرأها أحد.** اكتب اسم الشخص قبل أن تختار المستشعر.`,
      ] },
      { heading: 'قارن محلاتك دون أن تحرج أحدها', body: [
        `محلّان، وشهر واحد، مثال مركّب. الأول يستهلك 9,000 kWh، والثاني 6,000. هل الثاني أفضل؟ لننظر عن قرب.`,
      ], list: [
        `**بالمتر المربع:** مساحة الأول 300 m²، أي 30 kWh لكل m². والثاني 120 m²، أي 50. انقلب الحكم.`,
        `**بساعة العمل:** يفتح الأول 300 ساعة، أي 30 kWh في الساعة. والثاني 200 ساعة، أي 30 أيضاً. تعادل.`,
        `**بالمهنة:** في الثاني فرن خبز وواجهة تبريد. والأول يبيع الملابس.`,
      ], after: [
        `ثلاث قسمات، وثلاثة أجوبة، ولا واحد منها خاطئ. **لا تنشر ترتيباً. قارن كل مكان بنفسه، ثم بالأماكن التي تشبهه.** الأداة المفيدة تقول: «محل البليدة يستهلك ليلاً أكثر من الشهر الماضي، وهذه الساعة التي يبدأ فيها ذلك». لا: «البليدة في المرتبة الأخيرة».`,
        `وإن اخترت بضعة مؤشرات للإدارة، فالتزم بتعريف واحد لكل رقم، كما في [لوحة القيادة اللحظية](${L.tableau}).`,
      ] },
      { heading: 'قياس في اليوم أم قياس في الدقيقة؟', body: [
        `«نريد متابعة لحظية». حسناً، للإجابة عن أي سؤال؟ لنأخذ يوماً مركّباً دقيقة بدقيقة. قاعدة ثابتة 4 kW. وفرن قدرته 24 kW يسخن 20 دقيقة، ثلاث مرات. وضاغط قدرته 11 kW يدور 6 دقائق، مرة في كل ساعة عمل. **غيّر الشبك، وانظر ما الذي يظهر من خلاله.**`,
      ], visual: 'grilles', after: [
        `قيمة واحدة في اليوم لا تُظهر أكثر من 5.5 kW. وقيمة في الساعة 13.1. وقيمة كل 10 دقائق 34.6. وقيمة في الدقيقة 39: الفرن والضاغط معاً، مدة 6 دقائق. مرّ الماء نفسه أربع مرات، والمجموع لم يتحرك: 131 kWh.`,
        `**قِس بالدقة التي يطلبها السؤال، لا أكثر.**`,
      ] },
      { heading: 'أي دقة لأي سؤال', body: [
        `جدول صغير احتفظ به قربك، ليوم يُعرض عليك فيه «قياس كل ثانية وفي كل مكان».`,
      ], list: [
        `**قيمة في اليوم:** هل يسير مجموع الشهر كما هو متوقع؟ هل تغيّر هذا المحل؟`,
        `**قيمة في الساعة:** ماذا يحدث ليلاً، ويوم الجمعة، وعند الفتح؟`,
        `**قيمة كل 10 دقائق:** أي جهاز يثقل، ومتى؟ إنها بداية جيدة لورشة.`,
        `**قيمة في الدقيقة:** هل يعود الضاغط بسرعة زائدة؟ هل ينطلق جهازان كبيران معاً؟`,
        `**قيمة في الثانية:** لتجربة قصيرة، على آلة واحدة، وبحضور شخص ينظر.`,
      ], after: [
        `قيمة في الدقيقة تعني 1,440 في اليوم و525,600 في السنة، لخط واحد. وقيمة في الثانية تعني 86,400 في اليوم. تخزينها كلها سهل. أما أن تجد من ينظر إليها فأصعب بكثير.`,
      ] },
      { heading: 'منحنى الليل يطرح سؤالاً', body: [
        `الموقع نفسه، وأربع ليالٍ، من 20:00 إلى 8:00. مثال مركّب. القاعدة 3 kW في الحالات الأربع. وكل ما عداها مختلف. **اختر ليلة، وقاوم رغبتك في إصدار الحكم.**`,
      ], visual: 'veille', after: [
        `في الليلة B نعدّ 24 انطلاقاً، واحداً كل 30 دقيقة، بمجموع 60 kWh بدل 36. لا آلة تعمل، ومع ذلك يذهب الهواء إلى مكان ما. تسرّب؟ ممكن. مصرف ماء، أو صمام بقي مفتوحاً؟ ممكن أيضاً. تصف وزارة الطاقة الأمريكية طريقتين للبحث: [كاشف بالموجات فوق الصوتية يسمع الصفير، أو ماء وصابون بالفرشاة](${L.fuites})، وهي أبطأ. يمرّ شخص، فيجد أو لا يجد.`,
        `وفي الليلة C لا تتوقف وحدة التبريد منذ الساعة 2:00: 495 دقيقة من التشغيل. باب لم يُغلق جيداً، أم جليد على المبخّر، أم بضاعة ما زالت دافئة؟ ثلاثة أسباب، وثلاثة تصرفات، والمنحنى لا يختار بينها. وفي الليلة D ينطلق التكييف في 6:00 من يوم مغلق. ربما نسي أحد الرزنامة. وربما كان أحد هناك.`,
        `**المنحنى لا يتهم أحداً.** والأداة الجيدة تحفظ الجواب أيضاً: «استُبدل مطاط الباب»، مع التاريخ. وبعد ستة أشهر تصير أثمن ملاحظة على الشاشة. وإن احتاج الإصلاح إلى متابعة، انتقل إلى [تسيير الصيانة](${L.gmao}).`,
      ] },
      { heading: 'تنبيه يستحق أن يُرسل', body: [
        `عشرون رسالة في ليلة واحدة، وفي المساء الثالث يصير الهاتف صامتاً. التنبيه المفيد فيه أربعة أشياء. وإن نقص واحد فلا يخرج.`,
      ], list: [
        `**عتبة.** أكثر من 6 kW على الهواء المضغوط.`,
        `**مدة.** طوال 30 دقيقة. الانطلاق ليس حادثاً.`,
        `**شخص.** المناوب هذه الليلة، مع بديل محدّد.`,
        `**تصرّف.** «أغلق الصمام العام للهواء بعد التأكد أن لا شيء يعمل». لا: «رُصد أمر غير طبيعي».`,
      ], after: [
        `والباقي ينتظر. **ملخص في الصباح خير من عشرين رسالة في الليل:** ثلاثة أسطر، ما خرج عن المألوف، وما عاد وحده، وما يجب الذهاب لرؤيته.`,
        `وعلى الأداة أن تعرف رزنامتك. أيام الإغلاق. وأوقات رمضان، حين يعمل المساء ويبدأ الصباح متأخراً. والصيف، حين يكون للتكييف سبب وجيه. وليالي الجرد. بلا رزنامة سيصرخ كل جمعة، ولن يسمعه أحد يوم يكون على حق. ويمكن أن يصير التنبيه مهمة لها اسم وتاريخ: [إدارة المهام](${L.taches}).`,
      ] },
      { heading: 'هل وفّرنا حقاً؟', body: [
        `أصلحت تسربات وغيّرت مواقيت. وفي الشهر التالي يقول العدّاد 27,000 kWh. خبر سارّ؟ لا يمكن القول. **ينقص سؤال: كم كان ينبغي أن نستهلك؟**`,
        `مثال مركّب. نعود إلى الأشهر السابقة للأشغال، وننظر ما استهلكه كل شهر وما أنتجه. يظهر جزآن. جزء ثابت، 14,000 kWh، يُصرف حتى حين يقلّ الإنتاج. وجزء يتبع الإنتاج، 1.1 kWh لكل قطعة. هذه القاعدة هي المرجع. إنها تقول كم كان الموقع القديم سيستهلك لنشاط هذا الشهر. **حرّك عدد القطع. أما العدّاد فلا يتحرك.**`,
      ], visual: 'niveaux', after: [
        `مع 14,000 قطعة كنا ننتظر 29,400 kWh: الشهر أفضل بمقدار 2,400 kWh، أي 8.2%. ومع 8,000 قطعة كنا ننتظر 22,800: الشهر أسوأ بمقدار 4,200 kWh. **العدّاد نفسه، و27,000 نفسها، والحكم معاكس.**`,
        `ومع 12,000 قطعة يكون الفارق 200 kWh، أي 0.7%. هذا أصغر من عدم دقة القاعدة نفسها. والجواب الصادق: لا نعرف بعد. في هذا المثال نضع هذا الحد عند 2%. أما حدّك فتقرؤه في أشهرك القديمة، حين تنظر كم كانت القاعدة تخطئ أصلاً.`,
        `واحذر أيضاً من «kWh لكل قطعة» وحده. إنه ينخفض كلما زاد الإنتاج، من غير أي جهد، لأن الجزء الثابت يتوزع على قطع أكثر.`,
      ] },
      { heading: 'قارن جويلية بجويلية، وحتى هذا لا يكفي', body: [
        `«أقل من الشهر الماضي» لا يثبت شيئاً إن كان الشهر الماضي هو أوت. في الصيف يعمل التكييف والتبريد أكثر. وفي الشتاء التدفئة. وهناك ما هو أفضل من المقارنة الساذجة.`,
      ], list: [
        `**اختر ما يغيّر استهلاكك حقاً:** القطع، أو ليالي الفندق، أو ساعات العمل، أو حرارة الجو. شيء أو شيئان، لا عشرة.`,
        `**اكتب القاعدة قبل الأشغال.** بعدها يصير الإغراء أقوى من اللازم.`,
        `**سجّل ما تغيّر من جهة أخرى:** آلة إضافية، سبت عُمل فيه، عدّاد استُبدل.`,
        `**اذكر التوفير على أنه تقدير،** مع هامش عدم دقته.`,
      ], after: [
        `ليس هذا من اختراع أهل البرمجيات. منظمة EVO، التي تنشر بروتوكول IPMVP، تقولها بوضوح: [التوفير لا يُقاس مباشرة، لأنه غياب استهلاك](${L.evo}). نقارن ما قبل وما بعد، مع تصحيح ما تغيّر. وتقدّم المواصفة [ISO 50006](${L.iso}) إرشادات لوضع هذه المراجع وهذه المؤشرات.`,
      ] },
      { heading: 'من السلك إلى الإنسان، ست محطات', body: [
        `هذه هي السلسلة كاملة. وحين يغيب رقم، يكون قد توقف في إحدى هذه المحطات الست.`,
      ], preOrdered: [
        `**المستشعر أو العدّاد الفرعي.** يقيس خطاً واحداً. ويضعه شخص مؤهَّل.`,
        `**البوّابة.** علبة صغيرة تسأل عدّادات الموقع، وتضع الساعة على كل قيمة، وتحفظها.`,
        `**الشبكة.** سلك، أو واي فاي، أو شريحة هاتف، أو راديو بعيد المدى.`,
        `**الخادم.** يستقبل، ويتحقق، ويرتّب، ويجمع.`,
        `**الشاشة.** تطبيق استهلاك الكهرباء على الهاتف، وصفحة ويب في المكتب.`,
        `**الإنسان.** من دونه تعمل الخمس الأخرى بلا فائدة.`,
      ], after: [
        `اسأل دائماً: «إن سقطت هذه المحطة، ماذا نفقد؟» الجواب الصحيح، في الشبكة والخادم: لا شيء، بل يتأخر فقط. أما أين يوضع هذا الخادم، عندك أو في الجزائر أو في مكان آخر: [خيارات الاستضافة](${L.heberger}).`,
      ] },
      { heading: 'حين ينقطع التيار يجب أن تظهر الفجوة', body: [
        `النظام الذي يقيس الكهرباء يعيش بالكهرباء هو أيضاً. لذلك فالانقطاع هو اللحظة التي يجب أن يرويها أحسن من غيرها.`,
      ], list: [
        `**للبوّابة بطاريتها الصغيرة.** ما يكفي لتسجيل ساعة الانقطاع، والإخبار إن بقيت الشبكة حية، والانطفاء بسلام.`,
        `**تبقى القيم في المكان،** ثم تنطلق حين تعود الشبكة، بالترتيب، ومن غير تكرار. هذه طريقة [المزامنة من دون اتصال](${L.horsligne}).`,
        `**الفجوة تُرسم فجوة.** لا صفراً أبداً. الصفر معناه «قِسنا، ولا شيء كان يستهلك». والفجوة معناها «لا نعرف». والخلط بينهما يصنع توفيراً لم يحدث.`,
        `**المؤشر يتدارك المجموع.** إن كان العدّاد يعدّ باستمرار، فالفرق بين المؤشر قبل الفجوة وبعدها يعطي الكيلوواط ساعة فيها. نعرف الكمية، لا الساعة.`,
        `**الساعة تصحّح نفسها** في أقرب فرصة، وتُعلن مقدار انحرافها. ليلة منزاحة ست ساعات تشبه الفضيحة.`,
      ], after: [
        `وعلى المولّد؟ سجّل ساعات التشغيل واللترات والكيلوواط ساعة المنتَجة، في عمود منفصل. ومعها قائمة الدارات التي يغذّيها. ففي هذه القائمة مفاجآت: إنارة موقف السيارات على المولّد، وغرفة التبريد ليست عليه.`,
      ] },
      { heading: 'ابدأ بما عندك', body: [
        `قبل الشراء، قم بجولة. ربما توجد عندك عدّادات أو مغيّرات سرعة أو محوّلات تعرف الكلام، ولا أحد يصغي إليها.`,
      ], list: [
        `**عدّاد له منفذ اتصال.** يعطي المؤشر والقدرة والجهد. يكفي أن نسأله. سجّل علامته وطرازه، واطلب دليله.`,
        `**مخرج نبضات.** تماس ينغلق كلما مرّ مقدار ثابت من الطاقة. بسيط ومتين. يجب عدّ كل نبضة ومعرفة قيمتها بالضبط.`,
        `**ملقط تيار.** يحيط بالسلك من غير قطعه. مفيد لقياس مؤقت أو للوحة ممتلئة. ويضعه شخص مؤهَّل، مثل غيره.`,
        `**عداد كهرباء ذكي جديد،** على الخطوط التي اخترتها بالمشط.`,
        `**صورة بالهاتف.** بداية صادقة، حقاً. يمرّ شخص في ساعة ثابتة ويصوّر المؤشر. يقرؤه البرنامج، ويؤكده الشخص.`,
      ], after: [
        `لا تحتاج الصورة إلا إلى حاجز أمان واحد، وهو سهل: التحقق. كان مؤشر الأمس 48,266. واليوم يُكتب 46,826. المؤشر لا ينزل، إلا إذا استُبدل العدّاد: فيرفض التطبيق ويطلب إعادة القراءة. كان الرقم 48,626، تبادل رقمان مكانيهما. ويستغرب التطبيق أيضاً قفزة أكبر من المعتاد بعشر مرات. عشرة مواقع، وصورة في اليوم، وهذه متابعة قائمة.`,
      ] },
      { heading: 'مجموع الحصص أمام العدّاد الرسمي', body: [
        `رُكّبت عدّاداتك الفرعية. صدّقها بعد التحقق منها، لا قبله. العدّاد الرسمي شاهدك: اقرأه بعينك يوم الاثنين ثم الاثنين الذي يليه، وقارنه بما تقوله الشاشة.`,
      ], list: [
        `**مجموع الشاشة يبتعد عن العدّاد الرسمي.** حدّد الفارق المقبول قبل أن تنظر، مع من ركّب الأجهزة وبالاستناد إلى أدلتها.`,
        `**مجموع الحصص يتجاوز الكل بوضوح.** مستحيل. حصة حُسبت مرتين، أو خط يحمل اسماً خاطئاً.`,
        `**خط يُظهر قدرة سالبة،** ولا شيء ينتج. ربما رُكّب مستشعر التيار معكوساً.`,
        `**خط يُظهر الضعف تماماً،** أو النصف. ربما ضُبطت نسبة محوّل التيار خطأً. إنه الخطأ الكلاسيكي: كل شيء يبدو طبيعياً، ما عدا المقدار.`,
      ], after: [
        `وهناك تجربة بسيطة جداً تساعد: أطفئ جهازاً كبيراً معروفاً، في دقيقة معروفة، بموافقة الإنتاج. يجب أن تنزل الدرجة على الخط الصحيح، وفي الدقيقة الصحيحة، وبالارتفاع الصحيح. **ثلاثة تحققات بحركة واحدة.** وكل تصحيح يقوم به شخص مؤهَّل.`,
      ] },
      { heading: 'الفاتورة، تُدخَل مرة واحدة وبإتقان', body: [
        `تبقى الفاتورة هي الحقيقة المحاسبية. تدخل الأداةَ مرة واحدة: الفترة، ومؤشر البداية، ومؤشر النهاية، والكيلوواط ساعة، والمبلغ، والوثيقة مرفقة. البرنامج لا يعيد حساب التعريفة. إنه يقارن الكيلوواط ساعة.`,
        `وهنا فخ ينتظر: الفترة لا تتبع الشهر. مثال مركّب. فاتورة تغطي 28 يوماً و14,000 kWh. والتالية 33 يوماً و15,840 kWh. «إنها ترتفع!» اقسم على الأيام: 500 kWh في اليوم، ثم 480. **كبرت الفاتورة، ونقص الاستهلاك.**`,
      ], list: [
        `**رتّب باليوم، لا بـ«فاتورة مارس».** ثم توزّع الأداة ذلك على الأشهر توزيعاً سليماً.`,
        `**ضع علامة على المؤشرات المقدَّرة،** إن وُجدت في فاتورتك. إنها تُصحَّح لاحقاً، فيبدو الشهر التالي غريباً.`,
        `**عدة مواقع، وكومة واحدة:** تقول الأداة أي فاتورة ناقصة، قبل أن تقول أيّها مرتفعة.`,
        `**سؤال عن المبلغ؟** المورّد هو من يجيب. وتعطي صفحة [الخدمات العمومية على الإنترنت](${L.services}) العنوان الرسمي لدفع فاتورة سونلغاز.`,
      ] },
      { heading: 'ما يجب وضعه إلى جانب الكيلوواط ساعة', body: [
        `الكيلوواط ساعة وحدها لا تقول شيئاً. ضعها بجانب ما يفسّرها، فتبدأ بالكلام.`,
      ], list: [
        `**الإنتاج:** قطع، أطنان، خَبزات. يأتي من برنامجك، أو من سطر يُدخَل كل مساء.`,
        `**ساعات العمل الحقيقية،** لا المكتوبة على الباب. فريق السبت محسوب.`,
        `**حرارة الجو،** من مستشعر في الظل أو من خدمة أرصاد.`,
        `**الأحداث:** عطل، جرد، باب استُبدل، عرس في الفندق.`,
        `**الألواح الشمسية، إن وُجدت.** ثلاثة أرقام لا تُخلط: ما يُنتَج، وما يُستعمل في المكان، وما زال يُشترى. واستهلاك الموقع هو مجموع الأخيرين. نزول العدّاد العام وقت الشمس لا يعني أن الورشة تستهلك أقل. ولا وعد بأي مردودية هنا.`,
      ], after: [
        `**ابدأ بسطر واحد فقط من هذه.** الإنتاج للمصنع، والليالي المحجوزة للفندق، وساعات العمل للمحل.`,
      ] },
      { heading: 'المنحنى يعرف متى يكون المبنى فارغاً', body: [
        `انظر مرة أخرى إلى الليالي الأربع. نقرأ فيها ساعة الإغلاق، وساعة الفتح، ويوم الراحة. **وصاحب النية السيئة يقرأ الشيء نفسه.** تبدو هذه البيانات تقنية. وهي تحكي عن أوقات غيابك.`,
      ], list: [
        `**من يرى ماذا، حسب الموقع والدور.** المحل يرى ما يخصه. والمقر يرى الكل. ومن يغادر المؤسسة يفقد الدخول في اليوم نفسه: [الصلاحيات والسجل](${L.roles}).`,
        `**شبكة منفصلة** للعدّادات والبوّابات، بعيدة عن الآلات والمكاتب.`,
        `**تغيير كلمات مرور المصنع** يوم التركيب. كلمة لكل جهاز.`,
        `**البوّابة هي التي تتصل بالخادم، لا العكس.** ولا باب مفتوح نحو الداخل.`,
        `**قراءة فقط.** يجب ألا يملك البرنامج الذي يقرأ العدّادات أي وسيلة لتشغيل آلة أو إطفائها. لا زرّ مخفي، ولا «لوقت لاحق»: لا وسيلة إطلاقاً.`,
      ], after: [
        `تريد أيضاً التحكم عن بعد، وإطفاء إنارة، وتأخير سخّان ماء؟ هذا مشروع، و**هو مشروع آخر**، له قواعد سلامته، وأقفاله في المكان، وأهل اختصاصه. لا تدسّه في هذا المشروع.`,
        `وهذه المنحنيات تتحدث عن الأجهزة. وليست لتقييم فريق الليل.`,
      ] },
      { heading: 'ما يراه الذكاء الاصطناعي في ألف ليلة، وما لا نسلّمه له', body: [
        `لا أحد يقرأ ألف منحنى ليلي. والآلة تفعل ذلك من غير ملل. هذا مكانها.`,
      ], list: [
        `**العثور على الليلة التي لا تشبه غيرها،** مع مراعاة اليوم والفصل والرزنامة.`,
        `**شرحها في جملة:** «لم يتوقف التبريد منذ الساعة 2:00، ولم يحدث هذا في هذا الشهر». والمنحنى بجانبها للتحقق.`,
        `**توقّع الغد** من الرزنامة والأحوال الجوية، وإظهار كم أخطأ بالأمس.`,
        `**قراءة فاتورة** من صورة وملء الخانات. ثم يقارن شخص ويصادق.`,
        `**الإجابة عن سؤال** بالفرنسية أو العربية أو الدارجة: «أي محل تغيّر أكثر منذ العيد؟» مع الأرقام المستعملة تحت الجواب.`,
      ], after: [
        `**ما لا يفعله: إطفاء غرفة تبريد.** ولا إطفاء أي شيء آخر. ولا يخترع قيمة في فجوة، ولا يعلن أن التسرّب «مؤكد». هو يشير، والإنسان يذهب ليرى. ولكتابة حدوده بوضوح: [بطاقة وظيفة وكيل الذكاء الاصطناعي](${L.agent}). وما تبنيه Symloop في الذكاء الاصطناعي تجده في [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'الكلمات التقنية، ومع كل واحدة نصيحة', body: [
        `لمن يعمل في المعلوماتية وقيل له للتوّ: «يجب ربط العدّادات».`,
      ], list: [
        `**المؤشر والقدرة.** المؤشر (kWh) يصعد فقط، والقدرة (kW) تتحرك بلا توقف. سجّل المؤشر دائماً: هو وحده يسمح باستعادة المجموع بعد عطل.`,
        `**Modbus.** لغة قديمة وبسيطة للأجهزة الصناعية: نطلب خانة فنحصل على رقم. النصيحة: احفظ جدول الخانات في ملف، مع الوحدة والمقياس. هناك تختبئ أخطاء الضرب في عشرة.`,
        `**M-Bus والنبضات.** طريقتان أخريان لقراءة عدّاد. النصيحة: عُدّ النبضات أقرب ما يمكن إلى العدّاد، على جهاز له بطارية.`,
        `**MQTT.** بروتوكول خفيف لإرسال القياسات، له [ثلاثة مستويات لضمان التسليم](${L.mqtt}). النصيحة: اختر «مرة على الأقل»، واجعل الخادم قادراً على تمييز المكرّر.`,
        `**LoRaWAN.** شبكة راديو قليلة الاستهلاك وبعيدة المدى، مصمَّمة من أجل [أشياء تعمل بالبطارية](${L.lora}). النصيحة: مناسبة لمؤشر من حين إلى آخر في موقع واسع، لا لقيمة كل ثانية.`,
        `**قاعدة السلاسل الزمنية.** قاعدة بيانات صُنعت للقياسات المؤرخة. النصيحة: قاعدتك المعتادة تكفي للبداية.`,
        `**المتوسطات ومدة الحفظ.** قيم الدقائق بضعة أشهر، ثم قيم الساعات سنوات. النصيحة: احفظ أيضاً أصغر قيمة وأكبر قيمة في كل ساعة، وإلا اختفت الذروات.`,
        `**الوقت بنظام UTC.** نخزّن بالتوقيت العالمي ونعرض بتوقيت الجزائر. فلا التباس يوم يُفتح موقع في بلد آخر.`,
        `**هوية الجهاز.** لكل عدّاد رقم ومكان وخط وتاريخ تركيب. النصيحة: عند استبداله نغلق القديم ونفتح الجديد. ولا نمحو شيئاً.`,
      ] },
      { heading: 'تريد بيع هذه المتابعة لغيرك', body: [
        `برنامج إدارة الطاقة بالاشتراك: الفكرة جيدة، وفيها فخ. نبيع شاشات، والزبون لا يواصل الدفع إلا مقابل أجوبة.`,
      ], list: [
        `**زبائن معزولون بعضهم عن بعض** منذ السطر الأول. يجب ألا يرى مصنع ليل مصنع آخر أبداً. الطريقة: [بناء SaaS](${L.multi}).`,
        `**قائمة قصيرة من العدّادات المقبولة،** جُرّبت واحداً واحداً. عبارة «متوافق مع كل شيء» يُدفع ثمنها في الإصلاح.`,
        `**تركيب يُسند** إلى كهربائيين شركاء، مع بطاقة وصورة وتجربة قبل المغادرة.`,
        `**العدّاد الصامت يظهر** عندك قبل أن يتصل الزبون.`,
        `**نموذج لكل مهنة:** المتجر، والفندق، والورشة. الزبون لا يشتري صفحة بيضاء.`,
        `**ملخص يُقرأ من غير تسجيل دخول.** ثلاثة أسطر كل يوم اثنين. وإن غاب ذات اثنين، فيجب أن يلاحظ الزبون غيابه.`,
        `**باب الخروج:** يأخذ الزبون قياساته في ملف مقروء.`,
      ], after: [
        `ولا نسبة توفير في الإعلان. أنت تقيس، والزبون يتصرف. اعرض بدلاً من ذلك صفحة «المتوقع والمقيس» لزبون وافق على ذلك. إنها أقوى من شعار.`,
      ] },
      { heading: 'متى لا يجب بناء أي شيء', body: [
        `لنقلها بصراحة، فذلك يجنّبك الندم.`,
      ], list: [
        `**موقع واحد وحاجات بسيطة.** منتجات إدارة الطاقة الموجودة تفعل ذلك جيداً. خذ واحداً منها.`,
        `**عدّادات من صانع واحد.** أداته الخاصة تعرف قراءتها. جرّبها أولاً.`,
        `**لا قياس بعد.** عشر قراءات وجدول حسابات تكفي للبدء. حقاً.`,
        `**لا أحد ليقرأ.** لن تعوّض أي شاشة هذا الشخص. سمّه، وامنحه ربع ساعة كل اثنين.`,
        `**التسرّب معروف.** أصلحه. ثم قِس بعد ذلك.`,
      ], after: [
        `**ابنِ حين يتوقف الجواب عليك أنت:** على إنتاجك، وعلى محلاتك العشرين ومواقيتها، وعلى عدّادات من علامات مختلفة، وعلى مولّد يجب مطابقته مع وقوده. أو حين تكون هذه المتابعة هي المنتج الذي تبيعه.`,
      ] },
      { heading: 'خذ، أو اربط، أو ابنِ', body: [
        `ثلاثة طرق. والأوسط أقلها حظاً من النظر، وهو يوصل بعيداً.`,
      ], list: [
        `**أخذ منتج موجود.** تحقّق من: تصدير كل القياسات، والفجوات معروضة فجوات، والرزنامة بالجمعة ورمضان، والعربية والفرنسية، والمكان الذي تعيش فيه البيانات.`,
        `**الربط.** المنتج الموجود يقرأ العدّادات. وبرنامج صغير يجلب منه الكيلوواط ساعة ويضعها بجانب قطعك ومواقيتك وفواتيرك. فلا تبني إلا ما لا يوجد في أي مكان.`,
        `**البناء.** حين تكون القواعد قواعدك: [برنامج على المقاس](${L.sm}) يكلّم عدّاداتك وتسييرك.`,
      ], after: [
        `وفي الحالات الثلاث احتفظ بالتاريخ عندك، في صيغة تستطيع فتحها. البرنامج يُستبدل. أما ثلاث سنوات من القياسات فلا.`,
      ] },
      { heading: 'ثماني خطوات، ومع كل خطوة دليل', body: [
        `ننتقل إلى الخطوة التالية حين يحضر الدليل. لا حين ينتهي الاجتماع.`,
      ], preOrdered: [
        `**خط واحد، أسبوع واحد.** الدليل: مجموع الشاشة مقارَناً بقراءة يدوية في البداية وفي النهاية.`,
        `**الانقطاع.** الدليل: نقطع الشبكة ساعة، ثم تغذية البوّابة. وعند العودة تصل القيم المحفوظة، والفجوة الباقية تُعرض فجوة.`,
        `**الخطوط الثلاثة الأولى.** الدليل: تعرض الشاشة الحصة المسمّاة والحصة المجهولة، ومجموعهما هو الكل.`,
        `**الرزنامة.** الدليل: يمرّ يوم جمعة بلا تنبيه لا فائدة منه.`,
        `**تنبيه واحد.** الدليل: نترك جهازاً مشتغلاً عن قصد، فتصل الرسالة الصحيحة إلى الشخص الصحيح، ومعها ما يجب فعله.`,
        `**المرجع.** الدليل: تعثر قاعدة «المتوقع» على أشهر ماضية لم تُعرض عليها، مع كتابة الفارق.`,
        `**المواقع الأخرى،** واحداً بعد آخر. الدليل: يُتحقق من كل موقع بعدّاده الرسمي قبل أن يدخل المقارنة.`,
        `**شهر من الاستعمال.** الدليل: قائمة أسئلة طرحتها المنحنيات، مع اسم الشخص والجواب الذي وُجد.`,
      ], after: [
        `وإن كانت هذه القائمة الأخيرة فارغة فتوقف. ليس الناقص مستشعراً.`,
      ] },
      { heading: 'صفحة واحدة ترسلها إلى أي شركة', body: [
        `الصفحة نفسها للجميع. اكتبها وأنت تمشي في المكان، لا في المكتب.`,
      ], preOrdered: [
        `**السؤال الذي تريد جوابه.** سؤال واحد، في جملة واحدة.`,
        `**المواقع:** كم عددها، وأين، وما مساحتها، وما مواقيتها، مع رزنامة السنة.`,
        `**صورة لكل لوحة وبابها مغلق،** وقائمة خطوطها.`,
        `**العدّادات الموجودة،** مع طُرُزها.`,
        `**اثنتا عشرة فاتورة،** أو ما لديك منها، مع فتراتها.`,
        `**قراءتاك،** المساء والصباح.`,
        `**ما يجب أن يبقى مشتغلاً** ليلاً، ولماذا.`,
        `**ما يغيّر الاستهلاك:** القطع، والغرف المشغولة، والحرارة.`,
        `**شبكة كل مكان،** ومدى تكرار الانقطاعات.`,
        `**المولّد والألواح الشمسية،** إن وُجدت، وما تغذّيه.`,
        `**من سيقرأ، ومن سيتصرف، ومن سيركّب.** ثلاثة أسماء.`,
        `**من لا يحق له أن يرى** هذه المنحنيات.`,
        `**أين يجب أن تعيش البيانات،** وكم من الوقت.`,
        `**ما لا تريده:** اكتب هنا «لا تحكّم عن بعد».`,
      ], after: [
        `ولتحويلها إلى وثيقة يمكن تسعيرها ومقارنتها: [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لبرنامج متابعة استهلاك الكهرباء في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها ببساطة: **لم نتحقق أيُّ هذه الشركات بنت من قبل برنامجاً للطاقة.** اسألها. وهذه قوائم مع مصادرها، لتعرف لمن تكتب.`,
      ], list: [
        `**برنامج مربوط بإنتاجك وفواتيرك:** [تطوير البرامج على المقاس](${L.sm}).`,
        `**عدّادات وأجهزة تحكم وخزانة كهربائية:** شركات [الأتمتة والمعلوماتية الصناعية](${L.auto}).`,
        `**منتج ستبيعه بالاشتراك:** [تطوير SaaS](${L.saasList}).`,
        `**شركة معلوماتية أعمّ:** [شركات المعلوماتية، مع معايير منشورة](${L.top}).`,
      ], after: [
        `ثم سبعة أسئلة، هي نفسها للجميع، ونحن منهم.`,
      ], ordered: [
        `**«افصلوا الشبكة ساعة. ماذا تُظهر الشاشة غداً؟»** فجوة، ثم قيم تصل. لا صفر.`,
        `**«كيف تثبتون أن مجموعكم صحيح؟»** الجواب الصحيح يبدأ بعدّادنا الرسمي.`,
        `**«ماذا يحدث إن تجاوز مجموع الحصص الكل؟»**`,
        `**«هل يستطيع برنامجكم إطفاء آلة؟»** في المتابعة، الجواب الصحيح: لا، لا يستطيع.`,
        `**«من يركّب المستشعرات، وبأي تأهيل؟»**`,
        `**«أرونا شهراً متوقعاً وشهراً مقيساً».**`,
        `**«سنتوقف. ماذا يبقى عندنا: القياسات، وجدول العدّادات، والكود؟»**`,
      ] },
      { heading: 'Symloop: أرسل إلينا قراءتين', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني البرامج على المقاس، وتطبيقات iOS وAndroid، ومنصات الويب، وSaaS، وأنظمة الذكاء الاصطناعي، ومنها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا. **هي تكتب البرنامج. أما العتاد فيضعه كهربائيّك المؤهَّل.**`,
        `وطريقة عملها أربع نقاط.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** السؤال، والخطوط، والتحققات، والصلاحيات، وما يحدث أثناء الانقطاع.`,
        `**عرض كل أسبوعين.** احضر مع من سيقرأ الشاشة.`,
        `**الكود والحسابات باسم العميل.** ولقاعدة أخرى، عن القياسات مثلاً، اطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يمكنك قراءته في مصدره.`,
      ], after: [
        `انظر إلى [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}). شيئان يكفيان: مؤشر المساء ومؤشر الصباح، وقائمة ما كان يجب أن يبقى مشتغلاً. وإن أجابت عشر قراءات في جدول حسابات عن سؤالك، فاحتفظ بالجدول.`,
      ] },
      { heading: 'أسئلة تُطرح أمام العدّاد', faq: [
        { q: 'كيف أحسب استهلاك الكهرباء لجهاز في البيت؟', a: `اضرب القدرة بالواط في ساعات الاستعمال، ثم اقسم على 1,000. مدفأة قدرتها 1,500 W تشتغل 4 ساعات: 6 kWh. ولجهاز يتوقف ويعود وحده، مثل الثلاجة، استعمل جهاز قياس صغيراً على المقبس طوال يوم. وللبيت كله، اقرأ العدّاد مساءً وصباحاً واطرح. لا حاجة إلى أي برنامج.` },
        { q: 'ما هو العدّاد الفرعي للكهرباء؟', a: `عدّاد تملكه أنت، يوضع على خط واحد من لوحتك: التبريد، أو الهواء المضغوط، أو طابق. مكانه بعد عدّاد المورّد، ولا يُستعمل للفاتورة. فائدته معرفة أي حصة من المجموع تذهب إلى أين. ويجب أن يختاره ويركّبه شخص مؤهَّل.` },
        { q: 'هل يمكن متابعة الاستهلاك من غير لمس لوحة الكهرباء؟', a: `نعم، للبداية. اقرأ مؤشر العدّاد الرسمي عند الإغلاق وعند الفتح، أو صوّره كل يوم في الساعة نفسها: تحصل على المجموع والنهار والليل. وجهاز القياس على المقبس يقيس جهازاً صغيراً. أما للفصل بين الخطوط فلا بد من مستشعرات في اللوحة، وهذا عمل شخص مؤهَّل والتيار مقطوع.` },
        { q: 'أي الخطوط نقيس أولاً؟', a: `أكبرها، وتلك التي تشتغل حين لا يكون أحد. في مثالنا المركّب، ثلاثة عدّادات فرعية على ستة خطوط، هي التبريد والهواء المضغوط والتكييف، تسمّي 74% من المجموع. وستكون حصصك مختلفة: يعطيها قياس مؤقت لمدة أسبوع يقوم به شخص مؤهَّل. وما لا يُقاس يُحسب بالطرح ويُعرض تحت عنوان «بلا اسم».` },
        { q: 'كم مرة يجب أن نقيس؟ وهل نحتاج إلى متابعة لحظية؟', a: `يتوقف ذلك على السؤال. قيمة في اليوم تكفي لمتابعة محل. وقيمة في الساعة تُظهر الليالي. وقيمة كل 10 دقائق بداية جيدة لورشة. وقيمة في الدقيقة تصلح لدراسة ضاغط. ومجموع الكيلوواط ساعة هو نفسه في كل الحالات: لا يتغير إلا دقة ما نراه.` },
        { q: 'ماذا يحدث للمتابعة عند انقطاع التيار أو الإنترنت؟', a: `تحفظ البوّابة القيم وترسلها لاحقاً. وتسمح لها بطارية صغيرة بتسجيل ساعة الانقطاع. وما لم يُقَس يجب أن يظهر فجوة، لا صفراً. وإن كان للعدّاد مؤشر، فالفرق بين ما قبل وما بعد يعيد الكمية الكاملة. قم بهذه التجربة قبل قبول أي نظام.` },
        { q: 'كيف أتابع عدة محلات أو وكالات وأقارن بينها؟', a: `اقرأ كل العدّادات بالطريقة نفسها، ثم قارن كل مكان بماضيه. وفيما بينها، اقسم على المساحة وعلى ساعات العمل، واجمع المهن المتشابهة: محل فيه فرن خبز لا يُقارن بمحل ملابس. وابدأ بإدخال الفواتير بفتراتها الحقيقية، بالكيلوواط ساعة في اليوم.` },
        { q: 'كيف نعرف أن أشغالنا خفّضت الاستهلاك فعلاً؟', a: `قارن بما كان ينبغي استهلاكه للنشاط نفسه، لا بالشهر الماضي. ابنِ قاعدة من الأشهر السابقة: جزء ثابت، وجزء يتبع الإنتاج أو الحرارة. في مثالنا، قراءة العدّاد نفسها، 27,000 kWh، أفضل من المتوقع مع 14,000 قطعة، وأسوأ مع 8,000. وإن كان الفارق أصغر من هامش عدم الدقة، فقل ذلك.` },
        { q: 'هل يمكن متابعة مولّد كهربائي وألواح شمسية أيضاً؟', a: `نعم، في أعمدة منفصلة. للمولّد: ساعات التشغيل، واللترات، والكيلوواط ساعة، والدارات التي يغذّيها. وللشمس: ما يُنتَج، وما يُستعمل في المكان، وما زال يُشترى. وإذا خُلطت هذه الأرقام أوهمت بانخفاض لا وجود له. أما شروط الربط والعقد فتُسأل عند المورّد.` },
        { q: 'هل يستطيع البرنامج شرح التعريفة أو الاعتراض على فاتورة كهرباء؟', a: `لا، واحذر من يعدك بذلك. يستطيع أن يُظهر هل تتفق كيلوواط ساعة الفاتورة مع قراءاتك أم لا، وأن يُخرج التواريخ والمؤشرات. أما التعريفة والعقد والغرامات والشكاوى فتُعالَج مع المورّد، سونلغاز للتوزيع، أو مع الإدارة المختصة. والعدّاد الرسمي هو المعتمد في الفاتورة.` },
        { q: 'ما فائدة الذكاء الاصطناعي في مراقبة استهلاك الكهرباء؟', a: `رصد ليلة غير مألوفة بين مئات الليالي، وشرحها في جملة، وتوقّع الغد من الرزنامة والأحوال الجوية، وقراءة فاتورة وملء الخانات ليتحقق منها شخص. ويجب ألا يطفئ شيئاً، ولا سيما غرفة تبريد، وألا يخترع قيمة ناقصة، وألا يجزم بعطل. هو يشير، والإنسان يذهب ليرى.` },
        { q: 'علامَ تتوقف ميزانية برنامج متابعة استهلاك الكهرباء؟', a: `على عدد أنواع العدّادات المطلوب قراءتها، أكثر من عددها. ثم على عدد المواقع، والعمل أثناء الانقطاعات، والربط بالإنتاج والفواتير، وصلاحيات الدخول، والتنبيهات، واللغات. والعتاد وتركيبه منفصلان. لا يستطيع أحد أن يجيب بجدّ من غير نطاق مكتوب. اطلبه، على أن تكون الخطوة الأولى خطاً واحداً وأسبوعاً واحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 5, text: 'المجموع نكتفي بملاحظته. أما الحصة فنتولاها.' },
      { after: 11, text: 'المنحنى يطرح سؤالاً. والإنسان يذهب ليأتي بالجواب.' },
      { after: 16, text: 'الفجوة تُرسم فجوة، لا صفراً أبداً.' },
    ],
    cta: { eyebrow: 'ورشتك وغرف تبريدك ومحلاتك', title: 'ما الذي يشتغل عندك في الثالثة صباحاً؟', body: 'اقرأ العدّاد هذا المساء عند الخروج، ثم غداً قبل تشغيل أي شيء. وأرسل إلينا المؤشرين وقائمة ما كان يجب أن يبقى مشتغلاً. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض كل أسبوعين، والكود والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.iot, kind: 'الأشياء المتصلة', name: 'اختيار شركة إنترنت الأشياء' },
      { href: L.froid, kind: 'التبريد', name: 'سلسلة التبريد وإثبات التسليم' },
      { href: L.gmao, kind: 'الصيانة', name: 'تسيير الصيانة الصناعية' },
      { href: L.tableau, kind: 'الأرقام', name: 'لوحة القيادة اللحظية' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'العمل حين تسقط الشبكة' },
      { href: L.multi, kind: 'SaaS', name: 'فصل زبائن البرنامج الواحد' },
    ] },
  },
};

const KEYWORDS = "suivi consommation électrique, suivi consommation électrique entreprise, suivi consommation énergétique, logiciel gestion énergie, logiciel suivi consommation énergétique, surveillance consommation électrique, application consommation électrique, compteur électrique connecté, sous-compteur électrique, facture électricité entreprise, suivi consommation en temps réel, electricity consumption tracking, energy monitoring software, energy management software Algeria, sub-metering, electricity monitoring app, حساب استهلاك الكهرباء, مراقبة استهلاك الكهرباء, برنامج متابعة استهلاك الكهرباء, عداد كهرباء ذكي, استهلاك الكهرباء في الجزائر, برنامج إدارة الطاقة";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
