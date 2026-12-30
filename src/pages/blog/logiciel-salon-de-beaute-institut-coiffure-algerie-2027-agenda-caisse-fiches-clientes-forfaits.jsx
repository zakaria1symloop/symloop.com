import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-salon-de-beaute-institut-coiffure-algerie-2027-agenda-caisse-fiches-clientes-forfaits.mjs';

const SLUG = 'logiciel-salon-de-beaute-institut-coiffure-algerie-2027-agenda-caisse-fiches-clientes-forfaits';
const FIGURES = ['agenda', 'fiche', 'ticket', 'forfait', 'mariee'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listResa: '/sites-reservation-en-ligne-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listCrm: '/logiciels-crm-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  planity: '/blog/creer-equivalent-planity-algerie-2027-reservation-salon-beaute-acompte-mariees/',
  kine: '/blog/logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda/',
  pressing: '/blog/logiciel-pressing-algerie-2027-application-tickets-suivi-des-articles-retrait-livraison-a-domicile/',
  fidelite: '/blog/programme-de-fidelite-algerie-2027-cafe-fast-food-chaine-application-points-caisse-relance/',
  caisse: '/blog/la-caisse-ne-tombe-jamais-juste-sessions-de-caisse-application-algerie-2027-fond-de-caisse-comptage-a-l-aveugle-ecart-depot-en-banque/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel salon de beauté · Catalogue des prestations avec leurs vraies durées, agenda par employée et par cabine avec verrou et battements, tous les canaux dans un seul agenda, rappels et liste d’attente, fiche cliente lue selon le rôle, ticket par visite, clôture par des comptes, forfaits et cartes prépayées, forfaits mariée, stock du comptoir et des cabines, tableau de la gérante · Algérie · 2027', title: 'Logiciel salon de beauté et institut en Algérie (2027) : agenda par employée, caisse, fiches clientes et forfaits, et comment il est construit',
    dek: 'Logiciel salon de beauté en Algérie : ce que fait un logiciel de salon de beauté, d’institut ou de salon de coiffure quand deux clientes sont notées sur le même fauteuil à la même heure, l’une par message et l’autre par téléphone, quand une couleur de deux heures et demie est notée dans une case d’une heure, quand personne n’a écrit la formule de « la même couleur que la dernière fois », quand l’essai d’une mariée n’a jamais été prévu, quand personne ne sait combien de séances restent sur un forfait, et quand la caisse du soir ne correspond pas au cahier. Le catalogue des prestations avec leurs vraies durées ; l’agenda par employée et par cabine, avec un verrou et des battements ; tous les canaux dans un seul agenda ; les rappels et la liste d’attente ; la fiche cliente, lue selon le rôle ; le ticket de chaque visite ; la clôture de la journée par des comptes ; les forfaits et les cartes prépayées ; les forfaits mariée ; les produits du comptoir et des cabines ; le téléphone de l’employée ; plusieurs salons, les rôles et le journal ; le tableau de la gérante ; la reprise du carnet ; l’IA à sa place ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel salon de beauté', 'Logiciel institut de beauté', 'Logiciel gestion salon de beauté', 'Logiciel salon de coiffure', 'Logiciel de caisse salon de beauté', 'Application salon de beauté', 'Logiciel esthéticienne', 'Agenda salon de coiffure', 'Fiche cliente', 'Forfait de séances'],
    intro: [
      `**Logiciel salon de beauté : c’est un outil qui tient la journée d’un salon de beauté, d’un institut, d’un salon de coiffure ou d’un barbier, du premier rendez-vous du matin à la clôture du soir.** Il connaît la vraie durée de chaque prestation et ce qu’elle demande ; il tient l’agenda de chaque employée et de chaque cabine, et refuse qu’un même créneau soit pris deux fois ; il range au même endroit les rendez-vous venus par téléphone, par message, en passant ou par un lien ; il garde la fiche de chaque cliente, lue selon le rôle de chacun ; il fait le ticket de chaque visite depuis ce qui a été fait ; il compte les séances des forfaits ; il suit les produits du comptoir et des cabines ; et il montre à la gérante, en nombres, comment se passe la semaine.`,
      `Cette page s’adresse à la gérante ou au gérant d’un salon de beauté, d’un institut, d’un salon de coiffure ou d’un barbier en Algérie : quelques fauteuils ou quelques cabines, plusieurs employées qui ont chacune leurs clientes, des rendez-vous pris au téléphone et dans les messages Instagram et WhatsApp, des prestations de durées très différentes, des produits vendus au comptoir, et des forfaits mariée en saison. Vous avez peut-être cherché « logiciel salon de beauté », « logiciel institut de beauté », « logiciel gestion salon de beauté », « logiciel salon de coiffure », « logiciel de caisse salon de beauté », « application salon de beauté » ou « logiciel esthéticienne ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne donne aucun conseil de coiffure, d’esthétique, de soin de la peau ou de santé : les prestations, leurs durées, les produits et les notes sont ceux que le salon saisit, et le logiciel ne fait que les tenir. Elle ne dit pas ce qu’une loi, une règle d’hygiène ou une administration demande à un salon ; un logiciel ne rend aucun salon conforme. La facturation, la fiscalité, la comptabilité, la paie et les contrats du personnel ne sont pas traités ici. Sur les données personnelles, elle dit seulement que la fiche cliente est limitée par rôle et qu’une cliente peut demander ce qui est gardé sur elle ; le côté juridique sort de son cadre. Elle ne donne aucun prix et aucun montant ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Huit scènes de salon, construites pour l’exemple', body: [
        `Voici un salon construit pour l’exemple : trois fauteuils, une cabine de soins, trois employées, une réception tenue par la gérante quand elle n’est pas elle-même au fauteuil. Les rendez-vous sont notés dans un cahier, le téléphone du salon reçoit des appels et des messages, l’argent va dans un tiroir. Tout est inventé ; ce sont des exemples construits, les clientes s’appellent Cliente A ou Cliente B, les employées Employée 1, Employée 2 et Employée 3. Une gérante y reconnaîtra pourtant plus d’un samedi.`,
      ], list: [
        `**Deux clientes, un fauteuil.** Vendredi soir, Cliente B réserve par message pour samedi 10:00 avec Employée 1. Samedi matin, Cliente C appelle, et la réception la note à la même heure, avec la même employée, dans le cahier. Les deux arrivent à 10:00.`,
        `**La couleur dans une case d’une heure.** Une couleur qui prend deux heures et demie est notée dans une case d’une heure. À midi, l’employée a encore deux clientes qui attendent, et tout l’après-midi glisse.`,
        `**« La même couleur que la dernière fois. »** Cliente D le demande en s’asseyant. La formule n’est écrite nulle part ; l’employée qui l’avait faite est en congé.`,
        `**L’essai oublié.** Un forfait mariée est réservé en mars pour juin. Personne n’a prévu l’essai ; on y pense dix jours avant, et il n’y a plus de samedi libre.`,
        `**Les samedis de l’employée la plus demandée.** Toutes ses clientes veulent le samedi matin. Ses mardis sont vides, ses samedis débordent, et les clientes qu’elle ne peut pas prendre repartent sans qu’on leur propose une autre employée.`,
        `**Le forfait de dix séances.** Cliente E dit qu’il lui reste quatre séances ; le carnet en compte deux, et la carte en carton est restée chez elle.`,
        `**Le produit qui manque.** Au fauteuil, l’employée parle d’un produit à la cliente. Au comptoir, il n’y en a plus : le dernier a servi en cabine la veille, et personne ne l’a noté.`,
        `**La caisse du soir.** À la fermeture, le tiroir ne correspond pas au cahier. Personne ne peut dire quelle prestation n’a pas été notée, ni par qui.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de métier. Elles viennent de ce que le salon existe en plusieurs morceaux (un cahier, un téléphone plein de messages, des souvenirs, un tiroir), et de ce qu’aucune liste n’y fait foi : ni celle des rendez-vous, ni celle des séances, ni celle des produits. Un logiciel de salon de beauté construit autour de la prestation, de l’employée, de la cabine et de la cliente change ces huit scènes. La suite dit comment.`,
      ] },
      { heading: 'Ce que tient un logiciel de salon de beauté, en une page', body: [
        `Un logiciel de salon de beauté est un outil partagé par la gérante, la réception, les employées et, si vous le voulez, les clientes qui réservent en ligne. Voici ce qu’il tient.`,
      ], list: [
        `**Le catalogue des prestations,** avec leur vraie durée, leurs variantes, et ce que chacune demande : une employée qui sait la faire, un fauteuil, une cabine, un appareil.`,
        `**L’agenda par employée et par cabine,** avec un verrou contre la double réservation et un battement après chaque prestation.`,
        `**Tous les canaux dans un seul agenda :** le téléphone, le passage, le message, le lien en ligne, chaque rendez-vous avec sa source.`,
        `**Les rappels, les annulations et la liste d’attente.**`,
        `**La fiche cliente :** une personne, son historique, ses préférences et ses notes, lues selon le rôle de chacun.`,
        `**Le comptoir :** un ticket par visite, fait depuis les prestations faites et les produits vendus, suivi par ses états et ses méthodes de paiement.`,
        `**La clôture de la journée,** par des comptes.`,
        `**Les forfaits et les cartes prépayées,** comptés en séances utilisées et restantes, et les forfaits mariée.`,
        `**Les produits :** le stock du comptoir et celui des cabines, l’usage et la vente, l’alerte avant la rupture.`,
        `**Le téléphone de l’employée, les rôles, le journal et le tableau de la gérante.**`,
      ], after: [
        `**Comment il est construit :** un écran web pour la réception et la gérante, sur l’ordinateur ou la tablette du comptoir ; une application sur téléphone pour les employées ; si vous le voulez, une page de réservation en ligne pour les clientes ; une seule base de données, un compte par personne, des rôles et un journal de chaque changement ; vos prestations, vos durées et vos règles en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre salon se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Le catalogue des prestations : de vraies durées, et ce que chaque prestation demande', body: [
        `Un agenda juste part d’un catalogue juste. Le logiciel n’arrive avec aucune prestation toute faite : il donne la place de saisir les vôtres, avec les durées que vous constatez au salon.`,
      ], list: [
        `**Une prestation** a un nom que vous choisissez, une catégorie (coiffure, couleur, soin, maquillage, épilation, barbe, ongles, selon votre salon) et une durée en minutes.`,
        `**Des variantes** quand la durée change : par exemple selon la longueur des cheveux, ou selon que la cliente vient pour la première fois ; chaque variante a sa durée.`,
        `**Ce qu’elle demande :** une compétence (l’employée doit savoir la faire), une place (un fauteuil, un bac, une cabine) et, s’il le faut, un appareil que le salon n’a qu’en un exemplaire.`,
        `**Un battement après,** que vous réglez par prestation : le temps de ranger, de nettoyer, de préparer la cliente suivante.`,
        `**Un temps libre pendant la prestation, si vous le réglez :** quand une prestation comporte une attente, l’employée peut prendre une prestation courte pendant ce temps ; le logiciel ne le propose que si vous l’avez décidé, prestation par prestation.`,
        `**Les employées et leurs compétences :** chaque employée a la liste des prestations qu’elle fait, ses jours et ses heures de travail, ses pauses et ses congés.`,
      ], after: [
        `Le logiciel ne dit pas combien de temps doit durer une prestation, ni comment la faire : c’est le métier du salon. Il retient vos durées et les applique à chaque réservation. Les durées se corrigent avec le temps : quand l’employée marque une prestation comme faite, le logiciel garde l’heure, et peut vous montrer les prestations qui finissent souvent plus tard que prévu.`,
      ] },
      { heading: 'L’agenda par employée et par cabine, avec un verrou contre la double réservation', body: [
        `Deux clientes notées sur le même fauteuil à la même heure, c’est presque toujours deux personnes qui ont écrit dans deux endroits différents. Avec un seul agenda et un verrou, la deuxième demande reçoit une réponse au moment où elle est faite.`,
        `**Choisissez une demande : le dessin suit un samedi construit pour l’exemple, trois employées et une cabine, et montre où la demande de Cliente A trouve sa place, ou pourquoi le verrou la refuse et ce qu’il propose.**`,
      ], visual: 'agenda', after: [
        `Les clientes, les employées, les durées et le battement de 15 min du dessin sont inventés : chaque salon règle les siens. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une réservation prend des ressources :** une employée et, si la prestation le demande, une cabine ou un appareil, de l’heure de début jusqu’à la fin du battement.`,
        `**Le verrou est dans la base de données,** pas seulement à l’écran : deux demandes qui arrivent au même instant, l’une à la réception, l’autre par le lien en ligne, ne peuvent pas prendre le même créneau ; la seconde reçoit un refus.`,
        `**Une prestation qui demande deux ressources les prend ensemble, ou n’en prend aucune :** l’essai mariée de l’exemple bloque l’employée et la cabine en même temps.`,
        `**Quand le créneau demandé est pris,** le logiciel cherche le premier créneau libre qui respecte la durée, la compétence et la préférence de la cliente, et le propose ; une personne confirme avec la cliente.`,
        `**La vue par employée et la vue par cabine** se lisent sur le même écran, à la journée ou à la semaine ; un créneau bloqué (pause, formation, congé) se voit comme un rendez-vous.`,
        `**La demande sur l’employée la plus demandée se voit :** le logiciel compte, par employée et par demi-journée, les créneaux pris et les demandes refusées faute de place ; la gérante décide quoi en faire (ouvrir une heure de plus, proposer une autre employée, proposer un autre jour).`,
      ] },
      { heading: 'Un seul agenda pour tous les canaux : téléphone, passage, message, lien en ligne', body: [
        `Le cahier ne sait pas d’où vient un rendez-vous, et le téléphone du salon ne sait pas ce qui est dans le cahier. Dans le logiciel, chaque rendez-vous entre dans le même agenda, quel que soit le chemin qu’il a pris.`,
      ], list: [
        `**Le téléphone et le passage :** la réception saisit le rendez-vous sur l’écran du comptoir, en voyant les créneaux libres de chaque employée.`,
        `**Le message :** un rendez-vous demandé sur Instagram ou sur WhatsApp est saisi par la réception dans l’agenda, avec la mention de la source. Selon ce que chaque messagerie permet pour un compte professionnel, une demande peut aussi arriver directement dans une liste à traiter ; cela se vérifie projet par projet.`,
        `**Le lien en ligne :** une page de réservation montre les vrais créneaux libres, tirés du même agenda, et passe par le même verrou.`,
        `**Chaque rendez-vous garde sa source** (téléphone, passage, message, lien) et la personne qui l’a saisi ; la gérante voit d’où viennent ses rendez-vous, en nombres.`,
        `**Une même cliente n’existe qu’une fois :** le logiciel la retrouve par son numéro de téléphone, quel que soit le canal, et propose de fusionner deux fiches qui se ressemblent ; une personne valide.`,
      ], after: [
        `La page de réservation en ligne, l’acompte, et ce qu’il faut pour lancer une plateforme de réservation pour plusieurs salons ont leur propre page : [créer l’équivalent de Planity en Algérie en 2027](${L.planity}).`,
      ] },
      { heading: 'Rappels, annulations et liste d’attente : ne pas laisser un créneau vide', body: [
        `Un créneau annulé la veille et que personne ne reprend est une place perdue. Le logiciel prévient les clientes avant leur rendez-vous, et propose aussitôt la place libérée à celles qui l’attendaient.`,
      ], list: [
        `**Un rappel avant le rendez-vous,** au moment que vous fixez (par exemple la veille, ou quelques heures avant), avec deux réponses possibles : je viens, ou je libère ma place.`,
        `**Un message de confirmation** quand le rendez-vous est pris ou déplacé : le jour, l’heure, l’employée et la prestation.`,
        `**Une annulation libère le créneau tout de suite,** et le journal garde qui a annulé, quand, et par quel canal.`,
        `**La liste d’attente :** une cliente qui voulait un créneau déjà pris peut s’y inscrire pour un jour, une employée ou une prestation ; quand une place se libère, le logiciel propose les clientes de la liste qui correspondent, dans l’ordre d’inscription, et la réception les contacte.`,
        `**Les absences se comptent :** un rendez-vous où la cliente n’est pas venue est marqué comme tel, et sa fiche garde le nombre de ses absences ; ce que le salon en fait reste sa décision.`,
      ], after: [
        `Le choix du canal pour chaque message (notification, SMS, WhatsApp), et pourquoi un message n’arrive pas toujours : [notifications dans une application](${L.notif}).`,
      ] },
      { heading: 'La fiche cliente : une personne, son historique, ses notes, et qui peut les lire', body: [
        `« La même couleur que la dernière fois » n’a de réponse que si la dernière fois a été écrite, au bon endroit, et si la bonne personne peut la lire. La fiche cliente est cet endroit.`,
        `**Le dessin suit la fiche de Cliente A, construite pour l’exemple, montrée tour à tour à la gérante, à une employée et à la réception : chaque champ dit qui peut le lire, et le reste est masqué.**`,
      ], visual: 'fiche', after: [
        `La cliente, les nuances et les dates du dessin sont inventées ; « Nuance 1 » et « Nuance 2 » tiennent la place de ce que l’employée écrit vraiment. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Une cliente, une fiche :** son nom, son téléphone, la date de sa première visite, ses préférences (un jour, une heure, une employée) et l’historique de ses visites, rempli tout seul par les tickets.`,
        `**Des notes datées et signées :** une formule de couleur, une coupe, une remarque ; chaque note a sa date et l’employée qui l’a écrite, et une note ancienne ne s’efface pas quand une nouvelle arrive.`,
        `**Ce que la cliente a signalé** (par exemple une réaction après une prestation) se note avec ses mots et sa date, et s’affiche à l’employée avant la prestation suivante ; le logiciel ne juge rien et ne conseille rien.`,
        `**Des droits par champ :** la gérante voit tout ; une employée voit les notes de ses clientes ; la réception voit le nom, le téléphone, les rendez-vous et les forfaits, pas les notes. Le numéro de téléphone peut être masqué aux employées, si vous le décidez.`,
        `**Le consentement de la cliente** à ce que ses notes soient gardées se note avec sa date ; une cliente peut demander ce qui est gardé sur elle, et sa fiche s’exporte. Ce que la loi demande en la matière sort du cadre de cette page.`,
        `**Le journal dit qui a ouvert ou modifié quoi, et quand,** y compris pour les notes que seules la gérante et les employées peuvent lire.`,
      ] },
      { heading: 'Le comptoir : un ticket par visite, fait depuis ce qui a été fait', body: [
        `Une caisse qui ne tombe pas juste, c’est souvent une prestation faite et jamais écrite. Si le ticket se fait depuis l’agenda et depuis ce que l’employée a marqué comme fait, il ne dépend plus de la mémoire de personne.`,
        `**Cochez les lignes : le dessin construit le ticket d’une visite de Cliente A, avec deux prestations, un produit et une séance de forfait, et montre ce que chaque ligne fait au stock et au forfait.**`,
      ], visual: 'ticket', after: [
        `Le ticket, les produits et les stocks du dessin sont inventés. Le dessin ne montre aucun montant, et cette page non plus : le prix de chaque prestation est un réglage du salon. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Le ticket s’ouvre depuis le rendez-vous :** la cliente, l’employée et les prestations prévues sont déjà là ; la réception ajoute ce qui a changé (une prestation en plus, un produit acheté).`,
        `**Chaque ligne dit d’où elle vient :** une prestation et l’employée qui l’a faite, un produit vendu au comptoir, une séance prise sur un forfait.`,
        `**Un ticket a des états :** ouvert, payé, annulé ; un ticket annulé garde son motif et la personne qui l’a annulé, et il ne disparaît pas.`,
        `**Le paiement se note par sa méthode :** espèces, carte, virement, carte prépayée du salon, ou plusieurs à la fois ; le logiciel calcule ce que vos réglages lui demandent de calculer.`,
        `**Une ligne de forfait** ne se règle pas au comptoir : elle retire une séance du forfait de la cliente.`,
        `**Un produit vendu sort du stock du comptoir ;** une prestation qui consomme un produit en cabine le retire du stock de la cabine, selon la quantité que vous fixez par prestation.`,
        `**Le ticket s’imprime ou s’envoie** à la cliente par message, en arabe ou en français.`,
      ] },
      { heading: 'La clôture de la journée : des comptes, et un écart qu’on peut expliquer', body: [
        `À la fermeture, la question n’est pas seulement « combien ? », mais « qu’est-ce qui a été fait, et qu’est-ce qui a été réglé ? ». Le logiciel prépare la clôture avec des comptes, et laisse le comptage du tiroir à une personne.`,
      ], list: [
        `**Les rendez-vous du jour :** faits, absents, annulés, et ceux qui sont encore ouverts.`,
        `**Les tickets du jour :** payés, ouverts, annulés, et le nombre de tickets par méthode de paiement.`,
        `**Une prestation faite sans ticket se voit :** un rendez-vous marqué comme fait dont le ticket n’est pas payé apparaît sur la liste de clôture, avec l’employée et l’heure.`,
        `**Le comptage du tiroir** est saisi par la personne qui ferme ; le logiciel le compare à ce que les tickets attendent, et un écart se lit ticket par ticket au lieu de rester un mystère.`,
        `**La clôture est signée et datée :** qui a fermé, à quelle heure, et ce qui restait ouvert.`,
      ], after: [
        `Le détail d’une session de caisse (fond de caisse, comptage, écart, dépôt) est sur une page à part : [la caisse ne tombe jamais juste](${L.caisse}). La facturation, la fiscalité et la comptabilité du salon sortent du cadre de cette page.`,
      ] },
      { heading: 'Forfaits et cartes prépayées : des séances utilisées, et des séances restantes', body: [
        `Un forfait de dix séances suivi sur une carte en carton ou dans un carnet, c’est une dispute qui attend son jour. Dans le logiciel, un forfait est un compte : des séances achetées, des séances utilisées, des séances restantes, chacune avec sa date.`,
        `**Faites varier les séances utilisées : le dessin suit un forfait de dix séances construit pour l’exemple, coche chaque séance faite avec sa date, et dit quand le logiciel propose un renouvellement.**`,
      ], visual: 'forfait', after: [
        `Le forfait, la cliente, les dates et le point de renouvellement (2 séances restantes) sont des réglages de l’exemple. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un forfait est un modèle que vous créez :** une prestation ou une liste de prestations, un nombre de séances, une durée de validité ; une cliente en achète un, et le logiciel ouvre son compte.`,
        `**Chaque séance utilisée vient d’un ticket :** elle porte la date, la prestation et l’employée ; personne ne coche une séance à la main sans que le journal le garde.`,
        `**Le compte se voit partout :** sur la fiche de la cliente, au comptoir, sur le téléphone de l’employée et, si vous le voulez, dans le message de confirmation (« il vous reste 2 séances »).`,
        `**Le renouvellement se propose** quand il reste le nombre de séances que vous fixez ; la réception le voit, et en parle à la cliente.`,
        `**La fin de validité se voit avant d’arriver :** la liste des forfaits dont la date approche, avec leurs séances restantes ; ce que le salon décide pour une séance non utilisée reste sa règle.`,
        `**Une carte prépayée** se tient de la même façon : un nombre de prestations ou de séances, utilisées et restantes, et la trace de chaque utilisation.`,
      ] },
      { heading: 'Les forfaits mariée et les événements : un petit projet, avec un essai et un planning du jour', body: [
        `Un forfait mariée réservé en mars pour juin n’est pas un rendez-vous : c’est un petit projet, avec un essai, une liste d’invitées, une équipe et une matinée entière à tenir. Le logiciel le traite comme tel dès la réservation.`,
        `**Le dessin suit un forfait mariée construit pour l’exemple : les étapes créées dès la réservation, puis le jour J, employée par employée et cabine par cabine.**`,
      ], visual: 'mariee', after: [
        `La cliente, les invitées, les dates, les heures et les délais (essai à J − 28, liste des invitées à J − 14) sont des réglages de l’exemple : chaque salon fixe les siens. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un forfait mariée est un modèle :** les prestations comprises, l’essai, le nombre d’invitées possible, l’équipe, et les délais que vous fixez.`,
        `**À la réservation, le logiciel crée les étapes :** l’essai, à une date proposée selon votre délai, la date limite de la liste des invitées, les rappels et les créneaux du jour J.`,
        `**Le jour J est un planning :** chaque employée, chaque cabine et chaque invitée a son créneau ; ces créneaux sont bloqués dans l’agenda, et aucune réservation ordinaire ne peut les prendre.`,
        `**La saison se voit d’avance :** le logiciel compte les forfaits mariée par samedi sur les mois qui viennent, et la gérante voit les samedis déjà chargés avant d’en accepter un autre.`,
        `**Les notes de l’essai** vont sur la fiche de la mariée, pour que le jour J se fasse comme l’essai.`,
        `**L’acompte et le solde se suivent par leurs états** (dû, reçu, en retard), sans que cette page donne un montant ; ce qui se passe si la date change relève de l’accord entre le salon et sa cliente.`,
      ] },
      { heading: 'Les produits : le stock du comptoir, celui des cabines, et l’alerte avant la rupture', body: [
        `Un produit dont on parle au fauteuil et qui manque au comptoir, c’est souvent un produit sorti en cabine sans être noté. Le logiciel tient deux stocks, et les mouvements entre eux.`,
      ], list: [
        `**Le stock du comptoir** (ce qui se vend) et **le stock des cabines** (ce qui sert pendant les prestations) se comptent à part, article par article.`,
        `**Une vente** sort l’article du comptoir par le ticket ; **un usage** sort l’article de la cabine, par la prestation faite ou par une saisie de l’employée.`,
        `**Un passage du comptoir à la cabine** se note comme un mouvement, avec la personne et la date.`,
        `**Un seuil par article,** que vous fixez, prévient avant la rupture ; la liste des articles à commander se prépare par fournisseur.`,
        `**Un inventaire** se fait sur un téléphone, étagère par étagère, et les écarts se voient.`,
        `**Un article a sa date limite si vous la saisissez,** et la liste des articles dont la date approche se voit chaque semaine.`,
      ], after: [
        `Les outils de stock tenus par articles, emplacements et inventaires sont recensés sur une liste sourcée, sans classement : [logiciels de gestion de stock en Algérie](${L.listStock}).`,
      ] },
      { heading: 'Le côté de l’employée : sa journée sur son téléphone, et ses prestations comptées', body: [
        `L’employée n’a pas le temps d’aller lire le cahier entre deux clientes. Son téléphone lui montre ce dont elle a besoin, et rien de plus.`,
      ], list: [
        `**Ma journée :** mes rendez-vous, dans l’ordre, avec la prestation, la durée et la cabine.`,
        `**Ma prochaine cliente :** son prénom, ses préférences et ses notes (la formule de la dernière couleur, ce qu’elle a signalé), selon les droits que vous avez fixés.`,
        `**Fait :** l’employée marque une prestation comme faite, ajoute une note, signale un produit utilisé ; le comptoir le voit tout de suite.`,
        `**Mes demandes :** un congé, un échange de créneau avec une collègue, que la gérante accepte ou refuse.`,
        `**Sans réseau,** ce qu’elle saisit est gardé sur le téléphone avec l’heure, et part dès que le réseau revient.`,
        `**Les prestations faites se comptent** par employée, par jour et par type de prestation ; la gérante voit qui a fait quoi. Ces comptes ne sont pas une paie : la paie, et tout ce qui en dépend, sort du cadre de cette page.`,
      ], after: [
        `Le détail technique du fonctionnement sans réseau : [application hors ligne et synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Plusieurs salons, rôles, journal, et ce que voit la gérante chaque matin', body: [
        `La gérante, la réception et les employées ne voient pas les mêmes choses, et le propriétaire de plusieurs salons veut voir chacun d’eux, et tous ensemble. Qui voit quoi, et qui modifie quoi, se décide, s’écrit et se trace.`,
      ], list: [
        `**Plusieurs salons, une seule base :** chaque salon a son agenda, ses employées, ses cabines et son stock ; une cliente est la même dans tous les salons, et son historique la suit.`,
        `**Des rôles :** le propriétaire voit tous les salons ; la gérante voit le sien ; la réception tient l’agenda et le comptoir ; l’employée voit sa journée et ses clientes.`,
        `**Un journal :** qui a déplacé un rendez-vous, annulé un ticket, modifié un forfait, changé une note ou un stock, avec la valeur d’avant et l’heure.`,
        `**Un compte par personne,** jamais un mot de passe partagé au comptoir, et un compte qui se ferme le jour où la personne part.`,
        `**Le tableau de la gérante, en nombres :** les créneaux pris sur les créneaux ouverts de la semaine, par employée ; les absences ; les clientes pas revenues depuis le délai que vous fixez ; les forfaits qui se terminent ; les produits sous leur seuil ; les tickets encore ouverts.`,
        `**Chaque chiffre a une définition écrite,** et l’écran dit à quelle heure il a été calculé.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}) et [un tableau de bord en temps réel pour le gérant](${L.tableau}).`,
      ] },
      { heading: 'Les clientes qu’on ne revoit plus, et la fidélité', body: [
        `Une cliente qui venait chaque mois et ne vient plus depuis trois mois ne se voit pas dans un cahier. Dans le logiciel, elle apparaît sur une liste.`,
      ], list: [
        `**La liste des clientes à revoir :** celles dont la dernière visite dépasse le délai que vous fixez, avec leur prestation habituelle et leur employée.`,
        `**Un message préparé,** que la réception relit et envoie, ou non ; le logiciel n’envoie rien de lui-même sans que vous l’ayez décidé.`,
        `**Une cliente peut refuser les messages,** et ce refus est gardé sur sa fiche.`,
        `**Un programme de fidélité,** si vous en voulez un, se tient en visites ou en points, avec ses règles écrites.`,
      ], after: [
        `Le détail d’un programme de fidélité, comment il se relie à la caisse et comment relancer sans lasser : [programme de fidélité](${L.fidelite}). Les outils de gestion de la relation client sont recensés sur une liste sourcée, sans classement : [logiciels CRM en Algérie](${L.listCrm}).`,
      ] },
      { heading: 'Reprendre le carnet, le téléphone et la liste des clientes', body: [
        `Aucun salon ne part de zéro : les clientes sont dans le téléphone et dans un cahier, les forfaits sur des cartes en carton, les rendez-vous à venir dans un agenda papier. Les reprendre proprement est une bonne partie du projet.`,
      ], preOrdered: [
        `**Inventorier les sources :** le carnet des rendez-vous, les contacts du téléphone du salon, un tableur s’il existe, les cartes de forfait.`,
        `**Saisir d’abord le catalogue et les employées,** avec vos durées, les compétences de chacune et vos horaires.`,
        `**Reprendre les clientes,** avec leur téléphone ; le logiciel propose de fusionner les doublons, une personne valide.`,
        `**Reprendre les forfaits en cours,** séance par séance, si possible avec la cliente qui confirme son compte à sa visite suivante.`,
        `**Reprendre les rendez-vous à venir,** puis choisir une date de bascule : à partir de ce jour, tout rendez-vous passe par le logiciel.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'La réservation en ligne et l’acompte, en bref', body: [
        `Une page de réservation en ligne est utile si elle lit le même agenda que la réception et passe par le même verrou : la cliente voit les vrais créneaux, choisit sa prestation et son employée, et reçoit sa confirmation. Pour certaines prestations longues ou pour un forfait mariée, le salon peut demander un acompte, suivi par ses états (demandé, reçu, rendu) ; cette page ne donne aucun montant.`,
        `Tout cela, et ce qu’il faut pour lancer une plateforme de réservation pour de nombreux salons, avec l’acompte contre les absences et la saison des mariées, est développé dans une autre page : [créer l’équivalent de Planity en Algérie en 2027](${L.planity}). Ici, le sujet reste l’outil sur lequel un salon fait sa journée.`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : préparer une réponse, proposer un créneau', body: [
        `L’IA a une place modeste dans un logiciel de salon : faire gagner du temps à la réception, à partir des vraies données du salon, et toujours avec une personne qui confirme.`,
      ], list: [
        `**Préparer une réponse à un message :** une cliente écrit « vous avez une place samedi pour une couleur ? » ; un brouillon propose les créneaux libres tirés de l’agenda réel, avec la bonne durée ; la réception le relit, et l’envoie.`,
        `**Proposer un créneau quand une cliente annule :** le logiciel range les clientes de la liste d’attente qui correspondent et propose un ordre ; la réception choisit.`,
        `**Répondre à une question depuis les données :** « quels forfaits se terminent ce mois-ci ? » ; la réponse cite les fiches dont elle vient.`,
        `**Toujours vérifiée par une personne :** l’IA ne prend aucun rendez-vous, n’annule rien, ne modifie aucune note et n’envoie aucun message d’elle-même.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les fiches de vos clientes ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). Les autres usages de l’IA dans une application, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Un salon ne ferme pas pour changer d’outil. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos prestations, vos durées, vos employées et vos cabines d’abord,** listées avec la gérante.`,
        `**Une première version :** le catalogue, l’agenda par employée et par cabine avec son verrou, la fiche cliente et le ticket au comptoir. Elle se montre sur une vraie semaine du salon, recopiée depuis le cahier.`,
        `**Ensuite :** les rappels, la liste d’attente, les forfaits et le stock des produits.`,
        `**Puis :** l’application des employées, la clôture par des comptes, les forfaits mariée et le tableau de la gérante.`,
        `**Plus tard :** la réservation en ligne, plusieurs salons, la fidélité et l’IA.`,
      ], after: [
        `**Le cahier s’arrête à une date.** À partir de ce jour, tout rendez-vous passe par le logiciel. Sans cette règle, deux agendas vivent côte à côte, et deux clientes finissent par arriver à la même heure pour le même fauteuil.`,
      ] },
      { heading: 'Les meilleurs logiciels de salon de beauté, et les meilleures entreprises pour le développer : comment comparer', body: [
        `Quel est le meilleur logiciel de salon de beauté, d’institut ou de salon de coiffure, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de la taille du salon, de vos prestations et de votre façon de travailler.`,
        `Le choix se fait d’abord entre deux voies. **Un produit prêt à l’emploi suffit** si vos prestations, vos durées et vos cabines s’y saisissent, s’il gère l’arabe et le français, si le verrou tient entre la réception et la réservation en ligne, et si vous pouvez récupérer vos clientes et vos forfaits le jour où vous changez. **Un logiciel construit pour vous a du sens** quand vos règles sont les vôtres (forfaits, forfaits mariée, droits sur les notes), quand vous avez plusieurs salons, ou quand vous voulez une application et une page de réservation à votre nom. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Sites de réservation en ligne en Algérie](${L.listResa})`,
        `[Logiciels de gestion de stock en Algérie](${L.listStock})`,
        `[Logiciels CRM en Algérie](${L.listCrm})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de salon de beauté : elles servent à situer les outils voisins (la réservation en ligne, le stock, la relation client) et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Vos prestations se saisissent-elles** avec leurs vraies durées, leurs variantes et les ressources qu’elles demandent ? Créez-en une devant vous.`,
        `**Le verrou tient-il** quand deux demandes arrivent au même instant, l’une au comptoir, l’autre en ligne ?`,
        `**Une prestation qui demande une employée et une cabine** les prend-elle ensemble ?`,
        `**Les rendez-vous de tous les canaux** arrivent-ils dans le même agenda, avec leur source ?`,
        `**La fiche cliente a-t-elle des droits par champ,** et une note garde-t-elle sa date et son auteur ?`,
        `**Le ticket se fait-il depuis le rendez-vous,** et une prestation faite sans ticket se voit-elle à la clôture ?`,
        `**Les forfaits se comptent-ils en séances,** chacune reliée à un ticket ?`,
        `**Le stock du comptoir et celui des cabines** sont-ils tenus à part ?`,
        `**L’employée a-t-elle sa journée sur son téléphone,** même sans réseau ?`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre salon de beauté', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un salon de beauté, un institut, un salon de coiffure ou un barbier, Symloop part de vos prestations, de vos durées et de votre façon de travailler : le catalogue, l’agenda par employée et par cabine avec son verrou, tous les canaux dans un seul agenda, les rappels et la liste d’attente, la fiche cliente par rôle, le ticket et la clôture, les forfaits, les forfaits mariée, les produits, le téléphone des employées et le tableau de la gérante. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit l’écran de la réception, l’application des employées, la page de réservation et l’aide de l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de salon de beauté Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre salon. Les écrans, les rôles, les règles, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure pour votre salon, une application mobile pour vos employées et vos clientes, ou une plateforme web pour plusieurs salons. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [créer l’équivalent de Planity en Algérie en 2027](${L.planity}), [logiciel de kiné](${L.kine}), [logiciel de pressing](${L.pressing}), [programme de fidélité](${L.fidelite}), [sessions de caisse](${L.caisse}).`,
        `Pour en parler, trois lignes suffisent : le type de salon et le nombre d’employées et de cabines, la façon dont les rendez-vous, les forfaits et la caisse sont suivis aujourd’hui, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de salon de beauté ?', a: `C’est un outil qui tient la journée d’un salon de beauté, d’un institut, d’un salon de coiffure ou d’un barbier : le catalogue des prestations avec leurs vraies durées et les ressources qu’elles demandent, l’agenda par employée et par cabine avec un verrou contre la double réservation, tous les canaux dans un seul agenda, les rappels et la liste d’attente, la fiche cliente lue selon le rôle, le ticket de chaque visite, la clôture par des comptes, les forfaits et les cartes prépayées, les forfaits mariée, le stock du comptoir et des cabines, et le tableau de la gérante. On le cherche aussi sous les noms de logiciel institut de beauté, logiciel gestion salon de beauté, logiciel salon de coiffure, logiciel de caisse salon de beauté, application salon de beauté ou logiciel esthéticienne.` },
        { q: 'Quelle différence entre un logiciel de salon de beauté et une plateforme de réservation ?', a: `Le logiciel de salon est l’outil sur lequel un salon fait sa journée : l’agenda, la fiche cliente, le comptoir, les forfaits, les produits. Une plateforme de réservation est un site ou une application où des clientes trouvent et réservent des salons ; elle a besoin d’un agenda par salon pour montrer de vrais créneaux. Les deux se relient par le même agenda et le même verrou. La plateforme est développée ici : [créer l’équivalent de Planity en Algérie en 2027](${L.planity}).` },
        { q: 'Comment éviter deux clientes au même fauteuil à la même heure ?', a: `Avec un seul agenda pour tous les canaux, et un verrou dans la base de données : une réservation prend une employée et, si la prestation le demande, une cabine ou un appareil, du début jusqu’à la fin du battement ; une deuxième demande sur le même créneau, même au même instant, reçoit un refus, et le logiciel propose le premier créneau libre qui convient. Dans l’exemple de la page, une couleur de 2 h 30 demandée à 10:00 avec Employée 1 est refusée, et le logiciel propose 12:45 avec la même employée.` },
        { q: 'Comment gérer des prestations de durées très différentes ?', a: `En saisissant chaque prestation avec la durée que le salon constate, ses variantes (par exemple selon la longueur des cheveux), la compétence et la place qu’elle demande, et un battement après. L’agenda réserve alors la vraie durée, et non une case d’une heure. Quand l’employée marque une prestation comme faite, le logiciel garde l’heure, et peut montrer les prestations qui finissent souvent plus tard que prévu.` },
        { q: 'Comment les rendez-vous pris par message sur Instagram ou WhatsApp arrivent-ils dans l’agenda ?', a: `La réception saisit le rendez-vous dans l’agenda en notant la source « message » ; la cliente est retrouvée par son numéro de téléphone. Selon ce que chaque messagerie permet pour un compte professionnel, une demande peut aussi arriver directement dans une liste à traiter ; cela se vérifie projet par projet. Une IA peut préparer un brouillon de réponse avec les créneaux libres de l’agenda réel, qu’une personne relit et envoie.` },
        { q: 'Que garde la fiche cliente, et qui peut la lire ?', a: `Le nom, le téléphone, les préférences, l’historique des visites rempli par les tickets, les forfaits, et des notes datées et signées (une formule de couleur, ce que la cliente a signalé). Les droits sont fixés par champ : par exemple, la réception ne lit pas les notes, et le téléphone peut être masqué aux employées. Le consentement de la cliente se note avec sa date, elle peut demander ce qui est gardé sur elle, et sa fiche s’exporte ; le côté juridique sort du cadre de cette page.` },
        { q: 'Comment fonctionne la caisse d’un salon de beauté dans ce logiciel ?', a: `Le ticket s’ouvre depuis le rendez-vous, avec les prestations faites et l’employée de chacune ; la réception ajoute un produit ou une prestation, et une séance de forfait se retire du forfait au lieu de se régler. Le ticket a des états (ouvert, payé, annulé) et une ou plusieurs méthodes de paiement. À la clôture, les comptes du jour montrent les tickets ouverts et les prestations faites sans ticket, et le comptage du tiroir se compare à ce que les tickets attendent. Cette page ne donne aucun montant.` },
        { q: 'Comment suivre un forfait de dix séances ?', a: `Comme un compte : des séances achetées, utilisées et restantes, chaque séance utilisée venant d’un ticket avec sa date, sa prestation et son employée. Le compte se voit sur la fiche, au comptoir et sur le téléphone de l’employée ; le logiciel propose un renouvellement quand il reste le nombre de séances que vous fixez (2 dans l’exemple de la page), et montre les forfaits dont la date de validité approche.` },
        { q: 'Comment gérer un forfait mariée ?', a: `Comme un petit projet : à la réservation, le logiciel crée l’essai à une date proposée selon votre délai, la date limite de la liste des invitées, les rappels et les créneaux du jour J, employée par employée et cabine par cabine ; ces créneaux sont bloqués dans l’agenda. Les notes de l’essai vont sur la fiche de la mariée. Dans l’exemple de la page, un forfait réservé le 10/03/2027 pour le 12/06/2027 a son essai le 15/05/2027 et la liste des invitées le 29/05/2027.` },
        { q: 'Comment suivre les produits vendus et ceux utilisés en cabine ?', a: `Avec deux stocks tenus à part : le comptoir, d’où une vente sort par le ticket, et les cabines, d’où un usage sort par la prestation faite ou par une saisie de l’employée. Un passage du comptoir à la cabine est un mouvement noté. Un seuil par article prévient avant la rupture, et l’inventaire se fait sur un téléphone. Les outils de stock sont recensés ici, sans classement : [logiciels de gestion de stock en Algérie](${L.listStock}).` },
        { q: 'À quoi sert l’IA dans un logiciel de salon de beauté ?', a: `À préparer un brouillon de réponse à un message qui demande une place, avec les créneaux libres de l’agenda réel ; à proposer un ordre parmi les clientes de la liste d’attente quand une place se libère ; à répondre à une question depuis les données en citant les fiches. L’IA ne prend aucun rendez-vous, n’annule rien et n’envoie aucun message d’elle-même : une personne confirme. Un modèle de langage privé peut être déployé sur les serveurs de votre entreprise ou en Europe.` },
        { q: 'Qui peut développer un logiciel de salon de beauté en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre salon se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de salons, la réservation en ligne, l’application des employées, les forfaits mariée, le stock et l’IA ; il diminue quand la première version se limite au catalogue, à l’agenda avec son verrou, à la fiche cliente et au ticket. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Chaque rendez-vous devrait avoir sa vraie durée, son employée et sa cabine, connues de tous.' },
      { after: 7, text: 'Un ticket fait depuis ce qui a été fait ne dépend de la mémoire de personne.' },
    ],
    cta: { eyebrow: 'Votre logiciel de salon de beauté', title: 'Parlons de vos prestations, de votre agenda et de votre comptoir', body: 'Envoyez trois lignes : le type de salon et le nombre d’employées et de cabines, la façon dont les rendez-vous, les forfaits et la caisse sont suivis aujourd’hui, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: L.planity, kind: 'Réservation', name: 'Créer l’équivalent de Planity en Algérie en 2027' },
      { href: L.kine, kind: 'Santé', name: 'Logiciel de kiné : séances prescrites, bilan, agenda' },
      { href: L.pressing, kind: 'Services', name: 'Logiciel de pressing : tickets, suivi des articles, retrait' },
      { href: L.fidelite, kind: 'Fidélité', name: 'Programme de fidélité : points, caisse, relance' },
      { href: L.caisse, kind: 'Caisse', name: 'Sessions de caisse : fond de caisse, comptage, écart' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Beauty salon software · Service catalogue with real durations, agenda by employee and by room with a lock and buffers, every channel in one agenda, reminders and waiting list, client file read by role, a ticket per visit, closing by counts, packages and prepaid cards, bridal packages, counter and room stock, the manager’s dashboard · Algeria · 2027', title: 'Beauty salon software in Algeria (2027): agenda by employee, till, client files and packages, and how it is built',
    dek: 'Beauty salon software in Algeria (in French, “logiciel salon de beauté”): what software for a beauty salon, a beauty institute or a hair salon does when two clients are booked on the same chair at the same time, one by message and one by phone, when a two-and-a-half-hour colour is written into a one-hour box, when nobody wrote down the formula for “the same colour as last time”, when a bride’s trial was never scheduled, when nobody knows how many sessions are left on a package, and when the till at closing does not match the notebook. The service catalogue with real durations; the agenda by employee and by room, with a lock and buffers; every channel in one agenda; reminders and the waiting list; the client file, read by role; the ticket of each visit; the day’s closing by counts; packages and prepaid cards; bridal packages; counter and room products; the employee’s phone; several salons, roles and the log; the manager’s dashboard; taking over the notebook; AI in its place; and how the software is built.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Beauty salon software', 'Beauty institute software', 'Hair salon software', 'Salon booking agenda', 'Salon point of sale', 'Client file', 'Session package', 'Logiciel salon de beauté', 'Logiciel institut de beauté', 'Logiciel salon de coiffure'],
    intro: [
      `**Beauty salon software is a tool that runs the day of a beauty salon, a beauty institute, a hair salon or a barber shop, from the first appointment in the morning to the closing in the evening.** It knows the real duration of each service and what it needs; it keeps the agenda of each employee and each room, and refuses to let the same slot be taken twice; it puts in one place the appointments that came by phone, by message, as walk-ins or through a link; it keeps each client’s file, read according to each person’s role; it makes the ticket of each visit from what was done; it counts the sessions on packages; it follows the products at the counter and in the rooms; and it shows the manager, in counts, how the week is going.`,
      `This page is for the manager or owner of a beauty salon, a beauty institute, a hair salon or a barber shop in Algeria: a few chairs or a few treatment rooms, several employees who each have their own clients, appointments taken by phone and in Instagram and WhatsApp messages, services of very different lengths, products sold at the counter, and bridal packages in season. You may have searched for “beauty salon software”, “hair salon software”, “salon booking software”, or in French “logiciel salon de beauté”, “logiciel institut de beauté”, “logiciel gestion salon de beauté”, “logiciel salon de coiffure”, “logiciel de caisse salon de beauté”, “application salon de beauté” or “logiciel esthéticienne”. It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** It gives no hair, beauty, skin-care or health advice: the services, their durations, the products and the notes are those the salon enters, and the software only holds them. It does not say what a law, a hygiene rule or an authority requires of a salon; software makes no salon compliant. Invoicing, tax, accounting, payroll and staff contracts are not covered here. On personal data, it only says that the client file is limited by role and that a client can ask what is kept about her; the legal side is outside its scope. It gives no price and no amount; every number in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Eight salon scenes, constructed for the example', body: [
        `Here is a salon constructed for the example: three chairs, one treatment room, three employees, a front desk run by the manager when she is not at a chair herself. Appointments are written in a notebook, the salon’s phone receives calls and messages, the money goes into a drawer. Everything is invented; these are constructed examples, the clients are called Client A or Client B, the employees Employee 1, Employee 2 and Employee 3. A salon manager will still recognise more than one Saturday here.`,
      ], list: [
        `**Two clients, one chair.** On Friday evening, Client B books by message for Saturday at 10:00 with Employee 1. On Saturday morning, Client C calls, and the front desk writes her in the notebook at the same time, with the same employee. Both arrive at 10:00.`,
        `**A colour in a one-hour box.** A colour that takes two and a half hours is written into a one-hour box. At noon, the employee still has two clients waiting, and the whole afternoon slips.`,
        `**“The same colour as last time.”** Client D asks for it as she sits down. The formula is written nowhere; the employee who did it is on leave.`,
        `**The forgotten trial.** A bridal package is booked in March for June. Nobody scheduled the trial; someone thinks of it ten days before, and there is no free Saturday left.`,
        `**The Saturdays of the most requested employee.** All her clients want Saturday morning. Her Tuesdays are empty, her Saturdays overflow, and the clients she cannot take leave without being offered another employee.`,
        `**The ten-session package.** Client E says she has four sessions left; the notebook counts two, and the cardboard card stayed at her home.`,
        `**The missing product.** At the chair, the employee mentions a product to the client. At the counter, there is none left: the last one was used in the treatment room the day before, and nobody wrote it down.`,
        `**The till at closing.** At closing time, the drawer does not match the notebook. Nobody can say which service was not written down, or by whom.`,
      ], after: [
        `None of these scenes comes from a lack of skill. They come from the salon existing in several pieces (a notebook, a phone full of messages, memories, a drawer), and from no list being the reference: neither the list of appointments, nor that of sessions, nor that of products. Beauty salon software built around the service, the employee, the room and the client changes these eight scenes. What follows says how.`,
      ] },
      { heading: 'What beauty salon software holds, on one page', body: [
        `Beauty salon software is a tool shared by the manager, the front desk, the employees and, if you want, the clients who book online. Here is what it holds.`,
      ], list: [
        `**The service catalogue,** with each service’s real duration, its variants, and what it needs: an employee who can do it, a chair, a room, a machine.`,
        `**The agenda by employee and by room,** with a lock against double booking and a buffer after each service.`,
        `**Every channel in one agenda:** phone, walk-in, message, online link, each appointment with its source.`,
        `**Reminders, cancellations and the waiting list.**`,
        `**The client file:** one person, her history, her preferences and her notes, read according to each person’s role.`,
        `**The counter:** a ticket per visit, made from the services done and the products sold, followed by its states and payment methods.`,
        `**The day’s closing,** by counts.`,
        `**Packages and prepaid cards,** counted in sessions used and left, and bridal packages.`,
        `**Products:** the counter stock and the room stock, use and sale, the alert before running out.`,
        `**The employee’s phone, roles, the log and the manager’s dashboard.**`,
      ], after: [
        `**How it is built:** a web screen for the front desk and the manager, on the counter’s computer or tablet; a phone app for the employees; if you want, an online booking page for clients; a single database, one account per person, roles and a log of every change; your services, your durations and your rules as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Ready-made software is fine if it follows the way you work without detours. Software made for your salon is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'The service catalogue: real durations, and what each service needs', body: [
        `An accurate agenda starts from an accurate catalogue. The software comes with no ready-made services: it gives you the place to enter yours, with the durations you see in the salon.`,
      ], list: [
        `**A service** has a name you choose, a category (hair, colour, care, make-up, waxing, beard, nails, depending on your salon) and a duration in minutes.`,
        `**Variants** when the duration changes: for example by hair length, or whether the client is coming for the first time; each variant has its own duration.`,
        `**What it needs:** a skill (the employee must be able to do it), a place (a chair, a basin, a room) and, if needed, a machine the salon has only one of.`,
        `**A buffer after it,** set per service: the time to tidy up, clean, and prepare for the next client.`,
        `**Free time during the service, if you set it:** when a service includes a waiting time, the employee can take a short service meanwhile; the software only offers this if you decided so, service by service.`,
        `**Employees and their skills:** each employee has the list of services she does, her working days and hours, her breaks and her leave.`,
      ], after: [
        `The software does not say how long a service should take, or how to do it: that is the salon’s trade. It keeps your durations and applies them to each booking. Durations get corrected over time: when the employee marks a service as done, the software keeps the time, and can show you the services that often finish later than planned.`,
      ] },
      { heading: 'The agenda by employee and by room, with a lock against double booking', body: [
        `Two clients booked on the same chair at the same time almost always means two people who wrote in two different places. With one agenda and a lock, the second request gets an answer at the moment it is made.`,
        `**Choose a request: the drawing follows a Saturday constructed for the example, three employees and one room, and shows where Client A’s request fits, or why the lock refuses it and what it offers instead.**`,
      ], visual: 'agenda', after: [
        `The clients, employees, durations and the 15-minute buffer in the drawing are invented: each salon sets its own. Here is how this part is built.`,
      ], ordered: [
        `**A booking takes resources:** an employee and, if the service needs it, a room or a machine, from the start time until the end of the buffer.`,
        `**The lock is in the database,** not just on the screen: two requests arriving at the same instant, one at the front desk and one through the online link, cannot take the same slot; the second is refused.`,
        `**A service that needs two resources takes both together, or neither:** the bridal trial in the example holds the employee and the room at the same time.`,
        `**When the slot asked for is taken,** the software looks for the first free slot that respects the duration, the skill and the client’s preference, and offers it; a person confirms with the client.`,
        `**The employee view and the room view** are read on the same screen, by day or by week; a blocked slot (break, training, leave) shows like an appointment.`,
        `**Demand on the most requested employee becomes visible:** the software counts, per employee and per half-day, the slots taken and the requests refused for lack of room; the manager decides what to do about it (open one more hour, offer another employee, offer another day).`,
      ] },
      { heading: 'One agenda for every channel: phone, walk-in, message, online link', body: [
        `The notebook does not know where an appointment came from, and the salon’s phone does not know what is in the notebook. In the software, every appointment goes into the same agenda, whatever path it took.`,
      ], list: [
        `**Phone and walk-in:** the front desk enters the appointment on the counter screen, seeing each employee’s free slots.`,
        `**Message:** an appointment asked for on Instagram or WhatsApp is entered by the front desk in the agenda, with its source noted. Depending on what each messaging service allows for a business account, a request can also arrive directly in a list to handle; this is checked project by project.`,
        `**Online link:** a booking page shows the real free slots, taken from the same agenda, and goes through the same lock.`,
        `**Each appointment keeps its source** (phone, walk-in, message, link) and the person who entered it; the manager sees, in counts, where her appointments come from.`,
        `**The same client exists only once:** the software finds her by her phone number, whatever the channel, and offers to merge two files that look alike; a person confirms.`,
      ], after: [
        `The online booking page, the deposit, and what it takes to launch a booking platform for many salons have their own page: [building the Planity of Algeria in 2027](${L.planity}).`,
      ] },
      { heading: 'Reminders, cancellations and the waiting list: not leaving a slot empty', body: [
        `A slot cancelled the day before that nobody takes again is a lost place. The software reminds clients before their appointment, and immediately offers the freed slot to those who were waiting for it.`,
      ], list: [
        `**A reminder before the appointment,** at the time you set (for example the day before, or a few hours before), with two possible answers: I am coming, or I free my place.`,
        `**A confirmation message** when the appointment is made or moved: the day, the time, the employee and the service.`,
        `**A cancellation frees the slot at once,** and the log keeps who cancelled, when, and through which channel.`,
        `**The waiting list:** a client who wanted a slot already taken can join it for a day, an employee or a service; when a place frees up, the software proposes the matching clients on the list, in order of sign-up, and the front desk contacts them.`,
        `**No-shows are counted:** an appointment the client did not come to is marked as such, and her file keeps the number of her no-shows; what the salon does about it remains its decision.`,
      ], after: [
        `The choice of channel for each message (notification, SMS, WhatsApp), and why a message does not always arrive: [notifications in an app](${L.notif}).`,
      ] },
      { heading: 'The client file: one person, her history, her notes, and who can read them', body: [
        `“The same colour as last time” only has an answer if last time was written down, in the right place, and if the right person can read it. The client file is that place.`,
        `**The drawing follows the file of Client A, constructed for the example, shown in turn to the manager, to an employee and to the reception: each field says who can read it, and the rest is hidden.**`,
      ], visual: 'fiche', after: [
        `The client, the shades and the dates in the drawing are invented; “Shade 1” and “Shade 2” stand for what the employee really writes. Here is how this part is built.`,
      ], ordered: [
        `**One client, one file:** her name, her phone number, the date of her first visit, her preferences (a day, a time, an employee) and the history of her visits, filled in by the tickets.`,
        `**Dated and signed notes:** a colour formula, a cut, a remark; each note has its date and the employee who wrote it, and an old note is not erased when a new one arrives.`,
        `**What the client reported** (for example a reaction after a service) is noted in her words with its date, and shown to the employee before the next service; the software judges nothing and advises nothing.`,
        `**Rights per field:** the manager sees everything; an employee sees her clients’ notes; the reception sees the name, the phone number, the appointments and the packages, not the notes. The phone number can be hidden from employees, if you decide so.`,
        `**The client’s consent** to her notes being kept is recorded with its date; a client can ask what is kept about her, and her file can be exported. What the law requires on this is outside the scope of this page.`,
        `**The log says who opened or changed what, and when,** including for the notes that only the manager and the employees can read.`,
      ] },
      { heading: 'The counter: one ticket per visit, made from what was done', body: [
        `A till that does not balance is often a service done and never written down. If the ticket is made from the agenda and from what the employee marked as done, it no longer depends on anyone’s memory.`,
        `**Tick the lines: the drawing builds the ticket of one visit by Client A, with two services, one product and one package session, and shows what each line does to the stock and to the package.**`,
      ], visual: 'ticket', after: [
        `The ticket, the products and the stock in the drawing are invented. The drawing shows no amount, and neither does this page: the price of each service is a setting of the salon. Here is how this part is built.`,
      ], ordered: [
        `**The ticket opens from the appointment:** the client, the employee and the planned services are already there; the front desk adds what changed (an extra service, a product bought).`,
        `**Each line says where it comes from:** a service and the employee who did it, a product sold at the counter, a session taken from a package.`,
        `**A ticket has states:** open, paid, cancelled; a cancelled ticket keeps its reason and the person who cancelled it, and it does not disappear.`,
        `**Payment is recorded by its method:** cash, card, transfer, the salon’s prepaid card, or several at once; the software calculates what your settings tell it to calculate.`,
        `**A package line** is not settled at the counter: it takes one session off the client’s package.`,
        `**A product sold leaves the counter stock;** a service that uses a product in the room takes it off the room stock, by the quantity you set per service.`,
        `**The ticket is printed or sent** to the client by message, in Arabic or in French.`,
      ] },
      { heading: 'The day’s closing: counts, and a difference you can explain', body: [
        `At closing time, the question is not only “how much?”, but “what was done, and what was settled?”. The software prepares the closing with counts, and leaves the counting of the drawer to a person.`,
      ], list: [
        `**The day’s appointments:** done, no-show, cancelled, and those still open.`,
        `**The day’s tickets:** paid, open, cancelled, and the number of tickets per payment method.`,
        `**A service done without a ticket shows up:** an appointment marked as done whose ticket is not paid appears on the closing list, with the employee and the time.`,
        `**The drawer count** is entered by the person who closes; the software compares it with what the tickets expect, and a difference is read ticket by ticket instead of remaining a mystery.`,
        `**The closing is signed and dated:** who closed, at what time, and what was still open.`,
      ], after: [
        `The detail of a till session (float, count, difference, deposit) is on a separate page: [the till never balances](${L.caisse}). The salon’s invoicing, tax and accounting are outside the scope of this page.`,
      ] },
      { heading: 'Packages and prepaid cards: sessions used, and sessions left', body: [
        `A ten-session package followed on a cardboard card or in a notebook is a dispute waiting for its day. In the software, a package is a count: sessions bought, sessions used, sessions left, each with its date.`,
        `**Change the sessions used: the drawing follows a ten-session package constructed for the example, ticks each session done with its date, and says when the software proposes a renewal.**`,
      ], visual: 'forfait', after: [
        `The package, the client, the dates and the renewal point (2 sessions left) are settings for the example. Here is how this part is built.`,
      ], ordered: [
        `**A package is a template you create:** a service or a list of services, a number of sessions, a validity period; a client buys one, and the software opens her count.`,
        `**Each session used comes from a ticket:** it carries the date, the service and the employee; nobody ticks a session by hand without the log keeping it.`,
        `**The count is visible everywhere:** on the client’s file, at the counter, on the employee’s phone and, if you want, in the confirmation message (“you have 2 sessions left”).`,
        `**A renewal is proposed** when the number of sessions you set is left; the front desk sees it and raises it with the client.`,
        `**The end of validity shows before it comes:** the list of packages whose date is near, with their sessions left; what the salon decides for an unused session remains its rule.`,
        `**A prepaid card** is kept the same way: a number of services or sessions, used and left, and the trace of each use.`,
      ] },
      { heading: 'Bridal packages and events: a small project, with a trial and a schedule for the day', body: [
        `A bridal package booked in March for June is not an appointment: it is a small project, with a trial, a guest list, a team and a whole morning to run. The software treats it as such from the booking.`,
        `**The drawing follows a bridal package constructed for the example: the steps created at booking, then the wedding day, employee by employee and room by room.**`,
      ], visual: 'mariee', after: [
        `The client, the guests, the dates, the times and the lead times (trial at D − 28, guest list at D − 14) are settings for the example: each salon sets its own. Here is how this part is built.`,
      ], ordered: [
        `**A bridal package is a template:** the services included, the trial, the number of guests possible, the team, and the lead times you set.`,
        `**At booking, the software creates the steps:** the trial, on a date proposed from your lead time, the deadline for the guest list, the reminders and the slots of the wedding day.`,
        `**The wedding day is a schedule:** each employee, each room and each guest has a slot; these slots are blocked in the agenda, and no ordinary booking can take them.`,
        `**The season shows in advance:** the software counts the bridal packages per Saturday over the coming months, and the manager sees the Saturdays already loaded before accepting another one.`,
        `**The trial’s notes** go on the bride’s file, so that the wedding day is done as the trial was.`,
        `**The deposit and the balance are followed by their states** (due, received, late), without this page giving any amount; what happens if the date changes is a matter for the agreement between the salon and its client.`,
      ] },
      { heading: 'Products: the counter stock, the room stock, and the alert before running out', body: [
        `A product mentioned at the chair and missing at the counter is often a product taken into a room without being written down. The software keeps two stocks, and the movements between them.`,
      ], list: [
        `**The counter stock** (what is sold) and **the room stock** (what is used during services) are counted separately, item by item.`,
        `**A sale** takes the item out of the counter stock through the ticket; **a use** takes the item out of the room stock, through the service done or through an entry by the employee.`,
        `**A transfer from the counter to a room** is recorded as a movement, with the person and the date.`,
        `**A threshold per item,** set by you, warns before running out; the list of items to order is prepared per supplier.`,
        `**A stock count** is done on a phone, shelf by shelf, and differences show.`,
        `**An item has its expiry date if you enter it,** and the list of items whose date is near shows every week.`,
      ], after: [
        `Stock tools kept by items, locations and counts are listed on a sourced page, with no ranking: [stock management software in Algeria](${L.listStock}).`,
      ] },
      { heading: 'The employee’s side: her day on her phone, and her services counted', body: [
        `The employee has no time to go and read the notebook between two clients. Her phone shows her what she needs, and nothing more.`,
      ], list: [
        `**My day:** my appointments, in order, with the service, the duration and the room.`,
        `**My next client:** her first name, her preferences and her notes (the formula of the last colour, what she reported), according to the rights you set.`,
        `**Done:** the employee marks a service as done, adds a note, reports a product used; the counter sees it at once.`,
        `**My requests:** leave, a slot swap with a colleague, which the manager accepts or refuses.`,
        `**With no network,** what she enters is kept on the phone with the time, and sent as soon as the network returns.`,
        `**Services done are counted** per employee, per day and per type of service; the manager sees who did what. These counts are not a payroll: pay, and everything that depends on it, is outside the scope of this page.`,
      ], after: [
        `The technical detail of working with no network: [offline app and synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Several salons, roles, the log, and what the manager sees every morning', body: [
        `The manager, the front desk and the employees do not see the same things, and the owner of several salons wants to see each of them, and all of them together. Who sees what, and who changes what, is decided, written down and traced.`,
      ], list: [
        `**Several salons, one database:** each salon has its agenda, its employees, its rooms and its stock; a client is the same in every salon, and her history follows her.`,
        `**Roles:** the owner sees every salon; the manager sees hers; the front desk keeps the agenda and the counter; the employee sees her day and her clients.`,
        `**A log:** who moved an appointment, cancelled a ticket, changed a package, a note or a stock, with the value before and the time.`,
        `**One account per person,** never a password shared at the counter, and an account closed on the day the person leaves.`,
        `**The manager’s dashboard, in counts:** slots taken out of slots open for the week, per employee; no-shows; clients not back within the time you set; packages ending; products under their threshold; tickets still open.`,
        `**Each number has a written definition,** and the screen says at what time it was calculated.`,
      ], after: [
        `The technical detail: [roles, rights and audit log](${L.droits}) and [a real-time dashboard for the manager](${L.tableau}).`,
      ] },
      { heading: 'Clients you no longer see, and loyalty', body: [
        `A client who came every month and has not come for three months does not show in a notebook. In the software, she appears on a list.`,
      ], list: [
        `**The list of clients to see again:** those whose last visit is older than the time you set, with their usual service and their employee.`,
        `**A prepared message,** which the front desk reads and sends, or not; the software sends nothing on its own unless you decided so.`,
        `**A client can refuse messages,** and that refusal is kept on her file.`,
        `**A loyalty programme,** if you want one, is kept in visits or in points, with its written rules.`,
      ], after: [
        `The detail of a loyalty programme, how it connects to the till and how to follow up without tiring people: [loyalty programme](${L.fidelite}). Customer relationship tools are listed on a sourced page, with no ranking: [CRM software in Algeria](${L.listCrm}).`,
      ] },
      { heading: 'Taking over the notebook, the phone and the client list', body: [
        `No salon starts from zero: the clients are in the phone and in a notebook, the packages on cardboard cards, the coming appointments in a paper diary. Taking them over properly is a good part of the project.`,
      ], preOrdered: [
        `**List the sources:** the appointment notebook, the contacts in the salon’s phone, a spreadsheet if there is one, the package cards.`,
        `**Enter the catalogue and the employees first,** with your durations, each employee’s skills and your opening hours.`,
        `**Take over the clients,** with their phone numbers; the software offers to merge duplicates, a person confirms.`,
        `**Take over the packages in progress,** session by session, if possible with the client confirming her count at her next visit.`,
        `**Take over the coming appointments,** then choose a switch-over date: from that day, every appointment goes through the software.`,
      ], after: [
        `The technical detail: [moving your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Online booking and the deposit, in short', body: [
        `An online booking page is useful if it reads the same agenda as the front desk and goes through the same lock: the client sees the real slots, chooses her service and her employee, and gets her confirmation. For some long services or for a bridal package, the salon can ask for a deposit, followed by its states (requested, received, returned); this page gives no amount.`,
        `All this, and what it takes to launch a booking platform for many salons, with the deposit against no-shows and the bridal season, is developed on another page: [building the Planity of Algeria in 2027](${L.planity}). Here, the subject remains the tool a salon runs its day on.`,
      ] },
      { heading: 'Artificial intelligence, in its place: preparing a reply, proposing a slot', body: [
        `AI has a modest place in salon software: saving the front desk time, from the salon’s real data, and always with a person who confirms.`,
      ], list: [
        `**Preparing a reply to a message:** a client writes “do you have a place on Saturday for a colour?”; a draft proposes the free slots taken from the real agenda, with the right duration; the front desk reads it, and sends it.`,
        `**Proposing a slot when a client cancels:** the software sorts the matching clients on the waiting list and proposes an order; the front desk chooses.`,
        `**Answering a question from the data:** “which packages end this month?”; the answer cites the files it comes from.`,
        `**Always checked by a person:** AI takes no appointment, cancels nothing, changes no note and sends no message on its own.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that your clients’ files do not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}). Other uses of AI in an application, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A salon does not close to change tools. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your services, your durations, your employees and your rooms first,** listed with the manager.`,
        `**A first version:** the catalogue, the agenda by employee and by room with its lock, the client file and the ticket at the counter. It is shown on a real week of the salon, copied from the notebook.`,
        `**Next:** reminders, the waiting list, packages and product stock.`,
        `**Then:** the employees’ app, closing by counts, bridal packages and the manager’s dashboard.`,
        `**Later:** online booking, several salons, loyalty and AI.`,
      ], after: [
        `**The notebook stops on a date.** From that day, every appointment goes through the software. Without this rule, two agendas live side by side, and two clients end up arriving at the same time for the same chair.`,
      ] },
      { heading: 'The best beauty salon software, and the best companies to build it: how to compare', body: [
        `What is the best software for a beauty salon, a beauty institute or a hair salon, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on the size of the salon, your services and the way you work.`,
        `The choice is first between two paths. **A ready-made product is enough** if your services, durations and rooms can be entered in it, if it handles Arabic and French, if the lock holds between the front desk and online booking, and if you can get your clients and packages back on the day you change. **Software built for you makes sense** when your rules are your own (packages, bridal packages, rights on notes), when you have several salons, or when you want an app and a booking page in your own name. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Online booking sites in Algeria](${L.listResa})`,
        `[Stock management software in Algeria](${L.listStock})`,
        `[CRM software in Algeria](${L.listCrm})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[The best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of beauty salon software: they help place the neighbouring tools (online booking, stock, customer relationship) and the companies that build software and applications. To judge a product or a supplier, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Can your services be entered** with their real durations, their variants and the resources they need? Create one in front of you.`,
        `**Does the lock hold** when two requests arrive at the same instant, one at the counter and one online?`,
        `**Does a service that needs an employee and a room** take both together?`,
        `**Do appointments from every channel** arrive in the same agenda, with their source?`,
        `**Does the client file have rights per field,** and does a note keep its date and its author?`,
        `**Is the ticket made from the appointment,** and does a service done without a ticket show at closing?`,
        `**Are packages counted in sessions,** each linked to a ticket?`,
        `**Are the counter stock and the room stock** kept separately?`,
        `**Does the employee have her day on her phone,** even with no network?`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back on the day you change?`,
      ] },
      { heading: 'Symloop: a company to build your beauty salon’s software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a beauty salon, a beauty institute, a hair salon or a barber shop, Symloop starts from your services, your durations and the way you work: the catalogue, the agenda by employee and by room with its lock, every channel in one agenda, reminders and the waiting list, the client file by role, the ticket and the closing, packages, bridal packages, products, the employees’ phones and the manager’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the front desk screen, the employees’ app, the booking page and the AI help. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop beauty salon software: this page describes what would be built for your salon. The screens, roles, rules, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software built for your salon, a mobile app for your employees and your clients, or a web platform for several salons. If ready-made software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}). Related subjects: [building the Planity of Algeria in 2027](${L.planity}), [physiotherapy software](${L.kine}), [dry-cleaning software](${L.pressing}), [loyalty programme](${L.fidelite}), [till sessions](${L.caisse}).`,
        `To talk about it, three lines are enough: the type of salon and the number of employees and rooms, how appointments, packages and the till are followed today, and what makes you lose the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is beauty salon software?', a: `It is a tool that runs the day of a beauty salon, a beauty institute, a hair salon or a barber shop: the service catalogue with real durations and the resources each service needs, the agenda by employee and by room with a lock against double booking, every channel in one agenda, reminders and the waiting list, the client file read by role, the ticket of each visit, closing by counts, packages and prepaid cards, bridal packages, counter and room stock, and the manager’s dashboard. In French it is searched for as logiciel salon de beauté, logiciel institut de beauté, logiciel gestion salon de beauté, logiciel salon de coiffure, logiciel de caisse salon de beauté, application salon de beauté or logiciel esthéticienne.` },
        { q: 'What is the difference between beauty salon software and a booking platform?', a: `Salon software is the tool a salon runs its day on: the agenda, the client file, the counter, packages, products. A booking platform is a site or an app where clients find and book salons; it needs an agenda per salon to show real slots. The two connect through the same agenda and the same lock. The platform is developed here: [building the Planity of Algeria in 2027](${L.planity}).` },
        { q: 'How do you avoid two clients on the same chair at the same time?', a: `With one agenda for every channel, and a lock in the database: a booking takes an employee and, if the service needs it, a room or a machine, from the start until the end of the buffer; a second request for the same slot, even at the same instant, is refused, and the software offers the first suitable free slot. In the page’s example, a 2 h 30 min colour asked for at 10:00 with Employee 1 is refused, and the software offers 12:45 with the same employee.` },
        { q: 'How do you handle services of very different lengths?', a: `By entering each service with the duration the salon observes, its variants (for example by hair length), the skill and place it needs, and a buffer after it. The agenda then books the real duration, not a one-hour box. When the employee marks a service as done, the software keeps the time, and can show the services that often finish later than planned.` },
        { q: 'How do appointments made by message on Instagram or WhatsApp get into the agenda?', a: `The front desk enters the appointment in the agenda with the source “message”; the client is found by her phone number. Depending on what each messaging service allows for a business account, a request can also arrive directly in a list to handle; this is checked project by project. An AI can prepare a draft reply with the free slots of the real agenda, which a person reads and sends.` },
        { q: 'What does the client file keep, and who can read it?', a: `The name, the phone number, preferences, the history of visits filled in by the tickets, packages, and dated, signed notes (a colour formula, what the client reported). Rights are set per field: for example, the reception does not read the notes, and the phone number can be hidden from employees. The client’s consent is recorded with its date, she can ask what is kept about her, and her file can be exported; the legal side is outside the scope of this page.` },
        { q: 'How does a beauty salon’s till work in this software?', a: `The ticket opens from the appointment, with the services done and the employee for each; the front desk adds a product or a service, and a package session is taken off the package instead of being settled. The ticket has states (open, paid, cancelled) and one or more payment methods. At closing, the day’s counts show the open tickets and the services done without a ticket, and the drawer count is compared with what the tickets expect. This page gives no amount.` },
        { q: 'How do you follow a ten-session package?', a: `As a count: sessions bought, used and left, each session used coming from a ticket with its date, its service and its employee. The count shows on the file, at the counter and on the employee’s phone; the software proposes a renewal when the number of sessions you set is left (2 in the page’s example), and shows the packages whose validity date is near.` },
        { q: 'How do you handle a bridal package?', a: `As a small project: at booking, the software creates the trial on a date proposed from your lead time, the deadline for the guest list, the reminders and the slots of the wedding day, employee by employee and room by room; these slots are blocked in the agenda. The trial’s notes go on the bride’s file. In the page’s example, a package booked on 10/03/2027 for 12/06/2027 has its trial on 15/05/2027 and the guest list on 29/05/2027.` },
        { q: 'How do you follow products sold and products used in the treatment rooms?', a: `With two stocks kept separately: the counter, from which a sale leaves through the ticket, and the rooms, from which a use leaves through the service done or an entry by the employee. A transfer from the counter to a room is a recorded movement. A threshold per item warns before running out, and the stock count is done on a phone. Stock tools are listed here, with no ranking: [stock management software in Algeria](${L.listStock}).` },
        { q: 'What is AI for in beauty salon software?', a: `To prepare a draft reply to a message asking for a place, with the free slots of the real agenda; to propose an order among the clients on the waiting list when a place frees up; to answer a question from the data, citing the files. AI takes no appointment, cancels nothing and sends no message on its own: a person confirms. A private language model can be deployed on your company’s servers or in Europe.` },
        { q: 'Who can develop beauty salon software in Algeria, and how much does it cost?', a: `Ready-made software is asked of its publisher. Software made for your salon is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of salons, online booking, the employees’ app, bridal packages, stock and AI; it shrinks when the first version is limited to the catalogue, the agenda with its lock, the client file and the ticket. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Every appointment should have its real duration, its employee and its room, known to everyone.' },
      { after: 7, text: 'A ticket made from what was done depends on nobody’s memory.' },
    ],
    cta: { eyebrow: 'Your beauty salon software', title: 'Let’s talk about your services, your agenda and your counter', body: 'Send three lines: the type of salon and the number of employees and rooms, how appointments, packages and the till are followed today, and what makes you lose the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Read also', items: [
      { href: L.planity, kind: 'Booking', name: 'Building the Planity of Algeria in 2027' },
      { href: L.kine, kind: 'Health', name: 'Physiotherapy software: prescribed sessions, assessment, agenda' },
      { href: L.pressing, kind: 'Services', name: 'Dry-cleaning software: tickets, item tracking, pick-up' },
      { href: L.fidelite, kind: 'Loyalty', name: 'Loyalty programme: points, till, follow-up' },
      { href: L.caisse, kind: 'Till', name: 'Till sessions: float, count, difference' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج صالون التجميل · دليل الخدمات بمدّتها الحقيقية، وجدول المواعيد حسب الموظفة والغرفة مع قفل وأوقات فاصلة، وكل القنوات في جدول واحد، والتذكير وقائمة الانتظار، وبطاقة الزبونة حسب الدور، ووصل لكل زيارة، وإقفال اليوم بالأعداد، والباقات والبطاقات المسبقة الدفع، وباقات العروس، ومخزون البيع ومخزون الغرف، ولوحة المسيّرة · الجزائر · ${I(2027)}`, title: 'برنامج صالون التجميل ومعهد التجميل في الجزائر (2027): المواعيد حسب الموظفة، والصندوق، وبطاقات الزبونات، والباقات، وكيف يُبنى',
    dek: `برنامج صالون التجميل في الجزائر (${I('logiciel salon de beauté')}): ما يفعله برنامج صالون التجميل أو معهد التجميل أو صالون الحلاقة حين تُسجَّل زبونتان على الكرسي نفسه في الساعة نفسها، إحداهما برسالة والأخرى بالهاتف، وحين تُسجَّل صبغة تدوم ساعتين ونصفاً في خانة من ساعة واحدة، وحين لا يكتب أحد تركيبة «الصبغة نفسها التي وضعتموها المرة الماضية»، وحين لا تُبرمَج تجربة العروس أبداً، وحين لا يعرف أحد كم حصة بقيت في باقة، وحين لا يطابق الصندوق في المساء ما في الدفتر. دليل الخدمات بمدّتها الحقيقية؛ وجدول المواعيد حسب الموظفة والغرفة، مع قفل وأوقات فاصلة؛ وكل القنوات في جدول واحد؛ والتذكير وقائمة الانتظار؛ وبطاقة الزبونة، تُقرأ حسب الدور؛ ووصل كل زيارة؛ وإقفال اليوم بالأعداد؛ والباقات والبطاقات المسبقة الدفع؛ وباقات العروس؛ ومنتجات البيع ومنتجات الغرف؛ وهاتف الموظفة؛ وعدة صالونات، والأدوار، والسجلّ؛ ولوحة المسيّرة؛ واسترجاع الدفتر؛ والذكاء الاصطناعي في مكانه؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج صالون التجميل', 'برنامج معهد التجميل', 'برنامج تسيير صالون التجميل', 'برنامج صالون الحلاقة', 'برنامج الصندوق لصالون التجميل', 'تطبيق صالون التجميل', 'جدول المواعيد', 'بطاقة الزبونة', 'باقة الحصص', `${I('logiciel salon de beauté')}`],
    intro: [
      `**برنامج صالون التجميل، أو «${I('logiciel salon de beauté')}» كما يُبحث عنه، أداة تسيّر يوم صالون التجميل أو معهد التجميل أو صالون الحلاقة أو محل الحلاقة الرجالية، من أول موعد في الصباح إلى إقفال الصندوق في المساء.** يعرف المدّة الحقيقية لكل خدمة وما تحتاجه؛ ويحفظ جدول مواعيد كل موظفة وكل غرفة، ويرفض أن يُحجز الوقت نفسه مرتين؛ ويجمع في مكان واحد المواعيد التي جاءت بالهاتف، أو برسالة، أو بالحضور المباشر، أو عبر رابط؛ ويحفظ بطاقة كل زبونة، تُقرأ حسب دور كل شخص؛ ويُعدّ وصل كل زيارة ممّا أُنجز فعلاً؛ ويعدّ حصص الباقات؛ ويتابع منتجات البيع ومنتجات الغرف؛ ويُري المسيّرة، بالأعداد، كيف يسير الأسبوع.`,
      `هذه الصفحة موجّهة إلى صاحبة صالون التجميل أو مسيّرته، أو صاحب صالون الحلاقة أو محل الحلاقة الرجالية، في الجزائر: بضعة كراسٍ أو بضع غرف، وعدة موظفات لكل واحدة زبوناتها، ومواعيد تؤخذ بالهاتف وفي رسائل ${I('Instagram')} و${I('WhatsApp')}، وخدمات تختلف مدّتها كثيراً، ومنتجات تُباع عند الصندوق، وباقات العروس في موسم الأعراس. ربما بحثتم عن «برنامج صالون التجميل» أو «تطبيق صالون التجميل»، أو بالفرنسية عن ${I('« logiciel salon de beauté »')} أو ${I('« logiciel institut de beauté »')} أو ${I('« logiciel gestion salon de beauté »')} أو ${I('« logiciel salon de coiffure »')} أو ${I('« logiciel de caisse salon de beauté »')} أو ${I('« application salon de beauté »')} أو ${I('« logiciel esthéticienne »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** فهي لا تعطي أي نصيحة في الحلاقة أو التجميل أو العناية بالبشرة أو الصحة: الخدمات ومدّتها والمنتجات والملاحظات هي ما يُدخله الصالون، والبرنامج لا يفعل إلا حفظها. ولا تقول ما يفرضه قانون أو قاعدة نظافة أو إدارة على الصالون؛ والبرنامج لا يجعل أي صالون مطابقاً للقواعد. والفوترة، والجباية، والمحاسبة، والأجور، وعقود العمال لا تتناولها هذه الصفحة. وفي ما يخصّ البيانات الشخصية، تقول فقط إن بطاقة الزبونة محدودة حسب الدور، وإن الزبونة تستطيع أن تسأل عمّا يُحفظ عنها؛ والجانب القانوني خارج إطارها. ولا تعطي أي سعر ولا أي مبلغ؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ثمانية مشاهد من صالون التجميل، مركّبة للمثال', body: [
        `هذا صالون تجميل مركّب للمثال: ثلاثة كراسٍ، وغرفة عناية، وثلاث موظفات، واستقبال تتولّاه المسيّرة حين لا تكون هي نفسها عند الكرسي. تُسجَّل المواعيد في دفتر، ويستقبل هاتف الصالون المكالمات والرسائل، ويذهب المال إلى درج. كل ما فيه مخترَع؛ إنها أمثلة مركّبة، والزبونات اسمهنّ الزبونة أ أو الزبونة ب، والموظفات الموظفة ${I(1)} والموظفة ${I(2)} والموظفة ${I(3)}. ومع ذلك ستتعرّف فيه مسيّرة صالون على أكثر من يوم سبت.`,
      ], list: [
        `**زبونتان وكرسي واحد.** مساء الجمعة، تحجز الزبونة ب برسالة ليوم السبت على ${I('10:00')} مع الموظفة ${I(1)}. وصباح السبت، تتصل الزبونة ج، فيسجّلها الاستقبال في الدفتر في الساعة نفسها، مع الموظفة نفسها. وتصل الاثنتان على ${I('10:00')}.`,
        `**صبغة في خانة من ساعة.** صبغة تدوم ساعتين ونصفاً تُسجَّل في خانة من ساعة واحدة. وعند منتصف النهار، تكون زبونتان ما زالتا تنتظران الموظفة، وينزلق المساء كله.`,
        `**«الصبغة نفسها التي وضعتموها المرة الماضية».** تطلبها الزبونة د وهي تجلس. والتركيبة غير مكتوبة في أي مكان؛ والموظفة التي وضعتها في عطلة.`,
        `**التجربة المنسيّة.** تُحجز باقة عروس في مارس لشهر جوان. لم يبرمج أحد التجربة؛ ويتذكّرها أحدهم قبل عشرة أيام، ولم يبقَ أي سبت شاغر.`,
        `**أيام السبت للموظفة الأكثر طلباً.** كل زبوناتها يردن صباح السبت. أيام الثلاثاء عندها فارغة، وأيام السبت مكتظة، والزبونات اللواتي لا تستطيع استقبالهنّ يذهبن دون أن تُقترح عليهنّ موظفة أخرى.`,
        `**باقة العشر حصص.** تقول الزبونة هـ إنه بقيت لها أربع حصص؛ والدفتر يعدّ حصتين، والبطاقة الكرتونية بقيت في بيتها.`,
        `**المنتَج الناقص.** عند الكرسي، تحدّث الموظفة الزبونة عن منتَج. وعند الصندوق، لم يبقَ منه شيء: آخر علبة استُعملت في الغرفة البارحة، ولم يسجّلها أحد.`,
        `**صندوق المساء.** عند الإغلاق، لا يطابق ما في الدرج ما في الدفتر. ولا يستطيع أحد أن يقول أي خدمة لم تُسجَّل، ولا من سجّل ماذا.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من نقص في المهنة. إنها تأتي من أن الصالون موجود في عدة قطع (دفتر، وهاتف مليء بالرسائل، وذكريات، ودرج)، ومن أنه لا قائمة فيه يُعتمد عليها: لا قائمة المواعيد، ولا قائمة الحصص، ولا قائمة المنتجات. وبرنامج صالون التجميل المبنيّ حول الخدمة، والموظفة، والغرفة، والزبونة يغيّر هذه المشاهد الثمانية. وما يلي يقول كيف.`,
      ] },
      { heading: 'ما يحفظه برنامج صالون التجميل، في صفحة واحدة', body: [
        `برنامج صالون التجميل أداة مشتركة بين المسيّرة، والاستقبال، والموظفات، وإذا أردتم، الزبونات اللواتي يحجزن عبر الإنترنت. وهذا ما يحفظه.`,
      ], list: [
        `**دليل الخدمات،** بالمدّة الحقيقية لكل خدمة، وأنواعها، وما تحتاجه: موظفة تعرف القيام بها، وكرسي، وغرفة، وجهاز.`,
        `**جدول المواعيد حسب الموظفة والغرفة،** مع قفل ضد الحجز المزدوج، ووقت فاصل بعد كل خدمة.`,
        `**كل القنوات في جدول واحد:** الهاتف، والحضور المباشر، والرسالة، ورابط الحجز، وكل موعد بمصدره.`,
        `**التذكير، والإلغاء، وقائمة الانتظار.**`,
        `**بطاقة الزبونة:** شخص واحد، وتاريخ زياراته، وتفضيلاته، وملاحظاته، تُقرأ حسب دور كل شخص.`,
        `**الصندوق:** وصل لكل زيارة، يُعدّ من الخدمات المنجزة والمنتجات المبيعة، ويُتابَع بحالاته وطرق دفعه.`,
        `**إقفال اليوم،** بالأعداد.`,
        `**الباقات والبطاقات المسبقة الدفع،** تُعدّ بالحصص المستعملة والمتبقية، وباقات العروس.`,
        `**المنتجات:** مخزون البيع ومخزون الغرف، والاستعمال والبيع، والتنبيه قبل النفاد.`,
        `**هاتف الموظفة، والأدوار، والسجلّ، ولوحة المسيّرة.**`,
      ], after: [
        `**كيف يُبنى:** شاشة ويب للاستقبال والمسيّرة، على حاسوب الصندوق أو لوحته؛ وتطبيق على الهاتف للموظفات؛ وإذا أردتم، صفحة حجز عبر الإنترنت للزبونات؛ وقاعدة بيانات واحدة، وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ وخدماتكم ومدّتها وقواعدكم في الإعدادات، لا في الكود؛ والعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إذا كان يتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لصالونكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'دليل الخدمات: مدّة حقيقية، وما تحتاجه كل خدمة', body: [
        `جدول المواعيد الدقيق يبدأ من دليل دقيق. لا يأتي البرنامج بأي خدمة جاهزة: إنه يعطي المكان لإدخال خدماتكم، بالمدّة التي تلاحظونها في الصالون.`,
      ], list: [
        `**للخدمة** اسم تختارونه، وصنف (الحلاقة، والصبغة، والعناية، والمكياج، وإزالة الشعر، واللحية، والأظافر، حسب صالونكم)، ومدّة بالدقائق.`,
        `**أنواع** حين تتغيّر المدّة: مثلاً حسب طول الشعر، أو حسب ما إذا كانت الزبونة تأتي لأول مرة؛ ولكل نوع مدّته.`,
        `**ما تحتاجه:** كفاءة (على الموظفة أن تعرف القيام بها)، ومكان (كرسي، أو مغسلة، أو غرفة)، وعند الحاجة، جهاز لا يملك الصالون منه إلا واحداً.`,
        `**وقت فاصل بعدها،** تضبطونه لكل خدمة: وقت الترتيب، والتنظيف، وتحضير الزبونة التالية.`,
        `**وقت حرّ أثناء الخدمة، إذا ضبطتموه:** حين تتضمّن خدمة وقت انتظار، تستطيع الموظفة أن تقوم بخدمة قصيرة خلاله؛ والبرنامج لا يقترح ذلك إلا إذا قرّرتموه، خدمة بخدمة.`,
        `**الموظفات وكفاءاتهنّ:** لكل موظفة قائمة الخدمات التي تقوم بها، وأيام عملها وساعاته، واستراحاتها، وعطلها.`,
      ], after: [
        `البرنامج لا يقول كم يجب أن تدوم خدمة، ولا كيف تُنجز: هذه مهنة الصالون. إنه يحفظ مدّتكم ويطبّقها على كل حجز. والمدد تُصحَّح مع الوقت: حين تؤشّر الموظفة على خدمة بأنها أُنجزت، يحفظ البرنامج الساعة، ويستطيع أن يُريكم الخدمات التي تنتهي غالباً بعد الموعد المتوقّع.`,
      ] },
      { heading: 'جدول المواعيد حسب الموظفة والغرفة، مع قفل ضد الحجز المزدوج', body: [
        `زبونتان مسجّلتان على الكرسي نفسه في الساعة نفسها، هذا يعني دائماً تقريباً شخصين كتبا في مكانين مختلفين. ومع جدول واحد وقفل، يتلقّى الطلب الثاني جواباً لحظة تقديمه.`,
        `**اختاروا طلباً: يتابع الرسم يوم سبت مركّباً للمثال، بثلاث موظفات وغرفة واحدة، ويُظهر أين يجد طلب الزبونة أ مكانه، أو لماذا يرفضه القفل وماذا يقترح.**`,
      ], visual: 'agenda', after: [
        `الزبونات والموظفات والمدد والوقت الفاصل الذي مدّته ${I(15)} دقيقة في الرسم مخترَعة: ولكل صالون إعداداته. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**الحجز يأخذ موارد:** موظفة، وإذا احتاجت الخدمة ذلك، غرفة أو جهازاً، من ساعة البداية إلى نهاية الوقت الفاصل.`,
        `**القفل في قاعدة البيانات،** لا على الشاشة فقط: طلبان يصلان في اللحظة نفسها، أحدهما في الاستقبال والآخر عبر رابط الحجز، لا يستطيعان أخذ الوقت نفسه؛ والثاني يُرفض.`,
        `**الخدمة التي تحتاج موردين تأخذهما معاً، أو لا تأخذ أياً منهما:** تجربة العروس في المثال تحجز الموظفة والغرفة في الوقت نفسه.`,
        `**حين يكون الوقت المطلوب محجوزاً،** يبحث البرنامج عن أول وقت شاغر يحترم المدّة والكفاءة وتفضيل الزبونة، ويقترحه؛ وشخص من الصالون يؤكّد مع الزبونة.`,
        `**العرض حسب الموظفة والعرض حسب الغرفة** يُقرآن على الشاشة نفسها، باليوم أو بالأسبوع؛ والوقت المغلق (استراحة، أو تكوين، أو عطلة) يظهر كموعد.`,
        `**الطلب على الموظفة الأكثر طلباً يصير مرئياً:** يعدّ البرنامج، لكل موظفة ولكل نصف يوم، الأوقات المحجوزة والطلبات المرفوضة لعدم وجود مكان؛ والمسيّرة تقرّر ما تفعل (فتح ساعة إضافية، أو اقتراح موظفة أخرى، أو اقتراح يوم آخر).`,
      ] },
      { heading: 'جدول واحد لكل القنوات: الهاتف، والحضور المباشر، والرسالة، ورابط الحجز', body: [
        `الدفتر لا يعرف من أين جاء الموعد، وهاتف الصالون لا يعرف ما في الدفتر. وفي البرنامج، يدخل كل موعد إلى جدول المواعيد نفسه، أياً كان الطريق الذي سلكه.`,
      ], list: [
        `**الهاتف والحضور المباشر:** يُدخل الاستقبال الموعد على شاشة الصندوق، وهو يرى الأوقات الشاغرة لكل موظفة.`,
        `**الرسالة:** الموعد المطلوب على ${I('Instagram')} أو ${I('WhatsApp')} يُدخله الاستقبال في جدول المواعيد، مع ذكر مصدره. وحسب ما تسمح به كل خدمة مراسلة لحساب مهني، يمكن أن يصل الطلب أيضاً مباشرة إلى قائمة للمعالجة؛ ويُتحقَّق من ذلك مشروعاً بمشروع.`,
        `**رابط الحجز:** صفحة حجز تُظهر الأوقات الشاغرة الحقيقية، مأخوذة من الجدول نفسه، وتمرّ عبر القفل نفسه.`,
        `**كل موعد يحفظ مصدره** (الهاتف، أو الحضور، أو الرسالة، أو الرابط) والشخص الذي أدخله؛ وترى المسيّرة، بالأعداد، من أين تأتي مواعيدها.`,
        `**الزبونة الواحدة لا توجد إلا مرة واحدة:** يجدها البرنامج برقم هاتفها، أياً كانت القناة، ويقترح دمج بطاقتين متشابهتين؛ وشخص من الصالون يؤكّد.`,
      ], after: [
        `صفحة الحجز عبر الإنترنت، والعربون، وما يلزم لإطلاق منصة حجز لعدة صالونات، لها صفحتها الخاصة: [إنشاء مقابل Planity في الجزائر سنة 2027](${L.planity}).`,
      ] },
      { heading: 'التذكير، والإلغاء، وقائمة الانتظار: لا وقت يبقى فارغاً', body: [
        `الوقت الذي يُلغى عشية الموعد ولا يأخذه أحد مكان ضائع. يذكّر البرنامج الزبونات قبل موعدهنّ، ويقترح فوراً المكان المحرَّر على اللواتي كنّ ينتظرنه.`,
      ], list: [
        `**تذكير قبل الموعد،** في الوقت الذي تحدّدونه (مثلاً عشية الموعد، أو قبله ببضع ساعات)، مع جوابين ممكنين: سآتي، أو أحرّر مكاني.`,
        `**رسالة تأكيد** حين يُحجز الموعد أو يُنقل: اليوم، والساعة، والموظفة، والخدمة.`,
        `**الإلغاء يحرّر الوقت فوراً،** ويحفظ السجلّ من ألغى، ومتى، وعبر أي قناة.`,
        `**قائمة الانتظار:** الزبونة التي أرادت وقتاً محجوزاً تستطيع التسجيل فيها ليوم، أو لموظفة، أو لخدمة؛ وحين يتحرّر مكان، يقترح البرنامج زبونات القائمة المطابقات، حسب ترتيب التسجيل، ويتصل بهنّ الاستقبال.`,
        `**الغيابات تُعدّ:** الموعد الذي لم تحضره الزبونة يُؤشَّر بذلك، وتحفظ بطاقتها عدد غياباتها؛ وما يفعله الصالون بذلك يبقى قراره.`,
      ], after: [
        `اختيار القناة لكل رسالة (إشعار، أو رسالة قصيرة، أو ${I('WhatsApp')})، ولماذا لا تصل الرسالة دائماً: [الإشعارات في التطبيق](${L.notif}).`,
      ] },
      { heading: 'بطاقة الزبونة: شخص واحد، وتاريخه، وملاحظاته، ومن يستطيع قراءتها', body: [
        `«الصبغة نفسها التي وضعتموها المرة الماضية» لا جواب لها إلا إذا كُتبت المرة الماضية، في المكان الصحيح، وإذا كان الشخص المناسب يستطيع قراءتها. وبطاقة الزبونة هي ذلك المكان.`,
        `**يتابع الرسم بطاقة الزبونة أ، مركّبة للمثال، تُعرض تباعاً على المسيّرة، ثم على موظفة، ثم على الاستقبال: كل حقل يقول من يستطيع قراءته، والباقي مخفيّ.**`,
      ], visual: 'fiche', after: [
        `الزبونة والدرجات والتواريخ في الرسم مخترَعة؛ و«الدرجة ${I(1)}» و«الدرجة ${I(2)}» تقومان مقام ما تكتبه الموظفة فعلاً. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**زبونة واحدة، بطاقة واحدة:** اسمها، ورقم هاتفها، وتاريخ أول زيارة لها، وتفضيلاتها (يوم، وساعة، وموظفة)، وتاريخ زياراتها، الذي تملؤه الوصولات تلقائياً.`,
        `**ملاحظات مؤرَّخة وموقَّعة:** تركيبة صبغة، أو قَصّة، أو ملاحظة؛ لكل ملاحظة تاريخها والموظفة التي كتبتها، والملاحظة القديمة لا تُمحى حين تأتي ملاحظة جديدة.`,
        `**ما أبلغت عنه الزبونة** (مثلاً ردّ فعل بعد خدمة) يُسجَّل بكلماتها وتاريخه، ويُعرض على الموظفة قبل الخدمة التالية؛ والبرنامج لا يحكم على شيء ولا ينصح بشيء.`,
        `**صلاحيات لكل حقل:** المسيّرة ترى كل شيء؛ والموظفة ترى ملاحظات زبوناتها؛ والاستقبال يرى الاسم، ورقم الهاتف، والمواعيد، والباقات، لا الملاحظات. ويمكن إخفاء رقم الهاتف عن الموظفات، إذا قرّرتم ذلك.`,
        `**موافقة الزبونة** على حفظ ملاحظاتها تُسجَّل بتاريخها؛ وتستطيع الزبونة أن تسأل عمّا يُحفظ عنها، وبطاقتها قابلة للتصدير. وما يفرضه القانون في هذا الشأن خارج إطار هذه الصفحة.`,
        `**السجلّ يقول من فتح ماذا أو عدّله، ومتى،** بما في ذلك الملاحظات التي لا تقرؤها إلا المسيّرة والموظفات.`,
      ] },
      { heading: 'الصندوق: وصل لكل زيارة، يُعدّ ممّا أُنجز فعلاً', body: [
        `الصندوق الذي لا يطابق غالباً ما يكون خدمة أُنجزت ولم تُكتب أبداً. وإذا أُعدّ الوصل من جدول المواعيد وممّا أشّرت عليه الموظفة بأنه أُنجز، لم يعد يتوقّف على ذاكرة أحد.`,
        `**أشّروا الأسطر: يبني الرسم وصل زيارة للزبونة أ، بخدمتين، ومنتَج، وحصة من الباقة، ويُظهر ما يفعله كل سطر بالمخزون وبالباقة.**`,
      ], visual: 'ticket', after: [
        `الوصل والمنتجات والمخزون في الرسم مخترَعة. ولا يُظهر الرسم أي مبلغ، ولا هذه الصفحة: سعر كل خدمة إعداد من إعدادات الصالون. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**يُفتح الوصل من الموعد:** الزبونة، والموظفة، والخدمات المبرمجة موجودة فيه أصلاً؛ ويضيف الاستقبال ما تغيّر (خدمة إضافية، أو منتَج مشترى).`,
        `**كل سطر يقول من أين جاء:** خدمة والموظفة التي أنجزتها، أو منتَج بيع عند الصندوق، أو حصة أُخذت من باقة.`,
        `**للوصل حالات:** مفتوح، ومدفوع، وملغى؛ والوصل الملغى يحفظ سببه والشخص الذي ألغاه، ولا يختفي.`,
        `**يُسجَّل الدفع بطريقته:** نقداً، أو بالبطاقة، أو بالتحويل، أو ببطاقة الصالون المسبقة الدفع، أو بعدة طرق معاً؛ ويحسب البرنامج ما تطلب منه إعداداتكم حسابه.`,
        `**سطر الباقة** لا يُدفع عند الصندوق: إنه يسحب حصة من باقة الزبونة.`,
        `**المنتَج المبيع يخرج من مخزون البيع؛** والخدمة التي تستهلك منتَجاً في الغرفة تسحبه من مخزون الغرفة، بالكمية التي تحدّدونها لكل خدمة.`,
        `**يُطبع الوصل أو يُرسل** إلى الزبونة برسالة، بالعربية أو بالفرنسية.`,
      ] },
      { heading: 'إقفال اليوم: أعداد، وفارق يمكن تفسيره', body: [
        `عند الإغلاق، ليس السؤال «كم؟» فقط، بل «ما الذي أُنجز، وما الذي دُفع؟». يُعدّ البرنامج الإقفال بالأعداد، ويترك عدّ ما في الدرج لشخص.`,
      ], list: [
        `**مواعيد اليوم:** المنجزة، والغائبات، والملغاة، وتلك التي ما زالت مفتوحة.`,
        `**وصولات اليوم:** المدفوعة، والمفتوحة، والملغاة، وعدد الوصولات لكل طريقة دفع.`,
        `**الخدمة المنجزة دون وصل تظهر:** الموعد المؤشَّر بأنه أُنجز ووصله غير مدفوع يظهر في قائمة الإقفال، مع الموظفة والساعة.`,
        `**عدّ ما في الدرج** يُدخله الشخص الذي يُغلق؛ ويقارنه البرنامج بما تنتظره الوصولات، فيُقرأ الفارق وصلاً بوصل بدل أن يبقى لغزاً.`,
        `**الإقفال موقَّع ومؤرَّخ:** من أغلق، وفي أي ساعة، وما الذي بقي مفتوحاً.`,
      ], after: [
        `تفاصيل جلسة الصندوق (رصيد البداية، والعدّ، والفارق، والإيداع) في صفحة مستقلة: [الصندوق لا يطابق أبداً](${L.caisse}). وفوترة الصالون وجبايته ومحاسبته خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'الباقات والبطاقات المسبقة الدفع: حصص مستعملة، وحصص متبقية', body: [
        `باقة العشر حصص التي تُتابَع على بطاقة كرتونية أو في دفتر نزاع ينتظر يومه. وفي البرنامج، الباقة عدد: حصص مشتراة، وحصص مستعملة، وحصص متبقية، ولكل واحدة تاريخها.`,
        `**غيّروا عدد الحصص المستعملة: يتابع الرسم باقة من عشر حصص مركّبة للمثال، ويؤشّر على كل حصة منجزة بتاريخها، ويقول متى يقترح البرنامج التجديد.**`,
      ], visual: 'forfait', after: [
        `الباقة والزبونة والتواريخ ونقطة التجديد (حين تبقى حصتان) إعدادات للمثال. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**الباقة نموذج تنشئونه:** خدمة أو قائمة خدمات، وعدد حصص، ومدّة صلاحية؛ وتشتري الزبونة واحدة، فيفتح البرنامج عدّادها.`,
        `**كل حصة مستعملة تأتي من وصل:** تحمل التاريخ، والخدمة، والموظفة؛ ولا يؤشّر أحد على حصة باليد دون أن يحفظ السجلّ ذلك.`,
        `**العدد ظاهر في كل مكان:** في بطاقة الزبونة، وعند الصندوق، وعلى هاتف الموظفة، وإذا أردتم، في رسالة التأكيد («بقيت لكِ حصتان»).`,
        `**يُقترح التجديد** حين يبقى عدد الحصص الذي تحدّدونه؛ ويراه الاستقبال، ويتحدّث فيه مع الزبونة.`,
        `**نهاية الصلاحية تُرى قبل وصولها:** قائمة الباقات التي يقترب تاريخها، مع حصصها المتبقية؛ وما يقرّره الصالون بشأن حصة لم تُستعمل يبقى قاعدته.`,
        `**البطاقة المسبقة الدفع** تُتابَع بالطريقة نفسها: عدد خدمات أو حصص، مستعملة ومتبقية، وأثر كل استعمال.`,
      ] },
      { heading: 'باقات العروس والمناسبات: مشروع صغير، بتجربة وبرنامج لليوم', body: [
        `باقة العروس التي تُحجز في مارس لشهر جوان ليست موعداً: إنها مشروع صغير، فيه تجربة، وقائمة مرافقات، وفريق، وصباح كامل يجب تسييره. والبرنامج يعاملها كذلك منذ الحجز.`,
        `**يتابع الرسم باقة عروس مركّبة للمثال: المراحل التي تُنشأ عند الحجز، ثم يوم العرس، موظفةً بموظفة وغرفةً بغرفة.**`,
      ], visual: 'mariee', after: [
        `الزبونة والمرافقات والتواريخ والساعات والآجال (التجربة قبل العرس بـ${I(28)} يوماً، وقائمة المرافقات قبله بـ${I(14)} يوماً) إعدادات للمثال: ولكل صالون آجاله. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**باقة العروس نموذج:** الخدمات المشمولة، والتجربة، وعدد المرافقات الممكن، والفريق، والآجال التي تحدّدونها.`,
        `**عند الحجز، ينشئ البرنامج المراحل:** التجربة، في تاريخ مقترح حسب أجلكم، وآخر أجل لقائمة المرافقات، والتذكيرات، وأوقات يوم العرس.`,
        `**يوم العرس برنامج:** لكل موظفة، ولكل غرفة، ولكل مرافقة وقتها؛ وهذه الأوقات مغلقة في جدول المواعيد، ولا يمكن لأي حجز عادي أن يأخذها.`,
        `**الموسم يُرى مسبقاً:** يعدّ البرنامج باقات العروس لكل يوم سبت في الأشهر المقبلة، فترى المسيّرة أيام السبت المزدحمة قبل أن تقبل باقة أخرى.`,
        `**ملاحظات التجربة** تذهب إلى بطاقة العروس، لكي يُنجز يوم العرس كما أُنجزت التجربة.`,
        `**العربون والباقي يُتابَعان بحالاتهما** (مستحقّ، ومستلَم، ومتأخّر)، دون أن تعطي هذه الصفحة أي مبلغ؛ وما يحدث إذا تغيّر التاريخ يعود إلى الاتفاق بين الصالون وزبونته.`,
      ] },
      { heading: 'المنتجات: مخزون البيع، ومخزون الغرف، والتنبيه قبل النفاد', body: [
        `المنتَج الذي يُذكر عند الكرسي ويكون ناقصاً عند الصندوق، غالباً ما يكون منتَجاً أُخذ إلى الغرفة دون تسجيل. يحفظ البرنامج مخزونين، والحركات بينهما.`,
      ], list: [
        `**مخزون البيع** (ما يُباع) و**مخزون الغرف** (ما يُستعمل أثناء الخدمات) يُعدّان كلٌّ على حدة، منتَجاً بمنتَج.`,
        `**البيع** يُخرج المنتَج من مخزون البيع عبر الوصل؛ و**الاستعمال** يُخرجه من مخزون الغرفة، عبر الخدمة المنجزة أو عبر إدخال من الموظفة.`,
        `**نقل منتَج من البيع إلى الغرفة** يُسجَّل كحركة، مع الشخص والتاريخ.`,
        `**حدّ لكل منتَج،** تضبطونه، ينبّه قبل النفاد؛ وقائمة المنتجات المطلوب شراؤها تُعدّ حسب المورّد.`,
        `**الجرد** يُجرى على الهاتف، رفّاً برفّ، وتظهر الفوارق.`,
        `**للمنتَج تاريخ انتهائه إذا أدخلتموه،** وقائمة المنتجات التي يقترب تاريخها تُرى كل أسبوع.`,
      ], after: [
        `أدوات المخزون التي تُتابَع بالمنتجات والمواقع والجرد مذكورة في قائمة موثَّقة المصادر، دون ترتيب: [برامج تسيير المخزون في الجزائر](${L.listStock}).`,
      ] },
      { heading: 'جانب الموظفة: يومها على هاتفها، وخدماتها معدودة', body: [
        `لا وقت للموظفة لتقرأ الدفتر بين زبونتين. وهاتفها يُريها ما تحتاجه، ولا شيء أكثر.`,
      ], list: [
        `**يومي:** مواعيدي، بالترتيب، مع الخدمة، والمدّة، والغرفة.`,
        `**زبونتي التالية:** اسمها، وتفضيلاتها، وملاحظاتها (تركيبة الصبغة الأخيرة، وما أبلغت عنه)، حسب الصلاحيات التي حدّدتموها.`,
        `**أُنجز:** تؤشّر الموظفة على خدمة بأنها أُنجزت، وتضيف ملاحظة، وتذكر منتَجاً استعملته؛ ويرى الصندوق ذلك فوراً.`,
        `**طلباتي:** عطلة، أو تبادل وقت مع زميلة، تقبله المسيّرة أو ترفضه.`,
        `**دون شبكة،** يُحفظ ما تُدخله على الهاتف مع الساعة، ويُرسل حال عودة الشبكة.`,
        `**الخدمات المنجزة تُعدّ** لكل موظفة، ولكل يوم، ولكل نوع خدمة؛ وترى المسيّرة من أنجز ماذا. وهذه الأعداد ليست أجوراً: الأجور، وكل ما يتعلّق بها، خارج إطار هذه الصفحة.`,
      ], after: [
        `التفصيل التقني للعمل دون شبكة: [التطبيق دون اتصال والمزامنة](${L.horsligne}).`,
      ] },
      { heading: 'عدة صالونات، والأدوار، والسجلّ، وما تراه المسيّرة كل صباح', body: [
        `المسيّرة والاستقبال والموظفات لا يرون الأشياء نفسها، وصاحب عدة صالونات يريد أن يرى كل واحد منها، وأن يراها كلها معاً. من يرى ماذا، ومن يعدّل ماذا، يُقرَّر ويُكتب ويُتتبَّع.`,
      ], list: [
        `**عدة صالونات، وقاعدة واحدة:** لكل صالون جدول مواعيده، وموظفاته، وغرفه، ومخزونه؛ والزبونة هي نفسها في كل الصالونات، وتاريخها يتبعها.`,
        `**أدوار:** صاحب الصالونات يرى كل الصالونات؛ والمسيّرة ترى صالونها؛ والاستقبال يتولّى جدول المواعيد والصندوق؛ والموظفة ترى يومها وزبوناتها.`,
        `**سجلّ:** من نقل موعداً، أو ألغى وصلاً، أو عدّل باقة، أو غيّر ملاحظة أو مخزوناً، مع القيمة السابقة والساعة.`,
        `**حساب لكل شخص،** لا كلمة سرّ مشتركة عند الصندوق أبداً، وحساب يُغلق يوم يغادر الشخص.`,
        `**لوحة المسيّرة، بالأعداد:** الأوقات المحجوزة من الأوقات المفتوحة في الأسبوع، لكل موظفة؛ والغيابات؛ والزبونات اللواتي لم يعدن منذ المدّة التي تحدّدونها؛ والباقات التي تنتهي؛ والمنتجات تحت حدّها؛ والوصولات التي ما زالت مفتوحة.`,
        `**لكل رقم تعريف مكتوب،** والشاشة تقول في أي ساعة حُسب.`,
      ], after: [
        `التفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}) و[لوحة قيادة آنية للمسيّر](${L.tableau}).`,
      ] },
      { heading: 'الزبونات اللواتي لم نعد نراهنّ، والوفاء', body: [
        `الزبونة التي كانت تأتي كل شهر ولم تأتِ منذ ثلاثة أشهر لا تظهر في دفتر. وفي البرنامج، تظهر في قائمة.`,
      ], list: [
        `**قائمة الزبونات اللواتي يجب التواصل معهنّ:** اللواتي تجاوزت آخر زيارة لهنّ المدّة التي تحدّدونها، مع خدمتهنّ المعتادة وموظفتهنّ.`,
        `**رسالة معدّة،** يقرؤها الاستقبال ويرسلها، أو لا يرسلها؛ والبرنامج لا يرسل شيئاً من تلقاء نفسه دون أن تقرّروا ذلك.`,
        `**تستطيع الزبونة أن ترفض الرسائل،** ويُحفظ هذا الرفض في بطاقتها.`,
        `**برنامج الوفاء،** إذا أردتم واحداً، يُتابَع بالزيارات أو بالنقاط، بقواعد مكتوبة.`,
      ], after: [
        `تفاصيل برنامج الوفاء، وكيف يرتبط بالصندوق، وكيف نتواصل دون إزعاج: [برنامج الوفاء](${L.fidelite}). وأدوات تسيير العلاقة مع الزبائن مذكورة في قائمة موثَّقة المصادر، دون ترتيب: [برامج ${I('CRM')} في الجزائر](${L.listCrm}).`,
      ] },
      { heading: 'استرجاع الدفتر، والهاتف، وقائمة الزبونات', body: [
        `لا يبدأ أي صالون من الصفر: الزبونات في الهاتف وفي دفتر، والباقات على بطاقات كرتونية، والمواعيد المقبلة في مفكّرة ورقية. واسترجاعها بشكل نظيف جزء كبير من المشروع.`,
      ], preOrdered: [
        `**جرد المصادر:** دفتر المواعيد، وجهات الاتصال في هاتف الصالون، وجدول بيانات إن وُجد، وبطاقات الباقات.`,
        `**إدخال الدليل والموظفات أولاً،** بمدّتكم، وكفاءات كل موظفة، وساعات عملكم.`,
        `**استرجاع الزبونات،** بأرقام هواتفهنّ؛ ويقترح البرنامج دمج المكرّرات، وشخص من الصالون يؤكّد.`,
        `**استرجاع الباقات الجارية،** حصةً بحصة، وإن أمكن مع تأكيد الزبونة لعدّادها في زيارتها التالية.`,
        `**استرجاع المواعيد المقبلة،** ثم اختيار تاريخ للانتقال: ابتداءً من ذلك اليوم، يمرّ كل موعد عبر البرنامج.`,
      ], after: [
        `التفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'الحجز عبر الإنترنت والعربون، باختصار', body: [
        `صفحة الحجز عبر الإنترنت مفيدة إذا كانت تقرأ جدول المواعيد نفسه الذي يقرؤه الاستقبال وتمرّ عبر القفل نفسه: ترى الزبونة الأوقات الحقيقية، وتختار خدمتها وموظفتها، وتتلقّى تأكيدها. ولبعض الخدمات الطويلة أو لباقة العروس، يستطيع الصالون أن يطلب عربوناً، يُتابَع بحالاته (مطلوب، ومستلَم، ومُعاد)؛ ولا تعطي هذه الصفحة أي مبلغ.`,
        `كل ذلك، وما يلزم لإطلاق منصة حجز لعدد كبير من الصالونات، مع العربون ضد الغياب وموسم العرائس، مفصّل في صفحة أخرى: [إنشاء مقابل Planity في الجزائر سنة 2027](${L.planity}). وهنا، يبقى الموضوع الأداة التي يسيّر بها الصالون يومه.`,
      ] },
      { heading: 'الذكاء الاصطناعي في مكانه: تحضير ردّ، واقتراح وقت', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج الصالون: توفير الوقت على الاستقبال، انطلاقاً من بيانات الصالون الحقيقية، ودائماً مع شخص يؤكّد.`,
      ], list: [
        `**تحضير ردّ على رسالة:** تكتب زبونة «هل عندكم مكان يوم السبت لصبغة؟»؛ فتقترح مسودة الأوقات الشاغرة المأخوذة من جدول المواعيد الحقيقي، بالمدّة الصحيحة؛ ويقرؤها الاستقبال، ويرسلها.`,
        `**اقتراح وقت حين تلغي زبونة:** يرتّب البرنامج زبونات قائمة الانتظار المطابقات ويقترح ترتيباً؛ والاستقبال يختار.`,
        `**الإجابة عن سؤال من البيانات:** «أي باقات تنتهي هذا الشهر؟»؛ والجواب يذكر البطاقات التي جاء منها.`,
        `**يتحقّق منه شخص دائماً:** الذكاء الاصطناعي لا يحجز أي موعد، ولا يلغي شيئاً، ولا يعدّل أي ملاحظة، ولا يرسل أي رسالة من تلقاء نفسه.`,
        `**نموذج لغوي خاص** يمكن نشره على خوادم مؤسستكم أو في أوروبا، لكي لا تذهب بطاقات زبوناتكم إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). والاستعمالات الأخرى للذكاء الاصطناعي في التطبيق، بحدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض تجريبية', body: [
        `الصالون لا يُغلق ليغيّر أداته. وهذا ترتيب ثابت، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**خدماتكم ومدّتها وموظفاتكم وغرفكم أولاً،** تُدرج مع المسيّرة.`,
        `**نسخة أولى:** الدليل، وجدول المواعيد حسب الموظفة والغرفة مع القفل، وبطاقة الزبونة، والوصل عند الصندوق. وتُعرض على أسبوع حقيقي من الصالون، منقول من الدفتر.`,
        `**بعد ذلك:** التذكير، وقائمة الانتظار، والباقات، ومخزون المنتجات.`,
        `**ثم:** تطبيق الموظفات، والإقفال بالأعداد، وباقات العروس، ولوحة المسيّرة.`,
        `**لاحقاً:** الحجز عبر الإنترنت، وعدة صالونات، والوفاء، والذكاء الاصطناعي.`,
      ], after: [
        `**الدفتر يتوقّف في تاريخ.** ابتداءً من ذلك اليوم، يمرّ كل موعد عبر البرنامج. ودون هذه القاعدة، يعيش جدولا مواعيد جنباً إلى جنب، وتنتهي زبونتان بالوصول في الساعة نفسها إلى الكرسي نفسه.`,
      ] },
      { heading: 'أفضل برامج صالون التجميل، وأفضل الشركات لتطويرها: كيف تقارنون', body: [
        `ما أفضل برنامج لصالون التجميل أو معهد التجميل أو صالون الحلاقة، وأي شركة تستطيع تطوير واحد في الجزائر؟ نحن لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على حجم الصالون، وخدماتكم، وطريقة عملكم.`,
        `يكون الاختيار أولاً بين طريقين. **المنتَج الجاهز يكفي** إذا كانت خدماتكم ومدّتها وغرفكم تُدخَل فيه، وإذا كان يدعم العربية والفرنسية، وإذا كان القفل يصمد بين الاستقبال والحجز عبر الإنترنت، وإذا كنتم تستطيعون استرجاع زبوناتكم وباقاتكم يوم تغيّرون. **والبرنامج المبنيّ لكم منطقي** حين تكون قواعدكم خاصة بكم (الباقات، وباقات العروس، والصلاحيات على الملاحظات)، وحين تملكون عدة صالونات، أو حين تريدون تطبيقاً وصفحة حجز باسم مؤسستكم. وانطلقوا من صفحات تعطي معاييرها، ومصادرها، وتاريخ التحقّق منها.`,
      ], list: [
        `[مواقع الحجز عبر الإنترنت في الجزائر](${L.listResa})`,
        `[برامج تسيير المخزون في الجزائر](${L.listStock})`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات الإعلام الآلي في الجزائر](${L.listInfo})`,
        `[أفضل شركة تطوير في الجزائر: عشر نقاط تحقّق قبل التوقيع](${L.guide})`,
      ], after: [
        `لا توجد بين هذه الصفحات قائمة لبرامج صالون التجميل: إنها تفيد في تحديد موقع الأدوات القريبة (الحجز عبر الإنترنت، والمخزون، والعلاقة مع الزبائن) والشركات التي تبني البرمجيات والتطبيقات. ولتقييم منتَج أو مزوّد، عشرة أسئلة خير من ترتيب.`,
      ], ordered: [
        `**هل تُدخَل خدماتكم** بمدّتها الحقيقية، وأنواعها، والموارد التي تحتاجها؟ أنشئوا واحدة أمامكم.`,
        `**هل يصمد القفل** حين يصل طلبان في اللحظة نفسها، أحدهما عند الصندوق والآخر عبر الإنترنت؟`,
        `**هل تأخذ الخدمة التي تحتاج موظفة وغرفة** الاثنتين معاً؟`,
        `**هل تصل مواعيد كل القنوات** إلى جدول المواعيد نفسه، بمصدرها؟`,
        `**هل لبطاقة الزبونة صلاحيات لكل حقل،** وهل تحفظ الملاحظة تاريخها وكاتبتها؟`,
        `**هل يُعدّ الوصل من الموعد،** وهل تظهر الخدمة المنجزة دون وصل عند الإقفال؟`,
        `**هل تُعدّ الباقات بالحصص،** وكل حصة مربوطة بوصل؟`,
        `**هل يُتابَع مخزون البيع ومخزون الغرف** كلٌّ على حدة؟`,
        `**هل للموظفة يومها على هاتفها،** حتى دون شبكة؟`,
        `**لمن تعود البيانات، والكود، والحسابات؟** وكيف نسترجع كل شيء يوم نغيّر؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج صالون التجميل الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لصالون تجميل، أو معهد تجميل، أو صالون حلاقة، أو محل حلاقة رجالية، تنطلق ${I('Symloop')} من خدماتكم، ومدّتها، وطريقة عملكم: الدليل، وجدول المواعيد حسب الموظفة والغرفة مع قفله، وكل القنوات في جدول واحد، والتذكير وقائمة الانتظار، وبطاقة الزبونة حسب الدور، والوصل والإقفال، والباقات، وباقات العروس، والمنتجات، وهواتف الموظفات، ولوحة المسيّرة. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني شاشة الاستقبال، وتطبيق الموظفات، وصفحة الحجز، ومساعدة الذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لصالونات التجميل من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لصالونكم. والشاشات، والأدوار، والقواعد، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس لصالونكم، أو تطبيق جوال لموظفاتكم وزبوناتكم، أو منصة ويب لعدة صالونات. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [إنشاء مقابل Planity في الجزائر سنة 2027](${L.planity})، و[برنامج العلاج الطبيعي](${L.kine})، و[برنامج محل التنظيف الجاف](${L.pressing})، و[برنامج الوفاء](${L.fidelite})، و[جلسات الصندوق](${L.caisse}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: نوع الصالون وعدد الموظفات والغرف، والطريقة التي تُتابَع بها المواعيد والباقات والصندوق اليوم، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج صالون التجميل؟', a: `هو أداة تسيّر يوم صالون التجميل أو معهد التجميل أو صالون الحلاقة أو محل الحلاقة الرجالية: دليل الخدمات بمدّتها الحقيقية والموارد التي تحتاجها، وجدول المواعيد حسب الموظفة والغرفة مع قفل ضد الحجز المزدوج، وكل القنوات في جدول واحد، والتذكير وقائمة الانتظار، وبطاقة الزبونة التي تُقرأ حسب الدور، ووصل كل زيارة، والإقفال بالأعداد، والباقات والبطاقات المسبقة الدفع، وباقات العروس، ومخزون البيع ومخزون الغرف، ولوحة المسيّرة. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel salon de beauté »')} أو ${I('« logiciel institut de beauté »')} أو ${I('« logiciel salon de coiffure »')}.` },
        { q: 'ما الفرق بين برنامج صالون التجميل ومنصة الحجز؟', a: `برنامج الصالون هو الأداة التي يسيّر بها الصالون يومه: جدول المواعيد، وبطاقة الزبونة، والصندوق، والباقات، والمنتجات. ومنصة الحجز موقع أو تطبيق تجد فيه الزبونات الصالونات وتحجز فيها؛ وهي تحتاج جدول مواعيد لكل صالون لتُظهر أوقاتاً حقيقية. ويرتبط الاثنان بجدول المواعيد نفسه والقفل نفسه. والمنصة مفصّلة هنا: [إنشاء مقابل Planity في الجزائر سنة 2027](${L.planity}).` },
        { q: 'كيف نتجنّب زبونتين على الكرسي نفسه في الساعة نفسها؟', a: `بجدول مواعيد واحد لكل القنوات، وبقفل في قاعدة البيانات: الحجز يأخذ موظفة، وإذا احتاجت الخدمة ذلك، غرفة أو جهازاً، من البداية إلى نهاية الوقت الفاصل؛ والطلب الثاني على الوقت نفسه، ولو في اللحظة نفسها، يُرفض، ويقترح البرنامج أول وقت شاغر مناسب. وفي مثال الصفحة، تُرفض صبغة مدّتها ساعتان ونصف مطلوبة على ${I('10:00')} مع الموظفة ${I(1)}، ويقترح البرنامج ${I('12:45')} مع الموظفة نفسها.` },
        { q: 'كيف نسيّر خدمات تختلف مدّتها كثيراً؟', a: `بإدخال كل خدمة بالمدّة التي يلاحظها الصالون، وأنواعها (مثلاً حسب طول الشعر)، والكفاءة والمكان اللذين تحتاجهما، ووقت فاصل بعدها. فيحجز جدول المواعيد المدّة الحقيقية، لا خانة من ساعة. وحين تؤشّر الموظفة على خدمة بأنها أُنجزت، يحفظ البرنامج الساعة، ويستطيع أن يُظهر الخدمات التي تنتهي غالباً بعد الموعد المتوقّع.` },
        { q: `كيف تصل المواعيد المأخوذة برسائل ${I('Instagram')} أو ${I('WhatsApp')} إلى جدول المواعيد؟`, a: `يُدخل الاستقبال الموعد في جدول المواعيد مع ذكر المصدر «رسالة»؛ وتُعرف الزبونة برقم هاتفها. وحسب ما تسمح به كل خدمة مراسلة لحساب مهني، يمكن أن يصل الطلب أيضاً مباشرة إلى قائمة للمعالجة؛ ويُتحقَّق من ذلك مشروعاً بمشروع. ويستطيع الذكاء الاصطناعي تحضير مسودة ردّ بالأوقات الشاغرة من جدول المواعيد الحقيقي، يقرؤها شخص ويرسلها.` },
        { q: 'ماذا تحفظ بطاقة الزبونة، ومن يستطيع قراءتها؟', a: `الاسم، ورقم الهاتف، والتفضيلات، وتاريخ الزيارات الذي تملؤه الوصولات، والباقات، وملاحظات مؤرَّخة وموقَّعة (تركيبة صبغة، وما أبلغت عنه الزبونة). والصلاحيات تُحدَّد لكل حقل: مثلاً، الاستقبال لا يقرأ الملاحظات، ويمكن إخفاء رقم الهاتف عن الموظفات. وتُسجَّل موافقة الزبونة بتاريخها، وتستطيع أن تسأل عمّا يُحفظ عنها، وبطاقتها قابلة للتصدير؛ والجانب القانوني خارج إطار هذه الصفحة.` },
        { q: 'كيف يعمل صندوق صالون التجميل في هذا البرنامج؟', a: `يُفتح الوصل من الموعد، بالخدمات المنجزة وموظفة كل واحدة منها؛ ويضيف الاستقبال منتَجاً أو خدمة، وحصة الباقة تُسحب من الباقة بدل أن تُدفع. وللوصل حالات (مفتوح، ومدفوع، وملغى) وطريقة دفع واحدة أو أكثر. وعند الإقفال، تُظهر أعداد اليوم الوصولات المفتوحة والخدمات المنجزة دون وصل، ويُقارن عدّ ما في الدرج بما تنتظره الوصولات. ولا تعطي هذه الصفحة أي مبلغ.` },
        { q: 'كيف نتابع باقة من عشر حصص؟', a: `كعدد: حصص مشتراة، ومستعملة، ومتبقية، وكل حصة مستعملة تأتي من وصل بتاريخها وخدمتها وموظفتها. ويظهر العدد في البطاقة، وعند الصندوق، وعلى هاتف الموظفة؛ ويقترح البرنامج التجديد حين يبقى عدد الحصص الذي تحدّدونه (حصتان في مثال الصفحة)، ويُظهر الباقات التي يقترب تاريخ صلاحيتها.` },
        { q: 'كيف نسيّر باقة العروس؟', a: `كمشروع صغير: عند الحجز، ينشئ البرنامج التجربة في تاريخ مقترح حسب أجلكم، وآخر أجل لقائمة المرافقات، والتذكيرات، وأوقات يوم العرس، موظفةً بموظفة وغرفةً بغرفة؛ وهذه الأوقات مغلقة في جدول المواعيد. وتذهب ملاحظات التجربة إلى بطاقة العروس. وفي مثال الصفحة، باقة حُجزت يوم ${I('10/03/2027')} ليوم ${I('12/06/2027')} تكون تجربتها يوم ${I('15/05/2027')} وقائمة المرافقات يوم ${I('29/05/2027')}.` },
        { q: 'كيف نتابع المنتجات المبيعة وتلك المستعملة في الغرف؟', a: `بمخزونين يُتابَع كل منهما على حدة: مخزون البيع، الذي يخرج منه المبيع عبر الوصل، ومخزون الغرف، الذي يخرج منه المستعمل عبر الخدمة المنجزة أو عبر إدخال من الموظفة. ونقل منتَج من البيع إلى الغرفة حركة مسجّلة. وحدّ لكل منتَج ينبّه قبل النفاد، والجرد يُجرى على الهاتف. وأدوات المخزون مذكورة هنا، دون ترتيب: [برامج تسيير المخزون في الجزائر](${L.listStock}).` },
        { q: 'ما فائدة الذكاء الاصطناعي في برنامج صالون التجميل؟', a: `تحضير مسودة ردّ على رسالة تطلب مكاناً، بالأوقات الشاغرة من جدول المواعيد الحقيقي؛ واقتراح ترتيب بين زبونات قائمة الانتظار حين يتحرّر مكان؛ والإجابة عن سؤال من البيانات مع ذكر البطاقات. والذكاء الاصطناعي لا يحجز أي موعد، ولا يلغي شيئاً، ولا يرسل أي رسالة من تلقاء نفسه: شخص يؤكّد. ويمكن نشر نموذج لغوي خاص على خوادم مؤسستكم أو في أوروبا.` },
        { q: 'من يستطيع تطوير برنامج لصالون التجميل في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لصالونكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد الصالونات، والحجز عبر الإنترنت، وتطبيق الموظفات، وباقات العروس، والمخزون، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على الدليل، وجدول المواعيد مع قفله، وبطاقة الزبونة، والوصل. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'ينبغي أن يكون لكل موعد مدّته الحقيقية، وموظفته، وغرفته، يعرفها الجميع.' },
      { after: 7, text: 'الوصل الذي يُعدّ ممّا أُنجز فعلاً لا يتوقّف على ذاكرة أحد.' },
    ],
    cta: { eyebrow: 'برنامج صالون التجميل الخاص بكم', title: 'لنتحدث عن خدماتكم، وجدول مواعيدكم، وصندوقكم', body: `أرسلوا ثلاثة أسطر: نوع الصالون وعدد الموظفات والغرف، والطريقة التي تُتابَع بها المواعيد والباقات والصندوق اليوم، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.planity, kind: 'الحجز', name: 'إنشاء مقابل Planity في الجزائر سنة 2027' },
      { href: L.kine, kind: 'الصحة', name: 'برنامج العلاج الطبيعي: الحصص الموصوفة، والتقييم، وجدول المواعيد' },
      { href: L.pressing, kind: 'الخدمات', name: 'برنامج محل التنظيف الجاف: الوصولات، وتتبّع القطع، والاستلام' },
      { href: L.fidelite, kind: 'الوفاء', name: 'برنامج الوفاء: النقاط، والصندوق، والتواصل' },
      { href: L.caisse, kind: 'الصندوق', name: 'جلسات الصندوق: رصيد البداية، والعدّ، والفارق' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel salon de beauté, logiciel institut de beauté, logiciel gestion salon de beauté, logiciel salon de coiffure, logiciel de caisse salon de beauté, application salon de beauté, logiciel esthéticienne, logiciel salon de beauté algérie, logiciel salon de beauté 2027, logiciel barbier, agenda salon de coiffure, agenda par employée et par cabine, verrou contre la double réservation, battement entre deux rendez-vous, durée des prestations, rendez-vous instagram whatsapp salon, rappel de rendez-vous, liste d'attente salon, fiche cliente salon de beauté, formule de couleur, droits par rôle, ticket de caisse salon, clôture de caisse, forfait de séances, carte prépayée salon, forfait mariée, essai mariée, stock comptoir et cabine, tableau de bord gérante salon, meilleur logiciel salon de beauté, qui peut développer un logiciel de salon de beauté en Algérie, beauty salon software Algeria, hair salon software, salon booking agenda, برنامج صالون التجميل, برنامج صالون الحلاقة, تطبيق صالون التجميل, باقة العروس";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
