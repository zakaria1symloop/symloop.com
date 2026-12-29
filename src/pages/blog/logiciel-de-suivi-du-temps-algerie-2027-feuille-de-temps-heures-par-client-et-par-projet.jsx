import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-de-suivi-du-temps-algerie-2027-feuille-de-temps-heures-par-client-et-par-projet.mjs';

const SLUG = 'logiciel-de-suivi-du-temps-algerie-2027-feuille-de-temps-heures-par-client-et-par-projet';
const FIGURES = ['moments', 'arrondi', 'signal', 'minuteur', 'informations'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  saas: '/developpement-saas-algerie/',
  factures: '/logiciels-facturation-algerie/',
  projets: '/blog/comment-gerer-plusieurs-projets-en-meme-temps-en-entreprise-algerie-2027-logiciel-de-gestion-de-projet-plan-de-charge-temps-passe-reste-a-faire/',
  pointeuse: '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/',
  conges: '/blog/application-rh-algerie-2027-gestion-des-conges-absences-demande-de-conge-planning-d-equipe/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  taches: '/blog/application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees/',
  archi: '/blog/logiciel-architecte-bureau-d-etudes-algerie-2027-honoraires-par-phase-temps-passe-indices-de-plans-registre-de-diffusion-reserves-de-chantier/',
  avocat: '/blog/logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  excel: '/blog/transformer-un-fichier-excel-en-application-algerie-2027-couleurs-formules-macros-web-android/',
  terrain: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  liens: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  xl: 'https://support.microsoft.com/en-us/excel/add-or-subtract-time-in-excel',
  odoo: 'https://www.odoo.com/documentation/19.0/applications/services/timesheets.html',
  jira: 'https://support.atlassian.com/jira-cloud-administration/docs/configure-time-tracking/',
  gcal: 'https://developers.google.com/workspace/calendar/api/v3/reference/events',
  graph: 'https://learn.microsoft.com/en-us/graph/api/resources/event?view=graph-rest-1.0',
  onglet: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout',
  horloge: 'https://developer.android.com/reference/android/os/SystemClock',
  activite: 'https://developer.apple.com/documentation/activitykit/displaying-live-data-with-live-activities',
  tz: 'https://github.com/eggert/tz/blob/main/africa',
};

const CONTENT = {
  fr: {
    kind: 'Bureaux d’études, agences, sociétés de services, conseil, studios, maintenance, fondateurs · Algérie · 2027',
    title: 'Logiciel de suivi du temps en Algérie (2027) : huit heures sur la feuille, mais pour quel client ?',
    dek: 'Six personnes écrivent huit heures par jour, le total est toujours juste, et un projet vendu 120 heures en a pris 171 sans que personne ne sache quand. Voici comment construire un suivi du temps qui prévient avant la fin du projet, sans surveiller l’équipe.',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Logiciel de suivi du temps', 'Application de suivi du temps', 'Logiciel de gestion du temps', 'Feuille de temps', 'Feuille de temps Excel', 'Logiciel de feuille de temps', 'Application pour noter ses heures', 'Heures par client et par projet'],
    intro: [
      `**Logiciel de suivi du temps : il est utile quand il vous dit, avant la fin d’un projet, vers quel client partent les heures.** Il vaut la peine d’être construit pour vous quand ces heures doivent rejoindre vos devis, votre calendrier et vos factures sans être retapées.`,
      `Cette page s’adresse à qui dirige une entreprise qui vend des heures, ou qui chiffre son travail en heures : bureau d’études, agence de communication, société de services informatiques, cabinet de conseil, studio de design ou de traduction, équipe technique, entreprise de maintenance. Elle s’adresse aussi à qui veut créer un produit de suivi du temps. Aucune connaissance en code n’est nécessaire.`,
      `**Si vous cherchez un minuteur gratuit pour organiser vos révisions, ou un calcul d’heures supplémentaires, c’est un autre besoin.** Des minuteurs tout prêts existent, et la paie se règle avec votre comptable. Ici, on compte des heures par client, rien d’autre.`,
      `**Tout est construit pour l’exemple :** le bureau, la semaine, les douze activités, les vingt durées, les six projets, les cinq minuteurs. Ces nombres montrent un mécanisme et ne mesurent personne. Nous avons cherché une étude sur le temps mal noté que nous puissions lire à sa source ; nous n’en avons pas trouvé, donc nous n’en citons aucune. Les pages officielles citées ont été lues le 29 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Jeudi, seize heures trente : la feuille tombe juste', body: [
        `La scène est construite pour l’exemple. Un bureau de design de six personnes finit sa semaine. La feuille de temps demande huit heures par jour.`,
      ], preOrdered: [
        `**Jeudi, fin d’après-midi.** Chacun remplit ses cinq jours d’un coup : cinq fois huit, 40 heures par personne, 240 heures pour le bureau. Le total est exact. La répartition vient de la mémoire.`,
        `**Trois mois plus tard.** Le projet Palmier, vendu 120 heures, en a pris 171. L’écart est de 51 heures, et il se découvre au moment de facturer.`,
        `**La réunion.** Trois questions : quand le projet a-t-il dépassé ? Sur quel travail ? Qui aurait pu le voir ? Personne ne peut répondre, et personne n’a menti.`,
      ], after: [
        `Chacun a rempli sa feuille de bonne foi. Le coup de téléphone de dix minutes et la correction demandée par message n’y sont pas : le jeudi, on ne s’en souvient plus. Leurs minutes sont allées au plus gros projet.`,
        `**Un total toujours juste ne prouve rien. Il montre seulement que la feuille demandait huit heures.** Toute la page part de là.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**L’heure se note le jour même,** avec une réponse déjà proposée.`,
        `**« Je ne sais pas » est une réponse permise.** Elle vaut mieux qu’une répartition inventée.`,
        `**Dix choix environ par personne,** jamais la liste complète des projets.`,
        `**Trois nombres côte à côte :** heures vendues, heures utilisées, heures encore nécessaires.`,
        `**Le reste à faire se demande** à la personne qui fait le travail. Il ne se calcule pas.`,
        `**Les heures non facturées ont un nom :** correction, demande non prévue, déplacement, réunion interne.`,
        `**Un minuteur oublié pose une question** au retour de la personne ; il ne décide pas seul.`,
        `**Ni photo de l’écran, ni comptage des touches, ni position permanente.** Un suivi du temps n’est pas un outil de surveillance.`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Qui est présent et à quelle heure : [la pointeuse](${L.pointeuse}). Les congés et les absences : [l’application RH](${L.conges}). Qui travaille demain : [le planning des équipes](${L.planning}). La liste des tâches : [la gestion des tâches](${L.taches}). Les dates et la charge de plusieurs projets : [gérer plusieurs projets](${L.projets}).`,
      ] },
      { heading: 'Faut-il en construire un ?', body: [
        `Trois cas, et un seul demande un logiciel à vous.`,
      ], preOrdered: [
        `**Un tableau partagé.** Vous êtes deux ou trois, avec quelques clients, et vous vous parlez chaque jour. Gardez un tableau, avec les précautions données plus bas.`,
        `**Un outil tout prêt.** Vous voulez un minuteur, une liste de projets et un rapport par client. Des outils existent pour cela. La documentation d’Odoo, par exemple, décrit trois façons d’enregistrer des heures : avec un minuteur, à la main, ou depuis une tâche de projet ou un ticket d’assistance ([la page](${L.odoo})). Essayez-en un pendant un mois avant de penser à construire.`,
        `**Votre propre outil.** Vos heures doivent retrouver vos devis, vos codes, vos clients et vos factures, qui vivent dans d’autres logiciels ; ou vos règles ne tiennent dans aucun des outils essayés ; ou le suivi du temps est le produit que vous voulez vendre.`,
      ], after: [
        `**L’essai qui tranche :** comptez combien de fois la même heure est recopiée entre le moment où elle est travaillée et la ligne de facture. Zéro ou une fois : gardez ce que vous avez. Trois fois : un lien entre vos logiciels, ou un outil à vous, a un sens.`,
      ] },
      { heading: 'Pourquoi la feuille se trompe sans que personne ne triche', body: [
        `Une feuille de temps pose une question de mémoire. Regardez ce qu’elle demande, et à quel moment.`,
      ], list: [
        `**Elle demande un total.** Les lignes sont alors ajustées jusqu’à ce que la colonne donne huit.`,
        `**Elle n’accepte pas le doute.** Sans case pour dire « je ne sais pas », une supposition a la même apparence qu’un fait.`,
        `**Elle arrive tard.** Le matin du dimanche est loin quand on est jeudi soir.`,
        `**Elle oublie d’abord les petites choses :** l’appel de dix minutes, le fichier renvoyé, la correction demandée par message. Mises bout à bout, elles peuvent faire une demi-journée.`,
        `**Elle ne dit pas à quoi elle sert.** Une question sans usage visible reçoit une réponse rapide.`,
      ], after: [
        `**La mémoire est courte ; ce n’est pas un défaut de sérieux.** Un bon outil change le moment et la forme de la question. Il ne change pas les gens.`,
        `Ajoutez dès maintenant une ligne « je ne sais pas » à votre feuille actuelle, et dites qu’elle est bienvenue. Deux heures dans cette ligne vous apprennent plus que deux heures attribuées au hasard.`,
      ] },
      { heading: 'La même journée, notée à quatre moments', body: [
        `Voici une journée construite : douze activités pour quatre clients, de 10 minutes à deux heures, 480 minutes en tout. La règle d’oubli est la nôtre, elle ne mesure personne : le soir, les activités de moins de 20 minutes sont oubliées ; le jeudi, celles de moins de 45 ; à la fin du mois, celles de moins de 90. Leurs minutes vont au client A, le plus gros de la journée.`,
        `**Changez le moment, et regardez la dernière case : elle ne bouge jamais.**`,
      ], visual: 'moments', after: [
        `**À chaque changement d’activité :** 12 activités notées, aucune minute au mauvais client. **Le soir même :** 7 activités, et 50 minutes chez le mauvais client.`,
        `**Le jeudi :** 4 activités, et 155 minutes mal placées. **À la fin du mois :** 2 activités, et 255 minutes. Les clients B, C et D ont disparu de la feuille, et le client A porte toute la journée.`,
        `**Le total affiche huit heures les quatre fois.** Aucun contrôle du total ne peut voir la différence. Il faut donc agir sur le moment.`,
      ] },
      { heading: 'Mesurez votre propre écart en une semaine', body: [
        `Notre règle d’oubli est inventée. La vôtre se mesure avec deux personnes volontaires et une feuille de papier.`,
      ], preOrdered: [
        `**Choisissez deux personnes** qui travaillent pour plusieurs clients la même semaine. Expliquez-leur que vous testez la feuille, pas elles.`,
        `**La première note tout de suite,** à chaque changement : l’heure, le client, trois mots.`,
        `**Les deux remplissent la feuille habituelle le jeudi soir,** la première sans regarder ses notes.`,
        `**Comparez, pour la première personne, les notes et la feuille,** client par client. Comparez aussi le nombre de lignes des deux feuilles du jeudi.`,
        `**La semaine suivante, inversez les rôles.**`,
      ], after: [
        `**Regardez trois choses :** les clients absents de la feuille, les minutes passées d’un client à un autre, et les activités qui n’avaient aucune ligne où aller.`,
        `Deux personnes et deux semaines ne donnent pas une statistique. Elles donnent une raison de changer, ou de ne rien changer : si l’écart est petit, votre feuille actuelle fait son travail.`,
      ] },
      { heading: 'La feuille de temps dans Excel : quatre pièges de calcul', body: [
        `Une feuille de temps Excel peut suffire à une petite équipe. Quatre pièges à fermer avant de lui faire confiance.`,
      ], preOrdered: [
        `**Au-delà de vingt-quatre heures, le total repart de zéro.** L’exemple est sur la page de Microsoft : 12:45 plus 15:30 affiche 4:15. Avec le format personnalisé [h]:mm;@ la même cellule affiche 28 heures et 15 minutes ([la page](${L.xl})).`,
        `**7 h 30 s’écrit 7,5 et non 7,30.** Qui tape 7,30 enregistre 7 heures et 18 minutes : 12 minutes perdues par jour, une heure sur cinq jours. Choisissez une seule écriture et bloquez l’autre.`,
        `**Un fichier par personne.** Six fichiers, six versions de la liste des projets, et personne ne voit le total d’un client avant la fin du mois.`,
        `**Un nom écrit de trois façons.** « Palmier », « palmier v2 » et « Projet Palmier » deviennent trois projets. Une liste déroulante règle ce point.`,
      ], after: [
        `**« Un jour » non plus n’est pas une durée fixe.** Dans Jira, le nombre d’heures par jour et de jours par semaine se règle, et les décimales sont acceptées ([la page](${L.jira})). Notez en heures, et écrivez quelque part combien d’heures compte un jour dans vos devis.`,
        `Votre tableau fait déjà presque tout, et il devient fragile ? Le passage est décrit dans [transformer un fichier Excel en application](${L.excel}).`,
      ] },
      { heading: 'Une semaine remplie, en huit lignes', body: [
        `Une personne du bureau de l’exemple, du dimanche au jeudi, en heures décimales. Chaque ligne : client, projet, type de travail, les cinq jours, puis le total.`,
      ], preOrdered: [
        `**Client A · Palmier · plans.** Dim. 3 · lun. 2,5 · mar. 3 · mer. 3 · jeu. 2 · total 13,5.`,
        `**Client A · Palmier · corrections.** Dim. 0 · lun. 1,5 · mar. 0,5 · mer. 0 · jeu. 1,5 · total 3,5.`,
        `**Client B · Olivier · plans.** Dim. 2 · lun. 2 · mar. 1,5 · mer. 2,5 · jeu. 0 · total 8.`,
        `**Client C · Figuier · réunions.** Dim. 1 · lun. 0 · mar. 0 · mer. 1,5 · jeu. 0 · total 2,5.`,
        `**Client C · Figuier · demande non prévue.** Dim. 0,5 · lun. 1 · mar. 0 · mer. 0 · jeu. 0,5 · total 2.`,
        `**Client D · Pin · déplacement.** Dim. 0 · lun. 0 · mar. 0 · mer. 0 · jeu. 3 · total 3.`,
        `**Interne · réunion d’équipe.** 0,5 chaque jour · total 2,5.`,
        `**Je ne sais pas.** Dim. 0,5 · lun. 0,5 · mar. 1 · mer. 0 · jeu. 0,5 · total 2,5.`,
      ], after: [
        `**Total de la semaine : 37,5 heures,** soit 7,5 puis 8, 6,5, 7,5 et 8. Les jours ne se ressemblent pas, et c’est bon signe. Ces nombres sont ceux de l’exemple, pas un horaire conseillé.`,
        `**Ce que ces lignes disent déjà :** Palmier a pris 17 heures, dont 3,5 de corrections. Le client C a reçu 2 heures de travail que personne n’avait prévu. Et 2,5 heures n’ont pas trouvé leur place, dont une le mardi : c’est là qu’il faut poser une question.`,
      ] },
      { heading: 'La même feuille, vide, à copier', body: [
        `Sept champs suffisent. Recopiez-les dans votre tableau, une ligne par activité.`,
      ], preOrdered: [
        `**Date :** …`,
        `**Client et projet, choisis dans une liste :** …`,
        `**Type de travail, choisi parmi six au plus :** …`,
        `**Durée, en heures décimales :** … (0,25 = un quart d’heure)`,
        `**Trois mots sur ce qui a été fait :** …`,
        `**Facturable, non facturable, ou à décider :** …`,
        `**Pour chaque projet, une fois par semaine, heures encore nécessaires :** …`,
      ], after: [
        `**Deux lignes fixes en bas :** « interne » et « je ne sais pas ». **Et en face de chaque projet, un nombre que la feuille ne demande pas :** les heures vendues au client, recopiées du devis.`,
      ] },
      { heading: 'La liste des codes est le vrai travail de conception', body: [
        `Un code, c’est ce que la personne choisit pour dire où va son heure. Une liste de deux cents codes est complète, et personne ne la lit : on prend le premier qui ressemble. **Mieux vaut dix choix justes que deux cents choix exacts.**`,
      ], list: [
        `**Trois niveaux, pas plus :** client, projet, type de travail.`,
        `**Six types de travail au plus,** les mêmes pour tous les projets. Par exemple : plans, corrections, réunions, déplacement, demande non prévue, livraison.`,
        `**Dix choix environ proposés à chaque personne :** ses projets en cours, dans l’ordre où elle s’en est servie.`,
        `**Une recherche pour le reste,** avec un bouton « ajouter à ma liste ».`,
        `**Des noms que l’équipe emploie.** « Palmier, corrections », pas « P-2027-014-C3 ». Le numéro peut suivre en petit.`,
        `**Aucun code « divers ».** Il se remplit tout seul. « Je ne sais pas » est différent : quelqu’un le regarde chaque semaine.`,
      ], after: [
        `**L’essai :** donnez la liste à trois personnes avec dix activités réelles. Si deux d’entre elles rangent la même activité à deux endroits, le nom est à changer, pas les personnes.`,
      ] },
      { heading: 'Qui ouvre un code, et qui le ferme', body: [
        `Une liste vit. Sans règle, elle garde des projets terminés et il manque celui d’hier.`,
      ], preOrdered: [
        `**Un devis accepté ouvre le projet,** avec ses heures vendues par type de travail. Pas d’heures sans devis, sauf un code « avant-vente » pour préparer l’offre.`,
        `**Une seule personne ouvre et ferme,** nommée pour chaque projet, avec quelqu’un pour la remplacer.`,
        `**Fermer se fait en deux temps.** D’abord le projet disparaît des choix proposés ; puis, après la dernière facture, il n’accepte plus rien.`,
        `**Une heure sur un projet fermé n’est pas refusée en silence.** L’écran dit « projet terminé le 12 mars » et propose trois issues : garantie, demande nouvelle, erreur de choix.`,
        `**Ces heures tardives se comptent à part.** Elles disent ce que coûte un projet après sa livraison.`,
      ], after: [
        `**Ne renommez pas un code déjà utilisé pour lui donner un autre sens.** Fermez-le et ouvrez-en un nouveau : les anciens rapports restent lisibles.`,
      ] },
      { heading: 'L’écran : une pression pour changer d’activité', body: [
        `Une application pour noter ses heures est ouverte plusieurs fois par jour, quelques secondes à chaque fois. L’écran entier est dessiné pour ces secondes.`,
      ], list: [
        `**Les cinq derniers projets en grand.** Toucher l’un d’eux arrête l’activité en cours et commence la suivante.`,
        `**Une note de trois mots, facultative.** « Appel, couleur façade » suffit à se souvenir et à expliquer une ligne de facture.`,
        `**L’activité en cours visible partout,** avec l’heure de début.`,
        `**Une saisie après coup, à égalité avec le minuteur.** « Ce matin, deux heures, Olivier » est une bonne ligne. Certaines personnes n’aiment pas les minuteurs, et leurs heures valent autant.`,
        `**La correction permise, avec une trace :** l’ancienne valeur, la nouvelle, l’heure du changement. La personne corrige sans demander, tant que le mois est ouvert.`,
        `**Un rappel le soir, un seul :** « il manque deux heures aujourd’hui, voici ce que dit votre calendrier ». On peut le couper.`,
      ], after: [
        `**Faut-il noter chaque minute ? Non.** Faites la liste des petites choses que vous voulez voir : l’appel d’un client, la correction, la demande imprévue. Le café n’y est pas.`,
      ] },
      { heading: 'Le calendrier propose, la personne confirme', body: [
        `Une partie de la semaine est déjà écrite quelque part : les réunions. Un rendez-vous dans Google Calendar a un début et une fin, et un type qui distingue par exemple un moment de concentration ou une absence du bureau ([la page](${L.gcal})). Un événement Microsoft 365 a aussi un début, une fin et leur fuseau horaire, et indique s’il a été annulé ([la page](${L.graph})).`,
      ], preOrdered: [
        `**La personne donne son accord** pour que l’outil lise son calendrier, et peut le retirer. L’écran dit ce qui est lu.`,
        `**L’outil propose une ligne :** « Réunion Figuier, 10 h à 11 h 30 ». Il cherche le projet dans le titre et les invités.`,
        `**La personne confirme, change ou refuse.** Une réunion prévue n’est pas une réunion tenue : elle a pu finir plus tôt, ou ne jamais commencer.`,
        `**Un rendez-vous marqué privé n’est pas lu,** pas même son titre.`,
        `**Rien n’est inscrit sans confirmation.** Une heure devinée par un logiciel est aussi fragile qu’une heure devinée le jeudi soir.`,
      ], after: [
        `La même idée sert avec d’autres traces du travail : la tâche ouverte dans votre outil de projet, le ticket traité, la ligne d’hier. **Proposer est utile ; remplir à la place de la personne ne l’est pas.**`,
      ] },
      { heading: 'Arrondir : une décision à écrire, pas un réglage', body: [
        `Voici vingt activités construites, de 3 à 96 minutes. Leur durée réelle est connue : 600 minutes, dix heures. Coupez-les à la minute, au quart d’heure ou à l’heure, selon deux règles : au plus proche, où la moitié d’un pas monte, et toujours vers le haut.`,
        `**Choisissez un pas, et comparez les deux règles.**`,
      ], visual: 'arrondi', after: [
        `**Au quart d’heure, au plus proche, le total est parfait : 600 minutes. Et quatre activités ont disparu.** Les écarts se compensent dans le total, pas chez le client dont l’appel vaut zéro. C’est la feuille du jeudi, version calculatrice.`,
        `**Toujours vers le haut,** rien ne disparaît et le total gonfle : 735 minutes au quart d’heure, 930 à la demi-heure, 1380 à l’heure. À l’heure pleine, dix heures de travail en deviennent vingt-trois.`,
        `**Arrondir vers le haut fait payer au client un temps qui n’a pas existé.** Si vous facturez par tranche entamée, la règle est écrite dans le contrat, relu par votre juriste, et le client la connaît avant le premier appel. Sinon, n’arrondissez pas vers le haut.`,
        `**Ce que nous conseillons :** garder la durée réelle, à la minute, dans l’outil ; n’arrondir qu’à l’affichage ou sur la facture, une seule fois, sur le total d’un projet et non sur chaque ligne.`,
      ] },
      { heading: 'À quel pourcentage faut-il prévenir ?', body: [
        `Une heure notée ne sert à rien tant qu’elle n’est pas posée à côté du devis. Voici six projets construits, avec leurs heures vendues et leurs heures utilisées semaine après semaine. Quatre vont dépasser, deux non. Un signal « à temps » arrive au moins deux semaines avant le dépassement.`,
        `**Déplacez l’anneau : aucun réglage ne donne six bonnes réponses.**`,
      ], visual: 'signal', after: [
        `**À 80 % :** 2 projets prévenus à temps, 1 alerte pour rien, 2 projets découverts trop tard. Palmier, celui de la scène, est prévenu à la huitième semaine, à 99 heures, et dépasse à la dixième. Voilà la réponse que la réunion n’avait pas.`,
        `**À 50 % :** les 4 à temps, et 2 alertes pour rien. À force d’alertes pour rien, on ne les lit plus. **À 100 % :** aucune alerte pour rien, et 4 projets découverts trop tard : le signal arrive avec le problème.`,
        `**Le pourcentage regarde la dépense, pas le travail.** Un projet à 90 % des heures peut être presque fini. Un autre, à 60 %, peut avoir l’essentiel devant lui.`,
      ] },
      { heading: 'Utilisé, plus reste à faire, plus grand que vendu', body: [
        `Le deuxième signal tient en une addition. Chaque semaine, la personne qui mène le projet répond à une question : « Combien d’heures faut-il encore ? » L’outil ajoute les heures utilisées et compare aux heures vendues.`,
      ], preOrdered: [
        `**Palmier, quatrième semaine :** 43 heures utilisées, 80 encore nécessaires. 43 + 80 = 123, et le devis en compte 120. Le signal s’allume six semaines avant le dépassement, quand l’anneau posé à 80 % ne dit encore rien.`,
        `**Olivier, deuxième semaine :** 22 + 22 = 44, pour 40 vendues. Le signal arrive deux semaines avant ; l’anneau à 80 % en laissait une.`,
        `**Noyer, chaque semaine :** le total reste sous 150. Aucune alerte.`,
      ], after: [
        `**Sur nos six projets, ce signal en prévient 4 à temps, 0 pour rien, 0 trop tard.** Nous avons écrit les estimations de l’exemple ; les vôtres peuvent se tromper. Gardez donc les deux signaux, et regardez comment l’estimation change d’une semaine à l’autre.`,
        `**Le reste à faire se demande, il ne se calcule pas.** Une soustraction, 120 moins 43, donnerait 77 heures et annoncerait toujours que tout va bien. La question du plan de charge, qui vient ensuite, est traitée dans [gérer plusieurs projets en même temps](${L.projets}).`,
        `**Que faire quand le signal s’allume ?** Trois choix, à prendre avec le client tant qu’il reste des heures : réduire ce qui était prévu, signer un complément, ou accepter le dépassement en le sachant.`,
      ] },
      { heading: 'Donner un nom aux heures que l’on ne facture pas', body: [
        `Une heure sans nom va au client le plus proche. Son projet paraît alors plus lourd qu’il ne l’est, et le devis suivant part d’un mauvais nombre.`,
      ], list: [
        `**Correction :** refaire ce qui ne convenait pas. Notez si elle vient du client ou de vous.`,
        `**Demande non prévue :** ce que le client a demandé en plus, avec la date et la personne qui a dit oui.`,
        `**Déplacement :** le trajet, séparé du travail sur place.`,
        `**Réunion interne :** l’équipe se parle, aucun client ne l’a demandé.`,
        `**Avant-vente :** les heures passées sur un devis, gagné ou perdu.`,
        `**Formation et outils :** apprendre, installer, ranger.`,
      ], after: [
        `**Ces heures ne sont pas une faute.** Une équipe sans réunion et sans formation travaille mal. Leur donner un nom permet de décider lesquelles garder, et combien en prévoir dans le devis suivant.`,
      ] },
      { heading: 'Le minuteur oublié : trois règles, cinq histoires', body: [
        `Voici cinq minuteurs construits. Un déjeuner d’une heure. Une nuit entière. Une personne qui travaille jusqu’à 20 heures et arrête elle-même. Une deuxième nuit. Un changement de projet remarqué cinq heures plus tard. Le travail réel fait 12 h 30.`,
        `**Choisissez la règle, et suivez la troisième bougie, celle du soir.**`,
      ], visual: 'minuteur', after: [
        `**Tout garder :** 37 heures en trop. Deux nuits en donnent 31 à elles seules.`,
        `**Arrêter à 18 heures :** il reste 8 h 30 en trop, parce que le déjeuner et le changement de projet se passent en journée. Et la personne qui travaillait le soir perd 2 heures vraies. Une règle aveugle se trompe dans les deux sens.`,
        `**Demander au retour :** « Le minuteur tourne depuis 14 heures. Étiez-vous encore sur ce projet ? » Cinq questions, aucune heure perdue, et 30 minutes en trop, parce que dans l’exemple une personne se souvient de 17 heures au lieu de 16 h 30.`,
        `**La question s’affiche quand la personne rouvre l’application,** si l’activité dure depuis plus de deux heures. L’outil n’observe ni le clavier ni la souris. Il propose « oui, toujours », « non, j’ai arrêté à… » et « je ne sais plus ». En attendant la réponse, l’heure est marquée « à confirmer » et n’entre dans aucun rapport.`,
      ] },
      { heading: 'Une horloge qui reste juste', body: [
        `Un minuteur qui ajoute une seconde à chaque seconde finit par se tromper. La bonne méthode tient en une phrase : **on enregistre l’heure du début, et on calcule la durée au moment de l’afficher.** Voici pourquoi, en trois exemples vérifiés.`,
      ], list: [
        `**Dans un navigateur,** les minuteries d’un onglet inactif sont ralenties. Sur Firefox pour Android, le délai minimal est de 15 minutes, et l’onglet peut être déchargé ([la page de MDN](${L.onglet})). Un compteur qui dépend de ces minuteries prend du retard ; une heure de début enregistrée ne bouge pas.`,
        `**Sur Android,** l’horloge du téléphone peut être changée par la personne ou par le réseau, et la documentation prévient qu’elle « may jump backwards or forwards unpredictably » : elle peut sauter en avant ou en arrière. Une autre horloge, qui avance toujours, y compris en veille, est recommandée pour mesurer un intervalle ([la page](${L.horloge})). Elle repart quand le téléphone redémarre : il faut donc garder aussi la date et l’heure.`,
        `**Sur iPhone,** une activité affichée en direct sur l’écran verrouillé peut rester active huit heures au plus. Le système y met fin ensuite, et elle peut rester visible jusqu’à quatre heures de plus ([la page](${L.activite})). L’affichage peut donc disparaître pendant que l’activité continue.`,
      ], after: [
        `**À demander au développeur :** « Fermez l’application, éteignez le téléphone, revenez dans une heure. Quelle durée s’affiche ? » La réponse attendue est une heure.`,
      ] },
      { heading: 'Sans réseau, et sur deux appareils', body: [
        `Chez un client, sur un chantier ou dans un sous-sol, le réseau manque. Noter une heure n’a pas besoin d’internet ; l’envoyer, oui.`,
      ], list: [
        `**Chaque ligne s’enregistre d’abord sur l’appareil,** puis part quand le réseau revient. Un petit signe dit « envoyé » ou « en attente ».`,
        `**La même ligne envoyée deux fois compte une fois.** Chacune porte un numéro unique, créé sur l’appareil.`,
        `**Un seul minuteur par personne.** Si elle commence sur l’ordinateur alors que le téléphone tourne encore, l’outil montre les deux débuts et demande lequel garder.`,
        `**Deux lignes qui se recouvrent sont signalées,** pas effacées. Un appel pendant un trajet existe.`,
        `**Un téléphone perdu ne fait perdre que ce qui n’était pas envoyé.** L’écran d’un autre appareil montre la dernière ligne reçue.`,
      ], after: [
        `Le détail de la file d’attente et des conflits est dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Après minuit, et entre Alger et la France', body: [
        `Une heure appartient à un jour, et un jour dépend d’un lieu. Deux cas suffisent à le montrer.`,
      ], preOrdered: [
        `**Un travail de 22 h à 1 h.** Une seule activité, trois heures, deux dates. Gardez une ligne avec son vrai début et sa vraie fin ; le rapport la découpe à minuit, deux heures d’un côté, une de l’autre, si votre entreprise compte par jour.`,
        `**Une personne en France, l’équipe à Alger.** En hiver, les deux pays ont la même heure ; en été, la France avance d’une heure. La réunion de 14 h à Alger est à 15 h pour cette personne.`,
        `**L’outil garde l’instant exact et le nom du fuseau.** Dans la base publique des fuseaux horaires, nommée tz, celui de l’Algérie s’appelle Africa/Algiers ; sa dernière ligne donne une heure d’avance sur l’heure universelle depuis 1981 ([le fichier](${L.tz})).`,
        `**Chacun voit l’heure de l’endroit où il se trouve,** et le rapport dit dans quelle heure il est écrit.`,
      ], after: [
        `**N’enregistrez jamais « 14 h » tout seul.** Sans fuseau, cette heure change de sens dès que l’équipe se partage entre deux pays.`,
        `Le soir ou la nuit, une question peut toucher au contrat de travail. L’outil compte ; pour la règle, voyez cela avec votre juriste.`,
      ] },
      { heading: 'Qui voit quoi', body: [
        `Décidez ces droits avant l’écran d’accueil. Ils font la confiance, et ils sont pénibles à corriger après.`,
      ], list: [
        `**La personne voit tout ce qui la concerne :** ses lignes, ses corrections, ce que les autres voient d’elle.`,
        `**Qui mène un projet voit le projet :** heures vendues, utilisées, encore nécessaires, par type de travail. Les noms apparaissent si le travail l’exige, pour répartir la suite.`,
        `**La direction voit des totaux :** par client, par projet, par type de travail. Pas la journée de quelqu’un.`,
        `**La comptabilité voit les heures approuvées,** prêtes pour la facture.`,
        `**Le client voit ce que vous avez décidé de lui montrer,** ligne par ligne, avant l’envoi.`,
      ], after: [
        `**Pas de classement des personnes.** Une liste de noms triée par heures pousse chacun à remplir la feuille, pas à dire vrai. La personne qui note le plus d’heures « je ne sais pas » est peut-être la plus honnête du bureau.`,
        `Une consultation inhabituelle laisse une trace, visible par la personne concernée.`,
      ] },
      { heading: 'Ce que l’outil ne regarde pas, et comment l’annoncer', body: [
        `**Notre position est nette : un suivi du temps n’est pas un outil de surveillance.** Une photo de l’écran, un compteur de touches ou une position permanente ne disent pas si un projet va dépasser. Ils disent à l’équipe que l’on ne la croit pas, et les feuilles deviennent prudentes au lieu d’être vraies.`,
      ], preOrdered: [
        `**À quoi cela sert :** « à prévenir avant qu’un projet dépasse, et à écrire de meilleurs devis ».`,
        `**À quoi cela ne servira jamais :** « à vous comparer, à vous noter, à vérifier que vous êtes devant l’écran ». Écrivez cette phrase et tenez-la.`,
        `**Ce qui est enregistré,** montré sur un écran réel, champ par champ, avec qui le voit et combien de temps c’est gardé.`,
        `**Ce qui se passe en cas d’erreur ou d’oubli :** une question, puis une correction. Rien d’autre.`,
        `**Ce que l’équipe y gagne :** la preuve qu’un délai était trop court, une réponse à « pourquoi ce projet traîne-t-il ? », et la fin de la feuille du jeudi soir.`,
      ], after: [
        `**Annoncez-le avant l’installation, répondez aux questions, puis commencez par la direction.** Ce que vous avez le droit d’enregistrer sur une personne, et combien de temps, se vérifie avec votre juriste.`,
      ] },
      { heading: 'Que faut-il enregistrer pour décider ?', body: [
        `Prenez les questions d’abord, les champs ensuite. Voici huit questions de gestion et six informations possibles. Une lampe s’allume quand la question a tout ce qu’il lui faut.`,
        `**Cochez une information, et regardez ce qu’elle éclaire.**`,
      ], visual: 'informations', after: [
        `**Avec début, fin et client :** 2 questions sur 8. Vous savez quelles heures proposer à la facture, et sur combien de projets chacun se partage.`,
        `**Avec le type de travail en plus :** 6 sur 8. Qui demande le plus de corrections, quoi mettre dans le prochain devis, où vont les heures non facturées, à quelle heure arrivent les urgences.`,
        `**Avec le reste à faire en plus :** les 8. On sait quel projet va dépasser, et si l’on peut accepter un travail en mars.`,
        `**La photo de l’écran et la position n’allument aucune lampe.** Pour une personne qui se déplace, l’heure d’arrivée chez le client peut lui être utile à elle, notée par elle, une fois : c’est le sujet des [interventions sur le terrain](${L.terrain}).`,
      ] },
      { heading: 'Approuver, fermer le mois, corriger ensuite', body: [
        `L’approbation sert à attraper une erreur avant la facture. Elle ne sert pas à juger une journée.`,
      ], preOrdered: [
        `**La personne confirme sa semaine,** en une minute, le jeudi ou le dimanche.`,
        `**Qui mène le projet approuve les heures de son projet,** pas la semaine entière de la personne. Il regarde les lignes étranges, les « je ne sais pas », les demandes non prévues.`,
        `**Le mois se ferme à une date connue.** Après, les lignes ne changent plus en silence.`,
        `**Une correction reste possible, et laisse les deux valeurs :** 3 heures le 14, corrigées en 2 heures le 5 du mois suivant, par qui, et pourquoi.`,
        `**Une correction qui touche une facture déjà envoyée prévient la comptabilité.** L’outil ne modifie pas la facture.`,
      ], after: [
        `**Une ligne jamais corrigée n’est pas plus fiable qu’une autre.** Un mois sans la moindre correction mérite une question : la relecture a-t-elle eu lieu ?`,
      ] },
      { heading: 'Des heures à la facture, sans retaper', body: [
        `C’est ici qu’un outil à vous peut se justifier : l’heure notée le lundi devient une ligne proposée, et personne ne la recopie.`,
      ], preOrdered: [
        `**L’outil rassemble les heures approuvées** d’un client, par projet et par type de travail.`,
        `**Il propose des lignes,** avec un texte tiré des notes : « Corrections des plans, 3,5 h ».`,
        `**Une personne décide.** Elle garde, regroupe, offre ou reporte une ligne, et le motif est gardé.`,
        `**La ligne part vers le logiciel de facturation,** qui reste la référence pour le numéro, le montant et tout ce qui touche aux règles comptables.`,
        `**L’heure facturée est marquée,** avec le numéro de la facture. Elle ne peut pas être proposée deux fois.`,
      ], after: [
        `Avant de choisir, vérifiez comment votre logiciel reçoit des lignes : un lien direct, un fichier à importer, ou rien. Notre liste des [logiciels de facturation en Algérie](${L.factures}) donne ce que chacun publie, et [relier un logiciel existant](${L.liens}) décrit les trois cas.`,
        `Pour les honoraires par phase, voyez [le bureau d’architecture](${L.archi}) ; pour les dossiers et les audiences, [le cabinet d’avocat](${L.avocat}). Un doute sur ce qui peut figurer sur une facture ? Votre comptable.`,
      ] },
      { heading: 'Ce que cinq projets finis disent au prochain devis', body: [
        `Prenez vos cinq derniers projets terminés et additionnez les heures par type de travail : vendues d’un côté, utilisées de l’autre. Voici un exemple construit.`,
      ], list: [
        `**Plans :** 210 heures vendues, 205 utilisées. Votre estimation est bonne.`,
        `**Corrections :** 40 vendues, 96 utilisées. L’écart est là.`,
        `**Réunions :** 30 vendues, 52 utilisées.`,
        `**Déplacement :** 20 vendues, 27 utilisées.`,
        `**Total :** 300 vendues, 380 utilisées.`,
      ], after: [
        `Sans les types de travail, vous ajouteriez environ un quart à toutes les lignes, et vos devis monteraient aussi pour les plans, où tout va bien. **Avec eux, vous voyez que 56 heures sur 80 viennent des corrections.** Le prochain devis peut dire combien de corrections sont comprises et ce qui se passe après.`,
        `Cinq projets ne font pas une règle. Ils disent quelle ligne du devis relire en premier, et avec qui.`,
      ] },
      { heading: 'Le client qui demande beaucoup de corrections', body: [
        `Un nombre d’heures ne dit pas pourquoi. Avant de conclure, posez trois questions, dans cet ordre.`,
      ], preOrdered: [
        `**La demande de départ était-elle écrite ?** Des corrections peuvent venir d’un cahier incomplet, et cela se règle au début du projet suivant.`,
        `**Combien de personnes chez le client donnent un avis ?** Deux avis contraires font deux corrections. Demandez un seul interlocuteur.`,
        `**Quelles corrections viennent de vous ?** Comptez-les à part, avec le même soin.`,
      ], after: [
        `**Montrez ensuite les heures au client, tôt et calmement :** « Le devis prévoyait 8 heures de corrections, nous en sommes à 7. Que voulez-vous garder pour la suite ? » La conversation est différente quand il reste une heure et quand il en manque vingt.`,
        `Et regardez le travail sans nom : si « demande non prévue » grossit chaque mois chez le même client, ce n’est plus imprévu. C’est une ligne à mettre au devis.`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne décide pas', body: [
        `Un logiciel de gestion du temps peut recevoir une IA sur trois tâches étroites. Chacune propose, aucune ne valide.`,
      ], list: [
        `**Proposer un code** à partir du titre d’une réunion ou d’une note : « Point façade » ressemble à Palmier. Mesurez sur vos propres titres combien de propositions sont acceptées telles quelles.`,
        `**Résumer trente notes** en une phrase pour la facture, avec les notes d’origine à côté.`,
        `**Montrer une ligne étrange :** onze heures d’affilée, un projet fermé, un client jamais vu chez cette personne. Une comparaison avec des règles écrites le fait aussi, sans IA ; commencez par là.`,
      ], after: [
        `**Où elle ne doit pas décider :** remplir une heure sans le dire, juger ou classer une personne, déduire une humeur ou un « niveau d’activité », approuver une feuille. Écrivez ces interdits dans le projet.`,
        `Les notes d’une feuille de temps contiennent des noms de clients. Si elles ne doivent pas sortir, une IA privée peut tourner sur vos serveurs ou en Europe : voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Faire que l’équipe s’en serve', body: [
        `Un outil de suivi du temps vit des quelques secondes que chacun lui donne. Cinq gestes de direction comptent plus que les écrans.`,
      ], preOrdered: [
        `**La direction note ses heures aussi,** et les montre.`,
        `**Une question utile chaque semaine :** « Olivier a passé la limite, que fait-on ? » L’équipe voit que ses lignes servent.`,
        `**Aucun reproche sur « je ne sais pas ».** Demandez plutôt quel code manquait.`,
        `**Un seul endroit.** Si le tableau, le papier et l’application restent tous ouverts, on tape trois fois et l’on obtient trois versions.`,
        `**Une personne qui répond** aux questions la première semaine, et qui change un nom de code le jour même.`,
      ], after: [
        `**Le signe que cela prend :** quelqu’un cite un nombre de l’outil pour défendre un délai.`,
      ] },
      { heading: 'La première version : une équipe, un écran, dix codes, un rapport', body: [
        `Voici ce qui entre, et ce qui attend.`,
      ], preOrdered: [
        `**Une seule équipe,** volontaire, avec ses projets en cours.`,
        `**Un seul écran de saisie,** sur téléphone et sur ordinateur, avec minuteur et saisie après coup.`,
        `**Dix codes environ par personne,** et « je ne sais pas ».`,
        `**Un seul rapport :** par projet, vendu, utilisé, reste à faire, et le signal.`,
        `**La question au retour** pour un minuteur oublié.`,
        `**L’enregistrement sans réseau.**`,
        `**L’export** de toutes les lignes dans un fichier lisible sans l’outil.`,
      ], after: [
        `**Ce qui attend :** le calendrier, le lien avec la facturation, l’IA, les autres équipes. Si la double saisie vers la facture est votre principal souci, ce lien passe devant et le calendrier attend.`,
        `Vous créez un produit à vendre ? Choisissez un métier précis, des studios de traduction par exemple, et trois entreprises qui l’essaient. Le reste du parcours est dans notre liste sur [le développement de SaaS en Algérie](${L.saas}).`,
      ] },
      { heading: 'Huit erreurs à repérer avant de signer', body: [
        `Passez la maquette ou le devis devant cette liste.`,
      ], list: [
        `**Un total obligatoire de huit heures,** et l’écran refuse de se fermer sans lui.`,
        `**Deux cents codes dans une liste déroulante.**`,
        `**Aucune place pour le doute.**`,
        `**Les heures vendues absentes :** on saisit, et rien ne compare.`,
        `**Un signal qui part à 100 %.**`,
        `**Un arrondi appliqué sans être écrit nulle part.**`,
        `**Une photo de l’écran « en option ».** Une option existe pour être cochée un jour.`,
        `**Aucun export,** ou un export en PDF.`,
      ], after: [
        `**L’épreuve de la nuit :** pendant la démonstration, demandez que l’on laisse un minuteur ouvert, et revenez le lendemain. Regardez ce que l’écran dit, et à qui.`,
      ] },
      { heading: 'Le premier mois : quatre choses à compter', body: [
        `Chacune mène à une action.`,
      ], preOrdered: [
        `**La part des lignes notées le jour même.** Si elle baisse, le rappel arrive au mauvais moment, ou l’écran demande trop.`,
        `**Les heures en « je ne sais pas ».** Zéro la première semaine mérite une question. Une baisse lente est bon signe.`,
        `**Les projets prévenus à temps,** et les alertes pour rien. Réglez le signal avec ces deux nombres, pas avec une intuition.`,
        `**Les minutes passées à remplir,** dites par les personnes elles-mêmes. Si remplir pèse, enlevez un champ.`,
      ], after: [
        `**Demandez aussi à trois personnes :** « Quelle ligne avez-vous devinée ce mois-ci, et pourquoi ? » Remerciez-les. Leur réponse est votre prochaine amélioration.`,
      ] },
      { heading: 'Douze phrases à mettre dans votre cahier des charges', body: [
        `« Un suivi du temps intuitif » ne se vérifie pas. Ces douze phrases se vérifient, une par une.`,
      ], preOrdered: [
        `**Changer d’activité demande une seule pression depuis l’écran d’accueil.**`,
        `**L’écran propose dix choix au plus, et une recherche pour le reste.**`,
        `**« Je ne sais pas » est toujours disponible, et une journée peut être enregistrée quel que soit son total.**`,
        `**Après une heure téléphone éteint, la durée affichée est exacte à la minute.**`,
        `**Un minuteur ouvert depuis plus de deux heures pose une question à la prochaine ouverture, et l’heure reste « à confirmer » jusqu’à la réponse.**`,
        `**Une ligne saisie sans réseau est envoyée au retour du réseau, une seule fois.**`,
        `**La durée réelle est gardée à la minute ; tout arrondi est affiché à côté, avec sa règle.**`,
        `**Chaque projet montre les heures vendues, utilisées et encore nécessaires sur le même écran.**`,
        `**Le signal part quand utilisé plus reste à faire dépasse le vendu, ou au pourcentage choisi.**`,
        `**Une correction garde l’ancienne valeur, la nouvelle, la date et la personne.**`,
        `**L’outil n’enregistre ni image de l’écran, ni frappe au clavier, ni position en continu.**`,
        `**Toutes les lignes s’exportent dans un fichier lisible sans l’outil.**`,
      ], after: [
        `Pour le reste du document, voyez [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'L’accepter avec une feuille d’essai', body: [
        `Le jour de la livraison, ne regardez pas une démonstration. Rejouez votre semaine.`,
      ], preOrdered: [
        `**Prenez les huit lignes de l’exemple** ou, mieux, une vraie semaine de votre équipe, avec ses totaux calculés à la main.`,
        `**Saisissez-les vous-même,** sur votre téléphone. Le total doit donner 37,5 pour l’exemple.`,
        `**Ajoutez les cas pénibles :** un travail de 22 h à 1 h, deux clients dans un appel, un projet fermé, un minuteur oublié.`,
        `**Coupez le réseau, saisissez trois lignes, remettez-le.** Trois lignes doivent arriver, pas six.`,
        `**Exportez, et ouvrez le fichier** sur un autre ordinateur.`,
      ], after: [
        `Notez chaque écart avec une photo et une phrase. Un modèle complet est dans [le cahier de recette rempli](${L.recette}).`,
      ] },
      { heading: 'Douze situations, et ce que l’écran doit faire', body: [
        `Chaque ligne donne la situation, ce que fait la personne, puis ce que montre le logiciel.`,
      ], preOrdered: [
        `**Hier a été oublié.** Elle ouvre l’application le matin. Le logiciel propose la journée d’hier avec ses réunions, et accepte « je ne sais pas » pour le reste.`,
        `**Deux clients dans un même appel.** Elle partage la ligne en deux. Le logiciel vérifie que les deux parts font la durée de l’appel, pas le double.`,
        `**Un trajet pour deux projets.** Elle choisit « déplacement » et les deux projets. Le logiciel partage selon la règle écrite de l’entreprise, et l’affiche.`,
        `**Un projet fermé.** Elle le cherche. Le logiciel montre la date de fermeture et demande : garantie, demande nouvelle ou erreur.`,
        `**Un travail après minuit.** Elle ne fait rien de spécial. Le logiciel garde une ligne et la partage entre les deux dates dans le rapport.`,
        `**Pas de réseau.** Elle continue. Le logiciel affiche « en attente » et le nombre de lignes à envoyer.`,
        `**Téléphone perdu.** Elle se connecte ailleurs. Le logiciel montre la dernière ligne reçue et déconnecte l’ancien appareil.`,
        `**Mauvais client découvert après la facture.** Elle corrige avec un motif. Le logiciel garde les deux valeurs, prévient la comptabilité et laisse la facture intacte.`,
        `**Un projet partagé par deux entreprises.** Elle note ses heures comme d’habitude. Le logiciel n’en montre à l’autre entreprise que le total convenu.`,
        `**Un jour de congé.** Elle ne remplit rien. Le logiciel lit l’absence là où elle est déjà enregistrée, et n’envoie pas de rappel.`,
        `**Une réunion annulée mais encore au calendrier.** Elle refuse la proposition. Le logiciel l’efface, et ne propose rien si le calendrier indique l’annulation.`,
        `**Quelqu’un quitte l’entreprise.** Une autre personne termine la feuille du mois avec elle. Le logiciel ferme l’accès et garde les heures dans les projets.`,
      ], after: [
        `**Ajoutez vos propres cas.** Une situation sans réponse écrite sera tranchée par le développeur, un soir de livraison.`,
      ] },
      { heading: 'Sept mots pour parler avec l’équipe technique', body: [
        `Une phrase par mot.`,
      ], list: [
        `**Minuteur, ou timer.** Ce que la personne démarre et arrête ; il ne garde qu’une heure de début.`,
        `**Ligne de temps, ou time entry.** Une activité enregistrée : qui, quoi, de quand à quand.`,
        `**Durée ISO 8601.** Une façon commune d’écrire une durée ; PT2H30M veut dire deux heures et trente minutes.`,
        `**Horloge monotone, ou monotonic clock.** Une horloge qui avance toujours, même si l’on change l’heure du téléphone.`,
        `**Fuseau horaire, ou time zone.** Le nom qui relie un instant à l’heure d’un lieu, comme Africa/Algiers.`,
        `**Envoi idempotent.** Le même envoi répété deux fois a l’effet d’un seul.`,
        `**Journal d’audit, ou audit log.** La liste des changements, que personne ne peut effacer depuis l’écran.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer un logiciel de suivi du temps en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience du suivi du temps.** Voici où regarder.`,
      ], list: [
        `**Pour un outil relié à vos devis et à vos factures :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Pour l’application sur le téléphone :** les [entreprises de développement d’applications](${L.topapp}).`,
        `**Pour un produit à vendre par abonnement :** le [développement de SaaS](${L.saas}).`,
      ], after: [
        `Puis posez six questions à toutes, la nôtre comprise. **Demandez un écran, pas une réponse.**`,
      ], ordered: [
        `**« Que se passe-t-il quand un minuteur reste ouvert toute la nuit ? »**`,
        `**« Montrez-moi où une personne peut répondre “je ne sais pas”. »**`,
        `**« Quel projet va dépasser ? Comment l’écran le sait-il ? »**`,
        `**« Quelle est la règle d’arrondi, et où est-elle affichée ? »**`,
        `**« Que voit la direction de la journée d’une personne ? »**`,
        `**« Coupez le réseau et saisissez une heure. Combien de lignes arrivent ensuite ? »**`,
      ] },
      { heading: 'Symloop, et votre dernière feuille de temps', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez-y votre semaine, avec vos codes.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à vérifier sur place.`,
      ], after: [
        `Venez avec un devis en heures, la feuille de temps du même projet et le nom du logiciel qui fait vos factures. Voyez [le développement de logiciels](${L.soft}) et [nos applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur le logiciel de suivi du temps', faq: [
        { q: 'Comment suivre le temps passé par projet ?', a: `Une liste courte de projets par personne, une saisie le jour même, et les heures vendues à côté des heures utilisées. Ajoutez une question par semaine : combien d’heures faut-il encore ? C’est elle qui prévient avant le dépassement.` },
        { q: 'Excel suffit-il pour une feuille de temps ?', a: `Oui, pour une très petite équipe et quelques clients, avec un seul fichier partagé, une liste déroulante et le bon format d’heures. Il devient fragile quand chacun a son fichier, ou quand il faut retaper les heures pour facturer.` },
        { q: 'Quelle différence avec une pointeuse ?', a: `Une pointeuse dit qui est présent et à quelle heure. Une feuille de temps dit pour quel client et quel travail. Une personne présente huit heures peut avoir servi quatre clients : la pointeuse ne peut pas le savoir. Gardez les deux sujets séparés.` },
        { q: 'Faut-il noter chaque minute ?', a: `Non. Notez les changements de client et de type de travail, y compris les petits appels et les corrections demandées par message. Pour le reste, une approximation annoncée vaut mieux qu’une précision inventée.` },
        { q: 'L’application marche-t-elle sur téléphone ?', a: `Oui, si elle est conçue pour lui : les derniers projets en grand, une pression pour changer, et une durée calculée depuis l’heure de début. Essayez-la téléphone éteint puis rallumé, avant de l’accepter.` },
        { q: 'Et sans internet ?', a: `Une heure peut se noter sans réseau et partir plus tard. Vérifiez que l’écran montre ce qui est en attente, et qu’une ligne envoyée deux fois ne compte qu’une fois.` },
        { q: 'Peut-il lire mon calendrier ?', a: `Oui, avec votre accord : Google Calendar et Microsoft 365 donnent accès au début et à la fin d’un rendez-vous par leurs interfaces officielles. Il propose une ligne, vous la confirmez. Un rendez-vous prévu n’est pas une heure travaillée.` },
        { q: 'Peut-il préparer les factures ?', a: `Il peut proposer des lignes à partir des heures approuvées. Une personne décide, et votre logiciel de facturation reste la référence. Demandez que chaque heure facturée soit marquée, pour ne jamais la proposer deux fois.` },
        { q: 'Faut-il surveiller l’équipe avec cet outil ?', a: `Non. Une photo de l’écran ou une position permanente ne répondent à aucune des huit questions de gestion de cette page, et elles abîment la confiance dont la feuille dépend. Montrez ce qui est enregistré, et à qui.` },
        { q: 'Comment faire pour que l’équipe le remplisse ?', a: `Demandez moins, plus tôt : dix choix, une pression, une proposition déjà faite. Dites à quoi cela sert, acceptez « je ne sais pas », et servez-vous des nombres devant l’équipe. La direction remplit aussi.` },
        { q: 'Peut-on le relier à notre ERP ?', a: `Oui, si l’ERP permet un lien ou l’import d’un fichier ; demandez-le à son éditeur. Décidez d’abord où vit la liste des clients et des projets : un seul endroit, et l’autre la lit.` },
        { q: 'Par où commencer ?', a: `Par une semaine et deux personnes, sur papier, pour mesurer votre écart. Puis écrivez dix codes, ajoutez « je ne sais pas » et posez les heures vendues à côté. Vous saurez alors s’il faut acheter, construire ou ne rien changer.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un total toujours juste ne prouve rien. Il montre seulement que la feuille demandait huit heures.' },
      { after: 9, text: 'Mieux vaut dix choix justes que deux cents choix exacts.' },
      { after: 15, text: 'Le reste à faire se demande, il ne se calcule pas.' },
    ],
    cta: { eyebrow: 'Votre dernière feuille', title: 'Quel projet a dépassé sans que personne ne le voie ?', body: 'Envoyez-nous un devis en heures, la feuille de temps du même projet et le nom de votre logiciel de facturation. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.projets, kind: 'Projets', name: 'Gérer plusieurs projets en même temps : charge et dates' },
      { href: L.taches, kind: 'Tâches', name: 'Application de gestion des tâches : qui fait quoi, pour quand' },
      { href: L.pointeuse, kind: 'Présence', name: 'Pointeuse et relevé des heures de présence' },
      { href: L.excel, kind: 'Excel', name: 'Transformer un fichier Excel en application' },
      { href: L.factures, kind: 'Liste vérifiée', name: 'Logiciels de facturation en Algérie' },
      { href: L.liens, kind: 'Liens', name: 'Relier un logiciel existant : comptabilité, ERP, caisse' },
    ] },
  },
  en: {
    kind: 'Engineering offices, agencies, IT services, consulting, studios, maintenance, founders · Algeria · 2027',
    title: 'Time tracking software in Algeria (2027): eight hours on the timesheet, but for which client?',
    dek: 'Six people write eight hours a day, the total is always right, and a project sold for 120 hours has taken 171 without anyone knowing when. Here is how to build time tracking that warns you before the project ends, without watching the team.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Time tracking software', 'Time tracking app', 'Timesheet software', 'Time management software', 'Excel timesheet', 'Timesheet template', 'App to log your hours', 'Hours per client and per project'],
    intro: [
      `**Time tracking software is useful when it tells you, before the end of a project, which client the hours are going to.** It is worth building your own when those hours must meet your quotes, your calendar and your invoices without being typed again.`,
      `This page is for anyone who runs a company that sells hours, or that quotes its work in hours: an engineering office, a communication agency, an IT service company, a consulting firm, a design or translation studio, a technical team, a maintenance contractor. It is also for anyone who wants to create a time tracking product. No knowledge of code is needed.`,
      `**If you are looking for a free timer to organise your studies, or for a way to work out overtime pay, that is another need.** Ready-made timers exist, and pay is a matter for your accountant. Here we count hours per client, nothing else.`,
      `**Everything here is constructed for the example:** the office, the week, the twelve activities, the twenty durations, the six projects, the five timers. These numbers show a mechanism and measure nobody. We looked for a study on badly recorded time that we could read at its source; we did not find one, so we cite none. The official pages cited were read on 29 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'Thursday, half past four: the timesheet adds up', body: [
        `The scene is constructed for the example. A design office of six people is finishing its week. The timesheet asks for eight hours a day.`,
      ], preOrdered: [
        `**Thursday, late afternoon.** Everyone fills in their five days in one go: five times eight, 40 hours per person, 240 hours for the office. The total is exact. The split comes from memory.`,
        `**Three months later.** The Palm project, sold for 120 hours, has taken 171. The gap is 51 hours, and it is discovered when the invoice is being prepared.`,
        `**The meeting.** Three questions: when did the project go over? On which work? Who could have seen it? Nobody can answer, and nobody lied.`,
      ], after: [
        `Everyone filled in their timesheet in good faith. The ten-minute phone call and the change requested by message are not on it: by Thursday, they have slipped from memory. Their minutes went to the largest project.`,
        `**A total that is always right proves nothing. It only shows that the timesheet asked for eight hours.** The whole page starts from there.`,
      ] },
      { heading: 'The short answer, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**Hours are noted the same day,** with an answer already suggested.`,
        `**“I don’t know” is an accepted answer.** It is worth more than an invented split.`,
        `**About ten choices per person,** never the full list of projects.`,
        `**Three numbers side by side:** hours sold, hours used, hours still needed.`,
        `**The hours still needed are asked for** from the person doing the work. They are not calculated.`,
        `**Unbilled hours have a name:** correction, unplanned request, travel, internal meeting.`,
        `**A forgotten timer asks a question** when the person returns; it does not decide by itself.`,
        `**No photo of the screen, no key counting, no permanent location.** Time tracking is not a surveillance tool.`,
      ], after: [
        `**What this page does not cover.** Who is present and at what time: [the time clock](${L.pointeuse}). Leave and absences: [the HR app](${L.conges}). Who works tomorrow: [the team schedule](${L.planning}). The list of tasks: [task management](${L.taches}). Dates and workload across several projects: [managing several projects](${L.projets}).`,
      ] },
      { heading: 'Do you need to build one?', body: [
        `Three cases, and only one calls for software of your own.`,
      ], preOrdered: [
        `**A shared spreadsheet.** There are two or three of you, with a few clients, and you talk every day. Keep a spreadsheet, with the precautions given below.`,
        `**A ready-made tool.** You want a timer, a list of projects and a report per client. Tools exist for that. The Odoo documentation, for example, describes three ways of recording hours: with a timer, manually, or from a project task or a helpdesk ticket ([the page](${L.odoo})). Try one for a month before thinking of building.`,
        `**Your own tool.** Your hours must meet your quotes, your codes, your clients and your invoices, which live in other software; or your rules do not fit in any of the tools you tried; or time tracking is the product you want to sell.`,
      ], after: [
        `**The test that settles it:** count how many times the same hour is copied between the moment it is worked and the line on the invoice. Never or once: keep what you have. Three times: a connection between your software, or a tool of your own, makes sense.`,
      ] },
      { heading: 'Why the timesheet is wrong although nobody cheats', body: [
        `A timesheet asks a question of memory. Look at what it asks for, and when.`,
      ], list: [
        `**It asks for a total.** The lines are then adjusted until the column adds up to eight.`,
        `**It does not accept doubt.** With no box for “I don’t know”, a guess looks the same as a fact.`,
        `**It comes late.** Sunday morning is far away when it is Thursday evening.`,
        `**It loses the small things first:** the ten-minute call, the file sent again, the change requested by message. Put end to end, they can make half a day.`,
        `**It does not say what it is for.** A question with no visible use gets a quick answer.`,
      ], after: [
        `**Memory is short; that is not a lack of care.** A good tool changes the moment and the form of the question. It does not change people.`,
        `Add an “I don’t know” line to your current timesheet today, and say that it is welcome. Two hours on that line teach you more than two hours assigned at random.`,
      ] },
      { heading: 'The same day, noted at four different moments', body: [
        `Here is a constructed day: twelve activities for four clients, from 10 minutes to two hours, 480 minutes in all. The rule of forgetting is ours and measures nobody: in the evening, activities shorter than 20 minutes are forgotten; on Thursday, those shorter than 45; at the end of the month, those shorter than 90. Their minutes go to client A, the largest of the day.`,
        `**Change the moment, and watch the last box: it never moves.**`,
      ], visual: 'moments', after: [
        `**At each change of activity:** 12 activities noted, no minutes under the wrong client. **The same evening:** 7 activities, and 50 minutes under the wrong client.`,
        `**On Thursday:** 4 activities, and 155 minutes misplaced. **At the end of the month:** 2 activities, and 255 minutes. Clients B, C and D have disappeared from the timesheet, and client A carries the whole day.`,
        `**The total shows eight hours all four times.** No check on the total can see the difference. So the moment is what has to change.`,
      ] },
      { heading: 'Measure your own gap in one week', body: [
        `Our rule of forgetting is invented. Yours can be measured with two volunteers and a sheet of paper.`,
      ], preOrdered: [
        `**Choose two people** who work for several clients in the same week. Explain that you are testing the timesheet, not them.`,
        `**The first takes notes straight away,** at each change: the time, the client, three words.`,
        `**Both fill in the usual timesheet on Thursday evening,** the first without looking at their notes.`,
        `**For the first person, compare the notes with the timesheet,** client by client. Also compare the number of lines on the two Thursday timesheets.`,
        `**The following week, swap roles.**`,
      ], after: [
        `**Look at three things:** clients missing from the timesheet, minutes that went from one client to another, and activities that had no line to go to.`,
        `Two people and two weeks do not make a statistic. They give you a reason to change, or to change nothing: if the gap is small, your current timesheet is doing its job.`,
      ] },
      { heading: 'The Excel timesheet: four calculation traps', body: [
        `An Excel timesheet can be enough for a small team. Four traps to close before you trust it.`,
      ], preOrdered: [
        `**Beyond twenty-four hours, the total starts again from zero.** The example is on Microsoft’s page: 12:45 plus 15:30 shows 4:15. With the custom format [h]:mm;@ the same cell shows 28 hours and 15 minutes ([the page](${L.xl})).`,
        `**7 hours 30 is entered as 7.5, not 7.30.** Anyone who types 7.30 records 7 hours and 18 minutes: 12 minutes lost per day, one hour over five days. Choose a single way of writing it and block the other.`,
        `**One file per person.** Six files, six versions of the project list, and nobody sees a client’s total before the end of the month.`,
        `**One name spelled three ways.** “Palm”, “palm v2” and “Palm project” become three projects. A drop-down list settles this.`,
      ], after: [
        `**“One day” is not a fixed duration either.** In Jira, the number of hours per day and of days per week are settings, and decimals are accepted ([the page](${L.jira})). Record in hours, and write down somewhere how many hours a day counts for in your quotes.`,
        `Your spreadsheet already does almost everything, and it is becoming fragile? The move is described in [turning an Excel file into an application](${L.excel}).`,
      ] },
      { heading: 'A week filled in, in eight lines', body: [
        `One person from the example office, from Sunday to Thursday, in decimal hours. Each line: client, project, type of work, the five days, then the total.`,
      ], preOrdered: [
        `**Client A · Palm · drawings.** Sun 3 · Mon 2.5 · Tue 3 · Wed 3 · Thu 2 · total 13.5.`,
        `**Client A · Palm · corrections.** Sun 0 · Mon 1.5 · Tue 0.5 · Wed 0 · Thu 1.5 · total 3.5.`,
        `**Client B · Olive · drawings.** Sun 2 · Mon 2 · Tue 1.5 · Wed 2.5 · Thu 0 · total 8.`,
        `**Client C · Fig · meetings.** Sun 1 · Mon 0 · Tue 0 · Wed 1.5 · Thu 0 · total 2.5.`,
        `**Client C · Fig · unplanned request.** Sun 0.5 · Mon 1 · Tue 0 · Wed 0 · Thu 0.5 · total 2.`,
        `**Client D · Pine · travel.** Sun 0 · Mon 0 · Tue 0 · Wed 0 · Thu 3 · total 3.`,
        `**Internal · team meeting.** 0.5 each day · total 2.5.`,
        `**I don’t know.** Sun 0.5 · Mon 0.5 · Tue 1 · Wed 0 · Thu 0.5 · total 2.5.`,
      ], after: [
        `**Total for the week: 37.5 hours,** that is 7.5, then 8, 6.5, 7.5 and 8. The days are not alike, and that is a good sign. These numbers belong to the example; they are not a recommended schedule.`,
        `**What these lines already say:** Palm took 17 hours, 3.5 of them corrections. Client C received 2 hours of work that nobody had planned. And 2.5 hours did not find their place, one of them on Tuesday: that is where a question should be asked.`,
      ] },
      { heading: 'The same timesheet, empty, to copy', body: [
        `Seven fields are enough. Copy them into your spreadsheet, one line per activity.`,
      ], preOrdered: [
        `**Date:** …`,
        `**Client and project, chosen from a list:** …`,
        `**Type of work, chosen from six at most:** …`,
        `**Duration, in decimal hours:** … (0.25 = a quarter of an hour)`,
        `**Three words on what was done:** …`,
        `**Billable, not billable, or to be decided:** …`,
        `**For each project, once a week, hours still needed:** …`,
      ], after: [
        `**Two fixed lines at the bottom:** “internal” and “I don’t know”. **And beside each project, a number the person does not fill in:** the hours sold to the client, copied from the quote.`,
      ] },
      { heading: 'The list of codes is the real design work', body: [
        `A code is what a person picks to say where their hour goes. A list of two hundred codes is complete, and nobody reads it: people take the first one that looks right. **Ten choices that fit are better than two hundred that are exact.**`,
      ], list: [
        `**Three levels, no more:** client, project, type of work.`,
        `**Six types of work at most,** the same for every project. For example: drawings, corrections, meetings, travel, unplanned request, delivery.`,
        `**About ten choices offered to each person:** their current projects, in the order they last used them.`,
        `**A search for the rest,** with an “add to my list” button.`,
        `**Names the team uses.** “Palm, corrections”, not “P-2027-014-C3”. The number can follow in small print.`,
        `**No “miscellaneous” code.** It fills up by itself. “I don’t know” is different: someone looks at it every week.`,
      ], after: [
        `**The test:** give the list to three people with ten real activities. If two of them file the same activity in two places, the name has to change, not the people.`,
      ] },
      { heading: 'Who opens a code, and who closes it', body: [
        `A list is alive. Without a rule, it keeps finished projects and lacks yesterday’s.`,
      ], preOrdered: [
        `**An accepted quote opens the project,** with its hours sold by type of work. No hours without a quote, except a “pre-sales” code for preparing the offer.`,
        `**One person opens and closes,** named for each project, with someone to stand in for them.`,
        `**Closing happens in two steps.** First the project disappears from the suggested choices; then, after the last invoice, it accepts nothing more.`,
        `**An hour on a closed project is not silently refused.** The screen says “project finished on 12 March” and offers three ways out: work under warranty, new request, wrong choice.`,
        `**These late hours are counted separately.** They say what a project costs after delivery.`,
      ], after: [
        `**Do not rename a code already in use to give it another meaning.** Close it and open a new one: old reports stay readable.`,
      ] },
      { heading: 'The screen: one press to change activity', body: [
        `An app to log your hours is opened several times a day, for a few seconds each time. The whole screen is designed for those seconds.`,
      ], list: [
        `**The last five projects, large.** Touching one stops the current activity and starts the next.`,
        `**A three-word note, optional.** “Call, façade colour” is enough to remember, and to explain a line on an invoice.`,
        `**The current activity visible everywhere,** with its start time.`,
        `**Entry after the fact, on an equal footing with the timer.** “This morning, two hours, Olive” is a good line. Some people do not like timers, and their hours are worth just as much.`,
        `**Corrections allowed, with a trace:** the old value, the new one, the time of the change. People can correct a line without asking, as long as the month is open.`,
        `**One reminder in the evening, only one:** “two hours are missing today, here is what your calendar says”. It can be turned off.`,
      ], after: [
        `**Must every minute be noted? No.** List the small things you want to see: a client’s call, a correction, an unplanned request. Coffee is not on it.`,
      ] },
      { heading: 'The calendar suggests, the person confirms', body: [
        `Part of the week is already written down somewhere: the meetings. An event in Google Calendar has a start and an end, and a type that tells apart, for example, focus time and time out of the office ([the page](${L.gcal})). A Microsoft 365 event also has a start and an end with their time zone, and shows whether it has been cancelled ([the page](${L.graph})).`,
      ], preOrdered: [
        `**The person agrees** to the tool reading their calendar, and can withdraw that agreement. The screen says what is read.`,
        `**The tool suggests a line:** “Fig meeting, 10:00 to 11:30”. It looks for the project in the title and the guests.`,
        `**The person confirms, changes or refuses.** A planned meeting is not a meeting that took place: it may have ended early, or never started.`,
        `**An event marked private is not read,** not even its title.`,
        `**Nothing is recorded without confirmation.** An hour guessed by software is as fragile as an hour guessed on Thursday evening.`,
      ], after: [
        `The same idea works with other traces of work: the task open in your project tool, the ticket handled, yesterday’s line. **Suggesting helps; filling in for the person does not.**`,
      ] },
      { heading: 'Rounding: a decision to write down, not a setting', body: [
        `Here are twenty constructed activities, from 3 to 96 minutes. Their real duration is known: 600 minutes, ten hours. Cut them to the minute, the quarter of an hour or the hour, under two rules: to the nearest, where half a step goes up, and always up.`,
        `**Choose a step, and compare the two rules.**`,
      ], visual: 'arrondi', after: [
        `**At a quarter of an hour, to the nearest, the total is perfect: 600 minutes. And four activities have disappeared.** The gaps cancel out in the total, not for the client whose call is worth zero. It is the Thursday timesheet, done by a calculator.`,
        `**Always up,** nothing disappears and the total swells: 735 minutes at a quarter of an hour, 930 at half an hour, 1380 at one hour. At the full hour, ten hours of work become twenty-three.`,
        `**Rounding up makes the client pay for time that did not exist.** If you bill for every block of time started, the rule is written in the contract, reviewed by your lawyer, and the client knows it before the first call. Otherwise, do not round up.`,
        `**What we advise:** keep the real duration, to the minute, in the tool; round only on display or on the invoice, once, on the total of a project and not on each line.`,
      ] },
      { heading: 'At what percentage should the warning come?', body: [
        `A recorded hour is of no use until it is placed beside the quote. Here are six constructed projects, with their hours sold and their hours used week after week. Four will go over, two will not. A warning is “in time” when it comes at least two weeks before the project goes over.`,
        `**Move the ring: no setting gives six right answers.**`,
      ], visual: 'signal', after: [
        `**At 80%:** 2 projects warned in time, 1 needless warning, 2 projects discovered too late. Palm, the one in the scene, gets its warning in the eighth week, at 99 hours, and goes over in the tenth. That is the answer the meeting did not have.`,
        `**At 50%:** all 4 in time, and 2 needless warnings. After enough needless warnings, people stop reading them. **At 100%:** no needless warning, and 4 projects discovered too late: the warning arrives with the problem.`,
        `**The percentage looks at the spending, not at the work.** A project at 90% of its hours may be almost finished. Another, at 60%, may have most of the work ahead of it.`,
      ] },
      { heading: 'Used, plus still needed, greater than sold', body: [
        `The second signal is a single addition. Every week, the person who leads the project answers one question: “How many more hours are needed?” The tool adds the hours used and compares the result with the hours sold.`,
      ], preOrdered: [
        `**Palm, fourth week:** 43 hours used, 80 still needed. 43 + 80 = 123, and the quote has 120. The signal lights up six weeks before the project goes over, when the ring set at 80% still says nothing.`,
        `**Olive, second week:** 22 + 22 = 44, for 40 sold. The signal comes two weeks ahead; the ring at 80% left one.`,
        `**Walnut, every week:** the total stays under 150. No warning.`,
      ], after: [
        `**On our six projects, this signal warns 4 in time, 0 needlessly, 0 too late.** We wrote the estimates of the example; yours may be wrong. So keep both signals, and watch how the estimate changes from one week to the next.`,
        `**The hours still needed are asked for, not calculated.** A subtraction, 120 minus 43, would give 77 hours and would always report that all is well. The question of workload, which comes next, is covered in [managing several projects at the same time](${L.projets}).`,
        `**What should you do when the signal lights up?** There are three choices, to be made with the client while hours remain: reduce what was planned, sign an addition, or accept the overrun knowingly.`,
      ] },
      { heading: 'Give a name to the hours you do not bill', body: [
        `An hour without a name goes to the nearest client. Their project then looks heavier than it is, and the next quote starts from a wrong number.`,
      ], list: [
        `**Correction:** redoing what did not suit. Note whether it comes from the client or from you.`,
        `**Unplanned request:** what the client asked for in addition, with the date and the person who said yes.`,
        `**Travel:** the journey, kept apart from the work on site.`,
        `**Internal meeting:** the team is talking, and no client asked for it.`,
        `**Pre-sales:** hours spent on a quote, won or lost.`,
        `**Training and tools:** learning, installing, tidying up.`,
      ], after: [
        `**These hours are not a fault.** A team with no meetings and no training works badly. Giving them a name lets you decide which ones to keep, and how many to plan for in the next quote.`,
      ] },
      { heading: 'The forgotten timer: three rules, five stories', body: [
        `Here are five constructed timers. A one-hour lunch. A whole night. A person who works until 20:00 and stops the timer themselves. A second night. A change of project noticed five hours later. The real work is 12 h 30 min.`,
        `**Choose the rule, and follow the third candle, the evening one.**`,
      ], visual: 'minuteur', after: [
        `**Keep everything:** 37 hours too many. The two nights account for 31 of them.`,
        `**Stop at 18:00:** 8 h 30 min too many remain, because the lunch and the change of project happen during the day. And the person who was working in the evening loses 2 real hours. A blind rule is wrong in both directions.`,
        `**Ask on return:** “The timer has been running since 14:00. Were you still on this project?” Five questions, no hour lost, and 30 minutes too many, because in the example one person remembers 17:00 instead of 16:30.`,
        `**The question appears when the person reopens the app,** if the activity has been running for more than two hours. The tool observes neither the keyboard nor the mouse. It offers “yes, still”, “no, I stopped at…” and “I no longer know”. Until there is an answer, the hour is marked “to be confirmed” and enters no report.`,
      ] },
      { heading: 'A clock that stays right', body: [
        `A timer that adds one second every second ends up being wrong. The right method fits in one sentence: **record the start time, and work out the duration when it is displayed.** Here is why, in three verified examples.`,
      ], list: [
        `**In a browser,** the timers of an inactive tab are slowed down. In Firefox for Android, the minimum delay is 15 minutes, and the tab may be unloaded ([the MDN page](${L.onglet})). A counter that relies on those timers falls behind; a recorded start time does not move.`,
        `**On Android,** the phone’s clock can be set by the user or by the network, and the documentation warns that it “may jump backwards or forwards unpredictably”. Another clock, which always moves forward, including in deep sleep, is recommended for measuring an interval ([the page](${L.horloge})). It starts again when the phone restarts, so the date and time must be kept as well.`,
        `**On iPhone,** an activity shown live on the Lock Screen can be active for up to eight hours. The system then ends it, and it may stay visible for up to four more hours ([the page](${L.activite})). The display can therefore disappear while the activity goes on.`,
      ], after: [
        `**Ask the developer:** “Close the app, switch the phone off, come back in an hour. What duration is shown?” The expected answer is one hour.`,
      ] },
      { heading: 'Offline, and on two devices', body: [
        `At a client’s premises, on a construction site or in a basement, there may be no connection. Noting an hour does not need the internet; sending it does.`,
      ], list: [
        `**Each line is saved on the device first,** then leaves when the connection returns. A small sign says “sent” or “waiting”.`,
        `**The same line sent twice counts once.** Each carries a unique number, created on the device.`,
        `**One timer per person.** If they start on the computer while the phone is still running, the tool shows both start times and asks which one to keep.`,
        `**Two lines that overlap are flagged,** not deleted. A call during a journey does happen.`,
        `**A lost phone loses only what had not been sent.** Another device shows the last line received.`,
      ], after: [
        `The queue and the conflicts are described in detail in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'After midnight, and between Algiers and France', body: [
        `An hour belongs to a day, and a day depends on a place. Two cases are enough to show it.`,
      ], preOrdered: [
        `**Work from 22:00 to 01:00.** One activity, three hours, two dates. Keep one line with its real start and its real end; the report cuts it at midnight, two hours on one side, one on the other, if your company counts by day.`,
        `**One person in France, the team in Algiers.** In winter, both countries have the same time; in summer, France is one hour ahead. The 14:00 meeting in Algiers is at 15:00 for that person.`,
        `**The tool keeps the exact instant and the name of the time zone.** In the public time zone database, called tz, Algeria’s zone is named Africa/Algiers; its last line gives one hour ahead of universal time since 1981 ([the file](${L.tz})).`,
        `**Everyone sees the time of the place where they are,** and the report says which time it is written in.`,
      ], after: [
        `**Never record “14:00” by itself.** Without a time zone, that time changes meaning as soon as the team is split between two countries.`,
        `Evening or night work may raise a question about the employment contract. The tool counts; for the rule, ask your lawyer.`,
      ] },
      { heading: 'Who sees what', body: [
        `Decide these rights before the home screen. Trust rests on them, and they are painful to correct afterwards.`,
      ], list: [
        `**The person sees everything about themselves:** their lines, their corrections, what others see of them.`,
        `**Whoever leads a project sees the project:** hours sold, used and still needed, by type of work. Names appear if the work requires it, to share out what comes next.`,
        `**Management sees totals:** by client, by project, by type of work. Not someone’s day.`,
        `**Accounting sees the approved hours,** ready for the invoice.`,
        `**The client sees what you have decided to show them,** line by line, before it is sent.`,
      ], after: [
        `**No ranking of people.** A list of names sorted by hours pushes everyone to fill the timesheet, not to tell the truth. The person who records the most “I don’t know” hours may be the most honest in the office.`,
        `Unusual access leaves a trace, visible to the person it is about.`,
      ] },
      { heading: 'What the tool does not look at, and how to announce it', body: [
        `**Our position is clear: time tracking is not a surveillance tool.** A photo of the screen, a key counter or a permanent location do not say whether a project will go over. They tell the team that it is not believed, and timesheets become cautious instead of true.`,
      ], preOrdered: [
        `**What it is for:** “to warn us before a project goes over, and to write better quotes”.`,
        `**What it will never be used for:** “to compare you, to rate you, to check that you are in front of the screen”. Write that sentence and keep to it.`,
        `**What is recorded,** shown on a real screen, field by field, with who sees it and how long it is kept.`,
        `**What happens after a mistake or an oversight:** a question, then a correction. Nothing else.`,
        `**What the team gains:** proof that a deadline was too short, an answer to “why is this project dragging on?”, and the end of the Thursday evening timesheet.`,
      ], after: [
        `**Announce it before installing it, answer the questions, then start with management.** What you are allowed to record about a person, and for how long, should be checked with your lawyer.`,
      ] },
      { heading: 'What must be recorded in order to decide?', body: [
        `Take the questions first, the fields afterwards. Here are eight management questions and six possible pieces of information. A lamp lights up when the question has everything it needs.`,
        `**Tick a piece of information, and see what it sheds light on.**`,
      ], visual: 'informations', after: [
        `**With start, end and client:** 2 questions out of 8. You know which hours to propose for the invoice, and how many projects each person is shared between.`,
        `**With the type of work added:** 6 out of 8. Who asks for the most corrections, what to put in the next quote, where the unbilled hours go, at what time urgent jobs come in.`,
        `**With the hours still needed added:** all 8. You know which project will go over, and whether you can take a job in March.`,
        `**The photo of the screen and the location light no lamp.** For a person who travels, the time of arrival at the client’s may be useful to them, noted by them, once: that is the subject of [field service](${L.terrain}).`,
      ] },
      { heading: 'Approve, close the month, correct afterwards', body: [
        `Approval is there to catch a mistake before the invoice. It is not there to judge a day.`,
      ], preOrdered: [
        `**The person confirms their week,** in a minute, on Thursday or Sunday.`,
        `**Whoever leads the project approves the hours of their project,** not the person’s whole week. They look at the odd lines, the “I don’t know” lines, the unplanned requests.`,
        `**The month closes on a known date.** After that, lines no longer change silently.`,
        `**A correction is still possible, and leaves both values:** 3 hours on the 14th, corrected to 2 hours on the 5th of the following month, by whom, and why.`,
        `**A correction that affects an invoice already sent alerts accounting.** The tool does not change the invoice.`,
      ], after: [
        `**A line that was never corrected is no more reliable than another.** A month without a single correction deserves a question: did the review take place?`,
      ] },
      { heading: 'From hours to the invoice, without typing again', body: [
        `This is where a tool of your own can be justified: the hour noted on Monday becomes a suggested line, and nobody copies it.`,
      ], preOrdered: [
        `**The tool gathers a client’s approved hours,** by project and by type of work.`,
        `**It suggests lines,** with a text drawn from the notes: “Corrections to the drawings, 3.5 h”.`,
        `**A person decides.** They keep, group, waive or postpone a line, and the reason is kept.`,
        `**The line goes to the invoicing software,** which stays the reference for the number, the amount and everything related to accounting rules.`,
        `**The billed hour is marked,** with the invoice number. It cannot be suggested twice.`,
      ], after: [
        `Before choosing, check how your software receives lines: a direct connection, a file to import, or nothing. Our list of [invoicing software in Algeria](${L.factures}) gives what each publisher states, and [connecting existing software](${L.liens}) describes the three cases.`,
        `For fees by phase, see [the architecture office](${L.archi}); for case files and hearings, [the law firm](${L.avocat}). In doubt about what may appear on an invoice? Ask your accountant.`,
      ] },
      { heading: 'What five finished projects say to the next quote', body: [
        `Take your last five finished projects and add up the hours by type of work: sold on one side, used on the other. Here is a constructed example.`,
      ], list: [
        `**Drawings:** 210 hours sold, 205 used. Your estimate is good.`,
        `**Corrections:** 40 sold, 96 used. There is the gap.`,
        `**Meetings:** 30 sold, 52 used.`,
        `**Travel:** 20 sold, 27 used.`,
        `**Total:** 300 sold, 380 used.`,
      ], after: [
        `Without the types of work, you would add about a quarter to every line, and your quotes would also go up for drawings, where all is well. **With them, you see that 56 hours out of 80 come from corrections.** The next quote can say how many corrections are included and what happens after that.`,
        `Five projects do not make a rule. They tell you which line of the quote to review first, and with whom.`,
      ] },
      { heading: 'The client who asks for many corrections', body: [
        `A number of hours does not say why. Before concluding, ask three questions, in this order.`,
      ], preOrdered: [
        `**Was the original request written down?** Corrections can come from an incomplete brief, and that is settled at the start of the next project.`,
        `**How many people at the client’s give an opinion?** Two opposite opinions make two corrections. Ask for a single contact.`,
        `**Which corrections come from you?** Count them separately, with the same care.`,
      ], after: [
        `**Then show the client the hours, early and calmly:** “The quote planned for 8 hours of corrections, and we are at 7. What would you like to keep for the rest?” The conversation is different when one hour is left and when twenty are missing.`,
        `And look at the work that has no name: if “unplanned request” grows every month for the same client, it is no longer unplanned. It is a line to put in the quote.`,
      ] },
      { heading: 'Where AI helps, and where it does not decide', body: [
        `Time management software can use AI for three narrow tasks. Each one suggests, none of them approves.`,
      ], list: [
        `**Suggest a code** from the title of a meeting or a note: “Façade update” looks like Palm. Measure on your own titles how many suggestions are accepted as they are.`,
        `**Summarise thirty notes** in one sentence for the invoice, with the original notes beside it.`,
        `**Show an odd line:** eleven hours in a row, a closed project, a client never seen before for this person. A comparison with written rules does this too, without AI; start there.`,
      ], after: [
        `**Where it must not decide:** filling in an hour without saying so, judging or ranking a person, inferring a mood or an “activity level”, approving a timesheet. Write these prohibitions into the project.`,
        `The notes on a timesheet contain client names. If they must not leave the company, a private AI can run on your servers or in Europe: see [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Getting the team to use it', body: [
        `A time tracking app depends on the few seconds each person gives it. Five things management does count for more than the screens.`,
      ], preOrdered: [
        `**Management records its hours too,** and shows them.`,
        `**One useful question every week:** “Olive has passed the limit, what do we do?” The team sees that its lines are put to use.`,
        `**No reproach about “I don’t know”.** Ask instead which code was missing.`,
        `**One place only.** If the spreadsheet, the paper and the app all stay open, people type three times and you get three versions.`,
        `**One person who answers** questions during the first week, and who changes the name of a code the same day.`,
      ], after: [
        `**The sign that it is working:** someone quotes a number from the tool to defend a deadline.`,
      ] },
      { heading: 'The first version: one team, one screen, ten codes, one report', body: [
        `Here is what goes in, and what waits.`,
      ], preOrdered: [
        `**One team,** made up of volunteers, with its current projects.`,
        `**One entry screen,** on phone and computer, with a timer and entry after the fact.`,
        `**About ten codes per person,** and “I don’t know”.`,
        `**One report:** by project, sold, used, still needed, and the signal.`,
        `**The question on return** for a forgotten timer.`,
        `**Offline recording.**`,
        `**The export** of every line in a file that can be read without the tool.`,
      ], after: [
        `**What waits:** the calendar, the connection with invoicing, AI, the other teams. If typing twice for the invoice is your main concern, that connection comes first and the calendar waits.`,
        `Are you creating a product to sell? Choose a precise trade, translation studios for example, and three companies that try it. The rest of the path is in our list on [SaaS development in Algeria](${L.saas}).`,
      ] },
      { heading: 'Eight mistakes to spot before you sign', body: [
        `Hold the mock-up or the quote up against this list.`,
      ], list: [
        `**A compulsory total of eight hours,** and a screen that refuses to close without it.`,
        `**Two hundred codes in a drop-down list.**`,
        `**No room for doubt.**`,
        `**Hours sold missing:** people enter data, and nothing is compared.`,
        `**A warning that goes off at 100%.**`,
        `**Rounding applied without being written anywhere.**`,
        `**A photo of the screen “as an option”.** An option exists to be ticked one day.`,
        `**No export,** or an export as a PDF.`,
      ], after: [
        `**The overnight test:** during the demo, ask for a timer to be left running, and come back the next day. Look at what the screen says, and to whom.`,
      ] },
      { heading: 'The first month: four things to count', body: [
        `Each one leads to an action.`,
      ], preOrdered: [
        `**The share of lines noted the same day.** If it falls, the reminder comes at the wrong time, or the screen asks for too much.`,
        `**The hours in “I don’t know”.** Zero in the first week deserves a question. A slow decrease is a good sign.`,
        `**Projects warned in time,** and needless warnings. Adjust the signal with these two numbers, not by intuition.`,
        `**The minutes spent filling it in,** as told by the people themselves. If filling it in is a burden, remove a field.`,
      ], after: [
        `**Also ask three people:** “Which line did you guess this month, and why?” Thank them. Their answer is your next improvement.`,
      ] },
      { heading: 'Twelve sentences to put in your specification', body: [
        `“Intuitive time tracking” cannot be checked. These twelve sentences can, one by one.`,
      ], preOrdered: [
        `**Changing activity takes a single press from the home screen.**`,
        `**The screen offers ten choices at most, and a search for the rest.**`,
        `**“I don’t know” is always available, and a day can be saved whatever its total.**`,
        `**After an hour with the phone switched off, the duration shown is exact to the minute.**`,
        `**A timer open for more than two hours asks a question the next time the app is opened, and the hour stays “to be confirmed” until there is an answer.**`,
        `**A line entered offline is sent when the connection returns, once only.**`,
        `**The real duration is kept to the minute; any rounding is shown beside it, with its rule.**`,
        `**Each project shows the hours sold, used and still needed on the same screen.**`,
        `**The signal goes off when used plus still needed exceeds sold, or at the chosen percentage.**`,
        `**A correction keeps the old value, the new one, the date and the person.**`,
        `**The tool records no image of the screen, no keystroke and no continuous location.**`,
        `**All lines can be exported to a file that is readable without the tool.**`,
      ], after: [
        `For the rest of the document, see [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'Accept it with a test timesheet', body: [
        `On delivery day, do not watch a demo. Replay your week.`,
      ], preOrdered: [
        `**Take the eight lines of the example** or, better, a real week of your team, with its totals worked out by hand.`,
        `**Enter them yourself,** on your phone. The total must come to 37.5 for the example.`,
        `**Add the awkward cases:** work from 22:00 to 01:00, two clients in one call, a closed project, a forgotten timer.`,
        `**Turn the connection off, enter three lines, turn it back on.** Three lines must arrive, not six.`,
        `**Export, and open the file** on another computer.`,
      ], after: [
        `Record each difference with a photo and a sentence. A complete template is in [the acceptance test record, filled in](${L.recette}).`,
      ] },
      { heading: 'Twelve situations, and what the screen must do', body: [
        `Each line gives the situation, what the person does, then what the software shows.`,
      ], preOrdered: [
        `**Yesterday was forgotten.** They open the app in the morning. The software suggests yesterday with its meetings, and accepts “I don’t know” for the rest.`,
        `**Two clients in one call.** They split the line in two. The software checks that the two parts add up to the length of the call, not twice as much.`,
        `**One journey for two projects.** They choose “travel” and both projects. The software shares the time by the company’s written rule, and shows it.`,
        `**A closed project.** They search for it. The software shows the closing date and asks: work under warranty, new request or mistake.`,
        `**Work after midnight.** They do nothing special. The software keeps one line and shares it between the two dates in the report.`,
        `**No connection.** They carry on. The software shows “waiting” and the number of lines to send.`,
        `**Phone lost.** They sign in elsewhere. The software shows the last line received and signs the old device out.`,
        `**Wrong client discovered after the invoice.** They correct it and give a reason. The software keeps both values, alerts accounting and leaves the invoice untouched.`,
        `**A project shared by two companies.** They record their hours as usual. The software shows the other company only the agreed total.`,
        `**A day of leave.** They fill in nothing. The software reads the absence where it is already recorded, and sends no reminder.`,
        `**A meeting cancelled but still in the calendar.** They refuse the suggestion. The software clears it, and suggests nothing if the calendar shows the cancellation.`,
        `**Someone leaves the company.** Another person finishes the month’s timesheet with them. The software closes their access and keeps the hours in the projects.`,
      ], after: [
        `**Add your own cases.** A situation with no written answer will be settled by the developer, late on a delivery evening.`,
      ] },
      { heading: 'Seven words for talking with the technical team', body: [
        `One sentence per word.`,
      ], list: [
        `**Timer.** What the person starts and stops; it keeps only a start time.`,
        `**Time entry.** One recorded activity: who, what, from when to when.`,
        `**ISO 8601 duration.** A shared way of writing a duration; PT2H30M means two hours and thirty minutes.`,
        `**Monotonic clock.** A clock that always moves forward, even if the phone’s time is changed.`,
        `**Time zone.** The name that ties an instant to the time of a place, such as Africa/Algiers.`,
        `**Idempotent sending.** The same message sent twice has the effect of one.`,
        `**Audit log.** The list of changes, which nobody can erase from the screen.`,
      ] },
      { heading: 'The best companies to build time tracking software in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date of reading. **They did not check experience with time tracking.** Here is where to look.`,
      ], list: [
        `**For a tool connected to your quotes and invoices:** [custom software development](${L.sm}).`,
        `**For the app on the phone:** [app development companies](${L.topapp}).`,
        `**For a product sold by subscription:** [SaaS development](${L.saas}).`,
      ], after: [
        `Then ask them all six questions, ours included. **Ask for a screen, not an answer.**`,
      ], ordered: [
        `**“What happens when a timer is left running all night?”**`,
        `**“Show me where a person can answer ‘I don’t know’.”**`,
        `**“Which project will go over? How does the screen know?”**`,
        `**“What is the rounding rule, and where is it displayed?”**`,
        `**“What does management see of a person’s day?”**`,
        `**“Turn off the connection and enter an hour. How many lines arrive afterwards?”**`,
      ] },
      { heading: 'Symloop, and your last timesheet', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences of this page can go into it as they are.`,
        `**A demo every two weeks.** Ask to see your own week in it, with your codes.`,
        `**Code and accounts in the client’s name.** If you want another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can check there.`,
      ], after: [
        `Come with a quote in hours, the timesheet of the same project and the name of the software you invoice with. See [software development](${L.soft}) and [our mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about time tracking software', faq: [
        { q: 'How can time be tracked by project?', a: `A short list of projects per person, entry on the same day, and the hours sold beside the hours used. Add one question a week: how many more hours are needed? That is the one that warns you before the project goes over.` },
        { q: 'Is Excel enough for a timesheet?', a: `Yes, for a very small team and a few clients, with one shared file, a drop-down list and the right hour format. It becomes fragile when everyone has their own file, or when hours must be typed again for billing.` },
        { q: 'How is it different from a time clock?', a: `A time clock says who is present and at what time. A timesheet says for which client and which work. A person present for eight hours may have worked for four clients: the time clock cannot know that. Keep the two subjects apart.` },
        { q: 'Must every minute be noted?', a: `No. Note the changes of client and of type of work, including short calls and changes requested by message. For the rest, an approximation that says it is one is better than an invented precision.` },
        { q: 'Does a time tracking app work on a phone?', a: `Yes, if it is designed for one: the last projects large, one press to change, and a duration worked out from the start time. Try it with the phone switched off then on again before accepting it.` },
        { q: 'And without internet?', a: `An hour can be noted offline and sent later. Check that the screen shows what is waiting, and that a line sent twice counts only once.` },
        { q: 'Can it read my calendar?', a: `Yes, with your agreement: Google Calendar and Microsoft 365 give access to the start and end of an event through their official interfaces. It suggests a line, and you confirm it. A planned event is not an hour worked.` },
        { q: 'Can timesheet software prepare the invoices?', a: `It can suggest lines from approved hours. A person decides, and your invoicing software stays the reference. Ask for every billed hour to be marked, so that it is never suggested twice.` },
        { q: 'Should the team be watched with this tool?', a: `No. A photo of the screen or a permanent location answers none of the eight management questions on this page, and it damages the trust the timesheet depends on. Show what is recorded, and to whom.` },
        { q: 'How do we get the team to fill it in?', a: `Ask for less, earlier: ten choices, one press, a suggestion already made. Say what it is for, accept “I don’t know”, and use the numbers in front of the team. Management fills it in too.` },
        { q: 'Can it be connected to our ERP?', a: `Yes, if the ERP allows a connection or a file import; ask its publisher. First decide where the list of clients and projects lives: in one place only, and the other reads it.` },
        { q: 'Where should we begin?', a: `With one week and two people, on paper, to measure your gap. Then write ten codes, add “I don’t know” and place the hours sold beside them. You will then know whether to buy, to build or to change nothing.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A total that is always right proves nothing. It only shows that the timesheet asked for eight hours.' },
      { after: 9, text: 'Ten choices that fit are better than two hundred that are exact.' },
      { after: 15, text: 'The hours still needed are asked for, not calculated.' },
    ],
    cta: { eyebrow: 'Your last timesheet', title: 'Which project went over without anyone seeing it?', body: 'Send us a quote in hours, the timesheet of the same project and the name of your invoicing software. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.projets, kind: 'Projects', name: 'Managing several projects at once: workload and dates' },
      { href: L.taches, kind: 'Tasks', name: 'Task management app: who does what, by when' },
      { href: L.pointeuse, kind: 'Attendance', name: 'Time clock and record of hours present' },
      { href: L.excel, kind: 'Excel', name: 'Turning an Excel file into an application' },
      { href: L.factures, kind: 'Verified list', name: 'Invoicing software in Algeria' },
      { href: L.liens, kind: 'Connections', name: 'Connecting existing software: accounting, ERP, till' },
    ] },
  },
  ar: {
    kind: 'مكاتب الدراسات، والوكالات، وشركات الخدمات، والاستشارات، والاستوديوهات، والصيانة، والمؤسسون · الجزائر · 2027',
    title: 'برنامج حساب ساعات العمل في الجزائر (2027): لأي عميل ولأي مشروع تذهب الساعات؟',
    dek: 'ستة أشخاص يكتبون ثماني ساعات في اليوم، والمجموع صحيح دائماً، ومشروع اتُّفق عليه بـ120 ساعة استهلك 171 ساعة دون أن يعرف أحد متى حدث ذلك. إليك كيف يُبنى برنامج يسجّل الساعات لكل عميل ولكل مشروع، وينبّه قبل نهاية المشروع، دون مراقبة الفريق.',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['برنامج حساب ساعات العمل', 'تطبيق تتبع الوقت', 'برنامج إدارة الوقت', 'ورقة الساعات', 'ورقة الساعات في Excel', 'تطبيق تسجيل الساعات', 'الساعات لكل عميل ولكل مشروع', 'الساعات المتفق عليها والمستهلكة والمتبقية'],
    intro: [
      `**برنامج حساب ساعات العمل لكل عميل ولكل مشروع يفيدك حين يخبرك، قبل نهاية المشروع، لأي عميل تذهب الساعات.** ويستحق أن تبني برنامجك الخاص حين يجب أن تلتقي هذه الساعات بعروض أسعارك وتقويمك وفواتيرك دون إعادة كتابتها.`,
      `هذه الصفحة موجّهة إلى من يدير شركة تبيع الساعات، أو تحسب أعمالها بالساعات: مكتب دراسات، أو وكالة اتصال، أو شركة خدمات معلوماتية، أو مكتب استشارات، أو استوديو تصميم أو ترجمة، أو فريق تقني، أو شركة صيانة. وهي أيضاً لمن يريد إنشاء منتج لتتبع الوقت. ولا تحتاج قراءتها إلى أي معرفة بالبرمجة.`,
      `**إذا كنت تبحث عن مؤقّت مجاني لتنظيم دراستك، أو عن حساب الساعات الإضافية في الأجر، فهذه حاجة أخرى.** توجد مؤقّتات جاهزة، والأجور موضوع تراه مع محاسبك. أما هنا فنحسب الساعات لكل عميل، ولا شيء غير ذلك.`,
      `**كل ما يلي مركّب لأجل المثال:** المكتب، والأسبوع، والأنشطة الاثنا عشر، والمدد العشرون، والمشاريع الستة، والمؤقّتات الخمسة. هذه الأعداد تشرح آلية ولا تقيس أحداً. بحثنا عن دراسة حول الوقت المسجّل تسجيلاً سيئاً يمكن أن نقرأها في مصدرها، فلم نجد، ولذلك لا نذكر أي دراسة. أما الصفحات الرسمية المذكورة فقد قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'الخميس، الرابعة والنصف مساءً: ورقة الساعات مضبوطة', body: [
        `المشهد مركّب لأجل المثال. مكتب تصميم من ستة أشخاص ينهي أسبوعه. وورقة الساعات تطلب ثماني ساعات في اليوم.`,
      ], preOrdered: [
        `**الخميس، في آخر النهار.** يملأ كل شخص أيامه الخمسة دفعة واحدة: خمسة في ثمانية، أي 40 ساعة للشخص، و240 ساعة للمكتب. المجموع دقيق. أما التوزيع فمن الذاكرة.`,
        `**بعد ثلاثة أشهر.** مشروع النخلة، المتفق عليه بـ120 ساعة، استهلك 171 ساعة. الفرق 51 ساعة، ويُكتشف عند إعداد الفاتورة.`,
        `**في الاجتماع.** ثلاثة أسئلة: متى تجاوز المشروع عدد الساعات؟ وفي أي عمل؟ ومن كان يستطيع أن يرى ذلك؟ لا أحد يملك جواباً، ولم يكذب أحد.`,
      ], after: [
        `ملأ كل واحد ورقته بحسن نية. لكن المكالمة التي دامت عشر دقائق، والتعديل المطلوب في رسالة، غائبان عنها: يوم الخميس كانا قد خرجا من الذاكرة. وذهبت دقائقهما إلى أكبر مشروع.`,
        `**المجموع الصحيح دائماً لا يثبت شيئاً. إنه يبيّن فقط أن الورقة طلبت ثماني ساعات.** ومن هنا تنطلق هذه الصفحة كلها.`,
      ] },
      { heading: 'الجواب المختصر في ثمانية قرارات', body: [
        `كل قرار مشروح فيما يلي.`,
      ], list: [
        `**تُسجَّل الساعة في اليوم نفسه،** مع جواب مقترح مسبقاً.`,
        `**«لا أعرف» جواب مقبول.** وهو خير من توزيع مخترع.`,
        `**نحو عشرة خيارات لكل شخص،** لا قائمة المشاريع كاملة.`,
        `**ثلاثة أعداد جنباً إلى جنب:** الساعات المتفق عليها، والمستهلكة، والمتبقية.`,
        `**الساعات المتبقية نسأل عنها** من ينجز العمل. ولا نحسبها.`,
        `**للساعات غير المفوترة اسم:** تعديل، أو طلب غير متوقَّع، أو تنقّل، أو اجتماع داخلي.`,
        `**المؤقّت المنسي يطرح سؤالاً** عند عودة صاحبه، ولا يقرّر وحده.`,
        `**لا صورة للشاشة، ولا عدّ لضغطات المفاتيح، ولا تتبّع دائم للموقع.** تتبع الوقت ليس أداة مراقبة.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** من الحاضر وفي أي ساعة: [جهاز تسجيل الحضور](${L.pointeuse}). والعطل والغيابات: [تطبيق الموارد البشرية](${L.conges}). ومن يعمل غداً: [جدول الفرق](${L.planning}). وقائمة المهام: [إدارة المهام](${L.taches}). وتواريخ عدة مشاريع وحجم العمل فيها: [إدارة عدة مشاريع](${L.projets}).`,
      ] },
      { heading: 'هل تحتاج إلى بناء برنامج؟', body: [
        `هناك ثلاث حالات، وواحدة منها فقط تتطلب برنامجاً خاصاً بك.`,
      ], preOrdered: [
        `**جدول مشترك.** أنتم شخصان أو ثلاثة، ولديكم بضعة عملاء، وتتحدثون كل يوم. احتفظوا بجدول، مع الاحتياطات المذكورة فيما يلي.`,
        `**أداة جاهزة.** تريد مؤقّتاً، وقائمة مشاريع، وتقريراً لكل عميل. توجد أدوات لذلك. فوثائق Odoo مثلاً تصف ثلاث طرق لتسجيل الساعات: بمؤقّت، أو يدوياً، أو من مهمة في مشروع أو تذكرة دعم ([الصفحة](${L.odoo})). جرّب واحدة منها شهراً قبل التفكير في البناء.`,
        `**أداتك الخاصة.** يجب أن تلتقي ساعاتك بعروض أسعارك ورموزك وعملائك وفواتيرك، وهي موجودة في برامج أخرى؛ أو لا تتسع أي أداة جرّبتها لقواعدك؛ أو كان تتبع الوقت هو المنتج الذي تريد بيعه.`,
      ], after: [
        `**الاختبار الحاسم:** عُدّ كم مرة تُنسخ الساعة نفسها بين لحظة العمل وسطر الفاتورة. لا شيء أو مرة واحدة: احتفظ بما لديك. ثلاث مرات: يصبح للربط بين برامجك، أو لأداة خاصة بك، معنى.`,
      ] },
      { heading: 'لماذا تخطئ ورقة الساعات دون أن يغشّ أحد', body: [
        `ورقة الساعات تطرح سؤالاً على الذاكرة. انظر إلى ما تطلبه، وفي أي لحظة.`,
      ], list: [
        `**تطلب مجموعاً.** فتُضبط الأسطر حتى يعطي العمود ثمانية.`,
        `**لا تقبل الشك.** حين لا توجد خانة «لا أعرف»، يصبح للتخمين مظهر الحقيقة.`,
        `**تأتي متأخرة.** صباح الأحد بعيد جداً في مساء الخميس.`,
        `**تفقد الأشياء الصغيرة أولاً:** مكالمة من عشر دقائق، وملف أُعيد إرساله، وتعديل مطلوب في رسالة. وإذا جُمعت فقد تبلغ نصف يوم.`,
        `**لا تقول لماذا نملؤها.** والسؤال الذي لا تظهر فائدته ينال جواباً سريعاً.`,
      ], after: [
        `**الذاكرة قصيرة، وليس هذا نقصاً في الجدية.** الأداة الجيدة تغيّر لحظة السؤال وشكله، ولا تغيّر الناس.`,
        `أضف من اليوم سطر «لا أعرف» إلى ورقتك الحالية، وقل إنه مرحَّب به. ساعتان في هذا السطر تعلّمانك أكثر من ساعتين وُزّعتا عشوائياً.`,
      ] },
      { heading: 'اليوم نفسه، مسجَّلاً في أربع لحظات', body: [
        `إليك يوماً مركّباً: اثنا عشر نشاطاً لأربعة عملاء، من عشر دقائق إلى ساعتين، و480 دقيقة في المجموع. وقاعدة النسيان من وضعنا ولا تقيس أحداً: في المساء تُنسى الأنشطة الأقصر من 20 دقيقة، ويوم الخميس الأقصر من 45 دقيقة، وفي آخر الشهر الأقصر من 90 دقيقة. وتذهب دقائقها إلى العميل «أ»، وهو الأكبر في ذلك اليوم.`,
        `**غيّر اللحظة، وانظر إلى الخانة الأخيرة: لا تتغيّر أبداً.**`,
      ], visual: 'moments', after: [
        `**عند كل تغيير للنشاط:** 12 نشاطاً مسجّلاً، ولا دقيقة لدى العميل الخطأ. **في المساء نفسه:** سبعة أنشطة، و50 دقيقة لدى العميل الخطأ.`,
        `**يوم الخميس:** أربعة أنشطة، و155 دقيقة في غير مكانها. **في آخر الشهر:** نشاطان، و255 دقيقة. اختفى العملاء «ب» و«ج» و«د» من الورقة، وصار العميل «أ» يحمل اليوم كله.`,
        `**المجموع ثماني ساعات في المرات الأربع.** لا يستطيع أي فحص للمجموع أن يرى الفرق. فاللحظة إذن هي ما يجب تغييره.`,
      ] },
      { heading: 'قِس الفرق عندك في أسبوع واحد', body: [
        `قاعدة النسيان عندنا مخترعة. أما قاعدتكم فتُقاس بشخصين متطوعين وورقة.`,
      ], preOrdered: [
        `**اختر شخصين** يعملان لعدة عملاء في الأسبوع نفسه. اشرح لهما أنك تختبر الورقة، لا الشخصين.`,
        `**الأول يسجّل فوراً،** عند كل تغيير: الساعة، والعميل، وثلاث كلمات.`,
        `**يملأ الاثنان الورقة المعتادة مساء الخميس،** والأول لا ينظر إلى ملاحظاته.`,
        `**قارن عند الشخص الأول بين الملاحظات والورقة،** عميلاً بعد عميل. وقارن أيضاً عدد الأسطر في ورقتي الخميس.`,
        `**في الأسبوع التالي، بدّل الأدوار.**`,
      ], after: [
        `**انظر إلى ثلاثة أشياء:** العملاء الغائبون عن الورقة، والدقائق التي انتقلت من عميل إلى آخر، والأنشطة التي لم تجد سطراً تُكتب فيه.`,
        `شخصان وأسبوعان لا يصنعان إحصائية. لكنهما يعطيان سبباً للتغيير، أو لعدم تغيير أي شيء: إذا كان الفرق صغيراً، فورقتك الحالية تؤدي عملها.`,
      ] },
      { heading: 'ورقة الساعات في Excel: أربعة فخاخ في الحساب', body: [
        `قد تكفي ورقة الساعات في Excel فريقاً صغيراً. وهناك أربعة فخاخ يجب إغلاقها قبل الوثوق بها.`,
      ], preOrdered: [
        `**بعد أربع وعشرين ساعة يعود المجموع إلى الصفر.** المثال موجود في صفحة Microsoft: 12:45 زائد 15:30 تعرض 4:15. ومع تنسيق مخصص يوضع فيه حرف الساعات h بين قوسين مربعين، تعرض الخلية نفسها 28 ساعة و15 دقيقة ([التنسيق كما يُكتب، في الصفحة الرسمية](${L.xl})).`,
        `**سبع ساعات ونصف تُكتب 7.5 لا 7.30.** من يكتب 7.30 يسجّل سبع ساعات و18 دقيقة: تضيع 12 دقيقة في اليوم، أي ساعة كاملة في خمسة أيام. اختر طريقة كتابة واحدة، وامنع الأخرى.`,
        `**ملف لكل شخص.** ستة ملفات، وست نسخ من قائمة المشاريع، ولا أحد يرى مجموع عميل قبل نهاية الشهر.`,
        `**اسم واحد يُكتب بثلاث طرق.** «النخلة» و«نخلة 2» و«مشروع النخلة» تصبح ثلاثة مشاريع. والقائمة المنسدلة تحل هذه النقطة.`,
      ], after: [
        `**و«اليوم» أيضاً ليس مدة ثابتة.** في Jira، عدد الساعات في اليوم وعدد الأيام في الأسبوع إعدادان قابلان للضبط، والأعداد العشرية مقبولة ([الصفحة](${L.jira})). سجّل بالساعات، واكتب في مكان ما كم ساعة يساوي اليوم في عروض أسعارك.`,
        `هل يؤدي جدولك كل شيء تقريباً، وصار هشّاً؟ الانتقال مشروح في [تحويل ملف Excel إلى تطبيق](${L.excel}).`,
      ] },
      { heading: 'أسبوع مملوء في ثمانية أسطر', body: [
        `شخص واحد من مكتب المثال، من الأحد إلى الخميس، بالساعات العشرية. في كل سطر: العميل، والمشروع، ونوع العمل، والأيام الخمسة، ثم المجموع.`,
      ], preOrdered: [
        `**العميل أ · النخلة · مخططات.** الأحد 3 · الاثنين 2.5 · الثلاثاء 3 · الأربعاء 3 · الخميس 2 · المجموع 13.5.`,
        `**العميل أ · النخلة · تعديلات.** الأحد 0 · الاثنين 1.5 · الثلاثاء 0.5 · الأربعاء 0 · الخميس 1.5 · المجموع 3.5.`,
        `**العميل ب · الزيتونة · مخططات.** الأحد 2 · الاثنين 2 · الثلاثاء 1.5 · الأربعاء 2.5 · الخميس 0 · المجموع 8.`,
        `**العميل ج · التينة · اجتماعات.** الأحد 1 · الاثنين 0 · الثلاثاء 0 · الأربعاء 1.5 · الخميس 0 · المجموع 2.5.`,
        `**العميل ج · التينة · طلب غير متوقَّع.** الأحد 0.5 · الاثنين 1 · الثلاثاء 0 · الأربعاء 0 · الخميس 0.5 · المجموع 2.`,
        `**العميل د · الصنوبرة · تنقّل.** الأحد 0 · الاثنين 0 · الثلاثاء 0 · الأربعاء 0 · الخميس 3 · المجموع 3.`,
        `**داخلي · اجتماع الفريق.** 0.5 كل يوم · المجموع 2.5.`,
        `**لا أعرف.** الأحد 0.5 · الاثنين 0.5 · الثلاثاء 1 · الأربعاء 0 · الخميس 0.5 · المجموع 2.5.`,
      ], after: [
        `**مجموع الأسبوع: 37.5 ساعة،** أي 7.5 ثم 8 ثم 6.5 ثم 7.5 ثم 8. الأيام لا تتشابه، وهذه علامة جيدة. وهذه الأعداد أعداد المثال، وليست دواماً ننصح به.`,
        `**ما تقوله هذه الأسطر من الآن:** أخذت النخلة 17 ساعة، منها 3.5 للتعديلات. ونال العميل «ج» ساعتين من عمل لم يتوقعه أحد. ولم تجد ساعتان ونصف مكانهما، منها ساعة يوم الثلاثاء: هناك يجب أن يُطرح السؤال.`,
      ] },
      { heading: 'الورقة نفسها فارغة وجاهزة للنسخ', body: [
        `سبعة حقول تكفي. انسخها في جدولك، بسطر لكل نشاط.`,
      ], preOrdered: [
        `**التاريخ:** …`,
        `**العميل والمشروع، من قائمة:** …`,
        `**نوع العمل، من ستة أنواع على الأكثر:** …`,
        `**المدة بالساعات العشرية:** … (0.25 = ربع ساعة)`,
        `**ثلاث كلمات عمّا أُنجز:** …`,
        `**يُفوتر، أو لا يُفوتر، أو يُقرَّر لاحقاً:** …`,
        `**لكل مشروع، مرة في الأسبوع، الساعات المتبقية:** …`,
      ], after: [
        `**وسطران ثابتان في الأسفل:** «داخلي» و«لا أعرف». **وأمام كل مشروع عدد لا يملؤه الشخص:** الساعات المتفق عليها مع العميل، منقولة من عرض السعر.`,
      ] },
      { heading: 'قائمة الرموز هي عمل التصميم الحقيقي', body: [
        `الرمز هو ما يختاره الشخص ليقول أين تذهب ساعته. قائمة من مئتي رمز كاملة، ولا يقرؤها أحد: يُختار أول رمز يبدو قريباً. **عشرة خيارات مناسبة خير من مئتي خيار دقيق.**`,
      ], list: [
        `**ثلاثة مستويات لا أكثر:** العميل، والمشروع، ونوع العمل.`,
        `**ستة أنواع من العمل على الأكثر،** هي نفسها في كل المشاريع. مثلاً: مخططات، وتعديلات، واجتماعات، وتنقّل، وطلب غير متوقَّع، وتسليم.`,
        `**نحو عشرة خيارات مقترحة على كل شخص:** مشاريعه الجارية، مرتبة حسب آخر استعمال.`,
        `**بحث لما تبقّى،** مع زر «أضف إلى قائمتي».`,
        `**أسماء يستعملها الفريق.** «النخلة، تعديلات»، لا رقم ملف طويل. ويمكن أن يأتي الرقم بعد الاسم بخط صغير.`,
        `**لا رمز باسم «متفرقات».** فهو يمتلئ وحده. أما «لا أعرف» فمختلف: هناك من ينظر إليه كل أسبوع.`,
      ], after: [
        `**الاختبار:** أعطِ القائمة لثلاثة أشخاص مع عشرة أنشطة حقيقية. إذا وضع اثنان منهم النشاط نفسه في مكانين، فالاسم هو ما يجب تغييره، لا الأشخاص.`,
      ] },
      { heading: 'من يفتح رمزاً، ومن يغلقه', body: [
        `القائمة تتغيّر كل أسبوع. وبلا قاعدة، تبقى فيها مشاريع منتهية وينقصها مشروع الأمس.`,
      ], preOrdered: [
        `**عرض السعر المقبول يفتح المشروع،** بساعاته المتفق عليها حسب نوع العمل. ولا ساعات بلا عرض سعر، إلا رمزاً باسم «ما قبل البيع» لإعداد العرض.`,
        `**شخص واحد يفتح ويغلق،** معيَّن لكل مشروع، ومعه من ينوب عنه.`,
        `**الإغلاق على مرحلتين.** يختفي المشروع أولاً من الخيارات المقترحة، ثم لا يقبل أي شيء بعد الفاتورة الأخيرة.`,
        `**الساعة المسجّلة على مشروع مغلق لا تُرفض في صمت.** تقول الشاشة «انتهى المشروع في 12 مارس» وتعرض ثلاثة مخارج: ضمان، أو طلب جديد، أو خطأ في الاختيار.`,
        `**هذه الساعات المتأخرة تُحسب على حدة.** فهي تبيّن ما يكلّفه المشروع بعد تسليمه.`,
      ], after: [
        `**لا تغيّر اسم رمز مستعمل لتعطيه معنى آخر.** أغلقه وافتح رمزاً جديداً، فتبقى التقارير القديمة مقروءة.`,
      ] },
      { heading: 'الشاشة: ضغطة واحدة لتغيير النشاط', body: [
        `تطبيق تسجيل الساعات يُفتح عدة مرات في اليوم، ولبضع ثوانٍ كل مرة. والشاشة كلها مصمّمة لهذه الثواني.`,
      ], list: [
        `**آخر خمسة مشاريع بحجم كبير.** لمس واحد منها يوقف النشاط الجاري ويبدأ التالي.`,
        `**ملاحظة من ثلاث كلمات، اختيارية.** «مكالمة، لون الواجهة» تكفي للتذكّر، ولشرح سطر في الفاتورة.`,
        `**النشاط الجاري ظاهر في كل مكان،** مع ساعة بدايته.`,
        `**التسجيل بعد العمل على قدم المساواة مع المؤقّت.** «هذا الصباح، ساعتان، الزيتونة» سطر جيد. هناك من لا يحب المؤقّتات، وساعاته لها القيمة نفسها.`,
        `**التصحيح مسموح ويترك أثراً:** القيمة القديمة، والجديدة، وساعة التغيير. ويصحّح الشخص دون استئذان ما دام الشهر مفتوحاً.`,
        `**تذكير واحد في المساء:** «تنقص ساعتان اليوم، وهذا ما يقوله تقويمك». ويمكن إيقافه.`,
      ], after: [
        `**هل يجب تسجيل كل دقيقة؟ لا.** ضع قائمة الأشياء الصغيرة التي تريد رؤيتها: مكالمة عميل، وتعديل، وطلب غير متوقَّع. وليست القهوة منها.`,
      ] },
      { heading: 'التقويم يقترح، والشخص يؤكد', body: [
        `جزء من الأسبوع مكتوب مسبقاً في مكان ما: الاجتماعات. فالموعد في Google Calendar له بداية ونهاية، ونوع يميّز مثلاً بين وقت التركيز والغياب عن المكتب ([الصفحة](${L.gcal})). ولموعد Microsoft 365 أيضاً بداية ونهاية مع المنطقة الزمنية لكل منهما، ويبيّن إن كان قد أُلغي ([الصفحة](${L.graph})).`,
      ], preOrdered: [
        `**يوافق الشخص** على أن تقرأ الأداة تقويمه، ويستطيع سحب موافقته. وتقول الشاشة ما الذي يُقرأ.`,
        `**تقترح الأداة سطراً:** «اجتماع التينة، من العاشرة إلى الحادية عشرة والنصف». وتبحث عن المشروع في العنوان وبين المدعوين.`,
        `**يؤكد الشخص أو يغيّر أو يرفض.** الاجتماع المقرّر ليس اجتماعاً انعقد: ربما انتهى مبكراً، أو لم يبدأ أصلاً.`,
        `**الموعد المحدَّد بأنه خاص لا يُقرأ،** ولا حتى عنوانه.`,
        `**لا يُسجَّل شيء دون تأكيد.** الساعة التي يخمّنها برنامج هشّة مثل الساعة التي تُخمَّن مساء الخميس.`,
      ], after: [
        `والفكرة نفسها تنفع مع آثار أخرى للعمل: المهمة المفتوحة في أداة المشاريع، والتذكرة المعالَجة، وسطر الأمس. **الاقتراح مفيد، أما الملء مكان الشخص فلا.**`,
      ] },
      { heading: 'التقريب: قرار يُكتب، وليس مجرد إعداد', body: [
        `إليك عشرين نشاطاً مركّباً، من ثلاث دقائق إلى 96 دقيقة. ومدتها الحقيقية معروفة: 600 دقيقة، أي عشر ساعات. تُقصّ إلى الدقيقة أو ربع الساعة أو الساعة، وفق قاعدتين: إلى الأقرب، حيث يرتفع نصف الخطوة إلى الأعلى، وإلى الأعلى دائماً.`,
        `**اختر خطوة، وقارن بين القاعدتين.**`,
      ], visual: 'arrondi', after: [
        `**بربع الساعة، وإلى الأقرب، المجموع مثالي: 600 دقيقة. ومع ذلك اختفت أربعة أنشطة.** الفروق تتعادل في المجموع، لا عند العميل الذي صارت مكالمته صفراً. إنها ورقة الخميس نفسها، لكن بآلة حاسبة.`,
        `**وإلى الأعلى دائماً** لا يختفي شيء، لكن المجموع ينتفخ: 735 دقيقة بربع الساعة، و930 بنصف الساعة، و1380 بالساعة. وبالساعة الكاملة تصبح عشر ساعات من العمل ثلاثاً وعشرين.`,
        `**التقريب إلى الأعلى يجعل العميل يدفع ثمن وقت لم يوجد.** إذا كنت تفوتر بكل فترة بدأت، فالقاعدة تُكتب في العقد ويراجعها مختص في القانون، ويعرفها العميل قبل أول مكالمة. وإلا فلا تقرّب إلى الأعلى.`,
        `**ما ننصح به:** احتفظ في الأداة بالمدة الحقيقية بالدقيقة، ولا تقرّب إلا عند العرض أو في الفاتورة، مرة واحدة، على مجموع المشروع لا على كل سطر.`,
      ] },
      { heading: 'عند أي نسبة مئوية يجب التنبيه؟', body: [
        `الساعة المسجّلة لا تفيد ما لم توضع بجانب عرض السعر. إليك ستة مشاريع مركّبة، بساعاتها المتفق عليها وساعاتها المستهلكة أسبوعاً بعد أسبوع. أربعة منها ستتجاوز، واثنان لا. ويكون التنبيه «في الوقت المناسب» حين يأتي قبل التجاوز بأسبوعين على الأقل.`,
        `**حرّك الحلقة: لا يوجد وضع يعطي ستة أجوبة صحيحة.**`,
      ], visual: 'signal', after: [
        `**عند 80%:** مشروعان نُبّه إليهما في الوقت المناسب، وتنبيه واحد بلا داعٍ، ومشروعان اكتُشفا بعد فوات الأوان. أما النخلة، مشروع المشهد، فيأتي تنبيهها في الأسبوع الثامن عند 99 ساعة، وتتجاوز في الأسبوع العاشر. هذا هو الجواب الذي غاب عن الاجتماع.`,
        `**عند 50%:** المشاريع الأربعة في الوقت المناسب، ومعها تنبيهان بلا داعٍ. وحين تكثر التنبيهات بلا داعٍ لا يعود أحد يقرؤها. **عند 100%:** لا تنبيه بلا داعٍ، وأربعة مشاريع اكتُشفت بعد فوات الأوان: يصل التنبيه مع المشكلة.`,
        `**النسبة تنظر إلى ما استُهلك، لا إلى العمل.** قد يكون مشروع بلغ 90% من ساعاته على وشك الانتهاء. وقد يكون معظم العمل ما زال أمام مشروع آخر بلغ 60%.`,
      ] },
      { heading: 'المستهلكة زائد المتبقية أكثر من المتفق عليها', body: [
        `التنبيه الثاني عملية جمع واحدة. كل أسبوع يجيب مسؤول المشروع عن سؤال: «كم ساعة نحتاج بعد؟» فتضيف الأداة الجواب إلى الساعات المستهلكة، وتقارن النتيجة بالساعات المتفق عليها.`,
      ], preOrdered: [
        `**النخلة، الأسبوع الرابع:** 43 ساعة مستهلكة، و80 متبقية. المجموع 123، وفي عرض السعر 120. يأتي التنبيه قبل التجاوز بستة أسابيع، في حين أن الحلقة الموضوعة عند 80% لا تقول شيئاً بعد.`,
        `**الزيتونة، الأسبوع الثاني:** 22 ساعة مستهلكة و22 متبقية، أي 44، والمتفق عليها 40. يأتي التنبيه قبل التجاوز بأسبوعين، وكانت الحلقة عند 80% تترك أسبوعاً واحداً.`,
        `**الجوزة، في كل الأسابيع:** يبقى المجموع تحت 150. ولا تنبيه.`,
      ], after: [
        `**في مشاريعنا الستة ينبّه هذا الجمع إلى أربعة مشاريع في الوقت المناسب، ولا تنبيه بلا داعٍ، ولا مشروع بعد فوات الأوان.** نحن من كتب تقديرات المثال، أما تقديراتك فقد تخطئ. احتفظ إذن بالتنبيهين معاً، وانظر كيف يتغيّر التقدير من أسبوع إلى آخر.`,
        `**الساعات المتبقية نسأل عنها، ولا نحسبها.** فالطرح، 120 ناقص 43، يعطي 77 ساعة، ويقول دائماً إن كل شيء على ما يرام. أما حجم العمل المقبل، وهو السؤال التالي، فموضوع [إدارة عدة مشاريع في وقت واحد](${L.projets}).`,
        `**ماذا نفعل حين يأتي التنبيه؟** ثلاثة خيارات، تُتخذ مع العميل ما دامت هناك ساعات: تقليص ما كان مقرّراً، أو توقيع ملحق، أو قبول التجاوز عن علم.`,
      ] },
      { heading: 'أعطِ اسماً للساعات التي لا تُفوتر', body: [
        `الساعة التي بلا اسم تذهب إلى أقرب عميل. فيبدو مشروعه أثقل مما هو، وينطلق عرض السعر التالي من عدد خاطئ.`,
      ], list: [
        `**تعديل:** إعادة ما لم يكن مناسباً. سجّل هل جاء من العميل أم منكم.`,
        `**طلب غير متوقَّع:** ما طلبه العميل زيادة، مع التاريخ واسم من وافق.`,
        `**تنقّل:** الطريق، منفصلاً عن العمل في المكان.`,
        `**اجتماع داخلي:** الفريق يتحدث فيما بينه، ولم يطلب ذلك أي عميل.`,
        `**ما قبل البيع:** الساعات التي صُرفت على عرض سعر، قُبل أو رُفض.`,
        `**التكوين والأدوات:** التعلّم، والتثبيت، والترتيب.`,
      ], after: [
        `**هذه الساعات ليست ذنباً.** الفريق الذي لا يجتمع ولا يتكوّن يعمل عملاً سيئاً. وتسميتها تتيح أن تقرّر أيها تحتفظ به، وكم تحسب لها في عرض السعر القادم.`,
      ] },
      { heading: 'المؤقّت المنسي: ثلاث قواعد وخمس حكايات', body: [
        `إليك خمسة مؤقّتات مركّبة. استراحة غداء من ساعة. وليلة كاملة. وشخص يعمل حتى الثامنة مساءً ويوقف المؤقّت بنفسه. وليلة ثانية. وتغيير مشروع لم يُلاحظ إلا بعد خمس ساعات. أما العمل الحقيقي فهو 12 ساعة ونصف.`,
        `**اختر القاعدة، وتابع الشمعة الثالثة، شمعة المساء.**`,
      ], visual: 'minuteur', after: [
        `**الاحتفاظ بكل شيء:** 37 ساعة زائدة. وفي الليلتين وحدهما 31 ساعة منها.`,
        `**الإيقاف في السادسة مساءً:** تبقى ثماني ساعات ونصف زائدة، لأن الغداء وتغيير المشروع يحدثان في النهار. ومن كان يعمل في المساء يفقد ساعتين حقيقيتين. القاعدة العمياء تخطئ في الاتجاهين.`,
        `**السؤال عند العودة:** «المؤقّت يعمل منذ الثانية بعد الظهر. هل كنت ما تزال في هذا المشروع؟» خمسة أسئلة، ولا ساعة ضائعة، ونصف ساعة زائدة، لأن أحد الأشخاص في المثال يتذكر الخامسة بدل الرابعة والنصف.`,
        `**يظهر السؤال حين يعيد الشخص فتح التطبيق،** إذا كان النشاط مستمراً منذ أكثر من ساعتين. ولا تراقب الأداة لوحة المفاتيح ولا الفأرة. وتعرض ثلاثة أجوبة: «نعم، ما زلت»، و«لا، توقفت في الساعة…»، و«لم أعد أعرف». وإلى أن يأتي الجواب تبقى الساعة «في انتظار التأكيد» ولا تدخل أي تقرير.`,
      ] },
      { heading: 'ساعة تبقى مضبوطة', body: [
        `المؤقّت الذي يضيف ثانية كل ثانية ينتهي به الأمر إلى الخطأ. والطريقة الصحيحة جملة واحدة: **نسجّل ساعة البداية، ونحسب المدة لحظة عرضها.** وإليك السبب في ثلاثة أمثلة تحققنا منها.`,
      ], list: [
        `**في المتصفح،** تُبطَّأ مؤقّتات الصفحة غير النشطة. وفي Firefox على Android، أدنى مهلة 15 دقيقة، وقد يُفرَّغ التبويب من الذاكرة ([صفحة MDN](${L.onglet})). العدّاد الذي يتوقف على هذه المؤقّتات يتأخر، أما ساعة البداية المسجّلة فلا تتغيّر.`,
        `**على Android،** يمكن أن يغيّر المستعمل أو الشبكة ساعة الهاتف، وتنبّه الوثائق إلى أنها قد تقفز إلى الأمام أو إلى الوراء على نحو غير متوقَّع. وهناك ساعة أخرى تتقدم دائماً، حتى في وضع السكون، ويُنصح بها لقياس مدة ([الصفحة](${L.horloge})). لكنها تبدأ من جديد عند إعادة تشغيل الهاتف، فيجب الاحتفاظ بالتاريخ والساعة أيضاً.`,
        `**على iPhone،** يمكن أن يبقى النشاط المعروض مباشرة على شاشة القفل نشطاً حتى ثماني ساعات. ثم ينهيه النظام، وقد يبقى ظاهراً حتى أربع ساعات أخرى ([الصفحة](${L.activite})). قد يختفي العرض إذن والنشاط مستمر.`,
      ], after: [
        `**ما تطلبه من المطوّر:** «أغلق التطبيق، وأطفئ الهاتف، وعُد بعد ساعة. ما المدة المعروضة؟» الجواب المنتظر: ساعة واحدة.`,
      ] },
      { heading: 'بدون إنترنت، وعلى جهازين', body: [
        `عند عميل، أو في ورشة بناء، أو في طابق تحت الأرض، قد تغيب الشبكة. وتسجيل ساعة لا يحتاج إلى الإنترنت، أما إرسالها فيحتاج.`,
      ], list: [
        `**كل سطر يُحفظ أولاً على الجهاز،** ثم يُرسل حين تعود الشبكة. وتقول علامة صغيرة «أُرسل» أو «في الانتظار».`,
        `**السطر الذي أُرسل مرتين يُحسب مرة واحدة.** لكل سطر رقم فريد يُنشأ على الجهاز.`,
        `**مؤقّت واحد لكل شخص.** إذا بدأ على الحاسوب والهاتف ما زال يعمل، عرضت الأداة ساعتي البداية وسألت أيهما نحتفظ به.`,
        `**السطران المتداخلان يُشار إليهما،** ولا يُحذفان. فقد تجري مكالمة أثناء التنقّل.`,
        `**الهاتف الضائع لا يُضيّع إلا ما لم يُرسل.** ويعرض جهاز آخر آخر سطر وصل.`,
      ], after: [
        `تفاصيل قائمة الانتظار والتعارضات في [التطبيق الذي يعمل بدون إنترنت](${L.horsligne}).`,
      ] },
      { heading: 'بعد منتصف الليل، وبين الجزائر وفرنسا', body: [
        `الساعة تنتمي إلى يوم، واليوم يتوقف على مكان. حالتان تكفيان لبيان ذلك.`,
      ], preOrdered: [
        `**عمل من العاشرة ليلاً إلى الواحدة صباحاً.** نشاط واحد، وثلاث ساعات، وتاريخان. احتفظ بسطر واحد ببدايته ونهايته الحقيقيتين، ويقسمه التقرير عند منتصف الليل، ساعتين من جهة وساعة من الأخرى، إذا كانت شركتك تحسب باليوم.`,
        `**شخص في فرنسا والفريق في الجزائر.** في الشتاء للبلدين الساعة نفسها، وفي الصيف تتقدم فرنسا بساعة. فاجتماع الثانية بعد الظهر في الجزائر يكون في الثالثة عند هذا الشخص.`,
        `**تحتفظ الأداة باللحظة الدقيقة وباسم المنطقة الزمنية.** في قاعدة المناطق الزمنية العامة المسماة tz، اسم منطقة الجزائر هو Africa/Algiers، ويعطي سطرها الأخير ساعة واحدة زيادة على التوقيت العالمي منذ 1981 ([الملف](${L.tz})).`,
        `**يرى كل شخص ساعة المكان الذي هو فيه،** ويقول التقرير بأي توقيت كُتب.`,
      ], after: [
        `**لا تسجّل أبداً «الثانية بعد الظهر» وحدها.** بلا منطقة زمنية يتغيّر معنى هذه الساعة حين يتوزع الفريق على بلدين.`,
        `وقد يمسّ العمل في المساء أو الليل عقد العمل. الأداة تحسب، أما القاعدة فتراها مع مختص في القانون.`,
      ] },
      { heading: 'من يرى ماذا', body: [
        `قرّر هذه الصلاحيات قبل الشاشة الرئيسية. فعليها تقوم الثقة، وتصحيحها فيما بعد متعب.`,
      ], list: [
        `**الشخص يرى كل ما يخصه:** أسطره، وتصحيحاته، وما يراه الآخرون عنه.`,
        `**مسؤول المشروع يرى المشروع:** الساعات المتفق عليها والمستهلكة والمتبقية، حسب نوع العمل. وتظهر الأسماء إذا تطلّب العمل ذلك، لتوزيع ما بقي.`,
        `**الإدارة ترى مجاميع:** لكل عميل، ولكل مشروع، ولكل نوع عمل. لا يوم شخص بعينه.`,
        `**المحاسبة ترى الساعات المعتمدة،** جاهزة للفاتورة.`,
        `**العميل يرى ما قررت أن تعرضه عليه،** سطراً سطراً، قبل الإرسال.`,
      ], after: [
        `**لا ترتيب للأشخاص.** قائمة أسماء مرتبة بالساعات تدفع كل واحد إلى ملء الورقة، لا إلى قول الحقيقة. وربما كان من يسجّل أكثر ساعات «لا أعرف» هو الأصدق في المكتب.`,
        `والاطلاع غير المعتاد يترك أثراً يراه الشخص المعني.`,
      ] },
      { heading: 'ما لا تنظر إليه الأداة، وكيف تُعلَن للفريق', body: [
        `**موقفنا واضح: تتبع الوقت ليس أداة مراقبة.** صورة الشاشة، وعدّاد ضغطات المفاتيح، وتتبّع الموقع الدائم لا تقول إن كان مشروع سيتجاوز عدد ساعاته. إنها تقول للفريق إننا لا نصدّقه، فتصبح الأوراق حذرة بدل أن تكون صادقة.`,
      ], preOrdered: [
        `**لماذا نستعملها:** «لننتبه قبل أن يتجاوز مشروع عدد ساعاته، ولنكتب عروض أسعار أفضل».`,
        `**فيمَ لن تُستعمل أبداً:** «لمقارنتكم، أو لتنقيطكم، أو للتحقق من أنكم أمام الشاشة». اكتب هذه الجملة والتزم بها.`,
        `**ما الذي يُسجَّل،** معروضاً على شاشة حقيقية، حقلاً حقلاً، مع من يراه وكم يُحفظ.`,
        `**ماذا يحدث عند خطأ أو نسيان:** سؤال، ثم تصحيح. ولا شيء آخر.`,
        `**ما يكسبه الفريق:** دليل على أن الأجل كان قصيراً، وجواب عن سؤال «لماذا يطول هذا المشروع؟»، ونهاية ورقة مساء الخميس.`,
      ], after: [
        `**أعلن ذلك قبل التثبيت، وأجب عن الأسئلة، ثم ابدأ بالإدارة.** أما ما يحق لك تسجيله عن شخص، وكم من الوقت، فتحقق منه مع مختص في القانون.`,
      ] },
      { heading: 'ماذا نسجّل لكي نقرّر؟', body: [
        `ابدأ بالأسئلة، ثم الحقول. إليك ثمانية أسئلة إدارية وست معلومات ممكنة. يضيء المصباح حين يملك السؤال كل ما يحتاج إليه.`,
        `**اختر معلومة، وانظر ماذا تضيء.**`,
      ], visual: 'informations', after: [
        `**مع البداية والنهاية والعميل:** سؤالان من ثمانية. تعرف أي ساعات تقترح للفاتورة، وعلى كم مشروع يتوزع كل شخص.`,
        `**ومع إضافة نوع العمل:** ستة من ثمانية. من يطلب أكثر التعديلات، وماذا نكتب في عرض السعر القادم، وأين تذهب الساعات غير المفوترة، وفي أي ساعة تصل الطلبات العاجلة.`,
        `**ومع إضافة الساعات المتبقية:** الأسئلة الثمانية كلها. نعرف أي مشروع سيتجاوز، وهل نستطيع قبول عمل في مارس.`,
        `**صورة الشاشة والموقع لا يضيئان أي مصباح.** ومن يتنقل قد تفيده هو ساعة الوصول إلى العميل، يسجّلها بنفسه مرة واحدة: هذا موضوع [التدخلات الميدانية](${L.terrain}).`,
      ] },
      { heading: 'اعتماد الساعات، وإغلاق الشهر، ثم التصحيح', body: [
        `الاعتماد وُضع لالتقاط خطأ قبل الفاتورة، لا للحكم على يوم عمل.`,
      ], preOrdered: [
        `**يؤكد الشخص أسبوعه،** في دقيقة، يوم الخميس أو الأحد.`,
        `**يعتمد مسؤول المشروع ساعات مشروعه،** لا أسبوع الشخص كله. وينظر إلى الأسطر الغريبة، وأسطر «لا أعرف»، والطلبات غير المتوقَّعة.`,
        `**يُغلق الشهر في تاريخ معروف.** وبعده لا تتغيّر الأسطر في صمت.`,
        `**يبقى التصحيح ممكناً، ويترك القيمتين:** ثلاث ساعات في يوم 14، صُحّحت إلى ساعتين في الخامس من الشهر التالي، ومن صحّح، ولماذا.`,
        `**التصحيح الذي يمسّ فاتورة مرسلة ينبّه المحاسبة.** والأداة لا تغيّر الفاتورة.`,
      ], after: [
        `**السطر الذي لم يُصحَّح قط ليس أوثق من غيره.** والشهر الذي يخلو من أي تصحيح يستحق سؤالاً: هل جرت المراجعة فعلاً؟`,
      ] },
      { heading: 'من الساعات إلى الفاتورة دون إعادة كتابة', body: [
        `هنا قد يكون لأداة خاصة بك ما يبررها: الساعة المسجّلة يوم الاثنين تصبح سطراً مقترحاً، ولا ينسخها أحد.`,
      ], preOrdered: [
        `**تجمع الأداة الساعات المعتمدة** لعميل، حسب المشروع ونوع العمل.`,
        `**تقترح أسطراً،** بنص مأخوذ من الملاحظات: «تعديلات المخططات، 3.5 ساعة».`,
        `**يقرّر إنسان.** يبقي سطراً، أو يدمجه، أو يتنازل عنه، أو يؤجله، ويُحفظ السبب.`,
        `**ينتقل السطر إلى برنامج الفوترة،** وهو يبقى المرجع للرقم والمبلغ وكل ما يمسّ قواعد المحاسبة.`,
        `**تحمل الساعة المفوترة علامة** مع رقم الفاتورة. فلا يمكن اقتراحها مرتين.`,
      ], after: [
        `قبل الاختيار، تحقق كيف يستقبل برنامجك الأسطر: ربط مباشر، أو ملف يُستورد، أو لا شيء. تعطي قائمتنا عن [برامج الفوترة في الجزائر](${L.factures}) ما ينشره كل ناشر، ويصف [ربط برنامج موجود](${L.liens}) الحالات الثلاث.`,
        `لأتعاب المهندس المعماري حسب المراحل، انظر [مكتب الهندسة المعمارية](${L.archi})؛ وللملفات والجلسات، [مكتب المحاماة](${L.avocat}). وإذا شككت فيما يجوز أن يُكتب في فاتورة، فاسأل محاسبك.`,
      ] },
      { heading: 'ما تقوله خمسة مشاريع منتهية لعرض السعر القادم', body: [
        `خذ آخر خمسة مشاريع منتهية واجمع الساعات حسب نوع العمل: المتفق عليها من جهة، والمستهلكة من الأخرى. إليك مثالاً مركّباً.`,
      ], list: [
        `**المخططات:** 210 ساعات متفق عليها، و205 مستهلكة. تقديرك جيد.`,
        `**التعديلات:** 40 متفق عليها، و96 مستهلكة. الفرق هنا.`,
        `**الاجتماعات:** 30 متفق عليها، و52 مستهلكة.`,
        `**التنقّل:** 20 متفق عليها، و27 مستهلكة.`,
        `**المجموع:** 300 متفق عليها، و380 مستهلكة.`,
      ], after: [
        `بلا أنواع العمل كنت ستزيد كل الأسطر بنحو الربع، فترتفع عروض أسعارك حتى في المخططات، حيث كل شيء على ما يرام. **ومعها ترى أن 56 ساعة من أصل 80 جاءت من التعديلات.** ويستطيع عرض السعر القادم أن يقول كم تعديلاً يشمل، وماذا يحدث بعد ذلك.`,
        `خمسة مشاريع لا تصنع قاعدة. لكنها تقول أي سطر من عرض السعر نراجعه أولاً، ومع من.`,
      ] },
      { heading: 'العميل الذي يطلب تعديلات كثيرة', body: [
        `عدد الساعات لا يقول السبب. قبل أن تستنتج، اطرح ثلاثة أسئلة بهذا الترتيب.`,
      ], preOrdered: [
        `**هل كان الطلب الأول مكتوباً؟** قد تأتي التعديلات من دفتر شروط ناقص، وهذا يُعالَج في بداية المشروع التالي.`,
        `**كم شخصاً عند العميل يبدي رأيه؟** رأيان متعارضان يصنعان تعديلين. اطلب مخاطَباً واحداً.`,
        `**أي التعديلات سببها أنتم؟** احسبوها على حدة، بالعناية نفسها.`,
      ], after: [
        `**ثم اعرض الساعات على العميل مبكراً وبهدوء:** «كان عرض السعر يتضمن ثماني ساعات للتعديلات، وقد بلغنا سبعاً. ماذا تريد أن نبقي لما تبقّى؟» يختلف الحديث حين تبقى ساعة واحدة عنه حين تنقص عشرون.`,
        `وانظر إلى العمل الذي بلا اسم: إذا كبر سطر «طلب غير متوقَّع» كل شهر عند العميل نفسه، فلم يعد غير متوقَّع. إنه سطر يُكتب في عرض السعر.`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يقرّر', body: [
        `يمكن أن يستعين برنامج إدارة الوقت بالذكاء الاصطناعي في ثلاث مهام ضيقة. كل واحدة تقترح، ولا واحدة تعتمد.`,
      ], list: [
        `**اقتراح رمز** انطلاقاً من عنوان اجتماع أو ملاحظة: «متابعة الواجهة» يشبه النخلة. قِس على عناوينك أنت كم اقتراحاً يُقبل كما هو.`,
        `**تلخيص ثلاثين ملاحظة** في جملة للفاتورة، والملاحظات الأصلية بجانبها.`,
        `**إظهار سطر غريب:** إحدى عشرة ساعة متواصلة، أو مشروع مغلق، أو عميل لم يعمل له هذا الشخص من قبل. والمقارنة بقواعد مكتوبة تفعل ذلك أيضاً دون ذكاء اصطناعي، فابدأ بها.`,
      ], after: [
        `**أين يجب ألا يقرّر:** أن يملأ ساعة دون أن يقول ذلك، أو يحكم على شخص أو يرتّبه، أو يستنتج مزاجاً أو «مستوى نشاط»، أو يعتمد ورقة ساعات. اكتب هذه الممنوعات في المشروع.`,
        `في ملاحظات ورقة الساعات أسماء عملاء. وإذا كان يجب ألا تخرج من الشركة، فيمكن أن يعمل ذكاء اصطناعي خاص على خوادمك أو في أوروبا: انظر [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'كيف يستعمله الفريق فعلاً', body: [
        `يتوقف تطبيق تتبع الوقت على الثواني القليلة التي يمنحها له كل شخص. وخمسة أفعال من الإدارة أهم من الشاشات.`,
      ], preOrdered: [
        `**الإدارة تسجّل ساعاتها أيضاً،** وتعرضها.`,
        `**سؤال مفيد كل أسبوع:** «تجاوزت الزيتونة الحد، فماذا نفعل؟» فيرى الفريق أن أسطره تُستعمل.`,
        `**لا لوم على «لا أعرف».** اسأل بدل ذلك: أي رمز كان ناقصاً؟`,
        `**مكان واحد فقط.** إذا بقي الجدول والورق والتطبيق مفتوحة كلها، كُتبت الساعة ثلاث مرات وحصلت على ثلاث نسخ مختلفة.`,
        `**شخص يجيب** عن الأسئلة في الأسبوع الأول، ويغيّر اسم رمز في اليوم نفسه.`,
      ], after: [
        `**علامة النجاح:** أن يستشهد أحدهم بعدد من الأداة ليدافع عن أجل.`,
      ] },
      { heading: 'النسخة الأولى: فريق واحد، وشاشة واحدة، وعشرة رموز، وتقرير واحد', body: [
        `إليك ما يدخل، وما ينتظر.`,
      ], preOrdered: [
        `**فريق واحد** من المتطوعين، بمشاريعه الجارية.`,
        `**شاشة تسجيل واحدة،** على الهاتف والحاسوب، بمؤقّت وبتسجيل بعد العمل.`,
        `**نحو عشرة رموز لكل شخص،** و«لا أعرف».`,
        `**تقرير واحد:** لكل مشروع، الساعات المتفق عليها والمستهلكة والمتبقية، والتنبيه.`,
        `**السؤال عند العودة** حين يُنسى مؤقّت.`,
        `**التسجيل بدون إنترنت.**`,
        `**تصدير** كل الأسطر في ملف يُقرأ دون الأداة.`,
      ], after: [
        `**ما ينتظر:** التقويم، والربط مع الفوترة، والذكاء الاصطناعي، والفرق الأخرى. وإذا كانت الكتابة مرتين لأجل الفاتورة هي همّك الأول، فقدّم هذا الربط وأخّر التقويم.`,
        `هل تنشئ منتجاً للبيع؟ اختر مهنة محددة، مثل استوديوهات الترجمة، وثلاث شركات تجرّبه. وبقية الطريق في قائمتنا عن [تطوير برامج SaaS في الجزائر](${L.saas}).`,
      ] },
      { heading: 'ثمانية أخطاء ترصدها قبل التوقيع', body: [
        `ضع النموذج الأولي أو عرض السعر أمام هذه القائمة.`,
      ], list: [
        `**مجموع إلزامي من ثماني ساعات،** وشاشة ترفض أن تُغلق من دونه.`,
        `**مئتا رمز في قائمة منسدلة.**`,
        `**لا مكان للشك.**`,
        `**الساعات المتفق عليها غائبة:** نسجّل، ولا شيء يقارن.`,
        `**تنبيه يأتي عند 100%.**`,
        `**تقريب يُطبَّق دون أن يُكتب في أي مكان.**`,
        `**صورة للشاشة «كخيار».** كل خيار قد يُفعَّل يوماً ما.`,
        `**لا تصدير،** أو تصدير بصيغة PDF.`,
      ], after: [
        `**اختبار الليلة:** اطلب أثناء العرض أن يُترك مؤقّت يعمل، وعُد في الغد. انظر ماذا تقول الشاشة، ولمن.`,
      ] },
      { heading: 'الشهر الأول: أربعة أشياء نعدّها', body: [
        `كل واحد منها يقود إلى فعل.`,
      ], preOrdered: [
        `**حصة الأسطر المسجّلة في اليوم نفسه.** إذا انخفضت، فالتذكير يأتي في وقت غير مناسب، أو الشاشة تطلب أكثر مما يجب.`,
        `**ساعات «لا أعرف».** الصفر في الأسبوع الأول يستحق سؤالاً. والانخفاض البطيء علامة جيدة.`,
        `**المشاريع التي نُبّه إليها في الوقت المناسب،** والتنبيهات بلا داعٍ. اضبط التنبيه بهذين العددين، لا بالحدس.`,
        `**الدقائق المصروفة على الملء،** كما يقولها الأشخاص أنفسهم. إذا كان الملء ثقيلاً، فاحذف حقلاً.`,
      ], after: [
        `**واسأل ثلاثة أشخاص أيضاً:** «أي سطر خمّنته هذا الشهر، ولماذا؟» واشكرهم. ففي جوابهم تحسينك القادم.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر شروطك', body: [
        `«تتبع وقت سهل» جملة لا يمكن التحقق منها. أما هذه الجمل الاثنتا عشرة فيمكن التحقق منها واحدة واحدة.`,
      ], preOrdered: [
        `**تغيير النشاط يتطلب ضغطة واحدة من الشاشة الرئيسية.**`,
        `**تقترح الشاشة عشرة خيارات على الأكثر، وبحثاً لما تبقّى.**`,
        `**«لا أعرف» متاحة دائماً، ويمكن حفظ اليوم مهما كان مجموعه.**`,
        `**بعد ساعة والهاتف مطفأ، تكون المدة المعروضة دقيقة إلى حد الدقيقة.**`,
        `**المؤقّت المفتوح منذ أكثر من ساعتين يطرح سؤالاً عند الفتح التالي، وتبقى الساعة «في انتظار التأكيد» حتى الجواب.**`,
        `**السطر المسجّل بدون إنترنت يُرسل عند عودة الشبكة، مرة واحدة فقط.**`,
        `**تُحفظ المدة الحقيقية بالدقيقة، ويُعرض كل تقريب بجانبها مع قاعدته.**`,
        `**يعرض كل مشروع الساعات المتفق عليها والمستهلكة والمتبقية على الشاشة نفسها.**`,
        `**يأتي التنبيه حين تتجاوز المستهلكة مع المتبقية ما اتُّفق عليه، أو عند النسبة المختارة.**`,
        `**يحتفظ التصحيح بالقيمة القديمة والجديدة والتاريخ والشخص.**`,
        `**لا تسجّل الأداة صورة للشاشة، ولا ضغطات المفاتيح، ولا الموقع باستمرار.**`,
        `**تُصدَّر كل الأسطر في ملف يُقرأ دون الأداة.**`,
      ], after: [
        `ولبقية الوثيقة، انظر [دفتر شروط تطبيق](${L.cahier}).`,
      ] },
      { heading: 'اقبله بورقة ساعات تجريبية', body: [
        `يوم التسليم، لا تكتفِ بمشاهدة عرض. أعد أسبوعك أنت.`,
      ], preOrdered: [
        `**خذ أسطر المثال الثمانية،** أو أفضل من ذلك أسبوعاً حقيقياً لفريقك، بمجاميع محسوبة باليد.`,
        `**أدخلها بنفسك،** على هاتفك. ويجب أن يعطي المجموع 37.5 في المثال.`,
        `**أضف الحالات الصعبة:** عمل من العاشرة ليلاً إلى الواحدة صباحاً، وعميلان في مكالمة، ومشروع مغلق، ومؤقّت منسي.`,
        `**اقطع الشبكة، وأدخل ثلاثة أسطر، ثم أعدها.** يجب أن تصل ثلاثة أسطر، لا ستة.`,
        `**صدّر الأسطر، وافتح الملف** على حاسوب آخر.`,
      ], after: [
        `سجّل كل فرق بصورة وجملة. ويوجد نموذج كامل في [محضر اختبار مملوء](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة، وما يجب أن تفعله الشاشة', body: [
        `في كل سطر: الحالة، ثم ما يفعله الشخص، ثم ما يعرضه البرنامج.`,
      ], preOrdered: [
        `**نُسي يوم أمس.** يفتح التطبيق صباحاً. فيقترح البرنامج يوم أمس باجتماعاته، ويقبل «لا أعرف» لما تبقّى.`,
        `**عميلان في مكالمة واحدة.** يقسم السطر إلى جزأين. ويتحقق البرنامج من أن الجزأين يساويان مدة المكالمة، لا ضعفها.`,
        `**تنقّل واحد لمشروعين.** يختار «تنقّل» والمشروعين. فيقسم البرنامج الوقت حسب قاعدة الشركة المكتوبة، ويعرضها.`,
        `**مشروع مغلق.** يبحث عنه. فيعرض البرنامج تاريخ الإغلاق ويسأل: ضمان، أم طلب جديد، أم خطأ؟`,
        `**عمل بعد منتصف الليل.** لا يفعل شيئاً خاصاً. ويحتفظ البرنامج بسطر واحد، ويقسمه في التقرير بين التاريخين.`,
        `**لا توجد شبكة.** يواصل العمل. ويعرض البرنامج «في الانتظار» وعدد الأسطر التي ستُرسل.`,
        `**ضاع الهاتف.** يدخل إلى حسابه من جهاز آخر. فيعرض البرنامج آخر سطر وصل، ويقطع اتصال الجهاز القديم.`,
        `**العميل الخطأ يُكتشف بعد الفاتورة.** يصحّح ويكتب السبب. فيحتفظ البرنامج بالقيمتين، وينبّه المحاسبة، ولا يمسّ الفاتورة.`,
        `**مشروع مشترك بين شركتين.** يسجّل ساعاته كالمعتاد. ولا يعرض البرنامج على الشركة الأخرى إلا المجموع المتفق عليه.`,
        `**يوم عطلة.** لا يملأ شيئاً. ويقرأ البرنامج الغياب من المكان الذي سُجّل فيه، ولا يرسل أي تذكير.`,
        `**اجتماع أُلغي وما زال في التقويم.** يرفض الاقتراح. فيحذفه البرنامج، ولا يقترح شيئاً إذا كان التقويم يبيّن الإلغاء.`,
        `**شخص يغادر الشركة.** يكمل معه شخص آخر ورقة الشهر. فيغلق البرنامج حسابه، وتبقى الساعات في المشاريع.`,
      ], after: [
        `**أضف حالاتك أنت.** فالحالة التي لا جواب مكتوباً لها سيقرّرها المطوّر وحده، في مساء يوم التسليم.`,
      ] },
      { heading: 'سبع كلمات للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**المؤقّت (timer).** ما يشغّله الشخص ويوقفه، ولا يحتفظ إلا بساعة البداية.`,
        `**سطر الوقت (time entry).** نشاط مسجّل: من، وماذا، ومن متى إلى متى.`,
        `**مدة بصيغة ISO 8601.** طريقة مشتركة لكتابة مدة، فالرمز PT2H30M يعني ساعتين وثلاثين دقيقة.`,
        `**الساعة المطّردة (monotonic clock).** ساعة تتقدم دائماً، حتى لو غُيّرت ساعة الهاتف.`,
        `**المنطقة الزمنية (time zone).** الاسم الذي يربط لحظة بساعة مكان، مثل Africa/Algiers.`,
        `**الإرسال المتكافئ (idempotent).** الإرسال نفسه مرتين له أثر مرة واحدة.`,
        `**سجل التدقيق (audit log).** قائمة التغييرات التي لا يستطيع أحد محوها من الشاشة.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء برنامج حساب ساعات العمل في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تنقل قوائمنا ما تنشره كل شركة في صفحاتها، مع تاريخ القراءة. **ولم تتحقق من خبرتها في تتبع الوقت.** إليك أين تبحث.`,
      ], list: [
        `**لأداة مرتبطة بعروض أسعارك وفواتيرك:** [تطوير البرامج حسب الطلب](${L.sm}).`,
        `**للتطبيق على الهاتف:** [شركات تطوير التطبيقات](${L.topapp}).`,
        `**لمنتج يُباع بالاشتراك:** [تطوير برامج SaaS](${L.saas}).`,
      ], after: [
        `ثم اطرح ستة أسئلة على الجميع، ونحن منهم. **واطلب شاشة، لا جواباً.**`,
      ], ordered: [
        `**«ماذا يحدث حين يبقى مؤقّت مفتوحاً طوال الليل؟»**`,
        `**«أروني أين يستطيع الشخص أن يجيب: لا أعرف».**`,
        `**«أي مشروع سيتجاوز عدد ساعاته؟ وكيف تعرف الشاشة ذلك؟»**`,
        `**«ما قاعدة التقريب، وأين تُعرض؟»**`,
        `**«ماذا ترى الإدارة من يوم شخص؟»**`,
        `**«اقطعوا الشبكة وسجّلوا ساعة. كم سطراً يصل بعد ذلك؟»**`,
      ] },
      { heading: 'Symloop وآخر ورقة ساعات لديك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** ويمكن أن تدخله الجمل الاثنتا عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض للتقدم كل أسبوعين.** اطلب أن ترى فيه أسبوعك أنت، برموزك.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `تعالَ بعرض سعر محسوب بالساعات، وورقة ساعات المشروع نفسه، واسم البرنامج الذي يُصدر فواتيرك. انظر [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف لدينا](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن برنامج حساب ساعات العمل', faq: [
        { q: 'كيف نتابع الوقت المستغرق في كل مشروع؟', a: `قائمة قصيرة من المشاريع لكل شخص، وتسجيل في اليوم نفسه، والساعات المتفق عليها بجانب المستهلكة. وأضف سؤالاً كل أسبوع: كم ساعة نحتاج بعد؟ فهو الذي ينبّه قبل التجاوز.` },
        { q: 'هل يكفي Excel لورقة الساعات؟', a: `نعم، لفريق صغير جداً وبضعة عملاء، بملف واحد مشترك وقائمة منسدلة وتنسيق صحيح للساعات. ويصبح هشّاً حين يكون لكل شخص ملفه، أو حين تجب إعادة كتابة الساعات للفوترة.` },
        { q: 'ما الفرق بينه وبين جهاز تسجيل الحضور؟', a: `جهاز الحضور يقول من الحاضر وفي أي ساعة. وورقة الساعات تقول لأي عميل ولأي عمل. قد يحضر شخص ثماني ساعات ويعمل لأربعة عملاء، ولا يستطيع جهاز الحضور أن يعرف ذلك. افصل بين الموضوعين.` },
        { q: 'هل يجب تسجيل كل دقيقة؟', a: `لا. سجّل تغيير العميل ونوع العمل، ومعهما المكالمات القصيرة والتعديلات المطلوبة في رسالة. أما الباقي، فتقريب معلن خير من دقة مخترعة.` },
        { q: 'هل يعمل تطبيق تتبع الوقت على الهاتف؟', a: `نعم، إذا صُمّم للهاتف: آخر المشاريع بحجم كبير، وضغطة واحدة للتغيير، ومدة محسوبة من ساعة البداية. جرّبه بإطفاء الهاتف ثم تشغيله قبل أن تقبله.` },
        { q: 'وبدون إنترنت؟', a: `يمكن تسجيل ساعة بدون شبكة وإرسالها فيما بعد. تحقق من أن الشاشة تعرض ما ينتظر الإرسال، ومن أن السطر المرسل مرتين لا يُحسب إلا مرة واحدة.` },
        { q: 'هل يستطيع قراءة تقويمي؟', a: `نعم، بموافقتك: يتيح Google Calendar وMicrosoft 365 قراءة بداية الموعد ونهايته عبر واجهاتهما الرسمية. يقترح سطراً، وأنت تؤكده. والموعد المقرّر ليس ساعة عمل.` },
        { q: 'هل يستطيع إعداد الفواتير؟', a: `يستطيع أن يقترح أسطراً انطلاقاً من الساعات المعتمدة. ويقرّر إنسان، ويبقى برنامج الفوترة هو المرجع. اطلب أن تحمل كل ساعة مفوترة علامة، كي لا تُقترح مرتين.` },
        { q: 'هل يجب مراقبة الفريق بهذه الأداة؟', a: `لا. صورة الشاشة وتتبّع الموقع الدائم لا يجيبان عن أي من الأسئلة الإدارية الثمانية في هذه الصفحة، ويضرّان بالثقة التي تقوم عليها الورقة. اعرض ما يُسجَّل، ومن يراه.` },
        { q: 'كيف نجعل الفريق يملؤه؟', a: `اطلب أقل، وأبكر: عشرة خيارات، وضغطة واحدة، واقتراح جاهز. قل لماذا نستعمله، واقبل «لا أعرف»، واستعمل الأعداد أمام الفريق. والإدارة تملؤه أيضاً.` },
        { q: 'هل يمكن ربطه بنظام ERP لدينا؟', a: `نعم، إذا كان النظام يسمح بالربط أو باستيراد ملف، فاسأل ناشره. وقرّر أولاً أين توجد قائمة العملاء والمشاريع: مكان واحد فقط، والآخر يقرأ منه.` },
        { q: 'من أين نبدأ؟', a: `بأسبوع واحد وشخصين، على الورق، لقياس الفرق عندكم. ثم اكتبوا عشرة رموز، وأضيفوا «لا أعرف»، وضعوا الساعات المتفق عليها بجانبها. عندها تعرفون هل تشترون أم تبنون أم لا تغيّرون شيئاً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'المجموع الصحيح دائماً لا يثبت شيئاً. إنه يبيّن فقط أن الورقة طلبت ثماني ساعات.' },
      { after: 9, text: 'عشرة خيارات مناسبة خير من مئتي خيار دقيق.' },
      { after: 15, text: 'الساعات المتبقية نسأل عنها، ولا نحسبها.' },
    ],
    cta: { eyebrow: 'آخر ورقة ساعات لديك', title: 'أي مشروع تجاوز عدد ساعاته دون أن يراه أحد؟', body: 'أرسل إلينا عرض سعر محسوباً بالساعات، وورقة ساعات المشروع نفسه، واسم برنامج الفوترة لديك. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للتقدم كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.projets, kind: 'المشاريع', name: 'إدارة عدة مشاريع في وقت واحد: حجم العمل والتواريخ' },
      { href: L.taches, kind: 'المهام', name: 'تطبيق إدارة المهام: من يفعل ماذا، ومتى' },
      { href: L.pointeuse, kind: 'الحضور', name: 'جهاز تسجيل الحضور وكشف ساعات الحضور' },
      { href: L.excel, kind: 'Excel', name: 'تحويل ملف Excel إلى تطبيق' },
      { href: L.factures, kind: 'قائمة موثقة', name: 'برامج الفوترة في الجزائر' },
      { href: L.liens, kind: 'الربط', name: 'ربط برنامج موجود: المحاسبة وERP والصندوق' },
    ] },
  },
};

const KEYWORDS = "logiciel de suivi du temps, logiciel suivi du temps, application suivi du temps, logiciel de gestion du temps, feuille de temps, feuille de temps Excel, logiciel feuille de temps, application pour noter ses heures, heures par client, heures par projet, time tracking software, time tracking app, timesheet software, برنامج حساب ساعات العمل, برنامج إدارة الوقت, تطبيق تتبع الوقت, ورقة الساعات";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
