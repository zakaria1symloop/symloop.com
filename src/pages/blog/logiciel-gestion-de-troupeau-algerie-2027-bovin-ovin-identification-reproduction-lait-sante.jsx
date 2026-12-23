import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-de-troupeau-algerie-2027-bovin-ovin-identification-reproduction-lait-sante.mjs';

const SLUG = 'logiciel-gestion-de-troupeau-algerie-2027-bovin-ovin-identification-reproduction-lait-sante';
const FIGURES = ['etable', 'geste', 'colonnes'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  listTopApp: '/top-entreprises-developpement-application-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listProd: '/logiciels-gestion-production-algerie/',
  volaille: '/blog/comment-gerer-une-ferme-de-poulets-de-chair-algerie-2027-logiciel-elevage-avicole-carnet-de-bande-mortalite-indice-de-consommation-cout-du-kilo/',
  connecte: '/blog/elevage-connecte-suivi-betail-algerie-2026/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  agro: '/blog/logiciel-agroalimentaire-algerie-2027-tracabilite-des-lots-de-la-matiere-a-la-palette-rappel-rendement-controles-qualite-dlc-erp-production/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  agent: '/blog/agent-ia-entreprise-algerie-2027-par-ou-commencer-ce-qui-marche/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel gestion de troupeau · Application mobile d’élevage · Bovins, ovins, caprins · Algérie · 2027', title: 'Logiciel gestion de troupeau en Algérie (2027) : application mobile pour bovins, ovins et caprins, identification, reproduction, lait et santé, et comment elle est construite',
    dek: 'Logiciel gestion de troupeau en Algérie : ce que fait un logiciel de gestion de troupeau, et comment son application mobile est construite. Une fiche par animal, à la boucle ; la boucle lue avec un téléphone ; le travail dans l’étable sans réseau ; les naissances, achats, ventes, morts, changements de lot et pesées en quelques gestes ; la reproduction comme un calendrier ; la santé comme un journal ; le lait par animal ; le poids pour l’engraissement ; l’aliment relié à ce que le lot a produit ; l’effectif juste à toute date ; les tâches du vacher en arabe ou en français ; la vue du propriétaire et de plusieurs fermes ; les rôles ; l’IA ; le passage du cahier au logiciel ; un outil du marché ou une application sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel gestion de troupeau', 'Application gestion de troupeau', 'Logiciel gestion de troupeau bovin', 'Logiciel gestion de troupeau ovin', 'Logiciel gestion troupeau caprin', 'Logiciel gestion troupeau laitier', 'Application gestion troupeau ovin', 'Logiciel élevage'],
    intro: [
      `**Logiciel gestion de troupeau : c’est l’outil qui donne à chaque animal sa fiche, et qui garde chaque naissance, chaque soin, chaque pesée et chaque vente à la date où elle a eu lieu.** Son application mobile sert dans l’étable, la bergerie ou au pâturage, même sans réseau. Le propriétaire voit le troupeau entier, le jour même, où qu’il soit.`,
      `Cette page s’adresse au propriétaire ou au responsable d’un élevage en Algérie : un troupeau laitier, des bovins à l’engraissement, des moutons ou des chèvres ; une ferme ou plusieurs sites ; ou une coopérative, un groupe qui suit de nombreux éleveurs. Vous avez peut-être cherché « logiciel gestion de troupeau », « application gestion de troupeau », « logiciel gestion de troupeau bovin », « logiciel gestion de troupeau ovin » ou « logiciel élevage ». Elle dit ce que fait le logiciel, comment l’application mobile est construite, où un outil du marché suffit, et comment décider.`,
      `**Elle ne donne aucun conseil vétérinaire ni d’élevage : ni traitement, ni produit, ni dose, ni délai, ni ration, ni durée normale, ni valeur à atteindre. Le logiciel enregistre ce que la ferme et son vétérinaire décident. Elle ne dit pas ce que la réglementation demande pour l’identification des animaux, leurs mouvements, leur santé ou la collecte du lait : le logiciel est configuré avec les règles de la ferme, et les questions réglementaires et vétérinaires sortent du cadre de cette page. Elle ne donne aucun prix. Tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'Le cahier dans l’étable, la mémoire du vacher, le téléphone du propriétaire : sept scènes', body: [
        `Voici sept situations construites pour l’exemple. Tout y est inventé. Beaucoup d’éleveurs y reconnaîtront pourtant leur ferme.`,
      ], list: [
        `**Le cahier accroché au mur.** L’histoire de chaque animal est dans un cahier de l’étable, et dans la tête de celui qui s’occupe des bêtes. Le jour où il est absent, personne ne retrouve rien.`,
        `**« Lesquelles mettent bas ce mois-ci ? »** Personne ne peut répondre ce matin sans feuilleter le cahier page par page. Pour les brebis, personne ne sait dire lesquelles n’ont pas agnelé la saison passée.`,
        `**Le soin sans date.** Un animal a été soigné. On se souvient de l’avoir fait, pas du jour, ni de qui l’a fait.`,
        `**Le lait du troupeau, pas de la vache.** Le lait est écrit chaque jour pour tout le troupeau. La vache qui coûte plus qu’elle ne donne reste invisible.`,
        `**L’aliment sans lien.** L’aliment est acheté et distribué. Personne ne le relie à ce que le troupeau a produit.`,
        `**Le compte qui ne tombe plus juste.** Des animaux sont vendus, d’autres meurent, d’autres naissent. Le nombre écrit sur le papier ne correspond plus à ce qu’il y a dans l’étable.`,
        `**Le propriétaire en ville.** Il apprend les nouvelles par téléphone, ou par un message WhatsApp, des jours plus tard.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une négligence. Le travail d’un élevage se fait dehors, les mains occupées, souvent sans réseau. Un cahier convient tant que le troupeau est petit et qu’une seule personne écrit. Au-delà, il faut un endroit où chaque animal a sa fiche, et où chaque geste est noté le jour où il est fait. Cette page décrit cet endroit.`,
      ] },
      { heading: 'La réponse courte : ce que fait un logiciel gestion de troupeau, et ce que fait l’application mobile', body: [
        `Un logiciel de gestion de troupeau a deux moitiés. L’application mobile sert dans l’étable, la bergerie ou au pâturage : on y lit la boucle d’un animal et on note ce qui vient de se passer. L’espace web sert au bureau et au propriétaire : on y voit le troupeau entier, les calendriers et les chiffres.`,
      ], list: [
        `**Une fiche par animal.** Le numéro de boucle, le sexe, la race, la date de naissance, la mère et le père quand on les connaît, l’origine et le lot.`,
        `**Des événements notés sur place.** Naissance, achat, vente, mort, changement de lot, pesée : en quelques gestes, même sans réseau.`,
        `**La reproduction et la santé comme des calendriers.** Le logiciel tient les dates que la ferme et son vétérinaire fixent, et montre les animaux en retard.`,
        `**Le lait, le poids et l’aliment, rattachés à un animal ou à un lot.** C’est ce qui permet de voir celui qui coûte plus qu’il ne rapporte.`,
        `**L’effectif juste à toute date,** avec les mouvements qui l’expliquent.`,
        `**La vue du propriétaire,** à distance, le jour même.`,
      ], after: [
        `**Qui peut le faire en Algérie ?** Un outil d’élevage du marché convient quand votre façon de travailler ressemble à ce qu’il prévoit. Une application écrite pour votre ferme, votre coopérative ou votre groupe se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour une application mobile, une plateforme web ou un logiciel sur mesure ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Que vous ayez cherché « application gestion de troupeau », « logiciel gestion de troupeau bovin », « logiciel gestion de troupeau ovin », « logiciel gestion troupeau caprin », « logiciel gestion troupeau laitier » ou « logiciel élevage », la suite détaille chaque point. Elle commence par la fiche de l’animal.`,
      ] },
      { heading: 'Une fiche par animal : boucle, sexe, race, naissance, mère et père, origine, lot', body: [
        `Tout part d’une règle simple : un animal, une fiche, et une seule. La fiche porte le numéro de la boucle d’oreille, et c’est ce numéro qui relie tout le reste.`,
        `**Faites varier la taille du troupeau : l’étable se remplit, chaque animal à la couleur de ce qu’il attend, et le dessin dit ce que le cahier tient encore à cette taille.**`,
      ], visual: 'etable', after: [
        `Dans cet exemple construit, chaque case de vingt animaux compte 3 mises bas attendues ce mois, 2 animaux en retard à une étape, 1 rappel de soin et 14 animaux pour lesquels il n’y a rien à faire aujourd’hui. Cette répartition est inventée pour le dessin, comme la limite de 40 animaux au-delà de laquelle le cahier déborde : ce ne sont ni des mesures, ni des valeurs normales. Avec 80 animaux, toujours dans cet exemple construit, cela fait 12, 8, 4 et 56.`,
        `Ce que le dessin montre n’est pas ce partage. C’est qu’avec une fiche par animal, « qui attend quoi aujourd’hui ? » se lit d’un coup d’œil, quelle que soit la taille du troupeau. Voici ce que porte la fiche.`,
      ], ordered: [
        `**Le numéro de boucle.** Il identifie l’animal partout : dans l’étable, dans le logiciel, sur un bon de vente. Un animal qui change de boucle garde sa fiche ; l’ancien numéro reste dans l’historique.`,
        `**Le sexe, la race et la date de naissance.** Quand la date exacte n’est pas connue, la fiche le dit, plutôt que d’inventer une date.`,
        `**La mère et le père, quand on les connaît.** Un champ vide vaut mieux qu’un nom deviné. Les naissances notées dans le logiciel les remplissent d’elles-mêmes.`,
        `**L’origine.** Né à la ferme, ou acheté, et dans ce cas à qui et quand.`,
        `**Le lot ou la case.** Les vaches en lactation, les génisses, les taurillons à l’engraissement, les brebis, les agneaux : les noms des lots sont ceux de la ferme.`,
        `**Une photo, si elle aide.** Une marque, une robe particulière, une boucle abîmée.`,
        `**L’état.** Présent, vendu, mort, sorti : une fiche ne s’efface jamais, elle se ferme avec une date et un motif.`,
      ] },
      { heading: 'Lire la boucle avec un téléphone, et les autres appareils de l’élevage', body: [
        `Dans l’étable, personne ne veut chercher un animal dans une liste. Le téléphone doit trouver la fiche à partir de la boucle, de la façon la plus simple que la ferme peut utiliser.`,
      ], list: [
        `**Le numéro tapé.** Le plus simple, et toujours possible : on tape les derniers chiffres de la boucle, et le téléphone propose les animaux qui correspondent.`,
        `**Le code-barres.** Si la boucle en porte un, l’appareil photo du téléphone le lit.`,
        `**La boucle électronique.** Elle se lit avec un lecteur relié au téléphone. Le logiciel reçoit le numéro comme s’il avait été tapé.`,
        `**La bascule.** Une bascule qui sait transmettre le poids évite de le recopier. Sinon, le poids lu se tape, sur la même fiche.`,
        `**Le compteur à lait.** Là où la salle de traite en a un qui sait transmettre ses relevés, le logiciel peut les recevoir, animal par animal.`,
        `**Un appareil qui ne parle à rien.** Ce n’est pas un problème : sa valeur se tape à la main, et le logiciel la traite de la même façon.`,
      ], after: [
        `Chaque connexion se vérifie avec l’appareil réel, avant de construire quoi que ce soit : ce qu’il sait envoyer, sous quelle forme, et à quel moment. Cette page ne nomme aucun appareil ni aucune marque.`,
        `Les colliers GPS et les capteurs posés sur les animaux sont un autre sujet, traité ici : [élevage connecté, le suivi du bétail par capteurs](${L.connecte}).`,
      ] },
      { heading: 'Dans l’étable sans réseau : l’application enregistre tout de suite, et synchronise plus tard', body: [
        `Le réseau est souvent faible dans une étable, une bergerie ou un pâturage. Une application qui attend le réseau pour enregistrer sera abandonnée la première semaine.`,
      ], list: [
        `**Tout s’enregistre d’abord dans le téléphone.** La naissance, la pesée ou le soin sont gardés sur place, avec l’heure à laquelle ils ont été notés.`,
        `**Les fiches utiles sont déjà dans le téléphone.** Celles des animaux de la ferme, ou du lot du jour, pour qu’une boucle lue trouve sa fiche sans réseau.`,
        `**L’envoi se fait seul.** Quand le réseau revient, les événements partent vers le serveur, dans l’ordre, sans que personne y pense.`,
        `**Pas de doublon.** Une coupure pendant l’envoi ne crée pas deux naissances : chaque événement porte un identifiant qui le rend unique.`,
        `**Les conflits sont montrés, pas cachés.** Si deux personnes ont noté le même animal de deux façons, le logiciel garde les deux et demande à quelqu’un de trancher.`,
        `**Le téléphone dit ce qui reste à envoyer.** Un petit compteur suffit : celui qui travaille sait que ses saisies ne sont pas perdues.`,
      ], after: [
        `Le détail de cette mécanique a sa page : [l’application hors ligne, base locale, file d’attente et conflits](${L.horsligne}).`,
      ] },
      { heading: 'Les événements en quelques gestes : naissance, achat, vente, mort, changement de lot, pesée', body: [
        `Le vacher ou le berger n’a pas les mains libres longtemps. Un événement doit se noter en trois gestes : lire la boucle, choisir l’événement, indiquer l’essentiel et valider.`,
        `**Choisissez un événement : le dessin montre les trois gestes sur le téléphone, puis les quatre endroits qui se mettent à jour d’eux-mêmes.**`,
      ], visual: 'geste', after: [
        `Ces quatre événements sont des exemples construits, et le numéro de boucle 0427 est inventé. Ce que le dessin montre : un événement noté une seule fois, dans l’étable, met à jour la fiche, le calendrier, l’effectif et la vue du propriétaire, sans que personne ne recopie rien.`,
        `Voici les événements que la plupart des fermes notent, et ce que chacun demande.`,
      ], ordered: [
        `**Naissance.** La mère, le sexe, et le numéro de boucle du jeune quand il est posé. La fiche du jeune s’ouvre, reliée à celle de sa mère.`,
        `**Achat.** Le vendeur, la date, les numéros de boucle. Les fiches s’ouvrent avec leur origine.`,
        `**Vente.** L’acheteur, la date, les animaux. Les fiches se ferment, et l’effectif baisse le jour même.`,
        `**Mort.** La date et ce qui a été constaté, en quelques mots. La fiche se ferme avec ce motif.`,
        `**Changement de lot.** L’animal passe d’un lot à l’autre, d’une case à l’autre ou d’un site à l’autre. Son historique le suit.`,
        `**Pesée.** Le poids lu, sur la bascule ou à la main. La courbe de l’animal gagne un point.`,
        `**Plusieurs animaux d’un coup.** Un lot entier qui change de pâturage, ou qui est pesé le même jour, se note en une seule saisie, animal par animal.`,
      ] },
      { heading: 'La reproduction : un calendrier que le logiciel tient, avec les dates de la ferme et de son vétérinaire', body: [
        `La reproduction est une suite d’étapes. Le cahier les note quand on y pense ; le logiciel les tient pour chaque femelle, et montre celles qui sont en retard.`,
      ], list: [
        `**Chaleur vue.** Le vacher ou le berger la note en deux gestes, avec l’heure.`,
        `**Saillie ou insémination.** La date, le mâle ou la semence utilisée, et la personne qui l’a faite.`,
        `**Contrôle.** Le résultat, noté par la personne qui l’a fait.`,
        `**Date prévue.** Le logiciel la calcule avec les durées que la ferme et son vétérinaire ont saisies. Il ne propose pas les siennes.`,
        `**Mise bas.** Elle ouvre la fiche du jeune et ferme le cycle.`,
        `**Les animaux en retard à chaque étape.** Une femelle sans chaleur notée, sans contrôle, ou qui n’a pas mis bas à la date prévue, apparaît dans une liste. Le seuil de retard est celui que la ferme a choisi.`,
        `**Pour les brebis et les chèvres, par lot.** Quand la lutte se fait par lot, le calendrier suit le lot, et la fiche de chaque femelle garde le résultat : a mis bas, ou non.`,
      ], after: [
        `Le logiciel ne dit pas quand mettre un animal à la reproduction, ni quelle durée est normale. Il garde les dates que la ferme et son vétérinaire ont fixées, et il prévient quand une date passe.`,
      ] },
      { heading: 'La santé comme un journal : ce qui a été vu, ce qui a été donné, par qui, et les rappels', body: [
        `Le journal de santé répond à une question simple : qu’est-il arrivé à cet animal, et quand ? Il ne remplace ni l’œil de l’éleveur, ni le vétérinaire.`,
      ], list: [
        `**Ce qui a été vu.** Quelques mots, une photo si elle aide, la date et la personne qui l’a noté.`,
        `**Ce qui a été donné.** Le nom écrit par la ferme ou par le vétérinaire, la date, l’animal ou le lot, et qui l’a donné.`,
        `**Les rappels.** Ceux que le vétérinaire ou la ferme fixent : un deuxième passage, un contrôle, une intervention sur tout un lot. Le logiciel les place à leur date et les met dans les tâches du jour.`,
        `**Les consignes du vétérinaire.** Elles s’attachent à la fiche ou au lot, telles qu’il les a écrites.`,
        `**Un historique par animal.** Avant une vente ou après un achat, la fiche montre tout ce qui a été noté.`,
        `**Un accès pour le vétérinaire.** Il voit les fiches et le journal, et peut écrire ses propres notes.`,
      ], after: [
        `Le logiciel ne propose aucun traitement, aucun produit, aucune dose et aucun délai. Il enregistre ce que la ferme et son vétérinaire décident, et il rappelle ce qu’ils ont demandé de rappeler. Les questions vétérinaires et réglementaires sortent du cadre de cette page.`,
      ] },
      { heading: 'Le lait, par animal ou par lot : voir la vache qui coûte plus qu’elle ne donne', body: [
        `Quand le lait est écrit chaque jour pour tout le troupeau, le total peut sembler correct alors qu’une vache donne peu et mange comme les autres. Noter par animal, même seulement certains jours, change ce que l’on voit.`,
        `**Activez les lignes : chaque ligne notée par animal fait apparaître une différence entre deux bêtes qui se ressemblent ; chaque ligne coupée reste une moyenne.**`,
      ], visual: 'colonnes', after: [
        `Dans cet exemple construit, les carrés sont des unités inventées pour le dessin, ni litres ni kilos, et les numéros de boucle 0412 et 0427 sont inventés. Au départ, trois lignes sont notées par animal (les mises bas, le journal de santé, les mouvements) et trois restent des moyennes (le lait, l’aliment, le poids).`,
        `Voici comment le lait se note, selon ce que la ferme peut faire.`,
      ], ordered: [
        `**Par animal, à chaque traite,** quand un compteur transmet ses relevés ou quand quelqu’un les tape.`,
        `**Par animal, certains jours seulement,** fixés par la ferme. C’est souvent assez pour voir les écarts entre deux vaches.`,
        `**Par lot, chaque jour,** quand c’est tout ce que la ferme peut noter. Le logiciel l’accepte, et le dit clairement à côté du chiffre.`,
        `**Le lait livré.** Ce qui part de la ferme, chaque jour, à côté de ce qui a été trait.`,
        `**Le lait écarté.** Le lait qui n’est pas livré, avec l’animal concerné et la raison notée par la ferme.`,
        `**Une seule définition.** « Lait par vache » veut-il dire par vache traite, ou par vache présente ? La ferme choisit une fois, et le logiciel l’écrit à côté du chiffre.`,
      ] },
      { heading: 'Le poids et la croissance, pour l’engraissement', body: [
        `Pour les taurillons, les agneaux ou les chevreaux à l’engraissement, la question est simple : qui grossit, et qui ne grossit pas ?`,
      ], list: [
        `**Une pesée par animal, à la date de la ferme.** Le rythme des pesées est celui que la ferme choisit.`,
        `**Une courbe par animal.** Chaque pesée ajoute un point. L’animal qui ne grossit pas se voit sur sa propre courbe, pas dans une moyenne.`,
        `**Une comparaison dans le lot.** Les animaux d’un même lot, côte à côte, sur la même période.`,
        `**Les objectifs, s’il y en a, sont ceux de la ferme.** Le logiciel ne propose aucun poids à atteindre.`,
        `**Le poids à la vente.** Il se note avec la vente, et ferme la courbe.`,
      ], after: [
        `Pour l’engraissement par bande, le poulet de chair a sa propre page : [comment gérer une ferme de poulets de chair](${L.volaille}).`,
      ] },
      { heading: 'L’aliment acheté et distribué par lot, relié à ce que le lot a produit', body: [
        `L’aliment se paie chaque semaine, et personne ne le relie à ce que le troupeau a produit. Le logiciel le relie au lot qui l’a mangé.`,
      ], list: [
        `**Les achats.** Ce qui entre, quand, de quel fournisseur, en quelle quantité. Le stock d’aliment se suit comme un stock.`,
        `**La distribution par lot.** Ce qui est donné à chaque lot, noté au téléphone par celui qui le distribue, ou chaque jour selon un plan que la ferme a écrit.`,
        `**Ce que le lot a produit.** Le lait livré, pour les vaches en lactation ; le poids gagné, pour l’engraissement.`,
        `**Le coût de l’aliment par litre ou par kilo gagné.** Un chiffre calculé toujours de la même façon, avec sa définition écrite à côté : quel aliment, quel lot, quelle période.`,
        `**Les écarts.** Un lot qui mange plus et produit moins apparaît dans la vue du propriétaire.`,
      ], after: [
        `Le logiciel ne propose aucune ration. Il montre ce qui a été distribué et ce qui a été produit, avec les quantités que la ferme a notées. Pour une usine qui transforme le lait ou la viande, la traçabilité a sa page : [logiciel agroalimentaire, de la matière à la palette](${L.agro}).`,
      ] },
      { heading: 'L’effectif à n’importe quelle date, et les mouvements qui l’expliquent', body: [
        `« Combien d’animaux avons-nous ? » La réponse doit être la même au bureau, dans l’étable et chez le propriétaire, et elle doit pouvoir s’expliquer.`,
      ], list: [
        `**L’effectif par catégorie.** Vaches, génisses, veaux, taurillons, brebis, agneaux, chèvres, boucs : les catégories sont celles de la ferme.`,
        `**À toute date.** Aujourd’hui, à la fin du mois dernier, au début de la saison.`,
        `**Les mouvements qui l’expliquent.** L’effectif de départ, plus les naissances et les achats, moins les ventes et les morts, plus ou moins les changements de catégorie : on arrive à l’effectif du jour.`,
        `**Un comptage dans l’étable.** On passe dans les cases avec le téléphone, on lit les boucles, et le logiciel montre ce qui manque et ce qui est en trop par rapport aux fiches.`,
        `**Chaque écart a un nom.** Un animal sur le papier et pas dans l’étable, ou l’inverse, devient une ligne à régler, pas un chiffre corrigé à la main.`,
      ], after: [
        `Les règles d’identification et de déclaration des mouvements ne sont pas traitées ici. Le logiciel est configuré avec les règles de la ferme ; les questions réglementaires sortent du cadre de cette page.`,
      ] },
      { heading: 'Les tâches du jour sur le téléphone du vacher : arabe ou français, gros boutons, peu de mots', body: [
        `Celui qui travaille avec les animaux n’a pas besoin du logiciel entier. Il a besoin de savoir ce qu’il doit faire aujourd’hui, et de le noter quand c’est fait.`,
      ], list: [
        `**Une liste du jour.** Les animaux à surveiller pour une mise bas, les chaleurs à observer, les rappels de soin, les pesées prévues, les animaux à changer de lot.`,
        `**En arabe ou en français.** Chacun choisit sa langue, et l’arabe se lit de droite à gauche, jusqu’aux boutons.`,
        `**De gros boutons, peu de mots.** Des icônes claires, des écrans que l’on utilise au soleil, avec des gants ou les mains mouillées.`,
        `**Fait, en un geste.** La tâche cochée devient un événement daté sur la fiche de l’animal.`,
        `**La note vocale.** Quand écrire est difficile, une note vocale s’attache à la tâche ou à la fiche.`,
        `**Un code par personne.** Même sur un téléphone partagé, chacun entre avec son code, pour que le journal sache qui a fait quoi.`,
      ], after: [
        `Une application de terrain se publie sur les stores, avec ses propres étapes : [comment publier une application, Google Play et App Store](${L.publier}).`,
      ] },
      { heading: 'La vue du propriétaire : alertes, tableau de bord, plusieurs fermes', body: [
        `Le propriétaire qui vit en ville ne doit plus apprendre les nouvelles par téléphone, des jours plus tard. Il voit ce qui s’est passé le jour même, et il est prévenu de ce qui compte.`,
      ], list: [
        `**Les alertes.** Une mort, une mise bas, un animal en retard, un stock d’aliment bas, un écart au comptage : la ferme choisit ce qui mérite une alerte, et à qui elle part.`,
        `**Les mises bas attendues** ce mois, animal par animal.`,
        `**Les animaux en retard** à chaque étape de la reproduction.`,
        `**Le lait par animal,** ou par lot quand c’est ce qui est noté.`,
        `**Les pertes.** Les morts et les sorties, avec leur motif.`,
        `**Le coût de l’aliment par litre ou par kilo gagné,** pour chaque lot.`,
        `**Une définition par chiffre.** Chaque chiffre dit comment il est calculé, et s’ouvre en liste d’animaux.`,
        `**Plusieurs fermes, une coopérative.** Une vue par ferme ou par site, et une vue de l’ensemble, avec les mêmes définitions partout. Un technicien qui suit plusieurs éleveurs voit les fermes qui lui sont confiées, et pas les autres.`,
      ], after: [
        `La construction d’un tableau de bord fiable a sa page : [le tableau de bord en temps réel, une définition par chiffre](${L.tableau}). Le choix du canal d’alerte aussi : [les notifications, quel canal pour quel message](${L.notifications}).`,
      ] },
      { heading: 'Rôles, journal et photos : propriétaire, vacher, vétérinaire, technicien, comptable', body: [
        `Plusieurs personnes touchent au troupeau. Chacune voit ce qui la concerne, et le logiciel garde la trace de qui a noté quoi.`,
      ], list: [
        `**Le propriétaire** voit tout, sur toutes ses fermes.`,
        `**Le vacher ou le berger** voit ses tâches, et note les événements de son lot ou de sa ferme.`,
        `**Le vétérinaire** voit les fiches, la reproduction et le journal de santé, et y écrit ses notes et ses rappels.`,
        `**Le technicien** d’une coopérative ou d’un groupe voit les fermes qu’il suit.`,
        `**Le comptable** voit les achats, les ventes et l’aliment, sans pouvoir modifier une fiche.`,
        `**Un journal.** Qui a noté, corrigé ou supprimé quoi, et quand. Une correction ne cache pas la valeur d’avant.`,
        `**Des photos qui font foi.** Prises dans l’application, datées, rattachées à l’animal, et envoyées quand le réseau revient.`,
      ], after: [
        `Ces deux sujets ont leur page : [rôles, droits et journal d’audit](${L.roles}), et [des photos qui font foi dans une application](${L.photos}).`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne décide pas', body: [
        `L’intelligence artificielle peut faire gagner du temps à celui qui note. Elle ne décide pas à la place de l’éleveur ou du vétérinaire.`,
      ], list: [
        `**Une note vocale transformée en événement.** Le vacher dit : « la 0427 a vêlé, un mâle » (numéro inventé pour l’exemple). L’IA prépare la naissance, avec la mère et le sexe ; une personne vérifie et valide. Rien n’est enregistré sans cette validation.`,
        `**Un résumé de la semaine.** Pour le propriétaire : les naissances, les morts, les animaux en retard, les écarts, écrits en quelques phrases à partir des chiffres du logiciel, avec un lien vers chaque liste.`,
        `**Une question en langage courant.** « Quelles brebis n’ont pas agnelé la saison passée ? » devient une liste, que l’on peut vérifier.`,
        `**Ce qu’elle ne fait pas.** Elle ne pose pas de diagnostic, ne choisit pas de traitement, ne décide ni d’une vente ni d’une mise à la reproduction.`,
        `**Les données restent à vous.** Pour des données sensibles, un modèle de langage peut être déployé de façon privée, sur vos serveurs ou en Europe.`,
      ], after: [
        `Par où commencer avec l’IA dans une entreprise, et ce qui marche : [agent IA en entreprise](${L.agent}).`,
      ] },
      { heading: 'Partir du cahier : le premier inventaire, les boucles, l’historique seulement où il sert', body: [
        `Passer du cahier au logiciel ne consiste pas à recopier des années de pages. Cela se prépare, dans l’étable, en quelques étapes.`,
      ], ordered: [
        `**Le premier inventaire.** On passe dans chaque case, on lit chaque boucle, et on ouvre une fiche par animal présent. C’est le point de départ de l’effectif.`,
        `**Identifier ce qui ne l’est pas.** Un animal sans boucle lisible reçoit un numéro selon les règles de la ferme, noté sur sa fiche.`,
        `**L’historique seulement où il sert.** Les étapes de reproduction en cours, les rappels de soin à venir, la mère des jeunes encore présents. Le reste du cahier se garde ; il ne se recopie pas.`,
        `**Les lots et les catégories** de la ferme, écrits une fois.`,
        `**Les règles de la ferme.** Les durées que la ferme et son vétérinaire veulent suivre, les seuils de retard, qui reçoit quelle alerte.`,
        `**Une date d’arrêt du cahier.** À partir de ce jour, tout se note dans l’application. Deux systèmes tenus en parallèle finissent par dire deux choses différentes.`,
      ], after: [
        `Si une partie du troupeau est déjà dans un tableur Excel, elle se reprend : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'Un logiciel d’élevage du marché ou une application sur mesure : comment décider', body: [
        `Il existe des logiciels de gestion de troupeau prêts à l’emploi. Ils conviennent quand votre façon de travailler ressemble à ce qu’ils prévoient. Le choix ne dépend pas que de la taille du troupeau : posez-vous ces questions.`,
      ], list: [
        `**Combien d’animaux, et combien de personnes notent ?** Un petit troupeau tenu par une personne se contente souvent d’un cahier bien tenu ou d’un outil simple. Plusieurs personnes qui notent demandent des fiches partagées et un journal.`,
        `**L’outil marche-t-il sans réseau, dans votre étable ?** Essayez-le en mode avion, sur place.`,
        `**Est-il en arabe et en français ?** Jusqu’aux écrans du vacher.`,
        `**Suit-il vos espèces et vos lots ?** Vaches laitières, engraissement, brebis par lot de lutte, chèvres : vérifiez sur vos cas, pas sur la démonstration.`,
        `**Avez-vous plusieurs fermes, ou suivez-vous des éleveurs ?** Une vue par ferme, une vue de l’ensemble, des droits par technicien : c’est souvent là qu’un outil standard atteint sa limite.`,
        `**Devez-vous échanger avec d’autres logiciels ou appareils ?** La comptabilité, l’acheteur du lait, une bascule, une salle de traite.`,
        `**Pouvez-vous sortir vos données ?** Un export complet, dans un fichier que vous savez ouvrir.`,
      ], after: [
        `Si vos réponses restent simples, prenez un outil du marché, et gardez un export régulier de vos données. Si vos règles, vos sites ou vos appareils ne rentrent dans aucun outil, une application sur mesure se justifie. Le raisonnement complet est ici : [logiciel sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui tourne mal : trois erreurs', body: [
        `Les logiciels d’élevage abandonnés se ressemblent.`,
      ], list: [
        `**Une application qui a besoin du réseau dans l’étable.** Elle marche au bureau, pas là où l’on travaille. Au bout d’une semaine, le cahier revient.`,
        `**Trop de champs.** Une naissance qui demande une page entière de réponses ne sera pas notée. Le remède : l’essentiel au téléphone, le reste plus tard, au bureau, si besoin.`,
        `**Des événements notés en fin de semaine, de mémoire.** Les dates sont fausses, les animaux confondus, et le calendrier ne sert plus. Le remède : noter sur place, en trois gestes, au moment où cela se passe.`,
      ], after: [
        `Aucune de ces erreurs ne vient du travail de l’éleveur. Elles viennent d’un outil pensé pour le bureau, et non pour l’étable.`,
      ] },
      { heading: 'Les meilleurs logiciels de gestion de troupeau et les meilleures entreprises pour développer l’application : comment juger', body: [
        `Quel est le meilleur logiciel de gestion de troupeau, quelle est la meilleure application de gestion de troupeau ovin ou bovin, et quelle est la meilleure entreprise pour développer une application d’élevage en Algérie ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de vos espèces, de vos sites, du réseau dans vos bâtiments et des personnes qui noteront. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises de développement d’applications mobiles en Algérie](${L.listMob}) : une liste sourcée d’entreprises de développement d’applications mobiles.`,
        `[Le top des entreprises de développement d’application en Algérie](${L.listTopApp}) : des entreprises dont les applications livrées sont vérifiables.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les entreprises informatiques en Algérie](${L.listInfo}) : une liste sourcée d’entreprises informatiques.`,
        `[Les logiciels de gestion de stock et de caisse en Algérie](${L.listStock}) : une liste sourcée de logiciels de stock et de caisse.`,
        `[Les logiciels de gestion de production (GPAO) en Algérie](${L.listProd}) : une liste sourcée de logiciels de gestion de production.`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels d’élevage : elles servent à situer les sociétés qui construisent des applications, et les logiciels de gestion avec lesquels une application d’élevage peut échanger. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**L’application marche-t-elle sans réseau ?** Passez le téléphone en mode avion, et notez une naissance dans l’étable.`,
        `**Combien de gestes pour noter un événement ?** Faites-le vous-même, avec des gants si vous en portez.`,
        `**Est-elle en arabe et en français, jusqu’aux écrans du vacher ?** Demandez à voir les deux.`,
        `**Comment trouve-t-elle un animal ?** Numéro tapé, code-barres, boucle électronique : essayez avec vos vraies boucles.`,
        `**Où se règlent les durées, les seuils de retard et les alertes ?** Faites changer une règle devant vous, sans développeur.`,
        `**Que voient le vétérinaire et le technicien ?** Demandez à voir leurs écrans.`,
        `**Comment l’effectif s’explique-t-il ?** Demandez le passage d’une date à une autre, mouvement par mouvement.`,
        `**Que se passe-t-il avec plusieurs fermes ?** Une vue par ferme, et une vue de l’ensemble.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre application de gestion de troupeau', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, l’hébergement, la reprise du cahier et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel d’élevage du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [applications mobiles](${L.mobile}), [logiciels sur mesure et plateformes web](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : vos animaux et vos sites, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel gestion de troupeau ?', a: `C’est un système qui donne à chaque animal une fiche, à son numéro de boucle, et qui garde tout ce qui lui arrive : naissance, achat, changement de lot, reproduction, soins, lait, pesées, vente ou mort. Son application mobile sert dans l’étable, même sans réseau ; son espace web montre au propriétaire le troupeau entier, les animaux en retard, l’effectif juste et quelques chiffres, chacun avec sa définition.` },
        { q: 'Quelle différence avec un cahier ou un tableur ?', a: `Un cahier convient à un petit troupeau tenu par une seule personne. Il devient difficile quand plusieurs personnes écrivent, quand il faut savoir ce matin quelles femelles mettent bas ce mois-ci, ou quand le compte du papier ne correspond plus à l’étable. Dans un logiciel, chaque événement est noté une fois, le jour même, sur la fiche de l’animal, et le calendrier, l’effectif et la vue du propriétaire se mettent à jour d’eux-mêmes.` },
        { q: 'L’application de gestion de troupeau fonctionne-t-elle sans réseau ?', a: `Oui, si elle est construite pour cela. Les fiches utiles sont déjà dans le téléphone, et chaque événement s’enregistre sur place. Tout part vers le serveur quand le réseau revient, sans que personne y pense, et une coupure pendant l’envoi ne crée pas de doublon.` },
        { q: 'Comment le téléphone reconnaît-il un animal ?', a: `Par le numéro de sa boucle : tapé à la main, lu par l’appareil photo s’il y a un code-barres, ou lu par un lecteur relié au téléphone pour une boucle électronique. Le moyen dépend de ce que la ferme utilise ; le numéro tapé reste toujours possible.` },
        { q: 'Le logiciel convient-il aux bovins, aux ovins et aux caprins ?', a: `Oui, si ses fiches, ses lots et ses calendriers suivent votre façon de travailler : vaches laitières suivies une par une, engraissement par lot, brebis et chèvres conduites par lot de lutte. Les catégories, les lots et les durées suivies sont ceux de la ferme. Vérifiez-le sur vos propres cas, pas sur une démonstration.` },
        { q: 'Comment le logiciel suit-il la reproduction ?', a: `Comme un calendrier : chaleur vue, saillie ou insémination, contrôle, date prévue, mise bas. Les durées entre les étapes sont celles que la ferme et son vétérinaire ont saisies. Le logiciel montre les femelles en retard à chaque étape, selon le seuil choisi par la ferme, et ouvre la fiche du jeune à la naissance.` },
        { q: 'Le logiciel donne-t-il des conseils vétérinaires ou des rations ?', a: `Non. Il ne propose ni traitement, ni produit, ni dose, ni délai, ni ration, ni valeur à atteindre. Il enregistre ce que la ferme et son vétérinaire décident, place les rappels qu’ils fixent, et montre ce qui a été fait. Les questions vétérinaires et réglementaires sortent du cadre de cette page.` },
        { q: 'Comment voir l’animal qui coûte plus qu’il ne rapporte ?', a: `En notant par animal ce qui est aujourd’hui noté pour tout le troupeau : le lait, au moins certains jours, et le poids pour l’engraissement. Avec l’aliment distribué par lot, le logiciel calcule le coût de l’aliment par litre ou par kilo gagné, toujours de la même façon, et l’animal ou le lot qui s’écarte apparaît dans la vue du propriétaire.` },
        { q: 'Le propriétaire peut-il suivre la ferme depuis la ville ?', a: `Oui. Il voit le jour même les naissances, les morts, les ventes, les animaux en retard et l’effectif, et il reçoit les alertes que la ferme a choisies. Chaque chiffre s’ouvre en liste d’animaux. Il n’a plus besoin d’attendre un appel pour savoir ce qui s’est passé.` },
        { q: 'Peut-on suivre plusieurs fermes, ou les éleveurs d’une coopérative ?', a: `Oui : une vue par ferme ou par site, et une vue de l’ensemble, avec les mêmes définitions partout. Un technicien voit les fermes qui lui sont confiées, un éleveur voit la sienne, et le responsable voit le tout. C’est souvent le cas où un outil standard atteint le plus vite sa limite.` },
        { q: 'Outil du marché ou application sur mesure : comment choisir ?', a: `Posez quelques questions : combien d’animaux et combien de personnes notent, l’outil marche-t-il sans réseau dans votre étable, est-il en arabe et en français, suit-il vos espèces et vos lots, avez-vous plusieurs fermes, devez-vous échanger avec d’autres logiciels ou appareils, pouvez-vous sortir vos données. Si vos réponses restent simples, prenez un outil du marché. Si vos règles, vos sites ou vos appareils ne rentrent dans aucun outil, une application sur mesure se justifie.` },
        { q: 'Qui peut développer un logiciel ou une application de gestion de troupeau en Algérie, et combien cela coûte-t-il ?', a: `Une application écrite pour votre ferme, votre coopérative ou votre groupe se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une application mobile, une plateforme web ou un logiciel sur mesure. Cette page ne donne aucun prix : il dépend de ce qui est construit, des appareils à connecter et de l’entretien, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un animal, une fiche, et chaque geste noté le jour où il est fait.' },
      { after: 5, text: 'Noté une fois, dans l’étable : la fiche, le calendrier, l’effectif et la vue du propriétaire suivent.' },
    ],
    cta: { eyebrow: 'Votre application de gestion de troupeau', title: 'Parlons de ce que votre élevage doit pouvoir noter, et voir', body: 'Envoyez trois lignes : vos animaux et vos sites, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.volaille, kind: 'Élevage avicole', name: 'Gérer une ferme de poulets de chair : carnet de bande, mortalité, coût du kilo' },
      { href: L.connecte, kind: 'Élevage connecté', name: 'Le suivi du bétail par capteurs et colliers GPS' },
      { href: '/blog/logiciel-veterinaire-algerie-2027-dossier-animal-rappels-de-vaccins-stock-visites-en-elevage/', kind: 'Vétérinaire', name: 'Logiciel vétérinaire : dossier animal, rappels, stock, visites en élevage' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne : base locale, synchronisation, conflits' },
      { href: L.agro, kind: 'Agroalimentaire', name: 'Logiciel agroalimentaire : traçabilité des lots, rendement, contrôles' },
      { href: L.tableau, kind: 'Tableau de bord', name: 'Le tableau de bord en temps réel : une définition par chiffre' },
      { href: L.publier, kind: 'Publier', name: 'Publier une application : Google Play, App Store, compte au nom de l’entreprise' },
      { href: L.reprise, kind: 'Reprise', name: 'Reprendre ses données Excel dans une nouvelle application' },
      { href: L.roles, kind: 'Rôles', name: 'Rôles, droits et journal d’audit : qui voit quoi, qui modifie quoi' },
      { href: L.choisir, kind: 'Choisir', name: 'Logiciel sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles iOS et Android' },
      { href: L.contact, kind: 'Contact', name: 'Parler de l’application de gestion de votre troupeau' },
    ] },
  },
  en: {
    kind: 'Herd management software · Livestock mobile app · Cattle, sheep, goats · Algeria · 2027', title: 'Herd management software in Algeria (2027): a mobile app for cattle, sheep and goats, identification, breeding, milk and health, and how it is built',
    dek: 'Herd management software in Algeria (“logiciel gestion de troupeau”): what herd management software does, and how its mobile app is built. One record per animal, by its ear tag; the tag read with a phone; work in the shed with no network; births, purchases, sales, deaths, group changes and weighings in a few taps; breeding as a calendar; health as a journal; milk per animal; weight for fattening; feed linked to what the group produced; the right head count at any date; the herdsman’s tasks in Arabic or French; the owner’s view and several farms; roles; AI; moving from the notebook to the software; an off-the-shelf tool or a custom app, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Herd management software', 'Herd management app', 'Cattle herd management software', 'Sheep herd management software', 'Goat herd management software', 'Dairy herd management software', 'Sheep herd management app', 'Livestock software'],
    intro: [
      `**Herd management software (“logiciel gestion de troupeau” in French) is the tool that gives each animal its own record, and keeps every birth, every treatment, every weighing and every sale at the date it happened.** Its mobile app works in the cowshed, the sheepfold or out at pasture, even with no network. The owner sees the whole herd, the same day, wherever they are.`,
      `This page is for the owner or the manager of a livestock farm in Algeria: a dairy herd, beef cattle, sheep or goats; one farm or several sites; or a cooperative, a company that follows many farmers. You may have searched for “logiciel gestion de troupeau”, “application gestion de troupeau”, “logiciel gestion de troupeau bovin”, “logiciel gestion de troupeau ovin” or “logiciel élevage”. It says what the software does, how the mobile app is built, where an off-the-shelf tool is enough, and how to decide.`,
      `**It gives no veterinary or husbandry advice: no treatment, no product, no dose, no waiting time, no ration, no normal interval and no value to reach. The software records what the farm and its vet decide. It does not say what regulations require for animal identification, movements, health or milk collection: the software is set up with the farm’s own rules, and regulatory and veterinary questions are outside this page. It gives no price. Every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'The notebook in the shed, the herdsman’s memory, the owner’s phone: seven scenes', body: [
        `Here are seven situations built for the example. Everything in them is invented. Many farmers will still recognise their own farm.`,
      ], list: [
        `**The notebook on the wall.** Each animal’s history is in a notebook in the shed, and in the head of the person who looks after the animals. The day that person is away, nobody can find anything.`,
        `**“Which ones give birth this month?”** Nobody can answer this morning without leafing through the notebook page by page. For the ewes, nobody can say which ones did not lamb last season.`,
        `**The treatment with no date.** An animal was treated. People remember doing it, not the day, nor who did it.`,
        `**The herd’s milk, not the cow’s.** Milk is written down each day for the whole herd. The cow that costs more than she gives stays invisible.`,
        `**Feed with no link.** Feed is bought and given out. Nobody links it to what the herd produced.`,
        `**The count that no longer adds up.** Animals are sold, others die, others are born. The number written on paper no longer matches what is in the shed.`,
        `**The owner in town.** He hears the news by phone, or by a WhatsApp message, days later.`,
      ], after: [
        `None of these scenes comes from carelessness. Farm work is done outside, with busy hands, often with no network. A notebook is fine while the herd is small and one person writes. Beyond that, it takes a place where each animal has its record, and where each act is noted on the day it is done. This page describes that place.`,
      ] },
      { heading: 'The short answer: what herd management software does, and what the mobile app does', body: [
        `Herd management software has two halves. The mobile app is used in the cowshed, the sheepfold or at pasture: you read an animal’s ear tag and note what just happened. The web space is for the office and the owner: there you see the whole herd, the calendars and the figures.`,
      ], list: [
        `**One record per animal.** The tag number, the sex, the breed, the date of birth, the mother and the father when known, the origin and the group.`,
        `**Events noted on the spot.** Birth, purchase, sale, death, change of group, weighing: in a few taps, even with no network.`,
        `**Breeding and health as calendars.** The software keeps the dates the farm and its vet set, and shows the animals that are late.`,
        `**Milk, weight and feed, tied to an animal or a group.** That is what shows the one that costs more than it brings in.`,
        `**The right head count at any date,** with the movements that explain it.`,
        `**The owner’s view,** from a distance, the same day.`,
      ], after: [
        `**Who can do it in Algeria?** An off-the-shelf livestock tool fits when your way of working looks like what it expects. An app written for your farm, your cooperative or your group is asked of a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for a mobile app, a web platform or custom software; this page also points to sourced lists of companies, with no ranking.`,
        `Whether you searched for “application gestion de troupeau”, “logiciel gestion de troupeau bovin”, “logiciel gestion de troupeau ovin”, “logiciel gestion troupeau caprin”, “logiciel gestion troupeau laitier” or “logiciel élevage”, what follows details each point. It starts with the animal’s record.`,
      ] },
      { heading: 'One record per animal: tag, sex, breed, birth, mother and father, origin, group', body: [
        `Everything starts from one simple rule: one animal, one record, and only one. The record carries the number of the ear tag, and that number links everything else.`,
        `**Change the size of the herd: the shed fills up, each animal in the colour of what it is waiting for, and the drawing says what the notebook still holds at that size.**`,
      ], visual: 'etable', after: [
        `In this constructed example, each pen of twenty animals has 3 births due this month, 2 animals late at a step, 1 care reminder and 14 animals with nothing to do today. That split is invented for the drawing, as is the limit of 40 animals beyond which the notebook overflows: they are neither measurements nor normal values. With 80 animals, still in this constructed example, that makes 12, 8, 4 and 56.`,
        `What the drawing shows is not that split. It is that with one record per animal, “who is waiting for what today?” reads at a glance, whatever the size of the herd. Here is what the record holds.`,
      ], ordered: [
        `**The tag number.** It identifies the animal everywhere: in the shed, in the software, on a sale slip. An animal that changes tag keeps its record; the old number stays in the history.`,
        `**The sex, the breed and the date of birth.** When the exact date is not known, the record says so, rather than inventing a date.`,
        `**The mother and the father, when known.** An empty field is better than a guessed name. Births noted in the software fill them in by themselves.`,
        `**The origin.** Born on the farm, or bought, and in that case from whom and when.`,
        `**The group or the pen.** Milking cows, heifers, young bulls being fattened, ewes, lambs: the group names are the farm’s own.`,
        `**A photo, if it helps.** A mark, an unusual coat, a damaged tag.`,
        `**The status.** Present, sold, dead, gone: a record is never deleted; it closes with a date and a reason.`,
      ] },
      { heading: 'Reading the tag with a phone, and the farm’s other devices', body: [
        `In the shed, nobody wants to look for an animal in a list. The phone must find the record from the tag, in the simplest way the farm can use.`,
      ], list: [
        `**The number typed in.** The simplest, and always possible: you type the last digits of the tag, and the phone offers the animals that match.`,
        `**The barcode.** If the tag carries one, the phone’s camera reads it.`,
        `**The electronic tag.** It is read with a reader linked to the phone. The software receives the number as if it had been typed.`,
        `**The scale.** A scale that can send the weight saves copying it. Otherwise, the weight read is typed in, on the same record.`,
        `**The milk meter.** Where the milking parlour has one that can send its readings, the software can receive them, animal by animal.`,
        `**A device that talks to nothing.** That is not a problem: its value is typed in by hand, and the software treats it the same way.`,
      ], after: [
        `Each connection is checked with the real device, before building anything: what it can send, in what form, and when. This page names no device and no brand.`,
        `GPS collars and sensors worn by the animals are another subject, covered here: [connected farming, tracking livestock with sensors](${L.connecte}).`,
      ] },
      { heading: 'In the shed with no network: the app records at once, and synchronises later', body: [
        `The network is often weak in a cowshed, a sheepfold or a pasture. An app that waits for the network to save will be abandoned in the first week.`,
      ], list: [
        `**Everything is saved on the phone first.** The birth, the weighing or the treatment is kept on the spot, with the time it was noted.`,
        `**The useful records are already on the phone.** Those of the farm’s animals, or of the day’s group, so that a tag read finds its record with no network.`,
        `**Sending happens on its own.** When the network comes back, the events go to the server, in order, without anyone thinking about it.`,
        `**No duplicates.** A cut during sending does not create two births: each event carries an identifier that makes it unique.`,
        `**Conflicts are shown, not hidden.** If two people noted the same animal in two ways, the software keeps both and asks someone to decide.`,
        `**The phone says what is still to send.** A small counter is enough: the person working knows their entries are not lost.`,
      ], after: [
        `The detail of this mechanism has its own page: [the offline app, local database, queue and conflicts](${L.horsligne}).`,
      ] },
      { heading: 'Events in a few taps: birth, purchase, sale, death, change of group, weighing', body: [
        `The herdsman or the shepherd does not have free hands for long. An event must be noted in three taps: read the tag, choose the event, enter the essentials and confirm.`,
        `**Choose an event: the drawing shows the three taps on the phone, then the four places that update by themselves.**`,
      ], visual: 'geste', after: [
        `These four events are constructed examples, and the tag number 0427 is invented. What the drawing shows: an event noted once, in the shed, updates the record, the calendar, the head count and the owner’s view, without anyone copying anything.`,
        `Here are the events most farms note, and what each one asks for.`,
      ], ordered: [
        `**Birth.** The mother, the sex, and the young animal’s tag number when it is put on. The young animal’s record opens, linked to its mother’s.`,
        `**Purchase.** The seller, the date, the tag numbers. The records open with their origin.`,
        `**Sale.** The buyer, the date, the animals. The records close, and the head count goes down the same day.`,
        `**Death.** The date and what was seen, in a few words. The record closes with that reason.`,
        `**Change of group.** The animal moves from one group to another, one pen to another or one site to another. Its history follows it.`,
        `**Weighing.** The weight read, on the scale or by hand. The animal’s curve gains a point.`,
        `**Several animals at once.** A whole group that changes pasture, or is weighed on the same day, is noted in one entry, animal by animal.`,
      ] },
      { heading: 'Breeding: a calendar the software keeps, with the dates of the farm and its vet', body: [
        `Breeding is a series of steps. The notebook records them when someone thinks of it; the software keeps them for each female, and shows those that are late.`,
      ], list: [
        `**Heat seen.** The herdsman or the shepherd notes it in two taps, with the time.`,
        `**Service or insemination.** The date, the male or the semen used, and the person who did it.`,
        `**Check.** The result, noted by the person who did it.`,
        `**Expected date.** The software works it out with the durations the farm and its vet entered. It does not offer its own.`,
        `**Birth.** It opens the young animal’s record and closes the cycle.`,
        `**Animals late at each step.** A female with no heat noted, no check, or that has not given birth by the expected date, appears in a list. The threshold for “late” is the one the farm chose.`,
        `**For ewes and goats, by group.** When mating is done by group, the calendar follows the group, and each female’s record keeps the result: gave birth, or not.`,
      ], after: [
        `The software does not say when to breed an animal, nor which duration is normal. It keeps the dates the farm and its vet set, and it warns when a date passes.`,
      ] },
      { heading: 'Health as a journal: what was seen, what was given, by whom, and the reminders', body: [
        `The health journal answers a simple question: what happened to this animal, and when? It replaces neither the farmer’s eye nor the vet.`,
      ], list: [
        `**What was seen.** A few words, a photo if it helps, the date and the person who noted it.`,
        `**What was given.** The name written by the farm or the vet, the date, the animal or the group, and who gave it.`,
        `**Reminders.** Those the vet or the farm sets: a second visit, a check, an action on a whole group. The software places them at their date and puts them in the day’s tasks.`,
        `**The vet’s instructions.** They are attached to the record or the group, as the vet wrote them.`,
        `**A history per animal.** Before a sale or after a purchase, the record shows everything that was noted.`,
        `**Access for the vet.** The vet sees the records and the journal, and can write their own notes.`,
      ], after: [
        `The software suggests no treatment, no product, no dose and no waiting time. It records what the farm and its vet decide, and it reminds what they asked to be reminded. Veterinary and regulatory questions are outside this page.`,
      ] },
      { heading: 'Milk, per animal or per group: seeing the cow that costs more than she gives', body: [
        `When milk is written down each day for the whole herd, the total can look right while one cow gives little and eats like the others. Recording per animal, even on some days only, changes what you see.`,
        `**Switch the lines on: each line recorded per animal shows a difference between two animals that look alike; each line switched off stays an average.**`,
      ], visual: 'colonnes', after: [
        `In this constructed example, the squares are units invented for the drawing, neither litres nor kilos, and the tag numbers 0412 and 0427 are invented. At the start, three lines are recorded per animal (births, the health journal, movements) and three stay averages (milk, feed, weight).`,
        `Here is how milk is recorded, depending on what the farm can do.`,
      ], ordered: [
        `**Per animal, at each milking,** when a meter sends its readings or when someone types them in.`,
        `**Per animal, on some days only,** set by the farm. That is often enough to see the gaps between two cows.`,
        `**Per group, each day,** when that is all the farm can note. The software accepts it, and says so clearly beside the figure.`,
        `**Milk delivered.** What leaves the farm each day, beside what was milked.`,
        `**Milk set aside.** Milk that is not delivered, with the animal concerned and the reason noted by the farm.`,
        `**One definition.** Does “milk per cow” mean per cow milked, or per cow present? The farm chooses once, and the software writes it beside the figure.`,
      ] },
      { heading: 'Weight and growth, for fattening', body: [
        `For young bulls, lambs or kids being fattened, the question is simple: which ones are growing, and which ones are not?`,
      ], list: [
        `**A weighing per animal, at the farm’s date.** The pace of weighings is the one the farm chooses.`,
        `**A curve per animal.** Each weighing adds a point. The animal that is not growing shows on its own curve, not inside an average.`,
        `**A comparison within the group.** The animals of the same group, side by side, over the same period.`,
        `**Targets, if any, are the farm’s.** The software suggests no weight to reach.`,
        `**Weight at sale.** It is noted with the sale, and closes the curve.`,
      ], after: [
        `For fattening by flock, broiler chicken has its own page: [how to run a broiler chicken farm](${L.volaille}).`,
      ] },
      { heading: 'Feed bought and given out per group, linked to what the group produced', body: [
        `Feed is paid for every week, and nobody links it to what the herd produced. The software links it to the group that ate it.`,
      ], list: [
        `**Purchases.** What comes in, when, from which supplier, in what quantity. The feed stock is followed like any stock.`,
        `**Feeding per group.** What is given to each group, noted on the phone by the person who gives it, or each day according to a plan the farm wrote.`,
        `**What the group produced.** Milk delivered, for the milking cows; weight gained, for fattening.`,
        `**Feed cost per litre or per kilo gained.** A figure always worked out the same way, with its definition written beside it: which feed, which group, which period.`,
        `**Gaps.** A group that eats more and produces less shows up in the owner’s view.`,
      ], after: [
        `The software suggests no ration. It shows what was given out and what was produced, with the quantities the farm noted. For a plant that processes milk or meat, traceability has its own page: [food manufacturing software, from raw material to pallet](${L.agro}).`,
      ] },
      { heading: 'The head count at any date, and the movements that explain it', body: [
        `“How many animals do we have?” The answer must be the same in the office, in the shed and for the owner, and it must be possible to explain it.`,
      ], list: [
        `**The count per category.** Cows, heifers, calves, young bulls, ewes, lambs, goats, bucks: the categories are the farm’s own.`,
        `**At any date.** Today, at the end of last month, at the start of the season.`,
        `**The movements that explain it.** The opening count, plus births and purchases, minus sales and deaths, plus or minus changes of category: that gives today’s count.`,
        `**A count in the shed.** You walk through the pens with the phone, read the tags, and the software shows what is missing and what is extra compared with the records.`,
        `**Each gap has a name.** An animal on paper and not in the shed, or the reverse, becomes a line to settle, not a figure corrected by hand.`,
      ], after: [
        `Rules for identification and for declaring movements are not covered here. The software is set up with the farm’s own rules; regulatory questions are outside this page.`,
      ] },
      { heading: 'The day’s tasks on the herdsman’s phone: Arabic or French, big buttons, few words', body: [
        `The person who works with the animals does not need the whole software. They need to know what to do today, and to note it when it is done.`,
      ], list: [
        `**A list for the day.** Animals to watch for a birth, heats to observe, care reminders, planned weighings, animals to move to another group.`,
        `**In Arabic or in French.** Each person chooses their language, and Arabic reads from right to left, down to the buttons.`,
        `**Big buttons, few words.** Clear icons, screens used in the sun, with gloves on or wet hands.`,
        `**Done, in one tap.** The ticked task becomes a dated event on the animal’s record.`,
        `**The voice note.** When writing is hard, a voice note is attached to the task or the record.`,
        `**One code per person.** Even on a shared phone, each person enters with their own code, so the log knows who did what.`,
      ], after: [
        `A field app is published on the stores, with its own steps: [how to publish an app, Google Play and App Store](${L.publier}).`,
      ] },
      { heading: 'The owner’s view: alerts, dashboard, several farms', body: [
        `The owner who lives in town should no longer hear the news by phone, days later. They see what happened the same day, and are warned about what matters.`,
      ], list: [
        `**Alerts.** A death, a birth, an animal late, low feed stock, a gap in the count: the farm chooses what deserves an alert, and who it goes to.`,
        `**Births due** this month, animal by animal.`,
        `**Animals late** at each breeding step.`,
        `**Milk per animal,** or per group when that is what is recorded.`,
        `**Losses.** Deaths and exits, with their reason.`,
        `**Feed cost per litre or per kilo gained,** for each group.`,
        `**One definition per figure.** Each figure says how it is worked out, and opens into a list of animals.`,
        `**Several farms, a cooperative.** One view per farm or site, and one view of the whole, with the same definitions everywhere. A technician who follows several farmers sees the farms assigned to them, and not the others.`,
      ], after: [
        `Building a reliable dashboard has its own page: [the real-time dashboard, one definition per figure](${L.tableau}). So does choosing the alert channel: [notifications, which channel for which message](${L.notifications}).`,
      ] },
      { heading: 'Roles, log and photos: owner, herdsman, vet, technician, accountant', body: [
        `Several people touch the herd. Each sees what concerns them, and the software keeps a trace of who noted what.`,
      ], list: [
        `**The owner** sees everything, on all their farms.`,
        `**The herdsman or the shepherd** sees their tasks, and notes the events of their group or farm.`,
        `**The vet** sees the records, breeding and the health journal, and writes notes and reminders there.`,
        `**The technician** of a cooperative or a group sees the farms they follow.`,
        `**The accountant** sees purchases, sales and feed, without being able to change a record.`,
        `**A log.** Who noted, corrected or deleted what, and when. A correction does not hide the value before it.`,
        `**Photos that hold up.** Taken in the app, dated, tied to the animal, and sent when the network comes back.`,
      ], after: [
        `Both subjects have their own page: [roles, rights and audit log](${L.roles}), and [photos that hold up in an app](${L.photos}).`,
      ] },
      { heading: 'Where AI helps, and where it does not decide', body: [
        `Artificial intelligence can save time for the person taking notes. It does not decide in place of the farmer or the vet.`,
      ], list: [
        `**A voice note turned into an event.** The herdsman says: “0427 has calved, a male” (number invented for the example). The AI prepares the birth, with the mother and the sex; a person checks and confirms. Nothing is saved without that confirmation.`,
        `**A weekly summary.** For the owner: births, deaths, late animals, gaps, written in a few sentences from the software’s figures, with a link to each list.`,
        `**A question in plain words.** “Which ewes did not lamb last season?” becomes a list, which can be checked.`,
        `**What it does not do.** It makes no diagnosis, chooses no treatment, and decides neither a sale nor a breeding.`,
        `**The data stays yours.** For sensitive data, a language model can be deployed privately, on your servers or in Europe.`,
      ], after: [
        `Where to start with AI in a company, and what works: [AI agents in a company](${L.agent}).`,
      ] },
      { heading: 'Starting from the notebook: the first inventory, the tags, history only where it helps', body: [
        `Moving from the notebook to the software does not mean copying years of pages. It is prepared, in the shed, in a few steps.`,
      ], ordered: [
        `**The first inventory.** You walk through each pen, read each tag, and open one record per animal present. That is the starting point of the head count.`,
        `**Identify what is not identified.** An animal with no readable tag receives a number according to the farm’s rules, written on its record.`,
        `**History only where it helps.** Breeding steps in progress, upcoming care reminders, the mother of the young animals still present. The rest of the notebook is kept; it is not copied.`,
        `**The farm’s groups and categories,** written once.`,
        `**The farm’s rules.** The durations the farm and its vet want to follow, the thresholds for “late”, who receives which alert.`,
        `**A date to stop the notebook.** From that day, everything is noted in the app. Two systems kept side by side end up saying two different things.`,
      ], after: [
        `If part of the herd is already in an Excel spreadsheet, it can be taken over: [moving your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Off-the-shelf livestock software or a custom app: how to decide', body: [
        `Ready-made herd management software exists. It fits when your way of working looks like what it expects. The choice does not depend on the size of the herd alone: ask yourself these questions.`,
      ], list: [
        `**How many animals, and how many people take notes?** A small herd kept by one person is often well served by a well-kept notebook or a simple tool. Several people taking notes call for shared records and a log.`,
        `**Does the tool work with no network, in your shed?** Try it in airplane mode, on site.`,
        `**Is it in Arabic and in French?** Down to the herdsman’s screens.`,
        `**Does it follow your species and your groups?** Dairy cows, fattening, ewes by mating group, goats: check on your own cases, not on the demo.`,
        `**Do you have several farms, or do you follow farmers?** One view per farm, one view of the whole, rights per technician: that is often where a standard tool reaches its limit.`,
        `**Must it exchange data with other software or devices?** The accounts, the milk buyer, a scale, a milking parlour.`,
        `**Can you get your data out?** A full export, in a file you know how to open.`,
      ], after: [
        `If your answers stay simple, take an off-the-shelf tool, and keep a regular export of your data. If your rules, your sites or your devices fit no tool, a custom app is justified. The full reasoning is here: [custom software or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: three mistakes', body: [
        `Abandoned livestock software projects look alike.`,
      ], list: [
        `**An app that needs the network in the shed.** It works in the office, not where the work is done. After a week, the notebook comes back.`,
        `**Too many fields.** A birth that asks for a whole page of answers will not be noted. The remedy: the essentials on the phone, the rest later, in the office, if needed.`,
        `**Events noted at the end of the week, from memory.** The dates are wrong, animals are mixed up, and the calendar is no longer of use. The remedy: note on the spot, in three taps, when it happens.`,
      ], after: [
        `None of these mistakes comes from the farmer’s work. They come from a tool designed for the office, and not for the shed.`,
      ] },
      { heading: 'The best herd management software and the best companies to develop the app: how to judge', body: [
        `What is the best herd management software, the best sheep or cattle herd management app, and the best company to develop a livestock app in Algeria? We rank nobody here, and we name no product: the answer depends on your species, your sites, the network in your buildings and the people who will take notes. Start from pages that give their criteria, their sources and their date of checking.`,
      ], list: [
        `[Mobile app development companies in Algeria](${L.listMob}): a sourced list of mobile app development companies.`,
        `[Top app development companies in Algeria](${L.listTopApp}): companies whose delivered apps can be checked.`,
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[IT companies in Algeria](${L.listInfo}): a sourced list of IT companies.`,
        `[Stock and point-of-sale software in Algeria](${L.listStock}): a sourced list of stock and point-of-sale software.`,
        `[Production management software (GPAO) in Algeria](${L.listProd}): a sourced list of production management software.`,
      ], after: [
        `None of these pages is a list of livestock software: they help place the companies that build apps, and the business software a livestock app may exchange data with. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the app work with no network?** Put the phone in airplane mode, and note a birth in the shed.`,
        `**How many taps to note an event?** Do it yourself, with gloves on if you wear them.`,
        `**Is it in Arabic and in French, down to the herdsman’s screens?** Ask to see both.`,
        `**How does it find an animal?** Typed number, barcode, electronic tag: try with your real tags.`,
        `**Where are durations, “late” thresholds and alerts set?** Have a rule changed in front of you, with no developer.`,
        `**What do the vet and the technician see?** Ask to see their screens.`,
        `**How is the head count explained?** Ask for the move from one date to another, movement by movement.`,
        `**What happens with several farms?** One view per farm, and one view of the whole.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your herd management app built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The screens, the roles, the hosting, the takeover of the notebook and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If off-the-shelf livestock software already covers your need, start with it.`,
        `For the detail: [mobile apps](${L.mobile}), [custom software and web platforms](${L.soft}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: your animals and your sites, the tools already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is herd management software?', a: `It is a system that gives each animal a record, under its tag number, and keeps everything that happens to it: birth, purchase, change of group, breeding, treatments, milk, weighings, sale or death. Its mobile app works in the shed, even with no network; its web space shows the owner the whole herd, the late animals, the right head count and a few figures, each with its definition.` },
        { q: 'How is it different from a notebook or a spreadsheet?', a: `A notebook suits a small herd kept by one person. It gets hard when several people write, when you must know this morning which females give birth this month, or when the count on paper no longer matches the shed. In software, each event is noted once, the same day, on the animal’s record, and the calendar, the head count and the owner’s view update by themselves.` },
        { q: 'Does the herd management app work with no network?', a: `Yes, if it is built for that. The useful records are already on the phone, and each event is saved on the spot. Everything goes to the server when the network comes back, without anyone thinking about it, and a cut during sending creates no duplicate.` },
        { q: 'How does the phone recognise an animal?', a: `By its tag number: typed by hand, read by the camera if there is a barcode, or read by a reader linked to the phone for an electronic tag. The means depends on what the farm uses; typing the number is always possible.` },
        { q: 'Does the software suit cattle, sheep and goats?', a: `Yes, if its records, groups and calendars follow your way of working: dairy cows followed one by one, fattening by group, ewes and goats managed by mating group. The categories, groups and durations followed are the farm’s own. Check it on your own cases, not on a demo.` },
        { q: 'How does the software follow breeding?', a: `As a calendar: heat seen, service or insemination, check, expected date, birth. The durations between steps are those the farm and its vet entered. The software shows the females late at each step, according to the threshold the farm chose, and opens the young animal’s record at birth.` },
        { q: 'Does the software give veterinary advice or rations?', a: `No. It suggests no treatment, no product, no dose, no waiting time, no ration and no value to reach. It records what the farm and its vet decide, places the reminders they set, and shows what was done. Veterinary and regulatory questions are outside this page.` },
        { q: 'How do you see the animal that costs more than it brings in?', a: `By recording per animal what is recorded today for the whole herd: milk, at least on some days, and weight for fattening. With feed given out per group, the software works out the feed cost per litre or per kilo gained, always the same way, and the animal or group that stands out appears in the owner’s view.` },
        { q: 'Can the owner follow the farm from town?', a: `Yes. They see births, deaths, sales, late animals and the head count the same day, and receive the alerts the farm chose. Each figure opens into a list of animals. There is no need to wait for a call to know what happened.` },
        { q: 'Can several farms, or a cooperative’s farmers, be followed?', a: `Yes: one view per farm or site, and one view of the whole, with the same definitions everywhere. A technician sees the farms assigned to them, a farmer sees their own, and the manager sees everything. That is often where a standard tool reaches its limit first.` },
        { q: 'Off-the-shelf tool or custom app: how to choose?', a: `Ask a few questions: how many animals and how many people take notes, does the tool work with no network in your shed, is it in Arabic and in French, does it follow your species and groups, do you have several farms, must it exchange data with other software or devices, can you get your data out. If your answers stay simple, take an off-the-shelf tool. If your rules, sites or devices fit no tool, a custom app is justified.` },
        { q: 'Who can develop herd management software or a herd management app in Algeria, and how much does it cost?', a: `An app written for your farm, your cooperative or your group is asked of a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a mobile app, a web platform or custom software. This page gives no price: it depends on what is built, on the devices to connect and on the upkeep, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'One animal, one record, and each act noted on the day it is done.' },
      { after: 5, text: 'Noted once, in the shed: the record, the calendar, the head count and the owner’s view follow.' },
    ],
    cta: { eyebrow: 'Your herd management app', title: 'Let’s talk about what your farm must be able to note, and see', body: 'Send three lines: your animals and your sites, the tools already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.volaille, kind: 'Poultry farming', name: 'Running a broiler chicken farm: flock log, mortality, cost per kilo' },
      { href: L.connecte, kind: 'Connected farming', name: 'Tracking livestock with sensors and GPS collars' },
      { href: '/blog/logiciel-veterinaire-algerie-2027-dossier-animal-rappels-de-vaccins-stock-visites-en-elevage/', kind: 'Veterinary', name: 'Veterinary software: animal record, reminders, stock, farm visits' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: local database, synchronisation, conflicts' },
      { href: L.agro, kind: 'Food manufacturing', name: 'Food manufacturing software: batch traceability, yield, checks' },
      { href: L.tableau, kind: 'Dashboard', name: 'The real-time dashboard: one definition per figure' },
      { href: L.publier, kind: 'Publishing', name: 'Publishing an app: Google Play, App Store, account in the company’s name' },
      { href: L.reprise, kind: 'Data takeover', name: 'Moving your Excel data into a new application' },
      { href: L.roles, kind: 'Roles', name: 'Roles, rights and audit log: who sees what, who changes what' },
      { href: L.choisir, kind: 'Choosing', name: 'Custom software or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.mobile, kind: 'Services', name: 'iOS and Android mobile apps' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your herd management app' },
    ] },
  },
  ar: {
    kind: `برنامج تسيير القطيع · تطبيق جوال لتربية المواشي · الأبقار، الأغنام، الماعز · الجزائر · ${I(2027)}`, title: 'برنامج تسيير القطيع في الجزائر (2027): تطبيق جوال للأبقار والأغنام والماعز، الترقيم، التكاثر، الحليب والصحة، وكيف يُبنى',
    dek: `برنامج تسيير القطيع في الجزائر (${I('logiciel gestion de troupeau')}): ما يفعله برنامج تسيير القطيع، وكيف يُبنى تطبيقه الجوال. بطاقة لكل حيوان، برقم حلقة أذنه؛ الحلقة تُقرأ بالهاتف؛ العمل في الإسطبل دون شبكة؛ الولادات والشراء والبيع والنفوق وتغيير المجموعة والوزن في لمسات قليلة؛ التكاثر كرزنامة؛ الصحة كسجلّ؛ الحليب لكل حيوان؛ الوزن للتسمين؛ العلف مربوطاً بما أنتجته المجموعة؛ التعداد الصحيح في أي تاريخ؛ مهام الراعي بالعربية أو الفرنسية؛ نظرة المالك وعدة مزارع؛ الأدوار؛ الذكاء الاصطناعي؛ الانتقال من الدفتر إلى البرنامج؛ أداة جاهزة أم تطبيق على المقاس، والشركات التي تُستشار.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج تسيير القطيع', 'تطبيق تسيير القطيع', 'برنامج تسيير قطيع الأبقار', 'برنامج تسيير قطيع الأغنام', 'برنامج تسيير قطيع الماعز', 'برنامج تسيير قطيع الأبقار الحلوب', 'تطبيق تسيير قطيع الأغنام', 'برنامج تربية المواشي'],
    intro: [
      `**برنامج تسيير القطيع هو الأداة التي تعطي لكل حيوان بطاقته، وتحفظ كل ولادة، وكل علاج، وكل وزن، وكل بيع في التاريخ الذي وقع فيه.** يعمل تطبيقه الجوال في الإسطبل أو الحظيرة أو المرعى، حتى دون شبكة. والمالك يرى القطيع كله، في اليوم نفسه، أينما كان.`,
      `هذه الصفحة موجّهة إلى مالك مزرعة لتربية المواشي في الجزائر أو مسيّرها: قطيع أبقار حلوب، أو أبقار للتسمين، أو أغنام، أو ماعز؛ مزرعة واحدة أو عدة مواقع؛ أو تعاونية، أو مؤسسة تتابع عدداً كبيراً من المربّين. ربما بحثتم عن ${I('« logiciel gestion de troupeau »')} أو ${I('« application gestion de troupeau »')} أو ${I('« logiciel gestion de troupeau bovin »')} أو ${I('« logiciel gestion de troupeau ovin »')} أو ${I('« logiciel élevage »')}. تقول الصفحة ما يفعله البرنامج، وكيف يُبنى التطبيق الجوال، وأين تكفي أداة جاهزة، وكيف تقرّرون.`,
      `**لا تعطي هذه الصفحة أي نصيحة بيطرية أو نصيحة في التربية: لا علاج، ولا منتَج، ولا جرعة، ولا مهلة، ولا حصة علفية، ولا مدة عادية، ولا قيمة يجب بلوغها. البرنامج يسجّل ما تقرّره المزرعة وبيطريّها. ولا تقول ما تطلبه التنظيمات في ترقيم الحيوانات أو حركاتها أو صحتها أو جمع الحليب: البرنامج يُضبط بقواعد المزرعة نفسها، والأسئلة التنظيمية والبيطرية خارج إطار هذه الصفحة. ولا تعطي أي سعر. وكل أرقام الأمثلة والرسوم أمثلة مركّبة.**`,
    ],
    sections: [
      { heading: 'الدفتر في الإسطبل، وذاكرة الراعي، وهاتف المالك: سبعة مشاهد', body: [
        `هذه سبع حالات مركَّبة للمثال. كل ما فيها مخترَع. ومع ذلك سيتعرّف كثير من المربّين على مزرعتهم فيها.`,
      ], list: [
        `**الدفتر المعلَّق على الحائط.** تاريخ كل حيوان في دفتر داخل الإسطبل، وفي رأس من يرعى الحيوانات. ويوم يغيب، لا يجد أحد شيئاً.`,
        `**«أيّها تلد هذا الشهر؟»** لا أحد يستطيع الإجابة هذا الصباح دون تصفّح الدفتر صفحة صفحة. وفي النعاج، لا أحد يعرف أيّها لم تلد في الموسم الماضي.`,
        `**العلاج دون تاريخ.** عولج حيوان. يتذكّرون أنهم فعلوا ذلك، لكن لا يتذكّرون اليوم، ولا من فعله.`,
        `**حليب القطيع، لا حليب البقرة.** يُكتب الحليب كل يوم للقطيع كله. والبقرة التي تكلّف أكثر مما تعطي تبقى غير مرئية.`,
        `**علف بلا رابط.** يُشترى العلف ويوزَّع. ولا أحد يربطه بما أنتجه القطيع.`,
        `**العدد الذي لم يعد يطابق.** حيوانات تُباع، وأخرى تنفق، وأخرى تولد. والعدد المكتوب على الورق لم يعد يطابق ما في الإسطبل.`,
        `**المالك في المدينة.** يعرف الأخبار بالهاتف، أو برسالة ${I('WhatsApp')}، بعد أيام.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه إهمال. عمل المزرعة يجري في الخارج، والأيدي مشغولة، والشبكة غائبة في الغالب. والدفتر يكفي ما دام القطيع صغيراً ويكتب فيه شخص واحد. وبعد ذلك، يلزم مكان تكون فيه لكل حيوان بطاقته، ويُسجَّل فيه كل عمل في اليوم الذي يُنجَز فيه. وهذه الصفحة تصف هذا المكان.`,
      ] },
      { heading: 'الجواب المختصر: ما يفعله برنامج تسيير القطيع، وما يفعله التطبيق الجوال', body: [
        `لبرنامج تسيير القطيع نصفان. التطبيق الجوال يُستعمل في الإسطبل أو الحظيرة أو المرعى: تُقرأ فيه حلقة أذن الحيوان ويُسجَّل ما حدث للتوّ. وفضاء الويب للمكتب وللمالك: يُرى فيه القطيع كله، والرزنامات، والأرقام.`,
      ], list: [
        `**بطاقة لكل حيوان.** رقم الحلقة، والجنس، والسلالة، وتاريخ الميلاد، والأم والأب حين يُعرفان، والأصل، والمجموعة.`,
        `**أحداث تُسجَّل في المكان.** ولادة، شراء، بيع، نفوق، تغيير مجموعة، وزن: في لمسات قليلة، حتى دون شبكة.`,
        `**التكاثر والصحة كرزنامات.** يمسك البرنامج التواريخ التي تحدّدها المزرعة وبيطريّها، ويُظهر الحيوانات المتأخرة.`,
        `**الحليب والوزن والعلف، مربوطة بحيوان أو بمجموعة.** وبهذا يُرى الحيوان الذي يكلّف أكثر مما يُدخل.`,
        `**التعداد الصحيح في أي تاريخ،** مع الحركات التي تفسّره.`,
        `**نظرة المالك،** عن بعد، في اليوم نفسه.`,
      ], after: [
        `**من يستطيع إنجاز ذلك في الجزائر؟** أداة جاهزة لتربية المواشي تناسب حين تشبه طريقة عملكم ما تتوقّعه. والتطبيق المكتوب لمزرعتكم أو تعاونيتكم أو مجموعتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تُستشار لتطبيق جوال أو منصة ويب أو برنامج على المقاس؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر للشركات، دون ترتيب.`,
        `سواء بحثتم عن ${I('« application gestion de troupeau »')} أو ${I('« logiciel gestion troupeau caprin »')} أو ${I('« logiciel gestion troupeau laitier »')} أو ${I('« application gestion troupeau ovin »')}، فما يلي يفصّل كل نقطة. ويبدأ ببطاقة الحيوان.`,
      ] },
      { heading: 'بطاقة لكل حيوان: الحلقة، الجنس، السلالة، الميلاد، الأم والأب، الأصل، المجموعة', body: [
        `كل شيء ينطلق من قاعدة بسيطة: حيوان واحد، بطاقة واحدة، ولا أكثر. تحمل البطاقة رقم حلقة الأذن، وهذا الرقم هو الذي يربط كل الباقي.`,
        `**غيّروا حجم القطيع: يمتلئ الإسطبل، وكل حيوان بلون ما ينتظره، ويقول الرسم ما يمسكه الدفتر بعدُ عند هذا الحجم.**`,
      ], visual: 'etable', after: [
        `في هذا المثال المركّب، في كل حظيرة من عشرين حيواناً ${I(3)} ولادات منتظَرة هذا الشهر، و${I(2)} حيوانان متأخران عن مرحلة، و${I(1)} تذكير بعلاج، و${I(14)} حيواناً لا شيء يُفعل لها اليوم. وهذا التوزيع مخترَع للرسم، مثل حدّ ${I(40)} حيواناً الذي لا يعود الدفتر يكفي بعده: ليست قياسات ولا قيماً عادية. ومع ${I(80)} حيواناً، دائماً في هذا المثال المركّب، يصير ذلك ${I(12)} و${I(8)} و${I(4)} و${I(56)}.`,
        `ما يُظهره الرسم ليس هذا التوزيع. بل إن سؤال «من ينتظر ماذا اليوم؟» يُقرأ بنظرة واحدة حين تكون لكل حيوان بطاقة، مهما كان حجم القطيع. وهذا ما تحمله البطاقة.`,
      ], ordered: [
        `**رقم الحلقة.** يعرّف الحيوان في كل مكان: في الإسطبل، وفي البرنامج، وفي وصل البيع. والحيوان الذي تتغيّر حلقته يحتفظ ببطاقته؛ ويبقى الرقم القديم في السجلّ.`,
        `**الجنس والسلالة وتاريخ الميلاد.** وحين لا يُعرف التاريخ بالضبط، تقول البطاقة ذلك، بدل اختراع تاريخ.`,
        `**الأم والأب، حين يُعرفان.** الخانة الفارغة خير من اسم مخمَّن. والولادات المسجَّلة في البرنامج تملؤهما تلقائياً.`,
        `**الأصل.** مولود في المزرعة، أو مشترى، وفي هذه الحالة ممّن ومتى.`,
        `**المجموعة أو الحظيرة.** الأبقار الحلوب، والعجلات، والعجول في التسمين، والنعاج، والخرفان: أسماء المجموعات هي أسماء المزرعة.`,
        `**صورة، إن كانت مفيدة.** علامة، أو لون مميّز، أو حلقة تالفة.`,
        `**الحالة.** موجود، مباع، نافق، خارج: البطاقة لا تُمحى أبداً، بل تُغلق بتاريخ وسبب.`,
      ] },
      { heading: 'قراءة الحلقة بالهاتف، وأجهزة المزرعة الأخرى', body: [
        `في الإسطبل، لا أحد يريد البحث عن حيوان في قائمة. يجب أن يجد الهاتف البطاقة انطلاقاً من الحلقة، بأبسط طريقة تستطيع المزرعة استعمالها.`,
      ], list: [
        `**الرقم المكتوب.** الأبسط، والممكن دائماً: تُكتب الأرقام الأخيرة للحلقة، ويقترح الهاتف الحيوانات المطابقة.`,
        `**الرمز الشريطي.** إن كانت الحلقة تحمله، تقرؤه كاميرا الهاتف.`,
        `**الحلقة الإلكترونية.** تُقرأ بقارئ موصول بالهاتف. ويستلم البرنامج الرقم كأنه كُتب باليد.`,
        `**الميزان.** الميزان الذي يستطيع إرسال الوزن يغني عن نقله. وإلا، يُكتب الوزن المقروء، في البطاقة نفسها.`,
        `**عدّاد الحليب.** حيث تملك قاعة الحلب عدّاداً يستطيع إرسال قراءاته، يمكن للبرنامج استلامها، حيواناً حيواناً.`,
        `**جهاز لا يتصل بشيء.** ليست مشكلة: تُكتب قيمته باليد، ويعاملها البرنامج بالطريقة نفسها.`,
      ], after: [
        `كل اتصال يُتحقَّق منه بالجهاز الحقيقي، قبل بناء أي شيء: ما الذي يستطيع إرساله، وبأي شكل، ومتى. ولا تسمّي هذه الصفحة أي جهاز ولا أي علامة تجارية.`,
        `أطواق ${I('GPS')} والمستشعرات التي توضع على الحيوانات موضوع آخر، تتناوله هذه الصفحة: [التربية المتصلة، متابعة الماشية بالمستشعرات](${L.connecte}).`,
      ] },
      { heading: 'في الإسطبل دون شبكة: التطبيق يسجّل فوراً، ويزامن لاحقاً', body: [
        `الشبكة ضعيفة في الغالب داخل الإسطبل أو الحظيرة أو المرعى. والتطبيق الذي ينتظر الشبكة ليسجّل سيُترك في الأسبوع الأول.`,
      ], list: [
        `**كل شيء يُسجَّل أولاً في الهاتف.** الولادة أو الوزن أو العلاج يُحفظ في المكان، مع الساعة التي سُجّل فيها.`,
        `**البطاقات اللازمة موجودة مسبقاً في الهاتف.** بطاقات حيوانات المزرعة، أو مجموعة اليوم، حتى تجد الحلقة المقروءة بطاقتها دون شبكة.`,
        `**الإرسال يتمّ وحده.** حين تعود الشبكة، تذهب الأحداث إلى الخادم، بالترتيب، دون أن يفكّر فيها أحد.`,
        `**لا تكرار.** انقطاع أثناء الإرسال لا يُنشئ ولادتين: كل حدث يحمل معرّفاً يجعله فريداً.`,
        `**التعارضات تُعرض ولا تُخفى.** إذا سجّل شخصان الحيوان نفسه بطريقتين، يحتفظ البرنامج بالاثنين ويطلب من أحد أن يحسم.`,
        `**الهاتف يقول ما بقي للإرسال.** عدّاد صغير يكفي: من يعمل يعرف أن ما أدخله لم يضِع.`,
      ], after: [
        `تفاصيل هذه الآلية لها صفحتها: [التطبيق دون اتصال، قاعدة محلية، طابور انتظار وتعارضات](${L.horsligne}).`,
      ] },
      { heading: 'الأحداث في لمسات قليلة: ولادة، شراء، بيع، نفوق، تغيير مجموعة، وزن', body: [
        `الراعي لا تبقى يداه فارغتين طويلاً. يجب أن يُسجَّل الحدث في ثلاث لمسات: قراءة الحلقة، ثم اختيار الحدث، ثم إدخال الأساسي والتأكيد.`,
        `**اختاروا حدثاً: يُظهر الرسم اللمسات الثلاث على الهاتف، ثم الأماكن الأربعة التي تتحدّث وحدها.**`,
      ], visual: 'geste', after: [
        `هذه الأحداث الأربعة أمثلة مركّبة، ورقم الحلقة ${I('0427')} مخترَع. ما يُظهره الرسم: حدث يُسجَّل مرة واحدة، في الإسطبل، يحدّث البطاقة والرزنامة والتعداد ونظرة المالك، دون أن ينقل أحد أي شيء.`,
        `وهذه الأحداث التي تسجّلها أغلب المزارع، وما يتطلبه كل واحد منها.`,
      ], ordered: [
        `**الولادة.** الأم، والجنس، ورقم حلقة الصغير حين توضع. وتُفتح بطاقة الصغير، مرتبطة ببطاقة أمه.`,
        `**الشراء.** البائع، والتاريخ، وأرقام الحلقات. وتُفتح البطاقات مع أصلها.`,
        `**البيع.** المشتري، والتاريخ، والحيوانات. وتُغلق البطاقات، وينقص التعداد في اليوم نفسه.`,
        `**النفوق.** التاريخ وما لوحظ، في كلمات قليلة. وتُغلق البطاقة بهذا السبب.`,
        `**تغيير المجموعة.** ينتقل الحيوان من مجموعة إلى أخرى، أو من حظيرة إلى أخرى، أو من موقع إلى آخر. ويتبعه سجلّه.`,
        `**الوزن.** الوزن المقروء، على الميزان أو باليد. ويكسب منحنى الحيوان نقطة.`,
        `**عدة حيوانات دفعة واحدة.** المجموعة كلها التي تغيّر المرعى، أو توزن في اليوم نفسه، تُسجَّل في إدخال واحد، حيواناً حيواناً.`,
      ] },
      { heading: 'التكاثر: رزنامة يمسكها البرنامج، بتواريخ المزرعة وبيطريّها', body: [
        `التكاثر سلسلة مراحل. الدفتر يسجّلها حين يتذكّرها أحد؛ والبرنامج يمسكها لكل أنثى، ويُظهر المتأخرة منها.`,
      ], list: [
        `**الشياع الملاحَظ.** يسجّله الراعي في لمستين، مع الساعة.`,
        `**التلقيح الطبيعي أو الاصطناعي.** التاريخ، والذكر أو السائل المنوي المستعمل، ومن قام به.`,
        `**الفحص.** النتيجة، يسجّلها من قام بالفحص.`,
        `**التاريخ المتوقَّع.** يحسبه البرنامج بالمدد التي أدخلتها المزرعة وبيطريّها. ولا يقترح مدداً من عنده.`,
        `**الولادة.** تفتح بطاقة الصغير وتُغلق الدورة.`,
        `**الحيوانات المتأخرة في كل مرحلة.** الأنثى التي لم يُسجَّل لها شياع، أو لم تُفحص، أو لم تلد في التاريخ المتوقَّع، تظهر في قائمة. وحدّ التأخر هو الذي اختارته المزرعة.`,
        `**للنعاج والماعز، حسب المجموعة.** حين يجري التلقيح حسب المجموعة، تتبع الرزنامة المجموعة، وتحتفظ بطاقة كل أنثى بالنتيجة: ولدت، أو لم تلد.`,
      ], after: [
        `البرنامج لا يقول متى يُلقَّح الحيوان، ولا أي مدة هي العادية. يحتفظ بالتواريخ التي حدّدتها المزرعة وبيطريّها، وينبّه حين يمرّ تاريخ.`,
      ] },
      { heading: 'الصحة كسجلّ: ما شوهد، وما أُعطي، ومن أعطاه، والتذكيرات', body: [
        `يجيب سجلّ الصحة عن سؤال بسيط: ماذا حدث لهذا الحيوان، ومتى؟ ولا يحلّ محلّ عين المربّي، ولا محلّ البيطري.`,
      ], list: [
        `**ما شوهد.** كلمات قليلة، وصورة إن كانت مفيدة، والتاريخ، ومن سجّله.`,
        `**ما أُعطي.** الاسم كما كتبته المزرعة أو البيطري، والتاريخ، والحيوان أو المجموعة، ومن أعطاه.`,
        `**التذكيرات.** التي يحدّدها البيطري أو المزرعة: زيارة ثانية، أو فحص، أو تدخّل على مجموعة كاملة. يضعها البرنامج في تاريخها ويضيفها إلى مهام اليوم.`,
        `**تعليمات البيطري.** تُرفق بالبطاقة أو بالمجموعة، كما كتبها.`,
        `**سجلّ لكل حيوان.** قبل البيع أو بعد الشراء، تُظهر البطاقة كل ما سُجّل.`,
        `**دخول للبيطري.** يرى البطاقات والسجلّ، ويستطيع كتابة ملاحظاته.`,
      ], after: [
        `البرنامج لا يقترح أي علاج، ولا أي منتَج، ولا أي جرعة، ولا أي مهلة. يسجّل ما تقرّره المزرعة وبيطريّها، ويذكّر بما طلبا التذكير به. والأسئلة البيطرية والتنظيمية خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'الحليب، لكل حيوان أو لكل مجموعة: رؤية البقرة التي تكلّف أكثر مما تعطي', body: [
        `حين يُكتب الحليب كل يوم للقطيع كله، قد يبدو المجموع صحيحاً بينما تعطي بقرة قليلاً وتأكل مثل الأخريات. والتسجيل لكل حيوان، ولو في بعض الأيام فقط، يغيّر ما ترونه.`,
        `**فعّلوا الأسطر: كل سطر مسجَّل لكل حيوان يُظهر فرقاً بين حيوانين متشابهين؛ وكل سطر موقَف يبقى معدّلاً.**`,
      ], visual: 'colonnes', after: [
        `في هذا المثال المركّب، المربعات وحدات مخترَعة للرسم، ليست لترات ولا كيلوغرامات، ورقما الحلقتين ${I('0412')} و${I('0427')} مخترَعان. في البداية، ثلاثة أسطر مسجَّلة لكل حيوان (الولادات، وسجلّ الصحة، والحركات) وثلاثة تبقى معدّلات (الحليب، والعلف، والوزن).`,
        `وهكذا يُسجَّل الحليب، حسب ما تستطيعه المزرعة.`,
      ], ordered: [
        `**لكل حيوان، في كل حلبة،** حين يرسل عدّاد قراءاته أو حين يكتبها أحد.`,
        `**لكل حيوان، في بعض الأيام فقط،** تحدّدها المزرعة. وهذا يكفي في الغالب لرؤية الفروق بين بقرتين.`,
        `**لكل مجموعة، كل يوم،** حين يكون هذا كل ما تستطيع المزرعة تسجيله. البرنامج يقبله، ويقول ذلك بوضوح بجانب الرقم.`,
        `**الحليب المسلَّم.** ما يخرج من المزرعة كل يوم، بجانب ما حُلب.`,
        `**الحليب المستبعَد.** الحليب الذي لا يُسلَّم، مع الحيوان المعني والسبب الذي سجّلته المزرعة.`,
        `**تعريف واحد.** هل يعني «الحليب لكل بقرة» لكل بقرة محلوبة، أم لكل بقرة موجودة؟ تختار المزرعة مرة واحدة، ويكتب البرنامج ذلك بجانب الرقم.`,
      ] },
      { heading: 'الوزن والنموّ، للتسمين', body: [
        `في العجول والخرفان والجديان التي تُسمَّن، السؤال بسيط: أيّها يزيد وزنه، وأيّها لا يزيد؟`,
      ], list: [
        `**وزن لكل حيوان، في تاريخ المزرعة.** إيقاع الوزن هو الذي تختاره المزرعة.`,
        `**منحنى لكل حيوان.** كل وزن يضيف نقطة. والحيوان الذي لا يزيد وزنه يُرى على منحناه هو، لا داخل معدّل.`,
        `**مقارنة داخل المجموعة.** حيوانات المجموعة نفسها، جنباً إلى جنب، في الفترة نفسها.`,
        `**الأهداف، إن وُجدت، أهداف المزرعة.** البرنامج لا يقترح أي وزن يجب بلوغه.`,
        `**الوزن عند البيع.** يُسجَّل مع البيع، ويُغلق المنحنى.`,
      ], after: [
        `وللتسمين حسب الفوج، للدجاج اللاحم صفحته الخاصة: [كيف تُسيَّر مدجنة الدجاج اللاحم](${L.volaille}).`,
      ] },
      { heading: 'العلف المشترى والموزَّع حسب المجموعة، مربوطاً بما أنتجته المجموعة', body: [
        `يُدفع ثمن العلف كل أسبوع، ولا أحد يربطه بما أنتجه القطيع. والبرنامج يربطه بالمجموعة التي أكلته.`,
      ], list: [
        `**المشتريات.** ما يدخل، ومتى، ومن أي مورّد، وبأي كمية. ويُتابَع مخزون العلف كأي مخزون.`,
        `**التوزيع حسب المجموعة.** ما يُعطى لكل مجموعة، يسجّله على الهاتف من يوزّعه، أو كل يوم حسب خطة كتبتها المزرعة.`,
        `**ما أنتجته المجموعة.** الحليب المسلَّم، للأبقار الحلوب؛ والوزن المكتسَب، للتسمين.`,
        `**كلفة العلف لكل لتر أو لكل كيلوغرام مكتسَب.** رقم يُحسب دائماً بالطريقة نفسها، مع تعريفه مكتوباً بجانبه: أي علف، وأي مجموعة، وأي فترة.`,
        `**الفروق.** المجموعة التي تأكل أكثر وتنتج أقل تظهر في نظرة المالك.`,
      ], after: [
        `البرنامج لا يقترح أي حصة علفية. يُظهر ما وُزّع وما أُنتج، بالكميات التي سجّلتها المزرعة. ولمصنع يحوّل الحليب أو اللحم، للتتبّع صفحته: [برنامج الصناعة الغذائية، من المادة الأولية إلى المنصّة](${L.agro}).`,
      ] },
      { heading: 'التعداد في أي تاريخ، والحركات التي تفسّره', body: [
        `«كم حيواناً عندنا؟» يجب أن يكون الجواب نفسه في المكتب، وفي الإسطبل، وعند المالك، ويجب أن يكون قابلاً للتفسير.`,
      ], list: [
        `**التعداد حسب الفئة.** أبقار، عجلات، عجول، عجول تسمين، نعاج، خرفان، ماعز، تيوس: الفئات هي فئات المزرعة.`,
        `**في أي تاريخ.** اليوم، وفي نهاية الشهر الماضي، وفي بداية الموسم.`,
        `**الحركات التي تفسّره.** تعداد البداية، زائد الولادات والمشتريات، ناقص المبيعات والنفوق، زائد أو ناقص تغييرات الفئة: فنصل إلى تعداد اليوم.`,
        `**عدّ في الإسطبل.** يُمرّ على الحظائر بالهاتف، وتُقرأ الحلقات، ويُظهر البرنامج ما ينقص وما يزيد مقارنة بالبطاقات.`,
        `**لكل فرق اسم.** حيوان على الورق وليس في الإسطبل، أو العكس، يصير سطراً يجب حلّه، لا رقماً يُصحَّح باليد.`,
      ], after: [
        `قواعد الترقيم والتصريح بالحركات لا تتناولها هذه الصفحة. البرنامج يُضبط بقواعد المزرعة؛ والأسئلة التنظيمية خارج إطار هذه الصفحة.`,
      ] },
      { heading: 'مهام اليوم على هاتف الراعي: بالعربية أو الفرنسية، أزرار كبيرة، كلمات قليلة', body: [
        `من يعمل مع الحيوانات لا يحتاج البرنامج كله. يحتاج أن يعرف ما عليه فعله اليوم، وأن يسجّله حين يُنجَز.`,
      ], list: [
        `**قائمة اليوم.** الحيوانات التي تُراقَب لولادة قريبة، والشياع الذي يُلاحَظ، وتذكيرات العلاج، والأوزان المبرمَجة، والحيوانات التي تُنقل إلى مجموعة أخرى.`,
        `**بالعربية أو الفرنسية.** كل واحد يختار لغته، والعربية تُقرأ من اليمين إلى اليسار، حتى الأزرار.`,
        `**أزرار كبيرة، وكلمات قليلة.** أيقونات واضحة، وشاشات تُستعمل تحت الشمس، بالقفازات أو باليدين المبلّلتين.`,
        `**أُنجز، في لمسة واحدة.** المهمة المؤشَّر عليها تصير حدثاً مؤرَّخاً في بطاقة الحيوان.`,
        `**الرسالة الصوتية.** حين تصعب الكتابة، تُرفق رسالة صوتية بالمهمة أو بالبطاقة.`,
        `**رمز لكل شخص.** حتى على هاتف مشترك، يدخل كل واحد برمزه، حتى يعرف السجلّ من فعل ماذا.`,
      ], after: [
        `التطبيق الميداني يُنشر في المتاجر، بمراحله الخاصة: [كيف يُنشر تطبيق، ${I('Google Play')} و${I('App Store')}](${L.publier}).`,
      ] },
      { heading: 'نظرة المالك: التنبيهات، ولوحة القيادة، وعدة مزارع', body: [
        `المالك الذي يعيش في المدينة يجب ألّا يعرف الأخبار بالهاتف بعد أيام. يرى ما حدث في اليوم نفسه، ويُنبَّه إلى ما يهمّ.`,
      ], list: [
        `**التنبيهات.** نفوق، أو ولادة، أو حيوان متأخر، أو مخزون علف منخفض، أو فرق في العدّ: المزرعة تختار ما يستحق تنبيهاً، ولمن يُرسَل.`,
        `**الولادات المنتظَرة** هذا الشهر، حيواناً حيواناً.`,
        `**الحيوانات المتأخرة** في كل مرحلة من مراحل التكاثر.`,
        `**الحليب لكل حيوان،** أو لكل مجموعة حين يكون هذا ما يُسجَّل.`,
        `**الخسائر.** النفوق والخروج، مع سببهما.`,
        `**كلفة العلف لكل لتر أو لكل كيلوغرام مكتسَب،** لكل مجموعة.`,
        `**تعريف لكل رقم.** كل رقم يقول كيف يُحسب، ويُفتح على قائمة حيوانات.`,
        `**عدة مزارع، أو تعاونية.** نظرة لكل مزرعة أو موقع، ونظرة للمجموع، بالتعريفات نفسها في كل مكان. والتقني الذي يتابع عدة مربّين يرى المزارع المسنَدة إليه، لا غيرها.`,
      ], after: [
        `بناء لوحة قيادة موثوقة له صفحته: [لوحة القيادة في الزمن الحقيقي، تعريف لكل رقم](${L.tableau}). وكذلك اختيار قناة التنبيه: [الإشعارات، أي قناة لأي رسالة](${L.notifications}).`,
      ] },
      { heading: 'الأدوار والسجلّ والصور: المالك، الراعي، البيطري، التقني، المحاسب', body: [
        `عدة أشخاص يتعاملون مع القطيع. كل واحد يرى ما يعنيه، والبرنامج يحتفظ بأثر من سجّل ماذا.`,
      ], list: [
        `**المالك** يرى كل شيء، في كل مزارعه.`,
        `**الراعي** يرى مهامه، ويسجّل أحداث مجموعته أو مزرعته.`,
        `**البيطري** يرى البطاقات والتكاثر وسجلّ الصحة، ويكتب فيها ملاحظاته وتذكيراته.`,
        `**التقني** في تعاونية أو مجموعة يرى المزارع التي يتابعها.`,
        `**المحاسب** يرى المشتريات والمبيعات والعلف، دون أن يستطيع تعديل بطاقة.`,
        `**سجلّ العمليات.** من سجّل أو صحّح أو حذف ماذا، ومتى. والتصحيح لا يُخفي القيمة السابقة.`,
        `**صور يُعتمَد عليها.** تُلتقط في التطبيق، مؤرَّخة، مربوطة بالحيوان، وتُرسَل حين تعود الشبكة.`,
      ], after: [
        `لكل من الموضوعين صفحته: [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles})، و[صور يُعتمَد عليها في تطبيق](${L.photos}).`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يقرّر', body: [
        `يستطيع الذكاء الاصطناعي أن يوفّر الوقت على من يسجّل. لكنه لا يقرّر بدل المربّي أو البيطري.`,
      ], list: [
        `**رسالة صوتية تتحوّل إلى حدث.** يقول الراعي: «البقرة ${I('0427')} ولدت، ذكر» (رقم مخترَع للمثال). يُعدّ الذكاء الاصطناعي الولادة، مع الأم والجنس؛ ويتحقق شخص ويؤكّد. لا يُسجَّل شيء دون هذا التأكيد.`,
        `**ملخّص الأسبوع.** للمالك: الولادات، والنفوق، والحيوانات المتأخرة، والفروق، مكتوبة في جمل قليلة انطلاقاً من أرقام البرنامج، مع رابط إلى كل قائمة.`,
        `**سؤال بكلام عادي.** «أيّ النعاج لم تلد في الموسم الماضي؟» يصير قائمة، يمكن التحقق منها.`,
        `**ما لا يفعله.** لا يشخّص، ولا يختار علاجاً، ولا يقرّر بيعاً ولا تلقيحاً.`,
        `**البيانات تبقى لكم.** للبيانات الحساسة، يمكن نشر نموذج لغوي بشكل خاص، على خوادمكم أو في أوروبا.`,
      ], after: [
        `من أين تبدأ المؤسسة مع الذكاء الاصطناعي، وما الذي ينجح: [وكيل الذكاء الاصطناعي في المؤسسة](${L.agent}).`,
      ] },
      { heading: 'الانطلاق من الدفتر: الجرد الأول، والحلقات، والتاريخ القديم حيث يفيد فقط', body: [
        `الانتقال من الدفتر إلى البرنامج لا يعني نقل سنوات من الصفحات. بل يُحضَّر في الإسطبل، على مراحل قليلة.`,
      ], ordered: [
        `**الجرد الأول.** يُمرّ على كل حظيرة، وتُقرأ كل حلقة، وتُفتح بطاقة لكل حيوان موجود. وهذه نقطة انطلاق التعداد.`,
        `**ترقيم ما ليس مرقَّماً.** الحيوان الذي ليست له حلقة مقروءة يُعطى رقماً حسب قواعد المزرعة، يُكتب في بطاقته.`,
        `**التاريخ القديم حيث يفيد فقط.** مراحل التكاثر الجارية، وتذكيرات العلاج القادمة، وأم الصغار الموجودين. وباقي الدفتر يُحفظ، ولا يُنقل.`,
        `**مجموعات المزرعة وفئاتها،** تُكتب مرة واحدة.`,
        `**قواعد المزرعة.** المدد التي تريد المزرعة وبيطريّها متابعتها، وحدود التأخر، ومن يستلم أي تنبيه.`,
        `**تاريخ لتوقيف الدفتر.** ابتداءً من ذلك اليوم، يُسجَّل كل شيء في التطبيق. فنظامان يُمسكان معاً ينتهيان بقول شيئين مختلفين.`,
      ], after: [
        `إذا كان جزء من القطيع في جدول ${I('Excel')}، فيمكن استعادته: [استعادة بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'برنامج جاهز لتربية المواشي أم تطبيق على المقاس: كيف تقرّرون', body: [
        `توجد برامج جاهزة لتسيير القطيع. تناسب حين تشبه طريقة عملكم ما تتوقّعه. والاختيار لا يتوقف على حجم القطيع وحده: اطرحوا على أنفسكم هذه الأسئلة.`,
      ], list: [
        `**كم حيواناً، وكم شخصاً يسجّل؟** القطيع الصغير الذي يمسكه شخص واحد يكفيه غالباً دفتر ممسوك جيداً أو أداة بسيطة. وعدة أشخاص يسجّلون يتطلبون بطاقات مشتركة وسجلّ عمليات.`,
        `**هل تعمل الأداة دون شبكة، في إسطبلكم؟** جرّبوها في وضع الطيران، في المكان.`,
        `**هل هي بالعربية والفرنسية؟** حتى شاشات الراعي.`,
        `**هل تتابع أنواعكم ومجموعاتكم؟** أبقار حلوب، تسمين، نعاج حسب مجموعة التلقيح، ماعز: تحقّقوا على حالاتكم، لا على العرض التجريبي.`,
        `**هل عندكم عدة مزارع، أو تتابعون مربّين؟** نظرة لكل مزرعة، ونظرة للمجموع، وصلاحيات لكل تقني: هنا تبلغ الأداة الجاهزة حدّها في الغالب.`,
        `**هل يجب تبادل البيانات مع برامج أو أجهزة أخرى؟** المحاسبة، ومشتري الحليب، والميزان، وقاعة الحلب.`,
        `**هل تستطيعون إخراج بياناتكم؟** تصدير كامل، في ملف تعرفون فتحه.`,
      ], after: [
        `إذا بقيت أجوبتكم بسيطة، فخذوا أداة جاهزة، واحتفظوا بتصدير منتظم لبياناتكم. وإذا لم تدخل قواعدكم أو مواقعكم أو أجهزتكم في أي أداة، فالتطبيق على المقاس مبرَّر. والتفكير الكامل هنا: [برنامج على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يسوء: ثلاثة أخطاء', body: [
        `برامج تربية المواشي التي تُترك تتشابه.`,
      ], list: [
        `**تطبيق يحتاج الشبكة داخل الإسطبل.** يعمل في المكتب، لا حيث يجري العمل. وبعد أسبوع، يعود الدفتر.`,
        `**خانات كثيرة جداً.** الولادة التي تتطلب صفحة كاملة من الأجوبة لن تُسجَّل. والعلاج: الأساسي على الهاتف، والباقي لاحقاً في المكتب، عند الحاجة.`,
        `**أحداث تُسجَّل في آخر الأسبوع، من الذاكرة.** التواريخ خاطئة، والحيوانات مختلطة، والرزنامة لم تعد تنفع. والعلاج: التسجيل في المكان، في ثلاث لمسات، لحظة وقوع الحدث.`,
      ], after: [
        `لا خطأ من هذه الأخطاء سببه عمل المربّي. سببها أداة صُمّمت للمكتب، لا للإسطبل.`,
      ] },
      { heading: 'أفضل برامج تسيير القطيع وأفضل الشركات لتطوير التطبيق: كيف تحكمون', body: [
        `ما أفضل برنامج لتسيير القطيع، وما أفضل تطبيق لتسيير قطيع الأغنام أو الأبقار، وما أفضل شركة لتطوير تطبيق لتربية المواشي في الجزائر؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على أنواع حيواناتكم، ومواقعكم، والشبكة في مبانيكم، والأشخاص الذين سيسجّلون. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات تطوير تطبيقات الجوال](${L.listMob}): قائمة موثَّقة المصادر لشركات تطوير تطبيقات الجوال.`,
        `[أفضل شركات تطوير التطبيقات (تطبيقات منجزة قابلة للتحقق)](${L.listTopApp}): شركات تطبيقاتها المنجزة قابلة للتحقق.`,
        `[تطوير البرمجيات على المقاس (مشاريع موصوفة)](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[شركات المعلوماتية في الجزائر](${L.listInfo}): قائمة موثَّقة المصادر لشركات المعلوماتية.`,
        `[برامج المخزون ونقطة البيع](${L.listStock}): قائمة موثَّقة المصادر لبرامج المخزون ونقطة البيع.`,
        `[برامج تسيير الإنتاج](${L.listProd}): قائمة موثَّقة المصادر لبرامج تسيير الإنتاج.`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج تربية المواشي: هي تساعد على تحديد الشركات التي تبني التطبيقات، وبرامج التسيير التي قد يتبادل معها تطبيق تربية المواشي البيانات. وللحكم على منتَج أو على مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يعمل التطبيق دون شبكة؟** ضعوا الهاتف في وضع الطيران، وسجّلوا ولادة في الإسطبل.`,
        `**كم لمسة لتسجيل حدث؟** افعلوا ذلك بأنفسكم، بالقفازات إن كنتم تلبسونها.`,
        `**هل هو بالعربية والفرنسية، حتى شاشات الراعي؟** اطلبوا رؤية اللغتين.`,
        `**كيف يجد الحيوان؟** رقم مكتوب، رمز شريطي، حلقة إلكترونية: جرّبوا بحلقاتكم الحقيقية.`,
        `**أين تُضبط المدد وحدود التأخر والتنبيهات؟** اطلبوا تغيير قاعدة أمامكم، دون مطوّر.`,
        `**ماذا يرى البيطري، وماذا يرى التقني؟** اطلبوا رؤية شاشتيهما.`,
        `**كيف يُفسَّر التعداد؟** اطلبوا الانتقال من تاريخ إلى آخر، حركة بحركة.`,
        `**ماذا يحدث مع عدة مزارع؟** نظرة لكل مزرعة، ونظرة للمجموع.`,
        `**لمن البيانات والكود والحسابات؟** وكيف تُستعاد كلها يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء تطبيق تسيير القطيع لمؤسستكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والاستضافة، واستعادة الدفتر، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج جاهز لتربية المواشي يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [تطبيقات الجوال](${L.mobile})، و[البرمجيات على المقاس ومنصات الويب](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: حيواناتكم ومواقعكم، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج تسيير القطيع؟', a: `هو نظام يعطي لكل حيوان بطاقة، برقم حلقته، ويحفظ كل ما يحدث له: الولادة، والشراء، وتغيير المجموعة، والتكاثر، والعلاجات، والحليب، والأوزان، والبيع أو النفوق. يعمل تطبيقه الجوال في الإسطبل، حتى دون شبكة؛ ويُري فضاء الويب المالكَ القطيعَ كله، والحيوانات المتأخرة، والتعداد الصحيح، وأرقاماً قليلة، لكل منها تعريفه. ويُبحث عنه كثيراً بكلمات ${I('« logiciel gestion de troupeau »')}.` },
        { q: 'ما الفرق بينه وبين الدفتر أو الجدول؟', a: `الدفتر يناسب قطيعاً صغيراً يمسكه شخص واحد. ويصعب حين يكتب فيه عدة أشخاص، أو حين يجب معرفة الإناث التي تلد هذا الشهر منذ هذا الصباح، أو حين لا يعود عدد الورق يطابق الإسطبل. وفي البرنامج، يُسجَّل كل حدث مرة واحدة، في اليوم نفسه، في بطاقة الحيوان، وتتحدّث الرزنامة والتعداد ونظرة المالك وحدها.` },
        { q: 'هل يعمل تطبيق تسيير القطيع دون شبكة؟', a: `نعم، إذا بُني لذلك. البطاقات اللازمة موجودة مسبقاً في الهاتف، وكل حدث يُسجَّل في المكان. ويذهب كل شيء إلى الخادم حين تعود الشبكة، دون أن يفكّر فيه أحد، والانقطاع أثناء الإرسال لا يُنشئ تكراراً.` },
        { q: 'كيف يتعرّف الهاتف على الحيوان؟', a: `برقم حلقته: يُكتب باليد، أو تقرؤه الكاميرا إن كان عليها رمز شريطي، أو يقرؤه قارئ موصول بالهاتف للحلقة الإلكترونية. والوسيلة تتوقف على ما تستعمله المزرعة؛ وكتابة الرقم ممكنة دائماً.` },
        { q: 'هل يناسب البرنامج الأبقار والأغنام والماعز؟', a: `نعم، إذا كانت بطاقاته ومجموعاته ورزناماته تتبع طريقة عملكم: أبقار حلوب تُتابَع واحدة واحدة، وتسمين حسب المجموعة، ونعاج وماعز تُسيَّر حسب مجموعة التلقيح. والفئات والمجموعات والمدد المتابَعة هي فئات المزرعة ومجموعاتها ومددها. تحقّقوا من ذلك على حالاتكم، لا على عرض تجريبي.` },
        { q: 'كيف يتابع البرنامج التكاثر؟', a: `كرزنامة: الشياع الملاحَظ، والتلقيح الطبيعي أو الاصطناعي، والفحص، والتاريخ المتوقَّع، والولادة. والمدد بين المراحل هي التي أدخلتها المزرعة وبيطريّها. ويُظهر البرنامج الإناث المتأخرة في كل مرحلة، حسب الحدّ الذي اختارته المزرعة، ويفتح بطاقة الصغير عند الولادة.` },
        { q: 'هل يعطي البرنامج نصائح بيطرية أو حصصاً علفية؟', a: `لا. لا يقترح علاجاً، ولا منتَجاً، ولا جرعة، ولا مهلة، ولا حصة علفية، ولا قيمة يجب بلوغها. يسجّل ما تقرّره المزرعة وبيطريّها، ويضع التذكيرات التي يحدّدانها، ويُظهر ما أُنجز. والأسئلة البيطرية والتنظيمية خارج إطار هذه الصفحة.` },
        { q: 'كيف يُرى الحيوان الذي يكلّف أكثر مما يُدخل؟', a: `بتسجيل ما يُسجَّل اليوم للقطيع كله لكل حيوان: الحليب، ولو في بعض الأيام، والوزن للتسمين. ومع العلف الموزَّع حسب المجموعة، يحسب البرنامج كلفة العلف لكل لتر أو لكل كيلوغرام مكتسَب، دائماً بالطريقة نفسها، ويظهر الحيوان أو المجموعة التي تبتعد في نظرة المالك.` },
        { q: 'هل يستطيع المالك متابعة المزرعة من المدينة؟', a: `نعم. يرى في اليوم نفسه الولادات والنفوق والمبيعات والحيوانات المتأخرة والتعداد، ويستلم التنبيهات التي اختارتها المزرعة. وكل رقم يُفتح على قائمة حيوانات. ولا يحتاج بعد ذلك إلى انتظار مكالمة ليعرف ما حدث.` },
        { q: 'هل يمكن متابعة عدة مزارع، أو مربّي تعاونية؟', a: `نعم: نظرة لكل مزرعة أو موقع، ونظرة للمجموع، بالتعريفات نفسها في كل مكان. والتقني يرى المزارع المسنَدة إليه، والمربّي يرى مزرعته، والمسؤول يرى الكل. وهذه في الغالب الحالة التي تبلغ فيها الأداة الجاهزة حدّها أسرع.` },
        { q: 'أداة جاهزة أم تطبيق على المقاس: كيف تختارون؟', a: `اطرحوا بعض الأسئلة: كم حيواناً وكم شخصاً يسجّل، هل تعمل الأداة دون شبكة في إسطبلكم، هل هي بالعربية والفرنسية، هل تتابع أنواعكم ومجموعاتكم، هل عندكم عدة مزارع، هل يجب تبادل البيانات مع برامج أو أجهزة أخرى، هل تستطيعون إخراج بياناتكم. إذا بقيت أجوبتكم بسيطة، فخذوا أداة جاهزة. وإذا لم تدخل قواعدكم أو مواقعكم أو أجهزتكم في أي أداة، فالتطبيق على المقاس مبرَّر.` },
        { q: 'من يستطيع تطوير برنامج أو تطبيق لتسيير القطيع في الجزائر، وكم يكلّف؟', a: `التطبيق المكتوب لمزرعتكم أو تعاونيتكم أو مجموعتكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لتطبيق جوال أو منصة ويب أو برنامج على المقاس. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على ما يُبنى، وعلى الأجهزة التي تُوصل، وعلى الصيانة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'حيوان واحد، بطاقة واحدة، وكل عمل يُسجَّل في اليوم الذي يُنجَز فيه.' },
      { after: 5, text: 'يُسجَّل مرة واحدة، في الإسطبل: والبطاقة والرزنامة والتعداد ونظرة المالك تتبع.' },
    ],
    cta: { eyebrow: 'تطبيق تسيير قطيعكم', title: 'لنتحدث عما يجب أن تستطيع مزرعتكم تسجيله ورؤيته', body: `أرسلوا ثلاثة أسطر: حيواناتكم ومواقعكم، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.volaille, kind: 'تربية الدواجن', name: 'تسيير مدجنة الدجاج اللاحم: سجل الفوج، النفوق، كلفة الكيلوغرام' },
      { href: L.connecte, kind: 'التربية المتصلة', name: 'متابعة الماشية بالمستشعرات وأطواق تحديد الموقع' },
      { href: '/blog/logiciel-veterinaire-algerie-2027-dossier-animal-rappels-de-vaccins-stock-visites-en-elevage/', kind: 'البيطري', name: 'البرنامج البيطري: ملف الحيوان، التذكيرات، المخزون، زيارات المزارع' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال: قاعدة محلية، تزامن، وتعارضات' },
      { href: L.agro, kind: 'الصناعة الغذائية', name: 'برنامج الصناعة الغذائية: تتبّع الدفعات، المردود، والمراقبات' },
      { href: L.tableau, kind: 'لوحة القيادة', name: 'لوحة القيادة في الزمن الحقيقي: تعريف لكل رقم' },
      { href: L.publier, kind: 'النشر', name: 'نشر تطبيق: المتاجر، والحساب باسم المؤسسة' },
      { href: L.reprise, kind: 'استعادة البيانات', name: 'استعادة بيانات الجداول في تطبيق جديد' },
      { href: L.roles, kind: 'الأدوار', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا، ومن يعدّل ماذا' },
      { href: L.choisir, kind: 'الاختيار', name: 'برنامج على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.mobile, kind: 'خدمات', name: `تطبيقات الجوال ${I('iOS')} و${I('Android')}` },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن تطبيق تسيير قطيعكم' },
    ] },
  },
};

const KEYWORDS = "logiciel gestion de troupeau, logiciel gestion de troupeau algérie, logiciel gestion de troupeau algérie 2027, logiciel de gestion de troupeau, application gestion de troupeau, application mobile gestion de troupeau, logiciel gestion de troupeau bovin, logiciel gestion de troupeau ovin, logiciel gestion troupeau caprin, logiciel gestion troupeau laitier, application gestion troupeau ovin, logiciel élevage, logiciel élevage bovin, logiciel élevage ovin, logiciel gestion élevage algérie, identification des animaux boucle, calendrier de reproduction troupeau, suivi des mises bas, journal de santé animale, suivi du lait par vache, effectif du troupeau, application élevage hors ligne, entreprise qui développe une application de gestion de troupeau en algérie, herd management software algeria, livestock management app, cattle management software, sheep management software, goat herd software, dairy herd software, برنامج تسيير القطيع, تطبيق تسيير القطيع, برنامج تربية الأبقار, برنامج تربية الأغنام, تطبيق تربية المواشي";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
