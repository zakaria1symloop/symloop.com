import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees.mjs';

const SLUG = 'application-gestion-des-taches-algerie-2027-equipe-qui-fait-quoi-pour-quand-rappels-taches-repetees';
const FIGURES = ['messages', 'seche', 'revient', 'attente', 'sonne'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  saasList: '/developpement-saas-algerie/',
  mobileList: '/entreprises-developpement-application-mobile-algerie/',
  crm: '/logiciels-crm-algerie/',
  gmao: '/logiciels-gmao-algerie/',
  rh: '/logiciels-rh-algerie/',
  projets: '/blog/comment-gerer-plusieurs-projets-en-meme-temps-en-entreprise-algerie-2027-logiciel-de-gestion-de-projet-plan-de-charge-temps-passe-reste-a-faire/',
  technicien: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  automatisation: '/blog/automatisation-entreprise-algerie-2027-quelles-taches-automatiser-d-abord/',
  nuit: '/blog/rapport-de-nuit-jamais-parti-taches-en-arriere-plan-application-algerie-2027-file-de-travaux-reprises-idempotence-planification-echecs/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  integrer: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  transcription: '/blog/logiciel-transcription-audio-en-texte-algerie-2027-compte-rendu-de-reunion-ia-arabe-darija/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  // public pages, read on 25 December 2026
  little: 'https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf',
  kanban: 'https://kanbanguides.org/english/',
  scrum: 'https://scrumguides.org/scrum-guide.html',
  ical: 'https://www.rfc-editor.org/rfc/rfc5545',
  interruption: 'https://www.ics.uci.edu/~gmark/chi08-mark.pdf',
  mail: 'https://iacis.org/iis/2011/189-193_AL2011_1653.pdf',
  doze: 'https://developer.android.com/training/monitoring-device-state/doze-standby',
  sync: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation',
};

const CONTENT = {
  fr: {
    kind: 'Entreprises, magasins, équipes · Algérie · 2027',
    title: 'Application gestion des tâches en Algérie (2027) : qui fait quoi, pour quand, et ce que « c’est fait » veut dire',
    dek: 'Une demande lancée dans le groupe un dimanche. Quatre personnes l’ont lue. Jeudi, rien. Personne n’a été lent : il manquait un nom, une date, ou une réponse que l’on attendait de vous. Voici comment une tâche tient sur la corde, du message vocal jusqu’au travail vérifié.',
    publishedAt: 'Décembre 2026', readTime: '30 min de lecture', author: 'Symloop', about: ['Application gestion des tâches', 'Logiciel gestion des tâches', 'Outil gestion des tâches', 'Application suivi des tâches', 'Outil gestion tâches équipe', 'Application gestion des tâches équipe', 'Tâches répétées', 'Checklist d’ouverture et de fermeture', 'Rappels de tâches', 'Gestion des tâches en Algérie'],
    intro: [
      `**Une application de gestion des tâches répond à une question : qui a promis quoi, à qui, pour quand ?** Si vous avez tapé « application gestion des tâches », vous avez sans doute déjà un groupe de messagerie, un tableau, un carnet, et l’impression que tout passe quand même par vous.`,
      `Vous dirigez une société de 10 à 200 personnes et vous donnez le travail en message vocal. Ou vous tenez plusieurs magasins, avec les mêmes gestes à refaire chaque semaine. Ou vous devez prouver qu’un contrôle a été fait. Ou l’on vous demande, au service informatique, « une petite application de tâches » reliée à l’ERP. Ou vous voulez créer un outil de gestion des tâches pour un métier précis. Cette page est pour vous.`,
      `**Pour une personne seule, ou une équipe de quatre dans la même pièce, une feuille au mur ou une application gratuite existante suffit.** Gardez votre argent. La suite concerne les équipes qui ne se voient pas toute la journée. Une précision : surveiller des personnes, leur téléphone, leurs horaires, ou leur écrire en dehors du travail, ce sont des questions pour un avocat ou une avocate, ou pour le règlement de votre entreprise. Nous n’y répondons pas. Tous les exemples chiffrés sont construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Jeudi, 16 heures : « Je l’ai pourtant dit dans le groupe »', body: [
        `Le client de la pharmacie appelle. Il attend son devis signé depuis dimanche. Vous ouvrez le groupe, vous remontez, vous retrouvez votre message. Il est là, net, avec quatre petites marques de lecture.`,
        `Vous demandez. La première personne pensait que la deuxième s’en occupait. La deuxième a vu la troisième répondre avec un pouce. La troisième disait merci pour la photo d’avant. La quatrième était sur un chantier et comptait relire le soir. **Quatre personnes l’ont lu, et chacune croyait qu’une autre le faisait.**`,
      ], after: [
        `Scène inventée. Mais cherchez la personne lente : il n’y en a pas. Cherchez la personne de mauvaise foi : il n’y en a pas non plus. La demande est tombée entre quatre balcons, comme une chemise que personne n’a pincée.`,
      ] },
      { heading: '« C’est fait » : quatre vérités pour deux mots', body: [
        `Sur la terrasse d’un immeuble, le linge connaît quatre états, et personne ne les confond. Il est sur la corde. Il est sec. Il est vérifié, sans tache oubliée. Il est plié, dans le bon panier, chez la bonne personne. Au bureau, les quatre s’appellent « c’est fait ».`,
      ], list: [
        `**« J’ai commencé. »** C’est sur la corde. C’est encore mouillé.`,
        `**« J’ai fini ma part. »** Le devis est rédigé. Il dort dans un dossier.`,
        `**« Quelqu’un a vérifié. »** Les prix sont bons, la signature est là.`,
        `**« La personne qui l’a demandé a ce qu’elle voulait. »** Le client a le devis dans les mains.`,
      ], after: [
        `Les équipes qui construisent des logiciels ont rencontré le même problème. Leur [Guide Scrum](${L.scrum}) demande une « définition de fini » : une description formelle de l’état du travail quand il atteint la qualité voulue. L’idée vaut pour une vitrine ou une caisse. **Écrivez une fois ce que « fait » veut dire, et bien des disputes du jeudi perdent leur sujet.**`,
      ] },
      { heading: 'Une tâche, c’est une promesse entre deux personnes', body: [
        `L’une demande. L’autre fait. Et les deux savent à quoi ressemblera le résultat. Enlevez une des deux, il ne reste qu’un souhait. Une application de suivi des tâches n’a besoin que de cinq choses pour tenir cette promesse.`,
      ], preOrdered: [
        `**Un nom. Pas deux.** Deux noms, et chacun regarde l’autre. Celui qui aide est écrit ailleurs, comme aide.`,
        `**Un verbe et un résultat.** « Vitrine » n’est pas une tâche. « Vitrine nettoyée, prix du mois affichés » en est une.`,
        `**Une date, avec une heure si elle compte.** Un jour que le calendrier sait placer.`,
        `**La personne qui dira oui.** Elle peut être celle qui demande. Elle peut manquer, si la tâche est petite.`,
        `**Le lien avec le vrai monde :** la commande, le client, le magasin, la machine. Un doigt dessus, et l’on y est.`,
      ], after: [
        `C’est tout. Pas de couleur à choisir, pas de catégorie, pas d’étoiles. **Chaque champ en plus est une raison de reprendre le message vocal.** Le reste, l’outil le sait déjà : l’heure, l’auteur, le magasin où l’on se trouve inscrit.`,
      ] },
      { heading: 'Neuf demandes sur la corde, et le vent se lève', body: [
        `Prenons un matin construit pour l’exemple. Une entreprise qui aménage des magasins, un groupe, 18 messages inventés. Neuf ne demandent rien : un bonjour, une photo, un merci. Les neuf autres demandent quelque chose.`,
        `Trois pinces possibles : le nom d’une seule personne, une date ou une heure, un résultat que l’on pourra voir. **Appuyez pour exiger une pince. Regardez les draps qui glissent.**`,
      ], visual: 'messages', after: [
        `Exigez un nom, et 5 demandes tiennent sur 9. Une date : 4. Un résultat : 5. Un nom et une date : 2. **Les trois ensemble : 1 seule.** « Quelqu’un devrait appeler le fournisseur » ne nomme personne. « Avant le week-end » n’est pas une date : jeudi soir ou vendredi matin, à chacun la sienne.`,
        `On pourrait croire qu’un message envoyé à un groupe endort tout le monde. Nous avons cherché, et la réponse est moins simple. Dans [une étude menée dans une société américaine](${L.mail}), 96 personnes tirées au sort ont reçu une demande par courriel, seules, par quatre ou par huit. Les auteurs s’attendaient à moins de réponses dans les groupes. Ils n’ont pas trouvé de différence significative. Leur article cite aussi une étude plus ancienne, qui en trouvait une. **Le groupe n’est donc pas toujours le coupable. Ce qui manque, c’est le nom :** sans lui, on ne sait même pas à qui reposer la question.`,
      ] },
      { heading: 'Du message vocal à la tâche, sans rien recopier', body: [
        `Vous n’arrêterez pas d’envoyer des messages vocaux. Vous conduisez, vous portez un carton, vous avez une idée dans l’escalier. L’outil doit donc partir de là.`,
      ], list: [
        `**D’un message.** On appuie dessus, on choisit « en faire une tâche ». Le texte est repris. Il manque un nom ? L’outil le demande, et rien d’autre.`,
        `**D’un message vocal.** Il est transcrit, la tâche est proposée, le son reste attaché. « Quinze » ou « cinquante » se vérifie en réécoutant.`,
        `**D’une photo.** La poignée cassée, le rayon vide. On photographie, on dit trois mots, on choisit une personne.`,
        `**D’une réunion.** Le compte rendu contient « Karim rappelle le fournisseur lundi ». Cette ligne devient une tâche, et la tâche garde le chemin vers la phrase. Voyez [la transcription des réunions](${L.transcription}).`,
      ], after: [
        `Dans les quatre cas, **une personne confirme le nom et la date avant que la tâche ne parte.** Deux secondes. C’est la pince, et une machine ne pince pas à votre place.`,
      ] },
      { heading: 'Une application où personne ne peut dire non est une liste de vœux', body: [
        `Vous donnez une tâche. En face, silence. Est-ce oui ? Est-ce « je n’ai pas vu » ? Est-ce « c’est impossible, mais je n’ose pas » ?`,
      ], list: [
        `**Accepter est un geste.** Un appui. À partir de là, la promesse existe.`,
        `**Refuser aussi, avec une raison en quatre mots.** « Pas la clé du dépôt. » « Pas avant mardi. » « Ce n’est pas mon métier. »`,
        `**Proposer une autre date.** La personne qui demande répond oui ou non. Une date discutée vaut mieux qu’une date subie.`,
        `**Rendre une tâche commencée,** avec ce qui a déjà été fait. Sans honte, et sans repartir de zéro.`,
        `**Une règle dit qui peut donner du travail à qui.** Tout le monde à tout le monde dans une équipe de huit. Par le ou la responsable quand l’atelier travaille pour cinq services.`,
      ], after: [
        `**Une tâche rendue n’est pas un échec. C’est une information arrivée lundi au lieu de jeudi.** Qui voit quoi, et qui peut changer une date, se règle comme le reste de vos droits : [rôles et journal des changements](${L.roles}).`,
      ] },
      { heading: 'La corde a une longueur', body: [
        `Quand la corde est pleine, la lessive suivante attend, mouillée, dans la bassine. On le sait sur la terrasse. On l’oublie au bureau, où l’on peut « ouvrir » vingt choses sans que rien ne plie.`,
        `Exemple construit. Une personne reçoit un matin quatre tâches de deux jours chacune. Elle peut en ouvrir une, deux, trois ou quatre à la fois, et passer de l’une à l’autre par demi-journée. **Faites glisser, et regardez quand le premier drap sèche.**`,
      ], visual: 'seche', after: [
        `Une à la fois : livraisons à la fin des jours 2, 4, 6 et 8. En moyenne, 5 jours. Deux à la fois : 5,75. Trois : 6,125. Quatre à la fois : rien n’est livré avant le milieu du jour 7, et la moyenne monte à 7,25. **Le travail n’a pas changé d’une heure : 8 jours dans tous les cas.** Et nous ne comptons pas le temps de se remettre dans chaque tâche, qui s’ajoute à la note.`,
        `Ce n’est pas un défaut de caractère, c’est de l’arithmétique. John Little a démontré en 1961 une formule qu’il explique lui-même [cinquante ans plus tard](${L.little}) : le nombre moyen de choses dans un système est égal à leur rythme d’arrivée multiplié par le temps moyen que chacune y passe. En clair : quelqu’un termine une tâche tous les deux jours et en garde 4 ouvertes ? Chacune reste 4 × 2 = 8 jours. En garder 2 ? 2 × 2 = 4 jours.`,
        `Le [Guide Kanban](${L.kanban}) pose une règle qui va dans le même sens : contrôler explicitement le nombre de travaux en cours, et n’en commencer un que si un signal clair montre qu’il y a de la place. Et les interruptions ? [Une expérience en laboratoire](${L.interruption}) avec 48 personnes répondant à des courriels a surpris ses auteurs : les personnes interrompues finissaient plus vite, sans différence de qualité, mais avec plus de stress, de frustration et d’effort. C’est court, et c’est un laboratoire. Retenez que le prix peut se cacher ailleurs que dans l’horloge.`,
        `**La limite honnête : quand la première tâche attend quelqu’un, en ouvrir une deuxième est la bonne décision.** L’outil ne doit pas l’interdire. Il doit montrer combien sont ouvertes, et combien attendent.`,
      ] },
      { heading: 'La date où l’on finit, et celle où il faut commencer', body: [
        `« Pour jeudi. » Bien. Mais quand faut-il s’y mettre ? La date limite se tait jusqu’au jour où elle crie.`,
        `Exemple construit, dans une société qui se repose le vendredi et le samedi. La pose d’une vitre est promise pour le jeudi 25 mars 2027. Le verre met 5 jours ouvrés à arriver. **La vraie date de cette tâche est le jeudi 18 mars, le matin de la commande.** Le mercredi 24, il est trop tard, et tout le monde a l’air fautif.`,
      ], after: [
        `Un bon outil garde donc deux dates : celle de la promesse, et le dernier jour pour commencer. Il montre la seconde. Et le rappel arrive ce jour-là, pas la veille de la livraison. Quand plusieurs projets se partagent les mêmes personnes sur des mois, c’est un autre calcul, avec la charge et le reste à faire : [gérer plusieurs projets en même temps](${L.projets}).`,
      ] },
      { heading: 'Un « urgent » qui coûte quelque chose', body: [
        `Quand tout est urgent, plus rien ne l’est. Imaginez une liste entière en rouge : on n’y voit plus le rouge.`,
        `Une idée construite, à essayer : **l’équipe a trois places d’urgence, pas une de plus.** Pour en mettre une quatrième, il faut en retirer une, et l’outil demande laquelle.`,
      ], list: [
        `**La question devient honnête.** Non plus « est-ce important ? », mais « plus important que quoi ? ».`,
        `**La place vide se voit.** Un jour à zéro urgence est un bon jour, et il se montre.`,
        `**L’urgence s’éteint seule** le lendemain matin, sauf si quelqu’un la confirme.`,
      ], after: [
        `Trois, c’est notre exemple. Prenez deux, ou cinq. L’important est que le nombre soit fixé avant la panique.`,
      ] },
      { heading: 'La tâche attend quelqu’un ? Elle change de mains', body: [
        `Samir doit commander les spots. Il attend votre accord sur la couleur. Dans l’application, la tâche est « en attente », en retard, et porte le nom de Samir. Vous lui envoyez un rappel. **Vous venez de relancer la personne qui vous attend.**`,
        `« En attente » n’est pas une réponse. En attente de qui ?`,
      ], list: [
        `**On nomme la personne attendue.** La tâche apparaît chez elle, avec la question et rien d’autre : « Blanc chaud ou blanc froid ? »`,
        `**Elle répond, la tâche repart** chez Samir, avec la réponse écrite.`,
        `**Le retard suit la personne attendue** tant que la question est chez elle. Pas pour la punir. Pour regarder au bon endroit.`,
        `**Et si l’on attend quelqu’un du dehors,** un fournisseur, une administration, on note qui, et le jour où l’on rappelle.`,
      ], after: [
        `Ce seul changement déplace la discussion du lundi, comme vous allez le voir avec les chaussettes, un peu plus bas.`,
      ] },
      { heading: 'Six magasins, une seule liste d’ouverture', body: [
        `Lever le rideau. Allumer. Compter le fond de caisse. Vérifier la chambre froide. Ces gestes ne sont pas des projets. Ils reviennent, tous les jours, partout, et ils s’oublient le jour où la personne habituelle est absente.`,
        `Exemple construit : 6 magasins, 8 points à l’ouverture, 6 × 8 = 48 petites vérifications chaque matin. Personne ne lira 48 lignes. **On veut voir une seule chose à 9 heures : quel magasin n’a pas fini, et sur quel point il bute.**`,
      ], list: [
        `**Un modèle, et des copies par lieu.** Changez une ligne dans le modèle, et les six magasins l’ont demain matin. Sans imprimer, sans écrire dans le groupe.`,
        `**Un point propre à un lieu reste chez lui.** Le magasin qui a un monte-charge a une neuvième ligne. Les autres non.`,
        `**La liste d’hier garde son ancienne forme.** Sinon on accuse quelqu’un d’avoir oublié un point qui n’existait pas encore.`,
        `**« Pas possible » est une réponse,** à côté de « fait ». Une ampoule grillée ouvre une tâche pour quelqu’un, tout de suite.`,
        `**Une ouverture et une fermeture courtes.** Une ligne que tout le monde coche les yeux fermés ne vérifie plus rien. Retirez-la.`,
      ] },
      { heading: 'Le contrôle de février, et sa suite', body: [
        `Une chose toute simple : vérifier l’éclairage de secours du magasin tous les 30 jours. À quelle fréquence ce contrôle est vraiment exigé chez vous, cela se demande à qui de droit ; ici, 30 est un exemple.`,
        `C’était prévu le lundi 1er février 2027. C’est fait le mardi 9, avec 8 jours de retard. **Quand tombe le suivant ? Il y a au moins quatre bonnes réponses, et l’outil doit savoir laquelle est la vôtre.** Dans cette société construite, on se repose le vendredi et le samedi.`,
      ], visual: 'revient', after: [
        `**Depuis la date prévue :** 3 mars, 4 avril au lieu du vendredi 2, 2 mai, 1er juin. Le retard ne contamine pas la suite, et le glissement d’avril n’a pas fait bouger le 2 mai. C’est la règle de ce qui doit garder son calendrier. **Depuis le jour où c’est fait :** 11 mars, 11 avril au lieu du samedi 10, 10 mai, 9 juin. C’est la règle de ce qui s’use en servant, un filtre par exemple. Ces dates-là sont une prévision : si le contrôle d’avril est vraiment fait le 11, le suivant passe au 11 mai.`,
        `**Le premier dimanche du mois** se retient sans agenda : 7 mars, 4 avril, 2 mai, 6 juin. **Le dernier jour ouvré** ferme le mois : 28 février, 31 mars, 29 avril parce que le 30 est un vendredi, 31 mai.`,
        `Une règle de plus, et elle évite bien des colères : **si le contrôle de février n’est pas fait, n’en créez pas un deuxième derrière lui.** On n’étend pas un drap propre sur un drap mouillé. Une seule ligne, « en retard depuis le 1er février », dit la vérité. Quatre lignes identiques disent que plus personne ne lit.`,
        `Les agendas connaissent ce sujet. La [RFC 5545](${L.ical}), le format standard des calendriers, prévoit des tâches avec une date limite et quatre états, et range la répétition dans une règle à part. Elle tranche même un piège : une date qui n’existe pas, comme le 30 février, est ignorée et ne compte pas. « Tous les 30 du mois » oublie donc février. Et si le rappel part d’un serveur la nuit, assurez-vous que quelqu’un le sait quand il ne part pas : [le rapport de nuit jamais parti](${L.nuit}).`,
      ] },
      { heading: 'Une preuve, quand elle sert à quelqu’un', body: [
        `Certaines tâches se croient sur parole. D’autres non : un joint changé, une température relevée, une livraison reçue. La preuve sert à la personne suivante, à un client, à un contrôle qualité. **Elle ne sert pas à vérifier que quelqu’un était bien là.**`,
      ], list: [
        `**Une photo,** prise dans l’application, avec l’heure notée par l’outil. Pas une image de la semaine passée retrouvée dans la galerie.`,
        `**Une mesure,** avec ses bornes. « 4 °C » passe. « 40 °C » fait demander : vraiment ?`,
        `**Une signature** du client, seulement quand elle évite une discussion.`,
        `**Rien du tout,** pour tout le reste. Photographier un sol lavé tous les matins fatigue, et personne ne regarde.`,
      ], after: [
        `Et la vérification ? Une autre personne ouvre le résultat et dit « oui » ou « à reprendre, voici pourquoi ». Réservez cela à ce qui coûte cher à refaire. Un travail rendu avec une phrase claire revient propre. Rendu avec « non », il revient pareil.`,
      ] },
      { heading: 'Lundi matin, vingt-quatre chaussettes', body: [
        `La réunion du lundi. À l’écran, les retards, triés par personne assignée. Le stock en a huit, tout le monde se tourne vers le stock. C’est humain. C’est peut-être la mauvaise liste.`,
        `Exemple construit : 24 tâches en retard, cinq rôles. Pour chacune, on sait à qui elle est assignée, **qui l’on attend aujourd’hui,** depuis combien de jours, et si un client patiente. Les tâches ne changent pas. **Changez seulement la façon de les ranger.**`,
      ], visual: 'attente', after: [
        `Par personne assignée, le stock est devant avec 8 tâches, puis l’atelier avec 7. Par personne attendue, tout bascule : **12 des 24 attendent une réponse de la personne responsable,** celle-là même qui trouve que cela n’avance pas. Sur les 8 tâches du stock, 6 attendent quelqu’un d’autre. Sur l’ensemble, 16.`,
        `Par âge, 6 ont plus de 10 jours. Avant de les relancer, demandez si elles servent encore. Une tâche de 21 jours que personne n’a réclamée a peut-être fini de vivre. Par client, 13 tâches concernent une personne au bout du fil. Commencez par elles.`,
        `Ce n’est le procès de personne. Une personne responsable reçoit des questions de partout, et une question n’a pas l’air d’une tâche. **Changez la liste que vous regardez le lundi, pas les gens.** Si vous voulez ces nombres sur un écran, avec une définition écrite pour chacun, voyez [le tableau de bord](${L.tableau}).`,
      ] },
      { heading: '480 sonneries pour 40 nouvelles', body: [
        `Au début, l’outil prévient de tout. On coupe le son la première semaine. La deuxième, on rate la seule alerte qui comptait.`,
        `Une journée construite : 12 personnes, 40 événements. Tâche créée, commentaire, fichier, date déplacée, terminée, vérifiée. Chacun est écrit avec son auteur et les deux à quatre personnes concernées ; 5 sont urgents, 9 arrivent hors des heures de travail. **Ajoutez les règles une à une, et écoutez le silence revenir.**`,
      ], visual: 'sonne', after: [
        `Tout le monde reçoit tout : 40 × 12 = 480 alertes, 40 chacun. Les seules personnes concernées : 120. On ne prévient pas la personne de ce qu’elle vient de faire : 92. Le reste, non urgent, attend dans un résumé à 8 heures : **20 alertes pour toute l’équipe, dont 8 urgentes et 12 résumés.** Environ 2 par personne. Un résumé compte pour une alerte, par personne qui a quelque chose dedans.`,
        `Et la règle de nuit ? Seule, elle retient ce qui n’est pas urgent jusqu’au matin, et l’on passe de 480 à 408. Avec le résumé, elle n’enlève plus rien : le résumé a déjà vidé la nuit. **Dans tous les cas, les 5 événements urgents partent tout de suite.** C’est à cela que l’on reconnaît une bonne règle : elle enlève le bruit, jamais l’alarme.`,
        `Un détail technique qui surprend. Un téléphone posé longtemps sans servir économise sa batterie : la [documentation d’Android](${L.doze}) explique que le mode Doze reporte le réseau, les synchronisations et les alarmes ordinaires des applications. Essayez donc un rappel sur un téléphone oublié sur une table, pas dans votre main. Quel canal pour quel message, et pourquoi certains n’arrivent pas : [les notifications d’une application](${L.notifications}).`,
      ] },
      { heading: 'Trois personnes, trois écrans', body: [
        `Une application de gestion des tâches pour une équipe se juge à ce qu’elle ne montre pas.`,
      ], list: [
        `**La personne qui fait** voit aujourd’hui. Trois lignes. Un gros bouton pour dire « fait », un petit pour dire « je bloque ». Demain est plus bas, si elle veut.`,
        `**Le ou la responsable** voit ce qui est coincé, et surtout ce qui l’attend. Pas l’activité de chacun minute par minute.`,
        `**La direction** voit les promesses en retard pour un client. Une dizaine de lignes, pas trois cents.`,
        `**La personne qui a demandé** voit où en est sa demande, sans appeler. C’est elle qui téléphonait, avant.`,
      ], after: [
        `Même corde, quatre fenêtres. Personne n’est obligé de connaître l’outil entier pour s’en servir.`,
      ] },
      { heading: 'Congé, maladie, départ : le linge des absents', body: [
        `Quelqu’un tombe malade mardi. Ses neuf tâches restent accrochées à son nom, et l’on découvrira la troisième dans quinze jours, par un client.`,
      ], list: [
        `**Une absence connue :** l’outil montre avant le départ ce qui tombera pendant. On confie, on repousse, on annule. Trois boutons.`,
        `**Une absence soudaine :** quelqu’un d’autorisé répartit la liste. Chaque tâche garde son histoire, la personne qui reprend ne recommence pas.`,
        `**Un départ :** plus aucune tâche, plus aucune répétition ne porte ce nom. La règle « tous les lundis » d’une personne partie est une tâche fantôme.`,
        `**Au retour,** les tâches non finies reviennent, ou non. On demande.`,
      ], after: [
        `Les congés eux-mêmes, avec leurs soldes et leurs validations, vivent dans un autre logiciel ; voici [une liste vérifiée de logiciels RH](${L.rh}). L’application de tâches a seulement besoin de savoir qui est là.`,
      ] },
      { heading: 'Écran fêlé, gants, sous-sol', body: [
        `Le test ne se fait pas au bureau. Il se fait dans une réserve, avec un téléphone de trois ans, une vitre fendue, des gants, et une barre de réseau qui hésite.`,
      ], list: [
        `**Des boutons que l’on touche sans viser.** Une seule action par écran.`,
        `**La liste du jour est déjà dans le téléphone.** On l’ouvre, on coche, on photographie. L’envoi se fait plus tard.`,
        `**L’écran dit la vérité :** « noté ici, pas encore envoyé ». Jamais un « fait » qui n’a rien quitté.`,
        `**Rien ne part deux fois,** même si l’on appuie trois fois par impatience.`,
      ], after: [
        `Côté web, la [documentation de MDN](${L.sync}) décrit la synchronisation en arrière-plan : dès que le réseau revient, le navigateur réveille l’application pour envoyer ce qui attendait. Elle précise qu’il peut réessayer un nombre limité de fois. Il faut donc aussi envoyer à la prochaine ouverture, et le montrer.`,
        `**Et si deux personnes ferment la même tâche, l’une en bas, l’autre au bureau ?** On garde les deux gestes, avec leurs heures. Même résultat : la tâche est close, une fois. Résultats contraires, « fait » et « impossible » : une personne tranche. L’outil ne choisit pas en silence. Le mécanisme complet est dans [une application qui marche hors ligne](${L.horsligne}). Pour des équipes qui réparent sur place, avec des pièces et des bons de travail, voyez [le technicien reparti sans la pièce](${L.technicien}) et [les logiciels de GMAO](${L.gmao}).`,
      ] },
      { heading: 'Écrire en arabe, lire en français, parler comme on parle', body: [
        `Au magasin, on écrit en français. À l’atelier, on lit l’arabe. Les messages vocaux mélangent les deux dans la même phrase. Personne ne devrait avoir à s’adapter pour que l’outil marche.`,
      ], list: [
        `**Chacun choisit la langue de son écran.** Les boutons suivent, de droite à gauche en arabe.`,
        `**Le texte de la tâche reste comme il a été écrit.** Une traduction peut s’afficher dessous, marquée comme traduction.`,
        `**Les modèles existent dans les deux langues,** relus par une personne. « Vérifier le joint » ne se devine pas.`,
        `**La recherche trouve « facture » et « فاتورة »,** avec ou sans accents, avec ou sans hamza.`,
        `**Lire à voix haute.** Un haut-parleur à côté de chaque ligne aide les mains prises et les yeux fatigués.`,
      ], after: [
        `Les pièges d’affichage, de chiffres et de dates sont dans [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'La tâche qui naît toute seule, et qui s’en va toute seule', body: [
        `C’est ici qu’un logiciel de gestion des tâches relié à votre système devient autre chose qu’une liste. Un événement arrive dans l’ERP ou le CRM, et la tâche apparaît, déjà remplie.`,
      ], list: [
        `**Un paiement attendu n’est pas arrivé.** Une tâche s’ouvre pour la personne qui suit ce client. Le paiement arrive le soir ? La tâche se ferme, avec la raison.`,
        `**Un article passe sous son seuil.** « Commander douze spots », liée à l’article et au fournisseur.`,
        `**Un contrat se termine dans 60 jours.** La tâche arrive tant qu’il reste le temps d’en parler.`,
        `**Une commande change après validation.** L’atelier reçoit une tâche, pas un courriel de plus.`,
      ], after: [
        `Trois règles. **Un événement crée une tâche, une seule,** même si le système le répète cinq fois. **Quand la raison disparaît, la tâche disparaît,** sinon on relance un client qui a payé hier. **Et l’on peut dire « pas cette fois »,** pour que la machine n’insiste pas demain. Comment brancher les systèmes que vous avez déjà : [relier un logiciel existant](${L.integrer}). Quels travaux automatiser d’abord : [par où commencer](${L.automatisation}). Et si vous cherchez encore où ranger vos clients, voici [les logiciels de CRM](${L.crm}).`,
      ] },
      { heading: 'L’IA tend le linge. Vous mettez la pince', body: [
        `Elle est utile là où l’on recopie. Elle est dangereuse là où l’on promet.`,
      ], list: [
        `**Elle propose une tâche** à partir d’un message ou d’un compte rendu : un verbe, un résultat, un nom possible, une date possible. Elle laisse vide ce qu’elle n’a pas trouvé, au lieu d’inventer.`,
        `**Elle rapproche les doublons.** « Appeler le menuisier » et « voir avec Walid pour le bois », est-ce la même chose ? Elle demande.`,
        `**Elle prépare le résumé de 8 heures :** ce qui vous attend, ce qui est en retard pour un client, ce qui a bougé.`,
        `**Elle trouve.** « Qu’est-ce qu’on avait décidé pour l’enseigne ? » avec le lien vers la tâche.`,
      ], after: [
        `**Une personne confirme le nom et la date, chaque fois.** Et l’IA ne note pas les gens. Ni score, ni classement, ni « personne la plus productive du mois ». Un modèle qui lit des retards ne sait pas que douze d’entre eux attendaient une réponse de la personne responsable. Vous, si.`,
      ] },
      { heading: 'Ce qu’il ne faut pas compter', body: [
        `Comptez le nombre de tâches terminées par personne, et vous en aurez beaucoup. On coupera « refaire la vitrine » en onze morceaux. On prendra les faciles. La difficile restera au fond de la bassine, et le graphique montera.`,
        `Mesurez plutôt la corde.`,
      ], preOrdered: [
        `**Le temps entre la demande et la première réponse.** Un oui, un non, une question. Le silence est ce qui coûte.`,
        `**Les tâches rendues, avec leurs raisons.** Cinq fois « pas la clé du dépôt » ? Faites faire une clé.`,
        `**Les tâches qui attendent quelqu’un,** et depuis combien de jours. Par question, pas par personne.`,
        `**Les dates promises qui ont tenu.** Celles qui ont changé avec un accord comptent comme tenues.`,
      ], after: [
        `Quatre nombres pour l’équipe entière. **Si un nombre sert à classer des gens, il cessera de dire la vérité.**`,
      ] },
      { heading: 'Pour que l’outil vive encore après trois semaines', body: [
        `L’enthousiasme du premier dimanche ne prouve rien. Voici ce qui use une application, et ce que l’on peut y faire. Ce sont des conseils, pas des statistiques.`,
      ], list: [
        `**On tape deux fois.** La tâche est dans l’outil et dans le cahier. Choisissez, puis fermez l’autre. Vraiment.`,
        `**Trop de champs.** Retirez tout ce que personne n’a relu depuis dix jours.`,
        `**La direction continue en message vocal.** L’équipe suit ce que vous faites, pas ce que vous annoncez. Un vocal ? Transformez-le vous-même en tâche, devant tout le monde.`,
        `**Tout le monde commence le même jour.** Commencez par une équipe et une seule sorte de tâches. Les autres viendront demander.`,
        `**Personne ne nettoie.** Une fois par semaine, dix minutes : on ferme, on rend, on supprime. Une corde pleine de vieux linge ne sert plus.`,
        `**Rien de bon n’arrive à la personne qui coche.** Montrez-lui ce qu’elle y gagne : moins d’appels, plus de « tu l’as fait ? ».`,
      ], after: [
        `Une règle simple tient tout le reste : **si ce n’est pas sur la corde, ce n’est pas promis.** Elle vaut pour l’équipe. Elle vaut pour la personne qui dirige, aussi.`,
      ] },
      { heading: 'Suivre le travail, pas les gens', body: [
        `La même application peut aider une équipe ou l’étouffer. La différence tient en quelques choix, faits avant la première ligne de code.`,
      ], list: [
        `**Pas de localisation.** On sait que le joint est changé. On ne sait pas où était la personne à 11 h 20.`,
        `**Pas de classement,** pas de courbe individuelle affichée au mur.`,
        `**L’heure d’une photo date le travail.** Elle ne mesure pas une pause.`,
        `**Le soir et le week-end, l’outil se tait,** sauf ce que vous avez décidé ensemble d’appeler urgent.`,
        `**Chaque personne voit ce qui est gardé sur elle,** et les vieilles tâches s’effacent selon une règle écrite.`,
      ], after: [
        `Ce que vous avez le droit de garder, de regarder ou d’envoyer après les heures de travail relève du règlement de votre entreprise et de votre conseil juridique. Posez la question avant de construire. L’endroit où ces données dorment est une autre décision : [serveur en Algérie ou en Europe](${L.heberger}).`,
      ] },
      { heading: 'Franchement, ne construisez pas si…', body: [
        `Les applications existantes font très bien le cas général. Des listes, des dates, des rappels, un commentaire : c’est résolu.`,
      ], list: [
        `**Vous êtes peu nombreux et proches.** Une feuille au mur, un stylo attaché par une ficelle.`,
        `**Vos tâches ressemblent à celles de tout le monde.** Essayez deux outils existants avec dix vraies tâches, en arabe et en français, sur le téléphone le plus vieux de l’équipe.`,
        `**Le vrai problème est une décision qui n’est pas prise.** Aucune application ne dira oui à votre place.`,
        `**Personne ne s’occupera de l’outil.** Il lui faut une personne, une heure par semaine.`,
      ], after: [
        `**Construisez quand les tâches naissent de votre propre système.** Quand votre métier a sa preuve à lui. Quand vos lieux et vos rôles ne rentrent dans aucune case. Ou quand l’application est le produit que vous allez vendre. Avant tout cela, faites un essai qui ne coûte qu’une feuille : pendant une semaine, notez chaque demande avec un nom, une date et un résultat. Comptez celles qui tiennent.`,
      ] },
      { heading: 'Utiliser, relier, construire', body: [
        `Trois chemins. Arrêtez-vous un instant sur le deuxième.`,
      ], list: [
        `**Utiliser** un outil de gestion des tâches existant. Vérifiez trois choses avant de vous engager : l’export complet, l’arabe sur le téléphone, le travail sans réseau.`,
        `**Relier.** L’outil de tâches vous va, mais il ignore vos commandes. Un pont crée la tâche quand la commande change, et la ferme quand c’est réglé. Peu de code, et une vraie différence.`,
        `**Construire,** seul ou à l’intérieur du logiciel que votre équipe ouvre déjà. Une tâche affichée dans la fiche de la commande n’a pas besoin d’une application de plus.`,
      ], after: [
        `Vous voulez en faire un produit pour un métier, les syndics, les cliniques, les chaînes de magasins ? Alors chaque client doit rester chez lui, avec ses modèles et ses équipes : [construire un SaaS](${L.multi}).`,
      ] },
      { heading: 'Avancer par preuves, avec une vraie équipe', body: [
        `Une étape, une preuve. Si la preuve ne vient pas, on s’arrête et l’on corrige.`,
      ], preOrdered: [
        `**Une vraie équipe, une vraie tâche qui revient, leurs propres téléphones.** L’ouverture d’un magasin, par exemple. Preuve : la liste est faite chaque matin sans que personne ne la réclame.`,
        `**Du message à la tâche.** Preuve : vos demandes d’une journée entrent dans l’outil sans être retapées, et chacune a un nom.`,
        `**Accepter, refuser, rendre.** Preuve : une tâche est refusée avec sa raison, et la personne qui l’a demandée l’a su tout de suite.`,
        `**Attendre quelqu’un.** Preuve : une question arrive chez la bonne personne, et la réponse fait repartir la tâche.`,
        `**Les répétitions.** Preuve : une tâche faite en retard, un vendredi, une fin de février, et la date suivante est celle que vous aviez écrite.`,
        `**Sans réseau.** Preuve : deux téléphones coupés ferment la même tâche, et rien n’est perdu ni doublé.`,
        `**Les alertes.** Preuve : une journée comptée, et l’équipe a gardé le son.`,
        `**Le lien avec l’ERP ou le CRM.** Preuve : un événement envoyé cinq fois crée une tâche, et le paiement reçu la ferme.`,
        `**La liste du lundi,** par personne attendue. Preuve : la réunion commence par des réponses.`,
      ], after: [
        `La première preuve suffit pour savoir si vous devez continuer.`,
      ] },
      { heading: 'Pour la personne qui tient l’informatique', body: [
        `À lire avant de dire oui à « une petite application de tâches ».`,
      ], list: [
        `**La tâche est une machine à états, avec son historique.** Proposée, acceptée, en attente de quelqu’un, finie, vérifiée, rendue, annulée. On ajoute des lignes, on n’écrase pas.`,
        `**Un seul champ pour la personne responsable,** obligatoire. Un autre pour la personne attendue. Deux questions différentes.`,
        `**La règle de répétition vit à part de ses occurrences.** Changer la règle ne réécrit pas le passé. Une occurrence ouverte bloque la suivante.`,
        `**Un fuseau horaire et un calendrier ouvré,** jours fériés compris, dans une table que quelqu’un tient à jour.`,
        `**Une création idempotente :** chaque événement de l’ERP porte une clé, et la même clé ne crée jamais deux tâches.`,
        `**Une boîte d’envoi et une file pour les alertes.** La tâche et l’alerte s’enregistrent ensemble, l’envoi suit, avec reprise. Le résumé est un travail planifié et surveillé.`,
        `**Des règles de conflit écrites** pour le hors-ligne, champ par champ. « Le dernier gagne » ne convient pas pour « fait » contre « impossible ».`,
        `**Des droits par équipe, par lieu et par client,** vérifiés sur le serveur, pas seulement cachés à l’écran.`,
        `**La recherche en arabe et en français,** sans accents ni hamza, avec le texte d’origine affiché.`,
        `**Les pièces jointes à part,** réduites avant l’envoi, reprises après une coupure.`,
        `**Un journal d’audit et un export** que l’on peut ouvrir ailleurs.`,
      ], after: [
        `Rien d’exotique : une base relationnelle, une interface de programmation, une file de travaux, une application mobile avec sa base locale. La difficulté n’est pas dans les outils. Elle est dans les règles.`,
      ] },
      { heading: 'Une page à envoyer, la même à tout le monde', body: [
        `Remplissez-la avec une personne qui fait le travail, pas seulement avec celles qui le donnent.`,
      ], preOrdered: [
        `**Ce qui s’est perdu le mois dernier.** Trois histoires vraies, en deux lignes chacune.`,
        `**Qui :** combien de personnes, combien de lieux, qui donne du travail à qui.`,
        `**Par où arrivent les demandes aujourd’hui :** voix, message, téléphone, réunion, logiciel.`,
        `**Ce que « fait » veut dire** pour vos trois tâches les plus courantes.`,
        `**Ce qui revient :** la liste, et pour chaque ligne, depuis la date prévue ou depuis le jour fait.`,
        `**Votre semaine de travail,** et ce que l’on fait d’une date qui tombe un jour de repos.`,
        `**Les preuves utiles,** et à qui elles servent.`,
        `**Ce qui est urgent,** combien à la fois, et qui peut le dire.`,
        `**Les logiciels en place,** et les événements qui devraient créer une tâche.`,
        `**Les téléphones :** les vôtres ou les leurs, quel âge, quel réseau.`,
        `**Les langues,** à l’écrit et à la voix.`,
        `**Ce que l’on ne veut pas :** localisation, classement, messages la nuit.`,
        `**La première preuve,** avec le nom de l’équipe qui essaiera.`,
      ], after: [
        `Pour transformer cette page en document que l’on peut chiffrer et comparer, voyez [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application de gestion des tâches en Algérie', body: [
        `Cette page ne classe personne. Et disons ce que nous ne savons pas : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une application de tâches.** Voici des listes avec leurs sources, pour savoir à qui écrire.`,
      ], list: [
        `**Une application sur les téléphones de l’équipe :** les [entreprises de développement mobile](${L.mobileList}).`,
        `**Un outil relié à votre ERP, à votre mesure :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Un produit à vendre à un métier :** le [développement de SaaS](${L.saasList}).`,
      ], after: [
        `Puis posez les mêmes sept questions à chacune, à la nôtre comme aux autres.`,
      ], ordered: [
        `**« Voici un vrai message vocal. Montrez-moi comment il devient une tâche. »** Comptez les gestes.`,
        `**« La personne refuse. Qui le sait, et quand ? »**`,
        `**« Un contrôle prévu le 1er février est fait le 9. Quelle est la prochaine date ? »** La bonne réponse commence par une question.`,
        `**« Coupez le réseau sur deux téléphones, fermez la même tâche sur les deux, puis rallumez. »**`,
        `**« Combien d’alertes recevrai-je un jour comme hier ? »** Un nombre, pas un sourire.`,
        `**« Cette tâche est en retard. Montrez-moi qui l’on attend. »**`,
        `**« Dans notre cas, que faudrait-il ne pas construire ? »**`,
      ] },
      { heading: 'Symloop : venez avec le message que personne n’a fait', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et [des systèmes d’IA](${L.ai}), dont des IA privées, sur les serveurs du client ou en Europe.`,
        `Sa façon de travailler, en quatre pinces.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les états d’une tâche, les règles de répétition, les alertes, et ce que l’on ne fera pas.`,
        `**Une démonstration toutes les deux semaines.** Donnez le téléphone à la personne qui fera les tâches, et regardez sans rien dire.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, sur l’effacement des vieilles tâches par exemple, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}) avec trois demandes de la semaine dernière qui se sont perdues, sans les noms. Dites où elles ont été lancées, et quand vous l’avez découvert. Et si une feuille au mur vous suffit, prenez la feuille.`,
      ] },
      { heading: 'Questions que l’on pose avant de tendre la corde', faq: [
        { q: 'Existe-t-il une application de gestion des tâches gratuite ?', a: `Oui, il en existe, et pour une personne seule ou une petite équipe dans la même pièce, elles suffisent. Avant d’y mettre toute une société, regardez les limites de la version gratuite : nombre de personnes, historique, export, arabe, travail sans réseau. Un outil à vous se justifie quand les tâches naissent de votre propre système, ou quand votre métier demande sa preuve à lui.` },
        { q: 'Comment organiser les tâches d’une équipe, étape par étape ?', a: `Choisissez une équipe et une seule sorte de tâches. Écrivez ce que « fait » veut dire. Donnez à chaque tâche un nom, un résultat et une date. Laissez la personne accepter ou refuser. Limitez ce qui est ouvert en même temps. Une fois par semaine, regardez les retards par personne attendue, et répondez aux questions qui bloquent. Ensuite seulement, ajoutez une deuxième sorte de tâches.` },
        { q: 'Un groupe de messagerie ne suffit-il pas ?', a: `Pour parler, si. Pour promettre, non : un message ne dit pas toujours qui, ni pour quand, et il remonte hors de l’écran. Dans notre matin construit, 9 demandes sur 18 messages, et une seule avait un nom, une date et un résultat. Gardez le groupe pour les nouvelles et les photos, et faites une tâche de ce qui doit être fait.` },
        { q: 'Un logiciel de tâches pour les employés, est-ce de la surveillance ?', a: `Cela dépend de ce que l’on y met. Suivre une tâche n’oblige pas à suivre une personne : pas de localisation, pas de classement, pas de score. Ce que vous avez le droit de garder, de regarder ou d’envoyer en dehors des heures de travail se demande à un avocat ou une avocate, et s’écrit dans le règlement de l’entreprise. Demandez avant de construire.` },
        { q: 'Comment gérer les tâches répétées sans doublons ?', a: `Écrivez la règle à part : tous les 30 jours depuis la date prévue, depuis le jour où c’est fait, le premier dimanche, ou le dernier jour ouvré. Dites ce que devient une date qui tombe un jour de repos. Et tant que la dernière n’est pas faite, n’en créez pas une autre : une seule ligne, « en retard depuis », vaut mieux que quatre lignes identiques.` },
        { q: 'L’application marche-t-elle sans internet ?', a: `Elle peut, si la liste du jour est gardée dans le téléphone et si les gestes y sont notés avant d’être envoyés. Exigez que l’écran distingue « noté ici » et « envoyé ». Essayez avec deux téléphones coupés qui ferment la même tâche : au retour du réseau, on doit retrouver les deux gestes, et une personne tranche s’ils se contredisent.` },
        { q: 'Peut-on avoir une application de gestion des tâches en arabe ?', a: `Oui. Chaque personne choisit la langue de ses écrans, et l’arabe se lit de droite à gauche jusque dans les boutons et les dates. Le texte d’une tâche reste comme il a été écrit, avec une traduction dessous si on le souhaite. Faites relire les modèles par une personne du métier, et essayez la recherche dans les deux langues.` },
        { q: 'Quelle différence avec un logiciel de gestion de projet ?', a: `Une tâche est une promesse à court terme : un nom, une date, un résultat. Un projet, c’est beaucoup de tâches qui dépendent les unes des autres, avec une charge, un temps passé et un reste à faire. Si vos journées se jouent entre plusieurs chantiers et les mêmes personnes, lisez plutôt [comment gérer plusieurs projets en même temps](${L.projets}).` },
        { q: 'Comment relier les tâches à l’ERP ou au CRM ?', a: `Commencez par un seul événement, par exemple un paiement attendu qui n’arrive pas. Il crée une tâche, liée au client, et une seule même s’il est envoyé plusieurs fois. Quand le paiement arrive, la tâche se ferme avec sa raison. Votre logiciel n’a pas d’interface de programmation ? Un export régulier peut suffire pour commencer.` },
        { q: 'Comment faire pour que l’équipe l’utilise vraiment ?', a: `Commencez petit, avec une tâche qui revient et que tout le monde connaît. Demandez trois choses, pas dix. Laissez refuser. Fermez l’ancien cahier. Et servez-vous-en vous-même : quand la direction envoie encore son travail en message vocal, l’équipe suit la voix, pas l’outil.` },
        { q: 'Que peut faire l’IA dans un outil de gestion des tâches ?', a: `Proposer une tâche à partir d’un message, d’une note vocale ou d’un compte rendu, rapprocher deux tâches qui se ressemblent, préparer un résumé du matin. Une personne confirme toujours le nom et la date. L’IA ne devrait ni noter ni comparer les gens : elle voit un retard, elle ne voit pas la réponse que l’on attendait.` },
        { q: 'Que préparer avant de contacter une société ?', a: `Trois demandes qui se sont perdues le mois dernier. La liste de ce qui revient chaque semaine et chaque mois. Le nombre de personnes et de lieux. Le téléphone le plus ancien de l’équipe. Les logiciels déjà en place. Ce que « fait » veut dire pour votre tâche la plus courante. Et le nom de l’équipe qui essaiera la première.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une tâche, c’est une promesse entre deux personnes.' },
      { after: 9, text: 'Vous venez de relancer la personne qui vous attend.' },
      { after: 13, text: 'Changez la liste que vous regardez le lundi, pas les gens.' },
    ],
    cta: { eyebrow: 'Votre équipe, vos lieux, vos règles', title: 'Quelle demande s’est perdue cette semaine ?', body: 'Écrivez-nous avec trois demandes qui sont tombées de la corde : où elles ont été lancées, et quand vous l’avez découvert. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux/', kind: '2027', name: 'Agenda partagé : la case vide, la salle, les deux heures' },
      { href: L.projets, kind: 'Projets', name: 'Plusieurs projets, les mêmes personnes' },
      { href: L.notifications, kind: 'Alertes', name: 'Quel canal pour quel message' },
      { href: L.transcription, kind: 'Réunions', name: 'Du compte rendu aux tâches' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Travailler quand le réseau tombe' },
      { href: L.automatisation, kind: 'Automatiser', name: 'Par quelles tâches commencer' },
      { href: L.roles, kind: 'Droits', name: 'Qui voit quoi, qui change quoi' },
    ] },
  },
  en: {
    kind: 'Companies, shops, teams · Algeria · 2027',
    title: 'Task management app in Algeria (2027): who does what, by when, and what “it’s done” really means',
    dek: 'A request thrown into the group on a Sunday. Four people read it. On Thursday, nothing. Nobody was slow: a name was missing, or a date, or an answer people were expecting from you. Here is how a task stays on the line, from the voice message to the work that has been checked.',
    publishedAt: 'December 2026', readTime: '30 min read', author: 'Symloop', about: ['Task management app', 'Task management software', 'Team task app', 'Task tracking app', 'Task management for employees', 'Recurring tasks', 'Opening and closing checklists', 'Task reminders', 'Offline task app', 'Task management in Algeria'],
    intro: [
      `**A task management app answers one question: who promised what, to whom, by when?** If you searched for task management software, you probably already have a messaging group, a spreadsheet, a notebook, and the feeling that everything still goes through you.`,
      `You run a company of 10 to 200 people and you hand out work by voice message. Or you look after several shops, with the same things to redo every week. Or you have to prove that a check was done. Or somebody has asked you, in the IT department, for “a small tasks application” linked to the ERP. Or you want to create a team task app for one particular trade. This page is for you.`,
      `**For one person, or a team of four in the same room, a sheet on the wall or an existing free application is enough.** Keep your money. The rest is about teams that do not see each other all day. One clarification: watching people, their phones or their hours, or writing to them outside work, are questions to be answered by a lawyer, or by your company’s own rules. We do not answer them. All the examples with numbers are constructed. The pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'Thursday, 4 pm: “But I said it in the group”', body: [
        `The pharmacy client is on the phone. They have been waiting for their signed quote since Sunday. You open the group, you scroll up, you find your message. There it is, perfectly clear, with four little read marks.`,
        `You ask around. The first person thought the second was dealing with it. The second saw the third reply with a thumbs up. The third was saying thank you for the photo above. The fourth was on a site and meant to read it again in the evening. **Four people read it, and each of them believed another was doing it.**`,
      ], after: [
        `An invented scene. But look for the slow person: there is none. Look for the one acting in bad faith: there is none either. The request fell between four balconies, like a shirt that nobody pegged.`,
      ] },
      { heading: '“It’s done”: four truths for two words', body: [
        `On the terrace of an apartment building, laundry has four states, and nobody confuses them. It is on the line. It is dry. It has been looked over, no forgotten stain. It is folded, in the right basket, with the right person. At the office, all four are called “it’s done”.`,
      ], list: [
        `**“I have started.”** It is on the line. It is still wet.`,
        `**“I have finished my part.”** The quote is written. It is asleep in a folder.`,
        `**“Somebody has checked it.”** The prices are right, the signature is there.`,
        `**“The person who asked has what they wanted.”** The client is holding the quote.`,
      ], after: [
        `Teams that build software met the same problem. Their [Scrum Guide](${L.scrum}) asks for a “Definition of Done”: a formal description of the state of the work when it meets the quality required. The idea works just as well for a shop window or a till. **Write down once what “done” means, and a good many Thursday arguments lose their subject.**`,
      ] },
      { heading: 'A task is a promise between two people', body: [
        `One asks. One does. And both know what the result will look like. Take one of them away, and only a wish is left. A task tracking app needs just five things to hold that promise.`,
      ], preOrdered: [
        `**One name. Not two.** With two names, each looks at the other. Anyone who helps is written elsewhere, as a helper.`,
        `**A verb and a result.** “Shop window” is not a task. “Window cleaned, this month’s prices on display” is one.`,
        `**A date, with an hour if it matters.** A day that a calendar can place.`,
        `**The person who will say yes.** It can be the one who asked. There may be nobody, if the task is small.`,
        `**The link with the real world:** the order, the client, the shop, the machine. One tap, and you are there.`,
      ], after: [
        `That is all. No colour to choose, no category, no stars. **Every extra field is a reason to go back to the voice message.** The tool already knows the rest: the time, the author, the shop a person is registered in.`,
      ] },
      { heading: 'Nine requests on the line, and the wind picks up', body: [
        `Take one morning, constructed for the example. A company that fits out shops, one group, 18 invented messages. Nine ask for nothing: a hello, a photo, a thank you. The other nine ask for something.`,
        `Three possible pegs: the name of one single person, a date or an hour, a result that can be seen. **Press to require a peg. Watch the sheets that slip.**`,
      ], visual: 'messages', after: [
        `Require a name, and 5 requests hold out of 9. A date: 4. A result: 5. A name and a date: 2. **All three together: just 1.** “Someone should call the supplier” names nobody. “Before the weekend” is not a date: Thursday evening or Friday morning, each person has their own.`,
        `One might think that a message sent to a group sends everybody to sleep. We looked, and the answer is less simple. In [a study carried out in an American company](${L.mail}), 96 people picked at random received a request by email, alone, in groups of four or in groups of eight. The authors expected fewer replies in the groups. They found no significant difference. Their paper also cites an earlier study, which did find one. **So the group is not always the culprit. What is missing is the name:** without it, you do not even know whom to ask again.`,
      ] },
      { heading: 'From the voice message to the task, with nothing retyped', body: [
        `You will not stop sending voice messages. You are driving, you are carrying a box, an idea comes to you on the stairs. So the tool has to start from there.`,
      ], list: [
        `**From a message.** Press on it, choose “make it a task”. The text is reused. Is a name missing? The tool asks for it, and for nothing else.`,
        `**From a voice message.** It is transcribed, a task is suggested, the sound stays attached. “Fifteen” or “fifty” is settled by listening again.`,
        `**From a photo.** The broken handle, the empty shelf. Take the picture, say three words, choose a person.`,
        `**From a meeting.** The minutes say “Karim calls the supplier back on Monday”. That line becomes a task, and the task keeps the way back to the sentence. See [transcribing meetings](${L.transcription}).`,
      ], after: [
        `In all four cases, **a person confirms the name and the date before the task leaves.** Two seconds. That is the peg, and a machine does not do the pegging for you.`,
      ] },
      { heading: 'An application where nobody can say no is a list of wishes', body: [
        `You give out a task. On the other side, silence. Is that a yes? Is it “I did not see it”? Is it “this is impossible, but I do not dare say so”?`,
      ], list: [
        `**Accepting is a gesture.** One press. From then on, the promise exists.`,
        `**So is refusing, with a reason in four words.** “No key to the depot.” “Not before Tuesday.” “This is not my trade.”`,
        `**Suggesting another date.** The person who asked answers yes or no. A date that was discussed is worth more than a date that was endured.`,
        `**Giving back a task already started,** with what has been done so far. No shame, and no starting again from zero.`,
        `**A rule says who may give work to whom.** Everybody to everybody in a team of eight. Through the manager when the workshop works for five departments.`,
      ], after: [
        `**A task given back is not a failure. It is a piece of news that arrived on Monday instead of Thursday.** Who sees what, and who may change a date, is settled like the rest of your permissions: [roles and the log of changes](${L.roles}).`,
      ] },
      { heading: 'The line has a length', body: [
        `When the line is full, the next load waits, wet, in the basin. Everybody knows it on the terrace. It gets forgotten at the office, where twenty things can be “open” without anything bending.`,
        `A constructed example. One morning, one person receives four tasks of two days each. They can open one, two, three or four at a time, and move from one to the other every half-day. **Slide, and watch when the first sheet is dry.**`,
      ], visual: 'seche', after: [
        `One at a time: deliveries at the end of days 2, 4, 6 and 8. On average, 5 days. Two at a time: 5.75. Three: 6.125. Four at a time: nothing is delivered before the middle of day 7, and the average climbs to 7.25. **The work has not changed by a single hour: 8 days in every case.** And we do not count the time needed to get back into each task, which comes on top of the bill.`,
        `This is not a character flaw, it is arithmetic. In 1961 John Little proved a formula, and came back to explain it [fifty years later](${L.little}): the average number of things in a system equals the rate at which they arrive multiplied by the average time each one spends there. In plain words: someone finishes one task every two days and keeps 4 open? Each one stays 4 × 2 = 8 days. Keep 2 open? 2 × 2 = 4 days.`,
        `The [Kanban Guide](${L.kanban}) sets a rule that points the same way: explicitly control the number of pieces of work in progress, and start one only when there is a clear signal that there is room. What about interruptions? [A laboratory experiment](${L.interruption}) with 48 people answering emails surprised its authors: people who were interrupted finished faster, with no difference in quality, but with more stress, more frustration and more effort. It is short, and it is a laboratory. Remember that the price may be hiding somewhere other than the clock.`,
        `**The honest limit: when the first task is waiting for somebody, opening a second one is the right decision.** The tool must not forbid it. It must show how many are open, and how many are waiting.`,
      ] },
      { heading: 'The day you finish, and the day you must start', body: [
        `“For Thursday.” Fine. But when should the work begin? A due date keeps quiet until the day it shouts.`,
        `A constructed example, in a company that rests on Friday and Saturday. A pane of glass is promised for Thursday 25 March 2027. The glass takes 5 working days to arrive. **The real date of this task is Thursday 18 March, the morning of the order.** On Wednesday 24, it is too late, and everybody looks guilty.`,
      ], after: [
        `So a good tool keeps two dates: the one that was promised, and the last day to start. It shows the second. And the reminder arrives on that day, not the evening before delivery. When several projects share the same people over months, that is another calculation, with workload and remaining work: [managing several projects at the same time](${L.projets}).`,
      ] },
      { heading: 'An “urgent” that costs something', body: [
        `When everything is urgent, nothing is. Picture a whole list in red: you can no longer see the red.`,
        `A constructed idea, to try: **the team has three urgent places, and not one more.** To put in a fourth, one has to come out, and the tool asks which.`,
      ], list: [
        `**The question becomes honest.** No longer “is it important?”, but “more important than what?”.`,
        `**The empty place is visible.** A day with zero urgent tasks is a good day, and it shows.`,
        `**The urgency goes out by itself** the next morning, unless somebody confirms it.`,
      ], after: [
        `Three is our example. Take two, or five. What matters is that the number is set before the panic.`,
      ] },
      { heading: 'The task is waiting for somebody? It changes hands', body: [
        `Samir has to order the spotlights. The order is waiting for your decision on the colour. In the application, the task is “on hold”, late, and carries Samir’s name. You send a reminder. **You have just chased the person who is waiting for you.**`,
        `“On hold” is not an answer. Waiting for whom?`,
      ], list: [
        `**The awaited person is named.** The task appears on their side, with the question and nothing else: “Warm white or cool white?”`,
        `**They answer, the task goes back** to Samir, with the answer in writing.`,
        `**The delay follows the awaited person** for as long as the question is with them. Not to punish them. To look in the right place.`,
        `**And if you are waiting for somebody outside,** a supplier, a public office, write down who, and the day you will call again.`,
      ], after: [
        `This one change moves the whole Monday discussion, as you will see with the socks a little further down.`,
      ] },
      { heading: 'Six shops, one single opening list', body: [
        `Raise the shutter. Switch on the lights. Count the float. Check the cold room. These gestures are not projects. They come back, every day, everywhere, and they are forgotten on the day the usual person is away.`,
        `A constructed example: 6 shops, 8 points at opening time, 6 × 8 = 48 small checks every morning. Nobody will read 48 lines. **At 9 o’clock you want to see one thing: which shop has not finished, and which point is holding it up.**`,
      ], list: [
        `**One template, and copies for each place.** Change a line in the template, and all six shops have it tomorrow morning. Nothing to print, nothing to write in the group.`,
        `**A point that belongs to one place stays there.** The shop with a goods lift has a ninth line. The others do not.`,
        `**Yesterday’s list keeps its old shape.** Otherwise somebody is accused of forgetting a point that did not exist yet.`,
        `**“Not possible” is an answer,** next to “done”. A dead bulb opens a task for somebody, at once.`,
        `**A short opening and a short closing.** A line that everybody ticks with their eyes shut no longer checks anything. Remove it.`,
      ] },
      { heading: 'The February check, and what follows', body: [
        `Something very simple: check the shop’s emergency lighting every 30 days. How frequently this check is really required where you are is a question for whoever is in charge of it; here, 30 is an example.`,
        `It was planned for Monday 1 February 2027. It is done on Tuesday 9, 8 days late. **When is the next one? There are at least four right answers, and the tool has to know which one is yours.** In this constructed company, people rest on Friday and Saturday.`,
      ], visual: 'revient', after: [
        `**From the planned date:** 3 March, 4 April instead of Friday 2, 2 May, 1 June. The delay does not spread to the rest, and the slip in April did not move 2 May. This is the rule for what must keep its calendar. **From the day it is done:** 11 March, 11 April instead of Saturday 10, 10 May, 9 June. This is the rule for what wears out with use, a filter for instance. Those dates are a forecast: if the April check really is done on the 11th, the next one moves to 11 May.`,
        `**The first Sunday of the month** is remembered without a diary: 7 March, 4 April, 2 May, 6 June. **The last working day** closes the month: 28 February, 31 March, 29 April because the 30th is a Friday, 31 May.`,
        `One more rule, and it prevents a good deal of anger: **if the February check has not been done, do not create a second one behind it.** Nobody hangs a clean sheet over a wet one. A single line, “late since 1 February”, tells the truth. Four identical lines say that nobody is reading any more.`,
        `Calendars know this subject. [RFC 5545](${L.ical}), the standard format for calendars, provides for tasks with a due date and four states, and keeps the repetition in a separate rule. It even settles a trap: a date that does not exist, such as 30 February, is ignored and not counted. So “every 30th of the month” forgets February. And if the reminder leaves from a server at night, make sure somebody knows when it does not leave: [the night report that never went out](${L.nuit}).`,
      ] },
      { heading: 'A proof, when it is useful to somebody', body: [
        `Some tasks can be taken on trust. Others cannot: a seal replaced, a temperature read, a delivery received. The proof is for the next person, for a client, for a quality check. **It is not there to verify that somebody was present.**`,
      ], list: [
        `**A photo,** taken inside the application, with the time noted by the tool. Not a picture from last week found in the gallery.`,
        `**A measurement,** with its limits. “4 °C” goes through. “40 °C” prompts a question: really?`,
        `**A signature** from the client, only when it avoids an argument.`,
        `**Nothing at all,** for everything else. Photographing a washed floor every morning is tiring, and nobody looks.`,
      ], after: [
        `And the checking? Another person opens the result and says “yes” or “to be redone, here is why”. Keep that for what is expensive to redo. Work sent back with a clear sentence returns clean. Sent back with “no”, it returns the same.`,
      ] },
      { heading: 'Monday morning, twenty-four socks', body: [
        `The Monday meeting. On the screen, the late tasks, sorted by the person assigned. Stock has eight, and everybody turns towards stock. That is human. It may be the wrong list.`,
        `A constructed example: 24 late tasks, five roles. For each one, we know who it is assigned to, **who we are waiting for today,** how many days late it is, and whether a customer is waiting. The tasks do not change. **Change only the way they are arranged.**`,
      ], visual: 'attente', after: [
        `By person assigned, stock leads with 8 tasks, then the workshop with 7. By person awaited, everything tips over: **12 of the 24 are waiting for an answer from the manager,** the very person who feels that nothing is moving. Of stock’s 8 tasks, 6 are waiting for somebody else. Over the whole list, 16 are.`,
        `By age, 6 are more than 10 days late. Before chasing them, ask whether they are still useful. A task 21 days late that nobody has asked about may have finished living. By customer, 13 tasks concern a person at the other end of the phone. Start with those.`,
        `Nobody is on trial here. A manager receives questions from everywhere, and a question does not look like a task. **Change the list you look at on Monday, not the people.** If you want these numbers on a screen, with a written definition for each, see [the dashboard](${L.tableau}).`,
      ] },
      { heading: '480 rings for 40 pieces of news', body: [
        `At first, the tool announces everything. In the first week people mute it. In the second, they miss the only alert that mattered.`,
        `A constructed day: 12 people, 40 events. Task created, comment, file, date moved, finished, checked. Each is written down with its author and the two to four people concerned; 5 are urgent, 9 arrive outside working hours. **Add the rules one by one, and listen to the quiet coming back.**`,
      ], visual: 'sonne', after: [
        `Everybody receives everything: 40 × 12 = 480 alerts, 40 each. Only the people concerned: 120. A person is not told about what they have just done: 92. The rest, when it is not urgent, waits in a summary at 8 o’clock: **20 alerts for the whole team, 8 of them urgent and 12 summaries.** About 2 per person. A summary counts as one alert, for each person who has something in it.`,
        `And the night rule? On its own, it holds back what is not urgent until morning, and 480 becomes 408. Together with the summary it removes nothing more: the summary has already emptied the night. **In every case, the 5 urgent events leave at once.** That is how to recognise a good rule: it takes away the noise, never the alarm.`,
        `A technical detail that surprises people. A phone left unused for a long time saves its battery: the [Android documentation](${L.doze}) explains that Doze mode defers the network, synchronisations and standard alarms of applications. So try a reminder on a phone forgotten on a table, not in your hand. Which channel for which message, and why some never arrive: [the notifications of an application](${L.notifications}).`,
      ] },
      { heading: 'Different people, different screens', body: [
        `A team task app is judged by what it does not show.`,
      ], list: [
        `**The person who does the work** sees today. Three lines. A big button to say “done”, a small one to say “I am stuck”. Tomorrow is further down, if they want it.`,
        `**The manager** sees what is stuck, and above all what is waiting for the manager. Not everybody’s activity minute by minute.`,
        `**The head of the company** sees the promises that are late for a customer. Ten lines or so, not three hundred.`,
        `**The person who asked** sees where their request stands, without calling. They were the one on the phone, before.`,
      ], after: [
        `The same line, four windows. Nobody has to know the whole tool in order to use it.`,
      ] },
      { heading: 'Leave, illness, departure: whose laundry is this?', body: [
        `Somebody falls ill on Tuesday. Their nine tasks stay hanging under their name, and the third will be discovered in a fortnight, by a customer.`,
      ], list: [
        `**A known absence:** before the person leaves, the tool shows what will fall due while they are away. Hand over, postpone, cancel. Three buttons.`,
        `**A sudden absence:** somebody authorised shares out the list. Every task keeps its story, and whoever takes over does not start again.`,
        `**A departure:** no task and no repetition carries that name any more. The “every Monday” rule of a person who has left is a ghost task.`,
        `**On return,** the unfinished tasks come back, or not. Ask.`,
      ], after: [
        `Leave itself, with its balances and approvals, lives in other software; here is [a checked list of HR software](${L.rh}). The task application only needs to know who is there.`,
      ] },
      { heading: 'Cracked screen, gloves, basement', body: [
        `The test does not happen at the office. It happens in a storeroom, with a three-year-old phone, a split screen, gloves, and one bar of signal that cannot make up its mind.`,
      ], list: [
        `**Buttons you can touch without aiming.** One action per screen.`,
        `**The day’s list is already on the phone.** Open it, tick, take the photo. Sending happens later.`,
        `**The screen tells the truth:** “noted here, not sent yet”. Never a “done” that has not left the phone.`,
        `**Nothing leaves twice,** even when an impatient thumb presses three times.`,
      ], after: [
        `On the web side, the [MDN documentation](${L.sync}) describes background synchronisation: as soon as the network returns, the browser wakes the application so that it can send what was waiting. It adds that the browser may retry a limited number of times. So the application must also send at the next opening, and show it.`,
        `**And if two people close the same task, one in the basement, the other at the office?** Keep both gestures, with their times. Same result: the task is closed, once. Opposite results, “done” and “impossible”: a person decides. The tool does not choose in silence. The full mechanism is in [an application that works offline](${L.horsligne}). For teams who repair on site, with parts and work orders, see [the technician who left without the part](${L.technicien}) and [maintenance software](${L.gmao}).`,
      ] },
      { heading: 'Written in Arabic, read in French, spoken as people speak', body: [
        `The shop writes in French. The workshop reads Arabic. Voice messages mix the two in one sentence. Nobody should have to adapt so that the tool can work.`,
      ], list: [
        `**Everybody chooses the language of their screen.** The buttons follow, right to left in Arabic.`,
        `**The text of the task stays as it was written.** A translation can appear underneath, marked as a translation.`,
        `**The templates exist in both languages,** read over by a person. “Check the seal” is not something to guess.`,
        `**The search finds “facture” and “فاتورة”,** with or without accents, with or without hamza.`,
        `**Reading aloud.** A loudspeaker next to each line helps busy hands and tired eyes.`,
      ], after: [
        `The traps of display, numerals and dates are in [an application in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'The task that is born by itself, and leaves by itself', body: [
        `This is where task management software linked to your system becomes something other than a list. An event happens in the ERP or the CRM, and the task appears, already filled in.`,
      ], list: [
        `**An expected payment has not arrived.** A task opens for the person who follows that client. The payment arrives in the evening? The task closes, with the reason.`,
        `**An item drops below its threshold.** “Order twelve spotlights”, linked to the item and the supplier.`,
        `**A contract ends in 60 days.** The task arrives while there is still time to talk about it.`,
        `**An order changes after approval.** The workshop receives a task, not one more email.`,
      ], after: [
        `Three rules. **One event creates one task, and only one,** even if the system repeats it five times. **When the reason disappears, the task disappears,** otherwise a client who paid yesterday gets chased. **And you can say “not this time”,** so that the machine does not insist tomorrow. How to connect the systems you already have: [linking existing software](${L.integrer}). Which work to automate first: [where to begin](${L.automatisation}). And if you are still looking for somewhere to keep your clients, here is [the CRM software](${L.crm}).`,
      ] },
      { heading: 'AI holds out the laundry. You put on the peg', body: [
        `It is useful where people copy things out. It is dangerous where people make promises.`,
      ], list: [
        `**It suggests a task** from a message or from minutes: a verb, a result, a possible name, a possible date. It leaves blank what it did not find, instead of inventing.`,
        `**It brings duplicates together.** “Call the carpenter” and “see Walid about the wood”, are they the same thing? It asks.`,
        `**It prepares the 8 o’clock summary:** what is waiting for you, what is late for a customer, what has moved.`,
        `**It finds things.** “What did we decide about the shop sign?”, with the link to the task.`,
      ], after: [
        `**A person confirms the name and the date, every time.** And AI does not grade people. No score, no ranking, no “most productive person of the month”. A model reading late tasks does not know that twelve of them were waiting for an answer from the manager. You do.`,
      ] },
      { heading: 'What not to count', body: [
        `Count the tasks closed by each person, and you will get plenty of them. “Redo the shop window” will be cut into eleven pieces. The easy ones will go first. The hard one will stay at the bottom of the basin, and the chart will rise.`,
        `Measure the line instead.`,
      ], preOrdered: [
        `**The time between the request and the first answer.** A yes, a no, a question. Silence is what costs.`,
        `**The tasks given back, with their reasons.** “No key to the depot” five times? Have a key cut.`,
        `**The tasks waiting for somebody,** and for how many days. By question, not by person.`,
        `**The promised dates that were kept.** Those that changed by agreement count as kept.`,
      ], after: [
        `Four numbers for the whole team. **If a number is used to rank people, it will stop telling the truth.**`,
      ] },
      { heading: 'So that the tool is still alive after three weeks', body: [
        `The enthusiasm of the first Sunday proves nothing. Here is what wears an application out, and what can be done about it. This is advice, not statistics.`,
      ], list: [
        `**People type things twice.** The task is in the tool and in the notebook. Choose, then close the other one. Really.`,
        `**Too many fields.** Remove everything that nobody has read again in ten days.`,
        `**The head of the company keeps using voice messages.** A team follows what you do, not what you announce. A voice message? Turn it into a task yourself, in front of everybody.`,
        `**Everybody starts on the same day.** Begin with one team and one kind of task. The others will come and ask.`,
        `**Nobody tidies up.** Once a week, ten minutes: close, give back, delete. A line full of old laundry is no use to anyone.`,
        `**Nothing good happens to the person who ticks.** Show them what they gain: fewer calls, no more “have you done it?”.`,
      ], after: [
        `One simple rule holds up all the others: **if it is not on the line, it is not promised.** It applies to the team. It applies to whoever is in charge, too.`,
      ] },
      { heading: 'Follow the work, not the people', body: [
        `The same application can help a team or smother it. The difference lies in a few choices, made before the first line of code.`,
      ], list: [
        `**No location tracking.** You know the seal has been replaced. You do not know where the person was at 11:20.`,
        `**No ranking,** and no individual curve on the wall.`,
        `**The time on a photo dates the work.** It does not measure a break.`,
        `**In the evening and at the weekend, the tool is silent,** except for what you have decided together to call urgent.`,
        `**Each person sees what is kept about them,** and old tasks are deleted according to a written rule.`,
      ], after: [
        `What you may keep, look at or send after working hours is a matter for your company’s own rules and your legal adviser. Ask before building. Where that data sleeps is another decision: [a server in Algeria or in Europe](${L.heberger}).`,
      ] },
      { heading: 'Frankly, do not build if…', body: [
        `Existing applications do the general case very well. Lists, dates, reminders, a comment: that is solved.`,
      ], list: [
        `**You are few, and close to each other.** A sheet on the wall, a pen tied on with string.`,
        `**Your tasks look like everybody else’s.** Try two existing tools with ten real tasks, in Arabic and in French, on the oldest phone in the team.`,
        `**The real problem is a decision that has not been made.** No application will say yes for you.`,
        `**Nobody will look after the tool.** It needs one person, one hour a week.`,
      ], after: [
        `**Build when tasks are born from your own system.** When your trade has its own kind of proof. When your branches and your roles fit into nobody’s boxes. Or when the application is the product you are going to sell. Before any of that, run a trial that takes a single sheet of paper: for one week, write down every request with a name, a date and a result. Count the ones that hold.`,
      ] },
      { heading: 'Use, connect, build', body: [
        `Three roads. Pause for a moment on the second.`,
      ], list: [
        `**Use** an existing task management tool. Check three things before you commit: the complete export, Arabic on the phone, work without a network.`,
        `**Connect.** The task tool suits you, but it knows nothing about your orders. A bridge creates the task when the order changes, and closes it when the matter is settled. Little code, and a real difference.`,
        `**Build,** on its own or inside the software your team already opens. A task shown on the order’s own page does not need one more application.`,
      ], after: [
        `You want to make a product of it for one trade, building managers, clinics, chains of shops? Then each client must stay at home, with their own templates and teams: [building a SaaS](${L.multi}).`,
      ] },
      { heading: 'Moving forward by proofs, with a real team', body: [
        `One step, one proof. If the proof does not come, stop and correct.`,
      ], preOrdered: [
        `**One real team, one real task that comes back, their own phones.** The opening of a shop, for example. Proof: the list is done every morning without anybody asking for it.`,
        `**From the message to the task.** Proof: one day of your requests enters the tool without being retyped, and each has a name.`,
        `**Accept, refuse, give back.** Proof: a task is refused with its reason, and the person who asked knew at once.`,
        `**Waiting for somebody.** Proof: a question reaches the right person, and the answer sets the task going again.`,
        `**Repetitions.** Proof: a task done late, a Friday, an end of February, and the next date is the one you had written down.`,
        `**Without a network.** Proof: two disconnected phones close the same task, and nothing is lost or doubled.`,
        `**Alerts.** Proof: one day counted, and the team has kept the sound on.`,
        `**The link with the ERP or the CRM.** Proof: an event sent five times creates one task, and the payment received closes it.`,
        `**The Monday list,** by person awaited. Proof: the meeting begins with answers.`,
      ], after: [
        `The first proof is enough to know whether you should go on.`,
      ] },
      { heading: 'For the person in charge of IT', body: [
        `To read before saying yes to “a small tasks application”.`,
      ], list: [
        `**The task is a state machine, with its history.** Proposed, accepted, waiting for somebody, finished, checked, given back, cancelled. Lines are added, never overwritten.`,
        `**A single field for the owner,** compulsory. Another for the person awaited. Two different questions.`,
        `**The recurrence rule lives apart from its occurrences.** Changing the rule does not rewrite the past. An open occurrence blocks the next.`,
        `**A time zone and a working calendar,** public holidays included, in a table that somebody keeps up to date.`,
        `**Idempotent creation:** every ERP event carries a key, and the same key never creates two tasks.`,
        `**An outbox and a queue for alerts.** The task and the alert are saved together, sending follows, with retries. The summary is a scheduled job, and it is watched.`,
        `**Written conflict rules** for offline work, field by field. “Last one wins” does not suit “done” against “impossible”.`,
        `**Permissions by team, by place and by client,** checked on the server, not just hidden on the screen.`,
        `**Search in Arabic and French,** ignoring accents and hamza, with the original text on display.`,
        `**Attachments kept apart,** reduced before sending, resumed after a cut.`,
        `**An audit log and an export** that can be opened elsewhere.`,
      ], after: [
        `Nothing exotic: a relational database, a programming interface, a job queue, a mobile application with its local database. The difficulty is not in the tools. It is in the rules.`,
      ] },
      { heading: 'One page to send, the same to everybody', body: [
        `Fill it in with a person who does the work, not only with those who hand it out.`,
      ], preOrdered: [
        `**What got lost last month.** Three true stories, two lines each.`,
        `**Who:** how many people, how many places, who gives work to whom.`,
        `**Where requests come from today:** voice, message, phone, meeting, software.`,
        `**What “done” means** for your three most common tasks.`,
        `**What comes back:** the list, and for each line, from the planned date or from the day done.`,
        `**Your working week,** and what happens to a date that falls on a day of rest.`,
        `**The useful proofs,** and who they are for.`,
        `**What is urgent,** how many at a time, and who may say so.`,
        `**The software already in place,** and the events that should create a task.`,
        `**The phones:** yours or theirs, how old, on which network.`,
        `**The languages,** written and spoken.`,
        `**What you do not want:** location, ranking, messages at night.`,
        `**The first proof,** with the name of the team that will try it.`,
      ], after: [
        `To turn this page into a document that can be priced and compared, see [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies to develop a task management app in Algeria', body: [
        `This page ranks nobody. And let us say what we do not know: **we have not checked which of these companies have already built a task application.** Here are lists with their sources, so that you know whom to write to.`,
      ], list: [
        `**An application on the team’s phones:** the [mobile development companies](${L.mobileList}).`,
        `**A tool linked to your ERP, made to measure:** [custom software development](${L.surMesure}).`,
        `**A product to sell to one trade:** [SaaS development](${L.saasList}).`,
      ], after: [
        `Then put the same seven questions to each of them, ours included.`,
      ], ordered: [
        `**“Here is a real voice message. Show me how it becomes a task.”** Count the gestures.`,
        `**“The person refuses. Who knows, and when?”**`,
        `**“A check planned for 1 February is done on the 9th. What is the next date?”** The right answer begins with a question.`,
        `**“Cut the network on two phones, close the same task on both, then switch it back on.”**`,
        `**“How many alerts will I receive on a day like yesterday?”** A number, not a smile.`,
        `**“This task is late. Show me who we are waiting for.”**`,
        `**“In our case, what should not be built?”**`,
      ] },
      { heading: 'Symloop: come with the message nobody acted on', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS and [AI systems](${L.ai}), including private AI, on the client’s servers or in Europe.`,
        `Its way of working, in four pegs.`,
      ], list: [
        `**A written scope before starting:** the states of a task, the rules of repetition, the alerts, and what will not be done.`,
        `**A demo every two weeks.** Hand the phone to the person who will do the tasks, and watch without saying anything.`,
        `**The code and the accounts in the client’s name.** For any other rule, on deleting old tasks for example, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [mobile applications](${L.mobile}), then [write to us](${L.contact}) with three requests from last week that got lost, without the names. Say where they were thrown out, and when you found out. And if a sheet on the wall is enough for you, take the sheet.`,
      ] },
      { heading: 'Questions people ask before stringing the line', faq: [
        { q: 'Is there a free task management app?', a: `Yes, there are some, and for one person or a small team in the same room they are enough. Before putting a whole company into one, look at the limits of the free version: number of people, history, export, Arabic, work without a network. A tool of your own makes sense when tasks are born from your own system, or when your trade needs its own kind of proof.` },
        { q: 'How do you organise a team’s tasks, step by step?', a: `Choose one team and one kind of task. Write down what “done” means. Give each task a name, a result and a date. Let the person accept or refuse. Limit what is open at the same time. Once a week, look at the late tasks by person awaited, and answer the questions that block them. Only then add a second kind of task.` },
        { q: 'Isn’t a messaging group enough?', a: `For talking, it is. For promising, it is not: a message does not always say who, or by when, and it scrolls off the screen. In our constructed morning, 9 requests out of 18 messages, and only one had a name, a date and a result. Keep the group for news and photos, and make a task of what has to be done.` },
        { q: 'Is task software for employees a form of surveillance?', a: `It depends on what goes into it. Following a task does not require following a person: no location, no ranking, no score. What you may keep, look at or send outside working hours is a question to be answered by a lawyer, and to be written in the company’s own rules. Ask before building.` },
        { q: 'How do you handle recurring tasks without duplicates?', a: `Write the rule separately: every 30 days from the planned date, from the day it is done, the first Sunday, or the last working day. Say what becomes of a date that falls on a day of rest. And as long as the last one has not been done, do not create another: a single line, “late since”, is better than four identical ones.` },
        { q: 'Does the application work without internet?', a: `It can, if the day’s list is kept on the phone and if gestures are recorded there before being sent. Insist that the screen tells “noted here” from “sent”. Try it with two disconnected phones closing the same task: when the network returns, both gestures must be found again, and a person decides if they contradict each other.` },
        { q: 'Can a task management app work in Arabic?', a: `Yes. Each person chooses the language of their screens, and Arabic reads from right to left, down to the buttons and the dates. The text of a task stays as it was written, with a translation underneath if wanted. Have the templates read over by somebody from the trade, and try the search in both languages.` },
        { q: 'How is it different from project management software?', a: `A task is a short-term promise: a name, a date, a result. A project is a great many tasks that depend on one another, with a workload, time spent and work remaining. If your days are played out between several sites and the same people, read [how to manage several projects at the same time](${L.projets}) instead.` },
        { q: 'How do you link tasks to the ERP or the CRM?', a: `Start with a single event, for example an expected payment that does not arrive. It creates one task, linked to the client, and only one even if it is sent several times. When the payment arrives, the task closes with its reason. Your software has no programming interface? A regular export may be enough to begin with.` },
        { q: 'How do you get the team to really use it?', a: `Start small, with a task that comes back and that everybody knows. Ask for three things, not ten. Allow refusals. Close the old notebook. And use it yourself: when the head of the company still sends work by voice message, the team follows the voice, not the tool.` },
        { q: 'What can AI do in a task management tool?', a: `Suggest a task from a message, a voice note or minutes, bring together two tasks that look alike, prepare a morning summary. A person always confirms the name and the date. AI should neither grade nor compare people: it sees a delay, it does not see the answer that was awaited.` },
        { q: 'What should you prepare before contacting a company?', a: `Three requests that got lost last month. The list of what comes back every week and every month. The number of people and places. The oldest phone in the team. The software already in place. What “done” means for your most common task. And the name of the team that will try it first.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A task is a promise between two people.' },
      { after: 9, text: 'You have just chased the person who is waiting for you.' },
      { after: 13, text: 'Change the list you look at on Monday, not the people.' },
    ],
    cta: { eyebrow: 'Your team, your places, your rules', title: 'Which request got lost this week?', body: 'Write to us with three requests that fell off the line: where they were thrown out, and when you found out. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: '/blog/agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux/', kind: '2027', name: 'Shared calendar app: the empty box, the room, the two clocks' },
      { href: L.projets, kind: 'Projects', name: 'Several projects, the same people' },
      { href: L.notifications, kind: 'Alerts', name: 'Which channel for which message' },
      { href: L.transcription, kind: 'Meetings', name: 'From the minutes to the tasks' },
      { href: L.horsligne, kind: 'Offline', name: 'Working when the network drops' },
      { href: L.automatisation, kind: 'Automate', name: 'Which tasks to begin with' },
      { href: L.roles, kind: 'Permissions', name: 'Who sees what, who changes what' },
    ] },
  },
  ar: {
    kind: 'مؤسسات ومحلات وفرق · الجزائر · 2027',
    title: 'برنامج إدارة المهام في الجزائر (2027): من يفعل ماذا، ومتى، وماذا تعني كلمة «تم»',
    dek: 'طلبٌ أُلقي في المجموعة يوم أحد. قرأه أربعة أشخاص. ويوم الخميس، لا شيء. لم يتباطأ أحد: كان ينقصه اسم، أو موعد، أو جواب كانوا ينتظرونه منكم أنتم. إليكم كيف تثبت المهمة على الحبل، من الرسالة الصوتية إلى العمل الذي رُوجع.',
    publishedAt: 'ديسمبر 2026', readTime: '30 دقيقة قراءة', author: 'Symloop', about: ['برنامج إدارة المهام', 'تطبيق إدارة المهام', 'برنامج إدارة المهام للموظفين', 'نظام إدارة المهام', 'متابعة المهام', 'المهام المتكررة', 'قوائم الفتح والإغلاق', 'تذكير بالمهام', 'تطبيق مهام بلا إنترنت', 'إدارة المهام في الجزائر'],
    intro: [
      `**برنامج إدارة المهام يجيب عن سؤال واحد: من وعد من، وبماذا، ومتى الموعد؟** وإن كنتم تبحثون عن تطبيق إدارة المهام، فلعل عندكم مجموعة مراسلة وجدولاً ودفتراً، ومعها شعور بأن كل شيء ما زال يمر عبركم.`,
      `تديرون مؤسسة من 10 إلى 200 شخص وتوزعون العمل برسائل صوتية. أو تشرفون على عدة محلات، والأعمال نفسها تعود كل أسبوع. أو عليكم أن تثبتوا أن فحصاً قد أُجري. أو طُلب منكم في مصلحة الإعلام الآلي «تطبيق مهام صغير» مرتبط بنظام ERP. أو تريدون إنشاء نظام إدارة المهام لمهنة بعينها. هذه الصفحة لكم.`,
      `**لشخص واحد، أو لفريق من أربعة في غرفة واحدة، تكفي ورقة على الجدار أو تطبيق مجاني موجود.** احتفظوا بمالكم. أما الباقي فيخص الفرق التي لا يرى بعضها بعضاً طوال اليوم. وتوضيح واحد: مراقبة الأشخاص أو هواتفهم أو ساعات عملهم، أو مراسلتهم خارج وقت العمل، أسئلة يجيب عنها محامٍ أو محامية، أو النظام الداخلي لمؤسستكم. نحن لا نجيب عنها. وكل الأمثلة التي فيها أرقام أمثلة مركّبة. أما الصفحات المذكورة فقد قرأناها في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الخميس، الرابعة مساءً: «لكنني قلتها في المجموعة»', body: [
        `زبون الصيدلية على الهاتف. ينتظر عرض السعر الموقّع منذ يوم الأحد. تفتحون المجموعة، وتصعدون بين الرسائل، فتجدون رسالتكم. إنها هناك، واضحة، ومعها أربع علامات قراءة صغيرة.`,
        `تسألون. ظن الأول أن الثاني تكفّل بالأمر. ورأى الثاني إبهام الثالث مرفوعاً. وكان الثالث يشكر على الصورة التي سبقتها. أما الرابع فكان في ورشة، ونوى أن يعيد القراءة مساءً. **قرأها أربعة أشخاص، وظن كل واحد منهم أن غيره يتولاها.**`,
      ], after: [
        `المشهد من نسج الخيال. لكن ابحثوا فيه عن الشخص البطيء: لا وجود له. وابحثوا عن سيئ النية: لا وجود له أيضاً. لقد سقط الطلب بين أربع شرفات، كقميص لم يضع عليه أحد مشبكاً.`,
      ] },
      { heading: '«تم»: أربع حقائق في كلمة واحدة', body: [
        `على سطح العمارة، للغسيل أربع حالات لا يخلط بينها أحد. هو على الحبل. هو جاف. هو مفحوص، بلا بقعة منسية. هو مطوي، في السلة الصحيحة، عند الشخص الصحيح. أما في المكتب، فالأربع كلها اسمها «تم».`,
      ], list: [
        `**«لقد بدأت.»** هو على الحبل، ولا يزال مبللاً.`,
        `**«أنهيت حصتي.»** كُتب عرض السعر، وهو نائم في ملف.`,
        `**«راجعه شخص آخر.»** الأسعار صحيحة، والتوقيع موجود.`,
        `**«من طلبه حصل على ما أراد.»** عرض السعر بين يدي الزبون.`,
      ], after: [
        `الفرق التي تبني البرمجيات صادفت المشكلة نفسها. و[دليل سكروم](${L.scrum}) الذي تعمل به يطلب «تعريفاً للإنجاز»: وصفاً رسمياً لحالة العمل حين يبلغ الجودة المطلوبة. والفكرة تصلح لواجهة محل أو لصندوق دفع. **اكتبوا مرة واحدة ماذا تعني «تم»، وسيفقد كثير من خصومات يوم الخميس موضوعه.**`,
      ] },
      { heading: 'المهمة وعد بين شخصين', body: [
        `واحد يطلب. وواحد ينجز. وكلاهما يعرف كيف ستبدو النتيجة. احذفوا أحدهما، فلا يبقى إلا أمنية. ولكي يحفظ التطبيق هذا الوعد، تكفيه خمسة أشياء.`,
      ], preOrdered: [
        `**اسم واحد، لا اسمان.** مع اسمين ينظر كل منهما إلى الآخر. ومن يساعد يُكتب في مكان آخر، بصفته مساعداً.`,
        `**فعل ونتيجة.** «الواجهة» ليست مهمة. أما «الواجهة نظيفة وأسعار الشهر معروضة» فمهمة.`,
        `**موعد، ومعه ساعة إن كانت تهم.** يوم يعرف التقويم أين يضعه.`,
        `**الشخص الذي سيقول نعم.** قد يكون هو من طلب. وقد لا يوجد أحد، إن كانت المهمة صغيرة.`,
        `**الرابط مع الواقع:** الطلبية أو الزبون أو المحل أو الآلة. لمسة واحدة، فإذا أنتم هناك.`,
      ], after: [
        `هذا كل شيء. لا لون نختاره، ولا فئة، ولا نجوم. **كل خانة إضافية سبب جديد للعودة إلى الرسالة الصوتية.** والباقي تعرفه الأداة من قبل: الساعة، ومن كتب، والمحل المسجَّل فيه الشخص.`,
      ] },
      { heading: 'تسعة طلبات على الحبل، والريح تهبّ', body: [
        `لنأخذ صباحاً ركّبناه لأجل المثال. مؤسسة تجهّز المحلات، ومجموعة واحدة، و18 رسالة من نسج الخيال. تسع منها لا تطلب شيئاً: تحية، أو صورة، أو شكر. والتسع الأخرى تطلب شيئاً.`,
        `المشابك الممكنة ثلاثة: اسم شخص واحد فقط، وموعد أو ساعة، ونتيجة يمكن أن تُرى. **اضغطوا لتشترطوا مشبكاً، وانظروا إلى القطع التي تنزلق.**`,
      ], visual: 'messages', after: [
        `اشترطوا الاسم، فتثبت 5 طلبات من 9. والموعد: 4. والنتيجة: 5. والاسم مع الموعد: 2. **والثلاثة معاً: طلب واحد فقط (1).** جملة «على أحدهم أن يتصل بالمورّد» لا تسمّي أحداً. و«قبل نهاية الأسبوع» ليست موعداً: مساء الخميس أم صباح الجمعة؟ لكل واحد موعده.`,
        `قد يُظن أن الرسالة المرسلة إلى مجموعة تُنيم الجميع. بحثنا، والجواب أقل بساطة. في [دراسة أُجريت في شركة أمريكية](${L.mail})، تلقى 96 شخصاً اختيروا عشوائياً طلباً بالبريد الإلكتروني، منفردين أو في مجموعات من أربعة أو من ثمانية. توقّع الباحثان ردوداً أقل في المجموعات، ولم يجدا فرقاً ذا دلالة. ويذكر مقالهما أيضاً دراسة أقدم وجدت فرقاً. **فليست المجموعة هي المذنبة دائماً. ما ينقص هو الاسم:** من دونه لا نعرف حتى على من نعيد السؤال.`,
      ] },
      { heading: 'من الرسالة الصوتية إلى المهمة، بلا إعادة كتابة', body: [
        `لن تتوقفوا عن إرسال الرسائل الصوتية. أنتم تقودون، أو تحملون صندوقاً، أو تأتيكم الفكرة على الدرج. فعلى الأداة أن تبدأ من هناك.`,
      ], list: [
        `**من رسالة.** نضغط عليها ونختار «اجعلها مهمة». يؤخذ النص كما هو. ينقصها اسم؟ تسأل الأداة عنه، ولا تسأل عن شيء آخر.`,
        `**من رسالة صوتية.** تتحول إلى نص، وتُقترح مهمة، ويبقى الصوت مرفقاً. «خمسة عشر» أم «خمسة وعشرون»؟ نتأكد بإعادة الاستماع.`,
        `**من صورة.** المقبض المكسور، أو الرف الفارغ. نصوّر، ونقول ثلاث كلمات، ونختار شخصاً.`,
        `**من اجتماع.** جاء في المحضر: «يعاود كريم الاتصال بالمورّد يوم الاثنين». يصبح هذا السطر مهمة، وتحتفظ المهمة بطريق العودة إلى الجملة. انظروا [تفريغ الاجتماعات](${L.transcription}).`,
      ], after: [
        `في الحالات الأربع، **يؤكد شخصٌ الاسمَ والموعد قبل أن تنطلق المهمة.** ثانيتان. هذا هو المشبك، والآلة لا تضعه بدلاً منكم.`,
      ] },
      { heading: 'تطبيق لا يستطيع أحد أن يقول فيه «لا» قائمةُ أمنيات', body: [
        `تكلّفون شخصاً بمهمة. وفي الجهة الأخرى، صمت. أهو نعم؟ أم «لم أرها»؟ أم «هذا مستحيل لكنني لا أجرؤ على قوله»؟`,
      ], list: [
        `**القبول حركة.** ضغطة واحدة. ومنذ تلك اللحظة يوجد الوعد.`,
        `**والرفض حركة أيضاً، ومعه سبب في كلمات قليلة.** «لا أملك مفتاح المستودع.» «ليس قبل الثلاثاء.» «ليست هذه مهنتي.»`,
        `**اقتراح موعد آخر.** ومن طلب يجيب بنعم أو لا. الموعد الذي نوقش خير من موعد مفروض.`,
        `**إعادة مهمة بدأت،** ومعها ما أُنجز منها. بلا حرج، وبلا بداية من الصفر.`,
        `**قاعدة تقول من يحق له أن يكلّف من.** الجميع للجميع في فريق من ثمانية. وعن طريق المسؤول حين تعمل الورشة لخمس مصالح.`,
      ], after: [
        `**المهمة المعادة ليست فشلاً. إنها خبر وصل يوم الاثنين بدلاً من الخميس.** أما من يرى ماذا، ومن يحق له تغيير موعد، فيُضبط مع بقية صلاحياتكم: [الأدوار وسجل التغييرات](${L.roles}).`,
      ] },
      { heading: 'للحبل طول', body: [
        `حين يمتلئ الحبل، تنتظر الغسلة التالية مبللة في الطست. نعرف ذلك على السطح، وننساه في المكتب، حيث يمكن أن «نفتح» عشرين شيئاً من دون أن ينحني شيء.`,
        `مثال مركّب: شخص يتلقى ذات صباح أربع مهام، كل واحدة من يومين. يمكنه أن يفتح مهمة واحدة أو اثنتين أو ثلاثاً أو أربعاً في وقت واحد، وأن ينتقل بينها كل نصف يوم. **حرّكوا المؤشر، وانظروا متى تجف أول قطعة.**`,
      ], visual: 'seche', after: [
        `واحدة في كل مرة: التسليم في نهاية الأيام 2 و4 و6 و8، والمتوسط 5 أيام. اثنتان معاً: 5.75. ثلاث: 6.125. أربع معاً: لا يُسلَّم شيء قبل منتصف اليوم 7، ويصعد المتوسط إلى 7.25. **لم يتغير العمل ولو بساعة: 8 أيام في كل الحالات.** ونحن لا نحسب الوقت اللازم للعودة إلى كل مهمة، وهو يُضاف فوق ذلك.`,
        `ليس هذا عيباً في الطبع، بل حساب. برهن جون ليتل سنة 1961 على معادلة شرحها بنفسه [بعد خمسين سنة](${L.little}): متوسط عدد الأشياء داخل نظام يساوي وتيرة وصولها مضروبة في متوسط الوقت الذي يقضيه كل منها فيه. بعبارة أبسط: شخص ينهي مهمة كل يومين ويُبقي 4 مفتوحة؟ تبقى كل واحدة 4 × 2 = 8 أيام. ويُبقي 2 فقط؟ 2 × 2 = 4 أيام.`,
        `ويضع [دليل كانبان](${L.kanban}) قاعدة في الاتجاه نفسه: أن نتحكم صراحةً في عدد الأعمال الجارية، وألا نبدأ عملاً إلا بإشارة واضحة إلى وجود مكان له. والمقاطعات؟ [تجربة في مختبر](${L.interruption}) شملت 48 شخصاً يجيبون عن رسائل إلكترونية فاجأت أصحابها: من قوطعوا أنهوا عملهم أسرع، بلا فرق في الجودة، لكن بتوتر وإحباط وجهد أكبر. التجربة قصيرة، وهي في مختبر. تذكّروا فقط أن الثمن قد يختبئ في غير الساعة.`,
        `**والحد الصادق: حين تنتظر المهمة الأولى أحداً، ففتح مهمة ثانية هو القرار الصحيح.** على الأداة ألا تمنعه، بل أن تُظهر كم مهمة مفتوحة، وكم منها تنتظر.`,
      ] },
      { heading: 'يوم ننتهي، ويوم يجب أن نبدأ', body: [
        `«ليوم الخميس.» حسناً. لكن متى يجب أن نشرع في العمل؟ الموعد النهائي يصمت إلى أن يأتي يوم يصرخ فيه.`,
        `مثال مركّب، في مؤسسة ترتاح يومي الجمعة والسبت. وُعد الزبون بتركيب لوح زجاج يوم الخميس 25 مارس 2027. ويحتاج الزجاج إلى 5 أيام عمل ليصل. **الموعد الحقيقي لهذه المهمة هو الخميس 18 مارس، صباح الطلب.** أما الأربعاء 24 فقد فات الأوان، ويبدو الجميع مذنبين.`,
      ], after: [
        `فالأداة الجيدة تحتفظ بموعدين: موعد الوعد، وآخر يوم للبدء. وتُظهر الثاني. ويصل التذكير في ذلك اليوم، لا عشية التسليم. أما حين تتقاسم عدة مشاريع الأشخاص أنفسهم على مدى أشهر، فذلك حساب آخر، فيه عبء العمل وما بقي منه: [إدارة عدة مشاريع في وقت واحد](${L.projets}).`,
      ] },
      { heading: '«عاجل» له ثمن', body: [
        `حين يكون كل شيء عاجلاً، لا يبقى شيء عاجل. تخيّلوا قائمة كلها حمراء: لن تروا الأحمر فيها.`,
        `فكرة مركّبة، للتجربة: **للفريق ثلاثة أماكن للعاجل، ولا مكان بعدها.** ولإدخال رابع يجب أن يخرج واحد، والأداة تسأل أيّها.`,
      ], list: [
        `**يصبح السؤال صادقاً.** لا «هل هذا مهم؟»، بل «أهم من ماذا؟».`,
        `**المكان الفارغ يُرى.** يوم بلا أي مهمة عاجلة يوم جيد، وهذا يظهر.`,
        `**العجلة تنطفئ وحدها** في صباح اليوم التالي، إلا إذا أكدها أحد.`,
      ], after: [
        `ثلاثة هو مثالنا. خذوا اثنين أو خمسة. المهم أن يُحدَّد العدد قبل الهلع.`,
      ] },
      { heading: 'المهمة تنتظر أحداً؟ إذن تنتقل إلى يد أخرى', body: [
        `على سمير أن يطلب المصابيح. وهو ينتظر موافقتكم على اللون. في التطبيق، المهمة «معلّقة» ومتأخرة، وعليها اسم سمير. فترسلون إليه تذكيراً. **لقد استعجلتم للتو الشخص الذي ينتظركم.**`,
        `«معلّقة» ليست جواباً. معلّقة على من؟`,
      ], list: [
        `**نسمّي الشخص المنتظَر.** تظهر المهمة عنده، ومعها السؤال ولا شيء غيره: «أبيض دافئ أم أبيض بارد؟»`,
        `**يجيب، فتعود المهمة** إلى سمير، والجواب مكتوب فيها.`,
        `**التأخر يتبع الشخص المنتظَر** ما دام السؤال عنده. لا لمعاقبته، بل لننظر في المكان الصحيح.`,
        `**وإن كنا ننتظر أحداً من الخارج،** مورّداً أو إدارة، نكتب من هو، واليوم الذي نعاود فيه الاتصال.`,
      ], after: [
        `هذا التغيير وحده ينقل نقاش يوم الاثنين إلى مكان آخر، كما سترون مع الجوارب بعد قليل.`,
      ] },
      { heading: 'ستة محلات وقائمة فتح واحدة', body: [
        `رفع الستار. إشعال الأضواء. عدّ مال الصندوق. فحص غرفة التبريد. ليست هذه الحركات مشاريع. إنها تعود كل يوم وفي كل مكان، وتُنسى يوم يغيب الشخص المعتاد.`,
        `مثال مركّب: 6 محلات، و8 نقاط عند الفتح، 6 × 8 = 48 فحصاً صغيراً كل صباح. لن يقرأ أحد 48 سطراً. **نريد أن نرى شيئاً واحداً عند التاسعة: أي محل لم ينته، وعند أي نقطة تعثّر.**`,
      ], list: [
        `**نموذج واحد، ونسخ لكل مكان.** غيّروا سطراً في النموذج، يصل إلى المحلات الستة صباح الغد. بلا طباعة، وبلا رسالة في المجموعة.`,
        `**النقطة الخاصة بمكان تبقى فيه.** المحل الذي فيه مصعد بضائع له سطر تاسع، وليس للبقية.`,
        `**قائمة الأمس تحتفظ بشكلها القديم.** وإلا اتُّهم شخص بنسيان نقطة لم تكن موجودة بعد.`,
        `**«غير ممكن» جواب،** إلى جانب «تم». مصباح محترق يفتح مهمة لشخص ما، في الحال.`,
        `**فتح قصير وإغلاق قصير.** السطر الذي يؤشّر عليه الجميع بعيون مغمضة لم يعد يفحص شيئاً. احذفوه.`,
      ] },
      { heading: 'فحص فيفري وما يأتي بعده', body: [
        `شيء بسيط جداً: فحص إنارة الطوارئ في المحل كل 30 يوماً. أما كم مرة يُطلب هذا الفحص عندكم فعلاً، فاسألوا الجهة المعنية؛ والعدد 30 هنا مجرد مثال.`,
        `كان الموعد يوم الاثنين 1 فيفري 2027. وأُنجز يوم الثلاثاء 9، بتأخر 8 أيام. **فمتى الموعد التالي؟ هناك أربعة أجوبة صحيحة على الأقل، وعلى الأداة أن تعرف أيها جوابكم.** وفي هذه المؤسسة المركّبة، الراحة يوما الجمعة والسبت.`,
      ], visual: 'revient', after: [
        `**من التاريخ المخطَّط:** 3 مارس، ثم 4 أفريل بدلاً من الجمعة 2، ثم 2 ماي، ثم 1 جوان. لا يُعدي التأخرُ ما بعده، وانزياح موعد أفريل لم يحرّك 2 ماي. هذه قاعدة ما يجب أن يحفظ مواعيده. **ومن يوم الإنجاز:** 11 مارس، ثم 11 أفريل بدلاً من السبت 10، ثم 10 ماي، ثم 9 جوان. هذه قاعدة ما يبلى بالاستعمال، كالمرشّح مثلاً. وهذه المواعيد الأخيرة توقّع: إن أُنجز فحص أفريل فعلاً يوم 11، انتقل الذي يليه إلى 11 ماي.`,
        `**أول أحد من الشهر** يُحفظ بلا مفكرة: 7 مارس، و4 أفريل، و2 ماي، و6 جوان. **وآخر يوم عمل** يختم الشهر: 28 فيفري، و31 مارس، و29 أفريل لأن يوم 30 جمعة، و31 ماي.`,
        `وقاعدة أخرى تجنّبكم غضباً كثيراً: **إن لم يُنجز فحص فيفري، فلا تُنشئوا ثانياً خلفه.** لا أحد ينشر قطعة نظيفة فوق قطعة مبللة. سطر واحد، «متأخر منذ 1 فيفري»، يقول الحقيقة. أما أربعة أسطر متطابقة فتقول إن أحداً لم يعد يقرأ.`,
        `التقاويم تعرف هذا الموضوع. فالمعيار [RFC 5545](${L.ical})، وهو الصيغة القياسية للتقاويم، يتضمن مهام لها موعد نهائي وأربع حالات، ويضع التكرار في قاعدة منفصلة. بل يحسم فخاً: التاريخ الذي لا وجود له، مثل 30 فيفري، يُتجاهل ولا يُحسب. أي إن «كل يوم 30 من الشهر» تنسى فيفري. وإن كان التذكير ينطلق من خادم ليلاً، فاحرصوا على أن يعرف شخصٌ حين لا ينطلق: [التقرير الليلي الذي لم يُرسل](${L.nuit}).`,
      ] },
      { heading: 'دليل، حين ينفع أحداً', body: [
        `بعض المهام نصدّقها بالكلام. وبعضها لا: وصلة غُيّرت، أو حرارة قيست، أو بضاعة استُلمت. الدليل ينفع الشخص التالي، أو الزبون، أو مراقبة الجودة. **وليس للتحقق من أن شخصاً كان حاضراً.**`,
      ], list: [
        `**صورة** تؤخذ من داخل التطبيق، والأداة تسجّل الساعة. لا صورة من الأسبوع الماضي وُجدت في الألبوم.`,
        `**قياس** له حدود. «4 °C» يمر. و«40 °C» يستدعي سؤالاً: حقاً؟`,
        `**توقيع** الزبون، فقط حين يجنّبنا جدالاً.`,
        `**لا شيء على الإطلاق،** لكل ما عدا ذلك. تصوير أرضية مغسولة كل صباح متعب، ولا أحد ينظر.`,
      ], after: [
        `والمراجعة؟ يفتح شخص آخر النتيجة ويقول «نعم»، أو «يُعاد، وهذا هو السبب». احتفظوا بها لما تكون إعادته مكلفة. العمل الذي يُعاد بجملة واضحة يرجع نظيفاً. والذي يُعاد بكلمة «لا» يرجع كما كان.`,
      ] },
      { heading: 'صباح الاثنين، أربعة وعشرون جورباً', body: [
        `اجتماع الاثنين. على الشاشة المهام المتأخرة، مرتّبة حسب الشخص المكلَّف. عند المخزون ثمانٍ، فيلتفت الجميع إلى المخزون. هذا طبيعي. وقد تكون هذه هي القائمة الخطأ.`,
        `مثال مركّب: 24 مهمة متأخرة وخمسة أدوار. نعرف عن كل واحدة من كُلّف بها، **ومن ننتظره اليوم،** ومنذ كم يوم تأخرت، وهل هناك زبون ينتظر. المهام لا تتغير. **غيّروا طريقة ترتيبها فقط.**`,
      ], visual: 'attente', after: [
        `حسب المكلَّف، يأتي المخزون أولاً ومعه 8 مهام، ثم الورشة ومعها 7. وحسب من ننتظره، ينقلب كل شيء: **12 من 24 تنتظر جواباً من المسؤول،** وهو نفسه من يرى أن الأمور لا تتقدم. ومن مهام المخزون الـ8، هناك 6 تنتظر شخصاً آخر. وفي القائمة كلها 16.`,
        `حسب العمر، تأخرت 6 منها أكثر من 10 أيام. قبل أن تستعجلوا أصحابها، اسألوا هل ما زالت تنفع. فمهمة متأخرة 21 يوماً ولم يسأل عنها أحد ربما انتهت حياتها. وحسب الزبون، تخص 13 مهمة شخصاً على الطرف الآخر من الهاتف. ابدأوا بها.`,
        `لا نحاكم هنا أحداً. المسؤول تأتيه الأسئلة من كل جهة، والسؤال لا يشبه المهمة. **غيّروا القائمة التي تنظرون إليها يوم الاثنين، لا الناس.** وإن أردتم هذه الأعداد على شاشة، ومع كل عدد تعريفه المكتوب، فانظروا [لوحة القيادة](${L.tableau}).`,
      ] },
      { heading: '480 رنّة من أجل 40 خبراً', body: [
        `في البداية تخبركم الأداة بكل شيء. في الأسبوع الأول نكتم الصوت. وفي الثاني يفوتنا التنبيه الوحيد الذي كان يهم.`,
        `يوم مركّب: 12 شخصاً و40 حدثاً. مهمة أُنشئت، أو تعليق، أو ملف، أو موعد تغيّر، أو مهمة انتهت، أو رُوجعت. كل حدث مكتوب مع صاحبه ومع المعنيين به، وهم بين اثنين وأربعة؛ منها 5 عاجلة، و9 تصل خارج ساعات العمل. **أضيفوا القواعد واحدة بعد أخرى، واسمعوا الهدوء يعود.**`,
      ], visual: 'sonne', after: [
        `الجميع يتلقى كل شيء: 40 × 12 = 480 تنبيهاً، أي 40 لكل شخص. المعنيون فقط: 120. ولا نخبر الشخص بما فعله هو نفسه: 92. والباقي غير العاجل ينتظر في ملخص عند الثامنة: **20 تنبيهاً للفريق كله، منها 8 عاجلة و12 ملخصاً.** أي نحو 2 لكل شخص. ويُحسب الملخص تنبيهاً واحداً لكل شخص له فيه شيء.`,
        `وقاعدة الليل؟ وحدها، تؤجل غير العاجل إلى الصباح، فننزل من 480 إلى 408. أما مع الملخص فلا تزيل شيئاً إضافياً: لقد أفرغ الملخصُ الليلَ من قبل. **وفي كل الحالات، تنطلق الأحداث الـ5 العاجلة فوراً.** بهذا نعرف القاعدة الجيدة: تزيل الضجيج، ولا تمس الإنذار أبداً.`,
        `وتفصيل تقني قد يفاجئكم. الهاتف المتروك مدة طويلة بلا استعمال يوفّر بطاريته: تشرح [وثائق أندرويد](${L.doze}) أن وضع Doze يؤجّل الشبكة والمزامنة والمنبهات العادية للتطبيقات. فجرّبوا التذكير على هاتف منسي فوق طاولة، لا في أيديكم. أما أي قناة لأي رسالة، ولماذا لا يصل بعضها، ففي [إشعارات التطبيق](${L.notifications}).`,
      ] },
      { heading: 'لكل دور شاشته', body: [
        `يُحكم على برنامج إدارة المهام للموظفين بما لا يعرضه.`,
      ], list: [
        `**من ينجز** يرى اليوم. ثلاثة أسطر. زر كبير ليقول «تم»، وزر صغير ليقول «أنا متوقف». والغد في الأسفل، لمن أراد.`,
        `**المسؤول** يرى ما هو عالق، ويرى قبل كل شيء ما ينتظر جوابه هو. لا نشاط كل شخص دقيقة بدقيقة.`,
        `**الإدارة** ترى الوعود المتأخرة لزبون. نحو عشرة أسطر، لا ثلاثمئة.`,
        `**من طلب** يرى أين وصل طلبه، بلا اتصال. هو من كان يتصل من قبل.`,
      ], after: [
        `حبل واحد وأربع نوافذ. لا أحد مضطر إلى معرفة الأداة كلها كي يستعملها.`,
      ] },
      { heading: 'عطلة أو مرض أو مغادرة: غسيل الغائبين', body: [
        `يمرض شخص يوم الثلاثاء. تبقى مهامه التسع معلّقة باسمه، ونكتشف الثالثة منها بعد أسبوعين، من زبون.`,
      ], list: [
        `**غياب معروف:** تُظهر الأداة قبل المغادرة ما سيحين موعده خلال الغياب. نسلّم، أو نؤجل، أو نلغي. ثلاثة أزرار.`,
        `**غياب مفاجئ:** يوزّع القائمةَ شخصٌ مخوَّل. وتحتفظ كل مهمة بقصتها، فلا يبدأ من يتسلمها من جديد.`,
        `**مغادرة نهائية:** لا مهمة ولا تكرار يبقى بذلك الاسم. قاعدة «كل يوم اثنين» لشخص غادر مهمةٌ شبح.`,
        `**عند العودة،** ترجع المهام غير المنتهية، أو لا ترجع. نسأل.`,
      ], after: [
        `أما العطل نفسها، بأرصدتها والموافقة عليها، فتعيش في برنامج آخر؛ وهذه [قائمة موثقة ببرامج الموارد البشرية](${L.rh}). تطبيق المهام يحتاج فقط إلى أن يعرف من هو حاضر.`,
      ] },
      { heading: 'شاشة مشقوقة وقفازات وطابق تحت الأرض', body: [
        `لا يجري الاختبار في المكتب. يجري في مخزن، بهاتف عمره ثلاث سنوات، وزجاج مشقوق، وقفازات، وإشارة شبكة مترددة.`,
      ], list: [
        `**أزرار نلمسها بلا تصويب.** إجراء واحد في كل شاشة.`,
        `**قائمة اليوم موجودة في الهاتف من قبل.** نفتحها، ونؤشّر، ونصوّر. أما الإرسال فيأتي لاحقاً.`,
        `**الشاشة تقول الحقيقة:** «مسجّل هنا، لم يُرسل بعد». لا «تم» لم تغادر الهاتف.`,
        `**لا شيء يُرسل مرتين،** حتى لو ضغطنا ثلاث مرات بنفاد صبر.`,
      ], after: [
        `في الويب، تصف [وثائق MDN](${L.sync}) المزامنة في الخلفية: ما إن تعود الشبكة حتى يوقظ المتصفحُ التطبيقَ ليرسل ما كان ينتظر. وتوضح أن المتصفح قد يعيد المحاولة عدداً محدوداً من المرات. فيجب إذن أن نرسل أيضاً عند الفتح التالي، وأن نُظهر ذلك.`,
        `**وإن أغلق شخصان المهمة نفسها، واحد في الأسفل وآخر في المكتب؟** نحتفظ بالحركتين، ومع كل منهما ساعتها. النتيجة نفسها: المهمة مغلقة، مرة واحدة. نتيجتان متعارضتان، «تم» و«مستحيل»: يحسم شخص. الأداة لا تختار في صمت. والآلية كاملة في [تطبيق يعمل بلا إنترنت](${L.horsligne}). وللفرق التي تُصلح في الميدان بقطع غيار وأوامر عمل، انظروا [التقني الذي غادر بلا القطعة](${L.technicien}) و[برامج تسيير الصيانة](${L.gmao}).`,
      ] },
      { heading: 'نكتب بالعربية، ونقرأ بالفرنسية، ونتكلم كما نتكلم', body: [
        `في المحل يكتبون بالفرنسية. وفي الورشة يقرؤون العربية. والرسائل الصوتية تخلط بينهما في جملة واحدة. لا ينبغي لأحد أن يتكيف كي تعمل الأداة.`,
      ], list: [
        `**كل شخص يختار لغة شاشته.** والأزرار تتبعه، من اليمين إلى اليسار بالعربية.`,
        `**نص المهمة يبقى كما كُتب.** ويمكن أن تظهر تحته ترجمة، مكتوب عليها أنها ترجمة.`,
        `**النماذج موجودة باللغتين،** وقد راجعها شخص. «فحص الوصلة» عبارة لا تُترك للتخمين.`,
        `**البحث يجد «facture» و«فاتورة»،** بالحركات أو بدونها، وبالهمزة أو بدونها.`,
        `**القراءة بصوت عالٍ.** مكبّر صوت بجانب كل سطر يساعد الأيدي المشغولة والعيون المتعبة.`,
      ], after: [
        `أما فخاخ العرض والأرقام والتواريخ فهي في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'مهمة تولد وحدها وتنصرف وحدها', body: [
        `هنا يصبح برنامج إدارة المهام المرتبط بنظامكم شيئاً آخر غير قائمة. يقع حدث في نظام ERP أو CRM، فتظهر المهمة مملوءة.`,
      ], list: [
        `**دفعة منتظَرة لم تصل.** تُفتح مهمة لمن يتابع هذا الزبون. وصلت الدفعة مساءً؟ تُغلق المهمة، ومعها السبب.`,
        `**سلعة نزلت تحت حدّها الأدنى.** «اطلب اثني عشر مصباحاً»، مرتبطة بالسلعة وبالمورّد.`,
        `**عقد ينتهي بعد 60 يوماً.** تصل المهمة ما دام هناك وقت للحديث فيه.`,
        `**طلبية تغيّرت بعد الموافقة عليها.** تتلقى الورشة مهمة، لا رسالة إلكترونية أخرى.`,
      ], after: [
        `ثلاث قواعد. **حدث واحد ينشئ مهمة واحدة،** حتى لو كرره النظام خمس مرات. **وحين يزول السبب تزول المهمة،** وإلا طالبنا زبوناً دفع أمس. **ويمكن أن نقول «ليس هذه المرة»،** كي لا تُلحّ الآلة غداً. كيف توصلون الأنظمة الموجودة عندكم: [ربط برنامج موجود](${L.integrer}). وأي الأعمال تؤتمتون أولاً: [من أين نبدأ](${L.automatisation}). وإن كنتم ما زلتم تبحثون أين تحفظون زبائنكم، فهذه [برامج CRM](${L.crm}).`,
      ] },
      { heading: 'الذكاء الاصطناعي يناول الغسيل، وأنتم تضعون المشبك', body: [
        `هو نافع حيث ننسخ. وخطِر حيث نَعِد.`,
      ], list: [
        `**يقترح مهمة** من رسالة أو محضر: فعل، ونتيجة، واسم محتمل، وموعد محتمل. ويترك فارغاً ما لم يجده، بدلاً من أن يخترع.`,
        `**يقرّب بين المكرر.** «الاتصال بالنجار» و«سؤال وليد عن الخشب»، أهما شيء واحد؟ يسأل.`,
        `**يحضّر ملخص الثامنة:** ما ينتظركم، وما تأخر على زبون، وما تحرّك.`,
        `**يجد.** «ماذا قررنا بشأن لافتة المحل؟»، ومع الجواب رابط المهمة.`,
      ], after: [
        `**ويؤكد شخصٌ الاسمَ والموعد في كل مرة.** والذكاء الاصطناعي لا ينقّط الناس. لا علامة، ولا ترتيب، ولا «أكثر الموظفين إنتاجاً هذا الشهر». النموذج الذي يقرأ المهام المتأخرة لا يعرف أن اثنتي عشرة منها كانت تنتظر جواباً من المسؤول. أما أنتم فتعرفون.`,
      ] },
      { heading: 'ما لا ينبغي عدّه', body: [
        `عدّوا المهام التي أنهاها كل شخص، تحصلوا على الكثير منها. ستُقطَّع «إعادة ترتيب الواجهة» إلى إحدى عشرة قطعة. وستُؤخذ السهلة. أما الصعبة فتبقى في قاع الطست، والمنحنى يصعد.`,
        `قيسوا الحبل بدلاً من ذلك.`,
      ], preOrdered: [
        `**الوقت بين الطلب وأول جواب.** نعم، أو لا، أو سؤال. الصمت هو ما يكلّف.`,
        `**المهام المعادة، وأسبابها.** تكرر «لا أملك مفتاح المستودع» خمس مرات؟ اصنعوا نسخة من المفتاح.`,
        `**المهام التي تنتظر أحداً،** ومنذ كم يوم. حسب السؤال، لا حسب الشخص.`,
        `**المواعيد التي وُعد بها وحُفظت.** وما تغيّر منها باتفاق يُحسب محفوظاً.`,
      ], after: [
        `أربعة أعداد للفريق كله. **وإن استُعمل عدد لترتيب الناس، توقف عن قول الحقيقة.**`,
      ] },
      { heading: 'كي تبقى الأداة حية بعد ثلاثة أسابيع', body: [
        `حماس أول يوم أحد لا يثبت شيئاً. إليكم ما يُتعب التطبيق، وما يمكن فعله. هذه نصائح، لا إحصاءات.`,
      ], list: [
        `**نكتب مرتين.** المهمة في الأداة وفي الدفتر. اختاروا، ثم أغلقوا الآخر. حقاً.`,
        `**خانات كثيرة.** احذفوا كل ما لم يقرأه أحد منذ عشرة أيام.`,
        `**الإدارة تواصل بالرسائل الصوتية.** الفريق يتبع ما تفعلون، لا ما تعلنون. رسالة صوتية؟ حوّلوها أنتم إلى مهمة، أمام الجميع.`,
        `**يبدأ الجميع في اليوم نفسه.** ابدأوا بفريق واحد وبنوع واحد من المهام. وسيأتي الآخرون ليسألوا.`,
        `**لا أحد ينظّف.** عشر دقائق كل أسبوع: نغلق، ونعيد، ونحذف. حبل مليء بغسيل قديم لا ينفع أحداً.`,
        `**لا يعود شيء حسن على من يؤشّر.** أروه ما يكسبه: اتصالات أقل، ولا مزيد من «هل أنجزتها؟».`,
      ], after: [
        `قاعدة بسيطة تمسك كل ما سبق: **ما ليس على الحبل ليس وعداً.** تسري على الفريق. وتسري على من يدير أيضاً.`,
      ] },
      { heading: 'نتابع العمل لا الناس', body: [
        `التطبيق نفسه قد يعين فريقاً وقد يخنقه. والفرق في بضعة اختيارات، نتخذها قبل أول سطر برمجي.`,
      ], list: [
        `**لا تحديد للمواقع.** نعرف أن الوصلة غُيّرت. ولا نعرف أين كان الشخص عند 11:20.`,
        `**لا ترتيب للموظفين،** ولا منحنى فردي معلّق على الجدار.`,
        `**ساعة الصورة تؤرّخ العمل.** ولا تقيس استراحة.`,
        `**في المساء وفي عطلة الأسبوع تصمت الأداة،** إلا ما قررتم معاً أن تسمّوه عاجلاً.`,
        `**كل شخص يرى ما يُحفظ عنه،** والمهام القديمة تُمحى وفق قاعدة مكتوبة.`,
      ], after: [
        `ما يحق لكم حفظه أو النظر فيه أو إرساله بعد ساعات العمل يعود إلى النظام الداخلي لمؤسستكم وإلى مستشاركم القانوني. اسألوا قبل البناء. أما أين تنام هذه البيانات فقرار آخر: [خادم في الجزائر أو في أوروبا](${L.heberger}).`,
      ] },
      { heading: 'بصراحة، لا تبنوا إذا…', body: [
        `التطبيقات الموجودة تؤدي الحالة العامة أداءً جيداً جداً. قوائم، ومواعيد، وتذكير، وتعليق: هذا محلول.`,
      ], list: [
        `**عددكم قليل وأنتم متقاربون.** ورقة على الجدار، وقلم مربوط بخيط.`,
        `**مهامكم تشبه مهام الجميع.** جرّبوا أداتين موجودتين بعشر مهام حقيقية، بالعربية والفرنسية، على أقدم هاتف في الفريق.`,
        `**المشكلة الحقيقية قرار لم يُتخذ.** لن يقول أي تطبيق نعم بدلاً منكم.`,
        `**لن يعتني أحد بالأداة.** تحتاج إلى شخص واحد، ساعة في الأسبوع.`,
      ], after: [
        `**ابنوا حين تولد المهام من نظامكم أنتم.** حين يكون لمهنتكم دليلها الخاص. حين لا تدخل فروعكم وأدواركم في أي خانة جاهزة. أو حين يكون التطبيق هو المنتج الذي ستبيعونه. وقبل ذلك كله، قوموا بتجربة لا تتطلب إلا ورقة: اكتبوا طوال أسبوع كل طلب ومعه اسم وموعد ونتيجة. ثم عدّوا ما ثبت منها.`,
      ] },
      { heading: 'نستعمل، أو نربط، أو نبني', body: [
        `ثلاث طرق. توقفوا لحظة عند الثانية.`,
      ], list: [
        `**الاستعمال:** أداة موجودة لإدارة المهام. تحققوا من ثلاثة أشياء قبل الالتزام: التصدير الكامل، والعربية على الهاتف، والعمل بلا شبكة.`,
        `**الربط:** أداة المهام تناسبكم، لكنها لا تعرف شيئاً عن طلبياتكم. جسر ينشئ المهمة حين تتغير الطلبية، ويغلقها حين يُحل الأمر. برمجة قليلة، وفرق حقيقي.`,
        `**البناء:** تطبيق مستقل، أو جزء داخل البرنامج الذي يفتحه فريقكم من قبل. فالمهمة المعروضة في صفحة الطلبية لا تحتاج إلى تطبيق إضافي.`,
      ], after: [
        `تريدون أن تجعلوا منه منتجاً لمهنة بعينها، كتسيير العمارات أو العيادات أو سلاسل المحلات؟ إذن يجب أن يبقى كل زبون في بيته، بنماذجه وفرقه: [بناء SaaS](${L.multi}).`,
      ] },
      { heading: 'التقدم بالأدلة، مع فريق حقيقي', body: [
        `خطوة، ثم دليل. وإن لم يأت الدليل، توقفنا وصحّحنا.`,
      ], preOrdered: [
        `**فريق حقيقي واحد، ومهمة حقيقية واحدة تعود، وهواتفهم هم.** فتح محل، مثلاً. الدليل: تُنجز القائمة كل صباح من دون أن يطالب بها أحد.`,
        `**من الرسالة إلى المهمة.** الدليل: تدخل طلبات يوم كامل إلى الأداة بلا إعادة كتابة، ولكل منها اسم.`,
        `**القبول والرفض والإعادة.** الدليل: رُفضت مهمة ومعها سببها، وعرف صاحب الطلب ذلك في الحال.`,
        `**انتظار شخص.** الدليل: يصل سؤال إلى الشخص الصحيح، والجواب يعيد المهمة إلى الحركة.`,
        `**التكرار.** الدليل: مهمة أُنجزت متأخرة، ويوم جمعة، ونهاية فيفري، والموعد التالي هو ما كنتم كتبتموه.`,
        `**بلا شبكة.** الدليل: هاتفان مقطوعان يغلقان المهمة نفسها، ولا يضيع شيء ولا يتكرر.`,
        `**التنبيهات.** الدليل: يوم واحد نعدّه، وقد أبقى الفريق الصوت مفتوحاً.`,
        `**الربط مع ERP أو CRM.** الدليل: حدث أُرسل خمس مرات ينشئ مهمة واحدة، ووصول الدفعة يغلقها.`,
        `**قائمة الاثنين** حسب من ننتظره. الدليل: يبدأ الاجتماع بأجوبة.`,
      ], after: [
        `الدليل الأول وحده يكفي لتعرفوا هل تواصلون.`,
      ] },
      { heading: 'لمن يتولى الإعلام الآلي', body: [
        `اقرأوا هذا قبل أن تقولوا نعم لـ«تطبيق مهام صغير».`,
      ], list: [
        `**المهمة آلة حالات، ومعها تاريخها.** مقترحة، مقبولة، تنتظر شخصاً، منتهية، مُراجَعة، معادة، ملغاة. نضيف أسطراً ولا نكتب فوقها.`,
        `**خانة واحدة لصاحب المهمة،** إجبارية. وخانة أخرى للشخص المنتظَر. سؤالان مختلفان.`,
        `**قاعدة التكرار تعيش منفصلة عن مواعيدها.** تغيير القاعدة لا يعيد كتابة الماضي. والموعد الذي لم يُغلق يوقف ما بعده.`,
        `**منطقة زمنية وتقويم عمل،** بما فيه الأعياد، في جدول يحدّثه شخص.`,
        `**إنشاء لا يتكرر (idempotent):** لكل حدث من ERP مفتاح، والمفتاح نفسه لا ينشئ مهمتين أبداً.`,
        `**صندوق إرسال (outbox) وطابور للتنبيهات.** تُحفظ المهمة والتنبيه معاً، ثم يأتي الإرسال، مع إعادة المحاولة. والملخص عمل مجدول ومراقَب.`,
        `**قواعد تعارض مكتوبة** للعمل بلا شبكة، خانة بخانة. وقاعدة «الأخير يفوز» لا تصلح لـ«تم» مقابل «مستحيل».`,
        `**صلاحيات حسب الفريق والمكان والزبون،** يتحقق منها الخادم، ولا يكفي إخفاؤها في الشاشة.`,
        `**بحث بالعربية والفرنسية،** لا يتوقف عند الحركات والهمزة، مع عرض النص الأصلي.`,
        `**المرفقات على حدة،** تُصغَّر قبل الإرسال، ويُستأنف إرسالها بعد الانقطاع.`,
        `**سجل تدقيق وتصدير** يمكن فتحه في مكان آخر.`,
      ], after: [
        `لا شيء غريب: قاعدة بيانات علائقية، وواجهة برمجية، وطابور أعمال، وتطبيق هاتف له قاعدته المحلية. الصعوبة ليست في الأدوات، بل في القواعد.`,
      ] },
      { heading: 'صفحة واحدة ترسلونها إلى الجميع', body: [
        `املأوها مع شخص ينجز العمل، لا مع من يوزّعونه فقط.`,
      ], preOrdered: [
        `**ما ضاع الشهر الماضي.** ثلاث قصص حقيقية، في سطرين لكل منها.`,
        `**من:** كم شخصاً، وكم مكاناً، ومن يكلّف من.`,
        `**من أين تأتي الطلبات اليوم:** صوت، رسالة، هاتف، اجتماع، برنامج.`,
        `**ماذا تعني «تم»** لأكثر ثلاث مهام تكراراً عندكم.`,
        `**ما الذي يعود:** القائمة، وأمام كل سطر: من التاريخ المخطَّط أم من يوم الإنجاز.`,
        `**أسبوع عملكم،** وماذا نفعل بموعد يقع في يوم راحة.`,
        `**الأدلة النافعة،** ومن تنفع.`,
        `**ما هو العاجل،** وكم واحداً في الوقت نفسه، ومن يحق له أن يقول ذلك.`,
        `**البرامج الموجودة،** والأحداث التي ينبغي أن تنشئ مهمة.`,
        `**الهواتف:** هواتفكم أم هواتفهم، وكم عمرها، وعلى أي شبكة.`,
        `**اللغات،** كتابةً وصوتاً.`,
        `**ما لا تريدونه:** تحديد المواقع، وترتيب الموظفين، ورسائل الليل.`,
        `**الدليل الأول،** ومعه اسم الفريق الذي سيجرّب.`,
      ], after: [
        `ولتحويل هذه الصفحة إلى وثيقة يمكن تسعيرها ومقارنتها، انظروا [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لتطوير تطبيق إدارة المهام في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقل ما لا نعرفه: **لا نعرف أيُّ هذه الشركات سبق لها أن بنت تطبيقاً للمهام، ولم نتحقق من ذلك.** هذه قوائم مع مصادرها، لتعرفوا إلى من تكتبون.`,
      ], list: [
        `**تطبيق على هواتف الفريق:** [شركات تطوير تطبيقات الهاتف](${L.mobileList}).`,
        `**أداة مرتبطة بنظام ERP عندكم، على مقاسكم:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**منتج تبيعونه لمهنة بعينها:** [تطوير SaaS](${L.saasList}).`,
      ], after: [
        `ثم اطرحوا الأسئلة السبعة نفسها على كل شركة، وعلى شركتنا كغيرها.`,
      ], ordered: [
        `**«هذه رسالة صوتية حقيقية. أروني كيف تصبح مهمة.»** عدّوا الحركات.`,
        `**«الشخص رفض. من يعرف ذلك، ومتى؟»**`,
        `**«فحص كان موعده 1 فيفري وأُنجز يوم 9. ما الموعد التالي؟»** الجواب الصحيح يبدأ بسؤال.`,
        `**«اقطعوا الشبكة عن هاتفين، وأغلقوا المهمة نفسها فيهما، ثم أعيدوا تشغيلها.»**`,
        `**«كم تنبيهاً سيصلني في يوم مثل أمس؟»** نريد عدداً، لا ابتسامة.`,
        `**«هذه المهمة متأخرة. أروني من الذي ننتظره.»**`,
        `**«في حالتنا، ما الذي لا ينبغي بناؤه؟»**`,
      ] },
      { heading: 'Symloop: تعالوا بالرسالة التي لم ينفذها أحد', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وأنظمة SaaS، و[أنظمة ذكاء اصطناعي](${L.ai})، منها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
        `وطريقة عملها في أربعة مشابك.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** حالات المهمة، وقواعد التكرار، والتنبيهات، وما لن يُنجز.`,
        `**عرض تجريبي كل أسبوعين.** أعطوا الهاتف لمن سينجز المهام، وانظروا بلا كلام.`,
        `**الشيفرة والحسابات باسم الزبون.** ولأي قاعدة أخرى، كمحو المهام القديمة مثلاً، اطلبوا كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته من مصدره.`,
      ], after: [
        `انظروا [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتبوا إلينا](${L.contact}) ومعكم ثلاثة طلبات ضاعت الأسبوع الماضي، بلا أسماء. قولوا أين أُلقيت، ومتى اكتشفتم ذلك. وإن كانت ورقة على الجدار تكفيكم، فخذوا الورقة.`,
      ] },
      { heading: 'أسئلة تُطرح قبل شدّ الحبل', faq: [
        { q: 'هل يوجد برنامج إدارة مهام مجاني؟', a: `نعم، يوجد منها، وهي تكفي شخصاً واحداً أو فريقاً صغيراً في غرفة واحدة. وقبل أن تضعوا فيها مؤسسة كاملة، انظروا إلى حدود النسخة المجانية: عدد الأشخاص، والتاريخ المحفوظ، والتصدير، والعربية، والعمل بلا شبكة. أما الأداة الخاصة بكم فلها معنى حين تولد المهام من نظامكم، أو حين تطلب مهنتكم دليلها الخاص.` },
        { q: 'كيف ننظّم مهام فريق خطوة بخطوة؟', a: `اختاروا فريقاً واحداً ونوعاً واحداً من المهام. اكتبوا ماذا تعني «تم». أعطوا كل مهمة اسماً ونتيجة وموعداً. دعوا الشخص يقبل أو يرفض. حدّدوا عدد ما يُفتح في وقت واحد. ومرة في الأسبوع، انظروا إلى المهام المتأخرة حسب من ننتظره، وأجيبوا عن الأسئلة التي توقفها. وبعد ذلك فقط أضيفوا نوعاً ثانياً.` },
        { q: 'ألا تكفي مجموعة مراسلة؟', a: `للكلام، نعم. أما للوعد، فلا: الرسالة لا تقول دائماً من ولا متى، ثم تصعد وتخرج من الشاشة. في صباحنا المركّب 9 طلبات من 18 رسالة، وطلب واحد فقط فيه اسم وموعد ونتيجة. احتفظوا بالمجموعة للأخبار والصور، واجعلوا مما يجب إنجازه مهمة.` },
        { q: 'هل برنامج إدارة المهام للموظفين نوع من المراقبة؟', a: `يتوقف ذلك على ما نضعه فيه. متابعة المهمة لا تستلزم متابعة الشخص: لا تحديد للمواقع، ولا ترتيب، ولا علامات. أما ما يحق لكم حفظه أو النظر فيه أو إرساله خارج ساعات العمل فاسألوا عنه محامياً أو محامية، ثم يُكتب في النظام الداخلي للمؤسسة. اسألوا قبل البناء.` },
        { q: 'كيف ندير المهام المتكررة بلا تكرار الأسطر؟', a: `اكتبوا القاعدة على حدة: كل 30 يوماً من التاريخ المخطَّط، أو من يوم الإنجاز، أو أول أحد، أو آخر يوم عمل. وقولوا ما مصير موعد يقع في يوم راحة. وما دامت الأخيرة لم تُنجز، فلا تنشئوا أخرى: سطر واحد فيه «متأخرة منذ» خير من أربعة أسطر متطابقة.` },
        { q: 'هل يعمل التطبيق بلا إنترنت؟', a: `يمكنه ذلك، إذا كانت قائمة اليوم محفوظة في الهاتف، وكانت الحركات تُسجَّل فيه قبل إرسالها. اشترطوا أن تفرّق الشاشة بين «مسجّل هنا» و«أُرسل». وجرّبوا بهاتفين مقطوعين يغلقان المهمة نفسها: عند عودة الشبكة يجب أن نجد الحركتين، ويحسم شخص إن تعارضتا.` },
        { q: 'هل يمكن أن يكون تطبيق إدارة المهام بالعربية؟', a: `نعم. يختار كل شخص لغة شاشاته، وتُقرأ العربية من اليمين إلى اليسار حتى في الأزرار والتواريخ. ويبقى نص المهمة كما كُتب، وتحته ترجمة لمن أرادها. اطلبوا من شخص من المهنة أن يراجع النماذج، وجرّبوا البحث باللغتين.` },
        { q: 'ما الفرق بينه وبين برنامج إدارة المشاريع؟', a: `المهمة وعد قصير الأجل: اسم وموعد ونتيجة. أما المشروع فمهام كثيرة يتوقف بعضها على بعض، ومعها عبء عمل ووقت مستهلك وعمل متبقٍّ. وإن كانت أيامكم موزعة بين عدة ورشات والأشخاص أنفسهم، فاقرأوا [كيف تديرون عدة مشاريع في وقت واحد](${L.projets}).` },
        { q: 'كيف نربط المهام بنظام ERP أو CRM؟', a: `ابدأوا بحدث واحد، كدفعة منتظَرة لم تصل. ينشئ الحدث مهمة مرتبطة بالزبون، ومهمة واحدة حتى لو أُرسل عدة مرات. وحين تصل الدفعة تُغلق المهمة ومعها سببها. برنامجكم بلا واجهة برمجية؟ قد يكفي تصدير منتظم كبداية.` },
        { q: 'كيف نجعل الفريق يستعمله فعلاً؟', a: `ابدأوا صغيراً، بمهمة تعود ويعرفها الجميع. اطلبوا ثلاثة أشياء، لا عشرة. اسمحوا بالرفض. أغلقوا الدفتر القديم. واستعملوه أنتم: فحين تظل الإدارة ترسل عملها بالرسائل الصوتية، يتبع الفريق الصوت، لا الأداة.` },
        { q: 'ماذا يمكن للذكاء الاصطناعي أن يفعل في أداة المهام؟', a: `أن يقترح مهمة من رسالة أو تسجيل صوتي أو محضر، وأن يقرّب بين مهمتين متشابهتين، وأن يحضّر ملخص الصباح. ويؤكد شخصٌ دائماً الاسم والموعد. ولا ينبغي له أن ينقّط الناس ولا أن يقارن بينهم: فهو يرى التأخر، ولا يرى الجواب الذي كان منتظَراً.` },
        { q: 'ماذا نحضّر قبل الاتصال بشركة؟', a: `ثلاثة طلبات ضاعت الشهر الماضي. قائمة ما يعود كل أسبوع وكل شهر. عدد الأشخاص والأماكن. أقدم هاتف في الفريق. البرامج الموجودة. ماذا تعني «تم» لأكثر مهامكم تكراراً. واسم الفريق الذي سيجرّب أولاً.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'المهمة وعد بين شخصين.' },
      { after: 9, text: 'لقد استعجلتم للتو الشخص الذي ينتظركم.' },
      { after: 13, text: 'غيّروا القائمة التي تنظرون إليها يوم الاثنين، لا الناس.' },
    ],
    cta: { eyebrow: 'فريقكم وأماكنكم وقواعدكم', title: 'أي طلب ضاع هذا الأسبوع؟', body: 'اكتبوا إلينا ومعكم ثلاثة طلبات سقطت من الحبل: أين أُلقيت، ومتى اكتشفتم ذلك. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux/', kind: '2027', name: 'برنامج تنظيم المواعيد: الخانة الفارغة والقاعة والساعتان' },
      { href: L.projets, kind: 'مشاريع', name: 'عدة مشاريع والأشخاص أنفسهم' },
      { href: L.notifications, kind: 'تنبيهات', name: 'أي قناة لأي رسالة' },
      { href: L.transcription, kind: 'اجتماعات', name: 'من المحضر إلى المهام' },
      { href: L.horsligne, kind: 'بلا شبكة', name: 'العمل حين تنقطع الشبكة' },
      { href: L.automatisation, kind: 'أتمتة', name: 'بأي المهام نبدأ' },
      { href: L.roles, kind: 'صلاحيات', name: 'من يرى ماذا ومن يغيّر ماذا' },
    ] },
  },
};

const KEYWORDS = "application gestion des tâches, application de gestion des tâches, logiciel gestion des tâches, outil gestion des tâches, application suivi des tâches, outil gestion tâches équipe, application gestion des tâches équipe, logiciel gestion des tâches entreprise, tâches répétées, checklist ouverture magasin, rappel de tâches, suivi des tâches équipe, qui fait quoi pour quand, définition de fini, travail en cours, gestion des tâches algérie, task management app, task management software, team task app, task tracking app, recurring tasks, opening checklist app, task management software algeria, برنامج إدارة المهام, تطبيق إدارة المهام, برنامج إدارة المهام للموظفين, نظام إدارة المهام, متابعة المهام, المهام المتكررة, إدارة المهام الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
