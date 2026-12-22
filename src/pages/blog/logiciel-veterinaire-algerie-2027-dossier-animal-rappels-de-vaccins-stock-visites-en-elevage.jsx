import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-veterinaire-algerie-2027-dossier-animal-rappels-de-vaccins-stock-visites-en-elevage.mjs';

const SLUG = 'logiciel-veterinaire-algerie-2027-dossier-animal-rappels-de-vaccins-stock-visites-en-elevage';
const FIGURES = ['fiches', 'circuit', 'visite'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listMed: '/logiciels-cabinet-medical-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listFact: '/logiciels-facturation-algerie/',
  listSms: '/api-sms-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  troupeau: '/blog/logiciel-gestion-de-troupeau-algerie-2027-bovin-ovin-identification-reproduction-lait-sante/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  hopital: '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/',
  opticien: '/blog/logiciel-opticien-algerie-2027-ordonnances-montures-verres-commandes-atelier-relances/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  lots: '/blog/le-lot-qui-expire-en-premier-est-au-fond-tracabilite-par-lot-application-algerie-2027-reception-fefo-quarantaine-rappel-ce-qu-on-construit/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  agent: '/blog/agent-ia-entreprise-algerie-2027-par-ou-commencer-ce-qui-marche/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel vétérinaire · Cabinet et clinique vétérinaire · Visites en élevage · Algérie · 2027', title: 'Logiciel vétérinaire en Algérie (2027) : pour le cabinet et la clinique vétérinaire, dossier animal, rappels de vaccins, stock et visites en élevage, et comment il est construit',
    dek: 'Logiciel vétérinaire en Algérie : ce que fait un logiciel vétérinaire, et comment il est construit. La fiche du propriétaire et celle de l’animal ; la visite écrite une fois ; l’agenda et la prise de rendez-vous en ligne ; les rappels aux dates que fixe le vétérinaire, avec l’accord du propriétaire ; le stock par lot et date de péremption, qui baisse avec la visite ; les factures, les comptes des élevages et la clôture du jour ; les visites en élevage sur un téléphone sans réseau ; les documents produits avec les modèles du cabinet ; plusieurs vétérinaires et plusieurs sites ; l’espace du propriétaire ; le tableau de bord ; l’IA ; le passage des fiches papier au logiciel ; un logiciel du marché ou un logiciel sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel vétérinaire', 'Logiciel vétérinaire en ligne', 'Logiciel clinique vétérinaire', 'Logiciel gestion cabinet vétérinaire', 'Application vétérinaire', 'Application vétérinaire rdv', 'Logiciel vétérinaire équin', 'Logiciel cabinet vétérinaire'],
    intro: [
      `**Logiciel vétérinaire : c’est l’outil qui tient, pour chaque animal, son dossier et l’histoire de ses visites, et qui en tire le reste : les rappels aux dates que fixe le vétérinaire, le stock des produits, les factures et ce que chaque propriétaire doit.** Il sert au comptoir du cabinet ou de la clinique vétérinaire, et sur un téléphone pendant les visites à domicile et en élevage, même sans réseau.`,
      `Cette page s’adresse au vétérinaire qui dirige un cabinet ou une clinique en Algérie : animaux de compagnie en ville, clientèle rurale qui visite les élevages, ou les deux ; un seul site ou plusieurs ; seul, ou avec des assistants et d’autres vétérinaires. Vous avez peut-être cherché « logiciel vétérinaire », « logiciel vétérinaire en ligne », « logiciel clinique vétérinaire », « logiciel gestion cabinet vétérinaire », « application vétérinaire » ou « application vétérinaire rdv ». Elle dit ce que fait le logiciel, comment il est construit, où un logiciel du marché suffit, et comment décider.`,
      `**Elle ne donne aucun conseil vétérinaire : ni traitement, ni produit, ni dose, ni calendrier de vaccination, ni délai, ni intervalle normal. Le vétérinaire fixe chaque date et chaque règle ; le logiciel les enregistre et les applique. Elle ne dit pas ce que la loi ou une autorité demande pour une ordonnance, un registre, l’identification des animaux ou un certificat : le logiciel est configuré avec les règles et les modèles du cabinet, et les questions réglementaires sortent du cadre de cette page. Elle ne donne aucun prix. Tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La fiche dans le tiroir, la mémoire du vétérinaire, le carnet dans la voiture : sept scènes', body: [
        `Voici sept situations construites pour l’exemple. Tout y est inventé. Beaucoup de vétérinaires y reconnaîtront pourtant leur cabinet.`,
      ], list: [
        `**La fiche dans le tiroir.** L’histoire de chaque animal est sur une fiche cartonnée rangée dans un tiroir, ou dans la mémoire du vétérinaire. Le jour où la fiche est mal rangée, l’histoire est perdue.`,
        `**« C’est quand, son prochain vaccin ? »** Le propriétaire appelle. Personne ne peut répondre sans chercher la fiche, et il attend au téléphone.`,
        `**Les rappels jamais envoyés.** Personne n’a le temps de relire les fiches pour prévenir les propriétaires. Les animaux reviennent en retard, ou ne reviennent pas.`,
        `**L’étagère sans compte.** Les produits sont pris sur l’étagère au fil des consultations. Personne ne sait ce qui reste, ni ce qui arrive à péremption le mois prochain.`,
        `**Le carnet dans la voiture.** Le vétérinaire rural note ses visites d’élevage dans un carnet posé sur le siège passager. Les factures s’écrivent le week-end, de mémoire.`,
        `**Le compte de l’éleveur.** Après six visites, ce qu’un éleveur doit est une estimation. Lui-même ne sait plus ce qu’il a payé.`,
        `**« Qui a vu ce chien ? »** Avec une assistante ou un deuxième vétérinaire, personne ne sait qui a vu quel animal, ni ce qui lui a été donné.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une négligence. Un cabinet vétérinaire soigne d’abord ; l’écrit passe après, et il se fait souvent debout, entre deux animaux, ou dans une cour de ferme. Des fiches suffisent tant que le cabinet est petit et qu’une seule personne écrit. Au-delà, il faut un endroit où chaque animal a son dossier, et où chaque visite est écrite une fois, le jour où elle a lieu. Cette page décrit cet endroit.`,
      ] },
      { heading: 'La réponse courte : ce que fait un logiciel vétérinaire, au cabinet et sur la route', body: [
        `Un logiciel vétérinaire a deux moitiés. L’écran du cabinet sert au comptoir et en salle de consultation : l’agenda, les dossiers, le stock, les factures. L’application mobile sert sur la route : chez le propriétaire, à l’écurie, dans la cour de la ferme, même sans réseau.`,
      ], list: [
        `**Un dossier par animal, relié à son propriétaire.** Espèce, race, sexe, date de naissance, numéro d’identification quand il en a un, photos ; plusieurs animaux par propriétaire, et des troupeaux pour les élevages.`,
        `**La visite au centre.** Le motif, ce qui a été constaté, ce qui a été fait, ce qui a été donné et en quelle quantité, et par qui : écrit une fois.`,
        `**L’agenda et les rappels.** Les rendez-vous, les visites, et les rappels aux dates que le vétérinaire fixe.`,
        `**Le stock par lot et par date de péremption,** qui baisse quand une visite enregistre un produit.`,
        `**Les factures et les comptes,** payés au comptoir ou portés sur le compte d’un élevage.`,
        `**L’espace du propriétaire et le tableau de bord du cabinet.**`,
      ], after: [
        `**Qui peut le faire en Algérie ?** Un logiciel vétérinaire du marché convient quand votre façon de travailler ressemble à ce qu’il prévoit. Un logiciel écrit pour votre cabinet, votre clinique ou votre groupe de cabinets se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour une application mobile, une plateforme web ou un logiciel sur mesure ; cette page renvoie aussi à des listes sourcées d’entreprises et de logiciels, sans classement.`,
        `Que vous ayez cherché « logiciel clinique vétérinaire », « logiciel gestion cabinet vétérinaire », « application vétérinaire » ou « logiciel vétérinaire équin », la suite détaille chaque point. Elle commence par les deux fiches qui portent tout le reste : celle du propriétaire et celle de l’animal.`,
      ] },
      { heading: 'Le propriétaire et l’animal : deux fiches reliées, plusieurs animaux, un troupeau', body: [
        `Tout part de deux fiches reliées. Le propriétaire a la sienne : son nom, ses téléphones, son adresse, et son accord pour recevoir des rappels. Chaque animal a la sienne, reliée à son propriétaire.`,
        `**Faites varier le nombre d’animaux suivis : le mur de fiches se remplit, chaque fiche qui a un rappel dû ce mois porte un repère, et le dessin dit ce que le tiroir de fiches papier tient encore à cette taille.**`,
      ], visual: 'fiches', after: [
        `Dans cet exemple construit, chaque bloc de 40 animaux compte 2 rappels qui ont reçu une réponse, 1 rappel envoyé sans réponse pour l’instant et 1 rappel oublié. Cette répartition est inventée pour le dessin, comme la limite de 80 animaux au-delà de laquelle le tiroir déborde : ce ne sont ni des mesures, ni des valeurs normales, ni des objectifs. Avec 120 animaux, toujours dans cet exemple construit, cela fait 12 rappels dus, dont 6 répondus, 3 envoyés et 3 oubliés.`,
        `Ce que le dessin montre n’est pas ce partage. C’est qu’avec un dossier par animal, « qui doit revenir ce mois-ci, et qui a été prévenu ? » se lit sur un écran, quelle que soit la taille du fichier. Voici ce que portent les deux fiches.`,
      ], ordered: [
        `**Le propriétaire.** Son nom, ses téléphones, son adresse, la langue dans laquelle il veut ses messages, et son accord pour les rappels, avec la date à laquelle il l’a donné.`,
        `**L’animal.** L’espèce, la race, le sexe, la date de naissance (ou « inconnue », plutôt qu’une date inventée), la robe ou les signes particuliers, et le numéro d’identification quand il en a un.`,
        `**Les photos.** Une photo de l’animal pour le reconnaître au comptoir, et les images jointes aux visites.`,
        `**Plusieurs animaux par propriétaire.** Une famille avec deux chats et un chien a une fiche propriétaire et trois dossiers.`,
        `**Le troupeau, pour les élevages.** L’éleveur est le propriétaire ; ses animaux sont regroupés par troupeau ou par groupe, avec leur numéro quand ils en ont un. Une visite peut viser un animal, ou tout un groupe.`,
        `**Le cheval, pour le vétérinaire équin.** Le cheval a son dossier ; son propriétaire et l’écurie où il vit peuvent être deux fiches différentes.`,
        `**L’état.** Un dossier ne s’efface jamais : il se ferme, avec une date et un motif écrits par le cabinet.`,
      ] },
      { heading: 'La visite au centre : écrite une fois, pendant qu’elle a lieu', body: [
        `La visite est l’objet central du logiciel. Ce qui se passe pendant une consultation y est écrit une fois, par la personne qui l’a fait, au moment où cela se passe. Le reste du logiciel lit la visite, au lieu de la faire retaper.`,
        `**Reliez ou coupez les six endroits que la visite remplit : chaque fil relié est une saisie de moins ; chaque fil coupé dit où l’information est retapée plus tard.**`,
      ], visual: 'circuit', after: [
        `Au départ du dessin, trois endroits sont reliés (la fiche de l’animal, le stock, le rappel) et trois sont coupés (la facture, l’espace du propriétaire, le tableau de bord). Les six endroits sont choisis pour le dessin. Ce qu’il montre : un fil coupé n’est pas un oubli du logiciel, c’est une saisie de plus que quelqu’un fera plus tard, souvent le soir ou le week-end.`,
        `Voici ce que porte une visite.`,
      ], ordered: [
        `**Le motif.** Pourquoi l’animal est là, en quelques mots.`,
        `**Ce qui a été constaté.** Les observations du vétérinaire, dans ses propres mots, avec les mesures qu’il veut garder.`,
        `**Ce qui a été fait.** Les actes, tels que le cabinet les nomme dans sa propre liste.`,
        `**Ce qui a été donné, et combien.** Le produit est choisi dans le stock du cabinet, avec la quantité ; le lot est retenu.`,
        `**Par qui.** Le vétérinaire, l’assistante, et l’heure.`,
        `**Les documents et les images.** Une photo, une radio, un résultat reçu d’un laboratoire, joints à la visite. Une photo prise dans l’application garde sa date et l’animal auquel elle se rattache : [des photos qui font foi dans une application](${L.photos}).`,
        `**La suite.** Un rappel, un contrôle, un prochain rendez-vous : à la date que le vétérinaire fixe.`,
      ] },
      { heading: 'L’agenda : rendez-vous, sans rendez-vous, visites à domicile, tournées et créneaux de chirurgie', body: [
        `L’agenda d’un cabinet vétérinaire mélange des choses qui n’ont pas la même forme. Il doit les montrer sur un seul écran, par vétérinaire et par salle.`,
      ], list: [
        `**Les rendez-vous.** À l’heure, avec l’animal et le motif déjà choisis ; la durée est celle que le cabinet donne à chaque type de rendez-vous.`,
        `**Les animaux vus sans rendez-vous.** Ils entrent dans une file du jour, dans l’ordre d’arrivée, et l’agenda montre l’attente.`,
        `**Les visites à domicile.** Avec l’adresse, et le temps de route que le vétérinaire prévoit.`,
        `**Les tournées en élevage.** Plusieurs fermes dans la même demi-journée, dans l’ordre que le vétérinaire choisit ; la tournée part sur son téléphone.`,
        `**Les créneaux de chirurgie.** Une salle et un vétérinaire bloqués ensemble, pour la durée que le cabinet fixe.`,
        `**Les urgences.** Un animal qui arrive sans prévenir se place dans la journée, et l’agenda montre ce qui est décalé.`,
        `**Un écran pour l’assistante.** Qui est arrivé, qui attend, qui est en consultation, qui est prêt à payer.`,
      ], after: [
        `Le principe ne change pas d’un type à l’autre : chaque entrée de l’agenda devient une visite le jour où elle a lieu, avec le dossier de l’animal déjà ouvert.`,
      ] },
      { heading: 'La prise de rendez-vous en ligne, là où le cabinet la veut', body: [
        `Certains cabinets veulent que le propriétaire réserve seul, sur un site ou une application. D’autres préfèrent garder le téléphone. Le logiciel doit permettre les deux, et laisser le cabinet décider de ce qui s’ouvre.`,
      ], list: [
        `**Le cabinet choisit ce qui se réserve en ligne.** Certains types de rendez-vous, certains vétérinaires, certains jours ; le reste se prend au téléphone.`,
        `**Des créneaux calculés à partir de l’agenda réel.** Ce que le propriétaire voit est ce qui est libre, pas une grille tenue à part.`,
        `**Jamais deux fois le même créneau.** Quand deux personnes cliquent au même moment, une seule réservation passe ; l’autre voit le créneau suivant.`,
        `**L’animal et le motif, dès la réservation.** Le propriétaire choisit l’un de ses animaux, ou en ajoute un nouveau, que le cabinet vérifiera au comptoir.`,
        `**Une confirmation, puis un message la veille,** si le propriétaire l’a accepté.`,
        `**Annuler ou déplacer en ligne,** jusqu’au moment que le cabinet a choisi.`,
      ], after: [
        `La mécanique d’une réservation sans double réservation a sa page : [le même créneau réservé deux fois, et ce qu’on construit](${L.creneau}).`,
      ] },
      { heading: 'Les rappels : fixés par le vétérinaire, envoyés avec l’accord du propriétaire', body: [
        `Le rappel est souvent ce qui manque le plus dans un cabinet tenu sur papier. Le logiciel ne décide d’aucun rappel : il les place aux dates que le vétérinaire fixe, et il les envoie.`,
      ], list: [
        `**Le vétérinaire fixe la date.** Le prochain vaccin, un contrôle, un suivi : il choisit la date, ou la règle qui la calcule. Le logiciel ne propose rien de lui-même.`,
        `**Le message est celui du cabinet.** Un texte écrit une fois par le cabinet, en arabe ou en français, avec le nom de l’animal et la date.`,
        `**Par SMS ou par message,** selon ce que le propriétaire a accepté, et seulement s’il l’a accepté.`,
        `**Au moment choisi par le cabinet.** Quelques jours avant, ou le jour même : c’est un réglage du cabinet.`,
        `**La réponse est suivie.** Le propriétaire a pris rendez-vous, n’a pas répondu, ou a dit non : chaque rappel a un état, et le cabinet voit ceux qui restent sans suite.`,
        `**Pas de doublon.** Un rappel envoyé ne repart pas, et un rendez-vous pris l’arrête.`,
        `**Pour un élevage,** le rappel peut viser un groupe d’animaux, et part à l’éleveur.`,
      ], after: [
        `Le choix entre SMS, notification et message, et pourquoi un message n’arrive pas, est expliqué ici : [les notifications, quel canal pour quel message](${L.notifications}). Les magasins d’optique utilisent le même mécanisme pour relancer leurs clients : [logiciel opticien](${L.opticien}).`,
      ] },
      { heading: 'Produits et médicaments en stock : par lot et date de péremption, sortis par la visite', body: [
        `Au cabinet, les produits sortent de l’étagère au fil des consultations. Le logiciel tient le stock par produit, par lot et par date de péremption, et c’est la visite qui le fait baisser.`,
      ], list: [
        `**À la réception,** chaque produit entre avec son lot, sa date de péremption, sa quantité, et l’endroit où il est rangé : la pharmacie du cabinet, une salle, une voiture.`,
        `**À la visite,** le produit donné est choisi dans le stock ; la quantité sort, et le lot est noté dans la visite.`,
        `**Le lot qui expire en premier est proposé en premier.** La personne qui sert peut en choisir un autre, et le logiciel le garde.`,
        `**Une alerte avant péremption,** au moment que le cabinet a choisi.`,
        `**Une liste de commande.** Les produits sous le seuil que le cabinet a fixé, avec la quantité qu’il commande d’habitude.`,
        `**La voiture comme un petit dépôt.** Ce qui part dans la voiture le matin, ce qui en sort pendant la tournée, ce qui revient le soir.`,
        `**L’inventaire tournant.** Quelques produits comptés chaque semaine, plutôt que toute l’étagère une fois par an ; un écart est expliqué, pas corrigé en silence.`,
      ], after: [
        `Le logiciel ne propose ni produit, ni quantité, ni dose : il enregistre ce que le vétérinaire a donné. La traçabilité par lot est détaillée ici : [le lot qui expire en premier est au fond du dépôt](${L.lots}).`,
      ] },
      { heading: 'Factures et paiements : au comptoir, sur compte pour un élevage, relevé par propriétaire, clôture du jour', body: [
        `La facture ne devrait jamais s’écrire le week-end. Elle se fait à partir de la visite, avec les actes et les produits déjà notés.`,
      ], list: [
        `**Payé au comptoir.** La facture est prête quand le propriétaire sort de la salle ; le paiement est noté selon les modes que le cabinet accepte.`,
        `**Sur compte pour un élevage.** Chaque visite s’ajoute au compte de l’éleveur ; il paie quand il le peut, et chaque paiement s’affecte aux visites qu’il couvre.`,
        `**Un relevé par propriétaire.** Visite par visite : ce qui a été fait, ce qui a été payé, ce qui reste, à la date que le cabinet choisit.`,
        `**Les tarifs du cabinet.** La liste des actes et des produits, avec les prix que le cabinet fixe ; le logiciel ne propose aucun prix.`,
        `**La clôture du jour.** Ce qui a été facturé et encaissé, par mode de paiement et par personne, comparé à ce qu’il y a dans la caisse.`,
        `**Une correction ne s’efface pas.** Une facture annulée reste visible, avec la raison et le nom de qui l’a annulée.`,
      ], after: [
        `Les règles fiscales et comptables sortent du cadre de cette page : le logiciel est configuré avec celles que le cabinet et son comptable appliquent.`,
      ] },
      { heading: 'Les visites en élevage sur un téléphone sans réseau', body: [
        `Le vétérinaire rural travaille dans une cour de ferme, une étable ou une écurie, souvent sans réseau. Une application qui attend le réseau pour enregistrer finit dans la boîte à gants, et le carnet revient.`,
        `**Choisissez une visite : au cabinet, à domicile ou en élevage. Le dessin montre où la note est écrite, ce qui sort du stock, et quand la facture et le rappel apparaissent.**`,
      ], visual: 'visite', after: [
        `Ces trois visites sont des exemples construits, comme les trois fermes de la tournée. Ce que le dessin montre : le même dossier, le même stock et la même facture servent au cabinet, chez le propriétaire et dans la ferme ; seuls changent l’endroit où l’on écrit et le moment où les choses partent.`,
        `Le détail de cette mécanique a sa page : [l’application hors ligne, base locale, file d’attente et conflits](${L.horsligne}). Le logiciel de l’éleveur lui-même, pour suivre son troupeau au quotidien, est un autre sujet : [logiciel gestion de troupeau](${L.troupeau}). Voici comment l’application du vétérinaire tient une tournée.`,
      ], ordered: [
        `**La tournée du jour.** Les fermes à visiter, dans l’ordre choisi, avec l’adresse et le téléphone de l’éleveur ; elle est chargée sur le téléphone le matin.`,
        `**Les animaux de la ferme, déjà dans le téléphone.** Les dossiers des animaux et des groupes de chaque élevage de la tournée, pour travailler sans réseau.`,
        `**Par animal ou par groupe.** Ce qui a été fait et donné se note pour un animal, ou pour tout un groupe en une seule saisie.`,
        `**La fiche de visite signée à l’écran.** L’éleveur signe sur le téléphone ; la fiche porte la date, l’heure et ce qui a été fait.`,
        `**Tout part plus tard, sans doublon.** Quand le réseau revient, les visites partent vers le serveur, dans l’ordre ; une coupure pendant l’envoi ne crée pas deux visites.`,
        `**Le stock de la voiture baisse sur place,** et la facture va sur le compte de l’éleveur.`,
        `**L’écurie se traite de la même façon.** Pour le vétérinaire équin, chaque cheval a son dossier, et la visite s’écrit sur place.`,
      ] },
      { heading: 'Les documents que le cabinet remet, produits à partir de la visite', body: [
        `Un cabinet remet des documents : un compte rendu de visite, une ordonnance, une attestation, une facture, un relevé. Le logiciel les produit à partir de la visite, sans les réécrire.`,
      ], list: [
        `**Les modèles du cabinet.** L’en-tête, la mise en page, les mentions : le cabinet les écrit une fois, et le logiciel les remplit.`,
        `**Remplis depuis la visite.** Le propriétaire, l’animal, la date, ce qui a été fait et donné viennent de la visite ; le vétérinaire relit et complète.`,
        `**En arabe ou en français,** selon le modèle choisi.`,
        `**Signés et numérotés par le cabinet,** selon ses propres règles.`,
        `**Imprimés ou envoyés,** et toujours rangés dans le dossier de l’animal, où on les retrouve.`,
      ], after: [
        `Ce que chaque document doit contenir relève du vétérinaire et des règles qui s’appliquent à lui ; ces questions sortent du cadre de cette page. Le logiciel est configuré avec les modèles que le cabinet fournit. Un cabinet médical pour les personnes suit la même logique, avec ses propres documents : [logiciel de gestion de cabinet médical](${L.cabinet}).`,
      ] },
      { heading: 'Plusieurs vétérinaires, des assistants, plusieurs sites : qui voit quoi, qui a fait quoi', body: [
        `Dès qu’il y a une assistante, un deuxième vétérinaire ou un deuxième site, la question n’est plus seulement « qu’a-t-on fait ? », mais aussi « qui l’a fait ? ».`,
      ], list: [
        `**Chaque personne a son compte.** Même sur un ordinateur partagé, chacun entre avec son code.`,
        `**Le vétérinaire** voit les dossiers, écrit les visites et fixe les rappels.`,
        `**L’assistante** tient l’agenda, accueille, encaisse et reçoit les produits ; elle voit ce que le cabinet lui ouvre.`,
        `**Le responsable du cabinet** voit tout, sur tous les sites, et règle les droits.`,
        `**Un journal.** Qui a écrit, corrigé ou supprimé quoi, et quand. Une correction ne cache pas la valeur d’avant.`,
        `**Plusieurs sites.** Un dossier unique par animal, visible depuis chaque site ; un stock et une caisse par site ; un agenda par site, et une vue de l’ensemble.`,
        `**Une clinique qui garde des animaux.** Les animaux présents, leur place, qui s’en occupe, et ce qui a été fait à chaque passage.`,
      ], after: [
        `Ces sujets ont leur page : [rôles, droits et journal d’audit](${L.roles}). Pour les établissements de soins des personnes, la même logique de services et de séjours est décrite ici : [logiciel hôpital et clinique](${L.hopital}).`,
      ] },
      { heading: 'L’espace du propriétaire : mes animaux, les prochaines dates, les documents', body: [
        `Le propriétaire n’a pas besoin du logiciel du cabinet. Il a besoin de quelques choses, sur son téléphone, sans appeler.`,
      ], list: [
        `**Mes animaux.** Leur fiche, avec ce que le cabinet choisit de montrer.`,
        `**Les prochaines dates.** Le prochain rendez-vous et les rappels fixés par le vétérinaire.`,
        `**Les documents.** Les comptes rendus, les factures et les relevés que le cabinet a partagés.`,
        `**Prendre ou déplacer un rendez-vous,** si le cabinet l’a ouvert.`,
        `**Pour l’éleveur, son compte.** Les visites, ce qui a été payé, ce qui reste.`,
        `**Une connexion simple,** par un code reçu sur son téléphone ; chacun ne voit que ses animaux.`,
      ], after: [
        `La construction d’un espace client a sa page : [comment créer un espace client](${L.espace}).`,
      ] },
      { heading: 'Le tableau de bord du cabinet : une définition par chiffre', body: [
        `Le vétérinaire qui dirige le cabinet veut savoir, d’un coup d’œil, comment va la semaine. Chaque chiffre a une seule définition, écrite à côté, et s’ouvre en liste.`,
      ], list: [
        `**Les visites par jour,** au cabinet, à domicile, en élevage, par vétérinaire.`,
        `**Les rappels envoyés, et ceux qui ont eu une réponse,** et ceux qui restent sans suite, animal par animal.`,
        `**Le stock qui arrive à péremption,** dans le délai que le cabinet a choisi.`,
        `**Les montants dus,** par propriétaire et par élevage, avec la date de la plus ancienne visite non payée.`,
        `**Les animaux qui ne sont pas revenus** après un rappel, selon la règle du cabinet.`,
        `**Une définition par chiffre.** « Une visite », est-ce chaque animal vu, ou chaque passage ? Le cabinet choisit une fois, et le logiciel l’écrit à côté du chiffre.`,
      ], after: [
        `La construction d’un tableau de bord fiable a sa page : [le tableau de bord en temps réel, une définition par chiffre](${L.tableau}).`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne décide pas', body: [
        `L’intelligence artificielle peut faire gagner du temps à celui qui écrit. Elle ne décide pas à la place du vétérinaire.`,
      ], list: [
        `**Dicter la note de visite.** Le vétérinaire parle ; l’IA prépare la note dans les champs de la visite ; il la relit, la corrige et la valide. Rien n’est enregistré sans cette validation.`,
        `**Résumer un long historique.** Avant une consultation, quelques lignes sur les visites passées d’un animal, avec un lien vers chacune.`,
        `**Préparer un message au propriétaire.** Un brouillon clair, en arabe ou en français, que le cabinet relit avant de l’envoyer.`,
        `**Une question en langage courant.** « Quels animaux ont un rappel sans réponse ce mois-ci ? » devient une liste, que l’on peut vérifier.`,
        `**Ce qu’elle ne fait pas.** Elle ne pose pas de diagnostic, ne choisit ni traitement, ni produit, ni dose, et ne fixe aucune date. C’est le vétérinaire qui décide.`,
        `**Les données restent à vous.** Pour des données sensibles, un modèle de langage peut être déployé de façon privée, sur vos serveurs ou en Europe.`,
      ], after: [
        `Par où commencer avec l’IA dans une entreprise, et ce qui marche : [agent IA en entreprise](${L.agent}).`,
      ] },
      { heading: 'Partir des fiches papier et d’un ancien fichier', body: [
        `Passer des fiches papier au logiciel ne consiste pas à recopier des années de tiroirs. Cela se prépare, en quelques étapes.`,
      ], ordered: [
        `**Les rappels à venir, d’abord.** Les dates déjà promises aux propriétaires sont saisies en premier : ce sont elles qui font revenir les animaux.`,
        `**Les animaux qui reviennent.** Chaque animal reçoit son dossier la première fois qu’il revient ; sa fiche papier est scannée et jointe, sans être recopiée.`,
        `**L’ancien fichier.** Si les propriétaires et les animaux sont déjà dans un tableur Excel ou un ancien logiciel, ils se reprennent : noms, téléphones, animaux, dates. Les doublons se règlent avant la bascule.`,
        `**Le stock compté une fois,** par lot et par date de péremption, le jour du départ.`,
        `**Les comptes des élevages,** repris avec ce que chaque éleveur doit, vérifié avec lui.`,
        `**Les modèles et les règles du cabinet.** Les documents, les messages de rappel, les tarifs, qui fait quoi.`,
        `**Une date d’arrêt du papier.** À partir de ce jour, tout s’écrit dans le logiciel. Deux systèmes tenus en parallèle finissent par dire deux choses différentes.`,
      ], after: [
        `La reprise d’un tableur ou d’un ancien logiciel a sa page : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'Un logiciel vétérinaire du marché ou un logiciel sur mesure : comment décider', body: [
        `Il existe des logiciels vétérinaires prêts à l’emploi. Ils conviennent quand votre façon de travailler ressemble à ce qu’ils prévoient. Le choix ne dépend pas que de la taille du cabinet : posez-vous ces questions.`,
      ], list: [
        `**Combien de personnes écrivent, et sur combien de sites ?** Un vétérinaire seul se contente souvent d’un outil simple. Plusieurs vétérinaires, des assistants et plusieurs sites demandent des droits et un journal.`,
        `**Faites-vous des visites en élevage ?** Si oui, essayez l’application en mode avion, dans une vraie cour de ferme.`,
        `**Est-il en arabe et en français ?** Jusqu’aux messages envoyés aux propriétaires et aux documents remis.`,
        `**Les rappels se règlent-ils comme vous le voulez ?** Les dates, les messages, le canal, l’accord du propriétaire.`,
        `**Le stock suit-il les lots et les dates de péremption,** et la voiture comme un dépôt ?`,
        `**Les comptes des élevages et les relevés sont-ils prévus ?**`,
        `**Devez-vous échanger avec d’autres outils ?** Un fournisseur de SMS, un moyen de paiement, le logiciel du comptable, un appareil du cabinet.`,
        `**Pouvez-vous sortir vos données ?** Un export complet, dans un fichier que vous savez ouvrir.`,
      ], after: [
        `Si vos réponses restent simples, prenez un logiciel du marché, et gardez un export régulier de vos données. Si vos tournées, vos comptes d’élevage, vos sites ou vos règles ne rentrent dans aucun outil, un logiciel sur mesure se justifie. Le raisonnement complet est ici : [logiciel sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui tourne mal : trois erreurs', body: [
        `Les logiciels vétérinaires abandonnés se ressemblent.`,
      ], list: [
        `**Des rappels que personne n’a réglés.** Le logiciel sait envoyer des rappels, mais aucune date n’a été posée, ou aucun propriétaire n’a donné son accord. Le remède : poser la date de la suite à chaque visite, et demander l’accord du propriétaire dès sa première venue.`,
        `**Un stock compté une fois par an.** Les produits sortent sans être notés dans la visite, et le chiffre du logiciel ne veut plus rien dire. Le remède : sortir le produit dans la visite, au moment où il est donné, et compter quelques produits chaque semaine.`,
        `**Des visites en élevage tapées des jours plus tard.** Le carnet de la voiture revient, les dates sont fausses, et la facture de l’éleveur est incomplète. Le remède : une application qui marche sans réseau, et la fiche signée sur place.`,
      ], after: [
        `Aucune de ces erreurs ne vient du travail du vétérinaire. Elles viennent d’un outil pensé pour le bureau, et non pour la consultation et la route.`,
      ] },
      { heading: 'Les meilleurs logiciels vétérinaires et les meilleures entreprises pour développer le vôtre : comment juger', body: [
        `Quel est le meilleur logiciel vétérinaire, le meilleur logiciel de clinique vétérinaire, et quelle est la meilleure entreprise pour développer un logiciel vétérinaire en Algérie ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de vos animaux, de vos sites, de vos tournées et des personnes qui écriront. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels de cabinet médical, dentaire et de clinique](${L.listMed})`,
        `[Logiciels de gestion de stock et de caisse](${L.listStock})`,
        `[Logiciels de facturation](${L.listFact})`,
        `[API SMS et SMS professionnel (OTP, envoi en masse)](${L.listSms})`,
        `[Développement de logiciel sur mesure (projets décrits)](${L.listSur})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels vétérinaires : elles servent à situer les logiciels de gestion voisins, les fournisseurs de SMS pour les rappels, et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**L’application marche-t-elle sans réseau ?** Passez le téléphone en mode avion, et notez une visite d’élevage.`,
        `**Combien d’écrans pour écrire une visite et sortir un produit du stock ?** Faites-le vous-même, devant le comptoir.`,
        `**Qui fixe la date d’un rappel, et le texte du message ?** Demandez à poser un rappel, et à le voir partir.`,
        `**Que se passe-t-il avec deux lots du même produit ?** Demandez lequel sort, et où l’alerte de péremption apparaît.`,
        `**Est-il en arabe et en français, jusqu’aux messages et aux documents ?** Demandez à voir les deux.`,
        `**Comment se tient le compte d’un éleveur ?** Demandez le relevé après plusieurs visites et un paiement partiel.`,
        `**Que voit l’assistante, et que dit le journal ?** Demandez à voir ses écrans, et une correction.`,
        `**Que se passe-t-il avec plusieurs sites ?** Un dossier unique par animal, un stock et une caisse par site.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre logiciel vétérinaire', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, l’hébergement, la reprise des fiches et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel vétérinaire du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : votre cabinet et vos sites, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel vétérinaire ?', a: `C’est un système qui tient, pour chaque animal, un dossier relié à son propriétaire, et qui garde chaque visite : le motif, ce qui a été constaté, fait et donné, et par qui. De la visite, il tire le reste : les rappels aux dates que fixe le vétérinaire, le stock des produits par lot, la facture et le compte du propriétaire. Il sert au comptoir du cabinet ou de la clinique, et sur un téléphone en visite à domicile ou en élevage, même sans réseau.` },
        { q: 'Quelle différence avec des fiches papier ou un tableur ?', a: `Des fiches conviennent à un petit cabinet tenu par une seule personne. Elles deviennent difficiles quand plusieurs personnes écrivent, quand un propriétaire appelle pour connaître la prochaine date, quand il faut savoir quels rappels envoyer ce mois-ci, ou quand le stock et les comptes des élevages se tiennent à part. Dans un logiciel, la visite est écrite une fois, et le dossier, le stock, la facture et le rappel suivent.` },
        { q: 'Un logiciel vétérinaire en ligne, ou installé au cabinet ?', a: `Un logiciel en ligne s’ouvre dans un navigateur, depuis le cabinet, un deuxième site ou un téléphone, et ses données sont sur un serveur. Un logiciel installé tourne sur un ordinateur du cabinet. Le choix tient au réseau de votre cabinet, au nombre de sites, aux visites hors du cabinet et à la façon dont les données sont sauvegardées. Dans les deux cas, demandez ce qui se passe quand la connexion tombe en pleine journée, et où sont vos données.` },
        { q: 'Le logiciel convient-il à une clinique vétérinaire avec plusieurs vétérinaires ?', a: `Oui, s’il est construit pour cela : un compte par personne, des droits par rôle, un journal de qui a écrit ou corrigé quoi, un agenda par vétérinaire et par salle, et, pour plusieurs sites, un dossier unique par animal avec un stock et une caisse par site. Vérifiez-le sur vos propres cas, pas sur une démonstration.` },
        { q: 'Comment fonctionnent les rappels de vaccins et de suivi ?', a: `Le vétérinaire fixe la date à chaque visite, ou la règle qui la calcule ; le logiciel ne propose aucune date de lui-même. Au moment choisi par le cabinet, un message écrit par le cabinet part au propriétaire, par SMS ou par message, s’il a donné son accord. Chaque rappel a ensuite un état (répondu, sans réponse, refusé), et le cabinet voit ceux qui restent sans suite.` },
        { q: 'Le propriétaire peut-il prendre rendez-vous en ligne ?', a: `Oui, si le cabinet le veut. Il choisit ce qui s’ouvre : certains types de rendez-vous, certains vétérinaires, certains jours. Les créneaux viennent de l’agenda réel, deux personnes ne peuvent pas prendre le même, et le propriétaire reçoit une confirmation. Le reste se prend au téléphone, comme avant.` },
        { q: 'Les visites en élevage fonctionnent-elles sans réseau ?', a: `Oui, si l’application est construite pour cela. La tournée et les dossiers des animaux sont chargés le matin ; chaque visite s’enregistre dans le téléphone, l’éleveur signe la fiche à l’écran, et tout part vers le serveur quand le réseau revient, sans doublon. Le stock de la voiture et le compte de l’éleveur se mettent à jour à ce moment-là.` },
        { q: 'Le logiciel convient-il à un vétérinaire équin ?', a: `Oui, si ses fiches suivent votre travail : chaque cheval a son dossier, avec son identification quand il en a une ; son propriétaire et l’écurie où il vit peuvent être deux fiches distinctes ; les visites s’écrivent sur place, sur le téléphone, comme en élevage ; et les rappels partent au propriétaire, ou au responsable de l’écurie s’il l’a accepté.` },
        { q: 'Le logiciel donne-t-il des conseils vétérinaires ou des doses ?', a: `Non. Il ne propose ni diagnostic, ni traitement, ni produit, ni dose, ni calendrier, ni délai. Il enregistre ce que le vétérinaire décide, place les rappels qu’il fixe, et sort du stock ce qu’il a donné. Les questions vétérinaires et réglementaires sortent du cadre de cette page.` },
        { q: 'Logiciel du marché ou logiciel sur mesure : comment choisir ?', a: `Posez quelques questions : combien de personnes écrivent et sur combien de sites, faites-vous des visites en élevage sans réseau, l’outil est-il en arabe et en français, les rappels se règlent-ils comme vous le voulez, le stock suit-il les lots et les dates de péremption, les comptes des élevages sont-ils prévus, pouvez-vous sortir vos données. Si vos réponses restent simples, prenez un logiciel du marché. Si vos tournées, vos comptes, vos sites ou vos règles ne rentrent dans aucun outil, un logiciel sur mesure se justifie.` },
        { q: 'Qui peut développer un logiciel vétérinaire en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel écrit pour votre cabinet, votre clinique ou votre groupe de cabinets se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une application mobile, une plateforme web ou un logiciel sur mesure. Cette page ne donne aucun prix : il dépend de ce qui est construit, des outils à relier et de l’entretien, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un animal, un dossier, et chaque visite écrite une fois, le jour où elle a lieu.' },
      { after: 3, text: 'Écrite une fois, pendant la visite : le dossier, le stock, la facture et le rappel suivent.' },
    ],
    cta: { eyebrow: 'Votre logiciel vétérinaire', title: 'Parlons de ce que votre cabinet doit pouvoir écrire, et retrouver', body: 'Envoyez trois lignes : votre cabinet et vos sites, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.troupeau, kind: 'Élevage', name: 'Logiciel gestion de troupeau : identification, reproduction, lait, santé' },
      { href: L.cabinet, kind: 'Cabinet médical', name: 'Logiciel de gestion de cabinet médical : agenda, dossier patient, ordonnances' },
      { href: L.hopital, kind: 'Hôpital et clinique', name: 'Logiciel hôpital et clinique : dossier patient, admissions, facturation des séjours' },
      { href: L.opticien, kind: 'Opticien', name: 'Logiciel opticien : ordonnances, montures, verres, relances' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, synchronisation, conflits' },
      { href: L.lots, kind: 'Lots', name: 'Traçabilité par lot : réception, sortie par date, rappel' },
      { href: L.creneau, kind: 'Réservation', name: 'Réservation en ligne : jamais deux fois le même créneau' },
      { href: L.notifications, kind: 'Notifications', name: 'Notifier ses clients : SMS, push ou WhatsApp, quel canal pour quel message' },
      { href: L.roles, kind: 'Rôles', name: 'Rôles, droits et journal d’audit : qui voit quoi, qui modifie quoi' },
      { href: L.reprise, kind: 'Reprise', name: 'Reprendre ses données Excel dans une nouvelle application' },
      { href: L.choisir, kind: 'Choisir', name: 'Logiciel sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },
  en: {
    kind: 'Veterinary software · Veterinary practice and clinic · Farm visits · Algeria · 2027', title: 'Veterinary software in Algeria (2027): for the veterinary practice and clinic, the animal’s record, vaccine reminders, stock and farm visits, and how it is built',
    dek: 'Veterinary software in Algeria (“logiciel vétérinaire”): what veterinary software does, and how it is built. The owner’s record and the animal’s record; the visit written once; the diary and online booking; reminders on the dates the vet sets, with the owner’s agreement; stock by batch and expiry date, which goes down with the visit; invoices, farm accounts and the daily closing; farm visits on a phone with no network; documents produced with the practice’s own templates; several vets and several sites; the owner’s space; the dashboard; AI; moving from paper cards to the software; off-the-shelf or custom software, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Veterinary software', 'Online veterinary software', 'Veterinary clinic software', 'Veterinary practice management software', 'Veterinary app', 'Veterinary appointment app', 'Equine veterinary software', 'Vet practice software'],
    intro: [
      `**Veterinary software (“logiciel vétérinaire” in French) is the tool that keeps, for each animal, its record and the history of its visits, and draws everything else from them: reminders on the dates the vet sets, the stock of products, invoices and what each owner owes.** It is used at the desk of the veterinary practice or clinic, and on a phone during home and farm visits, even with no network.`,
      `This page is for the vet who runs a practice or a clinic in Algeria: pets in town, a rural practice that visits farms, or both; one site or several; alone, or with assistants and other vets. You may have searched for “logiciel vétérinaire”, “logiciel vétérinaire en ligne”, “logiciel clinique vétérinaire”, “logiciel gestion cabinet vétérinaire”, “application vétérinaire” or “application vétérinaire rdv”. It says what the software does, how it is built, where off-the-shelf software is enough, and how to decide.`,
      `**It gives no veterinary advice: no treatment, no product, no dose, no vaccination schedule, no waiting time and no normal interval. The vet sets every date and every rule; the software records and applies them. It does not say what the law or any authority requires for a prescription, a register, animal identification or a certificate: the software is set up with the practice’s own rules and templates, and regulatory questions are outside this page. It gives no price. Every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'The card in the drawer, the vet’s memory, the notebook in the car: seven scenes', body: [
        `Here are seven situations built for the example. Everything in them is invented. Many vets will still recognise their own practice.`,
      ], list: [
        `**The card in the drawer.** Each animal’s history is on a paper card filed in a drawer, or in the vet’s memory. The day the card is misfiled, the history is lost.`,
        `**“When is its next vaccine?”** The owner calls. Nobody can answer without looking for the card, and the owner waits on the phone.`,
        `**Reminders never sent.** Nobody has time to go through the cards to tell owners. Animals come back late, or not at all.`,
        `**The shelf with no count.** Products are taken from the shelf, consultation after consultation. Nobody knows what is left, or what expires next month.`,
        `**The notebook in the car.** The rural vet notes farm visits in a notebook on the passenger seat. Invoices are written at the weekend, from memory.`,
        `**The farmer’s account.** After six visits, what a farmer owes is a guess. The farmer no longer knows what was paid either.`,
        `**“Who saw this dog?”** With an assistant or a second vet, nobody knows who saw which animal, or what it was given.`,
      ], after: [
        `None of these scenes comes from carelessness. A veterinary practice treats animals first; writing comes after, often standing up, between two animals, or in a farmyard. Cards are fine while the practice is small and one person writes. Beyond that, it takes a place where each animal has its record, and where each visit is written once, on the day it happens. This page describes that place.`,
      ] },
      { heading: 'The short answer: what veterinary software does, at the practice and on the road', body: [
        `Veterinary software has two halves. The practice screen is used at the desk and in the consulting room: the diary, the records, the stock, the invoices. The mobile app is used on the road: at the owner’s home, at the stable, in the farmyard, even with no network.`,
      ], list: [
        `**One record per animal, linked to its owner.** Species, breed, sex, date of birth, identification number when it has one, photos; several animals per owner, and herds for farms.`,
        `**The visit at the centre.** The reason, what was observed, what was done, what was given and how much, and by whom: written once.`,
        `**The diary and reminders.** Appointments, visits, and reminders on the dates the vet sets.`,
        `**Stock by batch and expiry date,** which goes down when a visit records a product.`,
        `**Invoices and accounts,** paid at the desk or put on a farm’s account.`,
        `**The owner’s space and the practice dashboard.**`,
      ], after: [
        `**Who can build it in Algeria?** Off-the-shelf veterinary software fits when your way of working looks like what it expects. Software written for your practice, your clinic or your group of practices is asked of a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for a mobile app, a web platform or custom software; this page also points to sourced lists of companies and software, with no ranking.`,
        `Whether you searched for “logiciel clinique vétérinaire”, “logiciel gestion cabinet vétérinaire”, “application vétérinaire” or “logiciel vétérinaire équin”, what follows details each point. It starts with the two records everything else rests on: the owner’s and the animal’s.`,
      ] },
      { heading: 'The owner and the animal: two linked records, several animals, a herd', body: [
        `Everything starts from two linked records. The owner has one: name, phone numbers, address, and their agreement to receive reminders. Each animal has its own, linked to its owner.`,
        `**Change the number of animals followed: the wall of cards fills up, each card with a reminder due this month carries a mark, and the drawing says what the drawer of paper cards still holds at that size.**`,
      ], visual: 'fiches', after: [
        `In this constructed example, each block of 40 animals has 2 reminders that got an answer, 1 reminder sent with no answer yet and 1 forgotten reminder. That split is invented for the drawing, like the limit of 80 animals beyond which the drawer overflows: they are neither measurements, nor normal values, nor targets. With 120 animals, still in this constructed example, that makes 12 reminders due, of which 6 answered, 3 sent and 3 forgotten.`,
        `What the drawing shows is not that split. It is that with one record per animal, “who should come back this month, and who was told?” reads on one screen, whatever the size of the file. Here is what the two records carry.`,
      ], ordered: [
        `**The owner.** Name, phone numbers, address, the language they want their messages in, and their agreement to reminders, with the date it was given.`,
        `**The animal.** Species, breed, sex, date of birth (or “unknown”, rather than an invented date), coat or distinctive marks, and the identification number when it has one.`,
        `**Photos.** A photo of the animal to recognise it at the desk, and the images attached to visits.`,
        `**Several animals per owner.** A family with two cats and a dog has one owner record and three animal records.`,
        `**The herd, for farms.** The farmer is the owner; the animals are grouped by herd or group, with their number when they have one. A visit can be for one animal, or for a whole group.`,
        `**The horse, for the equine vet.** The horse has its record; its owner and the stable where it lives can be two different records.`,
        `**Status.** A record is never deleted: it is closed, with a date and a reason written by the practice.`,
      ] },
      { heading: 'The visit at the centre: written once, while it happens', body: [
        `The visit is the central object of the software. What happens during a consultation is written there once, by the person who did it, at the moment it happens. The rest of the software reads the visit, instead of having it typed again.`,
        `**Link or cut the six places the visit fills: each linked line is one entry fewer; each cut line says where the information is typed again later.**`,
      ], visual: 'circuit', after: [
        `At the start of the drawing, three places are linked (the animal’s record, the stock, the reminder) and three are cut (the invoice, the owner’s space, the dashboard). The six places are chosen for the drawing. What it shows: a cut line is not something the software forgot, it is one more entry someone will make later, often in the evening or at the weekend.`,
        `Here is what a visit carries.`,
      ], ordered: [
        `**The reason.** Why the animal is there, in a few words.`,
        `**What was observed.** The vet’s observations, in their own words, with the measurements they want to keep.`,
        `**What was done.** The acts, as the practice names them in its own list.`,
        `**What was given, and how much.** The product is chosen from the practice stock, with the quantity; the batch is kept.`,
        `**By whom.** The vet, the assistant, and the time.`,
        `**Documents and images.** A photo, an X-ray, a result received from a laboratory, attached to the visit. A photo taken in the app keeps its date and the animal it belongs to: [photos that hold up as proof in an app](${L.photos}).`,
        `**What comes next.** A reminder, a check, a next appointment: on the date the vet sets.`,
      ] },
      { heading: 'The diary: appointments, walk-ins, home visits, rounds and surgery slots', body: [
        `A veterinary practice’s diary mixes things that do not have the same shape. It must show them on one screen, per vet and per room.`,
      ], list: [
        `**Appointments.** At a time, with the animal and the reason already chosen; the length is the one the practice gives each type of appointment.`,
        `**Walk-ins.** They join a queue for the day, in order of arrival, and the diary shows the wait.`,
        `**Home visits.** With the address, and the travel time the vet plans.`,
        `**Farm rounds.** Several farms in the same half-day, in the order the vet chooses; the round goes to the vet’s phone.`,
        `**Surgery slots.** A room and a vet booked together, for the length the practice sets.`,
        `**Emergencies.** An animal that arrives without warning is fitted into the day, and the diary shows what moves.`,
        `**A screen for the assistant.** Who has arrived, who is waiting, who is in consultation, who is ready to pay.`,
      ], after: [
        `The principle does not change from one type to another: each diary entry becomes a visit on the day it happens, with the animal’s record already open.`,
      ] },
      { heading: 'Online booking, where the practice wants it', body: [
        `Some practices want owners to book on their own, on a website or an app. Others prefer to keep the phone. The software must allow both, and let the practice decide what opens.`,
      ], list: [
        `**The practice chooses what can be booked online.** Some appointment types, some vets, some days; the rest is booked by phone.`,
        `**Slots worked out from the real diary.** What the owner sees is what is free, not a separate grid.`,
        `**Never the same slot twice.** When two people click at the same moment, only one booking goes through; the other sees the next slot.`,
        `**The animal and the reason, from the booking.** The owner picks one of their animals, or adds a new one, which the practice will check at the desk.`,
        `**A confirmation, then a message the day before,** if the owner agreed.`,
        `**Cancel or move online,** up to the point the practice chose.`,
      ], after: [
        `How booking with no double booking works has its own page: [the same slot booked twice, and what gets built](${L.creneau}).`,
      ] },
      { heading: 'Reminders: set by the vet, sent with the owner’s agreement', body: [
        `The reminder is often what a paper-run practice misses most. The software decides no reminder: it places them on the dates the vet sets, and it sends them.`,
      ], list: [
        `**The vet sets the date.** The next vaccine, a check, a follow-up: the vet chooses the date, or the rule that works it out. The software suggests nothing of its own.`,
        `**The message is the practice’s.** A text written once by the practice, in Arabic or in French, with the animal’s name and the date.`,
        `**By SMS or by message,** according to what the owner accepted, and only if they accepted.`,
        `**At the moment the practice chose.** A few days before, or on the day: it is a practice setting.`,
        `**The answer is followed.** The owner booked, did not answer, or said no: each reminder has a status, and the practice sees those with no follow-up.`,
        `**No duplicates.** A reminder that was sent does not go out again, and a booked appointment stops it.`,
        `**For a farm,** the reminder can be for a group of animals, and goes to the farmer.`,
      ], after: [
        `The choice between SMS, notification and message, and why a message does not arrive, is explained here: [notifications, which channel for which message](${L.notifications}). Optical shops use the same mechanism to contact their customers again: [optician’s software](${L.opticien}).`,
      ] },
      { heading: 'Products and medicines in stock: by batch and expiry date, taken out by the visit', body: [
        `At the practice, products leave the shelf consultation after consultation. The software keeps stock by product, by batch and by expiry date, and it is the visit that brings it down.`,
      ], list: [
        `**On receipt,** each product comes in with its batch, its expiry date, its quantity, and where it is kept: the practice pharmacy, a room, a car.`,
        `**At the visit,** the product given is chosen from stock; the quantity goes out, and the batch is noted in the visit.`,
        `**The batch that expires first is offered first.** The person serving can choose another one, and the software keeps it.`,
        `**An alert before expiry,** at the moment the practice chose.`,
        `**A reorder list.** Products below the threshold the practice set, with the quantity it usually orders.`,
        `**The car as a small store.** What goes into the car in the morning, what comes out during the round, what comes back in the evening.`,
        `**Rolling counts.** A few products counted each week, rather than the whole shelf once a year; a gap is explained, not corrected in silence.`,
      ], after: [
        `The software suggests no product, no quantity and no dose: it records what the vet gave. Batch traceability is detailed here: [the batch that expires first is at the back of the warehouse](${L.lots}).`,
      ] },
      { heading: 'Invoices and payments: at the desk, on account for a farm, a statement per owner, the daily closing', body: [
        `An invoice should never be written at the weekend. It is made from the visit, with the acts and products already noted.`,
      ], list: [
        `**Paid at the desk.** The invoice is ready when the owner leaves the room; the payment is noted in the ways the practice accepts.`,
        `**On account for a farm.** Each visit is added to the farmer’s account; the farmer pays when they can, and each payment is matched to the visits it covers.`,
        `**A statement per owner.** Visit by visit: what was done, what was paid, what is left, on the date the practice chooses.`,
        `**The practice’s price list.** The list of acts and products, with the prices the practice sets; the software suggests no price.`,
        `**The daily closing.** What was invoiced and collected, by payment method and by person, compared with what is in the till.`,
        `**A correction is never erased.** A cancelled invoice stays visible, with the reason and the name of who cancelled it.`,
      ], after: [
        `Tax and accounting rules are outside this page: the software is set up with the ones the practice and its accountant apply.`,
      ] },
      { heading: 'Farm visits on a phone with no network', body: [
        `The rural vet works in a farmyard, a cowshed or a stable, often with no network. An app that waits for the network to save ends up in the glove box, and the notebook comes back.`,
        `**Choose a visit: at the practice, at home or on the farm. The drawing shows where the note is written, what leaves the stock, and when the invoice and the reminder appear.**`,
      ], visual: 'visite', after: [
        `These three visits are constructed examples, like the three farms of the round. What the drawing shows: the same record, the same stock and the same invoice serve at the practice, at the owner’s home and on the farm; only where you write and when things are sent change.`,
        `How this works has its own page: [the offline app, local database, queue and conflicts](${L.horsligne}). The farmer’s own software, to follow the herd day to day, is another subject: [herd management software](${L.troupeau}). Here is how the vet’s app handles a round.`,
      ], ordered: [
        `**The day’s round.** The farms to visit, in the chosen order, with the farmer’s address and phone; it is loaded onto the phone in the morning.`,
        `**The farm’s animals, already on the phone.** The records of the animals and groups of each farm on the round, to work with no network.`,
        `**Per animal or per group.** What was done and given is noted for one animal, or for a whole group in a single entry.`,
        `**The visit sheet signed on screen.** The farmer signs on the phone; the sheet carries the date, the time and what was done.`,
        `**Everything goes later, with no duplicates.** When the network comes back, visits go to the server, in order; a cut during sending does not create two visits.`,
        `**The car stock goes down on the spot,** and the invoice goes on the farmer’s account.`,
        `**A stable is handled the same way.** For the equine vet, each horse has its record, and the visit is written on the spot.`,
      ] },
      { heading: 'The documents the practice hands over, produced from the visit', body: [
        `A practice hands over documents: a visit report, a prescription, an attestation, an invoice, a statement. The software produces them from the visit, without rewriting them.`,
      ], list: [
        `**The practice’s templates.** The header, the layout, the wording: the practice writes them once, and the software fills them in.`,
        `**Filled in from the visit.** The owner, the animal, the date, what was done and given come from the visit; the vet reads and completes.`,
        `**In Arabic or in French,** according to the chosen template.`,
        `**Signed and numbered by the practice,** according to its own rules.`,
        `**Printed or sent,** and always filed in the animal’s record, where they can be found.`,
      ], after: [
        `What each document must contain is a matter for the vet and the rules that apply to them; those questions are outside this page. The software is set up with the templates the practice provides. A medical practice for people follows the same logic, with its own documents: [medical practice management software](${L.cabinet}).`,
      ] },
      { heading: 'Several vets, assistants, several sites: who sees what, who did what', body: [
        `As soon as there is an assistant, a second vet or a second site, the question is no longer only “what was done?”, but also “who did it?”.`,
      ], list: [
        `**Each person has their own account.** Even on a shared computer, everyone signs in with their own code.`,
        `**The vet** sees the records, writes the visits and sets the reminders.`,
        `**The assistant** keeps the diary, welcomes owners, takes payments and receives products; they see what the practice opens to them.`,
        `**The head of the practice** sees everything, on every site, and sets the rights.`,
        `**A log.** Who wrote, corrected or deleted what, and when. A correction does not hide the earlier value.`,
        `**Several sites.** One record per animal, visible from each site; one stock and one till per site; one diary per site, and a view of the whole.`,
        `**A clinic that keeps animals in.** The animals present, where they are, who looks after them, and what was done at each round.`,
      ], after: [
        `These subjects have their own page: [roles, permissions and the audit log](${L.roles}). For care settings for people, the same logic of departments and stays is described here: [hospital and clinic software](${L.hopital}).`,
      ] },
      { heading: 'The owner’s space: my animals, the next dates, the documents', body: [
        `The owner does not need the practice software. They need a few things, on their phone, without calling.`,
      ], list: [
        `**My animals.** Their record, with what the practice chooses to show.`,
        `**The next dates.** The next appointment and the reminders set by the vet.`,
        `**The documents.** The reports, invoices and statements the practice has shared.`,
        `**Book or move an appointment,** if the practice has opened it.`,
        `**For the farmer, their account.** The visits, what was paid, what is left.`,
        `**A simple sign-in,** with a code received on their phone; each person sees only their own animals.`,
      ], after: [
        `Building a customer area has its own page: [how to build a customer area](${L.espace}).`,
      ] },
      { heading: 'The practice dashboard: one definition per figure', body: [
        `The vet who runs the practice wants to know, at a glance, how the week is going. Each figure has a single definition, written beside it, and opens into a list.`,
      ], list: [
        `**Visits per day,** at the practice, at home, on farms, per vet.`,
        `**Reminders sent, and those that got an answer,** and those with no follow-up, animal by animal.`,
        `**Stock about to expire,** within the time the practice chose.`,
        `**Amounts due,** per owner and per farm, with the date of the oldest unpaid visit.`,
        `**Animals that did not come back** after a reminder, according to the practice’s rule.`,
        `**One definition per figure.** Is “a visit” each animal seen, or each call? The practice chooses once, and the software writes it beside the figure.`,
      ], after: [
        `Building a reliable dashboard has its own page: [the real-time dashboard, one definition per figure](${L.tableau}).`,
      ] },
      { heading: 'Where AI helps, and where it does not decide', body: [
        `Artificial intelligence can save time for the person writing. It does not decide in the vet’s place.`,
      ], list: [
        `**Dictating the visit note.** The vet speaks; the AI prepares the note in the visit’s fields; the vet reads it, corrects it and confirms it. Nothing is saved without that confirmation.`,
        `**Summarising a long history.** Before a consultation, a few lines on an animal’s past visits, with a link to each one.`,
        `**Drafting a message to the owner.** A clear draft, in Arabic or in French, which the practice reads before sending.`,
        `**A question in everyday language.** “Which animals have an unanswered reminder this month?” becomes a list that can be checked.`,
        `**What it does not do.** It makes no diagnosis, chooses no treatment, product or dose, and sets no date. The vet decides.`,
        `**The data stays yours.** For sensitive data, a language model can be deployed privately, on your servers or in Europe.`,
      ], after: [
        `Where to start with AI in a business, and what works: [AI agents in business](${L.agent}).`,
      ] },
      { heading: 'Starting from paper cards and an old file', body: [
        `Moving from paper cards to software does not mean copying out years of drawers. It is prepared, in a few steps.`,
      ], ordered: [
        `**Upcoming reminders first.** The dates already promised to owners are entered first: they are what brings animals back.`,
        `**Animals that come back.** Each animal gets its record the first time it comes back; its paper card is scanned and attached, not copied out.`,
        `**The old file.** If owners and animals are already in an Excel spreadsheet or old software, they are taken over: names, phone numbers, animals, dates. Duplicates are settled before the switch.`,
        `**Stock counted once,** by batch and expiry date, on the first day.`,
        `**Farm accounts,** taken over with what each farmer owes, checked with them.`,
        `**The practice’s templates and rules.** Documents, reminder messages, prices, who does what.`,
        `**A date to stop paper.** From that day, everything is written in the software. Two systems kept side by side end up saying two different things.`,
      ], after: [
        `Taking over a spreadsheet or old software has its own page: [moving your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Off-the-shelf veterinary software or custom software: how to decide', body: [
        `Ready-to-use veterinary software exists. It fits when your way of working looks like what it expects. The choice does not depend only on the size of the practice: ask yourself these questions.`,
      ], list: [
        `**How many people write, and on how many sites?** A vet working alone often manages with a simple tool. Several vets, assistants and several sites need permissions and a log.`,
        `**Do you visit farms?** If so, try the app in airplane mode, in a real farmyard.`,
        `**Is it in Arabic and in French?** Down to the messages sent to owners and the documents handed over.`,
        `**Can reminders be set the way you want?** The dates, the messages, the channel, the owner’s agreement.`,
        `**Does the stock follow batches and expiry dates,** and the car as a store?`,
        `**Are farm accounts and statements covered?**`,
        `**Must it exchange data with other tools?** An SMS provider, a payment method, the accountant’s software, a device at the practice.`,
        `**Can you get your data out?** A full export, in a file you can open.`,
      ], after: [
        `If your answers stay simple, take off-the-shelf software, and keep a regular export of your data. If your rounds, farm accounts, sites or rules fit no tool, custom software is justified. The full reasoning is here: [custom software or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: three mistakes', body: [
        `Abandoned veterinary software projects look alike.`,
      ], list: [
        `**Reminders nobody set up.** The software can send reminders, but no date was set, or no owner gave their agreement. The remedy: set the date of what comes next at every visit, and ask for the owner’s agreement on their first visit.`,
        `**Stock counted once a year.** Products leave without being noted in the visit, and the software’s figure no longer means anything. The remedy: take the product out in the visit, when it is given, and count a few products each week.`,
        `**Farm visits typed days later.** The notebook in the car comes back, the dates are wrong, and the farmer’s invoice is incomplete. The remedy: an app that works with no network, and the sheet signed on the spot.`,
      ], after: [
        `None of these mistakes comes from the vet’s work. They come from a tool designed for the office, and not for the consultation and the road.`,
      ] },
      { heading: 'The best veterinary software and the best companies to develop yours: how to judge', body: [
        `What is the best veterinary software, the best veterinary clinic software, and the best company to develop veterinary software in Algeria? We rank nobody here, and we name no product: the answer depends on your animals, your sites, your rounds and the people who will write. Start from pages that give their criteria, their sources and their date of checking.`,
      ], list: [
        `[Medical, dental and clinic software](${L.listMed})`,
        `[Stock and point-of-sale software](${L.listStock})`,
        `[Invoicing software](${L.listFact})`,
        `[SMS API and business SMS (OTP, bulk)](${L.listSms})`,
        `[Custom software development (described projects)](${L.listSur})`,
        `[Mobile app development companies](${L.listMob})`,
      ], after: [
        `None of these pages is a list of veterinary software: they help place neighbouring business software, SMS providers for reminders, and the companies that build software and apps. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the app work with no network?** Put the phone in airplane mode, and note a farm visit.`,
        `**How many screens to write a visit and take a product out of stock?** Do it yourself, at the desk.`,
        `**Who sets a reminder’s date, and the text of the message?** Ask to set a reminder, and to see it go out.`,
        `**What happens with two batches of the same product?** Ask which one goes out, and where the expiry alert appears.`,
        `**Is it in Arabic and in French, down to the messages and documents?** Ask to see both.`,
        `**How is a farmer’s account kept?** Ask for the statement after several visits and a partial payment.`,
        `**What does the assistant see, and what does the log say?** Ask to see their screens, and a correction.`,
        `**What happens with several sites?** One record per animal, one stock and one till per site.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your veterinary software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The screens, the roles, the hosting, the takeover of the paper cards and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If off-the-shelf veterinary software already covers your need, start with it.`,
        `For the detail: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: your practice and your sites, the tools already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is veterinary software?', a: `It is a system that keeps, for each animal, a record linked to its owner, and keeps each visit: the reason, what was observed, done and given, and by whom. From the visit, it draws the rest: reminders on the dates the vet sets, the stock of products by batch, the invoice and the owner’s account. It is used at the desk of the practice or clinic, and on a phone during home and farm visits, even with no network.` },
        { q: 'How is it different from paper cards or a spreadsheet?', a: `Cards suit a small practice run by one person. They get hard when several people write, when an owner calls to ask for the next date, when you need to know which reminders to send this month, or when stock and farm accounts are kept separately. In software, the visit is written once, and the record, the stock, the invoice and the reminder follow.` },
        { q: 'Online veterinary software, or installed at the practice?', a: `Online software opens in a browser, from the practice, a second site or a phone, and its data is on a server. Installed software runs on a computer at the practice. The choice depends on your practice’s network, the number of sites, visits outside the practice and how the data is backed up. Either way, ask what happens when the connection drops in the middle of the day, and where your data is.` },
        { q: 'Does the software suit a veterinary clinic with several vets?', a: `Yes, if it is built for that: one account per person, permissions per role, a log of who wrote or corrected what, a diary per vet and per room, and, for several sites, one record per animal with a stock and a till per site. Check it on your own cases, not on a demo.` },
        { q: 'How do vaccine and follow-up reminders work?', a: `The vet sets the date at each visit, or the rule that works it out; the software suggests no date of its own. At the moment the practice chose, a message written by the practice goes to the owner, by SMS or by message, if they gave their agreement. Each reminder then has a status (answered, no answer, declined), and the practice sees those with no follow-up.` },
        { q: 'Can owners book appointments online?', a: `Yes, if the practice wants it. It chooses what opens: some appointment types, some vets, some days. Slots come from the real diary, two people cannot take the same one, and the owner receives a confirmation. The rest is booked by phone, as before.` },
        { q: 'Do farm visits work with no network?', a: `Yes, if the app is built for that. The round and the animals’ records are loaded in the morning; each visit is saved on the phone, the farmer signs the sheet on screen, and everything goes to the server when the network comes back, with no duplicates. The car stock and the farmer’s account are updated at that moment.` },
        { q: 'Does the software suit an equine vet?', a: `Yes, if its records follow your work: each horse has its record, with its identification when it has one; its owner and the stable where it lives can be two separate records; visits are written on the spot, on the phone, as on a farm; and reminders go to the owner, or to the stable manager if they agreed.` },
        { q: 'Does the software give veterinary advice or doses?', a: `No. It suggests no diagnosis, no treatment, no product, no dose, no schedule and no waiting time. It records what the vet decides, places the reminders the vet sets, and takes out of stock what was given. Veterinary and regulatory questions are outside this page.` },
        { q: 'Off-the-shelf or custom software: how to choose?', a: `Ask a few questions: how many people write and on how many sites, do you make farm visits with no network, is the tool in Arabic and in French, can reminders be set the way you want, does the stock follow batches and expiry dates, are farm accounts covered, can you get your data out. If your answers stay simple, take off-the-shelf software. If your rounds, accounts, sites or rules fit no tool, custom software is justified.` },
        { q: 'Who can develop veterinary software in Algeria, and how much does it cost?', a: `Software written for your practice, your clinic or your group of practices is asked of a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a mobile app, a web platform or custom software. This page gives no price: it depends on what is built, on the tools to connect and on the upkeep, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'One animal, one record, and each visit written once, on the day it happens.' },
      { after: 3, text: 'Written once, during the visit: the record, the stock, the invoice and the reminder follow.' },
    ],
    cta: { eyebrow: 'Your veterinary software', title: 'Let’s talk about what your practice must be able to write, and find again', body: 'Send three lines: your practice and your sites, the tools already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.troupeau, kind: 'Livestock', name: 'Herd management software: identification, breeding, milk, health' },
      { href: L.cabinet, kind: 'Medical practice', name: 'Medical practice management software: diary, patient file, prescriptions' },
      { href: L.hopital, kind: 'Hospital and clinic', name: 'Hospital and clinic software: patient file, admissions, billing of stays' },
      { href: L.opticien, kind: 'Optician', name: 'Optician’s software: prescriptions, frames, lenses, reminders' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, synchronisation, conflicts' },
      { href: L.lots, kind: 'Batches', name: 'Batch traceability: receipt, exit by date, recall' },
      { href: L.creneau, kind: 'Booking', name: 'Online booking: never the same slot twice' },
      { href: L.notifications, kind: 'Notifications', name: 'Notifying customers: SMS, push or WhatsApp, which channel for which message' },
      { href: L.roles, kind: 'Roles', name: 'Roles, permissions and audit log: who sees what, who changes what' },
      { href: L.reprise, kind: 'Data takeover', name: 'Moving your Excel data into a new application' },
      { href: L.choisir, kind: 'Choosing', name: 'Custom software or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },
  ar: {
    kind: `البرنامج البيطري · العيادة البيطرية · زيارات المزارع · الجزائر · ${I(2027)}`, title: 'البرنامج البيطري في الجزائر (2027): للعيادة البيطرية، ملف الحيوان، تذكيرات التلقيح، المخزون وزيارات المزارع، وكيف يُبنى',
    dek: `البرنامج البيطري في الجزائر (${I('logiciel vétérinaire')}): ما يفعله البرنامج البيطري، وكيف يُبنى. بطاقة المالك وبطاقة الحيوان؛ الزيارة تُكتب مرة واحدة؛ الأجندة والحجز عبر الإنترنت؛ التذكيرات في التواريخ التي يحدّدها البيطري، بموافقة المالك؛ المخزون حسب الدفعة وتاريخ انتهاء الصلاحية، ينقص مع الزيارة؛ الفواتير وحسابات المربّين وإقفال اليوم؛ زيارات المزارع على هاتف دون شبكة؛ الوثائق المنتَجة بنماذج العيادة؛ عدة بيطريين وعدة مواقع؛ فضاء المالك؛ لوحة القيادة؛ الذكاء الاصطناعي؛ الانتقال من البطاقات الورقية إلى البرنامج؛ برنامج جاهز أم برنامج على المقاس، والشركات التي تُستشار.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['البرنامج البيطري', 'برنامج بيطري عبر الإنترنت', 'برنامج العيادة البيطرية', 'برنامج تسيير العيادة البيطرية', 'تطبيق بيطري', 'تطبيق مواعيد بيطرية', 'برنامج بيطري للخيول', 'برنامج الطبيب البيطري'],
    intro: [
      `**البرنامج البيطري هو الأداة التي تمسك، لكل حيوان، ملفه وتاريخ زياراته، وتستخرج منهما الباقي: التذكيرات في التواريخ التي يحدّدها البيطري، ومخزون المنتجات، والفواتير، وما يدين به كل مالك.** يُستعمل عند مكتب العيادة البيطرية، وعلى الهاتف أثناء الزيارات إلى المنازل والمزارع، حتى دون شبكة.`,
      `هذه الصفحة موجّهة إلى البيطري الذي يسيّر عيادة في الجزائر: حيوانات أليفة في المدينة، أو زبائن في الريف يزورهم في مزارعهم، أو الاثنان معاً؛ موقع واحد أو عدة مواقع؛ وحده، أو مع مساعدين وبيطريين آخرين. ربما بحثتم عن ${I('« logiciel vétérinaire »')} أو ${I('« logiciel vétérinaire en ligne »')} أو ${I('« logiciel clinique vétérinaire »')} أو ${I('« logiciel gestion cabinet vétérinaire »')} أو ${I('« application vétérinaire »')} أو ${I('« application vétérinaire rdv »')}. تقول الصفحة ما يفعله البرنامج، وكيف يُبنى، وأين يكفي برنامج جاهز، وكيف تقرّرون.`,
      `**لا تعطي هذه الصفحة أي نصيحة بيطرية: لا علاج، ولا منتَج، ولا جرعة، ولا رزنامة تلقيح، ولا مهلة، ولا مدة عادية. البيطري يحدّد كل تاريخ وكل قاعدة؛ والبرنامج يسجّلها ويطبّقها. ولا تقول ما يطلبه القانون أو أي سلطة في الوصفة، أو السجلّ، أو ترقيم الحيوانات، أو الشهادة: البرنامج يُضبط بقواعد العيادة ونماذجها، والأسئلة التنظيمية خارج إطار هذه الصفحة. ولا تعطي أي سعر. وكل أرقام الأمثلة والرسوم أمثلة مركّبة.**`,
    ],
    sections: [
      { heading: 'البطاقة في الدرج، وذاكرة البيطري، والدفتر في السيارة: سبعة مشاهد', body: [
        `هذه سبع حالات مركَّبة للمثال. كل ما فيها مخترَع. ومع ذلك سيتعرّف كثير من البيطريين على عيادتهم فيها.`,
      ], list: [
        `**البطاقة في الدرج.** تاريخ كل حيوان على بطاقة ورقية مرتّبة في درج، أو في ذاكرة البيطري. ويوم توضع البطاقة في غير مكانها، يضيع التاريخ.`,
        `**«متى تلقيحه القادم؟»** المالك يتصل. ولا أحد يستطيع الإجابة دون البحث عن البطاقة، وهو ينتظر على الهاتف.`,
        `**التذكيرات التي لا تُرسَل أبداً.** لا أحد لديه الوقت لإعادة قراءة البطاقات وإخبار المالكين. فتعود الحيوانات متأخرة، أو لا تعود.`,
        `**الرفّ بلا عدّ.** المنتجات تؤخذ من الرفّ استشارة بعد استشارة. ولا أحد يعرف ما بقي، ولا ما تنتهي صلاحيته الشهر القادم.`,
        `**الدفتر في السيارة.** البيطري الريفي يسجّل زيارات المزارع في دفتر موضوع على المقعد المجاور. والفواتير تُكتب في نهاية الأسبوع، من الذاكرة.`,
        `**حساب المربّي.** بعد ست زيارات، يصبح ما يدين به المربّي تقديراً. وهو نفسه لم يعد يعرف ما دفعه.`,
        `**«من فحص هذا الكلب؟»** مع مساعدة أو بيطري ثانٍ، لا أحد يعرف من فحص أي حيوان، ولا ما أُعطي له.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه إهمال. العيادة البيطرية تعالج أولاً؛ والكتابة تأتي بعد ذلك، وتُنجَز غالباً وقوفاً، بين حيوانين، أو في فناء مزرعة. والبطاقات تكفي ما دامت العيادة صغيرة ويكتب فيها شخص واحد. وبعد ذلك، يلزم مكان يكون فيه لكل حيوان ملفه، وتُكتب فيه كل زيارة مرة واحدة، في يوم وقوعها. وهذه الصفحة تصف هذا المكان.`,
      ] },
      { heading: 'الجواب المختصر: ما يفعله البرنامج البيطري، في العيادة وعلى الطريق', body: [
        `للبرنامج البيطري نصفان. شاشة العيادة تُستعمل عند المكتب وفي قاعة الفحص: الأجندة، والملفات، والمخزون، والفواتير. والتطبيق الجوال يُستعمل على الطريق: في بيت المالك، وفي الإسطبل، وفي فناء المزرعة، حتى دون شبكة.`,
      ], list: [
        `**ملف لكل حيوان، مربوط بمالكه.** النوع، والسلالة، والجنس، وتاريخ الميلاد، ورقم الترقيم حين يكون له رقم، والصور؛ وعدة حيوانات لكل مالك، وقطعان للمزارع.`,
        `**الزيارة في المركز.** السبب، وما لوحظ، وما أُنجز، وما أُعطي وبأي كمية، ومن قام بذلك: يُكتب مرة واحدة.`,
        `**الأجندة والتذكيرات.** المواعيد، والزيارات، والتذكيرات في التواريخ التي يحدّدها البيطري.`,
        `**المخزون حسب الدفعة وتاريخ انتهاء الصلاحية،** ينقص حين تسجّل زيارة منتَجاً.`,
        `**الفواتير والحسابات،** تُدفع عند المكتب أو تُسجَّل في حساب مربٍّ.`,
        `**فضاء المالك ولوحة قيادة العيادة.**`,
      ], after: [
        `**من يستطيع إنجاز ذلك في الجزائر؟** برنامج بيطري جاهز يناسب حين تشبه طريقة عملكم ما يتوقّعه. والبرنامج المكتوب لعيادتكم أو لمجموعة عياداتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تُستشار لتطبيق جوال أو منصة ويب أو برنامج على المقاس؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر للشركات والبرامج، دون ترتيب.`,
        `سواء بحثتم عن ${I('« logiciel clinique vétérinaire »')} أو ${I('« logiciel gestion cabinet vétérinaire »')} أو ${I('« application vétérinaire »')} أو ${I('« logiciel vétérinaire équin »')}، فما يلي يفصّل كل نقطة. ويبدأ بالبطاقتين اللتين يقوم عليهما كل الباقي: بطاقة المالك وبطاقة الحيوان.`,
      ] },
      { heading: 'المالك والحيوان: بطاقتان مربوطتان، وعدة حيوانات، وقطيع', body: [
        `كل شيء ينطلق من بطاقتين مربوطتين. للمالك بطاقته: اسمه، وأرقام هاتفه، وعنوانه، وموافقته على استلام التذكيرات. ولكل حيوان بطاقته، مربوطة بمالكه.`,
        `**غيّروا عدد الحيوانات المتابَعة: يمتلئ جدار البطاقات، وكل بطاقة لها تذكير مستحق هذا الشهر تحمل علامة، ويقول الرسم ما يمسكه درج البطاقات الورقية بعدُ عند هذا الحجم.**`,
      ], visual: 'fiches', after: [
        `في هذا المثال المركّب، في كل كتلة من ${I(40)} حيواناً: تذكيران (${I(2)}) تمّ الرد عليهما، وتذكير واحد (${I(1)}) أُرسل دون رد حتى الآن، وتذكير واحد (${I(1)}) نُسي. وهذا التوزيع مخترَع للرسم، مثل حدّ ${I(80)} حيواناً الذي لا يعود الدرج يكفي بعده: ليست قياسات، ولا قيماً عادية، ولا أهدافاً. ومع ${I(120)} حيواناً، دائماً في هذا المثال المركّب، يصير عدد التذكيرات المستحقة ${I(12)}، منها ${I(6)} تمّ الرد عليها، و${I(3)} أُرسلت، و${I(3)} نُسيت.`,
        `ما يُظهره الرسم ليس هذا التوزيع. بل إنه مع ملف لكل حيوان، يُقرأ سؤال «من يجب أن يعود هذا الشهر، ومن أُخبر؟» على شاشة واحدة، مهما كان حجم الملف. وهذا ما تحمله البطاقتان.`,
      ], ordered: [
        `**المالك.** اسمه، وأرقام هاتفه، وعنوانه، واللغة التي يريد بها رسائله، وموافقته على التذكيرات، مع تاريخ إعطائها.`,
        `**الحيوان.** النوع، والسلالة، والجنس، وتاريخ الميلاد (أو «غير معروف»، بدل تاريخ مخترَع)، واللون أو العلامات المميزة، ورقم الترقيم حين يكون له رقم.`,
        `**الصور.** صورة للحيوان للتعرّف عليه عند المكتب، والصور المرفقة بالزيارات.`,
        `**عدة حيوانات لكل مالك.** عائلة لها قطّان وكلب لها بطاقة مالك واحدة وثلاثة ملفات.`,
        `**القطيع، للمزارع.** المربّي هو المالك؛ وحيواناته مجمَّعة حسب القطيع أو المجموعة، مع أرقامها حين يكون لها أرقام. والزيارة قد تخصّ حيواناً واحداً، أو مجموعة كاملة.`,
        `**الحصان، للبيطري المختص في الخيول.** للحصان ملفه؛ ومالكه والإسطبل الذي يعيش فيه قد يكونان بطاقتين مختلفتين.`,
        `**الحالة.** الملف لا يُمحى أبداً: يُغلق، مع تاريخ وسبب تكتبهما العيادة.`,
      ] },
      { heading: 'الزيارة في المركز: تُكتب مرة واحدة، أثناء وقوعها', body: [
        `الزيارة هي محور البرنامج. ما يجري أثناء الفحص يُكتب فيها مرة واحدة، من الشخص الذي قام به، لحظة وقوعه. وباقي البرنامج يقرأ الزيارة، بدل أن يطلب إعادة كتابتها.`,
        `**صِلوا الأماكن الستة التي تملؤها الزيارة أو اقطعوها: كل خيط موصول إدخال أقل؛ وكل خيط مقطوع يقول أين تُعاد كتابة المعلومة لاحقاً.**`,
      ], visual: 'circuit', after: [
        `في بداية الرسم، ثلاثة أماكن موصولة (بطاقة الحيوان، والمخزون، والتذكير) وثلاثة مقطوعة (الفاتورة، وفضاء المالك، ولوحة القيادة). والأماكن الستة اختيرت للرسم. وما يُظهره: الخيط المقطوع ليس شيئاً نسيه البرنامج، بل إدخال إضافي سيقوم به أحد لاحقاً، غالباً في المساء أو في نهاية الأسبوع.`,
        `وهذا ما تحمله الزيارة.`,
      ], ordered: [
        `**السبب.** لماذا جاء الحيوان، في كلمات قليلة.`,
        `**ما لوحظ.** ملاحظات البيطري، بكلماته هو، مع القياسات التي يريد الاحتفاظ بها.`,
        `**ما أُنجز.** الأعمال، كما تسمّيها العيادة في قائمتها.`,
        `**ما أُعطي، وكم.** المنتَج يُختار من مخزون العيادة، مع الكمية؛ وتُحفظ الدفعة.`,
        `**من قام بذلك.** البيطري، أو المساعدة، والساعة.`,
        `**الوثائق والصور.** صورة، أو صورة أشعة، أو نتيجة واردة من مخبر، مرفقة بالزيارة. والصورة الملتقطة في التطبيق تحتفظ بتاريخها وبالحيوان الذي تخصّه: [صور يُعتمد عليها في تطبيق](${L.photos}).`,
        `**ما يلي.** تذكير، أو فحص، أو موعد قادم: في التاريخ الذي يحدّده البيطري.`,
      ] },
      { heading: 'الأجندة: مواعيد، ودون موعد، وزيارات منزلية، وجولات، ومواعيد الجراحة', body: [
        `أجندة العيادة البيطرية تخلط أشياء ليس لها الشكل نفسه. ويجب أن تعرضها على شاشة واحدة، لكل بيطري ولكل قاعة.`,
      ], list: [
        `**المواعيد.** في ساعة محدّدة، مع الحيوان والسبب مختارَين مسبقاً؛ ومدتها هي التي تعطيها العيادة لكل نوع من المواعيد.`,
        `**الحيوانات التي تأتي دون موعد.** تدخل في طابور اليوم، حسب ترتيب الوصول، وتُظهر الأجندة مدة الانتظار.`,
        `**الزيارات المنزلية.** مع العنوان، ووقت الطريق الذي يقدّره البيطري.`,
        `**جولات المزارع.** عدة مزارع في نصف اليوم نفسه، بالترتيب الذي يختاره البيطري؛ وتذهب الجولة إلى هاتفه.`,
        `**مواعيد الجراحة.** قاعة وبيطري محجوزان معاً، للمدة التي تحدّدها العيادة.`,
        `**الحالات المستعجلة.** الحيوان الذي يصل دون إنذار يوضَع في اليوم، وتُظهر الأجندة ما تأخّر بسببه.`,
        `**شاشة للمساعدة.** من وصل، ومن ينتظر، ومن هو في الفحص، ومن هو مستعد للدفع.`,
      ], after: [
        `المبدأ لا يتغيّر من نوع إلى آخر: كل مدخل في الأجندة يصير زيارة في يوم وقوعه، مع ملف الحيوان مفتوحاً مسبقاً.`,
      ] },
      { heading: 'الحجز عبر الإنترنت، حيث تريده العيادة', body: [
        `بعض العيادات تريد أن يحجز المالك وحده، على موقع أو تطبيق. وأخرى تفضّل الإبقاء على الهاتف. ويجب أن يسمح البرنامج بالأمرين، وأن يترك للعيادة أن تقرّر ما يُفتح.`,
      ], list: [
        `**العيادة تختار ما يُحجز عبر الإنترنت.** بعض أنواع المواعيد، وبعض البيطريين، وبعض الأيام؛ والباقي يُحجز بالهاتف.`,
        `**مواعيد محسوبة من الأجندة الحقيقية.** ما يراه المالك هو ما هو شاغر فعلاً، لا جدول منفصل.`,
        `**الموعد نفسه لا يُحجز مرتين أبداً.** حين ينقر شخصان في اللحظة نفسها، يمرّ حجز واحد فقط؛ ويرى الآخر الموعد التالي.`,
        `**الحيوان والسبب، منذ الحجز.** يختار المالك أحد حيواناته، أو يضيف حيواناً جديداً تتحقّق منه العيادة عند المكتب.`,
        `**تأكيد، ثم رسالة في اليوم السابق،** إن وافق المالك.`,
        `**الإلغاء أو التأجيل عبر الإنترنت،** حتى اللحظة التي اختارتها العيادة.`,
      ], after: [
        `آلية الحجز دون حجز مزدوج لها صفحتها: [الموعد نفسه حُجز مرتين، وما يُبنى لتفاديه](${L.creneau}).`,
      ] },
      { heading: 'التذكيرات: يحدّدها البيطري، وتُرسَل بموافقة المالك', body: [
        `التذكير هو في الغالب أكثر ما ينقص عيادة تعمل على الورق. البرنامج لا يقرّر أي تذكير: يضعها في التواريخ التي يحدّدها البيطري، ويرسلها.`,
      ], list: [
        `**البيطري يحدّد التاريخ.** التلقيح القادم، أو فحص، أو متابعة: يختار التاريخ، أو القاعدة التي تحسبه. والبرنامج لا يقترح شيئاً من عنده.`,
        `**الرسالة رسالة العيادة.** نص تكتبه العيادة مرة واحدة، بالعربية أو بالفرنسية، مع اسم الحيوان والتاريخ.`,
        `**عبر ${I('SMS')} أو عبر رسالة،** حسب ما قبله المالك، وفقط إن قبله.`,
        `**في اللحظة التي تختارها العيادة.** قبل أيام قليلة، أو في اليوم نفسه: هذا ضبط من ضبط العيادة.`,
        `**الرد متابَع.** المالك أخذ موعداً، أو لم يردّ، أو رفض: لكل تذكير حالته، وترى العيادة التذكيرات التي بقيت دون متابعة.`,
        `**لا تكرار.** التذكير المرسَل لا يُرسَل من جديد، والموعد المأخوذ يوقفه.`,
        `**للمزرعة،** قد يخصّ التذكير مجموعة حيوانات، ويذهب إلى المربّي.`,
      ], after: [
        `الاختيار بين ${I('SMS')} والإشعار والرسالة، ولماذا لا تصل الرسالة، مشروح هنا: [الإشعارات، أي قناة لأي رسالة](${L.notifications}). ومحلات النظارات تستعمل الآلية نفسها للتواصل مع زبائنها من جديد: [برنامج محل النظارات](${L.opticien}).`,
      ] },
      { heading: 'المنتجات والأدوية في المخزون: حسب الدفعة وتاريخ انتهاء الصلاحية، تُخرجها الزيارة', body: [
        `في العيادة، تخرج المنتجات من الرفّ استشارة بعد استشارة. والبرنامج يمسك المخزون حسب المنتَج والدفعة وتاريخ انتهاء الصلاحية، والزيارة هي التي تُنقصه.`,
      ], list: [
        `**عند الاستلام،** يدخل كل منتَج بدفعته، وتاريخ انتهاء صلاحيته، وكميته، والمكان الذي يُحفظ فيه: صيدلية العيادة، أو قاعة، أو سيارة.`,
        `**عند الزيارة،** يُختار المنتَج المعطى من المخزون؛ فتخرج الكمية، وتُسجَّل الدفعة في الزيارة.`,
        `**الدفعة التي تنتهي صلاحيتها أولاً تُقترح أولاً.** ويمكن للشخص الذي يقدّم المنتَج أن يختار غيرها، ويحتفظ البرنامج باختياره.`,
        `**تنبيه قبل انتهاء الصلاحية،** في اللحظة التي اختارتها العيادة.`,
        `**قائمة طلبيات.** المنتجات التي نزلت تحت الحدّ الذي حدّدته العيادة، مع الكمية التي تطلبها عادة.`,
        `**السيارة كمخزن صغير.** ما يدخل السيارة صباحاً، وما يخرج منها أثناء الجولة، وما يعود مساءً.`,
        `**الجرد الدوري.** بعض المنتجات تُعدّ كل أسبوع، بدل عدّ الرفّ كله مرة في السنة؛ والفرق يُفسَّر، ولا يُصحَّح في صمت.`,
      ], after: [
        `البرنامج لا يقترح منتَجاً، ولا كمية، ولا جرعة: يسجّل ما أعطاه البيطري. والتتبّع حسب الدفعة مفصَّل هنا: [الدفعة التي تنتهي أولاً في آخر المستودع](${L.lots}).`,
      ] },
      { heading: 'الفواتير والمدفوعات: عند المكتب، وفي حساب المربّي، وكشف لكل مالك، وإقفال اليوم', body: [
        `الفاتورة لا ينبغي أن تُكتب في نهاية الأسبوع. تُنجَز انطلاقاً من الزيارة، مع الأعمال والمنتجات المسجَّلة مسبقاً.`,
      ], list: [
        `**الدفع عند المكتب.** الفاتورة جاهزة حين يخرج المالك من القاعة؛ ويُسجَّل الدفع بالطرق التي تقبلها العيادة.`,
        `**في الحساب، للمزرعة.** كل زيارة تُضاف إلى حساب المربّي؛ يدفع حين يستطيع، وكل دفعة تُنسب إلى الزيارات التي تغطّيها.`,
        `**كشف لكل مالك.** زيارة بزيارة: ما أُنجز، وما دُفع، وما بقي، في التاريخ الذي تختاره العيادة.`,
        `**تعريفة العيادة.** قائمة الأعمال والمنتجات، بالأسعار التي تحدّدها العيادة؛ والبرنامج لا يقترح أي سعر.`,
        `**إقفال اليوم.** ما فُوتر وما حُصّل، حسب طريقة الدفع وحسب الشخص، مقارَناً بما في الصندوق.`,
        `**التصحيح لا يُمحى.** الفاتورة الملغاة تبقى ظاهرة، مع السبب واسم من ألغاها.`,
      ], after: [
        `القواعد الجبائية والمحاسبية خارج إطار هذه الصفحة: البرنامج يُضبط بالقواعد التي تطبّقها العيادة ومحاسبها.`,
      ] },
      { heading: 'زيارات المزارع على هاتف دون شبكة', body: [
        `البيطري الريفي يعمل في فناء مزرعة، أو إسطبل، أو حظيرة خيول، دون شبكة في الغالب. والتطبيق الذي ينتظر الشبكة ليحفظ ينتهي في درج السيارة، ويعود الدفتر.`,
        `**اختاروا زيارة: في العيادة، أو في المنزل، أو في المزرعة. ويُظهر الرسم أين تُكتب الملاحظة، وما يخرج من المخزون، ومتى تظهر الفاتورة والتذكير.**`,
      ], visual: 'visite', after: [
        `هذه الزيارات الثلاث أمثلة مركّبة، مثل المزارع الثلاث في الجولة. وما يُظهره الرسم: الملف نفسه، والمخزون نفسه، والفاتورة نفسها تخدم في العيادة، وفي بيت المالك، وفي المزرعة؛ ولا يتغيّر إلا مكان الكتابة ولحظة إرسال الأشياء.`,
        `تفاصيل هذه الآلية لها صفحتها: [التطبيق دون اتصال، قاعدة محلية، طابور وتعارضات](${L.horsligne}). وبرنامج المربّي نفسه، لمتابعة قطيعه يوماً بيوم، موضوع آخر: [برنامج تسيير القطيع](${L.troupeau}). وهكذا يمسك تطبيق البيطري الجولة.`,
      ], ordered: [
        `**جولة اليوم.** المزارع التي ستُزار، بالترتيب المختار، مع عنوان المربّي وهاتفه؛ وتُحمَّل على الهاتف صباحاً.`,
        `**حيوانات المزرعة، موجودة مسبقاً في الهاتف.** ملفات الحيوانات والمجموعات لكل مزرعة في الجولة، للعمل دون شبكة.`,
        `**لكل حيوان أو لكل مجموعة.** ما أُنجز وما أُعطي يُسجَّل لحيوان واحد، أو لمجموعة كاملة في إدخال واحد.`,
        `**ورقة الزيارة موقَّعة على الشاشة.** يوقّع المربّي على الهاتف؛ وتحمل الورقة التاريخ والساعة وما أُنجز.`,
        `**كل شيء يُرسَل لاحقاً، دون تكرار.** حين تعود الشبكة، تذهب الزيارات إلى الخادم، بالترتيب؛ والانقطاع أثناء الإرسال لا يُنشئ زيارتين.`,
        `**مخزون السيارة ينقص في المكان،** والفاتورة تُسجَّل في حساب المربّي.`,
        `**حظيرة الخيول تُعامَل بالطريقة نفسها.** للبيطري المختص في الخيول، لكل حصان ملفه، والزيارة تُكتب في المكان.`,
      ] },
      { heading: 'الوثائق التي تسلّمها العيادة، منتَجة من الزيارة', body: [
        `العيادة تسلّم وثائق: تقرير زيارة، ووصفة، وإفادة، وفاتورة، وكشف. والبرنامج ينتجها من الزيارة، دون إعادة كتابتها.`,
      ], list: [
        `**نماذج العيادة.** الترويسة، والتنسيق، والعبارات: تكتبها العيادة مرة واحدة، ويملؤها البرنامج.`,
        `**تُملأ من الزيارة.** المالك، والحيوان، والتاريخ، وما أُنجز وما أُعطي تأتي من الزيارة؛ والبيطري يراجع ويُكمل.`,
        `**بالعربية أو بالفرنسية،** حسب النموذج المختار.`,
        `**موقَّعة ومرقَّمة من العيادة،** حسب قواعدها هي.`,
        `**مطبوعة أو مرسَلة،** ومحفوظة دائماً في ملف الحيوان، حيث يُعثر عليها.`,
      ], after: [
        `ما يجب أن تتضمّنه كل وثيقة شأن البيطري والقواعد التي تنطبق عليه؛ وهذه الأسئلة خارج إطار هذه الصفحة. والبرنامج يُضبط بالنماذج التي تقدّمها العيادة. والعيادة الطبية للأشخاص تتبع المنطق نفسه، بوثائقها الخاصة: [برنامج تسيير العيادة الطبية](${L.cabinet}).`,
      ] },
      { heading: 'عدة بيطريين، ومساعدون، وعدة مواقع: من يرى ماذا، ومن فعل ماذا', body: [
        `حين تكون هناك مساعدة، أو بيطري ثانٍ، أو موقع ثانٍ، لا يعود السؤال «ماذا فُعل؟» فقط، بل أيضاً «من فعله؟».`,
      ], list: [
        `**لكل شخص حسابه.** حتى على حاسوب مشترك، يدخل كل واحد برمزه.`,
        `**البيطري** يرى الملفات، ويكتب الزيارات، ويحدّد التذكيرات.`,
        `**المساعدة** تمسك الأجندة، وتستقبل، وتحصّل، وتستلم المنتجات؛ وترى ما تفتحه لها العيادة.`,
        `**مسؤول العيادة** يرى كل شيء، في كل المواقع، ويضبط الصلاحيات.`,
        `**سجلّ.** من كتب، أو صحّح، أو حذف ماذا، ومتى. والتصحيح لا يُخفي القيمة السابقة.`,
        `**عدة مواقع.** ملف واحد لكل حيوان، ظاهر من كل موقع؛ ومخزون وصندوق لكل موقع؛ وأجندة لكل موقع، ونظرة إلى المجموع.`,
        `**عيادة تُبقي الحيوانات عندها.** الحيوانات الحاضرة، ومكانها، ومن يعتني بها، وما أُنجز في كل مرور.`,
      ], after: [
        `هذه المواضيع لها صفحتها: [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}). ولمؤسسات علاج الأشخاص، المنطق نفسه للمصالح والإقامات مشروح هنا: [برنامج المستشفى والمصحّة](${L.hopital}).`,
      ] },
      { heading: 'فضاء المالك: حيواناتي، والتواريخ القادمة، والوثائق', body: [
        `المالك لا يحتاج برنامج العيادة. يحتاج أشياء قليلة، على هاتفه، دون أن يتصل.`,
      ], list: [
        `**حيواناتي.** بطاقاتها، مع ما تختار العيادة إظهاره.`,
        `**التواريخ القادمة.** الموعد القادم والتذكيرات التي حدّدها البيطري.`,
        `**الوثائق.** التقارير والفواتير والكشوف التي شاركتها العيادة.`,
        `**أخذ موعد أو تأجيله،** إن فتحت العيادة ذلك.`,
        `**للمربّي، حسابه.** الزيارات، وما دُفع، وما بقي.`,
        `**دخول بسيط،** برمز يصل إلى هاتفه؛ وكل واحد لا يرى إلا حيواناته.`,
      ], after: [
        `بناء فضاء الزبون له صفحته: [كيف يُنشأ فضاء للزبون](${L.espace}).`,
      ] },
      { heading: 'لوحة قيادة العيادة: تعريف واحد لكل رقم', body: [
        `البيطري الذي يسيّر العيادة يريد أن يعرف، بنظرة واحدة، كيف يسير الأسبوع. لكل رقم تعريف واحد، مكتوب بجانبه، ويُفتح على قائمة.`,
      ], list: [
        `**الزيارات في اليوم،** في العيادة، وفي المنازل، وفي المزارع، لكل بيطري.`,
        `**التذكيرات المرسَلة، وتلك التي جاء عليها رد،** وتلك التي بقيت دون متابعة، حيواناً حيواناً.`,
        `**المخزون الذي تقترب نهاية صلاحيته،** في الأجل الذي اختارته العيادة.`,
        `**المبالغ المستحقة،** لكل مالك ولكل مزرعة، مع تاريخ أقدم زيارة غير مدفوعة.`,
        `**الحيوانات التي لم تعد** بعد تذكير، حسب قاعدة العيادة.`,
        `**تعريف واحد لكل رقم.** هل «الزيارة» هي كل حيوان فُحص، أم كل مرور؟ تختار العيادة مرة واحدة، ويكتبه البرنامج بجانب الرقم.`,
      ], after: [
        `بناء لوحة قيادة موثوقة له صفحته: [لوحة القيادة في الزمن الحقيقي، تعريف لكل رقم](${L.tableau}).`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يقرّر', body: [
        `الذكاء الاصطناعي يمكن أن يوفّر الوقت لمن يكتب. ولا يقرّر مكان البيطري.`,
      ], list: [
        `**إملاء ملاحظة الزيارة.** البيطري يتكلّم؛ والذكاء الاصطناعي يُعدّ الملاحظة في خانات الزيارة؛ والبيطري يراجعها ويصحّحها ويؤكّدها. ولا شيء يُحفظ دون هذا التأكيد.`,
        `**تلخيص تاريخ طويل.** قبل الفحص، أسطر قليلة عن الزيارات السابقة لحيوان، مع رابط إلى كل واحدة.`,
        `**إعداد رسالة إلى المالك.** مسودة واضحة، بالعربية أو بالفرنسية، تراجعها العيادة قبل إرسالها.`,
        `**سؤال بلغة عادية.** «أي الحيوانات لها تذكير دون رد هذا الشهر؟» يصير قائمة يمكن التحقّق منها.`,
        `**ما لا يفعله.** لا يضع تشخيصاً، ولا يختار علاجاً ولا منتَجاً ولا جرعة، ولا يحدّد أي تاريخ. البيطري هو الذي يقرّر.`,
        `**البيانات تبقى لكم.** للبيانات الحساسة، يمكن نشر نموذج لغوي بشكل خاص، على خوادمكم أو في أوروبا.`,
      ], after: [
        `من أين تبدأ المؤسسة مع الذكاء الاصطناعي، وما الذي ينجح: [وكيل الذكاء الاصطناعي في المؤسسة](${L.agent}).`,
      ] },
      { heading: 'الانطلاق من البطاقات الورقية ومن ملف قديم', body: [
        `الانتقال من البطاقات الورقية إلى البرنامج لا يعني نسخ سنوات من الأدراج. بل يُحضَّر، في خطوات قليلة.`,
      ], ordered: [
        `**التذكيرات القادمة أولاً.** التواريخ الموعود بها المالكون تُدخَل أولاً: فهي التي تُعيد الحيوانات.`,
        `**الحيوانات التي تعود.** كل حيوان يحصل على ملفه في أول مرة يعود فيها؛ وبطاقته الورقية تُمسح ضوئياً وتُرفق، دون نسخ.`,
        `**الملف القديم.** إن كان المالكون والحيوانات في جدول ${I('Excel')} أو في برنامج قديم، فإنهم يُستعادون: الأسماء، والهواتف، والحيوانات، والتواريخ. والتكرارات تُعالَج قبل التحويل.`,
        `**المخزون يُعدّ مرة واحدة،** حسب الدفعة وتاريخ انتهاء الصلاحية، يوم الانطلاق.`,
        `**حسابات المربّين،** تُستعاد بما يدين به كل مربٍّ، بعد التحقّق معه.`,
        `**نماذج العيادة وقواعدها.** الوثائق، ورسائل التذكير، والتعريفة، ومن يفعل ماذا.`,
        `**تاريخ لإيقاف الورق.** من ذلك اليوم، كل شيء يُكتب في البرنامج. ونظامان يُمسكان جنباً إلى جنب ينتهيان بقول شيئين مختلفين.`,
      ], after: [
        `استعادة جدول أو برنامج قديم لها صفحتها: [نقل بيانات ${I('Excel')} إلى تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'برنامج بيطري جاهز أم برنامج على المقاس: كيف تقرّرون', body: [
        `توجد برامج بيطرية جاهزة للاستعمال. وهي تناسب حين تشبه طريقة عملكم ما تتوقّعه. والاختيار لا يتوقف على حجم العيادة وحده: اطرحوا على أنفسكم هذه الأسئلة.`,
      ], list: [
        `**كم شخصاً يكتب، وفي كم موقع؟** البيطري الذي يعمل وحده يكتفي غالباً بأداة بسيطة. وعدة بيطريين ومساعدون وعدة مواقع يحتاجون صلاحيات وسجلّاً.`,
        `**هل تزورون المزارع؟** إن كان الأمر كذلك، جرّبوا التطبيق في وضع الطيران، في فناء مزرعة حقيقي.`,
        `**هل هو بالعربية والفرنسية؟** حتى الرسائل المرسَلة إلى المالكين والوثائق المسلَّمة.`,
        `**هل تُضبط التذكيرات كما تريدون؟** التواريخ، والرسائل، والقناة، وموافقة المالك.`,
        `**هل يتابع المخزون الدفعات وتواريخ انتهاء الصلاحية،** والسيارة كمخزن؟`,
        `**هل حسابات المربّين والكشوف متوقَّعة؟**`,
        `**هل يجب تبادل البيانات مع أدوات أخرى؟** مزوّد ${I('SMS')}، أو وسيلة دفع، أو برنامج المحاسب، أو جهاز في العيادة.`,
        `**هل تستطيعون إخراج بياناتكم؟** تصدير كامل، في ملف تعرفون فتحه.`,
      ], after: [
        `إذا بقيت أجوبتكم بسيطة، فخذوا برنامجاً جاهزاً، واحتفظوا بتصدير منتظم لبياناتكم. وإذا لم تدخل جولاتكم أو حسابات المربّين أو مواقعكم أو قواعدكم في أي أداة، فالبرنامج على المقاس مبرَّر. والتفكير الكامل هنا: [برنامج على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يسوء: ثلاثة أخطاء', body: [
        `البرامج البيطرية التي تُترك تتشابه.`,
      ], list: [
        `**تذكيرات لم يضبطها أحد.** البرنامج يعرف كيف يرسل التذكيرات، لكن لم يُوضَع أي تاريخ، أو لم يعطِ أي مالك موافقته. والعلاج: وضع تاريخ ما يلي في كل زيارة، وطلب موافقة المالك منذ زيارته الأولى.`,
        `**مخزون يُعدّ مرة في السنة.** المنتجات تخرج دون أن تُسجَّل في الزيارة، ورقم البرنامج لم يعد يعني شيئاً. والعلاج: إخراج المنتَج في الزيارة، لحظة إعطائه، وعدّ بعض المنتجات كل أسبوع.`,
        `**زيارات مزارع تُكتب بعد أيام.** يعود دفتر السيارة، والتواريخ خاطئة، وفاتورة المربّي ناقصة. والعلاج: تطبيق يعمل دون شبكة، وورقة موقَّعة في المكان.`,
      ], after: [
        `لا خطأ من هذه الأخطاء سببه عمل البيطري. سببها أداة صُمّمت للمكتب، لا للفحص والطريق.`,
      ] },
      { heading: 'أفضل البرامج البيطرية وأفضل الشركات لتطوير برنامجكم: كيف تحكمون', body: [
        `ما أفضل برنامج بيطري، وما أفضل برنامج لعيادة بيطرية، وما أفضل شركة لتطوير برنامج بيطري في الجزائر؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على حيواناتكم، ومواقعكم، وجولاتكم، والأشخاص الذين سيكتبون. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[برامج العيادات الطبية وعيادات الأسنان](${L.listMed})`,
        `[برامج المخزون ونقطة البيع](${L.listStock})`,
        `[برامج الفوترة](${L.listFact})`,
        `[واجهة الرسائل القصيرة والرسائل المهنية](${L.listSms})`,
        `[تطوير البرمجيات على المقاس (مشاريع موصوفة)](${L.listSur})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة للبرامج البيطرية: هي تساعد على تحديد برامج التسيير القريبة، ومزوّدي الرسائل القصيرة للتذكيرات، والشركات التي تبني البرامج والتطبيقات. وللحكم على منتَج أو على مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يعمل التطبيق دون شبكة؟** ضعوا الهاتف في وضع الطيران، وسجّلوا زيارة مزرعة.`,
        `**كم شاشة لكتابة زيارة وإخراج منتَج من المخزون؟** افعلوا ذلك بأنفسكم، عند المكتب.`,
        `**من يحدّد تاريخ التذكير، ونص الرسالة؟** اطلبوا وضع تذكير، ورؤيته يُرسَل.`,
        `**ماذا يحدث مع دفعتين من المنتَج نفسه؟** اطلبوا معرفة أيّهما تخرج، وأين يظهر تنبيه انتهاء الصلاحية.`,
        `**هل هو بالعربية والفرنسية، حتى الرسائل والوثائق؟** اطلبوا رؤية اللغتين.`,
        `**كيف يُمسك حساب المربّي؟** اطلبوا الكشف بعد عدة زيارات ودفع جزئي.`,
        `**ماذا ترى المساعدة، وماذا يقول السجلّ؟** اطلبوا رؤية شاشاتها، وتصحيحاً.`,
        `**ماذا يحدث مع عدة مواقع؟** ملف واحد لكل حيوان، ومخزون وصندوق لكل موقع.`,
        `**لمن البيانات والكود والحسابات؟** وكيف تُستعاد كلها يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامجكم البيطري`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والاستضافة، واستعادة البطاقات الورقية، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج بيطري جاهز يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عيادتكم ومواقعكم، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو البرنامج البيطري؟', a: `هو نظام يمسك، لكل حيوان، ملفاً مربوطاً بمالكه، ويحفظ كل زيارة: السبب، وما لوحظ، وما أُنجز وما أُعطي، ومن قام بذلك. ومن الزيارة يستخرج الباقي: التذكيرات في التواريخ التي يحدّدها البيطري، ومخزون المنتجات حسب الدفعة، والفاتورة، وحساب المالك. يُستعمل عند مكتب العيادة، وعلى الهاتف في الزيارات إلى المنازل والمزارع، حتى دون شبكة. ويُبحث عنه كثيراً بكلمات ${I('« logiciel vétérinaire »')}.` },
        { q: 'ما الفرق بينه وبين البطاقات الورقية أو الجدول؟', a: `البطاقات تناسب عيادة صغيرة يمسكها شخص واحد. وتصعب حين يكتب عدة أشخاص، أو حين يتصل مالك ليعرف التاريخ القادم، أو حين يجب معرفة التذكيرات التي تُرسَل هذا الشهر، أو حين يُمسك المخزون وحسابات المربّين على حدة. وفي البرنامج، تُكتب الزيارة مرة واحدة، ويتبعها الملف والمخزون والفاتورة والتذكير.` },
        { q: 'برنامج بيطري عبر الإنترنت، أم مثبَّت في العيادة؟', a: `البرنامج عبر الإنترنت يُفتح في متصفح، من العيادة، أو من موقع ثانٍ، أو من هاتف، وبياناته على خادم. والبرنامج المثبَّت يعمل على حاسوب في العيادة. والاختيار يتوقف على شبكة عيادتكم، وعدد المواقع، والزيارات خارج العيادة، وطريقة حفظ البيانات احتياطياً. وفي الحالتين، اسألوا ماذا يحدث حين ينقطع الاتصال في وسط النهار، وأين توجد بياناتكم.` },
        { q: 'هل يناسب البرنامج عيادة بيطرية فيها عدة بيطريين؟', a: `نعم، إذا بُني لذلك: حساب لكل شخص، وصلاحيات حسب الدور، وسجلّ لمن كتب أو صحّح ماذا، وأجندة لكل بيطري ولكل قاعة، ولعدة مواقع: ملف واحد لكل حيوان مع مخزون وصندوق لكل موقع. تحقّقوا من ذلك على حالاتكم، لا على عرض تجريبي.` },
        { q: 'كيف تعمل تذكيرات التلقيح والمتابعة؟', a: `البيطري يحدّد التاريخ في كل زيارة، أو القاعدة التي تحسبه؛ والبرنامج لا يقترح أي تاريخ من عنده. وفي اللحظة التي اختارتها العيادة، تذهب رسالة كتبتها العيادة إلى المالك، عبر ${I('SMS')} أو عبر رسالة، إن أعطى موافقته. ثم يكون لكل تذكير حالته (تمّ الرد، دون رد، مرفوض)، وترى العيادة التذكيرات التي بقيت دون متابعة.` },
        { q: 'هل يستطيع المالك حجز موعد عبر الإنترنت؟', a: `نعم، إن أرادت العيادة ذلك. فهي تختار ما يُفتح: بعض أنواع المواعيد، وبعض البيطريين، وبعض الأيام. والمواعيد تأتي من الأجندة الحقيقية، ولا يستطيع شخصان أخذ الموعد نفسه، ويستلم المالك تأكيداً. والباقي يُحجز بالهاتف، كما من قبل.` },
        { q: 'هل تعمل زيارات المزارع دون شبكة؟', a: `نعم، إذا بُني التطبيق لذلك. الجولة وملفات الحيوانات تُحمَّل صباحاً؛ وكل زيارة تُحفظ في الهاتف، ويوقّع المربّي الورقة على الشاشة، ويذهب كل شيء إلى الخادم حين تعود الشبكة، دون تكرار. ويتحدّث مخزون السيارة وحساب المربّي في تلك اللحظة.` },
        { q: 'هل يناسب البرنامج البيطري المختص في الخيول؟', a: `نعم، إذا كانت بطاقاته تتبع عملكم: لكل حصان ملفه، مع رقم ترقيمه حين يكون له رقم؛ ومالكه والإسطبل الذي يعيش فيه قد يكونان بطاقتين منفصلتين؛ والزيارات تُكتب في المكان، على الهاتف، كما في المزرعة؛ والتذكيرات تذهب إلى المالك، أو إلى مسؤول الإسطبل إن وافق على ذلك.` },
        { q: 'هل يعطي البرنامج نصائح بيطرية أو جرعات؟', a: `لا. لا يقترح تشخيصاً، ولا علاجاً، ولا منتَجاً، ولا جرعة، ولا رزنامة، ولا مهلة. يسجّل ما يقرّره البيطري، ويضع التذكيرات التي يحدّدها، ويُخرج من المخزون ما أعطاه. والأسئلة البيطرية والتنظيمية خارج إطار هذه الصفحة.` },
        { q: 'برنامج جاهز أم برنامج على المقاس: كيف تختارون؟', a: `اطرحوا بعض الأسئلة: كم شخصاً يكتب وفي كم موقع، هل تزورون المزارع دون شبكة، هل الأداة بالعربية والفرنسية، هل تُضبط التذكيرات كما تريدون، هل يتابع المخزون الدفعات وتواريخ انتهاء الصلاحية، هل حسابات المربّين متوقَّعة، هل تستطيعون إخراج بياناتكم. إذا بقيت أجوبتكم بسيطة، فخذوا برنامجاً جاهزاً. وإذا لم تدخل جولاتكم أو حساباتكم أو مواقعكم أو قواعدكم في أي أداة، فالبرنامج على المقاس مبرَّر.` },
        { q: 'من يستطيع تطوير برنامج بيطري في الجزائر، وكم يكلّف؟', a: `البرنامج المكتوب لعيادتكم أو لمجموعة عياداتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لتطبيق جوال أو منصة ويب أو برنامج على المقاس. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على ما يُبنى، وعلى الأدوات التي تُربط، وعلى الصيانة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'حيوان واحد، ملف واحد، وكل زيارة تُكتب مرة واحدة، في يوم وقوعها.' },
      { after: 3, text: 'تُكتب مرة واحدة، أثناء الزيارة: والملف والمخزون والفاتورة والتذكير تتبع.' },
    ],
    cta: { eyebrow: 'برنامجكم البيطري', title: 'لنتحدث عما يجب أن تستطيع عيادتكم كتابته، والعثور عليه', body: `أرسلوا ثلاثة أسطر: عيادتكم ومواقعكم، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.troupeau, kind: 'تربية المواشي', name: 'برنامج تسيير القطيع: الترقيم، التكاثر، الحليب، الصحة' },
      { href: L.cabinet, kind: 'العيادة الطبية', name: 'برنامج تسيير العيادة الطبية: المواعيد، ملف المريض، الوصفات' },
      { href: L.hopital, kind: 'المستشفى والمصحّة', name: 'برنامج المستشفى والمصحّة: ملف المريض، القبول، فوترة الإقامات' },
      { href: L.opticien, kind: 'محل النظارات', name: 'برنامج محل النظارات: الوصفات، الإطارات، العدسات، التذكيرات' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال: قاعدة محلية، تزامن، وتعارضات' },
      { href: L.lots, kind: 'الدفعات', name: 'التتبّع حسب الدفعة: الاستلام، الخروج حسب التاريخ، السحب' },
      { href: L.creneau, kind: 'الحجز', name: 'الحجز عبر الإنترنت: الموعد نفسه لا يُحجز مرتين' },
      { href: L.notifications, kind: 'الإشعارات', name: `تنبيه الزبائن: ${I('SMS')} أو إشعار أو ${I('WhatsApp')}، أي قناة لأي رسالة` },
      { href: L.roles, kind: 'الأدوار', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا، ومن يعدّل ماذا' },
      { href: L.reprise, kind: 'استعادة البيانات', name: 'استعادة بيانات الجداول في تطبيق جديد' },
      { href: L.choisir, kind: 'الاختيار', name: 'برنامج على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel vétérinaire, logiciel vétérinaire algérie, logiciel vétérinaire algérie 2027, logiciel vétérinaire en ligne, logiciel clinique vétérinaire, logiciel gestion cabinet vétérinaire, logiciel cabinet vétérinaire, logiciel de gestion vétérinaire, application vétérinaire, application vétérinaire rdv, prise de rendez-vous vétérinaire en ligne, logiciel vétérinaire équin, logiciel vétérinaire rural, rappels de vaccins vétérinaire, dossier animal, stock de médicaments vétérinaires par lot, visites en élevage hors ligne, facturation cabinet vétérinaire, compte éleveur, entreprise qui développe un logiciel vétérinaire en algérie, veterinary software algeria, veterinary practice management software, veterinary clinic software, online veterinary software, vet appointment app, equine veterinary software, البرنامج البيطري, برنامج العيادة البيطرية, برنامج تسيير العيادة البيطرية, تطبيق بيطري, برنامج بيطري للخيول";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
