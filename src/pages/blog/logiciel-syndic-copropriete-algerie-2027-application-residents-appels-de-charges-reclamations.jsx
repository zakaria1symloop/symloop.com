import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations.mjs';

const SLUG = 'logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations';
const FIGURES = ['immeuble', 'parcours', 'appli'];
const DATE = '2026-12-21';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listIt: '/entreprises-informatiques-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listApp: '/top-entreprises-developpement-application-algerie/',
  listImmo: '/sites-immobiliers-algerie/',
  promoteur: '/blog/promoteur-immobilier-vendre-sur-plan-diaspora-2027-espace-acquereur-suivi-chantier/',
  tickets: '/blog/logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  agence: '/blog/agence-immobiliere-whatsapp-google-sheets-organiser-equipe-algerie-2026/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel syndic · Résidence, charges, réclamations · Algérie · 2027', title: 'Logiciel syndic de copropriété en Algérie (2027) : application des résidents, appels de charges et réclamations, et comment il est construit',
    dek: 'Logiciel syndic en Algérie : ce que fait un logiciel de gestion de copropriété ou de résidence quand les charges sont suivies dans un tableur et un carnet de reçus, que les réclamations se perdent dans un groupe de discussion et que personne ne peut montrer où va l’argent. Le registre des lots, le budget et l’appel de charges, les paiements et les reçus, les relances, les réclamations en tickets, les prestataires, l’application mobile des résidents, ce qu’ils voient des comptes, les réunions, les droits d’accès, plusieurs immeubles, la reprise du tableur, logiciel du marché ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '18 min de lecture', author: 'Symloop', about: ['Logiciel syndic', 'Logiciel syndic de copropriété', 'Logiciel de gestion de copropriété', 'Application syndic', 'Application syndic copropriété', 'Logiciel de gestion de copropriété en ligne', 'Application de gestion de résidence'],
    intro: [
      `**Logiciel syndic : un logiciel de syndic tient au même endroit, pour un immeuble ou une résidence, la liste des lots, ce que chaque lot doit et a payé, les réclamations et leur suite, les prestataires et les décisions des réunions.** Il remplace trois choses qui ne se parlent pas : le tableur des charges, le carnet de reçus en papier et le groupe de discussion sur téléphone. Il donne aussi aux résidents une application où chacun lit son solde, ses reçus et les annonces, et signale un problème en trois gestes.`,
      `Cette page s’adresse à ceux qui gèrent un immeuble ou une résidence fermée en Algérie : le promoteur immobilier qui continue de gérer la résidence après la livraison, le gestionnaire ou l’administrateur de biens, le comité des résidents. Elle répond à ceux qui cherchent « logiciel syndic », « logiciel syndic de copropriété », « logiciel gestion de copropriété », « application syndic » ou « application gestion résidence », et qui veulent savoir ce que fait un tel logiciel et comment il est construit.`,
      `**Elle ne dit pas ce que la loi demande à un syndic, à une copropriété ou à un administrateur de biens : les questions juridiques sont en dehors de cette page. Là où une règle compte, le logiciel se règle selon le règlement de votre résidence. Elle ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'Cinq scènes d’une résidence gérée au tableur, au carnet de reçus et au téléphone', body: [
        `Voici une résidence construite pour l’exemple : trois blocs, un gestionnaire, un gardien, une personne au bureau. Tout y est inventé, y compris les nombres : c’est un exemple construit. Beaucoup de gestionnaires y reconnaîtront leur semaine.`,
      ], list: [
        `**Qui est à jour ?** Les charges sont dans un tableur, les paiements dans un carnet de reçus. Pour dire qui est à jour et qui a trois trimestres de retard, il faut une demi-journée de pointage, et deux personnes ne trouvent pas le même total.`,
        `**L’ascenseur, dans le groupe.** Un résident écrit que l’ascenseur du bloc B est en panne. Le message descend sous soixante autres. Trois jours plus tard, quelqu’un demande : « quelqu’un a appelé le technicien ? »`,
        `**« Où va l’argent ? »** La question revient à chaque réunion. Le gestionnaire sait où il va, mais il ne peut rien montrer : les factures sont dans un classeur, les dépenses dans un autre fichier.`,
        `**Le gardien, le ménage, l’ascensoriste.** Qui est passé, quand, et pour quoi ? Tout est suivi de mémoire. Quand le gestionnaire est absent, personne ne sait si la visite d’entretien a eu lieu.`,
        `**Les décisions de la réunion.** Elles sont dans le carnet de quelqu’un. Six mois plus tard, deux résidents se souviennent de deux décisions différentes.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de bonne volonté. Elles viennent de ce que l’information vit à cinq endroits. Un logiciel de syndic la met à un seul.`,
      ] },
      { heading: 'Ce que fait un logiciel de syndic : la réponse en dix lignes', body: [
        `Que vous l’appeliez logiciel de syndic, logiciel de gestion de copropriété ou application de gestion de résidence, il fait dix choses.`,
      ], list: [
        `**Un registre des lots.** Chaque appartement, local ou place de parking, avec son propriétaire et son occupant.`,
        `**Un budget et un appel de charges par lot.** La clé de répartition est réglée par le gestionnaire, selon le règlement de votre résidence.`,
        `**Des paiements enregistrés.** Espèces au bureau avec un reçu numéroté, virement, paiement en ligne là où la résidence l’a mis en place.`,
        `**Un relevé par lot.** Ce qui a été appelé, ce qui a été payé, ce qui reste.`,
        `**Des relances.** Envoyées selon un rythme écrit, pas selon la mémoire d’une personne.`,
        `**Des réclamations en tickets.** Une photo, un responsable, un état, une note de clôture.`,
        `**Les prestataires et l’entretien qui revient.** Le gardien, le ménage, l’ascensoriste, avec leurs passages.`,
        `**Une application pour les résidents.** Mon solde, mes reçus, les annonces, une réclamation en trois gestes, les documents.`,
        `**Les réunions.** L’ordre du jour, les présences, les décisions, et les votes si la résidence le veut.`,
        `**Des rôles.** Le gestionnaire, le comptable, le gardien, le comité et le résident ne voient pas la même chose.`,
      ], after: [
        `**Qui peut le construire en Algérie ?** Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre résidence se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Que vous cherchiez « logiciel syndic de copropriété », « logiciel de gestion de copropriété en ligne », « application syndic copropriété » ou « application gestion résidence », la suite détaille chaque ligne, dans l’ordre où on les met en service.`,
      ] },
      { heading: 'Le registre des lots : la base de tout le reste', body: [
        `Tout part d’une liste juste. Tant qu’elle est fausse, les appels de charges le sont aussi.`,
      ], list: [
        `**Le lot.** Un appartement, un local commercial, une place de parking, une cave. Chaque lot a un numéro, un bloc, un étage, et les données qui servent à répartir les charges.`,
        `**Le propriétaire et l’occupant.** Ce ne sont pas toujours la même personne. Le logiciel garde les deux, et sait à qui envoyer l’appel de charges et à qui envoyer l’annonce d’une coupure d’eau.`,
        `**Les coordonnées.** Un numéro de téléphone par personne, vérifié. C’est lui qui ouvre l’application.`,
        `**L’historique.** Quand un lot change de propriétaire ou de locataire, l’ancien reste dans l’historique, avec ses dates. Ce que devient le solde se règle selon le règlement de votre résidence.`,
        `**Les lots particuliers.** Un lot vide, un lot encore au promoteur, deux lots réunis. Mieux vaut les prévoir que les découvrir à la première relance.`,
      ], after: [
        `Pour un promoteur qui gère la résidence après la livraison, ce registre existe souvent déjà : c’est la liste des acquéreurs. La page sur [l’espace acquéreur et le suivi de chantier](${L.promoteur}) décrit ce qui se passe avant la remise des clés ; celle-ci commence après.`,
      ] },
      { heading: 'À partir de combien de lots le tableur ne suffit plus', body: [
        `Un tableur bien tenu suffit à un petit immeuble. La question est de savoir jusqu’où.`,
        `**Faites varier le nombre de lots : l’immeuble gagne un étage tous les dix lots, et quatre lignes disent ce qui se suit encore à la main.**`,
      ], visual: 'immeuble', after: [
        `Dans cet exemple construit, une résidence de 40 lots compte 30 lots à jour, 7 en retard d’un trimestre et 3 en retard de trois trimestres ou plus. Si l’appel de charges est trimestriel, cela fait 160 appels à émettre, à pointer et à relancer dans l’année.`,
        `À cette taille, dans le dessin, le gestionnaire note encore à la main qui a payé, et il relance encore chaque retard. Il ne peut plus dire en une minute qui est en retard, ni donner à chaque lot un relevé à jour. À 120 lots, plus aucun des quatre travaux ne se fait à la main.`,
        `Ces seuils sont inventés pour le dessin : un repère, pas une mesure. Ce qui se retrouve partout, c’est le sens de la pente. Le travail grandit avec le nombre de lots, et la mémoire d’une personne ne grandit pas.`,
      ] },
      { heading: 'Le budget et l’appel de charges, lot par lot', body: [
        `L’appel de charges, que certains appellent appel de fonds, est le montant demandé à chaque lot pour une période. Le logiciel le calcule ; il ne le décide pas.`,
      ], list: [
        `**Le budget.** Les dépenses prévues, par poste : gardiennage, nettoyage, ascenseur, eau et électricité des parties communes, entretien, imprévus.`,
        `**La clé de répartition.** La façon de partager chaque poste entre les lots. Elle est réglée par le gestionnaire, selon le règlement de votre résidence. Le logiciel n’en impose aucune.`,
        `**Une clé par poste, si votre règlement le prévoit.** L’ascenseur ne se partage pas forcément comme le gardiennage.`,
        `**La période.** Par mois, par trimestre ou par an : c’est un réglage.`,
        `**L’appel.** Pour chaque lot, un document clair : la période, le détail par poste, le montant, ce qui restait dû avant, et comment payer.`,
        `**Les appels exceptionnels.** Une réparation décidée en réunion donne un appel à part, avec son propre suivi.`,
      ], after: [
        `Un bon test avant la mise en service : recalculer à la main l’appel de quelques lots, et comparer avec ce que le logiciel sort. Tant que les deux ne tombent pas d’accord, on ne l’envoie à personne.`,
        `Quelle clé appliquer, et qui en décide, sont des questions pour votre règlement et vos conseils. Elles sont en dehors de cette page.`,
      ] },
      { heading: 'Les paiements : espèces au bureau, virement, paiement en ligne', body: [
        `Dans beaucoup de résidences, on paie en espèces au bureau du gestionnaire. Le logiciel doit partir de là, pas d’un monde où tout le monde paie par carte.`,
      ], list: [
        `**Les espèces, avec un reçu numéroté.** La personne au bureau choisit le lot et saisit le montant. Le logiciel sort un reçu dont le numéro suit le précédent. Le résident le retrouve dans son application.`,
        `**Le virement.** Il est saisi avec sa référence, puis rapproché du relevé de la banque.`,
        `**Le paiement en ligne.** Là où la résidence l’a mis en place, le résident paie depuis l’application et le paiement s’enregistre seul. Ce que cela demande est décrit ici : [intégrer le paiement en ligne dans une application](${L.paiement}).`,
        `**Le paiement partiel.** Un résident paie une partie. Le logiciel l’enregistre et montre ce qui reste.`,
        `**La correction.** Une erreur de saisie ne s’efface pas : elle s’annule par une ligne inverse, avec le nom de la personne et la raison.`,
        `**La caisse du jour.** Le soir, le total des espèces saisies se compare à ce qu’il y a dans le tiroir.`,
      ], after: [
        `De là sort le relevé par lot : une page, avec chaque appel, chaque paiement, la date, le numéro du reçu et le solde. C’est lui qui répond à la première scène. Le gestionnaire sait en une minute qui est à jour, et chaque résident lit la même page que lui.`,
      ] },
      { heading: 'Les relances : régulières, polies, et jamais oubliées', body: [
        `Relancer un voisin est gênant. C’est pour cela que les relances prennent du retard, puis que le retard devient difficile à rattraper.`,
      ], list: [
        `**Un rythme écrit.** Un rappel avant l’échéance, un autre après, puis un message du gestionnaire. Le nombre de rappels et les jours entre eux se choisissent.`,
        `**Le bon canal.** Une notification dans l’application, un SMS ou un message. Le choix a sa page : [quel canal pour quel message](${L.notifs}).`,
        `**Le même ton pour tous.** Le message est écrit une fois, relu, et envoyé à tous de la même façon.`,
        `**Le relevé joint.** La relance montre ce qui est dû et depuis quand. Elle se discute moins.`,
        `**Un arrêt.** Dès qu’un paiement est saisi, les rappels s’arrêtent. Rien n’agace plus qu’une relance reçue après avoir payé.`,
        `**Une personne pour les cas longs.** Quand un retard dure, le logiciel prévient le gestionnaire. La suite est une conversation, pas un message automatique.`,
      ], after: [
        `Ce que la résidence fait d’un retard qui dure dépend de son règlement et, au besoin, d’un conseil juridique. Le logiciel donne les faits : les dates, les montants, les rappels envoyés.`,
      ] },
      { heading: 'Les réclamations : un ticket, pas un message dans un groupe', body: [
        `Ascenseur, pompe à eau, éclairage, nettoyage, parking : dans un groupe de discussion, une réclamation n’a ni responsable ni fin. Dans le logiciel, elle devient un ticket.`,
        `**Choisissez une réclamation : le dessin montre son chemin, du téléphone du résident à l’intervenant, puis jusqu’à la note de clôture.**`,
      ], visual: 'parcours', after: [
        `**Le résident** ouvre l’application, choisit une catégorie, prend une photo, envoie. Trois gestes. Il n’a pas à savoir qui s’occupe de l’ascenseur.`,
        `**Le gestionnaire** reçoit le ticket déjà classé, avec le bloc et le lot. Il le confie à une personne : le gardien, ou un prestataire extérieur. Le ticket a désormais un responsable.`,
        `**L’intervenant** note son passage et ce qu’il a trouvé. Quand c’est fini, il écrit une note de clôture, avec une photo si elle aide. Le résident la lit et confirme.`,
        `Dans l’exemple construit du dessin, l’ascenseur et la fuite d’eau sont classés urgents, et les résidents touchés reçoivent une annonce. L’éclairage du palier attend la ronde de la semaine du gardien. Les catégories, et ce qui compte comme urgent, se règlent dans votre résidence.`,
        `Les états d’un ticket, les priorités et les délais que l’on se fixe sont détaillés dans une page à part : [le logiciel de gestion de tickets](${L.tickets}).`,
      ] },
      { heading: 'Les prestataires et l’entretien qui revient', body: [
        `Une partie du travail d’une résidence ne vient pas des réclamations. Elle revient toute seule, à date fixe.`,
      ], list: [
        `**La fiche du prestataire.** L’ascensoriste, la société de nettoyage, le jardinier, le plombier : qui appeler, pour quoi, et ce qui a été convenu.`,
        `**Les échéances.** Un contrat qui se termine, une visite à prévoir : le logiciel prévient avant la date, pas après.`,
        `**Les passages.** Chaque visite d’entretien est notée, avec la date et ce qui a été fait. Le gardien peut la confirmer depuis son téléphone.`,
        `**Les rondes.** Le gardien suit une liste : éclairage, portes, local des poubelles, parking. Ce qu’il coche reste. Ce qu’il signale devient un ticket.`,
        `**Les dépenses.** Chaque facture de prestataire est rattachée à un poste du budget. C’est ce qui permettra de montrer où va l’argent.`,
        `**L’historique par équipement.** L’ascenseur du bloc B, la pompe à eau : toutes les pannes et toutes les visites, à la suite. On voit vite ce qui tombe en panne trop souvent.`,
      ], after: [
        `Rien de cela ne demande une technique compliquée. Cela demande que la visite soit notée le jour même, par celui qui l’a vue.`,
      ] },
      { heading: 'L’application mobile des résidents : ce qu’elle montre', body: [
        `Pour les résidents, le logiciel de syndic est une application sur leur téléphone. Elle n’a pas besoin de tout faire. Elle doit répondre aux questions qu’ils posent aujourd’hui par téléphone.`,
        `**Activez les écrans un à un : le téléphone se remplit, et chaque écran enlève une question au gestionnaire.**`,
      ], visual: 'appli', after: [
        `**Mon solde** répond à « combien je dois ? ». **Mes reçus** répond à « vous avez reçu mon paiement ? ». **Les annonces** disent pourquoi l’eau est coupée, et jusqu’à quand. **Les réclamations** montrent où en est le ticket. **Les documents** donnent le règlement et les comptes rendus. **Les décisions de réunion** restent lisibles par tous.`,
        `Trois choses font qu’une application de résidents est ouverte. On y entre avec son numéro de téléphone et un code reçu par SMS, sans mot de passe à retenir. Elle existe en arabe et en français. Et elle garde le dernier solde affiché quand le réseau est faible.`,
        `L’application se publie sur Google Play et sur l’App Store, avec des comptes ouverts au nom de celui qui gère la résidence. Les étapes sont ici : [comment publier une application](${L.publier}). Un résident sans smartphone garde le bureau et le reçu en papier : le logiciel sert aux deux.`,
        `Les six écrans du dessin sont un exemple construit. Une résidence peut commencer par trois.`,
      ] },
      { heading: 'Ce que les résidents voient des comptes : le rapport de transparence', body: [
        `« Où va l’argent ? » n’est pas une accusation. C’est une question sans réponse visible. Le logiciel peut en donner une, à condition de décider ce qui se montre.`,
      ], list: [
        `**Ce qui est entré.** Le total appelé et le total encaissé sur la période.`,
        `**Ce qui est sorti, par poste.** Gardiennage, nettoyage, ascenseur, eau et électricité, réparations. Chaque poste est comparé au budget.`,
        `**Les pièces.** Derrière chaque dépense, la facture peut s’ouvrir, si la résidence le décide.`,
        `**Ce qui reste.** Le solde de la résidence à la date du rapport.`,
        `**La part payée.** La part des charges appelées qui a été encaissée, pour toute la résidence.`,
      ], after: [
        `Il reste une décision qui n’est pas technique : les résidents voient-ils les retards des autres lots ? Le logiciel sait montrer un total sans nommer personne, ou ne rien montrer. C’est votre résidence qui tranche, selon son règlement.`,
        `Un rapport publié à date fixe, toujours sous la même forme, fait plus pour la confiance qu’une longue explication en réunion.`,
      ] },
      { heading: 'Les réunions : ordre du jour, présences, décisions, et votes si la résidence le veut', body: [
        `Le logiciel ne tient pas la réunion. Il garde ce qui s’y est dit, pour que personne n’ait à s’en souvenir.`,
      ], list: [
        `**La convocation.** La date, le lieu et l’ordre du jour partent vers tous les lots, dans l’application et par message.`,
        `**Les documents.** Le budget proposé, les devis, le rapport de la période : chacun peut les lire avant.`,
        `**Les présences.** Qui est venu, qui s’est fait représenter. La liste se coche sur place.`,
        `**Les décisions.** Chaque point de l’ordre du jour reçoit sa décision, écrite en une phrase, avec la date.`,
        `**Les votes, si la résidence le veut.** Le logiciel peut enregistrer un vote, sur place ou dans l’application. Les règles de vote sont celles de votre résidence : il les applique telles que vous les réglez.`,
        `**Le suivi.** Une décision qui demande un travail devient une tâche, avec un responsable. À la réunion suivante, on voit ce qui a été fait.`,
      ], after: [
        `Ce que vaut une décision, et comment une réunion doit être tenue, relèvent de votre règlement et de vos conseils. Cette page ne parle que de l’outil.`,
      ] },
      { heading: 'Qui voit quoi : gestionnaire, comptable, gardien, comité, résident', body: [
        `Un seul système ne veut pas dire que tout le monde voit tout. Chaque rôle a son écran.`,
      ], list: [
        `**Le gestionnaire.** Tout : les lots, les appels, les paiements, les tickets, les prestataires, les réglages.`,
        `**Le comptable, ou la personne au bureau.** Les paiements, les reçus, les relevés, la caisse du jour. Pas les réglages.`,
        `**Le gardien.** Ses rondes, les tickets qui lui sont confiés, les annonces. Aucun solde.`,
        `**Le comité des résidents.** Les rapports, les dépenses par poste, les tickets ouverts, les décisions. Ce qu’il voit des soldes par lot se décide.`,
        `**Le résident.** Son lot, son solde, ses reçus, ses réclamations, les annonces et les documents communs. Jamais le relevé d’un voisin.`,
        `**Le prestataire.** Seulement les tickets qui lui sont confiés, s’il a un accès.`,
      ], after: [
        `Deux choses vont avec les rôles. Un journal, qui garde qui a saisi, corrigé ou annulé quoi. Et une règle pour les départs : le jour où une personne quitte son poste, son accès se ferme.`,
        `Le détail est ici : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Plusieurs immeubles, plusieurs résidences, un seul système', body: [
        `Un promoteur gère souvent plusieurs résidences. Un administrateur de biens en gère pour plusieurs clients. Le logiciel doit le prévoir dès le premier jour.`,
      ], list: [
        `**Trois niveaux.** La résidence, le bloc, le lot.`,
        `**Des réglages par résidence.** Chaque résidence a son budget, ses clés de répartition, sa période d’appel, ses catégories de réclamations.`,
        `**Des comptes séparés.** L’argent d’une résidence ne se mélange jamais à celui d’une autre, ni dans les écrans ni dans les rapports.`,
        `**Des équipes par résidence.** Le gardien de l’une ne voit pas les tickets de l’autre.`,
        `**Une vue d’ensemble pour le gestionnaire.** La part payée, les tickets ouverts et les échéances de toutes les résidences, sur un seul écran.`,
        `**Un résident, plusieurs lots.** Celui qui possède deux appartements dans deux résidences les voit dans la même application.`,
      ], after: [
        `Ajouter une résidence doit être un réglage, pas un nouveau projet. C’est une question à poser tôt, à un éditeur comme à un développeur.`,
      ] },
      { heading: 'Partir du tableur que vous avez déjà', body: [
        `Personne ne part de zéro. Il y a un tableur, parfois plusieurs, et un carnet de reçus. La mise en service commence par eux.`,
        `La reprise des données d’un tableur a sa propre page : [reprendre ses données d’Excel sans rien perdre](${L.reprise}). Voici les six étapes pour une résidence.`,
      ], ordered: [
        `**Rassembler.** La liste des lots, les propriétaires et les occupants, les numéros de téléphone, les soldes.`,
        `**Nettoyer.** Un lot écrit de trois façons, la même personne en double, un numéro de téléphone incomplet. Cela se corrige dans le tableur, avant l’import.`,
        `**Importer à blanc.** Le logiciel lit le fichier et montre ce qu’il a compris, sans rien enregistrer. On corrige, on recommence.`,
        `**Fixer un solde de départ.** Pour chaque lot, un montant à une date. C’est le point le plus délicat : il se vérifie lot par lot, avec le carnet de reçus, et il est validé par celui qui répond des comptes.`,
        `**Garder l’ancien fichier.** Il n’est plus modifié, mais il reste lisible. On y revient le jour d’une contestation.`,
        `**Annoncer la date.** À partir de tel jour, tout paiement est saisi dans le logiciel, et seulement là.`,
      ] },
      { heading: 'Logiciel de syndic du marché ou logiciel sur mesure : comment décider', body: [
        `Il existe des logiciels de syndic tout faits, et il est possible d’en faire construire un. Cette page n’en nomme aucun : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un logiciel du marché convient** quand votre résidence fonctionne comme il le prévoit : ses clés de répartition, ses moyens de paiement, sa langue, sa façon de numéroter les reçus.`,
        `**Il convient moins** quand il faut le contourner chaque jour : pas d’arabe, pas de paiement en espèces avec reçu, pas de paiement en ligne utilisable chez vous, une seule résidence par compte.`,
        `**Un logiciel sur mesure se justifie** quand vous gérez plusieurs résidences avec des règles différentes, quand l’application des résidents porte votre nom, ou quand le logiciel doit se relier à ce que vous avez déjà : la liste des acquéreurs d’un promoteur, une comptabilité, un contrôle d’accès.`,
        `**Il ne se justifie pas** pour un seul petit immeuble dont le tableur est bien tenu.`,
      ], after: [
        `Avant de choisir, essayez un logiciel du marché avec vos vraies données : quelques lots, une période, quelques paiements, une réclamation. Ce que vous n’arrivez pas à y faire est la liste de vos besoins particuliers.`,
        `Demandez aussi à qui appartiennent les données, et comment on les récupère le jour où l’on change d’outil. La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui fait échouer : sept erreurs', body: [
        `Elles ne tiennent pas à la technique. Elles tiennent à la façon dont le logiciel entre dans la résidence.`,
      ], list: [
        `**Personne ne répond des données.** Plusieurs personnes saisissent, aucune ne vérifie. Il faut un nom : celui qui dit, chaque semaine, que les soldes sont justes.`,
        `**Des soldes auxquels personne ne croit.** Un solde de départ faux, et chaque résident conteste le sien. La confiance se joue dès les premiers relevés.`,
        `**Deux endroits pour le même paiement.** Le tableur continue « au cas où ». Très vite, les deux ne disent plus la même chose.`,
        `**Une application que personne n’ouvre.** Elle demande un mot de passe compliqué, elle n’existe que dans une langue, et elle ne montre rien de neuf. Les résidents retournent au téléphone.`,
        `**Des tickets sans clôture.** Le problème est réparé, mais le ticket reste ouvert. La liste gonfle, et plus personne ne la lit.`,
        `**Tout mettre en service le même jour.** Les charges, les tickets, les réunions et l’application d’un coup. Mieux vaut une partie qui marche que quatre à moitié.`,
        `**Des règles laissées au logiciel.** Une clé de répartition ou des règles de vote par défaut, que personne n’a relues. Chaque règle se règle selon le règlement de votre résidence.`,
      ] },
      { heading: 'Par où commencer : l’ordre de mise en service', body: [
        `On ne met pas tout en service d’un coup. Voici un ordre qui a du sens pour une résidence ; il s’adapte à la vôtre.`,
        `Chaque étape se termine par la même vérification : ce que dit le logiciel correspond-il à ce que dit le bureau ?`,
      ], ordered: [
        `**Le registre des lots.** Juste, complet, validé.`,
        `**Les soldes de départ et les paiements.** Le bureau saisit chaque paiement dans le logiciel, et sort ses reçus de là.`,
        `**Le premier appel de charges.** Calculé par le logiciel, vérifié à la main sur quelques lots, puis envoyé.`,
        `**L’application des résidents, avec peu d’écrans.** Mon solde, mes reçus, les annonces.`,
        `**Les réclamations.** Quand les résidents ont l’habitude d’ouvrir l’application, le groupe de discussion peut céder la place aux tickets.`,
        `**Le rapport de transparence et les réunions.** Ils viennent en dernier, parce qu’ils lisent tout ce qui précède.`,
      ] },
      { heading: 'Les meilleurs logiciels de syndic et les meilleures entreprises pour en développer un : comment juger', body: [
        `Quel est le meilleur logiciel de syndic en Algérie, et quelle est la meilleure entreprise pour en développer un ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de votre résidence. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les entreprises informatiques en Algérie](${L.listIt}) : pour situer les sociétés de logiciel du pays.`,
        `[Les entreprises de développement d’application en Algérie](${L.listApp}) : pour l’application mobile des résidents, avec des applications livrées que l’on peut vérifier.`,
        `[Les sites et applications immobiliers en Algérie](${L.listImmo}) : des sites d’annonces, pas des logiciels de syndic ; la liste situe ce qui existe déjà autour de l’immobilier.`,
      ], after: [
        `Pour juger un produit ou un prestataire, sept questions valent mieux qu’un classement.`,
      ], ordered: [
        `**La clé de répartition se règle-t-elle, poste par poste ?** Demandez une démonstration avec votre propre règlement.`,
        `**Le paiement en espèces sort-il un reçu numéroté ?** Et une erreur se corrige-t-elle sans rien effacer ?`,
        `**Chaque lot a-t-il un relevé lisible ?** Montrez-le à un résident : le comprend-il sans explication ?`,
        `**L’application existe-t-elle en arabe et en français ?** Et s’ouvre-t-elle avec un numéro de téléphone ?`,
        `**Une réclamation a-t-elle un responsable et une note de clôture ?** Suivez-en une du début à la fin.`,
        `**Peut-on ajouter une résidence sans nouveau projet ?** Voyez-le faire devant vous.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire le logiciel de votre résidence', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Un logiciel de syndic sur mesure demande un logiciel de gestion pour le bureau, une application mobile pour les résidents et un espace web pour les rapports. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les lots, les clés de répartition, les moyens de paiement et les écrans de l’application s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel de syndic du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de résidences et de lots, comment vous suivez les charges aujourd’hui, et ce que les résidents vous demandent le plus. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de syndic ?', a: `C’est un logiciel qui tient au même endroit la liste des lots d’un immeuble ou d’une résidence, ce que chaque lot doit et a payé, les réclamations et leur suite, les prestataires et les décisions des réunions. On l’appelle aussi logiciel de gestion de copropriété ou application de gestion de résidence : ce sont trois noms pour le même outil. Il a deux faces : un écran de gestion pour le bureau, et une application mobile pour les résidents.` },
        { q: 'Que montre une application de syndic aux résidents ?', a: `Ce que la résidence décide de montrer. Le plus souvent : le solde du lot, les reçus, les annonces (coupure d’eau, travaux, réunion), les réclamations avec leur état, les documents communs et les décisions des réunions. Un résident ne voit que son lot, jamais le relevé d’un voisin. Dans l’exemple construit de cette page, chaque écran enlève une question que les résidents posaient par téléphone.` },
        { q: 'Comment le logiciel calcule-t-il l’appel de charges ?', a: `Il part du budget, poste par poste, et le partage entre les lots avec une clé de répartition. Cette clé est réglée par le gestionnaire, selon le règlement de votre résidence ; le logiciel n’en impose aucune, et il accepte une clé par poste. Avant le premier envoi, on recalcule à la main l’appel de quelques lots, pour vérifier que le logiciel et le règlement disent la même chose.` },
        { q: 'Peut-on continuer à encaisser les charges en espèces ?', a: `Oui, et le logiciel doit partir de là. La personne au bureau choisit le lot et saisit le montant ; le logiciel sort un reçu numéroté, que le résident retrouve dans son application. Une erreur ne s’efface pas : elle s’annule par une ligne inverse, avec le nom de la personne et la raison. Le soir, le total saisi se compare aux espèces du tiroir.` },
        { q: 'Les résidents peuvent-ils payer leurs charges en ligne ?', a: `Là où la résidence l’a mis en place, oui : le résident paie depuis l’application, et le paiement s’enregistre seul sur son lot. Cela demande des démarches et un travail d’intégration, décrits dans une autre page de ce site. Le paiement en ligne s’ajoute aux espèces et au virement ; il ne les remplace pas.` },
        { q: 'Les résidents voient-ils les comptes de la résidence ?', a: `Ils voient ce que la résidence décide de publier. Un rapport de transparence montre ce qui a été appelé et encaissé, les dépenses par poste comparées au budget, et ce qui reste. Les factures peuvent s’ouvrir derrière chaque dépense. Montrer ou non les retards des autres lots est une décision de la résidence, selon son règlement ; le logiciel sait montrer un total sans nommer personne.` },
        { q: 'Le logiciel gère-t-il les réunions et les votes ?', a: `Il garde ce qui entoure la réunion : la convocation et l’ordre du jour, les documents à lire avant, les présences, la décision prise sur chaque point, et les tâches qui en sortent. Il peut aussi enregistrer des votes, si la résidence le veut. Les règles de vote sont celles de votre résidence : le logiciel les applique telles que vous les réglez. Ce que vaut une décision est une question juridique, en dehors de cette page.` },
        { q: 'Peut-on gérer plusieurs immeubles ou plusieurs résidences avec le même logiciel ?', a: `Oui, si le logiciel le prévoit dès le départ : la résidence, le bloc, le lot, avec un budget, des clés de répartition et des comptes séparés par résidence. Le gestionnaire a une vue d’ensemble ; chaque gardien ne voit que sa résidence. C’est une question à poser tôt, parce qu’ajouter une résidence doit être un réglage, pas un nouveau projet.` },
        { q: 'Faut-il un logiciel de syndic du marché ou un logiciel sur mesure ?', a: `Un logiciel du marché convient quand votre résidence fonctionne comme il le prévoit. Un logiciel sur mesure se justifie quand vous gérez plusieurs résidences avec des règles différentes, quand l’application doit porter votre nom, ou quand le logiciel doit se relier à ce que vous avez déjà. Essayez d’abord un logiciel du marché avec vos vraies données : ce que vous n’arrivez pas à y faire est la liste de vos besoins particuliers.` },
        { q: 'Comment passer du tableur Excel au logiciel de syndic ?', a: `En partant de lui. On rassemble la liste des lots, des propriétaires, des occupants et des soldes ; on nettoie le fichier ; on l’importe à blanc pour voir ce que le logiciel a compris ; on fixe un solde de départ par lot, vérifié avec le carnet de reçus. L’ancien fichier n’est plus modifié, mais il reste lisible. À partir d’une date annoncée, tout paiement est saisi dans le logiciel, et seulement là.` },
        { q: 'Qui peut développer un logiciel de syndic ou une application de résidence en Algérie ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre résidence se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page renvoie à des listes sourcées, qui ne classent personne : le développement de logiciel sur mesure, les entreprises informatiques et les entreprises de développement d’application en Algérie.` },
        { q: 'Combien coûte un logiciel de syndic ?', a: `Cette page ne donne aucun prix, parce qu’il dépend du nombre de résidences et de lots, des moyens de paiement, des écrans de l’application et de ce à quoi le logiciel doit se relier. Il s’écrit avant de signer, à côté de la liste de ce qui est compris. Pour comparer deux propositions, comparez d’abord ce qu’elles listent : le registre des lots, les appels de charges, les reçus, l’application des résidents, les réclamations, les rapports, et à qui appartiennent les données, le code et les comptes.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'L’information vit à cinq endroits. Un logiciel de syndic la met à un seul.' },
      { after: 7, text: 'Un ticket a un responsable, un état et une note de clôture.' },
    ],
    cta: { eyebrow: 'Le logiciel de votre résidence', title: 'Parlons de vos lots, de vos charges et de vos résidents', body: 'Envoyez trois lignes : le nombre de résidences et de lots, comment vous suivez les charges aujourd’hui, et ce que les résidents vous demandent le plus. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/logiciels-promotion-immobiliere-algerie/', kind: 'Liste', name: 'Logiciels de promotion immobilière en Algérie : la liste vérifiée' },
      { href: L.tickets, kind: 'Tickets', name: 'Logiciel de gestion de tickets : application mobile et tableau de bord' },
      { href: L.promoteur, kind: 'Promoteurs', name: 'Espace acquéreur et suivi de chantier pour un promoteur immobilier' },
      { href: L.agence, kind: 'Immobilier', name: 'Agence immobilière : organiser l’équipe au-delà de WhatsApp et de Google Sheets' },
      { href: '/blog/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire/', kind: 'Gestion locative', name: 'Logiciel de gestion locative : loyers, quittances, relances, état des lieux' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.paiement, kind: 'Paiement', name: 'Intégrer le paiement en ligne dans une application' },
      { href: L.droits, kind: 'Droits d’accès', name: 'Rôles, droits et journal d’audit : qui voit quoi' },
      { href: L.reprise, kind: 'Données', name: 'Reprendre ses données d’Excel sans rien perdre' },
      { href: L.publier, kind: 'Application mobile', name: 'Publier une application sur Google Play et l’App Store' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles' },
      { href: L.contact, kind: 'Contact', name: 'Parler du logiciel de votre résidence' },
    ] },
  },

  en: {
    kind: 'Syndic software · Residence, charges, complaints · Algeria · 2027', title: 'Syndic software in Algeria (2027): building and residence management software with a residents’ app, calls for charges and complaints, and how it is built',
    dek: 'Syndic software in Algeria: what building and residence management software does when charges are tracked in a spreadsheet and a paper receipt book, complaints get lost in a group chat and nobody can show where the money goes. The register of units, the budget and the call for charges, payments and receipts, reminders, complaints as tickets, contractors, the residents’ mobile app, what residents see of the accounts, meetings, access rights, several buildings, starting from the spreadsheet, off-the-shelf product or custom build, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '18 min read', author: 'Symloop', about: ['Syndic software', 'Condominium management software', 'Building management software', 'Residence management app', 'Residents’ app', 'Online co-ownership management software', 'Service charge software'],
    intro: [
      `**Syndic software (“logiciel syndic” in French) keeps in one place, for a building or a residence, the list of units, what each unit owes and has paid, the complaints and what happened to them, the contractors and the decisions of the meetings.** It replaces three things that do not talk to each other: the spreadsheet of charges, the paper receipt book and the group chat on a phone. It also gives residents an app where each of them reads a balance, receipts and announcements, and reports a problem in three taps.`,
      `This page is for those who manage a residential building or a gated residence in Algeria: the property developer who keeps managing the residence after delivery, the property manager, the residents’ committee. It answers those who search for “logiciel syndic”, “syndic software”, “co-ownership management software”, “syndic app” or “residence management app”, and who want to know what such software does and how it is built.`,
      `**It does not say what the law requires of a syndic, a co-owned building or a property manager: legal questions are outside this page. Where a rule matters, the software is configured with the rules of your own residence. It gives no price and promises no result; every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'Five scenes from a residence run with a spreadsheet, a receipt book and a phone', body: [
        `Here is a residence built for the example: three blocks, a manager, a guard, one person at the office. Everything in it is invented, including the numbers: it is a constructed example. Many managers will recognise their week in it.`,
      ], list: [
        `**Who is up to date?** The charges are in a spreadsheet, the payments in a receipt book. Saying who is up to date and who is three quarters behind takes half a day of ticking off, and two people do not reach the same total.`,
        `**The lift, in the group.** A resident writes that the lift of block B is out of order. The message sinks under sixty others. Three days later, somebody asks: “did anyone call the technician?”`,
        `**“Where does the money go?”** The question comes back at every meeting. The manager knows where it goes, but cannot show anything: the invoices are in a binder, the expenses in another file.`,
        `**The guard, the cleaning, the lift contractor.** Who came, when, and for what? Everything is followed from memory. When the manager is away, nobody knows whether the maintenance visit took place.`,
        `**The decisions of the meeting.** They are in somebody’s notebook. Six months later, two residents remember two different decisions.`,
      ], after: [
        `None of these scenes comes from a lack of goodwill. They come from information living in five places. Syndic software puts it in one.`,
      ] },
      { heading: 'What syndic software does: the answer in ten lines', body: [
        `Whether you call it syndic software, co-ownership management software or a residence management app, it does ten things.`,
      ], list: [
        `**A register of units.** Each flat, shop or parking space, with its owner and its occupant.`,
        `**A budget and a call for charges per unit.** The distribution key is set by the manager, according to the rules of your residence.`,
        `**Recorded payments.** Cash at the office with a numbered receipt, bank transfer, online payment where the residence has set it up.`,
        `**A statement per unit.** What was called, what was paid, what is left.`,
        `**Reminders.** Sent on a written schedule, not from one person’s memory.`,
        `**Complaints as tickets.** A photo, an owner, a status, a closing note.`,
        `**Contractors and recurring maintenance.** The guard, the cleaning, the lift contractor, with their visits.`,
        `**An app for residents.** My balance, my receipts, announcements, a complaint in three taps, documents.`,
        `**Meetings.** The agenda, the attendance, the decisions, and votes if the residence wants them.`,
        `**Roles.** The manager, the accountant, the guard, the committee and the resident do not see the same thing.`,
      ], after: [
        `**Who can build it in Algeria?** An off-the-shelf product is requested from its publisher. Software made for your residence is requested from a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a mobile app or a web platform; this page also points to sourced lists of companies, with no ranking.`,
        `Whether you searched for “syndic software”, “online co-ownership management software”, “syndic app” or “residence management app”, the rest of the page details each line, in the order in which they are put into service.`,
      ] },
      { heading: 'The register of units: the base of everything else', body: [
        `Everything starts from a correct list. As long as it is wrong, the calls for charges are wrong too.`,
      ], list: [
        `**The unit.** A flat, a shop, a parking space, a cellar. Each unit has a number, a block, a floor, and the data used to share out the charges.`,
        `**The owner and the occupant.** They are not always the same person. The software keeps both, and knows who receives the call for charges and who receives the notice of a water cut.`,
        `**Contact details.** One phone number per person, checked. It is what opens the app.`,
        `**The history.** When a unit changes owner or tenant, the previous one stays in the history, with dates. What happens to the balance is set according to the rules of your residence.`,
        `**Special units.** An empty unit, a unit still held by the developer, two units joined together. Better to plan for them than to discover them at the first reminder.`,
      ], after: [
        `For a developer who manages the residence after delivery, this register often already exists: it is the list of buyers. The page on [the buyer portal and site progress](${L.promoteur}) describes what happens before the keys are handed over; this one starts after.`,
      ] },
      { heading: 'How many units before a spreadsheet is no longer enough', body: [
        `A well-kept spreadsheet is enough for a small building. The question is up to where.`,
        `**Change the number of units: the building gains a floor every ten units, and four lines say what can still be followed by hand.**`,
      ], visual: 'immeuble', after: [
        `In this constructed example, a residence of 40 units has 30 units up to date, 7 one quarter late and 3 three quarters late or more. If charges are called every quarter, that makes 160 calls to issue, tick off and chase in the year.`,
        `At that size, in the drawing, the manager still notes by hand who has paid, and still chases every late payment. He can no longer say in one minute who is late, nor give each unit an up-to-date statement. At 120 units, none of the four jobs is done by hand any more.`,
        `These thresholds were invented for the drawing: a marker, not a measurement. What holds everywhere is the direction of the slope. The work grows with the number of units, and one person’s memory does not.`,
      ] },
      { heading: 'The budget and the call for charges, unit by unit', body: [
        `The call for charges is the amount asked of each unit for a period. The software calculates it; it does not decide it.`,
      ], list: [
        `**The budget.** The planned expenses, by heading: guarding, cleaning, lift, water and electricity of the shared areas, maintenance, contingencies.`,
        `**The distribution key.** The way each heading is shared between the units. It is set by the manager, according to the rules of your residence. The software imposes none.`,
        `**One key per heading, if your rules say so.** The lift is not necessarily shared like the guarding.`,
        `**The period.** By month, by quarter or by year: it is a setting.`,
        `**The call.** For each unit, a clear document: the period, the detail by heading, the amount, what was still owed before, and how to pay.`,
        `**Exceptional calls.** A repair decided at a meeting gives a separate call, with its own follow-up.`,
      ], after: [
        `A good test before going live: recalculate by hand the call of a few units, and compare with what the software produces. As long as the two do not agree, it is sent to nobody.`,
        `Which key to apply, and who decides it, are questions for your rules and your advisers. They are outside this page.`,
      ] },
      { heading: 'Payments: cash at the office, bank transfer, online payment', body: [
        `In many residences, people pay in cash at the manager’s office. The software has to start from there, not from a world where everybody pays by card.`,
      ], list: [
        `**Cash, with a numbered receipt.** The person at the office picks the unit and types the amount. The software issues a receipt whose number follows the previous one. The resident finds it in the app.`,
        `**Bank transfer.** It is recorded with its reference, then matched against the bank statement.`,
        `**Online payment.** Where the residence has set it up, the resident pays from the app and the payment records itself. What this takes is described here: [integrating online payment into an application](${L.paiement}).`,
        `**Partial payment.** A resident pays part of it. The software records it and shows what is left.`,
        `**Corrections.** A typing mistake is not erased: it is cancelled by a reverse line, with the name of the person and the reason.`,
        `**The day’s cash.** In the evening, the total of cash recorded is compared with what is in the drawer.`,
      ], after: [
        `From there comes the statement per unit: one page, with each call, each payment, the date, the receipt number and the balance. It is what answers the first scene. The manager knows in one minute who is up to date, and each resident reads the same page as the manager.`,
      ] },
      { heading: 'Reminders: regular, polite, and never forgotten', body: [
        `Chasing a neighbour is awkward. That is why reminders fall behind, and then why the arrears become hard to catch up.`,
      ], list: [
        `**A written schedule.** A reminder before the due date, another after, then a message from the manager. The number of reminders and the days between them are chosen.`,
        `**The right channel.** A notification in the app, an SMS or a message. The choice has its own page: [which channel for which message](${L.notifs}).`,
        `**The same tone for everyone.** The message is written once, reread, and sent to all in the same way.`,
        `**The statement attached.** The reminder shows what is owed and since when. It is argued about less.`,
        `**A stop.** As soon as a payment is recorded, the reminders stop. Nothing irritates more than a reminder received after paying.`,
        `**A person for the long cases.** When arrears last, the software warns the manager. What follows is a conversation, not an automatic message.`,
      ], after: [
        `What the residence does about arrears that last depends on its rules and, if needed, on legal advice. The software gives the facts: the dates, the amounts, the reminders sent.`,
      ] },
      { heading: 'Complaints: a ticket, not a message in a group', body: [
        `Lift, water pump, lighting, cleaning, parking: in a group chat, a complaint has neither an owner nor an end. In the software, it becomes a ticket.`,
        `**Choose a complaint: the drawing shows its path, from the resident’s phone to the contractor, then to the closing note.**`,
      ], visual: 'parcours', after: [
        `**The resident** opens the app, picks a category, takes a photo, sends. Three taps. There is no need to know who looks after the lift.`,
        `**The manager** receives the ticket already filed, with the block and the unit. The manager assigns it to one person: the guard, or an outside contractor. From then on the ticket has an owner.`,
        `**The contractor** notes the visit and what was found. When it is finished, a closing note is written, with a photo if it helps. The resident reads it and confirms.`,
        `In the constructed example of the drawing, the lift and the water leak are marked urgent, and the residents affected receive an announcement. The landing light waits for the guard’s weekly round. The categories, and what counts as urgent, are set in your residence.`,
        `The statuses of a ticket, the priorities and the deadlines a team sets itself are detailed on a separate page: [ticket management software](${L.tickets}).`,
      ] },
      { heading: 'Contractors and recurring maintenance', body: [
        `Part of the work of a residence does not come from complaints. It comes back by itself, on fixed dates.`,
      ], list: [
        `**The contractor’s record.** The lift contractor, the cleaning company, the gardener, the plumber: who to call, for what, and what was agreed.`,
        `**Due dates.** A contract that ends, a visit to plan: the software warns before the date, not after.`,
        `**Visits.** Each maintenance visit is recorded, with the date and what was done. The guard can confirm it from a phone.`,
        `**Rounds.** The guard follows a list: lighting, doors, bin room, parking. What is ticked stays. What is reported becomes a ticket.`,
        `**Expenses.** Each contractor invoice is attached to a budget heading. This is what will make it possible to show where the money goes.`,
        `**The history per piece of equipment.** The lift of block B, the water pump: every breakdown and every visit, one after the other. It soon shows what breaks down too often.`,
      ], after: [
        `None of this takes complicated technology. It takes the visit being recorded the same day, by the person who saw it.`,
      ] },
      { heading: 'The residents’ mobile app: what it shows', body: [
        `For residents, syndic software is an app on their phone. It does not need to do everything. It has to answer the questions they ask by phone today.`,
        `**Switch the screens on one by one: the phone fills in, and each screen takes one question away from the manager.**`,
      ], visual: 'appli', after: [
        `**My balance** answers “how much do I owe?”. **My receipts** answers “did you get my payment?”. **Announcements** say why the water is off, and until when. **Complaints** show where the ticket stands. **Documents** give the rules and the minutes. **Meeting decisions** stay readable by all.`,
        `Three things make a residents’ app one that gets opened. You enter it with your phone number and a code received by SMS, with no password to remember. It exists in Arabic and in French. And it keeps the last balance on screen when the network is weak.`,
        `The app is published on Google Play and on the App Store, with accounts opened in the name of whoever manages the residence. The steps are here: [how to publish an app](${L.publier}). A resident without a smartphone keeps the office and the paper receipt: the software serves both.`,
        `The six screens of the drawing are a constructed example. A residence can start with three.`,
      ] },
      { heading: 'What residents see of the accounts: the transparency report', body: [
        `“Where does the money go?” is not an accusation. It is a question with no visible answer. The software can give one, provided you decide what is shown.`,
      ], list: [
        `**What came in.** The total called and the total collected over the period.`,
        `**What went out, by heading.** Guarding, cleaning, lift, water and electricity, repairs. Each heading is compared with the budget.`,
        `**The documents.** Behind each expense, the invoice can be opened, if the residence decides so.`,
        `**What is left.** The balance of the residence on the date of the report.`,
        `**The share paid.** The share of the charges called that has been collected, for the whole residence.`,
      ], after: [
        `One decision remains that is not technical: do residents see the arrears of the other units? The software can show a total without naming anyone, or show nothing. Your residence decides, according to its rules.`,
        `A report published on a fixed date, always in the same form, does more for trust than a long explanation at a meeting.`,
      ] },
      { heading: 'Meetings: agenda, attendance, decisions, and votes if the residence wants them', body: [
        `The software does not hold the meeting. It keeps what was said there, so that nobody has to remember it.`,
      ], list: [
        `**The notice.** The date, the place and the agenda go to all units, in the app and by message.`,
        `**The documents.** The proposed budget, the quotes, the report for the period: everyone can read them beforehand.`,
        `**Attendance.** Who came, who was represented. The list is ticked on the spot.`,
        `**Decisions.** Each item of the agenda receives its decision, written in one sentence, with the date.`,
        `**Votes, if the residence wants them.** The software can record a vote, on the spot or in the app. The voting rules are those of your residence: it applies them as you set them.`,
        `**Follow-up.** A decision that calls for work becomes a task, with an owner. At the next meeting, you see what was done.`,
      ], after: [
        `What a decision is worth, and how a meeting must be held, are matters for your rules and your advisers. This page only talks about the tool.`,
      ] },
      { heading: 'Who sees what: manager, accountant, guard, committee, resident', body: [
        `One system does not mean everybody sees everything. Each role has its screen.`,
      ], list: [
        `**The manager.** Everything: the units, the calls, the payments, the tickets, the contractors, the settings.`,
        `**The accountant, or the person at the office.** The payments, the receipts, the statements, the day’s cash. Not the settings.`,
        `**The guard.** The rounds, the tickets assigned to the guard, the announcements. No balance.`,
        `**The residents’ committee.** The reports, the expenses by heading, the open tickets, the decisions. What it sees of the balances per unit is decided.`,
        `**The resident.** Their unit, their balance, their receipts, their complaints, the announcements and the shared documents. Never a neighbour’s statement.`,
        `**The contractor.** Only the tickets assigned to them, if they have access.`,
      ], after: [
        `Two things go with roles. A log, which keeps who recorded, corrected or cancelled what. And a rule for departures: the day a person leaves the job, their access closes.`,
        `The detail is here: [roles, rights and audit log](${L.droits}).`,
      ] },
      { heading: 'Several buildings, several residences, one system', body: [
        `A developer often manages several residences. A property manager manages them for several clients. The software has to plan for it from the first day.`,
      ], list: [
        `**Three levels.** The residence, the block, the unit.`,
        `**Settings per residence.** Each residence has its budget, its distribution keys, its call period, its complaint categories.`,
        `**Separate accounts.** The money of one residence never mixes with that of another, neither on the screens nor in the reports.`,
        `**Teams per residence.** The guard of one does not see the tickets of the other.`,
        `**An overview for the manager.** The share paid, the open tickets and the due dates of all residences, on one screen.`,
        `**One resident, several units.** Someone who owns two flats in two residences sees them in the same app.`,
      ], after: [
        `Adding a residence should be a setting, not a new project. It is a question to ask early, of a publisher as of a developer.`,
      ] },
      { heading: 'Starting from the spreadsheet you already have', body: [
        `Nobody starts from nothing. There is a spreadsheet, sometimes several, and a receipt book. Going live starts with them.`,
        `Taking over data from a spreadsheet has its own page: [moving your data out of Excel without losing anything](${L.reprise}). Here are the six steps for a residence.`,
      ], ordered: [
        `**Gather.** The list of units, the owners and the occupants, the phone numbers, the balances.`,
        `**Clean.** A unit written in three ways, the same person twice, an incomplete phone number. This is corrected in the spreadsheet, before the import.`,
        `**Do a dry-run import.** The software reads the file and shows what it understood, without saving anything. You correct, you start again.`,
        `**Set an opening balance.** For each unit, an amount on a date. It is the most delicate point: it is checked unit by unit, against the receipt book, and it is approved by whoever answers for the accounts.`,
        `**Keep the old file.** It is no longer edited, but it stays readable. You go back to it the day something is disputed.`,
        `**Announce the date.** From a given day, every payment is recorded in the software, and only there.`,
      ] },
      { heading: 'Off-the-shelf syndic software or custom software: how to decide', body: [
        `Ready-made syndic software exists, and it is also possible to have one built. This page names none: we cannot check them for you. Here is how to decide.`,
      ], list: [
        `**An off-the-shelf product fits** when your residence works the way it expects: its distribution keys, its means of payment, its language, its way of numbering receipts.`,
        `**It fits less** when you have to work around it every day: no Arabic, no cash payment with a receipt, no online payment usable where you are, one residence per account.`,
        `**Custom software is justified** when you manage several residences with different rules, when the residents’ app carries your name, or when the software has to connect to what you already have: a developer’s list of buyers, an accounting program, an access control system.`,
        `**It is not justified** for a single small building whose spreadsheet is well kept.`,
      ], after: [
        `Before choosing, try an off-the-shelf product with your real data: a few units, one period, a few payments, one complaint. What you cannot manage to do in it is the list of your particular needs.`,
        `Also ask who owns the data, and how you get it back the day you change tools. The question is covered in full here: [custom or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: seven mistakes', body: [
        `They are not about technology. They are about the way the software enters the residence.`,
      ], list: [
        `**Nobody answers for the data.** Several people type, none checks. It takes a name: the person who says, every week, that the balances are right.`,
        `**Balances nobody trusts.** One wrong opening balance, and every resident disputes theirs. Trust is won or lost with the first statements.`,
        `**Two places for the same payment.** The spreadsheet carries on “just in case”. Very quickly, the two no longer say the same thing.`,
        `**An app nobody opens.** It asks for a complicated password, it exists in one language only, and it shows nothing new. Residents go back to the phone.`,
        `**Tickets with no closing.** The problem is repaired, but the ticket stays open. The list swells, and nobody reads it any more.`,
        `**Putting everything into service the same day.** Charges, tickets, meetings and the app all at once. One part that works is better than four that half work.`,
        `**Rules left to the software.** A default distribution key or default voting rules that nobody reread. Each rule is set according to the rules of your residence.`,
      ] },
      { heading: 'Where to start: the order of going live', body: [
        `You do not put everything into service at once. Here is an order that makes sense for a residence; it adapts to yours.`,
        `Each step ends with the same check: does what the software says match what the office says?`,
      ], ordered: [
        `**The register of units.** Correct, complete, approved.`,
        `**The opening balances and the payments.** The office records each payment in the software, and issues its receipts from there.`,
        `**The first call for charges.** Calculated by the software, checked by hand on a few units, then sent.`,
        `**The residents’ app, with few screens.** My balance, my receipts, announcements.`,
        `**Complaints.** Once residents are used to opening the app, the group chat can give way to tickets.`,
        `**The transparency report and the meetings.** They come last, because they read everything that comes before.`,
      ] },
      { heading: 'The best syndic software and the best companies to build one: how to judge', body: [
        `Which is the best syndic software in Algeria, and which is the best company to build one? We rank nobody here, and we name no product: the answer depends on your residence. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[IT companies in Algeria](${L.listIt}): to get a picture of the country’s software companies.`,
        `[App development companies in Algeria](${L.listApp}): for the residents’ mobile app, with delivered apps that can be checked.`,
        `[Property websites and apps in Algeria](${L.listImmo}): listing sites, not syndic software; the list shows what already exists around property.`,
      ], after: [
        `To judge a product or a provider, seven questions are worth more than a ranking.`,
      ], ordered: [
        `**Can the distribution key be set, heading by heading?** Ask for a demonstration with your own rules.`,
        `**Does a cash payment produce a numbered receipt?** And can a mistake be corrected without erasing anything?`,
        `**Does each unit have a readable statement?** Show it to a resident: is it understood without explanation?`,
        `**Does the app exist in Arabic and in French?** And does it open with a phone number?`,
        `**Does a complaint have an owner and a closing note?** Follow one from start to finish.`,
        `**Can a residence be added without a new project?** Watch it being done in front of you.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your residence’s software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Custom syndic software takes management software for the office, a mobile app for the residents and a web space for the reports. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The units, the distribution keys, the means of payment and the screens of the app are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If an off-the-shelf syndic product already covers your need, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of residences and units, how you follow the charges today, and what residents ask you most. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is syndic software?', a: `It is software that keeps in one place the list of units of a building or a residence, what each unit owes and has paid, the complaints and what happened to them, the contractors and the decisions of the meetings. It is also called co-ownership management software or a residence management app: three names for the same tool. It has two sides: a management screen for the office, and a mobile app for the residents.` },
        { q: 'What does a syndic app show residents?', a: `What the residence decides to show. Most often: the balance of the unit, the receipts, the announcements (water cut, works, meeting), the complaints with their status, the shared documents and the decisions of the meetings. A resident only sees their own unit, never a neighbour’s statement. In the constructed example on this page, each screen removes one question residents used to ask by phone.` },
        { q: 'How does the software calculate the call for charges?', a: `It starts from the budget, heading by heading, and shares it between the units with a distribution key. That key is set by the manager, according to the rules of your residence; the software imposes none, and it accepts one key per heading. Before the first sending, the call of a few units is recalculated by hand, to check that the software and the rules say the same thing.` },
        { q: 'Can charges still be collected in cash?', a: `Yes, and the software has to start from there. The person at the office picks the unit and types the amount; the software issues a numbered receipt, which the resident finds in the app. A mistake is not erased: it is cancelled by a reverse line, with the name of the person and the reason. In the evening, the total recorded is compared with the cash in the drawer.` },
        { q: 'Can residents pay their charges online?', a: `Where the residence has set it up, yes: the resident pays from the app, and the payment records itself on the unit. This takes some formalities and integration work, described on another page of this site. Online payment is added to cash and bank transfer; it does not replace them.` },
        { q: 'Do residents see the accounts of the residence?', a: `They see what the residence decides to publish. A transparency report shows what was called and collected, the expenses by heading compared with the budget, and what is left. The invoices can be opened behind each expense. Whether to show the arrears of other units is a decision of the residence, according to its rules; the software can show a total without naming anyone.` },
        { q: 'Does the software handle meetings and votes?', a: `It keeps what surrounds the meeting: the notice and the agenda, the documents to read beforehand, the attendance, the decision taken on each item, and the tasks that come out of it. It can also record votes, if the residence wants them. The voting rules are those of your residence: the software applies them as you set them. What a decision is worth is a legal question, outside this page.` },
        { q: 'Can several buildings or several residences be managed with the same software?', a: `Yes, if the software plans for it from the start: the residence, the block, the unit, with a budget, distribution keys and separate accounts per residence. The manager has an overview; each guard only sees their own residence. It is a question to ask early, because adding a residence should be a setting, not a new project.` },
        { q: 'Off-the-shelf syndic software or custom software?', a: `An off-the-shelf product fits when your residence works the way it expects. Custom software is justified when you manage several residences with different rules, when the app has to carry your name, or when the software has to connect to what you already have. Try an off-the-shelf product first with your real data: what you cannot manage to do in it is the list of your particular needs.` },
        { q: 'How do you move from an Excel spreadsheet to syndic software?', a: `By starting from it. You gather the list of units, owners, occupants and balances; you clean the file; you do a dry-run import to see what the software understood; you set an opening balance per unit, checked against the receipt book. The old file is no longer edited, but it stays readable. From an announced date, every payment is recorded in the software, and only there.` },
        { q: 'Who can build syndic software or a residence app in Algeria?', a: `An off-the-shelf product is requested from its publisher. Software made for your residence is requested from a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app or a web platform. This page points to sourced lists that rank nobody: custom software development, IT companies and app development companies in Algeria.` },
        { q: 'How much does syndic software cost?', a: `This page gives no price, because it depends on the number of residences and units, the means of payment, the screens of the app and what the software has to connect to. It is written down before signing, next to the list of what is included. To compare two proposals, first compare what they list: the register of units, the calls for charges, the receipts, the residents’ app, the complaints, the reports, and who owns the data, the code and the accounts.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Information lives in five places. Syndic software puts it in one.' },
      { after: 7, text: 'A ticket has an owner, a status and a closing note.' },
    ],
    cta: { eyebrow: 'The software of your residence', title: 'Let’s talk about your units, your charges and your residents', body: 'Send three lines: the number of residences and units, how you follow the charges today, and what residents ask you most. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/logiciels-promotion-immobiliere-algerie/', kind: 'List', name: 'Property development software in Algeria: the verified list' },
      { href: L.tickets, kind: 'Tickets', name: 'Ticket management software: mobile app and dashboard' },
      { href: L.promoteur, kind: 'Developers', name: 'Buyer portal and site progress for a property developer' },
      { href: L.agence, kind: 'Property', name: 'Property agency: organising the team beyond WhatsApp and Google Sheets' },
      { href: '/blog/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire/', kind: 'Rentals', name: 'Rental management software: rents, receipts, reminders, inventories' },
      { href: L.choisir, kind: 'Custom software', name: 'Custom or existing software: how to choose' },
      { href: L.paiement, kind: 'Payment', name: 'Integrating online payment into an application' },
      { href: L.droits, kind: 'Access rights', name: 'Roles, rights and audit log: who sees what' },
      { href: L.reprise, kind: 'Data', name: 'Moving your data out of Excel without losing anything' },
      { href: L.publier, kind: 'Mobile app', name: 'Publishing an app on Google Play and the App Store' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.mobile, kind: 'Services', name: 'Mobile apps' },
      { href: L.contact, kind: 'Contact', name: 'Talk about the software of your residence' },
    ] },
  },

  ar: {
    kind: `برنامج السانديك · الإقامة، الأعباء، الشكاوى · الجزائر · ${I(2027)}`, title: 'برنامج السانديك وتسيير الملكية المشتركة في الجزائر (2027): تطبيق السكان، وطلبات الأعباء، والشكاوى، وكيف يُبنى',
    dek: 'برنامج السانديك في الجزائر: ماذا يفعل برنامج تسيير الملكية المشتركة أو الإقامة السكنية حين تُتابَع الأعباء في جدول ودفتر وصولات، وتضيع الشكاوى في مجموعة محادثة، ولا يستطيع أحد أن يُظهر أين تذهب الأموال. سجلّ الحصص، والميزانية وطلب الأعباء، والمدفوعات والوصولات، والتذكيرات، والشكاوى في شكل تذاكر، والمتعاملون، وتطبيق الجوال للسكان، وما يرونه من الحسابات، والاجتماعات، وصلاحيات الدخول، وعدة عمارات، والانطلاق من الجدول، وبرنامج جاهز أم على المقاس، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(18)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج السانديك', 'برنامج تسيير الملكية المشتركة', 'تطبيق السانديك', 'تطبيق تسيير الإقامة السكنية', 'تطبيق السكان', 'أعباء الملكية المشتركة'],
    intro: [
      `**برنامج السانديك: هو برنامج يحفظ في مكان واحد، لعمارة أو لإقامة سكنية، قائمة الحصص، وما على كل حصة وما دفعته، والشكاوى وما آلت إليه، والمتعاملين، وقرارات الاجتماعات.** وهو يعوّض ثلاثة أشياء لا يكلّم أحدها الآخر: جدول الأعباء، ودفتر الوصولات الورقي، ومجموعة المحادثة على الهاتف. ويعطي السكان أيضاً تطبيقاً يقرأ فيه كل واحد رصيده ووصولاته والإعلانات، ويبلّغ عن مشكل بثلاث لمسات.`,
      `هذه الصفحة موجّهة إلى من يسيّر عمارة أو إقامة سكنية مغلقة في الجزائر: المرقّي العقاري الذي يواصل تسيير الإقامة بعد التسليم، والمسيّر أو متصرف الأملاك، ولجنة السكان. وهي تجيب من يبحث عن «برنامج السانديك» أو «برنامج تسيير الملكية المشتركة» أو «تطبيق السانديك» أو «تطبيق تسيير الإقامة السكنية»، ويريد أن يعرف ماذا يفعل برنامج كهذا وكيف يُبنى.`,
      `**وهي لا تقول ما الذي يطلبه القانون من السانديك أو من الملكية المشتركة أو من متصرف الأملاك: المسائل القانونية خارج هذه الصفحة. وحيث تهمّ قاعدة، يُضبط البرنامج حسب نظام إقامتكم. ولا تعطي أي سعر ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'خمسة مشاهد من إقامة تُسيَّر بالجدول ودفتر الوصولات والهاتف', body: [
        `هذه إقامة مبنية من أجل المثال: ثلاث عمارات، ومسيّر، وحارس، وشخص في المكتب. كل ما فيها مخترَع، حتى الأرقام: هي مثال مركّب. وسيتعرّف مسيّرون كثيرون على أسبوعهم فيها.`,
      ], list: [
        `**من سدّد ومن تأخر؟** الأعباء في جدول، والمدفوعات في دفتر وصولات. ولمعرفة من سدّد ومن تأخر بثلاثة ثلاثيات، يلزم نصف يوم من المراجعة، ولا يصل شخصان إلى المجموع نفسه.`,
        `**المصعد، في المجموعة.** يكتب ساكن أن مصعد العمارة ب معطَّل. ثم تغيب الرسالة تحت ستين رسالة أخرى. وبعد ثلاثة أيام، يسأل أحدهم: «هل اتصل أحد بالتقني؟»`,
        `**«أين تذهب الأموال؟»** يعود السؤال في كل اجتماع. المسيّر يعرف أين تذهب، لكنه لا يستطيع أن يُظهر شيئاً: الفواتير في ملف ورقي، والمصاريف في ملف آخر.`,
        `**الحارس، والتنظيف، وتقني المصاعد.** من مرّ، ومتى، ولماذا؟ كل شيء يُتابَع من الذاكرة. وحين يغيب المسيّر، لا أحد يعرف هل تمّت زيارة الصيانة.`,
        `**قرارات الاجتماع.** هي في دفتر أحدهم. وبعد ستة أشهر، يتذكر ساكنان قرارين مختلفين.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه نقص في حسن النية. سببها أن المعلومة تعيش في خمسة أماكن. وبرنامج السانديك يضعها في مكان واحد.`,
      ] },
      { heading: 'ماذا يفعل برنامج السانديك: الجواب في عشرة أسطر', body: [
        `سواء سمّيتموه برنامج السانديك، أو برنامج تسيير الملكية المشتركة، أو تطبيق تسيير الإقامة، فهو يقوم بعشرة أشياء.`,
      ], list: [
        `**سجلّ للحصص.** كل شقة أو محل أو موقف سيارة، مع مالكه وشاغله.`,
        `**ميزانية وطلب أعباء لكل حصة.** مفتاح التوزيع يضبطه المسيّر، حسب نظام إقامتكم.`,
        `**مدفوعات مسجَّلة.** نقداً في المكتب بوصل مرقَّم، أو بتحويل بنكي، أو بالدفع الإلكتروني حيث وضعته الإقامة.`,
        `**كشف حساب لكل حصة.** ما طُلب، وما دُفع، وما بقي.`,
        `**تذكيرات.** تُرسَل حسب وتيرة مكتوبة، لا حسب ذاكرة شخص.`,
        `**شكاوى في شكل تذاكر.** صورة، ومسؤول، وحالة، وملاحظة إغلاق.`,
        `**المتعاملون والصيانة الدورية.** الحارس، والتنظيف، وتقني المصاعد، مع زياراتهم.`,
        `**تطبيق للسكان.** رصيدي، ووصولاتي، والإعلانات، وشكوى بثلاث لمسات، والوثائق.`,
        `**الاجتماعات.** جدول الأعمال، والحضور، والقرارات، والتصويت إن أرادته الإقامة.`,
        `**أدوار.** المسيّر والمحاسب والحارس واللجنة والساكن لا يرون الشيء نفسه.`,
      ], after: [
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لإقامتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر للشركات، دون ترتيب.`,
        `سواء بحثتم عن «برنامج السانديك» أو «برنامج تسيير الملكية المشتركة» أو «تطبيق السانديك» أو «تطبيق تسيير الإقامة السكنية»، فبقية الصفحة تفصّل كل سطر، بالترتيب الذي يوضع به في الخدمة.`,
      ] },
      { heading: 'سجلّ الحصص: أساس كل ما يأتي بعده', body: [
        `كل شيء يبدأ من قائمة صحيحة. وما دامت خاطئة، فطلبات الأعباء خاطئة أيضاً.`,
      ], list: [
        `**الحصة.** شقة، أو محل تجاري، أو موقف سيارة، أو قبو. لكل حصة رقم، وعمارة، وطابق، والمعطيات التي تُوزَّع بها الأعباء.`,
        `**المالك والشاغل.** ليسا دائماً الشخص نفسه. البرنامج يحفظ الاثنين، ويعرف من يتلقى طلب الأعباء ومن يتلقى إعلان قطع الماء.`,
        `**معلومات الاتصال.** رقم هاتف لكل شخص، متحقَّق منه. وهو الذي يفتح التطبيق.`,
        `**السجلّ.** حين يتغيّر مالك الحصة أو مستأجرها، يبقى السابق في السجلّ مع تواريخه. وما يحدث للرصيد يُضبط حسب نظام إقامتكم.`,
        `**الحصص الخاصة.** حصة فارغة، أو حصة ما زالت عند المرقّي، أو حصتان مضمومتان. الأفضل توقّعها بدل اكتشافها عند أول تذكير.`,
      ], after: [
        `عند المرقّي الذي يسيّر الإقامة بعد التسليم، هذا السجلّ موجود غالباً: هو قائمة المشترين. والصفحة الخاصة بـ[فضاء المشتري ومتابعة الورشة](${L.promoteur}) تصف ما يحدث قبل تسليم المفاتيح؛ وهذه الصفحة تبدأ بعده.`,
      ] },
      { heading: 'من كم حصة لا يعود الجدول كافياً', body: [
        `الجدول المضبوط يكفي عمارة صغيرة. والسؤال هو: إلى أي حد.`,
        `**غيّروا عدد الحصص: تزيد العمارة طابقاً كل عشر حصص، وأربعة أسطر تقول ما الذي ما زال يُتابَع باليد.**`,
      ], visual: 'immeuble', after: [
        `في هذا المثال المركّب، إقامة من ${I(40)} حصة فيها ${I(30)} حصة بلا تأخير، و${I(7)} متأخرة بثلاثي واحد، و${I(3)} متأخرة بثلاثة ثلاثيات أو أكثر. وإذا كان طلب الأعباء كل ثلاثي، فهذه ${I(160)} طلباً تُصدَر وتُراجَع ويُذكَّر بها في السنة.`,
        `وبهذا الحجم، في الرسم، ما زال المسيّر يسجّل باليد من دفع، وما زال يذكّر كل متأخر. لكنه لا يستطيع أن يقول في دقيقة واحدة من المتأخر، ولا أن يعطي كل حصة كشف حساب محدَّثاً. ومع ${I(120)} حصة، لا يبقى أي عمل من الأعمال الأربعة ممكناً باليد.`,
        `هذه العتبات مخترَعة من أجل الرسم: علامة تقريبية وليست قياساً. وما يصحّ في كل مكان هو اتجاه المنحنى. العمل يكبر مع عدد الحصص، وذاكرة الشخص لا تكبر.`,
      ] },
      { heading: 'الميزانية وطلب الأعباء، حصة بحصة', body: [
        `طلب الأعباء، ويسمّيه بعضهم نداء الأموال، هو المبلغ المطلوب من كل حصة عن فترة. البرنامج يحسبه؛ ولا يقرّره.`,
      ], list: [
        `**الميزانية.** المصاريف المتوقَّعة، باباً باباً: الحراسة، والتنظيف، والمصعد، وماء وكهرباء الأجزاء المشتركة، والصيانة، والطوارئ.`,
        `**مفتاح التوزيع.** طريقة تقسيم كل باب بين الحصص. يضبطه المسيّر، حسب نظام إقامتكم. والبرنامج لا يفرض أي مفتاح.`,
        `**مفتاح لكل باب، إن نصّ نظامكم على ذلك.** المصعد لا يُقسَّم بالضرورة مثل الحراسة.`,
        `**الفترة.** شهرياً، أو كل ثلاثي، أو سنوياً: هذا إعداد.`,
        `**الطلب.** لكل حصة وثيقة واضحة: الفترة، والتفصيل باباً باباً، والمبلغ، وما كان باقياً من قبل، وكيف يُدفع.`,
        `**الطلبات الاستثنائية.** إصلاح يُقرَّر في اجتماع يعطي طلباً مستقلاً، له متابعته الخاصة.`,
      ], after: [
        `اختبار جيد قبل بدء التشغيل: أعيدوا حساب طلب بضع حصص باليد، وقارنوه بما يُخرجه البرنامج. وما دام الاثنان لا يتفقان، لا يُرسَل إلى أحد.`,
        `أيّ مفتاح يُطبَّق، ومن يقرّره، سؤالان لنظامكم ولمستشاريكم. وهما خارج هذه الصفحة.`,
      ] },
      { heading: 'المدفوعات: نقداً في المكتب، أو بتحويل بنكي، أو بالدفع الإلكتروني', body: [
        `في إقامات كثيرة، يُدفع نقداً في مكتب المسيّر. وعلى البرنامج أن ينطلق من هنا، لا من عالم يدفع فيه الجميع بالبطاقة.`,
      ], list: [
        `**النقد، بوصل مرقَّم.** يختار الشخص في المكتب الحصة ويُدخل المبلغ. فيُخرج البرنامج وصلاً رقمه يتبع الرقم السابق. ويجده الساكن في تطبيقه.`,
        `**التحويل البنكي.** يُسجَّل بمرجعه، ثم يُطابَق مع كشف البنك.`,
        `**الدفع الإلكتروني.** حيث وضعته الإقامة، يدفع الساكن من التطبيق ويُسجَّل الدفع وحده. وما يتطلبه ذلك موصوف هنا: [إدماج الدفع الإلكتروني في تطبيق](${L.paiement}).`,
        `**الدفع الجزئي.** يدفع ساكن جزءاً. البرنامج يسجّله ويُظهر ما بقي.`,
        `**التصحيح.** خطأ الإدخال لا يُمحى: يُلغى بسطر معاكس، مع اسم الشخص والسبب.`,
        `**صندوق اليوم.** في المساء، يُقارَن مجموع النقد المسجَّل بما في الدرج.`,
      ], after: [
        `ومن هنا يخرج كشف الحساب لكل حصة: صفحة واحدة، فيها كل طلب، وكل دفع، والتاريخ، ورقم الوصل، والرصيد. وهو الذي يجيب عن المشهد الأول. يعرف المسيّر في دقيقة واحدة من سدّد، ويقرأ كل ساكن الصفحة نفسها التي يقرؤها المسيّر.`,
      ] },
      { heading: 'التذكيرات: منتظمة، ومهذَّبة، ولا تُنسى', body: [
        `تذكير الجار محرج. ولهذا تتأخر التذكيرات، ثم يصير التأخر صعب التدارك.`,
      ], list: [
        `**وتيرة مكتوبة.** تذكير قبل الأجل، وآخر بعده، ثم رسالة من المسيّر. وعدد التذكيرات والأيام بينها تُختار.`,
        `**القناة المناسبة.** إشعار في التطبيق، أو رسالة ${I('SMS')}، أو رسالة في تطبيق محادثة. وللاختيار صفحته: [أي قناة لأي رسالة](${L.notifs}).`,
        `**النبرة نفسها للجميع.** تُكتب الرسالة مرة واحدة، وتُراجَع، وتُرسَل إلى الجميع بالطريقة نفسها.`,
        `**كشف الحساب مرفق.** التذكير يُظهر ما هو مستحق ومنذ متى. فيقلّ النقاش حوله.`,
        `**توقف.** ما إن يُسجَّل دفع حتى تتوقف التذكيرات. ولا شيء يزعج أكثر من تذكير يصل بعد الدفع.`,
        `**شخص للحالات الطويلة.** حين يطول التأخر، ينبّه البرنامج المسيّر. وما يأتي بعد ذلك محادثة، لا رسالة آلية.`,
      ], after: [
        `ما تفعله الإقامة أمام تأخر يطول يتوقف على نظامها، وعند الحاجة على استشارة قانونية. والبرنامج يعطي الوقائع: التواريخ، والمبالغ، والتذكيرات المرسَلة.`,
      ] },
      { heading: 'الشكاوى: تذكرة، لا رسالة في مجموعة', body: [
        `المصعد، ومضخة الماء، والإنارة، والتنظيف، وموقف السيارات: في مجموعة محادثة، الشكوى بلا مسؤول وبلا نهاية. وفي البرنامج، تصير تذكرة.`,
        `**اختاروا شكوى: يُظهر الرسم مسارها، من هاتف الساكن إلى المتدخّل، ثم إلى ملاحظة الإغلاق.**`,
      ], visual: 'parcours', after: [
        `**الساكن** يفتح التطبيق، ويختار صنفاً، ويلتقط صورة، ويرسل. ثلاث لمسات. وليس عليه أن يعرف من يهتم بالمصعد.`,
        `**المسيّر** يستلم التذكرة مصنَّفة، مع العمارة والحصة. ويسندها إلى شخص واحد: الحارس، أو متعامل خارجي. ومنذ تلك اللحظة، للتذكرة مسؤول.`,
        `**المتدخّل** يسجّل مروره وما وجده. وحين ينتهي، يكتب ملاحظة إغلاق، مع صورة إن كانت تفيد. فيقرؤها الساكن ويؤكد.`,
        `في المثال المركّب في الرسم، المصعد وتسرّب الماء مصنَّفان مستعجلين، ويتلقى السكان المعنيون إعلاناً. أما إنارة الطابق فتنتظر جولة الحارس الأسبوعية. والأصناف، وما يُعَدّ مستعجلاً، تُضبط في إقامتكم.`,
        `حالات التذكرة، والأولويات، والآجال التي يحددها الفريق لنفسه مفصَّلة في صفحة مستقلة: [برنامج إدارة التذاكر](${L.tickets}).`,
      ] },
      { heading: 'المتعاملون والصيانة الدورية', body: [
        `جزء من عمل الإقامة لا يأتي من الشكاوى. يعود وحده، في تواريخ محددة.`,
      ], list: [
        `**بطاقة المتعامل.** تقني المصاعد، وشركة التنظيف، والبستاني، والسبّاك: بمن يُتَّصل، ولماذا، وما الذي اتُّفق عليه.`,
        `**الآجال.** عقد ينتهي، أو زيارة تُبرمَج: البرنامج ينبّه قبل التاريخ، لا بعده.`,
        `**الزيارات.** كل زيارة صيانة تُسجَّل، مع التاريخ وما أُنجز. ويستطيع الحارس تأكيدها من هاتفه.`,
        `**الجولات.** يتبع الحارس قائمة: الإنارة، والأبواب، ومكان النفايات، وموقف السيارات. ما يؤشّر عليه يبقى. وما يبلّغ عنه يصير تذكرة.`,
        `**المصاريف.** كل فاتورة متعامل تُربَط بباب من الميزانية. وهذا ما سيسمح بإظهار أين تذهب الأموال.`,
        `**السجلّ لكل تجهيز.** مصعد العمارة ب، ومضخة الماء: كل الأعطال وكل الزيارات، متتالية. فيظهر بسرعة ما يتعطل أكثر من اللازم.`,
      ], after: [
        `لا شيء من هذا يحتاج إلى تقنية معقدة. يحتاج إلى أن تُسجَّل الزيارة في اليوم نفسه، على يد من رآها.`,
      ] },
      { heading: 'تطبيق الجوال للسكان: ماذا يعرض', body: [
        `بالنسبة إلى السكان، برنامج السانديك تطبيق على هاتفهم. لا يحتاج إلى أن يفعل كل شيء. عليه أن يجيب عن الأسئلة التي يطرحونها اليوم بالهاتف.`,
        `**فعّلوا الشاشات واحدة واحدة: يمتلئ الهاتف، وكل شاشة تزيل سؤالاً عن المسيّر.**`,
      ], visual: 'appli', after: [
        `**رصيدي** يجيب عن «كم عليّ؟». و**وصولاتي** تجيب عن «هل وصلكم دفعي؟». و**الإعلانات** تقول لماذا الماء مقطوع، وإلى متى. و**الشكاوى** تُظهر أين وصلت التذكرة. و**الوثائق** تعطي النظام الداخلي والمحاضر. و**قرارات الاجتماع** تبقى مقروءة للجميع.`,
        `ثلاثة أشياء تجعل تطبيق السكان يُفتح. يُدخَل إليه برقم الهاتف وبرمز يصل في رسالة ${I('SMS')}، دون كلمة سر تُحفَظ. وهو موجود بالعربية والفرنسية. ويُبقي آخر رصيد معروضاً حين تكون الشبكة ضعيفة.`,
        `يُنشَر التطبيق على ${I('Google Play')} وعلى ${I('App Store')}، بحسابات مفتوحة باسم من يسيّر الإقامة. والخطوات هنا: [كيف يُنشَر تطبيق](${L.publier}). والساكن الذي لا يملك هاتفاً ذكياً يحتفظ بالمكتب وبالوصل الورقي: البرنامج يخدم الاثنين.`,
        `الشاشات الست في الرسم مثال مركّب. ويمكن لإقامة أن تبدأ بثلاث.`,
      ] },
      { heading: 'ما يراه السكان من الحسابات: تقرير الشفافية', body: [
        `«أين تذهب الأموال؟» ليس اتهاماً. هو سؤال بلا جواب ظاهر. والبرنامج يستطيع أن يعطي جواباً، بشرط أن يُقرَّر ما الذي يُعرَض.`,
      ], list: [
        `**ما دخل.** مجموع ما طُلب ومجموع ما حُصّل في الفترة.`,
        `**ما خرج، باباً باباً.** الحراسة، والتنظيف، والمصعد، والماء والكهرباء، والإصلاحات. ويُقارَن كل باب بالميزانية.`,
        `**الوثائق.** وراء كل مصروف، يمكن فتح الفاتورة، إن قرّرت الإقامة ذلك.`,
        `**ما بقي.** رصيد الإقامة في تاريخ التقرير.`,
        `**النسبة المدفوعة.** نسبة ما حُصّل من الأعباء المطلوبة، للإقامة كلها.`,
      ], after: [
        `ويبقى قرار غير تقني: هل يرى السكان تأخرات الحصص الأخرى؟ البرنامج يستطيع أن يُظهر مجموعاً دون ذكر أحد، أو ألّا يُظهر شيئاً. وإقامتكم هي التي تفصل، حسب نظامها.`,
        `تقرير يُنشَر في تاريخ ثابت، ودائماً بالشكل نفسه، يفيد الثقة أكثر من شرح طويل في اجتماع.`,
      ] },
      { heading: 'الاجتماعات: جدول الأعمال، والحضور، والقرارات، والتصويت إن أرادته الإقامة', body: [
        `البرنامج لا يعقد الاجتماع. هو يحفظ ما قيل فيه، كي لا يحتاج أحد إلى تذكّره.`,
      ], list: [
        `**الاستدعاء.** التاريخ والمكان وجدول الأعمال تُرسَل إلى كل الحصص، في التطبيق وبرسالة.`,
        `**الوثائق.** الميزانية المقترَحة، وعروض الأسعار، وتقرير الفترة: يستطيع كل واحد قراءتها قبل الاجتماع.`,
        `**الحضور.** من حضر، ومن أناب غيره. وتُؤشَّر القائمة في عين المكان.`,
        `**القرارات.** كل نقطة في جدول الأعمال تأخذ قرارها، مكتوباً في جملة واحدة، مع التاريخ.`,
        `**التصويت، إن أرادته الإقامة.** يستطيع البرنامج تسجيل تصويت، في عين المكان أو في التطبيق. وقواعد التصويت هي قواعد إقامتكم: يطبّقها كما تضبطونها.`,
        `**المتابعة.** القرار الذي يتطلب عملاً يصير مهمة، لها مسؤول. وفي الاجتماع التالي، يُرى ما أُنجز.`,
      ], after: [
        `قيمة القرار، وطريقة عقد الاجتماع، من شأن نظامكم ومستشاريكم. وهذه الصفحة لا تتحدث إلا عن الأداة.`,
      ] },
      { heading: 'من يرى ماذا: المسيّر، والمحاسب، والحارس، واللجنة، والساكن', body: [
        `نظام واحد لا يعني أن الجميع يرى كل شيء. لكل دور شاشته.`,
      ], list: [
        `**المسيّر.** كل شيء: الحصص، والطلبات، والمدفوعات، والتذاكر، والمتعاملون، والإعدادات.`,
        `**المحاسب، أو الشخص في المكتب.** المدفوعات، والوصولات، وكشوف الحساب، وصندوق اليوم. لا الإعدادات.`,
        `**الحارس.** جولاته، والتذاكر المسنَدة إليه، والإعلانات. ولا أي رصيد.`,
        `**لجنة السكان.** التقارير، والمصاريف باباً باباً، والتذاكر المفتوحة، والقرارات. وما تراه من أرصدة الحصص يُقرَّر.`,
        `**الساكن.** حصته، ورصيده، ووصولاته، وشكاواه، والإعلانات، والوثائق المشتركة. ولا يرى أبداً كشف حساب جاره.`,
        `**المتعامل.** التذاكر المسنَدة إليه فقط، إن كان له دخول.`,
      ], after: [
        `وشيئان يرافقان الأدوار. سجلّ يحفظ من أدخل، أو صحّح، أو ألغى ماذا. وقاعدة للمغادرة: يوم يترك شخص منصبه، يُغلَق دخوله.`,
        `والتفصيل هنا: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'عدة عمارات، وعدة إقامات، ونظام واحد', body: [
        `المرقّي يسيّر غالباً عدة إقامات. ومتصرف الأملاك يسيّرها لعدة زبائن. وعلى البرنامج أن يتوقّع ذلك منذ اليوم الأول.`,
      ], list: [
        `**ثلاثة مستويات.** الإقامة، والعمارة، والحصة.`,
        `**إعدادات لكل إقامة.** لكل إقامة ميزانيتها، ومفاتيح توزيعها، وفترة طلبها، وأصناف شكاواها.`,
        `**حسابات منفصلة.** أموال إقامة لا تختلط أبداً بأموال أخرى، لا في الشاشات ولا في التقارير.`,
        `**فرق لكل إقامة.** حارس إحداها لا يرى تذاكر الأخرى.`,
        `**نظرة شاملة للمسيّر.** النسبة المدفوعة، والتذاكر المفتوحة، وآجال كل الإقامات، في شاشة واحدة.`,
        `**ساكن واحد، وعدة حصص.** من يملك شقتين في إقامتين يراهما في التطبيق نفسه.`,
      ], after: [
        `إضافة إقامة يجب أن تكون إعداداً، لا مشروعاً جديداً. وهو سؤال يُطرح مبكراً، على الناشر كما على المطوّر.`,
      ] },
      { heading: 'الانطلاق من الجدول الموجود عندكم', body: [
        `لا أحد ينطلق من الصفر. هناك جدول، وأحياناً عدة جداول، ودفتر وصولات. وبدء التشغيل ينطلق منها.`,
        `ولنقل بيانات الجدول صفحته الخاصة: [نقل بياناتكم من ${I('Excel')} دون ضياع](${L.reprise}). وهذه ست خطوات لإقامة.`,
      ], ordered: [
        `**الجمع.** قائمة الحصص، والملّاك والشاغلون، وأرقام الهاتف، والأرصدة.`,
        `**التنظيف.** حصة مكتوبة بثلاث طرق، والشخص نفسه مكرَّر، ورقم هاتف ناقص. يُصحَّح ذلك في الجدول، قبل الاستيراد.`,
        `**استيراد تجريبي.** يقرأ البرنامج الملف ويُظهر ما فهمه، دون أن يسجّل شيئاً. نصحّح، ثم نعيد.`,
        `**تحديد رصيد البداية.** لكل حصة مبلغ في تاريخ. وهي أدقّ نقطة: يُراجَع حصة بحصة، مع دفتر الوصولات، ويصادق عليه من يُسأل عن الحسابات.`,
        `**الاحتفاظ بالملف القديم.** لا يُعدَّل بعد ذلك، لكنه يبقى مقروءاً. ويُرجَع إليه يوم يقع اعتراض.`,
        `**إعلان التاريخ.** ابتداءً من يوم محدد، يُسجَّل كل دفع في البرنامج، وفيه وحده.`,
      ] },
      { heading: 'برنامج سانديك جاهز أم برنامج على المقاس: كيف تقرّرون', body: [
        `توجد برامج سانديك جاهزة، ويمكن أيضاً بناء برنامج. وهذه الصفحة لا تسمّي أي واحد منها: لا نستطيع التحقق منها بدلاً منكم. وهذه طريقة الفصل.`,
      ], list: [
        `**البرنامج الجاهز يناسب** حين تعمل إقامتكم كما يتوقّع: مفاتيح توزيعه، ووسائل الدفع فيه، ولغته، وطريقته في ترقيم الوصولات.`,
        `**ويناسب أقل** حين يجب الالتفاف عليه كل يوم: لا عربية، ولا دفع نقدي بوصل، ولا دفع إلكتروني يصلح عندكم، وإقامة واحدة لكل حساب.`,
        `**البرنامج على المقاس مبرَّر** حين تسيّرون عدة إقامات بقواعد مختلفة، أو حين يحمل تطبيق السكان اسمكم، أو حين يجب أن يرتبط البرنامج بما هو موجود عندكم: قائمة مشتري المرقّي، أو برنامج محاسبة، أو نظام تحكم في الدخول.`,
        `**وليس مبرَّراً** لعمارة صغيرة واحدة جدولها مضبوط.`,
      ], after: [
        `قبل الاختيار، جرّبوا برنامجاً جاهزاً ببياناتكم الحقيقية: بضع حصص، وفترة واحدة، وبضعة مدفوعات، وشكوى. وما لا تستطيعون فعله فيه هو قائمة حاجاتكم الخاصة.`,
        `واسألوا أيضاً لمن البيانات، وكيف تُسترجَع يوم تغيّرون الأداة. والمسألة معالَجة كاملة هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يُفشل المشروع: سبعة أخطاء', body: [
        `ليست أخطاء تقنية. هي في الطريقة التي يدخل بها البرنامج إلى الإقامة.`,
      ], list: [
        `**لا أحد مسؤول عن البيانات.** عدة أشخاص يُدخلون، ولا أحد يراجع. يلزم اسم: من يقول، كل أسبوع، إن الأرصدة صحيحة.`,
        `**أرصدة لا يصدّقها أحد.** رصيد بداية خاطئ، فيعترض كل ساكن على رصيده. والثقة تُكسَب أو تُفقَد مع أولى الكشوف.`,
        `**مكانان للدفع نفسه.** يستمر الجدول «احتياطاً». وبسرعة، لا يقول الاثنان الشيء نفسه.`,
        `**تطبيق لا يفتحه أحد.** يطلب كلمة سر معقدة، وهو بلغة واحدة، ولا يعرض شيئاً جديداً. فيعود السكان إلى الهاتف.`,
        `**تذاكر بلا إغلاق.** أُصلح العطل، لكن التذكرة بقيت مفتوحة. تطول القائمة، ولا يقرؤها أحد بعد ذلك.`,
        `**تشغيل كل شيء في اليوم نفسه.** الأعباء والتذاكر والاجتماعات والتطبيق دفعة واحدة. جزء واحد يعمل أفضل من أربعة تعمل نصف عمل.`,
        `**قواعد تُترَك للبرنامج.** مفتاح توزيع أو قواعد تصويت افتراضية لم يراجعها أحد. كل قاعدة تُضبط حسب نظام إقامتكم.`,
      ] },
      { heading: 'من أين تبدؤون: ترتيب بدء التشغيل', body: [
        `لا يوضع كل شيء في الخدمة دفعة واحدة. هذا ترتيب معقول لإقامة؛ ويتكيّف مع إقامتكم.`,
        `وكل خطوة تنتهي بالمراجعة نفسها: هل ما يقوله البرنامج يطابق ما يقوله المكتب؟`,
      ], ordered: [
        `**سجلّ الحصص.** صحيح، وكامل، ومصادَق عليه.`,
        `**أرصدة البداية والمدفوعات.** يسجّل المكتب كل دفع في البرنامج، ويُخرج وصولاته منه.`,
        `**أول طلب أعباء.** يحسبه البرنامج، ويُراجَع باليد على بضع حصص، ثم يُرسَل.`,
        `**تطبيق السكان، بشاشات قليلة.** رصيدي، ووصولاتي، والإعلانات.`,
        `**الشكاوى.** حين يتعوّد السكان على فتح التطبيق، يمكن أن تترك مجموعة المحادثة مكانها للتذاكر.`,
        `**تقرير الشفافية والاجتماعات.** يأتيان في الآخر، لأنهما يقرآن كل ما سبق.`,
      ] },
      { heading: 'أفضل برامج السانديك وأفضل الشركات لتطوير برنامج: كيف تحكمون', body: [
        `ما أفضل برنامج سانديك في الجزائر، وما أفضل شركة لتطوير واحد؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على إقامتكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[شركات المعلوماتية في الجزائر](${L.listIt}): لمعرفة شركات البرمجيات في البلد.`,
        `[شركات تطوير التطبيقات في الجزائر](${L.listApp}): لتطبيق الجوال الخاص بالسكان، مع تطبيقات منجَزة يمكن التحقق منها.`,
        `[مواقع وتطبيقات العقارات في الجزائر](${L.listImmo}): مواقع إعلانات، لا برامج سانديك؛ والقائمة تُظهر ما هو موجود حول العقار.`,
      ], after: [
        `وللحكم على منتَج أو مزوّد، سبعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يُضبط مفتاح التوزيع، باباً باباً؟** اطلبوا عرضاً تجريبياً بنظامكم أنتم.`,
        `**هل يُخرج الدفع النقدي وصلاً مرقَّماً؟** وهل يُصحَّح الخطأ دون محو أي شيء؟`,
        `**هل لكل حصة كشف حساب مقروء؟** أروه لساكن: هل يفهمه دون شرح؟`,
        `**هل التطبيق موجود بالعربية والفرنسية؟** وهل يُفتح برقم الهاتف؟`,
        `**هل للشكوى مسؤول وملاحظة إغلاق؟** تابعوا واحدة من البداية إلى النهاية.`,
        `**هل تُضاف إقامة دون مشروع جديد؟** شاهدوا ذلك يُنجَز أمامكم.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج إقامتكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `برنامج السانديك على المقاس يتطلب برنامج تسيير للمكتب، وتطبيق جوال للسكان، وفضاء ويب للتقارير. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الحصص، ومفاتيح التوزيع، ووسائل الدفع، وشاشات التطبيق تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج سانديك جاهز يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد الإقامات والحصص، وكيف تتابعون الأعباء اليوم، وأكثر ما يسألكم عنه السكان. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج السانديك؟', a: `هو برنامج يحفظ في مكان واحد قائمة حصص عمارة أو إقامة سكنية، وما على كل حصة وما دفعته، والشكاوى وما آلت إليه، والمتعاملين، وقرارات الاجتماعات. ويُسمّى أيضاً برنامج تسيير الملكية المشتركة أو تطبيق تسيير الإقامة: ثلاثة أسماء للأداة نفسها. وله وجهان: شاشة تسيير للمكتب، وتطبيق جوال للسكان.` },
        { q: 'ماذا يعرض تطبيق السانديك للسكان؟', a: `ما تقرّر الإقامة عرضه. وفي الغالب: رصيد الحصة، والوصولات، والإعلانات (قطع الماء، والأشغال، والاجتماع)، والشكاوى مع حالتها، والوثائق المشتركة، وقرارات الاجتماعات. ولا يرى الساكن إلا حصته، ولا يرى أبداً كشف حساب جاره. وفي مثال هذه الصفحة، وهو مثال مركّب، كل شاشة تزيل سؤالاً كان السكان يطرحونه بالهاتف.` },
        { q: 'كيف يحسب البرنامج طلب الأعباء؟', a: `ينطلق من الميزانية، باباً باباً، ويقسّمها بين الحصص بمفتاح توزيع. وهذا المفتاح يضبطه المسيّر، حسب نظام إقامتكم؛ والبرنامج لا يفرض أي مفتاح، ويقبل مفتاحاً لكل باب. وقبل أول إرسال، يُعاد حساب طلب بضع حصص باليد، للتأكد من أن البرنامج والنظام يقولان الشيء نفسه.` },
        { q: 'هل يمكن مواصلة تحصيل الأعباء نقداً؟', a: `نعم، وعلى البرنامج أن ينطلق من هنا. يختار الشخص في المكتب الحصة ويُدخل المبلغ؛ فيُخرج البرنامج وصلاً مرقَّماً، يجده الساكن في تطبيقه. والخطأ لا يُمحى: يُلغى بسطر معاكس، مع اسم الشخص والسبب. وفي المساء، يُقارَن المجموع المسجَّل بالنقد الموجود في الدرج.` },
        { q: 'هل يستطيع السكان دفع أعبائهم عبر الإنترنت؟', a: `حيث وضعته الإقامة، نعم: يدفع الساكن من التطبيق، ويُسجَّل الدفع وحده على حصته. ويتطلب ذلك إجراءات وعمل إدماج، موصوفين في صفحة أخرى من هذا الموقع. والدفع الإلكتروني يُضاف إلى النقد والتحويل البنكي؛ ولا يعوّضهما.` },
        { q: 'هل يرى السكان حسابات الإقامة؟', a: `يرون ما تقرّر الإقامة نشره. تقرير الشفافية يُظهر ما طُلب وما حُصّل، والمصاريف باباً باباً مقارنةً بالميزانية، وما بقي. ويمكن فتح الفواتير وراء كل مصروف. وإظهار تأخرات الحصص الأخرى أو عدم إظهارها قرار للإقامة، حسب نظامها؛ والبرنامج يستطيع أن يُظهر مجموعاً دون ذكر أحد.` },
        { q: 'هل يسيّر البرنامج الاجتماعات والتصويت؟', a: `يحفظ ما يحيط بالاجتماع: الاستدعاء وجدول الأعمال، والوثائق التي تُقرأ قبله، والحضور، والقرار المتخَذ في كل نقطة، والمهام التي تخرج منه. ويستطيع أيضاً تسجيل التصويت، إن أرادته الإقامة. وقواعد التصويت هي قواعد إقامتكم: يطبّقها البرنامج كما تضبطونها. أما قيمة القرار فمسألة قانونية، خارج هذه الصفحة.` },
        { q: 'هل يمكن تسيير عدة عمارات أو عدة إقامات بالبرنامج نفسه؟', a: `نعم، إذا توقّع البرنامج ذلك منذ البداية: الإقامة، والعمارة، والحصة، مع ميزانية ومفاتيح توزيع وحسابات منفصلة لكل إقامة. وللمسيّر نظرة شاملة؛ وكل حارس لا يرى إلا إقامته. وهو سؤال يُطرح مبكراً، لأن إضافة إقامة يجب أن تكون إعداداً، لا مشروعاً جديداً.` },
        { q: 'برنامج سانديك جاهز أم برنامج على المقاس؟', a: `البرنامج الجاهز يناسب حين تعمل إقامتكم كما يتوقّع. والبرنامج على المقاس مبرَّر حين تسيّرون عدة إقامات بقواعد مختلفة، أو حين يجب أن يحمل التطبيق اسمكم، أو حين يجب أن يرتبط البرنامج بما هو موجود عندكم. جرّبوا أولاً برنامجاً جاهزاً ببياناتكم الحقيقية: ما لا تستطيعون فعله فيه هو قائمة حاجاتكم الخاصة.` },
        { q: `كيف ننتقل من جدول ${I('Excel')} إلى برنامج السانديك؟`, a: `بالانطلاق منه. تُجمَع قائمة الحصص والملّاك والشاغلين والأرصدة؛ ويُنظَّف الملف؛ ويُستورَد تجريبياً لرؤية ما فهمه البرنامج؛ ويُحدَّد رصيد بداية لكل حصة، يُراجَع مع دفتر الوصولات. والملف القديم لا يُعدَّل بعد ذلك، لكنه يبقى مقروءاً. وابتداءً من تاريخ مُعلَن، يُسجَّل كل دفع في البرنامج، وفيه وحده.` },
        { q: 'من يستطيع تطوير برنامج سانديك أو تطبيق إقامة في الجزائر؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لإقامتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب. وهذه الصفحة تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً: تطوير البرمجيات على المقاس، وشركات المعلوماتية، وشركات تطوير التطبيقات في الجزائر.` },
        { q: 'كم يكلّف برنامج السانديك؟', a: `هذه الصفحة لا تعطي أي سعر، لأنه يتوقف على عدد الإقامات والحصص، ووسائل الدفع، وشاشات التطبيق، وما يجب أن يرتبط به البرنامج. ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. ولمقارنة عرضين، قارنوا أولاً ما يذكرانه: سجلّ الحصص، وطلبات الأعباء، والوصولات، وتطبيق السكان، والشكاوى، والتقارير، ولمن البيانات والكود والحسابات.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'المعلومة تعيش في خمسة أماكن. وبرنامج السانديك يضعها في مكان واحد.' },
      { after: 7, text: 'للتذكرة مسؤول، وحالة، وملاحظة إغلاق.' },
    ],
    cta: { eyebrow: 'برنامج إقامتكم', title: 'لنتحدث عن حصصكم وأعبائكم وسكانكم', body: `أرسلوا ثلاثة أسطر: عدد الإقامات والحصص، وكيف تتابعون الأعباء اليوم، وأكثر ما يسألكم عنه السكان. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/logiciels-promotion-immobiliere-algerie/', kind: 'قائمة', name: 'برامج الترقية العقارية في الجزائر: القائمة الموثقة' },
      { href: L.tickets, kind: 'التذاكر', name: 'برنامج إدارة التذاكر: تطبيق جوال ولوحة متابعة' },
      { href: L.promoteur, kind: 'المرقّون', name: 'فضاء المشتري ومتابعة الورشة للمرقّي العقاري' },
      { href: L.agence, kind: 'عقار', name: `الوكالة العقارية: تنظيم الفريق أبعد من ${I('WhatsApp')} و${I('Google Sheets')}` },
      { href: '/blog/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire/', kind: 'الإيجارات', name: 'برنامج تسيير الإيجارات: الإيجارات، والوصولات، والتذكيرات، والمعاينة' },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.paiement, kind: 'الدفع', name: 'إدماج الدفع الإلكتروني في تطبيق' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا' },
      { href: L.reprise, kind: 'البيانات', name: `نقل بياناتكم من ${I('Excel')} دون ضياع` },
      { href: L.publier, kind: 'تطبيق الجوال', name: `نشر تطبيق على ${I('Google Play')} و${I('App Store')}` },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات الجوال' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن برنامج إقامتكم' },
    ] },
  },
};

const KEYWORDS = "logiciel syndic, logiciel syndic algérie, logiciel syndic de copropriété, logiciel gestion de copropriété, logiciel de gestion de copropriété en ligne, application syndic, application syndic copropriété, application gestion résidence, logiciel gestion résidence, appel de charges, appel de fonds copropriété, application des résidents, réclamations résidence, logiciel syndic sur mesure, meilleur logiciel de syndic Algérie, qui peut développer un logiciel de syndic en Algérie, syndic software Algeria, condominium management software, residence management app, residents app, service charges software, برنامج السانديك, برنامج تسيير الملكية المشتركة, تطبيق السانديك, تطبيق تسيير الإقامة السكنية, تطبيق السكان, أعباء الملكية المشتركة";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
