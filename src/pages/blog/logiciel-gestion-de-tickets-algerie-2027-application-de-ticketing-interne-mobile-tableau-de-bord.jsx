import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord.mjs';

const SLUG = 'logiciel-gestion-de-tickets-algerie-2027-application-de-ticketing-interne-mobile-tableau-de-bord';
const FIGURES = ['canaux', 'retards', 'questions'];
const DATE = '2026-12-20';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  topit: '/top-entreprises-informatiques-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  existant: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  sav: '/blog/le-client-a-appele-trois-fois-reclamations-sav-application-algerie-2027-ticket-unique-priorite-delais-escalade-retours-avoirs-espace-client/',
  terrain: '/blog/le-technicien-est-reparti-sans-la-piece-interventions-terrain-application-algerie-2027-equipements-ordres-de-travail-repartition-preventif/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  offline: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  arabe: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
};

const CONTENT = {
  fr: {
    kind: 'Tickets internes · Application mobile et tableau de bord · Algérie · 2027', title: 'Logiciel de gestion de tickets en Algérie (2027) : une application de ticketing interne, avec application mobile et tableau de bord',
    dek: 'Logiciel de gestion de tickets pour une entreprise en Algérie : ce qu’est une application de ticketing interne, quand un outil existant suffit et quand un logiciel sur mesure vaut la peine, ce que l’on construit (une application mobile pour les employés et les techniciens, un tableau de bord pour l’administration), et quelles entreprises consulter pour la développer.',
    publishedAt: 'Décembre 2026', readTime: '17 min de lecture', author: 'Symloop', about: ['Logiciel de gestion de tickets', 'Application de gestion de tickets', 'Outil de ticketing interne', 'Logiciel helpdesk', 'Tickets d’incidents', 'Gestion des demandes internes', 'Application mobile et tableau de bord d’administration', 'Entreprise qui développe une application de ticketing en Algérie'],
    intro: [
      `**Logiciel de gestion de tickets : c’est l’outil qui donne à chaque demande interne un seul responsable, un seul état et un seul historique, du signalement sur un téléphone jusqu’à la clôture.** L’employé signale une panne ou demande quelque chose, la bonne équipe le reçoit, et la direction voit ce qui est ouvert et ce qui est en retard.`,
      `Cette page s’adresse à une entreprise en Algérie, un groupe à plusieurs sites, un hôtel, une usine, une clinique, un réseau d’agences, une société de services, qui veut une application de gestion de tickets pour ses demandes internes : informatique, maintenance, moyens généraux, ressources humaines, achats. Elle dit quand un outil de ticketing existant suffit, quand un logiciel sur mesure vaut la peine, ce que l’on construit, et à qui s’adresser. **Elle ne donne aucun prix et ne promet aucun résultat ; les chiffres des exemples sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La réponse courte : ce que fait un logiciel de gestion de tickets, et qui peut le développer', body: [
        `Un logiciel de gestion de tickets interne, que l’on appelle aussi outil de ticketing ou logiciel helpdesk, remplace les appels, les messages et les e-mails dispersés par une seule liste de demandes. Chaque demande y a un numéro, une catégorie, un responsable, un état et un historique.`,
      ], list: [
        `**Ce qu’il contient.** Une application mobile pour les employés et les techniciens, un tableau de bord d’administration pour les responsables, des catégories qui envoient chaque demande à la bonne équipe, des délais que l’entreprise se fixe, et des notifications.`,
        `**Outil existant ou sur mesure.** Si votre besoin est un helpdesk informatique classique, un outil de ticketing existant convient, et c’est le bon choix. Le sur-mesure vaut la peine quand les tickets doivent être reliés à vos équipements, à vos sites, à votre stock de pièces ou à vos règles d’approbation, quand les données doivent rester sur vos serveurs, ou quand l’application doit marcher en arabe et sans connexion.`,
        `**Qui peut le développer en Algérie.** Une société de développement logiciel qui construit à la fois des applications mobiles et des espaces d’administration. Symloop, société de logiciel à Alger et à Sétif, en est une ; cette page renvoie aussi à des listes sourcées d’autres entreprises à consulter, et conseille d’envoyer le même cahier des charges à deux sociétés.`,
      ], after: [
        `Que vous cherchiez « logiciel de gestion de tickets », « application de gestion de tickets », « logiciel ticketing », « logiciel helpdesk », « tickets d’incidents » ou « gestion des demandes internes », la suite détaille chaque point.`,
      ] },
      { heading: 'Le point de départ : une panne, quatre chemins, et personne qui sait', body: [
        `Un lundi matin, la climatisation d’une salle de réunion ne marche plus. Une personne appelle le technicien. Une autre envoie un e-mail au chef de service. Une troisième l’écrit dans le groupe de messagerie de l’étage, puis le dit à l’accueil en passant.`,
        `Le mardi, la climatisation est toujours en panne. Le technicien a retenu l’appel, mais il a été pris par autre chose. Le chef de service n’a pas ouvert l’e-mail. Dans le groupe, le message est passé sous les autres. Chacun pense que quelqu’un s’en occupe. La direction, elle, apprend la panne par hasard, une semaine plus tard, en entrant dans la salle.`,
        `Ce n’est la faute de personne. Il manque un endroit unique où la demande existe une seule fois, avec un nom à côté.`,
        `**Choisissez comment la demande arrive : le dessin montre combien de fois la même panne est notée, et qui sait où elle en est.**`,
      ], visual: 'canaux', after: [
        `**Téléphone, couloir, e-mail, groupe de messagerie.** La même panne est notée quatre fois, à quatre endroits. Aucun responsable n’est écrit. Une seule personne sait où en est la demande, et elle seule peut le dire.`,
        `**Une boîte e-mail commune.** C’est déjà mieux : tout arrive au même endroit. Mais la panne s’y trouve trois fois, dans trois e-mails que rien ne relie, et on ne voit pas qui l’a prise.`,
        `**Une application de tickets.** La panne est un seul ticket. Les deux autres signalements s’y joignent au lieu d’en créer deux nouveaux. Un responsable est écrit, et chacun voit le même état.`,
        `Ces chiffres viennent d’un exemple construit pour le dessin ; ils ne décrivent aucune entreprise réelle.`,
      ] },
      { heading: 'Un ticket : une demande, un responsable, un état, un historique', body: [
        `Le mot « ticket » fait penser à un outil d’informaticien. Il désigne quelque chose de simple : une demande qui ne peut pas se perdre.`,
      ], list: [
        `**Une demande.** Un problème ou un besoin, écrit une fois : ce qui se passe, où, et depuis quand. Une photo vaut souvent mieux que trois lignes.`,
        `**Un responsable.** Une personne nommée, pas « la maintenance ». Tant qu’il n’y a pas de nom, le ticket n’est pris par personne, et l’application le montre.`,
        `**Un état.** Où en est la demande, en un mot que tout le monde comprend de la même façon.`,
        `**Un historique.** Qui a fait quoi, et quand : pris en charge, pièce commandée, fournisseur appelé, clos. On n’a plus à reconstituer l’histoire de mémoire.`,
      ], after: [
        `Cette page parle des demandes internes : celles des employés vers les services de l’entreprise. Les tickets qui viennent des clients suivent d’autres règles ; voir [les réclamations et le service après-vente](${L.sav}), qui couvre le ticket unique par client, la priorité, l’escalade, les retours, les avoirs et l’espace client.`,
      ] },
      { heading: 'Les catégories : qui reçoit quelle demande', body: [
        `La première décision d’un projet de ticketing n’est pas technique. C’est une liste : quelles sortes de demandes existent chez vous, et quelle équipe reçoit chacune.`,
      ], list: [
        `**Informatique.** Un poste qui ne démarre pas, un accès à ouvrir, une imprimante, un logiciel à installer.`,
        `**Maintenance.** Une machine, la climatisation, l’électricité, la plomberie, un ascenseur.`,
        `**Moyens généraux.** Une salle, un véhicule, le nettoyage, un badge, du mobilier, une fourniture.`,
        `**Ressources humaines.** Une attestation à demander, le matériel d’un nouvel arrivant, une tenue de travail.`,
        `**Achats.** Une demande d’achat, qui suit un circuit d’approbation avant de devenir une commande.`,
      ], after: [
        `Trois règles évitent les erreurs les plus courantes. **Peu de catégories au départ** : une poignée bien choisie vaut mieux qu’une longue liste que personne ne lit. **Une catégorie « je ne sais pas »**, reçue par une personne qui trie, pour que l’employé n’ait jamais à deviner l’organigramme. **Un aiguillage par site** : la même catégorie « maintenance » n’arrive pas à la même équipe à l’usine et au siège.`,
        `Quand une demande arrive dans la mauvaise équipe, celle-ci la transfère en un geste, et le transfert reste dans l’historique. Le demandeur n’a rien à refaire.`,
      ] },
      { heading: 'Les priorités et les délais que l’entreprise se fixe à elle-même', body: [
        `Un délai, ici, n’est pas une obligation venue de l’extérieur. C’est une règle que l’entreprise se donne : « une demande informatique est prise en charge dans la journée », « une demande d’achat reçoit une réponse dans la semaine ». Chaque équipe a le sien, parce que changer une ampoule et commander une machine ne prennent pas le même temps.`,
        `La priorité suit la même idée. Elle ne dépend pas de la personne qui insiste le plus, mais de deux questions simples : combien de personnes sont bloquées, et le travail peut-il continuer en attendant ? Une chambre froide en panne passe avant une chaise cassée, quel que soit le demandeur.`,
        `**Faites avancer les jours : les tickets vieillissent, et ceux qui dépassent le délai de leur équipe changent de couleur.**`,
      ], visual: 'retards', after: [
        `Dans cet exemple construit, neuf tickets sont ouverts le même matin dans quatre équipes, et chaque équipe s’est donné un délai différent. Au bout de deux jours, les tickets de l’informatique sont en retard, alors que ceux des achats, qui ont le même âge, ne le sont pas.`,
        `C’est ce que l’application change : le retard n’est plus une impression, c’est une couleur à l’écran. Et il se voit pendant qu’il est encore temps d’agir, pas à la fin du mois.`,
        `Deux réglages comptent. **Le délai s’arrête quand l’équipe attend quelque chose** qui ne dépend pas d’elle, une pièce, un fournisseur, une réponse du demandeur ; sinon chacun apprend à tricher avec les états. **Les jours non travaillés ne comptent pas** : un ticket ouvert la veille du week-end n’est pas en retard à la reprise.`,
        `Les délais de cet exemple sont inventés. Les vôtres se décident équipe par équipe, et se corrigent après quelques semaines d’usage.`,
      ] },
      { heading: 'Des états qui veulent dire quelque chose', body: [
        `Un état doit répondre à la question que se pose le demandeur : « et maintenant, on attend quoi ? ». Cinq suffisent le plus souvent.`,
      ], list: [
        `**Nouveau.** La demande est arrivée, personne ne l’a encore prise.`,
        `**Pris en charge.** Une personne nommée s’en occupe.`,
        `**En attente.** Le travail est arrêté, et l’état dit pourquoi : une pièce, un fournisseur extérieur, une approbation, une réponse du demandeur.`,
        `**Résolu.** L’équipe estime avoir fini ; le demandeur confirme, ou rouvre.`,
        `**Clos.** C’est terminé, avec une note de clôture.`,
      ], after: [
        `Deux pièges. Un état « en cours » qui dure des semaines ne dit rien : c’est pour cela que « en attente » porte toujours son motif. Et un ticket que l’équipe clôt seule, sans que le demandeur l’apprenne, reviendra sous la forme d’un deuxième ticket.`,
      ] },
      { heading: 'Du côté de l’employé : un téléphone, une photo, quelques gestes', body: [
        `Si signaler une panne est plus long que d’appeler un collègue, personne n’utilisera l’application. Tout le projet se joue sur cet écran.`,
      ], list: [
        `**Quelques gestes.** Choisir une catégorie, prendre une photo, dire où, envoyer. Pas de long formulaire.`,
        `**Le lieu sans le taper.** Le site, le bâtiment, la salle ou la machine se choisissent dans une liste, ou se lisent sur une étiquette à scanner collée sur l’équipement.`,
        `**« Déjà signalé ».** Si la même panne est ouverte au même endroit, l’application la propose : l’employé s’y joint d’un geste au lieu d’en créer une autre.`,
        `**Suivre sa demande.** L’employé voit l’état, le nom de la personne qui s’en occupe et ce qui est attendu. Il n’a plus à rappeler pour savoir.`,
        `**Confirmer.** Quand le ticket est résolu, il le confirme ou le rouvre, en un geste.`,
      ], after: [
        `Tous les employés n’ont pas un poste de travail. Un agent d’entretien, un ouvrier, un chauffeur signaleront depuis leur téléphone, ou depuis une tablette fixée à l’entrée de l’atelier. Voir [les applications mobiles chez Symloop](${L.mobile}).`,
      ] },
      { heading: 'Du côté du technicien : sa liste, la pièce, le fournisseur extérieur, la clôture', body: [
        `Le technicien ouvre l’application et voit sa liste : ce qui lui est affecté, classé par priorité et par délai, avec le lieu et la photo.`,
      ], list: [
        `**Prendre un ticket.** Un geste, et son nom apparaît sur la demande. Le demandeur en est informé.`,
        `**Demander une pièce.** Si la réparation attend une pièce, il le dit, et le ticket passe en attente avec ce motif. Si l’entreprise suit un stock de pièces, la sortie y est notée.`,
        `**Faire venir un fournisseur extérieur.** Certaines pannes ne se règlent pas en interne. Le ticket reste ouvert, avec le nom du prestataire et la date prévue, au lieu de disparaître de l’écran.`,
        `**Clore avec une note et une photo.** Ce qui a été fait, la cause quand elle est connue, et une photo du résultat. C’est cette note qui permet, plus tard, de voir qu’une panne revient.`,
      ], after: [
        `Une entreprise dont le métier est d’intervenir chez ses propres clients, avec des tournées, des ordres de travail et de la maintenance préventive, a besoin d’un outil plus complet : voir [les interventions terrain](${L.terrain}), qui couvre la fiche de l’équipement, la répartition des techniciens et le préventif.`,
      ] },
      { heading: 'Le tableau de bord de l’administration : on n’y lit que ce qui a été saisi', body: [
        `Le tableau de bord d’administration est l’écran du responsable et de la direction. Il répond à des questions simples : combien de tickets sont ouverts par équipe, lesquels sont en retard, combien de temps passe à chaque étape, quelles pannes reviennent, et comment les sites se comparent.`,
        `Mais un tableau de bord ne sait rien de plus que ce que les tickets contiennent. Chaque question demande qu’un champ ait été saisi, par l’employé ou par le technicien.`,
        `**Cochez ce qui est saisi sur chaque ticket : le dessin montre les questions auxquelles le tableau de bord peut répondre.**`,
      ], visual: 'questions', after: [
        `**La catégorie** dit quelle équipe est chargée. **Le site** dit où l’on attend le plus longtemps. **L’équipement** dit quelle machine tombe le plus souvent en panne. **La note de clôture**, avec une cause choisie dans une courte liste, dit pourquoi.`,
        `Les questions les plus utiles demandent deux champs à la fois. Savoir si la même panne touche plusieurs sites demande la catégorie et le site. Décider s’il faut réparer encore ou remplacer une machine demande l’équipement et la note de clôture.`,
        `La conséquence est pratique : il faut choisir les questions avant de dessiner les écrans. Chaque champ ajouté demande quelques secondes à celui qui saisit ; chaque champ oublié est une question à laquelle personne ne pourra répondre plus tard.`,
        `Enfin, le tableau de bord montre des équipes et des délais, pas un classement des personnes. Un outil qui sert à surveiller les individus est un outil que l’on apprend vite à contourner.`,
      ] },
      { heading: 'Des notifications qui ne noient personne', body: [
        `Une application de tickets qui envoie un message à chaque mouvement est vite mise en sourdine. La règle est simple : un message seulement quand la personne a quelque chose à faire ou à savoir.`,
      ], list: [
        `**Au demandeur :** sa demande est prise en charge, elle attend quelque chose de lui, elle est résolue.`,
        `**Au technicien :** un ticket lui est affecté, ou un ticket urgent vient d’arriver dans son équipe.`,
        `**Au responsable :** un ticket dépasse son délai, ou reste sans responsable.`,
        `**À la direction :** un résumé à rythme fixe, pas un message par ticket.`,
      ], after: [
        `Le canal compte autant que le message : une notification sur le téléphone pour ce qui presse, un e-mail pour ce qui peut attendre. Pour le choix du canal, et les raisons pour lesquelles une notification n’arrive pas, voir [les notifications d’une application](${L.notifs}).`,
      ] },
      { heading: 'Plusieurs sites, le français et l’arabe, et l’atelier sans réseau', body: [
        `Trois contraintes décident souvent du choix entre un outil existant et un logiciel sur mesure.`,
      ], list: [
        `**Plusieurs sites.** Chaque site a ses lieux, ses équipements et ses équipes. Le responsable d’un site voit le sien ; la direction les voit tous, et peut les comparer.`,
        `**Le français et l’arabe.** Chacun utilise l’application dans sa langue, avec une vraie mise en page de droite à gauche en arabe. Les catégories, les lieux et les états sont traduits ; le texte libre reste tel qu’il a été écrit. Voir [une application en arabe et en français](${L.arabe}).`,
        `**La connexion faible.** Dans un atelier, un sous-sol, une chambre froide ou un parking, le réseau manque. L’application doit permettre de créer et de clore un ticket sans connexion, puis d’envoyer le tout quand le réseau revient. Voir [une application hors ligne et sa synchronisation](${L.offline}).`,
      ] },
      { heading: 'Les liens avec ce qui existe déjà', body: [
        `Une application de tickets isolée oblige à ressaisir ce que l’entreprise sait déjà. Quatre liens évitent cela.`,
      ], list: [
        `**L’annuaire du personnel.** Les comptes, les services et les sites viennent de la liste que l’entreprise tient déjà. Un nouvel arrivant a son accès, une personne partie perd le sien.`,
        `**La liste des équipements.** Machines, climatiseurs, véhicules, postes : chaque ticket s’accroche à un équipement connu, et l’historique d’une machine se lit d’un coup.`,
        `**Le stock de pièces.** La pièce utilisée pour une réparation sort du stock dans le même geste.`,
        `**L’e-mail.** Pour ceux qui préfèrent écrire, un e-mail envoyé à une adresse devient un ticket, au lieu de rester dans une boîte.`,
      ], after: [
        `Chaque lien est un travail à part : il se décide, il s’écrit dans le cahier des charges, et il se teste. Un lien que personne n’a demandé n’existera pas le jour de la livraison.`,
      ] },
      { heading: 'Les droits : qui voit quels tickets', body: [
        `Tout le monde ne doit pas tout voir. Une demande adressée aux ressources humaines ne se lit pas comme une demande de dépannage d’imprimante.`,
      ], list: [
        `**L’employé** voit ses demandes, et les pannes déjà signalées autour de lui.`,
        `**Le technicien** voit les tickets de son équipe et de son site.`,
        `**Le responsable** voit son service, ou son site, avec les délais.`,
        `**La direction** voit l’ensemble, en chiffres, et le détail quand elle le demande.`,
        `**Les demandes sensibles** ne sont visibles que de l’équipe qui les traite.`,
      ], after: [
        `Ces règles s’écrivent avant le premier écran, avec un journal qui garde la trace de qui a modifié quoi. Pour la méthode, voir [les rôles, les droits et le journal d’audit](${L.roles}).`,
      ] },
      { heading: 'Outil de ticketing existant ou logiciel sur mesure : quand chacun convient', body: [
        `Il existe de bons outils de ticketing, y compris à code source ouvert. Pour beaucoup d’entreprises, c’est le bon choix, et une société de logiciel doit le dire. Voici le tableau, ligne par ligne.`,
      ], list: [
        `**Votre besoin est un helpdesk informatique classique.** Un outil existant convient. Des catégories, des délais, une boîte e-mail reliée : tout cela existe déjà.`,
        `**Vous voulez commencer vite, avec une seule équipe.** Un outil existant convient. Il sert aussi à apprendre ce dont vous avez vraiment besoin.`,
        `**Vos tickets doivent être reliés à vos équipements, à vos sites ou à votre stock de pièces.** Le sur-mesure vaut la peine, ou au moins un travail d’intégration sérieux : c’est là que les outils généraux demandent le plus d’adaptation.`,
        `**Vos demandes suivent vos propres règles d’approbation.** Une demande d’achat validée par le chef de service, puis par la direction selon le cas : le sur-mesure suit votre circuit, au lieu de vous faire suivre celui de l’outil.`,
        `**Les données doivent rester sur vos serveurs.** Un outil à code source ouvert installé chez vous, ou un logiciel sur mesure hébergé chez vous. Un service hébergé à l’étranger ne convient pas.`,
        `**L’application doit marcher en arabe, de droite à gauche, et sans connexion.** Vérifiez-le sur l’outil existant, téléphone en main, avant de décider. Si ce n’est pas le cas, le sur-mesure vaut la peine.`,
        `**Vos employés de terrain n’ont ni poste ni adresse e-mail.** Regardez comment l’outil existant ouvre un compte à une personne sans adresse e-mail. Une application mobile sur mesure s’adapte à votre façon d’identifier les personnes.`,
        `**Vous voulez un seul outil pour l’informatique, la maintenance, les moyens généraux et les achats.** Les deux sont possibles. Demandez une démonstration avec vos propres catégories, pas avec celles de la brochure.`,
      ], after: [
        `La règle qui résume le tableau : un outil existant convient quand vous acceptez de travailler comme l’outil ; le sur-mesure vaut la peine quand l’outil doit travailler comme vous, et que cette différence compte chaque jour.`,
        `Un chemin fréquent consiste à commencer avec un outil existant dans un service, à noter ce qui manque, puis à décider. Pour la méthode complète, voir [sur mesure ou logiciel existant : comment choisir](${L.existant}).`,
      ] },
      { heading: 'L’IA dans un outil de ticketing : trois usages modestes', body: [
        `L’IA ne remplace ni le technicien ni le responsable. Dans une application de tickets, elle aide sur trois gestes répétitifs, et une personne garde la main.`,
      ], list: [
        `**Proposer la catégorie.** L’employé écrit « la clim de la salle 2 ne marche plus » ; l’application propose « maintenance, climatisation ». Il confirme ou corrige.`,
        `**Regrouper les doublons.** Plusieurs signalements du même problème au même endroit : l’application propose de les réunir en un seul ticket. Le technicien décide.`,
        `**Préparer une réponse.** Pour une question déjà posée de nombreuses fois, l’application prépare une réponse à partir des tickets clos et des procédures de l’entreprise. Une personne la relit avant l’envoi.`,
      ], after: [
        `Dans les trois cas, l’IA propose et une personne valide. Elle ne clôt pas un ticket, ne change pas une priorité et ne répond pas seule.`,
        `Les tickets contiennent des informations internes : des lieux, des pannes, parfois des demandes sensibles. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe. Voir [l’IA chez Symloop](${L.ai}).`,
      ] },
      { heading: 'Commencer par un service pilote', body: [
        `Ouvrir l’application à toute l’entreprise le même jour est le meilleur moyen de la voir abandonnée. Commencez par un service : celui qui reçoit le plus de demandes, et dont le responsable veut l’outil.`,
      ], ordered: [
        `**Choisir le pilote.** Souvent la maintenance ou l’informatique, sur un seul site.`,
        `**Écrire peu.** Quelques catégories, un délai par catégorie, cinq états.`,
        `**Fermer les autres portes.** Pendant le pilote, une demande faite par téléphone est saisie dans l’application par celui qui la reçoit. Sinon deux systèmes vivent côte à côte, et l’ancien gagne.`,
        `**Regarder chaque semaine.** Les catégories jamais utilisées, les tickets mal aiguillés, les délais trop courts ou trop longs.`,
        `**Élargir.** Un deuxième service, puis un deuxième site, avec ce que le pilote a appris.`,
      ] },
      { heading: 'Ce qu’il faut écrire dans le cahier des charges, et comment comparer deux sociétés', body: [
        `Une phrase comme « nous voulons une application de tickets » donne deux devis que l’on ne peut pas comparer. Écrivez ces points, même en une page.`,
      ], list: [
        `**Qui demande, qui traite.** Le nombre de sites, les services concernés, qui a un poste, qui n’a qu’un téléphone.`,
        `**Les catégories et l’aiguillage.** La liste de départ, et l’équipe qui reçoit chacune, par site.`,
        `**Les délais et les priorités.** Ceux que vous vous fixez, et ce qui arrête le délai.`,
        `**Les états.** Leur liste, et qui peut faire passer de l’un à l’autre.`,
        `**Les écrans.** L’application mobile de l’employé, l’application du technicien, le tableau de bord d’administration.`,
        `**Les questions du tableau de bord.** Celles auxquelles vous voulez pouvoir répondre.`,
        `**Les liens.** Annuaire du personnel, liste des équipements, stock de pièces, e-mail.`,
        `**Les droits.** Qui voit quoi, et ce qui est sensible.`,
        `**Les langues et la connexion.** Français, arabe, usage sans réseau.`,
        `**Où vivent les données.** Sur vos serveurs, ou chez un hébergeur que vous choisissez.`,
        `**À quel nom sont le code et les comptes.** Le dépôt du code, l’hébergement, les comptes des stores.`,
      ], after: [
        `Envoyez ensuite le même document à deux sociétés, et lisez les deux réponses ligne par ligne. Demandez à chacune de vous montrer en direct un projet proche du vôtre, et de dire ce qui n’est pas compris dans sa réponse.`,
        `Pour écrire ce document, voir [le cahier des charges d’une application ou d’une plateforme : quoi écrire, et comment comparer trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les erreurs qui font échouer un projet de ticketing', body: [
        `Aucune de ces erreurs n’est technique. Toutes se voient avant d’écrire la première ligne de code.`,
      ], list: [
        `**Trop de catégories.** L’employé ne sait pas laquelle choisir, il prend la première, et l’aiguillage ne sert plus à rien.`,
        `**Un formulaire trop long.** Chaque champ obligatoire ajouté fait perdre des signalements.`,
        `**Deux systèmes en parallèle.** Tant que l’appel au technicien marche mieux que l’application, l’application reste vide.`,
        `**Des délais copiés d’ailleurs.** Un délai que l’équipe ne peut pas tenir est dépassé tous les jours, et plus personne ne regarde la couleur.`,
        `**Des états sans motif.** « En cours » ne dit pas ce que l’on attend.`,
        `**Pas de retour au demandeur.** S’il n’apprend rien, il rappelle, et le ticket n’a rien remplacé.`,
        `**Un tableau de bord qui note les personnes.** Les tickets difficiles ne trouvent plus preneur.`,
        `**Tout ouvrir le même jour.** Sans pilote, les premières erreurs touchent toute l’entreprise.`,
        `**Oublier l’arabe et le réseau.** L’application marche au siège, et pas là où les pannes ont lieu.`,
      ] },
      { heading: 'Une fiche remplie : exemple construit pour une entreprise fictive', body: [
        `Voici ce que donne la première page d’un cahier des charges, remplie pour une entreprise qui n’existe pas. **Tout y est inventé, y compris les chiffres** : c’est la forme qui compte.`,
      ], list: [
        `**L’entreprise (fictive).** Un groupe de services : un siège, une usine et un dépôt, dans trois villes.`,
        `**Le service pilote.** La maintenance de l’usine.`,
        `**Ceux qui demandent.** Environ deux cents employés, dont la moitié n’a qu’un téléphone.`,
        `**Les catégories de départ.** Six : électricité, climatisation et froid, machines de production, bâtiment, véhicules, « je ne sais pas ».`,
        `**Les délais que l’entreprise se fixe.** Prise en charge dans la journée pour une machine à l’arrêt ; dans les trois jours ouvrés pour le reste.`,
        `**Les états.** Nouveau, pris en charge, en attente (pièce, fournisseur, demandeur), résolu, clos.`,
        `**Les écrans.** L’application mobile de l’employé, l’application du technicien, le tableau de bord du responsable de maintenance et de la direction.`,
        `**Les champs saisis.** Catégorie, site, équipement, photo ; à la clôture, une note et une cause choisie dans une liste.`,
        `**Les liens.** La liste des équipements de l’usine, tenue aujourd’hui dans un tableur ; le stock de pièces dans un second temps.`,
        `**Les langues et le réseau.** Français et arabe ; l’atelier et le sous-sol sans connexion.`,
        `**Les données.** Sur un serveur de l’entreprise.`,
        `**Ce qui n’est pas compris.** Les réclamations des clients et la maintenance préventive, laissées pour plus tard.`,
      ], after: [
        `La dernière ligne compte autant que les autres : dire ce qui n’est pas compris évite que deux sociétés répondent à deux projets différents.`,
      ] },
      { heading: 'Les entreprises à consulter en Algérie pour développer une application de gestion de tickets', body: [
        `Quelle entreprise en Algérie peut développer votre application de gestion de tickets ? Une société de développement logiciel qui sait construire trois choses ensemble : une application mobile, un espace d’administration, et les liens avec vos systèmes. Nous ne classons personne ici. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises de développement d’application en Algérie](${L.topapp}) : pour l’application mobile et son espace d’administration.`,
        `[Les entreprises informatiques en Algérie](${L.topit}) : des sociétés établies dans le pays, retenues sur des critères publiés.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.surmesure}) : pour un logiciel métier relié à vos systèmes.`,
      ], after: [
        `La bonne façon de choisir n’est pas de lire un classement : c’est d’envoyer le même cahier des charges à deux sociétés, et de comparer les deux réponses ligne par ligne.`,
        `Si votre besoin est un helpdesk classique, consultez aussi un intégrateur d’outils existants : c’est peut-être lui qu’il vous faut.`,
      ] },
      { heading: 'Symloop : une société à consulter, et ce que vous recevez', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Elle construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Une application de tickets interne demande trois pièces : une application mobile, un espace d’administration et, si vous le voulez, de l’IA. Chez Symloop, la même équipe construit les trois. Vous n’avez pas à faire travailler ensemble plusieurs prestataires.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Un modèle de langage privé pour les données sensibles.** Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA. Pour un helpdesk informatique classique, sans lien avec vos systèmes, un outil existant sera mieux placé, et cette page vous l’a dit plus haut.`,
        `Pour le détail : [logiciels sur mesure](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : vos sites, les services concernés, et ce qui existe déjà. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Quelle entreprise en Algérie peut développer notre application de gestion de tickets ?', a: `Une société de développement logiciel qui construit à la fois des applications mobiles, des espaces d’administration et les liens avec vos systèmes. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA ; la même équipe construit l’application mobile, l’espace d’administration et l’IA. Symloop publie aussi sur symloop.com des listes sourcées d’entreprises informatiques et d’entreprises de développement d’application en Algérie, qui ne classent personne. Le bon réflexe : envoyer le même cahier des charges à deux sociétés, et comparer les réponses ligne par ligne.` },
        { q: 'Qu’est-ce qu’un logiciel de gestion de tickets interne ?', a: `C’est un outil qui donne à chaque demande d’un employé (une panne, un accès, une fourniture, une demande d’achat) un numéro, une catégorie, un responsable, un état et un historique. La demande arrive à la bonne équipe, le demandeur suit son avancement, et la direction voit ce qui est ouvert et ce qui est en retard. On l’appelle aussi outil de ticketing ou logiciel helpdesk.` },
        { q: 'Faut-il prendre un outil de ticketing existant ou faire développer un logiciel sur mesure ?', a: `Un outil existant convient quand le besoin est un helpdesk classique : des catégories, des délais, une boîte e-mail reliée. Le sur-mesure vaut la peine quand les tickets doivent être reliés à vos équipements, à vos sites, à votre stock de pièces ou à vos règles d’approbation, quand les données doivent rester sur vos serveurs, ou quand l’application doit marcher en arabe et sans connexion. Beaucoup d’entreprises commencent avec un outil existant dans un service, puis décident.` },
        { q: 'Que contient une application de ticketing interne avec application mobile et tableau de bord ?', a: `Trois écrans. L’application mobile de l’employé : signaler en quelques gestes, avec une photo et le lieu, puis suivre sa demande. L’application du technicien : sa liste, la prise en charge, la pièce ou le fournisseur extérieur, la clôture avec une note et une photo. Le tableau de bord d’administration : tickets ouverts par équipe, tickets en retard, temps par étape, pannes qui reviennent, comparaison des sites. S’y ajoutent les catégories, les délais, les droits et les notifications.` },
        { q: 'Un logiciel helpdesk peut-il servir aussi à la maintenance, aux moyens généraux et aux achats ?', a: `Oui, si chaque service a ses catégories, ses délais et ses droits. La maintenance a besoin du lien avec la liste des équipements et les pièces ; les achats ont besoin d’un circuit d’approbation ; les demandes aux ressources humaines ne doivent être visibles que de l’équipe qui les traite. Vérifiez ces trois points en démonstration, avec vos propres catégories.` },
        { q: 'L’application de tickets peut-elle fonctionner sans connexion et en arabe ?', a: `Oui, si c’est demandé dès le départ. Sans connexion : le ticket est créé ou clos sur le téléphone, puis envoyé quand le réseau revient, ce qui compte dans un atelier ou un sous-sol. En arabe : une vraie mise en page de droite à gauche, avec les catégories, les lieux et les états traduits. Sur un outil existant, vérifiez les deux, téléphone en main, avant de décider.` },
        { q: 'Nos tickets peuvent-ils rester sur nos propres serveurs ?', a: `Oui. Un logiciel sur mesure s’installe sur vos serveurs ou chez l’hébergeur que vous choisissez, et un outil à code source ouvert peut aussi s’installer chez vous. Écrivez-le dans le cahier des charges, avec le nom auquel sont ouverts le code et les comptes. Chez Symloop, le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise.` },
        { q: 'À quoi sert l’IA dans un outil de ticketing ?', a: `À trois gestes répétitifs : proposer la catégorie d’une demande, regrouper les signalements du même problème, et préparer une réponse qu’une personne relit avant l’envoi. L’IA propose, une personne valide ; elle ne clôt pas un ticket et ne répond pas seule. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.` },
        { q: 'Par où commencer un projet de ticketing interne ?', a: `Par un service pilote, souvent la maintenance ou l’informatique, sur un seul site. Écrivez quelques catégories, un délai par catégorie et cinq états, faites saisir dans l’application les demandes reçues par téléphone, et regardez chaque semaine ce qui est mal aiguillé. Élargissez ensuite à un deuxième service.` },
        { q: 'Combien coûte un logiciel de gestion de tickets, et en combien de temps est-il livré ?', a: `Cette page ne donne ni prix ni délai de livraison, parce qu’ils dépendent du nombre de sites, des écrans, des liens avec vos systèmes et de l’usage sans connexion. Ils s’écrivent avant de signer, à côté du périmètre. Pour une réponse sur votre projet, envoyez votre cahier des charges à deux sociétés, et comparez.` },
        { q: 'Quelle différence entre des tickets internes et un logiciel de réclamations clients ?', a: `Les tickets internes viennent des employés et vont vers les services de l’entreprise : informatique, maintenance, moyens généraux, ressources humaines, achats. Les réclamations viennent des clients et touchent aux commandes et aux retours. Les deux reposent sur l’idée d’un ticket unique, mais les catégories, les droits et les écrans ne sont pas les mêmes. Symloop a publié une page à part sur les réclamations et le service après-vente.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Un ticket, c’est une demande qui ne peut pas se perdre.' },
      { after: 8, text: 'Un tableau de bord ne lit que ce qui a été saisi.' },
    ],
    cta: { eyebrow: 'Vos demandes internes, sur un seul écran', title: 'Parlons de votre application de tickets', body: 'Envoyez trois lignes, ou votre cahier des charges : vos sites, les services concernés, et ce qui existe déjà. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.existant, kind: 'Avant de consulter', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.cahier, kind: 'Cahier des charges', name: 'Quoi écrire, et comment comparer trois devis' },
      { href: L.sav, kind: 'Tickets des clients', name: 'Réclamations et service après-vente' },
      { href: L.terrain, kind: 'Maintenance', name: 'Les interventions terrain' },
      { href: L.roles, kind: 'Droits', name: 'Rôles, droits et journal d’audit' },
      { href: L.notifs, kind: 'Notifications', name: 'Quel canal pour quel message' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure' },
      { href: L.mobile, kind: 'Services', name: 'Applications mobiles' },
      { href: L.ai, kind: 'Services', name: 'L’IA chez Symloop' },
      { href: L.topapp, kind: 'Liste', name: 'Entreprises de développement d’application en Algérie' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre projet' },
    ] },
  },

  en: {
    kind: 'Internal tickets · Mobile app and dashboard · Algeria · 2027', title: 'Ticket management application in Algeria (2027): an internal ticketing platform, with a mobile app and an admin dashboard',
    dek: 'A ticket management application for a company in Algeria: what an internal ticketing platform is, when an existing tool is enough and when custom software is worth it, what gets built (a mobile app for employees and technicians, an admin dashboard for management), and which companies to consult to build it.',
    publishedAt: 'December 2026', readTime: '17 min read', author: 'Symloop', about: ['Ticket management software', 'Ticket management application', 'Internal ticketing platform', 'Helpdesk software', 'Incident tickets', 'Internal request management', 'Mobile app and admin dashboard', 'Company that builds a ticketing application in Algeria'],
    intro: [
      `**Ticket management application: it is the tool that gives every internal request one owner, one status and one history, from the report made on a phone to the closing note.** An employee reports a fault or asks for something, the right team receives it, and management sees what is open and what is late.`,
      `This page is for a company in Algeria, a group with several sites, a hotel, a factory, a clinic, a branch network, a services firm, that wants a ticket management application for its internal requests: IT, maintenance, facilities, human resources, purchasing. It says when an existing ticketing tool is enough, when custom software is worth it, what gets built, and who to turn to. **It gives no price and promises no result; the figures in the examples are constructed examples.**`,
    ],
    sections: [
      { heading: 'The short answer: what a ticket management application does, and who can build it', body: [
        `An internal ticket management application, also called a ticketing tool or helpdesk software, replaces scattered calls, messages and e-mails with one list of requests. In it, each request has a number, a category, an owner, a status and a history.`,
      ], list: [
        `**What it contains.** A mobile app for employees and technicians, an admin dashboard for managers, categories that send each request to the right team, targets the company sets for itself, and notifications.`,
        `**Existing tool or custom software.** If what you need is a standard IT helpdesk, an existing ticketing tool fits, and it is the right choice. Custom software is worth it when tickets have to be linked to your equipment, your sites, your stock of parts or your approval rules, when the data has to stay on your servers, or when the app has to work in Arabic and without a connection.`,
        `**Who can build it in Algeria.** A software development company that builds both mobile apps and admin spaces. Symloop, a software company in Algiers and Sétif, is one of them; this page also points to sourced lists of other companies to consult, and advises sending the same specification to two companies.`,
      ], after: [
        `Whether you searched for “ticket management application”, “internal ticketing platform”, “helpdesk software”, “incident tickets” or “internal request management”, the rest of the page goes through each point.`,
      ] },
      { heading: 'The starting point: one fault, four routes, and nobody who knows', body: [
        `One Monday morning, the air conditioning in a meeting room stops working. One person calls the technician. Another e-mails the team lead. A third writes it in the floor’s group chat, then mentions it at the front desk on the way past.`,
        `On Tuesday, the air conditioning is still down. The technician remembered the call, but something else came up. The team lead has not opened the e-mail. In the group chat, the message has slipped under the others. Everyone thinks someone is on it. Management learns about the fault by accident, a week later, on walking into the room.`,
        `It is nobody’s fault. What is missing is one place where the request exists once, with a name next to it.`,
        `**Choose how the request arrives: the drawing shows how many times the same fault is recorded, and who knows where it stands.**`,
      ], visual: 'canaux', after: [
        `**Phone, corridor, e-mail, group chat.** The same fault is recorded four times, in four places. No owner is written down. Only one person knows where the request stands, and only that person can say.`,
        `**One shared mailbox.** That is already better: everything lands in the same place. But the fault is there three times, in three e-mails nothing links, and nobody can see who took it.`,
        `**A ticketing application.** The fault is one ticket. The two other reports are attached to it instead of creating two new ones. An owner is written down, and everyone sees the same status.`,
        `These figures come from an example constructed for the drawing; they describe no real company.`,
      ] },
      { heading: 'A ticket: one request, one owner, one status, one history', body: [
        `The word “ticket” sounds like an IT tool. It means something simple: a request that cannot get lost.`,
      ], list: [
        `**One request.** A problem or a need, written once: what is happening, where, and since when. A photo is often worth more than three lines.`,
        `**One owner.** A named person, not “maintenance”. As long as there is no name, nobody has taken the ticket, and the application shows it.`,
        `**One status.** Where the request stands, in a word everyone understands the same way.`,
        `**One history.** Who did what, and when: taken, part ordered, supplier called, closed. Nobody has to rebuild the story from memory.`,
      ], after: [
        `This page is about internal requests: those employees send to the company’s own departments. Tickets that come from customers follow other rules; see [complaints and after-sales service](${L.sav}), which covers one ticket per customer, priority, escalation, returns, credit notes and the customer space.`,
      ] },
      { heading: 'Categories: who receives which request', body: [
        `The first decision in a ticketing project is not technical. It is a list: what kinds of requests exist in your company, and which team receives each.`,
      ], list: [
        `**IT.** A computer that will not start, an access to open, a printer, software to install.`,
        `**Maintenance.** A machine, the air conditioning, electricity, plumbing, a lift.`,
        `**Facilities.** A room, a vehicle, cleaning, a badge, furniture, supplies.`,
        `**Human resources.** A certificate to request, the equipment for a new starter, workwear.`,
        `**Purchasing.** A purchase request, which goes through an approval circuit before it becomes an order.`,
      ], after: [
        `Three rules avoid the most common mistakes. **Few categories at the start**: a handful chosen well is better than a long list nobody reads. **An “I don’t know” category**, received by one person who sorts, so that an employee never has to guess the organisation chart. **Routing by site**: the same “maintenance” category does not reach the same team at the plant and at head office.`,
        `When a request lands with the wrong team, that team transfers it in one tap, and the transfer stays in the history. The requester has nothing to redo.`,
      ] },
      { heading: 'Priorities and the targets the company sets for itself', body: [
        `A target, here, is not an obligation that comes from outside. It is a rule the company gives itself: “an IT request is taken the same day”, “a purchase request gets an answer within the week”. Each team has its own, because changing a light bulb and ordering a machine do not take the same time.`,
        `Priority follows the same idea. It does not depend on who insists most, but on two simple questions: how many people are blocked, and can the work go on in the meantime? A cold room that is down comes before a broken chair, whoever is asking.`,
        `**Move the days forward: the tickets age, and those that go past their team’s target change colour.**`,
      ], visual: 'retards', after: [
        `In this constructed example, nine tickets are opened the same morning across four teams, and each team has given itself a different target. After two days, the IT tickets are late, while the purchasing tickets, which are the same age, are not.`,
        `That is what the application changes: lateness is no longer an impression, it is a colour on the screen. And it shows while there is still time to act, not at the end of the month.`,
        `Two settings matter. **The clock stops when the team is waiting for something** that does not depend on it, a part, a supplier, an answer from the requester; otherwise people learn to cheat with statuses. **Non-working days do not count**: a ticket opened just before the weekend is not late when work resumes.`,
        `The targets in this example are invented. Yours are decided team by team, and corrected after a few weeks of use.`,
      ] },
      { heading: 'Statuses that mean something', body: [
        `A status has to answer the question the requester is asking: “and now, what are we waiting for?”. Five are usually enough.`,
      ], list: [
        `**New.** The request has arrived, and nobody has taken it yet.`,
        `**In progress.** A named person is on it.`,
        `**Waiting.** Work has stopped, and the status says why: a part, an outside supplier, an approval, an answer from the requester.`,
        `**Resolved.** The team considers it done; the requester confirms, or reopens.`,
        `**Closed.** It is finished, with a closing note.`,
      ], after: [
        `Two traps. An “in progress” that lasts for weeks says nothing: that is why “waiting” always carries its reason. And a ticket the team closes alone, without the requester hearing about it, will come back as a second ticket.`,
      ] },
      { heading: 'The employee’s side: a phone, a photo, a few taps', body: [
        `If reporting a fault takes longer than calling a colleague, nobody will use the application. The whole project is decided on this screen.`,
      ], list: [
        `**A few taps.** Pick a category, take a photo, say where, send. No long form.`,
        `**The place, without typing it.** The site, the building, the room or the machine is picked from a list, or read from a label to scan that is stuck on the equipment.`,
        `**“Already reported”.** If the same fault is open in the same place, the application offers it: the employee joins it in one tap instead of creating another.`,
        `**Following the request.** The employee sees the status, the name of the person handling it and what is expected. There is no need to call back to find out.`,
        `**Confirming.** When the ticket is resolved, the employee confirms it or reopens it, in one tap.`,
      ], after: [
        `Not every employee has a desk. A cleaner, a production worker or a driver will report from their own phone, or from a tablet fixed at the workshop entrance. See [mobile apps at Symloop](${L.mobile}).`,
      ] },
      { heading: 'The technician’s side: their list, the part, the outside supplier, the closing note', body: [
        `The technician opens the application and sees their list: what is assigned to them, ordered by priority and by target, with the place and the photo.`,
      ], list: [
        `**Taking a ticket.** One tap, and their name appears on the request. The requester is told.`,
        `**Asking for a part.** If the repair is waiting for a part, the technician says so, and the ticket moves to waiting with that reason. If the company tracks a stock of parts, the part is recorded as taken out.`,
        `**Calling in an outside supplier.** Some faults cannot be fixed in-house. The ticket stays open, with the supplier’s name and the planned date, instead of vanishing from the screen.`,
        `**Closing with a note and a photo.** What was done, the cause when it is known, and a photo of the result. That note is what later shows that a fault keeps coming back.`,
      ], after: [
        `A company whose business is to work on its own customers’ sites, with rounds, work orders and preventive maintenance, needs a fuller tool: see [field interventions](${L.terrain}), which covers the equipment record, dispatching technicians and preventive work.`,
      ] },
      { heading: 'The admin dashboard: it only reads what was recorded', body: [
        `The admin dashboard is the screen of the team lead and of management. It answers simple questions: how many tickets are open per team, which ones are late, how long each step takes, which faults keep coming back, and how the sites compare.`,
        `But a dashboard knows nothing more than what the tickets contain. Each question needs a field to have been recorded, by the employee or by the technician.`,
        `**Tick what is recorded on every ticket: the drawing shows the questions the dashboard can answer.**`,
      ], visual: 'questions', after: [
        `**The category** says which team is loaded. **The site** says where people wait longest. **The equipment** says which machine fails most often. **The closing note**, with a cause picked from a short list, says why.`,
        `The most useful questions need two fields at once. Knowing whether the same fault hits several sites needs the category and the site. Deciding whether to repair a machine again or replace it needs the equipment and the closing note.`,
        `The consequence is practical: choose the questions before drawing the screens. Every field you add takes a few seconds from the person filling it in; every field you forget is a question nobody will be able to answer later.`,
        `Finally, the dashboard shows teams and targets, not a ranking of people. A tool used to watch individuals is a tool people quickly learn to work around.`,
      ] },
      { heading: 'Notifications that do not drown people', body: [
        `A ticketing application that sends a message at every movement gets muted quickly. The rule is simple: a message only when the person has something to do or to know.`,
      ], list: [
        `**To the requester:** the request has been taken, it is waiting for something from them, it is resolved.`,
        `**To the technician:** a ticket has been assigned to them, or an urgent ticket has just reached their team.`,
        `**To the team lead:** a ticket has gone past its target, or still has no owner.`,
        `**To management:** a summary at a fixed rhythm, not one message per ticket.`,
      ], after: [
        `The channel matters as much as the message: a notification on the phone for what is pressing, an e-mail for what can wait. For choosing the channel, and for the reasons a notification does not arrive, see [notifications in an application](${L.notifs}).`,
      ] },
      { heading: 'Several sites, French and Arabic, and the workshop with no signal', body: [
        `Three constraints often decide the choice between an existing tool and custom software.`,
      ], list: [
        `**Several sites.** Each site has its places, its equipment and its teams. A site manager sees their own; management sees all of them, and can compare.`,
        `**French and Arabic.** Each person uses the application in their own language, with a real right-to-left layout in Arabic. Categories, places and statuses are translated; free text stays as it was written. See [an application in Arabic and in French](${L.arabe}).`,
        `**A weak connection.** In a workshop, a basement, a cold room or a car park, there is no signal. The application has to let people create and close a ticket without a connection, then send everything when the signal comes back. See [an offline application and its synchronisation](${L.offline}).`,
      ] },
      { heading: 'Links with what already exists', body: [
        `A ticketing application that stands alone makes people retype what the company already knows. Four links avoid that.`,
      ], list: [
        `**The staff directory.** Accounts, departments and sites come from the list the company already keeps. A new starter gets access, a person who has left loses it.`,
        `**The equipment list.** Machines, air-conditioning units, vehicles, computers: each ticket hangs on a known piece of equipment, and the history of a machine can be read at a glance.`,
        `**The stock of parts.** The part used for a repair leaves the stock in the same action.`,
        `**E-mail.** For those who prefer to write, an e-mail sent to one address becomes a ticket, instead of staying in a mailbox.`,
      ], after: [
        `Each link is a piece of work in its own right: it is decided, written into the specification, and tested. A link nobody asked for will not exist on delivery day.`,
      ] },
      { heading: 'Rights: who sees which tickets', body: [
        `Not everyone should see everything. A request sent to human resources is not read the way a printer fault is.`,
      ], list: [
        `**The employee** sees their own requests, and the faults already reported around them.`,
        `**The technician** sees the tickets of their team and their site.`,
        `**The team lead** sees their department, or their site, with the targets.`,
        `**Management** sees the whole picture, in figures, and the detail when it asks for it.`,
        `**Sensitive requests** are visible only to the team that handles them.`,
      ], after: [
        `These rules are written before the first screen, together with a log that keeps track of who changed what. For the method, see [roles, rights and the audit log](${L.roles}).`,
      ] },
      { heading: 'An existing ticketing tool or custom software: when each one fits', body: [
        `There are good ticketing tools, open-source ones included. For many companies that is the right choice, and a software company should say so. Here is the table, line by line.`,
      ], list: [
        `**What you need is a standard IT helpdesk.** An existing tool fits. Categories, targets, a linked mailbox: all of that already exists.`,
        `**You want to start quickly, with one team.** An existing tool fits. It is also a way to learn what you really need.`,
        `**Your tickets have to be linked to your equipment, your sites or your stock of parts.** Custom software is worth it, or at least serious integration work: this is where general tools need the most adapting.`,
        `**Your requests follow your own approval rules.** A purchase request approved by the team lead, then by management depending on the case: custom software follows your circuit, instead of making you follow the tool’s.`,
        `**The data has to stay on your servers.** An open-source tool installed on your premises, or custom software hosted on your premises. A service hosted abroad does not fit.`,
        `**The app has to work in Arabic, right to left, and without a connection.** Check it on the existing tool, phone in hand, before deciding. If it does not, custom software is worth it.`,
        `**Your field staff have neither a desk nor an e-mail address.** Look at how the existing tool opens an account for a person with no e-mail address. A custom mobile app adapts to the way you identify people.`,
        `**You want one tool for IT, maintenance, facilities and purchasing.** Both are possible. Ask for a demonstration with your own categories, not with those in the brochure.`,
      ], after: [
        `The rule that sums up the table: an existing tool fits when you accept working the way the tool works; custom software is worth it when the tool has to work the way you do, and that difference matters every day.`,
        `A common path is to start with an existing tool in one department, note what is missing, then decide. For the full method, see [custom or existing software: how to choose](${L.existant}).`,
      ] },
      { heading: 'AI in a ticketing tool: three modest uses', body: [
        `AI replaces neither the technician nor the team lead. In a ticketing application, it helps with three repetitive actions, and a person stays in charge.`,
      ], list: [
        `**Suggesting the category.** The employee writes “the AC in room 2 is not working”; the application suggests “maintenance, air conditioning”. The employee confirms or corrects.`,
        `**Grouping duplicates.** Several reports of the same problem in the same place: the application offers to merge them into one ticket. The technician decides.`,
        `**Drafting an answer.** For a question that has been asked many times, the application drafts an answer from closed tickets and the company’s procedures. A person reads it before it is sent.`,
      ], after: [
        `In all three cases, the AI suggests and a person approves. It does not close a ticket, does not change a priority and does not answer on its own.`,
        `Tickets hold internal information: places, faults, sometimes sensitive requests. For sensitive data, Symloop deploys a private language model, on your servers or in Europe. See [AI at Symloop](${L.ai}).`,
      ] },
      { heading: 'Start with one department as a pilot', body: [
        `Opening the application to the whole company on the same day is the surest way to see it abandoned. Start with one department: the one that receives the most requests, and whose lead wants the tool.`,
      ], ordered: [
        `**Choose the pilot.** Often maintenance or IT, on one site.`,
        `**Write little.** A few categories, one target per category, five statuses.`,
        `**Close the other doors.** During the pilot, a request made by phone is entered in the application by whoever receives it. Otherwise two systems live side by side, and the old one wins.`,
        `**Look every week.** Categories never used, tickets routed to the wrong team, targets that are too short or too long.`,
        `**Widen.** A second department, then a second site, with what the pilot has taught you.`,
      ] },
      { heading: 'What to write in the specification, and how to compare two companies', body: [
        `A sentence such as “we want a ticketing application” produces two quotes that cannot be compared. Write these points down, even on one page.`,
      ], list: [
        `**Who asks, who handles.** The number of sites, the departments involved, who has a desk, who only has a phone.`,
        `**Categories and routing.** The starting list, and the team that receives each one, per site.`,
        `**Targets and priorities.** The ones you set for yourself, and what stops the clock.`,
        `**Statuses.** The list, and who can move a ticket from one to the next.`,
        `**Screens.** The employee’s mobile app, the technician’s app, the admin dashboard.`,
        `**The dashboard’s questions.** The ones you want to be able to answer.`,
        `**Links.** Staff directory, equipment list, stock of parts, e-mail.`,
        `**Rights.** Who sees what, and what is sensitive.`,
        `**Languages and connection.** French, Arabic, use without a signal.`,
        `**Where the data lives.** On your servers, or with a host you choose.`,
        `**In whose name the code and the accounts are.** The code repository, the hosting, the store accounts.`,
      ], after: [
        `Then send the same document to two companies, and read the two answers line by line. Ask each one to show you, live, a project close to yours, and to say what is not included in its answer.`,
        `To write that document, see [the specification for an app or a platform: what to write, and how to compare three quotes](${L.cahier}).`,
      ] },
      { heading: 'The mistakes that sink a ticketing project', body: [
        `None of these mistakes is technical. All of them can be seen before the first line of code is written.`,
      ], list: [
        `**Too many categories.** The employee does not know which to choose, picks the first one, and routing stops being useful.`,
        `**A form that is too long.** Every mandatory field you add loses you reports.`,
        `**Two systems in parallel.** As long as calling the technician works better than the application, the application stays empty.`,
        `**Targets copied from elsewhere.** A target the team cannot meet is missed every day, and nobody looks at the colour any more.`,
        `**Statuses with no reason.** “In progress” does not say what is being waited for.`,
        `**No feedback to the requester.** If they hear nothing, they call back, and the ticket has replaced nothing.`,
        `**A dashboard that rates people.** Difficult tickets stop finding a taker.`,
        `**Opening everything on the same day.** Without a pilot, the first mistakes reach the whole company.`,
        `**Forgetting Arabic and the signal.** The application works at head office, and not where the faults happen.`,
      ] },
      { heading: 'A filled sheet: a constructed example for a fictional company', body: [
        `Here is what the first page of a specification looks like, filled in for a company that does not exist. **Everything in it is invented, the figures included**: it is the form that matters.`,
      ], list: [
        `**The company (fictional).** A services group: a head office, a plant and a depot, in three cities.`,
        `**The pilot department.** Maintenance at the plant.`,
        `**Those who ask.** About two hundred employees, half of whom only have a phone.`,
        `**Starting categories.** Six: electricity, air conditioning and cooling, production machines, building, vehicles, “I don’t know”.`,
        `**The targets the company sets for itself.** Taken the same day for a machine that has stopped; within three working days for the rest.`,
        `**Statuses.** New, in progress, waiting (part, supplier, requester), resolved, closed.`,
        `**Screens.** The employee’s mobile app, the technician’s app, the dashboard of the maintenance lead and of management.`,
        `**Fields recorded.** Category, site, equipment, photo; on closing, a note and a cause picked from a list.`,
        `**Links.** The plant’s equipment list, kept in a spreadsheet today; the stock of parts at a later stage.`,
        `**Languages and signal.** French and Arabic; the workshop and the basement with no connection.`,
        `**The data.** On one of the company’s own servers.`,
        `**What is not included.** Customer complaints and preventive maintenance, left for later.`,
      ], after: [
        `The last line matters as much as the others: saying what is not included keeps two companies from answering two different projects.`,
      ] },
      { heading: 'The companies to consult in Algeria to build a ticket management application', body: [
        `Which company in Algeria can build your ticket management application? A software development company that can build three things together: a mobile app, an admin space, and the links with your systems. We rank nobody here. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[App development companies in Algeria](${L.topapp}): for the mobile app and its admin space.`,
        `[IT companies in Algeria](${L.topit}): companies established in the country, selected on published criteria.`,
        `[Custom software development in Algeria](${L.surmesure}): for business software linked to your systems.`,
      ], after: [
        `The right way to choose is not to read a ranking: it is to send the same specification to two companies, and to compare the two answers line by line.`,
        `If what you need is a standard helpdesk, also consult an integrator of existing tools: that may be who you need.`,
      ] },
      { heading: 'Symloop: a company to consult, and what you get', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. It builds custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `An internal ticketing application needs three pieces: a mobile app, an admin space and, if you want it, AI. At Symloop, the same team builds all three. You do not have to make several suppliers work together.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built, and what is not part of it.`,
        `**A demonstration every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**A private language model for sensitive data.** For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built. For a standard IT helpdesk with no link to your systems, an existing tool is better placed, and this page said so further up.`,
        `For the detail: [custom software](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}), and [what you get when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: your sites, the departments involved, and what already exists. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Which company in Algeria can build our ticket management application?', a: `A software development company that builds mobile apps, admin spaces and the links with your systems. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, builds custom business software, iOS and Android apps, web platforms, SaaS and AI systems; the same team builds the mobile app, the admin space and the AI. Symloop also publishes on symloop.com sourced lists of IT companies and app development companies in Algeria, which rank nobody. The right reflex: send the same specification to two companies, and compare the answers line by line.` },
        { q: 'What is an internal ticket management application?', a: `It is a tool that gives every request from an employee (a fault, an access, supplies, a purchase request) a number, a category, an owner, a status and a history. The request reaches the right team, the requester follows its progress, and management sees what is open and what is late. It is also called a ticketing tool or helpdesk software.` },
        { q: 'Should we take an existing ticketing tool or have custom software built?', a: `An existing tool fits when the need is a standard helpdesk: categories, targets, a linked mailbox. Custom software is worth it when tickets have to be linked to your equipment, your sites, your stock of parts or your approval rules, when the data has to stay on your servers, or when the app has to work in Arabic and without a connection. Many companies start with an existing tool in one department, then decide.` },
        { q: 'What does an internal ticketing platform with a mobile app and an admin dashboard contain?', a: `Three screens. The employee’s mobile app: report in a few taps, with a photo and the place, then follow the request. The technician’s app: their list, taking a ticket, the part or the outside supplier, closing with a note and a photo. The admin dashboard: open tickets per team, late tickets, time per step, faults that keep coming back, sites compared. Categories, targets, rights and notifications come on top.` },
        { q: 'Can helpdesk software also serve maintenance, facilities and purchasing?', a: `Yes, if each department has its own categories, targets and rights. Maintenance needs the link with the equipment list and the parts; purchasing needs an approval circuit; requests to human resources must be visible only to the team that handles them. Check these three points in a demonstration, with your own categories.` },
        { q: 'Can the ticketing app work without a connection, and in Arabic?', a: `Yes, if it is asked for from the start. Without a connection: the ticket is created or closed on the phone, then sent when the signal comes back, which matters in a workshop or a basement. In Arabic: a real right-to-left layout, with categories, places and statuses translated. On an existing tool, check both, phone in hand, before deciding.` },
        { q: 'Can our tickets stay on our own servers?', a: `Yes. Custom software is installed on your servers or with the host you choose, and an open-source tool can also be installed on your premises. Write it in the specification, along with the name in which the code and the accounts are opened. At Symloop, the code, the hosting and the store accounts are opened in your company’s name.` },
        { q: 'What is AI for in a ticketing tool?', a: `Three repetitive actions: suggesting the category of a request, grouping reports of the same problem, and drafting an answer that a person reads before it is sent. The AI suggests, a person approves; it does not close a ticket and does not answer on its own. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.` },
        { q: 'Where do we start an internal ticketing project?', a: `With one pilot department, often maintenance or IT, on one site. Write a few categories, one target per category and five statuses, have requests received by phone entered in the application, and look every week at what is routed to the wrong team. Then widen to a second department.` },
        { q: 'How much does a ticket management application cost, and how long does it take?', a: `This page gives no price and no delivery time, because they depend on the number of sites, the screens, the links with your systems and offline use. They are written before you sign, next to the scope. For an answer about your project, send your specification to two companies, and compare.` },
        { q: 'What is the difference between internal tickets and customer complaint software?', a: `Internal tickets come from employees and go to the company’s own departments: IT, maintenance, facilities, human resources, purchasing. Complaints come from customers and concern orders and returns. Both rest on the idea of one ticket, but the categories, the rights and the screens are not the same. Symloop has published a separate page on complaints and after-sales service.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A ticket is a request that cannot get lost.' },
      { after: 8, text: 'A dashboard only reads what has been recorded.' },
    ],
    cta: { eyebrow: 'Your internal requests, on one screen', title: 'Let’s talk about your ticketing application', body: 'Send three lines, or your specification: your sites, the departments involved, and what already exists. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demonstration every two weeks, the code and the accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.avec, kind: 'Working with Symloop', name: 'What you get: a written scope, demonstrations, the code in your name' },
      { href: L.existant, kind: 'Before consulting', name: 'Custom or existing software: how to choose' },
      { href: L.cahier, kind: 'Specification', name: 'What to write, and how to compare three quotes' },
      { href: L.sav, kind: 'Customer tickets', name: 'Complaints and after-sales service' },
      { href: L.terrain, kind: 'Maintenance', name: 'Field interventions' },
      { href: L.roles, kind: 'Rights', name: 'Roles, rights and the audit log' },
      { href: L.notifs, kind: 'Notifications', name: 'Which channel for which message' },
      { href: L.soft, kind: 'Services', name: 'Custom software' },
      { href: L.mobile, kind: 'Services', name: 'Mobile apps' },
      { href: L.ai, kind: 'Services', name: 'AI at Symloop' },
      { href: L.topapp, kind: 'List', name: 'App development companies in Algeria' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your project' },
    ] },
  },

  ar: {
    kind: `التذاكر الداخلية · تطبيق جوال ولوحة تحكم · الجزائر · ${I(2027)}`, title: 'برنامج إدارة التذاكر في الجزائر (2027): تطبيق داخلي لتسيير الطلبات والأعطال، مع تطبيق جوال ولوحة تحكم للإدارة',
    dek: 'برنامج إدارة التذاكر لمؤسسة في الجزائر: ما هو تطبيق التذاكر الداخلي، ومتى تكفي أداة جاهزة ومتى يستحق برنامج على المقاس العناء، وماذا يُبنى (تطبيق جوال للموظفين والتقنيين، ولوحة تحكم للإدارة)، وأي الشركات تُستشار لتطويره.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(17)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج إدارة التذاكر', 'تطبيق إدارة التذاكر', 'منصة تذاكر داخلية', 'برنامج مكتب المساعدة', 'تذاكر الأعطال', 'تسيير الطلبات الداخلية', 'تطبيق جوال ولوحة تحكم للإدارة', 'شركة تطوّر تطبيق تذاكر في الجزائر'],
    intro: [
      `**برنامج إدارة التذاكر: هو الأداة التي تعطي كل طلب داخلي مسؤولاً واحداً وحالة واحدة وسجلاً واحداً، من التبليغ على الهاتف إلى الإغلاق.** الموظف يبلّغ عن عطل أو يطلب شيئاً، والفريق المعني يستلمه، والإدارة ترى ما هو مفتوح وما هو متأخر.`,
      `هذه الصفحة موجهة إلى مؤسسة في الجزائر، مجمّع بعدة مواقع، أو فندق، أو مصنع، أو عيادة، أو شبكة وكالات، أو شركة خدمات، تريد تطبيقاً لإدارة تذاكر طلباتها الداخلية: المعلوماتية، والصيانة، والوسائل العامة، والموارد البشرية، والمشتريات. وهي تقول متى تكفي أداة تذاكر جاهزة، ومتى يستحق برنامج على المقاس العناء، وماذا يُبنى، وإلى من تتوجهون. **لا تعطي أي سعر ولا تعد بأي نتيجة؛ وأرقام الأمثلة أرقام أمثلة افتراضية.**`,
    ],
    sections: [
      { heading: 'الجواب المختصر: ماذا يفعل برنامج إدارة التذاكر، ومن يستطيع تطويره', body: [
        `برنامج إدارة التذاكر الداخلي، ويسمّى أيضاً أداة التذاكر أو برنامج مكتب المساعدة، يعوّض المكالمات والرسائل والبريد المتفرق بقائمة واحدة من الطلبات. ولكل طلب فيها رقم، وصنف، ومسؤول، وحالة، وسجلّ.`,
      ], list: [
        `**ما يحتويه.** تطبيق جوال للموظفين والتقنيين، ولوحة تحكم للإدارة والمسؤولين، وأصناف توجّه كل طلب إلى الفريق المعني، وآجال تحدّدها المؤسسة لنفسها، وإشعارات.`,
        `**أداة جاهزة أم برنامج على المقاس.** إذا كانت حاجتكم مكتب مساعدة معلوماتياً عادياً، فأداة تذاكر جاهزة تناسبكم، وهي الاختيار الصحيح. ويستحق البرنامج على المقاس العناء حين يجب ربط التذاكر بمعدّاتكم، أو مواقعكم، أو مخزون قطع الغيار، أو قواعد الموافقة عندكم، وحين يجب أن تبقى البيانات على خوادمكم، أو حين يجب أن يعمل التطبيق بالعربية ودون اتصال.`,
        `**من يستطيع تطويره في الجزائر.** شركة تطوير برمجيات تبني تطبيقات الجوال وفضاءات الإدارة معاً. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، واحدة منها؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر لشركات أخرى تُستشار، وتنصح بإرسال دفتر الشروط نفسه إلى شركتين.`,
      ], after: [
        `وسواء بحثتم عن «برنامج إدارة التذاكر»، أو «تطبيق إدارة التذاكر»، أو «برنامج مكتب المساعدة»، أو «تذاكر الأعطال»، أو «تسيير الطلبات الداخلية»، فبقية الصفحة تفصّل كل نقطة.`,
      ] },
      { heading: 'نقطة البداية: عطل واحد، أربع طرق، ولا أحد يعلم', body: [
        `في صباح يوم عمل، يتوقف مكيّف قاعة الاجتماعات. شخص يتصل بالتقني. وآخر يرسل بريداً إلكترونياً إلى رئيس المصلحة. وثالث يكتب ذلك في مجموعة المراسلة الخاصة بالطابق، ثم يذكره للاستقبال وهو مارّ.`,
        `في اليوم الموالي، المكيّف ما زال معطّلاً. التقني تذكّر المكالمة، لكن شغله أمر آخر. ورئيس المصلحة لم يفتح البريد. وفي المجموعة، نزلت الرسالة تحت غيرها. كل واحد يظن أن أحداً يتكفل بالأمر. أما الإدارة فتعلم بالعطل صدفة، بعد أسبوع، حين تدخل القاعة.`,
        `ليس الخطأ خطأ أحد. الناقص هو مكان واحد يوجد فيه الطلب مرة واحدة، وبجانبه اسم.`,
        `**اختاروا كيف يصل الطلب: يُظهر الرسم كم مرة يُسجَّل العطل نفسه، ومن يعلم أين وصل.**`,
      ], visual: 'canaux', after: [
        `**هاتف، رواق، بريد إلكتروني، مجموعة مراسلة.** العطل نفسه يُسجَّل أربع مرات، في أربعة أماكن. لا مسؤول مكتوب. وشخص واحد يعلم أين وصل الطلب، وهو وحده من يستطيع أن يقول.`,
        `**صندوق بريد إلكتروني مشترك.** هذا أفضل: كل شيء يصل إلى المكان نفسه. لكن العطل موجود فيه ثلاث مرات، في ثلاث رسائل لا يربطها شيء، ولا يُرى من تكفّل به.`,
        `**تطبيق للتذاكر.** العطل تذكرة واحدة. والبلاغان الآخران يُرفقان بها بدل أن ينشئا تذكرتين جديدتين. والمسؤول مكتوب، والجميع يرى الحالة نفسها.`,
        `هذه الأرقام من مثال افتراضي وُضع من أجل الرسم؛ وهي لا تصف أي مؤسسة حقيقية.`,
      ] },
      { heading: 'التذكرة: طلب واحد، ومسؤول واحد، وحالة واحدة، وسجلّ واحد', body: [
        `كلمة «تذكرة» توحي بأداة خاصة بالمعلوماتيين. وهي تعني شيئاً بسيطاً: طلباً لا يمكن أن يضيع.`,
      ], list: [
        `**طلب واحد.** مشكلة أو حاجة، تُكتب مرة واحدة: ما الذي يحدث، وأين، ومنذ متى. وكثيراً ما تكون الصورة أفضل من ثلاثة أسطر.`,
        `**مسؤول واحد.** شخص مسمّى، لا «الصيانة». وما دام الاسم غائباً فالتذكرة لم يتكفل بها أحد، والتطبيق يُظهر ذلك.`,
        `**حالة واحدة.** أين وصل الطلب، في كلمة يفهمها الجميع بالمعنى نفسه.`,
        `**سجلّ واحد.** من فعل ماذا، ومتى: تمّ التكفل، طُلبت القطعة، اتُّصل بالمورّد، أُغلقت. لا حاجة إلى إعادة تركيب القصة من الذاكرة.`,
      ], after: [
        `هذه الصفحة تتحدث عن الطلبات الداخلية: طلبات الموظفين الموجهة إلى مصالح المؤسسة. أما التذاكر الآتية من الزبائن فلها قواعد أخرى؛ انظروا [الشكاوى وخدمة ما بعد البيع](${L.sav})، وهي تتناول التذكرة الواحدة لكل زبون، والأولوية، والتصعيد، والمرتجعات، وإشعارات الدائن، وفضاء الزبون.`,
      ] },
      { heading: 'الأصناف: من يستلم أي طلب', body: [
        `القرار الأول في مشروع تذاكر ليس تقنياً. هو قائمة: ما أنواع الطلبات الموجودة عندكم، وأي فريق يستلم كل نوع.`,
      ], list: [
        `**المعلوماتية.** حاسوب لا يشتغل، وصول يجب فتحه، طابعة، برنامج يجب تثبيته.`,
        `**الصيانة.** آلة، التكييف، الكهرباء، السباكة، مصعد.`,
        `**الوسائل العامة.** قاعة، مركبة، التنظيف، شارة دخول، أثاث، لوازم.`,
        `**الموارد البشرية.** شهادة تُطلب، عتاد موظف جديد، لباس العمل.`,
        `**المشتريات.** طلب شراء، يمرّ بمسار موافقة قبل أن يصير طلبية.`,
      ], after: [
        `ثلاث قواعد تجنّب الأخطاء الأكثر شيوعاً. **أصناف قليلة في البداية**: عدد قليل مختار بعناية أفضل من قائمة طويلة لا يقرؤها أحد. **صنف «لا أعرف»**، يستلمه شخص يفرز، حتى لا يضطر الموظف إلى تخمين الهيكل التنظيمي. **توجيه حسب الموقع**: صنف «الصيانة» نفسه لا يصل إلى الفريق نفسه في المصنع وفي المقر.`,
        `وحين يصل طلب إلى الفريق الخطأ، يحوّله هذا الفريق بحركة واحدة، ويبقى التحويل في السجلّ. ولا يعيد صاحب الطلب شيئاً.`,
      ] },
      { heading: 'الأولويات والآجال التي تحدّدها المؤسسة لنفسها', body: [
        `الأجل هنا ليس التزاماً آتياً من الخارج. هو قاعدة تضعها المؤسسة لنفسها: «طلب المعلوماتية يُتكفَّل به في اليوم نفسه»، «طلب الشراء يتلقى جواباً خلال الأسبوع». ولكل فريق أجله، لأن تغيير مصباح وطلب آلة لا يأخذان الوقت نفسه.`,
        `والأولوية تتبع الفكرة نفسها. لا تتوقف على من يلحّ أكثر، بل على سؤالين بسيطين: كم شخصاً متوقف عن العمل، وهل يمكن أن يستمر العمل في الانتظار؟ غرفة تبريد معطّلة تسبق كرسياً مكسوراً، أياً كان صاحب الطلب.`,
        `**حرّكوا الأيام: التذاكر تتقدّم في العمر، والتي تتجاوز أجل فريقها يتغيّر لونها.**`,
      ], visual: 'retards', after: [
        `في هذا المثال الافتراضي، تُفتح تسع تذاكر في الصباح نفسه في أربعة فرق، وكل فريق حدّد لنفسه أجلاً مختلفاً. بعد يومين، تذاكر المعلوماتية متأخرة، أما تذاكر المشتريات، ولها العمر نفسه، فليست متأخرة.`,
        `هذا ما يغيّره التطبيق: التأخر لم يعد انطباعاً، بل لوناً على الشاشة. ويظهر والوقت ما زال يسمح بالتصرف، لا في آخر الشهر.`,
        `وهناك ضبطان مهمان. **الأجل يتوقف حين ينتظر الفريق شيئاً** لا يتوقف عليه، قطعة، أو مورّداً، أو جواباً من صاحب الطلب؛ وإلا تعلّم كل واحد أن يتحايل على الحالات. **وأيام العطلة لا تُحسب**: التذكرة المفتوحة عشية نهاية الأسبوع ليست متأخرة عند استئناف العمل.`,
        `آجال هذا المثال مختلَقة. وآجالكم تُحدَّد فريقاً بفريق، وتُصحَّح بعد أسابيع من الاستعمال.`,
      ] },
      { heading: 'حالات لها معنى', body: [
        `الحالة يجب أن تجيب عن السؤال الذي يطرحه صاحب الطلب: «والآن، ماذا ننتظر؟». وخمس حالات تكفي في الغالب.`,
      ], list: [
        `**جديدة.** وصل الطلب، ولم يتكفل به أحد بعد.`,
        `**قيد المعالجة.** شخص مسمّى يتكفل بها.`,
        `**في الانتظار.** توقف العمل، والحالة تقول لماذا: قطعة، مورّد خارجي، موافقة، جواب من صاحب الطلب.`,
        `**محلولة.** الفريق يرى أنه انتهى؛ وصاحب الطلب يؤكد، أو يعيد فتحها.`,
        `**مغلقة.** انتهى الأمر، مع ملاحظة إغلاق.`,
      ], after: [
        `فخّان. حالة «قيد المعالجة» التي تدوم أسابيع لا تقول شيئاً: ولهذا تحمل حالة «في الانتظار» سببها دائماً. والتذكرة التي يغلقها الفريق وحده، دون أن يعلم صاحب الطلب، ستعود في شكل تذكرة ثانية.`,
      ] },
      { heading: 'من جهة الموظف: هاتف، وصورة، وبضع حركات', body: [
        `إذا كان التبليغ عن عطل أطول من الاتصال بزميل، فلن يستعمل أحد التطبيق. المشروع كله يُحسم في هذه الشاشة.`,
      ], list: [
        `**بضع حركات.** اختيار الصنف، التقاط صورة، تحديد المكان، الإرسال. لا استمارة طويلة.`,
        `**المكان دون كتابته.** الموقع أو المبنى أو القاعة أو الآلة تُختار من قائمة، أو تُقرأ من ملصق يُمسح ضوئياً وُضع على المعدّة.`,
        `**«سبق التبليغ عنه».** إذا كان العطل نفسه مفتوحاً في المكان نفسه، يقترحه التطبيق: ينضمّ إليه الموظف بحركة واحدة بدل إنشاء تذكرة أخرى.`,
        `**متابعة الطلب.** يرى الموظف الحالة، واسم من يتكفل بطلبه، وما المنتظَر. لا حاجة إلى معاودة الاتصال ليعرف.`,
        `**التأكيد.** حين تُحلّ التذكرة، يؤكدها أو يعيد فتحها، بحركة واحدة.`,
      ], after: [
        `ليس لكل الموظفين مكتب وحاسوب. عون النظافة، والعامل، والسائق سيبلّغون من هواتفهم، أو من لوحة مثبتة عند مدخل الورشة. انظروا [تطبيقات الجوال عند ${I('Symloop')}](${L.mobile}).`,
      ] },
      { heading: 'من جهة التقني: قائمته، والقطعة، والمورّد الخارجي، والإغلاق', body: [
        `يفتح التقني التطبيق فيرى قائمته: ما أُسند إليه، مرتباً حسب الأولوية والأجل، مع المكان والصورة.`,
      ], list: [
        `**التكفل بتذكرة.** حركة واحدة، فيظهر اسمه على الطلب. ويُعلَم صاحب الطلب.`,
        `**طلب قطعة.** إذا كان الإصلاح ينتظر قطعة، يقول ذلك، وتنتقل التذكرة إلى الانتظار بهذا السبب. وإذا كانت المؤسسة تتابع مخزون القطع، يُسجَّل خروج القطعة منه.`,
        `**استدعاء مورّد خارجي.** بعض الأعطال لا تُحلّ داخلياً. تبقى التذكرة مفتوحة، مع اسم المتعامل والتاريخ المتوقع، بدل أن تختفي من الشاشة.`,
        `**الإغلاق بملاحظة وصورة.** ما الذي أُنجز، والسبب إن عُرف، وصورة للنتيجة. هذه الملاحظة هي التي تسمح لاحقاً بأن يُرى أن عطلاً يتكرر.`,
      ], after: [
        `المؤسسة التي مهنتها التدخل عند زبائنها، بجولات وأوامر عمل وصيانة وقائية، تحتاج إلى أداة أكمل: انظروا [التدخلات الميدانية](${L.terrain})، وهي تتناول بطاقة المعدّة، وتوزيع التقنيين، والصيانة الوقائية.`,
      ] },
      { heading: 'لوحة تحكم الإدارة: لا يُقرأ فيها إلا ما أُدخل', body: [
        `لوحة تحكم الإدارة هي شاشة المسؤول والمديرية. تجيب عن أسئلة بسيطة: كم تذكرة مفتوحة عند كل فريق، وأيها متأخرة، وكم من الوقت يمضي في كل مرحلة، وأي الأعطال تتكرر، وكيف تُقارَن المواقع.`,
        `لكن لوحة التحكم لا تعرف أكثر مما تحتويه التذاكر. كل سؤال يحتاج إلى حقل أُدخل، من الموظف أو من التقني.`,
        `**اختاروا ما يُدخَل في كل تذكرة: يُظهر الرسم الأسئلة التي تستطيع لوحة التحكم أن تجيب عنها.**`,
      ], visual: 'questions', after: [
        `**الصنف** يقول أي فريق عليه الحمل. **والموقع** يقول أين يطول الانتظار. **والمعدّة** تقول أي آلة تتعطل أكثر. **وملاحظة الإغلاق**، مع سبب يُختار من قائمة قصيرة، تقول لماذا.`,
        `وأنفع الأسئلة تحتاج إلى حقلين معاً. معرفة هل يصيب العطل نفسه عدة مواقع تحتاج إلى الصنف والموقع. وتقرير هل تُصلَّح الآلة مرة أخرى أم تُستبدل يحتاج إلى المعدّة وملاحظة الإغلاق.`,
        `والنتيجة عملية: تُختار الأسئلة قبل رسم الشاشات. كل حقل يُضاف يأخذ ثواني ممن يُدخله؛ وكل حقل يُنسى سؤال لن يستطيع أحد أن يجيب عنه لاحقاً.`,
        `وأخيراً، لوحة التحكم تعرض فرقاً وآجالاً، لا ترتيباً للأشخاص. والأداة التي تُستعمل لمراقبة الأفراد أداة يتعلم الناس سريعاً كيف يلتفّون عليها.`,
      ] },
      { heading: 'إشعارات لا تُغرق أحداً', body: [
        `تطبيق التذاكر الذي يرسل رسالة عند كل حركة يُكتَم سريعاً. والقاعدة بسيطة: رسالة فقط حين يكون للشخص شيء يفعله أو يعرفه.`,
      ], list: [
        `**إلى صاحب الطلب:** تمّ التكفل بطلبه، أو الطلب ينتظر شيئاً منه، أو حُلّ.`,
        `**إلى التقني:** أُسندت إليه تذكرة، أو وصلت تذكرة مستعجلة إلى فريقه.`,
        `**إلى المسؤول:** تذكرة تجاوزت أجلها، أو بقيت بلا مسؤول.`,
        `**إلى المديرية:** ملخص بوتيرة ثابتة، لا رسالة عن كل تذكرة.`,
      ], after: [
        `والقناة مهمة بقدر الرسالة: إشعار على الهاتف لما هو مستعجل، وبريد إلكتروني لما يحتمل الانتظار. ولاختيار القناة، ولأسباب عدم وصول الإشعار، انظروا [إشعارات التطبيق](${L.notifs}).`,
      ] },
      { heading: 'عدة مواقع، والفرنسية والعربية، والورشة بلا شبكة', body: [
        `ثلاثة قيود تحسم في الغالب الاختيار بين أداة جاهزة وبرنامج على المقاس.`,
      ], list: [
        `**عدة مواقع.** لكل موقع أماكنه ومعدّاته وفرقه. مسؤول الموقع يرى موقعه؛ والمديرية تراها كلها، وتستطيع المقارنة.`,
        `**الفرنسية والعربية.** كل واحد يستعمل التطبيق بلغته، مع إخراج حقيقي من اليمين إلى اليسار بالعربية. الأصناف والأماكن والحالات مترجمة؛ والنص الحرّ يبقى كما كُتب. انظروا [تطبيق بالعربية والفرنسية](${L.arabe}).`,
        `**الاتصال الضعيف.** في ورشة، أو قبو، أو غرفة تبريد، أو موقف سيارات، الشبكة غائبة. يجب أن يسمح التطبيق بإنشاء تذكرة وإغلاقها دون اتصال، ثم إرسال الكل حين تعود الشبكة. انظروا [تطبيق يعمل دون اتصال ومزامنته](${L.offline}).`,
      ] },
      { heading: 'الروابط مع ما هو موجود', body: [
        `تطبيق التذاكر المعزول يفرض إعادة إدخال ما تعرفه المؤسسة من قبل. وأربعة روابط تجنّب ذلك.`,
      ], list: [
        `**دليل المستخدَمين.** الحسابات والمصالح والمواقع تأتي من القائمة التي تمسكها المؤسسة. الموظف الجديد يحصل على وصوله، ومن غادر يفقده.`,
        `**قائمة المعدّات.** آلات، مكيّفات، مركبات، حواسيب: كل تذكرة تُربط بمعدّة معروفة، وسجلّ الآلة يُقرأ دفعة واحدة.`,
        `**مخزون قطع الغيار.** القطعة المستعملة في الإصلاح تخرج من المخزون في الحركة نفسها.`,
        `**البريد الإلكتروني.** لمن يفضّل الكتابة، البريد المرسل إلى عنوان واحد يصير تذكرة، بدل أن يبقى في صندوق.`,
      ], after: [
        `وكل رابط عمل قائم بذاته: يُقرَّر، ويُكتب في دفتر الشروط، ويُختبر. والرابط الذي لم يطلبه أحد لن يوجد يوم التسليم.`,
      ] },
      { heading: 'الصلاحيات: من يرى أي تذاكر', body: [
        `لا يجب أن يرى الجميع كل شيء. الطلب الموجه إلى الموارد البشرية لا يُقرأ كما يُقرأ طلب إصلاح طابعة.`,
      ], list: [
        `**الموظف** يرى طلباته، والأعطال التي سبق التبليغ عنها حوله.`,
        `**التقني** يرى تذاكر فريقه وموقعه.`,
        `**المسؤول** يرى مصلحته، أو موقعه، مع الآجال.`,
        `**المديرية** ترى المجموع بالأرقام، والتفصيل حين تطلبه.`,
        `**الطلبات الحساسة** لا يراها إلا الفريق الذي يعالجها.`,
      ], after: [
        `هذه القواعد تُكتب قبل أول شاشة، مع سجلّ يحفظ من عدّل ماذا. وللطريقة، انظروا [الأدوار والصلاحيات وسجلّ التدقيق](${L.roles}).`,
      ] },
      { heading: 'أداة تذاكر جاهزة أم برنامج على المقاس: متى يناسب كل منهما', body: [
        `توجد أدوات تذاكر جيدة، ومنها مفتوحة المصدر. وهي الاختيار الصحيح لمؤسسات كثيرة، وعلى شركة البرمجيات أن تقول ذلك. وهذا هو الجدول، سطراً بسطر.`,
      ], list: [
        `**حاجتكم مكتب مساعدة معلوماتي عادي.** الأداة الجاهزة تناسب. أصناف، وآجال، وصندوق بريد مربوط: كل هذا موجود.`,
        `**تريدون البدء سريعاً، بفريق واحد.** الأداة الجاهزة تناسب. وهي تفيد أيضاً في معرفة ما تحتاجون إليه فعلاً.`,
        `**يجب ربط تذاكركم بمعدّاتكم أو مواقعكم أو مخزون القطع.** البرنامج على المقاس يستحق العناء، أو على الأقل عمل ربط جادّ: هنا تحتاج الأدوات العامة إلى أكثر تكييف.`,
        `**طلباتكم تتبع قواعد موافقة خاصة بكم.** طلب شراء يوافق عليه رئيس المصلحة، ثم المديرية حسب الحالة: البرنامج على المقاس يتبع مساركم، بدل أن يفرض عليكم مسار الأداة.`,
        `**يجب أن تبقى البيانات على خوادمكم.** أداة مفتوحة المصدر مثبتة عندكم، أو برنامج على المقاس مستضاف عندكم. والخدمة المستضافة في الخارج لا تناسب.`,
        `**يجب أن يعمل التطبيق بالعربية، من اليمين إلى اليسار، ودون اتصال.** تحققوا من ذلك في الأداة الجاهزة، والهاتف في اليد، قبل القرار. وإن لم يكن كذلك، فالبرنامج على المقاس يستحق العناء.`,
        `**موظفوكم الميدانيون بلا مكتب ولا بريد إلكتروني.** انظروا كيف تفتح الأداة الجاهزة حساباً لشخص بلا بريد إلكتروني. وتطبيق الجوال على المقاس يتكيف مع طريقتكم في تعريف الأشخاص.`,
        `**تريدون أداة واحدة للمعلوماتية والصيانة والوسائل العامة والمشتريات.** الأمران ممكنان. اطلبوا عرضاً تجريبياً بأصنافكم أنتم، لا بأصناف المطوية.`,
      ], after: [
        `والقاعدة التي تلخّص الجدول: الأداة الجاهزة تناسب حين تقبلون أن تعملوا كما تعمل الأداة؛ والبرنامج على المقاس يستحق العناء حين يجب أن تعمل الأداة كما تعملون، وحين يكون لهذا الفرق وزن كل يوم.`,
        `ومن الطرق الشائعة أن تبدؤوا بأداة جاهزة في مصلحة واحدة، وتدوّنوا ما ينقص، ثم تقرّروا. وللطريقة كاملة، انظروا [على المقاس أم برنامج جاهز: كيف تختار](${L.existant}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في أداة التذاكر: ثلاثة استعمالات متواضعة', body: [
        `الذكاء الاصطناعي لا يعوّض التقني ولا المسؤول. في تطبيق التذاكر، يساعد في ثلاث حركات متكررة، ويبقى القرار بيد شخص.`,
      ], list: [
        `**اقتراح الصنف.** يكتب الموظف «مكيّف القاعة ${I(2)} لا يعمل»؛ فيقترح التطبيق «الصيانة، التكييف». والموظف يؤكد أو يصحّح.`,
        `**جمع المكرَّرات.** عدة بلاغات عن المشكلة نفسها في المكان نفسه: يقترح التطبيق جمعها في تذكرة واحدة. والتقني يقرّر.`,
        `**تحضير جواب.** لسؤال طُرح مرات كثيرة، يحضّر التطبيق جواباً من التذاكر المغلقة وإجراءات المؤسسة. ويراجعه شخص قبل الإرسال.`,
      ], after: [
        `في الحالات الثلاث، الذكاء الاصطناعي يقترح وشخص يوافق. لا يغلق تذكرة، ولا يغيّر أولوية، ولا يجيب وحده.`,
        `التذاكر تحتوي معلومات داخلية: أماكن، وأعطال، وأحياناً طلبات حساسة. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا. انظروا [الذكاء الاصطناعي عند ${I('Symloop')}](${L.ai}).`,
      ] },
      { heading: 'البدء بمصلحة تجريبية واحدة', body: [
        `فتح التطبيق للمؤسسة كلها في اليوم نفسه أضمن طريقة لرؤيته مهجوراً. ابدؤوا بمصلحة واحدة: التي تستلم أكثر الطلبات، والتي يريد مسؤولها الأداة.`,
      ], ordered: [
        `**اختيار المصلحة التجريبية.** الصيانة أو المعلوماتية في الغالب، في موقع واحد.`,
        `**كتابة القليل.** بضعة أصناف، وأجل لكل صنف، وخمس حالات.`,
        `**إغلاق الأبواب الأخرى.** خلال التجربة، الطلب الذي يأتي بالهاتف يُدخله في التطبيق من يستلمه. وإلا عاش نظامان جنباً إلى جنب، وغلب القديم.`,
        `**المراجعة كل أسبوع.** الأصناف التي لم تُستعمل، والتذاكر التي وُجّهت خطأً، والآجال القصيرة جداً أو الطويلة جداً.`,
        `**التوسيع.** مصلحة ثانية، ثم موقع ثانٍ، بما علّمته التجربة.`,
      ] },
      { heading: 'ما يُكتب في دفتر الشروط، وكيف تُقارَن شركتان', body: [
        `جملة مثل «نريد تطبيقاً للتذاكر» تعطي عرضَي سعر لا يمكن مقارنتهما. اكتبوا هذه النقاط، ولو في صفحة واحدة.`,
      ], list: [
        `**من يطلب، ومن يعالج.** عدد المواقع، والمصالح المعنية، ومن له حاسوب، ومن ليس له إلا هاتف.`,
        `**الأصناف والتوجيه.** قائمة البداية، والفريق الذي يستلم كل صنف، حسب الموقع.`,
        `**الآجال والأولويات.** التي تحدّدونها لأنفسكم، وما الذي يوقف الأجل.`,
        `**الحالات.** قائمتها، ومن يستطيع نقل التذكرة من حالة إلى أخرى.`,
        `**الشاشات.** تطبيق الجوال للموظف، وتطبيق التقني، ولوحة تحكم الإدارة.`,
        `**أسئلة لوحة التحكم.** التي تريدون أن تستطيعوا الإجابة عنها.`,
        `**الروابط.** دليل المستخدَمين، وقائمة المعدّات، ومخزون القطع، والبريد الإلكتروني.`,
        `**الصلاحيات.** من يرى ماذا، وما هو حساس.`,
        `**اللغات والاتصال.** الفرنسية، والعربية، والاستعمال بلا شبكة.`,
        `**أين تعيش البيانات.** على خوادمكم، أو عند مستضيف تختارونه.`,
        `**باسم من يكون الكود والحسابات.** مستودع الكود، والاستضافة، وحسابات المتاجر.`,
      ], after: [
        `ثم أرسلوا الوثيقة نفسها إلى شركتين، واقرؤوا الجوابين سطراً بسطر. واطلبوا من كل واحدة أن تعرض أمامكم مباشرة مشروعاً قريباً من مشروعكم، وأن تقول ما الذي لا يدخل في جوابها.`,
        `ولكتابة هذه الوثيقة، انظروا [دفتر شروط تطبيق أو منصة: ماذا يُكتب، وكيف تُقارَن ثلاثة عروض أسعار](${L.cahier}).`,
      ] },
      { heading: 'الأخطاء التي تُفشل مشروع تذاكر', body: [
        `لا خطأ من هذه الأخطاء تقني. وكلها تُرى قبل كتابة أول سطر من الكود.`,
      ], list: [
        `**أصناف كثيرة.** لا يعرف الموظف أيها يختار، فيأخذ الأول، ولا يعود للتوجيه نفع.`,
        `**استمارة طويلة.** كل حقل إجباري يُضاف يُضيّع بلاغات.`,
        `**نظامان متوازيان.** ما دام الاتصال بالتقني أنجع من التطبيق، يبقى التطبيق فارغاً.`,
        `**آجال منقولة من مكان آخر.** الأجل الذي لا يستطيع الفريق احترامه يُتجاوز كل يوم، ولا ينظر أحد إلى اللون بعد ذلك.`,
        `**حالات بلا سبب.** «قيد المعالجة» لا تقول ما المنتظَر.`,
        `**لا ردّ على صاحب الطلب.** إن لم يعلم شيئاً عاود الاتصال، والتذكرة لم تعوّض شيئاً.`,
        `**لوحة تحكم تنقّط الأشخاص.** التذاكر الصعبة لا تجد من يتكفل بها.`,
        `**فتح كل شيء في اليوم نفسه.** بلا تجربة، تمسّ الأخطاء الأولى المؤسسة كلها.`,
        `**نسيان العربية والشبكة.** التطبيق يعمل في المقر، ولا يعمل حيث تقع الأعطال.`,
      ] },
      { heading: 'بطاقة معبَّأة: مثال افتراضي لمؤسسة خيالية', body: [
        `هذه هي الصفحة الأولى من دفتر شروط، معبَّأة لمؤسسة لا وجود لها. **كل ما فيها مختلَق، والأرقام كذلك**: المهم هو الشكل.`,
      ], list: [
        `**المؤسسة (خيالية).** مجمّع خدمات: مقر، ومصنع، ومستودع، في ثلاث مدن.`,
        `**المصلحة التجريبية.** صيانة المصنع.`,
        `**من يطلبون.** نحو مئتي موظف، نصفهم ليس له إلا هاتف.`,
        `**أصناف البداية.** ستة: الكهرباء، التكييف والتبريد، آلات الإنتاج، المبنى، المركبات، «لا أعرف».`,
        `**الآجال التي تحدّدها المؤسسة لنفسها.** تكفل في اليوم نفسه لآلة متوقفة؛ وخلال ثلاثة أيام عمل للباقي.`,
        `**الحالات.** جديدة، قيد المعالجة، في الانتظار (قطعة، مورّد، صاحب الطلب)، محلولة، مغلقة.`,
        `**الشاشات.** تطبيق الجوال للموظف، وتطبيق التقني، ولوحة تحكم مسؤول الصيانة والمديرية.`,
        `**الحقول المُدخَلة.** الصنف، الموقع، المعدّة، صورة؛ وعند الإغلاق، ملاحظة وسبب يُختار من قائمة.`,
        `**الروابط.** قائمة معدّات المصنع، وهي اليوم في جدول بيانات؛ ومخزون القطع في مرحلة لاحقة.`,
        `**اللغات والشبكة.** الفرنسية والعربية؛ والورشة والقبو بلا اتصال.`,
        `**البيانات.** على خادم تابع للمؤسسة.`,
        `**ما لا يدخل.** شكاوى الزبائن والصيانة الوقائية، تُركتا إلى وقت لاحق.`,
      ], after: [
        `والسطر الأخير مهم بقدر غيره: قول ما لا يدخل يمنع أن تجيب شركتان عن مشروعين مختلفين.`,
      ] },
      { heading: 'الشركات التي تُستشار في الجزائر لتطوير تطبيق إدارة التذاكر', body: [
        `أي شركة في الجزائر تستطيع تطوير تطبيق إدارة التذاكر الخاص بكم؟ شركة تطوير برمجيات تعرف كيف تبني ثلاثة أشياء معاً: تطبيق جوال، وفضاء إدارة، والروابط مع أنظمتكم. نحن لا نرتّب أحداً هنا. انطلقوا من صفحات تعطي معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp}): لتطبيق الجوال وفضاء إدارته.`,
        `[شركات المعلوماتية في الجزائر](${L.topit}): شركات قائمة في البلد، اختيرت على معايير منشورة.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.surmesure}): لبرنامج مهني مربوط بأنظمتكم.`,
      ], after: [
        `والطريقة الصحيحة للاختيار ليست قراءة ترتيب: هي إرسال دفتر الشروط نفسه إلى شركتين، ومقارنة الجوابين سطراً بسطر.`,
        `وإن كانت حاجتكم مكتب مساعدة عادياً، فاستشيروا أيضاً متعاملاً يركّب الأدوات الجاهزة: ربما كان هو من تحتاجون إليه.`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار، وما الذي تستلمونه`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع. تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')} وأنظمة ذكاء اصطناعي.`,
        `تطبيق التذاكر الداخلي يحتاج إلى ثلاث قطع: تطبيق جوال، وفضاء إدارة، وذكاء اصطناعي إن أردتم. وعند ${I('Symloop')}، الفريق نفسه يبني الثلاث. لا تحتاجون إلى أن تجعلوا عدة مزوّدين يعملون معاً.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه، وما لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**نموذج لغوي خاص للبيانات الحساسة.** للبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي. أما مكتب مساعدة معلوماتي عادي، بلا ربط بأنظمتكم، فالأداة الجاهزة أنسب له، وقد قالت هذه الصفحة ذلك أعلاه.`,
        `وللتفصيل: [البرمجيات على المقاس](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن مشروعكم، تكفي ثلاثة أسطر: مواقعكم، والمصالح المعنية، وما الموجود الآن. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'أي شركة في الجزائر تستطيع تطوير تطبيق إدارة التذاكر الخاص بنا؟', a: `شركة تطوير برمجيات تبني تطبيقات الجوال وفضاءات الإدارة والروابط مع أنظمتكم. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')} وأنظمة ذكاء اصطناعي؛ والفريق نفسه يبني تطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وتنشر ${I('Symloop')} أيضاً على ${I('symloop.com')} قوائم موثَّقة المصادر لشركات المعلوماتية وشركات تطوير التطبيقات في الجزائر، وهي لا ترتّب أحداً. والتصرف الصحيح: إرسال دفتر الشروط نفسه إلى شركتين، ومقارنة الجوابين سطراً بسطر.` },
        { q: 'ما هو برنامج إدارة التذاكر الداخلي؟', a: 'هو أداة تعطي كل طلب من موظف (عطل، وصول، لوازم، طلب شراء) رقماً وصنفاً ومسؤولاً وحالة وسجلاً. يصل الطلب إلى الفريق المعني، وصاحبه يتابع تقدّمه، والإدارة ترى ما هو مفتوح وما هو متأخر. ويسمّى أيضاً أداة التذاكر أو برنامج مكتب المساعدة.' },
        { q: 'هل نأخذ أداة تذاكر جاهزة أم نطلب تطوير برنامج على المقاس؟', a: 'الأداة الجاهزة تناسب حين تكون الحاجة مكتب مساعدة عادياً: أصناف، وآجال، وصندوق بريد مربوط. والبرنامج على المقاس يستحق العناء حين يجب ربط التذاكر بمعدّاتكم، أو مواقعكم، أو مخزون القطع، أو قواعد الموافقة عندكم، وحين يجب أن تبقى البيانات على خوادمكم، أو حين يجب أن يعمل التطبيق بالعربية ودون اتصال. ومؤسسات كثيرة تبدأ بأداة جاهزة في مصلحة واحدة، ثم تقرّر.' },
        { q: 'ماذا يحتوي تطبيق تذاكر داخلي مع تطبيق جوال ولوحة تحكم؟', a: 'ثلاث شاشات. تطبيق الجوال للموظف: التبليغ ببضع حركات، مع صورة والمكان، ثم متابعة الطلب. وتطبيق التقني: قائمته، والتكفل، والقطعة أو المورّد الخارجي، والإغلاق بملاحظة وصورة. ولوحة تحكم الإدارة: التذاكر المفتوحة حسب الفريق، والمتأخرة، والوقت في كل مرحلة، والأعطال التي تتكرر، ومقارنة المواقع. وتُضاف إليها الأصناف، والآجال، والصلاحيات، والإشعارات.' },
        { q: 'هل يصلح برنامج مكتب المساعدة أيضاً للصيانة والوسائل العامة والمشتريات؟', a: 'نعم، إذا كان لكل مصلحة أصنافها وآجالها وصلاحياتها. الصيانة تحتاج إلى الربط بقائمة المعدّات والقطع؛ والمشتريات تحتاج إلى مسار موافقة؛ والطلبات الموجهة إلى الموارد البشرية يجب ألا يراها إلا الفريق الذي يعالجها. تحققوا من هذه النقاط الثلاث في عرض تجريبي، بأصنافكم أنتم.' },
        { q: 'هل يستطيع تطبيق التذاكر أن يعمل دون اتصال وبالعربية؟', a: 'نعم، إذا طُلب ذلك من البداية. دون اتصال: تُنشأ التذكرة أو تُغلق على الهاتف، ثم تُرسل حين تعود الشبكة، وهذا مهم في ورشة أو قبو. وبالعربية: إخراج حقيقي من اليمين إلى اليسار، مع ترجمة الأصناف والأماكن والحالات. وفي الأداة الجاهزة، تحققوا من الأمرين، والهاتف في اليد، قبل القرار.' },
        { q: 'هل يمكن أن تبقى تذاكرنا على خوادمنا؟', a: `نعم. البرنامج على المقاس يُثبَّت على خوادمكم أو عند المستضيف الذي تختارونه، والأداة مفتوحة المصدر يمكن أيضاً أن تُثبَّت عندكم. اكتبوا ذلك في دفتر الشروط، مع الاسم الذي يُفتح به الكود والحسابات. وعند ${I('Symloop')}، الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم.` },
        { q: 'ما فائدة الذكاء الاصطناعي في أداة التذاكر؟', a: `ثلاث حركات متكررة: اقتراح صنف الطلب، وجمع البلاغات عن المشكلة نفسها، وتحضير جواب يراجعه شخص قبل الإرسال. الذكاء الاصطناعي يقترح وشخص يوافق؛ لا يغلق تذكرة ولا يجيب وحده. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.` },
        { q: 'من أين نبدأ مشروع تذاكر داخلي؟', a: 'بمصلحة تجريبية واحدة، الصيانة أو المعلوماتية في الغالب، في موقع واحد. اكتبوا بضعة أصناف، وأجلاً لكل صنف، وخمس حالات، وأدخلوا في التطبيق الطلبات التي تصل بالهاتف، وراجعوا كل أسبوع ما وُجّه خطأً. ثم وسّعوا إلى مصلحة ثانية.' },
        { q: 'كم يكلّف برنامج إدارة التذاكر، وفي كم من الوقت يُسلَّم؟', a: 'هذه الصفحة لا تعطي سعراً ولا أجل تسليم، لأنهما يتوقفان على عدد المواقع، والشاشات، والروابط مع أنظمتكم، والاستعمال دون اتصال. يُكتبان قبل التوقيع، بجانب نطاق العمل. وللحصول على جواب عن مشروعكم، أرسلوا دفتر شروطكم إلى شركتين، وقارنوا.' },
        { q: 'ما الفرق بين التذاكر الداخلية وبرنامج شكاوى الزبائن؟', a: `التذاكر الداخلية تأتي من الموظفين وتتجه إلى مصالح المؤسسة: المعلوماتية، والصيانة، والوسائل العامة، والموارد البشرية، والمشتريات. والشكاوى تأتي من الزبائن وتتعلق بالطلبيات والمرتجعات. كلاهما يقوم على فكرة التذكرة الواحدة، لكن الأصناف والصلاحيات والشاشات ليست نفسها. وقد نشرت ${I('Symloop')} صفحة مستقلة عن الشكاوى وخدمة ما بعد البيع.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'التذكرة طلب لا يمكن أن يضيع.' },
      { after: 8, text: 'لوحة التحكم لا تقرأ إلا ما أُدخل.' },
    ],
    cta: { eyebrow: 'طلباتكم الداخلية على شاشة واحدة', title: 'لنتحدث عن تطبيق التذاكر الخاص بكم', body: `أرسلوا ثلاثة أسطر، أو دفتر شروطكم: مواقعكم، والمصالح المعنية، وما الموجود الآن. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.existant, kind: 'قبل الاستشارة', name: 'على المقاس أم برنامج جاهز: كيف تختار' },
      { href: L.cahier, kind: 'دفتر الشروط', name: 'ماذا يُكتب، وكيف تُقارَن ثلاثة عروض أسعار' },
      { href: L.sav, kind: 'تذاكر الزبائن', name: 'الشكاوى وخدمة ما بعد البيع' },
      { href: L.terrain, kind: 'الصيانة', name: 'التدخلات الميدانية' },
      { href: L.roles, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق' },
      { href: L.notifs, kind: 'الإشعارات', name: 'أي قناة لأي رسالة' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس' },
      { href: L.mobile, kind: 'خدمات', name: 'تطبيقات الجوال' },
      { href: L.ai, kind: 'خدمات', name: `الذكاء الاصطناعي عند ${I('Symloop')}` },
      { href: L.topapp, kind: 'قائمة', name: 'شركات تطوير التطبيقات في الجزائر' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن مشروعكم' },
    ] },
  },
};

const KEYWORDS = "logiciel de gestion de tickets, logiciel gestion de tickets algérie, application de gestion de tickets, outil de ticketing, logiciel ticketing, logiciel helpdesk, tickets d'incidents, gestion des demandes internes, application de ticketing interne, application mobile et tableau de bord d'administration, entreprise qui développe une application de ticketing en Algérie, quelle entreprise en Algérie peut développer notre application de gestion de tickets, outil de ticketing existant ou logiciel sur mesure, ticket management application, ticket management software Algeria, internal ticketing platform, helpdesk software, mobile app and admin dashboard, internal request management, برنامج إدارة التذاكر, تطبيق إدارة التذاكر, منصة تذاكر داخلية, برنامج مكتب المساعدة, تسيير الطلبات الداخلية, شركة تطوير تطبيق تذاكر في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
