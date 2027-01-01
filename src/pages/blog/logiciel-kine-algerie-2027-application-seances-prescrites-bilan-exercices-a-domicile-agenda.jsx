import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda.mjs';

const SLUG = 'logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda';
const FIGURES = ['parcours', 'compteur', 'agenda', 'bilan', 'programme'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  listMed: '/logiciels-cabinet-medical-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  listResa: '/sites-reservation-en-ligne-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  resa: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel kiné · Prescription en séances, compteur, agenda par praticien et par table, bilan, application patient, exercices à domicile, séances à domicile · Algérie · 2027', title: 'Logiciel kiné en Algérie (2027) : une application pour les séances prescrites, le bilan, les exercices à domicile et l’agenda, et comment elle est construite',
    dek: 'Logiciel kiné en Algérie : ce que fait un logiciel de gestion de cabinet de kinésithérapie quand personne ne sait combien de séances il reste à un patient, que la feuille d’exercices se perd le deuxième jour et que deux praticiens réservent la même table. La prescription enregistrée comme un nombre de séances ; le compteur des séances faites, manquées et restantes ; l’agenda par praticien et par table, en séries, avec liste d’attente et rappels ; le bilan dans des champs choisis par le praticien, mesuré au début, au milieu et à la fin ; l’application kiné du patient, avec le programme d’exercices à domicile du cabinet ; la tournée des séances à domicile ; la feuille de présence et la synthèse en PDF ; la confidentialité ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '19 min de lecture', author: 'Symloop', about: ['Logiciel kiné', 'Application kiné', 'Logiciel kinésithérapeute', 'Logiciel gestion cabinet kiné', 'Logiciel bilan kiné', 'Application kinésithérapie', 'Application kiné à domicile', 'Application kiné exercice', 'Compteur de séances prescrites', 'Programme d’exercices à domicile'],
    intro: [
      `**Logiciel kiné : c’est un outil qui transforme une prescription en un nombre de séances à compter, et qui suit le patient entre deux séances.** Il tient le dossier du patient, la prescription, le bilan de départ, l’agenda des séances par praticien et par table, le compteur des séances faites, manquées et restantes, le programme d’exercices à domicile envoyé sur le téléphone du patient, le bilan de fin, puis la synthèse pour le médecin prescripteur.`,
      `Cette page s’adresse aux kinésithérapeutes qui dirigent un cabinet de kinésithérapie ou de rééducation fonctionnelle en Algérie, seuls ou à plusieurs, avec ou sans séances à domicile, et qui veulent faire construire leur outil : un logiciel pour le cabinet et une application mobile pour les patients. Vous avez peut-être cherché « logiciel kiné », « application kiné », « application kiné à domicile », « application kiné exercice », « application kinésithérapie », « logiciel gestion cabinet kiné », « logiciel bilan kiné » ou « logiciel kinésithérapeute ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Elle ne donne aucun conseil médical : aucun exercice pour aucune pathologie, aucun protocole, aucun nombre de séances pour aucun cas, aucune promesse de résultat. Les règles de prise en charge, les conventions, les tarifs, le droit des données de santé et toute question juridique ou fiscale sortent de son cadre. Elle ne nomme aucun produit et ne donne aucun prix ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Six scènes d’un cabinet de kinésithérapie, construites pour l’exemple', body: [
        `Voici un cabinet construit pour l’exemple : deux kinés, deux tables, une salle d’exercice, un accueil, et quelques patients vus à domicile. Tout est inventé ; ce sont des exemples construits. Un praticien ou une praticienne y reconnaîtra pourtant plus d’une semaine.`,
      ], list: [
        `**La demi-heure vide.** L’agenda est un cahier. Un patient ne vient pas à 09:30 ; personne ne l’a su avant, la table reste libre, et le patient de la liste d’attente, qui aurait pu venir, n’a jamais été appelé.`,
        `**« Il me reste combien de séances ? »** La question arrive à l’accueil. La réponse est sur une carte cartonnée, en croix au stylo, ou dans la tête du praticien. On compte, on se trompe d’une, et la dernière séance arrive sans que le bilan de fin soit prévu.`,
        `**La feuille d’exercices perdue le deuxième jour.** Le patient repart avec une photocopie. Le lendemain, il ne la retrouve plus ; à la séance suivante, personne ne sait ce qu’il a fait chez lui, ni s’il l’a fait.`,
        `**Deux praticiens, une table, la même heure.** Chacun a noté son patient dans son propre carnet. À 10:00, deux patients attendent la même table.`,
        `**La tournée faite de mémoire.** Le praticien qui voit des patients à domicile garde les adresses dans son téléphone et l’ordre dans sa tête. Une séance faite chez un patient est notée le soir, si elle est notée.`,
        `**Le bilan sur une feuille volante.** Le bilan de départ a été écrit sur une feuille. À la dernière séance, il faut le comparer au bilan de fin ; la feuille est introuvable.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de métier. Elles viennent de ce que la prescription n’existe nulle part comme un nombre à suivre, et de ce que rien ne relie le cabinet au patient entre deux séances. Un logiciel kiné construit autour de ces deux idées change ces six scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : une prescription devient un compteur, et le programme part sur le téléphone du patient', body: [
        `Un logiciel kiné, ou logiciel de gestion de cabinet de kinésithérapie, est un outil partagé par l’accueil, les praticiens et le titulaire du cabinet, avec une application pour les patients. Voici ce qu’il tient, du premier rendez-vous au dernier.`,
      ], list: [
        `**Le dossier du patient :** son identité, son téléphone, ses rendez-vous, ses documents, et les notes de chaque séance, visibles par les praticiens seulement.`,
        `**La prescription, enregistrée comme un nombre de séances :** la date, le prescripteur, le document scanné, et le nombre de séances prescrites, qui devient le compteur.`,
        `**Le bilan de départ,** dans des champs choisis par le praticien.`,
        `**Les séances réservées et décomptées :** faites, manquées, restantes, avec un signal avant la fin de la série.`,
        `**Le programme d’exercices à domicile,** composé par le praticien à partir des exercices du cabinet, envoyé sur le téléphone du patient, avec une coche quand c’est fait.`,
        `**Le bilan de fin,** dans les mêmes champs, pour comparer.`,
        `**La synthèse pour le médecin prescripteur,** générée depuis le dossier en PDF.`,
      ], after: [
        `**Comment il est construit :** un écran pour l’accueil et le bureau ; une tablette ou un téléphone pour le praticien, qui marche sans réseau pendant une séance à domicile ; une application iOS et Android pour le patient ; un compte par personne, des rôles et la trace de chaque changement ; vos champs de bilan, vos exercices et vos durées de séance en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel kiné du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre cabinet se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Ce que le logiciel garde : un dossier qui suit la prescription, de la première séance à la synthèse', body: [
        `C’est le choix qui sépare un agenda d’un vrai logiciel kiné. L’agenda dit qui vient quand ; le dossier dit où en est chaque prescription, ce qui a été mesuré, et ce que le patient a fait chez lui.`,
        `**Le dessin suit un patient construit pour l’exemple : six étapes qui s’allument à tour de rôle et, à côté, ce que le dossier contient à chacune.**`,
      ], visual: 'parcours', after: [
        `Le patient, les dates et les valeurs du dessin sont inventés. Voici ce que le modèle de données garde.`,
      ], ordered: [
        `**Le patient :** un code, un nom, un téléphone, une adresse si des séances ont lieu à domicile, et la langue préférée pour les messages.`,
        `**La prescription :** sa date, le prescripteur, le document scanné, le nombre de séances prescrites, et la série de rendez-vous qui en découle. Une nouvelle prescription ouvre une nouvelle série ; l’ancienne reste dans l’historique.`,
        `**Les séances :** chacune rattachée à une prescription, avec son état (prévue, faite, manquée, annulée), le praticien, la table ou la salle, et une note courte.`,
        `**Les bilans :** les champs choisis par le praticien, leurs valeurs, la date et l’auteur de chaque mesure.`,
        `**Le programme à domicile :** les exercices choisis dans la bibliothèque du cabinet, avec leurs répétitions et leur fréquence, et les coches et les notes du patient.`,
        `**Les messages et les documents :** ce qui a été envoyé au patient, quand et par quel canal, la feuille de présence et la synthèse.`,
      ] },
      { heading: 'Le compteur de séances : prescrites, faites, manquées, restantes', body: [
        `« Il me reste combien de séances ? » La question ne devrait demander aucun calcul. Dans le logiciel, la prescription porte un nombre ; chaque séance faite le diminue ; chaque absence est comptée à part.`,
        `**Faites avancer les rendez-vous d’une série : le dessin compte les séances faites, les absences et les séances restantes, et montre quand le signal de fin de série apparaît.**`,
      ], visual: 'compteur', after: [
        `Dans cet exemple construit, la prescription compte 12 séances et le patient manque deux rendez-vous. Ces nombres sont choisis pour le dessin ; ce ne sont ni des mesures, ni un nombre de séances à suivre. Voici comment le compteur est construit.`,
      ], ordered: [
        `**Le nombre de séances prescrites est saisi une fois,** avec la prescription, par l’accueil ou le praticien.`,
        `**Une séance n’est décomptée que si elle est faite,** c’est-à-dire validée par le praticien avec sa note. Un rendez-vous manqué ou annulé ne la consomme pas.`,
        `**Les absences sont comptées à part,** par patient, et ce qui suit une absence (un appel, un message, rien) est un réglage du cabinet.`,
        `**Le signal de fin de série** apparaît quand il reste le nombre de séances que vous choisissez ; l’accueil prévoit le bilan de fin et le patient en est informé.`,
        `**Le patient voit son compteur** dans son application : séances faites, séances restantes, prochain rendez-vous.`,
        `**Une séance validée par erreur se corrige,** et la correction garde la valeur d’avant, l’auteur, l’heure et la raison.`,
      ] },
      { heading: 'La note de séance : courte, structurée, écrite pendant la séance', body: [
        `Une note qui prend dix minutes ne sera pas écrite. Celle du logiciel tient en quelques gestes, parce que l’essentiel est déjà rempli.`,
      ], list: [
        `**Déjà rempli :** la date, l’heure, le praticien, la table ou la salle, et le rang de la séance dans la série (« séance 7 sur 12 »).`,
        `**À cocher :** ce qui a été fait, choisi dans la liste des actes et des techniques que le cabinet a lui-même saisie. Le logiciel ne propose aucune technique.`,
        `**À noter si le praticien le décide :** une valeur suivie entre deux bilans, par exemple la douleur sur une échelle de 0 à 10, telle que le patient la donne.`,
        `**Un commentaire libre,** tapé ou dicté.`,
        `**La présence du patient,** signée sur la tablette ou cochée par le praticien ; c’est elle qui remplit la feuille de présence.`,
        `**Une note validée ne se modifie plus sans trace :** un ajout crée une ligne datée.`,
      ], after: [
        `Les notes de séance sont des données de santé. Qui les voit, et comment elles sont protégées, se décide à la construction ; une section plus bas en parle.`,
      ] },
      { heading: 'L’agenda : par praticien et par table, en séries, avec une liste d’attente', body: [
        `Dans un cabinet de kinésithérapie, un rendez-vous occupe deux choses à la fois : un praticien et un lieu, que ce soit une table, une salle d’exercice ou un appareil. Un agenda qui ne connaît que les praticiens laisse passer le conflit de la table.`,
        `**Choisissez une situation : le dessin montre la journée de deux praticiens sur deux tables et une salle, et ce que fait le logiciel quand un patient annule ou ne vient pas, quand deux praticiens veulent la même table, ou quand une prescription est posée en série.**`,
      ], visual: 'agenda', after: [
        `Les praticiens, les patients et les heures du dessin sont inventés. Le détail technique d’une réservation qui ne prend jamais deux fois le même créneau (verrou, tenue, liste d’attente, rappels) a sa page : [même créneau réservé deux fois](${L.resa}). Voici comment l’agenda d’un cabinet de kinésithérapie est construit.`,
      ], ordered: [
        `**Des ressources :** les praticiens, et les lieux et appareils que vous déclarez. Un rendez-vous n’est créé que si toutes ses ressources sont libres.`,
        `**Des durées de séance en réglages,** par type de séance, et par praticien si besoin.`,
        `**Une série en une fois :** l’accueil choisit les jours, l’heure, le praticien et la table ; le logiciel crée les rendez-vous de la prescription, signale ceux qui tombent sur un créneau pris, un jour de fermeture ou un congé, et propose une autre date.`,
        `**Une liste d’attente :** un créneau libéré est proposé aux patients qui attendent, par message, dans l’ordre que vous choisissez ; le premier qui accepte le prend.`,
        `**Des rappels la veille,** par SMS, WhatsApp ou notification, avec une réponse possible pour confirmer ou annuler.`,
        `**Les absences comptées,** par patient et par semaine, pour que le cabinet voie combien de créneaux elles laissent vides.`,
        `**La réservation en ligne par le patient,** si vous la voulez, sur les créneaux que vous ouvrez.`,
      ] },
      { heading: 'Le bilan : des champs choisis par le praticien, mesurés au début, au milieu et à la fin', body: [
        `Le bilan sur une feuille volante ne se compare à rien. Dans le logiciel, le bilan est un formulaire que le praticien compose lui-même, une fois, puis remplit à chaque mesure ; les valeurs se rangent côte à côte et se tracent.`,
        `**Le dessin montre un bilan construit pour l’exemple : trois champs, trois mesures chacun, et trois courbes qui se tracent.**`,
      ], visual: 'bilan', after: [
        `Les champs et les valeurs du dessin sont inventés ; ce ne sont ni des résultats, ni des valeurs à attendre. **Le logiciel enregistre ce que le praticien saisit ; il n’interprète pas, ne diagnostique pas et ne propose aucun traitement.** Voici comment le bilan est construit.`,
      ], ordered: [
        `**Des modèles de bilan,** composés par le praticien : des champs numériques avec leur unité (une échelle, des degrés, un score), des listes de choix, du texte libre, une photo ou un schéma si le cabinet le souhaite.`,
        `**Des moments de mesure** choisis par le praticien, par exemple au début, à mi-parcours et à la fin ; le logiciel rappelle le bilan prévu à la séance concernée.`,
        `**Chaque valeur garde sa date et son auteur,** et rien ne s’écrase : une correction crée une nouvelle ligne.`,
        `**Les courbes et le tableau côte à côte,** pour que le praticien lise l’évolution des valeurs qu’il a lui-même saisies.`,
        `**Le bilan de fin alimente la synthèse,** avec la conclusion écrite par le praticien.`,
        `**Aucune règle clinique dans le code :** pas de seuil qui déclenche un conseil, pas de score calculé à la place du praticien.`,
      ] },
      { heading: 'L’application kiné du patient : le programme d’exercices du cabinet, sur son téléphone', body: [
        `La feuille photocopiée se perd ; le téléphone, rarement. L’application du patient emporte le programme que le praticien a fixé, et rapporte ce que le patient a fait. C’est la partie que l’on cherche sous les noms d’application kiné à domicile ou d’application kiné exercice.`,
        `**Cochez les exercices de la semaine que le patient a faits : le dessin montre son téléphone, et ce que le praticien voit avant la prochaine séance.**`,
      ], visual: 'programme', after: [
        `Les exercices A, B et C du dessin sont des noms de remplacement : la page ne décrit aucun exercice réel. **La bibliothèque d’exercices est le contenu du cabinet :** ses vidéos, ses dessins et ses consignes, enregistrés et validés par ses praticiens. Symloop ne fournit aucune bibliothèque médicale d’exercices ; le logiciel sert à la ranger, à la composer en programmes et à l’envoyer. Le détail technique : [application hors ligne](${L.horsligne}) et [quel canal pour quel message](${L.notifications}). Voici comment l’application est construite.`,
      ], ordered: [
        `**Le programme est composé par le praticien,** à partir de la bibliothèque du cabinet : le nom de l’exercice, la vidéo ou le dessin, les répétitions, la fréquence, les jours.`,
        `**Le patient coche quand c’est fait,** et peut noter une douleur sur une échelle après l’exercice, si le praticien a ajouté ce champ.`,
        `**Un message au cabinet,** pour une question ; le cabinet choisit qui répond et dans quel délai, et le dit dans l’application.`,
        `**Des rappels,** à l’heure choisie par le patient, les jours prévus.`,
        `**L’application marche hors ligne :** les vidéos déjà téléchargées se lisent sans réseau, et les coches sont gardées sur le téléphone puis envoyées quand le réseau revient.`,
        `**Le praticien voit l’assiduité avant la séance :** exercices cochés sur exercices prévus, notes du patient, messages ; il décide de la suite.`,
        `**Le patient voit aussi son compteur** et son prochain rendez-vous, et reçoit ses documents.`,
        `**Une connexion simple :** le numéro de téléphone et un code reçu par SMS, en arabe ou en français.`,
      ] },
      { heading: 'Les séances à domicile : la tournée du jour sur un téléphone', body: [
        `Les praticiens qui voient des patients chez eux travaillent loin de l’accueil, souvent avec un réseau faible. Le logiciel leur met la journée dans la poche, et ne leur demande pas de réseau pour noter.`,
      ], list: [
        `**La tournée du jour :** les patients, les adresses, l’ordre de passage, que le praticien choisit ou que le logiciel propose selon la distance, et un lien vers la carte.`,
        `**Le dossier utile sur place :** la prescription, le compteur, le dernier bilan et le programme en cours, gardés sur le téléphone pour la journée.`,
        `**La séance notée sur place, sans réseau :** la note, la présence signée par le patient sur le téléphone, l’heure d’arrivée et de départ.`,
        `**L’envoi plus tard, sans doublon :** quand le réseau revient, le téléphone envoie ce qu’il a gardé, une seule fois, avec un état visible (« tout est envoyé » ou « 3 en attente »).`,
        `**Un message au patient suivant,** si le praticien est en retard.`,
        `**Un téléphone perdu se coupe à distance :** les données gardées dessus sont chiffrées, et l’accès est retiré depuis le bureau.`,
      ], after: [
        `Comment une application garde des données sans réseau et les envoie sans doublon : [application hors ligne et synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Les documents : feuille de présence et synthèse de fin de traitement, en PDF', body: [
        `Les documents qu’un cabinet recopie à la main se génèrent depuis le dossier, parce que tout y est déjà.`,
      ], list: [
        `**La feuille de présence :** les dates des séances faites, le praticien, et la signature du patient à chaque séance, sur une page, à l’en-tête du cabinet.`,
        `**La synthèse de fin de traitement :** les séances faites et manquées, les valeurs des bilans aux trois moments, la courbe, et la conclusion écrite par le praticien.`,
        `**L’envoi au médecin prescripteur,** par un lien sécurisé à durée limitée ou sur papier, au choix du cabinet.`,
        `**Les modèles de documents sont ceux du cabinet :** le logiciel les remplit, le praticien les relit avant de les signer.`,
        `**L’arabe ou le français,** selon le destinataire.`,
      ], after: [
        `**Paiement par un tiers : le côté technique seulement.** Quand une partie des séances est prise en charge par un organisme, le logiciel peut produire les documents que le cabinet lui décrit, et noter qui paie. Les règles de remboursement, les conventions avec les organismes de sécurité sociale, les tarifs et la liste des documents qu’ils exigent sortent du cadre de cette page ; ils se voient avec ces organismes et votre conseil.`,
      ] },
      { heading: 'La confidentialité, comme un sujet de construction', body: [
        `Un cabinet de kinésithérapie garde des données de santé. Leur protection ne se rajoute pas à la fin : elle se décide dans le modèle de données, les écrans et l’hébergement.`,
      ], list: [
        `**Qui voit quoi :** l’accueil voit l’agenda, les coordonnées et le compteur, pas les notes cliniques ni les bilans ; un praticien voit les dossiers de ses patients, ou de tous si le cabinet le décide ; le titulaire règle les droits.`,
        `**Le patient ne voit que ses propres données** dans l’application, après connexion.`,
        `**Un journal d’accès :** qui a ouvert quel dossier, et quand ; qui a changé quoi, avec la valeur d’avant.`,
        `**Le chiffrement** des échanges, et des données stockées sur le serveur et sur les téléphones.`,
        `**Des sauvegardes et une restauration testée,** à une fréquence écrite, avec un essai de restauration fait pour de vrai.`,
        `**L’hébergement,** c’est-à-dire l’endroit où se trouvent les données, se décide par écrit avec le cabinet.`,
      ], after: [
        `Les obligations légales qui s’appliquent aux données de santé sont à vérifier avec le conseil du cabinet. Le détail technique des droits et du journal : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'L’intelligence artificielle, à petite dose : dicter la note de séance', body: [
        `L’IA a une place modeste dans un logiciel kiné, et c’est une bonne place : faire gagner du temps sur l’écriture, sans toucher aux décisions.`,
      ], list: [
        `**La dictée de la note :** le praticien parle à la fin de la séance ; le logiciel propose un brouillon de note dans les champs prévus ; le praticien le corrige et le valide.`,
        `**Un résumé du dossier** avant une séance, à partir des notes déjà écrites, que le praticien lit comme un brouillon.`,
        `**L’IA ne décide jamais d’un traitement,** ne choisit aucun exercice, et n’écrit rien dans le dossier sans validation.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs du cabinet ou en Europe, pour que les notes ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}).`,
      ] },
      { heading: 'Ce que voit le titulaire du cabinet : des séances, des absences et des séries', body: [
        `Le titulaire veut savoir chaque semaine comment tourne le cabinet, sans ouvrir l’agenda. Les chiffres utiles se comptent en séances et en taux, pas en montants.`,
      ], list: [
        `**Les séances faites par semaine,** par praticien et par lieu.`,
        `**Le taux d’absence,** par semaine et par créneau horaire.`,
        `**Les séries qui se terminent cette semaine,** avec les bilans de fin à prévoir.`,
        `**Les créneaux perdus :** libérés et non repris par la liste d’attente.`,
        `**L’assiduité aux programmes à domicile,** en moyenne et par praticien, pour repérer les programmes que personne n’ouvre.`,
        `**Les bilans en retard :** prévus et non saisis.`,
      ], after: [
        `Chaque chiffre a une définition écrite, et l’écran dit à quelle heure il a été calculé.`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Un cabinet ne change pas d’outil en une semaine. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos types de séance, vos lieux et vos modèles de bilan d’abord,** listés avec les praticiens et l’accueil.`,
        `**Une première version :** le dossier du patient, la prescription et son compteur, l’agenda par praticien et par table avec les séries, la note de séance et le bilan. Elle se montre en quelques démonstrations, sur des patients d’exemple.`,
        `**Un essai sur quelques semaines,** avec le cahier à côté pour comparer.`,
        `**Ensuite :** l’application du patient avec le programme à domicile, les rappels et la liste d’attente.`,
        `**Plus tard :** la tournée à domicile, la synthèse générée, la dictée, plusieurs cabinets.`,
        `**Les patients en cours** sont saisis une fois, au démarrage, avec le nombre de séances déjà faites ; les dossiers clos restent sur papier.`,
      ], after: [
        `**Le cahier s’arrête à une date.** À partir de ce jour, chaque rendez-vous entre dans le logiciel. Sans cette règle, deux agendas vivent côte à côte, et l’un des deux est faux.`,
      ] },
      { heading: 'Logiciel kiné du marché ou logiciel sur mesure : quand chacun a du sens', body: [
        `La réponse honnête dépend de votre cabinet, pas d’un principe.`,
      ], list: [
        `**Un logiciel du marché suffit** si son agenda gère les tables et les séries, si son compteur suit vos prescriptions, si ses bilans acceptent vos champs, s’il parle arabe et français, et si vos données restent à vous.`,
        `**Un logiciel sur mesure a du sens** quand votre organisation (plusieurs praticiens, des séances à domicile, plusieurs cabinets), vos bilans ou vos liaisons avec d’autres outils sortent de ce qu’un produit prévoit.`,
        `**Il a aussi du sens** quand l’application du patient, avec votre propre bibliothèque d’exercices, fait partie de la manière dont le cabinet travaille, et que vous voulez décider de ce qu’elle montre.`,
        `**Dans les deux cas,** essayez sur une vraie journée : posez une série, annulez un rendez-vous, coupez le réseau pendant une séance à domicile, et regardez ce que le patient reçoit.`,
      ] },
      { heading: 'Trois erreurs à éviter', body: [
        `Les logiciels de cabinet abandonnés se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Une note de séance plus longue que la séance.** Trop de champs, et les praticiens écrivent le soir, ou plus du tout. Le remède : l’essentiel pré-rempli, quelques cases, un commentaire libre.`,
        `**Un compteur que personne ne valide.** Si les séances ne sont pas validées à la fin de chacune, le compteur ment, et la question « combien m’en reste-t-il ? » revient à l’accueil. Le remède : une séance validée en un geste, et rien n’est décompté sans elle.`,
        `**Une application patient vide.** Sans les vidéos ni les dessins du cabinet, le programme se réduit à une liste de noms, et les patients cessent de l’ouvrir. Le remède : enregistrer la bibliothèque du cabinet avant de lancer l’application.`,
      ], after: [
        `Aucune de ces erreurs ne tient au code. Elles se règlent par des choix faits avant la mise en service, avec les praticiens et l’accueil.`,
      ] },
      { heading: 'Les meilleurs logiciels et sociétés pour un cabinet de kinésithérapie en Algérie : où regarder', body: [
        `Quel est le meilleur logiciel kiné, et quelle société peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de votre cabinet, de vos patients et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Logiciels pour cabinet médical en Algérie](${L.listMed})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Sites et outils de réservation en ligne en Algérie](${L.listResa})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de kinésithérapie : elles servent à situer les logiciels de cabinet médical, les outils de réservation et les sociétés qui construisent des logiciels et des applications. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Comment se pose une série de séances ?** Demandez à le voir devant vous, pour une prescription de votre choix.`,
        `**Le compteur suit-il les séances faites, manquées et restantes ?** Validez une séance, marquez une absence, et regardez le compteur.`,
        `**L’agenda refuse-t-il deux rendez-vous sur la même table ?** Essayez.`,
        `**Les champs du bilan sont-ils des réglages ?** Demandez à en ajouter un devant vous.`,
        `**L’application du patient marche-t-elle hors ligne ?** Coupez le réseau, cochez un exercice, puis rallumez.`,
        `**Qui fournit les vidéos d’exercices ?** Elles doivent être les vôtres, et rester à vous.`,
        `**Qui voit les notes de séance ?** Connectez-vous avec un compte d’accueil et regardez.`,
        `**Que produit le logiciel en fin de traitement ?** Demandez à voir une synthèse sur un patient d’exemple.`,
        `**Peut-on modifier une note validée sans trace ?** Essayez.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre cabinet de kinésithérapie', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un cabinet de kinésithérapie, Symloop part de votre agenda, de vos prescriptions et de vos patients : la série posée en une fois sur le bon praticien et la bonne table, le compteur des séances, la note de séance, le bilan dans vos champs, l’application du patient avec votre bibliothèque d’exercices, la tournée à domicile hors ligne et le tableau du titulaire. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre cabinet. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le mobile, le web et l’IA dans la même équipe.** La même équipe construit l’écran de l’accueil, l’application du praticien, l’application du patient et le tableau de bord web. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Un accompagnement dans la durée.** Après la livraison, Symloop accompagne ses clients dans la durée.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel kiné Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre cabinet. Les écrans, les rôles, les modèles de bilan, les canaux de message, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour vos patients ou une plateforme web pour votre cabinet de kinésithérapie ou votre réseau de cabinets, en Algérie ou depuis l’étranger. Si un logiciel kiné du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel de gestion de cabinet médical](${L.cabinet}), [réservation en ligne sans double réservation](${L.resa}), [notifications](${L.notifications}).`,
        `Pour en parler, trois lignes suffisent : le nombre de praticiens et de tables, si vous faites des séances à domicile, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel kiné ?', a: `C’est un outil qui transforme une prescription en un nombre de séances à compter, et qui suit le patient entre deux séances. Il tient le dossier du patient, la prescription, l’agenda par praticien et par table, le compteur des séances faites, manquées et restantes, la note de chaque séance, les bilans dans des champs choisis par le praticien, le programme d’exercices à domicile envoyé sur l’application du patient, puis la synthèse pour le médecin prescripteur. On le cherche aussi sous les noms de logiciel kinésithérapeute ou de logiciel gestion cabinet kiné.` },
        { q: 'Quelle différence entre un logiciel kiné et un logiciel de cabinet médical ?', a: `Les deux tiennent un agenda et un dossier patient. Le cabinet de kinésithérapie ajoute la prescription comptée en séances, l’agenda par table et par salle en plus du praticien, les séries de rendez-vous, les bilans répétés et comparés, le programme d’exercices à domicile et souvent les séances chez le patient. Le côté cabinet médical a sa page : [logiciel de gestion de cabinet médical](${L.cabinet}).` },
        { q: 'Comment un logiciel compte-t-il les séances d’une prescription ?', a: `Le nombre de séances prescrites est saisi avec la prescription. Chaque séance validée par le praticien le diminue ; un rendez-vous manqué ou annulé ne le consomme pas et se compte à part. Le logiciel affiche à tout moment les séances faites, manquées et restantes, et lève un signal de fin de série quand il en reste le nombre que vous avez choisi, pour prévoir le bilan de fin.` },
        { q: 'Qu’est-ce qu’une application kiné à domicile, et que voit le patient ?', a: `C’est l’application iOS et Android que le patient installe. Il y voit le programme d’exercices fixé par son praticien (le nom de l’exercice, la vidéo ou le dessin enregistré par le cabinet, les répétitions, la fréquence), coche ce qu’il a fait, peut noter une douleur après l’exercice et écrire au cabinet. Il y voit aussi son compteur de séances et son prochain rendez-vous. L’application marche hors ligne et envoie les coches quand le réseau revient.` },
        { q: 'Le logiciel propose-t-il des exercices ou des protocoles ?', a: `Non. Les exercices, leurs vidéos et leurs consignes sont le contenu du cabinet, enregistré et validé par ses praticiens ; le logiciel les range, permet de les composer en programmes et de les envoyer. Il ne propose aucun exercice, aucun protocole et aucun nombre de séances, et cette page n’en donne aucun.` },
        { q: 'Comment se fait le bilan dans un logiciel kiné ?', a: `Le praticien compose ses modèles de bilan : des champs numériques avec leur unité (une échelle de douleur de 0 à 10, une amplitude en degrés, le score d’un test), des listes de choix, du texte. Il les remplit au moment qu’il choisit, par exemple au début, à mi-parcours et à la fin ; le logiciel garde chaque valeur avec sa date et son auteur, et trace les courbes. Il n’interprète pas les valeurs, ne pose aucun diagnostic et ne propose aucun traitement. On le cherche aussi sous le nom de logiciel bilan kiné.` },
        { q: 'Comment éviter que deux praticiens réservent la même table ?', a: `En déclarant les tables, les salles et les appareils comme des ressources de l’agenda, au même titre que les praticiens. Un rendez-vous n’est créé que si le praticien et le lieu sont libres à la fois ; sinon, le logiciel refuse et propose ce qui est libre à la même heure. Le détail technique d’une réservation qui ne prend jamais deux fois le même créneau : [même créneau réservé deux fois](${L.resa}).` },
        { q: 'Que peut faire le logiciel contre les créneaux perdus par les absences ?', a: `Il ne fait pas venir les patients ; il agit sur ce qui dépend de l’outil. Il envoie un rappel la veille avec une réponse possible pour annuler, propose tout créneau libéré à la liste d’attente, compte les absences par patient, et montre au titulaire les créneaux perdus chaque semaine. Chaque canal de message (SMS, WhatsApp, notification) demande une intégration avec un fournisseur et un compte au nom du cabinet : [quel canal pour quel message](${L.notifications}).` },
        { q: 'Le logiciel marche-t-il pendant une séance à domicile, sans réseau ?', a: `Il doit. Le téléphone du praticien garde la tournée et les dossiers utiles de la journée, enregistre la note et la signature du patient sans réseau, puis envoie tout quand le réseau revient, sans doublon et avec un état visible. C’est un point à vérifier pendant l’essai : coupez le réseau, notez une séance, puis rallumez. Le détail : [application hors ligne](${L.horsligne}).` },
        { q: 'Qui voit les notes de séance et les bilans ?', a: `Ce que vous décidez, écrit avant la construction. Le plus souvent, l’accueil voit l’agenda, les coordonnées et le compteur, pas les notes cliniques ni les bilans ; les praticiens voient les dossiers de leurs patients ; le patient ne voit que ses propres données. Chaque ouverture de dossier et chaque modification laissent une trace. Les obligations légales sur les données de santé sont à vérifier avec le conseil du cabinet.` },
        { q: 'Logiciel kiné du marché ou sur mesure : comment choisir ?', a: `Un logiciel du marché convient si son agenda gère les tables et les séries, si son compteur suit vos prescriptions, si ses bilans acceptent vos champs, s’il parle arabe et français et laisse vos données à vous. Le sur-mesure se justifie quand vos séances à domicile, vos bilans, votre réseau de cabinets, l’application du patient avec votre bibliothèque d’exercices ou vos liaisons avec d’autres outils sortent de ce qu’il prévoit. Dans les deux cas, essayez sur une vraie journée.` },
        { q: 'Qui peut développer un logiciel kiné en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre cabinet se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de praticiens, de lieux et de cabinets, l’application du patient et ses vidéos, les séances à domicile hors ligne, les modèles de bilan et de documents, les canaux de message, la dictée par IA et les liaisons avec d’autres logiciels ; il diminue quand la première version se limite au dossier, à la prescription et son compteur, à l’agenda et à la note de séance. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une prescription est un nombre : le logiciel le tient, pour que personne n’ait à compter des cases.' },
      { after: 7, text: 'Entre deux séances, le programme vit sur le téléphone du patient, pas sur une photocopie.' },
    ],
    cta: { eyebrow: 'Votre logiciel kiné', title: 'Parlons de votre agenda, de vos prescriptions et de vos patients', body: 'Envoyez trois lignes : le nombre de praticiens et de tables, si vous faites des séances à domicile, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste/', kind: '2027', name: 'Application d’orthophonie : exercices à la maison et écoute' },
      { href: '/blog/logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes/', kind: '2027', name: 'Logiciel psychologue : agenda, notes à part, rappels discrets' },
      { href: L.cabinet, kind: 'Cabinet médical', name: 'Logiciel de gestion de cabinet médical : agenda, dossier patient, qui voit quoi' },
      { href: L.resa, kind: 'Réservation', name: 'Même créneau réservé deux fois : créneaux, verrou, liste d’attente, rappels' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, file d’attente, conflits' },
      { href: L.notifications, kind: 'Messages', name: 'Notifications : push, SMS, WhatsApp, quel canal pour quel message' },
      { href: L.droits, kind: 'Droits', name: 'Rôles, droits et journal d’audit : qui voit quoi' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Physiotherapy software · Prescription in sessions, counter, diary by practitioner and table, assessment, patient app, home exercises, home visits · Algeria · 2027', title: 'Physiotherapy practice software in Algeria (2027): an app for prescribed sessions, the assessment, home exercises and the diary, and how it is built',
    dek: 'Physiotherapy practice software in Algeria (“logiciel kiné”): what physiotherapy practice management software does when nobody knows how many sessions a patient has left, the exercise sheet is lost by the second day and two practitioners book the same table. The prescription recorded as a number of sessions; the counter of sessions done, missed and left; the diary by practitioner and by table, in series, with a waiting list and reminders; the assessment in fields chosen by the practitioner, measured at the start, in the middle and at the end; the patient’s physiotherapy app, with the practice’s home exercise programme; the round of home visits; the attendance sheet and the PDF summary; confidentiality; and how the software is built.',
    publishedAt: 'December 2026', readTime: '19 min read', author: 'Symloop', about: ['Physiotherapy practice software', 'Physiotherapy app', 'Physiotherapist software', 'Physiotherapy practice management software', 'Physiotherapy assessment software', 'Physiotherapy patient app', 'Home physiotherapy app', 'Home exercise programme app', 'Prescribed session counter', 'Home exercise programme'],
    intro: [
      `**Physiotherapy practice software is a tool that turns a prescription into a number of sessions to count, and follows the patient between two sessions.** It holds the patient’s file, the prescription, the initial assessment, the diary of sessions by practitioner and by table, the counter of sessions done, missed and left, the home exercise programme sent to the patient’s phone, the final assessment, then the summary for the prescribing doctor.`,
      `This page is for physiotherapists who run a physiotherapy or functional rehabilitation practice in Algeria, alone or with others, with or without home visits, and who want their tool built: software for the practice and a mobile app for patients. You may have searched for “physiotherapy software”, “physiotherapy app”, “home exercise app” or “physiotherapy practice management software”, or their French versions (“logiciel kiné”, “application kiné”, “application kiné à domicile”, “application kiné exercice”, “application kinésithérapie”, “logiciel gestion cabinet kiné”, “logiciel bilan kiné”, “logiciel kinésithérapeute”). It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** It gives no medical advice: no exercise for any condition, no protocol, no number of sessions for any case, no promise of results. Coverage rules, agreements, tariffs, health-data law and every legal or tax question are outside its scope. It names no product and gives no price; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Six scenes from a physiotherapy practice, constructed for the example', body: [
        `Here is a practice constructed for the example: two physiotherapists, two tables, an exercise room, a reception desk, and a few patients seen at home. Everything is invented; these are constructed examples. A practitioner will still recognise more than one week in them.`,
      ], list: [
        `**The empty half hour.** The diary is a notebook. A patient does not come at 09:30; nobody knew beforehand, the table stays free, and the patient on the waiting list, who could have come, was never called.`,
        `**“How many sessions have I got left?”** The question reaches reception. The answer is on a card, in pen crosses, or in the practitioner’s head. Someone counts, gets it wrong by one, and the last session arrives without the final assessment being planned.`,
        `**The exercise sheet lost by the second day.** The patient leaves with a photocopy. The next day they cannot find it; at the next session, nobody knows what they did at home, or whether they did it.`,
        `**Two practitioners, one table, the same time.** Each wrote their patient in their own notebook. At 10:00, two patients are waiting for the same table.`,
        `**The round done from memory.** The practitioner who sees patients at home keeps the addresses in their phone and the order in their head. A session done at a patient’s home is written down in the evening, if it is written down.`,
        `**The assessment on a loose sheet.** The initial assessment was written on a sheet of paper. At the last session it must be compared with the final assessment; the sheet cannot be found.`,
      ], after: [
        `None of these scenes comes from a lack of skill. They come from the prescription existing nowhere as a number to follow, and from nothing linking the practice to the patient between two sessions. Physiotherapy software built around these two ideas changes these six scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: a prescription becomes a counter, and the programme goes onto the patient’s phone', body: [
        `Physiotherapy practice software, or physiotherapy practice management software, is a tool shared by reception, the practitioners and the practice owner, with an app for patients. Here is what it holds, from the first appointment to the last.`,
      ], list: [
        `**The patient’s file:** their identity, phone number, appointments, documents, and the notes of each session, visible to practitioners only.`,
        `**The prescription, recorded as a number of sessions:** the date, the prescriber, the scanned document, and the number of sessions prescribed, which becomes the counter.`,
        `**The initial assessment,** in fields chosen by the practitioner.`,
        `**Sessions booked and counted off:** done, missed, left, with a signal before the end of the series.`,
        `**The home exercise programme,** put together by the practitioner from the practice’s exercises, sent to the patient’s phone, with a tick when it is done.`,
        `**The final assessment,** in the same fields, to compare.`,
        `**The summary for the prescribing doctor,** generated from the file as a PDF.`,
      ], after: [
        `**How it is built:** a screen for reception and the office; a tablet or phone for the practitioner, working without network during a home visit; an iOS and Android app for the patient; one account per person, roles and a trace of every change; your assessment fields, your exercises and your session lengths as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf physiotherapy software is enough if it follows the way you work without detours. Software made for your practice is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'What the software keeps: a file that follows the prescription, from the first session to the summary', body: [
        `This is the choice that separates a diary from real physiotherapy software. The diary says who comes when; the file says where each prescription stands, what was measured, and what the patient did at home.`,
        `**The drawing follows a patient constructed for the example: six steps that light up in turn and, beside them, what the file holds at each one.**`,
      ], visual: 'parcours', after: [
        `The patient, dates and values in the drawing are invented. Here is what the data model keeps.`,
      ], ordered: [
        `**The patient:** a code, a name, a phone number, an address if sessions take place at home, and the preferred language for messages.`,
        `**The prescription:** its date, the prescriber, the scanned document, the number of sessions prescribed, and the series of appointments that follows from it. A new prescription opens a new series; the old one stays in the history.`,
        `**Sessions:** each tied to a prescription, with its state (planned, done, missed, cancelled), the practitioner, the table or room, and a short note.`,
        `**Assessments:** the fields chosen by the practitioner, their values, and the date and author of each reading.`,
        `**The home programme:** the exercises chosen from the practice’s library, with their repetitions and frequency, and the patient’s ticks and notes.`,
        `**Messages and documents:** what was sent to the patient, when and through which channel, the attendance sheet and the summary.`,
      ] },
      { heading: 'The session counter: prescribed, done, missed, left', body: [
        `“How many sessions have I got left?” The question should need no sums. In the software, the prescription carries a number; each session done lowers it; each missed appointment is counted separately.`,
        `**Move a series of appointments forward: the drawing counts sessions done, missed appointments and sessions left, and shows when the end-of-series signal appears.**`,
      ], visual: 'compteur', after: [
        `In this constructed example, the prescription has 12 sessions and the patient misses two appointments. These numbers are chosen for the drawing; they are neither measurements nor a number of sessions to follow. Here is how the counter is built.`,
      ], ordered: [
        `**The number of sessions prescribed is entered once,** with the prescription, by reception or the practitioner.`,
        `**A session is only counted off when it is done,** that is, validated by the practitioner with its note. A missed or cancelled appointment does not use one up.`,
        `**Missed appointments are counted separately,** per patient, and what follows a missed appointment (a call, a message, nothing) is a practice setting.`,
        `**The end-of-series signal** appears when the number of sessions you choose is left; reception plans the final assessment and the patient is told.`,
        `**The patient sees their counter** in their app: sessions done, sessions left, next appointment.`,
        `**A session validated by mistake can be corrected,** and the correction keeps the previous value, the author, the time and the reason.`,
      ] },
      { heading: 'The session note: short, structured, written during the session', body: [
        `A note that takes ten minutes will not be written. The software’s note takes a few taps, because the essentials are already filled in.`,
      ], list: [
        `**Already filled in:** the date, time, practitioner, table or room, and the session’s place in the series (“session 7 of 12”).`,
        `**To tick:** what was done, chosen from the list of procedures and techniques the practice entered itself. The software suggests no technique.`,
        `**To note if the practitioner decides to:** a value followed between two assessments, for example pain on a scale of 0 to 10, as the patient gives it.`,
        `**A free comment,** typed or dictated.`,
        `**The patient’s attendance,** signed on the tablet or ticked by the practitioner; it fills the attendance sheet.`,
        `**A validated note cannot be changed without a trace:** an addition creates a dated line.`,
      ], after: [
        `Session notes are health data. Who sees them, and how they are protected, is decided when the software is built; a section further down covers it.`,
      ] },
      { heading: 'The diary: by practitioner and by table, in series, with a waiting list', body: [
        `In a physiotherapy practice, an appointment takes up two things at once: a practitioner and a place, whether a table, an exercise room or a device. A diary that only knows practitioners lets the table conflict through.`,
        `**Choose a situation: the drawing shows the day of two practitioners on two tables and a room, and what the software does when a patient cancels or does not come, when two practitioners want the same table, or when a prescription is booked as a series.**`,
      ], visual: 'agenda', after: [
        `The practitioners, patients and times in the drawing are invented. The technical detail of booking that never takes the same slot twice (lock, hold, waiting list, reminders) has its own page: [the same slot booked twice](${L.resa}). Here is how a physiotherapy practice’s diary is built.`,
      ], ordered: [
        `**Resources:** the practitioners, and the places and devices you declare. An appointment is only created if all its resources are free.`,
        `**Session lengths as settings,** by type of session, and by practitioner if needed.`,
        `**A series in one go:** reception chooses the days, time, practitioner and table; the software creates the prescription’s appointments, flags those that fall on a taken slot, a closing day or a holiday, and offers another date.`,
        `**A waiting list:** a freed slot is offered to waiting patients by message, in the order you choose; the first to accept takes it.`,
        `**Reminders the day before,** by SMS, WhatsApp or notification, with a possible reply to confirm or cancel.`,
        `**Missed appointments counted,** per patient and per week, so the practice sees how many slots they leave empty.`,
        `**Online booking by the patient,** if you want it, on the slots you open.`,
      ] },
      { heading: 'The assessment: fields chosen by the practitioner, measured at the start, in the middle and at the end', body: [
        `An assessment on a loose sheet compares with nothing. In the software, the assessment is a form the practitioner designs once, then fills in at each reading; the values line up side by side and are drawn.`,
        `**The drawing shows an assessment constructed for the example: three fields, three readings each, and three curves that draw themselves.**`,
      ], visual: 'bilan', after: [
        `The fields and values in the drawing are invented; they are neither results nor values to expect. **The software records what the practitioner enters; it does not interpret, diagnose or suggest any treatment.** Here is how the assessment is built.`,
      ], ordered: [
        `**Assessment templates,** designed by the practitioner: numeric fields with their unit (a scale, degrees, a score), lists of choices, free text, a photo or a diagram if the practice wants one.`,
        `**Reading times** chosen by the practitioner, for example at the start, mid-way and at the end; the software reminds them of the assessment due at the session concerned.`,
        `**Each value keeps its date and author,** and nothing is overwritten: a correction creates a new line.`,
        `**Curves and table side by side,** so the practitioner reads how the values they entered themselves have changed.`,
        `**The final assessment feeds the summary,** with the conclusion written by the practitioner.`,
        `**No clinical rule in the code:** no threshold that triggers advice, no score calculated in the practitioner’s place.`,
      ] },
      { heading: 'The patient’s physiotherapy app: the practice’s exercise programme, on their phone', body: [
        `A photocopied sheet gets lost; a phone rarely does. The patient’s app carries the programme the practitioner set, and reports back what the patient did. This is the part people look for as a home physiotherapy app or an exercise app.`,
        `**Tick the week’s exercises the patient did: the drawing shows their phone, and what the practitioner sees before the next session.**`,
      ], visual: 'programme', after: [
        `Exercises A, B and C in the drawing are placeholder names: the page describes no real exercise. **The exercise library is the practice’s own content:** its videos, drawings and instructions, recorded and approved by its practitioners. Symloop supplies no medical exercise library; the software is there to store it, put it together into programmes and send it. The technical detail: [offline app](${L.horsligne}) and [which channel for which message](${L.notifications}). Here is how the app is built.`,
      ], ordered: [
        `**The programme is put together by the practitioner,** from the practice’s library: the exercise name, the video or drawing, the repetitions, the frequency, the days.`,
        `**The patient ticks when it is done,** and can note pain on a scale after the exercise, if the practitioner added that field.`,
        `**A message to the practice,** for a question; the practice decides who answers and how quickly, and says so in the app.`,
        `**Reminders,** at the time the patient chooses, on the planned days.`,
        `**The app works offline:** videos already downloaded play without network, and ticks are kept on the phone then sent when the network returns.`,
        `**The practitioner sees adherence before the session:** exercises ticked out of exercises planned, the patient’s notes, messages; they decide what comes next.`,
        `**The patient also sees their counter** and next appointment, and receives their documents.`,
        `**A simple sign-in:** the phone number and a code received by SMS, in Arabic or French.`,
      ] },
      { heading: 'Home visits: the day’s round on a phone', body: [
        `Practitioners who see patients at home work far from reception, often with a weak network. The software puts the day in their pocket, and does not ask them for a network to take notes.`,
      ], list: [
        `**The day’s round:** the patients, the addresses, the order of visits, chosen by the practitioner or suggested by the software by distance, and a link to the map.`,
        `**The useful file on site:** the prescription, the counter, the latest assessment and the current programme, kept on the phone for the day.`,
        `**The session recorded on site, without network:** the note, the attendance signed by the patient on the phone, the arrival and departure times.`,
        `**Sending later, with no duplicates:** when the network returns, the phone sends what it kept, once only, with a visible state (“all sent” or “3 waiting”).`,
        `**A message to the next patient,** if the practitioner is running late.`,
        `**A lost phone can be cut off remotely:** the data kept on it is encrypted, and access is withdrawn from the office.`,
      ], after: [
        `How an app keeps data without network and sends it with no duplicates: [offline app and synchronisation](${L.horsligne}).`,
      ] },
      { heading: 'Documents: attendance sheet and end-of-treatment summary, as PDFs', body: [
        `The documents a practice copies out by hand are generated from the file, because everything is already there.`,
      ], list: [
        `**The attendance sheet:** the dates of the sessions done, the practitioner, and the patient’s signature at each session, on one page, with the practice’s letterhead.`,
        `**The end-of-treatment summary:** sessions done and missed, the assessment values at the three readings, the curve, and the conclusion written by the practitioner.`,
        `**Sending to the prescribing doctor,** by a secure time-limited link or on paper, as the practice chooses.`,
        `**The document templates are the practice’s own:** the software fills them in, and the practitioner reads them before signing.`,
        `**Arabic or French,** depending on the recipient.`,
      ], after: [
        `**Payment by a third party: the technical side only.** When part of the sessions is covered by a body, the software can produce the documents the practice describes to it, and record who pays. Reimbursement rules, agreements with social security bodies, tariffs and the list of documents they require are outside the scope of this page; they are a matter for those bodies and your adviser.`,
      ] },
      { heading: 'Confidentiality, as a build topic', body: [
        `A physiotherapy practice keeps health data. Protecting it is not added at the end: it is decided in the data model, the screens and the hosting.`,
      ], list: [
        `**Who sees what:** reception sees the diary, contact details and the counter, not clinical notes or assessments; a practitioner sees their patients’ files, or everyone’s if the practice decides so; the owner sets the permissions.`,
        `**The patient sees only their own data** in the app, after signing in.`,
        `**An access log:** who opened which file, and when; who changed what, with the previous value.`,
        `**Encryption** of exchanges, and of data stored on the server and on phones.`,
        `**Backups and tested restoration,** at a frequency written down, with a restoration actually tried.`,
        `**Hosting,** meaning where the data lives, is decided in writing with the practice.`,
      ], after: [
        `The legal obligations that apply to health data are to be checked with the practice’s own adviser. The technical detail of permissions and the log: [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'Artificial intelligence, in small doses: dictating the session note', body: [
        `AI has a modest place in physiotherapy software, and it is a good place: saving time on writing, without touching decisions.`,
      ], list: [
        `**Dictating the note:** the practitioner speaks at the end of the session; the software offers a draft note in the planned fields; the practitioner corrects and validates it.`,
        `**A summary of the file** before a session, from notes already written, which the practitioner reads as a draft.`,
        `**The AI never decides a treatment,** chooses no exercise, and writes nothing into the file without validation.`,
        `**A private language model** can be deployed on the practice’s servers or in Europe, so the notes do not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}).`,
      ] },
      { heading: 'What the practice owner sees: sessions, missed appointments and series', body: [
        `The owner wants to know each week how the practice is running, without opening the diary. The useful figures are counted in sessions and rates, not amounts.`,
      ], list: [
        `**Sessions done per week,** by practitioner and by place.`,
        `**The no-show rate,** per week and per time slot.`,
        `**Series ending this week,** with the final assessments to plan.`,
        `**Lost slots:** freed and not taken up from the waiting list.`,
        `**Adherence to home programmes,** on average and by practitioner, to spot programmes nobody opens.`,
        `**Late assessments:** planned and not entered.`,
      ], after: [
        `Each figure has a written definition, and the screen says at what time it was calculated.`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `A practice does not change tools in a week. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your session types, your places and your assessment templates first,** listed with the practitioners and reception.`,
        `**A first version:** the patient file, the prescription and its counter, the diary by practitioner and by table with series, the session note and the assessment. It is shown in a few demos, on example patients.`,
        `**A trial over a few weeks,** with the notebook alongside to compare.`,
        `**Then:** the patient app with the home programme, reminders and the waiting list.`,
        `**Later:** the home visit round, the generated summary, dictation, several practices.`,
        `**Current patients** are entered once, at the start, with the number of sessions already done; closed files stay on paper.`,
      ], after: [
        `**The notebook stops on a set date.** From that day, every appointment goes into the software. Without this rule, two diaries live side by side, and one of them is wrong.`,
      ] },
      { heading: 'Off-the-shelf or custom physiotherapy software: when each makes sense', body: [
        `The honest answer depends on your practice, not on a principle.`,
      ], list: [
        `**Off-the-shelf software is enough** if its diary handles tables and series, if its counter follows your prescriptions, if its assessments accept your fields, if it speaks Arabic and French, and if your data stays yours.`,
        `**Custom software makes sense** when your organisation (several practitioners, home visits, several practices), your assessments or your links with other tools go beyond what a product provides.`,
        `**It also makes sense** when the patient app, with your own exercise library, is part of the way the practice works, and you want to decide what it shows.`,
        `**In both cases,** try it on a real day: book a series, cancel an appointment, cut the network during a home visit, and look at what the patient receives.`,
      ] },
      { heading: 'Three mistakes to avoid', body: [
        `Abandoned practice software looks alike. Here is what keeps coming back.`,
      ], list: [
        `**A session note longer than the session.** Too many fields, and practitioners write in the evening, or not at all. The fix: the essentials pre-filled, a few boxes, a free comment.`,
        `**A counter nobody validates.** If sessions are not validated at the end of each one, the counter lies, and the question “how many have I got left?” comes back to reception. The fix: a session validated in one tap, and nothing counted off without it.`,
        `**An empty patient app.** Without the practice’s videos and drawings, the programme shrinks to a list of names, and patients stop opening it. The fix: record the practice’s library before launching the app.`,
      ], after: [
        `None of these mistakes comes from the code. They are settled by choices made before go-live, with the practitioners and reception.`,
      ] },
      { heading: 'The best software and companies for a physiotherapy practice in Algeria: where to look', body: [
        `What is the best physiotherapy software, and which company can build one in Algeria? We rank no one and name no product: the answer depends on your practice, your patients and what you already have. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Medical practice software in Algeria](${L.listMed})`,
        `[Mobile app development companies](${L.listMob})`,
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[Online booking sites and tools in Algeria](${L.listResa})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of physiotherapy software: they help locate medical practice software, booking tools and the companies that build software and apps. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**How is a series of sessions booked?** Ask to see it done in front of you, for a prescription you choose.`,
        `**Does the counter follow sessions done, missed and left?** Validate a session, mark a missed appointment, and look at the counter.`,
        `**Does the diary refuse two appointments on the same table?** Try it.`,
        `**Are the assessment fields settings?** Ask to add one in front of you.`,
        `**Does the patient app work offline?** Cut the network, tick an exercise, then switch it back on.`,
        `**Who supplies the exercise videos?** They should be yours, and stay yours.`,
        `**Who sees the session notes?** Sign in with a reception account and look.`,
        `**What does the software produce at the end of treatment?** Ask to see a summary for an example patient.`,
        `**Can a validated note be changed without a trace?** Try it.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build your physiotherapy practice software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a physiotherapy practice, Symloop starts from your diary, your prescriptions and your patients: the series booked in one go on the right practitioner and the right table, the session counter, the session note, the assessment in your fields, the patient app with your exercise library, the offline home visit round and the owner’s board. Here is what you get when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your practice’s name. The software is yours, and you stay free to change supplier.`,
        `**Mobile, web and AI in one team.** The same team builds the reception screen, the practitioner’s app, the patient app and the web dashboard. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**Long-term accompaniment.** After delivery, Symloop accompanies its clients over the long term.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop physiotherapy software: this page describes what would be built for your practice. Screens, roles, assessment templates, message channels, hosting and go-live are written before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your patients or a web platform built for your physiotherapy practice or your network of practices, in Algeria or from abroad. If off-the-shelf physiotherapy software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you get when you work with Symloop](${L.avec}). Related topics: [medical practice management software](${L.cabinet}), [online booking without double booking](${L.resa}), [notifications](${L.notifications}).`,
        `To talk about it, three lines are enough: the number of practitioners and tables, whether you do home visits, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is physiotherapy practice software?', a: `It is a tool that turns a prescription into a number of sessions to count, and follows the patient between two sessions. It holds the patient’s file, the prescription, the diary by practitioner and by table, the counter of sessions done, missed and left, the note of each session, assessments in fields chosen by the practitioner, the home exercise programme sent to the patient’s app, then the summary for the prescribing doctor. In French it is searched for as “logiciel kiné”, “logiciel kinésithérapeute” or “logiciel gestion cabinet kiné”.` },
        { q: 'What is the difference between physiotherapy software and medical practice software?', a: `Both hold a diary and a patient file. A physiotherapy practice adds the prescription counted in sessions, a diary by table and room as well as by practitioner, series of appointments, repeated and compared assessments, the home exercise programme and often home visits. The medical practice side has its own page: [medical practice management software](${L.cabinet}).` },
        { q: 'How does software count the sessions of a prescription?', a: `The number of sessions prescribed is entered with the prescription. Each session validated by the practitioner lowers it; a missed or cancelled appointment does not use one up and is counted separately. The software shows at any time the sessions done, missed and left, and raises an end-of-series signal when the number you chose is left, so the final assessment can be planned.` },
        { q: 'What is a home physiotherapy app, and what does the patient see?', a: `It is the iOS and Android app the patient installs. In it they see the exercise programme set by their practitioner (the exercise name, the video or drawing recorded by the practice, the repetitions, the frequency), tick what they did, can note pain after the exercise and write to the practice. They also see their session counter and next appointment. The app works offline and sends the ticks when the network returns.` },
        { q: 'Does the software suggest exercises or protocols?', a: `No. The exercises, their videos and their instructions are the practice’s own content, recorded and approved by its practitioners; the software stores them, lets them be put together into programmes and sends them. It suggests no exercise, no protocol and no number of sessions, and this page gives none.` },
        { q: 'How is the assessment done in physiotherapy software?', a: `The practitioner designs their assessment templates: numeric fields with their unit (a pain scale of 0 to 10, a range of motion in degrees, a test score), lists of choices, text. They fill them in when they choose, for example at the start, mid-way and at the end; the software keeps each value with its date and author, and draws the curves. It does not interpret the values, makes no diagnosis and suggests no treatment. In French it is searched for as “logiciel bilan kiné”.` },
        { q: 'How do you stop two practitioners booking the same table?', a: `By declaring tables, rooms and devices as resources of the diary, just like practitioners. An appointment is only created if the practitioner and the place are both free; otherwise the software refuses and offers what is free at the same time. The technical detail of booking that never takes the same slot twice: [the same slot booked twice](${L.resa}).` },
        { q: 'What can the software do about slots lost to missed appointments?', a: `It does not make patients come; it acts on what depends on the tool. It sends a reminder the day before with a possible reply to cancel, offers every freed slot to the waiting list, counts missed appointments per patient, and shows the owner the slots lost each week. Each message channel (SMS, WhatsApp, notification) needs an integration with a provider and an account in the practice’s name: [which channel for which message](${L.notifications}).` },
        { q: 'Does the software work during a home visit, without network?', a: `It must. The practitioner’s phone keeps the round and the day’s useful files, records the note and the patient’s signature without network, then sends everything when the network returns, with no duplicates and a visible state. It is a point to check during the trial: cut the network, record a session, then switch it back on. The detail: [offline app](${L.horsligne}).` },
        { q: 'Who sees the session notes and assessments?', a: `Whatever you decide, written down before the build. Most often, reception sees the diary, contact details and the counter, not clinical notes or assessments; practitioners see their patients’ files; the patient sees only their own data. Every opening of a file and every change leaves a trace. The legal obligations on health data are to be checked with the practice’s own adviser.` },
        { q: 'Off-the-shelf or custom physiotherapy software: how to choose?', a: `Off-the-shelf software fits if its diary handles tables and series, if its counter follows your prescriptions, if its assessments accept your fields, if it speaks Arabic and French and leaves your data with you. Custom software is justified when your home visits, your assessments, your network of practices, the patient app with your exercise library or your links with other tools go beyond what it provides. In both cases, try it on a real day.` },
        { q: 'Who can build physiotherapy software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your practice is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of practitioners, places and practices, the patient app and its videos, offline home visits, assessment and document templates, message channels, AI dictation and links with other software; it shrinks when the first version is limited to the file, the prescription and its counter, the diary and the session note. The price is written before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A prescription is a number: the software keeps it, so nobody has to count boxes.' },
      { after: 7, text: 'Between two sessions, the programme lives on the patient’s phone, not on a photocopy.' },
    ],
    cta: { eyebrow: 'Your physiotherapy software', title: 'Let’s talk about your diary, your prescriptions and your patients', body: 'Send three lines: the number of practitioners and tables, whether you do home visits, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/blog/application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste/', kind: '2027', name: 'Speech therapy app: home exercises and listening' },
      { href: '/blog/logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes/', kind: '2027', name: 'Psychologist software: diary, notes kept apart, discreet reminders' },
      { href: L.cabinet, kind: 'Medical practice', name: 'Medical practice management software: diary, patient file, who sees what' },
      { href: L.resa, kind: 'Booking', name: 'The same slot booked twice: slots, lock, waiting list, reminders' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, queue, conflicts' },
      { href: L.notifications, kind: 'Messages', name: 'Notifications: push, SMS, WhatsApp, which channel for which message' },
      { href: L.droits, kind: 'Permissions', name: 'Roles, permissions and audit log: who sees what' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you get: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج عيادة العلاج الطبيعي · الوصفة بالحصص، والعدّاد، وجدول المواعيد حسب المعالج والطاولة، والتقييم، وتطبيق المريض، والتمارين في المنزل، والزيارات المنزلية · الجزائر · ${I(2027)}`, title: 'برنامج عيادة العلاج الطبيعي في الجزائر (2027): تطبيق للحصص الموصوفة، والتقييم، والتمارين في المنزل، وجدول المواعيد، وكيف يُبنى',
    dek: `برنامج عيادة العلاج الطبيعي في الجزائر (${I('logiciel kiné')}): ما يفعله برنامج تسيير عيادة العلاج الطبيعي حين لا يعرف أحد كم حصة بقيت لمريض، وتضيع ورقة التمارين في اليوم الثاني، ويحجز معالجان الطاولة نفسها. الوصفة المسجَّلة كعدد من الحصص؛ وعدّاد الحصص المنجزة والفائتة والمتبقية؛ وجدول المواعيد حسب المعالج والطاولة، في سلاسل، مع قائمة انتظار وتذكيرات؛ والتقييم في حقول يختارها المعالج، يُقاس في البداية والمنتصف والنهاية؛ وتطبيق المريض، مع برنامج التمارين في المنزل الخاص بالعيادة؛ وجولة الزيارات المنزلية؛ وورقة الحضور والملخّص بصيغة ${I('PDF')}؛ والسرية؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(19)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج عيادة العلاج الطبيعي', 'تطبيق العلاج الطبيعي', 'برنامج أخصائي العلاج الطبيعي', 'برنامج تسيير عيادة العلاج الطبيعي', 'برنامج تقييم العلاج الطبيعي', 'برنامج إعادة التأهيل الوظيفي', 'تطبيق التمارين في المنزل', `${I('logiciel kiné')}`, 'عدّاد الحصص الموصوفة', 'برنامج التمارين في المنزل'],
    intro: [
      `**برنامج عيادة العلاج الطبيعي، أو «${I('logiciel kiné')}» كما يُبحث عنه، أداة تحوّل الوصفة إلى عدد من الحصص يُحسب، وتتابع المريض بين حصتين.** يحفظ ملف المريض، والوصفة، والتقييم الأولي، وجدول مواعيد الحصص حسب المعالج والطاولة، وعدّاد الحصص المنجزة والفائتة والمتبقية، وبرنامج التمارين في المنزل المرسَل إلى هاتف المريض، والتقييم النهائي، ثم الملخّص للطبيب الذي وصف الحصص.`,
      `هذه الصفحة موجّهة إلى أخصائيي العلاج الطبيعي الذين يديرون عيادة للعلاج الطبيعي، أو لإعادة التأهيل الوظيفي أو العلاج الفيزيائي كما تُسمّى أيضاً، في الجزائر، وحدهم أو مع زملاء، مع زيارات منزلية أو دونها، ويريدون بناء أداتهم: برنامج للعيادة وتطبيق جوال للمرضى. ونسمّي الأخصائي في ما يلي «المعالج». ربما بحثتم عن ${I('« logiciel kiné »')} أو ${I('« application kiné »')} أو ${I('« application kiné à domicile »')} أو ${I('« application kiné exercice »')} أو ${I('« application kinésithérapie »')} أو ${I('« logiciel gestion cabinet kiné »')} أو ${I('« logiciel bilan kiné »')} أو ${I('« logiciel kinésithérapeute »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** لا تعطي أي نصيحة طبية: لا تمرين لأي حالة، ولا بروتوكول، ولا عدد حصص لأي حالة، ولا وعد بأي نتيجة. وقواعد التكفّل، والاتفاقيات، والتعريفات، وقانون البيانات الصحية، وكل مسألة قانونية أو جبائية، خارج إطارها. ولا تسمّي أي منتَج ولا تعطي أي سعر؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ستة مشاهد من عيادة للعلاج الطبيعي، مركّبة للمثال', body: [
        `هذه عيادة مركّبة للمثال: معالجان، وطاولتان، وقاعة تمارين، واستقبال، وبعض المرضى الذين يُزارون في بيوتهم. كل ما فيها مخترَع؛ إنها أمثلة مركّبة. ومع ذلك سيتعرّف فيها المعالج على أكثر من أسبوع.`,
      ], list: [
        `**نصف الساعة الفارغ.** جدول المواعيد دفتر. لا يأتي مريض في ${I('09:30')}؛ لم يعلم أحد بذلك مسبقاً، فتبقى الطاولة فارغة، والمريض الذي في قائمة الانتظار، وكان يمكنه أن يأتي، لم يتصل به أحد.`,
        `**«كم حصة بقيت لي؟»** يصل السؤال إلى الاستقبال. والجواب على بطاقة كرتونية، بعلامات بالقلم، أو في ذاكرة المعالج. يعدّ أحدهم، فيخطئ بحصة، وتأتي الحصة الأخيرة دون أن يُبرمَج التقييم النهائي.`,
        `**ورقة التمارين الضائعة في اليوم الثاني.** يغادر المريض بنسخة مصوَّرة. في اليوم التالي لا يجدها؛ وفي الحصة الموالية، لا يعرف أحد ما الذي فعله في بيته، ولا إن كان فعله.`,
        `**معالجان، وطاولة واحدة، والساعة نفسها.** كل منهما سجّل مريضه في دفتره. وفي ${I('10:00')}، ينتظر مريضان الطاولة نفسها.`,
        `**الجولة من الذاكرة.** المعالج الذي يزور المرضى في بيوتهم يحفظ العناوين في هاتفه والترتيب في رأسه. والحصة المنجزة عند المريض تُسجَّل في المساء، إن سُجّلت.`,
        `**التقييم على ورقة سائبة.** كُتب التقييم الأولي على ورقة. وفي الحصة الأخيرة، يجب مقارنته بالتقييم النهائي؛ فلا يُعثر على الورقة.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من نقص في الحرفة. إنها تأتي من أن الوصفة لا توجد في أي مكان كعدد يُتابَع، ومن أن لا شيء يربط العيادة بالمريض بين حصتين. وبرنامج عيادة العلاج الطبيعي المبنيّ حول هاتين الفكرتين يغيّر هذه المشاهد الستة. وما يلي يقول كيف.`,
      ] },
      { heading: 'الجواب المختصر: الوصفة تصير عدّاداً، والبرنامج ينتقل إلى هاتف المريض', body: [
        `برنامج عيادة العلاج الطبيعي، أو برنامج تسييرها، أداة يتقاسمها الاستقبال والمعالجون وصاحب العيادة، مع تطبيق للمرضى. وهذا ما يحفظه، من الموعد الأول إلى الأخير.`,
      ], list: [
        `**ملف المريض:** هويته، وهاتفه، ومواعيده، ووثائقه، وملاحظات كل حصة، التي لا يراها إلا المعالجون.`,
        `**الوصفة، مسجَّلة كعدد من الحصص:** التاريخ، والطبيب الواصف، والوثيقة الممسوحة، وعدد الحصص الموصوفة، الذي يصير العدّاد.`,
        `**التقييم الأولي،** في حقول يختارها المعالج.`,
        `**الحصص المحجوزة والمحسوبة:** المنجزة، والفائتة، والمتبقية، مع إشارة قبل نهاية السلسلة.`,
        `**برنامج التمارين في المنزل،** يركّبه المعالج من تمارين العيادة، ويُرسَل إلى هاتف المريض، مع علامة حين يُنجَز.`,
        `**التقييم النهائي،** في الحقول نفسها، للمقارنة.`,
        `**الملخّص للطبيب الواصف،** يُولَّد من الملف بصيغة ${I('PDF')}.`,
      ], after: [
        `**كيف يُبنى:** شاشة للاستقبال والمكتب؛ ولوحة أو هاتف للمعالج، يعمل دون شبكة أثناء الزيارة المنزلية؛ وتطبيق ${I('iOS')} و${I('Android')} للمريض؛ وحساب لكل شخص، وأدوار، وأثر لكل تغيير؛ وحقول التقييم والتمارين ومدد الحصص إعدادات وليست كوداً؛ وبالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إن اتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لعيادتكم يُطلب من شركة تطوير. ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'ما يحفظه البرنامج: ملف يتبع الوصفة، من الحصة الأولى إلى الملخّص', body: [
        `هذا هو الاختيار الذي يفصل جدول مواعيد عن برنامج حقيقي لعيادة العلاج الطبيعي. جدول المواعيد يقول من يأتي ومتى؛ والملف يقول أين وصلت كل وصفة، وما الذي قيس، وما الذي فعله المريض في بيته.`,
        `**يتتبّع الرسم مريضاً مركّباً للمثال: ست مراحل تضيء بالتناوب، وبجانبها ما يحويه الملف في كل منها.**`,
      ], visual: 'parcours', after: [
        `المريض والتواريخ والقيم في الرسم مخترَعة. وهذا ما يحفظه نموذج البيانات.`,
      ], ordered: [
        `**المريض:** رمز، واسم، ورقم هاتف، وعنوان إن كانت الحصص في البيت، واللغة المفضّلة للرسائل.`,
        `**الوصفة:** تاريخها، والطبيب الواصف، والوثيقة الممسوحة، وعدد الحصص الموصوفة، وسلسلة المواعيد التي تنتج عنها. والوصفة الجديدة تفتح سلسلة جديدة؛ والقديمة تبقى في السجلّ.`,
        `**الحصص:** كل حصة مربوطة بوصفة، مع حالتها (مبرمَجة، منجزة، فائتة، ملغاة)، والمعالج، والطاولة أو القاعة، وملاحظة قصيرة.`,
        `**التقييمات:** الحقول التي يختارها المعالج، وقيمها، وتاريخ كل قياس ومن أدخله.`,
        `**برنامج المنزل:** التمارين المختارة من مكتبة العيادة، بتكراراتها ووتيرتها، وعلامات المريض وملاحظاته.`,
        `**الرسائل والوثائق:** ما أُرسل إلى المريض، ومتى، وعبر أي قناة، وورقة الحضور، والملخّص.`,
      ] },
      { heading: 'عدّاد الحصص: الموصوفة، والمنجزة، والفائتة، والمتبقية', body: [
        `«كم حصة بقيت لي؟» لا ينبغي أن يحتاج هذا السؤال إلى أي حساب. في البرنامج، تحمل الوصفة عدداً؛ وكل حصة منجزة تُنقصه؛ وكل غياب يُحسب على حدة.`,
        `**قدّموا مواعيد سلسلة: يعدّ الرسم الحصص المنجزة والغيابات والحصص المتبقية، ويُظهر متى تظهر إشارة نهاية السلسلة.**`,
      ], visual: 'compteur', after: [
        `في هذا المثال المركّب، فيها الوصفة ${I(12)} حصة، ويغيب المريض عن موعدين. هذه الأعداد مختارة للرسم؛ ليست قياساً ولا عدد حصص يُتَّبع. وهكذا يُبنى العدّاد.`,
      ], ordered: [
        `**عدد الحصص الموصوفة يُدخَل مرة واحدة،** مع الوصفة، من الاستقبال أو من المعالج.`,
        `**لا تُخصم الحصة إلا إذا أُنجزت،** أي صادق عليها المعالج مع ملاحظتها. والموعد الفائت أو الملغى لا يستهلكها.`,
        `**الغيابات تُحسب على حدة،** لكل مريض، وما يلي الغياب (اتصال، أو رسالة، أو لا شيء) إعداد تضبطه العيادة.`,
        `**إشارة نهاية السلسلة** تظهر حين يبقى عدد الحصص الذي تختارونه؛ فيبرمج الاستقبال التقييم النهائي ويُخبَر المريض.`,
        `**المريض يرى عدّاده** في تطبيقه: الحصص المنجزة، والحصص المتبقية، والموعد القادم.`,
        `**الحصة المصادَق عليها خطأً تُصحَّح،** ويحفظ التصحيح القيمة السابقة، ومن صحّح، والساعة، والسبب.`,
      ] },
      { heading: 'ملاحظة الحصة: قصيرة، ومنظّمة، تُكتب أثناء الحصة', body: [
        `الملاحظة التي تأخذ عشر دقائق لن تُكتب. وملاحظة البرنامج تتمّ ببضع لمسات، لأن الأساسي مملوء مسبقاً.`,
      ], list: [
        `**مملوء مسبقاً:** التاريخ، والساعة، والمعالج، والطاولة أو القاعة، وترتيب الحصة في السلسلة («الحصة ${I(7)} من ${I(12)}»).`,
        `**للتأشير:** ما أُنجز، يُختار من قائمة الأعمال والتقنيات التي أدخلتها العيادة بنفسها. والبرنامج لا يقترح أي تقنية.`,
        `**للتسجيل إن قرّر المعالج ذلك:** قيمة تُتابَع بين تقييمين، كالألم على سلّم من ${I(0)} إلى ${I(10)}، كما يعطيها المريض.`,
        `**تعليق حرّ،** مكتوب أو مُملى.`,
        `**حضور المريض،** بتوقيعه على اللوحة أو بتأشير المعالج؛ وهو ما يملأ ورقة الحضور.`,
        `**الملاحظة المصادَق عليها لا تُعدَّل دون أثر:** كل إضافة تُنشئ سطراً مؤرَّخاً.`,
      ], after: [
        `ملاحظات الحصص بيانات صحية. ومن يراها، وكيف تُحمى، يُقرَّر عند البناء؛ وقسم أدناه يتحدث عن ذلك.`,
      ] },
      { heading: 'جدول المواعيد: حسب المعالج والطاولة، في سلاسل، مع قائمة انتظار', body: [
        `في عيادة العلاج الطبيعي، يشغل الموعد شيئين في آن واحد: معالجاً ومكاناً، سواء كان طاولة، أو قاعة تمارين، أو جهازاً. وجدول المواعيد الذي لا يعرف إلا المعالجين يترك تعارض الطاولة يمرّ.`,
        `**اختاروا حالة: يُظهر الرسم يوم معالجَين على طاولتين وقاعة، وما يفعله البرنامج حين يلغي مريض أو لا يأتي، وحين يريد معالجان الطاولة نفسها، وحين تُبرمَج وصفة سلسلةً.**`,
      ], visual: 'agenda', after: [
        `المعالجون والمرضى والساعات في الرسم مخترَعة. وللتفصيل التقني لحجز لا يأخذ الموعد نفسه مرتين (القفل، والتثبيت المؤقّت، وقائمة الانتظار، والتذكيرات) صفحته: [الموعد نفسه محجوز مرتين](${L.resa}). وهكذا يُبنى جدول مواعيد عيادة العلاج الطبيعي.`,
      ], ordered: [
        `**موارد:** المعالجون، والأماكن والأجهزة التي تصرّحون بها. ولا يُنشأ الموعد إلا إذا كانت كل موارده متاحة.`,
        `**مدد الحصص إعدادات،** حسب نوع الحصة، وحسب المعالج عند الحاجة.`,
        `**السلسلة دفعة واحدة:** يختار الاستقبال الأيام، والساعة، والمعالج، والطاولة؛ فينشئ البرنامج مواعيد الوصفة، وينبّه إلى ما يقع منها على موعد محجوز أو يوم إغلاق أو عطلة، ويقترح تاريخاً آخر.`,
        `**قائمة انتظار:** يُقترح الموعد المحرَّر على المرضى المنتظرين، برسالة، بالترتيب الذي تختارونه؛ وأول من يقبل يأخذه.`,
        `**تذكيرات عشية الموعد،** عبر ${I('SMS')} أو ${I('WhatsApp')} أو إشعار، مع إمكانية الردّ للتأكيد أو الإلغاء.`,
        `**الغيابات محسوبة،** لكل مريض ولكل أسبوع، لترى العيادة كم موعداً تتركه فارغاً.`,
        `**الحجز عبر الإنترنت من المريض،** إن أردتموه، على المواعيد التي تفتحونها.`,
      ] },
      { heading: 'التقييم: حقول يختارها المعالج، تُقاس في البداية والمنتصف والنهاية', body: [
        `التقييم (${I('bilan')}) على ورقة سائبة لا يُقارَن بشيء. في البرنامج، التقييم استمارة يركّبها المعالج بنفسه مرة واحدة، ثم يملؤها عند كل قياس؛ فتصطفّ القيم جنباً إلى جنب وتُرسم.`,
        `**يُظهر الرسم تقييماً مركّباً للمثال: ثلاثة حقول، وثلاثة قياسات لكل منها، وثلاثة منحنيات تُرسم.**`,
      ], visual: 'bilan', after: [
        `الحقول والقيم في الرسم مخترَعة؛ ليست نتائج ولا قيماً تُنتظَر. **البرنامج يسجّل ما يُدخله المعالج؛ ولا يفسّر، ولا يشخّص، ولا يقترح أي علاج.** وهكذا يُبنى التقييم.`,
      ], ordered: [
        `**نماذج تقييم** يركّبها المعالج: حقول رقمية بوحدتها (سلّم، أو درجات، أو نقاط)، وقوائم اختيار، ونص حرّ، وصورة أو رسم تخطيطي إن أرادت العيادة.`,
        `**أوقات قياس** يختارها المعالج، كالبداية ومنتصف المسار والنهاية؛ ويذكّر البرنامج بالتقييم المبرمَج في الحصة المعنية.`,
        `**كل قيمة تحفظ تاريخها ومن أدخلها،** ولا شيء يُمحى: التصحيح يُنشئ سطراً جديداً.`,
        `**المنحنيات والجدول جنباً إلى جنب،** ليقرأ المعالج تطوّر القيم التي أدخلها بنفسه.`,
        `**التقييم النهائي يغذّي الملخّص،** مع الخلاصة التي يكتبها المعالج.`,
        `**لا قاعدة سريرية في الكود:** لا عتبة تُطلق نصيحة، ولا نقاط تُحسب بدل المعالج.`,
      ] },
      { heading: 'تطبيق المريض: برنامج تمارين العيادة، على هاتفه', body: [
        `الورقة المصوَّرة تضيع؛ والهاتف نادراً ما يضيع. يحمل تطبيق المريض البرنامج الذي حدّده المعالج، ويُرجع ما أنجزه المريض. وهذا هو الجزء الذي يُبحث عنه بالفرنسية بكلمات ${I('« application kiné à domicile »')} أو ${I('« application kiné exercice »')}.`,
        `**أشّروا تمارين الأسبوع التي أنجزها المريض: يُظهر الرسم هاتفه، وما يراه المعالج قبل الحصة القادمة.**`,
      ], visual: 'programme', after: [
        `التمارين أ وب وج في الرسم أسماء بديلة: الصفحة لا تصف أي تمرين حقيقي. **مكتبة التمارين محتوى العيادة:** فيديوهاتها ورسومها وتعليماتها، يسجّلها معالجوها ويصادقون عليها. ولا توفّر ${I('Symloop')} أي مكتبة طبية للتمارين؛ والبرنامج يرتّبها، ويركّبها في برامج، ويرسلها. وللتفصيل التقني: [التطبيق الذي يعمل دون شبكة](${L.horsligne}) و[أي قناة لأي رسالة](${L.notifications}). وهكذا يُبنى التطبيق.`,
      ], ordered: [
        `**يركّب المعالج البرنامج** من مكتبة العيادة: اسم التمرين، والفيديو أو الرسم، والتكرارات، والوتيرة، والأيام.`,
        `**يؤشّر المريض حين ينجز،** ويمكنه تسجيل الألم على سلّم بعد التمرين، إن أضاف المعالج هذا الحقل.`,
        `**رسالة إلى العيادة،** لسؤال؛ وتختار العيادة من يجيب وفي أي أجل، وتقول ذلك في التطبيق.`,
        `**تذكيرات،** في الساعة التي يختارها المريض، في الأيام المبرمَجة.`,
        `**التطبيق يعمل دون شبكة:** الفيديوهات المحمَّلة مسبقاً تُشاهَد دون شبكة، والعلامات تُحفظ على الهاتف ثم تُرسَل حين تعود الشبكة.`,
        `**يرى المعالج الالتزام قبل الحصة:** التمارين المؤشَّرة من التمارين المبرمَجة، وملاحظات المريض، ورسائله؛ وهو من يقرّر ما يلي.`,
        `**يرى المريض أيضاً عدّاده** وموعده القادم، ويستلم وثائقه.`,
        `**دخول بسيط:** رقم الهاتف ورمز يصل عبر ${I('SMS')}، بالعربية أو بالفرنسية.`,
      ] },
      { heading: 'الزيارات المنزلية: جولة اليوم على هاتف', body: [
        `المعالجون الذين يزورون المرضى في بيوتهم يعملون بعيداً عن الاستقبال، وغالباً مع شبكة ضعيفة. يضع البرنامج يومهم في جيبهم، ولا يطلب منهم شبكة لتسجيل الحصة.`,
      ], list: [
        `**جولة اليوم:** المرضى، والعناوين، وترتيب الزيارات، يختاره المعالج أو يقترحه البرنامج حسب المسافة، ورابط إلى الخريطة.`,
        `**الملف المفيد في المكان:** الوصفة، والعدّاد، وآخر تقييم، والبرنامج الجاري، محفوظة على الهاتف طوال اليوم.`,
        `**الحصة تُسجَّل في المكان، دون شبكة:** الملاحظة، والحضور بتوقيع المريض على الهاتف، وساعة الوصول والمغادرة.`,
        `**الإرسال لاحقاً، دون تكرار:** حين تعود الشبكة، يرسل الهاتف ما حفظه، مرة واحدة، مع حالة ظاهرة («أُرسل كل شيء» أو «${I(3)} في الانتظار»).`,
        `**رسالة إلى المريض التالي،** إن تأخّر المعالج.`,
        `**الهاتف الضائع يُقطع عن بُعد:** البيانات المحفوظة عليه مشفّرة، والوصول يُسحب من المكتب.`,
      ], after: [
        `كيف يحفظ التطبيق البيانات دون شبكة ويرسلها دون تكرار: [التطبيق الذي يعمل دون شبكة والمزامنة](${L.horsligne}).`,
      ] },
      { heading: `الوثائق: ورقة الحضور وملخّص نهاية العلاج، بصيغة ${I('PDF')}`, body: [
        `الوثائق التي تنسخها العيادة باليد تُولَّد من الملف، لأن كل شيء موجود فيه أصلاً.`,
      ], list: [
        `**ورقة الحضور:** تواريخ الحصص المنجزة، والمعالج، وتوقيع المريض في كل حصة، في صفحة واحدة، بترويسة العيادة.`,
        `**ملخّص نهاية العلاج:** الحصص المنجزة والفائتة، وقيم التقييمات في القياسات الثلاثة، والمنحنى، والخلاصة التي يكتبها المعالج.`,
        `**الإرسال إلى الطبيب الواصف،** عبر رابط آمن محدود المدة أو على الورق، حسب اختيار العيادة.`,
        `**نماذج الوثائق نماذج العيادة:** البرنامج يملؤها، والمعالج يراجعها قبل التوقيع.`,
        `**بالعربية أو بالفرنسية،** حسب المرسَل إليه.`,
      ], after: [
        `**الدفع من طرف ثالث: الجانب التقني فقط.** حين يتكفّل جهاز بجزء من الحصص، يستطيع البرنامج إنتاج الوثائق التي تصفها له العيادة، وتسجيل من يدفع. أما قواعد التعويض، والاتفاقيات مع هيئات الضمان الاجتماعي، والتعريفات، وقائمة الوثائق التي تطلبها، فخارج إطار هذه الصفحة؛ وتُرى مع تلك الهيئات ومع مستشاركم.`,
      ] },
      { heading: 'السرية، كموضوع من مواضيع البناء', body: [
        `عيادة العلاج الطبيعي تحفظ بيانات صحية. وحمايتها لا تُضاف في النهاية: إنها تُقرَّر في نموذج البيانات، والشاشات، والاستضافة.`,
      ], list: [
        `**من يرى ماذا:** الاستقبال يرى جدول المواعيد، وبيانات الاتصال، والعدّاد، لا الملاحظات السريرية ولا التقييمات؛ والمعالج يرى ملفات مرضاه، أو ملفات الجميع إن قرّرت العيادة ذلك؛ وصاحب العيادة يضبط الصلاحيات.`,
        `**المريض لا يرى إلا بياناته** في التطبيق، بعد تسجيل الدخول.`,
        `**سجلّ الوصول:** من فتح أي ملف، ومتى؛ ومن غيّر ماذا، مع القيمة السابقة.`,
        `**التشفير** للمبادلات، وللبيانات المخزَّنة على الخادم وعلى الهواتف.`,
        `**نسخ احتياطية واسترجاع مجرَّب،** بوتيرة مكتوبة، مع تجربة استرجاع حقيقية.`,
        `**الاستضافة،** أي المكان الذي توجد فيه البيانات، تُقرَّر كتابياً مع العيادة.`,
      ], after: [
        `الالتزامات القانونية التي تنطبق على البيانات الصحية يُتحقَّق منها مع مستشار العيادة. وللتفصيل التقني للصلاحيات والسجلّ: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'الذكاء الاصطناعي، بجرعة صغيرة: إملاء ملاحظة الحصة', body: [
        `للذكاء الاصطناعي مكان متواضع في برنامج عيادة العلاج الطبيعي، وهو مكان جيد: ربح الوقت في الكتابة، دون المساس بالقرارات.`,
      ], list: [
        `**إملاء الملاحظة:** يتكلّم المعالج في نهاية الحصة؛ فيقترح البرنامج مسودّة ملاحظة في الحقول المعدّة؛ ويصحّحها المعالج ويصادق عليها.`,
        `**ملخّص للملف** قبل الحصة، من الملاحظات المكتوبة، يقرؤه المعالج كمسودّة.`,
        `**الذكاء الاصطناعي لا يقرّر أي علاج أبداً،** ولا يختار أي تمرين، ولا يكتب شيئاً في الملف دون مصادقة.`,
        `**نموذج لغوي خاص** يمكن نشره على خوادم العيادة أو في أوروبا، كي لا تذهب الملاحظات إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'ما يراه صاحب العيادة: الحصص، والغيابات، والسلاسل', body: [
        `يريد صاحب العيادة أن يعرف كل أسبوع كيف تسير العيادة، دون أن يفتح جدول المواعيد. والأرقام المفيدة تُعدّ بالحصص والنسب، لا بالمبالغ.`,
      ], list: [
        `**الحصص المنجزة في الأسبوع،** حسب المعالج وحسب المكان.`,
        `**نسبة الغياب،** حسب الأسبوع وحسب الفترة الزمنية.`,
        `**السلاسل التي تنتهي هذا الأسبوع،** مع التقييمات النهائية التي تُبرمَج.`,
        `**المواعيد الضائعة:** المحرَّرة التي لم تأخذها قائمة الانتظار.`,
        `**الالتزام ببرامج المنزل،** في المتوسط وحسب المعالج، لرصد البرامج التي لا يفتحها أحد.`,
        `**التقييمات المتأخّرة:** المبرمَجة وغير المُدخلة.`,
      ], after: [
        `لكل رقم تعريف مكتوب، والشاشة تقول في أي ساعة حُسب.`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض تجريبية', body: [
        `العيادة لا تغيّر أداتها في أسبوع. هذا ترتيب يصمد، ونسخة أولى تُرى في بضعة عروض تجريبية.`,
      ], preOrdered: [
        `**أنواع حصصكم، وأماكنكم، ونماذج تقييمكم أولاً،** تُعدّ قائمتها مع المعالجين والاستقبال.`,
        `**نسخة أولى:** ملف المريض، والوصفة وعدّادها، وجدول المواعيد حسب المعالج والطاولة مع السلاسل، وملاحظة الحصة، والتقييم. وتُعرض في بضعة عروض تجريبية، على مرضى أمثلة.`,
        `**تجربة لبضعة أسابيع،** مع الدفتر بجانبها للمقارنة.`,
        `**بعد ذلك:** تطبيق المريض مع برنامج المنزل، والتذكيرات، وقائمة الانتظار.`,
        `**لاحقاً:** جولة الزيارات المنزلية، والملخّص المولَّد، والإملاء، وعدة عيادات.`,
        `**المرضى الجاريون** يُدخَلون مرة واحدة عند الانطلاق، مع عدد الحصص المنجزة؛ والملفات المغلقة تبقى على الورق.`,
      ], after: [
        `**الدفتر يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، يدخل كل موعد في البرنامج. ودون هذه القاعدة، يعيش جدولان جنباً إلى جنب، وأحدهما خاطئ.`,
      ] },
      { heading: 'برنامج جاهز أم برنامج على المقاس: متى يكون لكل منهما معنى', body: [
        `الجواب الصادق يتوقّف على عيادتكم، لا على مبدأ.`,
      ], list: [
        `**البرنامج الجاهز يكفي** إن كان جدول مواعيده يدير الطاولات والسلاسل، وعدّاده يتبع وصفاتكم، وتقييماته تقبل حقولكم، وكان يتحدث بالعربية والفرنسية، وبقيت بياناتكم لكم.`,
        `**البرنامج على المقاس له معنى** حين يتجاوز تنظيمكم (عدة معالجين، وزيارات منزلية، وعدة عيادات)، أو تقييماتكم، أو ربطكم بأدوات أخرى، ما يتيحه المنتَج.`,
        `**وله معنى أيضاً** حين يكون تطبيق المريض، بمكتبة تمارينكم الخاصة، جزءاً من طريقة عمل العيادة، وتريدون أن تقرّروا ما يُظهره.`,
        `**وفي الحالتين،** جرّبوه في يوم حقيقي: برمِجوا سلسلة، وألغوا موعداً، واقطعوا الشبكة أثناء زيارة منزلية، وانظروا ما الذي يتلقّاه المريض.`,
      ] },
      { heading: 'ثلاثة أخطاء يجب تجنّبها', body: [
        `برامج العيادات المهجورة تتشابه. وهذا ما يتكرّر.`,
      ], list: [
        `**ملاحظة حصة أطول من الحصة.** حقول كثيرة، فيكتب المعالجون في المساء، أو لا يكتبون. العلاج: الأساسي مملوء مسبقاً، وبضع خانات، وتعليق حرّ.`,
        `**عدّاد لا يصادق عليه أحد.** إن لم تُصادَق الحصص في نهاية كل منها، كذب العدّاد، وعاد سؤال «كم بقي لي؟» إلى الاستقبال. العلاج: حصة يُصادَق عليها بلمسة واحدة، ولا شيء يُخصم دونها.`,
        `**تطبيق مريض فارغ.** دون فيديوهات العيادة ورسومها، يصير البرنامج قائمة أسماء، ويكفّ المرضى عن فتحه. العلاج: تسجيل مكتبة العيادة قبل إطلاق التطبيق.`,
      ], after: [
        `لا يرجع أي من هذه الأخطاء إلى الكود. إنها تُحسم بخيارات تُتّخذ قبل التشغيل، مع المعالجين والاستقبال.`,
      ] },
      { heading: 'أفضل البرامج والشركات لعيادة العلاج الطبيعي في الجزائر: أين تبحثون', body: [
        `ما هو أفضل برنامج لعيادة العلاج الطبيعي، وأي شركة تستطيع تطويره في الجزائر؟ لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على عيادتكم، ومرضاكم، وما لديكم أصلاً. انطلقوا من صفحات تعطي معاييرها ومصادرها وتاريخ تحقّقها.`,
      ], list: [
        `[برامج العيادات الطبية في الجزائر](${L.listMed})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات المعلوماتية في الجزائر](${L.listInfo})`,
        `[مواقع وأدوات الحجز عبر الإنترنت في الجزائر](${L.listResa})`,
        `[أفضل شركة تطوير في الجزائر: عشرة تحقّقات قبل التوقيع](${L.guide})`,
      ], after: [
        `ليست أي من هذه الصفحات قائمة لبرامج العلاج الطبيعي: إنها تساعد على تحديد برامج العيادات الطبية، وأدوات الحجز، والشركات التي تبني البرمجيات والتطبيقات. ولتقييم منتَج أو مزوّد، عشرة أسئلة أنفع من أي ترتيب.`,
      ], ordered: [
        `**كيف تُبرمَج سلسلة حصص؟** اطلبوا رؤية ذلك أمامكم، لوصفة من اختياركم.`,
        `**هل يتبع العدّاد الحصص المنجزة والفائتة والمتبقية؟** صادقوا على حصة، وسجّلوا غياباً، وانظروا إلى العدّاد.`,
        `**هل يرفض جدول المواعيد موعدين على الطاولة نفسها؟** جرّبوا.`,
        `**هل حقول التقييم إعدادات؟** اطلبوا إضافة حقل أمامكم.`,
        `**هل يعمل تطبيق المريض دون شبكة؟** اقطعوا الشبكة، وأشّروا تمريناً، ثم أعيدوا تشغيلها.`,
        `**من يوفّر فيديوهات التمارين؟** يجب أن تكون فيديوهاتكم، وأن تبقى لكم.`,
        `**من يرى ملاحظات الحصص؟** ادخلوا بحساب الاستقبال وانظروا.`,
        `**ماذا ينتج البرنامج في نهاية العلاج؟** اطلبوا رؤية ملخّص لمريض مثال.`,
        `**هل يمكن تعديل ملاحظة مصادَق عليها دون أثر؟** جرّبوا.`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج عيادة العلاج الطبيعي الخاصة بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لعيادة العلاج الطبيعي، تنطلق ${I('Symloop')} من جدول مواعيدكم ووصفاتكم ومرضاكم: السلسلة المبرمَجة دفعة واحدة على المعالج المناسب والطاولة المناسبة، وعدّاد الحصص، وملاحظة الحصة، والتقييم في حقولكم، وتطبيق المريض بمكتبة تمارينكم، وجولة الزيارات المنزلية دون شبكة، ولوحة صاحب العيادة. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم عيادتكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الجوال والويب والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني شاشة الاستقبال، وتطبيق المعالج، وتطبيق المريض، ولوحة القيادة على الويب. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**مرافقة على المدى الطويل.** بعد التسليم، ترافق ${I('Symloop')} زبائنها على المدى الطويل.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج جاهز لعيادات العلاج الطبيعي من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لعيادتكم. والشاشات، والأدوار، ونماذج التقييم، وقنوات الرسائل، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال لمرضاكم، أو منصة ويب لعيادة العلاج الطبيعي الخاصة بكم أو لشبكة عياداتكم، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج تسيير العيادة الطبية](${L.cabinet})، و[الحجز عبر الإنترنت دون حجز مزدوج](${L.resa})، و[الإشعارات](${L.notifications}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المعالجين والطاولات، وهل تقومون بزيارات منزلية، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج عيادة العلاج الطبيعي؟', a: `هو أداة تحوّل الوصفة إلى عدد من الحصص يُحسب، وتتابع المريض بين حصتين. يحفظ ملف المريض، والوصفة، وجدول المواعيد حسب المعالج والطاولة، وعدّاد الحصص المنجزة والفائتة والمتبقية، وملاحظة كل حصة، والتقييمات في حقول يختارها المعالج، وبرنامج التمارين في المنزل المرسَل إلى تطبيق المريض، ثم الملخّص للطبيب الواصف. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel kiné »')} أو ${I('« logiciel kinésithérapeute »')} أو ${I('« logiciel gestion cabinet kiné »')}.` },
        { q: 'ما الفرق بين برنامج عيادة العلاج الطبيعي وبرنامج العيادة الطبية؟', a: `كلاهما يحفظ جدول مواعيد وملف مريض. وتضيف عيادة العلاج الطبيعي الوصفة المحسوبة بالحصص، وجدول المواعيد حسب الطاولة والقاعة إلى جانب المعالج، وسلاسل المواعيد، والتقييمات المتكرّرة والمقارَنة، وبرنامج التمارين في المنزل، والزيارات المنزلية في كثير من الأحيان. ولجهة العيادة الطبية صفحتها: [برنامج تسيير العيادة الطبية](${L.cabinet}).` },
        { q: 'كيف يحسب البرنامج حصص الوصفة؟', a: `يُدخَل عدد الحصص الموصوفة مع الوصفة. وكل حصة يصادق عليها المعالج تُنقصه؛ والموعد الفائت أو الملغى لا يستهلكها ويُحسب على حدة. ويُظهر البرنامج في كل لحظة الحصص المنجزة والفائتة والمتبقية، ويرفع إشارة نهاية السلسلة حين يبقى العدد الذي اخترتموه، لبرمجة التقييم النهائي.` },
        { q: 'ما هو تطبيق العلاج الطبيعي في المنزل، وماذا يرى المريض؟', a: `هو تطبيق ${I('iOS')} و${I('Android')} الذي يثبّته المريض. يرى فيه برنامج التمارين الذي حدّده معالجه (اسم التمرين، والفيديو أو الرسم الذي سجّلته العيادة، والتكرارات، والوتيرة)، ويؤشّر ما أنجزه، ويمكنه تسجيل الألم بعد التمرين والكتابة إلى العيادة. ويرى فيه أيضاً عدّاد حصصه وموعده القادم. والتطبيق يعمل دون شبكة ويرسل العلامات حين تعود الشبكة.` },
        { q: 'هل يقترح البرنامج تمارين أو بروتوكولات؟', a: `لا. التمارين وفيديوهاتها وتعليماتها محتوى العيادة، يسجّله معالجوها ويصادقون عليه؛ والبرنامج يرتّبها، ويتيح تركيبها في برامج، ويرسلها. ولا يقترح أي تمرين، ولا أي بروتوكول، ولا أي عدد حصص، وهذه الصفحة لا تعطي شيئاً من ذلك.` },
        { q: 'كيف يُجرى التقييم في برنامج عيادة العلاج الطبيعي؟', a: `يركّب المعالج نماذج تقييمه: حقول رقمية بوحدتها (سلّم ألم من ${I(0)} إلى ${I(10)}، ومدى حركة بالدرجات، ونقاط اختبار)، وقوائم اختيار، ونص. ويملؤها في الوقت الذي يختاره، كالبداية ومنتصف المسار والنهاية؛ ويحفظ البرنامج كل قيمة مع تاريخها ومن أدخلها، ويرسم المنحنيات. ولا يفسّر القيم، ولا يضع أي تشخيص، ولا يقترح أي علاج. ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel bilan kiné »')}.` },
        { q: 'كيف نمنع معالجَين من حجز الطاولة نفسها؟', a: `بالتصريح بالطاولات والقاعات والأجهزة كموارد في جدول المواعيد، مثل المعالجين تماماً. ولا يُنشأ الموعد إلا إذا كان المعالج والمكان متاحين معاً؛ وإلا رفض البرنامج واقترح ما هو متاح في الساعة نفسها. وللتفصيل التقني لحجز لا يأخذ الموعد نفسه مرتين: [الموعد نفسه محجوز مرتين](${L.resa}).` },
        { q: 'ماذا يستطيع البرنامج أن يفعل أمام المواعيد الضائعة بسبب الغيابات؟', a: `لا يجعل المرضى يأتون؛ إنه يعمل على ما يتوقّف على الأداة. يرسل تذكيراً عشية الموعد مع إمكانية الردّ للإلغاء، ويقترح كل موعد محرَّر على قائمة الانتظار، ويحسب الغيابات لكل مريض، ويُظهر لصاحب العيادة المواعيد الضائعة كل أسبوع. وكل قناة رسائل (${I('SMS')}، و${I('WhatsApp')}، والإشعار) تتطلّب ربطاً بمزوّد وحساباً باسم العيادة: [أي قناة لأي رسالة](${L.notifications}).` },
        { q: 'هل يعمل البرنامج أثناء زيارة منزلية، دون شبكة؟', a: `يجب أن يعمل. يحفظ هاتف المعالج الجولة والملفات المفيدة لليوم، ويسجّل الملاحظة وتوقيع المريض دون شبكة، ثم يرسل كل شيء حين تعود الشبكة، دون تكرار ومع حالة ظاهرة. وهي نقطة يُتحقَّق منها أثناء التجربة: اقطعوا الشبكة، وسجّلوا حصة، ثم أعيدوا تشغيلها. والتفصيل: [التطبيق الذي يعمل دون شبكة](${L.horsligne}).` },
        { q: 'من يرى ملاحظات الحصص والتقييمات؟', a: `ما تقرّرونه، مكتوباً قبل البناء. في الغالب، يرى الاستقبال جدول المواعيد، وبيانات الاتصال، والعدّاد، لا الملاحظات السريرية ولا التقييمات؛ ويرى المعالجون ملفات مرضاهم؛ ولا يرى المريض إلا بياناته. وكل فتح لملف وكل تعديل يتركان أثراً. والالتزامات القانونية المتعلّقة بالبيانات الصحية يُتحقَّق منها مع مستشار العيادة.` },
        { q: 'برنامج جاهز أم على المقاس لعيادة العلاج الطبيعي: كيف تختارون؟', a: `البرنامج الجاهز يناسب إن كان جدول مواعيده يدير الطاولات والسلاسل، وعدّاده يتبع وصفاتكم، وتقييماته تقبل حقولكم، وكان يتحدث بالعربية والفرنسية ويترك بياناتكم لكم. والبرنامج على المقاس مبرَّر حين تتجاوز زياراتكم المنزلية، أو تقييماتكم، أو شبكة عياداتكم، أو تطبيق المريض بمكتبة تمارينكم، أو ربطكم بأدوات أخرى، ما يتيحه. وفي الحالتين، جرّبوه في يوم حقيقي.` },
        { q: 'من يستطيع تطوير برنامج لعيادة العلاج الطبيعي في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لعيادتكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد المعالجين والأماكن والعيادات، وتطبيق المريض وفيديوهاته، والزيارات المنزلية دون شبكة، ونماذج التقييم والوثائق، وقنوات الرسائل، والإملاء بالذكاء الاصطناعي، والربط ببرامج أخرى؛ ويصغر حين تقتصر النسخة الأولى على الملف، والوصفة وعدّادها، وجدول المواعيد، وملاحظة الحصة. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الوصفة عدد: البرنامج يحفظه، كي لا يضطرّ أحد إلى عدّ الخانات.' },
      { after: 7, text: 'بين حصتين، يعيش البرنامج على هاتف المريض، لا على نسخة مصوَّرة.' },
    ],
    cta: { eyebrow: 'برنامج عيادتكم', title: 'لنتحدث عن جدول مواعيدكم، ووصفاتكم، ومرضاكم', body: `أرسلوا ثلاثة أسطر: عدد المعالجين والطاولات، وهل تقومون بزيارات منزلية، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-orthophonie-algerie-2027-exercices-maison-enregistrement-logiciel-orthophoniste/', kind: '2027', name: 'تطبيق تخاطب: تمارين البيت والاستماع إلى التسجيلات' },
      { href: '/blog/logiciel-psychologue-algerie-2027-application-psychologue-en-ligne-agenda-seances-notes/', kind: '2027', name: 'برنامج للأخصائي النفسي: المواعيد والملاحظات والتذكيرات' },
      { href: L.cabinet, kind: 'العيادة الطبية', name: 'برنامج تسيير العيادة الطبية: جدول المواعيد، وملف المريض، ومن يرى ماذا' },
      { href: L.resa, kind: 'الحجز', name: 'الموعد نفسه محجوز مرتين: المواعيد، والقفل، وقائمة الانتظار، والتذكيرات' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'التطبيق الذي يعمل دون شبكة: قاعدة محلية، وطابور، وتعارضات' },
      { href: L.notifications, kind: 'الرسائل', name: 'الإشعارات: push وSMS وWhatsApp، أي قناة لأي رسالة' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel kiné, logiciel kiné algérie, logiciel kiné algérie 2027, application kiné, application kiné à domicile, application kiné exercice, application kinésithérapie, logiciel gestion cabinet kiné, logiciel bilan kiné, logiciel kinésithérapeute, logiciel kinésithérapie, logiciel cabinet de kinésithérapie, logiciel rééducation fonctionnelle, compteur de séances, séances prescrites, programme d'exercices à domicile, agenda kiné par table, liste d'attente cabinet kiné, rappel de rendez-vous, synthèse de fin de traitement, feuille de présence, séances à domicile, meilleur logiciel kiné, qui peut développer un logiciel kiné en Algérie, physiotherapy practice software Algeria, physiotherapy app, home exercise programme app, physiotherapy practice management software, برنامج عيادة العلاج الطبيعي, تطبيق العلاج الطبيعي, برنامج إعادة التأهيل الوظيفي, برنامج التمارين في المنزل";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
