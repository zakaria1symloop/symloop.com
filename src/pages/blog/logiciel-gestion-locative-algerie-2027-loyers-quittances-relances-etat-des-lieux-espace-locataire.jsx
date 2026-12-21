import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire.mjs';

const SLUG = 'logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire';
const FIGURES = ['echeancier', 'loyer', 'releve'];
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
  listCrm: '/logiciels-crm-algerie/',
  syndic: '/blog/logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations/',
  promoteur: '/blog/promoteur-immobilier-vendre-sur-plan-diaspora-2027-espace-acquereur-suivi-chantier/',
  agence: '/blog/agence-immobiliere-whatsapp-google-sheets-organiser-equipe-algerie-2026/',
  voiture: '/blog/creer-plateforme-location-voiture-algerie-2027-reservation-caution-etat-des-lieux/',
  tickets: '/blog/logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel gestion locative · Loyers, quittances, relances · Algérie · 2027', title: 'Logiciel gestion locative en Algérie (2027) : loyers, quittances, relances, état des lieux et espace locataire, et comment il est construit',
    dek: 'Logiciel gestion locative en Algérie : ce que fait un logiciel de gestion locative quand les loyers sont suivis dans un tableur et un carnet, que personne ne sait jusqu’à quand un loyer payé d’avance est réglé, et que le propriétaire appelle pour savoir ce qui a été encaissé. Le dossier de location, l’échéancier, les encaissements et la quittance, les relances, l’état des lieux sur téléphone, les réparations, le relevé du propriétaire, la vacance, l’espace du locataire, les rôles, plusieurs agences, la location saisonnière, la reprise du tableur, logiciel du marché ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '19 min de lecture', author: 'Symloop', about: ['Logiciel gestion locative', 'Logiciel de gestion locative', 'Logiciel gestion immobilière', 'Logiciel agence immobilière', 'Logiciel gestion loyers', 'Application gestion locative', 'Logiciel gestion location saisonnière', 'CRM immobilier'],
    intro: [
      `**Logiciel gestion locative : un logiciel de gestion locative tient au même endroit, pour chaque bien loué, le contrat, les échéances de loyer, ce qui a été payé et jusqu’à quand, les quittances, les relances, l’état des lieux, les réparations et ce qui revient au propriétaire.** Il remplace le tableur des loyers, le carnet de reçus et la mémoire de la personne qui « sait ». Il donne aussi au locataire un espace sur son téléphone, et au propriétaire un relevé qu’il peut lire seul.`,
      `Cette page s’adresse à ceux qui louent et gèrent des biens en Algérie : l’agence immobilière qui gère des locations pour plusieurs propriétaires, le propriétaire de plusieurs appartements ou locaux, la société qui a un parc locatif. Elle répond à ceux qui cherchent « logiciel gestion locative », « logiciel gestion immobilière », « logiciel agence immobilière », « logiciel gestion loyers » ou « application gestion locative », et qui veulent savoir ce que fait un tel logiciel et comment il est construit.`,
      `**Elle ne dit pas ce que la loi demande à un bailleur, à un locataire ou à une agence, et elle ne traite ni de fiscalité ni de comptabilité : ces questions sont en dehors de cette page. Là où une règle compte, le logiciel se règle selon les termes de chaque contrat de location. Elle ne nomme aucun produit, ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'Sept questions auxquelles un tableur et un carnet ne répondent pas', body: [
        `Voici une agence construite pour l’exemple : un gérant, deux agents, une personne à la caisse, et des biens confiés par plusieurs propriétaires. Tout y est inventé, y compris les durées et les nombres : c’est un exemple construit. Ceux qui gèrent des locations y reconnaîtront leur mois.`,
      ], list: [
        `**« Ce loyer est payé jusqu’à quand ? »** Un locataire a payé plusieurs mois d’un coup. C’est noté dans un carnet, à la date du paiement. Des mois plus tard, personne ne sait dire à quelle date il doit de nouveau.`,
        `**« Qui est en retard, aujourd’hui ? »** Le tableur a une colonne par mois et des cases de couleur. Un retard se remarque trois semaines après l’échéance, quand quelqu’un fait défiler la feuille.`,
        `**« Où est la quittance ? »** Elle est écrite à la main. Le double est dans un carnet, le carnet est dans un tiroir, et le locataire a perdu la sienne.`,
        `**« Combien avait-il versé de caution, et dans quel état était l’appartement ? »** Le montant et l’état à l’entrée sont dans la mémoire de l’agent qui a fait la visite. Il a quitté l’agence.`,
        `**« Qu’avez-vous encaissé pour moi ce mois-ci ? »** Le propriétaire appelle. Pour lui répondre, il faut ouvrir le tableur, le carnet et le relevé de la banque.`,
        `**« Et la fuite dont je vous ai parlé ? »** La réparation a été promise au téléphone. Elle n’est écrite nulle part.`,
        `**« Depuis quand cet appartement est-il vide ? »** Personne ne compte les jours. L’annonce a été publiée, ou pas : il faut demander.`,
      ], after: [
        `Aucune de ces questions n’est difficile. Elles demandent seulement que l’information soit au même endroit, avec une date. C’est le travail d’un logiciel de gestion locative.`,
      ] },
      { heading: 'Ce que fait un logiciel de gestion locative, selon qui vous êtes', body: [
        `Que vous l’appeliez logiciel de gestion locative, logiciel de gestion immobilière ou logiciel de gestion des loyers, le cœur est le même : un dossier par location, et un échéancier qui en sort. Ce qui change, c’est ce qu’on met autour.`,
      ], list: [
        `**Une agence qui gère pour plusieurs propriétaires.** Elle a besoin de tout : les dossiers, les encaissements, les relances, et surtout le relevé envoyé à chaque propriétaire, avec ce qui a été encaissé, dépensé et reversé.`,
        `**Un propriétaire de plusieurs appartements ou locaux.** Il n’a pas de relevé à envoyer. Il veut savoir qui a payé jusqu’à quand, garder les quittances et les états des lieux, et suivre les réparations.`,
        `**Une société qui a un parc locatif.** Elle ajoute des rôles, un journal de qui a modifié quoi, plusieurs sites, et un lien avec ses autres outils.`,
        `**Une agence qui fait aussi de la vente.** Le suivi des demandes, des visites et des offres est un autre outil, souvent appelé CRM immobilier. Il peut vivre dans le même système ou à côté : voir [les logiciels CRM en Algérie](${L.listCrm}) et [organiser l’équipe d’une agence immobilière](${L.agence}).`,
      ], after: [
        `**Qui peut le construire en Algérie ?** Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre agence ou votre parc se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `La gestion d’un immeuble en copropriété, avec des charges par lot et une application des résidents, est un sujet voisin, traité à part : [le logiciel de syndic](${L.syndic}). Ici, le sujet est le bien loué : les loyers, les locataires, les relevés des propriétaires.`,
        `Que vous ayez cherché « logiciel gestion locative agence immobilière », « application gestion locative » ou « crm immobilier », la suite détaille chaque partie, en commençant par la fiche d’où tout part.`,
      ] },
      { heading: 'Le dossier de location : la fiche d’où tout part', body: [
        `Un tableur suit des paiements. Un logiciel de gestion locative suit des locations. La différence tient dans une fiche : le dossier de location, créé le jour de l’entrée du locataire.`,
      ], list: [
        `**Le bien, le locataire, le propriétaire.** Trois liens vers trois registres. On ne ressaisit jamais un nom.`,
        `**La date de début, et la date de fin si le contrat en prévoit une.** Le logiciel prévient avant cette date ; ce qui se passe ensuite dépend du contrat.`,
        `**Le loyer et son rythme.** Par mois, par trimestre, par an, ou payé d’avance pour une période : le logiciel reprend ce qui est écrit dans le contrat.`,
        `**La période déjà payée.** La ligne la plus utile du dossier : « payé jusqu’au… ». Elle se met à jour à chaque encaissement.`,
        `**Le dépôt de garantie, ou caution.** Le montant reçu, la date, le moyen de paiement. Ce qu’il devient à la sortie se décide entre les parties, selon le contrat ; le logiciel garde les faits.`,
        `**Les documents scannés.** Le contrat signé, les pièces du locataire, les états des lieux. Chacun est rattaché au dossier, avec sa date.`,
        `**Les charges et les compteurs, si le contrat en parle.** Ce qui est refacturé au locataire, et les relevés de compteurs à l’entrée et à la sortie.`,
      ], after: [
        `Le logiciel ne contient aucune règle de son propre chef. Chaque dossier se règle avec les termes de son contrat : le montant, les dates, le rythme, ce qui est à la charge de qui. Ce que le contrat doit contenir est une question pour vos conseils, en dehors de cette page.`,
        `Quand le loyer change, l’ancien montant n’est pas écrasé : le dossier garde chaque montant avec sa date d’effet, et l’échéancier suit.`,
      ] },
      { heading: 'Autour du dossier : le bien, le propriétaire, le locataire', body: [
        `Le dossier relie trois registres. Chacun doit être juste avant que le premier loyer soit saisi.`,
      ], list: [
        `**Le bien.** Un appartement, une villa, un local commercial, un bureau, un entrepôt. Une adresse, un étage, une surface, ce qui est fourni avec, des photos. Un immeuble entier se décrit comme un groupe de biens.`,
        `**Le propriétaire.** Ses coordonnées, ses biens, et, pour une agence, ce que dit le mandat signé avec lui : ce que l’agence fait, ses honoraires, quand et comment elle reverse.`,
        `**Le locataire.** Une personne ou une société, avec des coordonnées vérifiées : c’est son numéro de téléphone qui ouvre son espace.`,
        `**L’historique du bien.** Les locataires successifs, les périodes vides, les réparations. On lit en une page la vie d’un appartement.`,
        `**Les cas particuliers.** Un bien à plusieurs propriétaires, plusieurs locataires sur un même contrat, un local loué avec un parking. Mieux vaut les prévoir que les découvrir à la première quittance.`,
      ], after: [
        `Un promoteur qui garde des lots pour les louer part souvent de la liste de ses lots et de ses acquéreurs ; ce qui se passe avant la remise des clés est décrit dans la page sur [l’espace acquéreur et le suivi de chantier](${L.promoteur}).`,
      ] },
      { heading: 'L’échéancier : le logiciel sait jusqu’à quand chaque loyer est payé', body: [
        `À partir du dossier, le logiciel fabrique l’échéancier : la liste des dates où un loyer est dû, et pour quel montant. Personne ne la tape.`,
        `**Faites varier le nombre de biens en gestion : chaque ligne est un bien sur douze mois, et sa barre va jusqu’au dernier mois payé.**`,
      ], visual: 'echeancier', after: [
        `Dans cet exemple construit, une agence gère 12 biens. Aujourd’hui, 7 loyers sont à jour, 2 ont été payés d’avance, 2 sont en retard, et 1 bien n’a plus de locataire. Si chaque loyer est mensuel, cela fait jusqu’à 144 échéances à suivre dans l’année.`,
        `Regardez les barres qui dépassent le trait d’aujourd’hui : ce sont les loyers payés d’avance. Dans un tableur, un tel paiement est une ligne à la date où l’argent est entré. Dans l’échéancier, il ferme d’un coup toutes les échéances qu’il couvre, et la prochaine est déjà datée.`,
        `Les barres qui s’arrêtent avant le trait sont les retards. Le logiciel les compte en jours, sans que personne ait à faire défiler une feuille. Avec 24 biens, dans le même exemple construit, cela fait jusqu’à 288 échéances dans l’année : la mémoire d’une personne ne suit plus.`,
        `Ces biens et ces retards sont inventés pour le dessin : un repère, pas une mesure.`,
      ] },
      { heading: 'Un loyer, trois cas : payé à temps, payé d’avance, en retard', body: [
        `Chaque échéance finit de l’une de trois façons. Le logiciel ne fait pas la même chose dans les trois.`,
        `**Choisissez un cas : cinq dates autour de l’échéance montrent ce que fait le logiciel, et ce qu’il ne fait pas.**`,
      ], visual: 'loyer', after: [
        `**Payé à temps.** Le paiement est saisi, la quittance part, l’échéance suivante s’ouvre. Aucune relance n’est envoyée : un locataire qui a payé ne doit jamais recevoir un rappel de retard.`,
        `**Payé plusieurs mois d’avance.** Le paiement est saisi une seule fois. Une quittance nomme les mois couverts, les échéances correspondantes sont fermées, et le dossier affiche « payé jusqu’à la fin du mois 9 » dans l’exemple construit du dessin. Le rappel suivant est déjà daté.`,
        `**En retard.** Le logiciel suit un ordre écrit : une première relance, une deuxième avec le relevé du locataire, puis le dossier passe au gérant. Dans le dessin, ces étapes tombent trois, dix et vingt jours après l’échéance : c’est un exemple construit. Le nombre d’étapes et les jours entre elles se règlent, contrat par contrat.`,
        `Dans les trois cas, la date ne dépend de la mémoire de personne. Elle sort du dossier.`,
      ] },
      { heading: 'Encaisser et donner quittance : espèces, virement, paiement en ligne', body: [
        `Beaucoup de loyers se paient en espèces, au bureau ou en main propre. Le logiciel doit partir de là.`,
      ], list: [
        `**Les espèces, avec un reçu numéroté.** La personne à la caisse choisit le dossier et saisit le montant. Le logiciel sort un reçu dont le numéro suit le précédent.`,
        `**Le virement.** Il est saisi avec sa référence, puis rapproché du relevé de la banque.`,
        `**Le paiement en ligne, là où il est disponible.** Le locataire paie depuis son espace, et le paiement s’enregistre seul sur son dossier. Ce que cela demande est décrit ici : [intégrer le paiement en ligne dans une application](${L.paiement}).`,
        `**La quittance, envoyée automatiquement.** Dès que le paiement est enregistré, la quittance part vers le locataire et se range dans son espace. Elle nomme le bien, la période payée, le montant et le moyen de paiement. Son texte se règle selon vos contrats.`,
        `**Le paiement partiel.** Le logiciel l’enregistre, donne un reçu pour ce qui a été versé, et montre ce qui reste dû sur l’échéance.`,
        `**La correction.** Une erreur de saisie ne s’efface pas : elle s’annule par une ligne inverse, avec le nom de la personne et la raison.`,
        `**La caisse du jour.** Le soir, le total des espèces saisies se compare à ce qu’il y a dans le tiroir.`,
      ], after: [
        `De là sort le relevé du locataire : chaque échéance, chaque paiement, la date, le numéro du reçu, et ce qui reste dû. Le gérant et le locataire lisent la même page.`,
      ] },
      { heading: 'Les relances de loyer : un ordre écrit, puis une personne', body: [
        `Relancer un locataire est désagréable. C’est pour cela que les relances partent tard, et qu’un petit retard devient un grand retard.`,
      ], list: [
        `**Un rappel avant l’échéance.** Il évite des oublis, et il ne vexe personne.`,
        `**Un ordre écrit après l’échéance.** Première relance, deuxième relance, puis le gérant. Le nombre d’étapes et les jours entre elles se choisissent.`,
        `**Le bon canal.** Une notification dans l’espace du locataire, un SMS ou un message. Le choix a sa page : [quel canal pour quel message](${L.notifs}).`,
        `**Le même ton pour tous.** Le message est écrit une fois, relu, et envoyé à tous de la même façon.`,
        `**Le relevé joint.** La relance montre ce qui est dû et depuis quand. Elle se discute moins.`,
        `**Un arrêt immédiat.** Dès qu’un paiement est saisi, les rappels s’arrêtent.`,
        `**Une personne pour la suite.** Quand le retard dure, les messages automatiques cessent et le gérant reprend le dossier. Ses appels et ce qui a été convenu sont notés.`,
      ], after: [
        `Ce que le bailleur ou l’agence fait d’un retard qui dure dépend du contrat et, au besoin, d’un conseil juridique : c’est en dehors de cette page. Le logiciel donne les faits : les dates, les montants, les relances envoyées.`,
      ] },
      { heading: 'L’état des lieux d’entrée et de sortie : sur un téléphone, avec des photos datées', body: [
        `L’état des lieux est la mémoire de l’appartement. Sur papier, il est court, sans photos, et introuvable le jour de la sortie.`,
      ], list: [
        `**Pièce par pièce.** L’agent suit une liste : entrée, séjour, cuisine, chambres, salle d’eau. Pour chaque élément, un état et une remarque.`,
        `**Des photos datées.** Chaque photo est prise dans l’application et rattachée à la pièce, avec sa date et son heure.`,
        `**Les compteurs et les clés.** Les relevés de compteurs, le nombre de clés remises.`,
        `**Sans réseau.** Dans une cage d’escalier ou un sous-sol, il n’y a pas toujours de connexion. L’application enregistre tout dans le téléphone et envoie quand le réseau revient. Le principe est décrit ici : [l’application hors ligne et la synchronisation](${L.horsligne}).`,
        `**La signature sur l’écran.** Le locataire et l’agent signent sur le téléphone, et chacun reçoit le document. Ce que vaut cette signature est une question pour vos conseils.`,
        `**La sortie, face à l’entrée.** À la sortie, l’application reprend la liste de l’entrée. On voit côte à côte l’état d’alors et l’état d’aujourd’hui, photo contre photo.`,
      ], after: [
        `Le logiciel ne décide pas qui paie quoi. Il met sous les yeux des deux parties ce qui a été constaté à l’entrée et à la sortie ; la suite se règle entre elles, selon le contrat.`,
        `Le même mécanisme sert ailleurs : un loueur de voitures fait un état des lieux du véhicule au départ et au retour, voir [la plateforme de location de voiture](${L.voiture}).`,
      ] },
      { heading: 'Les réparations : un ticket, un artisan, un coût', body: [
        `Une réparation promise au téléphone est une réparation oubliée. Dans le logiciel, elle devient un ticket.`,
      ], list: [
        `**Le signalement.** Le locataire le fait depuis son espace, avec une photo. L’agent peut aussi le saisir après un appel.`,
        `**Un responsable.** Le ticket est confié à une personne de l’agence, puis à un artisan : plombier, électricien, peintre.`,
        `**L’accord du propriétaire, si le mandat le demande.** Le devis lui est envoyé ; sa réponse est gardée, avec sa date.`,
        `**Le passage.** La date de l’intervention, ce qui a été fait, une photo après.`,
        `**Le coût.** La facture de l’artisan est rattachée au ticket, donc au bien, donc au propriétaire.`,
        `**La clôture.** Le locataire confirme que c’est réparé. Le ticket se ferme avec une note.`,
      ], after: [
        `Qui paie la réparation, du propriétaire ou du locataire, dépend du contrat : le logiciel note ce qui a été décidé, il ne tranche pas.`,
        `Le coût saisi sur le ticket arrive seul sur le relevé du propriétaire. Les états d’un ticket et les priorités sont détaillés ici : [le logiciel de gestion de tickets](${L.tickets}).`,
      ] },
      { heading: 'Le relevé du propriétaire : encaissé, dépensé, reversé', body: [
        `Pour une agence qui gère pour le compte de propriétaires, c’est le document qui compte le plus. Un propriétaire qui ne comprend pas son relevé appelle. Un propriétaire qui n’y croit pas reprend ses biens.`,
        `**Activez les lignes du relevé une à une : la feuille se remplit, le solde change, et chaque chiffre a sa pièce.**`,
      ], visual: 'releve', after: [
        `Dans cet exemple construit, un propriétaire a confié trois biens à l’agence, et les montants sont en unités, sans monnaie. Les loyers de deux biens sont encaissés : 180 unités. Les honoraires de l’agence, selon le mandat, sont de 18 unités. Le solde, 162 unités, est reversé par virement.`,
        `Toujours dans cet exemple construit, ajoutez la réparation : 30 unités de moins, et le solde passe à 132. Ajoutez les jours de vacance : le montant ne change pas, mais le propriétaire lit pourquoi le troisième bien n’a rien rapporté, et depuis quand l’annonce est publiée.`,
        `Retirez la ligne du versement : le solde est juste, mais le propriétaire ne sait pas quand il a été payé. Un relevé incomplet n’est pas faux. Il oblige seulement à téléphoner.`,
        `Les honoraires se calculent selon le mandat signé avec chaque propriétaire ; le logiciel applique la règle que vous lui donnez et montre le calcul. Derrière chaque ligne, la pièce s’ouvre : la quittance, la facture de l’artisan, la référence du virement.`,
        `Le propriétaire reçoit ce relevé à date fixe et le retrouve dans son espace, avec ses biens, ses locataires et ses relevés passés. Il ne voit jamais les biens d’un autre.`,
      ] },
      { heading: 'La vacance : compter les jours où un bien est vide', body: [
        `Un appartement vide ne fait pas de bruit. Personne ne se plaint, et personne ne compte.`,
      ], list: [
        `**Un compteur par bien.** Dès la sortie du locataire, le logiciel compte les jours sans contrat.`,
        `**L’annonce.** La date de publication, l’endroit où elle est publiée, la personne qui s’en occupe. Pour situer où se publient les annonces : [les sites et applications immobiliers en Algérie](${L.listImmo}).`,
        `**Les demandes et les visites.** Qui a appelé, qui a visité, ce qu’il a répondu. C’est la partie « CRM » du logiciel.`,
        `**Les travaux entre deux locataires.** Un bien vide pour peinture n’est pas vide pour la même raison qu’un bien sans demande. Le logiciel distingue les deux.`,
        `**Une vue d’ensemble.** Les biens vides, triés par nombre de jours, sur un seul écran.`,
      ], after: [
        `Un logiciel ne loue pas un appartement à votre place. Mais un chiffre que toute l’équipe voit chaque matin se traite plus vite qu’un chiffre que personne ne calcule.`,
      ] },
      { heading: 'L’espace du locataire, sur son téléphone', body: [
        `Pour le locataire, le logiciel est une application ou une page sur son téléphone. Elle n’a pas besoin de tout faire.`,
      ], list: [
        `**Mes quittances.** Toutes, depuis l’entrée. Il les télécharge le jour où on lui en demande une.`,
        `**Ma prochaine échéance.** La date, le montant, et ce qui reste dû s’il y a un retard.`,
        `**Payer, là où le paiement en ligne est disponible.** Sinon, l’espace rappelle où et comment payer.`,
        `**Signaler un problème.** Une photo, une phrase, et le ticket part.`,
        `**Mes documents.** Le contrat signé, l’état des lieux d’entrée.`,
        `**Les messages de l’agence.** Une coupure d’eau, le passage d’un artisan, un changement d’horaires du bureau.`,
      ], after: [
        `On y entre avec son numéro de téléphone et un code reçu par SMS, sans mot de passe à retenir. L’espace existe en arabe et en français.`,
        `Un locataire sans smartphone garde le bureau et le reçu en papier : le logiciel sert aux deux. Et un espace web suffit souvent pour commencer ; l’application mobile vient quand les locataires l’utilisent.`,
      ] },
      { heading: 'Qui voit quoi, qui a modifié quoi, et plusieurs agences dans un seul système', body: [
        `Un seul système ne veut pas dire que tout le monde voit tout. Chaque rôle a son écran.`,
      ], list: [
        `**Le gérant.** Tout : les dossiers, les encaissements, les relevés, les réglages.`,
        `**L’agent.** Ses biens, ses locataires, ses états des lieux, ses tickets. Pas les réglages.`,
        `**Le comptable, ou la personne à la caisse.** Les encaissements, les reçus, les relevés, la caisse du jour.`,
        `**Le propriétaire.** Ses biens et ses relevés, en lecture.`,
        `**Le locataire.** Son dossier, ses quittances, ses tickets.`,
        `**L’artisan.** Seulement les tickets qui lui sont confiés, s’il a un accès.`,
      ], after: [
        `**Un journal.** Qui a changé ce loyer, annulé ce reçu, modifié cette date ? Le journal garde le nom, la date, l’ancienne valeur et la nouvelle. Le jour où une personne quitte l’agence, son accès se ferme. Le détail est ici : [rôles, droits et journal d’audit](${L.droits}).`,
        `**Plusieurs agences ou succursales.** Chaque agence a ses biens, son équipe, sa caisse et sa numérotation de reçus. Un agent ne voit pas les dossiers d’une autre agence. La direction a une vue d’ensemble : les encaissements, les retards et les biens vides de toutes les agences, sur un seul écran.`,
        `Ajouter une agence doit être un réglage, pas un nouveau projet. C’est une question à poser tôt, à un éditeur comme à un développeur.`,
      ] },
      { heading: 'La location saisonnière : un calendrier par nuit, pas un échéancier par mois', body: [
        `Un appartement loué à la semaine en été ne se gère pas comme un appartement loué à l’année. Ceux qui cherchent un « logiciel gestion location saisonnière » cherchent un autre outil, qui peut vivre dans le même système.`,
      ], list: [
        `**Un calendrier de réservations.** L’unité n’est plus le mois, c’est la nuit. Le cœur du logiciel devient un calendrier par bien.`,
        `**Jamais deux réservations sur la même nuit.** C’est la règle la plus importante, et la plus difficile à tenir quand les demandes arrivent par téléphone, par message et par des sites d’annonces. Elle est décrite ici : [le même créneau réservé deux fois](${L.creneau}).`,
        `**Un prix qui change selon la période.** Saison, week-end, durée du séjour : une grille, pas un loyer fixe.`,
        `**Un acompte et un solde.** Ils prennent la place de l’échéance mensuelle.`,
        `**Le ménage et la remise des clés.** Chaque départ crée une tâche avant l’arrivée suivante.`,
        `**Un état des lieux court.** À chaque séjour, en quelques photos.`,
      ], after: [
        `Ce qui change dans la construction : le dossier de location et l’échéancier laissent la place à la réservation et au calendrier, avec un verrou qui empêche la double réservation. Les registres des biens et des propriétaires, les encaissements, les tickets et le relevé du propriétaire restent les mêmes.`,
        `Si vous faites les deux, demandez un seul registre des biens et deux façons de les louer. Les règles propres à la location saisonnière sont en dehors de cette page.`,
      ] },
      { heading: 'Comment il est construit : sept briques', body: [
        `Derrière les écrans, un logiciel de gestion locative est fait de briques connues. Les nommer aide à lire une proposition.`,
      ], list: [
        `**Une base de données unique.** Les biens, les propriétaires, les locataires, les dossiers, les échéances, les paiements. Une seule source de vérité.`,
        `**Un moteur d’échéances.** Il lit chaque dossier et crée les échéances à venir. Quand le dossier change, il recalcule ce qui n’est pas encore payé, et ne touche jamais à ce qui l’est.`,
        `**Un registre des paiements qui ne s’efface pas.** Chaque encaissement est une ligne ; une correction est une ligne inverse. Les numéros de reçus se suivent sans trou.`,
        `**Un planificateur.** Chaque nuit, il regarde les échéances et prépare les rappels et les relances du jour.`,
        `**Des canaux d’envoi.** Notification, SMS, e-mail, selon ce que chaque message demande.`,
        `**Un générateur de documents.** La quittance, le relevé du propriétaire et l’état des lieux sortent en PDF, à partir de modèles que vous relisez.`,
        `**Une application mobile qui travaille sans réseau.** Pour les états des lieux et les photos. Et un espace web pour le bureau, le propriétaire et le locataire.`,
      ], after: [
        `S’y ajoutent le stockage des documents et des photos, les sauvegardes et les droits d’accès. Rien de cela n’est exotique : ce sont les mêmes briques que dans d’autres logiciels de gestion, assemblées autour du dossier de location.`,
        `Le paiement en ligne et la liaison avec un outil de comptabilité sont des branchements : ils s’ajoutent quand le cœur tourne.`,
      ] },
      { heading: 'Partir du tableur que vous avez déjà : l’import et la vérification des soldes', body: [
        `Personne ne part de zéro. Il y a un tableur, parfois plusieurs, et un carnet de reçus. La mise en service commence par eux.`,
        `La reprise des données d’un tableur a sa propre page : [reprendre ses données d’Excel sans rien perdre](${L.reprise}). Voici les six étapes pour un parc locatif.`,
      ], ordered: [
        `**Rassembler.** Les biens, les propriétaires, les locataires, les contrats en cours, les dépôts de garantie, et ce que chacun a payé.`,
        `**Nettoyer.** Un bien écrit de trois façons, un locataire en double, un numéro de téléphone incomplet. Cela se corrige dans le tableur, avant l’import.`,
        `**Importer à blanc.** Le logiciel lit le fichier et montre ce qu’il a compris, sans rien enregistrer. On corrige, on recommence.`,
        `**Fixer, pour chaque dossier, la date « payé jusqu’au ».** C’est le point le plus délicat. Elle se vérifie dossier par dossier, avec le carnet de reçus, et elle est validée par celui qui répond des comptes.`,
        `**Vérifier les soldes des propriétaires.** Ce que l’agence a encaissé et pas encore reversé, propriétaire par propriétaire, à la date de la bascule.`,
        `**Annoncer la date.** À partir de tel jour, tout encaissement est saisi dans le logiciel, et seulement là. L’ancien fichier n’est plus modifié, mais il reste lisible.`,
      ] },
      { heading: 'Logiciel de gestion locative du marché ou sur mesure : comment décider', body: [
        `Il existe des logiciels de gestion locative tout faits, et il est possible d’en faire construire un. Cette page n’en nomme aucun : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un logiciel du marché convient** quand vos locations fonctionnent comme il le prévoit : ses rythmes de loyer, ses moyens de paiement, sa langue, sa quittance, son relevé du propriétaire.`,
        `**Il convient moins** quand il faut le contourner chaque jour : pas d’arabe, pas de loyer payé d’avance sur plusieurs mois, pas d’encaissement en espèces avec reçu numéroté, un relevé du propriétaire que vous refaites à la main.`,
        `**Un logiciel sur mesure se justifie** quand vous gérez beaucoup de biens pour beaucoup de propriétaires avec des mandats différents, quand vous avez plusieurs agences, quand l’espace du locataire et celui du propriétaire portent votre nom, ou quand le logiciel doit se relier à ce que vous avez déjà.`,
        `**Il ne se justifie pas** pour quelques appartements dont le tableur est bien tenu.`,
      ], after: [
        `Avant de choisir, essayez un logiciel du marché avec vos vraies données : quelques biens, un loyer payé d’avance, un retard, une réparation, un relevé de propriétaire. Ce que vous n’arrivez pas à y faire est la liste de vos besoins particuliers.`,
        `Demandez aussi à qui appartiennent les données, et comment on les récupère le jour où l’on change d’outil. La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui tourne mal : sept erreurs', body: [
        `Elles ne tiennent pas à la technique. Elles tiennent à la façon dont le logiciel entre dans l’agence.`,
      ], list: [
        `**Deux sources de vérité.** Le tableur continue « au cas où ». Très vite, le tableur et le logiciel ne disent plus la même chose, et l’équipe croit le tableur.`,
        `**Des reçus en dehors du système.** Un agent encaisse sur place et écrit un reçu à la main. L’argent existe, la quittance n’existe pas, et la relance part chez un locataire qui a payé.`,
        `**Un relevé auquel les propriétaires ne croient pas.** Un solde de départ faux, une ligne sans pièce, un calcul d’honoraires qu’on ne peut pas montrer. La confiance se joue sur les premiers relevés.`,
        `**Une date « payé jusqu’au » fausse à la bascule.** Un loyer payé d’avance mal repris, et le logiciel relance quelqu’un qui est en règle.`,
        `**Des relances sans personne derrière.** Les messages partent, mais personne ne reprend les dossiers qui durent.`,
        `**Des états des lieux sans photos.** L’application existe, mais l’agent coche « bon état » partout pour finir vite.`,
        `**Tout mettre en service le même jour.** Les loyers, les états des lieux, les tickets et les espaces d’un coup. Mieux vaut une partie qui marche que quatre à moitié.`,
      ], after: [
        `Un ordre qui a du sens : les registres et les dossiers, puis les encaissements et les quittances, puis les relances, puis le relevé du propriétaire, puis l’espace du locataire et les états des lieux. Chaque étape se termine par la même vérification : ce que dit le logiciel correspond-il à ce que dit la caisse ?`,
      ] },
      { heading: 'Les meilleurs logiciels de gestion locative et les meilleures entreprises pour en développer un : comment juger', body: [
        `Quel est le meilleur logiciel de gestion locative en Algérie, et quelle est la meilleure entreprise pour en développer un ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de vos biens, de vos contrats et de vos propriétaires. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les entreprises informatiques en Algérie](${L.listIt}) : pour situer les sociétés de logiciel du pays.`,
        `[Les entreprises de développement d’application en Algérie](${L.listApp}) : pour l’application des états des lieux et l’espace du locataire, avec des applications livrées que l’on peut vérifier.`,
        `[Les sites et applications immobiliers en Algérie](${L.listImmo}) : des sites d’annonces, pas des logiciels de gestion locative ; la liste situe ce qui existe déjà autour de l’immobilier.`,
        `[Les logiciels CRM en Algérie](${L.listCrm}) : pour le suivi des demandes et des visites, si vous cherchez un CRM immobilier.`,
      ], after: [
        `Pour juger un produit ou un prestataire, huit questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Un loyer payé plusieurs mois d’avance se saisit-il en une fois ?** Et le dossier dit-il ensuite jusqu’à quand il est payé ?`,
        `**L’encaissement en espèces sort-il un reçu numéroté ?** Et une erreur se corrige-t-elle sans rien effacer ?`,
        `**La quittance part-elle seule ?** Demandez à la voir, avec votre texte.`,
        `**L’ordre des relances se règle-t-il ?** Et s’arrête-t-il dès qu’un paiement est saisi ?`,
        `**L’état des lieux se fait-il sans réseau, avec des photos datées ?** Essayez-le dans un sous-sol.`,
        `**Le relevé du propriétaire se comprend-il sans explication ?** Montrez-le à un propriétaire.`,
        `**Peut-on ajouter une agence sans nouveau projet ?** Voyez-le faire devant vous.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre logiciel de gestion locative', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Un logiciel de gestion locative sur mesure demande un logiciel de gestion pour le bureau, une application mobile pour les états des lieux et pour les locataires, et un espace web pour les propriétaires. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les biens, les contrats, les moyens de paiement, les relances et les écrans des espaces s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel de gestion locative du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de biens et de propriétaires, comment vous suivez les loyers aujourd’hui, et ce qui vous prend le plus de temps chaque mois. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de gestion locative ?', a: `C’est un logiciel qui tient au même endroit, pour chaque bien loué, le contrat, les échéances de loyer, les paiements, les quittances, les relances, l’état des lieux, les réparations et, pour une agence, ce qui revient à chaque propriétaire. On l’appelle aussi logiciel de gestion immobilière ou logiciel de gestion des loyers. Il a trois faces : un écran de gestion pour le bureau, un espace pour le locataire et un espace pour le propriétaire.` },
        { q: 'Quelle différence entre un logiciel de gestion locative, un logiciel d’agence immobilière et un CRM immobilier ?', a: `Le logiciel de gestion locative suit ce qui se passe après la signature : les loyers, les quittances, les réparations, les relevés des propriétaires. Le CRM immobilier suit ce qui se passe avant : les demandes, les visites, les offres. « Logiciel d’agence immobilière » désigne souvent les deux à la fois, avec la publication des annonces. Avant de comparer des outils, écrivez laquelle des deux parties vous manque le plus.` },
        { q: 'Comment le logiciel suit-il un loyer payé plusieurs mois d’avance ?', a: `Le paiement est saisi une seule fois, avec la période qu’il couvre. Le logiciel ferme d’un coup les échéances correspondantes, sort une quittance qui nomme les mois payés, et affiche sur le dossier la date jusqu’à laquelle le loyer est réglé. Le prochain rappel est déjà daté. Personne n’a à se souvenir de la date, et aucune relance ne part pendant la période payée.` },
        { q: 'La quittance de loyer est-elle envoyée automatiquement, même pour un paiement en espèces ?', a: `Oui. Dès que le paiement est enregistré, en espèces avec un reçu numéroté, par virement, ou en ligne là où c’est disponible, la quittance part vers le locataire et se range dans son espace. Elle nomme le bien, la période, le montant et le moyen de paiement, et son texte se règle selon vos contrats. Une erreur de saisie ne s’efface pas : elle s’annule par une ligne inverse.` },
        { q: 'Comment fonctionnent les relances de loyer en retard ?', a: `Selon un ordre écrit à l’avance : un rappel avant l’échéance, une première relance, une deuxième avec le relevé du locataire, puis le dossier passe au gérant. Le nombre d’étapes et les jours entre elles se règlent, contrat par contrat ; les délais du dessin de cette page sont un exemple construit. Les relances s’arrêtent dès qu’un paiement est saisi. Ce que l’on fait d’un retard qui dure est une question juridique, en dehors de cette page.` },
        { q: 'Peut-on faire l’état des lieux sur un téléphone, sans réseau ?', a: `Oui, si l’application a été construite pour cela. L’agent suit une liste pièce par pièce, prend des photos datées, relève les compteurs et fait signer sur l’écran. Tout s’enregistre dans le téléphone et s’envoie quand le réseau revient. À la sortie, l’application met côte à côte l’état d’entrée et l’état de sortie. Elle ne décide pas qui paie quoi : cela se règle entre les parties, selon le contrat.` },
        { q: 'Que contient le relevé envoyé au propriétaire ?', a: `Ce que l’agence a encaissé pour lui, ce qu’elle a dépensé, ses honoraires selon le mandat, les jours où un bien est resté vide, et ce qu’elle lui a reversé, avec la date et la référence du virement. Derrière chaque ligne, la pièce s’ouvre : quittance, facture, calcul. Dans l’exemple construit de cette page, les montants sont en unités, sans monnaie.` },
        { q: 'Que voit le locataire dans son espace ?', a: `Ses quittances depuis l’entrée, sa prochaine échéance, ce qui reste dû s’il y a un retard, ses documents (le contrat, l’état des lieux d’entrée), ses demandes de réparation avec leur état, et les messages de l’agence. Il y entre avec son numéro de téléphone et un code reçu par SMS. Il ne voit que son dossier.` },
        { q: 'Le même logiciel sert-il à la location saisonnière ?', a: `Pas tel quel. La location à l’année repose sur un dossier et un échéancier par mois ; la location saisonnière repose sur un calendrier de réservations par nuit, avec un prix qui change selon la période, un acompte, et une règle qui empêche deux réservations sur la même nuit. Les registres des biens et des propriétaires, les encaissements et le relevé du propriétaire peuvent être communs. Si vous faites les deux, demandez un seul registre des biens et deux façons de les louer.` },
        { q: 'Comment passer du tableur Excel au logiciel de gestion locative ?', a: `En partant de lui. On rassemble les biens, les propriétaires, les locataires, les contrats et les paiements ; on nettoie le fichier ; on l’importe à blanc pour voir ce que le logiciel a compris ; on fixe pour chaque dossier la date jusqu’à laquelle le loyer est payé, vérifiée avec le carnet de reçus ; on vérifie ce qui est dû à chaque propriétaire. À partir d’une date annoncée, tout encaissement est saisi dans le logiciel, et seulement là.` },
        { q: 'Faut-il un logiciel de gestion locative du marché ou un logiciel sur mesure ?', a: `Un logiciel du marché convient quand vos locations fonctionnent comme il le prévoit. Un logiciel sur mesure se justifie quand vous gérez beaucoup de biens avec des mandats différents, quand vous avez plusieurs agences, quand les espaces du locataire et du propriétaire doivent porter votre nom, ou quand le logiciel doit se relier à ce que vous avez déjà. Essayez d’abord un logiciel du marché avec vos vraies données : ce que vous n’arrivez pas à y faire est la liste de vos besoins particuliers.` },
        { q: 'Qui peut développer un logiciel de gestion locative en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre agence ou votre parc se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix : il dépend du nombre de biens et d’agences, des moyens de paiement et des espaces à construire, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Sept questions simples. Il leur manque un seul endroit, et une date.' },
      { after: 5, text: 'Les dates sortent du dossier, pas de la mémoire de quelqu’un.' },
    ],
    cta: { eyebrow: 'Votre logiciel de gestion locative', title: 'Parlons de vos biens, de vos loyers et de vos propriétaires', body: 'Envoyez trois lignes : le nombre de biens et de propriétaires, comment vous suivez les loyers aujourd’hui, et ce qui vous prend le plus de temps chaque mois. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.syndic, kind: 'Copropriété', name: 'Logiciel de syndic : appels de charges et application des résidents' },
      { href: L.agence, kind: 'Immobilier', name: 'Agence immobilière : organiser l’équipe au-delà de WhatsApp et de Google Sheets' },
      { href: L.promoteur, kind: 'Promoteurs', name: 'Espace acquéreur et suivi de chantier pour un promoteur immobilier' },
      { href: L.voiture, kind: 'Location', name: 'Plateforme de location de voiture : réservation, caution, état des lieux' },
      { href: L.tickets, kind: 'Tickets', name: 'Logiciel de gestion de tickets : application mobile et tableau de bord' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.paiement, kind: 'Paiement', name: 'Intégrer le paiement en ligne dans une application' },
      { href: L.reprise, kind: 'Données', name: 'Reprendre ses données d’Excel sans rien perdre' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre logiciel de gestion locative' },
    ] },
  },

  en: {
    kind: 'Rental management software · Rents, receipts, reminders · Algeria · 2027', title: 'Rental management software in Algeria (2027): rents, receipts, late-rent reminders, inventories and a tenant’s space, and how it is built',
    dek: 'Rental management software in Algeria (“logiciel gestion locative”): what it does when rents are tracked in a spreadsheet and a notebook, nobody knows until when a rent paid in advance is settled, and the owner calls to ask what was collected. The rental record, the schedule of due dates, payments and the receipt, reminders, the inventory on a phone, repairs, the owner’s statement, vacancy, the tenant’s space, roles, several agencies, seasonal rental, starting from the spreadsheet, off-the-shelf product or custom build, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '19 min read', author: 'Symloop', about: ['Rental management software', 'Property management software', 'Real-estate agency software', 'Rent tracking software', 'Rental management app', 'Seasonal rental software', 'Real-estate CRM'],
    intro: [
      `**Rental management software (“logiciel gestion locative” in French) keeps in one place, for each rented property, the contract, the rent due dates, what has been paid and until when, the receipts, the reminders, the inventory, the repairs and what goes back to the owner.** It replaces the rent spreadsheet, the receipt book and the memory of the one person who “knows”. It also gives the tenant a space on a phone, and the owner a statement that can be read without a call.`,
      `This page is for those who rent out and manage property in Algeria: the real-estate agency that manages rentals for several owners, the owner of several flats or shops, the company with a rental portfolio. It answers those who search for “logiciel gestion locative”, “rental management software”, “property management software”, “real-estate agency software” or “rental management app”, and who want to know what such software does and how it is built.`,
      `**It does not say what the law requires of a landlord, a tenant or an agency, and it covers neither tax nor accounting: those questions are outside this page. Where a rule matters, the software is configured with the terms of each rental contract. It names no product, gives no price and promises no result; every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'Seven questions a spreadsheet and a notebook cannot answer', body: [
        `Here is an agency built for the example: a manager, two agents, one person at the cash desk, and properties entrusted by several owners. Everything in it is invented, including the durations and the numbers: it is a constructed example. Those who manage rentals will recognise their month in it.`,
      ], list: [
        `**“Until when is this rent paid?”** A tenant paid several months in one go. It is written in a notebook, on the date of the payment. Months later, nobody can say on which date the tenant owes again.`,
        `**“Who is late, today?”** The spreadsheet has one column per month and coloured cells. A late rent is noticed three weeks after the due date, when somebody scrolls through the sheet.`,
        `**“Where is the receipt?”** It is written by hand. The copy is in a receipt book, the book is in a drawer, and the tenant has lost the original.`,
        `**“How much deposit was paid, and what state was the flat in?”** The amount and the state at entry are in the memory of the agent who did the visit. That agent has left the agency.`,
        `**“What did you collect for me this month?”** The owner calls. To answer, somebody has to open the spreadsheet, the receipt book and the bank statement.`,
        `**“And the leak I told you about?”** The repair was promised on the phone. It is written nowhere.`,
        `**“How long has this flat been empty?”** Nobody counts the days. The listing was published, or not: you have to ask.`,
      ], after: [
        `None of these questions is hard. They only need the information to be in one place, with a date. That is the job of rental management software.`,
      ] },
      { heading: 'What rental management software does, depending on who you are', body: [
        `Whether you call it rental management software, property management software or rent tracking software, the core is the same: one record per rental, and a schedule of due dates that comes out of it. What changes is what is built around it.`,
      ], list: [
        `**An agency that manages for several owners.** It needs everything: the records, the payments, the reminders, and above all the statement sent to each owner, with what was collected, spent and paid out.`,
        `**An owner of several flats or shops.** There is no statement to send. The owner wants to know who has paid until when, keep the receipts and the inventories, and follow the repairs.`,
        `**A company with a rental portfolio.** It adds roles, a log of who changed what, several sites, and a link with its other tools.`,
        `**An agency that also sells.** Following enquiries, visits and offers is another tool, often called a real-estate CRM. It can live in the same system or beside it: see [CRM software in Algeria](${L.listCrm}) and [organising the team of a property agency](${L.agence}).`,
      ], after: [
        `**Who can build it in Algeria?** An off-the-shelf product is requested from its publisher. Software made for your agency or your portfolio is requested from a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a mobile app or a web platform; this page also points to sourced lists of companies, with no ranking.`,
        `Managing a co-owned building, with charges per unit and a residents’ app, is a neighbouring subject with its own page: [syndic software](${L.syndic}). Here the subject is the rented property: the rents, the tenants, the owners’ statements.`,
        `Whether you searched for “real-estate agency rental software”, “rental management app” or “real-estate CRM”, the rest of the page details each part, starting with the record everything comes from.`,
      ] },
      { heading: 'The rental record: the sheet everything starts from', body: [
        `A spreadsheet follows payments. Rental management software follows rentals. The difference lies in one sheet: the rental record, created on the day the tenant moves in.`,
      ], list: [
        `**The property, the tenant, the owner.** Three links to three registers. A name is never typed twice.`,
        `**The start date, and the end date if the contract has one.** The software warns before that date; what happens next depends on the contract.`,
        `**The rent and its rhythm.** By month, by quarter, by year, or paid in advance for a period: the software takes what is written in the contract.`,
        `**The period already paid.** The most useful line of the record: “paid until…”. It is updated at each payment.`,
        `**The deposit.** The amount received, the date, the means of payment. What becomes of it at exit is decided between the parties, according to the contract; the software keeps the facts.`,
        `**The scanned documents.** The signed contract, the tenant’s papers, the inventories. Each one is attached to the record, with its date.`,
        `**Charges and meters, if the contract mentions them.** What is billed back to the tenant, and the meter readings at entry and at exit.`,
      ], after: [
        `The software holds no rule of its own. Each record is configured with the terms of its contract: the amount, the dates, the rhythm, who bears what. What the contract must contain is a question for your advisers, outside this page.`,
        `When the rent changes, the old amount is not overwritten: the record keeps each amount with the date it took effect, and the schedule follows.`,
      ] },
      { heading: 'Around the record: the property, the owner, the tenant', body: [
        `The record links three registers. Each one has to be correct before the first rent is recorded.`,
      ], list: [
        `**The property.** A flat, a villa, a shop, an office, a warehouse. An address, a floor, a surface area, what comes with it, photos. A whole building is described as a group of properties.`,
        `**The owner.** Contact details, properties, and, for an agency, what the management agreement signed with that owner says: what the agency does, its fee, when and how it pays out.`,
        `**The tenant.** A person or a company, with checked contact details: the tenant’s phone number is what opens the tenant’s space.`,
        `**The history of the property.** The successive tenants, the empty periods, the repairs. The life of a flat can be read on one page.`,
        `**Special cases.** A property with several owners, several tenants on one contract, a shop rented with a parking space. Better to plan for them than to discover them at the first receipt.`,
      ], after: [
        `A property developer who keeps units to rent them out often starts from the list of units and buyers; what happens before the keys are handed over is described on the page about [the buyer portal and site progress](${L.promoteur}).`,
      ] },
      { heading: 'The schedule: the software knows until when each rent is paid', body: [
        `From the record, the software produces the schedule: the list of dates on which a rent is due, and for what amount. Nobody types it.`,
        `**Change the number of units under management: each line is a unit over twelve months, and its bar runs to the last month paid.**`,
      ], visual: 'echeancier', after: [
        `In this constructed example, an agency manages 12 units. Today, 7 rents are up to date, 2 were paid in advance, 2 are late, and 1 unit no longer has a tenant. If every rent is monthly, that makes up to 144 due dates to follow in the year.`,
        `Look at the bars that go past the line for today: those are the rents paid in advance. In a spreadsheet, such a payment is one line on the date the money came in. In the schedule, it closes in one go every due date it covers, and the next one is already dated.`,
        `The bars that stop before the line are the late rents. The software counts them in days, and nobody has to scroll through a sheet. With 24 units, in the same constructed example, that makes up to 288 due dates in the year: one person’s memory no longer keeps up.`,
        `These units and these late rents were invented for the drawing: a marker, not a measurement.`,
      ] },
      { heading: 'One rent, three cases: paid on time, paid in advance, late', body: [
        `Every due date ends in one of three ways. The software does not do the same thing in all three.`,
        `**Choose a case: five dates around the due date show what the software does, and what it does not do.**`,
      ], visual: 'loyer', after: [
        `**Paid on time.** The payment is recorded, the receipt is sent, the next due date opens. No chasing message is sent: a tenant who has paid must never receive a late-rent reminder.`,
        `**Paid several months in advance.** The payment is recorded once. One receipt names the months covered, the matching due dates are closed, and the record shows “paid until the end of month 9” in the constructed example of the drawing. The next reminder is already dated.`,
        `**Late.** The software follows a written order: a first reminder, a second one with the tenant’s statement, then the file is handed to the manager. In the drawing, these steps fall three, ten and twenty days after the due date: it is a constructed example. The number of steps and the days between them are settings, contract by contract.`,
        `In all three cases, the date depends on nobody’s memory. It comes out of the record.`,
      ] },
      { heading: 'Collecting and giving a receipt: cash, bank transfer, online payment', body: [
        `Many rents are paid in cash, at the office or hand to hand. The software has to start from there.`,
      ], list: [
        `**Cash, with a numbered receipt.** The person at the cash desk picks the record and types the amount. The software issues a receipt whose number follows the previous one.`,
        `**Bank transfer.** It is recorded with its reference, then matched against the bank statement.`,
        `**Online payment, where it is available.** The tenant pays from the tenant’s space, and the payment records itself on the rental record. What this takes is described here: [integrating online payment into an application](${L.paiement}).`,
        `**The rent receipt, sent automatically.** As soon as the payment is recorded, the receipt goes to the tenant and is filed in the tenant’s space. It names the property, the period paid, the amount and the means of payment. Its wording is set according to your contracts.`,
        `**Part payment.** The software records it, gives a receipt for what was paid, and shows what is still owed on the due date.`,
        `**Correction.** A typing mistake is not erased: it is cancelled by a reverse line, with the name of the person and the reason.`,
        `**The cash of the day.** In the evening, the total cash recorded is compared with what is in the drawer.`,
      ], after: [
        `Out of this comes the tenant’s statement: each due date, each payment, the date, the receipt number, and what is still owed. The manager and the tenant read the same page.`,
      ] },
      { heading: 'Late-rent reminders: a written order, then a person', body: [
        `Chasing a tenant is unpleasant. That is why reminders go out late, and a small delay becomes a long one.`,
      ], list: [
        `**A reminder before the due date.** It prevents oversights, and it offends nobody.`,
        `**A written order after the due date.** First reminder, second reminder, then the manager. The number of steps and the days between them are chosen.`,
        `**The right channel.** A notification in the tenant’s space, an SMS or a message. The choice has its own page: [which channel for which message](${L.notifs}).`,
        `**The same tone for everyone.** The message is written once, reread, and sent to everyone in the same way.`,
        `**The statement attached.** The reminder shows what is owed and since when. It is argued about less.`,
        `**An immediate stop.** As soon as a payment is recorded, the reminders stop.`,
        `**A person for what follows.** When the delay lasts, automatic messages end and the manager takes the file. The calls and what was agreed are noted.`,
      ], after: [
        `What the landlord or the agency does about a delay that lasts depends on the contract and, if needed, on legal advice: it is outside this page. The software gives the facts: the dates, the amounts, the reminders sent.`,
      ] },
      { heading: 'The entry and exit inventory: on a phone, with dated photos', body: [
        `The inventory, the report on the state of the property, is the memory of the flat. On paper it is short, without photos, and nowhere to be found on the day the tenant leaves.`,
      ], list: [
        `**Room by room.** The agent follows a list: hall, living room, kitchen, bedrooms, bathroom. For each item, a state and a remark.`,
        `**Dated photos.** Each photo is taken in the app and attached to the room, with its date and time.`,
        `**Meters and keys.** The meter readings, the number of keys handed over.`,
        `**Without network.** In a stairwell or a basement there is not always a connection. The app saves everything on the phone and sends it when the network comes back. The principle is described here: [the offline app and synchronisation](${L.horsligne}).`,
        `**Signature on the screen.** The tenant and the agent sign on the phone, and each receives the document. What that signature is worth is a question for your advisers.`,
        `**The exit, facing the entry.** At exit, the app takes up the list from the entry. The state then and the state now are seen side by side, photo against photo.`,
      ], after: [
        `The software does not decide who pays for what. It puts before both parties what was found at entry and at exit; the rest is settled between them, according to the contract.`,
        `The same mechanism is used elsewhere: a car rental company inspects the vehicle at departure and on return, see [the car rental platform](${L.voiture}).`,
      ] },
      { heading: 'Repairs: a ticket, a contractor, a cost', body: [
        `A repair promised on the phone is a repair forgotten. In the software, it becomes a ticket.`,
      ], list: [
        `**The report.** The tenant makes it from the tenant’s space, with a photo. The agent can also enter it after a call.`,
        `**An owner for the ticket.** It is assigned to a person at the agency, then to a contractor: plumber, electrician, painter.`,
        `**The property owner’s agreement, if the management agreement requires it.** The quote is sent to the owner; the answer is kept, with its date.`,
        `**The visit.** The date of the work, what was done, a photo afterwards.`,
        `**The cost.** The contractor’s invoice is attached to the ticket, so to the property, so to the owner.`,
        `**Closing.** The tenant confirms it is repaired. The ticket is closed with a note.`,
      ], after: [
        `Who pays for the repair, the owner or the tenant, depends on the contract: the software notes what was decided, it does not rule on it.`,
        `The cost entered on the ticket arrives by itself on the owner’s statement. The statuses of a ticket and the priorities are detailed here: [ticket management software](${L.tickets}).`,
      ] },
      { heading: 'The owner’s statement: collected, spent, paid out', body: [
        `For an agency that manages on behalf of owners, this is the document that matters most. An owner who does not understand the statement calls. An owner who does not believe it takes the properties back.`,
        `**Switch on the lines of the statement one by one: the sheet fills in, the balance changes, and each figure has its document.**`,
      ], visual: 'releve', after: [
        `In this constructed example, an owner has entrusted three units to the agency, and the amounts are in units, with no currency. The rents of two units are collected: 180 units. The agency fee, according to the management agreement, is 18 units. The balance, 162 units, is paid out by bank transfer.`,
        `Still in this constructed example, add the repair: 30 units less, and the balance goes to 132. Add the vacancy days: the amount does not change, but the owner reads why the third unit brought in nothing, and since when the listing has been published.`,
        `Remove the payout line: the balance is right, but the owner does not know when the money was paid. An incomplete statement is not wrong. It just forces a phone call.`,
        `The fee is calculated according to the agreement signed with each owner; the software applies the rule you give it and shows the calculation. Behind each line, the document opens: the receipt, the contractor’s invoice, the transfer reference.`,
        `The owner receives this statement on a fixed date and finds it again in the owner’s space, with the properties, the tenants and the past statements. An owner never sees another owner’s properties.`,
      ] },
      { heading: 'Vacancy: counting the days a property is empty', body: [
        `An empty flat makes no noise. Nobody complains, and nobody counts.`,
      ], list: [
        `**A counter per property.** From the day the tenant leaves, the software counts the days without a contract.`,
        `**The listing.** The publication date, where it is published, who looks after it. To see where listings are published: [property websites and apps in Algeria](${L.listImmo}).`,
        `**Enquiries and visits.** Who called, who visited, what they answered. This is the “CRM” part of the software.`,
        `**Works between two tenants.** A flat empty for painting is not empty for the same reason as a flat with no enquiries. The software tells the two apart.`,
        `**An overview.** The empty properties, sorted by number of days, on one screen.`,
      ], after: [
        `Software does not let a flat for you. But a figure the whole team sees every morning gets dealt with faster than a figure nobody calculates.`,
      ] },
      { heading: 'The tenant’s space, on a phone', body: [
        `For the tenant, the software is an app or a page on a phone. It does not need to do everything.`,
      ], list: [
        `**My receipts.** All of them, since moving in. They are downloaded the day somebody asks for one.`,
        `**My next due date.** The date, the amount, and what is still owed if there is a delay.`,
        `**Pay, where online payment is available.** Otherwise the space says where and how to pay.`,
        `**Report a problem.** A photo, a sentence, and the ticket is sent.`,
        `**My documents.** The signed contract, the entry inventory.`,
        `**Messages from the agency.** A water cut, a contractor’s visit, a change in office hours.`,
      ], after: [
        `You enter with a phone number and a code received by SMS, with no password to remember. The space exists in Arabic and in French.`,
        `A tenant without a smartphone keeps the office and the paper receipt: the software serves both. And a web space is often enough to start with; the mobile app comes when tenants use it.`,
      ] },
      { heading: 'Who sees what, who changed what, and several agencies in one system', body: [
        `One system does not mean everyone sees everything. Each role has its screen.`,
      ], list: [
        `**The manager.** Everything: the records, the payments, the statements, the settings.`,
        `**The agent.** Their properties, their tenants, their inventories, their tickets. Not the settings.`,
        `**The accountant, or the person at the cash desk.** The payments, the receipts, the statements, the cash of the day.`,
        `**The owner.** Their properties and their statements, read-only.`,
        `**The tenant.** Their record, their receipts, their tickets.`,
        `**The contractor.** Only the tickets assigned to them, if they have access.`,
      ], after: [
        `**A log.** Who changed this rent, cancelled this receipt, modified this date? The log keeps the name, the date, the old value and the new one. The day a person leaves the agency, their access is closed. The detail is here: [roles, rights and audit log](${L.droits}).`,
        `**Several agencies or branches.** Each agency has its properties, its team, its cash desk and its receipt numbering. An agent does not see the records of another agency. Management has an overview: the payments, the late rents and the empty properties of all agencies, on one screen.`,
        `Adding an agency should be a setting, not a new project. It is a question to ask early, of a publisher as of a developer.`,
      ] },
      { heading: 'Seasonal rental: a calendar by night, not a schedule by month', body: [
        `A flat rented by the week in summer is not managed like a flat rented by the year. Those who search for “seasonal rental software” are looking for another tool, which can live in the same system.`,
      ], list: [
        `**A booking calendar.** The unit is no longer the month, it is the night. The core of the software becomes one calendar per property.`,
        `**Never two bookings on the same night.** It is the most important rule, and the hardest to keep when requests arrive by phone, by message and through listing sites. It is described here: [the same slot booked twice](${L.creneau}).`,
        `**A price that changes with the period.** Season, weekend, length of stay: a price grid, not a fixed rent.`,
        `**A deposit on booking and a balance.** They take the place of the monthly due date.`,
        `**Cleaning and key handover.** Each departure creates a task before the next arrival.`,
        `**A short inventory.** At each stay, in a few photos.`,
      ], after: [
        `What changes in the build: the rental record and the schedule give way to the booking and the calendar, with a lock that prevents a double booking. The registers of properties and owners, the payments, the tickets and the owner’s statement stay the same.`,
        `If you do both, ask for one register of properties and two ways of renting them. The rules specific to seasonal rental are outside this page.`,
      ] },
      { heading: 'How it is built: seven building blocks', body: [
        `Behind the screens, rental management software is made of well-known blocks. Naming them helps when reading a proposal.`,
      ], list: [
        `**A single database.** The properties, the owners, the tenants, the records, the due dates, the payments. One source of truth.`,
        `**A due-date engine.** It reads each record and creates the due dates to come. When the record changes, it recalculates what is not yet paid, and never touches what is.`,
        `**A payment register that cannot be erased.** Each payment is a line; a correction is a reverse line. Receipt numbers follow one another with no gap.`,
        `**A scheduler.** Every night it looks at the due dates and prepares the day’s reminders.`,
        `**Sending channels.** Notification, SMS, e-mail, according to what each message needs.`,
        `**A document generator.** The receipt, the owner’s statement and the inventory come out as PDF files, from templates you have reread.`,
        `**A mobile app that works without network.** For the inventories and the photos. And a web space for the office, the owner and the tenant.`,
      ], after: [
        `Add to this the storage of documents and photos, the backups and the access rights. None of it is exotic: these are the same blocks as in other management software, assembled around the rental record.`,
        `Online payment and a link with an accounting tool are connections: they are added once the core is running.`,
      ] },
      { heading: 'Starting from the spreadsheet you already have: the import and checking the balances', body: [
        `Nobody starts from zero. There is a spreadsheet, sometimes several, and a receipt book. Going live starts with them.`,
        `Taking over data from a spreadsheet has its own page: [moving your data out of Excel without losing anything](${L.reprise}). Here are the six steps for a rental portfolio.`,
      ], ordered: [
        `**Gather.** The properties, the owners, the tenants, the current contracts, the deposits, and what each tenant has paid.`,
        `**Clean.** A property written three ways, a tenant entered twice, an incomplete phone number. This is fixed in the spreadsheet, before the import.`,
        `**Do a dry-run import.** The software reads the file and shows what it understood, without saving anything. You correct, you start again.`,
        `**Set, for each record, the “paid until” date.** This is the most delicate point. It is checked record by record, against the receipt book, and it is validated by whoever answers for the accounts.`,
        `**Check the owners’ balances.** What the agency has collected and not yet paid out, owner by owner, on the switch-over date.`,
        `**Announce the date.** From that day, every payment is recorded in the software, and only there. The old file is no longer edited, but it stays readable.`,
      ] },
      { heading: 'Off-the-shelf rental management software or a custom build: how to decide', body: [
        `There are ready-made rental management products, and it is possible to have one built. This page names none: we cannot check them for you. Here is how to decide.`,
      ], list: [
        `**An off-the-shelf product fits** when your rentals work the way it expects: its rent rhythms, its means of payment, its language, its receipt, its owner’s statement.`,
        `**It fits less well** when you have to work around it every day: no Arabic, no rent paid in advance over several months, no cash payment with a numbered receipt, an owner’s statement you redo by hand.`,
        `**Custom software is justified** when you manage many properties for many owners with different agreements, when you have several agencies, when the tenant’s space and the owner’s space carry your name, or when the software has to connect to what you already have.`,
        `**It is not justified** for a few flats whose spreadsheet is well kept.`,
      ], after: [
        `Before choosing, try an off-the-shelf product with your real data: a few properties, a rent paid in advance, a late rent, a repair, an owner’s statement. What you cannot manage to do in it is the list of your particular needs.`,
        `Also ask who owns the data, and how you get it back the day you change tools. The question is covered in full here: [custom or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: seven mistakes', body: [
        `They are not about technology. They are about the way the software enters the agency.`,
      ], list: [
        `**Two sources of truth.** The spreadsheet carries on “just in case”. Very soon the spreadsheet and the software no longer say the same thing, and the team believes the spreadsheet.`,
        `**Receipts outside the system.** An agent collects on site and writes a receipt by hand. The money exists, the receipt does not, and the reminder goes to a tenant who has paid.`,
        `**A statement owners do not believe.** A wrong opening balance, a line with no document, a fee calculation that cannot be shown. Trust is won or lost on the first statements.`,
        `**A wrong “paid until” date at switch-over.** A rent paid in advance taken over badly, and the software chases somebody who is in order.`,
        `**Reminders with nobody behind them.** The messages go out, but nobody takes up the files that drag on.`,
        `**Inventories without photos.** The app exists, but the agent ticks “good condition” everywhere to finish quickly.`,
        `**Putting everything into service on the same day.** Rents, inventories, tickets and spaces all at once. Better one part that works than four half-done.`,
      ], after: [
        `An order that makes sense: the registers and the records, then payments and receipts, then reminders, then the owner’s statement, then the tenant’s space and the inventories. Each step ends with the same check: does what the software says match what the cash desk says?`,
      ] },
      { heading: 'The best rental management software and the best companies to build one: how to judge', body: [
        `Which is the best rental management software in Algeria, and which is the best company to build one? We rank nobody here, and we name no product: the answer depends on your properties, your contracts and your owners. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[IT companies in Algeria](${L.listIt}): to get a picture of the country’s software companies.`,
        `[App development companies in Algeria](${L.listApp}): for the inventory app and the tenant’s space, with delivered apps that can be checked.`,
        `[Property websites and apps in Algeria](${L.listImmo}): listing sites, not rental management software; the list shows what already exists around property.`,
        `[CRM software in Algeria](${L.listCrm}): for following enquiries and visits, if you are looking for a real-estate CRM.`,
      ], after: [
        `To judge a product or a provider, eight questions are worth more than a ranking.`,
      ], ordered: [
        `**Can a rent paid several months in advance be recorded in one go?** And does the record then say until when it is paid?`,
        `**Does a cash payment produce a numbered receipt?** And can a mistake be corrected without erasing anything?`,
        `**Does the receipt go out by itself?** Ask to see it, with your wording.`,
        `**Can the order of reminders be set?** And does it stop as soon as a payment is recorded?`,
        `**Can the inventory be done without network, with dated photos?** Try it in a basement.`,
        `**Is the owner’s statement understood without explanation?** Show it to an owner.`,
        `**Can an agency be added without a new project?** Watch it being done in front of you.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your rental management software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Custom rental management software takes management software for the office, a mobile app for the inventories and for the tenants, and a web space for the owners. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The properties, the contracts, the means of payment, the reminders and the screens of the spaces are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If an off-the-shelf rental management product already covers your need, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of properties and owners, how you follow the rents today, and what takes most of your time each month. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is rental management software?', a: `It is software that keeps in one place, for each rented property, the contract, the rent due dates, the payments, the receipts, the reminders, the inventory, the repairs and, for an agency, what goes back to each owner. It is also called property management software or rent tracking software. It has three sides: a management screen for the office, a space for the tenant and a space for the owner.` },
        { q: 'What is the difference between rental management software, real-estate agency software and a real-estate CRM?', a: `Rental management software follows what happens after the signature: the rents, the receipts, the repairs, the owners’ statements. A real-estate CRM follows what happens before: the enquiries, the visits, the offers. “Real-estate agency software” often means both at once, with the publication of listings. Before comparing tools, write down which of the two parts you miss most.` },
        { q: 'How does the software follow a rent paid several months in advance?', a: `The payment is recorded once, with the period it covers. The software closes the matching due dates in one go, issues a receipt that names the months paid, and shows on the record the date until which the rent is settled. The next reminder is already dated. Nobody has to remember the date, and no chasing message is sent during the period paid.` },
        { q: 'Is the rent receipt sent automatically, even for a cash payment?', a: `Yes. As soon as the payment is recorded, in cash with a numbered receipt, by bank transfer, or online where that is available, the receipt goes to the tenant and is filed in the tenant’s space. It names the property, the period, the amount and the means of payment, and its wording is set according to your contracts. A typing mistake is not erased: it is cancelled by a reverse line.` },
        { q: 'How do late-rent reminders work?', a: `In an order written in advance: a reminder before the due date, a first reminder after it, a second one with the tenant’s statement, then the file is handed to the manager. The number of steps and the days between them are settings, contract by contract; the delays in the drawing on this page are a constructed example. Reminders stop as soon as a payment is recorded. What is done about a delay that lasts is a legal question, outside this page.` },
        { q: 'Can the inventory be done on a phone, without network?', a: `Yes, if the app was built for it. The agent follows a list room by room, takes dated photos, reads the meters and has the document signed on the screen. Everything is saved on the phone and sent when the network comes back. At exit, the app puts the entry state and the exit state side by side. It does not decide who pays for what: that is settled between the parties, according to the contract.` },
        { q: 'What does the statement sent to the owner contain?', a: `What the agency collected for the owner, what it spent, its fee according to the management agreement, the days a property stayed empty, and what it paid out, with the date and the transfer reference. Behind each line, the document opens: receipt, invoice, calculation. In the constructed example on this page, the amounts are in units, with no currency.` },
        { q: 'What does the tenant see in the tenant’s space?', a: `The receipts since moving in, the next due date, what is still owed if there is a delay, the documents (the contract, the entry inventory), the repair requests with their status, and the messages from the agency. The tenant enters with a phone number and a code received by SMS, and only sees their own record.` },
        { q: 'Can the same software be used for seasonal rental?', a: `Not as it stands. Rental by the year rests on a record and a schedule by month; seasonal rental rests on a booking calendar by night, with a price that changes with the period, a deposit on booking, and a rule that prevents two bookings on the same night. The registers of properties and owners, the payments and the owner’s statement can be shared. If you do both, ask for one register of properties and two ways of renting them.` },
        { q: 'How do you move from an Excel spreadsheet to rental management software?', a: `By starting from it. You gather the properties, the owners, the tenants, the contracts and the payments; you clean the file; you do a dry-run import to see what the software understood; you set for each record the date until which the rent is paid, checked against the receipt book; you check what is owed to each owner. From an announced date, every payment is recorded in the software, and only there.` },
        { q: 'Off-the-shelf rental management software or custom software?', a: `An off-the-shelf product fits when your rentals work the way it expects. Custom software is justified when you manage many properties with different agreements, when you have several agencies, when the tenant’s and the owner’s spaces have to carry your name, or when the software has to connect to what you already have. Try an off-the-shelf product first with your real data: what you cannot manage to do in it is the list of your particular needs.` },
        { q: 'Who can build rental management software in Algeria, and how much does it cost?', a: `An off-the-shelf product is requested from its publisher. Software made for your agency or your portfolio is requested from a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app or a web platform. This page gives no price: it depends on the number of properties and agencies, the means of payment and the spaces to build, and it is written down before signing, next to the list of what is included. The page points to sourced lists that rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Seven simple questions. What they lack is one place, and a date.' },
      { after: 5, text: 'The dates come out of the record, not out of somebody’s memory.' },
    ],
    cta: { eyebrow: 'Your rental management software', title: 'Let’s talk about your properties, your rents and your owners', body: 'Send three lines: the number of properties and owners, how you follow the rents today, and what takes most of your time each month. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.syndic, kind: 'Co-ownership', name: 'Syndic software: calls for charges and a residents’ app' },
      { href: L.agence, kind: 'Property', name: 'Property agency: organising the team beyond WhatsApp and Google Sheets' },
      { href: L.promoteur, kind: 'Developers', name: 'Buyer portal and site progress for a property developer' },
      { href: L.voiture, kind: 'Rental', name: 'Car rental platform: booking, deposit, vehicle inspection' },
      { href: L.tickets, kind: 'Tickets', name: 'Ticket management software: mobile app and dashboard' },
      { href: L.choisir, kind: 'Custom software', name: 'Custom or existing software: how to choose' },
      { href: L.paiement, kind: 'Payment', name: 'Integrating online payment into an application' },
      { href: L.reprise, kind: 'Data', name: 'Moving your data out of Excel without losing anything' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.mobile, kind: 'Services', name: 'Mobile apps' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your rental management software' },
    ] },
  },

  ar: {
    kind: `برنامج تسيير الإيجارات · الإيجارات، الوصولات، التذكيرات · الجزائر · ${I(2027)}`, title: 'برنامج تسيير الإيجارات في الجزائر (2027): الإيجارات، والوصولات، والتذكيرات، ومعاينة الدخول والخروج، وفضاء المستأجر، وكيف يُبنى',
    dek: 'برنامج تسيير الإيجارات في الجزائر: ماذا يفعل برنامج تسيير العقارات المؤجَّرة حين تُتابَع الإيجارات في جدول ودفتر، ولا يعرف أحد إلى متى سُدّد إيجار دُفع مسبقاً، ويتصل المالك ليسأل عمّا حُصّل. ملف الإيجار، وجدول الاستحقاقات، والتحصيل ووصل الإيجار، والتذكيرات، والمعاينة على الهاتف، والإصلاحات، وكشف المالك، والشغور، وفضاء المستأجر، والأدوار، وعدة وكالات، والإيجار الموسمي، والانطلاق من الجدول، وبرنامج جاهز أم على المقاس، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(19)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج تسيير الإيجارات', 'برنامج تسيير العقارات المؤجَّرة', 'برنامج الوكالة العقارية', 'برنامج متابعة الإيجارات', 'تطبيق تسيير الإيجارات', 'برنامج الإيجار الموسمي'],
    intro: [
      `**برنامج تسيير الإيجارات: هو برنامج يحفظ في مكان واحد، لكل عقار مؤجَّر، العقد، واستحقاقات الإيجار، وما دُفع وإلى متى، والوصولات، والتذكيرات، ومحضر المعاينة، والإصلاحات، وما يعود إلى المالك.** وهو يعوّض جدول الإيجارات، ودفتر الوصولات، وذاكرة الشخص الذي «يعرف». ويعطي المستأجر أيضاً فضاءً على هاتفه، ويعطي المالك كشفاً يقرؤه وحده.`,
      `هذه الصفحة موجّهة إلى من يؤجّر عقارات ويسيّرها في الجزائر: الوكالة العقارية التي تسيّر إيجارات لحساب عدة ملّاك، ومالك عدة شقق أو محلات، والشركة التي لها حظيرة عقارات مؤجَّرة. وهي تجيب من يبحث عن «برنامج تسيير الإيجارات» أو «برنامج تسيير الكراء» أو «برنامج الوكالة العقارية» أو ${I('« logiciel gestion locative »')}، ويريد أن يعرف ماذا يفعل برنامج كهذا وكيف يُبنى.`,
      `**وهي لا تقول ما الذي يطلبه القانون من المؤجِّر أو المستأجر أو الوكالة، ولا تتناول الجباية ولا المحاسبة: هذه المسائل خارج هذه الصفحة. وحيث تهمّ قاعدة، يُضبط البرنامج حسب بنود كل عقد إيجار. ولا تسمّي أي منتَج، ولا تعطي أي سعر، ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب.**`,
    ],
    sections: [
      { heading: 'سبعة أسئلة لا يجيب عنها الجدول والدفتر', body: [
        `هذه وكالة مبنية من أجل المثال: مسيّر، وعونان، وشخص في الصندوق، وعقارات أسندها عدة ملّاك. كل ما فيها مخترَع، حتى المدد والأرقام: هي مثال مركّب. ومن يسيّر إيجارات سيتعرّف على شهره فيها.`,
      ], list: [
        `**«هذا الإيجار مدفوع إلى متى؟»** دفع مستأجر عدة أشهر دفعة واحدة. وذلك مدوَّن في دفتر، بتاريخ الدفع. وبعد أشهر، لا أحد يستطيع أن يقول في أي تاريخ يحلّ عليه الدفع من جديد.`,
        `**«من المتأخر اليوم؟»** في الجدول عمود لكل شهر وخانات ملوَّنة. ويُنتبه إلى التأخر بعد الاستحقاق بثلاثة أسابيع، حين يتصفّح أحدهم الورقة.`,
        `**«أين الوصل؟»** هو مكتوب باليد. نسخته في دفتر، والدفتر في درج، والمستأجر أضاع نسخته.`,
        `**«كم دفع من ضمان، وكيف كانت حالة الشقة؟»** المبلغ وحالة الشقة عند الدخول في ذاكرة العون الذي قام بالزيارة. وقد غادر الوكالة.`,
        `**«ماذا حصّلتم لي هذا الشهر؟»** يتصل المالك. وللجواب، يجب فتح الجدول والدفتر وكشف البنك.`,
        `**«والتسرّب الذي كلّمتكم عنه؟»** وُعد بالإصلاح في الهاتف. وهو غير مكتوب في أي مكان.`,
        `**«منذ متى هذه الشقة فارغة؟»** لا أحد يعدّ الأيام. والإعلان نُشر أو لم يُنشر: يجب أن تسألوا.`,
      ], after: [
        `لا سؤال من هذه الأسئلة صعب. هي تطلب فقط أن تكون المعلومة في مكان واحد، مع تاريخ. وهذا عمل برنامج تسيير الإيجارات.`,
      ] },
      { heading: 'ماذا يفعل برنامج تسيير الإيجارات، حسب من أنتم', body: [
        `سواء سمّيتموه برنامج تسيير الإيجارات، أو برنامج تسيير العقارات، أو برنامج متابعة الإيجارات، فقلبه واحد: ملف لكل إيجار، وجدول استحقاقات يخرج منه. والذي يتغيّر هو ما يوضع حوله.`,
      ], list: [
        `**وكالة تسيّر لحساب عدة ملّاك.** تحتاج إلى كل شيء: الملفات، والتحصيل، والتذكيرات، وخصوصاً الكشف المرسَل إلى كل مالك، وفيه ما حُصّل وما صُرف وما حُوّل له.`,
        `**مالك عدة شقق أو محلات.** ليس عنده كشف يرسله. يريد أن يعرف من دفع وإلى متى، وأن يحفظ الوصولات ومحاضر المعاينة، وأن يتابع الإصلاحات.`,
        `**شركة لها حظيرة عقارات مؤجَّرة.** تضيف الأدوار، وسجلاً يحفظ من غيّر ماذا، وعدة مواقع، وربطاً بأدواتها الأخرى.`,
        `**وكالة تبيع أيضاً.** متابعة الطلبات والزيارات والعروض أداة أخرى، تُسمّى غالباً ${I('CRM')} عقارياً. ويمكن أن تعيش في النظام نفسه أو بجانبه: انظروا [برامج ${I('CRM')} في الجزائر](${L.listCrm}) و[تنظيم فريق الوكالة العقارية](${L.agence}).`,
      ], after: [
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لوكالتكم أو لعقاراتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب؛ وهذه الصفحة تحيل أيضاً إلى قوائم شركات موثَّقة المصادر، دون ترتيب.`,
        `أما تسيير عمارة في ملكية مشتركة، بأعباء لكل حصة وتطبيق للسكان، فموضوع مجاور له صفحته: [برنامج السانديك](${L.syndic}). وموضوعنا هنا هو العقار المؤجَّر: الإيجارات، والمستأجرون، وكشوف الملّاك.`,
        `وسواء بحثتم عن «برنامج تسيير الإيجارات للوكالة العقارية» أو «تطبيق تسيير الإيجارات» أو «${I('CRM')} عقاري»، فما يلي يفصّل كل جزء، بدءاً بالملف الذي ينطلق منه كل شيء.`,
      ] },
      { heading: 'ملف الإيجار: البطاقة التي ينطلق منها كل شيء', body: [
        `الجدول يتابع مدفوعات. وبرنامج تسيير الإيجارات يتابع إيجارات. والفرق في بطاقة واحدة: ملف الإيجار، يُنشأ يوم دخول المستأجر.`,
      ], list: [
        `**العقار، والمستأجر، والمالك.** ثلاثة روابط نحو ثلاثة سجلات. ولا يُكتب اسم مرتين.`,
        `**تاريخ البداية، وتاريخ النهاية إن نصّ عليه العقد.** ينبّه البرنامج قبل هذا التاريخ؛ وما يحدث بعده يتوقف على العقد.`,
        `**الإيجار ووتيرته.** كل شهر، أو كل ثلاثي، أو كل سنة، أو مدفوع مسبقاً عن مدة: يأخذ البرنامج ما هو مكتوب في العقد.`,
        `**المدة المدفوعة.** أنفع سطر في الملف: «مدفوع إلى غاية…». ويُحدَّث مع كل تحصيل.`,
        `**مبلغ الضمان.** المبلغ المستلَم، والتاريخ، ووسيلة الدفع. وما يصير إليه عند الخروج يُقرَّر بين الطرفين، حسب العقد؛ والبرنامج يحفظ الوقائع.`,
        `**الوثائق الممسوحة.** العقد الموقَّع، ووثائق المستأجر، ومحاضر المعاينة. كل وثيقة مربوطة بالملف، مع تاريخها.`,
        `**الأعباء والعدّادات، إن ذكرها العقد.** ما يُعاد تحميله على المستأجر، وقراءات العدّادات عند الدخول وعند الخروج.`,
      ], after: [
        `البرنامج لا يحمل أي قاعدة من عنده. كل ملف يُضبط حسب بنود عقده: المبلغ، والتواريخ، والوتيرة، وما يتحمّله كل طرف. وما يجب أن يتضمّنه العقد سؤال لمستشاريكم، خارج هذه الصفحة.`,
        `وحين يتغيّر الإيجار، لا يُمحى المبلغ القديم: يحفظ الملف كل مبلغ مع تاريخ سريانه، ويتبعه جدول الاستحقاقات.`,
      ] },
      { heading: 'حول الملف: العقار، والمالك، والمستأجر', body: [
        `يربط الملف بين ثلاثة سجلات. ويجب أن يكون كل سجلّ صحيحاً قبل تسجيل أول إيجار.`,
      ], list: [
        `**العقار.** شقة، أو فيلا، أو محل تجاري، أو مكتب، أو مستودع. عنوان، وطابق، ومساحة، وما يُسلَّم معه، وصور. والعمارة الكاملة تُوصف كمجموعة عقارات.`,
        `**المالك.** معلومات الاتصال به، وعقاراته، وللوكالة ما يقوله عقد التسيير المبرم معه: ما تقوم به الوكالة، وأتعابها، ومتى وكيف تحوّل له.`,
        `**المستأجر.** شخص أو شركة، بمعلومات اتصال متحقَّق منها: رقم هاتفه هو الذي يفتح فضاءه.`,
        `**تاريخ العقار.** المستأجرون المتعاقبون، وفترات الشغور، والإصلاحات. تُقرأ حياة الشقة في صفحة واحدة.`,
        `**الحالات الخاصة.** عقار لعدة ملّاك، وعدة مستأجرين في عقد واحد، ومحل مؤجَّر مع موقف سيارة. الأفضل توقّعها، لا اكتشافها عند أول وصل.`,
      ], after: [
        `المرقّي العقاري الذي يحتفظ بحصص ليؤجّرها ينطلق غالباً من قائمة حصصه ومشتريه؛ وما يحدث قبل تسليم المفاتيح موصوف في صفحة [فضاء المشتري ومتابعة الورشة](${L.promoteur}).`,
      ] },
      { heading: 'جدول الاستحقاقات: البرنامج يعرف إلى متى دُفع كل إيجار', body: [
        `انطلاقاً من الملف، يصنع البرنامج جدول الاستحقاقات: قائمة التواريخ التي يحلّ فيها إيجار، وبأي مبلغ. ولا يكتبها أحد.`,
        `**غيّروا عدد العقارات المسيَّرة: كل سطر عقار على اثني عشر شهراً، وشريطه يمتد إلى آخر شهر مدفوع.**`,
      ], visual: 'echeancier', after: [
        `في هذا المثال المركّب، تسيّر وكالة ${I(12)} عقاراً. اليوم، ${I(7)} إيجارات بلا تأخير، و${I(2)} دُفعا مسبقاً، و${I(2)} متأخران، وعقار واحد لم يبقَ فيه مستأجر. وإذا كان كل إيجار شهرياً، فهذه حتى ${I(144)} استحقاقاً تُتابَع في السنة.`,
        `انظروا إلى الأشرطة التي تتجاوز خط اليوم: هي الإيجارات المدفوعة مسبقاً. في الجدول، دفعٌ كهذا سطر بتاريخ دخول المال. وفي جدول الاستحقاقات، يُغلق دفعة واحدة كل الاستحقاقات التي يغطّيها، والاستحقاق القادم مؤرَّخ من الآن.`,
        `والأشرطة التي تقف قبل الخط هي التأخرات. يعدّها البرنامج بالأيام، دون أن يتصفّح أحد ورقة. ومع ${I(24)} عقاراً، في المثال المركّب نفسه، فهذه حتى ${I(288)} استحقاقاً في السنة: ذاكرة شخص واحد لم تعد تكفي.`,
        `هذه العقارات وهذه التأخرات مخترَعة من أجل الرسم: علامة تقريبية وليست قياساً.`,
      ] },
      { heading: 'إيجار واحد، وثلاث حالات: دُفع في وقته، دُفع مسبقاً، متأخر', body: [
        `كل استحقاق ينتهي بإحدى ثلاث طرق. والبرنامج لا يفعل الشيء نفسه في الثلاث.`,
        `**اختاروا حالة: خمسة تواريخ حول الاستحقاق تُظهر ما يفعله البرنامج، وما لا يفعله.**`,
      ], visual: 'loyer', after: [
        `**دُفع في وقته.** يُسجَّل الدفع، ويُرسَل الوصل، ويُفتح الاستحقاق الموالي. ولا يُرسَل أي تذكير بالتأخر: المستأجر الذي دفع يجب ألا يتلقى تذكيراً أبداً.`,
        `**دُفع عدة أشهر مسبقاً.** يُسجَّل الدفع مرة واحدة. وصل واحد يذكر الأشهر المغطّاة، وتُغلَق الاستحقاقات المقابلة، ويُظهر الملف «مدفوع إلى نهاية الشهر ${I(9)}» في المثال المركّب للرسم. والتذكير الموالي مؤرَّخ من الآن.`,
        `**متأخر.** يتبع البرنامج ترتيباً مكتوباً: تذكير أول، ثم ثانٍ مع كشف المستأجر، ثم يُحال الملف إلى المسيّر. وفي الرسم، تقع هذه المراحل بعد الاستحقاق بثلاثة أيام وعشرة أيام وعشرين يوماً: هذا مثال مركّب. وعدد المراحل والأيام بينها يُضبطان عقداً بعقد.`,
        `وفي الحالات الثلاث، لا يتوقف التاريخ على ذاكرة أحد. هو يخرج من الملف.`,
      ] },
      { heading: 'التحصيل وتسليم الوصل: نقداً، بتحويل بنكي، بالدفع الإلكتروني', body: [
        `إيجارات كثيرة تُدفع نقداً، في المكتب أو يداً بيد. وعلى البرنامج أن ينطلق من هنا.`,
      ], list: [
        `**النقد، بوصل مرقَّم.** يختار الشخص في الصندوق الملف ويُدخل المبلغ. فيُخرج البرنامج وصلاً رقمه يتبع الرقم السابق.`,
        `**التحويل البنكي.** يُسجَّل مع مرجعه، ثم يُطابَق مع كشف البنك.`,
        `**الدفع الإلكتروني، حيث هو متاح.** يدفع المستأجر من فضائه، ويُسجَّل الدفع وحده على ملفه. وما يتطلبه ذلك موصوف هنا: [إدماج الدفع الإلكتروني في تطبيق](${L.paiement}).`,
        `**وصل الإيجار، يُرسَل آلياً.** فور تسجيل الدفع، يذهب الوصل إلى المستأجر ويُحفظ في فضائه. وهو يذكر العقار، والمدة المدفوعة، والمبلغ، ووسيلة الدفع. ونصّه يُضبط حسب عقودكم.`,
        `**الدفع الجزئي.** يسجّله البرنامج، ويعطي وصلاً بما دُفع، ويُظهر ما بقي على الاستحقاق.`,
        `**التصحيح.** خطأ الإدخال لا يُمحى: يُلغى بسطر معاكس، مع اسم الشخص والسبب.`,
        `**صندوق اليوم.** في المساء، يُقارَن مجموع النقد المسجَّل بما في الدرج.`,
      ], after: [
        `ومن هنا يخرج كشف المستأجر: كل استحقاق، وكل دفع، والتاريخ، ورقم الوصل، وما بقي. والمسيّر والمستأجر يقرآن الصفحة نفسها.`,
      ] },
      { heading: 'تذكيرات الإيجار المتأخر: ترتيب مكتوب، ثم شخص', body: [
        `تذكير مستأجر بالدفع أمر مزعج. ولهذا تتأخر التذكيرات، ويصير التأخر القصير تأخراً طويلاً.`,
      ], list: [
        `**تذكير قبل الاستحقاق.** يجنّب حالات نسيان، ولا يحرج أحداً.`,
        `**ترتيب مكتوب بعد الاستحقاق.** تذكير أول، ثم ثانٍ، ثم المسيّر. وعدد المراحل والأيام بينها تُختار.`,
        `**القناة المناسبة.** إشعار في فضاء المستأجر، أو رسالة قصيرة، أو رسالة. ولهذا الاختيار صفحته: [أي قناة لأي رسالة](${L.notifs}).`,
        `**النبرة نفسها للجميع.** تُكتب الرسالة مرة واحدة، وتُراجَع، وتُرسَل إلى الجميع بالطريقة نفسها.`,
        `**الكشف مرفق.** يُظهر التذكير ما هو مستحق ومنذ متى. فيقلّ الجدال حوله.`,
        `**توقّف فوري.** فور تسجيل دفع، تتوقف التذكيرات.`,
        `**شخص لما بعد ذلك.** حين يطول التأخر، تتوقف الرسائل الآلية ويستلم المسيّر الملف. وتُدوَّن مكالماته وما اتُّفق عليه.`,
      ], after: [
        `ما يفعله المؤجِّر أو الوكالة أمام تأخر يطول يتوقف على العقد، وعند الحاجة على استشارة قانونية: وهذا خارج هذه الصفحة. والبرنامج يعطي الوقائع: التواريخ، والمبالغ، والتذكيرات المرسَلة.`,
      ] },
      { heading: 'معاينة الدخول والخروج: على الهاتف، بصور مؤرَّخة', body: [
        `محضر المعاينة، أي وصف حالة العقار، هو ذاكرة الشقة. وعلى الورق، هو قصير، بلا صور، ولا يُعثر عليه يوم الخروج.`,
      ], list: [
        `**غرفة بغرفة.** يتبع العون قائمة: المدخل، وغرفة الجلوس، والمطبخ، والغرف، والحمّام. ولكل عنصر حالة وملاحظة.`,
        `**صور مؤرَّخة.** كل صورة تُلتقط في التطبيق وتُربط بالغرفة، مع تاريخها وساعتها.`,
        `**العدّادات والمفاتيح.** قراءات العدّادات، وعدد المفاتيح المسلَّمة.`,
        `**بلا شبكة.** في بيت الدرج أو في القبو، لا يوجد اتصال دائماً. فيحفظ التطبيق كل شيء في الهاتف ويرسله حين تعود الشبكة. والمبدأ موصوف هنا: [التطبيق الذي يعمل بلا اتصال والمزامنة](${L.horsligne}).`,
        `**التوقيع على الشاشة.** يوقّع المستأجر والعون على الهاتف، ويستلم كل واحد الوثيقة. وقيمة هذا التوقيع سؤال لمستشاريكم.`,
        `**الخروج، أمام الدخول.** عند الخروج، يستعيد التطبيق قائمة الدخول. فتُرى الحالة يومها والحالة اليوم جنباً إلى جنب، صورة أمام صورة.`,
      ], after: [
        `البرنامج لا يقرّر من يدفع ماذا. هو يضع أمام الطرفين ما عُوين عند الدخول وعند الخروج؛ والباقي يُسوّى بينهما، حسب العقد.`,
        `والآلية نفسها تنفع في مكان آخر: مؤجِّر السيارات يعاين المركبة عند الانطلاق وعند العودة، انظروا [منصة كراء السيارات](${L.voiture}).`,
      ] },
      { heading: 'الإصلاحات: تذكرة، وحِرفي، وتكلفة', body: [
        `الإصلاح الموعود به في الهاتف إصلاح منسيّ. وفي البرنامج، يصير تذكرة.`,
      ], list: [
        `**التبليغ.** يقوم به المستأجر من فضائه، مع صورة. ويستطيع العون أيضاً إدخاله بعد مكالمة.`,
        `**مسؤول.** تُسنَد التذكرة إلى شخص في الوكالة، ثم إلى حِرفي: سبّاك، أو كهربائي، أو دهّان.`,
        `**موافقة المالك، إن طلبها عقد التسيير.** يُرسَل إليه الكشف التقديري؛ ويُحفظ جوابه، مع تاريخه.`,
        `**الزيارة.** تاريخ التدخل، وما أُنجز، وصورة بعده.`,
        `**التكلفة.** فاتورة الحِرفي مربوطة بالتذكرة، ومنها بالعقار، ومنه بالمالك.`,
        `**الإغلاق.** يؤكد المستأجر أن الإصلاح تمّ. وتُغلَق التذكرة بملاحظة.`,
      ], after: [
        `من يدفع الإصلاح، المالك أم المستأجر، يتوقف على العقد: البرنامج يدوّن ما تقرَّر، ولا يفصل فيه.`,
        `والتكلفة المدخَلة في التذكرة تصل وحدها إلى كشف المالك. وحالات التذكرة والأولويات مفصَّلة هنا: [برنامج إدارة التذاكر](${L.tickets}).`,
      ] },
      { heading: 'كشف المالك: ما حُصّل، وما صُرف، وما حُوّل', body: [
        `للوكالة التي تسيّر لحساب ملّاك، هذه أهمّ وثيقة. المالك الذي لا يفهم كشفه يتصل. والمالك الذي لا يصدّقه يسترجع عقاراته.`,
        `**فعّلوا أسطر الكشف واحداً واحداً: تمتلئ الورقة، ويتغيّر الرصيد، ولكل رقم وثيقته.**`,
      ], visual: 'releve', after: [
        `في هذا المثال المركّب، أسند مالك ثلاثة عقارات إلى الوكالة، والمبالغ بالوحدات، دون عملة. إيجارات عقارين محصَّلة: ${I(180)} وحدة. وأتعاب الوكالة، حسب عقد التسيير، ${I(18)} وحدة. والرصيد، ${I(162)} وحدة، يُحوَّل للمالك بتحويل بنكي.`,
        `ودائماً في هذا المثال المركّب، أضيفوا الإصلاح: ${I(30)} وحدة أقل، فيصير الرصيد ${I(132)}. وأضيفوا أيام الشغور: لا يتغيّر المبلغ، لكن المالك يقرأ لماذا لم يدرّ العقار الثالث شيئاً، ومنذ متى نُشر الإعلان.`,
        `واحذفوا سطر التحويل: الرصيد صحيح، لكن المالك لا يعرف متى دُفع له. الكشف الناقص ليس خاطئاً. هو فقط يفرض مكالمة هاتفية.`,
        `تُحسب الأتعاب حسب عقد التسيير المبرم مع كل مالك؛ والبرنامج يطبّق القاعدة التي تعطونها له ويُظهر الحساب. ووراء كل سطر تُفتح الوثيقة: الوصل، وفاتورة الحِرفي، ومرجع التحويل.`,
        `يستلم المالك هذا الكشف في تاريخ ثابت، ويجده في فضائه، مع عقاراته ومستأجريه وكشوفه السابقة. ولا يرى أبداً عقارات مالك آخر.`,
      ] },
      { heading: 'الشغور: عدّ الأيام التي يبقى فيها العقار فارغاً', body: [
        `الشقة الفارغة لا تُحدث ضجيجاً. لا أحد يشتكي، ولا أحد يعدّ.`,
      ], list: [
        `**عدّاد لكل عقار.** منذ خروج المستأجر، يعدّ البرنامج الأيام التي تمرّ بلا عقد.`,
        `**الإعلان.** تاريخ النشر، ومكان النشر، والشخص المكلَّف به. ولمعرفة أين تُنشر الإعلانات: [مواقع وتطبيقات العقارات في الجزائر](${L.listImmo}).`,
        `**الطلبات والزيارات.** من اتصل، ومن زار، وبماذا أجاب. وهذا هو جزء ${I('CRM')} في البرنامج.`,
        `**الأشغال بين مستأجرَين.** العقار الفارغ من أجل الدهان ليس فارغاً للسبب نفسه كعقار بلا طلبات. والبرنامج يميّز بينهما.`,
        `**نظرة شاملة.** العقارات الفارغة، مرتَّبة حسب عدد الأيام، في شاشة واحدة.`,
      ], after: [
        `البرنامج لا يؤجّر شقة مكانكم. لكن الرقم الذي يراه الفريق كله كل صباح يُعالَج أسرع من رقم لا يحسبه أحد.`,
      ] },
      { heading: 'فضاء المستأجر، على هاتفه', body: [
        `للمستأجر، البرنامج تطبيق أو صفحة على هاتفه. ولا يحتاج إلى أن يفعل كل شيء.`,
      ], list: [
        `**وصولاتي.** كلها، منذ الدخول. يحمّلها يوم يُطلب منه وصل.`,
        `**استحقاقي القادم.** التاريخ، والمبلغ، وما بقي إن وُجد تأخر.`,
        `**الدفع، حيث الدفع الإلكتروني متاح.** وإلا، يذكّر الفضاء بمكان الدفع وطريقته.`,
        `**التبليغ عن مشكل.** صورة، وجملة، فتذهب التذكرة.`,
        `**وثائقي.** العقد الموقَّع، ومحضر معاينة الدخول.`,
        `**رسائل الوكالة.** قطع الماء، وزيارة حِرفي، وتغيير في أوقات المكتب.`,
      ], after: [
        `يُدخَل إليه برقم الهاتف ورمز يصل في رسالة قصيرة، دون كلمة سر تُحفظ. والفضاء موجود بالعربية والفرنسية.`,
        `والمستأجر الذي لا يملك هاتفاً ذكياً يبقى له المكتب والوصل الورقي: البرنامج يخدم الاثنين. وفضاء ويب يكفي غالباً للبداية؛ ويأتي تطبيق الجوال حين يستعمله المستأجرون.`,
      ] },
      { heading: 'من يرى ماذا، ومن غيّر ماذا، وعدة وكالات في نظام واحد', body: [
        `نظام واحد لا يعني أن الجميع يرى كل شيء. لكل دور شاشته.`,
      ], list: [
        `**المسيّر.** كل شيء: الملفات، والتحصيل، والكشوف، والإعدادات.`,
        `**العون.** عقاراته، ومستأجروه، ومحاضر معايناته، وتذاكره. لا الإعدادات.`,
        `**المحاسب، أو الشخص في الصندوق.** التحصيل، والوصولات، والكشوف، وصندوق اليوم.`,
        `**المالك.** عقاراته وكشوفه، للقراءة فقط.`,
        `**المستأجر.** ملفه، ووصولاته، وتذاكره.`,
        `**الحِرفي.** التذاكر المسنَدة إليه فقط، إن كان له دخول.`,
      ], after: [
        `**سجلّ.** من غيّر هذا الإيجار، أو ألغى هذا الوصل، أو عدّل هذا التاريخ؟ يحفظ السجلّ الاسم، والتاريخ، والقيمة القديمة والجديدة. ويوم يغادر شخص الوكالة، يُغلَق دخوله. والتفصيل هنا: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
        `**عدة وكالات أو فروع.** لكل وكالة عقاراتها، وفريقها، وصندوقها، وترقيم وصولاتها. والعون لا يرى ملفات وكالة أخرى. وللإدارة نظرة شاملة: التحصيل، والتأخرات، والعقارات الفارغة في كل الوكالات، في شاشة واحدة.`,
        `إضافة وكالة يجب أن تكون إعداداً، لا مشروعاً جديداً. وهو سؤال يُطرح مبكراً، على الناشر كما على المطوِّر.`,
      ] },
      { heading: 'الإيجار الموسمي: رزنامة بالليلة، لا جدول بالشهر', body: [
        `الشقة المؤجَّرة بالأسبوع في الصيف لا تُسيَّر كالشقة المؤجَّرة بالسنة. ومن يبحث عن «برنامج الإيجار الموسمي» يبحث عن أداة أخرى، يمكن أن تعيش في النظام نفسه.`,
      ], list: [
        `**رزنامة حجوزات.** الوحدة لم تعد الشهر، بل الليلة. وقلب البرنامج يصير رزنامة لكل عقار.`,
        `**لا حجزان أبداً في الليلة نفسها.** هي أهمّ قاعدة، وأصعبها حين تصل الطلبات بالهاتف والرسائل ومواقع الإعلانات. وهي موصوفة هنا: [الموعد نفسه محجوز مرتين](${L.creneau}).`,
        `**سعر يتغيّر حسب الفترة.** الموسم، ونهاية الأسبوع، ومدة الإقامة: جدول أسعار، لا إيجار ثابت.`,
        `**تسبيق ورصيد.** يأخذان مكان الاستحقاق الشهري.`,
        `**التنظيف وتسليم المفاتيح.** كل مغادرة تُنشئ مهمة قبل الوصول الموالي.`,
        `**معاينة قصيرة.** في كل إقامة، ببضع صور.`,
      ], after: [
        `ما يتغيّر في البناء: ملف الإيجار وجدول الاستحقاقات يتركان مكانهما للحجز والرزنامة، مع قفل يمنع الحجز المزدوج. أما سجلّا العقارات والملّاك، والتحصيل، والتذاكر، وكشف المالك فتبقى كما هي.`,
        `وإذا كنتم تمارسون النوعين، فاطلبوا سجلاً واحداً للعقارات وطريقتين لتأجيرها. والقواعد الخاصة بالإيجار الموسمي خارج هذه الصفحة.`,
      ] },
      { heading: 'كيف يُبنى: سبع لبنات', body: [
        `وراء الشاشات، برنامج تسيير الإيجارات مصنوع من لبنات معروفة. وتسميتها تساعد على قراءة عرض.`,
      ], list: [
        `**قاعدة بيانات واحدة.** العقارات، والملّاك، والمستأجرون، والملفات، والاستحقاقات، والمدفوعات. مصدر واحد للحقيقة.`,
        `**محرّك الاستحقاقات.** يقرأ كل ملف وينشئ الاستحقاقات القادمة. وحين يتغيّر الملف، يعيد حساب ما لم يُدفع بعد، ولا يمسّ أبداً ما دُفع.`,
        `**سجلّ مدفوعات لا يُمحى.** كل تحصيل سطر؛ والتصحيح سطر معاكس. وأرقام الوصولات تتتابع بلا فراغ.`,
        `**مُبرمِج المهام.** كل ليلة، ينظر في الاستحقاقات ويحضّر تذكيرات اليوم.`,
        `**قنوات الإرسال.** إشعار، ورسالة قصيرة، وبريد إلكتروني، حسب ما تطلبه كل رسالة.`,
        `**مولّد الوثائق.** وصل الإيجار، وكشف المالك، ومحضر المعاينة تخرج في ملفات ${I('PDF')}، من نماذج تراجعونها.`,
        `**تطبيق جوال يعمل بلا شبكة.** للمعاينات والصور. وفضاء ويب للمكتب والمالك والمستأجر.`,
      ], after: [
        `ويُضاف إلى ذلك تخزين الوثائق والصور، والنسخ الاحتياطية، وصلاحيات الدخول. ولا شيء من هذا غريب: هي اللبنات نفسها الموجودة في برامج تسيير أخرى، مجموعة حول ملف الإيجار.`,
        `والدفع الإلكتروني والربط بأداة محاسبة وصلات: تُضاف حين يشتغل القلب.`,
      ] },
      { heading: 'الانطلاق من الجدول الموجود عندكم: الاستيراد ومراجعة الأرصدة', body: [
        `لا أحد ينطلق من الصفر. هناك جدول، وأحياناً عدة جداول، ودفتر وصولات. والتشغيل يبدأ بها.`,
        `ونقل بيانات جدول له صفحته الخاصة: [نقل بياناتكم من ${I('Excel')} دون ضياع](${L.reprise}). وهذه المراحل الست لعقارات مؤجَّرة.`,
      ], ordered: [
        `**الجمع.** العقارات، والملّاك، والمستأجرون، والعقود الجارية، ومبالغ الضمان، وما دفعه كل واحد.`,
        `**التنظيف.** عقار مكتوب بثلاث طرق، ومستأجر مكرَّر، ورقم هاتف ناقص. يُصحَّح ذلك في الجدول، قبل الاستيراد.`,
        `**الاستيراد التجريبي.** يقرأ البرنامج الملف ويُظهر ما فهمه، دون تسجيل أي شيء. تُصحّحون، ثم تعيدون.`,
        `**تحديد تاريخ «مدفوع إلى غاية» لكل ملف.** هي أدقّ نقطة. يُراجَع ملفاً بملف، مع دفتر الوصولات، ويصادق عليه من يتحمّل مسؤولية الحسابات.`,
        `**مراجعة أرصدة الملّاك.** ما حصّلته الوكالة ولم تحوّله بعد، مالكاً بمالك، في تاريخ الانتقال.`,
        `**إعلان التاريخ.** ابتداءً من يوم محدَّد، يُسجَّل كل تحصيل في البرنامج، وفيه وحده. والملف القديم لا يُعدَّل بعد ذلك، لكنه يبقى مقروءاً.`,
      ] },
      { heading: 'برنامج تسيير إيجارات جاهز أم برنامج على المقاس: كيف تقرّرون', body: [
        `توجد برامج تسيير إيجارات جاهزة، ويمكن بناء برنامج. وهذه الصفحة لا تسمّي أي واحد منها: لا نستطيع التحقق منها لكم. وهذه طريقة الحسم.`,
      ], list: [
        `**البرنامج الجاهز يناسب** حين تعمل إيجاراتكم كما يتوقّع: وتائر الإيجار فيه، ووسائل الدفع، ولغته، ووصله، وكشف المالك فيه.`,
        `**ويناسب أقل** حين يجب الالتفاف عليه كل يوم: لا عربية، ولا إيجار مدفوع مسبقاً عن عدة أشهر، ولا تحصيل نقدي بوصل مرقَّم، وكشف مالك تعيدون صنعه باليد.`,
        `**والبرنامج على المقاس مبرَّر** حين تسيّرون عقارات كثيرة لملّاك كثيرين بعقود تسيير مختلفة، أو حين تكون لكم عدة وكالات، أو حين يحمل فضاء المستأجر وفضاء المالك اسمكم، أو حين يجب أن يرتبط البرنامج بما هو موجود عندكم.`,
        `**وهو غير مبرَّر** لبضع شقق جدولها مضبوط.`,
      ], after: [
        `قبل الاختيار، جرّبوا برنامجاً جاهزاً ببياناتكم الحقيقية: بضعة عقارات، وإيجار مدفوع مسبقاً، وتأخر، وإصلاح، وكشف مالك. ما لا تستطيعون فعله فيه هو قائمة حاجاتكم الخاصة.`,
        `واسألوا أيضاً لمن البيانات، وكيف تُسترجَع يوم تغيّرون الأداة. والمسألة معالَجة كاملة هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يفسد الأمر: سبعة أخطاء', body: [
        `لا ترجع إلى التقنية. ترجع إلى الطريقة التي يدخل بها البرنامج إلى الوكالة.`,
      ], list: [
        `**مصدران للحقيقة.** يستمر الجدول «احتياطاً». وسريعاً، لا يقول الجدول والبرنامج الشيء نفسه، ويصدّق الفريق الجدول.`,
        `**وصولات خارج النظام.** يحصّل عون في عين المكان ويكتب وصلاً باليد. المال موجود، والوصل غير موجود في البرنامج، ويذهب التذكير إلى مستأجر دفع.`,
        `**كشف لا يصدّقه الملّاك.** رصيد بداية خاطئ، وسطر بلا وثيقة، وحساب أتعاب لا يمكن إظهاره. والثقة تُكسب أو تضيع في الكشوف الأولى.`,
        `**تاريخ «مدفوع إلى غاية» خاطئ عند الانتقال.** إيجار مدفوع مسبقاً نُقل نقلاً سيئاً، فيذكّر البرنامج شخصاً وضعه سليم.`,
        `**تذكيرات لا أحد وراءها.** تذهب الرسائل، لكن لا أحد يستلم الملفات التي تطول.`,
        `**معاينات بلا صور.** التطبيق موجود، لكن العون يؤشّر «حالة جيدة» في كل مكان لينتهي سريعاً.`,
        `**تشغيل كل شيء في اليوم نفسه.** الإيجارات، والمعاينات، والتذاكر، والفضاءات دفعة واحدة. جزء يعمل خير من أربعة أنصاف.`,
      ], after: [
        `ترتيب له معنى: السجلات والملفات، ثم التحصيل والوصولات، ثم التذكيرات، ثم كشف المالك، ثم فضاء المستأجر والمعاينات. وكل مرحلة تنتهي بالمراجعة نفسها: هل ما يقوله البرنامج يطابق ما يقوله الصندوق؟`,
      ] },
      { heading: 'أفضل برامج تسيير الإيجارات وأفضل الشركات لتطوير برنامج: كيف تحكمون', body: [
        `ما أفضل برنامج تسيير إيجارات في الجزائر، وما أفضل شركة لتطوير واحد؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على عقاراتكم وعقودكم وملّاككم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[شركات المعلوماتية في الجزائر](${L.listIt}): لمعرفة شركات البرمجيات في البلد.`,
        `[شركات تطوير التطبيقات في الجزائر](${L.listApp}): لتطبيق المعاينات وفضاء المستأجر، مع تطبيقات منجَزة يمكن التحقق منها.`,
        `[مواقع وتطبيقات العقارات في الجزائر](${L.listImmo}): مواقع إعلانات، لا برامج تسيير إيجارات؛ والقائمة تُظهر ما هو موجود حول العقار.`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm}): لمتابعة الطلبات والزيارات، إن كنتم تبحثون عن ${I('CRM')} عقاري.`,
      ], after: [
        `وللحكم على منتَج أو مزوّد، ثمانية أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يُسجَّل إيجار مدفوع مسبقاً عن عدة أشهر مرة واحدة؟** وهل يقول الملف بعد ذلك إلى متى هو مدفوع؟`,
        `**هل يُخرج التحصيل النقدي وصلاً مرقَّماً؟** وهل يُصحَّح الخطأ دون محو أي شيء؟`,
        `**هل يذهب وصل الإيجار وحده؟** اطلبوا رؤيته، بنصّكم أنتم.`,
        `**هل يُضبط ترتيب التذكيرات؟** وهل يتوقف فور تسجيل دفع؟`,
        `**هل تُنجَز المعاينة بلا شبكة، بصور مؤرَّخة؟** جرّبوها في قبو.`,
        `**هل يُفهم كشف المالك دون شرح؟** أروه لمالك.`,
        `**هل تُضاف وكالة دون مشروع جديد؟** شاهدوا ذلك يُنجَز أمامكم.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج تسيير إيجاراتكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `برنامج تسيير الإيجارات على المقاس يتطلب برنامج تسيير للمكتب، وتطبيق جوال للمعاينات وللمستأجرين، وفضاء ويب للملّاك. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `العقارات، والعقود، ووسائل الدفع، والتذكيرات، وشاشات الفضاءات تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج تسيير إيجارات جاهز يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد العقارات والملّاك، وكيف تتابعون الإيجارات اليوم، وما يأخذ أكثر وقتكم كل شهر. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج تسيير الإيجارات؟', a: `هو برنامج يحفظ في مكان واحد، لكل عقار مؤجَّر، العقد، واستحقاقات الإيجار، والمدفوعات، والوصولات، والتذكيرات، ومحضر المعاينة، والإصلاحات، وللوكالة ما يعود إلى كل مالك. ويُسمّى أيضاً برنامج تسيير العقارات أو برنامج متابعة الإيجارات. وله ثلاثة أوجه: شاشة تسيير للمكتب، وفضاء للمستأجر، وفضاء للمالك.` },
        { q: `ما الفرق بين برنامج تسيير الإيجارات، وبرنامج الوكالة العقارية، و${I('CRM')} العقاري؟`, a: `برنامج تسيير الإيجارات يتابع ما يحدث بعد التوقيع: الإيجارات، والوصولات، والإصلاحات، وكشوف الملّاك. و${I('CRM')} العقاري يتابع ما يحدث قبله: الطلبات، والزيارات، والعروض. و«برنامج الوكالة العقارية» يعني غالباً الاثنين معاً، مع نشر الإعلانات. وقبل مقارنة الأدوات، اكتبوا أي الجزأين ينقصكم أكثر.` },
        { q: 'كيف يتابع البرنامج إيجاراً دُفع عدة أشهر مسبقاً؟', a: `يُسجَّل الدفع مرة واحدة، مع المدة التي يغطّيها. فيغلق البرنامج الاستحقاقات المقابلة دفعة واحدة، ويُخرج وصلاً يذكر الأشهر المدفوعة، ويُظهر في الملف التاريخ الذي سُدّد الإيجار إلى غايته. والتذكير القادم مؤرَّخ من الآن. ولا يحتاج أحد إلى تذكّر التاريخ، ولا يُرسَل أي تذكير بالتأخر خلال المدة المدفوعة.` },
        { q: 'هل يُرسَل وصل الإيجار آلياً، حتى في الدفع النقدي؟', a: `نعم. فور تسجيل الدفع، نقداً بوصل مرقَّم، أو بتحويل بنكي، أو إلكترونياً حيث هو متاح، يذهب وصل الإيجار إلى المستأجر ويُحفظ في فضائه. وهو يذكر العقار، والمدة، والمبلغ، ووسيلة الدفع، ونصّه يُضبط حسب عقودكم. وخطأ الإدخال لا يُمحى: يُلغى بسطر معاكس.` },
        { q: 'كيف تعمل تذكيرات الإيجار المتأخر؟', a: `حسب ترتيب مكتوب مسبقاً: تذكير قبل الاستحقاق، ثم تذكير أول بعده، ثم ثانٍ مع كشف المستأجر، ثم يُحال الملف إلى المسيّر. وعدد المراحل والأيام بينها يُضبطان عقداً بعقد؛ والآجال في رسم هذه الصفحة مثال مركّب. وتتوقف التذكيرات فور تسجيل دفع. وما يُفعل أمام تأخر يطول مسألة قانونية، خارج هذه الصفحة.` },
        { q: 'هل يمكن إنجاز المعاينة على الهاتف، بلا شبكة؟', a: `نعم، إذا بُني التطبيق لذلك. يتبع العون قائمة غرفة بغرفة، ويلتقط صوراً مؤرَّخة، ويقرأ العدّادات، ويطلب التوقيع على الشاشة. يُحفظ كل شيء في الهاتف ويُرسَل حين تعود الشبكة. وعند الخروج، يضع التطبيق حالة الدخول وحالة الخروج جنباً إلى جنب. وهو لا يقرّر من يدفع ماذا: ذلك يُسوّى بين الطرفين، حسب العقد.` },
        { q: 'ماذا يتضمّن الكشف المرسَل إلى المالك؟', a: `ما حصّلته الوكالة له، وما صرفته، وأتعابها حسب عقد التسيير، والأيام التي بقي فيها عقار فارغاً، وما حوّلته له، مع التاريخ ومرجع التحويل. ووراء كل سطر تُفتح الوثيقة: وصل، أو فاتورة، أو حساب. وفي مثال هذه الصفحة، وهو مثال مركّب، المبالغ بالوحدات، دون عملة.` },
        { q: 'ماذا يرى المستأجر في فضائه؟', a: `وصولاته منذ الدخول، واستحقاقه القادم، وما بقي عليه إن وُجد تأخر، ووثائقه (العقد، ومحضر معاينة الدخول)، وطلبات الإصلاح مع حالتها، ورسائل الوكالة. ويدخل برقم هاتفه ورمز يصله في رسالة قصيرة. ولا يرى إلا ملفه.` },
        { q: 'هل يصلح البرنامج نفسه للإيجار الموسمي؟', a: `ليس كما هو. الإيجار بالسنة يقوم على ملف وجدول استحقاقات بالشهر؛ والإيجار الموسمي يقوم على رزنامة حجوزات بالليلة، مع سعر يتغيّر حسب الفترة، وتسبيق، وقاعدة تمنع حجزين في الليلة نفسها. أما سجلّا العقارات والملّاك، والتحصيل، وكشف المالك فيمكن أن تكون مشتركة. وإذا كنتم تمارسون النوعين، فاطلبوا سجلاً واحداً للعقارات وطريقتين لتأجيرها.` },
        { q: `كيف ننتقل من جدول ${I('Excel')} إلى برنامج تسيير الإيجارات؟`, a: `بالانطلاق منه. تُجمَع العقارات والملّاك والمستأجرون والعقود والمدفوعات؛ ويُنظَّف الملف؛ ويُستورَد تجريبياً لرؤية ما فهمه البرنامج؛ ويُحدَّد لكل ملف التاريخ الذي دُفع الإيجار إلى غايته، ويُراجَع مع دفتر الوصولات؛ ويُراجَع ما هو مستحق لكل مالك. وابتداءً من تاريخ مُعلَن، يُسجَّل كل تحصيل في البرنامج، وفيه وحده.` },
        { q: 'برنامج تسيير إيجارات جاهز أم برنامج على المقاس؟', a: `البرنامج الجاهز يناسب حين تعمل إيجاراتكم كما يتوقّع. والبرنامج على المقاس مبرَّر حين تسيّرون عقارات كثيرة بعقود تسيير مختلفة، أو حين تكون لكم عدة وكالات، أو حين يجب أن يحمل فضاء المستأجر وفضاء المالك اسمكم، أو حين يجب أن يرتبط البرنامج بما هو موجود عندكم. جرّبوا أولاً برنامجاً جاهزاً ببياناتكم الحقيقية: ما لا تستطيعون فعله فيه هو قائمة حاجاتكم الخاصة.` },
        { q: 'من يستطيع تطوير برنامج تسيير إيجارات في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لوكالتكم أو لعقاراتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على عدد العقارات والوكالات، ووسائل الدفع، والفضاءات التي تُبنى، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'سبعة أسئلة بسيطة. ينقصها مكان واحد، وتاريخ.' },
      { after: 5, text: 'التواريخ تخرج من الملف، لا من ذاكرة شخص.' },
    ],
    cta: { eyebrow: 'برنامج تسيير إيجاراتكم', title: 'لنتحدث عن عقاراتكم وإيجاراتكم وملّاككم', body: `أرسلوا ثلاثة أسطر: عدد العقارات والملّاك، وكيف تتابعون الإيجارات اليوم، وما يأخذ أكثر وقتكم كل شهر. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.syndic, kind: 'الملكية المشتركة', name: 'برنامج السانديك: طلبات الأعباء وتطبيق السكان' },
      { href: L.agence, kind: 'عقار', name: `الوكالة العقارية: تنظيم الفريق أبعد من ${I('WhatsApp')} و${I('Google Sheets')}` },
      { href: L.promoteur, kind: 'المرقّون', name: 'فضاء المشتري ومتابعة الورشة للمرقّي العقاري' },
      { href: L.voiture, kind: 'الكراء', name: 'منصة كراء السيارات: الحجز، والضمان، ومعاينة المركبة' },
      { href: L.tickets, kind: 'التذاكر', name: 'برنامج إدارة التذاكر: تطبيق جوال ولوحة متابعة' },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.paiement, kind: 'الدفع', name: 'إدماج الدفع الإلكتروني في تطبيق' },
      { href: L.reprise, kind: 'البيانات', name: `نقل بياناتكم من ${I('Excel')} دون ضياع` },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات الجوال' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن برنامج تسيير إيجاراتكم' },
    ] },
  },
};

const KEYWORDS = "logiciel gestion locative, logiciel gestion locative algérie, logiciel de gestion locative, logiciel gestion immobilière, logiciel agence immobilière, logiciel gestion loyers, application gestion locative, logiciel gestion locative agence immobilière, logiciel gestion location saisonnière, crm immobilier, quittance de loyer automatique, relance loyer impayé, état des lieux sur téléphone, relevé du propriétaire, espace locataire, logiciel gestion locative sur mesure, meilleur logiciel de gestion locative Algérie, qui peut développer un logiciel de gestion locative en Algérie, rental management software Algeria, property management software, real estate agency software, rent tracking software, rental management app, seasonal rental software, real estate CRM, برنامج تسيير الإيجارات, برنامج تسيير الكراء, برنامج تسيير العقارات المؤجَّرة, برنامج الوكالة العقارية, تطبيق تسيير الإيجارات, وصل الإيجار, برنامج الإيجار الموسمي";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
