import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations.mjs';

const SLUG = 'logiciel-centre-de-formation-algerie-2027-inscriptions-sessions-presences-paiements-attestations';
const FIGURES = ['demandes', 'ouverture', 'planning', 'presences', 'attestation'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listScol: '/logiciels-gestion-scolaire-algerie/',
  listCours: '/cours-en-ligne-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  elearn: '/blog/comment-creer-une-plateforme-de-formation-en-ligne-algerie-2027-e-learning-paiement-acces-videos-protegees-quiz-certificat-suivi-des-eleves/',
  autoecole: '/blog/logiciel-auto-ecole-algerie-2027-planning-moniteurs-vehicules-heures-comptees-tranches-code-en-ligne/',
  fichier: '/blog/un-seul-client-pas-trois-fichier-client-unique-application-algerie-2027-comptoir-whatsapp-boutique-telephone-comme-cle-fusion/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel centre de formation · Demandes dans une seule liste, sessions avec places, minimum et liste d’attente, planning sans doublon, présences sur tablette, tranches et reçus, attestation avec code de vérification · Algérie · 2027', title: 'Logiciel centre de formation en Algérie (2027) : inscriptions, sessions, présences, paiements et attestations, et comment il est construit',
    dek: 'Logiciel centre de formation en Algérie : ce que fait un logiciel de gestion de centre de formation, ou un logiciel d’organisme de formation, quand personne ne sait si le groupe de samedi est plein, quand la même salle est donnée à deux groupes, quand une apprenante dit avoir payé une tranche dont le reçu est introuvable, et quand les feuilles de présence ne sont jamais additionnées. Les demandes du site, du téléphone et des messages dans une seule liste ; le catalogue ; la session avec ses places, son minimum pour ouvrir et sa liste d’attente ; la fiche de l’apprenant ; le test de niveau ; le planning par salle et par formateur, avec la détection des conflits ; l’appel sur tablette, même sans réseau ; les tranches et les reçus ; l’attestation générée depuis les données, avec un code de vérification ; le côté du formateur ; les rôles et le journal ; l’import du tableur ; le lien avec une plateforme de cours ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '20 min de lecture', author: 'Symloop', about: ['Logiciel centre de formation', 'Logiciel de gestion de centre de formation', 'Logiciel organisme de formation', 'Logiciel gestion formation', 'Application centre de formation', 'Logiciel école de langues', 'Logiciel planning formation', 'Logiciel présences formation', 'Logiciel attestation de formation', 'Logiciel inscriptions formation'],
    intro: [
      `**Logiciel centre de formation : c’est un outil qui tient un centre de formation privé, de la première demande d’un futur apprenant jusqu’à son attestation.** Il range toutes les demandes dans une seule liste et rappelle celles qui attendent ; il ouvre une session quand le minimum d’inscrits est atteint et la ferme quand elle est complète ; il place chaque séance dans une salle et chez un formateur, sans doublon ; il compte les présences, suit les tranches de paiement, et produit l’attestation à partir des données, avec un code de vérification.`,
      `Cette page s’adresse aux personnes qui dirigent, en Algérie, un centre de formation privé : une école de langues, un centre de formation en informatique ou aux métiers, un centre de préparation aux examens ; plusieurs salles, des formateurs à temps partiel, des centaines d’apprenants par an, et des sessions qui s’ouvrent quand un groupe se remplit. Vous avez peut-être cherché « logiciel centre de formation », « logiciel de gestion de centre de formation », « logiciel organisme de formation », « logiciel gestion formation » ou « application centre de formation ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Les règles qui encadrent l’ouverture et l’activité d’un centre de formation, la valeur des attestations et des diplômes, la fiscalité, la comptabilité, la paie et les contrats des formateurs sortent de son cadre ; elles se voient avec l’administration et les professionnels compétents. Un logiciel ne rend personne conforme : il enregistre et trace ce que le centre décide. Le seuil de présence pour une attestation est une règle que le centre fixe lui-même. Cette page ne donne aucun prix, aucun montant et aucun tarif de formation ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Sept scènes de centre de formation, construites pour l’exemple', body: [
        `Voici un centre construit pour l’exemple : trois salles, onze formateurs à temps partiel, environ 600 apprenants par an, des cours de langues, d’informatique et de préparation aux examens. Tout est inventé ; ce sont des exemples construits. Une personne qui dirige un centre y reconnaîtra pourtant plus d’une rentrée.`,
      ], list: [
        `**Le groupe du samedi.** La session d’anglais B1 est annoncée pour le samedi 06/02. Le jeudi soir, personne ne sait si elle est pleine ou à moitié vide : des inscriptions sont dans un cahier à l’accueil, d’autres sur un tableur, d’autres encore dans le téléphone de la secrétaire.`,
        `**La même salle, deux groupes.** Samedi à 14:00, le groupe de français et le groupe d’allemand arrivent ensemble dans la salle B. Le planning de la semaine avait été corrigé sur deux feuilles différentes.`,
        `**Le formateur qui n’a pas été prévenu.** La séance de 14:00 est passée à 16:00. Les apprenants l’ont appris par un message de groupe ; le formateur, lui, arrive à 14:00 devant une salle vide.`,
        `**La deuxième tranche.** Une apprenante dit avoir payé sa deuxième tranche en janvier. Le reçu n’est pas dans le classeur, le carnet à souches saute un numéro, et deux personnes encaissent à l’accueil.`,
        `**Les feuilles de présence.** Une feuille par séance, signée, rangée dans une chemise. Le jour des attestations, personne n’a le temps de les additionner : on donne l’attestation à tout le groupe, ou on la refuse au jugé.`,
        `**Les quarante demandes.** Quarante personnes ont demandé, par message, par téléphone ou sur le site, quand ouvre la prochaine session d’anglais. Personne ne les a rappelées, et la session a ouvert avec des places vides.`,
        `**Le nom mal écrit.** L’attestation est retapée à la main dans un traitement de texte. « Bouzid » devient « Bouzidi » ; l’apprenante s’en aperçoit au moment de la joindre à un dossier.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de sérieux. Elles viennent de ce que le centre existe en plusieurs morceaux (un cahier, un tableur, des feuilles, des téléphones), et de ce qu’aucune règle ne s’applique toute seule : ni le minimum pour ouvrir, ni la salle déjà prise, ni le seuil de présence. Un logiciel de centre de formation construit autour des sessions, des séances et des présences enregistrées change ces sept scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : des demandes suivies, des sessions qui ouvrent au bon moment, une trace de chaque présence', body: [
        `Un logiciel de gestion de centre de formation est un outil partagé par la direction, l’accueil, les formateurs et, pour une petite partie, les apprenants. Voici ce qu’il tient.`,
      ], list: [
        `**Les demandes, dans une seule liste :** du site, du téléphone et des messages, chacune avec son étape et une relance datée.`,
        `**Le catalogue :** les formations, leurs niveaux, leurs durées et leurs prérequis.`,
        `**Les sessions :** des dates, une salle, un formateur, un nombre de places, un minimum pour ouvrir et une liste d’attente.`,
        `**L’apprenant, une seule fois :** une fiche, toutes ses inscriptions au fil des années, ses pièces, ses tranches et ses résultats.`,
        `**Le planning :** chaque séance dans une salle et chez un formateur, sans doublon.`,
        `**Les présences,** prises sur un téléphone ou une tablette, et comptées toutes seules.`,
        `**Les tranches et les reçus,** avec leurs états.`,
        `**L’attestation,** produite depuis les données, avec un code de vérification.`,
      ], after: [
        `**Comment il est construit :** un tableau de bord web pour la direction et l’accueil ; une application sur téléphone ou tablette pour les formateurs, qui prend les présences même sans réseau ; un lien ou une petite application pour les apprenants ; un compte par personne, des rôles et un journal de chaque changement ; vos formations, vos salles, vos minimums et vos règles de présence en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre centre se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Les demandes : le site, le téléphone et les messages dans une seule liste', body: [
        `Dans beaucoup de centres, une demande est un message dans un téléphone, une note dans un cahier ou un formulaire qui arrive dans une boîte e-mail que personne ne lit le week-end. La session ouvre, et des personnes intéressées n’ont jamais été rappelées.`,
        `**Le dessin suit une session construite pour l’exemple : quarante demandes arrivent de trois endroits, entrent dans une seule liste, et le logiciel dit où en est chacune.**`,
      ], visual: 'demandes', after: [
        `Les prénoms et les nombres du dessin sont inventés. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un formulaire sur le site** crée la demande directement dans la liste, avec la formation, le niveau supposé, le créneau souhaité et le téléphone.`,
        `**Une saisie rapide à l’accueil** pour une demande reçue par téléphone ou au comptoir : un nom, un téléphone, une formation, en quelques secondes.`,
        `**Les messages des réseaux sociaux et des messageries** se recopient en un geste dans la liste, ou arrivent directement quand le service utilisé fournit une interface pour cela ; cela se vérifie projet par projet.`,
        `**Chaque demande a une étape :** à rappeler, appel fait, pré-inscription, inscription, ou sans suite avec un motif (horaire, niveau, injoignable, autre choix).`,
        `**Une relance datée :** une demande sans appel après un délai fixé par le centre apparaît en rouge dans la liste du jour, avec le nom de la personne qui doit rappeler.`,
        `**Une personne revient ?** Si elle redemande, ou revient un an plus tard, sa demande se rattache à sa fiche existante, retrouvée par son téléphone.`,
      ] },
      { heading: 'Le catalogue : formations, niveaux, durées et prérequis', body: [
        `Tout part du catalogue. S’il est tenu sur une affiche et dans la tête de la direction, chaque personne à l’accueil répond différemment à la même question.`,
      ], list: [
        `**La formation :** son intitulé, son domaine (langues, informatique, métiers, préparation aux examens), sa description et ses objectifs, en arabe et en français.`,
        `**Les niveaux :** de A1 à C1 pour une langue, de débutant à avancé pour un logiciel, ou toute autre échelle que le centre utilise ; la liste est un réglage.`,
        `**La durée :** un nombre de séances et d’heures, et un rythme (deux soirs par semaine, le samedi, en intensif pendant les vacances).`,
        `**Les prérequis :** un niveau minimum, un test de placement, ou une formation précédente.`,
        `**Les règles de la formation :** le nombre de places par défaut, le minimum pour ouvrir, et la règle de présence pour l’attestation ; ce sont des réglages du centre, formation par formation.`,
      ], after: [
        `Le même catalogue nourrit le site, les réponses de l’accueil, les sessions et les attestations : une formation se décrit une fois.`,
      ] },
      { heading: 'La session : des places, un minimum pour ouvrir, une liste d’attente', body: [
        `Une session, c’est une formation à des dates données, dans une salle, avec un formateur et un groupe. Elle n’a de sens que si le groupe est là : avec trop peu d’inscrits, elle ne tient pas ; avec trop, la salle déborde.`,
        `**Faites varier le nombre d’inscrits : le dessin montre une session construite pour l’exemple, ses 14 places, son minimum de 8 pour ouvrir, sa liste d’attente, et ce que fait le logiciel à chaque compte.**`,
      ], visual: 'ouverture', after: [
        `Le minimum, le nombre de places et la date de décision du dessin sont des exemples ; ce sont des réglages de votre centre. Voici comment cette partie est construite.`,
      ], ordered: [
        `**La session a ses champs :** la formation et le niveau, les dates de début et de fin, les jours et les heures, la salle, le formateur, le nombre de places et le minimum pour ouvrir.`,
        `**Ses états forment une liste fermée :** en préparation, ouverte aux inscriptions, confirmée, complète, en cours, terminée, reportée ou annulée ; chaque changement garde son auteur et son heure.`,
        `**Une date de décision :** quelques jours avant le début, la direction reçoit la liste des sessions encore sous leur minimum, pour décider d’ouvrir, de reporter ou de regrouper deux petits groupes.`,
        `**La confirmation part toute seule** quand le minimum est atteint : un message aux inscrits, avec la date, l’heure et la salle.`,
        `**La liste d’attente est ordonnée :** une place libérée est proposée au premier, avec un délai pour répondre, puis au suivant.`,
        `**Une deuxième session se propose** quand la liste d’attente atteint le minimum ; la direction décide.`,
      ] },
      { heading: 'La fiche de l’apprenant et son inscription : une personne, plusieurs formations au fil des années', body: [
        `Un apprenant revient : après l’anglais A2, il fait le B1 ; deux ans plus tard, il suit une formation en bureautique. Si chaque inscription est une ligne dans un tableur différent, personne ne voit son parcours, et son nom s’écrit chaque fois autrement.`,
      ], list: [
        `**Une fiche par personne :** le nom et le prénom tels qu’ils figurent sur la pièce d’identité, vérifiés une fois à l’inscription, la date de naissance, le téléphone, l’e-mail, et un contact pour les mineurs.`,
        `**Toutes ses inscriptions,** passées et en cours, avec leur session, leur état et leurs résultats.`,
        `**L’inscription a ses pièces :** la pièce d’identité, une photo, un justificatif demandé par le centre ; chaque pièce est reçue ou manquante, avec sa date.`,
        `**Une inscription n’est confirmée** qu’avec ce que le centre exige, par exemple la fiche complète et la première tranche reçue ; la règle est un réglage.`,
        `**Une entreprise peut inscrire plusieurs salariés :** une fiche pour l’entreprise, avec son interlocuteur, et une fiche pour chaque personne.`,
      ], after: [
        `Le nom vérifié à l’inscription est celui qui ira sur l’attestation : il ne sera plus jamais retapé. La recherche et la fusion des doublons ont leur page : [un seul client, pas trois](${L.fichier}).`,
      ] },
      { heading: 'Le test de niveau, les notes et le passage au niveau suivant', body: [
        `Dans une école de langues, placer une personne au bon niveau évite qu’elle abandonne au bout de trois séances. Dans un centre d’informatique, c’est la même chose pour un débutant placé dans un groupe avancé.`,
      ], list: [
        `**Le test de placement,** passé au centre sur une tablette ou chez soi par un lien, avec des questions que le centre écrit ; le score propose un niveau, et une personne le confirme.`,
        `**Les notes et les évaluations,** saisies par le formateur à chaque contrôle prévu par la formation.`,
        `**Le passage au niveau suivant :** à la fin d’une session, le logiciel prépare la liste des apprenants qui peuvent passer au niveau suivant selon la règle du centre, et leur propose la prochaine session.`,
        `**Le parcours de chaque apprenant :** les niveaux suivis, les résultats et les dates, sur sa fiche.`,
      ], after: [
        `Un test passé en ligne peut aussi venir d’une plateforme de cours ; voir plus bas.`,
      ] },
      { heading: 'Le planning par salle et par formateur, avec la détection des conflits', body: [
        `Le planning est souvent la feuille la plus corrigée du centre. Deux personnes la modifient, une version reste affichée, une autre circule par message, et la salle B finit par accueillir deux groupes.`,
        `**Choisissez une situation : le dessin montre le planning d’un samedi construit pour l’exemple, trois salles et quatre créneaux, et ce que dit le logiciel quand une salle ou un formateur est demandé deux fois, ou quand une séance bouge.**`,
      ], visual: 'planning', after: [
        `Les salles, les horaires et les prénoms du dessin sont inventés. Voici comment le planning est construit.`,
      ], ordered: [
        `**Les séances naissent de la session :** les jours et les heures de la session créent toutes ses séances d’un coup, en sautant les jours de fermeture que le centre a saisis.`,
        `**Deux vues du même planning :** par salle et par formateur, à la journée, à la semaine ou au mois.`,
        `**La vérification à l’enregistrement :** une salle ne reçoit pas deux séances à la même heure, un formateur n’est pas à deux endroits, et une salle trop petite pour le groupe est signalée.`,
        `**Des propositions, pas des décisions :** en cas de conflit, le logiciel montre les salles et les formateurs libres ; la personne qui fait le planning choisit.`,
        `**Les disponibilités des formateurs :** chaque formateur à temps partiel indique ses créneaux possibles, et le planning ne lui propose que ceux-là.`,
        `**Le planning publié :** chaque formateur voit le sien sur son téléphone, et chaque apprenant voit celui de son groupe.`,
      ] },
      { heading: 'Quand une séance bouge : prévenir le formateur et le groupe, et garder la trace', body: [
        `Une séance déplacée sans que tout le monde le sache est une séance perdue : la salle vide d’un côté, le groupe qui attend de l’autre.`,
      ], list: [
        `**Un déplacement, un message :** quand une séance change d’heure, de jour ou de salle, le formateur et les inscrits reçoivent un message, par leur canal (SMS, e-mail, application).`,
        `**Les messages qui comptent :** session confirmée, salle changée, séance annulée, rappel la veille, tranche à venir, attestation prête.`,
        `**Chaque envoi est tracé :** la date, le canal, le texte, et l’état (envoyé, reçu, échoué) quand le canal le permet.`,
        `**Le canal préféré est noté sur la fiche :** une personne qui préfère un appel n’est pas noyée de messages.`,
      ], after: [
        `Le détail technique des canaux et de leurs limites : [notifications : push, SMS, WhatsApp, boîte dans l’application](${L.notif}).`,
      ] },
      { heading: 'Les présences sur un téléphone ou une tablette, même sans réseau', body: [
        `Les feuilles de présence signées ne sont pas le problème ; c’est ce qu’on en fait. Personne ne les additionne avant le jour où il faut une attestation, et une absence répétée se découvre trop tard.`,
        `**Cochez les séances suivies : le dessin montre une apprenante construite pour l’exemple, huit séances, son compte, ses heures, et la règle de présence que ce centre a fixée pour l’attestation.**`,
      ], visual: 'presences', after: [
        `La règle du dessin (six séances sur huit) est un exemple : c’est le centre qui la fixe, formation par formation, et le logiciel l’applique. Voici comment les présences sont construites.`,
      ], ordered: [
        `**L’appel sur un téléphone ou une tablette :** le formateur ouvre sa séance, voit la liste du groupe avec les photos, et touche « présent », « absent » ou « en retard ».`,
        `**Même sans réseau :** l’appel s’enregistre sur l’appareil, puis part une seule fois quand le réseau revient. Le détail technique : [application hors ligne et synchronisation](${L.horsligne}).`,
        `**L’heure de l’appel est gardée,** avec le formateur qui l’a fait ; une correction après coup garde l’ancienne valeur, l’auteur et le motif.`,
        `**Le compte se fait tout seul :** séances suivies, heures suivies et absences, par apprenant et par session.`,
        `**Une alerte d’absence :** un message part à l’apprenant, ou à son parent pour un mineur, le jour de l’absence ; l’accueil voit la liste des absences répétées, à partir d’un nombre que le centre fixe.`,
        `**La règle de l’attestation est un réglage :** un nombre de séances ou d’heures, par formation ; le logiciel dit chaque jour qui l’atteint, et qui ne peut plus l’atteindre.`,
      ] },
      { heading: 'Les tranches : à payer, reçue, en retard, et un reçu pour chaque versement', body: [
        `Beaucoup de centres acceptent un paiement en plusieurs tranches. C’est là que naissent les disputes : « j’ai payé la deuxième », sans reçu retrouvé, et deux personnes qui encaissent sans se le dire.`,
      ], list: [
        `**L’échéancier de l’inscription :** le nombre de tranches et leurs dates, selon la formule choisie ; le montant de chaque tranche est fixé par le centre, et cette page n’en donne aucun.`,
        `**Les états de chaque tranche :** à venir, à payer, reçue, en retard ; un état ne change qu’avec un auteur, une date et un moyen de paiement.`,
        `**Un reçu pour chaque versement,** numéroté par le logiciel, imprimé ou envoyé par message ; un numéro ne se réutilise pas, et un reçu annulé reste visible, barré, avec son motif.`,
        `**Le point de caisse du jour :** le nombre de versements reçus, par moyen de paiement et par personne qui a encaissé, à comparer avec la caisse avant de fermer.`,
        `**Les retards se voient chaque matin :** la liste des tranches en retard, par session, avec la relance faite ou à faire.`,
        `**Le paiement en ligne,** si le centre le propose, s’ajoute comme un moyen de plus, avec sa confirmation.`,
      ], after: [
        `Ce que le centre décide quand une tranche manque (relance, échange avec l’apprenant, accès suspendu) est sa règle ; le logiciel la trace, il ne la fixe pas. La comptabilité du centre sort du cadre de cette page.`,
      ] },
      { heading: 'L’attestation générée depuis les données, avec un code de vérification', body: [
        `Une attestation retapée à la main finit par porter une erreur : un nom mal écrit, une date fausse, un nombre d’heures écrit de mémoire. Le logiciel la produit à partir de ce qu’il sait déjà.`,
        `**Le dessin suit une attestation construite pour l’exemple : chaque ligne vient de la fiche de l’apprenante, puis un téléphone lit le QR code et affiche la réponse de la page de vérification.**`,
      ], visual: 'attestation', after: [
        `Le nom, les numéros et le code du dessin sont inventés. Ce que vaut une attestation, et qui la reconnaît, ne dépend pas du logiciel : il fait seulement en sorte qu’elle dise ce que le centre a enregistré. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un modèle par formation,** aux couleurs du centre (logo, mise en page, signatures), avec des champs qui se remplissent : nom, formation, niveau, dates, nombre d’heures suivies.`,
        `**Elle n’est proposée** qu’aux apprenants qui atteignent la règle de présence du centre ; une exception reste possible, avec un auteur et un motif notés au journal.`,
        `**Un numéro unique et un code de vérification,** générés par le logiciel, et un QR code qui ouvre une page de vérification sur le site du centre.`,
        `**La page de vérification** affiche le nom, la formation, les dates et l’état de l’attestation (valide ou annulée), et rien d’autre ; un code inconnu s’affiche « introuvable ».`,
        `**Une attestation émise ne se modifie pas :** une correction crée une nouvelle version, et l’ancienne est marquée remplacée.`,
        `**Un envoi en un geste :** en PDF par e-mail, par lien, ou imprimée pour être remise en main propre.`,
      ] },
      { heading: 'Le côté du formateur : son planning, ses groupes, ses heures comptées', body: [
        `Les formateurs d’un centre privé sont souvent à temps partiel, parfois dans plusieurs centres. Ils ont besoin de savoir où ils sont, quand, et avec qui, sans appeler l’accueil.`,
      ], list: [
        `**Leur planning sur leur téléphone,** à jour, avec la salle et le groupe de chaque séance.`,
        `**L’appel et les notes** depuis la même application.`,
        `**Leurs disponibilités,** qu’ils saisissent eux-mêmes.`,
        `**Les heures données, comptées :** par session, par semaine et par mois, en nombre d’heures, avec les séances remplacées ou annulées.`,
        `**Un remplacement en quelques gestes :** un formateur absent est remplacé par un collègue libre, le groupe est prévenu, et la séance garde le nom de celui qui l’a donnée.`,
      ], after: [
        `Le logiciel compte les heures ; il ne calcule aucune rémunération. Ce que le centre en fait relève de sa propre gestion, hors du cadre de cette page.`,
      ] },
      { heading: 'Rôles et journal : qui inscrit, qui encaisse, qui corrige une présence', body: [
        `Dans un centre, l’accueil inscrit, encaisse et répond au téléphone ; les formateurs font l’appel ; la direction décide. Qui voit quoi, et qui modifie quoi, se décide, s’écrit et se trace.`,
      ], list: [
        `**Des rôles :** la direction voit tout ; l’accueil inscrit, encaisse et imprime les reçus ; un formateur voit ses groupes, fait l’appel et saisit les notes, sans voir les tranches ; la personne chargée des plannings modifie les séances.`,
        `**Un journal :** qui a inscrit, encaissé, annulé un reçu, corrigé une présence ou émis une attestation, avec la valeur d’avant et l’heure.`,
        `**Les corrections sensibles demandent un motif :** une présence modifiée après la séance, un reçu annulé, une attestation émise par exception.`,
        `**Plusieurs sites :** chaque site voit ses sessions et ses apprenants ; la direction voit l’ensemble.`,
        `**Un compte par personne,** jamais un mot de passe partagé à l’accueil, et un compte qui se ferme le jour où la personne part.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Ce que voit la direction chaque matin', body: [
        `La direction veut savoir chaque matin où en est le centre, sans ouvrir chaque session. Les chiffres utiles se comptent en places, en demandes, en séances et en tranches, pas en montants.`,
      ], list: [
        `**Le remplissage des sessions :** places prises sur places offertes, session par session, et les sessions encore sous leur minimum, avec leur date de décision.`,
        `**Les demandes sans suite :** le nombre de demandes à rappeler, et celles qui attendent depuis plus longtemps que le délai fixé.`,
        `**Les tranches en retard,** en nombre, par session et par ancienneté.`,
        `**Les absences répétées,** groupe par groupe.`,
        `**Les heures données par formateur,** sur la semaine et sur le mois.`,
        `**Les attestations prêtes à émettre,** et celles déjà émises.`,
      ], after: [
        `Chaque chiffre a une définition écrite, et l’écran dit à quelle heure il a été calculé. Le détail technique : [un tableau de bord en temps réel pour le gérant](${L.tableau}).`,
      ] },
      { heading: 'Reprendre le tableur et le cahier : l’import, les doublons, la date de bascule', body: [
        `Aucun centre ne part de zéro : les apprenants, les sessions en cours et les tranches sont déjà dans un tableur, un cahier ou un ancien logiciel. Les reprendre proprement est une bonne partie du projet.`,
      ], preOrdered: [
        `**Inventorier les sources :** le tableur des inscriptions, les cahiers de l’accueil, les feuilles de présence des sessions en cours, les carnets de reçus.`,
        `**Faire correspondre les colonnes :** quelle colonne est le nom, le téléphone, la formation, la tranche ; les dates écrites de plusieurs façons sont ramenées à une seule.`,
        `**Trouver les doublons :** les apprenants saisis plusieurs fois sont proposés à la fusion, et une personne valide.`,
        `**Répéter l’import** sur une copie, autant de fois qu’il le faut, et compter : le nombre d’apprenants, d’inscriptions par session et de tranches en attente doit être le même avant et après.`,
        `**Choisir une date de bascule,** de préférence entre deux sessions : à partir de ce jour, toute inscription, toute présence et tout versement entrent dans le logiciel, et plus dans le cahier.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'Quand le centre enseigne aussi en ligne : le lien avec une plateforme de cours', body: [
        `Beaucoup de centres enseignent aussi à distance : des cours en direct pour ceux qui habitent loin, des vidéos et des quiz entre deux séances. Deux outils séparés, ce sont deux listes d’apprenants et deux comptes de présence.`,
      ], list: [
        `**Un seul apprenant :** l’inscription faite au centre ouvre l’accès à la plateforme de cours, et le ferme à la fin de la session.`,
        `**Les présences en ligne comptent :** une séance suivie en direct, ou un module terminé, remonte dans le compte de présence, selon la règle que le centre fixe.`,
        `**Les résultats des quiz** remontent sur la fiche, à côté des notes du formateur.`,
        `**Une seule attestation,** produite au même endroit, qu’une partie de la formation se soit faite en ligne ou non.`,
      ], after: [
        `La plateforme elle-même (vidéos protégées, paiement, quiz, certificat) a sa page : [créer une plateforme de formation en ligne](${L.elearn}). Pour voir ce qui existe déjà en cours en ligne en Algérie : [cours en ligne en Algérie](${L.listCours}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : répondre depuis votre catalogue, préparer une relance', body: [
        `L’IA a une place modeste dans un logiciel de centre de formation : faire gagner du temps à l’accueil, à partir de ce que le centre a déjà écrit.`,
      ], list: [
        `**Répondre aux questions courantes depuis votre catalogue :** « quand commence le prochain groupe d’anglais B1 ? », « faut-il passer un test ? » ; la réponse s’appuie sur le catalogue et les sessions ouvertes, et renvoie vers une personne dès que la question sort de là.`,
        `**Préparer un message de relance** pour une demande restée sans suite, que la personne à l’accueil relit, corrige et envoie.`,
        `**Résumer une demande longue** reçue par message en une ligne : formation, niveau, créneau souhaité.`,
        `**Toujours vérifiée par une personne :** l’IA n’inscrit personne, n’encaisse rien, ne modifie aucune présence et n’émet aucune attestation.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les données des apprenants ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). Les autres usages de l’IA dans une application, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Un centre ne change pas d’outil la semaine où ouvrent ses plus grosses sessions. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Votre catalogue, vos salles et vos règles d’abord,** listés avec la direction et l’accueil.`,
        `**Une première version :** les demandes dans une seule liste, le catalogue, les sessions avec places, minimum et liste d’attente, la fiche de l’apprenant, et l’import du tableur. Elle se montre en quelques démonstrations, sur des données d’exemple, puis sur une copie de vos données.`,
        `**Ensuite :** le planning par salle et par formateur avec la détection des conflits, puis l’appel sur tablette.`,
        `**Puis :** les tranches et les reçus, les messages aux apprenants, et l’attestation avec son code de vérification.`,
        `**Plus tard :** le test de placement, le lien avec une plateforme de cours, et l’IA pour l’accueil.`,
      ], after: [
        `**Le cahier s’arrête à une date.** À partir de ce jour, tout passe par le logiciel. Sans cette règle, deux registres vivent côte à côte, et une tranche finit par tomber entre les deux.`,
      ] },
      { heading: 'Logiciel du marché ou logiciel sur mesure : quand chacun a du sens', body: [
        `La réponse honnête dépend de votre centre, pas d’un principe.`,
      ], list: [
        `**Un logiciel du marché suffit** si vos formations, vos sessions et votre façon de travailler correspondent à ce qu’il prévoit, s’il gère l’arabe et le français comme vous en avez besoin, et si vous pouvez récupérer vos données le jour où vous changez.`,
        `**Un logiciel sur mesure a du sens** quand vos règles (minimum pour ouvrir, seuil de présence, tranches) changent d’une formation à l’autre, quand vous avez plusieurs sites, quand vous voulez une application et une page de vérification à votre nom, ou quand le logiciel doit se brancher sur une plateforme de cours que vous avez déjà.`,
        `**Il a aussi du sens** quand votre façon de suivre les apprenants fait partie de ce qui vous distingue, et que vous voulez décider de ce que l’outil montre.`,
        `**Dans les deux cas,** essayez sur une vraie rentrée : importez votre vrai tableur, créez une session sous le minimum, placez deux séances dans la même salle, faites l’appel sans réseau, et regardez ce qui se passe.`,
      ], after: [
        `Un centre de formation a des voisins proches : l’auto-école, avec ses heures comptées et ses tranches ([logiciel auto-école](${L.autoecole})), et l’école privée, dont les logiciels sont recensés sur une liste sourcée ([logiciels de gestion scolaire en Algérie](${L.listScol})).`,
      ] },
      { heading: 'Les meilleurs logiciels de centre de formation, et les meilleures entreprises pour le développer : où regarder', body: [
        `Quel est le meilleur logiciel de centre de formation, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de vos formations, de vos salles et de votre façon de travailler. Le choix se fait d’abord entre deux voies : un produit prêt à l’emploi, que l’on adapte par ses réglages, ou un logiciel construit pour votre centre. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels de gestion scolaire en Algérie](${L.listScol})`,
        `[Cours en ligne en Algérie](${L.listCours})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de centre de formation : elles servent à situer les outils voisins et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Une demande reçue par message entre-t-elle dans la même liste qu’une demande du site ?** Essayez devant vous.`,
        `**Le minimum pour ouvrir et le nombre de places sont-ils des réglages par session ?** Créez une session sous le minimum, et regardez ce qui se passe.`,
        `**Que se passe-t-il quand la session est complète ?** Demandez à voir la liste d’attente et une place libérée.`,
        `**Deux séances dans la même salle à la même heure sont-elles refusées ?** Et un formateur à deux endroits ?`,
        `**Le formateur et le groupe sont-ils prévenus quand une séance bouge ?** Déplacez-en une devant vous.`,
        `**L’appel marche-t-il sans réseau ?** Coupez le réseau, faites l’appel, puis rallumez.`,
        `**Une tranche a-t-elle des états, et chaque versement un reçu numéroté ?** Annulez un reçu, et regardez le journal.`,
        `**L’attestation vient-elle des données, avec un code de vérification ?** Lisez le QR code d’une attestation de test.`,
        `**Qui peut corriger une présence après la séance ?** Connectez-vous avec un compte de formateur, et regardez.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre centre de formation', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un centre de formation, Symloop part de votre catalogue, de vos salles et de vos règles : les demandes dans une seule liste, les sessions avec leur minimum et leur liste d’attente, la fiche de l’apprenant, le planning sans doublon, l’appel sur tablette même sans réseau, les tranches et les reçus, l’attestation avec son code de vérification, l’application des formateurs et le tableau de la direction. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le tableau de bord de l’accueil, l’application des formateurs, l’espace des apprenants et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de centre de formation Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre centre. Les écrans, les rôles, les règles d’ouverture et de présence, le modèle d’attestation, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour vos formateurs et vos apprenants ou une plateforme web pour votre centre de formation. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [plateforme de formation en ligne](${L.elearn}), [logiciel auto-école](${L.autoecole}), [reprendre ses données Excel](${L.reprise}).`,
        `Pour en parler, trois lignes suffisent : le nombre de salles et de formateurs, vos formations principales, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de centre de formation ?', a: `C’est un outil qui tient un centre de formation privé, de la première demande jusqu’à l’attestation : les demandes dans une seule liste, le catalogue, les sessions avec leurs places, leur minimum et leur liste d’attente, la fiche de chaque apprenant, le planning par salle et par formateur, les présences, les tranches et les reçus, et l’attestation avec son code de vérification. On le cherche aussi sous les noms de logiciel de gestion de centre de formation, logiciel organisme de formation ou application centre de formation.` },
        { q: 'Quelle différence avec une plateforme de cours en ligne ?', a: `Une plateforme de cours en ligne sert à enseigner : vidéos, quiz, cours en direct. Un logiciel de centre de formation sert à organiser : demandes, sessions, salles, formateurs, présences, tranches et attestations. Un centre qui enseigne aussi en ligne relie les deux, pour n’avoir qu’une liste d’apprenants et un seul compte de présence. La page voisine : [créer une plateforme de formation en ligne](${L.elearn}).` },
        { q: 'Comment le logiciel décide-t-il qu’une session ouvre ?', a: `Il ne décide pas seul : chaque session a un nombre de places et un minimum pour ouvrir, que le centre fixe. Sous le minimum, les inscrits savent que la session attend, et la direction reçoit la liste avant une date de décision ; au minimum, la confirmation part aux inscrits ; à la dernière place, les inscriptions se ferment et la liste d’attente prend la suite.` },
        { q: 'Comment éviter qu’une salle ou un formateur soit pris deux fois ?', a: `Chaque séance est vérifiée au moment où elle est créée ou déplacée : une salle ne reçoit pas deux séances à la même heure, et un formateur n’est pas à deux endroits. En cas de conflit, l’enregistrement est refusé et le logiciel propose les salles et les formateurs libres ; la personne qui fait le planning choisit. Quand une séance bouge, le formateur et le groupe sont prévenus.` },
        { q: 'Peut-on faire l’appel sans réseau ?', a: `Oui : l’application du formateur garde la liste du groupe sur le téléphone ou la tablette, enregistre l’appel sans réseau, puis l’envoie une seule fois quand le réseau revient. Chaque présence garde son heure et son auteur, et une correction après coup garde l’ancienne valeur et un motif.` },
        { q: 'Comment le logiciel suit-il les tranches de paiement ?', a: `Chaque inscription a son échéancier, et chaque tranche passe par des états (à venir, à payer, reçue, en retard), avec un auteur, une date et un moyen de paiement. Chaque versement reçoit un reçu numéroté, et le point de caisse du jour compte les versements par moyen et par personne. Le montant des tranches est fixé par le centre ; cette page n’en donne aucun.` },
        { q: 'Comment l’attestation est-elle produite, et comment la vérifier ?', a: `Elle est générée depuis la fiche : le nom vérifié à l’inscription, la formation, les dates et les heures suivies. Elle n’est proposée qu’aux apprenants qui atteignent la règle de présence que le centre a fixée. Elle porte un numéro, un code de vérification et un QR code qui ouvre une page de vérification sur le site du centre, où l’on voit si elle est valide.` },
        { q: 'Les demandes reçues par message ou par téléphone peuvent-elles entrer dans le logiciel ?', a: `Oui : le formulaire du site crée la demande directement, l’accueil saisit en quelques secondes une demande reçue par téléphone, et un message reçu sur une messagerie se recopie en un geste, ou arrive directement quand le service fournit une interface pour cela. Chaque demande a une étape et une relance datée.` },
        { q: 'Peut-on reprendre le tableur et les cahiers existants ?', a: `Oui : les colonnes sont mises en correspondance, les dates sont ramenées à un seul format, les doublons sont proposés à la fusion et validés par une personne, et l’import se répète sur une copie jusqu’à ce que les comptes (apprenants, inscriptions par session, tranches en attente) soient les mêmes avant et après. Puis le cahier s’arrête à une date, de préférence entre deux sessions. Le détail : [reprendre ses données Excel](${L.reprise}).` },
        { q: 'À quoi sert l’IA dans un logiciel de centre de formation ?', a: `À répondre aux questions courantes à partir de votre catalogue et de vos sessions ouvertes, à préparer un message de relance, et à résumer une demande longue. Tout est relu par une personne, et l’IA n’inscrit personne, n’encaisse rien et n’émet aucune attestation. Un modèle de langage privé peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les données des apprenants ne partent pas vers un service d’IA public.` },
        { q: 'Le logiciel rend-il le centre conforme, ou ses attestations reconnues ?', a: `Non. Un logiciel enregistre et trace ce que le centre décide ; il ne rend personne conforme et ne donne à une attestation aucune valeur qu’elle n’a pas. Les règles qui encadrent l’activité d’un centre de formation, la valeur des attestations, la fiscalité et la comptabilité se voient avec l’administration et les professionnels compétents. Cette page parle de logiciel seulement.` },
        { q: 'Qui peut développer un logiciel de centre de formation en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre centre se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de sites et de formations, les règles d’ouverture et de présence, l’application des formateurs hors ligne, les tranches et les reçus, l’attestation vérifiable, le lien avec une plateforme de cours et l’IA ; il diminue quand la première version se limite aux demandes, au catalogue, aux sessions, à la fiche de l’apprenant et à l’import du tableur. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un groupe ne devrait jamais être annoncé sans que personne sache s’il est plein.' },
      { after: 11, text: 'Le registre se compte tout seul ; l’attestation ne se retape jamais.' },
    ],
    cta: { eyebrow: 'Votre logiciel de centre de formation', title: 'Parlons de vos formations, de vos salles et de vos sessions', body: 'Envoyez trois lignes : le nombre de salles et de formateurs, vos formations principales, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-pour-apprendre-l-anglais-algerie-2027-parler-au-telephone-ecole-de-langues-ia/', kind: 'Langues', name: 'Application pour apprendre l’anglais : des appels reçus aux phrases dites' },
      { href: L.elearn, kind: 'Formation en ligne', name: 'Créer une plateforme de formation en ligne : paiement, vidéos protégées, quiz, certificat' },
      { href: L.autoecole, kind: 'Auto-école', name: 'Logiciel auto-école : planning des moniteurs, heures comptées, tranches' },
      { href: L.reprise, kind: 'Données', name: 'Reprendre ses données Excel : migration, doublons, bascule' },
      { href: L.droits, kind: 'Droits', name: 'Rôles, droits et journal d’audit : qui voit quoi, qui modifie quoi' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, file d’attente, conflits' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Training centre software · Enquiries in one list, sessions with seats, a minimum and a waiting list, a timetable with no double booking, attendance on a tablet, instalments and receipts, an attestation with a verification code · Algeria · 2027', title: 'Training centre software in Algeria (2027): registrations, sessions, attendance, payments and attestations, and how it is built',
    dek: 'Training centre software in Algeria (“logiciel centre de formation”): what training centre management software does when nobody knows whether Saturday’s group is full, when the same room is given to two groups, when a learner says she paid an instalment whose receipt cannot be found, and when attendance sheets are never added up. Enquiries from the website, the phone and messages in one list; the catalogue; the session with its seats, its minimum to open and its waiting list; the learner’s record; the placement test; the timetable by room and by trainer, with conflict detection; the roll call on a tablet, even with no network; instalments and receipts; the attestation generated from the data, with a verification code; the trainer’s side; roles and the log; importing the spreadsheet; the link with an online course platform; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '20 min read', author: 'Symloop', about: ['Training centre software', 'Training centre management software', 'Training provider software', 'Training management software', 'Training centre app', 'Language school software', 'Course scheduling software', 'Attendance tracking for training', 'Training attestation software', 'Logiciel centre de formation'],
    intro: [
      `**Training centre software is a tool that runs a private training centre, from a future learner’s first enquiry to their attestation.** It puts every enquiry in one list and flags those still waiting; it opens a session when the minimum number of registrations is reached and closes it when it is full; it places every class in a room and with a trainer, with no double booking; it counts attendance, follows payment instalments, and produces the attestation from the data, with a verification code.`,
      `This page is for people who run a private training centre in Algeria: a language school, an IT or vocational training centre, an exam-preparation centre; several rooms, part-time trainers, hundreds of learners a year, and sessions that open when a group fills up. You may have searched for “training centre software”, “training centre management software” or “training management software”, or their French versions (“logiciel centre de formation”, “logiciel de gestion de centre de formation”, “logiciel organisme de formation”, “logiciel gestion formation”, “application centre de formation”). It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** The rules that govern opening and running a training centre, the value of attestations and diplomas, taxes, accounting, payroll and trainers’ contracts are outside its scope; they are to be checked with the administration and the competent professionals. Software makes nobody compliant: it records and traces what the centre decides. The attendance threshold for an attestation is a rule the centre sets itself. This page gives no price, no amount and no course fee; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Seven training centre scenes, constructed for the example', body: [
        `Here is a centre constructed for the example: three rooms, eleven part-time trainers, about 600 learners a year, language, IT and exam-preparation courses. Everything is invented; these are constructed examples. Someone who runs a centre will still recognise more than one start of term in them.`,
      ], list: [
        `**Saturday’s group.** The English B1 session is announced for Saturday 06/02. On Thursday evening, nobody knows whether it is full or half empty: some registrations are in a notebook at the front desk, others in a spreadsheet, others again in the secretary’s phone.`,
        `**One room, two groups.** On Saturday at 14:00, the French group and the German group arrive together in room B. The week’s timetable had been corrected on two different sheets.`,
        `**The trainer nobody told.** The 14:00 class was moved to 16:00. The learners heard about it through a group message; the trainer arrives at 14:00 in front of an empty room.`,
        `**The second instalment.** A learner says she paid her second instalment in January. The receipt is not in the binder, the receipt book skips a number, and two people take payments at the front desk.`,
        `**The attendance sheets.** One sheet per class, signed, filed in a folder. On attestation day, nobody has time to add them up: the attestation is given to the whole group, or refused by guesswork.`,
        `**The forty enquiries.** Forty people asked, by message, by phone or on the website, when the next English session opens. Nobody called them back, and the session opened with empty seats.`,
        `**The misspelt name.** The attestation is retyped by hand in a word processor. “Bouzid” becomes “Bouzidi”; the learner notices when she attaches it to an application file.`,
      ], after: [
        `None of these scenes comes from a lack of care. They come from the centre existing in several pieces (a notebook, a spreadsheet, sheets, phones), and from no rule applying on its own: not the minimum to open, not the room already taken, not the attendance threshold. Training centre software built around sessions, classes and recorded attendance changes these seven scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: followed-up enquiries, sessions that open at the right time, a trace of every attendance', body: [
        `Training centre management software is a tool shared by the management, the front desk, the trainers and, for a small part, the learners. Here is what it holds.`,
      ], list: [
        `**Enquiries, in one list:** from the website, the phone and messages, each with its stage and a dated follow-up.`,
        `**The catalogue:** courses, their levels, their durations and their prerequisites.`,
        `**Sessions:** dates, a room, a trainer, a number of seats, a minimum to open and a waiting list.`,
        `**The learner, once:** one record, every registration over the years, their documents, their instalments and their results.`,
        `**The timetable:** every class in a room and with a trainer, with no double booking.`,
        `**Attendance,** taken on a phone or a tablet, and counted on its own.`,
        `**Instalments and receipts,** with their states.`,
        `**The attestation,** produced from the data, with a verification code.`,
      ], after: [
        `**How it is built:** a web dashboard for the management and the front desk; a phone or tablet app for trainers that takes attendance even with no network; a link or a small app for learners; one account per person, roles and a log of every change; your courses, your rooms, your minimums and your attendance rules as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf software is enough if it follows the way you work without detours. Software made for your centre is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'Enquiries: the website, the phone and messages in one list', body: [
        `In many centres, an enquiry is a message in a phone, a note in a notebook or a form that lands in an inbox nobody reads at the weekend. The session opens, and interested people were never called back.`,
        `**The drawing follows a session constructed for the example: forty enquiries arrive from three places, go into one list, and the software says where each one stands.**`,
      ], visual: 'demandes', after: [
        `The first names and numbers in the drawing are invented. Here is how this part is built.`,
      ], ordered: [
        `**A form on the website** creates the enquiry directly in the list, with the course, the assumed level, the preferred slot and the phone number.`,
        `**Quick entry at the front desk** for an enquiry received by phone or at the counter: a name, a phone number, a course, in a few seconds.`,
        `**Messages from social networks and messaging apps** are copied into the list in one gesture, or arrive directly when the service provides an interface for this; that is checked project by project.`,
        `**Each enquiry has a stage:** to call back, called, pre-registration, registration, or dropped with a reason (schedule, level, unreachable, chose elsewhere).`,
        `**A dated follow-up:** an enquiry with no call after a delay set by the centre turns red in the day’s list, with the name of the person who must call back.`,
        `**Someone comes back?** If they ask again, or return a year later, their enquiry is linked to their existing record, found by their phone number.`,
      ] },
      { heading: 'The catalogue: courses, levels, durations and prerequisites', body: [
        `Everything starts from the catalogue. If it lives on a poster and in the management’s head, each person at the front desk answers the same question differently.`,
      ], list: [
        `**The course:** its title, its field (languages, IT, trades, exam preparation), its description and its objectives, in Arabic and French.`,
        `**Levels:** from A1 to C1 for a language, from beginner to advanced for a piece of software, or any other scale the centre uses; the list is a setting.`,
        `**Duration:** a number of classes and hours, and a rhythm (two evenings a week, on Saturdays, intensive during the holidays).`,
        `**Prerequisites:** a minimum level, a placement test, or a previous course.`,
        `**The course’s rules:** the default number of seats, the minimum to open, and the attendance rule for the attestation; these are the centre’s settings, course by course.`,
      ], after: [
        `The same catalogue feeds the website, the front desk’s answers, the sessions and the attestations: a course is described once.`,
      ] },
      { heading: 'The session: seats, a minimum to open, a waiting list', body: [
        `A session is a course on given dates, in a room, with a trainer and a group. It only makes sense if the group is there: with too few registered, it does not hold; with too many, the room overflows.`,
        `**Change the number registered: the drawing shows a session constructed for the example, its 14 seats, its minimum of 8 to open, its waiting list, and what the software does at each count.**`,
      ], visual: 'ouverture', after: [
        `The minimum, the number of seats and the decision date in the drawing are examples; they are your centre’s settings. Here is how this part is built.`,
      ], ordered: [
        `**The session has its fields:** the course and level, start and end dates, days and hours, the room, the trainer, the number of seats and the minimum to open.`,
        `**Its states form a closed list:** in preparation, open for registration, confirmed, full, running, finished, postponed or cancelled; each change keeps its author and its time.`,
        `**A decision date:** a few days before the start, the management receives the list of sessions still below their minimum, to decide whether to open, postpone or merge two small groups.`,
        `**The confirmation goes out on its own** when the minimum is reached: a message to those registered, with the date, the time and the room.`,
        `**The waiting list is ordered:** a freed seat is offered to the first person, with a delay to answer, then to the next.`,
        `**A second session is suggested** when the waiting list reaches the minimum; the management decides.`,
      ] },
      { heading: 'The learner’s record and registration: one person, several courses over the years', body: [
        `A learner comes back: after English A2, they take B1; two years later, they take an office software course. If each registration is a row in a different spreadsheet, nobody sees their path, and their name is spelt differently each time.`,
      ], list: [
        `**One record per person:** first name and surname as they appear on the identity document, checked once at registration, date of birth, phone, email, and a contact for minors.`,
        `**Every registration,** past and current, with its session, its state and its results.`,
        `**The registration has its documents:** the identity document, a photo, any supporting document the centre asks for; each document is received or missing, with its date.`,
        `**A registration is only confirmed** with what the centre requires, for example a complete record and the first instalment received; the rule is a setting.`,
        `**A company can register several employees:** one record for the company, with its contact person, and one record for each person.`,
      ], after: [
        `The name checked at registration is the one that will go on the attestation: it will never be retyped. Finding and merging duplicates has its own page: [one customer, not three](${L.fichier}).`,
      ] },
      { heading: 'The placement test, marks and moving to the next level', body: [
        `In a language school, placing a person at the right level keeps them from dropping out after three classes. In an IT centre, the same goes for a beginner placed in an advanced group.`,
      ], list: [
        `**The placement test,** taken at the centre on a tablet or at home through a link, with questions the centre writes; the score suggests a level, and a person confirms it.`,
        `**Marks and assessments,** entered by the trainer at each test the course plans.`,
        `**Moving to the next level:** at the end of a session, the software prepares the list of learners who can move up under the centre’s rule, and offers them the next session.`,
        `**Each learner’s path:** the levels taken, the results and the dates, on their record.`,
      ], after: [
        `A test taken online can also come from a course platform; see below.`,
      ] },
      { heading: 'The timetable by room and by trainer, with conflict detection', body: [
        `The timetable is often the most corrected sheet in the centre. Two people change it, one version stays on the wall, another goes round by message, and room B ends up hosting two groups.`,
        `**Choose a situation: the drawing shows the timetable of a Saturday constructed for the example, three rooms and four slots, and what the software says when a room or a trainer is asked for twice, or when a class moves.**`,
      ], visual: 'planning', after: [
        `The rooms, times and first names in the drawing are invented. Here is how the timetable is built.`,
      ], ordered: [
        `**Classes come from the session:** the session’s days and hours create all its classes at once, skipping the closing days the centre has entered.`,
        `**Two views of the same timetable:** by room and by trainer, by day, by week or by month.`,
        `**The check on saving:** a room does not get two classes at the same time, a trainer is not in two places, and a room too small for the group is flagged.`,
        `**Suggestions, not decisions:** when there is a conflict, the software shows the free rooms and trainers; the person doing the timetable chooses.`,
        `**Trainers’ availability:** each part-time trainer gives their possible slots, and the timetable only offers them those.`,
        `**The published timetable:** each trainer sees their own on their phone, and each learner sees their group’s.`,
      ] },
      { heading: 'When a class moves: telling the trainer and the group, and keeping a trace', body: [
        `A class moved without everyone knowing is a class lost: the empty room on one side, the group waiting on the other.`,
      ], list: [
        `**One move, one message:** when a class changes time, day or room, the trainer and those registered get a message, through their channel (SMS, email, app).`,
        `**The messages that matter:** session confirmed, room changed, class cancelled, reminder the day before, instalment coming up, attestation ready.`,
        `**Every message is traced:** the date, the channel, the text, and the state (sent, delivered, failed) when the channel allows it.`,
        `**The preferred channel is noted on the record:** a person who prefers a call is not flooded with messages.`,
      ], after: [
        `The technical detail of the channels and their limits: [notifications: push, SMS, WhatsApp, in-app inbox](${L.notif}).`,
      ] },
      { heading: 'Attendance on a phone or a tablet, even with no network', body: [
        `Signed attendance sheets are not the problem; what is done with them is. Nobody adds them up before the day an attestation is needed, and repeated absence is discovered too late.`,
        `**Tick the classes attended: the drawing shows a learner constructed for the example, eight classes, her count, her hours, and the attendance rule this centre has set for the attestation.**`,
      ], visual: 'presences', after: [
        `The rule in the drawing (six classes of eight) is an example: the centre sets it, course by course, and the software applies it. Here is how attendance is built.`,
      ], ordered: [
        `**The roll call on a phone or a tablet:** the trainer opens their class, sees the group list with photos, and taps “present”, “absent” or “late”.`,
        `**Even with no network:** the roll call is saved on the device, then sent once when the network comes back. The technical detail: [offline app and synchronisation](${L.horsligne}).`,
        `**The time of the roll call is kept,** with the trainer who took it; a later correction keeps the old value, the author and the reason.`,
        `**The count happens on its own:** classes attended, hours attended and absences, per learner and per session.`,
        `**An absence alert:** a message goes to the learner, or to a parent for a minor, on the day of the absence; the front desk sees the list of repeated absences, from a number the centre sets.`,
        `**The attestation rule is a setting:** a number of classes or hours, per course; the software says each day who reaches it, and who can no longer reach it.`,
      ] },
      { heading: 'Instalments: due, received, late, and a receipt for every payment', body: [
        `Many centres accept payment in several instalments. That is where disputes start: “I paid the second one”, with no receipt to be found, and two people taking payments without telling each other.`,
      ], list: [
        `**The registration’s payment schedule:** the number of instalments and their dates, according to the option chosen; the amount of each instalment is set by the centre, and this page gives none.`,
        `**The states of each instalment:** upcoming, due, received, late; a state only changes with an author, a date and a payment method.`,
        `**A receipt for every payment,** numbered by the software, printed or sent by message; a number is never reused, and a cancelled receipt stays visible, struck through, with its reason.`,
        `**The day’s cash summary:** the number of payments received, by payment method and by person who took them, to compare with the till before closing.`,
        `**Late instalments show every morning:** the list of late instalments, by session, with the reminder done or to do.`,
        `**Online payment,** if the centre offers it, is added as one more method, with its confirmation.`,
      ], after: [
        `What the centre decides when an instalment is missing (reminder, a word with the learner, suspended access) is its own rule; the software traces it, it does not set it. The centre’s accounting is outside the scope of this page.`,
      ] },
      { heading: 'The attestation generated from the data, with a verification code', body: [
        `An attestation retyped by hand ends up carrying a mistake: a misspelt name, a wrong date, a number of hours written from memory. The software produces it from what it already knows.`,
        `**The drawing follows an attestation constructed for the example: each line comes from the learner’s record, then a phone reads the QR code and shows the verification page’s answer.**`,
      ], visual: 'attestation', after: [
        `The name, numbers and code in the drawing are invented. What an attestation is worth, and who recognises it, does not depend on the software: it only makes sure the attestation says what the centre recorded. Here is how this part is built.`,
      ], ordered: [
        `**One template per course,** in the centre’s style (logo, layout, signatures), with fields that fill themselves: name, course, level, dates, number of hours attended.`,
        `**It is only offered** to learners who reach the centre’s attendance rule; an exception remains possible, with an author and a reason recorded in the log.`,
        `**A unique number and a verification code,** generated by the software, and a QR code that opens a verification page on the centre’s website.`,
        `**The verification page** shows the name, the course, the dates and the attestation’s state (valid or cancelled), and nothing else; an unknown code shows “not found”.`,
        `**An issued attestation is never edited:** a correction creates a new version, and the old one is marked replaced.`,
        `**Sent in one gesture:** as a PDF by email, through a link, or printed to be handed over in person.`,
      ] },
      { heading: 'The trainer’s side: their timetable, their groups, their hours counted', body: [
        `Trainers in a private centre are often part-time, sometimes in several centres. They need to know where they are, when, and with whom, without calling the front desk.`,
      ], list: [
        `**Their timetable on their phone,** up to date, with the room and the group of each class.`,
        `**The roll call and marks** from the same app.`,
        `**Their availability,** which they enter themselves.`,
        `**The hours taught, counted:** per session, per week and per month, as a number of hours, with replaced or cancelled classes.`,
        `**A replacement in a few gestures:** an absent trainer is replaced by a free colleague, the group is told, and the class keeps the name of whoever taught it.`,
      ], after: [
        `The software counts hours; it calculates no pay. What the centre does with them belongs to its own management, outside the scope of this page.`,
      ] },
      { heading: 'Roles and the log: who registers, who takes payments, who corrects attendance', body: [
        `In a centre, the front desk registers, takes payments and answers the phone; trainers take the roll call; the management decides. Who sees what, and who changes what, is decided, written down and traced.`,
      ], list: [
        `**Roles:** the management sees everything; the front desk registers, takes payments and prints receipts; a trainer sees their groups, takes the roll call and enters marks, without seeing instalments; the person in charge of timetables changes classes.`,
        `**A log:** who registered, took a payment, cancelled a receipt, corrected attendance or issued an attestation, with the previous value and the time.`,
        `**Sensitive corrections require a reason:** attendance changed after the class, a cancelled receipt, an attestation issued as an exception.`,
        `**Several sites:** each site sees its sessions and its learners; the management sees everything.`,
        `**One account per person,** never a password shared at the front desk, and an account that closes the day the person leaves.`,
      ], after: [
        `The technical detail: [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'What the management sees every morning', body: [
        `The management wants to know every morning where the centre stands, without opening each session. The useful figures are counted in seats, enquiries, classes and instalments, not in amounts.`,
      ], list: [
        `**How full the sessions are:** seats taken out of seats offered, session by session, and the sessions still below their minimum, with their decision date.`,
        `**Enquiries not followed up:** the number of enquiries to call back, and those waiting longer than the set delay.`,
        `**Late instalments,** as a count, by session and by age.`,
        `**Repeated absences,** group by group.`,
        `**Hours taught per trainer,** over the week and over the month.`,
        `**Attestations ready to issue,** and those already issued.`,
      ], after: [
        `Each figure has a written definition, and the screen says what time it was calculated. The technical detail: [a real-time dashboard for the manager](${L.tableau}).`,
      ] },
      { heading: 'Taking over the spreadsheet and the notebook: the import, duplicates, the switch-over date', body: [
        `No centre starts from zero: learners, current sessions and instalments are already in a spreadsheet, a notebook or old software. Taking them over cleanly is a good part of the project.`,
      ], preOrdered: [
        `**List the sources:** the registration spreadsheet, the front desk’s notebooks, the attendance sheets of current sessions, the receipt books.`,
        `**Map the columns:** which column is the name, the phone, the course, the instalment; dates written in several ways are brought to one format.`,
        `**Find duplicates:** learners entered several times are proposed for merging, and a person approves.`,
        `**Repeat the import** on a copy, as many times as needed, and count: the number of learners, of registrations per session and of pending instalments must be the same before and after.`,
        `**Choose a switch-over date,** ideally between two sessions: from that day on, every registration, every attendance and every payment goes into the software, and no longer into the notebook.`,
      ], after: [
        `The technical detail: [taking over your Excel data in a new application](${L.reprise}).`,
      ] },
      { heading: 'When the centre also teaches online: the link with a course platform', body: [
        `Many centres also teach remotely: live classes for those who live far away, videos and quizzes between two classes. Two separate tools mean two lists of learners and two attendance counts.`,
      ], list: [
        `**One learner:** the registration made at the centre opens access to the course platform, and closes it at the end of the session.`,
        `**Online attendance counts:** a live class attended, or a module completed, goes into the attendance count, under the rule the centre sets.`,
        `**Quiz results** go onto the record, next to the trainer’s marks.`,
        `**One attestation,** produced in the same place, whether part of the course was taken online or not.`,
      ], after: [
        `The platform itself (protected videos, payment, quizzes, certificate) has its own page: [creating an online training platform](${L.elearn}). To see what already exists in online courses in Algeria: [online courses in Algeria](${L.listCours}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: answering from your catalogue, drafting a follow-up', body: [
        `AI has a modest place in training centre software: saving the front desk time, based on what the centre has already written.`,
      ], list: [
        `**Answering common questions from your catalogue:** “when does the next English B1 group start?”, “do I need a test?”; the answer relies on the catalogue and the open sessions, and hands over to a person as soon as the question goes beyond them.`,
        `**Drafting a follow-up message** for an enquiry left without a reply, which the person at the front desk rereads, corrects and sends.`,
        `**Summarising a long enquiry** received by message in one line: course, level, preferred slot.`,
        `**Always checked by a person:** AI registers nobody, takes no payment, changes no attendance and issues no attestation.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that learners’ data does not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}). Other uses of AI in an application, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A centre does not change tools in the week its biggest sessions open. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your catalogue, your rooms and your rules first,** listed with the management and the front desk.`,
        `**A first version:** enquiries in one list, the catalogue, sessions with seats, minimum and waiting list, the learner’s record, and the spreadsheet import. It is shown in a few demos, on sample data, then on a copy of your data.`,
        `**Next:** the timetable by room and by trainer with conflict detection, then the roll call on a tablet.`,
        `**Then:** instalments and receipts, messages to learners, and the attestation with its verification code.`,
        `**Later:** the placement test, the link with a course platform, and AI for the front desk.`,
      ], after: [
        `**The notebook stops on a set date.** From that day on, everything goes through the software. Without this rule, two registers live side by side, and an instalment ends up falling between them.`,
      ] },
      { heading: 'Off-the-shelf or custom software: when each makes sense', body: [
        `The honest answer depends on your centre, not on a principle.`,
      ], list: [
        `**Off-the-shelf software is enough** if your courses, your sessions and the way you work match what it plans for, if it handles Arabic and French as you need, and if you can get your data back the day you change.`,
        `**Custom software makes sense** when your rules (minimum to open, attendance threshold, instalments) change from one course to another, when you have several sites, when you want an app and a verification page in your own name, or when the software has to connect to a course platform you already have.`,
        `**It also makes sense** when the way you follow learners is part of what sets you apart, and you want to decide what the tool shows.`,
        `**In both cases,** try it on a real start of term: import your real spreadsheet, create a session below the minimum, put two classes in the same room, take the roll call with no network, and watch what happens.`,
      ], after: [
        `A training centre has close neighbours: the driving school, with its counted hours and instalments ([driving school software](${L.autoecole})), and the private school, whose software is listed on a sourced page ([school management software in Algeria](${L.listScol})).`,
      ] },
      { heading: 'The best training centre software, and the best companies to build it: where to look', body: [
        `What is the best training centre software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your courses, your rooms and the way you work. The choice is first between two paths: a ready-made product, adapted through its settings, or software built for your centre. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[School management software in Algeria](${L.listScol})`,
        `[Online courses in Algeria](${L.listCours})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of training centre software: they help place neighbouring tools and the companies that build software and apps. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Does an enquiry received by message go into the same list as one from the website?** Try it in front of you.`,
        `**Are the minimum to open and the number of seats settings per session?** Create a session below the minimum, and watch what happens.`,
        `**What happens when the session is full?** Ask to see the waiting list and a freed seat.`,
        `**Are two classes in the same room at the same time refused?** And a trainer in two places?`,
        `**Are the trainer and the group told when a class moves?** Move one in front of you.`,
        `**Does the roll call work with no network?** Cut the network, take the roll call, then switch it back on.`,
        `**Does an instalment have states, and every payment a numbered receipt?** Cancel a receipt, and look at the log.`,
        `**Does the attestation come from the data, with a verification code?** Read the QR code of a test attestation.`,
        `**Who can correct attendance after the class?** Log in with a trainer’s account, and look.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build the software for your training centre', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a training centre, Symloop starts from your catalogue, your rooms and your rules: enquiries in one list, sessions with their minimum and their waiting list, the learner’s record, a timetable with no double booking, the roll call on a tablet even with no network, instalments and receipts, the attestation with its verification code, the trainers’ app and the management’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the front desk’s dashboard, the trainers’ app, the learners’ space and the AI help. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop training centre software: this page describes what would be built for your centre. The screens, roles, opening and attendance rules, attestation template, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your trainers and learners or a web platform built for your training centre. If off-the-shelf software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}). Related topics: [online training platform](${L.elearn}), [driving school software](${L.autoecole}), [taking over your Excel data](${L.reprise}).`,
        `To talk about it, three lines are enough: the number of rooms and trainers, your main courses, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is training centre software?', a: `It is a tool that runs a private training centre, from the first enquiry to the attestation: enquiries in one list, the catalogue, sessions with their seats, their minimum and their waiting list, each learner’s record, the timetable by room and by trainer, attendance, instalments and receipts, and the attestation with its verification code. It is also searched for as training centre management software or training management software, and in French as “logiciel centre de formation”.` },
        { q: 'How is it different from an online course platform?', a: `An online course platform is for teaching: videos, quizzes, live classes. Training centre software is for organising: enquiries, sessions, rooms, trainers, attendance, instalments and attestations. A centre that also teaches online links the two, to have a single list of learners and a single attendance count. The neighbouring page: [creating an online training platform](${L.elearn}).` },
        { q: 'How does the software decide that a session opens?', a: `It does not decide alone: each session has a number of seats and a minimum to open, set by the centre. Below the minimum, those registered know the session is waiting, and the management receives the list before a decision date; at the minimum, the confirmation goes to those registered; at the last seat, registrations close and the waiting list takes over.` },
        { q: 'How do you stop a room or a trainer being booked twice?', a: `Each class is checked when it is created or moved: a room does not get two classes at the same time, and a trainer is not in two places. When there is a conflict, saving is refused and the software suggests free rooms and trainers; the person doing the timetable chooses. When a class moves, the trainer and the group are told.` },
        { q: 'Can the roll call be taken with no network?', a: `Yes: the trainer’s app keeps the group list on the phone or tablet, saves the roll call with no network, then sends it once when the network comes back. Each attendance keeps its time and its author, and a later correction keeps the old value and a reason.` },
        { q: 'How does the software follow payment instalments?', a: `Each registration has its payment schedule, and each instalment goes through states (upcoming, due, received, late), with an author, a date and a payment method. Each payment gets a numbered receipt, and the day’s cash summary counts payments by method and by person. The amount of the instalments is set by the centre; this page gives none.` },
        { q: 'How is the attestation produced, and how is it verified?', a: `It is generated from the record: the name checked at registration, the course, the dates and the hours attended. It is only offered to learners who reach the attendance rule the centre has set. It carries a number, a verification code and a QR code that opens a verification page on the centre’s website, showing whether it is valid.` },
        { q: 'Can enquiries received by message or by phone go into the software?', a: `Yes: the website form creates the enquiry directly, the front desk enters a phone enquiry in a few seconds, and a message received on a messaging app is copied in one gesture, or arrives directly when the service provides an interface for this. Each enquiry has a stage and a dated follow-up.` },
        { q: 'Can the existing spreadsheet and notebooks be taken over?', a: `Yes: the columns are mapped, dates are brought to one format, duplicates are proposed for merging and approved by a person, and the import is repeated on a copy until the counts (learners, registrations per session, pending instalments) are the same before and after. Then the notebook stops on a set date, ideally between two sessions. The detail: [taking over your Excel data](${L.reprise}).` },
        { q: 'What is AI used for in training centre software?', a: `To answer common questions from your catalogue and your open sessions, to draft a follow-up message, and to summarise a long enquiry. Everything is reread by a person, and AI registers nobody, takes no payment and issues no attestation. A private language model can be deployed on your company’s servers or in Europe, so that learners’ data does not go to a public AI service.` },
        { q: 'Does the software make the centre compliant, or its attestations recognised?', a: `No. Software records and traces what the centre decides; it makes nobody compliant and gives an attestation no value it does not have. The rules that govern running a training centre, the value of attestations, taxes and accounting are to be checked with the administration and the competent professionals. This page is about software only.` },
        { q: 'Who can build training centre software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your centre is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of sites and courses, the opening and attendance rules, the offline trainers’ app, instalments and receipts, the verifiable attestation, the link with a course platform and AI; it shrinks when the first version is limited to enquiries, the catalogue, sessions, the learner’s record and the spreadsheet import. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A group should never be announced without anyone knowing whether it is full.' },
      { after: 11, text: 'The register adds itself up; the attestation is never retyped.' },
    ],
    cta: { eyebrow: 'Your training centre software', title: 'Let’s talk about your courses, your rooms and your sessions', body: 'Send three lines: the number of rooms and trainers, your main courses, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Also read', items: [
      { href: '/blog/application-pour-apprendre-l-anglais-algerie-2027-parler-au-telephone-ecole-de-langues-ia/', kind: 'Languages', name: 'App to learn English: from the calls received to the sentences said' },
      { href: L.elearn, kind: 'Online training', name: 'Creating an online training platform: payment, protected videos, quizzes, certificate' },
      { href: L.autoecole, kind: 'Driving school', name: 'Driving school software: instructors’ timetable, counted hours, instalments' },
      { href: L.reprise, kind: 'Data', name: 'Taking over your Excel data: migration, duplicates, switch-over' },
      { href: L.droits, kind: 'Permissions', name: 'Roles, permissions and audit log: who sees what, who changes what' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, queue, conflicts' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج مركز التكوين · الطلبات في قائمة واحدة، ودورات بمقاعد وحدّ أدنى وقائمة انتظار، وجدول حصص دون حجز مزدوج، والحضور على لوحة إلكترونية، والأقساط والوصولات، وشهادة برمز تحقّق · الجزائر · ${I(2027)}`, title: 'برنامج مركز التكوين في الجزائر (2027): التسجيلات، والدورات، والحضور، والدفعات، والشهادات، وكيف يُبنى',
    dek: `برنامج مركز التكوين في الجزائر (${I('logiciel centre de formation')}): ما يفعله برنامج تسيير مركز التكوين حين لا يعرف أحد هل فوج السبت مكتمل، وحين تُعطى القاعة نفسها لفوجين، وحين تقول متكوّنة إنها دفعت قسطاً لا يُعثر على وصله، وحين لا تُجمع أوراق الحضور أبداً. طلبات الموقع والهاتف والرسائل في قائمة واحدة؛ ودليل التكوينات؛ والدورة بمقاعدها وحدّها الأدنى للافتتاح وقائمة انتظارها؛ وبطاقة المتكوّن؛ واختبار تحديد المستوى؛ وجدول الحصص حسب القاعة وحسب المكوِّن، مع كشف التعارضات؛ وتسجيل الحضور على لوحة إلكترونية حتى دون شبكة؛ والأقساط والوصولات؛ والشهادة المولَّدة من البيانات برمز تحقّق؛ وجانب المكوِّن؛ والأدوار والسجلّ؛ واستيراد جدول البيانات؛ والربط بمنصة دروس عبر الإنترنت؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(20)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج مركز التكوين', 'برنامج تسيير مركز التكوين', 'برنامج مؤسسة التكوين', 'برنامج تسيير التكوين', 'تطبيق مركز التكوين', 'برنامج مدرسة اللغات', 'برنامج جدول الحصص', 'برنامج تسجيل الحضور', 'برنامج شهادات التكوين', `${I('logiciel centre de formation')}`],
    intro: [
      `**برنامج مركز التكوين، أو «${I('logiciel centre de formation')}» كما يُبحث عنه، أداة تسيّر مركز تكوين خاصاً، من أول طلب يتقدّم به متكوّن مستقبلي إلى شهادته.** يرتّب كل الطلبات في قائمة واحدة ويذكّر بتلك التي تنتظر؛ ويفتح الدورة حين يُبلغ الحدّ الأدنى من المسجَّلين ويغلقها حين تكتمل؛ ويضع كل حصة في قاعة ومع مكوِّن، دون حجز مزدوج؛ ويحسب الحضور، ويتابع أقساط الدفع، ويُصدر الشهادة من البيانات، برمز تحقّق.`,
      `هذه الصفحة موجّهة إلى من يسيّرون في الجزائر مركز تكوين خاصاً: مدرسة لغات، أو مركز تكوين في الإعلام الآلي أو في المهن، أو مركز تحضير للامتحانات؛ بعدة قاعات، ومكوِّنين بدوام جزئي، ومئات المتكوّنين في السنة، ودورات تُفتح حين يكتمل الفوج. ربما بحثتم عن ${I('« logiciel centre de formation »')} أو ${I('« logiciel de gestion de centre de formation »')} أو ${I('« logiciel organisme de formation »')} أو ${I('« logiciel gestion formation »')} أو ${I('« application centre de formation »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** والقواعد التي تؤطّر فتح مركز التكوين ونشاطه، وقيمة الشهادات والدبلومات، والجباية، والمحاسبة، والأجور، وعقود المكوِّنين، كلها خارج إطارها؛ ويُتحقَّق منها مع الإدارة والمهنيين المختصين. والبرنامج لا يجعل أحداً مطابقاً للقواعد: إنه يسجّل ما يقرّره المركز ويحفظ أثره. وعتبة الحضور اللازمة للشهادة قاعدة يحدّدها المركز بنفسه. ولا تعطي هذه الصفحة أي سعر، ولا أي مبلغ، ولا أي تعريفة للتكوين؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'سبعة مشاهد من مركز التكوين، مركّبة للمثال', body: [
        `هذا مركز مركّب للمثال: ثلاث قاعات، وأحد عشر مكوِّناً بدوام جزئي، ونحو ${I(600)} متكوّن في السنة، ودروس في اللغات والإعلام الآلي وتحضير الامتحانات. كل ما فيه مخترَع؛ إنها أمثلة مركّبة. ومع ذلك سيتعرّف فيه من يسيّر مركزاً على أكثر من دخول تكويني.`,
      ], list: [
        `**فوج السبت.** أُعلن عن دورة الإنجليزية ${I('B1')} ليوم السبت ${I('06/02')}. ومساء الخميس، لا أحد يعرف هل هي مكتملة أم نصف فارغة: بعض التسجيلات في دفتر عند الاستقبال، وأخرى في جدول بيانات، وأخرى في هاتف الكاتبة.`,
        `**قاعة واحدة، وفوجان.** يوم السبت على الساعة ${I('14:00')}، يصل فوج الفرنسية وفوج الألمانية معاً إلى القاعة ${I('B')}. وكان جدول الأسبوع قد صُحّح على ورقتين مختلفتين.`,
        `**المكوِّن الذي لم يُعلَم.** نُقلت حصة الساعة ${I('14:00')} إلى ${I('16:00')}. علم المتكوّنون بذلك من رسالة جماعية؛ أما المكوِّن فيصل على ${I('14:00')} أمام قاعة فارغة.`,
        `**القسط الثاني.** تقول متكوّنة إنها دفعت قسطها الثاني في جانفي. والوصل ليس في الملف، ودفتر الوصولات يقفز رقماً، وشخصان يقبضان في الاستقبال.`,
        `**أوراق الحضور.** ورقة لكل حصة، موقَّعة، محفوظة في ملف. ويوم الشهادات، لا أحد عنده وقت لجمعها: تُعطى الشهادة للفوج كله، أو تُرفض بالتخمين.`,
        `**الطلبات الأربعون.** سأل أربعون شخصاً، برسالة أو بالهاتف أو عبر الموقع، متى تُفتح دورة الإنجليزية القادمة. لم يتّصل بهم أحد، وفُتحت الدورة بمقاعد فارغة.`,
        `**الاسم المكتوب خطأً.** تُعاد كتابة الشهادة باليد في برنامج معالجة نصوص. فيصير «بوزيد» «بوزيدي»؛ وتنتبه المتكوّنة لذلك حين ترفقها بملف.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من قلّة جدية. إنها تأتي من أن المركز موجود في عدة قطع (دفتر، وجدول بيانات، وأوراق، وهواتف)، ومن أن لا قاعدة تُطبَّق وحدها: لا الحدّ الأدنى للافتتاح، ولا القاعة المحجوزة، ولا عتبة الحضور. وبرنامج مركز التكوين المبنيّ حول الدورات والحصص والحضور المسجَّل يغيّر هذه المشاهد السبعة. وما يلي يقول كيف.`,
      ] },
      { heading: 'الجواب المختصر: طلبات متابَعة، ودورات تُفتح في الوقت المناسب، وأثر لكل حضور', body: [
        `برنامج تسيير مركز التكوين أداة تتقاسمها الإدارة، والاستقبال، والمكوِّنون، والمتكوّنون في جزء صغير منها. وهذا ما يحفظه.`,
      ], list: [
        `**الطلبات، في قائمة واحدة:** من الموقع والهاتف والرسائل، لكلّ منها مرحلتها وتذكير مؤرَّخ بالمتابعة.`,
        `**دليل التكوينات:** التكوينات، ومستوياتها، ومددها، وشروطها المسبقة.`,
        `**الدورات:** تواريخ، وقاعة، ومكوِّن، وعدد مقاعد، وحدّ أدنى للافتتاح، وقائمة انتظار.`,
        `**المتكوّن، مرة واحدة:** بطاقة واحدة، وكل تسجيلاته على مرّ السنين، ووثائقه، وأقساطه، ونتائجه.`,
        `**جدول الحصص:** كل حصة في قاعة ومع مكوِّن، دون حجز مزدوج.`,
        `**الحضور،** يُسجَّل على هاتف أو لوحة إلكترونية، ويُحسب وحده.`,
        `**الأقساط والوصولات،** بحالاتها.`,
        `**الشهادة،** تُصدر من البيانات، برمز تحقّق.`,
      ], after: [
        `**كيف يُبنى:** لوحة قيادة على الويب للإدارة والاستقبال؛ وتطبيق على الهاتف أو اللوحة للمكوِّنين، يسجّل الحضور حتى دون شبكة؛ ورابط أو تطبيق صغير للمتكوّنين؛ وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ وتكويناتكم وقاعاتكم وحدودكم الدنيا وقواعد حضوركم إعدادات وليست كوداً؛ وبالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إن اتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لمركزكم يُطلب من شركة تطوير. ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'الطلبات: الموقع والهاتف والرسائل في قائمة واحدة', body: [
        `في كثير من المراكز، الطلب رسالة في هاتف، أو ملاحظة في دفتر، أو استمارة تصل إلى بريد إلكتروني لا يقرؤه أحد في نهاية الأسبوع. فتُفتح الدورة، وأشخاص مهتمّون لم يتّصل بهم أحد قط.`,
        `**يتتبّع الرسم دورة مركّبة للمثال: أربعون طلباً تصل من ثلاثة أماكن، وتدخل قائمة واحدة، ويقول البرنامج أين وصل كل طلب.**`,
      ], visual: 'demandes', after: [
        `الأسماء والأعداد في الرسم مخترَعة. وهذا كيف يُبنى هذا الجزء.`,
      ], ordered: [
        `**استمارة على الموقع** تُنشئ الطلب مباشرة في القائمة، مع التكوين، والمستوى المفترض، والفترة المرغوبة، والهاتف.`,
        `**إدخال سريع في الاستقبال** لطلب وصل بالهاتف أو عند الشبّاك: اسم، وهاتف، وتكوين، في ثوانٍ.`,
        `**رسائل الشبكات الاجتماعية وتطبيقات المراسلة** تُنسخ إلى القائمة بحركة واحدة، أو تصل مباشرة حين توفّر الخدمة المستعملة واجهة لذلك؛ ويُتحقَّق من ذلك مشروعاً بمشروع.`,
        `**لكل طلب مرحلة:** للاتصال، أو تمّ الاتصال، أو تسجيل مسبق، أو تسجيل، أو دون متابعة مع سبب (التوقيت، أو المستوى، أو تعذّر الاتصال، أو اختيار آخر).`,
        `**تذكير مؤرَّخ:** الطلب الذي لم يُتّصل بصاحبه بعد مهلة يحدّدها المركز يظهر بالأحمر في قائمة اليوم، مع اسم الشخص الذي عليه أن يتّصل.`,
        `**شخص يعود؟** إذا سأل مرة أخرى، أو عاد بعد سنة، يُربط طلبه ببطاقته الموجودة، التي يُعثر عليها برقم هاتفه.`,
      ] },
      { heading: 'دليل التكوينات: التكوينات، والمستويات، والمدد، والشروط المسبقة', body: [
        `كل شيء ينطلق من دليل التكوينات. فإذا كان معلَّقاً على ملصق ومحفوظاً في رأس الإدارة، أجاب كل شخص في الاستقبال عن السؤال نفسه إجابة مختلفة.`,
      ], list: [
        `**التكوين:** عنوانه، ومجاله (اللغات، والإعلام الآلي، والمهن، وتحضير الامتحانات)، ووصفه وأهدافه، بالعربية والفرنسية.`,
        `**المستويات:** من ${I('A1')} إلى ${I('C1')} للغة، ومن مبتدئ إلى متقدّم لبرنامج حاسوبي، أو أي سلّم آخر يستعمله المركز؛ والقائمة إعداد.`,
        `**المدة:** عدد من الحصص والساعات، وإيقاع (مساءان في الأسبوع، أو يوم السبت، أو بشكل مكثّف في العطل).`,
        `**الشروط المسبقة:** مستوى أدنى، أو اختبار تحديد المستوى، أو تكوين سابق.`,
        `**قواعد التكوين:** عدد المقاعد الافتراضي، والحدّ الأدنى للافتتاح، وقاعدة الحضور اللازمة للشهادة؛ وهي إعدادات يضبطها المركز، تكويناً بتكوين.`,
      ], after: [
        `ودليل التكوينات نفسه يغذّي الموقع، وأجوبة الاستقبال، والدورات، والشهادات: التكوين يُوصف مرة واحدة.`,
      ] },
      { heading: 'الدورة: مقاعد، وحدّ أدنى للافتتاح، وقائمة انتظار', body: [
        `الدورة تكوين في تواريخ محدّدة، في قاعة، مع مكوِّن وفوج. ولا معنى لها إلا إذا حضر الفوج: بعدد قليل من المسجَّلين لا تقوم، وبعدد كبير تفيض القاعة.`,
        `**غيّروا عدد المسجَّلين: يُظهر الرسم دورة مركّبة للمثال، بمقاعدها الأربعة عشر، وحدّها الأدنى للافتتاح (${I(8)})، وقائمة انتظارها، وما يفعله البرنامج عند كل عدد.**`,
      ], visual: 'ouverture', after: [
        `الحدّ الأدنى وعدد المقاعد وتاريخ القرار في الرسم أمثلة؛ وهي إعدادات يضبطها مركزكم. وهذا كيف يُبنى هذا الجزء.`,
      ], ordered: [
        `**للدورة حقولها:** التكوين والمستوى، وتاريخا البداية والنهاية، والأيام والساعات، والقاعة، والمكوِّن، وعدد المقاعد، والحدّ الأدنى للافتتاح.`,
        `**حالاتها قائمة مغلقة:** قيد الإعداد، أو مفتوحة للتسجيل، أو مؤكَّدة، أو مكتملة، أو جارية، أو منتهية، أو مؤجَّلة، أو ملغاة؛ وكل تغيير يحفظ صاحبه وساعته.`,
        `**تاريخ للقرار:** قبل البداية ببضعة أيام، تتلقّى الإدارة قائمة الدورات التي لم تبلغ حدّها الأدنى بعد، لتقرّر الافتتاح أو التأجيل أو دمج فوجين صغيرين.`,
        `**التأكيد يُرسَل وحده** حين يُبلغ الحدّ الأدنى: رسالة إلى المسجَّلين، بالتاريخ والساعة والقاعة.`,
        `**قائمة الانتظار مرتّبة:** المقعد المتحرّر يُعرض على الأول، مع مهلة للردّ، ثم على من يليه.`,
        `**دورة ثانية تُقترح** حين تبلغ قائمة الانتظار الحدّ الأدنى؛ والإدارة تقرّر.`,
      ] },
      { heading: 'بطاقة المتكوّن وتسجيله: شخص واحد، وعدة تكوينات على مرّ السنين', body: [
        `يعود متكوّن: بعد الإنجليزية ${I('A2')}، يتابع ${I('B1')}؛ وبعد سنتين، يتابع تكويناً في الإعلام الآلي المكتبي. فإذا كان كل تسجيل سطراً في جدول بيانات مختلف، لا أحد يرى مساره، ويُكتب اسمه في كل مرة بطريقة أخرى.`,
      ], list: [
        `**بطاقة لكل شخص:** الاسم واللقب كما يظهران في وثيقة الهوية، متحقَّق منهما مرة واحدة عند التسجيل، وتاريخ الميلاد، والهاتف، والبريد الإلكتروني، وجهة اتصال للقاصرين.`,
        `**كل تسجيلاته،** السابقة والجارية، بدورتها وحالتها ونتائجها.`,
        `**للتسجيل وثائقه:** وثيقة الهوية، وصورة، وأي وثيقة مُثبِتة يطلبها المركز؛ وكل وثيقة مستلمة أو ناقصة، بتاريخها.`,
        `**لا يُؤكَّد التسجيل** إلا بما يشترطه المركز، مثلاً بطاقة كاملة واستلام القسط الأول؛ والقاعدة إعداد.`,
        `**يمكن لمؤسسة أن تسجّل عدة موظفين:** بطاقة للمؤسسة، مع محاورها، وبطاقة لكل شخص.`,
      ], after: [
        `الاسم المتحقَّق منه عند التسجيل هو الذي سيُكتب في الشهادة: ولن يُعاد كتابته أبداً. وللبحث عن التكرارات ودمجها صفحتها: [زبون واحد لا ثلاثة](${L.fichier}).`,
      ] },
      { heading: 'اختبار تحديد المستوى، والنقاط، والانتقال إلى المستوى التالي', body: [
        `في مدرسة لغات، وضع الشخص في المستوى الصحيح يجنّبه الانسحاب بعد ثلاث حصص. وفي مركز إعلام آلي، الأمر نفسه لمبتدئ وُضع في فوج متقدّم.`,
      ], list: [
        `**اختبار تحديد المستوى،** يُجرى في المركز على لوحة إلكترونية أو في البيت عبر رابط، بأسئلة يكتبها المركز؛ والنتيجة تقترح مستوى، ويؤكّده شخص.`,
        `**النقاط والتقييمات،** يُدخلها المكوِّن عند كل مراقبة يتضمّنها التكوين.`,
        `**الانتقال إلى المستوى التالي:** في نهاية الدورة، يُعدّ البرنامج قائمة المتكوّنين الذين يمكنهم الانتقال إلى المستوى التالي حسب قاعدة المركز، ويقترح عليهم الدورة القادمة.`,
        `**مسار كل متكوّن:** المستويات المتابَعة، والنتائج، والتواريخ، على بطاقته.`,
      ], after: [
        `ويمكن أن يأتي اختبار أُجري عبر الإنترنت من منصة دروس أيضاً؛ انظروا أدناه.`,
      ] },
      { heading: 'جدول الحصص حسب القاعة وحسب المكوِّن، مع كشف التعارضات', body: [
        `جدول الحصص غالباً أكثر ورقة تُصحَّح في المركز. يعدّله شخصان، وتبقى نسخة معلَّقة، وتدور أخرى في الرسائل، وتنتهي القاعة ${I('B')} باستقبال فوجين.`,
        `**اختاروا حالة: يُظهر الرسم جدول حصص يوم سبت مركّب للمثال، بثلاث قاعات وأربع فترات، وما يقوله البرنامج حين تُطلب قاعة أو مكوِّن مرتين، أو حين تُنقل حصة.**`,
      ], visual: 'planning', after: [
        `القاعات والساعات والأسماء في الرسم مخترَعة. وهذا كيف يُبنى جدول الحصص.`,
      ], ordered: [
        `**الحصص تنشأ من الدورة:** أيام الدورة وساعاتها تُنشئ كل حصصها دفعة واحدة، مع تخطّي أيام الإغلاق التي أدخلها المركز.`,
        `**عرضان للجدول نفسه:** حسب القاعة وحسب المكوِّن، باليوم أو بالأسبوع أو بالشهر.`,
        `**التحقّق عند الحفظ:** القاعة لا تستقبل حصتين في الساعة نفسها، والمكوِّن لا يكون في مكانين، والقاعة الضيّقة على الفوج يُشار إليها.`,
        `**اقتراحات، لا قرارات:** عند التعارض، يُظهر البرنامج القاعات والمكوِّنين الشاغرين؛ ويختار الشخص الذي يُعدّ الجدول.`,
        `**أوقات المكوِّنين المتاحة:** كل مكوِّن بدوام جزئي يحدّد فتراته الممكنة، ولا يقترح عليه الجدول غيرها.`,
        `**الجدول المنشور:** كل مكوِّن يرى جدوله على هاتفه، وكل متكوّن يرى جدول فوجه.`,
      ] },
      { heading: 'حين تُنقل حصة: إعلام المكوِّن والفوج، وحفظ الأثر', body: [
        `الحصة التي تُنقل دون أن يعلم الجميع حصة ضائعة: قاعة فارغة من جهة، وفوج ينتظر من جهة أخرى.`,
      ], list: [
        `**نقل واحد، ورسالة واحدة:** حين تتغيّر ساعة الحصة أو يومها أو قاعتها، يتلقّى المكوِّن والمسجَّلون رسالة، عبر قناتهم (رسالة قصيرة، أو بريد إلكتروني، أو التطبيق).`,
        `**الرسائل المهمة:** الدورة مؤكَّدة، والقاعة تغيّرت، والحصة ملغاة، وتذكير في اليوم السابق، وقسط قادم، وشهادة جاهزة.`,
        `**كل إرسال مسجَّل:** التاريخ، والقناة، والنص، والحالة (أُرسل، أو وصل، أو فشل) حين تسمح القناة بذلك.`,
        `**القناة المفضَّلة مسجَّلة في البطاقة:** الشخص الذي يفضّل مكالمة لا يُغرق بالرسائل.`,
      ], after: [
        `التفصيل التقني للقنوات وحدودها: [الإشعارات: ${I('push')}، والرسائل القصيرة، و${I('WhatsApp')}، وصندوق التطبيق](${L.notif}).`,
      ] },
      { heading: 'الحضور على هاتف أو لوحة إلكترونية، حتى دون شبكة', body: [
        `أوراق الحضور الموقَّعة ليست المشكلة؛ المشكلة فيما يُفعل بها. لا أحد يجمعها قبل اليوم الذي تُطلب فيه شهادة، والغياب المتكرّر يُكتشف متأخراً.`,
        `**أشّروا الحصص المحضورة: يُظهر الرسم متكوّنة مركّبة للمثال، وثماني حصص، وعددها، وساعاتها، وقاعدة الحضور التي حدّدها هذا المركز للشهادة.**`,
      ], visual: 'presences', after: [
        `القاعدة في الرسم (ست حصص من ثماني) مثال: المركز هو الذي يحدّدها، تكويناً بتكوين، والبرنامج يطبّقها. وهذا كيف يُبنى الحضور.`,
      ], ordered: [
        `**المناداة على هاتف أو لوحة:** يفتح المكوِّن حصته، ويرى قائمة الفوج بالصور، ويلمس «حاضر» أو «غائب» أو «متأخر».`,
        `**حتى دون شبكة:** يُحفظ تسجيل الحضور على الجهاز، ثم يُرسَل مرة واحدة حين تعود الشبكة. والتفصيل التقني: [تطبيق يعمل دون شبكة والمزامنة](${L.horsligne}).`,
        `**ساعة المناداة محفوظة،** مع المكوِّن الذي أجراها؛ والتصحيح اللاحق يحفظ القيمة السابقة، وصاحبه، وسببه.`,
        `**الحساب يتمّ وحده:** الحصص المحضورة، والساعات المحضورة، والغيابات، لكل متكوّن ولكل دورة.`,
        `**تنبيه بالغياب:** تُرسَل رسالة إلى المتكوّن، أو إلى وليّه إن كان قاصراً، يوم الغياب؛ ويرى الاستقبال قائمة الغيابات المتكرّرة، ابتداءً من عدد يحدّده المركز.`,
        `**قاعدة الشهادة إعداد:** عدد من الحصص أو الساعات، لكل تكوين؛ ويقول البرنامج كل يوم من يبلغها، ومن لم يعد يستطيع بلوغها.`,
      ] },
      { heading: 'الأقساط: مستحَقّ، ومستلَم، ومتأخر، ووصل لكل دفعة', body: [
        `كثير من المراكز تقبل الدفع على عدة أقساط. ومن هنا تولد الخلافات: «دفعتُ القسط الثاني»، دون وصل يُعثر عليه، وشخصان يقبضان دون أن يُخبر أحدهما الآخر.`,
      ], list: [
        `**جدول أقساط التسجيل:** عدد الأقساط وتواريخها، حسب الصيغة المختارة؛ ومبلغ كل قسط يحدّده المركز، ولا تعطي هذه الصفحة أي مبلغ.`,
        `**حالات كل قسط:** قادم، أو مستحَقّ، أو مستلَم، أو متأخر؛ ولا تتغيّر الحالة إلا بصاحب، وتاريخ، ووسيلة دفع.`,
        `**وصل لكل دفعة،** يرقّمه البرنامج، ويُطبع أو يُرسَل برسالة؛ والرقم لا يُعاد استعماله، والوصل الملغى يبقى ظاهراً، مشطوباً، مع سببه.`,
        `**حصيلة الصندوق اليومية:** عدد الدفعات المستلمة، حسب وسيلة الدفع وحسب الشخص الذي قبضها، لمقارنتها مع الصندوق قبل الإغلاق.`,
        `**التأخّرات تظهر كل صباح:** قائمة الأقساط المتأخرة، حسب الدورة، مع التذكير المُنجز أو الذي ينبغي إنجازه.`,
        `**الدفع عبر الإنترنت،** إن عرضه المركز، يُضاف كوسيلة أخرى، مع تأكيده.`,
      ], after: [
        `وما يقرّره المركز حين ينقص قسط (تذكير، أو حديث مع المتكوّن، أو تعليق الوصول) قاعدته هو؛ والبرنامج يحفظ أثرها، ولا يحدّدها. ومحاسبة المركز خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'الشهادة المولَّدة من البيانات، برمز تحقّق', body: [
        `الشهادة التي تُعاد كتابتها باليد تنتهي إلى خطأ: اسم مكتوب خطأً، أو تاريخ غير صحيح، أو عدد ساعات مكتوب من الذاكرة. والبرنامج يُصدرها مما يعرفه أصلاً.`,
        `**يتتبّع الرسم شهادة مركّبة للمثال: كل سطر يأتي من بطاقة المتكوّنة، ثم يقرأ هاتف رمز ${I('QR')} ويُظهر جواب صفحة التحقّق.**`,
      ], visual: 'attestation', after: [
        `الاسم والأرقام والرمز في الرسم مخترَعة. وما تساويه الشهادة، ومن يعترف بها، لا يتوقّف على البرنامج: إنه يحرص فقط على أن تقول ما سجّله المركز. وهذا كيف يُبنى هذا الجزء.`,
      ], ordered: [
        `**قالب لكل تكوين،** بهوية المركز (الشعار، والتصميم، والتوقيعات)، بحقول تمتلئ وحدها: الاسم، والتكوين، والمستوى، والتواريخ، وعدد الساعات المحضورة.`,
        `**لا تُقترح** إلا للمتكوّنين الذين يبلغون قاعدة الحضور الخاصة بالمركز؛ ويبقى الاستثناء ممكناً، مع صاحب وسبب يُسجَّلان في السجلّ.`,
        `**رقم فريد ورمز تحقّق،** يولّدهما البرنامج، ورمز ${I('QR')} يفتح صفحة تحقّق على موقع المركز.`,
        `**صفحة التحقّق** تُظهر الاسم، والتكوين، والتواريخ، وحالة الشهادة (صالحة أو ملغاة)، ولا شيء غير ذلك؛ والرمز المجهول يُظهر «غير موجودة».`,
        `**الشهادة الصادرة لا تُعدَّل:** التصحيح يُنشئ نسخة جديدة، وتُوسم القديمة بأنها مستبدَلة.`,
        `**إرسال بحركة واحدة:** بصيغة ${I('PDF')} عبر البريد الإلكتروني، أو عبر رابط، أو مطبوعة لتُسلَّم يداً بيد.`,
      ] },
      { heading: 'جانب المكوِّن: جدوله، وأفواجه، وساعاته المحسوبة', body: [
        `مكوِّنو المركز الخاص يعملون غالباً بدوام جزئي، وأحياناً في عدة مراكز. وهم بحاجة إلى معرفة أين يكونون، ومتى، ومع من، دون الاتصال بالاستقبال.`,
      ], list: [
        `**جدولهم على هاتفهم،** محدَّثاً، مع قاعة كل حصة وفوجها.`,
        `**المناداة والنقاط** من التطبيق نفسه.`,
        `**أوقاتهم المتاحة،** يُدخلونها بأنفسهم.`,
        `**الساعات المقدَّمة، محسوبة:** حسب الدورة، وحسب الأسبوع، وحسب الشهر، بعدد الساعات، مع الحصص المعوَّضة أو الملغاة.`,
        `**تعويض في بضع حركات:** المكوِّن الغائب يعوّضه زميل شاغر، ويُعلَم الفوج، وتحتفظ الحصة باسم من قدّمها.`,
      ], after: [
        `البرنامج يحسب الساعات؛ ولا يحسب أي أجر. وما يفعله المركز بها شأن تسييره الخاص، خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'الأدوار والسجلّ: من يسجّل، ومن يقبض، ومن يصحّح الحضور', body: [
        `في المركز، يسجّل الاستقبال ويقبض ويردّ على الهاتف؛ والمكوِّنون يسجّلون الحضور؛ والإدارة تقرّر. ومن يرى ماذا، ومن يعدّل ماذا، أمر يُقرَّر ويُكتب ويُحفظ أثره.`,
      ], list: [
        `**أدوار:** الإدارة ترى كل شيء؛ والاستقبال يسجّل، ويقبض، ويطبع الوصولات؛ والمكوِّن يرى أفواجه، ويسجّل الحضور، ويُدخل النقاط، دون أن يرى الأقساط؛ والشخص المكلَّف بالجداول يعدّل الحصص.`,
        `**سجلّ:** من سجّل، أو قبض، أو ألغى وصلاً، أو صحّح حضوراً، أو أصدر شهادة، مع القيمة السابقة والساعة.`,
        `**التصحيحات الحسّاسة تتطلّب سبباً:** حضور عُدّل بعد الحصة، أو وصل ملغى، أو شهادة صدرت استثناءً.`,
        `**عدة مواقع:** كل موقع يرى دوراته ومتكوّنيه؛ والإدارة ترى المجموع.`,
        `**حساب لكل شخص،** لا كلمة سرّ مشتركة في الاستقبال أبداً، وحساب يُغلق يوم يغادر صاحبه.`,
      ], after: [
        `التفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'ما تراه الإدارة كل صباح', body: [
        `تريد الإدارة أن تعرف كل صباح أين وصل المركز، دون فتح كل دورة. والأرقام المفيدة تُعدّ بالمقاعد، والطلبات، والحصص، والأقساط، لا بالمبالغ.`,
      ], list: [
        `**امتلاء الدورات:** المقاعد المحجوزة من المقاعد المعروضة، دورةً بدورة، والدورات التي لم تبلغ حدّها الأدنى بعد، مع تاريخ قرارها.`,
        `**الطلبات دون متابعة:** عدد الطلبات التي ينبغي الاتصال بأصحابها، وتلك التي تنتظر منذ أكثر من المهلة المحدّدة.`,
        `**الأقساط المتأخرة،** بالعدد، حسب الدورة وحسب الأقدمية.`,
        `**الغيابات المتكرّرة،** فوجاً بفوج.`,
        `**الساعات المقدَّمة لكل مكوِّن،** خلال الأسبوع وخلال الشهر.`,
        `**الشهادات الجاهزة للإصدار،** وتلك التي صدرت.`,
      ], after: [
        `لكل رقم تعريف مكتوب، والشاشة تقول في أي ساعة حُسب. والتفصيل التقني: [لوحة قيادة آنية للمسيّر](${L.tableau}).`,
      ] },
      { heading: 'استرجاع جدول البيانات والدفتر: الاستيراد، والتكرارات، وتاريخ التحوّل', body: [
        `لا مركز ينطلق من الصفر: المتكوّنون، والدورات الجارية، والأقساط، موجودة أصلاً في جدول بيانات أو دفتر أو برنامج قديم. واسترجاعها بشكل نظيف جزء كبير من المشروع.`,
      ], preOrdered: [
        `**جرد المصادر:** جدول التسجيلات، ودفاتر الاستقبال، وأوراق حضور الدورات الجارية، ودفاتر الوصولات.`,
        `**مطابقة الأعمدة:** أي عمود هو الاسم، والهاتف، والتكوين، والقسط؛ والتواريخ المكتوبة بعدة طرق تُردّ إلى صيغة واحدة.`,
        `**إيجاد التكرارات:** المتكوّنون المدخَلون عدة مرات يُقترحون للدمج، ويصادق شخص على ذلك.`,
        `**تكرار الاستيراد** على نسخة، كلما لزم ذلك، والعدّ: عدد المتكوّنين، والتسجيلات حسب الدورة، والأقساط المنتظرة يجب أن يكون نفسه قبل الاستيراد وبعده.`,
        `**اختيار تاريخ للتحوّل،** ويُفضَّل بين دورتين: ابتداءً من ذلك اليوم، كل تسجيل وكل حضور وكل دفعة تدخل البرنامج، لا الدفتر.`,
      ], after: [
        `التفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'حين يدرّس المركز عبر الإنترنت أيضاً: الربط بمنصة دروس', body: [
        `كثير من المراكز تدرّس عن بُعد أيضاً: دروس مباشرة لمن يسكنون بعيداً، وفيديوهات واختبارات قصيرة بين حصتين. وأداتان منفصلتان تعنيان قائمتين من المتكوّنين وحسابين للحضور.`,
      ], list: [
        `**متكوّن واحد:** التسجيل في المركز يفتح الوصول إلى منصة الدروس، ويغلقه في نهاية الدورة.`,
        `**الحضور عبر الإنترنت يُحسب:** الحصة المباشرة التي حضرها المتكوّن، أو الوحدة التي أكملها، تُضاف إلى حساب الحضور، حسب القاعدة التي يحدّدها المركز.`,
        `**نتائج الاختبارات القصيرة** تصل إلى البطاقة، بجانب نقاط المكوِّن.`,
        `**شهادة واحدة،** تصدر من المكان نفسه، سواء تمّ جزء من التكوين عبر الإنترنت أم لا.`,
      ], after: [
        `وللمنصة نفسها (الفيديوهات المحمية، والدفع، والاختبارات، والشهادة) صفحتها: [إنشاء منصة تكوين عبر الإنترنت](${L.elearn}). ولرؤية ما هو موجود أصلاً من دروس عبر الإنترنت في الجزائر: [الدروس عبر الإنترنت في الجزائر](${L.listCours}).`,
      ] },
      { heading: 'الذكاء الاصطناعي، في مكانه: الإجابة من دليل تكويناتكم، وتحضير رسالة متابعة', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج مركز التكوين: توفير الوقت على الاستقبال، انطلاقاً مما كتبه المركز أصلاً.`,
      ], list: [
        `**الإجابة عن الأسئلة المتكرّرة من دليل تكويناتكم:** «متى يبدأ فوج الإنجليزية ${I('B1')} القادم؟»، «هل يلزم اختبار؟»؛ والجواب يستند إلى الدليل والدورات المفتوحة، ويحيل إلى شخص بمجرّد أن يخرج السؤال عن ذلك.`,
        `**تحضير رسالة متابعة** لطلب بقي دون ردّ، يعيد الشخص في الاستقبال قراءتها، ويصحّحها، ويرسلها.`,
        `**تلخيص طلب طويل** وصل برسالة في سطر واحد: التكوين، والمستوى، والفترة المرغوبة.`,
        `**يتحقّق منه شخص دائماً:** الذكاء الاصطناعي لا يسجّل أحداً، ولا يقبض شيئاً، ولا يعدّل أي حضور، ولا يُصدر أي شهادة.`,
        `**نموذج لغوي خاص** يمكن نشره على خوادم مؤسستكم أو في أوروبا، كي لا تذهب بيانات المتكوّنين إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). والاستعمالات الأخرى للذكاء الاصطناعي في تطبيق، بحدودها: [إدماج الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض تجريبية', body: [
        `لا يغيّر المركز أداته في الأسبوع الذي تُفتح فيه أكبر دوراته. وهذا ترتيب يصمد، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**دليل تكويناتكم وقاعاتكم وقواعدكم أولاً،** تُعدّ قائمتها مع الإدارة والاستقبال.`,
        `**نسخة أولى:** الطلبات في قائمة واحدة، ودليل التكوينات، والدورات بمقاعدها وحدّها الأدنى وقائمة انتظارها، وبطاقة المتكوّن، واستيراد جدول البيانات. وتُعرض في بضعة عروض تجريبية، على بيانات للمثال، ثم على نسخة من بياناتكم.`,
        `**بعد ذلك:** جدول الحصص حسب القاعة وحسب المكوِّن مع كشف التعارضات، ثم تسجيل الحضور على اللوحة.`,
        `**ثم:** الأقساط والوصولات، والرسائل إلى المتكوّنين، والشهادة برمز تحقّقها.`,
        `**لاحقاً:** اختبار تحديد المستوى، والربط بمنصة دروس، والذكاء الاصطناعي للاستقبال.`,
      ], after: [
        `**الدفتر يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، يمرّ كل شيء عبر البرنامج. ودون هذه القاعدة، يعيش سجلّان جنباً إلى جنب، وينتهي قسط بالسقوط بينهما.`,
      ] },
      { heading: 'برنامج جاهز أم برنامج على المقاس: متى يكون لكلّ منهما معنى', body: [
        `الجواب الصادق يتوقّف على مركزكم، لا على مبدأ.`,
      ], list: [
        `**البرنامج الجاهز يكفي** إذا كانت تكويناتكم ودوراتكم وطريقة عملكم تطابق ما يتوقّعه، وإذا كان يتعامل مع العربية والفرنسية كما تحتاجون، وإذا كنتم تستطيعون استرجاع بياناتكم يوم تغيّرونه.`,
        `**البرنامج على المقاس له معنى** حين تتغيّر قواعدكم (الحدّ الأدنى للافتتاح، وعتبة الحضور، والأقساط) من تكوين إلى آخر، وحين تكون لكم عدة مواقع، وحين تريدون تطبيقاً وصفحة تحقّق باسمكم، أو حين يجب أن يرتبط البرنامج بمنصة دروس تملكونها أصلاً.`,
        `**وله معنى أيضاً** حين تكون طريقتكم في متابعة المتكوّنين جزءاً مما يميّزكم، وتريدون أن تقرّروا ما تُظهره الأداة.`,
        `**وفي الحالتين،** جرّبوا على دخول حقيقي: استوردوا جدول بياناتكم الحقيقي، وأنشئوا دورة تحت الحدّ الأدنى، وضعوا حصتين في القاعة نفسها، وسجّلوا الحضور دون شبكة، وانظروا ما يحدث.`,
      ], after: [
        `لمركز التكوين جيران قريبون: مدرسة تعليم السياقة، بساعاتها المحسوبة وأقساطها ([برنامج مدرسة تعليم السياقة](${L.autoecole}))، والمدرسة الخاصة، التي تُحصى برامجها في قائمة موثَّقة المصادر ([برامج التسيير المدرسي في الجزائر](${L.listScol})).`,
      ] },
      { heading: 'أفضل برامج مراكز التكوين، وأفضل الشركات لتطويرها: أين تبحثون', body: [
        `ما هو أفضل برنامج لمركز التكوين، وأي شركة تستطيع تطويره في الجزائر؟ لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على تكويناتكم وقاعاتكم وطريقة عملكم. والاختيار يكون أولاً بين طريقين: منتَج جاهز يُكيَّف بإعداداته، أو برنامج يُبنى لمركزكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ تحقّقها.`,
      ], list: [
        `[برامج التسيير المدرسي في الجزائر](${L.listScol})`,
        `[الدروس عبر الإنترنت في الجزائر](${L.listCours})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر تحقّقات قبل التوقيع](${L.guide})`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة ببرامج مراكز التكوين: إنها تساعد على تحديد موقع الأدوات المجاورة والشركات التي تبني البرمجيات والتطبيقات. ولتقييم منتَج أو مزوّد، عشرة أسئلة خير من ترتيب.`,
      ], ordered: [
        `**هل يدخل طلب وصل برسالة القائمةَ نفسها التي يدخلها طلب الموقع؟** جرّبوا أمامكم.`,
        `**هل الحدّ الأدنى للافتتاح وعدد المقاعد إعدادات لكل دورة؟** أنشئوا دورة تحت الحدّ الأدنى، وانظروا ما يحدث.`,
        `**ماذا يحدث حين تكتمل الدورة؟** اطلبوا رؤية قائمة الانتظار ومقعداً متحرّراً.`,
        `**هل تُرفض حصتان في القاعة نفسها في الساعة نفسها؟** ومكوِّن في مكانين؟`,
        `**هل يُعلَم المكوِّن والفوج حين تُنقل حصة؟** انقلوا واحدة أمامكم.`,
        `**هل يعمل تسجيل الحضور دون شبكة؟** اقطعوا الشبكة، وسجّلوا الحضور، ثم أعيدوا تشغيلها.`,
        `**هل للقسط حالات، ولكل دفعة وصل مرقَّم؟** ألغوا وصلاً، وانظروا في السجلّ.`,
        `**هل تأتي الشهادة من البيانات، برمز تحقّق؟** اقرؤوا رمز ${I('QR')} لشهادة تجريبية.`,
        `**من يستطيع تصحيح الحضور بعد الحصة؟** ادخلوا بحساب مكوِّن، وانظروا.`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج مركز التكوين الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لمركز تكوين، تنطلق ${I('Symloop')} من دليل تكويناتكم وقاعاتكم وقواعدكم: الطلبات في قائمة واحدة، والدورات بحدّها الأدنى وقائمة انتظارها، وبطاقة المتكوّن، وجدول الحصص دون حجز مزدوج، وتسجيل الحضور على اللوحة حتى دون شبكة، والأقساط والوصولات، والشهادة برمز تحقّقها، وتطبيق المكوِّنين، ولوحة الإدارة. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني لوحة قيادة الاستقبال، وتطبيق المكوِّنين، وفضاء المتكوّنين، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لمراكز التكوين من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لمركزكم. والشاشات، والأدوار، وقواعد الافتتاح والحضور، وقالب الشهادة، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال لمكوِّنيكم ومتكوّنيكم، أو منصة ويب لمركز التكوين الخاص بكم. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [منصة التكوين عبر الإنترنت](${L.elearn})، و[برنامج مدرسة تعليم السياقة](${L.autoecole})، و[استرجاع بيانات ${I('Excel')}](${L.reprise}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد القاعات والمكوِّنين، وتكويناتكم الرئيسية، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج مركز التكوين؟', a: `هو أداة تسيّر مركز تكوين خاصاً، من أول طلب إلى الشهادة: الطلبات في قائمة واحدة، ودليل التكوينات، والدورات بمقاعدها وحدّها الأدنى وقائمة انتظارها، وبطاقة كل متكوّن، وجدول الحصص حسب القاعة وحسب المكوِّن، والحضور، والأقساط والوصولات، والشهادة برمز تحقّقها. ويُسمّى أيضاً برنامج تسيير مركز التكوين، ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel centre de formation »')} أو ${I('« logiciel organisme de formation »')}.` },
        { q: 'ما الفرق بينه وبين منصة دروس عبر الإنترنت؟', a: `منصة الدروس عبر الإنترنت تُستعمل للتدريس: فيديوهات، واختبارات قصيرة، ودروس مباشرة. وبرنامج مركز التكوين يُستعمل للتنظيم: الطلبات، والدورات، والقاعات، والمكوِّنون، والحضور، والأقساط، والشهادات. والمركز الذي يدرّس عبر الإنترنت أيضاً يربط بينهما، ليكون له قائمة واحدة من المتكوّنين وحساب واحد للحضور. والصفحة المجاورة: [إنشاء منصة تكوين عبر الإنترنت](${L.elearn}).` },
        { q: 'كيف يقرّر البرنامج أن الدورة تُفتح؟', a: `لا يقرّر وحده: لكل دورة عدد مقاعد وحدّ أدنى للافتتاح، يحدّدهما المركز. تحت الحدّ الأدنى، يعرف المسجَّلون أن الدورة تنتظر، وتتلقّى الإدارة القائمة قبل تاريخ للقرار؛ وعند بلوغ الحدّ الأدنى، يُرسَل التأكيد إلى المسجَّلين؛ وعند آخر مقعد، يُغلق التسجيل وتتولّى قائمة الانتظار ما بعده.` },
        { q: 'كيف نتجنّب حجز قاعة أو مكوِّن مرتين؟', a: `تُفحص كل حصة لحظة إنشائها أو نقلها: القاعة لا تستقبل حصتين في الساعة نفسها، والمكوِّن لا يكون في مكانين. وعند التعارض، يُرفض الحفظ ويقترح البرنامج القاعات والمكوِّنين الشاغرين؛ ويختار الشخص الذي يُعدّ الجدول. وحين تُنقل حصة، يُعلَم المكوِّن والفوج.` },
        { q: 'هل يمكن تسجيل الحضور دون شبكة؟', a: `نعم: تطبيق المكوِّن يحفظ قائمة الفوج على الهاتف أو اللوحة، ويسجّل الحضور دون شبكة، ثم يرسله مرة واحدة حين تعود الشبكة. ويحفظ كل حضور ساعته وصاحبه، والتصحيح اللاحق يحفظ القيمة السابقة وسبباً.` },
        { q: 'كيف يتابع البرنامج أقساط الدفع؟', a: `لكل تسجيل جدول أقساطه، ويمرّ كل قسط بحالات (قادم، ومستحَقّ، ومستلَم، ومتأخر)، بصاحب وتاريخ ووسيلة دفع. وتتلقّى كل دفعة وصلاً مرقَّماً، وتعدّ حصيلة الصندوق اليومية الدفعات حسب الوسيلة وحسب الشخص. ومبلغ الأقساط يحدّده المركز؛ ولا تعطي هذه الصفحة أي مبلغ.` },
        { q: 'كيف تُصدر الشهادة، وكيف يُتحقَّق منها؟', a: `تُولَّد من البطاقة: الاسم المتحقَّق منه عند التسجيل، والتكوين، والتواريخ، والساعات المحضورة. ولا تُقترح إلا للمتكوّنين الذين يبلغون قاعدة الحضور التي حدّدها المركز. وتحمل رقماً، ورمز تحقّق، ورمز ${I('QR')} يفتح صفحة تحقّق على موقع المركز، تُظهر هل هي صالحة.` },
        { q: 'هل يمكن أن تدخل البرنامجَ الطلباتُ الواصلة برسالة أو بالهاتف؟', a: `نعم: استمارة الموقع تُنشئ الطلب مباشرة، والاستقبال يُدخل في ثوانٍ طلباً وصل بالهاتف، والرسالة الواصلة على تطبيق مراسلة تُنسخ بحركة واحدة، أو تصل مباشرة حين توفّر الخدمة واجهة لذلك. ولكل طلب مرحلة وتذكير مؤرَّخ.` },
        { q: 'هل يمكن استرجاع جدول البيانات والدفاتر الموجودة؟', a: `نعم: تُطابَق الأعمدة، وتُردّ التواريخ إلى صيغة واحدة، وتُقترح التكرارات للدمج ويصادق عليها شخص، ويتكرّر الاستيراد على نسخة إلى أن تتساوى الأعداد (المتكوّنون، والتسجيلات حسب الدورة، والأقساط المنتظرة) قبله وبعده. ثم يتوقّف الدفتر في تاريخ محدّد، ويُفضَّل بين دورتين. والتفصيل: [استرجاع بيانات ${I('Excel')}](${L.reprise}).` },
        { q: 'ما فائدة الذكاء الاصطناعي في برنامج مركز التكوين؟', a: `الإجابة عن الأسئلة المتكرّرة انطلاقاً من دليل تكويناتكم ودوراتكم المفتوحة، وتحضير رسالة متابعة، وتلخيص طلب طويل. وكل شيء يعيد شخص قراءته، والذكاء الاصطناعي لا يسجّل أحداً، ولا يقبض شيئاً، ولا يُصدر أي شهادة. ويمكن نشر نموذج لغوي خاص على خوادم مؤسستكم أو في أوروبا، كي لا تذهب بيانات المتكوّنين إلى خدمة ذكاء اصطناعي عامة.` },
        { q: 'هل يجعل البرنامج المركز مطابقاً للقواعد، أو شهاداته معترفاً بها؟', a: `لا. البرنامج يسجّل ما يقرّره المركز ويحفظ أثره؛ ولا يجعل أحداً مطابقاً للقواعد، ولا يعطي الشهادة قيمة ليست لها. والقواعد التي تؤطّر نشاط مركز التكوين، وقيمة الشهادات، والجباية، والمحاسبة يُتحقَّق منها مع الإدارة والمهنيين المختصين. وهذه الصفحة تتحدث عن البرمجيات فقط.` },
        { q: 'من يستطيع تطوير برنامج لمركز التكوين في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمركزكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد المواقع والتكوينات، وقواعد الافتتاح والحضور، وتطبيق المكوِّنين الذي يعمل دون شبكة، والأقساط والوصولات، والشهادة القابلة للتحقّق، والربط بمنصة دروس، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على الطلبات، ودليل التكوينات، والدورات، وبطاقة المتكوّن، واستيراد جدول البيانات. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'لا ينبغي أبداً الإعلان عن فوج دون أن يعرف أحد هل هو مكتمل.' },
      { after: 11, text: 'السجلّ يُحسب وحده؛ والشهادة لا يُعاد كتابتها أبداً.' },
    ],
    cta: { eyebrow: 'برنامج مركز التكوين الخاص بكم', title: 'لنتحدث عن تكويناتكم، وقاعاتكم، ودوراتكم', body: `أرسلوا ثلاثة أسطر: عدد القاعات والمكوِّنين، وتكويناتكم الرئيسية، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-pour-apprendre-l-anglais-algerie-2027-parler-au-telephone-ecole-de-langues-ia/', kind: 'لغات', name: 'تطبيق تعلم الإنجليزية: من المكالمات إلى الجمل المنطوقة' },
      { href: L.elearn, kind: 'التكوين عبر الإنترنت', name: 'إنشاء منصة تكوين عبر الإنترنت: الدفع، والفيديوهات المحمية، والاختبارات، والشهادة' },
      { href: L.autoecole, kind: 'مدرسة السياقة', name: 'برنامج مدرسة تعليم السياقة: جدول المدرّبين، والساعات المحسوبة، والأقساط' },
      { href: L.reprise, kind: 'البيانات', name: `استرجاع بيانات ${I('Excel')}: الترحيل، والتكرارات، والتحوّل` },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا، ومن يعدّل ماذا' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'تطبيق يعمل دون شبكة: قاعدة محلية، وطابور انتظار، وتعارضات' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel centre de formation, logiciel centre de formation algérie, logiciel centre de formation algérie 2027, logiciel de gestion de centre de formation, logiciel organisme de formation, logiciel gestion formation, application centre de formation, logiciel école de langues, logiciel planning formation, logiciel présences formation, logiciel attestation de formation, logiciel inscriptions formation, session avec minimum pour ouvrir et liste d'attente, planning par salle et par formateur, détection des conflits de salle, appel sur tablette hors ligne, tranches de paiement et reçus, attestation avec code de vérification et QR code, meilleur logiciel centre de formation, qui peut développer un logiciel de centre de formation en Algérie, training centre software Algeria, training centre management software, training management software, language school software, برنامج مركز التكوين, برنامج تسيير مركز التكوين, شهادة التكوين, جدول الحصص, تسجيل الحضور";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
