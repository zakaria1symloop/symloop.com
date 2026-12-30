import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-rh-algerie-2027-gestion-des-conges-absences-demande-de-conge-planning-d-equipe.mjs';

const SLUG = 'application-rh-algerie-2027-gestion-des-conges-absences-demande-de-conge-planning-d-equipe';
const FIGURES = ['jeudi', 'circuit', 'fete', 'ligne', 'voit'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  liste: '/logiciels-rh-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  appsm: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  saas: '/developpement-saas-algerie/',
  feries: '/jours-feries-algerie-2027-calendrier-excel-ics-json/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  annuel: '/blog/logiciel-entretien-annuel-evaluation-du-personnel-algerie-2027-objectifs-notes-de-l-annee-grille-de-criteres-calibrage-plan-de-formation/',
  recrut: '/blog/logiciel-de-recrutement-algerie-2027-gestion-des-candidatures-tri-des-cv-doublons-convocations-entretiens-notes-reponse-a-chaque-candidat/',
  intranet: '/blog/comment-creer-un-intranet-d-entreprise-en-algerie-2027-notes-de-service-documents-annuaire-demandes-internes-recherche-accuse-de-lecture/',
  signature: '/blog/logiciel-signature-electronique-algerie-2027-creer-parapheur-electronique-circuit-de-validation/',
  excel: '/blog/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  arfr: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  govcheck: 'https://design-system.service.gov.uk/patterns/check-answers/',
  ical: 'https://datatracker.ietf.org/doc/html/rfc5545',
  notifand: 'https://developer.android.com/develop/ui/compose/notifications/create-notification',
  bola: 'https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/',
  journal: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
  webpush: 'https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/',
  prive: 'https://support.google.com/googleplay/work/answer/9146439?hl=en',
  applebiz: 'https://developer.apple.com/support/volume-purchase-and-custom-apps/',
  outils: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview',
};

const CONTENT = {
  fr: {
    kind: 'RH, direction, bureaux, ateliers, plusieurs sites, startups · La demande de congé · Algérie · 2027',
    title: 'Application RH en Algérie (2027) : la demande de congé, qui reste jeudi, un solde que l’on peut expliquer',
    dek: 'Trois congés accordés la même semaine, par trois personnes qui en avaient le droit. Jeudi matin, une seule personne au comptoir. Voici comment une demande montre la journée entière avant l’accord, reçoit une réponse à temps et laisse un solde que chacun peut relire.',
    publishedAt: 'Décembre 2026', readTime: '37 min de lecture', author: 'Symloop', about: ['Application RH', 'Application de gestion RH', 'Application gestion des congés', 'Gestion des absences', 'Demande de congé', 'Planning des congés sur Excel', 'Solde de congé', 'Calendrier d’équipe'],
    intro: [
      `**Application RH : commencez par le geste que toute l’équipe fait, la demande de congé.** Une bonne demande montre qui d’autre est absent, reçoit une réponse avant la date, et donne un solde que l’on peut expliquer ligne par ligne. Le reste, attestations, documents, annonces, vient après, quand les gens ouvrent déjà l’application pour cela.`,
      `Cette page s’adresse aux RH, à la direction ou à la personne qui tient le bureau, dans une entreprise de trente à quelques centaines de personnes. On y demande un congé sur papier, par WhatsApp ou dans le couloir, et un fichier Excel garde le total. Elle sert aussi à une startup qui veut construire une application RH. Aucune connaissance en code n’est nécessaire.`,
      `**Cette page ne dit jamais à combien de jours une personne a droit, ni ce qu’une entreprise peut refuser.** Les règles de votre entreprise, vérifiées avec la personne chargée du droit du travail, s’écrivent une fois, et l’application les applique.`,
      `**Tout est construit pour l’exemple :** l’entreprise de distribution, l’équipe de huit personnes, les six demandes, le relevé de douze lignes, les trois circuits, les dix informations et leurs nombres. Seules les dates de fête viennent d’une source, notre page des jours fériés. Les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'Trois accords, et une seule personne au comptoir', body: [
        `La scène est construite pour l’exemple. Une entreprise de distribution, une équipe de huit personnes, nommées A à H. Elles tiennent trois postes : le comptoir, le dépôt et la livraison.`,
        `La même semaine, trois demandes pour jeudi sont acceptées. **B** remet un papier, signé au comptoir par la personne qui le dirige. **C** écrit sur WhatsApp, et la direction répond « d’accord ». **H** croise les RH dans le couloir, et repart avec un oui.`,
      ], after: [
        `Chaque accord se défend. Au comptoir, on savait que A, C et H pouvaient tenir le poste sans B. La direction pensait au dépôt, où C travaille, et voyait D et E présents. Les RH pensaient à la livraison, où H travaille, et comptaient sur F et G.`,
        `**Jeudi matin, le comptoir a besoin de deux personnes. Il n’y a que A.** Le fichier Excel sera mis à jour dimanche.`,
        `Personne n’a commis de faute. Trois personnes ont répondu à une question sur quelqu’un. **Une demande de congé n’est pas une question sur une personne, c’est une question sur une journée.** Toute la page part de cette phrase.`,
      ] },
      { heading: 'La réponse courte, en huit idées', body: [
        `Voici l’essentiel. Chaque idée a sa partie plus bas.`,
      ], list: [
        `**La journée se voit avant l’accord :** qui est déjà absent, quels postes restent tenus.`,
        `**Une demande sans réponse va quelque part.** Une personne nommée répond quand le responsable est absent.`,
        `**Un refus porte une raison et propose une autre date.**`,
        `**Un solde est une liste de lignes,** jamais un nombre tapé par-dessus un autre.`,
        `**Un congé accepté peut changer de longueur sans que personne n’y touche :** la date d’une fête suffit.`,
        `**L’équipe sait qui est absent, pas pourquoi.**`,
        `**Une IA peut transformer un message en demande.** Elle n’accepte pas, ne refuse pas.`,
        `**On commence avec une équipe et un type de congé,** pas avec dix modules.`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Organiser les horaires et le pointage : [le planning des équipes](${L.planning}). Évaluer et former : [l’entretien annuel](${L.annuel}). Recruter : [la gestion des candidatures](${L.recrut}). Publier des notes et un annuaire : [l’intranet](${L.intranet}).`,
        `**La paie est hors du sujet.** L’application remet une liste d’absences validées à la personne qui la prépare, rien de plus.`,
      ] },
      { heading: 'Faut-il une application ? Trois cas honnêtes', body: [
        `Une application de gestion des congés n’est pas toujours nécessaire. Regardez dans quel cas vous êtes.`,
      ], preOrdered: [
        `**Un calendrier partagé et une feuille suffisent.** Une seule équipe, un seul site, une seule personne qui accepte, et peu de demandes. Notez les absences dans un calendrier que tout le monde voit, et gardez la feuille signée. Le reste de cette page vous donnera de meilleures questions à poser.`,
        `**Un produit RH existant convient.** Vos règles entrent dans ses réglages, vos langues aussi, et vos données peuvent en sortir. Notre liste des [logiciels RH en Algérie](${L.liste}) rapporte ce que chaque éditeur publie, avec la source.`,
        `**Une application à vous se justifie.** Des sites et des postes à couvrir en même temps, des personnes sans ordinateur, trois langues, ou un logiciel déjà en place qui doit recevoir les absences validées.`,
      ], after: [
        `**Un essai pour choisir :** prenez la scène du comptoir et demandez à l’outil ce qu’il montre à la troisième personne qui accepte. S’il montre un nom et deux dates, il ne montre pas la journée.`,
      ] },
      { heading: 'Qui reste-t-il jeudi ? La journée avant la personne', body: [
        `Reprenons notre équipe. Le minimum de chaque poste est une règle inventée pour l’exemple : deux personnes au comptoir, deux au dépôt, une à la livraison. A et B tiennent le comptoir. C tient le dépôt et le comptoir. D et E tiennent le dépôt. F et G font la livraison. H fait la livraison et le comptoir.`,
        `Six demandes sont arrivées pour une semaine de travail, du dimanche au jeudi. Chacune, seule, est raisonnable :`,
      ], list: [
        `**B et H :** jeudi. **C :** mercredi et jeudi.`,
        `**D :** lundi et mardi. **E :** mardi et mercredi.`,
        `**G :** de dimanche à mardi.`,
        `**Acceptez ou retirez une demande.** Pour chaque jour, le calcul essaie toutes les façons de répartir les personnes présentes et garde la meilleure.`,
      ], visual: 'jeudi', after: [
        `**Aucune demande seule ne vide un poste.** B, C et H ensemble laissent le comptoir à une personne jeudi. Deux d’entre elles, n’importe lesquelles, ne posent aucun problème : c’est la troisième qui change la journée, quelle qu’elle soit.`,
        `**D et E :** chacune passe sans difficulté, et les deux ensemble laissent le dépôt à une seule personne mardi. **C et E** font la même chose mercredi. **G** ne change rien, dans aucune combinaison : F et H savent livrer.`,
        `Si les six demandes sont acceptées, 3 postes sur 15 ne sont pas tenus dans la semaine. Sur les 64 combinaisons possibles, 36 ne laissent aucun trou.`,
        `**L’écran de la personne qui accepte doit donc montrer trois choses :** les absences déjà acceptées ce jour-là, les demandes qui attendent encore, et ce qui reste de chaque poste si elle dit oui. Pas un graphique. Une phrase suffit : « Jeudi, comptoir : 1 personne sur 2 si vous acceptez. »`,
        `L’application avertit, et la personne décide. Elle peut accepter quand même, en notant comment le comptoir sera tenu.`,
      ] },
      { heading: 'Ce que contient une demande de congé', body: [
        `Peu de choses. Chaque champ de trop retarde l’envoi, et finit rempli n’importe comment.`,
      ], preOrdered: [
        `**Du et au.** Deux dates, premier et dernier jour d’absence. Écrivez « dernier jour d’absence », pas « retour » : les deux se confondent.`,
        `**Une demi-journée, si votre entreprise en accepte.** Matin ou après-midi, avec les heures écrites à côté.`,
        `**Le type.** Une liste courte, avec les mots de votre règlement.`,
        `**La personne qui remplace,** si votre règle le demande. Elle reçoit un message et dit si elle peut.`,
        `**Une note, facultative.** Dites à côté du champ qui la lira. Personne ne doit deviner qu’il faut se justifier.`,
      ], after: [
        `**Ce que l’on ne demande pas :** le nom, l’équipe, le solde, le nombre de jours. L’application les connaît. Une demande qui les redemande est une feuille de papier dans un téléphone.`,
        `Ce que l’entreprise peut demander pour chaque type d’absence se vérifie avec la personne chargée du droit du travail.`,
      ] },
      { heading: 'L’écran avant l’envoi, rempli', body: [
        `Le système de design du gouvernement britannique conseille de laisser les personnes vérifier leurs réponses avant de les envoyer ([la page](${L.govcheck})). Ici, la vérification apprend aussi quelque chose. Voici l’écran de F, le 2 février 2027, dans notre exemple construit.`,
      ], list: [
        `**Votre demande :** congé, du dimanche 7 au jeudi 18 mars 2027.`,
        `**Compté :** 7 jours. Ni le week-end ni la fête ne sont comptés. C’est la règle de cette entreprise inventée, pas une règle générale.`,
        `**À savoir :** l’Aïd El Fitr est calculé pour le mardi 9 mars. S’il commence le 10, votre congé comptera 8 jours, et vous recevrez un message.`,
        `**Déjà absent dans l’équipe :** H, les 8 et 9 mars.`,
        `**Livraison ces deux jours :** il reste G. Le minimum est d’une personne.`,
        `**Solde aujourd’hui :** 14 jours. **Disponible après cette demande :** 7 jours.`,
        `**Remplacement proposé :** G, qui n’a pas encore répondu.`,
        `**Réponse par :** votre responsable. Sans réponse après deux jours ouvrés, la demande passe à la personne nommée pour le remplacer.`,
        `**Deux boutons :** « Modifier » et « Envoyer ».`,
      ], after: [
        `Rien n’est caché derrière un lien d’aide. **La personne sait combien de jours, qui est absent, qui répond et quand,** avant d’appuyer.`,
        `Le nom de H apparaît sans raison, sans type. Nous y revenons dans la partie sur ce que chacun voit.`,
      ] },
      { heading: 'Le modèle vide, à copier', body: [
        `Copiez ces dix lignes et remplissez-les avec une vraie demande du mois dernier. L’exercice montre ce que votre fichier ne sait pas encore dire.`,
      ], preOrdered: [
        `**Demande de :** la personne, son équipe, son site.`,
        `**Du … au … :** premier et dernier jour d’absence, demi-journée éventuelle.`,
        `**Type :** un mot de votre liste.`,
        `**Compté :** … jours, avec la règle en une phrase.`,
        `**Date qui peut bouger :** oui ou non, et laquelle.`,
        `**Déjà absents ces jours-là :** des noms, sans raison.`,
        `**Poste le plus fragile :** … personnes sur … le …`,
        `**Solde avant, réservé, disponible après.**`,
        `**Répond :** … ; à défaut, après … jours ouvrés : …`,
        `**Réponse :** oui, non avec une raison et une autre date, le … par …`,
      ], after: [
        `**Si la ligne 7 vous demande un appel téléphonique,** vous savez ce que l’application doit faire en premier.`,
      ] },
      { heading: 'Une période où peu de personnes peuvent partir', body: [
        `L’inventaire, une fin de mois, la rentrée, une grosse livraison. L’entreprise limite alors le nombre d’absents. Ce que vous pouvez limiter, et comment le dire, se vérifie avec la personne chargée du droit du travail. L’application, elle, a besoin de quatre informations.`,
      ], list: [
        `**La période,** avec un début et une fin.`,
        `**Le nombre :** combien de personnes absentes au plus, et dans quelle équipe ou à quel poste.`,
        `**La raison, en une phrase,** lisible par toute l’équipe : « inventaire du dépôt ».`,
        `**La date d’annonce.** Une période annoncée après les demandes ne se traite pas comme une période connue depuis longtemps.`,
      ], after: [
        `**La limite se montre avant la demande,** sur le calendrier, et non dans un message d’erreur après l’envoi. « Du 14 au 18, une seule personne du dépôt peut être absente. Une demande est déjà acceptée. »`,
        `Prévoyez l’exception. Un mariage tombe pendant l’inventaire : la demande part quand même, marquée « période limitée », et quelqu’un décide.`,
      ] },
      { heading: 'Premier arrivé, premier servi ?', body: [
        `Deux personnes veulent la même semaine, et une seule peut partir. Il faut une règle, et aucune n’est parfaite.`,
      ], preOrdered: [
        `**L’ordre d’arrivée.** Tout le monde le comprend, et l’application le prouve avec une heure d’envoi. Il avantage la personne qui a un bureau et un téléphone récent sur celle qui charge un camion toute la matinée.`,
        `**Le tour de rôle.** La personne qui a eu l’été dernier passe après. C’est lisible sur deux ans, et cela demande de garder l’historique.`,
        `**Une fenêtre commune.** Les demandes pour l’été se déposent pendant deux semaines, puis on les regarde ensemble. Personne ne gagne à demander à minuit. En échange, il faut attendre la fin de la fenêtre.`,
        `**La décision d’une personne.** Elle voit les deux demandes côte à côte et explique son choix par écrit.`,
      ], after: [
        `**Choisissez, écrivez la règle en trois phrases, et montrez-la dans l’application.** La personne qui reçoit un refus retrouve alors la règle qui était déjà là avant sa demande.`,
        `Un détail compte : quand deux demandes sont possibles séparément et impossibles ensemble, l’application le signale aux deux personnes et à leur responsable dès la deuxième demande.`,
      ] },
      { heading: 'Où dort une demande ? Trois circuits comparés', body: [
        `Une demande qui attend ressemble à un non, ou à un oui, selon l’humeur. **Une demande sans réponse est une réponse que personne n’a donnée.**`,
        `Voici douze demandes construites, sur quatre semaines, et trois façons de les traiter. Dans l’exemple, le responsable est absent huit jours ouvrés de suite, les RH deux, et la direction est présente 8 jours ouvrés sur 20. Chaque personne répond le premier jour de présence qui suit. **Choisissez un circuit.**`,
      ], visual: 'circuit', after: [
        `**Trois accords, l’un après l’autre :** 6 demandes sur 12 ont une réponse avant le départ, dont 3 le dernier jour ouvré. Les 6 autres sont encore ouvertes le matin où le congé commence. L’attente la plus longue dure 11 jours ouvrés.`,
        `**Responsable seul :** 7 réponses à temps, 5 demandes ouvertes, 9 jours au plus. Le circuit est court, et une seule chaise vide l’arrête.`,
        `**Responsable, puis une personne nommée après deux jours ouvrés, RH informées :** 11 réponses avant le départ, dont 2 le dernier jour ouvré, 1 demande ouverte, 4 jours au plus. La demande perdue avait été envoyée deux jours ouvrés avant le départ, pendant l’absence du responsable. Aucun circuit ne remplace un appel dans ce cas.`,
        `**Et la troisième signature ?** Dans l’exemple, les RH pouvaient voir quelque chose de nouveau dans 2 demandes sur 12, et la direction dans 1. Faites le même compte chez vous sur les vingt dernières demandes : qu’a changé la dernière signature ? Quand la réponse est « rien », informez cette personne au lieu de l’attendre.`,
        `Le remplacement se règle avant l’absence : quand le responsable demande son propre congé, l’application demande qui répond à sa place. Pour des documents à signer à plusieurs, le sujet est dans [le circuit de signature](${L.signature}).`,
      ] },
      { heading: 'Dire non, avec une raison et une autre date', body: [
        `Un refus est parfois nécessaire. Ce que l’entreprise peut refuser, et dans quel délai répondre, se vérifie avec la personne chargée du droit du travail. La forme, elle, dépend de vous.`,
      ], list: [
        `**Une raison sur la journée, pas sur la personne.** « Jeudi, le comptoir n’aurait qu’une personne sur deux. »`,
        `**Une autre date, calculée par l’application :** « dimanche ou lundi, tous les postes restent tenus. »`,
        `**Un bouton pour accepter cette autre date** sans refaire la demande.`,
        `**Le refus reste dans l’historique** de la personne et du responsable, avec sa raison.`,
        `**Jamais le silence.** Une demande ouverte la veille du départ sonne chez quelqu’un.`,
      ], after: [
        `Voici un refus rempli, pour H, dans notre exemple : « Votre demande pour jeudi n’est pas acceptée. B et C sont déjà absents, et le comptoir n’aurait qu’une personne. Mercredi reste possible : C sera absent, et tous les postes seront tenus. Voulez-vous déplacer votre demande à mercredi ? »`,
        `**Relisez cette phrase en vous mettant à la place de H.** Elle ne juge rien, et elle finit par une question.`,
      ] },
      { heading: 'Annuler un congé, ou revenir plus tôt', body: [
        `Les projets changent. Trois cas à prévoir dès la première version, parce que chacun touche au solde.`,
      ], preOrdered: [
        `**Annuler une demande en attente.** Les jours réservés sont libérés tout de suite. Le responsable voit la demande disparaître de sa liste, avec la mention « annulée par la personne ».`,
        `**Annuler un congé accepté.** Votre règle dit qui doit donner son accord. L’accord d’origine reste dans l’historique, et une nouvelle ligne rend les jours.`,
        `**Revenir plus tôt.** La personne ou son responsable change la date de fin. L’application recompte et montre la différence avant de valider.`,
      ], after: [
        `**Dans les trois cas, le calendrier de l’équipe se met à jour aussitôt.** Sinon, quelqu’un organise jeudi autour d’une absence qui n’existe plus.`,
        `La personne qui devait remplacer reçoit le même message.`,
      ] },
      { heading: 'Le congé accepté dont la longueur change', body: [
        `F a demandé du 7 au 18 mars 2027. La demande est acceptée le 4 février. En mars, le nombre de jours change, et personne n’a touché à la demande.`,
        `La raison : la date de l’Aïd El Fitr. Notre page des [jours fériés 2027 en Algérie](${L.feries}) donne la date calculée, le mardi 9 mars, et la date possible un jour plus tard. Elle compare aussi les années passées : entre 2024 et 2026, 10 des 15 dates annoncées en Algérie sont tombées le jour calculé, et 5 un jour plus tard. **Choisissez la date.**`,
      ], visual: 'fete', after: [
        `Dans l’entreprise de l’exemple, ni le week-end, vendredi et samedi, ni la fête ne sont comptés. C’est sa règle, écrite par elle. **Avec le 9 mars : 7 jours comptés. Avec le 10 mars : 8,** parce que le troisième jour de la fête tombe un vendredi, déjà non compté. **Si personne n’y a pensé : 10.**`,
        `Trois jours de trop dans un fichier, et la personne s’en aperçoit en juin, ou jamais. Un jour d’écart, bien compté mais jamais expliqué, abîme aussi la confiance.`,
        `**Ce qu’une bonne application fait :**`,
      ], ordered: [
        `**Elle garde les deux dates** et l’écrit dès la demande.`,
        `**Elle marque la demande « à recompter »** tant que la date n’est pas annoncée.`,
        `**Elle recompte toutes les demandes concernées** quand les RH saisissent la date annoncée, une fois.`,
        `**Elle ajoute une ligne au relevé** et prévient la personne : « La fête commence le 10 mars. Votre congé compte 8 jours au lieu de 7. »`,
      ] },
      { heading: 'Pourquoi me reste-t-il six jours ?', body: [
        `Une case d’Excel donne un nombre, sans dire d’où il vient. La question arrive alors aux RH, qui n’en savent pas plus. **Un solde de congé est une liste de lignes.** Le nombre n’est que leur total.`,
        `Voici le relevé de F, construit pour l’exemple, de janvier à mars 2027. Les jours ajoutés sont inventés : ce n’est pas un droit, ni une règle à copier. **Avancez ligne après ligne.**`,
      ], visual: 'ligne', after: [
        `**Arrêtez-vous à la ligne 6.** F vient de demander 3 jours en avril. Son téléphone affiche 6. L’écran des RH affiche 9. La conversation commence mal, et les deux ont raison : F lit les jours **disponibles**, les RH lisent le **solde**. Les 3 jours d’écart sont **réservés** par une demande sans réponse.`,
        `**Affichez donc les trois mots partout,** dans cet ordre, sur le téléphone comme aux RH : solde, réservé, disponible. Jamais un nombre seul.`,
        `**Regardez la ligne 11.** Les RH ont trouvé une erreur : une demi-journée comptée deux fois dans l’ancien fichier. Elles n’ont corrigé aucune case. Elles ont ajouté une ligne, avec un auteur, une date et une raison. Dans six mois, tout le monde pourra la relire.`,
      ] },
      { heading: 'Le relevé de F, ligne par ligne', body: [
        `Voici le même relevé en texte, pour votre cahier des charges. Chaque ligne donne la date, ce qui s’est passé, puis le solde et le disponible. Exemple construit.`,
      ], preOrdered: [
        `**3 janvier, RH :** solde repris de l’ancien fichier, 12 jours. Solde 12, disponible 12.`,
        `**31 janvier, application :** 2 jours ajoutés, règle de l’exemple. Solde 14, disponible 14.`,
        `**2 février, F :** demande du 7 au 18 mars, 7 jours réservés. Solde 14, disponible 7.`,
        `**4 février, responsable :** demande acceptée. Solde 7, disponible 7.`,
        `**28 février, application :** 2 jours ajoutés. Solde 9, disponible 9.`,
        `**1er mars, F :** demande de 3 jours en avril. Solde 9, disponible 6.`,
        `**2 mars, F :** demande d’avril annulée. Solde 9, disponible 9.`,
        `**9 mars, application :** la fête commence le 10, le congé compte 8 jours au lieu de 7. Solde 8, disponible 8.`,
        `**21 mars, F :** demande d’une demi-journée. Solde 8, disponible 7,5.`,
        `**22 mars, responsable :** demi-journée acceptée. Solde 7,5, disponible 7,5.`,
        `**23 mars, RH :** demi-journée comptée deux fois dans l’ancien fichier, rendue. Solde 8, disponible 8.`,
        `**31 mars, application :** 2 jours ajoutés. Solde 10, disponible 10.`,
      ], after: [
        `**Vérifiez avec une addition :** 12 + 2 + 2 + 0,5 + 2 = 18,5 jours entrés ; 7 + 1 + 0,5 = 8,5 jours sortis ; il reste 10. Une personne qui sait lire un relevé de banque sait lire celui-ci.`,
      ] },
      { heading: 'Planning des congés sur Excel : partir sans perdre un jour', body: [
        `Un planning des congés sur Excel peut continuer à servir, pour une petite équipe et une seule personne qui le tient. Le jour où vous le quittez, le danger est le premier solde : **un nombre faux repris dans un outil neuf devient un nombre faux qui a l’air sérieux.**`,
      ], preOrdered: [
        `**Choisissez une date de gel.** À partir de ce jour, plus personne ne modifie le fichier. On le garde, en lecture seule.`,
        `**Listez ce qui est accepté mais pas encore pris.** Ces congés entrent dans l’application un par un, et non dans le total.`,
        `**Chaque personne reçoit son propre solde** et le détail connu, puis répond : « c’est juste » ou « il manque quelque chose ».`,
        `**Les désaccords se règlent avant l’ouverture,** un par un, avec les papiers. Le résultat devient une ligne, avec sa raison.`,
        `**Le solde confirmé devient la première ligne du relevé :** « repris le 3 janvier, confirmé par la personne ».`,
      ], after: [
        `**Ne reprenez pas des années d’historique case par case** pour faire joli. Reprenez un solde confirmé, et gardez le vieux fichier à côté.`,
        `Si le fichier fait aussi autre chose, avec ses couleurs et ses macros, la méthode est dans [transformer un fichier Excel en application](${L.excel}).`,
      ] },
      { heading: 'Qui voit quoi ? Absent, oui ; pourquoi, non', body: [
        `Un calendrier d’équipe où chacun lit « maladie » à côté d’un nom raconte la vie privée de quelqu’un à tout l’étage. Prenons dix informations sur une même absence, et quatre personnes qui regardent. Le partage est construit pour l’exemple ; faites valider le vôtre par un juriste. **Changez de point de vue.**`,
      ], visual: 'voit', after: [
        `**Un collègue lit 3 informations sur 10 :** qui est absent, les dates, qui remplace. Cela suffit pour travailler. **Le responsable en lit 7,** avec le type, le solde, le téléphone laissé et la personne qui a accepté. **Les RH lisent les 10.**`,
        `**La personne qui gère le serveur n’en lit aucune.** Elle voit qu’une demande numéro 214 a changé. Ce point ne se décrète pas : il dépend de la façon dont l’application est construite. Demandez une démonstration avec le compte technique, et pas seulement une phrase dans un devis.`,
        `**Pour une absence sensible, le responsable peut lire « autre absence »,** et les RH le détail. Le mot « maladie » ne voyage pas : ni dans le calendrier, ni dans une notification, ni dans un fichier exporté.`,
        `Un détail oublié : le motif écrit par la personne dans la note. Montrez-lui, à côté du champ, qui pourra le lire.`,
      ] },
      { heading: 'L’absence que personne n’avait prévue', body: [
        `Sept heures du matin. Quelqu’un appelle : « je ne peux pas venir ». Ce n’est pas une demande de congé, et la personne n’a pas à ouvrir une application dans cet état.`,
      ], preOrdered: [
        `**La personne prévient comme elle peut :** un appel, un message, un proche.`,
        `**Celle qui reçoit l’appel enregistre l’absence,** en deux touches : le nom, « aujourd’hui », et la fin si elle est connue.`,
        `**L’équipe voit « absent aujourd’hui »,** et les postes à couvrir. Rien d’autre.`,
        `**Le responsable cherche une solution,** avec la liste des personnes qui savent tenir ce poste.`,
        `**Le document éventuel arrive plus tard,** photographié par la personne et lisible par les RH seulement. Ce qu’il doit contenir, et s’il est demandé, se vérifie avec la personne chargée du droit du travail.`,
        `**Les RH donnent à l’absence son type,** et le relevé reçoit la ligne qui convient, ou aucune.`,
      ], after: [
        `**La gestion des absences imprévues n’est pas une surveillance.** L’application n’a pas à compter les lundis de quelqu’un, ni à colorer son nom.`,
      ] },
      { heading: 'Sans ordinateur, sans adresse électronique, sur plusieurs sites', body: [
        `Une application RH que seuls les bureaux ouvrent laisse le papier en place pour tous les autres. Quatre décisions à prendre.`,
      ], list: [
        `**Le numéro de téléphone comme identifiant,** avec un code reçu par message. Ses limites et sa mise en place sont dans [la connexion par SMS](${L.otp}).`,
        `**Une saisie pour quelqu’un d’autre.** Un responsable enregistre la demande d’une personne sans téléphone. La demande porte les deux noms, et la personne reçoit une confirmation, même imprimée.`,
        `**Une tablette partagée au dépôt.** On s’identifie, on demande, et la session se ferme seule. Le nom de la personne précédente ne reste jamais à l’écran.`,
        `**Un site ne cache pas les autres.** La personne qui travaille à Alger le dimanche et à Sétif le mercredi a un seul solde, et deux responsables qui voient la même absence.`,
      ], after: [
        `**Sans réseau,** la demande se remplit, porte la mention « pas encore envoyée », et part une seule fois quand la connexion revient. Le mécanisme est expliqué dans [travailler hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Trois langues, un seul relevé', body: [
        `Une même équipe peut lire en arabe au dépôt, en français au bureau, en anglais au siège d’un partenaire. Chaque personne choisit sa langue, et tout le monde lit le même relevé.`,
      ], list: [
        `**Les types d’absence ont un code unique et trois libellés.** « Congé », « leave » et « عطلة » sont une seule ligne de la liste.`,
        `**Les notes ne sont pas traduites en silence.** Si une traduction est proposée, le texte d’origine reste visible.`,
        `**Les dates s’écrivent avec le jour en lettres :** « jeudi 18 mars ». Une date en chiffres se lit de deux façons selon les habitudes.`,
        `**En arabe, l’écran va de droite à gauche,** le calendrier aussi, et les nombres gardent leur sens.`,
      ], after: [
        `Essayez avec un vrai solde de 7,5 jours : la virgule, le pluriel et la demi-journée changent selon la langue. Les autres pièges sont dans [construire en arabe et en français](${L.arfr}).`,
      ] },
      { heading: 'Google Calendar et Outlook : le piège du dernier jour', body: [
        `L’équipe regarde déjà un calendrier. Envoyez-y les absences acceptées, plutôt que de demander à tout le monde d’en ouvrir un second. Le format commun s’appelle iCalendar.`,
        `Il cache un piège. Dans ce standard, la fin d’un événement n’est pas comprise dans l’événement. Le document officiel donne l’exemple d’un festival du 28 juin au 8 juillet 2007 inclus, dont la fin s’écrit 9 juillet ([la page](${L.ical})).`,
      ], after: [
        `**Le congé de F, du 7 au 18 mars, s’exporte donc avec la fin au 19 mars.** Si l’on écrit le 18, le calendrier montre F de retour le 18, et quelqu’un lui fixe un rendez-vous ce jour-là.`,
        `**Trois autres précautions :**`,
      ], ordered: [
        `**Le titre dit « F, absence »,** sans type ni raison. Un calendrier partagé se partage encore.`,
        `**Une annulation retire l’événement,** au lieu d’en ajouter un second.`,
        `**L’application reste la référence.** Déplacer l’événement dans le calendrier ne change pas la demande, et un texte dans l’événement le dit.`,
      ] },
      { heading: 'Un écran verrouillé se lit par-dessus l’épaule', body: [
        `Un téléphone posé sur le comptoir s’allume : « Votre arrêt maladie est accepté ». Trois personnes l’ont lu.`,
        `Sur Android, l’application choisit ce que l’écran verrouillé montre : tout, rien, ou seulement des informations de base comme l’icône et le titre ([la page](${L.notifand})). **Même avec ce réglage intermédiaire, le titre se voit. Il ne doit donc rien raconter.**`,
      ], list: [
        `**Titre correct :** « Vous avez une réponse ». Le détail attend dans l’application.`,
        `**Une notification par décision,** pas une par étape du circuit.`,
        `**Pas la nuit.** Une réponse donnée à 22 heures part le matin, sauf si le départ est le lendemain.`,
        `**Un rappel pour la personne qui doit répondre,** avant que la demande passe à son remplaçant.`,
        `**Une liste dans l’application,** pour qui a coupé les notifications.`,
      ], after: [
        `Le choix entre notification, SMS et WhatsApp est dans [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'Attestation, certificat, document : les petites demandes qui suivent', body: [
        `Quand la demande de congé marche, l’équipe réclame le reste. Ces demandes peuvent suivre le même chemin : une personne demande, une autre répond, le résultat se garde.`,
      ], preOrdered: [
        `**Une attestation de travail.** La personne choisit la langue et l’usage, les RH vérifient et déposent le document.`,
        `**Une copie d’un certificat déjà remis.** Elle la retrouve seule, sans demander.`,
        `**Un changement d’adresse ou de téléphone.** Les RH valident, et l’ancienne valeur reste dans l’historique.`,
        `**Du matériel ou une tenue de travail.** Même circuit, autre personne qui répond.`,
      ], after: [
        `**Ajoutez-en une à la fois, et jamais le premier jour.** Chaque nouvelle demande pose les mêmes questions : qui répond, qui remplace, qui voit. Rien ici ne touche au salaire ni à l’argent.`,
      ] },
      { heading: 'Sécurité : changer un chiffre dans l’adresse', body: [
        `La demande 214 s’ouvre à l’adresse qui finit par 214. Que se passe-t-il si quelqu’un tape 215 ? Dans une application mal construite, il lit l’absence d’une autre personne.`,
        `L’organisation OWASP place ce défaut en tête de sa liste 2023 des risques des API. Elle écrit que chaque point d’accès qui reçoit l’identifiant d’un objet et agit dessus devrait vérifier que la personne connectée a le droit de faire cette action sur cet objet ([la page](${L.bola})).`,
      ], list: [
        `**Le contrôle se fait sur le serveur, à chaque ouverture.** Cacher un bouton ne protège rien.`,
        `**Un journal note qui a changé quoi, et quand :** accord, correction, changement de date de fête, export.`,
        `**Le journal ne raconte pas la vie des gens.** L’aide-mémoire d’OWASP sur les journaux conseille en règle générale de ne pas y inscrire directement des données personnelles sensibles, et cite la santé ([la page](${L.journal})). Écrivez « type modifié par les RH », et non le type.`,
        `**Un départ ferme l’accès le jour même,** et l’historique reste chez l’entreprise.`,
        `**Les sauvegardes sont chiffrées, et quelqu’un a déjà essayé d’en rouvrir une.**`,
      ], after: [
        `**L’essai à demander en démonstration :** ouvrez une demande avec le compte d’un collègue, puis changez le numéro. La réponse attendue est un refus, sans détail.`,
        `La durée de conservation de chaque donnée se décide avec un juriste.`,
      ] },
      { heading: 'Installer une application réservée à votre équipe', body: [
        `Vous n’avez pas besoin que le monde entier trouve votre application dans une boutique. Trois chemins, à choisir selon les téléphones de l’équipe.`,
      ], preOrdered: [
        `**Une application web sur l’écran d’accueil.** Une adresse, une icône, aucune boutique. Sur iPhone, les notifications des applications web ajoutées à l’écran d’accueil sont arrivées avec iOS 16.4. L’autorisation doit suivre un geste de la personne, comme toucher un bouton ([la page](${L.webpush})). Pour une demande de congé, essayez ce chemin en premier.`,
        `**Une application privée sur Android.** Managed Google Play, la version de Google Play pour les organisations, permet de publier une application pour votre seule organisation, depuis une console de gestion des appareils. La page précise que toutes ces consoles ne le proposent pas : vérifiez la vôtre ([la page](${L.prive})).`,
        `**Une application sur mesure sur iPhone.** Apple décrit des applications destinées à une organisation précise, y compris pour son usage interne, distribuées par Apple Business ([la page](${L.applebiz})).`,
      ], after: [
        `**Les téléphones appartiennent-ils à l’entreprise ou aux personnes ?** Posez cette question d’abord. Une console qui gère le téléphone personnel de quelqu’un demande une explication écrite et un accord clair.`,
        `Vérifiez dans leurs pages que les programmes de Google et d’Apple couvrent votre pays. Les comptes de publication s’ouvrent au nom de votre entreprise. Voyez aussi [nos applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Ce que l’IA peut faire ici, et ce qu’elle ne fait pas', body: [
        `Une personne écrit : « je serai pas là jeudi et dimanche, mariage de ma sœur ». Un modèle d’IA peut transformer cette phrase en demande.`,
      ], preOrdered: [
        `**Il propose :** absence jeudi et dimanche, deux dates complètes, type à confirmer.`,
        `**Il laisse la raison de côté.** « Mariage de ma sœur » n’entre dans la note que si la personne le veut.`,
        `**Il pose la question qui manque :** « le vendredi et le samedi entre les deux ne sont pas travaillés, c’est bien une seule absence ? »`,
        `**La personne relit et envoie.** L’IA n’envoie rien à sa place.`,
      ], after: [
        `**Deuxième usage : « il me reste combien ? »** L’IA lit le relevé et répond avec les trois mots : « votre solde est de 9 jours, 3 sont réservés, 6 sont disponibles », puis cite les lignes. Elle ne calcule pas de tête.`,
        `Techniquement, c’est l’appel d’outil. La documentation d’Anthropic décrit un modèle qui renvoie un appel structuré, que votre application exécute. Elle prévient aussi que, si une information manque, un modèle peut la deviner au lieu de la demander ([la page](${L.outils})). **Une date devinée est exactement l’erreur à chercher.** Mesurez avec vos propres phrases, darija comprise, comme dans [mesurer qu’une IA marche](${L.mesure}).`,
        `**Quatre interdits, à écrire dans le contrat :** accepter une demande, la refuser, deviner la raison d’une absence, classer les personnes selon leurs absences.`,
        `Si ces messages ne doivent pas sortir de l’entreprise, l’IA peut tourner sur vos serveurs ou en Europe : voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Trois mesures, et aucune sur les personnes', body: [
        `Mesurez le circuit, pas les gens.`,
      ], preOrdered: [
        `**Le temps jusqu’à la réponse,** du premier envoi au oui ou au non. Regardez la demande la plus lente, pas seulement la moyenne.`,
        `**Les demandes encore ouvertes la veille du départ.** Le bon nombre est zéro. Chacune mérite une phrase d’explication.`,
        `**Les corrections de solde.** Quelques-unes au début sont normales, après la reprise du fichier. Si elles continuent, une règle est mal écrite.`,
      ], after: [
        `**Ce que l’on ne mesure pas :** un classement des personnes les plus absentes. Un tel tableau change la façon dont les gens demandent, et répond à une question que cette application ne pose pas.`,
      ] },
      { heading: 'Neuf erreurs à éviter', body: [
        `À relire devant une maquette ou une démonstration.`,
      ], list: [
        `**Un solde tapé par-dessus l’ancien,** sans ligne ni raison.`,
        `**La raison de l’absence visible de toute l’équipe.**`,
        `**Une personne qui accepte, et personne pour la remplacer.**`,
        `**La fête oubliée,** ou une seule date dans le calendrier.`,
        `**Une demande acceptée sans voir la journée.**`,
        `**Dix modules le premier jour,** dont neuf vides.`,
        `**« Retour le » et « dernier jour » confondus** sur le même écran.`,
        `**Un export qui affiche tout,** alors que l’écran cachait la moitié.`,
        `**Une règle de l’entreprise connue du seul développeur.**`,
      ], after: [
        `**L’essai de la scène :** faites accepter B, C puis H par trois personnes différentes. La troisième doit lire « comptoir : 1 personne sur 2 » avant d’appuyer.`,
      ] },
      { heading: 'La première version : une équipe, un type, un circuit, un relevé', body: [
        `Choisissez l’équipe où les absences gênent le plus, avec un responsable qui a envie d’essayer.`,
      ], preOrdered: [
        `**Écrivez vos règles de comptage sur une page,** et faites-les vérifier par la personne chargée du droit du travail.`,
        `**Notez les postes et leur minimum.** Un chiffre par poste et par jour.`,
        `**Nommez la personne qui répond et son remplaçant.**`,
        `**Entrez les jours fériés de l’année,** avec les deux dates possibles pour les fêtes.`,
        `**Reprenez les soldes,** confirmés un par un.`,
        `**Ouvrez avec un seul type de congé.** Les absences imprévues viennent ensuite.`,
      ], after: [
        `Les cinq premières étapes se font sur du papier, avant le premier écran. **Elles valent pour un produit existant comme pour une application à vous.**`,
      ] },
      { heading: 'Deux semaines à côté de l’ancienne méthode', body: [
        `Pendant deux semaines, l’équipe demande dans l’application, et la personne qui tient le fichier continue de le tenir. Cela coûte un double travail. Dites-le, avec une date de fin.`,
      ], list: [
        `**Chaque jour :** les absents selon l’application sont-ils les absents réels ?`,
        `**Chaque demande :** combien de temps jusqu’à la réponse, et qui a répondu ?`,
        `**Une épreuve volontaire :** le responsable ne répond à rien pendant trois jours ouvrés. La demande trouve-t-elle son remplaçant ?`,
        `**À la fin :** comparez les deux soldes, personne par personne.`,
      ], after: [
        `**Quand les deux soldes diffèrent, cherchez la ligne, pas la personne coupable.** L’erreur peut être dans l’ancien fichier, dans la règle ou dans l’application. Le relevé dit laquelle.`,
        `Si tout est égal, fermez l’ancien fichier le jour annoncé. Deux vérités qui durent finissent par se contredire.`,
      ] },
      { heading: 'Vous construisez une application RH pour d’autres entreprises', body: [
        `Une startup rencontre un problème de plus : chaque entreprise cliente peut compter à sa façon.`,
      ], list: [
        `**La règle de comptage se règle sans code,** se date et s’essaie sur un cas avant d’entrer en service.`,
        `**Aucune règle légale annoncée comme automatique.** Dites que chaque entreprise écrit et vérifie les siennes.`,
        `**Les données d’une entreprise ne se voient jamais chez une autre,** et l’essai du numéro changé dans l’adresse se fait aussi entre deux entreprises.`,
        `**La sortie est prévue :** chaque relevé s’exporte, ligne par ligne, dans un format lisible.`,
        `**Un seul geste très bien fait** se montre mieux que douze menus.`,
      ], after: [
        `Pour voir qui développe ce genre de produit, consultez [le développement SaaS en Algérie](${L.saas}).`,
      ] },
      { heading: 'Douze situations à essayer avant d’ouvrir', body: [
        `Chaque ligne donne la situation, ce que voit la personne, puis ce que voit le responsable. Remplissez les vôtres à côté.`,
      ], preOrdered: [
        `**Deux demandes pour le même jour, à la même minute.** La personne : « demande reçue, une autre concerne ce jour ». Le responsable : les deux côte à côte.`,
        `**Responsable absent.** La personne : le nom de qui répondra. Le responsable : à son retour, ce qui a été décidé sans lui.`,
        `**Demande qui traverse une fête.** La personne : les deux longueurs possibles. Le responsable : « à recompter ».`,
        `**Congé écourté.** La personne : les jours rendus, avant de valider. Le responsable : la nouvelle date de retour.`,
        `**Demi-journée.** La personne : matin ou après-midi, avec les heures. Le responsable : le poste, sur cette moitié de journée.`,
        `**Demande envoyée sans réseau.** La personne : « pas encore envoyée ». Le responsable : une seule demande, avec l’heure de saisie et l’heure d’arrivée.`,
        `**Changement d’équipe.** La personne : son solde inchangé. Le nouveau responsable : les congés déjà acceptés. L’ancien : plus rien de nouveau.`,
        `**Deux sites.** La personne : une seule demande. Les deux responsables : la même absence, chacun avec ses postes.`,
        `**Congé annulé après l’accord.** La personne : une ligne qui rend les jours. Le responsable : la journée remise à jour.`,
        `**Solde contesté.** La personne : un bouton « cette ligne me semble fausse ». Les RH : la ligne, la question, et une réponse écrite.`,
        `**Demande faite pour quelqu’un d’autre.** La personne : une confirmation, avec le nom de qui a saisi. Le responsable : les deux noms.`,
        `**Départ de l’entreprise.** La personne : son relevé, à garder. Le responsable : ses demandes en attente fermées, et l’accès coupé.`,
      ], after: [
        `**Une situation sans réponse est une décision que le développeur devra prendre seul,** sans que vous le sachiez.`,
      ] },
      { heading: 'Douze phrases pour votre cahier des charges', body: [
        `« Une gestion des congés moderne et intuitive » ne se vérifie pas. Ces phrases, si.`,
      ], preOrdered: [
        `**Avant d’accepter, la personne voit les absents du jour et chaque poste sous son minimum.**`,
        `**Avant d’envoyer, la personne voit les jours comptés, le solde et le disponible après la demande.**`,
        `**Une demande sans réponse après deux jours ouvrés passe à une personne nommée.**`,
        `**Un refus ne part pas sans une raison écrite.**`,
        `**Le solde est la somme des lignes. Aucun écran ne permet de le modifier directement.**`,
        `**Chaque ligne porte un auteur, une date et une raison.**`,
        `**Changer la date d’une fête recompte les demandes concernées et prévient chaque personne.**`,
        `**Un collègue lit le nom, les dates et le remplacement, rien d’autre, y compris dans les exports.**`,
        `**Aucune notification ne contient le type ni la raison d’une absence.**`,
        `**Changer le numéro d’une demande dans l’adresse ne montre jamais celle d’une autre personne.**`,
        `**Une absence du 7 au 18 s’affiche jusqu’au 18 compris dans Google Calendar et Outlook.**`,
        `**Chaque règle de comptage est écrite en langue courante, avec le nom de qui l’a vérifiée.**`,
      ], after: [
        `Le délai de deux jours ouvrés est celui de l’exemple : mettez le vôtre. Pour le reste du document, voyez [le cahier des charges d’une application](${L.cahier}). Le jour de la livraison, vérifiez les douze phrases avec [une fiche de recette remplie](${L.recette}).`,
      ] },
      { heading: 'Neuf mots pour parler avec l’équipe technique', body: [
        `Une phrase par mot.`,
      ], list: [
        `**Registre, ou ledger.** Une liste de lignes que l’on complète sans jamais effacer ; le solde en est le total.`,
        `**Accès par rôle, ou role-based access.** Ce que chacun voit dépend de sa fonction, et non de son nom.`,
        `**Circuit de validation, ou workflow.** Le chemin d’une demande, avec ses délais et ses remplacements.`,
        `**Requête idempotente.** Une demande envoyée deux fois et enregistrée une seule.`,
        `**Journal d’audit, ou audit log.** La liste de qui a fait quoi, et quand.`,
        `**iCalendar.** Le format commun des calendriers, où la date de fin n’est pas comprise.`,
        `**Notification push.** Un message affiché par le téléphone sans que l’application soit ouverte.`,
        `**Authentification unique, ou single sign-on.** Le même compte pour plusieurs outils de l’entreprise.`,
        `**Webhook.** Un message automatique qui prévient un autre logiciel : « absence validée ».`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application RH en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience des applications RH.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Un produit déjà prêt :** les [logiciels RH en Algérie](${L.liste}).`,
        `**Une application pour les téléphones de l’équipe :** les [entreprises de développement d’application](${L.apps}) et la liste des [entreprises de développement mobile](${L.appsm}).`,
        `**Un logiciel relié à ce que vous avez déjà :** le [développement de logiciel sur mesure](${L.sm}).`,
      ], after: [
        `Puis six questions, à toutes, la nôtre comprise. **Demandez que l’on vous montre, au lieu de vous répondre.**`,
      ], ordered: [
        `**« Montrez-moi ce qui arrive à une demande quand le responsable est absent. »**`,
        `**« Montrez-moi l’écran de la troisième personne qui accepte pour jeudi. »**`,
        `**« Changez la date de l’Aïd. Que reçoit la personne déjà acceptée ? »**`,
        `**« Corrigez un solde faux devant moi. Où est l’ancienne valeur ? »**`,
        `**« Connectez-vous comme un collègue. Que lisez-vous sur mon absence ? »**`,
        `**« Exportez tout. Puis-je relire le fichier sans votre application ? »**`,
      ] },
      { heading: 'Symloop, et un calendrier à prendre tout de suite', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Une pièce de votre projet est déjà en ligne, gratuite :** notre [calendrier des jours fériés 2027](${L.feries}), avec les deux dates possibles des fêtes, un calcul des jours ouvrés et des fichiers Excel, ICS, CSV et JSON. Servez-vous-en, avec ou sans nous.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Vos douze phrases peuvent y entrer.`,
        `**Une démonstration toutes les deux semaines.** Demandez-y la scène du comptoir, avec vos propres postes.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez votre fichier actuel, sans les noms, et trois demandes qui se sont mal passées. Voyez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application RH', faq: [
        { q: 'À quoi sert une application RH ?', a: `À faire passer une demande de la personne qui la fait à celle qui répond, puis à garder une trace lisible. Commencez par la demande de congé : toute l’équipe la fait, et son résultat se voit chaque matin. Attestations, documents et annonces viennent ensuite.` },
        { q: 'Comment gérer les congés sans Excel ?', a: `Avec trois éléments : une demande qui montre la journée entière avant l’accord, une personne nommée qui répond à la place du responsable absent, et un relevé où chaque mouvement est une ligne. Un calendrier partagé et une feuille signée suffisent à une petite équipe.` },
        { q: 'Peut-on continuer avec un planning des congés sur Excel ?', a: `Oui, pour une équipe, un site et une seule personne qui le tient. Remplacez alors la case du total par une liste de lignes, avec une date et une raison. Quand trois personnes acceptent des congés sans se voir, le fichier arrive trop tard.` },
        { q: 'Qui accepte quand le responsable est absent ?', a: `Une personne nommée d’avance, après un délai que votre entreprise écrit. Dans notre exemple construit, ce remplacement fait passer les réponses données avant le départ de 7 à 11 sur 12. Les RH sont informées, sans que la demande les attende.` },
        { q: 'Les collègues peuvent-ils voir la raison d’une absence ?', a: `Ils n’en ont pas besoin pour travailler. Montrez qui est absent, les dates et qui remplace. Le type, le motif et les documents restent aux personnes que votre entreprise a désignées. Faites valider ce partage par un juriste.` },
        { q: 'Que se passe-t-il si la date de l’Aïd change ?', a: `L’application garde la date calculée et la date possible un jour plus tard. Quand la date est annoncée, elle recompte les demandes concernées, ajoute une ligne au relevé et prévient chaque personne. Dans l’exemple construit, un congé passe ainsi de 7 à 8 jours.` },
        { q: 'Comment reprendre les soldes de l’ancien fichier ?', a: `Gelez le fichier à une date, envoyez à chaque personne son propre solde, réglez les désaccords, puis entrez le solde confirmé comme première ligne. Les congés acceptés mais pas encore pris s’ajoutent un par un.` },
        { q: 'Faut-il une adresse électronique professionnelle ?', a: `Non. Un numéro de téléphone peut servir d’identifiant, avec un code reçu par message. Pour qui n’a pas de téléphone adapté, un responsable saisit la demande, ou une tablette partagée est posée sur le site.` },
        { q: 'Marche-t-elle sur iPhone et sur Android ?', a: `Oui, par une application web sur l’écran d’accueil ou par une application installée. Sur iPhone, les notifications d’une application web demandent iOS 16.4 au moins et un ajout à l’écran d’accueil. Essayez sur les téléphones réels de l’équipe.` },
        { q: 'Une application RH fait-elle la paie ?', a: `Pas celle que décrit cette page. Elle remet une liste d’absences validées à la personne ou au logiciel qui prépare la paie. C’est un autre métier, avec ses propres règles.` },
        { q: 'Une IA peut-elle accepter un congé ?', a: `Elle ne le doit pas. Elle peut transformer un message en demande que la personne relit, ou répondre à « il me reste combien ? » en lisant le relevé. L’accord et le refus restent à une personne, dont le nom s’affiche.` },
        { q: 'Par où commencer ?', a: `Par une page de règles, vérifiée avec la personne chargée du droit du travail, et la liste des postes avec leur minimum. Ensuite une équipe, un type de congé, un circuit et un relevé, pendant deux semaines à côté de l’ancienne méthode.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une demande de congé n’est pas une question sur une personne, c’est une question sur une journée.' },
      { after: 9, text: 'Une demande sans réponse est une réponse que personne n’a donnée.' },
      { after: 13, text: 'Un solde de congé est une liste de lignes.' },
    ],
    cta: { eyebrow: 'Votre premier jeudi', title: 'Qui sera au comptoir jeudi, et qui le sait déjà ?', body: 'Envoyez-nous vos postes, leur minimum et une demande qui s’est mal passée. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.planning, kind: 'Équipes', name: 'Le planning des équipes et le pointage' },
      { href: L.feries, kind: 'Données', name: 'Jours fériés 2027 : calendrier, Excel et ICS' },
      { href: L.annuel, kind: 'RH', name: 'L’entretien annuel et le plan de formation' },
      { href: L.recrut, kind: 'RH', name: 'Le logiciel de recrutement' },
      { href: L.intranet, kind: 'Interne', name: 'Créer un intranet d’entreprise' },
      { href: L.excel, kind: 'Excel', name: 'Transformer un fichier Excel en application' },
    ] },
  },
  en: {
    kind: 'HR, directors, offices, workshops, several sites, startups · The leave request · Algeria · 2027',
    title: 'HR app in Algeria (2027): the leave request, who is left on Thursday, a balance you can explain',
    dek: 'Three leave requests approved in the same week, by three people who were all entitled to approve. On Thursday morning, one person at the counter. Here is how a leave request shows the whole day before anyone approves, gets an answer in time and leaves a balance that everybody can check.',
    publishedAt: 'December 2026', readTime: '37 min read', author: 'Symloop', about: ['HR app', 'Leave management app', 'Absence management', 'Leave request', 'Leave planner in Excel', 'Leave balance', 'Team calendar', 'HR app development'],
    intro: [
      `**HR app: start with the one thing the whole team does, the leave request.** A good leave request shows who else is away, gets an answer before the date, and gives a balance that can be explained line by line. The rest, certificates, documents, announcements, comes after, once people already open the app for that.`,
      `This page is for HR, for directors and for the person who runs the office, in a company of thirty to a few hundred people. Leave is asked for on paper, by WhatsApp or in the corridor, and an Excel file keeps the total. It is also for a startup that wants to build an HR app or a leave management app. No knowledge of code is needed.`,
      `**This page never says how many days a person is entitled to, or what a company may refuse.** The rules of your company, checked with whoever is in charge of labour law, are written once, and the app applies them.`,
      `**Everything is constructed for the example:** the distribution company, the team of eight, the six requests, the ledger of twelve lines, the three routes, the ten pieces of information and their numbers. Only the feast dates come from a source, our public holidays page. The official pages quoted were read on 29 December 2026: they may change.`,
    ],
    sections: [
      { heading: 'Three approvals, and one person at the counter', body: [
        `The scene is constructed for the example. A distribution company, a team of eight people, named A to H. They cover three posts: the counter, the warehouse and delivery.`,
        `In the same week, three requests for Thursday are approved. **B** hands in a sheet of paper, signed at the counter by the person who runs it. **C** writes on WhatsApp, and the director answers “fine”. **H** meets HR in the corridor, and leaves with a yes.`,
      ], after: [
        `Each approval can be defended. At the counter, they knew that A, C and H could cover the counter without B. The director was thinking of the warehouse, where C works, and saw D and E there. HR was thinking of delivery, where H works, and was counting on F and G.`,
        `**On Thursday morning, the counter needs two people. Only A is there.** The Excel file will be updated on Sunday.`,
        `Nobody did anything wrong. Three people answered a question about somebody. **A leave request is not a question about a person, it is a question about a day.** The whole page starts from that sentence.`,
      ] },
      { heading: 'The short answer, in eight ideas', body: [
        `Here is the short version. Each idea has its own section below.`,
      ], list: [
        `**The day is visible before the approval:** who is already away, which posts are still covered.`,
        `**A request without an answer goes somewhere.** A named person answers when the manager is away.`,
        `**A refusal carries a reason and offers another date.**`,
        `**A balance is a list of lines,** never a number typed over another one.`,
        `**Approved leave can change length without anybody touching it:** the date of a feast is enough.`,
        `**The team knows who is away, not why.**`,
        `**An AI can turn a message into a request.** It does not approve, and it does not refuse.`,
        `**You start with one team and one type of leave,** not with ten modules.`,
      ], after: [
        `**What this page does not cover.** Organising shifts and clocking in: [the team schedule](${L.planning}). Reviewing and training: [the annual review](${L.annuel}). Recruiting: [managing applications](${L.recrut}). Publishing notes and a directory: [the intranet](${L.intranet}).`,
        `**Payroll is out of scope.** The app hands a list of validated absences to the person who prepares the pay, nothing more.`,
      ] },
      { heading: 'Do you need an app? Three honest cases', body: [
        `A leave management app is not always necessary. See which case is yours.`,
      ], preOrdered: [
        `**A shared calendar and a paper form are enough.** One team, one site, one person who approves, and few requests. Write the absences in a calendar that everybody can see, and keep the signed form. The rest of this page will give you better questions to ask.`,
        `**An existing HR product fits.** Your rules can be entered in its settings, so can your languages, and your data can come out again. Our list of [HR software in Algeria](${L.liste}) reports what each publisher states, with the source.`,
        `**An app of your own is justified.** Sites and posts that must be covered at the same time, people without a computer, three languages, or software already in place that has to receive the validated absences.`,
      ], after: [
        `**A test to help you choose:** take the scene at the counter and ask the tool what it shows to the third person who approves. If it shows a name and two dates, it does not show the day.`,
      ] },
      { heading: 'Who is left on Thursday? The day comes before the person', body: [
        `Back to our team. The minimum for each post is a rule invented for the example: two people at the counter, two in the warehouse, one on delivery. A and B work at the counter. C can cover the warehouse and the counter. D and E work in the warehouse. F and G deliver. H can deliver and cover the counter.`,
        `Six requests have arrived for one working week, from Sunday to Thursday. Each of them, alone, is reasonable:`,
      ], list: [
        `**B and H:** Thursday. **C:** Wednesday and Thursday.`,
        `**D:** Monday and Tuesday. **E:** Tuesday and Wednesday.`,
        `**G:** from Sunday to Tuesday.`,
        `**Approve a request, or take the approval back.** For each day, the calculation tries every way of assigning the people present and keeps the best one.`,
      ], visual: 'jeudi', after: [
        `**No single request empties a post.** B, C and H together leave the counter with one person on Thursday. Any two of them cause no problem at all: it is the third that changes the day, whichever it is.`,
        `**D and E:** each one is harmless, and the two together leave the warehouse with one person on Tuesday. **C and E** do the same on Wednesday. **G** changes nothing, in any combination: F and H can deliver.`,
        `If all six requests are approved, 3 posts out of 15 are not covered during the week. Out of the 64 possible combinations, 36 leave no gap.`,
        `**So the screen of the person who approves must show three things:** the absences already approved for that day, the requests still waiting, and what is left of each post if they say yes. Not a chart. One sentence is enough: “Thursday, counter: 1 person out of 2 if you approve.”`,
        `The app warns, and the person decides. They can approve anyway, and note how the counter will be covered.`,
      ] },
      { heading: 'What a leave request contains', body: [
        `Very little. Each extra field makes people put the request off, and ends up filled in carelessly.`,
      ], preOrdered: [
        `**From and to.** Two dates, the first and last day of absence. Write “last day of absence”, not “return”: the two get confused.`,
        `**A half-day, if your company accepts them.** Morning or afternoon, with the hours written next to it.`,
        `**The type.** A short list, in the words of your own rules.`,
        `**The person who replaces them,** if your rule asks for one. They receive a message and say whether they can.`,
        `**A note, optional.** Say next to the field who will read it. Nobody should have to guess whether they must justify themselves.`,
      ], after: [
        `**What is not asked for:** the name, the team, the balance, the number of days. The app knows them. A request that asks for them again is a sheet of paper inside a phone.`,
        `What the company may ask for with each type of absence is to be checked with whoever is in charge of labour law.`,
      ] },
      { heading: 'The screen before sending, filled in', body: [
        `The design system of the British government advises letting people check their answers before they submit them ([the page](${L.govcheck})). Here, the check also teaches something. This is the screen of F, on 2 February 2027, in our constructed example.`,
      ], list: [
        `**Your request:** leave, from Sunday 7 to Thursday 18 March 2027.`,
        `**Counted:** 7 days. Neither the weekend nor the feast is counted. This is the rule of this invented company, not a general rule.`,
        `**Good to know:** Eid al-Fitr is calculated for Tuesday 9 March. If it begins on the 10th, your leave will count as 8 days, and you will get a message.`,
        `**Already away in the team:** H, on 8 and 9 March.`,
        `**Delivery on those two days:** G is left. The minimum is one person.`,
        `**Balance today:** 14 days. **Available after this request:** 7 days.`,
        `**Suggested replacement:** G, who has not answered yet.`,
        `**Answer from:** your manager. Without an answer after two working days, the request goes to the person named to replace them.`,
        `**Two buttons:** “Change” and “Send”.`,
      ], after: [
        `Nothing is hidden behind a help link. **The person knows how many days, who is away, who answers and when,** before pressing.`,
        `The name of H appears without a reason and without a type. We come back to this in the section on what each person sees.`,
      ] },
      { heading: 'The empty template, to copy', body: [
        `Copy these ten lines and fill them in with a real request from last month. The exercise shows what your file cannot say yet.`,
      ], preOrdered: [
        `**Request from:** the person, their team, their site.`,
        `**From … to …:** first and last day of absence, half-day if any.`,
        `**Type:** one word from your list.`,
        `**Counted:** … days, with the rule in one sentence.`,
        `**Date that may move:** yes or no, and which one.`,
        `**Already away on those days:** names, without a reason.`,
        `**Most fragile post:** … people out of … on …`,
        `**Balance before, reserved, available after.**`,
        `**Answered by:** …; failing that, after … working days: …`,
        `**Answer:** yes, or no with a reason and another date, on … by …`,
      ], after: [
        `**If line 7 requires a phone call,** you know what the app has to do first.`,
      ] },
      { heading: 'A period when only a few people may be away', body: [
        `Stocktaking, the end of a month, the start of the school year, a large delivery. The company then limits the number of people away. What you may limit, and how to announce it, is to be checked with whoever is in charge of labour law. The app needs four pieces of information.`,
      ], list: [
        `**The period,** with a beginning and an end.`,
        `**The number:** how many people may be away at most, and in which team or at which post.`,
        `**The reason, in one sentence,** that the whole team can read: “warehouse stocktaking”.`,
        `**The date of the announcement.** A period announced after the requests is not treated like a period known for a long time.`,
      ], after: [
        `**The limit is shown before the request,** on the calendar, and not in an error message after sending. “From 14 to 18, only one person from the warehouse may be away. One request is already approved.”`,
        `Plan for the exception. A wedding falls during stocktaking: the request is sent anyway, marked “limited period”, and somebody decides.`,
      ] },
      { heading: 'First come, first served?', body: [
        `Two people want the same week, and only one can go. A rule is needed, and none is perfect.`,
      ], preOrdered: [
        `**The order of arrival.** Everybody understands it, and the app proves it with a time of sending. It favours the person who has a desk and a recent phone over the one who loads a van all morning.`,
        `**Taking turns.** The person who had last summer goes after the others. It is easy to follow over two years, and it requires keeping the history.`,
        `**A shared window.** Requests for the summer are sent in during two weeks, then looked at together. Nobody gains anything by asking at midnight. In return, everybody waits until the window closes.`,
        `**The decision of one person.** They see the two requests side by side and explain their choice in writing.`,
      ], after: [
        `**Choose, write the rule in three sentences, and show it in the app.** Somebody who gets a refusal can then find the rule that was already there before the request.`,
        `One detail matters: when two requests are possible separately and impossible together, the app tells both people and their manager as soon as the second one arrives.`,
      ] },
      { heading: 'Where does a request sleep? Three routes compared', body: [
        `A request that waits looks like a no, or like a yes, depending on the mood. **A request without an answer is an answer that nobody gave.**`,
        `Here are twelve constructed requests, over four weeks, and three ways of handling them. In the example, the manager is away for eight working days in a row, HR for two, and the director is present on 8 working days out of 20. Each of them answers on the first day of presence that follows. **Choose a route.**`,
      ], visual: 'circuit', after: [
        `**Three approvals, one after another:** 6 requests out of 12 are answered before the leave starts, 3 of them on the last working day. The other 6 are still open on the morning when the leave begins. The longest wait is 11 working days.`,
        `**Manager alone:** 7 answers in time, 5 requests open, 9 days at most. The route is short, and a single empty chair stops it.`,
        `**Manager, then a named person after two working days, HR informed:** 11 answers before the leave, 2 of them on the last working day, 1 request open, 4 days at most. The lost request had been sent two working days before the leave, while the manager was away. No route replaces a phone call in that case.`,
        `**And the third signature?** In the example, HR could see something new in 2 requests out of 12, and the director in 1. Do the same count at your company over the last twenty requests: what did the last signature change? When the answer is “nothing”, inform that person instead of waiting for them.`,
        `The replacement is arranged before the absence: when managers ask for their own leave, the app asks who answers in their place. For documents that several people have to sign, see [the signature route](${L.signature}).`,
      ] },
      { heading: 'Saying no, with a reason and another date', body: [
        `A refusal is sometimes necessary. What the company may refuse, and how soon it must answer, is to be checked with whoever is in charge of labour law. The form depends on you.`,
      ], list: [
        `**A reason about the day, not about the person.** “On Thursday, the counter would have only one person out of two.”`,
        `**Another date, calculated by the app:** “on Sunday or Monday, every post stays covered.”`,
        `**A button to accept that other date** without writing the request again.`,
        `**The refusal stays in the history** of the person and of the manager, with its reason.`,
        `**Never silence.** A request still open the day before the leave alerts somebody.`,
      ], after: [
        `Here is a refusal filled in, for H, in our example: “Your request for Thursday is not approved. B and C are already away, and the counter would have only one person. Wednesday is still possible: C will be away, and every post will be covered. Would you like to move your request to Wednesday?”`,
        `**Read that message as if you were H.** It judges nothing, and it ends with a question.`,
      ] },
      { heading: 'Cancelling leave, or coming back early', body: [
        `Plans change. Three cases to provide for from the first version, because each of them affects the balance.`,
      ], preOrdered: [
        `**Cancelling a pending request.** The reserved days are released at once. The manager sees the request leave their list, with the words “cancelled by the person”.`,
        `**Cancelling approved leave.** Your rule says who has to agree. The original approval stays in the history, and a new line gives the days back.`,
        `**Coming back early.** The person or their manager changes the end date. The app recounts and shows the difference before confirming.`,
      ], after: [
        `**In all three cases, the team calendar is updated straight away.** Otherwise, somebody organises Thursday around an absence that no longer exists.`,
        `The person who was to replace them gets the same message.`,
      ] },
      { heading: 'Approved leave whose length changes', body: [
        `F asked for 7 to 18 March 2027. The request is approved on 4 February. In March, the number of days changes, and nobody has touched the request.`,
        `The reason: the date of Eid al-Fitr. Our page on [public holidays in Algeria in 2027](${L.feries}) gives the calculated date, Tuesday 9 March, and the possible date one day later. It also compares past years: between 2024 and 2026, 10 of the 15 dates announced in Algeria fell on the calculated day, and 5 one day later. **Choose the date.**`,
      ], visual: 'fete', after: [
        `In the company of the example, neither the weekend, Friday and Saturday, nor the feast is counted. That is its own rule, written by the company. **With 9 March: 7 days counted. With 10 March: 8,** because the third day of the feast falls on a Friday, which was already not counted. **If nobody thought of it: 10.**`,
        `Three days too many in a file, and the person notices in June, or never. One day of difference, counted correctly but never explained, damages trust as well.`,
        `**What a good app does:**`,
      ], ordered: [
        `**It keeps both dates** and says so when the request is made.`,
        `**It marks the request “to be recounted”** as long as the date has not been announced.`,
        `**It recounts every request affected** when HR enters the announced date, once.`,
        `**It adds a line to the ledger** and tells the person: “The feast begins on 10 March. Your leave counts as 8 days instead of 7.”`,
      ] },
      { heading: 'Why do I have six days left?', body: [
        `An Excel cell gives a number, without saying where it comes from. The question then reaches HR, who know no more. **A leave balance is a list of lines.** The number is only their total.`,
        `Here is the ledger of F, constructed for the example, from January to March 2027. The days added are invented: they are not an entitlement, nor a rule to copy. **Move forward, line after line.**`,
      ], visual: 'ligne', after: [
        `**Stop at line 6.** F has just asked for 3 days in April. Their phone shows 6. The HR screen shows 9. The conversation starts badly, and both are right: F reads the days **available**, HR reads the **balance**. The 3 days of difference are **reserved** by a request without an answer.`,
        `**So show the three words everywhere,** in that order, on the phone and on the HR screen: balance, reserved, available. Never a number without its word.`,
        `**Look at line 11.** HR found an error: a half-day counted twice in the old file. They did not correct any cell. They added a line, with an author, a date and a reason. In six months, everybody will be able to read it again.`,
      ] },
      { heading: 'The ledger of F, line by line', body: [
        `Here is the same ledger in words, for your specification. Each line gives the date, what happened, then the balance and what is available. Constructed example.`,
      ], preOrdered: [
        `**3 January, HR:** balance taken from the old file, 12 days. Balance 12, available 12.`,
        `**31 January, the app:** 2 days added, rule of the example. Balance 14, available 14.`,
        `**2 February, F:** request from 7 to 18 March, 7 days reserved. Balance 14, available 7.`,
        `**4 February, manager:** request approved. Balance 7, available 7.`,
        `**28 February, the app:** 2 days added. Balance 9, available 9.`,
        `**1 March, F:** request for 3 days in April. Balance 9, available 6.`,
        `**2 March, F:** April request cancelled. Balance 9, available 9.`,
        `**9 March, the app:** the feast begins on the 10th, the leave counts as 8 days instead of 7. Balance 8, available 8.`,
        `**21 March, F:** request for half a day. Balance 8, available 7.5.`,
        `**22 March, manager:** half-day approved. Balance 7.5, available 7.5.`,
        `**23 March, HR:** half-day counted twice in the old file, given back. Balance 8, available 8.`,
        `**31 March, the app:** 2 days added. Balance 10, available 10.`,
      ], after: [
        `**Check it with an addition:** 12 + 2 + 2 + 0.5 + 2 = 18.5 days in; 7 + 1 + 0.5 = 8.5 days out; 10 are left. Anybody who can read a bank statement can read this one.`,
      ] },
      { heading: 'Leave planner in Excel: moving out without losing a day', body: [
        `A leave planner in Excel can go on serving a small team, with one person who keeps it. On the day you leave it, the danger is the first balance: **a wrong number carried into a new tool becomes a wrong number that looks serious.**`,
      ], preOrdered: [
        `**Choose a freeze date.** From that day on, nobody changes the file any more. You keep it, read-only.`,
        `**List what is approved but not taken yet.** These absences go into the app one by one, and not inside the total.`,
        `**Each person receives their own balance** and the known details, then answers: “that is right” or “something is missing”.`,
        `**Disagreements are settled before the opening,** one at a time, with the papers. The result becomes a line, with its reason.`,
        `**The confirmed balance becomes the first line of the ledger:** “carried in on 3 January, confirmed by the person”.`,
      ], after: [
        `**Do not copy years of history cell by cell** for the sake of completeness. Carry in a confirmed balance, and keep the old file beside it.`,
        `If the file also does something else, with its colours and macros, the method is in [turning an Excel file into an application](${L.excel}).`,
      ] },
      { heading: 'Who sees what? Away, yes; why, no', body: [
        `A team calendar where everybody reads “sick” next to a name tells the whole floor about somebody’s private life. Take ten pieces of information about one absence, and four people looking at it. The sharing is constructed for the example; have yours validated by a lawyer. **Change the point of view.**`,
      ], visual: 'voit', after: [
        `**A colleague reads 3 pieces of information out of 10:** who is away, the dates, who replaces them. That is enough to work. **The manager reads 7,** with the type, the balance, the phone number left and the person who approved. **HR reads all 10.**`,
        `**The server administrator reads none.** They see that request number 214 has changed. Announcing this is not enough: it depends on how the app is built. Ask for a demonstration with the technical account, and not only for a sentence in a proposal.`,
        `**For a sensitive absence, the manager may read “other absence”,** and HR the detail. The word “sick” does not travel: not to the calendar, not to a notification, not to an exported file.`,
        `One forgotten detail: the reason the person writes in the note. Show them, next to the field, who will be able to read it.`,
      ] },
      { heading: 'The absence nobody planned', body: [
        `Seven in the morning. Somebody calls: “I cannot come in”. This is not a leave request, and the person does not have to open an app in that state.`,
      ], preOrdered: [
        `**The person lets the company know as they can:** a call, a message, a relative.`,
        `**Whoever takes the call records the absence,** in two taps: the name, “today”, and the end if it is known.`,
        `**The team sees “away today”,** and the posts to cover. Nothing else.`,
        `**The manager looks for a solution,** with the list of people who can cover that post.`,
        `**The document, if any, arrives later,** photographed by the person and readable by HR only. What it must contain, and whether it is requested, is to be checked with whoever is in charge of labour law.`,
        `**HR gives the absence its type,** and the ledger receives the right line, or none.`,
      ], after: [
        `**Absence management is not surveillance.** The app has no reason to count somebody’s Mondays, or to put a colour on their name.`,
      ] },
      { heading: 'No computer, no company e-mail, several sites', body: [
        `An HR app that only the offices open leaves paper in place for everybody else. Four decisions to make.`,
      ], list: [
        `**The phone number as a login,** with a code received by message. Its limits and how to set it up are in [login by SMS](${L.otp}).`,
        `**Entering a request for somebody else.** A manager records the request of a person without a phone. The request carries both names, and the person receives a confirmation, printed if needed.`,
        `**A shared tablet in the warehouse.** People identify themselves, make the request, and the session closes on its own. The name of the previous person never stays on the screen.`,
        `**One site does not hide the others.** Somebody who works in Algiers on Sunday and in Sétif on Wednesday has one balance, and two managers who see the same absence.`,
      ], after: [
        `**Offline,** the request is filled in, shows “not sent yet”, and is sent once when the connection comes back. The mechanism is explained in [working offline](${L.horsligne}).`,
      ] },
      { heading: 'Three languages, one ledger', body: [
        `The same team may read Arabic in the warehouse, French in the office and English at the head office of a partner. Each person chooses their language, and everybody reads the same ledger.`,
      ], list: [
        `**Types of absence have one code and three labels.** “Congé”, “leave” and “عطلة” are a single line of the list.`,
        `**Notes are not translated silently.** If a translation is offered, the original text stays visible.`,
        `**Dates are written with the day in words:** “Thursday 18 March”. A date in figures can be read in two ways, depending on habits.`,
        `**In Arabic, the screen runs from right to left,** the calendar too, and numbers keep their direction.`,
      ], after: [
        `Try it with a real balance of 7.5 days: the decimal separator, the plural and the half-day change with the language. The other traps are in [building in Arabic and French](${L.arfr}).`,
      ] },
      { heading: 'Google Calendar and Outlook: the trap of the last day', body: [
        `The team already looks at a calendar. Send the approved absences there, rather than asking everybody to open a second one. The common format is called iCalendar.`,
        `It hides a trap. In this standard, the end of an event is not included in the event. The official document gives the example of a festival from 28 June to 8 July 2007 inclusive, whose end is written as 9 July ([the page](${L.ical})).`,
      ], after: [
        `**F’s leave, from 7 to 18 March, is therefore exported with 19 March as its end.** If 18 is written, the calendar shows F back on the 18th, and somebody books a meeting with them that day.`,
        `**Three other precautions:**`,
      ], ordered: [
        `**The title says “F, away”,** without a type or a reason. A shared calendar gets shared again.`,
        `**A cancellation removes the event,** instead of adding a second one.`,
        `**The app remains the reference.** Moving the event in the calendar does not change the request, and a line inside the event says so.`,
      ] },
      { heading: 'A locked screen can be read over a shoulder', body: [
        `A phone lying on the counter lights up: “Your sick leave is approved”. Three people have read it.`,
        `On Android, the app chooses what the locked screen shows: everything, nothing, or only basic information such as the icon and the title ([the page](${L.notifand})). **Even with that middle setting, the title is visible. So it must not tell anything.**`,
      ], list: [
        `**A correct title:** “You have an answer”. The detail waits inside the app.`,
        `**One notification per decision,** not one for each step of the route.`,
        `**Not at night.** An answer given at 10 p.m. goes out in the morning, unless the leave starts the next day.`,
        `**A reminder for the person who has to answer,** before the request goes to their replacement.`,
        `**A list inside the app,** for those who have turned notifications off.`,
      ], after: [
        `The choice between push notification, SMS and WhatsApp is in [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'Certificates, copies, documents: the small requests that follow', body: [
        `When the leave request works, the team asks for the rest. These requests can follow the same route: one person asks, another answers, the result is kept.`,
      ], preOrdered: [
        `**An employment certificate.** The person chooses the language and the purpose, HR checks and uploads the document.`,
        `**A copy of a certificate already handed in.** They find it on their own, without asking.`,
        `**A change of address or phone number.** HR validates it, and the old value stays in the history.`,
        `**Equipment or work clothes.** Same route, a different person who answers.`,
      ], after: [
        `**Add one at a time, and never on the first day.** Each new request raises the same questions: who answers, who replaces them, who sees it. Nothing here concerns salary or money.`,
      ] },
      { heading: 'Security: changing one digit in the address', body: [
        `Request 214 opens at an address that ends with 214. What happens if somebody types 215? In a badly built app, they read another person’s absence.`,
        `The OWASP organisation puts this flaw first in its 2023 list of API risks. It writes that every endpoint that receives the ID of an object and acts on it should check that the logged-in user has the right to perform that action on that object ([the page](${L.bola})).`,
      ], list: [
        `**The check is made on the server, each time a request is opened.** Hiding a button protects nothing.`,
        `**A log records who changed what, and when:** approval, correction, change of a feast date, export.`,
        `**The log does not tell people’s private lives.** The OWASP cheat sheet on logging advises, as a general rule, against recording sensitive personal data directly in logs, and names health as an example ([the page](${L.journal})). Write “type changed by HR”, and not the type.`,
        `**When somebody leaves, access closes the same day,** and the history stays with the company.`,
        `**Backups are encrypted, and somebody has already tried to restore one.**`,
      ], after: [
        `**The test to ask for in a demonstration:** open a request with a colleague’s account, then change the number. The expected answer is a refusal, without details.`,
        `How long each piece of data is kept is to be decided with a lawyer.`,
      ] },
      { heading: 'Installing an app reserved for your team', body: [
        `You do not need the whole world to find your app in a store. Three ways, to be chosen according to the team’s phones.`,
      ], preOrdered: [
        `**A web app on the home screen.** An address, an icon, no store. On iPhone, notifications for web apps added to the Home Screen arrived with iOS 16.4. The permission request must follow an action by the person, such as tapping a button ([the page](${L.webpush})). For a leave request, try this way first.`,
        `**A private app on Android.** Managed Google Play, the version of Google Play for organisations, lets you publish an app for your organisation alone, from a device management console. The page states that not all of these consoles offer it: check yours ([the page](${L.prive})).`,
        `**A custom app on iPhone.** Apple describes apps meant for a specific organisation, including for its internal use, distributed through Apple Business ([the page](${L.applebiz})).`,
      ], after: [
        `**Do the phones belong to the company or to the people?** Ask that question first. A console that manages somebody’s personal phone calls for a written explanation and a clear agreement.`,
        `Check on their pages that the Google and Apple programmes cover your country. Publishing accounts are opened in the name of your company. See also [our mobile apps](${L.mobile}).`,
      ] },
      { heading: 'What AI can do here, and what it does not do', body: [
        `Somebody writes: “I won’t be in Thursday and Sunday, my sister’s wedding”. An AI model can turn that sentence into a request.`,
      ], preOrdered: [
        `**It proposes:** away on Thursday and Sunday, two complete dates, type to be confirmed.`,
        `**It leaves the reason out.** “My sister’s wedding” goes into the note only if the person wants it to.`,
        `**It asks the missing question:** “the Friday and Saturday in between are not working days, so is this one single absence?”`,
        `**The person checks and sends.** The AI sends nothing in their place.`,
      ], after: [
        `**A second use: “how many do I have left?”** The AI reads the ledger and answers with the three words: “your balance is 9 days, 3 are reserved, 6 are available”, then quotes the lines. It does not do the arithmetic itself.`,
        `Technically, this is tool use. Anthropic’s documentation describes a model that returns a structured call, which your application runs. It also warns that, if a piece of information is missing, a model may guess it instead of asking ([the page](${L.outils})). **A guessed date is exactly the error to look for.** Measure with your own sentences, darija included, as in [measuring that an AI works](${L.mesure}).`,
        `**Four things forbidden, to be written in the contract:** approving a request, refusing it, guessing the reason for an absence, ranking people by their absences.`,
        `If these messages must not leave the company, the AI can run on your servers or in Europe: see [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Three things to measure, and none about people', body: [
        `Measure the route, not the people.`,
      ], preOrdered: [
        `**The time to an answer,** from the first sending to the yes or the no. Look at the slowest request, not only at the average.`,
        `**Requests still open the day before the leave.** The right number is zero. Each one deserves a sentence of explanation.`,
        `**Corrections of balances.** A few at the start are normal, after the file has been carried in. If they continue, a rule is badly written.`,
      ], after: [
        `**What is not measured:** a ranking of the people who are away most. Such a table changes the way people ask, and answers a question that this app does not raise.`,
      ] },
      { heading: 'Nine mistakes to avoid', body: [
        `To be checked in front of a mock-up or a demonstration.`,
      ], list: [
        `**A balance typed over the old one,** without a line or a reason.`,
        `**The reason for an absence visible to the whole team.**`,
        `**One person who approves, and nobody to replace them.**`,
        `**The feast forgotten,** or a single date in the calendar.`,
        `**A request approved without seeing the day.**`,
        `**Ten modules on the first day,** nine of them empty.`,
        `**“Back on” and “last day” confused** on the same screen.`,
        `**An export that shows everything,** when the screen was hiding half of it.`,
        `**A company rule that only the developer knows.**`,
      ], after: [
        `**The test of the scene:** have B, C, then H approved by three different people. The third must read “counter: 1 person out of 2” before pressing.`,
      ] },
      { heading: 'The first version: one team, one type, one route, one ledger', body: [
        `Choose the team where absences cause the most trouble, with a manager who wants to try.`,
      ], preOrdered: [
        `**Write your counting rules on one page,** and have them checked by whoever is in charge of labour law.`,
        `**Write down the posts and their minimum.** One figure per post and per day.`,
        `**Name the person who answers, and their replacement.**`,
        `**Enter the public holidays of the year,** with both possible dates for the feasts.`,
        `**Carry in the balances,** confirmed one by one.`,
        `**Open with a single type of leave.** Unplanned absences come next.`,
      ], after: [
        `The first five steps are done on paper, before the first screen. **They are worth doing for an existing product as well as for an app of your own.**`,
      ] },
      { heading: 'Two weeks beside the old way', body: [
        `For two weeks, the team makes its requests in the app, and the person who keeps the file goes on keeping it. That is double work. Say so, with an end date.`,
      ], list: [
        `**Each day:** are the people away in the app the people who are really away?`,
        `**Each request:** how long until the answer, and who answered?`,
        `**One deliberate test:** the manager answers nothing for three working days. Does the request reach the replacement?`,
        `**At the end:** compare the two balances, person by person.`,
      ], after: [
        `**When the two balances differ, look for the line, not for somebody to blame.** The error may be in the old file, in the rule or in the app. The ledger says which.`,
        `If everything matches, close the old file on the day you announced. Two versions of the truth that last end up contradicting each other.`,
      ] },
      { heading: 'You are building an HR app for other companies', body: [
        `A startup has one more problem to solve: each client company may count in its own way.`,
      ], list: [
        `**The counting rule is set without code,** dated, and tried on a case before it takes effect.`,
        `**No legal rule announced as automatic.** Say that each company writes and checks its own.`,
        `**The data of one company is never visible to another,** and the test of the changed number in the address is also run between two companies.`,
        `**Leaving is provided for:** each ledger can be exported, line by line, in a readable format.`,
        `**One task done very well** makes a better demonstration than twelve menus.`,
      ], after: [
        `To see who develops this kind of product, read [SaaS development in Algeria](${L.saas}).`,
      ] },
      { heading: 'Twelve situations to try before opening', body: [
        `Each line gives the situation, what the person sees, then what the manager sees. Fill in your own beside it.`,
      ], preOrdered: [
        `**Two requests for the same day, at the same minute.** The person: “request received, another one concerns this day”. The manager: both, side by side.`,
        `**Manager away.** The person: the name of whoever will answer. The manager: on their return, what was decided without them.`,
        `**Request that runs over a feast.** The person: both possible lengths. The manager: “to be recounted”.`,
        `**Leave cut short.** The person: the days given back, before confirming. The manager: the new return date.`,
        `**Half-day.** The person: morning or afternoon, with the hours. The manager: the post, for that half of the day.`,
        `**Request sent offline.** The person: “not sent yet”. The manager: a single request, with the time it was entered and the time it arrived.`,
        `**Change of team.** The person: their balance unchanged. The new manager: the leave already approved. The previous one: nothing new any more.`,
        `**Two sites.** The person: a single request. The two managers: the same absence, each with their own posts.`,
        `**Leave cancelled after approval.** The person: a line that gives the days back. The manager: the day brought up to date.`,
        `**Balance contested.** The person: a button, “this line looks wrong to me”. HR: the line, the question, and a written answer.`,
        `**Request made for somebody else.** The person: a confirmation, with the name of whoever entered it. The manager: both names.`,
        `**Somebody leaves the company.** The person: their ledger, to keep. The manager: their pending requests closed, and the access cut.`,
      ], after: [
        `**A situation without an answer is a decision the developer will have to take alone,** without your knowing.`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `“A modern and intuitive leave management” cannot be checked. These sentences can.`,
      ], preOrdered: [
        `**Before approving, the person sees who is away that day and each post below its minimum.**`,
        `**Before sending, the person sees the days counted, the balance and what is available after the request.**`,
        `**A request without an answer after two working days goes to a named person.**`,
        `**A refusal is not sent without a written reason.**`,
        `**The balance is the sum of the lines. No screen allows it to be changed directly.**`,
        `**Each line carries an author, a date and a reason.**`,
        `**Changing the date of a feast recounts the requests affected and tells each person.**`,
        `**A colleague reads the name, the dates and the replacement, nothing else, including in exports.**`,
        `**No notification contains the type of an absence or its reason.**`,
        `**Changing the number of a request in the address never shows that of another person.**`,
        `**An absence from 7 to 18 is shown up to and including the 18th in Google Calendar and Outlook.**`,
        `**Each counting rule is written in plain language, with the name of whoever checked it.**`,
      ], after: [
        `The delay of two working days is that of the example: use your own. For the rest of the document, see [the specification of an application](${L.cahier}). On delivery day, check the twelve sentences with [a completed test sheet](${L.recette}).`,
      ] },
      { heading: 'Nine words for talking with the technical team', body: [
        `One sentence per word.`,
      ], list: [
        `**Ledger.** A list of lines that is added to and never erased; the balance is its total.`,
        `**Role-based access.** What each person sees depends on their function, and not on their name.`,
        `**Workflow.** The route of a request, with its delays and its replacements.`,
        `**Idempotent request.** A request sent twice and recorded once.`,
        `**Audit log.** The list of who did what, and when.`,
        `**iCalendar.** The common format of calendars, in which the end date is not included.`,
        `**Push notification.** A message the phone displays without the app being open.`,
        `**Single sign-on.** The same account for several of the company’s tools.`,
        `**Webhook.** An automatic message that tells another piece of software: “absence validated”.`,
      ] },
      { heading: 'The best companies to create an HR app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company states on its own pages, with the date it was read. **They did not check experience with HR apps.** Here is where to look, then what to ask.`,
      ], list: [
        `**A product that is ready:** [HR software in Algeria](${L.liste}).`,
        `**An app for the team’s phones:** the [app development companies](${L.apps}) and the list of [mobile development companies](${L.appsm}).`,
        `**Software linked to what you already have:** [custom software development](${L.sm}).`,
      ], after: [
        `Then six questions, for all of them, ours included. **Ask to be shown, instead of being told.**`,
      ], ordered: [
        `**“Show me what happens to a request when the manager is away.”**`,
        `**“Show me the screen of the third person who approves for Thursday.”**`,
        `**“Change the date of Eid. What does the person already approved receive?”**`,
        `**“Correct a wrong balance in front of me. Where is the old value?”**`,
        `**“Log in as a colleague. What do you read about my absence?”**`,
        `**“Export everything. Can I read the file without your app?”**`,
      ] },
      { heading: 'Symloop, and a calendar you can take now', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**One part of your project is already online, free of charge:** our [calendar of public holidays in 2027](${L.feries}), with both possible dates of the feasts, a working-day calculation and Excel, ICS, CSV and JSON files. Use it, with or without us.`,
      ], list: [
        `**A written scope before starting.** Your twelve sentences can go into it.`,
        `**A demo every two weeks.** Ask for the scene at the counter in it, with your own posts.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Bring your current file, without the names, and three requests that went badly. See [software development](${L.soft}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the HR app', faq: [
        { q: 'What is an HR app for?', a: `For taking a request from the person who makes it to the person who answers, then keeping a trace that can be read. Start with the leave request: the whole team makes it, and its result is visible every morning. Certificates, documents and announcements come next.` },
        { q: 'How can leave be managed without Excel?', a: `With three elements: a request that shows the whole day before anyone approves, a named person who answers in place of an absent manager, and a ledger in which each movement is a line. A shared calendar and a signed form are enough for a small team.` },
        { q: 'Can we go on with a leave planner in Excel?', a: `Yes, for one team, one site and one person who keeps it. In that case, replace the cell with the total by a list of lines, with a date and a reason. When three people approve leave without seeing one another, the file comes too late.` },
        { q: 'Who approves when the manager is away?', a: `A person named in advance, after a delay that your company writes down. In our constructed example, this replacement takes the answers given before the leave from 7 to 11 out of 12. HR is informed, without the request waiting for them.` },
        { q: 'Can colleagues see the reason for an absence?', a: `They do not need it to work. Show who is away, the dates and who replaces them. The type, the reason and the documents stay with the people your company has designated. Have this sharing validated by a lawyer.` },
        { q: 'What happens if the date of Eid changes?', a: `The app keeps the calculated date and the possible date one day later. When the date is announced, it recounts the requests affected, adds a line to the ledger and tells each person. In the constructed example, a period of leave goes from 7 to 8 days in this way.` },
        { q: 'How are the balances of the old file moved?', a: `Freeze the file on a date, send each person their own balance, settle the disagreements, then enter the confirmed balance as the first line. Leave approved but not taken yet is added one absence at a time.` },
        { q: 'Is a company e-mail address needed?', a: `No. A phone number can serve as a login, with a code received by message. For anybody without a suitable phone, a manager enters the request, or a shared tablet is placed on the site.` },
        { q: 'Does it work on iPhone and Android?', a: `Yes, as a web app on the home screen or as an installed app. On iPhone, notifications from a web app require iOS 16.4 at least and adding it to the Home Screen. Try it on the team’s real phones.` },
        { q: 'Does an HR app do payroll?', a: `Not the one described on this page. It hands a list of validated absences to the person or the software that prepares the pay. That is another trade, with its own rules.` },
        { q: 'Can an AI approve a leave request?', a: `It must not. It can turn a message into a request that the person checks, or answer “how many do I have left?” by reading the ledger. Approval and refusal stay with a person, whose name is displayed.` },
        { q: 'Where should we begin?', a: `With one page of rules, checked with whoever is in charge of labour law, and the list of posts with their minimum. Then one team, one type of leave, one route and one ledger, for two weeks beside the old way.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A leave request is not a question about a person, it is a question about a day.' },
      { after: 9, text: 'A request without an answer is an answer that nobody gave.' },
      { after: 13, text: 'A leave balance is a list of lines.' },
    ],
    cta: { eyebrow: 'Your first Thursday', title: 'Who will be at the counter on Thursday, and who already knows?', body: 'Send us your posts, their minimum and one request that went badly. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.planning, kind: 'Teams', name: 'The team schedule and clocking in' },
      { href: L.feries, kind: 'Data', name: 'Public holidays 2027: calendar, Excel and ICS' },
      { href: L.annuel, kind: 'HR', name: 'The annual review and the training plan' },
      { href: L.recrut, kind: 'HR', name: 'Recruitment software' },
      { href: L.intranet, kind: 'Internal', name: 'Creating a company intranet' },
      { href: L.excel, kind: 'Excel', name: 'Turning an Excel file into an application' },
    ] },
  },
  ar: {
    kind: 'الموارد البشرية، والإدارة، والمكاتب، والورشات، وعدة مواقع، والشركات الناشئة · طلب العطلة · الجزائر · 2027',
    title: 'تطبيق الموارد البشرية في الجزائر (2027): طلب العطلة، ومن يبقى يوم الخميس، ورصيد يمكن شرحه',
    dek: 'ثلاث عطل قُبلت في الأسبوع نفسه، ومن وافق عليها ثلاثة أشخاص لهم كلهم الحق في الموافقة. وصباح الخميس، شخص واحد في شباك البيع. إليك كيف يُظهر الطلب اليوم كله قبل الموافقة، ويصل جوابه في وقته، ويترك رصيداً يستطيع كل واحد أن يراجعه.',
    publishedAt: 'ديسمبر 2026', readTime: '37 دقيقة قراءة', author: 'Symloop', about: ['تطبيق الموارد البشرية', 'تطبيق تسيير العطل', 'تسيير الغيابات', 'طلب عطلة', 'جدول العطل على Excel', 'رصيد العطل', 'تقويم الفريق', 'تطوير تطبيق الموارد البشرية'],
    intro: [
      `**تطبيق الموارد البشرية يبدأ بالحركة التي يقوم بها الفريق كله: طلب العطلة.** الطلب الجيد يُظهر من الغائب أيضاً، ويصل جوابه قبل الموعد، ويعطي رصيداً يمكن شرحه سطراً بعد سطر. أما الباقي، من شهادات ووثائق وإعلانات، فيأتي بعد ذلك، حين يكون الجميع قد اعتادوا فتح التطبيق لهذا الغرض.`,
      `هذه الصفحة لمصلحة الموارد البشرية، أو للمدير، أو لمن يسيّر المكتب، في شركة من ثلاثين شخصاً إلى بضع مئات. تُطلب فيها العطلة على ورقة أو عبر WhatsApp أو في الرواق، ويحتفظ ملف Excel بالمجموع. وهي أيضاً لشركة ناشئة تريد بناء تطبيق للموارد البشرية. لا تحتاج إلى معرفة البرمجة.`,
      `**لا تذكر هذه الصفحة أبداً عدد الأيام التي هي من حق الموظف، ولا ما يجوز للشركة أن ترفضه.** تُكتب قواعد شركتك مرة واحدة، بعد التحقق منها مع المكلّف بقانون العمل، ثم يطبّقها التطبيق.`,
      `**كل ما يلي مركّب للمثال:** شركة التوزيع، وفريق الثمانية، والطلبات الستة، والسجل باثني عشر سطراً، والمسارات الثلاثة، والمعلومات العشر، وكل أرقامها. وحدها تواريخ العيد لها مصدر، وهو صفحتنا عن العطل الرسمية. أما الصفحات الرسمية المذكورة فقد قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'ثلاث موافقات، وشخص واحد في شباك البيع', body: [
        `المشهد مركّب للمثال. شركة توزيع، وفريق من ثمانية أشخاص، أسماؤهم من A إلى H. يشغلون ثلاثة مناصب: شباك البيع، والمخزن، والتوصيل.`,
        `في الأسبوع نفسه، قُبلت ثلاثة طلبات ليوم الخميس. سلّم **B** ورقة وقّعها رئيس شباك البيع. وكتب **C** على WhatsApp، فأجاب المدير «موافق». والتقى **H** بمصلحة الموارد البشرية في الرواق، وعاد بكلمة نعم.`,
      ], after: [
        `لكل موافقة ما يبرّرها. في شباك البيع، كانوا يعرفون أن A وC وH يستطيعون شغل المنصب دون B. وكان المدير يفكّر في المخزن، حيث يعمل C، ويرى D وE حاضرين. وكانت مصلحة الموارد البشرية تفكّر في التوصيل، حيث يعمل H، وتعوّل على F وG.`,
        `**صباح الخميس، يحتاج شباك البيع إلى شخصين. ولا يوجد إلا A.** أما ملف Excel فسيُحدَّث يوم الأحد.`,
        `لم يخطئ أحد. أجاب ثلاثة أشخاص عن سؤال يخص شخصاً. **طلب العطلة ليس سؤالاً عن شخص، بل هو سؤال عن يوم.** ومن هذه الجملة تنطلق الصفحة كلها.`,
      ] },
      { heading: 'الجواب القصير، في ثماني أفكار', body: [
        `هذا هو الأهم. ولكل فكرة قسمها في ما يلي.`,
      ], list: [
        `**يظهر اليوم كله قبل الموافقة:** من الغائب أصلاً، وأي المناصب تبقى مغطاة.`,
        `**الطلب الذي لا جواب له يذهب إلى مكان ما.** شخص معيّن بالاسم يجيب حين يغيب المسؤول المباشر.`,
        `**الرفض يحمل سبباً، ويقترح تاريخاً آخر.**`,
        `**الرصيد قائمة من الأسطر،** وليس رقماً يُكتب فوق رقم آخر.`,
        `**قد تتغيّر مدة عطلة مقبولة دون أن يلمسها أحد:** يكفي أن يتغيّر تاريخ العيد.`,
        `**يعرف الفريق من الغائب، ولا يعرف لماذا.**`,
        `**يستطيع الذكاء الاصطناعي أن يحوّل رسالة إلى طلب.** لكنه لا يقبل ولا يرفض.`,
        `**البداية بفريق واحد ونوع واحد من العطل،** وليس بعشر وحدات.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** تنظيم أوقات العمل وتسجيل الحضور: [جدول الفرق](${L.planning}). التقييم والتكوين: [التقييم السنوي](${L.annuel}). التوظيف: [تسيير الترشيحات](${L.recrut}). نشر المذكرات ودليل الموظفين: [الشبكة الداخلية](${L.intranet}).`,
        `**الأجور خارج الموضوع.** يسلّم التطبيق قائمة الغيابات المصادق عليها إلى من يحضّر الأجور، ولا شيء غير ذلك.`,
      ] },
      { heading: 'هل تحتاج إلى تطبيق؟ ثلاث حالات بصراحة', body: [
        `تطبيق تسيير العطل ليس ضرورياً دائماً. انظر أي حالة هي حالتك.`,
      ], preOrdered: [
        `**يكفي تقويم مشترك وورقة.** فريق واحد، وموقع واحد، وشخص واحد يوافق، وطلبات قليلة. سجّل الغيابات في تقويم يراه الجميع، واحتفظ بالورقة الموقّعة. وستعطيك بقية الصفحة أسئلة أفضل تطرحها.`,
        `**يناسبك منتج موجود للموارد البشرية.** تدخل قواعدك في إعداداته، ولغاتك أيضاً، ويمكن أن تخرج منه بياناتك. تنقل قائمتنا عن [برامج الموارد البشرية في الجزائر](${L.liste}) ما ينشره كل صاحب برنامج، مع المصدر.`,
        `**تطبيق خاص بك له ما يبرّره.** مواقع ومناصب يجب تغطيتها في الوقت نفسه، أو أشخاص دون حاسوب، أو ثلاث لغات، أو برنامج موجود يجب أن يستقبل الغيابات المصادق عليها.`,
      ], after: [
        `**تجربة تساعدك على الاختيار:** خذ مشهد شباك البيع، واسأل ماذا تعرض الأداة على ثالث من يوافق. إذا عرضت اسماً وتاريخين، فهي لا تعرض اليوم.`,
      ] },
      { heading: 'من يبقى يوم الخميس؟ اليوم قبل الشخص', body: [
        `نعود إلى فريقنا. الحد الأدنى لكل منصب قاعدة مخترعة للمثال: شخصان في شباك البيع، وشخصان في المخزن، وشخص واحد في التوصيل. يشغل A وB شباك البيع. ويشغل C المخزن وشباك البيع. ويشغل D وE المخزن. ويقوم F وG بالتوصيل. ويقوم H بالتوصيل ويشغل شباك البيع.`,
        `وصلت ستة طلبات لأسبوع عمل واحد، من الأحد إلى الخميس. وكل طلب منها، وحده، معقول:`,
      ], list: [
        `**B وH:** الخميس. **C:** الأربعاء والخميس.`,
        `**D:** الاثنين والثلاثاء. **E:** الثلاثاء والأربعاء.`,
        `**G:** من الأحد إلى الثلاثاء.`,
        `**اقبل طلباً أو تراجع عن قبوله.** لكل يوم، يجرّب الحساب كل طرق توزيع الحاضرين ويحتفظ بأفضلها.`,
      ], visual: 'jeudi', after: [
        `**لا يوجد طلب واحد يُفرغ منصباً وحده.** أما B وC وH معاً فيتركون شخصاً واحداً في شباك البيع يوم الخميس. وقبول أي اثنين منهم لا يطرح مشكلة: الثالث هو الذي يغيّر اليوم، أياً كان.`,
        `**D وE:** كل طلب وحده لا ضرر فيه، والاثنان معاً يتركان شخصاً واحداً في المخزن يوم الثلاثاء. **C وE** يفعلان الشيء نفسه يوم الأربعاء. أما **G** فلا يغيّر شيئاً، مهما كانت الطلبات الأخرى: يستطيع F وH القيام بالتوصيل.`,
        `إذا قُبلت الطلبات الستة، تبقى ثلاثة مناصب من أصل 15 دون تغطية خلال الأسبوع. ومن بين 64 تركيبة ممكنة، 36 تركيبة لا تترك أي فراغ.`,
        `**يجب إذن أن تعرض شاشة من يوافق ثلاثة أمور:** الغيابات المقبولة في ذلك اليوم، والطلبات التي ما زالت تنتظر، وما يبقى في كل منصب إذا قال نعم. لا حاجة إلى رسم بياني. تكفي جملة: «الخميس، شباك البيع: شخص واحد بدل اثنين إذا وافقت».`,
        `التطبيق ينبّه، والإنسان يقرّر. يمكنه أن يوافق رغم ذلك، وأن يسجّل كيف سيُغطى شباك البيع.`,
      ] },
      { heading: 'ماذا يحتوي طلب العطلة', body: [
        `أشياء قليلة. كل خانة زائدة تؤخّر الإرسال، وينتهي بها الأمر مملوءة كيفما اتفق.`,
      ], preOrdered: [
        `**من وإلى.** تاريخان، أول يوم غياب وآخر يوم غياب. اكتب «آخر يوم غياب» وليس «العودة»، حتى لا يختلط الأمران.`,
        `**نصف يوم، إذا كانت شركتك تقبله.** صباحاً أو مساءً، مع كتابة الساعات بجانبه.`,
        `**النوع.** قائمة قصيرة، بكلمات نظامك الداخلي.`,
        `**من يعوّض الموظف،** إذا طلبت قاعدتك ذلك. تصله رسالة، ويقول هل يستطيع.`,
        `**ملاحظة، اختيارية.** اكتب بجانب الخانة من سيقرؤها. لا ينبغي أن يخمّن أحد هل عليه أن يبرّر طلبه.`,
      ], after: [
        `**ما لا يُطلب:** الاسم، والفريق، والرصيد، وعدد الأيام. فالتطبيق يعرفها. والطلب الذي يسأل عنها من جديد ورقة داخل هاتف.`,
        `ما يجوز للشركة أن تطلبه مع كل نوع من الغياب يُتحقق منه مع المكلّف بقانون العمل.`,
      ] },
      { heading: 'الشاشة قبل الإرسال، مملوءة', body: [
        `ينصح نظام التصميم الخاص بالحكومة البريطانية بالسماح للناس بمراجعة إجاباتهم قبل إرسالها ([الصفحة](${L.govcheck})). والمراجعة هنا تفيد بشيء جديد أيضاً. هذه شاشة F في الثاني من فيفري 2027، في مثالنا المركّب.`,
      ], list: [
        `**طلبك:** عطلة، من الأحد 7 مارس إلى الخميس 18 مارس 2027.`,
        `**المحسوب:** سبعة أيام. لا تُحسب عطلة نهاية الأسبوع ولا العيد. هذه قاعدة هذه الشركة المخترعة، وليست قاعدة عامة.`,
        `**للعلم:** عيد الفطر محسوب ليوم الثلاثاء 9 مارس. وإذا بدأ في 10 مارس، حُسبت عطلتك ثمانية أيام، ووصلتك رسالة.`,
        `**الغائب في الفريق:** H، يومي 8 و9 مارس.`,
        `**التوصيل في هذين اليومين:** يبقى G. والحد الأدنى شخص واحد.`,
        `**الرصيد اليوم:** 14 يوماً. **المتاح بعد هذا الطلب:** سبعة أيام.`,
        `**من يعوّضك، اقتراح:** G، ولم يجب بعد.`,
        `**الجواب من:** مسؤولك المباشر. وإذا لم يصل جواب بعد يومي عمل، انتقل الطلب إلى الشخص المعيّن لينوب عنه.`,
        `**زران:** «تعديل» و«إرسال».`,
      ], after: [
        `لا شيء مخفي خلف رابط للمساعدة. **يعرف الموظف كم يوماً، ومن الغائب، ومن سيجيب ومتى،** قبل أن يضغط.`,
        `يظهر اسم H دون سبب ودون نوع. نعود إلى ذلك في القسم الخاص بما يراه كل واحد.`,
      ] },
      { heading: 'النموذج الفارغ، للنسخ', body: [
        `انسخ هذه الأسطر العشرة واملأها بطلب حقيقي من الشهر الماضي. يكشف التمرين ما لا يستطيع ملفك أن يقوله بعد.`,
      ], preOrdered: [
        `**طلب من:** الموظف، وفريقه، وموقعه.`,
        `**من … إلى …:** أول يوم غياب وآخره، ونصف يوم إن وُجد.`,
        `**النوع:** كلمة من قائمتك.`,
        `**المحسوب:** … أيام، مع القاعدة في جملة واحدة.`,
        `**تاريخ قد يتغيّر:** نعم أو لا، وأي تاريخ.`,
        `**الغائبون في هذه الأيام:** أسماء، دون سبب.`,
        `**المنصب الأضعف تغطية:** … أشخاص من أصل … يوم …`,
        `**الرصيد قبل الطلب، والمحجوز، والمتاح بعده.**`,
        `**يجيب:** …، وإلا فبعد … أيام عمل: …`,
        `**الجواب:** نعم، أو لا مع سبب وتاريخ آخر، يوم … من طرف …`,
      ], after: [
        `**إذا احتاج السطر السابع إلى مكالمة هاتفية،** فقد عرفت ما الذي يجب أن يفعله التطبيق أولاً.`,
      ] },
      { heading: 'فترة لا يغيب فيها إلا عدد محدود', body: [
        `الجرد، أو نهاية الشهر، أو الدخول المدرسي، أو تسليم كبير. تحدّد الشركة عندها عدد الغائبين. وما يجوز تحديده، وكيف يُعلن، يُتحقق منه مع المكلّف بقانون العمل. أما التطبيق فيحتاج إلى أربع معلومات.`,
      ], list: [
        `**الفترة،** ببدايتها ونهايتها.`,
        `**العدد:** كم شخصاً يغيب على الأكثر، وفي أي فريق أو أي منصب.`,
        `**السبب، في جملة واحدة** يقرؤها الفريق كله: «جرد المخزن».`,
        `**تاريخ الإعلان.** الفترة التي تُعلن بعد وصول الطلبات لا تُعامل كفترة معروفة منذ وقت طويل.`,
      ], after: [
        `**يظهر الحد قبل الطلب،** على التقويم، وليس في رسالة خطأ بعد الإرسال. «من 14 إلى 18، يمكن أن يغيب شخص واحد فقط من المخزن. وهناك طلب مقبول».`,
        `فكّر في الاستثناء. يصادف عرس فترة الجرد: يُرسل الطلب رغم ذلك، وعليه عبارة «فترة محدودة»، ثم يقرّر إنسان.`,
      ] },
      { heading: 'هل الأولوية لمن طلب أولاً؟', body: [
        `شخصان يريدان الأسبوع نفسه، ولا يمكن أن يذهب إلا واحد. لا بد من قاعدة، ولا توجد قاعدة كاملة.`,
      ], preOrdered: [
        `**ترتيب الوصول.** يفهمه الجميع، ويثبته التطبيق بساعة الإرسال. لكنه يفضّل من له مكتب وهاتف حديث على من يحمّل شاحنة طوال الصباح.`,
        `**بالتناوب.** من أخذ الصيف الماضي يأتي بعد غيره. القاعدة واضحة على مدى سنتين، وتتطلب الاحتفاظ بالسجل.`,
        `**فترة مشتركة للطلبات.** تُقدَّم طلبات الصيف خلال أسبوعين، ثم يُنظر فيها معاً. لا يربح أحد شيئاً بالطلب عند منتصف الليل. وفي المقابل، يجب انتظار نهاية الفترة.`,
        `**قرار شخص واحد.** يرى الطلبين جنباً إلى جنب، ويشرح اختياره كتابةً.`,
      ], after: [
        `**اختر، واكتب القاعدة في ثلاث جمل، واعرضها في التطبيق.** ومن يصله رفض يجد عندئذ القاعدة التي كانت موجودة قبل طلبه.`,
        `تفصيل مهم: حين يكون طلبان ممكنين كلٌّ على حدة وغير ممكنين معاً، ينبّه التطبيق الشخصين والمسؤول المباشر منذ وصول الطلب الثاني.`,
      ] },
      { heading: 'أين ينام الطلب؟ مقارنة ثلاثة مسارات', body: [
        `الطلب الذي ينتظر يشبه الرفض أو يشبه القبول، حسب المزاج. **الطلب الذي بقي بلا جواب جوابٌ لم يعطه أحد.**`,
        `إليك اثني عشر طلباً مركّباً، على أربعة أسابيع، وثلاث طرق لمعالجتها. في المثال، يغيب المسؤول المباشر ثمانية أيام عمل متتالية، وتغيب مصلحة الموارد البشرية يومين، ويحضر المدير ثمانية أيام عمل من أصل 20. ويجيب كل واحد في أول يوم حضور يلي وصول الطلب. **اختر مساراً.**`,
      ], visual: 'circuit', after: [
        `**ثلاث موافقات متتالية:** أُجيب عن ستة طلبات من أصل 12 قبل بداية العطلة، منها ثلاثة في آخر يوم عمل. والستة الأخرى ما زالت مفتوحة صباح أول يوم من العطلة. وأطول انتظار 11 يوم عمل.`,
        `**المسؤول المباشر وحده:** سبعة أجوبة في وقتها، وخمسة طلبات مفتوحة، وتسعة أيام على الأكثر. المسار قصير، ويكفي كرسي فارغ واحد ليتوقف.`,
        `**المسؤول المباشر، ثم شخص معيّن بعد يومي عمل، مع إخبار مصلحة الموارد البشرية:** 11 جواباً قبل العطلة، منها اثنان في آخر يوم عمل، وطلب واحد مفتوح، وأربعة أيام على الأكثر. كان الطلب الضائع قد أُرسل قبل العطلة بيومي عمل، أثناء غياب المسؤول المباشر. ولا يغني أي مسار عن مكالمة في هذه الحالة.`,
        `**والتوقيع الثالث؟** في المثال، كان يمكن لمصلحة الموارد البشرية أن ترى شيئاً جديداً في طلبين من أصل 12، وللمدير في طلب واحد. قم بالحساب نفسه عندك على آخر عشرين طلباً: ماذا غيّر التوقيع الأخير؟ إذا كان الجواب «لا شيء»، فأخبر صاحبه بدل أن تنتظره.`,
        `يُرتَّب أمر النيابة قبل الغياب: حين يطلب المسؤول المباشر عطلته، يسأله التطبيق من سيجيب مكانه. أما الوثائق التي يوقّعها عدة أشخاص فموضوعها في [مسار التوقيع](${L.signature}).`,
      ] },
      { heading: 'قول «لا» مع سبب وتاريخ آخر', body: [
        `الرفض ضروري أحياناً. وما يجوز للشركة أن ترفضه، ومتى يجب أن تجيب، يُتحقق منه مع المكلّف بقانون العمل. أما الصيغة فهي بيدك.`,
      ], list: [
        `**سبب يخص اليوم، لا الشخص.** «يوم الخميس، لن يكون في شباك البيع إلا شخص واحد بدل اثنين».`,
        `**تاريخ آخر يحسبه التطبيق:** «يوم الأحد أو الاثنين، تبقى كل المناصب مغطاة».`,
        `**زر لقبول هذا التاريخ الآخر** دون إعادة كتابة الطلب.`,
        `**يبقى الرفض في السجل** عند الموظف وعند المسؤول المباشر، مع سببه.`,
        `**لا للصمت أبداً.** الطلب الذي ما زال مفتوحاً عشية العطلة ينبّه شخصاً ما.`,
      ], after: [
        `هذا رفض مملوء، موجّه إلى H في مثالنا: «لم يُقبل طلبك ليوم الخميس. B وC غائبان في ذلك اليوم، ولن يكون في شباك البيع إلا شخص واحد. يوم الأربعاء ما زال ممكناً: سيغيب C، وستكون كل المناصب مغطاة. هل تريد نقل طلبك إلى الأربعاء؟»`,
        `**اقرأ هذه الجملة كأنك H.** لا تحكم على شيء، وتنتهي بسؤال.`,
      ] },
      { heading: 'إلغاء عطلة، أو العودة قبل الموعد', body: [
        `تتغيّر الخطط. ثلاث حالات يجب التفكير فيها منذ النسخة الأولى، لأن كل واحدة منها تمس الرصيد.`,
      ], preOrdered: [
        `**إلغاء طلب ينتظر الجواب.** تتحرر الأيام المحجوزة فوراً. ويرى المسؤول المباشر الطلب يغادر قائمته، مع عبارة «ألغاه الموظف».`,
        `**إلغاء عطلة مقبولة.** تقول قاعدتك من يجب أن يوافق. وتبقى الموافقة الأصلية في السجل، ويعيد سطر جديد الأيام.`,
        `**العودة قبل الموعد.** يغيّر الموظف أو المسؤول المباشر تاريخ النهاية. ويعيد التطبيق الحساب، ويعرض الفرق قبل التأكيد.`,
      ], after: [
        `**في الحالات الثلاث، يُحدَّث تقويم الفريق في الحال.** وإلا نظّم أحدهم يوم الخميس حول غياب لم يعد موجوداً.`,
        `وتصل الرسالة نفسها إلى من كان سيعوّض الموظف.`,
      ] },
      { heading: 'العطلة المقبولة التي تتغيّر مدتها', body: [
        `طلب F عطلة من 7 إلى 18 مارس 2027. وقُبل الطلب في الرابع من فيفري. وفي مارس يتغيّر عدد الأيام، ولم يلمس أحد الطلب.`,
        `السبب هو تاريخ عيد الفطر. تعطي صفحتنا عن [العطل الرسمية في الجزائر 2027](${L.feries}) التاريخ المحسوب، وهو الثلاثاء 9 مارس، والتاريخ الممكن بعده بيوم. وتقارن أيضاً السنوات الماضية: بين 2024 و2026، أُعلن في الجزائر 15 تاريخاً: عشرة منها وافقت اليوم المحسوب، وخمسة جاءت بعده بيوم. **اختر التاريخ.**`,
      ], visual: 'fete', after: [
        `في شركة المثال، لا تُحسب عطلة نهاية الأسبوع، أي الجمعة والسبت، ولا يُحسب العيد. هذه قاعدتها، وهي التي كتبتها. **مع 9 مارس: تُحسب سبعة أيام. ومع 10 مارس: ثمانية أيام،** لأن اليوم الثالث من العيد يوافق الجمعة، وهو يوم غير محسوب أصلاً. **وإذا لم يفكّر أحد في العيد: عشرة أيام.**`,
        `ثلاثة أيام زائدة في ملف، ولا ينتبه الموظف إليها إلا في جوان، أو لا ينتبه أبداً. وحتى فارق يوم واحد، محسوب بشكل صحيح دون شرح، يضر بالثقة.`,
        `**ما يفعله التطبيق الجيد:**`,
      ], ordered: [
        `**يحتفظ بالتاريخين،** ويكتب ذلك منذ لحظة الطلب.`,
        `**يضع على الطلب عبارة «يُعاد حسابه»** ما دام التاريخ لم يُعلن.`,
        `**يعيد حساب كل الطلبات المعنية** حين تُدخل مصلحة الموارد البشرية التاريخ المعلن، مرة واحدة.`,
        `**يضيف سطراً إلى السجل** ويخبر الموظف: «يبدأ العيد في 10 مارس. تُحسب عطلتك ثمانية أيام بدل سبعة».`,
      ] },
      { heading: 'لماذا بقيت لي ستة أيام؟', body: [
        `تعطي خانة في Excel رقماً، ولا تقول من أين جاء. فيصل السؤال إلى مصلحة الموارد البشرية، وهي لا تعرف أكثر من ذلك. **رصيد العطل قائمة من الأسطر.** وما الرقم إلا مجموعها.`,
        `هذا سجل F، مركّب للمثال، من جانفي إلى مارس 2027. الأيام المضافة مخترعة: ليست حقاً ولا قاعدة تُنسخ. **تقدّم سطراً بعد سطر.**`,
      ], visual: 'ligne', after: [
        `**توقّف عند السطر السادس.** طلب F للتو ثلاثة أيام في أفريل. يعرض هاتفه ستة أيام، وتعرض شاشة مصلحة الموارد البشرية تسعة. يبدأ الحديث بشكل سيئ، وكلاهما على صواب: يقرأ F الأيام **المتاحة**، وتقرأ المصلحة **الرصيد**. والفرق ثلاثة أيام **محجوزة** بطلب لم يُجب عنه أحد.`,
        `**اعرض إذن الكلمات الثلاث في كل مكان،** بهذا الترتيب، على الهاتف وعلى شاشة المصلحة: الرصيد، والمحجوز، والمتاح. ولا تعرض أبداً رقماً دون كلمته.`,
        `**انظر إلى السطر 11.** وجدت مصلحة الموارد البشرية خطأً: نصف يوم حُسب مرتين في الملف القديم. لم تصحّح أي خانة. أضافت سطراً، له كاتب وتاريخ وسبب. وبعد ستة أشهر، يستطيع الجميع أن يقرأه من جديد.`,
      ] },
      { heading: 'سجل F، سطراً بعد سطر', body: [
        `هذا السجل نفسه مكتوباً، لدفتر الشروط. يعطي كل سطر التاريخ، وما حدث، ثم الرصيد والمتاح. مثال مركّب.`,
      ], preOrdered: [
        `**3 جانفي، مصلحة الموارد البشرية:** رصيد منقول من الملف القديم، 12 يوماً. الرصيد: 12، المتاح: 12.`,
        `**31 جانفي، التطبيق:** إضافة يومين، قاعدة المثال. الرصيد: 14، المتاح: 14.`,
        `**2 فيفري، F:** طلب من 7 إلى 18 مارس، سبعة أيام محجوزة. الرصيد: 14، المتاح: 7.`,
        `**4 فيفري، المسؤول المباشر:** قبول الطلب. الرصيد: 7، المتاح: 7.`,
        `**28 فيفري، التطبيق:** إضافة يومين. الرصيد: 9، المتاح: 9.`,
        `**1 مارس، F:** طلب ثلاثة أيام في أفريل. الرصيد: 9، المتاح: 6.`,
        `**2 مارس، F:** إلغاء طلب أفريل. الرصيد: 9، المتاح: 9.`,
        `**9 مارس، التطبيق:** يبدأ العيد في 10 مارس، وتُحسب العطلة ثمانية أيام بدل سبعة. الرصيد: 8، المتاح: 8.`,
        `**21 مارس، F:** طلب نصف يوم. الرصيد: 8، المتاح: 7.5.`,
        `**22 مارس، المسؤول المباشر:** قبول نصف اليوم. الرصيد: 7.5، المتاح: 7.5.`,
        `**23 مارس، مصلحة الموارد البشرية:** نصف يوم حُسب مرتين في الملف القديم، أُعيد. الرصيد: 8، المتاح: 8.`,
        `**31 مارس، التطبيق:** إضافة يومين. الرصيد: 10، المتاح: 10.`,
      ], after: [
        `**تحقق بعملية جمع.** الأيام الداخلة: 12 + 2 + 2 + 0.5 + 2 = 18.5. الأيام الخارجة: 7 + 1 + 0.5 = 8.5. ويبقى 10 أيام. من يعرف قراءة كشف حساب بنكي يعرف قراءة هذا السجل.`,
      ] },
      { heading: 'جدول العطل على Excel: الانتقال دون ضياع يوم', body: [
        `يمكن أن يستمر جدول العطل على Excel في خدمة فريق صغير، حين يمسكه شخص واحد. ويوم تتركه، يكمن الخطر في الرصيد الأول: **رقم خاطئ يُنقل إلى أداة جديدة يصبح رقماً خاطئاً يبدو جدياً.**`,
      ], preOrdered: [
        `**اختر تاريخاً لتجميد الملف.** ابتداءً من هذا اليوم، لا يعدّله أحد. ويُحفظ للقراءة فقط.`,
        `**اكتب قائمة بالعطل المقبولة التي لم تُؤخذ بعد.** تدخل إلى التطبيق واحدة واحدة، وليس داخل المجموع.`,
        `**يصل إلى كل موظف رصيده هو** مع التفاصيل المعروفة، ثم يجيب: «صحيح» أو «ينقص شيء».`,
        `**تُحلّ الخلافات قبل الافتتاح،** واحداً بعد آخر، بالأوراق. وتصبح النتيجة سطراً مع سببه.`,
        `**يصبح الرصيد المؤكَّد أول سطر في السجل:** «نُقل في 3 جانفي، وأكّده الموظف».`,
      ], after: [
        `**لا تنقل سنوات من التاريخ خانة بخانة** حباً في الكمال. انقل رصيداً مؤكداً، واحتفظ بالملف القديم بجانبه.`,
        `وإذا كان الملف يؤدي أعمالاً أخرى، بألوانه ووحدات الماكرو فيه، فالطريقة في [تحويل ملف Excel إلى تطبيق](${L.excel}).`,
      ] },
      { heading: 'من يرى ماذا؟ غائب، نعم. ولماذا، لا', body: [
        `تقويم الفريق الذي يقرأ فيه الجميع كلمة «مريض» بجانب اسم يروي الحياة الخاصة لشخص على الطابق كله. لنأخذ عشر معلومات عن غياب واحد، وأربعة أشخاص ينظرون إليه. التوزيع مركّب للمثال، فاعرض توزيعك على محامٍ. **غيّر زاوية النظر.**`,
      ], visual: 'voit', after: [
        `**يقرأ الزميل ثلاث معلومات من أصل عشر:** من الغائب، والتواريخ، ومن يعوّضه. وهذا يكفي للعمل. **ويقرأ المسؤول المباشر سبعاً،** منها النوع، والرصيد، ورقم هاتف للضرورة، ومن وافق. **وتقرأ مصلحة الموارد البشرية المعلومات العشر كلها.**`,
        `**ولا يقرأ مسؤول الخادم أي معلومة.** يرى فقط أن الطلب رقم 214 تغيّر. ولا يكفي أن يُقال هذا الأمر، فهو يتوقف على طريقة بناء التطبيق. اطلب عرضاً بالحساب التقني، لا جملة في عرض السعر فقط.`,
        `**في الغياب الحساس، يمكن أن يقرأ المسؤول المباشر «غياب آخر»،** وتقرأ مصلحة الموارد البشرية التفصيل. كلمة «مريض» لا تنتقل: لا إلى التقويم، ولا إلى الإشعار، ولا إلى الملف المُصدَّر.`,
        `وتفصيل يُنسى: السبب الذي يكتبه الموظف في الملاحظة. بيّن له، بجانب الخانة، من يستطيع قراءته.`,
      ] },
      { heading: 'الغياب الذي لم يتوقعه أحد', body: [
        `الساعة السابعة صباحاً. يتصل شخص: «لا أستطيع الحضور». هذا ليس طلب عطلة، ولا يُطلب منه أن يفتح تطبيقاً وهو في هذه الحال.`,
      ], preOrdered: [
        `**يُخبر الموظف كما يستطيع:** مكالمة، أو رسالة، أو أحد أقاربه.`,
        `**من يتلقى المكالمة يسجّل الغياب،** في لمستين: الاسم، و«اليوم»، والنهاية إن كانت معروفة.`,
        `**يرى الفريق «غائب اليوم»،** والمناصب التي يجب تغطيتها. ولا شيء غير ذلك.`,
        `**يبحث المسؤول المباشر عن حل،** ومعه قائمة من يستطيعون شغل هذا المنصب.`,
        `**تصل الوثيقة لاحقاً، إن وُجدت،** يصوّرها الموظف وتقرؤها مصلحة الموارد البشرية وحدها. وما يجب أن تحتويه، وهل تُطلب، يُتحقق منه مع المكلّف بقانون العمل.`,
        `**تحدّد مصلحة الموارد البشرية نوع الغياب،** فيستقبل السجل السطر المناسب، أو لا يستقبل شيئاً.`,
      ], after: [
        `**تسيير الغيابات ليس مراقبة.** لا شأن للتطبيق بعدّ أيام الأحد التي غابها شخص، ولا بتلوين اسمه.`,
      ] },
      { heading: 'دون حاسوب، ودون بريد إلكتروني مهني، وفي عدة مواقع', body: [
        `تطبيق الموارد البشرية الذي لا تفتحه إلا المكاتب يترك الورق في مكانه عند كل الآخرين. أربعة قرارات يجب اتخاذها.`,
      ], list: [
        `**رقم الهاتف للدخول،** مع رمز يصل في رسالة. حدوده وطريقة وضعه في [الدخول برسالة SMS](${L.otp}).`,
        `**إدخال الطلب نيابة عن شخص آخر.** يسجّل المسؤول المباشر طلب موظف لا هاتف له. يحمل الطلب الاسمين، ويصل إلى الموظف تأكيد، ولو مطبوعاً.`,
        `**لوحة إلكترونية مشتركة في المخزن.** يعرّف الموظف بنفسه، ويقدّم الطلب، ثم تُغلق الجلسة وحدها. ولا يبقى اسم من سبقه على الشاشة.`,
        `**لا يخفي موقع بقية المواقع.** من يعمل في الجزائر العاصمة يوم الأحد وفي سطيف يوم الأربعاء له رصيد واحد، ومسؤولان مباشران يريان الغياب نفسه.`,
      ], after: [
        `**دون شبكة،** يُملأ الطلب، وتظهر عليه عبارة «لم يُرسل بعد»، ثم يُرسل مرة واحدة حين يعود الاتصال. والآلية مشروحة في [العمل دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'ثلاث لغات، وسجل واحد', body: [
        `قد يقرأ الفريق الواحد بالعربية في المخزن، وبالفرنسية في المكتب، وبالإنجليزية في مقر أحد الشركاء. يختار كل واحد لغته، ويقرأ الجميع السجل نفسه.`,
      ], list: [
        `**لأنواع الغياب رمز واحد وثلاث تسميات.** «Congé» و«leave» و«عطلة» سطر واحد في القائمة.`,
        `**لا تُترجم الملاحظات في صمت.** إذا اقتُرحت ترجمة، بقي النص الأصلي ظاهراً.`,
        `**تُكتب التواريخ مع اسم اليوم:** «الخميس 18 مارس». فالتاريخ بالأرقام وحدها يُقرأ بطريقتين حسب العادة.`,
        `**بالعربية، تسير الشاشة من اليمين إلى اليسار،** وكذلك التقويم، وتحافظ الأرقام على اتجاهها.`,
      ], after: [
        `جرّب برصيد حقيقي من 7.5 أيام: الفاصلة، وصيغة الجمع، ونصف اليوم، كلها تتغيّر مع اللغة. وبقية المشكلات في [البناء بالعربية والفرنسية](${L.arfr}).`,
      ] },
      { heading: 'Google Calendar وOutlook: مشكلة اليوم الأخير', body: [
        `يستعمل الفريق تقويماً أصلاً. أرسل إليه الغيابات المقبولة، بدل أن تطلب من الجميع فتح تقويم ثانٍ. والصيغة المشتركة اسمها iCalendar.`,
        `وفيها مشكلة خفية. في هذا المعيار، لا تدخل نهاية الحدث في الحدث نفسه. تعطي الوثيقة الرسمية مثال مهرجان من 28 جوان إلى 8 جويلية 2007، واليوم الأخير داخل فيه، وتُكتب نهايته 9 جويلية ([الصفحة](${L.ical})).`,
      ], after: [
        `**لذلك تُصدَّر عطلة F، من 7 إلى 18 مارس، بتاريخ نهاية هو 19 مارس.** ولو كُتب 18 مارس، لأظهر التقويم F حاضراً في ذلك اليوم، ولحدّد له أحدهم موعداً فيه.`,
        `**ثلاثة احتياطات أخرى:**`,
      ], ordered: [
        `**يقول العنوان «F، غياب»،** دون نوع ولا سبب. فالتقويم المشترك قد يُشارَك من جديد.`,
        `**الإلغاء يحذف الحدث،** بدل أن يضيف حدثاً ثانياً.`,
        `**يبقى التطبيق هو المرجع.** نقل الحدث في التقويم لا يغيّر الطلب، ويقول ذلك نص داخل الحدث.`,
      ] },
      { heading: 'الشاشة المقفلة يقرؤها من يقف بجانبك', body: [
        `يضيء هاتف موضوع على شباك البيع: «قُبلت عطلتك المرضية». قرأها ثلاثة أشخاص.`,
        `على Android، يختار التطبيق ما تعرضه الشاشة المقفلة: كل شيء، أو لا شيء، أو معلومات أساسية فقط مثل الأيقونة والعنوان ([الصفحة](${L.notifand})). **حتى مع هذا الإعداد الأوسط، يبقى العنوان ظاهراً. فيجب ألا يروي شيئاً.**`,
      ], list: [
        `**عنوان صحيح:** «لديك جواب». والتفصيل ينتظر داخل التطبيق.`,
        `**إشعار واحد لكل قرار،** وليس إشعاراً لكل خطوة في المسار.`,
        `**لا إشعار في الليل.** الجواب الذي يُعطى في العاشرة ليلاً يصل صباحاً، إلا إذا كانت العطلة تبدأ في الغد.`,
        `**تذكير لمن عليه أن يجيب،** قبل أن ينتقل الطلب إلى من ينوب عنه.`,
        `**قائمة داخل التطبيق،** لمن أوقف الإشعارات.`,
      ], after: [
        `والاختيار بين الإشعار وSMS وWhatsApp في [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: 'شهادة، أو وثيقة، أو نسخة: الطلبات الصغيرة التي تلي', body: [
        `حين ينجح طلب العطلة، يطلب الفريق الباقي. ويمكن أن تسير هذه الطلبات في المسار نفسه: شخص يطلب، وآخر يجيب، والنتيجة تُحفظ.`,
      ], preOrdered: [
        `**شهادة عمل.** يختار الموظف اللغة والغرض، وتتحقق مصلحة الموارد البشرية وتضع الوثيقة.`,
        `**نسخة من شهادة سُلّمت من قبل.** يجدها الموظف وحده، دون أن يطلب.`,
        `**تغيير العنوان أو رقم الهاتف.** تصادق مصلحة الموارد البشرية، وتبقى القيمة القديمة في السجل.`,
        `**عتاد أو ملابس عمل.** المسار نفسه، والمجيب شخص آخر.`,
      ], after: [
        `**أضف واحداً في كل مرة، ولا تضف شيئاً في اليوم الأول.** كل طلب جديد يطرح الأسئلة نفسها: من يجيب، ومن ينوب، ومن يرى. ولا شيء هنا يمس الأجر أو المال.`,
      ] },
      { heading: 'الأمان: تغيير رقم واحد في الرابط', body: [
        `يُفتح الطلب 214 برابط ينتهي بالرقم 214. ماذا يحدث إذا كتب شخص 215؟ في تطبيق سيئ البناء، يقرأ غياب شخص آخر.`,
        `تضع منظمة OWASP هذه الثغرة في صدارة قائمتها لسنة 2023 عن مخاطر واجهات API. وتكتب أن كل نقطة وصول تستقبل معرّف عنصر وتنفّذ عملية عليه ينبغي أن تتحقق من أن للمستخدم المتصل الحق في تنفيذ هذه العملية على هذا العنصر ([الصفحة](${L.bola})).`,
      ], list: [
        `**يجري التحقق على الخادم، عند كل فتح.** إخفاء زر لا يحمي شيئاً.`,
        `**سجل تقني يكتب من غيّر ماذا، ومتى:** موافقة، أو تصحيح، أو تغيير تاريخ عيد، أو تصدير.`,
        `**لا يروي هذا السجل حياة الناس.** تنصح مذكرة OWASP عن السجلات، كقاعدة عامة، بعدم تسجيل البيانات الشخصية الحساسة فيها مباشرة، وتذكر الصحة مثالاً ([الصفحة](${L.journal})). اكتب «غيّرت مصلحة الموارد البشرية النوع»، ولا تكتب النوع.`,
        `**من يغادر الشركة يُغلق دخوله في اليوم نفسه،** ويبقى السجل عند الشركة.`,
        `**النسخ الاحتياطية مشفّرة، وقد جرّب أحدهم فعلاً استرجاع واحدة منها.**`,
      ], after: [
        `**التجربة التي تطلبها في العرض:** افتح طلباً بحساب زميل، ثم غيّر الرقم. والجواب المنتظر رفض، دون تفاصيل.`,
        `أما مدة حفظ كل معلومة فتُقرَّر مع محامٍ.`,
      ] },
      { heading: 'تثبيت تطبيق مخصص لفريقك', body: [
        `لا تحتاج إلى أن يجد العالم كله تطبيقك في متجر. ثلاث طرق، تختار بينها حسب هواتف الفريق.`,
      ], preOrdered: [
        `**تطبيق ويب على الشاشة الرئيسية.** رابط وأيقونة، ودون متجر. على iPhone، وصلت إشعارات تطبيقات الويب المضافة إلى الشاشة الرئيسية مع iOS 16.4. ويجب أن يأتي طلب الإذن بعد حركة من المستخدم، كالضغط على زر ([الصفحة](${L.webpush})). لطلب العطلة، جرّب هذه الطريقة أولاً.`,
        `**تطبيق خاص على Android.** تسمح Managed Google Play، وهي نسخة Google Play للمؤسسات، بنشر تطبيق لمؤسستك وحدها، من منصة لإدارة الأجهزة. وتوضّح الصفحة أن هذه المنصات لا توفّر كلها هذه الإمكانية: تحقق من منصتك ([الصفحة](${L.prive})).`,
        `**تطبيق مخصص على iPhone.** تصف Apple تطبيقات موجّهة إلى مؤسسة محددة، ومنها ما هو لاستعمالها الداخلي، وتُوزَّع عبر Apple Business ([الصفحة](${L.applebiz})).`,
      ], after: [
        `**هل الهواتف ملك للشركة أم للموظفين؟** اطرح هذا السؤال أولاً. المنصة التي تدير هاتفاً شخصياً تتطلب شرحاً مكتوباً وموافقة واضحة.`,
        `تحقق في صفحات Google وApple من أن هذه البرامج متاحة في بلدك. وتُفتح حسابات النشر باسم شركتك. انظر أيضاً [تطبيقاتنا للهاتف](${L.mobile}).`,
      ] },
      { heading: 'ما يستطيع الذكاء الاصطناعي فعله هنا، وما لا يفعله', body: [
        `يكتب شخص: «ما نجيش الخميس والأحد، عرس أختي». يستطيع نموذج ذكاء اصطناعي أن يحوّل هذه الجملة إلى طلب.`,
      ], preOrdered: [
        `**يقترح:** غياب يومي الخميس والأحد، بتاريخين كاملين، والنوع ينتظر التأكيد.`,
        `**يترك السبب جانباً.** لا تدخل عبارة «عرس أختي» في الملاحظة إلا إذا أراد الموظف ذلك.`,
        `**يطرح السؤال الناقص:** «الجمعة والسبت بينهما ليسا يومي عمل، فهل هو غياب واحد؟»`,
        `**يراجع الموظف ويرسل.** ولا يرسل الذكاء الاصطناعي شيئاً مكانه.`,
      ], after: [
        `**استعمال ثانٍ: «كم بقي لي؟»** يقرأ الذكاء الاصطناعي السجل ويجيب بالكلمات الثلاث: «رصيدك تسعة أيام، منها ثلاثة محجوزة وستة متاحة»، ثم يذكر الأسطر. ولا يقوم بالحساب بنفسه.`,
        `تقنياً، هذا هو استدعاء الأدوات. تصف وثائق Anthropic نموذجاً يعيد استدعاءً منظماً ينفّذه تطبيقك. وتنبّه أيضاً إلى أن النموذج، حين تنقص معلومة، قد يخمّنها بدل أن يسأل عنها ([الصفحة](${L.outils})). **والتاريخ المخمَّن هو بالضبط الخطأ الذي يجب البحث عنه.** قِس ذلك بجملك أنت، ومنها الدارجة، كما في [قياس أن الذكاء الاصطناعي يعمل](${L.mesure}).`,
        `**أربعة ممنوعات تُكتب في العقد:** قبول طلب، ورفضه، وتخمين سبب غياب، وترتيب الأشخاص حسب غياباتهم.`,
        `وإذا كان يجب ألا تخرج هذه الرسائل من الشركة، فيمكن أن يعمل الذكاء الاصطناعي على خوادمك أو في أوروبا: انظر [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'ثلاثة قياسات، ولا قياس للأشخاص', body: [
        `قِس المسار، لا الناس.`,
      ], preOrdered: [
        `**الوقت حتى الجواب،** من أول إرسال إلى نعم أو لا. انظر إلى أبطأ طلب، وليس إلى المتوسط وحده.`,
        `**الطلبات التي ما زالت مفتوحة عشية العطلة.** العدد المطلوب صفر. وكل طلب منها يستحق جملة تشرحه.`,
        `**تصحيحات الرصيد.** بعضها طبيعي في البداية، بعد نقل الملف. وإذا استمرت، فهناك قاعدة كُتبت بشكل سيئ.`,
      ], after: [
        `**ما لا يُقاس:** ترتيب أكثر الناس غياباً. مثل هذا الجدول يغيّر طريقة الناس في الطلب، ويجيب عن سؤال لا يطرحه هذا التطبيق.`,
      ] },
      { heading: 'تسعة أخطاء يجب تجنبها', body: [
        `راجع هذه القائمة أمام نموذج أولي أو عرض توضيحي.`,
      ], list: [
        `**رصيد يُكتب فوق القديم،** دون سطر ولا سبب.`,
        `**سبب الغياب ظاهر للفريق كله.**`,
        `**شخص يوافق، ولا أحد ينوب عنه.**`,
        `**العيد المنسي،** أو تاريخ واحد له في التقويم.`,
        `**طلب يُقبل دون رؤية اليوم.**`,
        `**عشر وحدات في اليوم الأول،** تسع منها فارغة.`,
        `**الخلط بين «العودة يوم» و«آخر يوم»** على الشاشة نفسها.`,
        `**ملف مُصدَّر يُظهر كل شيء،** بينما كانت الشاشة تخفي نصفه.`,
        `**قاعدة من قواعد الشركة لا يعرفها إلا المطوّر.**`,
      ], after: [
        `**تجربة المشهد:** اجعل ثلاثة أشخاص مختلفين يقبلون B ثم C ثم H. يجب أن يقرأ الثالث «شباك البيع: شخص واحد بدل اثنين» قبل أن يضغط.`,
      ] },
      { heading: 'النسخة الأولى: فريق واحد، ونوع واحد، ومسار واحد، وسجل واحد', body: [
        `اختر الفريق الذي تعرقله الغيابات أكثر من غيره، ومعه مسؤول مباشر يرغب في التجربة.`,
      ], preOrdered: [
        `**اكتب قواعد الحساب في صفحة واحدة،** واطلب من المكلّف بقانون العمل أن يتحقق منها.`,
        `**سجّل المناصب وحدّها الأدنى.** رقم لكل منصب ولكل يوم.`,
        `**عيّن من يجيب ومن ينوب عنه.**`,
        `**أدخل العطل الرسمية للسنة،** مع التاريخين الممكنين للأعياد.`,
        `**انقل الأرصدة،** بعد تأكيدها واحداً واحداً.`,
        `**ابدأ بنوع واحد من العطل.** وتأتي الغيابات غير المتوقعة بعد ذلك.`,
      ], after: [
        `تُنجز الخطوات الخمس الأولى على الورق، قبل أول شاشة. **وهي مفيدة لمنتج موجود كما هي مفيدة لتطبيق خاص بك.**`,
      ] },
      { heading: 'أسبوعان إلى جانب الطريقة القديمة', body: [
        `خلال أسبوعين، يقدّم الفريق طلباته في التطبيق، ويواصل صاحب الملف العمل عليه. هذا عمل مضاعف. قل ذلك، وحدّد تاريخ نهايته.`,
      ], list: [
        `**كل يوم:** هل الغائبون في التطبيق هم الغائبون فعلاً؟`,
        `**كل طلب:** كم مرّ من الوقت حتى الجواب، ومن أجاب؟`,
        `**اختبار مقصود:** لا يجيب المسؤول المباشر عن أي طلب خلال ثلاثة أيام عمل. هل يصل الطلب إلى من ينوب عنه؟`,
        `**في النهاية:** قارن بين الرصيدين، موظفاً بعد موظف.`,
      ], after: [
        `**إذا اختلف الرصيدان، فابحث عن السطر، لا عن المذنب.** قد يكون الخطأ في الملف القديم أو في القاعدة أو في التطبيق. والسجل يبيّن أين هو.`,
        `وإذا تطابق كل شيء، فأغلق الملف القديم في اليوم الذي أعلنته. نسختان من الحقيقة تدومان معاً تنتهيان إلى التناقض.`,
      ] },
      { heading: 'إذا كنت تبني تطبيق الموارد البشرية لشركات أخرى', body: [
        `تواجه الشركة الناشئة مشكلة إضافية: قد تحسب كل شركة زبونة بطريقتها.`,
      ], list: [
        `**تُضبط قاعدة الحساب دون برمجة،** ولها تاريخ، وتُجرَّب على حالة قبل أن يبدأ العمل بها.`,
        `**لا قاعدة قانونية يُعلن أنها آلية.** قل إن كل شركة تكتب قواعدها وتتحقق منها.`,
        `**لا تظهر بيانات شركة عند شركة أخرى أبداً،** وتجربة تغيير الرقم في الرابط تُجرى أيضاً بين شركتين.`,
        `**المغادرة ممكنة:** يُصدَّر كل سجل، سطراً بعد سطر، في صيغة مقروءة.`,
        `**حركة واحدة متقنة** تُقنع في العرض أكثر من 12 قائمة.`,
      ], after: [
        `ولمعرفة من يطوّر هذا النوع من المنتجات، انظر [تطوير SaaS في الجزائر](${L.saas}).`,
      ] },
      { heading: 'اثنا عشر موقفاً تجرّبها قبل الافتتاح', body: [
        `يعطي كل سطر الموقف، ثم ما يراه الموظف، ثم ما يراه المسؤول المباشر. واكتب مواقفك أنت بجانبها.`,
      ], preOrdered: [
        `**طلبان لليوم نفسه في الدقيقة نفسها.** الموظف: «وصل طلبك، وهناك طلب آخر يخص هذا اليوم». المسؤول المباشر: الطلبان جنباً إلى جنب.`,
        `**المسؤول المباشر غائب.** الموظف: اسم من سيجيب. المسؤول المباشر: عند عودته، ما تقرّر في غيابه.`,
        `**طلب يمتد فوق عيد.** الموظف: المدتان الممكنتان. المسؤول المباشر: «يُعاد حسابه».`,
        `**عطلة اختُصرت.** الموظف: الأيام التي تعود إليه، قبل التأكيد. المسؤول المباشر: تاريخ العودة الجديد.`,
        `**نصف يوم.** الموظف: صباحاً أو مساءً، مع الساعات. المسؤول المباشر: المنصب، في هذا النصف من اليوم.`,
        `**طلب أُرسل دون شبكة.** الموظف: «لم يُرسل بعد». المسؤول المباشر: طلب واحد، مع ساعة الإدخال وساعة الوصول.`,
        `**تغيير الفريق.** الموظف: رصيده كما هو. المسؤول المباشر الجديد: العطل المقبولة من قبل. والسابق: لا شيء جديد.`,
        `**موقعان.** الموظف: طلب واحد. المسؤولان المباشران: الغياب نفسه، ولكل منهما مناصبه.`,
        `**عطلة أُلغيت بعد الموافقة.** الموظف: سطر يعيد الأيام. المسؤول المباشر: اليوم بعد تحديثه.`,
        `**رصيد محل اعتراض.** الموظف: زر «يبدو لي هذا السطر خاطئاً». مصلحة الموارد البشرية: السطر، والسؤال، وجواب مكتوب.`,
        `**طلب قُدّم نيابة عن شخص آخر.** الموظف: تأكيد فيه اسم من أدخل الطلب. المسؤول المباشر: الاسمان.`,
        `**مغادرة الشركة.** الموظف: سجله، ليحتفظ به. المسؤول المباشر: طلباته المنتظرة أُغلقت، ودخوله أُوقف.`,
      ], after: [
        `**الموقف الذي لا جواب له قرار سيضطر المطوّر إلى اتخاذه وحده،** دون علمك.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `«تسيير عطل حديث وسلس» عبارة لا يمكن التحقق منها. أما هذه الجمل فيمكن.`,
      ], preOrdered: [
        `**قبل الموافقة، يرى المسؤول المباشر الغائبين في ذلك اليوم وكل منصب تحت حدّه الأدنى.**`,
        `**قبل الإرسال، يرى الموظف الأيام المحسوبة، والرصيد، والمتاح بعد الطلب.**`,
        `**الطلب الذي بقي بلا جواب بعد يومي عمل ينتقل إلى شخص معيّن بالاسم.**`,
        `**لا يُرسل رفض دون سبب مكتوب.**`,
        `**الرصيد هو مجموع الأسطر. ولا تسمح أي شاشة بتعديله مباشرة.**`,
        `**يحمل كل سطر كاتباً وتاريخاً وسبباً.**`,
        `**تغيير تاريخ عيد يعيد حساب الطلبات المعنية ويخبر كل موظف.**`,
        `**يقرأ الزميل الاسم والتواريخ ومن يعوّض الغائب، ولا شيء غير ذلك، حتى في الملفات المُصدَّرة.**`,
        `**لا يحتوي أي إشعار على نوع الغياب ولا على سببه.**`,
        `**تغيير رقم الطلب في الرابط لا يُظهر أبداً طلب شخص آخر.**`,
        `**الغياب من 7 إلى 18 مارس يظهر في Google Calendar وOutlook حتى يوم 18، وهذا اليوم داخل فيه.**`,
        `**كل قاعدة حساب مكتوبة بلغة عادية، ومعها اسم من تحقق منها.**`,
      ], after: [
        `مهلة يومي العمل هي مهلة المثال، فضع مهلتك أنت. ولبقية الوثيقة، انظر [دفتر شروط التطبيق](${L.cahier}). ويوم التسليم، تحقق من الجمل الاثنتي عشرة باستعمال [ورقة اختبار مملوءة](${L.recette}).`,
      ] },
      { heading: 'تسع كلمات للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**السجل، أو ledger.** قائمة أسطر يُضاف إليها ولا يُمحى منها شيء، والرصيد مجموعها.`,
        `**الدخول حسب الدور، أو role-based access.** ما يراه كل واحد يتوقف على وظيفته، لا على اسمه.`,
        `**مسار الموافقة، أو workflow.** طريق الطلب، بمهله ومن ينوب فيه.`,
        `**طلب idempotent.** طلب يُرسل مرتين ويُسجَّل مرة واحدة.`,
        `**سجل التدقيق، أو audit log.** قائمة من فعل ماذا، ومتى.`,
        `**iCalendar.** الصيغة المشتركة بين التقاويم، ولا يدخل فيها تاريخ النهاية.`,
        `**إشعار push.** رسالة يعرضها الهاتف دون أن يكون التطبيق مفتوحاً.`,
        `**الدخول الموحد، أو single sign-on.** الحساب نفسه لعدة أدوات في الشركة.`,
        `**Webhook.** رسالة آلية تُخبر برنامجاً آخر: «صودق على الغياب».`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق الموارد البشرية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تنقل قوائمنا ما تنشره كل شركة في صفحاتها، مع تاريخ القراءة. **ولم تتحقق هذه القوائم من الخبرة في تطبيقات الموارد البشرية.** إليك أين تبحث، ثم ماذا تسأل.`,
      ], list: [
        `**منتج جاهز:** [برامج الموارد البشرية في الجزائر](${L.liste}).`,
        `**تطبيق لهواتف الفريق:** [شركات تطوير التطبيقات](${L.apps}) وقائمة [شركات تطوير تطبيقات الهاتف](${L.appsm}).`,
        `**برنامج موصول بما لديك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
      ], after: [
        `ثم ستة أسئلة، للجميع ولنا أيضاً. **اطلب أن يُعرض عليك الجواب، لا أن يُقال لك.**`,
      ], ordered: [
        `**«أرني ماذا يحدث للطلب حين يغيب المسؤول المباشر.»**`,
        `**«أرني شاشة ثالث من يوافق ليوم الخميس.»**`,
        `**«غيّر تاريخ العيد. ماذا يصل إلى من قُبلت عطلته من قبل؟»**`,
        `**«صحّح أمامي رصيداً خاطئاً. أين القيمة القديمة؟»**`,
        `**«ادخل بحساب زميل. ماذا تقرأ عن غيابي؟»**`,
        `**«صدّر كل شيء. هل أستطيع قراءة الملف دون تطبيقكم؟»**`,
      ] },
      { heading: 'Symloop، وتقويم تأخذه الآن', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
        `**جزء من مشروعك منشور على موقعنا، مجاناً:** [تقويم العطل الرسمية 2027](${L.feries})، مع التاريخين الممكنين للأعياد، وحساب أيام العمل، وملفات Excel وICS وCSV وJSON. استعمله، معنا أو دوننا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن أن تدخل فيه جملك الاثنتا عشرة.`,
        `**عرض توضيحي كل أسبوعين.** اطلب فيه مشهد شباك البيع، بمناصبك أنت.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر ملفك الحالي، دون الأسماء، وثلاثة طلبات لم تسر كما يجب. انظر [تطوير البرمجيات](${L.soft})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الموارد البشرية', faq: [
        { q: 'ما فائدة تطبيق الموارد البشرية؟', a: `أن ينقل الطلب من صاحبه إلى من يجيب، ثم يحفظ أثراً مقروءاً. ابدأ بطلب العطلة: يقوم به الفريق كله، وتظهر نتيجته كل صباح. وتأتي الشهادات والوثائق والإعلانات بعد ذلك.` },
        { q: 'كيف تُسيَّر العطل دون Excel؟', a: `بثلاثة عناصر: طلب يُظهر اليوم كله قبل الموافقة، وشخص معيّن يجيب مكان المسؤول المباشر الغائب، وسجل تكون فيه كل حركة سطراً. ويكفي الفريقَ الصغير تقويم مشترك وورقة موقّعة.` },
        { q: 'هل يمكن الاستمرار بجدول العطل على Excel؟', a: `نعم، لفريق واحد وموقع واحد وشخص واحد يمسك الملف. وفي هذه الحالة، ضع مكان خانة المجموع قائمة أسطر بتاريخ وسبب. وحين يوافق ثلاثة أشخاص على العطل دون أن يعلم أحدهم بالآخر، يصل الملف متأخراً.` },
        { q: 'من يوافق حين يغيب المسؤول المباشر؟', a: `شخص معيّن مسبقاً، بعد مهلة تكتبها شركتك. في مثالنا المركّب، ترفع هذه النيابة عدد الأجوبة قبل العطلة من سبعة إلى 11 من أصل 12. وتُخبَر مصلحة الموارد البشرية، دون أن ينتظرها الطلب.` },
        { q: 'هل يستطيع الزملاء رؤية سبب الغياب؟', a: `لا يحتاجون إليه للعمل. اعرض من الغائب، والتواريخ، ومن يعوّضه. ويبقى النوع والسبب والوثائق عند من عيّنتهم شركتك. واعرض هذا التوزيع على محامٍ.` },
        { q: 'ماذا يحدث إذا تغيّر تاريخ العيد؟', a: `يحتفظ التطبيق بالتاريخ المحسوب وبالتاريخ الممكن بعده بيوم. وحين يُعلن التاريخ، يعيد حساب الطلبات المعنية، ويضيف سطراً إلى السجل، ويخبر كل موظف. في المثال المركّب، تنتقل عطلة بهذه الطريقة من سبعة أيام إلى ثمانية.` },
        { q: 'كيف تُنقل الأرصدة من الملف القديم؟', a: `جمّد الملف في تاريخ محدد، وأرسل إلى كل موظف رصيده، وحُلّ الخلافات، ثم أدخل الرصيد المؤكَّد في أول سطر. وتُضاف العطل المقبولة التي لم تُؤخذ بعد واحدة واحدة.` },
        { q: 'هل يلزم بريد إلكتروني مهني؟', a: `لا. يكفي رقم الهاتف للدخول، مع رمز يصل في رسالة. ومن لا يملك هاتفاً مناسباً، يُدخل المسؤول المباشر طلبه، أو توضع لوحة إلكترونية مشتركة في الموقع.` },
        { q: 'هل يعمل على iPhone وAndroid؟', a: `نعم، كتطبيق ويب على الشاشة الرئيسية أو كتطبيق مثبَّت. على iPhone، تتطلب إشعارات تطبيق الويب iOS 16.4 على الأقل وإضافته إلى الشاشة الرئيسية. جرّبه على هواتف الفريق الحقيقية.` },
        { q: 'هل يقوم تطبيق الموارد البشرية بحساب الأجور؟', a: `ليس التطبيق الذي تصفه هذه الصفحة. فهو يسلّم قائمة الغيابات المصادق عليها إلى الشخص أو البرنامج الذي يحضّر الأجور. وتلك مهنة أخرى، لها قواعدها.` },
        { q: 'هل يستطيع الذكاء الاصطناعي قبول عطلة؟', a: `يجب ألا يفعل. يمكنه أن يحوّل رسالة إلى طلب يراجعه الموظف، أو أن يجيب عن «كم بقي لي؟» بقراءة السجل. أما القبول والرفض فيبقيان لإنسان يظهر اسمه.` },
        { q: 'من أين نبدأ؟', a: `من صفحة قواعد تُراجَع مع المكلّف بقانون العمل، وقائمة المناصب مع حدّها الأدنى. ثم فريق واحد، ونوع واحد من العطل، ومسار واحد، وسجل واحد، خلال أسبوعين إلى جانب الطريقة القديمة.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'طلب العطلة ليس سؤالاً عن شخص، بل هو سؤال عن يوم.' },
      { after: 9, text: 'الطلب الذي بقي بلا جواب جوابٌ لم يعطه أحد.' },
      { after: 13, text: 'رصيد العطل قائمة من الأسطر.' },
    ],
    cta: { eyebrow: 'خميسك الأول', title: 'من سيكون في شباك البيع يوم الخميس، ومن يعرف ذلك منذ الآن؟', body: 'أرسل إلينا مناصبك، وحدّها الأدنى، وطلباً واحداً لم يسر كما يجب. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض توضيحي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.planning, kind: 'الفرق', name: 'جدول الفرق وتسجيل الحضور' },
      { href: L.feries, kind: 'بيانات', name: 'العطل الرسمية 2027: تقويم وExcel وICS' },
      { href: L.annuel, kind: 'الموارد البشرية', name: 'التقييم السنوي وخطة التكوين' },
      { href: L.recrut, kind: 'الموارد البشرية', name: 'برنامج التوظيف' },
      { href: L.intranet, kind: 'داخلي', name: 'إنشاء شبكة داخلية للشركة' },
      { href: L.excel, kind: 'Excel', name: 'تحويل ملف Excel إلى تطبيق' },
    ] },
  },
};

const KEYWORDS = "application rh, application rh algérie, application de gestion rh, application gestion des congés, logiciel gestion des congés, gestion des absences, demande de congé, planning des congés excel, solde de congé, calendrier d'équipe, hr app, leave management app, absence management, leave request, تطبيق الموارد البشرية, تسيير العطل, طلب عطلة, رصيد العطل";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
