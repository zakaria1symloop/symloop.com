import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause.mjs';

const SLUG = 'entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause';
const FIGURES = ['verifier', 'ligne', 'coupure', 'arrets'];
const DATE = '2026-11-29';
const I = (x) => '⁦' + x + '⁩';

const L = {
  iot: '/services/iot/',
  contact: '/contact/',
  gpao: '/logiciels-gestion-production-algerie/',
  top: '/automatisme-industriel-algerie/',
  topit: '/top-entreprises-informatiques-algerie/',
  suivi: '/blog/logiciel-de-gestion-de-production-gpao-algerie-2027-suivi-d-atelier-au-poste-arrets-machine-par-cause-trs-en-cours-ordres-de-fabrication/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  froid: '/blog/chaine-du-froid-algerie-2027-grossiste-pharma-agroalimentaire-sondes-alertes-preuve-de-livraison/',
  planif: '/blog/on-promet-des-delais-qu-on-ne-tient-pas-planification-de-production-application-algerie-2027-capacite-charge-goulot-date-promise-calculee/',
  tdb: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  livrer: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
};

const CONTENT = {
  fr: {
    kind: 'Entreprise IoT · Algérie · 2027', title: "Entreprise IoT en Algérie (2027) : comment choisir un intégrateur IoT industriel ; une ligne pilote mesurée une semaine, des capteurs sur les automates déjà en place, une coupure réseau qui ne perd rien, des arrêts comptés par cause",
    dek: "« Nous avons une ligne de conditionnement de quatre machines, en deux postes. Le rapport de poste dit que la ligne a tourné, mais la production du soir ne correspond jamais au plan, et personne ne sait dire pourquoi elle s'arrête. Trois prestataires nous proposent de “tout connecter” ; l'un veut d'abord changer nos automates. Comment choisir une entreprise IoT ? » Six questions à poser, et une semaine sur une seule ligne pour vérifier les réponses : capteurs sur l'existant, coupure réseau sans perte, arrêts comptés par cause.",
    publishedAt: 'Novembre 2026', readTime: '12 min de lecture', author: 'Symloop', about: ['Entreprise IoT en Algérie', 'Intégrateur IoT industriel', 'Capteurs connectés en usine', 'Ligne pilote', 'Coupure réseau et mémoire tampon', 'Arrêts par cause et TRS', 'Algérie 2027'],
    intro: [
      "**Réponse courte.** Pour choisir une entreprise IoT en Algérie, vérifiez six points : elle se branche sur les automates et la supervision déjà en place au lieu de les remplacer ; les relevés continuent d'être enregistrés pendant une coupure réseau, puis sont envoyés sans perte ; les données sont à votre nom et vous savez où elles sont stockées ; elle mesure une ligne pilote avant d'équiper l'usine ; l'écran de l'opérateur et celui du responsable sont pensés séparément ; l'entretien des capteurs, piles et étalonnage, est écrit dans l'offre. Le meilleur test tient en une semaine : une ligne équipée, ses arrêts comptés par cause, et une coupure réseau provoquée exprès qui ne perd aucun relevé. Dans l'exemple de cette page, la ligne passe de « personne ne sait pourquoi elle s'arrête » à 1 344 minutes d'arrêt rangées par cause, quand le rapport papier en notait 395.",
      "Cette page s'adresse aux directions d'usine, de production et de maintenance, aux responsables d'entrepôts, de réseaux de chambres froides et de sites d'eau ou d'énergie, en Algérie, qui veulent relier leurs machines et leurs capteurs à un logiciel, et aux fondatrices et fondateurs de la diaspora qui dirigent un site ici. La ligne, ses machines et ses chiffres sont un exemple construit. La page ne traite ni de la sécurité des machines ni d'aucune réglementation, et ne cite aucun prix.",
    ],
    sections: [
      { heading: "Six questions à poser à une entreprise IoT avant de signer", body: [
        "La figure met en face, pour chaque question, la réponse qui rassure et le signal d'alerte.",
      ], visual: 'verifier', after: [
        "**Les automates et la supervision en place.** Une ligne qui tourne a déjà ses automates, souvent une supervision (SCADA) et des écrans opérateur. Un intégrateur IoT industriel sérieux les lit tels qu'ils sont, par le protocole qu'ils offrent déjà (Modbus TCP ou OPC UA, par exemple, selon la marque et l'âge), en lecture seule : le programme de l'automate ne change pas, la supervision continue de fonctionner. Celui qui commence par « il faut tout remplacer » vend du matériel avant d'avoir mesuré quoi que ce soit. **Le réseau.** Demandez ce qui se passe si le lien tombe une heure : la bonne réponse est une passerelle qui garde les relevés et les renvoie, détaillée plus bas.",
        "**Les données.** Le contrat écrit à qui appartiennent les relevés, où ils sont stockés (sur un serveur chez vous ou chez un hébergeur que vous choisissez), comment les exporter, et ce qu'ils deviennent à la fin du contrat. Si un logiciel est développé pour vous, son code est livré dans votre dépôt. **Le pilote.** Une ligne mesurée une semaine avant d'équiper le reste. **Les écrans.** L'opérateur et le responsable n'ont pas les mêmes questions. **L'entretien.** Un capteur sans fil a une pile, une sonde de température se vérifie : qui le fait, et quand, doit être écrit.",
      ] },
      { heading: "Une ligne pilote : quatre machines, cinq points de mesure", body: [
        "La figure montre la ligne de l'exemple, une ligne de conditionnement de quatre machines en deux postes de huit heures, et ce que l'intégrateur y pose.",
      ], visual: 'ligne', after: [
        "**Trois machines parlent déjà.** La remplisseuse, la boucheuse et l'étiqueteuse ont un automate qui connaît leur état (marche, arrêt, défaut), leur cadence et leurs compteurs. On les lit, rien de plus. **Une machine ne dit rien.** L'encartonneuse est ancienne et n'a pas d'automate : on lui ajoute un capteur de passage qui compte les cartons et une pince de courant qui dit si le moteur tourne. Cinq points de mesure, posés sans arrêter la production.",
        "**La passerelle.** Un petit boîtier par ligne lit les cinq points toutes les dix secondes, horodate chaque relevé, le garde en mémoire et l'envoie au serveur. Elle lit et n'écrit jamais dans un automate. **Hors de l'usine.** Pour un entrepôt ou un réseau de chambres froides, la « ligne pilote » est une chambre ou un quai, avec ses sondes de température et ses portes ; pour un site d'eau ou d'énergie, une station et ses compteurs. La méthode est la même ; pour le froid, voir [la chaîne du froid sous sonde](" + L.froid + ").",
      ] },
      { heading: "Quarante minutes sans réseau, aucun relevé perdu", body: [
        "La figure suit deux heures de relevés de la ligne pilote, avec une coupure de quarante minutes provoquée exprès pendant l'essai.",
      ], visual: 'coupure', after: [
        "**Ce qui se passe.** De 9 h 50 à 10 h 30, le lien entre l'atelier et le serveur est coupé. La passerelle continue de lire les machines et garde 300, puis 600, 900 et 1 200 relevés. À 10 h 30, le lien revient : elle renvoie les 1 200 relevés en deux minutes, chacun avec son heure d'origine. Sur les deux heures, 3 600 relevés sur 3 600 arrivent. Les deux arrêts survenus pendant la coupure, un micro-arrêt de l'étiqueteuse et une attente de matière de la remplisseuse, apparaissent à leur heure réelle.",
        "**Comment c'est construit.** L'heure est prise par la passerelle, pas à l'arrivée au serveur ; chaque relevé porte un numéro de séquence, si bien qu'un relevé renvoyé deux fois n'est compté qu'une ; la mémoire est dimensionnée pour la plus longue coupure qu'on veut tenir, 72 heures dans l'exemple. C'est le même principe que pour une application de terrain, voir [l'application hors ligne et la synchronisation](" + L.horsligne + "). **À tester, pas à croire.** Pendant la semaine pilote, débranchez le câble une heure, puis comptez.",
      ] },
      { heading: "Une semaine d'arrêts : de « personne ne sait » aux causes", body: [
        "La figure montre la semaine de la ligne pilote, cinq jours de deux postes, 4 800 minutes prévues, et les minutes d'arrêt, d'abord sans cause, puis par cause.",
      ], visual: 'arrets', after: [
        "**Le premier jour.** Les capteurs voient chaque arrêt, son début et sa fin, mais pas sa cause : c'est une barre grise. **La cause.** À la reprise, l'écran de la ligne demande à l'opérateur de choisir la cause dans une liste de six, en une touche ; les arrêts de moins de cinq minutes se classent seuls comme micro-arrêts. En fin de semaine : 1 344 minutes d'arrêt, 183 arrêts. Changement de format 410 minutes, attente de matière 352, micro-arrêts 284, panne 236, non renseigné 62. Le rapport de poste papier de la même semaine notait 395 minutes.",
        "**Le TRS.** Le taux de rendement synthétique multiplie la disponibilité (le temps où la ligne tourne sur le temps prévu), la performance (la cadence réelle sur la cadence nominale) et la qualité (les bonnes pièces sur les pièces produites). Ici 72 % × 88 % × 97 %, soit 61 % : une première mesure, pas un objectif. **Ce que la semaine change.** Changements de format et attente de matière font 57 % des arrêts ; aucun des deux ne se règle avec un capteur de plus. Le premier relève de la méthode de changement, le second de l'approvisionnement de la ligne et du [planning de production](" + L.planif + "). Le suivi complet d'un atelier, ordres de fabrication et en-cours compris, est traité dans [le logiciel de gestion de production](" + L.suivi + ").",
      ] },
      { heading: "Ce que voit l'opérateur, ce que voit le responsable", body: [
        "Un même relevé ne sert pas les mêmes personnes. Un intégrateur qui montre un seul tableau de bord à tout le monde n'a pas encore parlé à l'atelier.",
      ], after: [
        "**L'opérateur**, au bord de la ligne, sur un écran ou une tablette : l'état de sa machine, l'arrêt en cours et le choix de sa cause, la production du poste face à l'objectif, et les alarmes qui demandent un geste tout de suite, par exemple une température de chambre froide hors plage ou une pression qui chute. Peu de chiffres, gros, lisibles à trois mètres, en arabe et en français. Cet écran est servi par la passerelle : il fonctionne même quand le réseau vers le serveur est coupé.",
        "**Le responsable**, au bureau ou sur son téléphone : les arrêts par cause et par semaine, le TRS par ligne et par poste, l'historique des alarmes et le temps de réaction, la comparaison entre lignes. Chaque chiffre a une définition écrite et affiche l'heure de son dernier relevé, voir [le tableau de bord temps réel](" + L.tdb + "). **Les alertes.** Une alarme va à la personne de garde, pas à tout le monde ; sans réponse, elle remonte au niveau suivant.",
      ] },
      { heading: "Les meilleures entreprises IoT et d'automatisme en Algérie", body: [
        "Il n'existe pas de classement officiel des entreprises IoT en Algérie. Les métiers diffèrent : certaines entreprises programment des automates et installent la supervision, d'autres fabriquent des armoires ou fournissent l'instrumentation, d'autres relient l'atelier à un logiciel. Le bon choix dépend de la marque d'automates déjà installée, du secteur et du besoin.",
      ], after: [
        "**Où chercher.** Notre [Top des entreprises d'automatisme et d'informatique industrielle en Algérie](" + L.top + ") présente des sociétés vérifiées sur leur propre site, avec la ville, les services et les marques citées, sans classement entre elles. Pour un projet qui est surtout du logiciel, plateforme, application ou intégration, voir [le Top des entreprises informatiques en Algérie](" + L.topit + "). **Les critères.** Des références dans votre secteur et la visite d'une installation ; la connaissance de la marque de vos automates ; les six questions ci-dessus, avec des réponses écrites ; un pilote mesuré avant tout engagement sur l'usine entière.",
        "**Symloop, une des options.** Symloop est une société de logiciel à Alger et à Sétif. Sa [page IoT](" + L.iot + ") décrit des capteurs de production, la surveillance de l'état des équipements, des tableaux de bord de TRS et l'intégration aux automates et à la supervision existants, avec une même équipe sur le matériel, le micrologiciel, le cloud et les applications, des mises à jour et un diagnostic à distance. Chaque projet part d'un périmètre écrit ; le code est livré dans le dépôt du client ; une démonstration a lieu toutes les deux semaines, voir [livrer une application sans la casser](" + L.livrer + ") ; plus de 100 projets ont été livrés. Pour programmer des automates neufs ou câbler une armoire, un intégrateur en automatisme de la liste est souvent le bon interlocuteur, et les deux peuvent travailler ensemble.",
      ] },
      { heading: "Après la semaine pilote : étendre, entretenir, garder la main", body: [
        "La semaine pilote se termine par une décision écrite : étendre, corriger ou arrêter.",
      ], after: [
        "**Étendre.** Ligne par ligne, chaque nouvelle ligne avec sa semaine de mesure, la même liste de causes et la même définition du TRS, pour que les lignes se comparent. Les relevés rejoignent ensuite les autres logiciels de l'entreprise, [gestion de production](" + L.gpao + ") ou maintenance. **Entretenir.** Le niveau des piles des capteurs sans fil s'affiche sur l'écran du responsable et leur remplacement se planifie avant qu'elles ne soient vides ; les sondes de température se vérifient contre une référence, à l'intervalle fixé par votre service qualité ; quelques capteurs de rechange restent en stock ; le contrat dit qui intervient et sous quel délai.",
        "**Garder la main.** Les accès, le serveur, la base de données et le code sont à votre nom : si l'intégrateur disparaît demain, une autre équipe doit pouvoir reprendre. **Ce que l'IoT ne remplace pas.** Le chef d'atelier qui décide de la méthode de changement, le magasin qui alimente la ligne, la maintenance qui répare : les capteurs leur donnent des minutes là où il n'y avait que des impressions.",
      ], list: [
        "**Ce que vous recevez** : la lecture des automates en place, des capteurs sur les machines qui n'en ont pas, une passerelle par ligne qui tient les coupures, le serveur et la base à votre nom, l'écran de l'opérateur avec le choix de la cause, l'écran du responsable avec les arrêts par cause, le TRS et les alarmes, les exports.",
        "**Ce que l'usine évite** : remplacer des automates qui marchent, des données perdues à chaque coupure, une plateforme dont on ne peut rien sortir, des capteurs posés partout avant d'avoir mesuré une ligne, des piles vides que personne ne voit.",
        "**Ce qui est mesuré** : minutes d'arrêt par cause, nombre d'arrêts, micro-arrêts, TRS et ses trois facteurs, relevés reçus sur relevés attendus, durée des coupures, alarmes et temps de réaction, niveau des piles.",
        "**Ce que fait Symloop** : le périmètre écrit, la lecture des automates et de la supervision en place, les capteurs et la passerelle, la mémoire en cas de coupure, les écrans en arabe et en français, la semaine pilote mesurée, le code dans votre dépôt et une démonstration toutes les deux semaines. Le choix d'automates neufs et la programmation des machines restent à vos automaticiens.",
      ], faq: [
        { q: "Comment choisir une entreprise IoT en Algérie ?", a: "En vérifiant six points : elle lit les automates et la supervision en place au lieu de les remplacer, elle garde les relevés pendant une coupure réseau, les données sont à votre nom avec un lieu de stockage écrit, elle commence par une ligne pilote mesurée, elle sépare l'écran de l'opérateur et celui du responsable, et l'entretien des capteurs est écrit." },
        { q: "Qu'est-ce qu'un intégrateur IoT industriel ?", a: "Une entreprise qui relie les machines et les capteurs d'un site à un logiciel : elle lit les automates, pose des capteurs là où il en manque, installe des passerelles, stocke les relevés et construit les écrans et les alertes." },
        { q: "Faut-il remplacer nos automates pour connecter l'usine ?", a: "Non, dans la plupart des cas. Les automates en place se lisent par le protocole qu'ils offrent déjà, en lecture seule, sans changer leur programme. Seules les machines sans automate reçoivent des capteurs." },
        { q: "Que se passe-t-il quand le réseau coupe ?", a: "La passerelle de la ligne continue de lire les machines, garde les relevés horodatés en mémoire et les renvoie au retour du réseau. Chaque relevé porte un numéro de séquence, ce qui évite les doublons." },
        { q: "À qui appartiennent les données des capteurs ?", a: "À vous, si le contrat l'écrit : propriété des relevés, lieu de stockage, format d'export et sort des données à la fin du contrat. Demandez-le avant de signer." },
        { q: "Pourquoi commencer par une ligne pilote ?", a: "Parce qu'une semaine sur une ligne montre ce que vaut l'intégrateur : la lecture des automates, la tenue des coupures, les causes d'arrêt, les écrans. On étend ensuite ligne par ligne, avec la même méthode." },
        { q: "Qu'est-ce que le TRS ?", a: "Le taux de rendement synthétique, OEE en anglais : disponibilité × performance × qualité. Les capteurs donnent la disponibilité et la cadence ; les rebuts viennent de l'automate ou d'une saisie." },
        { q: "Peut-on connecter une machine ancienne sans automate ?", a: "Oui : un capteur de passage compte les pièces et une pince de courant dit si le moteur tourne. Cela suffit pour compter les arrêts et la cadence." },
        { q: "Qui entretient les capteurs ?", a: "Celui que le contrat désigne. Le niveau des piles s'affiche, le remplacement se planifie, les sondes se vérifient contre une référence à l'intervalle fixé par votre service qualité, et des capteurs de rechange restent en stock." },
        { q: "Quelles sont les meilleures entreprises IoT en Algérie ?", a: "Il n'existe pas de classement officiel. Notre Top des entreprises d'automatisme et d'informatique industrielle présente des sociétés vérifiées sur leur propre site, sans classement entre elles ; le bon choix dépend de vos automates, de votre secteur et de votre besoin." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "Seule la machine qui ne dit rien reçoit des capteurs." },
      { after: 3, text: "Le papier voyait 395 minutes d'arrêt ; les capteurs en ont compté 1 344." },
    ],
    cta: { eyebrow: "Dites-nous combien de lignes vous avez, quels automates et quel réseau : nous commençons par une ligne pilote", title: "Des arrêts que personne n'explique, des automates qu'on vous propose de remplacer, des données perdues à chaque coupure, des chambres froides sans alerte, ou un site que vous pilotez en Algérie depuis la France", body: "Symloop construit le logiciel qui relie vos machines : lecture des automates en place, capteurs, passerelle qui tient les coupures, écrans de l'opérateur et du responsable, en arabe et en français. Décrivez-nous vos lignes et vos outils." },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid/', kind: '2027', name: 'Suivre la consommation électrique : partager avant d’économiser' },
      { href: L.iot, kind: 'Service', name: 'IoT industriel : ce que Symloop construit' },
      { href: L.top, kind: 'Liste vérifiée', name: 'Top entreprises d’automatisme et d’informatique industrielle en Algérie' },
      { href: '/entreprises-domotique-iot-algerie/', kind: 'Liste vérifiée', name: 'Domotique et objets connectés en Algérie : les entreprises' },
      { href: L.topit, kind: 'Liste vérifiée', name: 'Top entreprises informatiques en Algérie' },
      { href: L.gpao, kind: 'Logiciels', name: 'Logiciels de gestion de production en Algérie' },
      { href: L.suivi, kind: '2027', name: 'GPAO : suivi d’atelier, arrêts par cause, TRS' },
      { href: L.horsligne, kind: '2027', name: 'Application hors ligne et synchronisation' },
      { href: L.froid, kind: '2027', name: 'Chaîne du froid : sondes et alertes' },
      { href: L.contact, kind: 'Contact', name: 'Décrire votre ligne pilote' },
    ] },
  },
  en: {
    kind: 'IoT company · Algeria · 2027', title: "IoT company in Algeria (2027): how to choose an industrial IoT integrator; one pilot line measured for a week, sensors on the PLCs already in place, a network cut that loses nothing, stops counted by cause",
    dek: "“We run a packaging line of four machines, in two shifts. The shift report says the line ran, but the evening output never matches the plan, and nobody can say why it stops. Three providers offer to ‘connect everything’; one wants to replace our PLCs first. How do we choose an IoT company?” Six questions to ask, and one week on a single line to check the answers: sensors on what exists, a network cut with no loss, stops counted by cause.",
    publishedAt: 'November 2026', readTime: '12 min read', author: 'Symloop', about: ['IoT company in Algeria', 'Industrial IoT integrator', 'Connected sensors in the plant', 'Pilot line', 'Network cut and buffering', 'Stops by cause and OEE', 'Algeria 2027'],
    intro: [
      "**Short answer.** To choose an IoT company in Algeria, check six points: it plugs into the PLCs and supervision already in place instead of replacing them; readings keep being recorded during a network cut, then are sent with no loss; the data is in your name and you know where it is stored; it measures one pilot line before equipping the plant; the operator’s screen and the manager’s are designed apart; sensor maintenance, batteries and calibration, is written into the offer. The best test fits in one week: one line equipped, its stops counted by cause, and a network cut caused on purpose that loses no reading. In this page’s example, the line goes from “nobody knows why it stops” to 1,344 minutes of stops ranked by cause, where the paper report noted 395.",
      "This page is for plant, production and maintenance managers, for people running warehouses, cold-room networks and water or energy sites in Algeria who want their machines and sensors connected to software, and for diaspora founders who run a site here. The line, its machines and its figures are a constructed example. The page covers neither machine safety nor any regulation, and quotes no price.",
    ],
    sections: [
      { heading: "Six questions to ask an IoT company before signing", body: [
        "The figure sets, for each question, the reassuring answer against the warning sign.",
      ], visual: 'verifier', after: [
        "**The PLCs and supervision in place.** A running line already has its PLCs, often a supervision system (SCADA) and operator screens. A serious industrial IoT integrator reads them as they are, through the protocol they already offer (Modbus TCP or OPC UA, for instance, depending on brand and age), read only: the PLC program does not change, the supervision keeps working. Whoever starts with “everything must be replaced” is selling hardware before measuring anything. **The network.** Ask what happens if the link drops for an hour: the right answer is a gateway that keeps the readings and replays them, detailed below.",
        "**The data.** The contract states who owns the readings, where they are stored (on a server on your premises or at a host you choose), how to export them, and what becomes of them when the contract ends. If software is developed for you, its code is delivered in your repository. **The pilot.** One line measured for a week before equipping the rest. **The screens.** The operator and the manager do not ask the same questions. **Maintenance.** A wireless sensor has a battery, a temperature probe needs checking: who does it, and when, must be written down.",
      ] },
      { heading: "One pilot line: four machines, five measuring points", body: [
        "The figure shows the example line, a packaging line of four machines in two eight-hour shifts, and what the integrator installs on it.",
      ], visual: 'ligne', after: [
        "**Three machines already talk.** The filler, the capper and the labeller have a PLC that knows their state (running, stopped, fault), their rate and their counters. They are read, nothing more. **One machine says nothing.** The case packer is old and has no PLC: it gets a presence sensor that counts cartons and a current clamp that tells whether the motor runs. Five measuring points, installed without stopping production.",
        "**The gateway.** A small box per line reads the five points every ten seconds, time-stamps each reading, keeps it in memory and sends it to the server. It reads and never writes to a PLC. **Beyond the plant.** For a warehouse or a cold-room network, the “pilot line” is one room or one dock, with its temperature probes and doors; for a water or energy site, one station and its meters. The method is the same; for cold storage, see [the cold chain under probes](" + L.froid + ").",
      ] },
      { heading: "Forty minutes without network, no reading lost", body: [
        "The figure follows two hours of readings on the pilot line, with a forty-minute cut caused on purpose during the trial.",
      ], visual: 'coupure', after: [
        "**What happens.** From 09:50 to 10:30, the link between the shop floor and the server is down. The gateway keeps reading the machines and holds 300, then 600, 900 and 1,200 readings. At 10:30 the link returns: it replays the 1,200 readings in two minutes, each with its original time. Over the two hours, 3,600 readings out of 3,600 arrive. The two stops that occurred during the cut, a micro-stop on the labeller and the filler waiting for material, appear at their real time.",
        "**How it is built.** The time is taken by the gateway, not on arrival at the server; each reading carries a sequence number, so a reading sent twice is counted once; the memory is sized for the longest cut you want to ride out, 72 hours in the example. It is the same principle as for a field application, see [offline applications and synchronisation](" + L.horsligne + "). **Test it, don’t take it on trust.** During the pilot week, unplug the cable for an hour, then count.",
      ] },
      { heading: "One week of stops: from “nobody knows” to causes", body: [
        "The figure shows the pilot line’s week, five days of two shifts, 4,800 minutes planned, and the minutes of stops, first with no cause, then by cause.",
      ], visual: 'arrets', after: [
        "**Day one.** The sensors see every stop, its start and its end, but not its cause: it is a grey bar. **The cause.** On restart, the line screen asks the operator to pick the cause from a list of six, with one touch; stops under five minutes classify themselves as micro-stops. At the end of the week: 1,344 minutes of stops, 183 stops. Changeover 410 minutes, waiting for material 352, micro-stops 284, breakdown 236, not filled in 62. The paper shift report for the same week noted 395 minutes.",
        "**OEE.** Overall equipment effectiveness multiplies availability (the time the line runs over the time planned), performance (the actual rate over the nominal rate) and quality (good parts over parts produced). Here 72% × 88% × 97%, that is 61%: a first measurement, not a target. **What the week changes.** Changeovers and waiting for material make 57% of the stops; neither is fixed with one more sensor. The first belongs to the changeover method, the second to how the line is supplied and to [production planning](" + L.planif + "). Full shop-floor tracking, work orders and work in progress included, is covered in [production management software](" + L.suivi + ").",
      ] },
      { heading: "What the operator sees, what the manager sees", body: [
        "The same reading does not serve the same people. An integrator who shows one dashboard to everyone has not yet talked to the shop floor.",
      ], after: [
        "**The operator**, at the line, on a screen or a tablet: the state of their machine, the current stop and the choice of its cause, the shift’s output against the target, and the alarms that call for action now, for instance a cold-room temperature out of range or a pressure dropping. Few figures, large, readable from three metres, in Arabic and French. This screen is served by the gateway: it works even when the network to the server is down.",
        "**The manager**, at the office or on their phone: stops by cause and by week, OEE per line and per shift, alarm history and response time, comparison between lines. Each figure has a written definition and shows the time of its latest reading, see [the real-time dashboard](" + L.tdb + "). **Alerts.** An alarm goes to the person on duty, not to everyone; with no answer, it escalates to the next level.",
      ] },
      { heading: "The best IoT and automation companies in Algeria", body: [
        "There is no official ranking of IoT companies in Algeria. The trades differ: some companies program PLCs and install supervision, others build control panels or supply instrumentation, others connect the shop floor to software. The right choice depends on the PLC brand already installed, the sector and the need.",
      ], after: [
        "**Where to look.** Our [Top industrial automation and industrial IT companies in Algeria](" + L.top + ") presents companies verified on their own sites, with the city, services and brands named, with no ranking between them. For a project that is mostly software, platform, application or integration, see [the Top IT companies in Algeria](" + L.topit + "). **The criteria.** References in your sector and a visit to an installation; knowledge of your PLC brand; the six questions above, with written answers; a measured pilot before any commitment on the whole plant.",
        "**Symloop, one of the options.** Symloop is a software company in Algiers and Sétif. Its [IoT page](" + L.iot + ") describes production sensors, equipment health monitoring, OEE dashboards and integration with existing PLCs and supervision, with one team across hardware, firmware, cloud and applications, remote updates and remote diagnostics. Every project starts from a written scope; the code is delivered in the client’s repository; there is a demo every two weeks, see [shipping an application without breaking it](" + L.livrer + "); more than 100 projects have been delivered. To program new PLCs or wire a control panel, an automation integrator from the list is often the right contact, and the two can work together.",
      ] },
      { heading: "After the pilot week: extend, maintain, stay in control", body: [
        "The pilot week ends with a written decision: extend, correct or stop.",
      ], after: [
        "**Extend.** Line by line, each new line with its week of measurement, the same list of causes and the same OEE definition, so that lines can be compared. The readings then join the company’s other software, [production management](" + L.gpao + ") or maintenance. **Maintain.** The battery level of wireless sensors shows on the manager’s screen and replacement is planned before they run flat; temperature probes are checked against a reference, at the interval set by your quality team; a few spare sensors stay in stock; the contract says who intervenes and within what time.",
        "**Stay in control.** Access, server, database and code are in your name: if the integrator disappears tomorrow, another team must be able to take over. **What IoT does not replace.** The shop-floor manager who decides the changeover method, the store that supplies the line, the maintenance team that repairs: the sensors give them minutes where there were only impressions.",
      ], list: [
        "**What you receive**: reading of the PLCs in place, sensors on the machines that have none, one gateway per line that rides out cuts, the server and database in your name, the operator screen with the choice of cause, the manager screen with stops by cause, OEE and alarms, exports.",
        "**What the plant avoids**: replacing PLCs that work, data lost at every cut, a platform nothing can be taken out of, sensors installed everywhere before one line is measured, flat batteries nobody sees.",
        "**What is measured**: minutes of stops by cause, number of stops, micro-stops, OEE and its three factors, readings received over readings expected, duration of cuts, alarms and response time, battery levels.",
        "**What Symloop does**: the written scope, reading the PLCs and supervision in place, sensors and gateway, memory during cuts, screens in Arabic and French, the measured pilot week, the code in your repository and a demo every two weeks. Choosing new PLCs and programming the machines remain with your automation engineers.",
      ], faq: [
        { q: "How do you choose an IoT company in Algeria?", a: "By checking six points: it reads the PLCs and supervision in place instead of replacing them, it keeps readings during a network cut, the data is in your name with a written storage place, it starts with a measured pilot line, it keeps the operator’s screen apart from the manager’s, and sensor maintenance is written down." },
        { q: "What is an industrial IoT integrator?", a: "A company that connects a site’s machines and sensors to software: it reads the PLCs, installs sensors where they are missing, sets up gateways, stores the readings and builds the screens and alerts." },
        { q: "Do we have to replace our PLCs to connect the plant?", a: "No, in most cases. The PLCs in place are read through the protocol they already offer, read only, without changing their program. Only machines without a PLC get sensors." },
        { q: "What happens when the network drops?", a: "The line gateway keeps reading the machines, holds the time-stamped readings in memory and replays them when the network returns. Each reading carries a sequence number, which prevents duplicates." },
        { q: "Who owns the sensor data?", a: "You do, if the contract says so: ownership of the readings, storage place, export format and what becomes of the data when the contract ends. Ask before signing." },
        { q: "Why start with a pilot line?", a: "Because one week on one line shows what the integrator is worth: reading the PLCs, riding out cuts, stop causes, screens. You then extend line by line, with the same method." },
        { q: "What is OEE?", a: "Overall equipment effectiveness, TRS in French: availability × performance × quality. The sensors give availability and rate; rejects come from the PLC or from an entry." },
        { q: "Can an old machine without a PLC be connected?", a: "Yes: a presence sensor counts the parts and a current clamp tells whether the motor runs. That is enough to count stops and rate." },
        { q: "Who maintains the sensors?", a: "Whoever the contract names. Battery levels are displayed, replacement is planned, probes are checked against a reference at the interval set by your quality team, and spare sensors stay in stock." },
        { q: "What are the best IoT companies in Algeria?", a: "There is no official ranking. Our Top industrial automation and industrial IT companies presents companies verified on their own sites, with no ranking between them; the right choice depends on your PLCs, your sector and your need." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "Only the machine that says nothing gets sensors." },
      { after: 3, text: "Paper saw 395 minutes of stops; the sensors counted 1,344." },
    ],
    cta: { eyebrow: "Tell us how many lines you have, which PLCs and which network: we start with one pilot line", title: "Stops nobody can explain, PLCs you are told to replace, data lost at every cut, cold rooms with no alert, or a site you run in Algeria from France", body: "Symloop builds the software that connects your machines: reading the PLCs in place, sensors, a gateway that rides out cuts, operator and manager screens, in Arabic and French. Describe your lines and your tools." },
    related: { label: 'Read also', items: [
      { href: '/blog/suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid/', kind: '2027', name: 'Electricity consumption tracking: divide before you save' },
      { href: L.iot, kind: 'Service', name: 'Industrial IoT: what Symloop builds' },
      { href: L.top, kind: 'Verified list', name: 'Top industrial automation and industrial IT companies in Algeria' },
      { href: '/entreprises-domotique-iot-algerie/', kind: 'Verified list', name: 'Smart home and connected objects in Algeria: the companies' },
      { href: L.topit, kind: 'Verified list', name: 'Top IT companies in Algeria' },
      { href: L.gpao, kind: 'Software', name: 'Production management software in Algeria' },
      { href: L.suivi, kind: '2027', name: 'Production software: shop-floor tracking, stops by cause, OEE' },
      { href: L.horsligne, kind: '2027', name: 'Offline applications and synchronisation' },
      { href: L.froid, kind: '2027', name: 'Cold chain: probes and alerts' },
      { href: L.contact, kind: 'Contact', name: 'Describe your pilot line' },
    ] },
  },
  ar: {
    kind: 'شركة إنترنت الأشياء · الجزائر · 2027', title: "شركة إنترنت الأشياء في الجزائر (2027): كيف تختار مُدمِج إنترنت الأشياء الصناعي؛ خط تجريبي يُقاس أسبوعاً، مستشعرات على الآلات المبرمجة الموجودة، انقطاع شبكة لا يُضيع شيئاً، وتوقفات محسوبة حسب السبب",
    dek: "«عندنا خط تعبئة من أربع آلات، في فترتي عمل. تقرير الفترة يقول إن الخط اشتغل، لكن إنتاج المساء لا يطابق البرنامج أبداً، ولا أحد يستطيع أن يقول لماذا يتوقف. ثلاثة مقدّمي خدمات يقترحون علينا “ربط كل شيء”؛ وأحدهم يريد أولاً تغيير آلاتنا المبرمجة. كيف نختار شركة إنترنت الأشياء؟» ستة أسئلة تُطرح، وأسبوع على خط واحد للتحقق من الأجوبة: مستشعرات على الموجود، انقطاع شبكة دون ضياع، وتوقفات محسوبة حسب السبب.",
    publishedAt: 'نوفمبر 2026', readTime: '12 دقيقة قراءة', author: 'Symloop', about: ['شركة إنترنت الأشياء في الجزائر', 'مُدمِج إنترنت الأشياء الصناعي', 'المستشعرات المتصلة في المصنع', 'الخط التجريبي', 'انقطاع الشبكة والذاكرة المؤقتة', 'التوقفات حسب السبب ومردود التجهيزات', 'الجزائر 2027'],
    intro: [
      "**الجواب المختصر.** لاختيار شركة إنترنت الأشياء في الجزائر، تحقّقوا من ست نقاط: أن تتصل بالآلات المبرمجة وبنظام الإشراف الموجودين بدل استبدالهما؛ أن تستمر القراءات في التسجيل أثناء انقطاع الشبكة ثم تُرسَل دون ضياع؛ أن تكون البيانات باسمكم وأن تعرفوا أين تُخزَّن؛ أن تقيس خطاً تجريبياً قبل تجهيز المصنع؛ أن تُصمَّم شاشة المشغّل وشاشة المسؤول كلٌّ على حدة؛ وأن تكون صيانة المستشعرات، البطاريات والمعايرة، مكتوبة في العرض. وأفضل اختبار يتم في أسبوع: خط واحد مجهَّز، توقفاته محسوبة حسب السبب، وانقطاع شبكة مقصود لا يُضيع أي قراءة. وفي مثال هذه الصفحة، ينتقل الخط من «لا أحد يعرف لماذا يتوقف» إلى " + I('1 344') + " دقيقة توقف مرتبة حسب السبب، بينما سجّل التقرير الورقي 395 دقيقة فقط.",
      "هذه الصفحة موجّهة إلى مديري المصانع والإنتاج والصيانة، وإلى مسؤولي المستودعات وشبكات غرف التبريد ومواقع المياه أو الطاقة، في الجزائر، الذين يريدون ربط آلاتهم ومستشعراتهم ببرنامج، وإلى مؤسِّسات ومؤسِّسي الجالية الذين يديرون موقعاً هنا. الخط وآلاته وأرقامه مثال مركَّب. والصفحة لا تتناول سلامة الآلات ولا أي تنظيم، ولا تذكر أي سعر.",
    ],
    sections: [
      { heading: "ستة أسئلة تُطرح على شركة إنترنت الأشياء قبل التوقيع", body: [
        "الشكل يضع، لكل سؤال، الجواب المطمئن مقابل إشارة الإنذار.",
      ], visual: 'verifier', after: [
        "**الآلات المبرمجة ونظام الإشراف الموجودان.** خط يعمل له أصلاً آلاته المبرمجة، وغالباً نظام إشراف " + I('(SCADA)') + " وشاشات تشغيل. والمُدمِج الجادّ لإنترنت الأشياء الصناعي يقرؤها كما هي، بالبروتوكول الذي توفّره أصلاً (مثل " + I('Modbus TCP') + " أو " + I('OPC UA') + " حسب العلامة والعمر)، قراءة فقط: برنامج الآلة لا يتغيّر، ونظام الإشراف يواصل العمل. ومن يبدأ بعبارة «يجب استبدال كل شيء» يبيع عتاداً قبل أن يقيس أي شيء. **الشبكة.** اسألوا ماذا يحدث إذا انقطع الاتصال ساعة: الجواب الصحيح بوابة تحفظ القراءات وتعيد إرسالها، كما هو مفصّل أدناه.",
        "**البيانات.** العقد يكتب لمن تعود القراءات، وأين تُخزَّن (على خادم عندكم أو عند مستضيف تختارونه)، وكيف تُصدَّر، وما مصيرها عند نهاية العقد. وإذا طُوِّر برنامج لكم، يُسلَّم كوده في مستودعكم. **التجربة.** خط واحد يُقاس أسبوعاً قبل تجهيز الباقي. **الشاشات.** المشغّل والمسؤول لا يطرحان الأسئلة نفسها. **الصيانة.** المستشعر اللاسلكي له بطارية، ومسبار الحرارة يحتاج إلى تحقق: من يقوم بذلك، ومتى، يجب أن يكون مكتوباً.",
      ] },
      { heading: "خط تجريبي: أربع آلات، وخمس نقاط قياس", body: [
        "الشكل يبيّن خط المثال، خط تعبئة من أربع آلات في فترتين من ثماني ساعات، وما يركّبه المُدمِج عليه.",
      ], visual: 'ligne', after: [
        "**ثلاث آلات تتكلم أصلاً.** آلة الملء وآلة الإغلاق وآلة الملصقات فيها آلة مبرمجة تعرف حالتها (تشغيل، توقف، خلل) ووتيرتها وعدّاداتها. تُقرأ، لا أكثر. **آلة لا تقول شيئاً.** آلة التعليب قديمة ولا آلة مبرمجة فيها: يُضاف إليها مستشعر مرور يعدّ الكراتين وملقط تيار يبيّن هل المحرك يدور. خمس نقاط قياس، تُركَّب دون إيقاف الإنتاج.",
        "**البوابة.** علبة صغيرة لكل خط تقرأ النقاط الخمس كل عشر ثوانٍ، تؤرّخ كل قراءة، تحفظها في الذاكرة وترسلها إلى الخادم. تقرأ ولا تكتب أبداً في آلة مبرمجة. **خارج المصنع.** في مستودع أو شبكة غرف تبريد، «الخط التجريبي» غرفة واحدة أو رصيف واحد، بمسابير الحرارة والأبواب؛ وفي موقع مياه أو طاقة، محطة واحدة وعدّاداتها. والطريقة نفسها؛ وللتبريد انظروا [سلسلة التبريد تحت المسابير](" + L.froid + ").",
      ] },
      { heading: "أربعون دقيقة دون شبكة، ولا قراءة ضائعة", body: [
        "الشكل يتابع ساعتين من قراءات الخط التجريبي، مع انقطاع من أربعين دقيقة أُحدث عمداً أثناء التجربة.",
      ], visual: 'coupure', after: [
        "**ما يحدث.** من " + I('09:50') + " إلى " + I('10:30') + "، الاتصال بين الورشة والخادم مقطوع. البوابة تواصل قراءة الآلات وتحفظ 300، ثم 600، 900 و" + I('1 200') + " قراءة. عند " + I('10:30') + " يعود الاتصال: فتعيد إرسال القراءات الـ" + I('1 200') + " في دقيقتين، كل واحدة بوقتها الأصلي. وعلى مدى الساعتين، تصل " + I('3 600') + " قراءة من " + I('3 600') + ". والتوقفان اللذان وقعا أثناء الانقطاع، توقف قصير لآلة الملصقات وانتظار مادة لآلة الملء، يظهران في وقتهما الحقيقي.",
        "**كيف يُبنى ذلك.** الوقت تأخذه البوابة، لا الخادم عند الوصول؛ وكل قراءة تحمل رقماً تسلسلياً، فالقراءة المُرسَلة مرتين تُحسَب مرة واحدة؛ والذاكرة تُحسَب لأطول انقطاع نريد تحمّله، 72 ساعة في المثال. وهو المبدأ نفسه في التطبيق الميداني، انظروا [التطبيق دون شبكة والمزامنة](" + L.horsligne + "). **يُختبَر ولا يُصدَّق.** أثناء الأسبوع التجريبي، انزعوا الكابل ساعة، ثم عدّوا.",
      ] },
      { heading: "أسبوع من التوقفات: من «لا أحد يعرف» إلى الأسباب", body: [
        "الشكل يبيّن أسبوع الخط التجريبي، خمسة أيام من فترتين، " + I('4 800') + " دقيقة مبرمجة، ودقائق التوقف، أولاً دون سبب، ثم حسب السبب.",
      ], visual: 'arrets', after: [
        "**اليوم الأول.** المستشعرات ترى كل توقف، بدايته ونهايته، لكن لا ترى سببه: إنه شريط رمادي. **السبب.** عند الاستئناف، تطلب شاشة الخط من المشغّل اختيار السبب من قائمة من ستة، بلمسة واحدة؛ والتوقفات الأقل من خمس دقائق تُصنَّف وحدها كتوقفات قصيرة. وفي نهاية الأسبوع: " + I('1 344') + " دقيقة توقف، و183 توقفاً. تغيير المقاس 410 دقائق، انتظار المادة 352، توقفات قصيرة 284، أعطال 236، وغير مصرَّح 62. وتقرير الفترة الورقي للأسبوع نفسه سجّل 395 دقيقة.",
        "**مردود التجهيزات الإجمالي.** يضرب التوفر (الوقت الذي يعمل فيه الخط على الوقت المبرمج)، في الأداء (الوتيرة الفعلية على الوتيرة الاسمية)، في الجودة (القطع الجيدة على القطع المنتَجة). هنا " + I('72 %') + " × " + I('88 %') + " × " + I('97 %') + "، أي " + I('61 %') + ": قياس أول، لا هدف. **ما يغيّره الأسبوع.** تغيير المقاس وانتظار المادة يمثلان " + I('57 %') + " من التوقفات؛ ولا يُعالَج أيّ منهما بمستشعر إضافي. الأول يخص طريقة التغيير، والثاني تموين الخط و[برمجة الإنتاج](" + L.planif + "). والمتابعة الكاملة للورشة، بما فيها أوامر التصنيع والإنتاج الجاري، تتناولها صفحة [برنامج تسيير الإنتاج](" + L.suivi + ").",
      ] },
      { heading: "ما يراه المشغّل، وما يراه المسؤول", body: [
        "القراءة نفسها لا تخدم الأشخاص أنفسهم. والمُدمِج الذي يعرض لوحة قيادة واحدة على الجميع لم يتحدث بعد مع الورشة.",
      ], after: [
        "**المشغّل**، عند الخط، على شاشة أو لوحة: حالة آلته، التوقف الجاري واختيار سببه، إنتاج الفترة مقابل الهدف، والإنذارات التي تتطلب تدخلاً فورياً، مثل حرارة غرفة تبريد خارج المجال أو ضغط ينخفض. أرقام قليلة، كبيرة، تُقرأ من ثلاثة أمتار، بالعربية والفرنسية. وهذه الشاشة تخدمها البوابة: تعمل حتى عندما تنقطع الشبكة نحو الخادم.",
        "**المسؤول**، في المكتب أو على هاتفه: التوقفات حسب السبب وحسب الأسبوع، مردود التجهيزات لكل خط ولكل فترة، سجل الإنذارات وزمن الاستجابة، والمقارنة بين الخطوط. ولكل رقم تعريف مكتوب ويُظهر وقت آخر قراءة له، انظروا [لوحة القيادة في الوقت الحقيقي](" + L.tdb + "). **التنبيهات.** الإنذار يذهب إلى الشخص المناوب، لا إلى الجميع؛ وإذا لم يُجَب، يصعد إلى المستوى التالي.",
      ] },
      { heading: "أفضل شركات إنترنت الأشياء والأتمتة في الجزائر", body: [
        "لا يوجد ترتيب رسمي لشركات إنترنت الأشياء في الجزائر. والمهن تختلف: بعض الشركات تبرمج الآلات وتركّب أنظمة الإشراف، وأخرى تصنع خزائن التحكم أو توفّر أجهزة القياس، وأخرى تربط الورشة ببرنامج. والاختيار الصحيح يتوقف على علامة الآلات المبرمجة المثبتة، والقطاع، والحاجة.",
      ], after: [
        "**أين تبحثون.** قائمتنا [أفضل شركات الأتمتة والمعلوماتية الصناعية في الجزائر](" + L.top + ") تعرض شركات موثقة من مواقعها، مع المدينة والخدمات والعلامات المذكورة، دون ترتيب بينها. ولمشروع أغلبه برمجيات، منصة أو تطبيق أو ربط، انظروا [قائمة أفضل شركات المعلوماتية في الجزائر](" + L.topit + "). **المعايير.** مراجع في قطاعكم وزيارة لتركيب قائم؛ معرفة علامة آلاتكم المبرمجة؛ الأسئلة الستة أعلاه، بأجوبة مكتوبة؛ وتجربة مقيسة قبل أي التزام على المصنع كله.",
        "**Symloop، أحد الخيارات.** Symloop شركة برمجيات في الجزائر العاصمة وسطيف. تصف [صفحتها لإنترنت الأشياء](" + L.iot + ") مستشعرات للإنتاج، ومراقبة حالة التجهيزات، ولوحات قيادة لمردود التجهيزات، والربط بالآلات المبرمجة وأنظمة الإشراف الموجودة، بفريق واحد على العتاد والبرنامج المدمج والسحابة والتطبيقات، مع تحديثات وتشخيص عن بُعد. كل مشروع ينطلق من نطاق مكتوب؛ والكود يُسلَّم في مستودع الزبون؛ وعرض كل أسبوعين، انظروا [تسليم تطبيق دون كسره](" + L.livrer + ")؛ ورأيان موثّقان على Clutch بتقييم " + I('5.0') + ". ولبرمجة آلات جديدة أو توصيل خزانة تحكم، يكون مُدمِج الأتمتة من القائمة غالباً المحاور المناسب، ويمكن للاثنين العمل معاً.",
      ] },
      { heading: "بعد الأسبوع التجريبي: التوسيع، الصيانة، والإمساك بزمام الأمور", body: [
        "ينتهي الأسبوع التجريبي بقرار مكتوب: التوسيع، أو التصحيح، أو التوقف.",
      ], after: [
        "**التوسيع.** خطاً بعد خط، كل خط جديد بأسبوع قياسه، بالقائمة نفسها من الأسباب وبالتعريف نفسه لمردود التجهيزات، حتى تُقارَن الخطوط. ثم تلتحق القراءات ببرامج المؤسسة الأخرى، [تسيير الإنتاج](" + L.gpao + ") أو الصيانة. **الصيانة.** مستوى بطاريات المستشعرات اللاسلكية يظهر على شاشة المسؤول، واستبدالها يُبرمَج قبل أن تفرغ؛ ومسابير الحرارة يُتحقَّق منها مقابل مرجع، بالفاصل الذي تحدده مصلحة الجودة عندكم؛ وبعض المستشعرات الاحتياطية تبقى في المخزن؛ والعقد يحدد من يتدخل وفي أي أجل.",
        "**الإمساك بزمام الأمور.** الصلاحيات والخادم وقاعدة البيانات والكود باسمكم: إذا اختفى المُدمِج غداً، يجب أن يستطيع فريق آخر الاستلام. **ما لا يعوّضه إنترنت الأشياء.** رئيس الورشة الذي يقرر طريقة التغيير، والمخزن الذي يموّن الخط، والصيانة التي تُصلح: المستشعرات تعطيهم دقائق حيث لم يكن هناك سوى انطباعات.",
      ], list: [
        "**ما تستلمونه**: قراءة الآلات المبرمجة الموجودة، مستشعرات على الآلات التي لا آلة مبرمجة فيها، بوابة لكل خط تتحمّل الانقطاعات، خادم وقاعدة بيانات باسمكم، شاشة المشغّل مع اختيار السبب، شاشة المسؤول مع التوقفات حسب السبب ومردود التجهيزات والإنذارات، والتصدير.",
        "**ما يتجنبه المصنع**: استبدال آلات مبرمجة تعمل، بيانات تضيع عند كل انقطاع، منصة لا يمكن إخراج شيء منها، مستشعرات في كل مكان قبل قياس خط واحد، وبطاريات فارغة لا يراها أحد.",
        "**ما يُقاس**: دقائق التوقف حسب السبب، عدد التوقفات، التوقفات القصيرة، مردود التجهيزات وعوامله الثلاثة، القراءات المستلَمة على القراءات المنتظَرة، مدة الانقطاعات، الإنذارات وزمن الاستجابة، ومستوى البطاريات.",
        "**ما تقوم به Symloop**: النطاق المكتوب، قراءة الآلات المبرمجة ونظام الإشراف الموجودين، المستشعرات والبوابة، الذاكرة أثناء الانقطاع، الشاشات بالعربية والفرنسية، الأسبوع التجريبي المقيس، الكود في مستودعكم وعرض كل أسبوعين. واختيار الآلات المبرمجة الجديدة وبرمجة الآلات يبقيان لمهندسي الأتمتة عندكم.",
      ], faq: [
        { q: "كيف نختار شركة إنترنت الأشياء في الجزائر؟", a: "بالتحقق من ست نقاط: تقرأ الآلات المبرمجة ونظام الإشراف الموجودين بدل استبدالهما، تحفظ القراءات أثناء انقطاع الشبكة، البيانات باسمكم مع مكان تخزين مكتوب، تبدأ بخط تجريبي مقيس، تفصل شاشة المشغّل عن شاشة المسؤول، وصيانة المستشعرات مكتوبة." },
        { q: "ما هو مُدمِج إنترنت الأشياء الصناعي؟", a: "شركة تربط آلات الموقع ومستشعراته ببرنامج: تقرأ الآلات المبرمجة، تركّب مستشعرات حيث تنقص، تضع البوابات، تخزّن القراءات، وتبني الشاشات والتنبيهات." },
        { q: "هل يجب استبدال آلاتنا المبرمجة لربط المصنع؟", a: "لا، في أغلب الحالات. الآلات المبرمجة الموجودة تُقرأ بالبروتوكول الذي توفّره أصلاً، قراءة فقط، دون تغيير برنامجها. والآلات التي لا آلة مبرمجة فيها هي وحدها التي تُزوَّد بمستشعرات." },
        { q: "ماذا يحدث عند انقطاع الشبكة؟", a: "بوابة الخط تواصل قراءة الآلات، تحفظ القراءات المؤرَّخة في الذاكرة وتعيد إرسالها عند عودة الشبكة. وكل قراءة تحمل رقماً تسلسلياً، مما يمنع التكرار." },
        { q: "لمن تعود بيانات المستشعرات؟", a: "لكم، إذا كتب العقد ذلك: ملكية القراءات، مكان التخزين، صيغة التصدير، ومصير البيانات عند نهاية العقد. اسألوا عن ذلك قبل التوقيع." },
        { q: "لماذا نبدأ بخط تجريبي؟", a: "لأن أسبوعاً على خط واحد يبيّن قيمة المُدمِج: قراءة الآلات المبرمجة، تحمّل الانقطاعات، أسباب التوقف، والشاشات. ثم نوسّع خطاً بعد خط، بالطريقة نفسها." },
        { q: "ما هو مردود التجهيزات الإجمالي؟", a: "يسمى " + I('TRS') + " بالفرنسية و" + I('OEE') + " بالإنجليزية: التوفر × الأداء × الجودة. المستشعرات تعطي التوفر والوتيرة؛ والمرفوضات تأتي من الآلة المبرمجة أو من إدخال." },
        { q: "هل يمكن ربط آلة قديمة دون آلة مبرمجة؟", a: "نعم: مستشعر مرور يعدّ القطع وملقط تيار يبيّن هل المحرك يدور. وهذا يكفي لعدّ التوقفات والوتيرة." },
        { q: "من يصون المستشعرات؟", a: "من يحدده العقد. مستوى البطاريات يظهر، والاستبدال يُبرمَج، والمسابير يُتحقَّق منها مقابل مرجع بالفاصل الذي تحدده مصلحة الجودة عندكم، وتبقى مستشعرات احتياطية في المخزن." },
        { q: "ما هي أفضل شركات إنترنت الأشياء في الجزائر؟", a: "لا يوجد ترتيب رسمي. قائمتنا لأفضل شركات الأتمتة والمعلوماتية الصناعية تعرض شركات موثقة من مواقعها، دون ترتيب بينها؛ والاختيار الصحيح يتوقف على آلاتكم المبرمجة، وقطاعكم، وحاجتكم." },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: "الآلة التي لا تقول شيئاً هي وحدها التي تُزوَّد بمستشعرات." },
      { after: 3, text: "الورق رأى 395 دقيقة توقف؛ والمستشعرات عدّت " + I('1 344') + "." },
    ],
    cta: { eyebrow: "قولوا لنا كم خطاً عندكم، وأي آلات مبرمجة، وأي شبكة: نبدأ بخط تجريبي واحد", title: "توقفات لا يفسرها أحد، آلات مبرمجة يُقترح عليكم استبدالها، بيانات تضيع عند كل انقطاع، غرف تبريد دون تنبيه، أو موقع تديرونه في الجزائر من فرنسا", body: "Symloop تبني البرنامج الذي يربط آلاتكم: قراءة الآلات المبرمجة الموجودة، المستشعرات، بوابة تتحمّل الانقطاعات، شاشات المشغّل والمسؤول، بالعربية والفرنسية. صِفوا لنا خطوطكم وأدواتكم." },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/suivi-consommation-electrique-algerie-2027-logiciel-entreprise-compteurs-capteurs-usine-froid/', kind: '2027', name: 'حساب استهلاك الكهرباء: التقسيم قبل التوفير' },
      { href: L.iot, kind: 'خدمة', name: 'إنترنت الأشياء الصناعي: ما تبنيه Symloop' },
      { href: L.top, kind: 'قائمة موثقة', name: 'أفضل شركات الأتمتة والمعلوماتية الصناعية في الجزائر' },
      { href: '/entreprises-domotique-iot-algerie/', kind: 'قائمة موثقة', name: 'المنزل الذكي والأجهزة المتصلة في الجزائر: الشركات' },
      { href: L.topit, kind: 'قائمة موثقة', name: 'أفضل شركات المعلوماتية في الجزائر' },
      { href: L.gpao, kind: 'برامج', name: 'برامج تسيير الإنتاج في الجزائر' },
      { href: L.suivi, kind: '2027', name: 'برنامج تسيير الإنتاج: متابعة الورشة، التوقفات حسب السبب' },
      { href: L.horsligne, kind: '2027', name: 'التطبيق دون شبكة والمزامنة' },
      { href: L.froid, kind: '2027', name: 'سلسلة التبريد: المسابير والتنبيهات' },
      { href: L.contact, kind: 'اتصال', name: 'صِفوا لنا خطكم التجريبي' },
    ] },
  },
};

const KEYWORDS = "entreprise iot algérie, iot algérie, solution iot industrielle algérie, intégrateur iot algérie, capteurs connectés usine algérie, iot industriel algérie, choisir une entreprise iot, intégrateur iot industriel, usine connectée algérie, passerelle iot, coupure réseau mémoire tampon, arrêts machine par cause, trs algérie, lecture automates scada, ligne pilote iot, chambres froides connectées algérie, iot company algeria, industrial iot integrator algeria, شركة إنترنت الأشياء الجزائر, إنترنت الأشياء الصناعي الجزائر, مستشعرات المصنع";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
