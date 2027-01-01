import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux.mjs';

const SLUG = 'agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux';
const FIGURES = ['creneaux', 'horloges', 'besoins', 'niveaux', 'liens'];
const DATE = '2026-12-30';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  feries: '/jours-feries-algerie-2027-calendrier-excel-ics-json/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  saas: '/developpement-saas-algerie/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  taches: '/blog/application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees/',
  rh: '/blog/application-rh-algerie-2027-gestion-des-conges-absences-demande-de-conge-planning-d-equipe/',
  demain: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  terrain: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  projets: '/blog/comment-gerer-plusieurs-projets-en-meme-temps-en-entreprise-algerie-2027-logiciel-de-gestion-de-projet-plan-de-charge-temps-passe-reste-a-faire/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  reunion: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  parc: '/blog/logiciel-gestion-parc-automobile-algerie-2027-fiche-vehicule-echeances-affectations-entretien/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  gshare: 'https://support.google.com/calendar/answer/37082',
  gfree: 'https://developers.google.com/workspace/calendar/api/v3/reference/freebusy/query',
  gpush: 'https://developers.google.com/workspace/calendar/api/guides/push',
  mssched: 'https://learn.microsoft.com/en-us/graph/api/calendar-getschedule',
  mssub: 'https://learn.microsoft.com/en-us/graph/api/resources/subscription',
  msics: 'https://support.microsoft.com/en-us/outlook/import-or-subscribe-to-a-calendar-in-outlook-com-or-outlook-on-the-web',
  apple: 'https://developer.apple.com/documentation/eventkit/accessing-the-event-store',
  tzaf: 'https://data.iana.org/time-zones/tzdb/africa',
  eccom: 'https://transport.ec.europa.eu/transport-themes/summertime_en',
};

const CONTENT = {
  fr: {
    kind: 'Entreprises, bureaux de conseil, groupes à plusieurs sites, équipes commerciales, fondateurs · Algérie · 2027',
    title: 'Agenda partagé en entreprise en Algérie (2027) : la case est vide, la personne est-elle libre ?',
    dek: 'Une case vide veut dire « rien de noté », pas « libre ». Voici comment construire une application d’agenda qui distingue les deux, réserve ensemble les personnes, la salle et la voiture, et donne la bonne heure à Alger comme à Lyon.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Agenda partagé', 'Application agenda partagé', 'Agenda partagé en entreprise', 'Calendrier partagé', 'Logiciel agenda', 'Planning partagé', 'Réservation de salle et de voiture', 'Réunion entre l’Algérie et la France'],
    intro: [
      `**Agenda partagé : il est utile quand une case vide veut dire que la personne est vraiment disponible, quand une seule réservation tient ensemble les personnes, la salle et la voiture, et quand chacun lit la bonne heure dans les deux pays.** Construisez le vôtre quand une réunion, chez vous, suit des règles qu’un agenda prêt à l’emploi ne sait pas tenir.`,
      `Cette page s’adresse à la direction d’une entreprise, d’un bureau de conseil ou d’un groupe à plusieurs sites, à une équipe commerciale ou de service après-vente, à une société algérienne qui a des partenaires en France, et à qui veut créer un tel produit. Aucune connaissance en code n’est nécessaire.`,
      `**Vous cherchez un agenda gratuit pour un couple ou une famille ?** Celui qui est déjà sur vos téléphones suffit. Cette page ne vous apprendra rien de plus.`,
      `**Les exemples sont construits :** l’entreprise, les cinq personnes et leur semaine, les 45 créneaux, les huit questions, les six détails privés et les douze changements. Ils montrent un mécanisme et ne mesurent personne. Seul le calendrier des mardis de 2027 est réel. Les pages officielles citées ont été lues le 30 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Mardi, 10 h : cinq cases vides, deux personnes devant une porte', body: [
        `La scène est construite pour l’exemple. Une entreprise a un bureau à Alger, un atelier à Sétif et un partenaire à Lyon. Nadia prépare une réunion à cinq, elle comprise, pour le mardi 8 juin 2027.`,
      ], preOrdered: [
        `**Dimanche.** Nadia ouvre l’agenda commun. Mardi, à 10 h, les cinq cases sont vides. Elle envoie quatre invitations.`,
        `**Lundi.** Lina, Karim, Yacine et Paul répondent « oui ». Avec Nadia, cela fait cinq.`,
        `**Mardi, 10 h.** Nadia et Lina sont devant la grande salle. Elle est occupée par la visite d’un fournisseur, que personne n’avait notée.`,
        `**Mardi, 10 h 05.** Karim est sur la route entre deux sites. Yacine est à un rendez-vous écrit dans l’agenda privé de son téléphone. Paul, à Lyon, s’est connecté à 10 h de sa montre, soit 9 h à Alger, et n’a trouvé personne.`,
      ], after: [
        `Cinq réponses favorables, deux personnes présentes, trois absences et une salle prise : quatre causes différentes. Personne n’a menti et personne n’a été négligent.`,
        `**La case vide disait « rien de noté ». Tout le monde a lu « libre ».** Le reste de cette page montre comment un logiciel peut faire la différence.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**« Vide » n’est pas « libre ».** Il faut au moins quatre statuts : libre, occupé, sous réserve, en route ou à ne pas déranger.`,
        `**Un collègue a besoin de savoir quand vous êtes pris, pas pourquoi.**`,
        `**Une heure est enregistrée avec son fuseau,** jamais comme un nombre seul.`,
        `**Une réservation tient tout ou ne tient rien :** les personnes, la salle, la voiture.`,
        `**Une réunion qui se répète a une date de fin.** Obligatoire.`,
        `**L’absence de réponse s’écrit « pas de réponse »,** jamais « oui ».`,
        `**Deux agendas reliés en retard se contredisent.** L’application contrôle donc encore une fois au moment de confirmer.`,
        `**L’agenda sert à se retrouver.** Il ne sert ni à surveiller ni à noter des personnes.`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Des clients qui réservent seuls en ligne : [le même créneau réservé deux fois](${L.creneau}). Les tâches : [qui fait quoi, pour quand](${L.taches}). Les congés : [l’application RH](${L.rh}). Les équipes qui tournent : [qui travaille demain](${L.demain}). Les tournées : [les interventions sur le terrain](${L.terrain}). Les personnes demandées par plusieurs projets : [gérer plusieurs projets](${L.projets}).`,
      ] },
      { heading: 'Faut-il construire le vôtre ?', body: [
        `Trois cas, et un seul demande une application à vous.`,
      ], preOrdered: [
        `**Une petite équipe, un seul lieu.** L’agenda partagé du service de messagerie que vous utilisez déjà suffit. Réglez-le en un après-midi, avec trois règles : tout ce qui vous rend indisponible est noté, même par le seul mot « occupé » ; la salle a son propre agenda, et on l’invite comme une personne ; toute heure envoyée à l’étranger porte le nom d’une ville.`,
        `**Plusieurs sites, des besoins courants.** Essayez un outil prêt à l’emploi sur une réunion difficile : une salle, une voiture, et un invité à Lyon en juillet. Regardez trois choses : l’heure lue par l’invité, ce qui arrive à la salle quand la voiture est refusée, et ce qu’un collègue voit d’un rendez-vous privé.`,
        `**Vos règles, vos ressources, vos langues.** Une visite a besoin d’un technicien habilité, d’un véhicule précis et de l’accord du client. L’invitation doit partir en arabe et en français. Le rendez-vous doit apparaître dans votre logiciel commercial. Là, une application à vous a un sens.`,
      ], after: [
        `Si vous hésitez, notez pendant un mois les réunions qui ont mal commencé, avec la cause. Si les causes sont des oublis de saisie, les trois règles valent mieux qu’un nouveau logiciel.`,
      ] },
      { heading: 'Agenda, planning, tâche, réservation, disponibilité', body: [
        `Cinq mots que l’on mélange, et qui ne demandent pas le même écran.`,
      ], list: [
        `**Agenda.** Il répond à : « où dois-je être, et quand ? » Il appartient à une personne ou à une ressource, comme une salle.`,
        `**Planning.** Il répond à : « qui couvre quel poste ? » Un planning partagé appartient à une équipe, et un responsable le remplit.`,
        `**Tâche.** Elle répond à : « que faut-il finir, et pour quel jour ? » Elle n’a pas forcément d’heure.`,
        `**Réservation.** Elle répond à : « pour qui cette salle ou cette voiture est-elle retenue ? » Elle peut être refusée.`,
        `**Disponibilité.** Elle répond à : « peut-on me proposer cette heure ? » Elle se calcule à partir des quatre autres. Elle ne se devine pas à partir d’une case vide.`,
      ], after: [
        `Un logiciel agenda peut afficher les tâches et les congés. Il ne devrait pas les gérer : il les lit là où ils vivent, et en tire une disponibilité.`,
      ] },
      { heading: 'Trouver une heure à cinq : quatre façons de chercher', body: [
        `Reprenons nos cinq personnes sur les quatre jours où Alger et Lyon travaillent toutes les deux, du lundi 7 au jeudi 10 juin 2027. Huit heures par jour, donc 32 créneaux d’une heure, à l’heure d’Alger. Dans cet exemple construit, nous connaissons la vérité : les cinq sont libres ensemble 5 fois.`,
        `Changez la façon de chercher. Une silhouette sous l’eau est une heure prise que cette façon ne voit pas.`,
      ], visual: 'creneaux', after: [
        `**Demander par message** et garder le premier « ça me va » : 1 créneau, mardi à 10 h, et c’est une erreur. **Chercher une case vide** dans les cinq agendas visibles : 15 créneaux proposés, dont 10 par erreur. **Lire les heures occupées de tous les agendas,** y compris les agendas privés que chacun a accepté de relier : 12 proposés, dont 7 par erreur. **Lire aussi les trajets, les horaires, les heures protégées et les réservations sous réserve :** 6 proposés, dont 1 par erreur.`,
        `Les 5 bons créneaux ne changent pas : lundi 14 h, mardi 15 h, mercredi 10 h et 14 h, jeudi 11 h. **Ce qui change, c’est le nombre de mauvaises propositions qui les entourent.**`,
        `Il reste une erreur, jeudi à 9 h : Lina a un rendez-vous qu’elle n’a écrit nulle part. Aucun logiciel ne le trouvera. Une invitation reste donc une question, même quand la machine propose. (L’heure mal lue par Paul est un autre problème, traité plus bas avec les fuseaux.)`,
      ] },
      { heading: 'Les statuts : plus que libre ou occupé', body: [
        `Quatre statuts suffisent pour une première version, et chacun change ce que l’application propose.`,
      ], list: [
        `**Libre.** La personne accepte qu’on lui propose cette heure. C’est un choix, pas une absence d’information.`,
        `**Occupé.** L’heure n’est pas proposée. Le motif n’est pas affiché.`,
        `**Sous réserve.** Une option est posée, à confirmer avant une date. L’heure n’est pas proposée, mais l’organisateur voit qu’elle peut se libérer. Une option sans réponse expire seule.`,
        `**En route, ou ne pas déranger.** La personne travaille, mais ne peut pas être en réunion.`,
      ], after: [
        `Et une cinquième mention, qui n’est pas un statut : **« rien de noté ».** L’application l’affiche autrement que « libre », par exemple en pointillé, tant que la personne n’a pas confirmé sa semaine.`,
        `Les agendas existants connaissent déjà ces nuances. La [documentation de Microsoft](${L.mssched}) montre cinq valeurs dans ses réponses : libre, sous réserve, occupé, absent du bureau, et « travaille ailleurs ». Si votre application lit un autre agenda, gardez la nuance au lieu de tout réduire à deux couleurs.`,
      ] },
      { heading: 'Un rendez-vous rempli', body: [
        `Voici la réunion de Nadia, déplacée à l’un des cinq bons créneaux. L’exemple est construit.`,
      ], list: [
        `**Titre :** « Point sur la ligne 2 ».`,
        `**Organisatrice :** Nadia. Remplaçante : Lina.`,
        `**Doivent être là :** Lina, Karim, Yacine.`,
        `**Peut être là :** Paul, à distance.`,
        `**Lieu :** grande salle, bureau d’Alger, avec un lien vidéo.`,
        `**Heure :** mercredi 9 juin 2027, de 10 h à 11 h, heure d’Alger ; de 11 h à 12 h à Lyon.`,
        `**Trajets :** Karim vient d’un autre site d’Alger. 45 minutes de route et 10 minutes de marge, donc un départ à 9 h 05. Le trajet du retour est aussi bloqué.`,
        `**Salle :** grande salle, retenue avec les personnes. **Voiture :** aucune.`,
        `**Statut :** à confirmer jusqu’à mardi, 17 h.`,
        `**Qui voit quoi :** les cinq voient tout ; les autres voient « occupé, sur site ».`,
        `**Si une présence obligatoire est refusée :** la salle est libérée, et l’application propose mercredi 14 h ou jeudi 11 h.`,
      ], after: [
        `La dernière ligne mérite le plus d’attention. Décider d’avance ce qui se passe en cas de refus évite une série de messages le matin même.`,
      ] },
      { heading: 'Le même rendez-vous, vide, à copier', body: [
        `Copiez ces lignes dans un document et remplissez-les pour trois réunions réelles de votre entreprise. Les lignes difficiles à remplir sont vos règles.`,
      ], list: [
        `**Titre :** [ce que les invités lisent]`,
        `**Titre public :** [ce que les autres lisent, ou « occupé »]`,
        `**Organisateur et remplaçant :** [deux noms]`,
        `**Doivent être là :** [noms ; un seul refus annule l’heure]`,
        `**Peuvent être là :** [noms ; un refus ne change rien]`,
        `**Lieu :** [salle, adresse, ou lien vidéo]`,
        `**Heure et ville :** [jour, début, fin, fuseau]`,
        `**Trajet avant et après :** [minutes, par personne]`,
        `**Salle, voiture, équipement :** [ce qui doit être retenu en même temps]`,
        `**Statut et date limite :** [confirmé, ou sous réserve jusqu’au…]`,
        `**En cas de refus :** [ce qui est libéré, ce qui est proposé]`,
        `**Date de fin, si la réunion se répète :** [jour]`,
      ] },
      { heading: 'Mardi 10 h à Lyon, quelle heure à Alger ?', body: [
        `Une réunion a un lieu sur la terre. « 10 h » sans ville est une moitié d’information. Prenons une réunion chaque mardi à 10 h, heure de Lyon, pendant toute l’année 2027. Ici, le calendrier est réel. Déplacez le curseur mois par mois.`,
      ], visual: 'horloges', after: [
        `En janvier et en février, les deux horloges disent la même chose. En mars, quatre mardis tombent à 10 h à Alger, et le cinquième, le 30 mars, à 9 h. **Du 30 mars au 26 octobre, la réunion est à 9 h à Alger : 31 mardis sur 52.** En novembre et en décembre, elle revient à 10 h.`,
        `L’explication tient en deux lignes. L’Algérie garde la même heure toute l’année : la [base de fuseaux de l’IANA](${L.tzaf}) y note UTC+1 sans changement d’heure depuis mai 1981. Dans l’Union européenne, les horloges changent [le dernier dimanche de mars et le dernier dimanche d’octobre](${L.eccom}), donc le 28 mars et le 31 octobre 2027.`,
        `**Une application qui a enregistré « 10 h, Alger » pour cette réunion de Lyon se trompe d’une heure ces 31 mardis-là.** La réunion a été créée à Lyon : c’est « Europe/Paris » qu’il faut garder, puis calculer l’heure d’Alger à l’affichage.`,
        `Ces règles sont celles en vigueur le jour où nous avons lu les pages. La même page européenne rappelle qu’une proposition de 2018 voudrait mettre fin à ces changements et qu’elle attend un accord. C’est pourquoi un fuseau vient de la base tenue à jour, jamais d’un « +1 » écrit dans le code.`,
      ] },
      { heading: 'Quatre jours communs, un mois différent, des jours fériés', body: [
        `Une semaine de travail du dimanche au jeudi ici, du lundi au vendredi là-bas : il reste quatre jours communs, du lundi au jeudi. Le vendredi et le dimanche, un seul côté travaille.`,
      ], list: [
        `**Chaque personne porte ses jours et ses heures,** et non l’entreprise entière. Une invitation un dimanche à Paul affiche une question avant l’envoi : « Paul ne travaille pas ce jour-là. Continuer ? »`,
        `**Pendant le Ramadan,** chaque entreprise fixe ses horaires. L’application a une « période » avec une date de début, une date de fin et des heures. Une personne la confirme, car les dates du calendrier hégirien sont confirmées tard.`,
        `**Les jours fériés s’importent par fichier.** Notre page sur les [jours fériés en Algérie en 2027](${L.feries}) donne un fichier ICS ; les dates hégiriennes y sont des estimations.`,
        `**Un jour férié annoncé tard** ne supprime rien. Il ouvre la liste des rendez-vous touchés, et chaque organisateur décide.`,
        `**Les jours fériés du partenaire** sont une deuxième liste. Paul a les siens.`,
      ] },
      { heading: 'La réunion qui se répète, et qui ne finit jamais', body: [
        `Une réunion hebdomadaire est une série : une règle, des dates, et des exceptions. Quand quelqu’un change une date, l’application pose une question, avec trois réponses : « cette fois », « celle-ci et les suivantes », « toutes ».`,
      ], list: [
        `**L’exception garde un lien avec sa série.** Si le mardi 8 est déplacé au mercredi 9, puis que la série passe à 11 h, l’application montre l’exception et demande ce qu’il faut en faire.`,
        `**Le passé ne change pas.** « Toutes » veut dire toutes celles à venir ; les réunions déjà tenues gardent leur heure.`,
        `**La salle suit la série.** Si elle est prise pour deux dates sur douze, l’écran montre ces deux dates avant de confirmer.`,
        `**La date de fin est obligatoire.** Deux semaines avant, l’organisateur lit : « Cette série se termine le 29 juin. La renouveler ? »`,
      ], after: [
        `Pourquoi l’obligation ? Un calcul construit : six personnes, une heure par semaine. Sans date de fin, 52 semaines font 6 × 52 = 312 heures de présence en un an. Avec une fin après douze réunions, 6 × 12 = 72 heures, puis une question. Nous ne disons pas que 312 heures sont de trop. **Nous disons que quelqu’un doit l’avoir décidé.**`,
      ] },
      { heading: 'La salle, la voiture et le technicien : tout, ou rien', body: [
        `Une visite chez un client demande parfois cinq choses à la fois. Voici une autre semaine construite, du dimanche au jeudi, 9 heures par jour, donc 45 créneaux. L’organisatrice seule en a 30. Cochez ce que la réunion demande.`,
      ], visual: 'besoins', after: [
        `Le technicien seul fait passer de 30 à 23 créneaux. La grande salle seule, à 16. La voiture seule, à 17. Le projecteur seul, à 25. L’heure du client seule, à 14. **Avec les cinq, il en reste 2,** le premier jeudi à 10 h.`,
        `La règle qui compte vient ensuite. L’application vérifie les cinq dans une seule opération. Si tout est libre, tout est retenu. **Si la voiture est refusée, la salle est rendue à l’instant même.** Sinon, une salle reste bloquée pour une visite qui n’aura pas lieu.`,
        `Et quand rien ne convient, l’écran ne dit pas seulement « aucun créneau ». Il dit quel besoin bloque : « sans la grande salle, 3 créneaux de plus ». L’organisatrice choisit.`,
      ] },
      { heading: 'Les salles : quatre informations et un délai', body: [
        `Une salle se décrit en quatre lignes : son nom, sa capacité, son équipement, son site. Ajoutez « hors service jusqu’au… », avec une raison.`,
      ], list: [
        `**À la porte, un écran.** Il affiche « occupée jusqu’à 11 h » ou « libre jusqu’à 14 h ». Il n’affiche pas le titre d’une réunion privée.`,
        `**Un bouton « nous sommes là ».** Sans lui, la salle est rendue après un délai que l’entreprise choisit.`,
        `**Un bouton « nous avons fini ».** La fin de l’heure redevient disponible.`,
        `**Une réservation sur place,** pour les 30 prochaines minutes, si la salle est libre.`,
      ], after: [
        `Quel délai ? Exemple construit : une seule salle, une journée de huit réservations d’une heure. Pour trois d’entre elles, personne ne vient, et deux équipes arrivent en retard, de 7 et de 12 minutes.`,
        `**Après 5 minutes,** 165 minutes de salle sont rendues, mais les deux équipes en retard perdent leur place. **Après 10 minutes,** 150 minutes rendues, une équipe perd sa place. **Après 15 minutes,** 135 minutes rendues, et personne n’est mis dehors. Dans cet exemple, dix minutes d’attente de plus coûtent 30 minutes de salle et évitent deux conflits.`,
      ] },
      { heading: 'Les voitures et l’équipement partagé', body: [
        `Une voiture est une salle qui se déplace : elle n’est pas toujours là où la réservation suivante l’attend.`,
      ], list: [
        `**Un lieu de départ et un lieu de retour.** Si la voiture finit à Sétif, elle n’est pas disponible à Alger le lendemain matin.`,
        `**Qui peut la prendre.** Une liste de conducteurs autorisés, tenue par une personne nommée.`,
        `**Une marge entre deux réservations,** pour le plein, le nettoyage et le retard.`,
        `**Le projecteur, la mesure laser, la tablette de démonstration :** même règle, avec le nom de qui l’a en main.`,
        `**Une panne ferme la ressource** et ouvre la liste des rendez-vous touchés.`,
      ], after: [
        `Les échéances, l’entretien et l’affectation des véhicules sont un autre sujet : voyez [la gestion du parc automobile](${L.parc}).`,
      ] },
      { heading: 'Quatre rendez-vous, trois trajets, un impossible', body: [
        `L’agenda affiche quatre rendez-vous qui ne se touchent pas. Tout semble tenir. L’exemple est construit, et les durées de trajet sont saisies par la personne.`,
      ], list: [
        `**De 9 h à 10 h, puis de 10 h 30 à 11 h 30.** 30 minutes entre les deux, 45 minutes de route : il manque 15 minutes.`,
        `**Jusqu’à 11 h 30, puis de 13 h à 14 h.** 90 minutes, 50 de route : il en reste 40.`,
        `**Jusqu’à 14 h, puis de 14 h 30 à 15 h 30.** 30 minutes, 25 de route : il en reste 5.`,
      ], after: [
        `Deux trajets sur trois tiennent. Avec une marge de 10 minutes, un seul tient. L’application affiche donc le trajet comme une bande entre deux rendez-vous et propose de décaler le deuxième à 10 h 45, ou à 10 h 55 avec la marge.`,
        `La durée peut venir d’un service de cartes ou d’un tableau que vos équipes remplissent, site par site. Le tableau est moins précis, mais il fonctionne sans abonnement et il connaît vos parkings.`,
      ] },
      { heading: 'Que voit un collègue ? Quand, pas pourquoi', body: [
        `Voici six rendez-vous d’une même collègue, chacun avec un détail privé, et huit questions qu’un collègue peut poser. L’exemple est construit. Changez le niveau de partage.`,
      ], visual: 'niveaux', after: [
        `**Rien :** aucune question ne trouve de réponse. **Seulement « occupé » :** 3 réponses sur 8, aucun détail exposé. **Le titre aussi :** 4 réponses, mais 4 détails sur 6 sont lisibles par tous, dont un rendez-vous médical. **Tout :** 8 réponses, et 6 détails exposés.`,
        `Passer de « occupé » au titre rapporte une réponse et expose quatre détails. **Le milieu utile est ailleurs : « occupé », avec une catégorie de lieu,** sur site, en route ou à distance. Dans notre exemple : 6 réponses sur 8, et aucun détail exposé.`,
        `Les deux questions qui restent, « sur quel dossier ? » et « avec qui ? », se posent à la personne. C’est à elle d’y répondre.`,
      ] },
      { heading: 'Le réglage par défaut, et les rendez-vous privés', body: [
        `Un réglage que personne n’ouvre reste tel qu’il est. Le réglage par défaut est donc une décision de l’entreprise.`,
      ], list: [
        `**Pour tous :** « occupé » et la catégorie de lieu.`,
        `**Pour les invités d’un rendez-vous :** tout ce qui concerne ce rendez-vous.`,
        `**Pour un rendez-vous privé :** « occupé », et rien d’autre, y compris pour la direction et l’assistante. La catégorie de lieu disparaît aussi.`,
        `**Dans un agenda relié,** l’application prend l’heure et le statut. Elle ne copie ni le titre, ni le lieu, ni les notes.`,
        `**Pour l’administrateur :** dites aux équipes, par écrit, ce qu’il peut lire.`,
      ], after: [
        `Sur ce dernier point, la [page d’aide de Google Agenda](${L.gshare}) est claire : un niveau de partage montre seulement les heures occupées, sans les détails ; et, dans un compte professionnel, l’administrateur peut avoir des autorisations particulières qui lui montrent l’agenda et ses détails. « Privé » veut dire « caché aux collègues », pas « caché à tous ». Écrivez-le dans votre application, à côté du bouton.`,
        `Pour ce que votre entreprise peut lire ou conserver, demandez à un juriste avant de choisir.`,
      ] },
      { heading: 'L’assistante qui tient l’agenda de la direction', body: [
        `Une personne remplit l’agenda d’une autre. Cela ne doit pas passer par un mot de passe prêté.`,
      ], list: [
        `**Un droit donné par la personne elle-même,** depuis son compte, avec une date de fin si elle le souhaite.`,
        `**Trois niveaux :** proposer, ajouter, déplacer.`,
        `**Une trace :** « ajouté par Lina pour Nadia, dimanche, 9 h 12 ».`,
        `**Les rendez-vous privés restent « occupé »** pour elle aussi.`,
        `**Un retrait immédiat,** d’un bouton, sans demander à l’informatique.`,
      ] },
      { heading: 'Des heures que personne ne peut remplir à votre place', body: [
        `Un agenda ouvert à tous peut être rempli par tous. Il lui faut une limite.`,
      ], list: [
        `**Des heures protégées,** choisies par chacun, dans une limite fixée par l’entreprise : par exemple deux demi-journées par semaine.`,
        `**Une plage sans réunion,** commune à l’équipe, si la direction la décide et la respecte.`,
        `**Une pause entre deux réunions :** l’application peut proposer 50 minutes au lieu d’une heure.`,
        `**Une exception possible,** avec une phrase : « Nadia est occupée à cette heure. Pourquoi la demander ? » Nadia lit la raison, puis accepte ou refuse.`,
      ], after: [
        `Une heure protégée s’affiche « occupé », comme les autres. Personne n’a à se justifier de réfléchir.`,
      ] },
      { heading: 'L’invitation : quatre réponses, dont le silence', body: [
        `Accepter, refuser, proposer une autre heure. Et la quatrième, que l’écran doit montrer : **« pas de réponse ».** Elle ne devient jamais « oui » avec le temps.`,
      ], list: [
        `**L’organisateur voit deux nombres :** « 2 présences obligatoires sur 3 confirmées, 1 sans réponse ».`,
        `**Une autre heure proposée** montre tout de suite si les autres personnes, la salle et la voiture sont disponibles.`,
        `**Un refus n’exige pas de raison.** Un champ vide suffit.`,
        `**Une présence facultative qui refuse** ne déclenche aucune alerte.`,
      ], after: [
        `**L’invité qui n’a pas de compte** reçoit un lien. Ce lien montre ce rendez-vous et lui seul : l’heure dans les deux villes, l’adresse, trois boutons de réponse. Ni la liste complète des invités, ni le reste de l’agenda. Il cesse de fonctionner après la réunion, et l’organisateur peut le couper avant.`,
      ] },
      { heading: 'Deux rappels, pas douze', body: [
        `Un rappel la veille, un rappel avant le départ. Le second se calcule.`,
      ], list: [
        `**La veille :** « Demain, 10 h, grande salle. Karim part à 9 h 05. »`,
        `**Avant le départ :** heure du rendez-vous, moins le trajet, moins la marge, moins un quart d’heure. Pour Karim : 10 h, moins 45 minutes, moins 10, moins 15, donc 8 h 50.`,
        `**Pour une réunion dans le bâtiment :** cinq minutes avant suffisent.`,
        `**En cas de changement :** un message qui dit l’ancienne heure et la nouvelle.`,
      ], after: [
        `Le choix entre notification, SMS et courriel est traité dans [notre page sur les notifications](${L.notif}).`,
      ] },
      { heading: 'Deux agendas, une seule vérité', body: [
        `Vos équipes ont peut-être déjà un agenda sur leur téléphone. L’application n’a pas à le remplacer : elle doit s’y relier. Exemple construit : douze changements sont faits un matin, entre 8 h 05 et 11 h 30, dans l’autre agenda. À 11 h 45, un collègue réserve des heures qui lui semblent libres. Changez le lien.`,
      ], visual: 'liens', after: [
        `**Un fichier importé la veille :** aucun des 12 changements n’est connu, 4 doubles réservations. **Une adresse suivie, relue à 9 h :** 4 connus, 8 inconnus, 3 doubles réservations. **Des notifications :** 11 connus, 1 perdu, 1 double réservation. **Les mêmes, avec une relecture régulière et un contrôle au moment de confirmer :** 12 connus, aucune double réservation.`,
        `Pourquoi ne pas s’arrêter aux notifications ? Parce que [Google écrit](${L.gpush}) qu’elles « are not 100% reliable » et qu’une petite partie des messages se perd en temps normal. Un abonnement a aussi une fin : pour les rendez-vous d’Outlook, [Microsoft fixe](${L.mssub}) un maximum de 10 080 minutes, soit sept jours au plus. L’application doit donc le renouveler, et prévenir quelqu’un si le renouvellement échoue.`,
        `Pour l’adresse suivie, prudence sur le délai. Notre exemple relit toutes les trois heures. Quand c’est Outlook qui suit une adresse, [sa page d’aide](${L.msics}) annonce une mise à jour environ toutes les trois heures, et précise qu’elle peut prendre plus de 24 heures.`,
        `Le contrôle final est une question posée à la source, juste avant de confirmer. [Celle de Google](${L.gfree}) renvoie les heures occupées de plusieurs agendas en une demande, 50 au plus, en temps universel si l’on ne précise rien. **Et ce que personne n’a noté reste inconnu,** quel que soit le lien.`,
      ] },
      { heading: 'Ce que le téléphone laisse lire', body: [
        `L’application mobile ne peut pas ouvrir l’agenda du téléphone sans accord. Demandez le plus petit accès qui suffit.`,
      ], list: [
        `**Ajouter seulement.** Sur iPhone, [Apple](${L.apple}) permet de demander un accès en écriture seule : l’application ajoute un rendez-vous et ne lit rien.`,
        `**Lire.** La même page précise qu’une application ne peut pas demander un accès en lecture seule : pour lire, il faut l’accès complet.`,
        `**Sur Android,** lire et écrire sont deux autorisations distinctes.`,
        `**Une phrase avant la question du système :** « Nous lirons vos heures occupées, jamais vos titres. Vous pouvez refuser : vos collègues verront alors “rien de noté”. »`,
      ], after: [
        `Un refus est une réponse normale. L’application continue de fonctionner, et l’écran dit ce qu’elle ne sait plus.`,
      ] },
      { heading: 'Sans réseau : lire sa journée, noter un souhait', body: [
        `Dans un sous-sol ou sur la route, l’agenda reste lisible.`,
      ], list: [
        `**La journée et la semaine** sont gardées dans le téléphone, avec l’heure de la dernière mise à jour.`,
        `**Une réservation faite hors ligne est un souhait.** Elle s’affiche « à confirmer au retour du réseau », et la salle n’est pas retenue.`,
        `**Au retour du réseau,** l’application demande. Si la salle est prise, elle propose l’heure suivante.`,
      ], after: [
        `Afficher « réservé » sans avoir pu demander serait faux. Pour la mécanique, voyez [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Arabe, français, darija : les heures ne se retournent pas', body: [
        `Un agenda en deux langues est plus qu’une traduction de boutons.`,
      ], list: [
        `**La semaine commence le dimanche,** et chacun peut changer ce réglage.`,
        `**Jour, puis mois.** « 08/06 » est le 8 juin. Écrire le nom du mois supprime le doute.`,
        `**24 heures.** « 14:00 », et non « 2 h ».`,
        `**En arabe, la semaine se lit de droite à gauche,** mais « 10:00 » garde son ordre. « De 9 h à 10 h » doit rester dans le bon sens : c’est un point à tester.`,
        `**La langue de l’invitation est celle de l’invité,** pas celle de l’organisateur.`,
        `**La darija peut servir à la voix et aux messages courts.** Faites relire ces phrases par vos équipes.`,
      ], after: [
        `Les pièges de l’affichage sont détaillés dans [l’application en arabe et en français](${L.langues}).`,
      ] },
      { heading: 'Qui a déplacé cette réunion ?', body: [
        `Un rendez-vous change plusieurs fois. L’historique évite les suppositions.`,
      ], list: [
        `**Trois informations par changement :** qui, quand, de quoi à quoi. « Déplacé par Lina, lundi 16 h 20, de mardi 10 h à mercredi 10 h. »`,
        `**Une réunion annulée reste visible,** barrée, jusqu’à la fin du jour.`,
        `**Deux personnes modifient en même temps :** la seconde lit la nouvelle version avant d’enregistrer.`,
        `**Une réponse donnée pour l’ancienne heure** ne vaut plus pour la nouvelle : l’application redemande.`,
      ], after: [
        `**Quand une personne quitte l’entreprise,** ses rendez-vous à venir reçoivent un nouvel organisateur, choisi dans une liste, un par un ou en une fois. Ses rendez-vous privés sont effacés. Les séries qu’elle avait créées sont renouvelées ou arrêtées, jamais laissées seules.`,
      ] },
      { heading: 'Ce que l’IA peut proposer, et ce qu’elle ne fait pas', body: [
        `Elle lit une phrase et prépare un formulaire. Une personne confirme.`,
      ], list: [
        `**Lire un message ou une voix :** « mardi vers dix heures avec Karim à Sétif » devient un rendez-vous proposé, avec le doute affiché : « quel mardi ? le 8 ou le 15 ? »`,
        `**Préparer la liste des créneaux possibles,** avec la raison de chacun.`,
        `**Résumer la journée :** trois rendez-vous, un départ à 9 h 05, une réponse attendue.`,
        `**Retrouver :** « quand avons-nous vu ce fournisseur ? », seulement dans ce que la personne a le droit de lire.`,
      ], after: [
        `**Quatre interdits.** Accepter à votre place. Déplacer le rendez-vous d’un autre. Deviner un fuseau. Noter des personnes d’après leur agenda. Mesurez aussi ce qu’elle lit bien, avec cinquante phrases de vos propres équipes, en darija, en arabe et en français.`,
        `Une [IA privée](${L.ai}) peut fonctionner sur vos serveurs, pour que les rendez-vous de l’entreprise ne partent pas ailleurs. Et pour le compte rendu de la réunion elle-même, voyez [la transcription](${L.reunion}).`,
      ] },
      { heading: 'Un outil pour se retrouver, pas pour surveiller', body: [
        `Un agenda dit où quelqu’un a prévu d’être. Il ne dit rien de la qualité de son travail.`,
      ], list: [
        `**Aucun « taux d’occupation » par personne,** aucun classement, aucune couleur pour les semaines peu remplies.`,
        `**Aucune position du téléphone.** « En route » est un statut choisi, pas un point sur une carte.`,
        `**Des chiffres sur les salles et les réunions,** jamais sur les personnes.`,
        `**Une règle écrite,** lisible par tous, sur ce que l’entreprise regarde.`,
      ], after: [
        `Il y a aussi une raison pratique. **Une personne qui se sent observée peut remplir son agenda pour paraître occupée.** L’agenda devient faux, et plus personne ne trouve une heure.`,
      ] },
      { heading: 'La première version : cinq éléments', body: [
        `Commencez par ce qui aurait évité la scène du mardi.`,
      ], preOrdered: [
        `**Les personnes,** avec leurs jours, leurs heures et leur fuseau.`,
        `**Quatre statuts,** et « rien de noté » affiché à part.`,
        `**Une salle,** retenue avec les personnes ou pas du tout.`,
        `**L’invitation,** avec ses quatre réponses.`,
        `**Un lien vers l’agenda existant,** avec le contrôle au moment de confirmer.`,
      ], after: [
        `Attendent la suite : les voitures, l’écran à la porte, l’assistante, l’IA, le lien avec votre logiciel commercial. Une équipe de dix personnes pendant un mois montrera lequel passe en premier.`,
      ] },
      { heading: 'Neuf erreurs à repérer sur une démonstration', body: [
        `Demandez à voir chacun de ces cas à l’écran.`,
      ], list: [
        `**« Libre » affiché** pour une personne qui n’a rien rempli.`,
        `**Une heure sans ville** dans l’invitation envoyée à l’étranger.`,
        `**Un décalage écrit en dur,** « +1 », au lieu d’un fuseau.`,
        `**Une salle encore bloquée** après l’annulation de la réunion.`,
        `**Une série sans date de fin.**`,
        `**« Accepté » par défaut** après trois jours de silence.`,
        `**Le titre d’un rendez-vous privé** sur l’écran de la porte.`,
        `**« Synchronisé »,** sans dire à quelle heure.`,
        `**Un rappel qui compte les minutes** sans compter le trajet.`,
      ] },
      { heading: 'Le premier mois : quatre choses à compter', body: [
        `Nous n’annonçons aucun gain. Comptez ce que l’outil fait, pour l’équipe entière.`,
      ], list: [
        `**Les rendez-vous déplacés,** et la cause quand elle est connue.`,
        `**Les doubles réservations,** de personnes comme de salles.`,
        `**Les salles réservées et restées vides.**`,
        `**Les invitations sans réponse** au moment où la réunion commence.`,
      ], after: [
        `Ajoutez une question à cinq personnes : « quand avez-vous cessé de faire confiance à une case vide ? » La réponse vous dira quoi réparer.`,
      ] },
      { heading: 'Douze phrases à mettre dans votre cahier des charges', body: [
        `Chacune se vérifie devant un écran. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Une heure sans information s’affiche « rien de noté », jamais « libre ».`,
        `Chaque rendez-vous est enregistré avec un fuseau nommé, par exemple « Africa/Algiers » ou « Europe/Paris ».`,
        `Une réunion créée à Lyon à 10 h reste à 10 h à Lyon toute l’année, et l’écran d’Alger affiche 9 h le 30 mars 2027.`,
        `Les personnes, la salle et la voiture sont retenues dans une seule opération, ou aucune ne l’est.`,
        `Deux demandes simultanées pour la même salle donnent une réservation et un refus.`,
        `Un rendez-vous privé s’affiche « occupé », sans titre, ni lieu, ni invités, pour tous les autres comptes.`,
        `Une invitation sans réponse reste « pas de réponse ».`,
        `Une série ne peut pas être enregistrée sans date de fin.`,
        `Avant de confirmer, l’application relit les heures occupées dans les agendas reliés.`,
        `L’écran affiche l’heure de la dernière mise à jour de chaque agenda relié.`,
        `Chaque changement garde son auteur, son heure, l’ancienne valeur et la nouvelle.`,
        `Aucun écran ni export ne donne un taux d’occupation par personne.`,
      ] },
      { heading: 'L’accepter après une vraie semaine', body: [
        `Une démonstration de vingt minutes montre une réunion qui se passe bien. Prenez cinq personnes, une salle, une semaine, et provoquez les ennuis.`,
      ], list: [
        `**Dimanche :** chacun relie son agenda. Une personne refuse, volontairement.`,
        `**Lundi :** deux personnes réservent la même salle au même moment, au signal.`,
        `**Mardi :** créez une réunion à 10 h, heure de Lyon, pour le 30 mars 2027. Lisez l’heure sur un téléphone réglé à Alger.`,
        `**Mercredi :** notez un rendez-vous privé, puis regardez-le depuis trois autres comptes.`,
        `**Jeudi :** passez en mode avion, réservez, revenez au réseau.`,
        `**Dans la semaine :** coupez le lien d’un agenda relié et regardez ce que dit l’écran.`,
      ], after: [
        `Pour organiser l’essai et écrire les réserves, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**Deux personnes réservent la même salle à la même seconde.** Une seule réservation passe. « La salle vient d’être prise. Libre à 11 h, ou petite salle maintenant. »`,
        `**L’organisateur est absent.** Le remplaçant prend la main. « Nadia est absente. Lina conduit la réunion. »`,
        `**Les horloges changent.** Rien ne bouge à Lyon, l’affichage change à Alger. « À partir du 30 mars : 9 h pour vous, 10 h à Lyon. »`,
        `**Une personne passe une semaine dans un autre pays.** Les deux heures restent visibles. « 10 h à Alger, 13 h là où vous êtes. »`,
        `**Un jour férié est annoncé tard.** L’application liste, l’organisateur décide. « 4 rendez-vous tombent ce jour-là. Que faire de chacun ? »`,
        `**Une salle est hors service.** Elle est fermée et les réservations sont listées. « Grande salle fermée jusqu’à jeudi. Votre réunion cherche une salle de 6 places. »`,
        `**L’invité n’a pas de compte.** Il ouvre son lien. « Mercredi 9 juin, 11 h à Lyon, 10 h à Alger. Serez-vous présent ? »`,
        `**Un rendez-vous est déplacé hors ligne.** Le changement attend. « Demande enregistrée. À confirmer au retour du réseau. »`,
        `**L’accès à l’agenda est refusé.** L’application continue. « Vos collègues verront “rien de noté” quand vous n’avez rien saisi ici. »`,
        `**Une série change pour une seule date.** L’exception est marquée. « Cette fois seulement : mercredi au lieu de mardi. »`,
        `**Le lien avec l’autre agenda est coupé.** L’écran le dit, à la personne et à l’organisateur. « Agenda de Yacine non lu depuis 9 h. Demandez-lui avant de confirmer. »`,
        `**Un rendez-vous est privé.** Rien d’autre ne sort. « Occupé. »`,
      ] },
      { heading: 'Douze mots pour parler avec l’équipe technique', body: [
        `Une phrase chacun.`,
      ], list: [
        `**iCalendar (ICS) :** le format de fichier commun pour échanger des rendez-vous.`,
        `**CalDAV :** un protocole pour lire et modifier un agenda à distance.`,
        `**Free/busy :** la liste des heures occupées, sans les motifs.`,
        `**Fuseau IANA :** un nom comme « Africa/Algiers », relié à une base mise à jour des règles d’heure.`,
        `**UTC :** l’heure de référence, utile pour comparer, insuffisante pour enregistrer une réunion future.`,
        `**Règle de récurrence :** la phrase qui décrit une série, « chaque mardi jusqu’au 29 juin ».`,
        `**Jeton de synchronisation :** un repère qui permet de demander seulement ce qui a changé.`,
        `**Webhook :** un message envoyé par l’autre agenda quand quelque chose change.`,
        `**Verrou optimiste :** l’enregistrement est refusé si quelqu’un a modifié la fiche entre-temps.`,
        `**Transaction :** plusieurs réservations qui réussissent ensemble ou échouent ensemble.`,
        `**Tentative :** le mot anglais du format pour « sous réserve ».`,
        `**Journal d’audit :** la liste de qui a lu ou changé quoi, et quand.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application d’agenda partagé en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez trois noms, et posez à chacun les mêmes questions.`,
      ], list: [
        `[Entreprises de développement d’applications en Algérie](${L.topapp})`,
        `[Entreprises de logiciel sur mesure en Algérie](${L.sm})`,
        `[Développement SaaS en Algérie](${L.saas}), si vous voulez vendre ce produit`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises en matière d’agendas. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran, pas une réponse.**`,
      ], ordered: [
        `**« Que devient ma réunion du mardi à 10 heures de Lyon le 30 mars ? »**`,
        `**« Qu’affichez-vous pour une personne qui n’a rien noté ? »**`,
        `**« La voiture est refusée : que devient la salle ? »**`,
        `**« Montrez-moi mon rendez-vous privé depuis le compte d’un collègue. »**`,
        `**« Une notification se perd : quand le savez-vous ? »**`,
        `**« Deux personnes prennent la même salle en même temps : que lit chacune ? »**`,
      ] },
      { heading: 'Symloop, et vos règles de réunion', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez à y voir la réunion du 30 mars.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec trois rendez-vous remplis à la main et la liste de vos salles. Voyez [le développement logiciel](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’agenda partagé', faq: [
        { q: 'Qu’est-ce qu’un agenda partagé ?', a: `C’est un agenda que plusieurs personnes peuvent lire, et parfois remplir. Il montre quand chacun est pris, réserve une salle ou une voiture, et envoie les invitations. Chacun choisit ce que les autres voient.` },
        { q: 'Existe-t-il un agenda partagé gratuit ?', a: `Des services de messagerie en proposent un, et votre entreprise en utilise peut-être déjà un. Regardez là d’abord. Lisez leurs conditions du jour, elles changent.` },
        { q: 'Quelle est la différence entre un agenda et un planning ?', a: `L’agenda dit où une personne doit être. Le planning dit qui couvre un poste à une heure donnée. Le premier se remplit par chacun, le second par un responsable.` },
        { q: 'Peut-on cacher le motif d’un rendez-vous ?', a: `Oui. Un collègue lit « occupé », avec ou sans catégorie de lieu. Un rendez-vous privé ne montre que « occupé ». Demandez aussi ce que l’administrateur peut lire.` },
        { q: 'Une application sur mesure fonctionne-t-elle avec Google Agenda et Outlook ?', a: `Les deux ont une documentation publique pour lire les heures occupées et recevoir les changements, avec l’accord du compte. Prévoyez une relecture régulière, car une notification peut se perdre.` },
        { q: 'Et avec un iPhone ?', a: `Oui, avec l’accord de la personne. Pour ajouter un rendez-vous, un accès en écriture seule suffit. Pour lire l’agenda du téléphone, Apple demande un accès complet.` },
        { q: 'Fonctionne-t-elle sans internet ?', a: `Vous pouvez lire votre journée et noter une demande. La réservation d’une salle attend le retour du réseau, parce que personne d’autre ne peut savoir que vous l’avez prise.` },
        { q: 'Peut-elle réserver une salle et une voiture ?', a: `Oui, dans la même opération que les personnes. Si l’une des trois est refusée, les autres sont rendues.` },
        { q: 'Comment gérer l’heure entre la France et l’Algérie ?', a: `Enregistrez l’heure avec la ville où la réunion est décidée. En 2027, avec les règles lues le 30 décembre 2026, Lyon a une heure d’avance sur Alger du 28 mars au 31 octobre.` },
        { q: 'Peut-elle être hébergée dans notre entreprise ?', a: `Oui, si elle est construite pour cela. Demandez qui fait les sauvegardes, qui installe les mises à jour, et comment les téléphones s’y connectent de l’extérieur.` },
        { q: 'Existe-t-elle en arabe ?', a: `Une application à vous peut être en arabe et en français, avec la semaine de droite à gauche et les heures dans leur ordre. Faites tester les deux langues par vos équipes.` },
        { q: 'Par où commencer ?', a: `Remplissez le modèle vide pour trois réunions réelles. Notez ce que votre agenda actuel n’a pas su dire. Cette liste est le début de votre cahier des charges.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'La case vide disait « rien de noté ». Tout le monde a lu « libre ».' },
      { after: 8, text: 'Du 30 mars au 26 octobre, la réunion est à 9 h à Alger : 31 mardis sur 52.' },
      { after: 27, text: 'Une personne qui se sent observée peut remplir son agenda pour paraître occupée.' },
    ],
    cta: { eyebrow: 'Vos salles, vos règles, vos deux pays', title: 'Que veut dire une case vide chez vous ?', body: 'Envoyez-nous trois rendez-vous remplis avec le modèle de cette page, et la liste de vos salles et de vos voitures. Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.creneau, kind: 'Réservation', name: 'Le même créneau réservé deux fois' },
      { href: '/ambassades-algerie-dans-le-monde-adresses-telephones-consulats-decalage-horaire-excel-json/', kind: 'Liste', name: 'Ambassades d’Algérie dans 98 pays, avec l’heure sur place' },
      { href: L.taches, kind: 'Équipe', name: 'Gestion des tâches : qui fait quoi, pour quand' },
      { href: L.rh, kind: 'Absences', name: 'Application RH : la demande de congé' },
      { href: L.feries, kind: 'Calendrier', name: 'Jours fériés 2027 : fichiers Excel et ICS' },
      { href: L.notif, kind: 'Messages', name: 'Notifications : quel canal pour quel message' },
      { href: L.sm, kind: 'Liste sourcée', name: 'Logiciel sur mesure en Algérie' },
    ] },
  },
  en: {
    kind: 'Companies, consulting offices, groups with several sites, sales teams, founders · Algeria · 2027',
    title: 'Shared calendar app for business in Algeria (2027): the box is empty, but is the person free?',
    dek: 'An empty box means “nothing noted”, not “free”. How to build a calendar app that tells the two apart, books people, room and car together, and shows the right hour in Algiers and in Lyon.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Shared calendar app', 'Shared calendar for business', 'Company calendar', 'Team calendar app', 'Calendar software', 'Shared schedule', 'Room and car booking', 'Meetings between Algeria and France'],
    intro: [
      `**Shared calendar app: it is useful when an empty box means that the person is really available, when one booking holds the people, the room and the car together, and when everyone reads the right hour in both countries.** Build your own when a meeting in your company follows rules that a ready-made calendar cannot hold.`,
      `This page is for the management of a company, a consulting office or a group with several sites, for a sales or after-sales team, for an Algerian company with partners in France, and for anyone who wants to create such a product. No knowledge of code is needed.`,
      `**Are you looking for a free calendar for a couple or a family?** The one already on your phones is enough. This page will not teach you anything more.`,
      `**The examples are constructed:** the company, the five people and their week, the 45 slots, the eight questions, the six private details and the twelve changes. They show a mechanism and measure nobody. Only the calendar of the Tuesdays of 2027 is real. The official pages cited were read on 30 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'Tuesday, 10:00: five empty boxes, two people at a door', body: [
        `The scene is constructed for the example. A company has an office in Algiers, a workshop in Sétif and a partner in Lyon. Nadia is preparing a meeting of five people, including the organiser, for Tuesday 8 June 2027.`,
      ], preOrdered: [
        `**Sunday.** Nadia opens the common calendar. On Tuesday at 10:00, all five boxes are empty. Four invitations go out.`,
        `**Monday.** Lina, Karim, Yacine and Paul answer “yes”. With Nadia, that makes five.`,
        `**Tuesday, 10:00.** Nadia and Lina are outside the big room. It is occupied by a supplier’s visit that nobody had noted.`,
        `**Tuesday, 10:05.** Karim is on the road between two sites. Yacine is at an appointment entered in a private phone calendar. Paul, in Lyon, connected at 10:00 local time, which was 09:00 in Algiers, and found nobody.`,
      ], after: [
        `Five positive answers, two people present, three absences and a room already taken: four different causes. Nobody lied and nobody was careless.`,
        `**The empty box said “nothing noted”. Everyone read “free”.** The rest of this page shows how software can tell the difference.`,
      ] },
      { heading: 'The short answer, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**“Empty” is not “free”.** You need at least four statuses: free, busy, tentative, on the road or do not disturb.`,
        `**A colleague needs to know when you are taken, not why.**`,
        `**An hour is stored with its time zone,** never as a bare number.`,
        `**A booking holds everything or holds nothing:** the people, the room, the car.`,
        `**A meeting that repeats has an end date.** Compulsory.`,
        `**No answer is shown as “no answer”,** never as “yes”.`,
        `**Two calendars linked with a delay contradict each other.** So the app checks once more at the moment of confirming.`,
        `**The calendar is there to bring people together.** It is not there to watch them or to score them.`,
      ], after: [
        `**What this page does not cover.** Clients who book online by themselves: [the same slot booked twice](${L.creneau}). Tasks: [who does what, and by when](${L.taches}). Leave: [the HR app](${L.rh}). Teams on rotating shifts: [who works tomorrow](${L.demain}). Rounds and site visits: [field service](${L.terrain}). People wanted by several projects: [managing several projects](${L.projets}).`,
      ] },
      { heading: 'Do you need to build your own?', body: [
        `Three cases, and only one calls for an app of your own.`,
      ], preOrdered: [
        `**A small team in one place.** The shared calendar of the mail service you already use is enough. Set it up in one afternoon, with three rules: everything that makes you unavailable is noted, even with the single word “busy”; the room has its own calendar and is invited like a person; every hour sent abroad carries the name of a city.`,
        `**Several sites, common needs.** Test a ready-made tool on a difficult meeting: a room, a car, and a guest in Lyon in July. Look at three things: the hour the guest reads, what happens to the room when the car is refused, and what a colleague sees of a private appointment.`,
        `**Your rules, your resources, your languages.** A visit needs an authorised technician, a specific vehicle and the client’s agreement. The invitation must go out in Arabic and in French. The appointment must appear in your sales software. In that case, an app of your own makes sense.`,
      ], after: [
        `If you hesitate, write down for one month the meetings that started badly, with the cause. If the causes are appointments nobody entered, the three rules are worth more than new software.`,
      ] },
      { heading: 'Calendar, schedule, task, booking, availability', body: [
        `Five words that get mixed up, and that do not need the same screen.`,
      ], list: [
        `**Calendar.** It answers: “where do I have to be, and when?” It belongs to a person or to a resource, such as a room.`,
        `**Schedule.** It answers: “who covers which post?” A shared schedule belongs to a team, and a manager fills it in.`,
        `**Task.** It answers: “what must be finished, and by which day?” It does not always have an hour.`,
        `**Booking.** It answers: “who is this room or this car held for?” It can be refused.`,
        `**Availability.** It answers: “can this hour be proposed to me?” It is worked out from the other four. It cannot be guessed from an empty box.`,
      ], after: [
        `Calendar software can show tasks and leave. It should not manage them: it reads them where they live, and works out availability from them.`,
      ] },
      { heading: 'Finding an hour for five: four ways to search', body: [
        `Let us go back to our five people, over the four days on which Algiers and Lyon both work, from Monday 7 to Thursday 10 June 2027. Eight hours a day, so 32 slots of one hour, in Algiers time. In this constructed example we know the truth: all five are free together 5 times.`,
        `Change the way of searching. A shape under the water is an hour that is taken and that this way does not see.`,
      ], visual: 'creneaux', after: [
        `**Ask by message** and keep the first “fine for me”: 1 slot, Tuesday at 10:00, and it is a mistake. **Look for an empty box** in the five visible calendars: 15 slots proposed, 10 of them by mistake. **Read the busy hours of every calendar,** including the private ones each person agreed to link: 12 proposed, 7 by mistake. **Read journeys, working hours, protected hours and tentative bookings too:** 6 proposed, 1 by mistake.`,
        `The 5 good slots do not change: Monday 14:00, Tuesday 15:00, Wednesday 10:00 and 14:00, Thursday 11:00. **What changes is the number of wrong proposals around them.**`,
        `One mistake remains, on Thursday at 09:00: Lina has an appointment that is not written anywhere. No software will find it. So an invitation is still a question, even when the machine makes the proposal. (The hour Paul misread is another problem, dealt with below under time zones.)`,
      ] },
      { heading: 'Statuses: more than free or busy', body: [
        `Four statuses are enough for a first version, and each one changes what the app proposes.`,
      ], list: [
        `**Free.** The person accepts that this hour is proposed. It is a choice, not a lack of information.`,
        `**Busy.** The hour is not proposed. The reason is not shown.`,
        `**Tentative.** An option is held, to be confirmed before a date. The hour is not proposed, but the organiser sees that it may open up. An option without an answer expires without anyone’s help.`,
        `**On the road, or do not disturb.** The person is working, but cannot be in a meeting.`,
      ], after: [
        `And a fifth label, which is not a status: **“nothing noted”.** The app shows it differently from “free”, with a dotted outline for example, until the person has confirmed the week.`,
        `Existing calendars already know these shades. [Microsoft’s documentation](${L.mssched}) shows five values in its answers: free, tentative, busy, out of office, and working elsewhere. If your app reads another calendar, keep the shade instead of reducing everything to two colours.`,
      ] },
      { heading: 'One appointment, filled in', body: [
        `Here is Nadia’s meeting, moved to one of the five good slots. The example is constructed.`,
      ], list: [
        `**Title:** “Review of line 2”.`,
        `**Organiser:** Nadia. Deputy: Lina.`,
        `**Must be there:** Lina, Karim, Yacine.`,
        `**May be there:** Paul, remotely.`,
        `**Place:** big room, Algiers office, with a video link.`,
        `**Hour:** Wednesday 9 June 2027, 10:00 to 11:00 in Algiers; 11:00 to 12:00 in Lyon.`,
        `**Journeys:** Karim comes from another site in Algiers. 45 minutes on the road and 10 minutes of margin, so departure at 09:05. The journey back is blocked too.`,
        `**Room:** big room, held together with the people. **Car:** none.`,
        `**Status:** to be confirmed by Tuesday, 17:00.`,
        `**Who sees what:** the five see everything; the others see “busy, on site”.`,
        `**If someone who must be there declines:** the room is released, and the app proposes Wednesday 14:00 or Thursday 11:00.`,
      ], after: [
        `The last line deserves the most attention. Deciding in advance what happens after a refusal saves a chain of messages that same morning.`,
      ] },
      { heading: 'The same appointment, empty, ready to copy', body: [
        `Copy these lines into a document and fill them in for three real meetings of your company. The lines that are hard to fill in are your rules.`,
      ], list: [
        `**Title:** [what the attendees read]`,
        `**Public title:** [what the others read, or “busy”]`,
        `**Organiser and deputy:** [two names]`,
        `**Must be there:** [names; a single refusal cancels the hour]`,
        `**May be there:** [names; a refusal changes nothing]`,
        `**Place:** [room, address, or video link]`,
        `**Hour and city:** [day, start, end, time zone]`,
        `**Journey before and after:** [minutes, per person]`,
        `**Room, car, equipment:** [what must be held at the same time]`,
        `**Status and deadline:** [confirmed, or tentative until…]`,
        `**After a refusal:** [what is released, what is proposed]`,
        `**End date, if the meeting repeats:** [day]`,
      ] },
      { heading: 'Tuesday 10:00 in Lyon: what time is it in Algiers?', body: [
        `A meeting has a place on the earth. “10:00” without a city is half a piece of information. Take a meeting held every Tuesday at 10:00, Lyon time, all through 2027. Here the calendar is real. Move the slider month by month.`,
      ], visual: 'horloges', after: [
        `In January and February, both clocks say the same thing. In March, four Tuesdays fall at 10:00 in Algiers, and the fifth, 30 March, at 09:00. **From 30 March to 26 October, the meeting is at 09:00 in Algiers: 31 Tuesdays out of 52.** In November and December, it is back at 10:00.`,
        `The explanation takes two lines. Algeria keeps the same time all year: the [IANA time zone database](${L.tzaf}) records UTC+1 there with no clock change since May 1981. In the European Union, clocks change on [the last Sunday of March and the last Sunday of October](${L.eccom}), so on 28 March and 31 October 2027.`,
        `**An app that stored “10:00, Algiers” for this Lyon meeting is one hour wrong on those 31 Tuesdays.** The meeting was created in Lyon: “Europe/Paris” is what must be kept, and the Algiers hour is worked out when it is displayed.`,
        `These are the rules in force on the day we read the pages. The same European page recalls that a proposal of 2018 would end these changes and that it is waiting for an agreement. That is why a time zone comes from the maintained database, never from a “+1” written in the code.`,
      ] },
      { heading: 'Four common days, a different month, public holidays', body: [
        `A working week from Sunday to Thursday here, from Monday to Friday there: four common days remain, Monday to Thursday. On Friday and on Sunday, only one side works.`,
      ], list: [
        `**Each person carries their own days and hours,** rather than the whole company sharing one setting. An invitation to Paul on a Sunday shows a question before it is sent: “Paul does not work on that day. Continue?”`,
        `**During Ramadan,** each company sets its own hours. The app has a “period” with a start date, an end date and hours. A person confirms it, because the dates of the Hijri calendar are confirmed late.`,
        `**Public holidays are imported from a file.** Our page on [public holidays in Algeria in 2027](${L.feries}) provides an ICS file; the Hijri dates there are estimates.`,
        `**A holiday announced late** deletes nothing. It opens the list of the appointments affected, and each organiser decides.`,
        `**The partner’s public holidays** are a second list. Paul has different ones.`,
      ] },
      { heading: 'The meeting that repeats, and never ends', body: [
        `A weekly meeting is a series: a rule, dates, and exceptions. When someone changes one date, the app asks a question with three answers: “this time”, “this one and the following ones”, “all of them”.`,
      ], list: [
        `**The exception stays linked to its series.** If Tuesday the 8th is moved to Wednesday the 9th, and the series then moves to 11:00, the app shows the exception and asks what to do with it.`,
        `**The past does not change.** “All of them” means all those still to come; meetings already held keep their hour.`,
        `**The room follows the series.** If it is taken on two dates out of twelve, the screen shows those two dates before confirming.`,
        `**The end date is compulsory.** Two weeks before, the organiser reads: “This series ends on 29 June. Renew it?”`,
      ], after: [
        `Why make it compulsory? A constructed calculation: six people, one hour a week. Without an end date, 52 weeks make 6 × 52 = 312 hours of attendance in a year. With an end after twelve meetings, 6 × 12 = 72 hours, then a question. We are not saying that 312 hours are too many. **We are saying that someone must have decided it.**`,
      ] },
      { heading: 'The room, the car and the technician: all, or nothing', body: [
        `A visit to a client can need five things at once. Here is another constructed week, Sunday to Thursday, 9 hours a day, so 45 slots. The organiser alone has 30. Tick what the meeting needs.`,
      ], visual: 'besoins', after: [
        `The technician alone takes the count from 30 to 23 slots. The big room alone, to 16. The car alone, to 17. The projector alone, to 25. The client’s hours alone, to 14. **With all five, 2 remain,** the first on Thursday at 10:00.`,
        `The rule that matters comes next. The app checks all five in a single operation. If everything is free, everything is held. **If the car is refused, the room is given back at that very moment.** Otherwise a room stays blocked for a visit that will not take place.`,
        `And when nothing fits, the screen does not only say “no slot”. It says which need is in the way: “without the big room, 3 more slots”. The organiser chooses.`,
      ] },
      { heading: 'Rooms: four pieces of information and one delay', body: [
        `A room is described in four lines: its name, its capacity, its equipment, its site. Add “out of service until…”, with a reason.`,
      ], list: [
        `**A screen at the door.** It shows “taken until 11:00” or “free until 14:00”. It does not show the title of a private meeting.`,
        `**A “we are here” button.** Without it, the room is released after a delay that the company chooses.`,
        `**A “we have finished” button.** The rest of the hour becomes available again.`,
        `**A booking made at the door,** for the next 30 minutes, if the room is free.`,
      ], after: [
        `Which delay? A constructed example: one room, a day with eight bookings of one hour. For three of them nobody comes, and two teams arrive late, by 7 and by 12 minutes.`,
        `**After 5 minutes,** 165 minutes of room time are given back, but both late teams lose their place. **After 10 minutes,** 150 minutes given back, and one team loses its place. **After 15 minutes,** 135 minutes given back, and nobody loses the room. In this example, ten more minutes of waiting cost 30 minutes of room time and avoid two conflicts.`,
      ] },
      { heading: 'Cars and shared equipment', body: [
        `A car is a room that moves: it is not always where the next booking expects it.`,
      ], list: [
        `**A place of departure and a place of return.** If the car ends the day in Sétif, it is not available in Algiers the next morning.`,
        `**Who may take it.** A list of authorised drivers, kept by a named person.`,
        `**A margin between two bookings,** for fuel, cleaning and delays.`,
        `**The projector, the laser measure, the demonstration tablet:** same rule, with the name of whoever has it.`,
        `**A breakdown closes the resource** and opens the list of the appointments affected.`,
      ], after: [
        `Due dates, maintenance and the assignment of vehicles are another subject: see [fleet management](${L.parc}).`,
      ] },
      { heading: 'Four appointments, three journeys, one impossible', body: [
        `The calendar shows four appointments that do not overlap. Everything seems to fit. The example is constructed, and the person enters the journey times.`,
      ], list: [
        `**09:00 to 10:00, then 10:30 to 11:30.** 30 minutes in between, 45 minutes on the road: 15 minutes short.`,
        `**Until 11:30, then 13:00 to 14:00.** 90 minutes, 50 on the road: 40 left.`,
        `**Until 14:00, then 14:30 to 15:30.** 30 minutes, 25 on the road: 5 left.`,
      ], after: [
        `Two journeys out of three fit. With a margin of 10 minutes, only one does. So the app shows the journey as a band between two appointments and proposes to move the second one to 10:45, or to 10:55 with the margin.`,
        `The time can come from a map service or from a table that your teams fill in, site by site. The table is less precise, but it needs no subscription and it knows your car parks.`,
      ] },
      { heading: 'What does a colleague see? When, not why', body: [
        `Here are six appointments of the same colleague, each with one private detail, and eight questions a co-worker may ask. The example is constructed. Change the level of sharing.`,
      ], visual: 'niveaux', after: [
        `**Nothing:** no question finds an answer. **Only “busy”:** 3 answers out of 8, no detail exposed. **The title too:** 4 answers, but 4 details out of 6 can be read by everyone, including a medical appointment. **Everything:** 8 answers, and 6 details exposed.`,
        `Going from “busy” to the title brings one more answer and exposes four details. **The useful middle is elsewhere: “busy”, with a kind of place,** on site, on the road or remote. In our example: 6 answers out of 8, and no detail exposed.`,
        `The two questions left, “which project?” and “with whom?”, are questions to ask that colleague directly.`,
      ] },
      { heading: 'The default setting, and private appointments', body: [
        `A setting that nobody opens stays as it is. The default setting is therefore a decision of the company.`,
      ], list: [
        `**For everyone:** “busy” and the kind of place.`,
        `**For the attendees of an appointment:** everything about that appointment.`,
        `**For a private appointment:** “busy”, and nothing else, including for management and the assistant. The kind of place disappears too.`,
        `**In a linked calendar,** the app takes the hour and the status. It copies neither the title, nor the place, nor the notes.`,
        `**For the administrator:** tell the teams, in writing, what this account can read.`,
      ], after: [
        `On that last point, read the [Google Calendar help page](${L.gshare}): one sharing level shows only the busy hours, without the details; and, in a work account, the administrator can have special permissions that show the calendar and its details. “Private” means “hidden from colleagues”, not “hidden from all”. Write that in your app, next to the button.`,
        `For what your company may read or keep, ask a lawyer before you choose.`,
      ] },
      { heading: 'The assistant who keeps the manager’s calendar', body: [
        `One person fills in another person’s calendar. That must not be done with a borrowed password.`,
      ], list: [
        `**A right given by the owner of the calendar,** from their own account, with an end date if they wish.`,
        `**Three levels:** propose, add, reschedule.`,
        `**A trace:** “added by Lina for Nadia, Sunday, 09:12”.`,
        `**Private appointments stay “busy”** for the assistant too.`,
        `**Immediate withdrawal,** with one button, without asking the IT team.`,
      ] },
      { heading: 'Hours that nobody can fill in for you', body: [
        `A calendar open to everyone can be filled by everyone. It needs a limit.`,
      ], list: [
        `**Protected hours,** chosen by each person, within a limit set by the company: two half-days a week, for example.`,
        `**A meeting-free period,** common to the team, if management decides it and respects it.`,
        `**A break between two meetings:** the app can propose 50 minutes instead of an hour.`,
        `**An exception is possible,** with one sentence: “Nadia is busy at this hour. Why do you need it?” Nadia reads the reason, then accepts or declines.`,
      ], after: [
        `A protected hour is shown as “busy”, like the others. Nobody has to justify time spent thinking.`,
      ] },
      { heading: 'The invitation: four answers, silence included', body: [
        `Accept, decline, propose another hour. And the fourth, which the screen must show: **“no answer”.** It never turns into “yes” with time.`,
      ], list: [
        `**The organiser sees two numbers:** “2 required attendees out of 3 confirmed, 1 without an answer”.`,
        `**Another hour proposed** shows at once whether the other people, the room and the car are available.`,
        `**A refusal needs no reason.** An empty field is enough.`,
        `**An optional attendee who declines** triggers no alert.`,
      ], after: [
        `**A guest without an account** gets a link. That link shows this appointment and nothing else: the hour in both cities, the address, three answer buttons. It shows neither the full list of attendees nor the rest of the calendar. It stops working after the meeting, and the organiser can cut it off before.`,
      ] },
      { heading: 'Two reminders, not twelve', body: [
        `One reminder the day before, one before departure. The second is worked out.`,
      ], list: [
        `**The day before:** “Tomorrow, 10:00, big room. Karim leaves at 09:05.”`,
        `**Before departure:** the hour of the appointment, minus the journey, minus the margin, minus a quarter of an hour. For Karim: 10:00, minus 45 minutes, minus 10, minus 15, so 08:50.`,
        `**For a meeting in the same building:** five minutes before is enough.`,
        `**When something changes:** a message that gives the old hour and the new one.`,
      ], after: [
        `The choice between notification, SMS and email is covered on [our page about notifications](${L.notif}).`,
      ] },
      { heading: 'Two calendars, one truth', body: [
        `Your teams may already have a calendar on their phones. The app does not have to replace it: it has to be linked to it. Constructed example: twelve changes are made one morning, between 08:05 and 11:30, in the other calendar. At 11:45, a colleague books hours that look free. Change the link.`,
      ], visual: 'liens', after: [
        `**A file imported the day before:** none of the 12 changes is known, 4 double bookings. **A subscribed address, last read at 09:00:** 4 known, 8 unknown, 3 double bookings. **Notifications:** 11 known, 1 lost, 1 double booking. **The same, with a regular re-reading and a check at the moment of confirming:** 12 known, no double booking.`,
        `Why not stop at notifications? Because [Google writes](${L.gpush}) that they “are not 100% reliable” and that a small percentage of messages is dropped in normal conditions. A subscription also has an end: for Outlook events, [Microsoft sets](${L.mssub}) a maximum of 10080 minutes, seven days at most. So the app has to renew it, and tell someone if the renewal fails.`,
        `For the subscribed address, be careful about the delay. Our example reads it every three hours. When Outlook is the one following an address, [its help page](${L.msics}) says that updates should happen about every three hours, and that they can take more than 24 hours.`,
        `The final check is a question put to the source, just before confirming. [Google’s version](${L.gfree}) returns the busy hours of several calendars in one request, 50 at most, in universal time if nothing else is specified. **And what nobody noted stays unknown,** whatever the link.`,
      ] },
      { heading: 'What the phone allows an app to read', body: [
        `The mobile app cannot open the phone’s calendar without permission. Ask for the smallest access that is enough.`,
      ], list: [
        `**Add only.** On iPhone, [Apple](${L.apple}) lets an app ask for write-only access: it adds an appointment and reads nothing.`,
        `**Read.** The same page states that an app cannot ask for read-only access: to read, it needs full access.`,
        `**On Android,** reading and writing are two separate permissions.`,
        `**One sentence before the system asks:** “We will read your busy hours, never your titles. You can refuse: your colleagues will then see ‘nothing noted’.”`,
      ], after: [
        `A refusal is a normal answer. The app keeps working, and the screen says what it no longer knows.`,
      ] },
      { heading: 'Offline: read your day, note a wish', body: [
        `In a basement or on the road, the calendar can still be read.`,
      ], list: [
        `**The day and the week** are kept on the phone, with the time of the last update.`,
        `**A booking made offline is a wish.** It is shown as “to be confirmed when the network is back”, and the room is not held.`,
        `**When the network is back,** the app asks. If the room is taken, it proposes the next hour.`,
      ], after: [
        `Showing “booked” without having been able to ask would be wrong. For the mechanics, see [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'Arabic, French, darija: the hours do not turn around', body: [
        `A calendar in two languages is more than translated buttons.`,
      ], list: [
        `**The week starts on Sunday,** and each person can change that setting.`,
        `**Day, then month.** “08/06” is 8 June. Writing the name of the month removes the doubt.`,
        `**24 hours.** “14:00”, not “2 o’clock”.`,
        `**In Arabic, the week reads from right to left,** but “10:00” keeps its order. “From 09:00 to 10:00” must stay the right way round: this is something to test.`,
        `**The language of the invitation is the guest’s,** not the organiser’s.`,
        `**Darija can be used for voice and short messages.** Have your teams review those sentences.`,
      ], after: [
        `The display pitfalls are described in [the app in Arabic and French](${L.langues}).`,
      ] },
      { heading: 'Who moved this meeting?', body: [
        `An appointment changes several times. The history avoids guesswork.`,
      ], list: [
        `**Three pieces of information per change:** who, when, from what to what. “Moved by Lina, Monday 16:20, from Tuesday 10:00 to Wednesday 10:00.”`,
        `**A cancelled meeting stays visible,** struck through, until the end of the day.`,
        `**Two people edit at the same time:** the second one reads the new version before saving.`,
        `**An answer given for the old hour** no longer counts for the new one: the app asks again.`,
      ], after: [
        `**When someone leaves the company,** their future appointments get a new organiser, chosen from a list, one by one or all at once. Their private appointments are deleted. The series they created are renewed or stopped, never left without an owner.`,
      ] },
      { heading: 'What AI may propose, and what it does not do', body: [
        `It reads a sentence and prepares a form. A person confirms.`,
      ], list: [
        `**Read a message or a voice:** “Tuesday around ten with Karim in Sétif” becomes a proposed appointment, with the doubt shown: “which Tuesday? the 8th or the 15th?”`,
        `**Prepare the list of possible slots,** with the reason for each one.`,
        `**Summarise the day:** three appointments, one departure at 09:05, one answer awaited.`,
        `**Find:** “when did we last meet this supplier?”, only within what the person is allowed to read.`,
      ], after: [
        `**Four things it must not do.** Accept in your place. Move someone else’s appointment. Guess a time zone. Score people by their calendar. Also measure what it reads correctly, with fifty sentences from your own teams, in darija, Arabic and French.`,
        `A [private AI](${L.ai}) can run on your servers, so that the company’s appointments do not go elsewhere. And for the minutes of the meeting itself, see [transcription](${L.reunion}).`,
      ] },
      { heading: 'A tool to meet, not to watch', body: [
        `A calendar says where someone planned to be. It says nothing about the quality of their work.`,
      ], list: [
        `**No “occupancy rate” per person,** no ranking, no colour for weeks with few appointments.`,
        `**No phone location.** “On the road” is a status someone chooses, not a dot on a map.`,
        `**Figures about rooms and meetings,** never about people.`,
        `**A written rule,** that everyone can read, on what the company looks at.`,
      ], after: [
        `There is also a practical reason. **A person who feels watched may fill the calendar to look busy.** The calendar becomes wrong, and nobody can find an hour any more.`,
      ] },
      { heading: 'The first version: five elements', body: [
        `Start with what would have prevented the scene on Tuesday.`,
      ], preOrdered: [
        `**People,** with their days, their hours and their time zone.`,
        `**Four statuses,** and “nothing noted” shown separately.`,
        `**One room,** held together with the people or not at all.`,
        `**The invitation,** with its four answers.`,
        `**One link to the existing calendar,** with the check at the moment of confirming.`,
      ], after: [
        `These can wait: the cars, the screen at the door, the assistant, AI, the link with your sales software. A team of ten people over one month will show which comes first.`,
      ] },
      { heading: 'Nine mistakes to spot in a demonstration', body: [
        `Ask to see each of these cases on the screen.`,
      ], list: [
        `**“Free” shown** for a person who has filled in nothing.`,
        `**An hour without a city** in the invitation sent abroad.`,
        `**An offset written in the code,** “+1”, instead of a time zone.`,
        `**A room still blocked** after the meeting was cancelled.`,
        `**A series without an end date.**`,
        `**“Accepted” by default** after three days of silence.`,
        `**The title of a private appointment** on the screen at the door.`,
        `**“Synchronised”,** without saying at what time.`,
        `**A reminder that counts the minutes** without counting the journey.`,
      ] },
      { heading: 'The first month: four things to count', body: [
        `We announce no gain. Count what the tool does, for the whole team.`,
      ], list: [
        `**Appointments moved,** and the cause when it is known.`,
        `**Double bookings,** of people and of rooms.`,
        `**Rooms booked and left empty.**`,
        `**Invitations without an answer** at the moment the meeting starts.`,
      ], after: [
        `Add one question to five people: “when did you stop trusting an empty box?” The answer will tell you what to fix.`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `Each one can be checked in front of a screen. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `An hour without information is shown as “nothing noted”, never as “free”.`,
        `Every appointment is stored with a named time zone, for example “Africa/Algiers” or “Europe/Paris”.`,
        `A meeting created in Lyon at 10:00 stays at 10:00 in Lyon all year, and the screen in Algiers shows 09:00 on 30 March 2027.`,
        `The people, the room and the car are held in a single operation, or none of them is.`,
        `Two simultaneous requests for the same room give one booking and one refusal.`,
        `A private appointment is shown as “busy”, without title, place or attendees, to every other account.`,
        `An invitation without an answer stays “no answer”.`,
        `A series cannot be saved without an end date.`,
        `Before confirming, the app reads the busy hours again in the linked calendars.`,
        `The screen shows the time of the last update of each linked calendar.`,
        `Every change keeps its author, its time, the old value and the new one.`,
        `No screen and no export gives an occupancy rate per person.`,
      ] },
      { heading: 'Accept it after a real week', body: [
        `A twenty-minute demonstration shows a meeting that goes well. Take five people, one room, one week, and cause trouble on purpose.`,
      ], list: [
        `**Sunday:** everyone links their calendar. One person refuses, deliberately.`,
        `**Monday:** two people book the same room at the same moment, on a signal.`,
        `**Tuesday:** create a meeting at 10:00, Lyon time, for 30 March 2027. Read the hour on a phone set to Algiers.`,
        `**Wednesday:** note a private appointment, then look at it from three other accounts.`,
        `**Thursday:** switch to airplane mode, book, come back online.`,
        `**During the week:** cut the link to one calendar and look at what the screen says.`,
      ], after: [
        `To organise the test and write down the issues, see [the acceptance test](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the app does, what the person reads', body: [
        `For each case: the action, then the sentence shown.`,
      ], list: [
        `**Two people book the same room in the same second.** Only one booking goes through. “The room has just been taken. Free at 11:00, or small room now.”`,
        `**The organiser is absent.** The deputy takes over. “Nadia is absent. Lina is leading the meeting.”`,
        `**The clocks change.** Nothing moves in Lyon, the display changes in Algiers. “From 30 March: 09:00 for you, 10:00 in Lyon.”`,
        `**Someone spends a week in another country.** Both hours stay visible. “10:00 in Algiers, 13:00 where you are.”`,
        `**A public holiday is announced late.** The app lists, the organiser decides. “4 appointments fall on that day. What should be done with each one?”`,
        `**A room is out of service.** It is closed and its bookings are listed. “Big room closed until Thursday. Your meeting needs a room for 6.”`,
        `**The guest has no account.** The link opens the appointment. “Wednesday 9 June, 11:00 in Lyon, 10:00 in Algiers. Will you attend?”`,
        `**An appointment is moved offline.** The change waits. “Request saved. To be confirmed when the network is back.”`,
        `**Access to the calendar is refused.** The app keeps going. “Your colleagues will see ‘nothing noted’ when you have entered nothing here.”`,
        `**A series changes for one date only.** The exception is marked. “This time only: Wednesday instead of Tuesday.”`,
        `**The link with the other calendar is cut.** The screen tells both the person and the organiser. “Yacine’s calendar has not been read since 09:00. Ask before confirming.”`,
        `**An appointment is private.** Nothing else gets out. “Busy.”`,
      ] },
      { heading: 'Twelve terms for talking to the technical team', body: [
        `One sentence each.`,
      ], list: [
        `**iCalendar (ICS):** the common file format for exchanging appointments.`,
        `**CalDAV:** a protocol for reading and changing a calendar remotely.`,
        `**Free/busy:** the list of busy hours, without the reasons.`,
        `**IANA time zone:** a name such as “Africa/Algiers”, tied to a maintained database of time rules.`,
        `**UTC:** the reference time, useful for comparing, not enough to store a future meeting.`,
        `**Recurrence rule:** the phrase that describes a series, “every Tuesday until 29 June”.`,
        `**Sync token:** a marker that lets the app ask only for what has changed.`,
        `**Webhook:** a message sent by the other calendar when something changes.`,
        `**Optimistic lock:** saving is refused if someone changed the record in the meantime.`,
        `**Transaction:** several bookings that succeed together or fail together.`,
        `**Tentative:** the format’s word for an option that is held but not confirmed.`,
        `**Audit log:** the list of who read or changed what, and when.`,
      ] },
      { heading: 'The best companies to build a shared calendar app in Algeria', body: [
        `This page ranks nobody. Start from lists with their sources, keep a shortlist of three, and ask each of them the same questions.`,
      ], list: [
        `[App development companies in Algeria](${L.topapp})`,
        `[Custom software companies in Algeria](${L.sm})`,
        `[SaaS development in Algeria](${L.saas}), if you want to sell this product`,
      ], after: [
        `These lists did not check the experience of these companies with calendars. Six questions to ask all of them, ours included. **Ask for a screen, not an answer.**`,
      ], ordered: [
        `**“What happens to my Tuesday 10:00 Lyon meeting on 30 March?”**`,
        `**“What do you show for a person who has noted nothing?”**`,
        `**“The car is refused: what happens to the room?”**`,
        `**“Show me my private appointment from a colleague’s account.”**`,
        `**“A notification is lost: when do you find out?”**`,
        `**“Two people take the same room at the same time: what does each of them read?”**`,
      ] },
      { heading: 'Symloop, and your meeting rules', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demonstration every two weeks.** Ask to see the meeting of 30 March in one of them.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with three appointments filled in by hand and the list of your rooms. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about shared calendars', faq: [
        { q: 'What is a shared calendar?', a: `It is a calendar that several people can read, and sometimes fill in. It shows when each person is taken, books a room or a car, and sends invitations. Each person chooses what the others see.` },
        { q: 'Is there a free shared calendar for business?', a: `Some mail services include one, and your company may already use one of them. Look there first. Read their terms on the day, because they change.` },
        { q: 'What is the difference between a calendar and a schedule?', a: `The calendar says where a person has to be. The schedule says who covers a post at a given hour. Each person fills in the first; a manager fills in the second.` },
        { q: 'Can the reason for an appointment be hidden?', a: `Yes. A colleague reads “busy”, with or without the kind of place. A private appointment shows only “busy”. Also ask what the administrator can read.` },
        { q: 'Does a custom app work with Google Calendar and Outlook?', a: `Both have public documentation for reading busy hours and receiving changes, with the account’s permission. Plan a regular re-reading, because a notification can be lost.` },
        { q: 'And with an iPhone?', a: `Yes, with the person’s permission. To add an appointment, write-only access is enough. To read the phone’s calendar, Apple requires full access.` },
        { q: 'Does it work without internet?', a: `You can read your day and note a request. Booking a room waits for the network, because nobody else can know that you have taken it.` },
        { q: 'Can it book a room and a car?', a: `Yes, in the same operation as the people. If one of the three is refused, the others are given back.` },
        { q: 'How do we handle the hour between France and Algeria?', a: `Store the hour with the city where the meeting is decided. In 2027, with the rules read on 30 December 2026, Lyon is one hour ahead of Algiers from 28 March to 31 October.` },
        { q: 'Can it be hosted in our company?', a: `Yes, if it is built for that. Ask who makes the backups, who installs the updates, and how phones connect to it from outside.` },
        { q: 'Does it exist in Arabic?', a: `An app of your own can be in Arabic and in French, with the week from right to left and the hours in their own order. Have your teams test both languages.` },
        { q: 'Where do we begin?', a: `Fill in the empty template for three real meetings. Write down what your current calendar could not express. That list is the start of your specification.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The empty box said “nothing noted”. Everyone read “free”.' },
      { after: 8, text: 'From 30 March to 26 October, the meeting is at 09:00 in Algiers: 31 Tuesdays out of 52.' },
      { after: 27, text: 'A person who feels watched may fill the calendar to look busy.' },
    ],
    cta: { eyebrow: 'Your rooms, your rules, your two countries', title: 'What does an empty box mean in your company?', body: 'Send us three appointments filled in with the template on this page, and the list of your rooms and cars. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.creneau, kind: 'Booking', name: 'The same slot booked twice' },
      { href: '/ambassades-algerie-dans-le-monde-adresses-telephones-consulats-decalage-horaire-excel-json/', kind: 'List', name: 'Embassies of Algeria in 98 countries, with the local time' },
      { href: L.taches, kind: 'Team', name: 'Task management: who does what, and by when' },
      { href: L.rh, kind: 'Absences', name: 'HR app: the leave request' },
      { href: L.feries, kind: 'Calendar', name: 'Public holidays 2027: Excel and ICS files' },
      { href: L.notif, kind: 'Messages', name: 'Notifications: which channel for which message' },
      { href: L.sm, kind: 'Sourced list', name: 'Custom software in Algeria' },
    ] },
  },
  ar: {
    kind: 'شركات، مكاتب استشارات، مجموعات متعددة المواقع، فرق تجارية، مؤسسو مشاريع · الجزائر · 2027',
    title: 'برنامج تنظيم المواعيد للشركات في الجزائر (2027): الخانة فارغة، فهل الشخص متاح؟',
    dek: 'الخانة الفارغة تعني «لا شيء مسجّل»، لا «متاح». كيف تبني تطبيق مواعيد يميّز بين الأمرين، ويحجز الأشخاص والقاعة والسيارة معاً، ويعرض الساعة الصحيحة في الجزائر العاصمة وفي ليون.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['برنامج تنظيم المواعيد', 'تطبيق تنظيم المواعيد', 'تقويم مشترك', 'تقويم مشترك للشركات', 'برنامج المواعيد للشركة', 'حجز القاعات والسيارات', 'جدول مشترك للفريق', 'اجتماع بين الجزائر وفرنسا'],
    intro: [
      `**برنامج تنظيم المواعيد مفيد حين تعني الخانة الفارغة أن الشخص متاح فعلاً، وحين يجمع حجز واحد الأشخاص والقاعة والسيارة، وحين يقرأ كل واحد الساعة الصحيحة في البلدين.** ابنِ برنامجك الخاص إذا كانت اجتماعات شركتك تتبع قواعد لا يستطيع تقويم جاهز أن يطبّقها.`,
      `هذه الصفحة لإدارة شركة أو مكتب استشارات أو مجموعة متعددة المواقع، ولفريق تجاري أو فريق خدمة ما بعد البيع، ولشركة جزائرية لها شركاء في فرنسا، ولمن يريد إنشاء منتج كهذا. ولا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تبحث عن تقويم مشترك مجاني لزوجين أو لعائلة؟** يكفي التقويم الموجود في هاتفيكما. ولن تضيف لك هذه الصفحة شيئاً.`,
      `**الأمثلة مركّبة:** الشركة، والأشخاص الخمسة وأسبوعهم، والفترات الخمس والأربعون، والأسئلة الثمانية، والمعلومات الخاصة الست، والتغييرات الاثنا عشر. إنها تبيّن آلية ولا تقيس أحداً. وحده تقويم أيام الثلاثاء من سنة 2027 حقيقي. وقد قُرئت الصفحات الرسمية المذكورة في 30 ديسمبر 2026، وقد تتغير.`,
    ],
    sections: [
      { heading: 'الثلاثاء على الساعة 10:00: خمس خانات فارغة وشخصان أمام باب', body: [
        `هذا المشهد مركّب لأجل المثال. شركة لها مكتب في الجزائر العاصمة وورشة في سطيف وشريك في ليون. تحضّر نادية اجتماعاً لخمسة أشخاص، وهي منهم، يوم الثلاثاء الثامن من جوان 2027.`,
      ], preOrdered: [
        `**الأحد.** تفتح نادية التقويم المشترك. يوم الثلاثاء على الساعة 10:00، الخانات الخمس فارغة. فترسل أربع دعوات.`,
        `**الاثنين.** يجيب كل من لينا وكريم وياسين وبول بـ«نعم». ومع نادية يصير العدد خمسة.`,
        `**الثلاثاء، 10:00.** نادية ولينا أمام القاعة الكبيرة. القاعة مشغولة بزيارة مورّد لم يسجّلها أحد.`,
        `**الثلاثاء، 10:05.** كريم في الطريق بين موقعين. وياسين في موعد لم يكتبه إلا في التقويم الخاص بهاتفه. وبول، في ليون، اتصل على الساعة 10:00 بتوقيته، أي 09:00 في الجزائر العاصمة، فلم يجد أحداً.`,
      ], after: [
        `خمسة أجوبة بالموافقة، وشخصان حاضران، وثلاثة غائبون، وقاعة مشغولة: أربعة أسباب مختلفة. لم يكذب أحد ولم يهمل أحد.`,
        `**كانت الخانة الفارغة تقول «لا شيء مسجّل». وقرأها الجميع «متاح».** وتبيّن بقية هذه الصفحة كيف يستطيع برنامج أن يميّز بين الأمرين.`,
      ] },
      { heading: 'الجواب القصير في ثمانية قرارات', body: [
        `كل قرار مشروح أدناه.`,
      ], list: [
        `**«فارغ» لا تعني «متاح».** تحتاج إلى أربع حالات على الأقل: متاح، مشغول، غير مؤكد، في الطريق أو لا تزعجني.`,
        `**يحتاج الزميل إلى أن يعرف متى أنت مشغول، لا لماذا.**`,
        `**تُحفظ الساعة مع منطقتها الزمنية،** ولا تُحفظ أبداً كرقم وحده.`,
        `**الحجز يجمع الكل أو لا يحجز شيئاً:** الأشخاص والقاعة والسيارة.`,
        `**الاجتماع المتكرر له تاريخ نهاية.** وهو إلزامي.`,
        `**غياب الجواب يُكتب «لا جواب»،** ولا يُكتب «نعم» أبداً.`,
        `**تقويمان مرتبطان بتأخير يناقض أحدهما الآخر.** لذلك يتحقق التطبيق مرة أخرى لحظة التأكيد.`,
        `**التقويم وسيلة ليلتقي الناس.** وليس وسيلة لمراقبتهم ولا لتقييمهم.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** الزبائن الذين يحجزون بأنفسهم على الإنترنت: [الموعد نفسه حُجز مرتين](${L.creneau}). المهام: [من يفعل ماذا ومتى](${L.taches}). العطل: [تطبيق الموارد البشرية](${L.rh}). الفرق التي تعمل بالتناوب: [من يعمل غداً](${L.demain}). الجولات: [التدخلات في الميدان](${L.terrain}). الأشخاص الذين تطلبهم عدة مشاريع: [إدارة عدة مشاريع](${L.projets}).`,
      ] },
      { heading: 'هل تحتاج إلى بناء برنامجك الخاص؟', body: [
        `ثلاث حالات، وواحدة منها فقط تستدعي تطبيقاً خاصاً بك.`,
      ], preOrdered: [
        `**فريق صغير في مكان واحد.** يكفي التقويم المشترك في خدمة البريد التي تستعملها. اضبطه في نصف يوم بثلاث قواعد: كل ما يجعلك غير متاح يُسجّل، ولو بكلمة «مشغول» وحدها؛ وللقاعة تقويمها، وتُدعى كما يُدعى شخص؛ وكل ساعة تُرسل إلى الخارج تحمل اسم مدينة.`,
        `**عدة مواقع واحتياجات شائعة.** جرّب أداة جاهزة على اجتماع صعب: قاعة وسيارة ومدعو في ليون في شهر جويلية. وانظر إلى ثلاثة أمور: الساعة التي يقرؤها المدعو، وما يحدث للقاعة حين تُرفض السيارة، وما يراه زميل من موعد خاص.`,
        `**قواعدك ومواردك ولغاتك.** زيارة تحتاج إلى تقني مؤهّل وإلى سيارة محددة وإلى موافقة الزبون. والدعوة يجب أن تُرسل بالعربية والفرنسية. والموعد يجب أن يظهر في برنامجك التجاري. عندئذ يصبح للتطبيق الخاص معنى.`,
      ], after: [
        `إذا تردّدت، فسجّل طوال شهر الاجتماعات التي بدأت بشكل سيئ، مع السبب. وإذا كانت الأسباب مواعيد لم يسجّلها أحد، فالقواعد الثلاث أنفع من برنامج جديد.`,
      ] },
      { heading: 'التقويم والجدول والمهمة والحجز والتوفّر', body: [
        `خمس كلمات يختلط بعضها ببعض، ولكل منها شاشة مختلفة.`,
      ], list: [
        `**التقويم.** يجيب عن: «أين يجب أن أكون، ومتى؟» وهو لشخص أو لمورد مثل القاعة.`,
        `**الجدول.** يجيب عن: «من يغطي هذا المنصب؟» والجدول المشترك للفريق كله، ويملؤه مسؤول.`,
        `**المهمة.** تجيب عن: «ماذا يجب أن ننهي، وفي أي يوم؟» وقد لا تكون لها ساعة.`,
        `**الحجز.** يجيب عن: «لمن خُصّصت هذه القاعة أو هذه السيارة؟» ويمكن رفضه.`,
        `**التوفّر.** يجيب عن: «هل يمكن أن تُقترح عليّ هذه الساعة؟» وهو يُحسب من الأربعة الأخرى، ولا يُخمَّن من خانة فارغة.`,
      ], after: [
        `يستطيع برنامج المواعيد أن يعرض المهام والعطل، ولا ينبغي أن يديرها: يقرؤها حيث هي، ويستخرج منها التوفّر.`,
      ] },
      { heading: 'إيجاد ساعة لخمسة أشخاص: أربع طرق للبحث', body: [
        `لنعد إلى أشخاصنا الخمسة، في الأيام الأربعة التي تعمل فيها الجزائر العاصمة وليون معاً، من الاثنين السابع إلى الخميس العاشر من جوان 2027. ثماني ساعات في اليوم، أي 32 فترة من ساعة واحدة، بتوقيت الجزائر العاصمة. وفي هذا المثال المركّب نعرف الحقيقة: الخمسة متاحون معاً في خمس فترات.`,
        `غيّر طريقة البحث. الظل تحت الماء ساعة مشغولة لا تراها هذه الطريقة.`,
      ], visual: 'creneaux', after: [
        `**السؤال برسالة** والأخذ بأول «يناسبني»: فترة واحدة، الثلاثاء على الساعة 10:00، وهي خطأ. **البحث عن خانة فارغة** في التقاويم الخمسة الظاهرة: 15 فترة مقترحة، منها عشر خطأً. **قراءة الساعات المشغولة في كل التقاويم،** بما فيها التقاويم الخاصة التي قبل أصحابها ربطها: 12 فترة مقترحة، منها سبع خطأً. **قراءة التنقل وساعات العمل والساعات المحمية والمواعيد غير المؤكدة أيضاً:** ست فترات مقترحة، منها واحدة خطأً.`,
        `الفترات الصحيحة الخمس لا تتغير: الاثنين 14:00، والثلاثاء 15:00، والأربعاء 10:00 و14:00، والخميس 11:00. **ما يتغير هو عدد الاقتراحات الخاطئة حولها.**`,
        `ويبقى خطأ واحد، يوم الخميس على الساعة 09:00: للينا موعد لم تكتبه في أي مكان، ولن يجده أي برنامج. لذلك تبقى الدعوة سؤالاً، حتى حين يأتي الاقتراح من الآلة. (أما الساعة التي أخطأ بول في قراءتها فمشكلة أخرى، نتناولها أدناه مع المناطق الزمنية.)`,
      ] },
      { heading: 'الحالات: أكثر من متاح أو مشغول', body: [
        `أربع حالات تكفي لنسخة أولى، وكل حالة تغيّر ما يقترحه التطبيق.`,
      ], list: [
        `**متاح.** يقبل الشخص أن تُقترح عليه هذه الساعة. إنه اختيار، وليس نقصاً في المعلومات.`,
        `**مشغول.** لا تُقترح الساعة، ولا يُعرض السبب.`,
        `**غير مؤكد.** حجز مؤقت ينتظر التأكيد قبل تاريخ محدد. لا تُقترح الساعة، لكن المنظّم يرى أنها قد تتحرر. والحجز المؤقت الذي لا يصله جواب ينتهي تلقائياً.`,
        `**في الطريق، أو لا تزعجني.** الشخص يعمل، لكنه لا يستطيع أن يكون في اجتماع.`,
      ], after: [
        `وهناك إشارة خامسة ليست حالة: **«لا شيء مسجّل».** يعرضها التطبيق بشكل مختلف عن «متاح»، بخط متقطع مثلاً، ما دام الشخص لم يؤكد أسبوعه.`,
        `والتقاويم الموجودة تعرف هذه الفروق. تُظهر [وثائق Microsoft](${L.mssched}) خمس قيم في الأجوبة: متاح، وغير مؤكد، ومشغول، وخارج المكتب، ويعمل من مكان آخر. وإذا كان تطبيقك يقرأ تقويماً آخر، فاحتفظ بهذا الفرق بدل اختزال كل شيء في لونين.`,
      ] },
      { heading: 'موعد مملوء', body: [
        `هذا اجتماع نادية، وقد نُقل إلى إحدى الفترات الصحيحة الخمس. المثال مركّب.`,
      ], list: [
        `**العنوان:** «متابعة خط الإنتاج الثاني».`,
        `**المنظّمة:** نادية. ومن تنوب عنها: لينا.`,
        `**حضورهم ضروري:** لينا وكريم وياسين.`,
        `**حضوره اختياري:** بول، عن بعد.`,
        `**المكان:** القاعة الكبيرة، مكتب الجزائر العاصمة، مع رابط فيديو.`,
        `**الساعة:** الأربعاء التاسع من جوان 2027، من 10:00 إلى 11:00 بتوقيت الجزائر العاصمة، ومن 11:00 إلى 12:00 في ليون.`,
        `**التنقل:** يأتي كريم من موقع آخر في الجزائر العاصمة. 45 دقيقة في الطريق وعشر دقائق احتياطاً، فينطلق على الساعة 09:05. وطريق العودة محجوز أيضاً.`,
        `**القاعة:** القاعة الكبيرة، محجوزة مع الأشخاص. **السيارة:** لا حاجة إليها.`,
        `**الحالة:** ينتظر التأكيد إلى غاية الثلاثاء على الساعة 17:00.`,
        `**من يرى ماذا:** الخمسة يرون كل شيء، والآخرون يرون «مشغول، في الموقع».`,
        `**إذا اعتذر شخص حضوره ضروري:** تُحرَّر القاعة، ويقترح التطبيق الأربعاء 14:00 أو الخميس 11:00.`,
      ], after: [
        `السطر الأخير يستحق أكبر قدر من الانتباه. أن تقرر مسبقاً ما يحدث عند الاعتذار يجنّبك سلسلة من الرسائل في الصباح نفسه.`,
      ] },
      { heading: 'الموعد نفسه فارغاً، جاهزاً للنسخ', body: [
        `انسخ هذه الأسطر في وثيقة، واملأها لثلاثة اجتماعات حقيقية في شركتك. والأسطر التي يصعب ملؤها هي قواعدك.`,
      ], list: [
        `**العنوان:** [ما يقرؤه المدعوون]`,
        `**العنوان الظاهر للآخرين:** [ما يقرؤه غير المدعوين، أو «مشغول»]`,
        `**المنظّم ومن ينوب عنه:** [اسمان]`,
        `**حضورهم ضروري:** [أسماء؛ اعتذار واحد يلغي الساعة]`,
        `**حضورهم اختياري:** [أسماء؛ الاعتذار لا يغيّر شيئاً]`,
        `**المكان:** [قاعة، أو عنوان، أو رابط فيديو]`,
        `**الساعة والمدينة:** [اليوم، البداية، النهاية، المنطقة الزمنية]`,
        `**التنقل قبل الموعد وبعده:** [بالدقائق، لكل شخص]`,
        `**القاعة والسيارة والمعدات:** [ما يجب حجزه في الوقت نفسه]`,
        `**الحالة والأجل:** [مؤكد، أو غير مؤكد إلى غاية…]`,
        `**عند الاعتذار:** [ما يُحرَّر، وما يُقترح]`,
        `**تاريخ النهاية إذا تكرر الاجتماع:** [اليوم]`,
      ] },
      { heading: 'الثلاثاء على الساعة 10:00 في ليون، فكم الساعة في الجزائر العاصمة؟', body: [
        `للاجتماع مكان على الأرض. و«10:00» بلا مدينة نصف معلومة. لنأخذ اجتماعاً كل يوم ثلاثاء على الساعة 10:00 بتوقيت ليون، طوال سنة 2027. التقويم هنا حقيقي. حرّك المؤشر شهراً بعد شهر.`,
      ], visual: 'horloges', after: [
        `في جانفي وفيفري تتفق الساعتان. وفي مارس تقع أربعة أيام ثلاثاء على الساعة 10:00 في الجزائر العاصمة، ويقع الخامس، وهو 30 مارس، على الساعة 09:00. **من 30 مارس إلى 26 أكتوبر، الاجتماع على الساعة 09:00 في الجزائر العاصمة: 31 يوم ثلاثاء من أصل 52.** وفي نوفمبر وديسمبر يعود إلى الساعة 10:00.`,
        `والتفسير في سطرين. تحتفظ الجزائر بالساعة نفسها طوال السنة: تسجّل لها [قاعدة المناطق الزمنية لدى IANA](${L.tzaf}) توقيتاً يسبق التوقيت العالمي بساعة واحدة، بلا تغيير منذ ماي 1981. وفي الاتحاد الأوروبي تتغير الساعة [في آخر يوم أحد من مارس وآخر يوم أحد من أكتوبر](${L.eccom})، أي في 28 مارس و31 أكتوبر من سنة 2027.`,
        `**التطبيق الذي حفظ «10:00، الجزائر العاصمة» لهذا الاجتماع في ليون يخطئ بساعة كاملة في أيام الثلاثاء هذه، وعددها 31.** أُنشئ الاجتماع في ليون، فالواجب حفظ «Europe/Paris»، ثم حساب ساعة الجزائر العاصمة عند العرض.`,
        `هذه هي القواعد السارية يوم قرأنا الصفحات. وتذكّر الصفحة الأوروبية نفسها بأن اقتراحاً من سنة 2018 يريد إنهاء هذه التغييرات، وأنه ينتظر اتفاقاً. لذلك تؤخذ المنطقة الزمنية من القاعدة المحدَّثة، ولا تُكتب أبداً رقماً ثابتاً في الشيفرة.`,
      ] },
      { heading: 'أربعة أيام مشتركة، وشهر مختلف، وأيام عطل', body: [
        `أسبوع عمل من الأحد إلى الخميس هنا، ومن الاثنين إلى الجمعة هناك: تبقى أربعة أيام مشتركة، من الاثنين إلى الخميس. ويومي الجمعة والأحد يعمل طرف واحد فقط.`,
      ], list: [
        `**لكل شخص أيامه وساعاته،** ولا يكفي إعداد واحد للشركة كلها. دعوة بول يوم الأحد تُظهر سؤالاً قبل الإرسال: «بول لا يعمل في هذا اليوم. هل تواصل؟»`,
        `**في رمضان** تحدد كل شركة ساعاتها. وفي التطبيق «مرحلة» لها تاريخ بداية وتاريخ نهاية وساعات. ويؤكدها شخص، لأن تواريخ التقويم الهجري تُؤكَّد متأخرة.`,
        `**أيام العطل تُستورد من ملف.** في صفحتنا عن [أيام العطل في الجزائر سنة 2027](${L.feries}) ملف ICS، والتواريخ الهجرية فيها تقديرات.`,
        `**يوم عطلة أُعلن متأخراً** لا يحذف شيئاً. بل يفتح قائمة المواعيد المعنية، ويقرر كل منظّم.`,
        `**عطل الشريك** قائمة ثانية. ولبول عطله.`,
      ] },
      { heading: 'الاجتماع الذي يتكرر ولا ينتهي', body: [
        `الاجتماع الأسبوعي سلسلة: قاعدة وتواريخ واستثناءات. وحين يغيّر شخص تاريخاً واحداً، يطرح التطبيق سؤالاً له ثلاثة أجوبة: «هذه المرة»، و«هذه وما بعدها»، و«الكل».`,
      ], list: [
        `**يبقى الاستثناء مرتبطاً بسلسلته.** إذا نُقل اجتماع الثلاثاء الثامن إلى الأربعاء التاسع، ثم نُقلت السلسلة إلى الساعة 11:00، فإن التطبيق يُظهر الاستثناء ويسأل ماذا يفعل به.`,
        `**الماضي لا يتغير.** «الكل» تعني كل الاجتماعات القادمة، أما ما انعقد منها فيحتفظ بساعته.`,
        `**القاعة تتبع السلسلة.** إذا كانت مشغولة في تاريخين من أصل 12، فإن الشاشة تُظهر هذين التاريخين قبل التأكيد.`,
        `**تاريخ النهاية إلزامي.** قبل أسبوعين يقرأ المنظّم: «تنتهي هذه السلسلة في 29 جوان. هل تجدّدها؟»`,
      ], after: [
        `لماذا هو إلزامي؟ حساب مركّب: ستة أشخاص، ساعة واحدة في الأسبوع. بلا تاريخ نهاية، يعطي 52 أسبوعاً 312 ساعة حضور في السنة. ومع نهاية بعد 12 اجتماعاً: 72 ساعة، ثم سؤال. لا نقول إن 312 ساعة أكثر من اللازم. **بل نقول إن شخصاً ما يجب أن يكون قد قرّر ذلك.**`,
      ] },
      { heading: 'القاعة والسيارة والتقني: الكل، أو لا شيء', body: [
        `قد تحتاج زيارة عند زبون إلى خمسة أشياء معاً. هذا أسبوع مركّب آخر، من الأحد إلى الخميس، تسع ساعات في اليوم، أي 45 فترة. لمنظّمة الموعد وحدها 30 فترة. اختر ما يحتاج إليه الاجتماع.`,
      ], visual: 'besoins', after: [
        `التقني وحده يُنزل العدد من 30 إلى 23 فترة. والقاعة الكبيرة وحدها إلى 16. والسيارة وحدها إلى 17. وجهاز العرض وحده إلى 25. وساعات الزبون وحدها إلى 14. **ومع الخمسة معاً تبقى فترتان،** أولاهما الخميس على الساعة 10:00.`,
        `ثم تأتي القاعدة الأهم. يتحقق التطبيق من الخمسة في عملية واحدة. إذا كان الكل متاحاً، حُجز الكل. **وإذا رُفضت السيارة، حُرّرت القاعة في اللحظة نفسها.** وإلا بقيت قاعة محجوزة لزيارة لن تتم.`,
        `وحين لا يناسب شيء، لا تكتفي الشاشة بقول «لا توجد فترة». بل تقول أي احتياج يمنع: «بلا القاعة الكبيرة، ثلاث فترات إضافية». والمنظّمة تختار.`,
      ] },
      { heading: 'القاعات: أربع معلومات ومهلة', body: [
        `تُوصف القاعة في أربعة أسطر: اسمها، وسعتها، ومعداتها، وموقعها. وأضف «خارج الخدمة إلى غاية…» مع السبب.`,
      ], list: [
        `**شاشة عند الباب.** تعرض «مشغولة إلى 11:00» أو «متاحة إلى 14:00». ولا تعرض عنوان اجتماع خاص.`,
        `**زر «نحن هنا».** وبلا الضغط عليه تُحرَّر القاعة بعد مهلة تختارها الشركة.`,
        `**زر «انتهينا».** فيصبح ما بقي من الساعة متاحاً من جديد.`,
        `**حجز عند الباب** لنصف ساعة قادمة، إذا كانت القاعة متاحة.`,
      ], after: [
        `أي مهلة؟ مثال مركّب: قاعة واحدة، ويوم فيه ثمانية حجوزات، مدة كل منها ساعة. ثلاثة حجوزات لا يحضر إليها أحد، ويصل فريقان متأخرين، الأول بسبع دقائق والثاني بـ12 دقيقة.`,
        `**بعد خمس دقائق:** تُستعاد 165 دقيقة، لكن الفريقين المتأخرين يفقدان مكانهما. **بعد عشر دقائق:** 150 دقيقة، ويفقد فريق واحد مكانه. **بعد 15 دقيقة:** 135 دقيقة، ولا يفقد أحد مكانه. وفي هذا المثال، عشر دقائق إضافية من الانتظار تكلّف 30 دقيقة من وقت القاعات وتجنّب خلافين.`,
      ] },
      { heading: 'السيارات والمعدات المشتركة', body: [
        `السيارة قاعة تتنقل: ليست دائماً حيث ينتظرها الحجز التالي.`,
      ], list: [
        `**مكان انطلاق ومكان عودة.** إذا أنهت السيارة يومها في سطيف، فهي غير متاحة في الجزائر العاصمة صباح الغد.`,
        `**من يحق له أخذها.** قائمة سائقين مسموح لهم، يمسكها شخص معروف بالاسم.`,
        `**وقت احتياطي بين حجزين،** للوقود والتنظيف والتأخر.`,
        `**جهاز العرض، وجهاز القياس بالليزر، واللوح الإلكتروني للعروض:** القاعدة نفسها، مع اسم من يحمل الجهاز.`,
        `**العطل يُغلق المورد** ويفتح قائمة المواعيد المعنية.`,
      ], after: [
        `أما الآجال والصيانة وتخصيص المركبات فموضوع آخر: انظر [إدارة حظيرة السيارات](${L.parc}).`,
      ] },
      { heading: 'أربعة مواعيد وثلاثة تنقلات، واحد منها مستحيل', body: [
        `يعرض التقويم أربعة مواعيد لا تتداخل. ويبدو أن كل شيء ممكن. المثال مركّب، ومدة التنقل يُدخلها الشخص نفسه.`,
      ], list: [
        `**من 09:00 إلى 10:00، ثم من 10:30 إلى 11:30.** بينهما 30 دقيقة، والطريق 45 دقيقة: تنقص 15 دقيقة.`,
        `**إلى 11:30، ثم من 13:00 إلى 14:00.** 90 دقيقة، والطريق 50: تبقى 40 دقيقة.`,
        `**إلى 14:00، ثم من 14:30 إلى 15:30.** 30 دقيقة، والطريق 25: تبقى خمس دقائق.`,
      ], after: [
        `تنقلان من ثلاثة ممكنان. ومع وقت احتياطي من عشر دقائق، لا يبقى ممكناً إلا واحد. لذلك يعرض التطبيق التنقل شريطاً بين موعدين، ويقترح نقل الموعد الثاني إلى الساعة 10:45، أو إلى 10:55 مع الوقت الاحتياطي.`,
        `ويمكن أن تأتي المدة من خدمة خرائط، أو من جدول تملؤه فرقك موقعاً بموقع. الجدول أقل دقة، لكنه لا يحتاج إلى اشتراك، ويعرف مواقف سياراتكم.`,
      ] },
      { heading: 'ماذا يرى الزميل؟ متى، لا لماذا', body: [
        `هذه ستة مواعيد لزميلة واحدة، في كل منها معلومة خاصة، وثمانية أسئلة قد يطرحها زميل. المثال مركّب. غيّر مستوى المشاركة.`,
      ], visual: 'niveaux', after: [
        `**لا شيء:** لا يجد أي سؤال جواباً. **«مشغول» فقط:** ثلاثة أسئلة من ثمانية تجد جواباً، ولا تنكشف أي معلومة. **العنوان أيضاً:** أربعة أسئلة، لكن أربع معلومات من ست يقرؤها الجميع، منها موعد طبي. **كل شيء:** ثمانية أسئلة، وست معلومات مكشوفة.`,
        `الانتقال من «مشغول» إلى العنوان يضيف جواباً واحداً ويكشف أربع معلومات. **الوسط المفيد في مكان آخر: «مشغول» مع نوع المكان،** في الموقع أو في الطريق أو عن بعد. وفي مثالنا: ستة أسئلة من ثمانية تجد جواباً، ولا تنكشف أي معلومة.`,
        `والسؤالان الباقيان، «أي ملف؟» و«مع من؟»، يُطرحان على الزميلة نفسها. فهي من تجيب عنهما.`,
      ] },
      { heading: 'الإعداد الافتراضي والمواعيد الخاصة', body: [
        `الإعداد الذي لا يفتحه أحد يبقى كما هو. لذلك فالإعداد الافتراضي قرار تتخذه الشركة.`,
      ], list: [
        `**للجميع:** «مشغول» ونوع المكان.`,
        `**للمدعوين إلى موعد:** كل ما يخص هذا الموعد.`,
        `**لموعد خاص:** «مشغول» ولا شيء غيرها، حتى للإدارة وللمساعدة. ويختفي نوع المكان أيضاً.`,
        `**في تقويم مرتبط:** يأخذ التطبيق الساعة والحالة. ولا ينسخ العنوان ولا المكان ولا الملاحظات.`,
        `**للمسؤول التقني عن الحسابات:** أخبر الفرق كتابةً بما يستطيع أن يقرأه.`,
      ], after: [
        `في هذه النقطة الأخيرة، [صفحة المساعدة في تقويم Google](${L.gshare}) واضحة: مستوى من المشاركة يُظهر الساعات المشغولة فقط بلا تفاصيل، وفي حساب العمل قد تكون للمسؤول أذونات خاصة تُظهر له التقويم وتفاصيله. فكلمة «خاص» تعني «مخفي عن الزملاء»، لا «مخفي عن الجميع». اكتب ذلك في تطبيقك بجانب الزر.`,
        `أما ما يحق لشركتك أن تقرأه أو تحتفظ به، فاسأل عنه مستشاراً قانونياً قبل أن تختار.`,
      ] },
      { heading: 'المساعدة التي تمسك تقويم المدير', body: [
        `شخص يملأ تقويم شخص آخر. ولا ينبغي أن يتم ذلك بكلمة مرور مُعارة.`,
      ], list: [
        `**حق يمنحه صاحب التقويم بنفسه،** من حسابه، وله أن يحدد تاريخ نهاية.`,
        `**ثلاثة مستويات:** الاقتراح، والإضافة، والنقل.`,
        `**أثر مكتوب:** «أضافته لينا لنادية، الأحد، 09:12».`,
        `**المواعيد الخاصة تبقى «مشغول»** بالنسبة إلى المساعدة أيضاً.`,
        `**سحب فوري** بزر واحد، بلا طلب من فريق المعلوماتية.`,
      ] },
      { heading: 'ساعات لا يملؤها أحد مكانك', body: [
        `التقويم المفتوح للجميع يمكن أن يملأه الجميع. فلا بد له من حد.`,
      ], list: [
        `**ساعات محمية** يختارها كل شخص، ضمن حد تضعه الشركة: نصفا يوم في الأسبوع مثلاً.`,
        `**وقت بلا اجتماعات،** مشترك للفريق، إذا قرّرته الإدارة واحترمته.`,
        `**استراحة بين اجتماعين:** يمكن للتطبيق أن يقترح 50 دقيقة بدل ساعة.`,
        `**استثناء ممكن** مع جملة: «نادية مشغولة في هذه الساعة. لماذا تحتاج إليها؟» تقرأ نادية السبب، ثم تقبل أو ترفض.`,
      ], after: [
        `الساعة المحمية تظهر «مشغول» مثل غيرها. ولا يُطلب من أحد أن يبرّر وقتاً يفكر فيه.`,
      ] },
      { heading: 'الدعوة: أربعة أجوبة، منها الصمت', body: [
        `القبول، والاعتذار، واقتراح ساعة أخرى. والرابع يجب أن تُظهره الشاشة: **«لا جواب».** ولا يتحول أبداً إلى «نعم» مع الوقت.`,
      ], list: [
        `**يرى المنظّم عددين:** «أكّد اثنان من ثلاثة حضورهم ضروري، وواحد بلا جواب».`,
        `**الساعة الأخرى المقترحة** تُظهر فوراً هل الأشخاص الآخرون والقاعة والسيارة متاحون.`,
        `**الاعتذار لا يحتاج إلى سبب.** يكفي حقل فارغ.`,
        `**اعتذار من كان حضوره اختيارياً** لا يُطلق أي تنبيه.`,
      ], after: [
        `**المدعو الذي ليس له حساب** يصله رابط. ويُظهر هذا الرابط الموعد وحده: الساعة في المدينتين، والعنوان، وثلاثة أزرار للجواب. ولا يُظهر قائمة المدعوين كاملة ولا بقية التقويم. ويتوقف عن العمل بعد الاجتماع، ويستطيع المنظّم إيقافه قبل ذلك.`,
      ] },
      { heading: 'تذكيران، لا 12 تذكيراً', body: [
        `تذكير في اليوم السابق، وتذكير قبل الانطلاق. والثاني يُحسب.`,
      ], list: [
        `**في اليوم السابق:** «غداً، 10:00، القاعة الكبيرة. ينطلق كريم على الساعة 09:05.»`,
        `**قبل الانطلاق:** ساعة الموعد، ناقص الطريق، ناقص الوقت الاحتياطي، ناقص ربع ساعة. بالنسبة إلى كريم: 10:00 ناقص 45 دقيقة، ثم عشر دقائق، ثم 15 دقيقة، أي 08:50.`,
        `**لاجتماع في المبنى نفسه:** يكفي تذكير قبل خمس دقائق.`,
        `**عند حدوث تغيير:** رسالة تذكر الساعة القديمة والجديدة.`,
      ], after: [
        `أما الاختيار بين الإشعار والرسالة القصيرة والبريد الإلكتروني، فتتناوله [صفحتنا عن الإشعارات](${L.notif}).`,
      ] },
      { heading: 'تقويمان وحقيقة واحدة', body: [
        `ربما يكون لفرقك تقويم في هواتفها. ولا يحتاج التطبيق إلى أن يحل محله، بل إلى أن يرتبط به. مثال مركّب: حدث 12 تغييراً في صباح واحد، بين 08:05 و11:30، في التقويم الآخر. وعلى الساعة 11:45 يحجز زميل ساعات تبدو له متاحة. غيّر طريقة الربط.`,
      ], visual: 'liens', after: [
        `**ملف استُورد في اليوم السابق:** لا يُعرف أي تغيير من أصل 12، وتقع أربعة حجوزات مزدوجة. **رابط اشتراك قُرئ آخر مرة على الساعة 09:00:** أربعة تغييرات معروفة، وثمانية مجهولة، وثلاثة حجوزات مزدوجة. **إشعارات:** 11 تغييراً معروفاً، وواحد ضاع، وحجز مزدوج واحد. **الإشعارات نفسها مع إعادة قراءة منتظمة وتحقق عند التأكيد:** 12 تغييراً معروفاً، ولا حجز مزدوج.`,
        `لماذا لا نكتفي بالإشعارات؟ لأن [Google تكتب](${L.gpush}) أنها ليست موثوقة بنسبة 100%، وأن نسبة صغيرة من الرسائل تضيع في الظروف العادية. وللاشتراك نهاية أيضاً: لمواعيد Outlook، [تحدد Microsoft](${L.mssub}) مدة قصوى قدرها 10080 دقيقة، أي سبعة أيام على الأكثر. فعلى التطبيق أن يجدّده، وأن يُخبر شخصاً إذا فشل التجديد.`,
        `أما رابط الاشتراك فاحذر من التأخير فيه. مثالنا يعيد القراءة كل ثلاث ساعات. وحين يكون Outlook هو من يتابع رابطاً، تذكر [صفحة المساعدة](${L.msics}) أن التحديث يتم كل ثلاث ساعات تقريباً، وأنه قد يستغرق أكثر من 24 ساعة.`,
        `والتحقق الأخير سؤال يُطرح على المصدر قبل التأكيد مباشرة. [سؤال Google](${L.gfree}) يعيد الساعات المشغولة لعدة تقاويم في طلب واحد، بحد أقصى 50 تقويماً، وبالتوقيت العالمي إذا لم تحدد غيره. **وما لم يسجّله أحد يبقى مجهولاً،** مهما كانت طريقة الربط.`,
      ] },
      { heading: 'ما يسمح الهاتف بقراءته', body: [
        `لا يستطيع تطبيق الهاتف أن يفتح تقويمه بلا إذن. فاطلب أصغر إذن يكفي.`,
      ], list: [
        `**الإضافة فقط.** في iPhone تسمح [Apple](${L.apple}) بطلب إذن الكتابة فقط: يضيف التطبيق موعداً ولا يقرأ شيئاً.`,
        `**القراءة.** توضح الصفحة نفسها أن التطبيق لا يستطيع طلب إذن القراءة وحدها: من أجل القراءة يلزم الإذن الكامل.`,
        `**في Android** القراءة والكتابة إذنان منفصلان.`,
        `**جملة قبل سؤال النظام:** «سنقرأ ساعاتك المشغولة، ولن نقرأ العناوين. يمكنك أن ترفض، وعندئذ يرى زملاؤك: لا شيء مسجّل.»`,
      ], after: [
        `الرفض جواب عادي. يواصل التطبيق عمله، وتقول الشاشة ما لم يعد يعرفه.`,
      ] },
      { heading: 'بلا شبكة: اقرأ يومك وسجّل رغبة', body: [
        `في قبو أو على الطريق، يبقى التقويم مقروءاً.`,
      ], list: [
        `**اليوم والأسبوع** محفوظان في الهاتف، مع ساعة آخر تحديث.`,
        `**الحجز الذي يتم بلا شبكة رغبة.** يظهر «ينتظر التأكيد عند عودة الشبكة»، والقاعة غير محجوزة.`,
        `**عند عودة الشبكة** يسأل التطبيق. وإذا كانت القاعة مشغولة، اقترح الساعة التالية.`,
      ], after: [
        `عرض «محجوز» قبل التمكن من السؤال خطأ. ولمعرفة الآلية، انظر [التطبيق بلا شبكة](${L.horsligne}).`,
      ] },
      { heading: 'العربية والفرنسية والدارجة: الساعات لا تنقلب', body: [
        `التقويم بلغتين أكثر من ترجمة أزرار.`,
      ], list: [
        `**يبدأ الأسبوع يوم الأحد،** ويستطيع كل شخص تغيير هذا الإعداد.`,
        `**اليوم ثم الشهر.** «08/06» هو الثامن من جوان. وكتابة اسم الشهر تزيل الشك.`,
        `**نظام 24 ساعة.** تُكتب «14:00»، لا «الثانية».`,
        `**بالعربية يُقرأ الأسبوع من اليمين إلى اليسار،** لكن «10:00» تحافظ على ترتيبها. وعبارة «من 09:00 إلى 10:00» يجب أن تبقى في اتجاهها الصحيح: هذه نقطة تُختبر.`,
        `**لغة الدعوة هي لغة المدعو،** لا لغة المنظّم.`,
        `**يمكن للدارجة أن تخدم الصوت والرسائل القصيرة.** اطلب من فرقك أن تراجع هذه الجمل.`,
      ], after: [
        `ومشاكل العرض مفصّلة في [التطبيق بالعربية والفرنسية](${L.langues}).`,
      ] },
      { heading: 'من نقل هذا الاجتماع؟', body: [
        `يتغير الموعد عدة مرات. والسجل يُغني عن التخمين.`,
      ], list: [
        `**ثلاث معلومات لكل تغيير:** من، ومتى، ومن أي قيمة إلى أي قيمة. «نقلته لينا، الاثنين 16:20، من الثلاثاء 10:00 إلى الأربعاء 10:00.»`,
        `**الاجتماع الملغى يبقى ظاهراً،** مشطوباً، حتى نهاية اليوم.`,
        `**شخصان يعدّلان في الوقت نفسه:** يقرأ الثاني النسخة الجديدة قبل أن يحفظ.`,
        `**الجواب عن الساعة القديمة** لا يصلح للجديدة: يعيد التطبيق السؤال.`,
      ], after: [
        `**حين يغادر شخص الشركة،** تنتقل مواعيده القادمة إلى منظّم جديد يُختار من قائمة، واحداً واحداً أو دفعة واحدة. وتُحذف مواعيده الخاصة. أما السلاسل التي أنشأها فتُجدَّد أو تُوقف، ولا تُترك أبداً بلا صاحب.`,
      ] },
      { heading: 'ما يمكن للذكاء الاصطناعي أن يقترحه، وما لا يفعله', body: [
        `يقرأ جملة ويحضّر استمارة. ثم يؤكد شخص.`,
      ], list: [
        `**قراءة رسالة أو صوت:** «الثلاثاء نحو العاشرة مع كريم في سطيف» تصبح موعداً مقترحاً، مع إظهار الشك: «أي ثلاثاء؟ الثامن أم الخامس عشر؟»`,
        `**تحضير قائمة الفترات الممكنة،** مع سبب كل منها.`,
        `**تلخيص اليوم:** ثلاثة مواعيد، وانطلاق على الساعة 09:05، وجواب واحد منتظر.`,
        `**العثور على موعد:** «متى التقينا هذا المورّد؟»، وفقط ضمن ما يحق للشخص أن يقرأه.`,
      ], after: [
        `**أربعة أمور ممنوعة.** أن يقبل مكانك. أن ينقل موعد شخص آخر. أن يخمّن منطقة زمنية. أن يقيّم الأشخاص بحسب تقويمهم. وقِس أيضاً ما يقرؤه بشكل صحيح، بخمسين جملة من فرقك أنت، بالدارجة والعربية والفرنسية.`,
        `ويمكن أن يعمل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك، حتى لا تذهب مواعيد الشركة إلى مكان آخر. أما محضر الاجتماع نفسه، فانظر [تحويل الصوت إلى نص](${L.reunion}).`,
      ] },
      { heading: 'أداة للقاء، لا للمراقبة', body: [
        `يقول التقويم أين خطط شخص أن يكون. ولا يقول شيئاً عن جودة عمله.`,
      ], list: [
        `**لا «نسبة انشغال» لكل شخص،** ولا ترتيب، ولا لون للأسابيع القليلة المواعيد.`,
        `**لا موقع للهاتف.** «في الطريق» حالة يختارها الشخص، لا نقطة على خريطة.`,
        `**أرقام عن القاعات والاجتماعات،** لا عن الأشخاص أبداً.`,
        `**قاعدة مكتوبة** يستطيع الجميع قراءتها، عمّا تنظر إليه الشركة.`,
      ], after: [
        `وهناك أيضاً سبب عملي. **من يشعر بأنه مراقَب قد يملأ تقويمه ليبدو مشغولاً.** فيصبح التقويم خاطئاً، ولا يجد أحد ساعة بعد ذلك.`,
      ] },
      { heading: 'النسخة الأولى: خمسة عناصر', body: [
        `ابدأ بما كان سيمنع مشهد يوم الثلاثاء.`,
      ], preOrdered: [
        `**الأشخاص،** مع أيامهم وساعاتهم ومنطقتهم الزمنية.`,
        `**أربع حالات،** مع عرض «لا شيء مسجّل» منفصلة عنها.`,
        `**قاعة واحدة،** تُحجز مع الأشخاص أو لا تُحجز أبداً.`,
        `**الدعوة** بأجوبتها الأربعة.`,
        `**ربط واحد بالتقويم الموجود،** مع التحقق عند التأكيد.`,
      ], after: [
        `ويمكن أن ينتظر الباقي: السيارات، والشاشة عند الباب، والمساعدة، والذكاء الاصطناعي، والربط ببرنامجك التجاري. وفريق من عشرة أشخاص خلال شهر سيبيّن أيها يأتي أولاً.`,
      ] },
      { heading: 'تسعة أخطاء تنتبه إليها أثناء عرض توضيحي', body: [
        `اطلب أن ترى كل حالة من هذه الحالات على الشاشة.`,
      ], list: [
        `**ظهور «متاح»** لشخص لم يملأ شيئاً.`,
        `**ساعة بلا مدينة** في الدعوة المرسلة إلى الخارج.`,
        `**فارق زمني ثابت مكتوب في الشيفرة** بدل منطقة زمنية.`,
        `**قاعة ما زالت محجوزة** بعد إلغاء الاجتماع.`,
        `**سلسلة بلا تاريخ نهاية.**`,
        `**«مقبول» افتراضياً** بعد ثلاثة أيام من الصمت.`,
        `**عنوان موعد خاص** على الشاشة عند الباب.`,
        `**«تمت المزامنة»** بلا ذكر الساعة.`,
        `**تذكير يعدّ الدقائق** ولا يحسب الطريق.`,
      ] },
      { heading: 'الشهر الأول: أربعة أشياء تعدّها', body: [
        `لا نعلن أي مكسب. عُدّ ما تفعله الأداة، للفريق كله.`,
      ], list: [
        `**المواعيد التي نُقلت،** وسبب النقل حين يكون معروفاً.`,
        `**الحجوزات المزدوجة،** للأشخاص وللقاعات.`,
        `**القاعات المحجوزة التي بقيت فارغة.**`,
        `**الدعوات التي بلا جواب** لحظة بداية الاجتماع.`,
      ], after: [
        `وأضف سؤالاً تطرحه على خمسة أشخاص: «متى توقفت عن الثقة بخانة فارغة؟» وسيدلّك الجواب على ما يجب إصلاحه.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة يمكن التحقق منها أمام شاشة. ولبنية الوثيقة، انظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `الساعة التي لا معلومة عنها تظهر «لا شيء مسجّل»، ولا تظهر «متاح» أبداً.`,
        `كل موعد يُحفظ مع منطقة زمنية لها اسم، مثل «Africa/Algiers» أو «Europe/Paris».`,
        `الاجتماع الذي أُنشئ في ليون على الساعة 10:00 يبقى على 10:00 في ليون طوال السنة، وتعرض شاشة الجزائر العاصمة 09:00 يوم 30 مارس 2027.`,
        `الأشخاص والقاعة والسيارة يُحجزون في عملية واحدة، أو لا يُحجز أي منهم.`,
        `طلبان متزامنان للقاعة نفسها يعطيان حجزاً واحداً ورفضاً واحداً.`,
        `الموعد الخاص يظهر «مشغول» بلا عنوان ولا مكان ولا مدعوين، لكل الحسابات الأخرى.`,
        `الدعوة التي بلا جواب تبقى «لا جواب».`,
        `لا يمكن حفظ سلسلة بلا تاريخ نهاية.`,
        `قبل التأكيد، يعيد التطبيق قراءة الساعات المشغولة في التقاويم المرتبطة.`,
        `تعرض الشاشة ساعة آخر تحديث لكل تقويم مرتبط.`,
        `كل تغيير يحتفظ بصاحبه وساعته والقيمة القديمة والجديدة.`,
        `لا شاشة ولا ملف مُصدَّر يعطي نسبة انشغال لكل شخص.`,
      ] },
      { heading: 'اقبله بعد أسبوع حقيقي', body: [
        `عرض من عشرين دقيقة يُظهر اجتماعاً يسير جيداً. خذ خمسة أشخاص وقاعة وأسبوعاً، وافتعل المشاكل.`,
      ], list: [
        `**الأحد:** يربط كل شخص تقويمه. ويرفض واحد منهم عمداً.`,
        `**الاثنين:** يحجز شخصان القاعة نفسها في اللحظة نفسها، عند إشارة.`,
        `**الثلاثاء:** أنشئ اجتماعاً على الساعة 10:00 بتوقيت ليون ليوم 30 مارس 2027. واقرأ الساعة على هاتف مضبوط على الجزائر العاصمة.`,
        `**الأربعاء:** سجّل موعداً خاصاً، ثم انظر إليه من ثلاثة حسابات أخرى.`,
        `**الخميس:** شغّل وضع الطيران، واحجز، ثم عد إلى الشبكة.`,
        `**خلال الأسبوع:** اقطع الربط بتقويم واحد، وانظر ماذا تقول الشاشة.`,
      ], after: [
        `لتنظيم التجربة وكتابة التحفظات، انظر [دفتر الاختبار والقبول](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ماذا يفعل التطبيق، وماذا يقرأ الشخص', body: [
        `لكل حالة: ما يفعله التطبيق، ثم الجملة المعروضة.`,
      ], list: [
        `**شخصان يحجزان القاعة نفسها في الثانية نفسها.** يمر حجز واحد فقط. «حُجزت القاعة الآن. متاحة على الساعة 11:00، أو القاعة الصغيرة حالاً.»`,
        `**المنظّم غائب.** يتولى النائب الأمر. «نادية غائبة. لينا تدير الاجتماع.»`,
        `**تتغير الساعة في أوروبا.** لا يتغير شيء في ليون، ويتغير العرض في الجزائر العاصمة. «ابتداءً من 30 مارس: 09:00 عندك، و10:00 في ليون.»`,
        `**شخص يقضي أسبوعاً في بلد آخر.** تبقى الساعتان ظاهرتين. «10:00 في الجزائر العاصمة، و13:00 حيث أنت.»`,
        `**يوم عطلة أُعلن متأخراً.** يعرض التطبيق القائمة ويقرر المنظّم. «أربعة مواعيد تقع في هذا اليوم. ماذا نفعل بكل منها؟»`,
        `**قاعة خارج الخدمة.** تُغلق وتُعرض حجوزاتها. «القاعة الكبيرة مغلقة إلى غاية الخميس. اجتماعك يحتاج إلى قاعة لستة أشخاص.»`,
        `**المدعو ليس له حساب.** يفتح رابطه. «الأربعاء التاسع من جوان، 11:00 في ليون، و10:00 في الجزائر العاصمة. هل ستحضر؟»`,
        `**موعد نُقل بلا شبكة.** ينتظر التغيير. «سُجّل الطلب. ينتظر التأكيد عند عودة الشبكة.»`,
        `**رُفض الإذن بقراءة التقويم.** يواصل التطبيق عمله. «سيرى زملاؤك: لا شيء مسجّل، حين لا تُدخل شيئاً هنا.»`,
        `**سلسلة تتغير في تاريخ واحد.** يُوضع على الاستثناء رمز. «هذه المرة فقط: الأربعاء بدل الثلاثاء.»`,
        `**انقطع الربط بالتقويم الآخر.** تقول الشاشة ذلك للشخص وللمنظّم. «لم يُقرأ تقويم ياسين منذ الساعة 09:00. اسأله قبل التأكيد.»`,
        `**الموعد خاص.** لا يخرج أي شيء آخر. «مشغول.»`,
      ] },
      { heading: 'اثنا عشر مصطلحاً للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل مصطلح.`,
      ], list: [
        `**iCalendar (ICS):** صيغة الملف المشتركة لتبادل المواعيد.`,
        `**CalDAV:** بروتوكول لقراءة تقويم وتعديله عن بعد.`,
        `**Free/busy:** قائمة الساعات المشغولة بلا ذكر الأسباب.`,
        `**منطقة IANA الزمنية:** اسم مثل «Africa/Algiers» مرتبط بقاعدة محدَّثة لقواعد الساعة.`,
        `**UTC:** الساعة المرجعية، مفيدة للمقارنة، ولا تكفي لحفظ اجتماع قادم.`,
        `**قاعدة التكرار:** العبارة التي تصف السلسلة، «كل ثلاثاء إلى غاية 29 جوان».`,
        `**رمز المزامنة:** علامة تسمح بطلب ما تغيّر فقط.`,
        `**Webhook:** رسالة يرسلها التقويم الآخر حين يتغير شيء.`,
        `**القفل المتفائل:** يُرفض الحفظ إذا عدّل شخص آخر البطاقة في هذه الأثناء.`,
        `**المعاملة (transaction):** عدة حجوزات تنجح معاً أو تفشل معاً.`,
        `**Tentative:** الكلمة الإنجليزية في هذه الصيغة لعبارة «غير مؤكد».`,
        `**سجل التدقيق:** قائمة من قرأ أو غيّر، وماذا، ومتى.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق تقويم مشترك في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم موثقة بمصادرها، واحتفظ بثلاثة أسماء، واطرح عليها الأسئلة نفسها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات البرامج حسب الطلب في الجزائر](${L.sm})`,
        `[تطوير برامج SaaS في الجزائر](${L.saas})، إذا أردت أن تبيع هذا المنتج`,
      ], after: [
        `لم تتحقق هذه القوائم من خبرة هذه الشركات في برامج المواعيد. إليك ستة أسئلة تطرحها عليها كلها، ومنها شركتنا. **اطلب شاشة، لا جواباً.**`,
      ], ordered: [
        `**«ماذا يحدث لاجتماعي يوم الثلاثاء على الساعة 10:00 بتوقيت ليون في 30 مارس؟»**`,
        `**«ماذا تعرضون لشخص لم يسجّل شيئاً؟»**`,
        `**«رُفضت السيارة: فماذا يحدث للقاعة؟»**`,
        `**«أروني موعدي الخاص من حساب زميل.»**`,
        `**«ضاع إشعار: متى تعرفون ذلك؟»**`,
        `**«شخصان يحجزان القاعة نفسها في الوقت نفسه: ماذا يقرأ كل منهما؟»**`,
      ] },
      { heading: 'Symloop وقواعد اجتماعاتك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** ويمكن أن تدخله الجمل الاثنتا عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض للتقدم كل أسبوعين.** اطلب أن ترى فيه اجتماع 30 مارس.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `تعالَ بثلاثة مواعيد مملوءة باليد وبقائمة قاعاتك. انظر [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن برنامج تنظيم المواعيد', faq: [
        { q: 'ما هو التقويم المشترك؟', a: `تقويم يستطيع عدة أشخاص قراءته، وأحياناً ملأه. يُظهر متى يكون كل شخص مشغولاً، ويحجز قاعة أو سيارة، ويرسل الدعوات. ويختار كل شخص ما يراه الآخرون.` },
        { q: 'هل يوجد تطبيق تنظيم المواعيد مجاناً؟', a: `توفر بعض خدمات البريد تقويماً مشتركاً، وربما تستعمل شركتك واحدة منها. ابدأ بها. واقرأ شروطها في يومها، فهي تتغير.` },
        { q: 'ما الفرق بين التقويم والجدول؟', a: `التقويم يقول أين يجب أن يكون الشخص. والجدول يقول من يغطي منصباً في ساعة معينة. الأول يملؤه كل شخص، والثاني يملؤه مسؤول.` },
        { q: 'هل يمكن إخفاء سبب الموعد؟', a: `نعم. يقرأ الزميل «مشغول»، مع نوع المكان أو بلا ذكره. والموعد الخاص لا يُظهر إلا «مشغول». واسأل أيضاً عمّا يستطيع المسؤول عن الحسابات أن يقرأه.` },
        { q: 'هل يعمل تطبيق خاص بنا مع تقويم Google وOutlook؟', a: `لكليهما وثائق عامة لقراءة الساعات المشغولة واستقبال التغييرات، بموافقة صاحب الحساب. وخطّط لإعادة قراءة منتظمة، فقد يضيع إشعار.` },
        { q: 'وماذا عن iPhone؟', a: `نعم، بموافقة صاحب الهاتف. لإضافة موعد يكفي إذن الكتابة فقط. ولقراءة تقويم الهاتف تطلب Apple إذناً كاملاً.` },
        { q: 'هل يعمل بلا إنترنت؟', a: `يمكنك قراءة يومك وتسجيل طلب. أما حجز قاعة فينتظر عودة الشبكة، إذ لا يستطيع أحد غيرك أن يعرف أنك أخذتها.` },
        { q: 'هل يحجز قاعة وسيارة؟', a: `نعم، في العملية نفسها مع الأشخاص. وإذا رُفض واحد من الثلاثة، حُرّر الباقي.` },
        { q: 'كيف نتعامل مع الساعة بين فرنسا والجزائر؟', a: `احفظ الساعة مع المدينة التي تقرر فيها الاجتماع. في 2027، وبالقواعد المقروءة في 30 ديسمبر 2026، تسبق ليون الجزائر العاصمة بساعة واحدة من 28 مارس إلى 31 أكتوبر.` },
        { q: 'هل يمكن استضافته داخل شركتنا؟', a: `نعم، إذا بُني لذلك. اسأل من يقوم بالنسخ الاحتياطي، ومن يثبّت التحديثات، وكيف تتصل به الهواتف من الخارج.` },
        { q: 'هل يكون بالعربية؟', a: `يمكن أن يكون تطبيقك الخاص بالعربية والفرنسية، مع أسبوع من اليمين إلى اليسار وساعات في ترتيبها. اطلب من فرقك أن تختبر اللغتين.` },
        { q: 'من أين نبدأ؟', a: `املأ النموذج الفارغ لثلاثة اجتماعات حقيقية. وسجّل ما لم يستطع تقويمك الحالي أن يقوله. هذه القائمة هي بداية دفتر شروطك.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'كانت الخانة الفارغة تقول «لا شيء مسجّل». وقرأها الجميع «متاح».' },
      { after: 8, text: 'من 30 مارس إلى 26 أكتوبر، الاجتماع على الساعة 09:00 في الجزائر العاصمة: 31 يوم ثلاثاء من أصل 52.' },
      { after: 27, text: 'من يشعر بأنه مراقَب قد يملأ تقويمه ليبدو مشغولاً.' },
    ],
    cta: { eyebrow: 'قاعاتك وقواعدك وبلداك', title: 'ماذا تعني الخانة الفارغة عندكم؟', body: 'أرسل إلينا ثلاثة مواعيد مملوءة بنموذج هذه الصفحة، وقائمة قاعاتك وسياراتك. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للتقدم كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.creneau, kind: 'الحجز', name: 'الموعد نفسه حُجز مرتين' },
      { href: '/ambassades-algerie-dans-le-monde-adresses-telephones-consulats-decalage-horaire-excel-json/', kind: 'قائمة', name: 'سفارات الجزائر في 98 بلداً مع التوقيت المحلي' },
      { href: L.taches, kind: 'الفريق', name: 'إدارة المهام: من يفعل ماذا ومتى' },
      { href: L.rh, kind: 'الغياب', name: 'تطبيق الموارد البشرية: طلب العطلة' },
      { href: L.feries, kind: 'التقويم', name: 'أيام العطل 2027: ملفات Excel وICS' },
      { href: L.notif, kind: 'الرسائل', name: 'الإشعارات: أي قناة لأي رسالة' },
      { href: L.sm, kind: 'قائمة موثقة', name: 'البرامج حسب الطلب في الجزائر' },
    ] },
  },
};

const KEYWORDS = "agenda partagé, application agenda partagé, agenda partagé entreprise, calendrier partagé, application calendrier partagé, logiciel agenda, agenda entreprise, planning partagé, réservation de salle, shared calendar app, shared calendar for business, team calendar app, room booking app, shared calendar Algeria, برنامج تنظيم المواعيد, تطبيق تنظيم المواعيد, تقويم مشترك, برنامج المواعيد للشركات";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
