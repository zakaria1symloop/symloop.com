import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association.mjs';

const SLUG = 'application-de-vote-en-ligne-algerie-2027-creer-plateforme-vote-sondage-entreprise-association';
const FIGURES = ['balance', 'tamis', 'vitrine', 'parcours', 'etagere'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  cyber: '/entreprises-cybersecurite-algerie/',
  saasList: '/developpement-saas-algerie/',
  sms: '/api-sms-algerie/',
  asso: '/blog/site-web-pour-association-algerie-2027-adherents-cotisations-evenements-logiciel-de-gestion/',
  syndic: '/blog/logiciel-syndic-copropriete-algerie-2027-application-residents-appels-de-charges-reclamations/',
  club: '/blog/logiciel-club-de-sport-algerie-2027-application-club-sportif-equipes-convocations-matchs-licences/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  intranet: '/blog/comment-creer-un-intranet-d-entreprise-en-algerie-2027-notes-de-service-documents-annuaire-demandes-internes-recherche-accuse-de-lecture/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  encheres: '/blog/site-d-encheres-en-ligne-algerie-2027-creer-plateforme-application-lots-mises-minuteur-preuves/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  iaapp: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  // official pages, read on 25 December 2026
  cnil: 'https://www.cnil.fr/fr/recommandation-vote-electronique',
  belenios: 'https://www.belenios.org/faq.html',
  helios: 'https://vote.heliosvoting.org/faq',
  lime: 'https://www.limesurvey.org/manual/Set_up_an_anonymous_survey',
  sdc: 'https://analysisfunction.civilservice.gov.uk/policy-store/statistical-disclosure-control-for-tables-produced-from-surveys/',
  nist: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
  pgsys: 'https://www.postgresql.org/docs/current/ddl-system-columns.html',
  wcag: 'https://www.w3.org/TR/WCAG22/',
};

const CONTENT = {
  fr: {
    kind: 'Vote et sondage · Association, entreprise, copropriété · Algérie · 2027',
    title: 'Application de vote en ligne en Algérie (2027) : créer une plateforme de vote ou de sondage dont personne ne conteste la liste',
    dek: 'N’importe quel formulaire sait compter. Ce qui casse un vote, c’est de ne plus savoir qui avait le droit de voter, à quelle date la liste a été fermée, par quelle règle on gagne, et ce que l’organisation a pu voir. Voici comment on construit une application qui répond à ces quatre questions avant le premier bulletin.',
    publishedAt: 'Décembre 2026', readTime: '27 min de lecture', author: 'Symloop', about: ['Application de vote en ligne', 'Application de vote', 'Logiciel vote en ligne', 'Plateforme de vote en ligne', 'Système de vote en ligne', 'Vote en ligne association', 'Vote en ligne assemblée générale', 'Vote en ligne entreprise', 'Application sondage', 'Logiciel de sondage', 'Sondage interne entreprise', 'Vote en ligne Algérie'],
    intro: [
      `**Une application de vote en ligne vaut la peine quand quelqu’un pourrait contester le résultat.** Personne ne conteste le décompte : une machine additionne très bien. On conteste la liste, la règle et le secret. C’est là que se joue tout le projet.`,
      `Vous présidez une association, une fédération, un club ou un ordre professionnel, et l’assemblée approche. Ou vous dirigez les ressources humaines et vous voulez des réponses honnêtes. Ou vous gérez une copropriété, une coopérative. Ou vous voulez vendre un logiciel de vote ou de sondage à des organisations. Cette page est pour vous.`,
      `**Pour la date d’un anniversaire ou une question à main levée, un formulaire gratuit suffit.** Prenez-le, vous n’avez pas besoin de nous. Cette page ne parle pas non plus des élections politiques. Elle parle des votes d’une organisation dont le résultat peut être discuté le lendemain. Les personnes et les nombres des exemples sont inventés pour le calcul. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Le lendemain matin : 71 contre 67, et neuf personnes à la porte', body: [
        `L’association a voté hier soir. Deux propositions, 138 bulletins. La proposition A obtient 71 voix, la proposition B en obtient 67. Applaudissements, photo, tout le monde rentre.`,
        `Ce matin, un message arrive. Neuf personnes sont entrées sans que leur nom soit vérifié. Il y avait du monde, il faisait chaud, on a dit « allez-y ». Deux d’entre elles auraient quitté l’association l’an dernier. Pour les autres, personne ne sait.`,
        `Le premier réflexe est de recompter. On recompte. Toujours 71 et 67. **Le décompte était juste, et le résultat est quand même perdu.** Car la vraie question n’est pas « combien ? ». C’est « qui ? ».`,
        `**Faites glisser le curseur : combien de bulletins contestés cette avance peut-elle supporter ?**`,
      ], visual: 'balance', after: [
        `L’écart est de 71 − 67 = 4 voix. Si trois bulletins sont douteux, A reste devant même dans le pire des cas. À quatre, l’égalité devient possible. À partir de cinq, B pourrait être en tête. Avec neuf, 71 − 9 = 62 : plus personne ne peut annoncer un résultat certain.`,
        `Et on ne peut pas retirer les neuf bulletins. Ils sont dans une boîte secrète, mélangés aux autres. Personne ne peut dire lesquels ce sont. **C’est le prix du secret : un doute se règle à la porte, jamais au dépouillement.**`,
      ] },
      { heading: 'Quatre décisions à prendre avant le premier bulletin', body: [
        `Un vote se gagne ou se perd avant l’ouverture. Voici les quatre réponses que l’application doit garder, datées et signées, avant que quiconque puisse choisir.`,
      ], preOrdered: [
        `**Qui a le droit de voter ?** Une liste de personnes, pas un fichier de lignes.`,
        `**À quelle date cette liste a-t-elle été fermée ?** Une copie figée, que l’on ne modifie plus en silence.`,
        `**Par quelle règle gagne-t-on ?** Écrite, montrée aux votants, et que l’application refuse de changer après l’ouverture.`,
        `**Qui peut voir quoi, et quand ?** L’organisation, les scrutateurs, la personne qui gère le serveur, tout le monde.`,
      ], after: [
        `Le reste de cette page déplie ces quatre lignes. Si vous ne deviez en retenir qu’une chose, gardez celle-ci : **un bon système de vote en ligne rend la contestation inutile, parce que chaque question a déjà sa réponse.**`,
      ] },
      { heading: 'Qu’est-ce qu’une application de vote ? Quatre choses sous le même mot', body: [
        `**Une application de vote laisse chaque personne d’une liste s’exprimer une fois, applique une règle connue d’avance, et produit un résultat que d’autres peuvent vérifier.** Mais sous le mot « vote », on demande quatre choses très différentes. Trouvez la vôtre.`,
      ], list: [
        `**La question rapide.** Une date, un menu, un lieu. Pas de liste, pas de secret, pas d’enjeu. Un formulaire suffit : voyez [comment faire un formulaire en ligne](${L.formulaire}).`,
        `**Le sondage du personnel.** On ne cherche pas une personne gagnante, on cherche la vérité. Il faut protéger les petites équipes et montrer ensuite ce qui a été décidé. C’est le métier d’un logiciel de sondage.`,
        `**Le vote nominatif.** Tout le monde voit qui a choisi quoi, et c’est voulu : un conseil d’administration, un comité technique. Il faut une identité sûre et un procès-verbal clair. Le secret serait une erreur.`,
        `**Le scrutin secret avec un enjeu.** Un bureau à élire, des comptes à approuver, un projet à choisir. Il faut tout : la liste, la règle, le secret, la preuve. C’est le cœur de cette page.`,
      ], after: [
        `Beaucoup de projets se compliquent parce que l’on demande les quatre à la fois. Commencez par une seule famille. **Un sondage honnête et un scrutin secret ne se construisent pas de la même façon.**`,
      ] },
      { heading: 'Quand ne rien construire', body: [
        `Voici les cas où il vaut mieux garder votre argent.`,
      ], list: [
        `**Un petit groupe dans une seule salle.** Vingt mains levées, une personne qui compte, une autre qui vérifie. C’est rapide, visible, et personne ne doute.`,
        `**Un seul vote par an.** Si un outil existant et éprouvé couvre votre règle, utilisez-le. Créer un vote en ligne une fois par an ne justifie pas un logiciel à vous.`,
        `**Un enjeu élevé et personne d’indépendant pour contrôler.** Sans regard extérieur, même un bon logiciel laissera un soupçon. Trouvez d’abord cette personne.`,
        `**Une équipe qui n’a plus confiance dans sa direction.** Un logiciel ne répare pas cela. Un sondage de plus sera lu comme un piège.`,
      ], after: [
        `**Le bon moment, c’est quand trois signes se répètent :** plusieurs votes par an, des votants dispersés entre plusieurs villes, et une discussion sur la liste à chaque fois. Si votre besoin est surtout de tenir le fichier des adhérents et les cotisations, commencez par [le site et le logiciel d’une association](${L.asso}). Le vote viendra s’y brancher.`,
      ] },
      { heading: 'La liste : une ligne par personne, puis une copie figée', body: [
        `Ouvrons le fichier des adhérents de notre association. Il a 214 lignes. On y trouve 168 personnes à jour, 23 en retard de cotisation, 7 arrivées après la fermeture de la liste, 5 qui sont parties, et 11 doublons : quelqu’un saisi deux fois, « Benali K. » et « Karim Benali ».`,
        `La règle de cette association, inventée pour l’exemple, demande que les votants représentent au moins deux tiers de la liste. **Laissez des groupes dans la liste, ou retirez-les, et regardez si 138 bulletins suffisent.**`,
      ], visual: 'tamis', after: [
        `Sur les 168 personnes à jour, il faut 112 votants. Sur les 203 personnes réelles, il en faut 136 : le vote passe, de deux voix. Sur les 214 lignes, il en faut 143, et le vote est nul. **Onze doublons suffisent à annuler une assemblée où personne n’a triché.**`,
        `Voici donc le travail de l’application, avant l’ouverture :`,
      ], ordered: [
        `**Rapprocher les doublons.** Même numéro d’adhérent, même téléphone, noms proches. Le logiciel propose, une personne décide.`,
        `**Afficher la règle à côté de chaque nom.** « À jour », « en retard depuis mars », « arrivée après la date ». Pas un simple oui ou non.`,
        `**Ouvrir une période de correction.** Chaque personne vérifie sa propre ligne et demande une rectification, jusqu’à une date connue.`,
        `**Fermer, puis figer une copie.** Cette copie est datée. Le fichier vivant continue sa vie à côté, il ne touche plus au vote.`,
        `**Laisser chaque correction visible.** Qui a corrigé, quand, pourquoi, et qui a approuvé. C’est le principe du [journal que l’on ne réécrit pas](${L.roles}).`,
      ] },
      { heading: 'Voter pour quelqu’un d’autre : les procurations', body: [
        `Une personne malade confie sa voix à une autre. C’est normal. Et c’est aussi une source de disputes, quand la procuration arrive sur un papier froissé, à la dernière minute.`,
      ], list: [
        `**Un maximum par personne.** Vos statuts le fixent, l’application le fait respecter. À la procuration de trop, elle dit non, à tout le monde de la même façon.`,
        `**Donnée avant l’ouverture.** Par la personne absente elle-même, avec sa propre vérification. Jamais par celle qui va en profiter.`,
        `**Confirmée aux deux.** L’une reçoit « vous avez confié votre voix », l’autre « vous portez deux voix, la vôtre et une autre ».`,
        `**Annulable, jusqu’au moment où elle a servi.** La personne guérit et veut voter elle-même : la procuration tombe. Si la voix est déjà dans la boîte, elle ne ressort plus, et l’écran le dit.`,
        `**Écrite dans le procès-verbal.** Le nombre, jamais le choix.`,
      ] },
      { heading: 'Quand une voix pèse plus qu’une autre', body: [
        `Dans une copropriété, une coopérative ou une société, on vote parfois avec des parts, des lots, des tantièmes. Le calcul est simple. Le danger est ailleurs.`,
      ], list: [
        `**Le poids vient du registre.** L’application le lit dans la copie figée de la liste. Personne ne le tape au guichet le jour du vote.`,
        `**Chaque personne voit son poids avant de voter.** Une erreur découverte ce jour-là se corrige. Découverte au résultat, elle devient un conflit.`,
        `**Un poids rare trahit son propriétaire.** Si une seule personne détient 137 parts et que le résultat augmente de 137, tout le monde sait ce qu’elle a choisi. Un résultat pondéré n’est donc pas toujours secret.`,
        `**Dites-le avant.** Publiez seulement le total final, jamais un décompte par poids. Et si le secret reste impossible, écrivez-le : c’est plus honnête qu’une promesse.`,
      ], after: [
        `Pour les charges, les réclamations et la vie de l’immeuble entre deux assemblées, voyez [le logiciel de syndic](${L.syndic}).`,
      ] },
      { heading: 'Le quorum, visible par tous', body: [
        `Rien n’énerve plus qu’une réunion de trois heures annulée à la fin. Le quorum doit être un chiffre que l’on voit monter, pas une annonce.`,
        `L’écran montre trois choses : la taille de la liste figée, le nombre de personnes qui ont voté, et le nombre qu’il faut atteindre. Rien d’autre. Ni tendance, ni résultat partiel.`,
        `Décidez aussi d’avance ce que l’on compte. Les procurations ? Les bulletins blancs ? Les personnes présentes qui n’ont pas voté ? **Deux lectures du mot « présent » donnent deux quorums, et l’on ne choisit pas la bonne lecture après coup.**`,
        `Si le quorum risque de manquer, l’application relance les personnes qui n’ont pas encore voté, une ou deux fois, avec un message court. Le bon canal dépend du moment : voyez [push, SMS ou WhatsApp](${L.notif}).`,
      ] },
      { heading: 'Prouver que c’est la bonne personne', body: [
        `Un lien public que l’on transmet dans un groupe, c’est une porte ouverte. Il faut relier chaque entrée à une ligne de la liste. Aucun moyen n’est parfait. Voici ce que chacun arrête, et ce qu’il laisse passer.`,
      ], list: [
        `**Un lien personnel, envoyé à une seule personne.** Il arrête le lien partagé dans un groupe et le double vote. Il n’arrête pas quelqu’un qui le transfère, ou qui lit la messagerie d’un proche.`,
        `**Un code par SMS.** Il montre que la personne tient le téléphone inscrit. Il n’arrête ni une carte SIM reprise, ni un code que l’on dicte à voix haute. Le NIST, l’institut américain des normes, classe [le code par réseau téléphonique parmi les moyens à usage restreint](${L.nist}) et demande de proposer une autre voie.`,
        `**Un code par e-mail.** Pratique pour une équipe au bureau. Il vaut ce que vaut la boîte de réception.`,
        `**Un numéro d’adhérent ou un badge.** Utile en plus. Seul, il ne prouve rien : un numéro se lit sur une carte et se devine.`,
        `**Une personne qui vérifie une pièce, à une table.** Le moyen le plus ancien. Il reste excellent dans une salle.`,
      ], after: [
        `**Pour un vote avec enjeu, combinez deux moyens différents :** un lien personnel et un code, par exemple. Le détail des codes, de leurs échecs et de la fraude est dans [la connexion par code SMS ou WhatsApp](${L.otp}).`,
      ] },
      { heading: 'Un téléphone pour trois, pas de smartphone, et le papier', body: [
        `Votre liste contient des gens réels. Le père, la mère et la fille sont adhérents, avec un seul numéro. Un ancien a changé d’opérateur. Une adhérente n’a qu’un téléphone à touches.`,
      ], list: [
        `**Plusieurs personnes, un même numéro.** Le code ouvre un écran avec leurs noms. Chacune prend sa ligne et vote à son tour, avec une seconde question que les autres ne connaissent pas forcément. Le procès-verbal note combien de numéros sont partagés.`,
        `**Un numéro qui a changé.** La correction se fait avant la fermeture de la liste, avec une vérification par une personne. Après, on passe par le point de vote. Sinon, un simple changement de numéro permet de voter à la place d’un autre.`,
        `**Une tablette dans la salle.** Une personne aide à démarrer, puis se place de l’autre côté de l’écran. Elle ne voit pas le choix. Un simple carton autour de la tablette fait très bien le travail.`,
        `**Le papier et le numérique ensemble.** Une seule liste d’émargement pour les deux. Avant de remettre un bulletin de papier, on marque « vote sur papier » dans l’application, et le lien de la personne s’éteint à la même seconde. Si la salle n’a plus de réseau, une seule table garde la liste, et le vote en ligne est fermé avant.`,
      ], after: [
        `**Demandez à chaque personne comment elle veut voter, avant le jour du vote.** Vous saurez combien de tablettes et de tables il faut, et personne ne sera oublié.`,
      ] },
      { heading: 'Le secret : deux boîtes, et rien entre les deux', body: [
        `Dans un vote en papier, la liste d’émargement est sur la table et le bulletin tombe dans l’urne. L’une sait qui est venu. L’autre sait ce qui a été choisi. Rien ne les relie. Une bonne plateforme de vote en ligne fait exactement pareil.`,
        `**Choisissez qui regarde, et voyez quelles vitres sont claires.**`,
      ], visual: 'vitrine', after: [
        `La boîte des noms dit qui a voté. La boîte des bulletins contient des choix, sans nom, sans heure exacte, sans numéro d’ordre. **La vitre du milieu, « qui a choisi quoi », reste dépolie pour tout le monde.**`,
        `Un cas mérite d’être dit franchement : la personne qui gère le serveur. Si l’application est mal construite, elle peut ouvrir deux vitres de plus, le résultat partiel et le choix de chacun. Aucune phrase sur un écran ne l’empêche. Seule la construction l’empêche, et un contrôle par quelqu’un d’autre le prouve.`,
        `Méfiez-vous du mot « anonyme » sur un écran. Un outil peut enregistrer, sur une même ligne, le numéro de la personne et son choix, puis cacher le nom à l’affichage. Ce n’est pas un secret, c’est un rideau : quiconque ouvre la base lit tout.`,
        `Et même deux boîtes séparées peuvent parler :`,
      ], ordered: [
        `**L’heure.** Si l’émargement dit 18 h 42 et le bulletin aussi, on les remet ensemble. LimeSurvey, un outil de sondage connu, conseille de [couper la date, l’adresse IP et les durées](${L.lime}) pour cette raison.`,
        `**L’ordre.** La douzième personne et le douzième bulletin. On mélange donc les bulletins avant l’ouverture.`,
        `**Les journaux techniques.** Une adresse, une erreur, un outil de mesure d’audience : le choix ne doit apparaître dans aucun d’eux.`,
        `**Le résultat partiel.** Si le compteur passe de 40 à 41 pendant que quelqu’un vote devant vous, vous savez. Donc aucun résultat avant la clôture, pour personne.`,
      ] },
      { heading: 'Des clés partagées, pour que personne n’ouvre seul', body: [
        `Les bulletins peuvent être chiffrés dès le téléphone. Il faut alors une clé pour ouvrir la boîte. Si une seule personne la tient, tout repose sur elle. On partage donc la clé entre plusieurs personnes : la présidence, une scrutatrice, un représentant de l’autre liste.`,
        `**Choisissez un seuil, par exemple deux sur trois.** Personne n’ouvre seul, et une clé perdue ne tue pas le vote. Car une clé perdue l’est vraiment. Belenios, un système publié par des chercheurs, prévient que [personne ne peut la récupérer](${L.belenios}).`,
        `Faites un essai d’ouverture avec les vraies personnes et leurs vraies clés, avant le vrai vote. C’est là que l’on découvre la clé restée sur un ancien ordinateur.`,
      ] },
      { heading: 'Ce qu’un vote à distance ne peut pas promettre', body: [
        `Soyons francs. Aucun système à distance n’empêche quelqu’un de se tenir derrière l’épaule de la personne qui vote. Un isoloir, si.`,
      ], list: [
        `**Une réponse connue : pouvoir revoter.** Seul le dernier bulletin compte. On vote devant un proche insistant, puis on recommence, seul. Belenios le propose et le présente comme [une protection modérée](${L.belenios}), pas comme une solution complète.`,
        `**Mais revoter a une condition.** Pour remplacer un bulletin, il faut savoir lequel. Avec deux boîtes simples et sans lien, c’est impossible. Il faut un protocole chiffré, conçu pour cela. Choisissez donc : un vote unique et simple, ou un revote avec un protocole publié. Ne laissez personne vous promettre les deux sans expliquer comment.`,
        `**Une salle de vote reste ouverte.** Même une heure, même une table. Elle offre un endroit calme à qui n’en a pas chez soi.`,
        `**Pour un enjeu élevé, un protocole connu et un audit indépendant.** Jamais un chiffrement inventé par une équipe, la nôtre comprise. Les auteurs de Helios, un autre système publié, écrivent que le vote en ligne convient [quand on ne s’attend pas à une grande tentative de fraude ou de pression](${L.helios}).`,
      ], after: [
        `Un bon repère public existe en France. La CNIL, l’autorité française des données, a mis à jour en avril 2026 [sa recommandation sur le vote électronique](${L.cnil}). Elle classe les scrutins secrets en trois niveaux de risque et met l’accent sur une expertise indépendante avant la première utilisation. C’est une référence technique française, pas une règle qui s’applique en Algérie. Mais ses questions sont bonnes, et vous pouvez les poser à n’importe quelle société.`,
      ] },
      { heading: 'Le reçu : « mon bulletin est dans la boîte »', body: [
        `Une personne vote, l’écran dit « merci ». Est-ce que c’est parti ? Elle doute, elle appelle, elle recommence. Donnez-lui un reçu.`,
        `Le reçu est un numéro tiré au hasard. Après la clôture, l’application publie la liste de tous les numéros présents dans la boîte. Chaque personne y cherche le sien. **Il est là : le bulletin est arrivé. Il n’y est pas : elle le dit, preuve en main.**`,
        `Le reçu ne doit jamais montrer le choix. S’il le montrait, on pourrait le vendre, ou quelqu’un pourrait l’exiger : « prouve-moi que tu as voté pour moi ». Et dans la base, le numéro du reçu ne doit pas être rangé à côté d’un choix lisible. Sinon, qui connaît votre numéro connaît votre vote.`,
        `Un numéro simple prouve la présence. Il ne prouve pas que le contenu a été compté tel quel. Pour cela, il faut un système vérifiable de bout en bout. Chez Helios, par exemple, le numéro de suivi est [une empreinte du vote chiffré](${L.helios}). Dites clairement à vos votants lequel des deux vous offrez.`,
      ] },
      { heading: 'La règle : cent personnes, trois gagnants et une absence de décision', body: [
        `Une entreprise demande à 100 employés de choisir un projet : une cantine, une navette ou une salle de repos. Leurs avis ne changeront pas. 38 préfèrent la cantine, puis la salle de repos, puis la navette. 33 préfèrent la navette, puis la salle de repos, puis la cantine. 29 préfèrent la salle de repos, puis la navette, puis la cantine.`,
        `**Ouvrez une porte après l’autre, et regardez qui gagne.**`,
      ], visual: 'parcours', after: [
        `Le plus de voix : la cantine, avec 38. Deux tours : la salle de repos est éliminée, ses 29 voix vont à la navette, 33 + 29 = 62, et la navette gagne contre 38. Chaque personne coche ce qu’elle accepte, ici ses deux premiers choix : la salle de repos obtient 100. Majorité absolue en un seul tour : il faut 51 voix, il en manque 13, et rien n’est décidé.`,
        `**Mêmes personnes, mêmes avis, trois gagnants et une absence de décision.** Aucune de ces règles n’est fausse. Ce qui est faux, c’est de choisir la règle après avoir vu les bulletins.`,
        `Donc la règle s’écrit avant, elle s’affiche sur l’écran de vote, et l’application refuse de la modifier après l’ouverture. Même à la demande de la présidence. Surtout à la demande de la présidence.`,
      ] },
      { heading: 'Le bulletin blanc, l’égalité, la participation minimale', body: [
        `Trois petites lignes, faciles à oublier dans un règlement. Ce sont elles qui ouvrent les disputes.`,
      ], list: [
        `**Le bulletin blanc.** Compte-t-il dans le quorum ? Compte-t-il dans la majorité ? Avec 100 votants et 10 blancs, la majorité absolue est à 51 ou à 46, selon la réponse.`,
        `**L’égalité.** Nouveau tour, voix prépondérante de la présidence, tirage au sort devant témoins, ou statu quo. Une seule ligne, choisie avant.`,
        `**La participation minimale.** Que se passe-t-il si trop peu de gens votent ? Une prolongation, une deuxième date, un seuil plus bas ? Dites-le maintenant.`,
        `**Le nombre de choix.** Si l’on élit cinq personnes, peut-on en cocher trois ? L’écran doit empêcher d’en cocher six, et accepter trois si la règle l’accepte.`,
      ], after: [
        `**Faites relire cette page de règles par votre avocat ou votre avocate, avec vos statuts.** Un vote à distance n’est valable que si vos textes et les règles qui s’appliquent à vous l’acceptent. C’est à vérifier avant, pas après. Nous construisons le logiciel, nous ne donnons pas cet avis.`,
      ] },
      { heading: 'L’écran du bulletin, au doigt et sans piège', body: [
        `Quelqu’un ouvre le lien dans le bus, au soleil, avec un pouce. L’écran doit être juste, au sens propre.`,
      ], list: [
        `**L’ordre des candidatures.** Le premier nom attire l’œil. Tirez l’ordre au sort pour chaque personne, ou gardez un ordre fixe, et dites lequel.`,
        `**Des photos de même taille,** même cadrage, même longueur de texte. Un portrait de studio à côté d’un carré gris, c’est déjà un choix.`,
        `**Une question à la fois.** Puis un écran de confirmation : « Vous avez choisi ceci. Envoyer, ou revenir ».`,
        `**« Blanc » est un vrai choix,** avec un bouton de la même taille que les autres. Pas une case vide que l’on interprète.`,
        `**L’arabe et le français à égalité.** Même contenu, relu par la même personne. En arabe, tout l’écran s’inverse, pas seulement le texte.`,
        `**Lisible par tout le monde.** De grands caractères, un écran qu’un lecteur vocal sait lire, des boutons larges. La norme WCAG 2.2 demande [des cibles d’au moins 24 pixels sur 24 et un contraste minimal du texte](${L.wcag}). Visez plus grand : ici, une erreur de doigt est une erreur de vote.`,
      ], after: [
        `Faites essayer l’écran à la personne la plus âgée de votre liste. Sans l’aider. Là où elle s’arrête, il y a un défaut.`,
      ] },
      { heading: 'Le réseau tombe pile à ce moment-là', body: [
        `La personne touche « Envoyer ». La barre tourne. Le réseau disparaît. A-t-elle voté ? Elle touche encore, trois fois.`,
        `**Trois touches doivent faire un seul bulletin.** Le téléphone donne à l’envoi un numéro, une fois pour toutes. Il renvoie autant de fois qu’il faut avec le même numéro. Le serveur accepte le premier et répond aux suivants : « déjà reçu, voici votre reçu ».`,
        `Et l’écran ne dit « reçu » que si le serveur l’a dit. Tant que ce n’est pas le cas, il affiche « pas encore envoyé, nous réessayons ». Jamais un faux succès.`,
        `Une différence importante avec d’autres applications : ici, on ne garde pas un vote dans le téléphone pour l’envoyer demain. Après la clôture, il ne compterait plus, et la personne croirait avoir voté. L’heure limite s’affiche donc en grand. La mécanique générale est expliquée dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Ouvrir, fermer, et noter ce qui arrive entre les deux', body: [
        `L’heure du vote est celle du serveur, pas celle du téléphone. Un appareil en avance de six minutes ne ferme rien. Ce sujet ressemble aux dernières secondes d’une vente : voyez [les enchères et l’horloge du serveur](${L.encheres}).`,
      ], list: [
        `**L’ouverture se fait devant témoins.** Ils voient une boîte vide : zéro bulletin, zéro nom marqué.`,
        `**La clôture a une règle écrite.** À 20 h 00, qui a déjà ouvert son bulletin peut-il finir ? Choisissez, par exemple « envoi reçu avant 20 h 00 », et affichez-le.`,
        `**Une prolongation laisse une trace.** Qui l’a décidée, à quelle heure, pour quelle raison. Elle s’applique à tout le monde et figure au procès-verbal.`,
        `**Un cahier d’incidents.** « 18 h 10, SMS en retard chez un opérateur, douze personnes rappelées. » Écrit sur le moment, il désamorce les reproches du lendemain.`,
        `**Quelqu’un surveille.** Un nom, un téléphone, pendant toute l’ouverture. Les questions arrivent au début et dans les dix dernières minutes.`,
      ] },
      { heading: 'Le dépouillement et le procès-verbal', body: [
        `La clôture sonne. Les scrutateurs apportent leurs clés, la boîte s’ouvre, le total s’affiche. L’application prépare alors un document que tout le monde peut lire.`,
      ], list: [
        `**La règle, telle qu’elle était écrite avant.** Avec la date de son dernier changement.`,
        `**La liste :** taille, date de fermeture, nombre de corrections.`,
        `**Les nombres :** votants, bulletins, blancs, procurations, quorum. Le nombre de personnes marquées doit être égal au nombre de bulletins. Sinon, on s’arrête et on cherche.`,
        `**Les incidents et les prolongations,** recopiés du cahier.`,
        `**Le résultat,** et les signatures.`,
      ], after: [
        `À côté du PDF, un fichier exportable contient tous les bulletins, sans nom et mélangés. **Une autre personne, avec un autre outil, doit pouvoir recompter et trouver la même chose.** Si votre fournisseur refuse cet export, demandez pourquoi.`,
        `Enfin, tout ne se garde pas. Le procès-verbal reste. Les codes, les liens et les téléphones s’effacent. Les bulletins et l’émargement partent à une date fixée d’avance, une fois le délai de contestation passé. Et l’on efface aussi les copies de sauvegarde, sinon rien n’est effacé.`,
      ] },
      { heading: 'Le sondage interne : une équipe de trois n’est jamais anonyme', body: [
        `Changeons de sujet : un sondage interne d’entreprise. 96 employés répondent, tous. L’écran promettait l’anonymat. La direction ouvre le résultat par équipe. Une équipe compte trois personnes, et sa note est très basse. Tout le monde sait qui a parlé.`,
        `La solution s’appelle le groupe minimum : en dessous d’un nombre, on n’affiche rien. **Faites varier ce nombre, et regardez bien ce qui se passe à quatre.**`,
      ], visual: 'etagere', after: [
        `À quatre, une seule équipe est trop petite : celle de trois. On la couvre. Mais le total est connu, et les sept autres équipes aussi. 96 − 93 = 3 : une soustraction, et l’équipe cachée réapparaît. **On couvre donc aussi la suivante, l’équipe de quatre.** Il reste un mélange de sept personnes, que l’on ne peut plus séparer.`,
        `Les statisticiens connaissent bien ce piège. Le service statistique du gouvernement britannique parle de [suppressions secondaires](${L.sdc}) : on masque d’autres cases pour que la première ne se retrouve pas par soustraction.`,
        `Demandez au logiciel de faire cela tout seul. Une personne pressée oubliera.`,
      ] },
      { heading: 'Des filtres, des phrases, et la suite', body: [
        `Le groupe minimum ne suffit pas toujours. Voici les autres façons de reconnaître quelqu’un sans le vouloir.`,
      ], list: [
        `**Croiser les filtres.** Équipe de 22, femmes, plus de dix ans d’ancienneté : il reste une personne. La limite s’applique donc au croisement, pas seulement à l’équipe.`,
        `**Les commentaires libres.** On reconnaît un collègue à une tournure, à une langue, à une anecdote. Prévenez avant d’écrire, et montrez des thèmes plutôt que des citations.`,
        `**Les questions qui penchent.** « Êtes-vous satisfait de notre belle nouvelle cantine ? » n’est pas une question. Préférez : « Comment trouvez-vous la cantine ? », avec une réponse « je n’y vais pas ».`,
        `**Trop de questions.** Cinq courtes valent mieux que quarante. À la vingtième, on risque de cocher au hasard.`,
        `**Le silence après.** C’est le plus grave. Montrez dans la semaine ce que vous avez lu, ce que vous changez, et ce que vous ne changerez pas. **Un sondage sans suite apprend aux gens à ne plus répondre.**`,
      ], after: [
        `Une application de sondage trouve souvent sa place dans [l’intranet de l’entreprise](${L.intranet}), là où les gens vont déjà. Gardez seulement les réponses à part, pour que le nom de la session ne les suive pas.`,
      ] },
      { heading: 'L’IA lit des phrases, elle ne compte pas des voix', body: [
        `Deux cents commentaires en arabe, en français et en darja, souvent les trois dans la même phrase. Là, l’IA aide vraiment.`,
      ], list: [
        `**Regrouper par thème, avec le nombre.** « Horaires de la navette : 34 commentaires. » Et la personne qui lit peut vérifier le regroupement.`,
        `**Traduire** sans perdre le sens d’une expression.`,
        `**Repérer une question qui penche,** avant l’envoi du sondage.`,
        `**Signaler un commentaire qui identifie quelqu’un,** pour qu’une personne le reformule avant de le montrer.`,
      ], after: [
        `**Trois choses qu’elle ne doit jamais faire :** deviner qui a écrit un commentaire, prédire comment quelqu’un va voter, ou compter des bulletins. Une addition suffit, et elle se vérifie. Pour des réponses sensibles, l’IA peut tourner sur vos propres serveurs. Voyez [mettre de l’IA dans une application](${L.iaapp}) et [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Cinq nombres qui disent si cela marche', body: [
        `Regardez-les après chaque vote, et comparez-les au précédent.`,
      ], preOrdered: [
        `**La participation,** calculée sur la liste figée. Pas sur le fichier de 214 lignes.`,
        `**Les personnes bloquées à la porte et aidées avant la clôture.** Si dix sont bloquées et dix ont voté, le système fonctionne. Si deux sont restées dehors, cherchez pourquoi.`,
        `**Les bulletins contestés après coup.** L’objectif est zéro, puisque les doutes sont réglés à l’entrée.`,
        `**Le temps entre la clôture et la publication du procès-verbal.** Plus il est long, plus les rumeurs s’installent.`,
        `**Les corrections de liste avant la fermeture.** Beaucoup au premier vote, c’est bon signe : on nettoie. Beaucoup au troisième, le fichier n’est pas tenu.`,
      ] },
      { heading: 'Pour votre organisation, ou à vendre à d’autres', body: [
        `Après un vote réussi, une fédération voisine demande le même outil. Faut-il vendre votre logiciel de vote en ligne ? Oui, peut-être. Mais c’est un second projet.`,
      ], list: [
        `**Chaque organisation est séparée.** Ses listes, ses scrutateurs, ses clés. Une erreur d’affichage entre deux clients, et c’est la fin de la confiance. Voyez [un SaaS avec des clients bien séparés](${L.multi}).`,
        `**La règle devient un réglage.** Quorum, blancs, poids, procurations, tours. Chaque réglage est une combinaison de plus à tester.`,
        `**Vous devenez la personne qui gère le serveur.** Vos clients vous demanderont ce que vous pouvez voir. Préparez une réponse vraie, courte, et vérifiable.`,
        `**Les votes tombent en même temps.** Les assemblées peuvent se concentrer sur quelques semaines, parfois le même soir.`,
        `**Choisissez un premier métier.** Les clubs, les copropriétés ou les entreprises. Un club, par exemple, a déjà ses licences et ses équipes : voyez [le logiciel de club de sport](${L.club}).`,
      ] },
      { heading: 'Avancer par étapes, avec une preuve à chaque fois', body: [
        `Un logiciel de vote ne se juge pas à une démonstration. Il se juge à ce que vous avez vérifié vous-même.`,
      ], preOrdered: [
        `**Un vote pour rire, avec la vraie liste.** « Thé ou café ? » Preuve : tout le monde a voté une fois, et un recomptage à la main donne le même nombre.`,
        `**La liste.** Preuve : les doublons sont trouvés, la copie est figée, et une correction tardive laisse une trace visible.`,
        `**La porte.** Preuve : un lien transféré, un numéro partagé et une personne sans smartphone, tous les trois traités devant vous.`,
        `**Le secret.** Preuve : quelqu’un d’extérieur ouvre la base et les journaux, avec tous les droits, et ne peut pas relier un nom à un choix.`,
        `**La coupure.** Preuve : mode avion au moment d’envoyer, trois touches, un seul bulletin.`,
        `**L’ouverture à plusieurs clés.** Preuve : une clé manque, et la boîte s’ouvre selon le seuil prévu, ou pas du tout.`,
        `**Un vrai vote, à petit enjeu.** Puis seulement l’assemblée.`,
      ], after: [
        `**Si la première étape révèle que votre liste est fausse, vous avez déjà gagné quelque chose.** Vous l’auriez découvert le lendemain de l’assemblée.`,
      ] },
      { heading: 'De quoi l’application est faite', body: [
        `Voici les pièces, en mots simples, pour lire une offre sans être technicien.`,
      ], list: [
        `**Une page web pour voter.** Elle s’ouvre depuis un lien, sans rien installer. Pour un vote une fois par an, c’est presque toujours le bon choix.`,
        `**Une application mobile,** si vos membres l’utilisent déjà pour autre chose, ou si vous sondez souvent. Voyez [notre travail sur les applications](${L.mobile}).`,
        `**Un espace d’organisation :** la liste, la règle, les relances, les incidents.`,
        `**Un espace pour les scrutateurs,** avec leurs clés, séparé du précédent.`,
        `**Un serveur** qui dit l’heure, tient les deux boîtes et refuse ce qui n’est pas permis.`,
        `**Un envoi de SMS et d’e-mails** qui montre ce qui est arrivé, pas seulement ce qui est parti.`,
      ], after: [
        `La sécurité générale, mots de passe, mises à jour, accès, suit les règles de [toute application bien protégée](${L.secu}).`,
      ] },
      { heading: 'À transmettre à votre informaticien ou informaticienne', body: [
        `Dix points précis, à opposer à toute proposition technique.`,
      ], list: [
        `**Une contrainte d’unicité dans la base :** un scrutin, une personne, une seule marque. Pas une vérification dans le code, que deux requêtes simultanées contournent.`,
        `**La marque et le bulletin s’écrivent ensemble, ou pas du tout.** Une seule transaction. Sinon une panne laisse un nom sans bulletin, ou l’inverse.`,
        `**Mais rien ne doit les relier ensuite.** Attention, la base se souvient : PostgreSQL garde sur chaque ligne [l’identifiant de la transaction qui l’a écrite](${L.pgsys}). Deux lignes écrites ensemble portent le même. Réécrivez les bulletins dans un ordre tiré au sort avant l’ouverture, et pensez aux journaux de la base et aux sauvegardes.`,
        `**Des identifiants aléatoires** pour les bulletins et les reçus. Jamais 1, 2, 3.`,
        `**Une requête que l’on peut répéter.** Une clé d’envoi unique, vérifiée côté serveur, et la même réponse à chaque répétition.`,
        `**Aucun choix dans une adresse, un journal, un outil d’erreurs ou d’audience.** Cherchez-le vous-même après un vote d’essai.`,
        `**L’heure du serveur,** seule référence pour ouvrir et fermer.`,
        `**Un essai de charge sur les deux moments chauds :** l’ouverture et les dix dernières minutes. Les SMS aussi.`,
        `**Des essais à deux appareils** pour la même personne, à la même seconde, dont un sans réseau.`,
        `**Lisez avant d’inventer.** Belenios et Helios publient leur protocole et leur code. Étudiez-les, et partez de là pour tout scrutin secret à enjeu.`,
      ] },
      { heading: 'Une page à remplir, puis à envoyer', body: [
        `Recopiez ces lignes, complétez-les, et envoyez le même texte à chaque société.`,
      ], preOrdered: [
        `**Notre type de vote :** sondage, vote nominatif, ou scrutin secret avec enjeu.`,
        `**Notre liste :** nombre de lignes, nombre de personnes, qui la tient, date de fermeture.`,
        `**Qui a le droit de voter,** et les cas limites : retard, arrivée tardive, départ.`,
        `**Notre règle :** décompte, quorum, blancs, égalité.`,
        `**Procurations et poids :** maximum, date limite, registre d’origine.`,
        `**Comment nos membres peuvent prouver leur identité,** et combien n’ont pas de smartphone.`,
        `**Qui tient les clés,** et combien il en faut pour ouvrir.`,
        `**Ce que l’organisation ne doit jamais voir.**`,
        `**Les langues,** et la taille du texte.`,
        `**Ce que l’on garde, ce que l’on efface, et quand.**`,
        `**La première preuve demandée :** un vote sans enjeu, avec la vraie liste, recompté à la main.`,
      ], after: [
        `Pour comparer ensuite les réponses, voyez [le cahier des charges et trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de vote en Algérie', body: [
        `Cette page ne donne aucun classement. Disons-le franchement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une application de vote.** Voici des listes avec leurs sources, pour savoir qui appeler.`,
      ], list: [
        `**Pour une plateforme reliée à votre fichier de membres :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Pour une application iPhone et Android :** les [entreprises de développement d’applications](${L.topApp}).`,
        `**Pour l’audit indépendant du secret :** les [entreprises de cybersécurité](${L.cyber}). Prenez une autre société que celle qui construit.`,
        `**Pour vendre l’outil à d’autres organisations :** le [développement de SaaS](${L.saasList}).`,
        `**Pour l’envoi des codes :** les [services de SMS](${L.sms}).`,
      ], after: [
        `Puis posez ces sept questions à chacune, et à nous aussi.`,
      ], ordered: [
        `**« Montrez-moi la base après un vote d’essai. Où est écrit mon choix, et à côté de quoi ? »**`,
        `**« Avec tous les droits sur le serveur, que pouvez-vous lire pendant le vote ? »**`,
        `**« Importez ma liste de 214 lignes. Combien de personnes trouvez-vous ? »**`,
        `**« Je suis la présidence et je veux changer la règle après l’ouverture. Que répond l’application ? »**`,
        `**« Coupez le réseau pendant l’envoi et touchez trois fois. Combien de bulletins ? »**`,
        `**« Donnez-moi l’export. Une autre personne peut-elle recompter sans vous ? »**`,
        `**« Qui, en dehors de votre société, a contrôlé le secret ? »** Si la réponse est « personne », demandez comment vous pourriez le faire faire.`,
      ] },
      { heading: 'Symloop : apportez votre liste, nous commencerons par elle', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Voici comment nous travaillons.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** votre type de vote, votre règle, ce que l’organisation ne verra jamais.`,
        `**Une démonstration toutes les deux semaines.** Demandez-nous d’y voter deux fois et d’y couper le réseau.`,
        `**Le code et les comptes à votre nom.** Pour toute autre règle, sur les données ou sur l’audit par exemple, faites-la écrire dans le périmètre.`,
        `**Une IA privée si vos sondages en ont besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** à lire par vous-même.`,
      ], after: [
        `Voyez notre [développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois nombres : les lignes de votre fichier, les personnes qui ont le droit de voter, et l’écart de votre dernier vote. Et si un outil existant fait l’affaire, commencez par lui.`,
      ] },
      { heading: 'Vos questions sur le vote en ligne', faq: [
        { q: 'Existe-t-il une application de vote en ligne gratuite ?', a: `Oui, et pour une date, un menu ou un avis rapide, un formulaire gratuit suffit. Pour un scrutin secret, des systèmes publiés comme Belenios méritent un essai. On construit la sienne quand il faut relier le vote à son fichier de membres, gérer des poids ou des procurations, ou voter souvent avec ses propres règles.` },
        { q: 'L’organisation peut-elle voir ce que j’ai voté ?', a: `Pas si l’application est bien construite. Elle voit la liste, qui a voté et le nombre de bulletins. Elle ne voit ni le résultat partiel, ni le choix d’une personne. Demandez à voir la base après un vote d’essai : si votre nom et votre choix sont sur la même ligne, le mot « anonyme » ne vaut rien.` },
        { q: 'Peut-on voter deux fois ?', a: `Non. La base n’accepte qu’une marque par personne, même si l’on touche trois fois ou si l’on utilise deux téléphones. Certains systèmes permettent de revoter exprès, et seul le dernier bulletin compte. Cela demande un protocole chiffré prévu pour cela, pas une simple case à cocher.` },
        { q: 'Comment font les membres qui n’ont pas de smartphone ?', a: `Ils votent sur une tablette dans la salle, à un point de vote avec une personne qui aide sans voir l’écran, ou sur papier. La même liste d’émargement sert à tout le monde. Dès que quelqu’un vote d’une façon, les autres se ferment pour cette personne.` },
        { q: 'Comment gérer les procurations en ligne ?', a: `La personne absente la donne elle-même, avant l’ouverture, après s’être identifiée. L’application vérifie le maximum par personne et prévient les deux côtés. La procuration reste annulable tant qu’elle n’a pas servi. Le procès-verbal indique leur nombre, jamais les choix.` },
        { q: 'Comment calculer le quorum ?', a: `Sur la liste figée, pas sur le fichier brut. Dans notre exemple, la règle des deux tiers demande 136 votants sur 203 personnes, mais 143 sur 214 lignes. Avec 138 bulletins, le vote est valable dans le premier cas et nul dans le second. Retirez les doublons avant de fermer la liste.` },
        { q: 'Peut-on voter avec des parts ou des lots en copropriété ?', a: `Oui. Le poids de chaque personne vient du registre, dans la copie figée de la liste, et s’affiche avant le vote. Attention au secret : si une seule personne a un poids rare, le total peut révéler son choix. Publiez seulement le résultat final, et prévenez.` },
        { q: 'Un sondage anonyme en entreprise l’est-il vraiment ?', a: `Seulement si les petites équipes sont masquées, si les filtres ne se croisent pas jusqu’à une personne, et si le nom n’est pas gardé avec la réponse. Dans notre exemple de 96 personnes, une limite de 4 oblige à couvrir deux équipes, celles de 3 et de 4, soit 7 personnes.` },
        { q: 'L’application peut-elle être en arabe et en français ?', a: `Oui, à égalité. Les deux versions du bulletin se relisent côte à côte, et l’ordre des choix reste le même dans les deux langues pour une même personne. Pour un sondage, les commentaires peuvent être écrits en darja : l’IA aide à les regrouper et à les traduire.` },
        { q: 'Que se passe-t-il si le réseau coupe pendant le vote ?', a: `Le téléphone garde le numéro d’envoi et réessaie. L’écran affiche « pas encore envoyé » jusqu’à la réponse du serveur. Plusieurs essais donnent un seul bulletin et un seul reçu. Si l’heure de clôture approche, l’écran le dit et indique le point de vote ou le numéro à appeler.` },
        { q: 'Un vote en ligne est-il valable ?', a: `Cela dépend de vos statuts et des règles qui s’appliquent à votre organisation. Faites vérifier ce point par un avocat ou une avocate avant de commencer, texte en main. L’application peut fournir la liste figée, la règle, le procès-verbal et l’export. Elle ne peut pas décider à la place du droit.` },
        { q: 'Que préparer avant de contacter une société ?', a: `Votre fichier tel qu’il est, sans le nettoyer. Vos statuts, ou la page qui parle du vote. Le nombre de votes par an. Le nombre de personnes sans smartphone. Et l’histoire de votre dernière contestation : c’est elle qui dira quoi construire en premier.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un doute se règle à la porte, jamais au dépouillement.' },
      { after: 10, text: '« Anonyme » sur l’écran, c’est parfois un simple rideau.' },
      { after: 14, text: 'Ce qui est faux, c’est de choisir la règle après avoir vu les bulletins.' },
    ],
    cta: { eyebrow: 'Votre fichier, vos règles, votre prochaine assemblée', title: 'Combien de lignes dans votre fichier, et combien de personnes ?', body: 'Si les deux nombres sont différents, votre prochain vote a déjà un problème, et il se règle avant l’ouverture. Envoyez-nous ces deux nombres. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.asso, kind: 'Associations', name: 'Le site d’une association : adhérents et cotisations' },
      { href: L.syndic, kind: 'Copropriété', name: 'Logiciel de syndic : charges et réclamations' },
      { href: L.roles, kind: 'Droits', name: 'Qui voit quoi, qui modifie quoi : rôles et journal' },
      { href: L.otp, kind: 'Connexion', name: 'Codes par SMS et WhatsApp : ce qu’ils prouvent' },
      { href: L.intranet, kind: 'Entreprise', name: 'Créer un intranet que les équipes ouvrent' },
      { href: L.multi, kind: 'SaaS', name: 'Un SaaS où chaque client reste séparé' },
    ] },
  },
  en: {
    kind: 'Voting and surveys · Association, company, co-ownership · Algeria · 2027',
    title: 'Online voting app in Algeria (2027): building a voting or survey platform whose list nobody disputes',
    dek: 'Any form can count. What breaks a vote is no longer knowing who had the right to vote, on which date the list was closed, by which rule somebody wins, and what the organiser was able to see. Here is how to build an app that answers those four questions before the first ballot.',
    publishedAt: 'December 2026', readTime: '27 min read', author: 'Symloop', about: ['Online voting app', 'Online voting software', 'Voting app development', 'Online voting platform', 'Voting system for associations', 'Online general meeting vote', 'Company voting app', 'Survey app for companies', 'Employee survey software', 'Anonymous staff survey', 'Weighted voting', 'Online voting Algeria'],
    intro: [
      `**An online voting app is worth building when somebody might dispute the result.** Nobody disputes the count: a machine adds up very well. People dispute the list, the rule and the secrecy. That is where the whole project is decided.`,
      `You chair an association, a federation, a club or a professional body, and the general meeting is coming. Or you run human resources and you want honest answers. Or you manage a co-ownership or a cooperative. Or you want to sell voting or survey software to organisations. This page is for you.`,
      `**For a birthday date or a question settled by raised hands, a free form is enough.** Take it, you do not need us. This page is not about political elections either. It is about the votes of an organisation whose result may be argued over the next day. The people and the numbers in the examples are invented for the calculation. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'The morning after: 71 to 67, and nine people at the door', body: [
        `The association voted last night. Two proposals, 138 ballots. Proposal A gets 71 votes, proposal B gets 67. Applause, a photo, everybody goes home.`,
        `This morning a message arrives. Nine people came in without their name being checked. It was crowded, it was hot, somebody said “go ahead”. Two of them may have left the association last year. For the others, nobody knows.`,
        `The first reflex is to count again. So you count again. Still 71 and 67. **The count was right, and the result is lost all the same.** Because the real question is not “how many?”. It is “who?”.`,
        `**Move the slider: how many contested ballots can this lead bear?**`,
      ], visual: 'balance', after: [
        `The gap is 71 − 67 = 4 votes. If three ballots are doubtful, A stays ahead even in the worst case. At four, a tie becomes possible. From five, B could be in front. With nine, 71 − 9 = 62: nobody can announce a certain result any more.`,
        `And the nine ballots cannot be taken out. They are in a secret box, mixed with the others. Nobody can say which ones they are. **That is the price of secrecy: a doubt is settled at the door, never at the count.**`,
      ] },
      { heading: 'Four decisions to take before the first ballot', body: [
        `A vote is won or lost before it opens. Here are the four answers the app must keep, dated and signed, before anybody can choose.`,
      ], preOrdered: [
        `**Who has the right to vote?** A list of people, not a file of lines.`,
        `**On which date was that list closed?** A frozen copy, which nobody changes in silence any more.`,
        `**By which rule does somebody win?** Written down, shown to the voters, and which the app refuses to change after the opening.`,
        `**Who can see what, and when?** The organiser, the scrutineers, the person who runs the server, everyone.`,
      ], after: [
        `The rest of this page unfolds those four lines. If you keep only one thing, keep this: **good online voting software makes the dispute pointless, because every question already has its answer.**`,
      ] },
      { heading: 'What is a voting app? Four things under the same word', body: [
        `**A voting app lets each person on a list speak once, applies a rule known in advance, and produces a result that other people can check.** But under the word “vote”, people ask for four very different things. Find yours.`,
      ], list: [
        `**The quick question.** A date, a menu, a place. No list, no secret, no stake. A form is enough: see [how to make an online form](${L.formulaire}).`,
        `**The staff survey.** You are not looking for a winner, you are looking for the truth. Small teams must be protected, and what was decided must be shown afterwards. That is the job of a survey app.`,
        `**The named vote.** Everybody sees who chose what, and that is intended: a board, a technical committee. It needs a reliable identity and clear minutes. Secrecy would be a mistake.`,
        `**The secret ballot with a stake.** A committee to elect, accounts to approve, a project to choose. It needs everything: the list, the rule, the secrecy, the proof. That is the heart of this page.`,
      ], after: [
        `Many projects get tangled because all four are requested at once. Start with one family. **An honest survey and a secret ballot are not built the same way.**`,
      ] },
      { heading: 'When to build nothing', body: [
        `Here are the cases where it is better to keep your money.`,
      ], list: [
        `**A small group in one room.** Twenty raised hands, one person who counts, another who checks. It is quick, visible, and nobody doubts it.`,
        `**One vote a year.** If a proven existing tool covers your rule, use it. An online vote once a year does not justify software of your own.`,
        `**A high stake and nobody independent to check.** Without an outside eye, even good software will leave a suspicion. Find that person first.`,
        `**A team that no longer trusts its management.** Software does not repair that. One more survey will be read as a trap.`,
      ], after: [
        `**The right moment is when three signs keep coming back:** several votes a year, voters spread over several cities, and an argument about the list every time. If your need is mostly to keep the member file and the fees, start with [the website and software of an association](${L.asso}). Voting will plug into it later.`,
      ] },
      { heading: 'The list: one line per person, then a frozen copy', body: [
        `Let us open the member file of our association. It has 214 lines. In it are 168 up-to-date people, 23 late with their fee, 7 who joined after the list was closed, 5 who have left, and 11 duplicates: somebody entered twice, “Benali K.” and “Karim Benali”.`,
        `The rule of this association, invented for the example, asks that the voters represent at least two thirds of the list. **Leave groups in the list, or take them out, and see whether 138 ballots are enough.**`,
      ], visual: 'tamis', after: [
        `On the 168 up-to-date people, 112 voters are needed. On the 203 real people, 136 are needed: the vote passes, by two votes. On the 214 lines, 143 are needed, and the vote is void. **Eleven duplicates are enough to cancel a meeting where nobody cheated.**`,
        `So here is the app’s work, before the opening:`,
      ], ordered: [
        `**Bring duplicates together.** Same member number, same phone, similar names. The software suggests, a person decides.`,
        `**Show the rule next to each name.** “Up to date”, “late since March”, “joined after the date”. Not a bare yes or no.`,
        `**Open a correction period.** Everyone checks their own line and asks for a correction, until a known date.`,
        `**Close, then freeze a copy.** That copy is dated. The living file carries on beside it and no longer touches the vote.`,
        `**Leave every correction visible.** Who corrected, when, why, and who approved it. This is the principle of [the log nobody rewrites](${L.roles}).`,
      ] },
      { heading: 'Voting for somebody else: proxies', body: [
        `A person who is ill entrusts their vote to somebody else. That is normal. It is also a source of quarrels, when the proxy arrives on a crumpled sheet of paper, at the last minute.`,
      ], list: [
        `**A maximum per person.** Your statutes set it, the app enforces it. At one proxy too many it says no, to everyone in the same way.`,
        `**Given before the opening.** By the absent person themselves, with their own check. Never by the person who will benefit from it.`,
        `**Confirmed to both.** One receives “you have entrusted your vote”, the other “you carry two votes, your own and one more”.`,
        `**Can be revoked, until the moment it is used.** The person recovers and wants to vote themselves: the proxy falls. If the vote is already in the box, it does not come out again, and the screen says so.`,
        `**Written in the minutes.** The number, never the choice.`,
      ] },
      { heading: 'When one vote weighs more than another', body: [
        `In a co-ownership, a cooperative or a company, people sometimes vote with shares, lots or units. The arithmetic is simple. The danger is elsewhere.`,
      ], list: [
        `**The weight comes from the register.** The app reads it in the frozen copy of the list. Nobody types it at the desk on voting day.`,
        `**Everyone sees their weight before voting.** A mistake found that day gets corrected. Found at the result, it becomes a conflict.`,
        `**A rare weight betrays its owner.** If only one person holds 137 shares and the result goes up by 137, everybody knows what they chose. A weighted result is therefore not always secret.`,
        `**Say it beforehand.** Publish only the final total, never a count by weight. And if secrecy remains impossible, write it down: that is more honest than a promise.`,
      ], after: [
        `For charges, complaints and the life of the building between two meetings, see [co-ownership software](${L.syndic}).`,
      ] },
      { heading: 'The quorum, visible to everyone', body: [
        `Nothing is more annoying than a three-hour meeting cancelled at the end. The quorum must be a number you watch climbing, not an announcement.`,
        `The screen shows three things: the size of the frozen list, the number of people who have voted, and the number to reach. Nothing else. No trend, no partial result.`,
        `Also decide in advance what you count. Proxies? Blank ballots? People present who did not vote? **Two readings of the word “present” give two quorums, and you do not pick the right reading afterwards.**`,
        `If the quorum may be missed, the app reminds the people who have not voted yet, once or twice, with a short message. The right channel depends on the moment: see [push, SMS or WhatsApp](${L.notif}).`,
      ] },
      { heading: 'Proving it is the right person', body: [
        `A public link passed around a group is an open door. Each entry must be tied to one line of the list. No method is perfect. Here is what each one stops, and what it lets through.`,
      ], list: [
        `**A personal link, sent to one person.** It stops the link shared in a group and the double vote. It does not stop somebody who forwards it, or who reads a relative’s messages.`,
        `**A code by SMS.** It shows that the person is holding the registered phone. It stops neither a SIM card taken over nor a code read out loud. NIST, the American standards institute, classes [codes sent over the phone network among the restricted methods](${L.nist}) and asks for another way to be offered.`,
        `**A code by e-mail.** Handy for a team at a desk. It is worth what the inbox is worth.`,
        `**A member number or a badge.** Useful in addition. Alone, it proves nothing: a number can be read on a card, and guessed.`,
        `**A person who checks an identity document, at a table.** The oldest method. It is still excellent in a room.`,
      ], after: [
        `**For a vote with a stake, combine two different methods:** a personal link and a code, for example. The details of codes, their failures and fraud are in [signing in with an SMS or WhatsApp code](${L.otp}).`,
      ] },
      { heading: 'One phone for three, no smartphone, and paper', body: [
        `Your list contains real people. The father, the mother and the daughter are members, with a single number. A long-standing member changed operator. Another has only a phone with keys.`,
      ], list: [
        `**Several people, one number.** The code opens a screen with their names. Each takes their own line and votes in turn, with a second question that the others may not know. The minutes note how many numbers are shared.`,
        `**A number that changed.** The correction is made before the list closes, with a check by a person. Afterwards, they go through the voting point. Otherwise, a simple change of number lets someone vote in somebody else’s place.`,
        `**A tablet in the room.** A helper gets things started, then stands on the other side of the screen. They do not see the choice. A plain cardboard screen around the tablet does the job very well.`,
        `**Paper and digital together.** One single attendance list for both. Before handing over a paper ballot, “votes on paper” is marked in the app, and the person’s link goes dead in the same second. If the room has lost its network, one table keeps the list, and online voting is closed first.`,
      ], after: [
        `**Ask each person how they want to vote, before voting day.** You will know how many tablets and tables you need, and nobody will be forgotten.`,
      ] },
      { heading: 'Secrecy: two boxes, and nothing between them', body: [
        `In a paper vote, the attendance list is on the table and the ballot falls into the box. One knows who came. The other knows what was chosen. Nothing ties them together. A good online voting platform does exactly the same.`,
        `**Choose who is looking, and see which panes are clear.**`,
      ], visual: 'vitrine', after: [
        `The box of names says who has voted. The box of ballots holds choices, with no name, no exact hour, no order number. **The pane in the middle, “who chose what”, stays frosted for everyone.**`,
        `One case deserves plain speaking: the person who runs the server. If the app is badly built, they can open two more panes, the partial result and each person’s choice. No sentence on a screen prevents that. Only the way it is built prevents it, and a check by somebody else proves it.`,
        `Beware of the word “anonymous” on a screen. A tool can store, on the same line, the person’s number and their choice, then hide the name on display. That is not secrecy, it is a curtain: anyone who opens the database reads everything.`,
        `And even two separate boxes can talk:`,
      ], ordered: [
        `**The hour.** If the attendance list says 18:42 and so does the ballot, the two can be put back together. LimeSurvey, a well-known survey tool, advises [switching off the date, the IP address and the timings](${L.lime}) for this reason.`,
        `**The order.** The twelfth person and the twelfth ballot. So the ballots are shuffled before the opening of the box.`,
        `**Technical logs.** An address, an error, an audience-measurement tool: the choice must appear in none of them.`,
        `**The partial result.** If the counter goes from 40 to 41 while somebody votes in front of you, you know. So no result before closing, for anybody.`,
      ] },
      { heading: 'Shared keys, so that nobody opens alone', body: [
        `Ballots can be encrypted right on the phone. A key is then needed to open the box. If one person alone holds it, everything rests on them. So the key is split between several people: the chair, a scrutineer, a representative of the other side.`,
        `**Choose a threshold, for example two out of three.** Nobody opens alone, and one lost key does not kill the vote. Because a lost key really is lost. Belenios, a system published by researchers, warns that [nobody can recover it](${L.belenios}).`,
        `Rehearse the opening with the real people and their real keys, before the real vote. That is when you discover the key left on an old computer.`,
      ] },
      { heading: 'What a remote vote cannot promise', body: [
        `Let us be frank. No remote system stops somebody from standing behind the voter’s shoulder. A voting booth does.`,
      ], list: [
        `**A known answer: being able to vote again.** Only the last ballot counts. You vote in front of an insistent relative, then you start again, alone. Belenios offers this and presents it as [a moderate protection](${L.belenios}), not a complete solution.`,
        `**But voting again has a condition.** To replace a ballot, the system must know which one. With two simple boxes and no link, that is impossible. It takes an encrypted protocol designed for it. So choose: one single, simple vote, or repeat voting with a published protocol. Let nobody promise you both without explaining how.`,
        `**A voting room stays open.** Even for an hour, even one table. It offers a quiet place to anyone who has none at home.`,
        `**For a high stake, a known protocol and an independent audit.** Never an encryption invented by a team, ours included. The authors of Helios, another published system, write that online voting suits cases [where no large attempt at fraud or pressure is expected](${L.helios}).`,
      ], after: [
        `A good public reference exists in France. The CNIL, the French data authority, updated in April 2026 [its recommendation on electronic voting](${L.cnil}). It sorts secret ballots into three levels of risk and stresses an independent expert review before the first use. It is a French technical reference, not a rule that applies in Algeria. But its questions are good ones, and you can put them to any company.`,
      ] },
      { heading: 'The receipt: “my ballot is in the box”', body: [
        `A person votes, the screen says “thank you”. Did it go through? They doubt, they call, they start again. Give them a receipt.`,
        `The receipt is a number drawn at random. After closing, the app publishes the list of all the numbers present in the box. Each person looks for their own. **It is there: the ballot arrived. It is not: they say so, proof in hand.**`,
        `The receipt must never show the choice. If it did, it could be sold, or somebody could demand it: “prove to me that you voted for me”. And in the database, the receipt number must not sit next to a readable choice. Otherwise, whoever knows your number knows your vote.`,
        `A simple number proves presence. It does not prove that the content was counted as it was. For that, you need a system that can be verified from end to end. With Helios, for example, the tracking number is [a fingerprint of the encrypted vote](${L.helios}). Tell your voters clearly which of the two you are offering.`,
      ] },
      { heading: 'The rule: one hundred people, three winners and one non-decision', body: [
        `A company asks 100 employees to choose a project: a canteen, a shuttle or a break room. Their opinions will not change. 38 prefer the canteen, then the break room, then the shuttle. 33 prefer the shuttle, then the break room, then the canteen. 29 prefer the break room, then the shuttle, then the canteen.`,
        `**Open one gate after another, and see who wins.**`,
      ], visual: 'parcours', after: [
        `Most votes: the canteen, with 38. Two rounds: the break room is eliminated, its 29 votes go to the shuttle, 33 + 29 = 62, and the shuttle wins against 38. Everyone ticks what they accept, here their first two choices: the break room gets 100. Absolute majority in a single round: 51 votes are needed, 13 are missing, and nothing is decided.`,
        `**Same people, same opinions, three winners and one non-decision.** None of these rules is wrong. What is wrong is choosing the rule after seeing the ballots.`,
        `So the rule is written beforehand, it is displayed on the voting screen, and the app refuses to change it after the opening. Even at the chair’s request. Especially at the chair’s request.`,
      ] },
      { heading: 'Blank ballots, ties, minimum turnout', body: [
        `Three small lines, easy to forget in a rulebook. They are the ones that start the quarrels.`,
      ], list: [
        `**The blank ballot.** Does it count towards the quorum? Does it count towards the majority? With 100 voters and 10 blanks, the absolute majority is 51 or 46, depending on the answer.`,
        `**The tie.** Another round, the chair’s casting vote, a draw in front of witnesses, or no change. One single line, chosen beforehand.`,
        `**Minimum turnout.** What happens if too few people vote? An extension, a second date, a lower threshold? Say it now.`,
        `**The number of choices.** If five people are to be elected, may a voter tick three? The screen must prevent six, and accept three if the rule accepts it.`,
      ], after: [
        `**Have this page of rules read by your lawyer, together with your statutes.** A remote vote is valid only if your own texts and the rules that apply to you accept it. Check that before, not after. We build the software, we do not give that opinion.`,
      ] },
      { heading: 'The ballot screen, by thumb and without traps', body: [
        `Somebody opens the link on the bus, in the sun, with one thumb. The screen must be fair, in the full sense.`,
      ], list: [
        `**The order of the candidates.** The first name draws the eye. Draw the order at random for each person, or keep a fixed order, and say which.`,
        `**Photos of the same size,** same framing, same length of text. A studio portrait beside a grey square is already a choice.`,
        `**One question at a time.** Then a confirmation screen: “You have chosen this. Send, or go back”.`,
        `**“Blank” is a real choice,** with a button the same size as the others. Not an empty box that somebody interprets.`,
        `**Arabic and French as equals.** Same content, proofread by the same person. In Arabic the whole screen is mirrored, not only the text.`,
        `**Readable by everyone.** Large type, a screen that a screen reader can read, wide buttons. The WCAG 2.2 standard asks for [targets of at least 24 by 24 pixels and a minimum text contrast](${L.wcag}). Aim larger: here, a slip of the finger is a wrong vote.`,
      ], after: [
        `Have the oldest person on your list try the screen. Without helping them. Where they stop, there is a flaw.`,
      ] },
      { heading: 'The network drops at that very moment', body: [
        `The person taps “Send”. The bar spins. The network disappears. Have they voted? They tap again, three times.`,
        `**Three taps must make one ballot.** The phone gives the sending a number, once and for all. It sends again as many times as needed with the same number. The server accepts the first and answers the next ones: “already received, here is your receipt”.`,
        `And the screen says “received” only if the server said so. Until then, it shows “not sent yet, we are trying again”. Never a false success.`,
        `One important difference from other apps: here, a vote is not kept in the phone to be sent tomorrow. After closing it would no longer count, and the person would believe they had voted. So the deadline is displayed in large type. The general mechanism is explained in [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'Opening, closing, and noting what happens in between', body: [
        `The hour of the vote is the server’s, not the phone’s. A device running six minutes fast closes nothing. The subject resembles the last seconds of a sale: see [auctions and the server clock](${L.encheres}).`,
      ], list: [
        `**The opening takes place in front of witnesses.** They see an empty box: zero ballots, zero names marked.`,
        `**Closing has a written rule.** At 20:00, may somebody who has already opened their ballot finish? Choose, for example “sending received before 20:00”, and display it.`,
        `**An extension leaves a trace.** Who decided it, at what time, for what reason. It applies to everyone and appears in the minutes.`,
        `**An incident notebook.** “18:10, SMS delayed at one operator, twelve people called back.” Written on the spot, it defuses the next day’s reproaches.`,
        `**Somebody watches.** A name, a phone number, during the whole opening. Questions arrive at the start and in the last ten minutes.`,
      ] },
      { heading: 'The count and the minutes', body: [
        `Closing time. The scrutineers bring their keys, the box opens, the total appears. The app then prepares a document everyone can read.`,
      ], list: [
        `**The rule, as it was written beforehand.** With the date of its last change.`,
        `**The list:** size, closing date, number of corrections.`,
        `**The numbers:** voters, ballots, blanks, proxies, quorum. The number of people marked must equal the number of ballots. If not, everything stops until the cause is found.`,
        `**Incidents and extensions,** copied from the notebook.`,
        `**The result,** and the signatures.`,
      ], after: [
        `Beside the PDF, a file to export contains all the ballots, nameless and shuffled. **Another person, with another tool, must be able to recount and find the same thing.** If your supplier refuses that export, ask why.`,
        `Finally, not everything is kept. The minutes stay. The codes, the links and the phone numbers are erased. The ballots and the attendance list go on a date fixed in advance, once the period for disputes has passed. And the backup copies are erased too, otherwise nothing is.`,
      ] },
      { heading: 'The staff survey: a team of three is never anonymous', body: [
        `A change of subject: a survey inside a company. 96 employees answer, all of them. The screen promised anonymity. The management opens the result by team. One team has three people, and its score is very low. Everybody knows who spoke.`,
        `The solution is called the minimum group: below a certain number, nothing is displayed. **Change that number, and look closely at what happens at four.**`,
      ], visual: 'etagere', after: [
        `At four, only one team is too small: the team of three. It is covered. But the total is known, and so are the seven other teams. 96 − 93 = 3: one subtraction, and the hidden team reappears. **So the next one, the team of four, is covered too.** What remains is a mix of seven people that can no longer be separated.`,
        `Statisticians know this trap well. The British government’s statistical service speaks of [secondary suppressions](${L.sdc}): other cells are hidden so that the first cannot be found by subtraction.`,
        `Ask the software to do this by itself. A person in a hurry will forget.`,
      ] },
      { heading: 'Filters, sentences, and what comes next', body: [
        `The minimum group is not always enough. Here are the other ways of recognising somebody without meaning to.`,
      ], list: [
        `**Crossing filters.** A team of 22, women, more than ten years of service: one person is left. So the limit applies to the crossing, not only to the team.`,
        `**Free comments.** A colleague is recognised by a turn of phrase, a language, an anecdote. Warn people before they write, and show themes rather than quotations.`,
        `**Leading questions.** “Are you happy with our beautiful new canteen?” is not a question. Prefer: “What do you think of the canteen?”, with an answer “I do not go there”.`,
        `**Too many questions.** Five short ones are worth more than forty. By the twentieth, people may tick at random.`,
        `**Silence afterwards.** This is the most serious. Within the week, show what you read, what you are changing, and what you will not change. **A survey with no follow-up teaches people to stop answering.**`,
      ], after: [
        `A survey app for companies often finds its place in [the company intranet](${L.intranet}), where people already go. Just keep the answers apart, so that the name of the session does not follow them.`,
      ] },
      { heading: 'AI reads sentences, it does not count votes', body: [
        `Two hundred comments in Arabic, French and darja, often all three in the same sentence. There, AI really helps.`,
      ], list: [
        `**Group by theme, with the number.** “Shuttle times: 34 comments.” And the person reading can check the grouping.`,
        `**Translate** without losing the meaning of an expression.`,
        `**Spot a leading question,** before the survey is sent.`,
        `**Flag a comment that identifies somebody,** so that a person rewords it before showing it.`,
      ], after: [
        `**Three things it must never do:** guess who wrote a comment, predict how somebody will vote, or count ballots. An addition is enough, and it can be checked. For sensitive answers, the AI can run on your own servers. See [putting AI in an app](${L.iaapp}) and [our work on AI](${L.ai}).`,
      ] },
      { heading: 'Five numbers that say whether it works', body: [
        `Look at them after each vote, and compare them with the previous one.`,
      ], preOrdered: [
        `**Turnout,** calculated on the frozen list. Not on the file of 214 lines.`,
        `**People blocked at the door and helped before closing.** If ten are blocked and ten voted, the system works. If two stayed outside, find out why.`,
        `**Ballots contested afterwards.** The target is zero, since doubts are settled at the entrance.`,
        `**The time between closing and the publication of the minutes.** The longer it is, the more rumours settle in.`,
        `**Corrections to the list before it closes.** Many at the first vote is a good sign: you are cleaning. Many at the third, and the file is not being kept.`,
      ] },
      { heading: 'For your organisation, or to sell to others', body: [
        `After a successful vote, a neighbouring federation asks for the same tool. Should you sell your online voting software? Yes, perhaps. But that is a second project.`,
      ], list: [
        `**Each organisation is separate.** Its lists, its scrutineers, its keys. One display mistake between two customers, and trust is over. See [a SaaS with well-separated customers](${L.multi}).`,
        `**The rule becomes a setting.** Quorum, blanks, weights, proxies, rounds. Each setting is one more combination to test.`,
        `**You become the person who runs the server.** Your customers will ask what you can see. Prepare an answer that is true, short and checkable.`,
        `**Votes fall at the same time.** General meetings can crowd into a few weeks, sometimes on the same evening.`,
        `**Choose a first field.** Clubs, co-ownerships or companies. A club, for example, already has its licences and its teams: see [sports club software](${L.club}).`,
      ] },
      { heading: 'Moving forward by steps, with a proof each time', body: [
        `Voting software is not judged on a demonstration. It is judged on what you have checked yourself.`,
      ], preOrdered: [
        `**A mock vote, with the real list.** “Tea or coffee?” Proof: everyone voted once, and a recount by hand gives the same number.`,
        `**The list.** Proof: the duplicates are found, the copy is frozen, and a late correction leaves a visible trace.`,
        `**The door.** Proof: a forwarded link, a shared number and a person without a smartphone, all three handled in front of you.`,
        `**Secrecy.** Proof: somebody from outside opens the database and the logs, with every right, and cannot tie a name to a choice.`,
        `**The network cut.** Proof: aeroplane mode at the moment of sending, three taps, one ballot.`,
        `**Opening with several keys.** Proof: one key is missing, and the box opens according to the agreed threshold, or not at all.`,
        `**A real vote, with a small stake.** Only then the general meeting.`,
      ], after: [
        `**If the first step reveals that your list is wrong, you have already gained something.** You would have found out the day after the meeting.`,
      ] },
      { heading: 'What the app is made of', body: [
        `Here are the parts, in plain words, so that you can read an offer without being a technician.`,
      ], list: [
        `**A web page to vote.** It opens from a link, with nothing to install. For a vote once a year, it is almost always the right choice.`,
        `**A mobile app,** if your members already use it for something else, or if you run surveys often. See [our work on apps](${L.mobile}).`,
        `**An organiser’s area:** the list, the rule, the reminders, the incidents.`,
        `**An area for the scrutineers,** with their keys, separate from the previous one.`,
        `**A server** that tells the time, holds the two boxes and refuses what is not allowed.`,
        `**A service for sending SMS and e-mails** that shows what arrived, not only what left.`,
      ], after: [
        `General security, passwords, updates, access, follows the rules of [any well-protected app](${L.secu}).`,
      ] },
      { heading: 'To pass on to your IT person', body: [
        `Ten precise points, to hold against any technical proposal.`,
      ], list: [
        `**A uniqueness constraint in the database:** one ballot question, one person, one mark. Not a check in the code, which two simultaneous requests get around.`,
        `**The mark and the ballot are written together, or not at all.** One single transaction. Otherwise a failure leaves a name without a ballot, or the reverse.`,
        `**But nothing must tie them afterwards.** Careful, the database remembers: PostgreSQL keeps on each row [the identifier of the transaction that wrote it](${L.pgsys}). Two rows written together carry the same one. Rewrite the ballots in a random order before the box is opened, and think of the database logs and the backups.`,
        `**Random identifiers** for ballots and receipts. Never 1, 2, 3.`,
        `**A request that can be repeated.** A unique sending key, checked on the server side, and the same answer at every repeat.`,
        `**No choice in an address, a log, an error tool or an audience tool.** Look for it yourself after a test vote.`,
        `**The server’s clock,** the only reference for opening and closing.`,
        `**A load test on the two hot moments:** the opening and the last ten minutes. SMS included.`,
        `**Tests with two devices** for the same person, in the same second, one of them without a network.`,
        `**Read before inventing.** Belenios and Helios publish their protocol and their code. Study them, and start from there for any secret ballot with a stake.`,
      ] },
      { heading: 'One page to fill in, then to send', body: [
        `Copy these lines, complete them, and send the same text to each company.`,
      ], preOrdered: [
        `**Our type of vote:** survey, named vote, or secret ballot with a stake.`,
        `**Our list:** number of lines, number of people, who keeps it, closing date.`,
        `**Who has the right to vote,** and the borderline cases: late, recently joined, gone.`,
        `**Our rule:** counting, quorum, blanks, tie.`,
        `**Proxies and weights:** maximum, deadline, source register.`,
        `**How our members can prove their identity,** and how many have no smartphone.`,
        `**Who holds the keys,** and how many are needed to open.`,
        `**What the organiser must never see.**`,
        `**The languages,** and the size of the text.`,
        `**What is kept, what is erased, and when.**`,
        `**The first proof requested:** a vote with no stake, with the real list, recounted by hand.`,
      ], after: [
        `To compare the answers afterwards, see [the specification and three quotes](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build a voting app in Algeria', body: [
        `This page ranks nobody. Let us say it frankly: **we have not checked which of these companies have already built a voting app.** Here are lists with their sources, so that you know whom to call.`,
      ], list: [
        `**For a platform connected to your member file:** [custom software development](${L.surMesure}).`,
        `**For an iPhone and Android app:** [app development companies](${L.topApp}).`,
        `**For the independent audit of secrecy:** [cybersecurity companies](${L.cyber}). Take a different company from the one that builds.`,
        `**To sell the tool to other organisations:** [SaaS development](${L.saasList}).`,
        `**For sending the codes:** [SMS services](${L.sms}).`,
      ], after: [
        `Then put these seven questions to each of them, and to us too.`,
      ], ordered: [
        `**“Show me the database after a test vote. Where is my choice written, and next to what?”**`,
        `**“With every right on the server, what can you read during the vote?”**`,
        `**“Import my list of 214 lines. How many people do you find?”**`,
        `**“I am the chair and I want to change the rule after the opening. What does the app answer?”**`,
        `**“Cut the network during sending and tap three times. How many ballots?”**`,
        `**“Give me the export. Can another person recount without you?”**`,
        `**“Who, outside your company, has checked the secrecy?”** If the answer is “nobody”, ask how you could have it done.`,
      ] },
      { heading: 'Symloop: bring your list, we will start with it', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is how we work.`,
      ], list: [
        `**A written scope before starting:** your type of vote, your rule, what the organiser will never see.`,
        `**A demo every two weeks.** Ask to vote in it twice yourself, and cut the network while you do.`,
        `**The code and the accounts in your name.** For any other rule, on data or on the audit for example, have it written in the scope.`,
        `**Private AI if your surveys need it,** on your servers or in Europe.`,
        `**A 5.0 rating on Clutch,** to read for yourself.`,
      ], after: [
        `See our [software development](${L.soft}), then [write to us](${L.contact}) with three numbers: the lines in your file, the people who have the right to vote, and the gap in your last vote. And if an existing tool does the job, start with that.`,
      ] },
      { heading: 'Your questions about online voting', faq: [
        { q: 'Is there a free online voting app?', a: `Yes, and for a date, a menu or a quick opinion, a free form is enough. For a secret ballot, published systems such as Belenios deserve a try. You build your own when the vote must be connected to your member file, handle weights or proxies, or happen often with your own rules.` },
        { q: 'Can the organiser see how I voted?', a: `Not if the app is well built. They see the list, who has voted and the number of ballots. They see neither the partial result nor a person’s choice. Ask to see the database after a test vote: if your name and your choice are on the same line, the word “anonymous” is worth nothing.` },
        { q: 'Can somebody vote twice?', a: `No. The database accepts only one mark per person, even if they tap three times or use two phones. Some systems let people vote again on purpose, and only the last ballot counts. That takes an encrypted protocol made for it, not a simple tick box.` },
        { q: 'What about members who have no smartphone?', a: `They vote on a tablet in the room, at a voting point with a helper who does not see the screen, or on paper. The same attendance list serves everyone. As soon as somebody votes one way, the other ways close for them.` },
        { q: 'How are proxies handled online?', a: `The absent person gives it themselves, before the opening, after proving who they are. The app checks the maximum per person and informs both sides. The proxy can be revoked as long as it has not been used. The minutes state how many there were, never the choices.` },
        { q: 'How is the quorum calculated?', a: `On the frozen list, not on the raw file. In our example, the two-thirds rule asks for 136 voters out of 203 people, but 143 out of 214 lines. With 138 ballots, the vote is valid in the first case and void in the second. Remove the duplicates before closing the list.` },
        { q: 'Can people vote with shares or lots in a co-ownership?', a: `Yes. Each person’s weight comes from the register, in the frozen copy of the list, and is shown before voting. Mind the secrecy: if only one person has a rare weight, the total may reveal their choice. Publish only the final result, and warn people.` },
        { q: 'Is an anonymous staff survey really anonymous?', a: `Only if small teams are hidden, if filters cannot be crossed down to one person, and if the name is not kept with the answer. In our example of 96 people, a limit of 4 means covering two teams, those of 3 and 4, that is 7 people.` },
        { q: 'Can the app be in Arabic and French?', a: `Yes, as equals. The two versions of the ballot are proofread side by side, and the order of the choices stays the same in both languages for the same person. For a survey, comments can be written in darja: AI helps to group and translate them.` },
        { q: 'What happens if the network drops during the vote?', a: `The phone keeps the sending number and tries again. The screen shows “not sent yet” until the server answers. Several attempts give one ballot and one receipt. If closing time is near, the screen says so and shows the voting point or the number to call.` },
        { q: 'Is an online vote valid?', a: `That depends on your statutes and on the rules that apply to your organisation. Have a lawyer check this point before you start, text in hand. The app can provide the frozen list, the rule, the minutes and the export. It cannot decide in place of the law.` },
        { q: 'What should we prepare before contacting a company?', a: `Your file as it is, without cleaning it. Your statutes, or the page that speaks of voting. The number of votes per year. The number of people without a smartphone. And the story of your last dispute: that is what will say what to build first.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A doubt is settled at the door, never at the count.' },
      { after: 10, text: '“Anonymous” on the screen is sometimes just a curtain.' },
      { after: 14, text: 'What is wrong is choosing the rule after seeing the ballots.' },
    ],
    cta: { eyebrow: 'Your file, your rules, your next general meeting', title: 'How many lines in your file, and how many people?', body: 'If the two numbers differ, your next vote already has a problem, and it is solved before the opening. Send us those two numbers. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.asso, kind: 'Associations', name: 'An association’s website: members and fees' },
      { href: L.syndic, kind: 'Co-ownership', name: 'Co-ownership software: charges and complaints' },
      { href: L.roles, kind: 'Rights', name: 'Who sees what, who changes what: roles and log' },
      { href: L.otp, kind: 'Sign-in', name: 'SMS and WhatsApp codes: what they prove' },
      { href: L.intranet, kind: 'Company', name: 'Building an intranet that teams open' },
      { href: L.multi, kind: 'SaaS', name: 'A SaaS where each customer stays separate' },
    ] },
  },
  ar: {
    kind: 'التصويت واستطلاع الرأي · جمعية وشركة وملكية مشتركة · الجزائر · 2027',
    title: 'تطبيق التصويت الإلكتروني في الجزائر (2027): إنشاء منصة تصويت أو استطلاع لا يعترض أحد على قائمتها',
    dek: 'أي استمارة تعرف كيف تعدّ. ما يُفسد التصويت هو ألا نعرف من كان له حق التصويت، وفي أي تاريخ أُغلقت القائمة، وبأي قاعدة يكون الفوز، وماذا استطاعت الجهة المنظِّمة أن ترى. هكذا نبني تطبيقاً يجيب عن هذه الأسئلة الأربعة قبل أول ورقة.',
    publishedAt: 'ديسمبر 2026', readTime: '27 دقيقة قراءة', author: 'Symloop', about: ['تطبيق التصويت الإلكتروني', 'منصة التصويت عبر الإنترنت', 'برنامج التصويت', 'نظام التصويت الإلكتروني', 'التصويت في الجمعية العامة', 'تصويت الجمعيات عبر الإنترنت', 'تطبيق استطلاع الرأي', 'استطلاع رأي الموظفين', 'التصويت في الملكية المشتركة', 'التصويت السري', 'النصاب', 'التصويت الإلكتروني في الجزائر'],
    intro: [
      `**تطبيق التصويت الإلكتروني يستحق أن يُبنى حين يمكن لأحد أن يعترض على النتيجة.** لا أحد يعترض على العدّ: الآلة تجمع الأرقام جيداً. الاعتراض يكون على القائمة، وعلى القاعدة، وعلى السرية. وهناك يُحسم المشروع كله.`,
      `ترأسون جمعية أو اتحادية أو نادياً أو هيئة مهنية، والجمعية العامة تقترب. أو تديرون الموارد البشرية وتريدون أجوبة صادقة. أو تسيّرون ملكية مشتركة أو تعاونية. أو تريدون بيع برنامج تصويت أو استطلاع للمنظمات. هذه الصفحة لكم.`,
      `**لاختيار تاريخ عيد ميلاد، أو لسؤال يُحسم برفع الأيدي، تكفي استمارة مجانية.** استعملوها، فأنتم لا تحتاجون إلينا. وهذه الصفحة لا تتحدث أيضاً عن الانتخابات السياسية. إنها تتحدث عن تصويت داخل منظمة قد تُناقَش نتيجته في اليوم التالي. الأشخاص والأرقام في الأمثلة مخترعة من أجل الحساب. وقد قرأنا الصفحات الرسمية المذكورة في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'صباح اليوم التالي: 71 مقابل 67، وتسعة أشخاص عند الباب', body: [
        `صوّتت الجمعية مساء أمس. مقترحان، و138 ورقة. نال المقترح أ 71 صوتاً، ونال المقترح ب 67 صوتاً. تصفيق، وصورة جماعية، وعاد الجميع إلى بيوتهم.`,
        `هذا الصباح تصل رسالة. تسعة أشخاص دخلوا من دون التحقق من أسمائهم. كان الزحام شديداً، والجو حاراً، وقيل لهم «تفضّلوا». ويبدو أن اثنين منهم غادرا الجمعية في العام الماضي. أما الآخرون فلا أحد يعرف.`,
        `ردّ الفعل الأول هو إعادة العدّ. نعيد العدّ، فنجد 71 و67 من جديد. **كان العدّ صحيحاً، ومع ذلك ضاعت النتيجة.** لأن السؤال الحقيقي ليس «كم؟»، بل «من؟».`,
        `**حرّكوا المؤشر: كم ورقة متنازعاً عليها يتحمّل هذا الفارق؟**`,
      ], visual: 'balance', after: [
        `الفارق هو 71 − 67 = 4 أصوات. إن كانت ثلاث أوراق مشكوكاً فيها، يبقى أ في المقدمة حتى في أسوأ حالة. وعند أربع أوراق يصبح التعادل ممكناً. وابتداءً من خمس قد يكون ب في الصدارة. ومع تسع أوراق، 71 − 9 = 62: لا أحد يستطيع إعلان نتيجة مؤكَّدة.`,
        `ولا يمكن سحب الأوراق التسع. إنها في صندوق سري، مختلطة بغيرها. ولا أحد يستطيع أن يقول أيّها هي. **هذا هو ثمن السرية: الشك يُحسم عند الباب، لا عند الفرز.**`,
      ] },
      { heading: 'أربعة قرارات قبل أول ورقة', body: [
        `التصويت ينجح أو يفشل قبل افتتاحه. هذه هي الأجوبة الأربعة التي يجب أن يحفظها التطبيق، مؤرَّخة وموقَّعة، قبل أن يتمكن أي شخص من الاختيار.`,
      ], preOrdered: [
        `**من له حق التصويت؟** قائمة أشخاص، لا ملف أسطر.`,
        `**في أي تاريخ أُغلقت هذه القائمة؟** نسخة مجمَّدة لا يغيّرها أحد بعد ذلك في صمت.`,
        `**بأي قاعدة يكون الفوز؟** قاعدة مكتوبة ومعروضة على الناخبين، ويرفض التطبيق تغييرها بعد الافتتاح.`,
        `**من يستطيع أن يرى ماذا، ومتى؟** الجهة المنظِّمة، ولجنة الفرز، ومن يدير الخادم، والجميع.`,
      ], after: [
        `بقية هذه الصفحة تشرح هذه الأسطر الأربعة. وإن أردتم الاحتفاظ بفكرة واحدة فهي هذه: **نظام التصويت الإلكتروني الجيد يجعل الاعتراض بلا فائدة، لأن كل سؤال له جوابه من قبل.**`,
      ] },
      { heading: 'ما هو تطبيق التصويت؟ أربعة أشياء تحت كلمة واحدة', body: [
        `**تطبيق التصويت يتيح لكل شخص في قائمة أن يعبّر مرة واحدة، ويطبّق قاعدة معروفة مسبقاً، ويُخرج نتيجة يستطيع آخرون التحقق منها.** لكن الناس يطلبون تحت كلمة «تصويت» أربعة أشياء مختلفة جداً. ابحثوا عن حالتكم.`,
      ], list: [
        `**السؤال السريع.** تاريخ، أو قائمة طعام، أو مكان. لا قائمة ولا سرّ ولا رهان. تكفي استمارة: انظروا [كيف تُنشئون استمارة على الإنترنت](${L.formulaire}).`,
        `**استطلاع رأي الموظفين.** لا نبحث عن فائز، بل عن الحقيقة. يجب حماية الفرق الصغيرة، ثم عرض ما تقرّر. هذا هو عمل تطبيق استطلاع الرأي.`,
        `**التصويت الاسمي.** الجميع يرى من اختار ماذا، وهذا مقصود: مجلس إدارة، أو لجنة تقنية. يلزمه هوية موثوقة ومحضر واضح. والسرية هنا خطأ.`,
        `**الاقتراع السري ذو الرهان.** مكتب يُنتخب، أو حسابات تُعتمد، أو مشروع يُختار. يلزمه كل شيء: القائمة، والقاعدة، والسرية، والإثبات. وهذا هو قلب هذه الصفحة.`,
      ], after: [
        `تتعقّد مشاريع كثيرة لأن الأربعة تُطلب معاً. ابدؤوا بنوع واحد. **الاستطلاع الصادق والاقتراع السري لا يُبنيان بالطريقة نفسها.**`,
      ] },
      { heading: 'متى لا تبنون شيئاً', body: [
        `هذه هي الحالات التي يحسن فيها أن تحتفظوا بأموالكم.`,
      ], list: [
        `**مجموعة صغيرة في قاعة واحدة.** عشرون يداً مرفوعة، وشخص يعدّ، وآخر يتحقق. الأمر سريع ومرئي، ولا أحد يشك.`,
        `**تصويت واحد في السنة.** إن كانت أداة موجودة ومجرَّبة تغطي قاعدتكم فاستعملوها. تصويت واحد في السنة لا يبرّر برنامجاً خاصاً بكم.`,
        `**رهان كبير ولا أحد مستقلاً للمراقبة.** من دون نظرة خارجية، يترك حتى البرنامج الجيد شبهة. ابحثوا أولاً عن هذا الشخص.`,
        `**فريق فقد الثقة في إدارته.** البرنامج لا يصلح ذلك. وسيُقرأ استطلاع إضافي على أنه فخ.`,
      ], after: [
        `**تأتي اللحظة المناسبة حين تتكرّر ثلاث علامات:** عدة عمليات تصويت في السنة، وناخبون موزّعون على مدن عدة، ونقاش حول القائمة في كل مرة. وإن كانت حاجتكم أساساً هي مسك ملف الأعضاء والاشتراكات، فابدؤوا بـ[موقع الجمعية وبرنامجها](${L.asso}). ثم يُربط به التصويت لاحقاً.`,
      ] },
      { heading: 'القائمة: سطر واحد لكل شخص، ثم نسخة مجمَّدة', body: [
        `لنفتح ملف أعضاء جمعيتنا. فيه 214 سطراً. نجد فيه 168 عضواً مسدّداً، و23 متأخراً في الاشتراك، و7 انضموا بعد إغلاق القائمة، و5 غادروا، و11 سطراً مكرّراً: شخص سُجّل مرتين، «بن علي ك.» و«كريم بن علي».`,
        `قاعدة هذه الجمعية، وهي مخترعة للمثال، تطلب أن يمثّل الناخبون ثلثي القائمة على الأقل. **اتركوا مجموعات في القائمة أو أخرجوها، وانظروا هل تكفي 138 ورقة.**`,
      ], visual: 'tamis', after: [
        `على أساس 168 عضواً مسدّداً، يلزم 112 ناخباً. وعلى أساس الأشخاص الحقيقيين، وعددهم 203، يلزم 136: التصويت صحيح بزيادة صوتين. وعلى أساس 214 سطراً، يلزم 143، والتصويت باطل. **أحد عشر سطراً مكرّراً تكفي لإلغاء جمعية عامة لم يغشّ فيها أحد.**`,
        `هذا إذاً هو عمل التطبيق قبل الافتتاح:`,
      ], ordered: [
        `**تقريب الأسطر المكرّرة.** رقم العضوية نفسه، أو الهاتف نفسه، أو أسماء متقاربة. البرنامج يقترح، والإنسان يقرّر.`,
        `**عرض القاعدة بجانب كل اسم.** «مسدّد»، أو «متأخر منذ مارس»، أو «انضم بعد التاريخ». وليس مجرد نعم أو لا.`,
        `**فتح فترة للتصحيح.** يراجع كل شخص سطره ويطلب التصحيح، إلى غاية تاريخ معروف.`,
        `**الإغلاق ثم تجميد نسخة.** هذه النسخة مؤرَّخة. ويواصل الملف الحي حياته إلى جانبها، ولا يمسّ التصويت بعد ذلك.`,
        `**ترك كل تصحيح ظاهراً.** من صحّح، ومتى، ولماذا، ومن وافق. هذا هو مبدأ [السجل الذي لا يُعاد كتابته](${L.roles}).`,
      ] },
      { heading: 'التصويت نيابة عن شخص آخر: التوكيلات', body: [
        `شخص مريض يأتمن غيره على صوته. هذا طبيعي. وهو أيضاً مصدر للخلافات، حين يصل التوكيل على ورقة مجعّدة، في آخر دقيقة.`,
      ], list: [
        `**حدّ أقصى لكل شخص.** يحدّده نظامكم الأساسي، ويفرضه التطبيق. وعند التوكيل الزائد يقول لا، للجميع بالطريقة نفسها.`,
        `**يُمنح قبل الافتتاح.** من الشخص الغائب نفسه، وبعد التحقق من هويته. لا من الشخص الذي سيستفيد منه أبداً.`,
        `**يُؤكَّد للطرفين.** يتلقى الأول «لقد ائتمنتم غيركم على صوتكم»، ويتلقى الثاني «تحملون صوتين، صوتكم وصوتاً آخر».`,
        `**قابل للإلغاء إلى لحظة استعماله.** يتعافى الشخص ويريد أن يصوّت بنفسه: يسقط التوكيل. وإن كان الصوت قد دخل الصندوق فلا يخرج منه، والشاشة تقول ذلك.`,
        `**مكتوب في المحضر.** العدد فقط، لا الاختيار أبداً.`,
      ] },
      { heading: 'حين يزن صوت أكثر من صوت آخر', body: [
        `في الملكية المشتركة أو التعاونية أو الشركة، يصوّت الناس أحياناً بالحصص أو بالوحدات. الحساب بسيط. والخطر في مكان آخر.`,
      ], list: [
        `**الوزن يأتي من السجل.** يقرؤه التطبيق في النسخة المجمَّدة من القائمة. ولا يكتبه أحد عند الشباك يوم التصويت.`,
        `**يرى كل شخص وزنه قبل أن يصوّت.** الخطأ المكتشَف في ذلك اليوم يُصحَّح. أما المكتشَف عند النتيجة فيصبح نزاعاً.`,
        `**الوزن النادر يكشف صاحبه.** إن كان شخص واحد يملك 137 حصة وارتفعت النتيجة بمقدار 137، عرف الجميع ماذا اختار. فالنتيجة الموزونة ليست سرية دائماً.`,
        `**قولوا ذلك مسبقاً.** انشروا المجموع النهائي فقط، لا حساباً لكل وزن. وإن بقيت السرية مستحيلة فاكتبوا ذلك: هذا أصدق من وعد.`,
      ], after: [
        `للأعباء والشكاوى وحياة العمارة بين جمعيتين عامتين، انظروا [برنامج تسيير الملكية المشتركة](${L.syndic}).`,
      ] },
      { heading: 'النصاب مرئي للجميع', body: [
        `لا شيء يزعج أكثر من اجتماع دام ثلاث ساعات ثم أُلغي في النهاية. يجب أن يكون النصاب رقماً نراه يصعد، لا إعلاناً مفاجئاً.`,
        `تعرض الشاشة ثلاثة أشياء: حجم القائمة المجمَّدة، وعدد من صوّتوا، والعدد المطلوب بلوغه. ولا شيء غير ذلك. لا اتجاه ولا نتيجة جزئية.`,
        `قرّروا مسبقاً أيضاً ما الذي يُحسب. التوكيلات؟ الأوراق البيضاء؟ الحاضرون الذين لم يصوّتوا؟ **قراءتان لكلمة «حاضر» تعطيان نصابين، ولا نختار القراءة المناسبة بعد فوات الأوان.**`,
        `وإن كان النصاب مهدَّداً، يذكّر التطبيق من لم يصوّتوا بعد، مرة أو مرتين، برسالة قصيرة. والقناة المناسبة تتوقف على اللحظة: انظروا [الإشعار أم الرسالة النصية أم واتساب](${L.notif}).`,
      ] },
      { heading: 'إثبات أنه الشخص المقصود', body: [
        `الرابط العام الذي ينتقل في مجموعة هو باب مفتوح. يجب ربط كل دخول بسطر من القائمة. ولا توجد وسيلة كاملة. هذا ما توقفه كل وسيلة، وما تتركه يمرّ.`,
      ], list: [
        `**رابط شخصي يُرسَل إلى شخص واحد.** يوقف الرابط المتداول في مجموعة والتصويت مرتين. ولا يوقف من يعيد إرساله، أو من يقرأ رسائل قريب له.`,
        `**رمز برسالة نصية.** يبيّن أن الشخص يحمل الهاتف المسجَّل. ولا يوقف شريحة استولى عليها غيره، ولا رمزاً يُملى بصوت عالٍ. ويصنّف المعهد الأمريكي للمعايير NIST [الرمز المرسَل عبر شبكة الهاتف ضمن الوسائل المقيَّدة](${L.nist})، ويطلب توفير طريق آخر.`,
        `**رمز بالبريد الإلكتروني.** عملي لفريق يعمل في المكاتب. وقيمته من قيمة صندوق البريد نفسه.`,
        `**رقم عضوية أو بطاقة.** مفيد كإضافة. وحده لا يثبت شيئاً: الرقم يُقرأ على بطاقة ويُخمَّن.`,
        `**شخص يتحقق من وثيقة هوية عند طاولة.** أقدم الوسائل. وما زالت ممتازة داخل القاعة.`,
      ], after: [
        `**لتصويت ذي رهان، اجمعوا بين وسيلتين مختلفتين:** رابط شخصي ورمز مثلاً. وتفاصيل الرموز وإخفاقاتها والاحتيال عليها موجودة في [الدخول برمز عبر رسالة نصية أو واتساب](${L.otp}).`,
      ] },
      { heading: 'هاتف واحد لثلاثة، ومن لا يملك هاتفاً ذكياً، والورق', body: [
        `في قائمتكم أناس حقيقيون. الأب والأم والبنت أعضاء برقم واحد. وعضو قديم غيّر المتعامل. وعضوة ليس لديها إلا هاتف بأزرار.`,
      ], list: [
        `**عدة أشخاص برقم واحد.** يفتح الرمز شاشة فيها أسماؤهم. يأخذ كل واحد سطره ويصوّت بدوره، مع سؤال ثانٍ قد لا يعرف الآخرون جوابه. ويسجّل المحضر عدد الأرقام المشترَكة.`,
        `**رقم تغيّر.** يتم التصحيح قبل إغلاق القائمة، مع تحقق يقوم به إنسان. وبعد ذلك يمرّ الشخص عبر نقطة التصويت. وإلا فإن مجرد تغيير الرقم يسمح لشخص بأن يصوّت مكان غيره.`,
        `**لوحة إلكترونية في القاعة.** شخص يساعد على البدء، ثم يقف في الجهة الأخرى من الشاشة. ولا يرى الاختيار. وحاجز من الكرتون حول اللوحة يؤدي العمل جيداً.`,
        `**الورق والرقمي معاً.** قائمة حضور واحدة للاثنين. قبل تسليم ورقة تصويت، تُسجَّل عبارة «يصوّت على الورق» في التطبيق، فينطفئ رابط الشخص في الثانية نفسها. وإن انقطعت الشبكة عن القاعة، تمسك طاولة واحدة القائمة، ويُغلق التصويت عبر الإنترنت قبل ذلك.`,
      ], after: [
        `**اسألوا كل شخص كيف يريد أن يصوّت، قبل يوم التصويت.** ستعرفون كم لوحة وكم طاولة يلزم، ولن يُنسى أحد.`,
      ] },
      { heading: 'السرية: صندوقان، ولا شيء بينهما', body: [
        `في التصويت الورقي، تكون قائمة الحضور على الطاولة وتسقط الورقة في الصندوق. الأولى تعرف من جاء. والثاني يعرف ما الذي اختير. ولا شيء يربط بينهما. ومنصة التصويت الجيدة عبر الإنترنت تفعل الشيء نفسه تماماً.`,
        `**اختاروا من ينظر، وانظروا أي الألواح شفاف.**`,
      ], visual: 'vitrine', after: [
        `صندوق الأسماء يقول من صوّت. وصندوق الأوراق يحوي اختيارات بلا اسم، ولا ساعة دقيقة، ولا رقم ترتيب. **اللوح الأوسط، «من اختار ماذا»، يبقى معتماً للجميع.**`,
        `وثمة حالة تستحق الصراحة: الشخص الذي يدير الخادم. إن كان التطبيق سيئ البناء، استطاع أن يفتح لوحين إضافيين، هما النتيجة الجزئية واختيار كل شخص. ولا تمنعه أي جملة على الشاشة. البناء وحده يمنعه، وفحص يقوم به طرف آخر يثبت ذلك.`,
        `احذروا كلمة «مجهول الهوية» على الشاشة. قد تسجّل الأداة في سطر واحد رقم الشخص واختياره، ثم تخفي الاسم عند العرض. هذه ليست سرية بل ستارة: من يفتح قاعدة البيانات يقرأ كل شيء.`,
        `وحتى الصندوقان المنفصلان قد يتكلمان:`,
      ], ordered: [
        `**الساعة.** إن كانت قائمة الحضور تقول 18:42 والورقة كذلك، أمكن جمعهما من جديد. ولهذا السبب تنصح LimeSurvey، وهي أداة استطلاع معروفة، [بإيقاف التاريخ وعنوان IP والمدد](${L.lime}).`,
        `**الترتيب.** الشخص الثاني عشر والورقة الثانية عشرة. لذلك تُخلط الأوراق قبل فتح الصندوق.`,
        `**السجلات التقنية.** عنوان، أو خطأ، أو أداة لقياس الزيارات: يجب ألا يظهر الاختيار في أي منها.`,
        `**النتيجة الجزئية.** إن انتقل العدّاد من 40 إلى 41 بينما يصوّت أحدهم أمامكم، فقد عرفتم. لذلك لا نتيجة قبل الإغلاق، لأي أحد.`,
      ] },
      { heading: 'مفاتيح موزّعة، حتى لا يفتح أحد وحده', body: [
        `يمكن تشفير الأوراق منذ الهاتف. عندها يلزم مفتاح لفتح الصندوق. وإن أمسكه شخص واحد توقف كل شيء عليه. لذلك يُقسَّم المفتاح بين عدة أشخاص: الرئاسة، وعضو من لجنة الفرز، وممثل عن الطرف الآخر.`,
        `**اختاروا عتبة، مثلاً اثنين من ثلاثة.** لا أحد يفتح وحده، ومفتاح ضائع لا يقتل التصويت. لأن المفتاح الضائع ضائع فعلاً. وينبّه Belenios، وهو نظام نشره باحثون، إلى أن [لا أحد يستطيع استرجاعه](${L.belenios}).`,
        `جرّبوا الفتح مع الأشخاص الحقيقيين ومفاتيحهم الحقيقية، قبل التصويت الحقيقي. عندها تكتشفون المفتاح الذي بقي في حاسوب قديم.`,
      ] },
      { heading: 'ما لا يستطيع التصويت عن بُعد أن يعد به', body: [
        `لنكن صرحاء. لا يمنع أي نظام عن بُعد شخصاً من الوقوف خلف كتف من يصوّت. المعزل يمنع ذلك.`,
      ], list: [
        `**جواب معروف: إمكانية التصويت من جديد.** الورقة الأخيرة وحدها تُحسب. يصوّت الشخص أمام قريب مُلحّ، ثم يعيد وحده. ويتيح Belenios ذلك، ويقدّمه على أنه [حماية متوسطة](${L.belenios})، لا حلّ كامل.`,
        `**لكن لإعادة التصويت شرطاً.** لتعويض ورقة يجب معرفة أيّها. ومع صندوقين بسيطين بلا رابط يكون ذلك مستحيلاً. يلزم بروتوكول مشفَّر صُمّم لهذا الغرض. فاختاروا: تصويت واحد بسيط، أو إعادة تصويت مع بروتوكول منشور. ولا تتركوا أحداً يعدكم بالاثنين من دون أن يشرح كيف.`,
        `**تبقى قاعة تصويت مفتوحة.** ولو ساعة واحدة، ولو طاولة واحدة. إنها توفّر مكاناً هادئاً لمن لا يجده في بيته.`,
        `**للرهان الكبير، بروتوكول معروف وتدقيق مستقل.** لا تشفير يخترعه فريق، وفريقنا منهم. ويكتب أصحاب Helios، وهو نظام منشور آخر، أن التصويت عبر الإنترنت يناسب الحالات [التي لا تُتوقَّع فيها محاولة كبيرة للغش أو الضغط](${L.helios}).`,
      ], after: [
        `يوجد مرجع عمومي جيد في فرنسا. فقد حدّثت CNIL، وهي الهيئة الفرنسية لحماية البيانات، في أبريل 2026 [توصيتها حول التصويت الإلكتروني](${L.cnil}). وهي تصنّف الاقتراعات السرية في ثلاثة مستويات من المخاطر، وتركّز على خبرة مستقلة قبل أول استعمال. إنه مرجع تقني فرنسي، وليس قاعدة تُطبَّق في الجزائر. لكن أسئلته جيدة، ويمكنكم طرحها على أي شركة.`,
      ] },
      { heading: 'الإيصال: «ورقتي في الصندوق»', body: [
        `يصوّت الشخص، فتقول الشاشة «شكراً». هل وصل الصوت؟ يشكّ، ويتصل، ويعيد الكرّة. أعطوه إيصالاً.`,
        `الإيصال رقم يُسحب عشوائياً. وبعد الإغلاق ينشر التطبيق قائمة كل الأرقام الموجودة في الصندوق. يبحث كل شخص عن رقمه. **إن وجده فقد وصلت الورقة. وإن لم يجده قال ذلك والدليل في يده.**`,
        `يجب ألا يُظهر الإيصال الاختيار أبداً. لو أظهره لأمكن بيعه، أو لطالب به أحدهم: «أثبت لي أنك صوّتّ لي». وفي قاعدة البيانات، يجب ألا يوضع رقم الإيصال بجانب اختيار مقروء. وإلا فمن يعرف رقمكم يعرف صوتكم.`,
        `الرقم البسيط يثبت الوجود. ولا يثبت أن المحتوى احتُسب كما هو. لذلك يلزم نظام قابل للتحقق من البداية إلى النهاية. فعند Helios مثلاً، رقم التتبع هو [بصمة الصوت المشفَّر](${L.helios}). قولوا بوضوح لناخبيكم أي الاثنين تقدّمون.`,
      ] },
      { heading: 'القاعدة: مئة شخص، وثلاثة فائزين، ومرة بلا قرار', body: [
        `تطلب شركة من 100 موظف اختيار مشروع: مطعم، أو حافلة، أو قاعة راحة. ولن تتغير آراؤهم. 38 يفضّلون المطعم ثم قاعة الراحة ثم الحافلة. و33 يفضّلون الحافلة ثم قاعة الراحة ثم المطعم. و29 يفضّلون قاعة الراحة ثم الحافلة ثم المطعم.`,
        `**افتحوا بوابة بعد أخرى، وانظروا من يفوز.**`,
      ], visual: 'parcours', after: [
        `الأكثر أصواتاً: المطعم، بعدد 38. جولتان: تُقصى قاعة الراحة، وتذهب أصواتها، وعددها 29، إلى الحافلة، 33 + 29 = 62، فتفوز الحافلة مقابل 38. يؤشّر كل شخص على ما يقبله، وهو هنا خياراه الأولان: تنال قاعة الراحة 100. الأغلبية المطلقة في جولة واحدة: يلزم 51 صوتاً، والناقص 13، فلا يتقرّر شيء.`,
        `**الأشخاص أنفسهم، والآراء نفسها، وثلاثة فائزين، ومرة بلا قرار.** لا توجد قاعدة خاطئة بين هذه القواعد. الخطأ هو اختيار القاعدة بعد رؤية الأوراق.`,
        `لذلك تُكتب القاعدة مسبقاً، وتُعرض على شاشة التصويت، ويرفض التطبيق تغييرها بعد الافتتاح. حتى بطلب من الرئاسة. وخصوصاً بطلب من الرئاسة.`,
      ] },
      { heading: 'الورقة البيضاء، والتعادل، والحد الأدنى للمشاركة', body: [
        `ثلاثة أسطر صغيرة يسهل نسيانها في النظام الداخلي. وهي التي تفتح باب الخلاف.`,
      ], list: [
        `**الورقة البيضاء.** هل تُحسب في النصاب؟ وهل تُحسب في الأغلبية؟ مع 100 ناخب و10 أوراق بيضاء، تكون الأغلبية المطلقة 51 أو 46 بحسب الجواب.`,
        `**التعادل.** جولة جديدة، أو صوت الرئاسة المرجّح، أو قرعة أمام شهود، أو بقاء الوضع كما هو. سطر واحد يُختار مسبقاً.`,
        `**الحد الأدنى للمشاركة.** ماذا يحدث إن صوّت عدد قليل جداً؟ تمديد، أو تاريخ ثانٍ، أو عتبة أدنى؟ قولوا ذلك الآن.`,
        `**عدد الاختيارات.** إن كان المطلوب انتخاب خمسة أشخاص، فهل يجوز التأشير على ثلاثة؟ يجب أن تمنع الشاشة التأشير على ستة، وأن تقبل ثلاثة إن كانت القاعدة تقبل ذلك.`,
      ], after: [
        `**اعرضوا صفحة القواعد هذه على محامٍ مع نظامكم الأساسي.** لا يصحّ التصويت عن بُعد إلا إذا قبلته نصوصكم والقواعد التي تنطبق عليكم. تحققوا من ذلك قبل البدء، لا بعده. نحن نبني البرنامج، ولا نعطي هذا الرأي.`,
      ] },
      { heading: 'شاشة ورقة التصويت: بالإبهام وبلا فخاخ', body: [
        `يفتح أحدهم الرابط في الحافلة، تحت الشمس، بإبهام واحد. يجب أن تكون الشاشة عادلة بكل معنى الكلمة.`,
      ], list: [
        `**ترتيب المترشحين.** الاسم الأول يجذب العين. اسحبوا الترتيب عشوائياً لكل شخص، أو احتفظوا بترتيب ثابت، وقولوا أيهما.`,
        `**صور بالحجم نفسه،** والإطار نفسه، وطول النص نفسه. صورة من استوديو بجانب مربع رمادي هي اختيار مسبق.`,
        `**سؤال واحد في كل مرة.** ثم شاشة تأكيد: «لقد اخترتم هذا. إرسال، أو رجوع».`,
        `**«ورقة بيضاء» اختيار حقيقي،** بزر في حجم الأزرار الأخرى. لا خانة فارغة نفسّرها.`,
        `**العربية والفرنسية على قدم المساواة.** المحتوى نفسه، يراجعه الشخص نفسه. وفي العربية تنعكس الشاشة كلها، لا النص وحده.`,
        `**مقروءة للجميع.** حروف كبيرة، وشاشة يستطيع قارئ الشاشة أن يقرأها، وأزرار عريضة. ويطلب معيار WCAG 2.2 [أهدافاً لا تقلّ عن 24 بكسل في 24 وحدّاً أدنى لتباين النص](${L.wcag}). استهدفوا حجماً أكبر: هنا، زلّة إصبع تعني صوتاً خاطئاً.`,
      ], after: [
        `اطلبوا من أكبر شخص سناً في قائمتكم أن يجرّب الشاشة. من دون مساعدته. حيث يتوقف يوجد عيب.`,
      ] },
      { heading: 'تنقطع الشبكة في تلك اللحظة بالذات', body: [
        `يضغط الشخص على «إرسال». يدور المؤشر. تختفي الشبكة. هل صوّت؟ يضغط من جديد، ثلاث مرات.`,
        `**ثلاث ضغطات يجب أن تصنع ورقة واحدة.** يعطي الهاتف لعملية الإرسال رقماً، مرة واحدة ونهائية. ويعيد الإرسال كلما لزم بالرقم نفسه. يقبل الخادم الأولى، ويجيب التالية: «استُلمت من قبل، وهذا إيصالكم».`,
        `ولا تقول الشاشة «استُلم» إلا إذا قال الخادم ذلك. وإلى ذلك الحين تعرض «لم يُرسَل بعد، نحاول من جديد». لا نجاح وهمي أبداً.`,
        `وثمة فرق مهم عن التطبيقات الأخرى: هنا لا نحفظ صوتاً في الهاتف لنرسله غداً. فبعد الإغلاق لن يُحتسب، وسيظن الشخص أنه صوّت. لذلك تُعرض ساعة الإغلاق بخط كبير. والآلية العامة مشروحة في [التطبيق الذي يعمل بلا شبكة](${L.horsligne}).`,
      ] },
      { heading: 'الافتتاح والإغلاق، وتدوين ما يحدث بينهما', body: [
        `ساعة التصويت هي ساعة الخادم، لا ساعة الهاتف. جهاز متقدّم بست دقائق لا يُغلق شيئاً. ويشبه هذا الموضوع الثواني الأخيرة في البيع: انظروا [المزادات وساعة الخادم](${L.encheres}).`,
      ], list: [
        `**يجري الافتتاح أمام شهود.** يرون صندوقاً فارغاً: صفر أوراق، وصفر أسماء مؤشَّرة.`,
        `**للإغلاق قاعدة مكتوبة.** عند 20:00، هل يستطيع من فتح ورقته أن يُنهي؟ اختاروا، مثلاً «الإرسال المستلَم قبل 20:00»، واعرضوا ذلك.`,
        `**التمديد يترك أثراً.** من قرّره، وفي أي ساعة، ولأي سبب. ويُطبَّق على الجميع ويظهر في المحضر.`,
        `**دفتر للحوادث.** «18:10، تأخر الرسائل النصية عند أحد المتعاملين، وأعدنا الاتصال باثني عشر شخصاً.» حين يُكتب في حينه، يُطفئ لوم اليوم التالي.`,
        `**هناك من يراقب.** اسم ورقم هاتف طوال مدة الافتتاح. تصل الأسئلة في البداية وفي الدقائق العشر الأخيرة.`,
      ] },
      { heading: 'الفرز والمحضر', body: [
        `حانت ساعة الإغلاق. تأتي لجنة الفرز بمفاتيحها، فيُفتح الصندوق ويظهر المجموع. ثم يُعدّ التطبيق وثيقة يستطيع الجميع قراءتها.`,
      ], list: [
        `**القاعدة كما كُتبت مسبقاً.** مع تاريخ آخر تغيير فيها.`,
        `**القائمة:** الحجم، وتاريخ الإغلاق، وعدد التصحيحات.`,
        `**الأرقام:** الناخبون، والأوراق، والأوراق البيضاء، والتوكيلات، والنصاب. ويجب أن يساوي عدد الأشخاص المؤشَّرين عدد الأوراق. وإلا نتوقف ونبحث عن السبب.`,
        `**الحوادث والتمديدات،** منقولة من الدفتر.`,
        `**النتيجة،** والتوقيعات.`,
      ], after: [
        `إلى جانب ملف PDF، يوجد ملف قابل للتصدير فيه كل الأوراق، بلا أسماء ومختلطة. **يجب أن يستطيع شخص آخر، بأداة أخرى، إعادة العدّ والوصول إلى النتيجة نفسها.** وإن رفض مزوّدكم هذا التصدير فاسألوه لماذا.`,
        `وأخيراً، لا يُحفظ كل شيء. يبقى المحضر. وتُمحى الرموز والروابط وأرقام الهواتف. أما الأوراق وقائمة الحضور فتذهب في تاريخ يُحدَّد مسبقاً، بعد انقضاء أجل الاعتراض. وتُمحى النسخ الاحتياطية أيضاً، وإلا فلم يُمحَ شيء.`,
      ] },
      { heading: 'الاستطلاع الداخلي: فريق من ثلاثة لا يكون مجهولاً أبداً', body: [
        `لننتقل إلى موضوع آخر: استطلاع رأي داخل شركة. أجاب 96 موظفاً، كلهم. ووعدت الشاشة بإخفاء الهوية. تفتح الإدارة النتيجة حسب الفرق. فريق فيه ثلاثة أشخاص، ونتيجته منخفضة جداً. الجميع يعرف من تكلّم.`,
        `الحل اسمه الحد الأدنى للمجموعة: تحت عدد معيّن لا يُعرض شيء. **غيّروا هذا العدد، وانظروا جيداً إلى ما يحدث عند أربعة.**`,
      ], visual: 'etagere', after: [
        `عند أربعة يوجد فريق واحد أصغر من اللازم: فريق الثلاثة. نغطّيه. لكن المجموع معروف، والفرق السبعة الأخرى كذلك. 96 − 93 = 3: عملية طرح واحدة، فيظهر الفريق المخفي من جديد. **لذلك نغطّي الفريق الذي يليه أيضاً، فريق الأربعة.** يبقى خليط من سبعة أشخاص لا يمكن الفصل بينهم.`,
        `يعرف الإحصائيون هذا الفخ جيداً. وتتحدث المصلحة الإحصائية للحكومة البريطانية عن [حجب ثانوي](${L.sdc}): تُخفى خانات أخرى حتى لا تُستخرج الأولى بالطرح.`,
        `اطلبوا من البرنامج أن يفعل ذلك وحده. فالشخص المستعجل سينسى.`,
      ] },
      { heading: 'المرشّحات، والجُمل، وما يأتي بعدها', body: [
        `لا يكفي الحد الأدنى للمجموعة دائماً. هذه هي الطرق الأخرى للتعرف على شخص من دون قصد.`,
      ], list: [
        `**تقاطع المرشّحات.** فريق من 22، ونساء، وأكثر من عشر سنوات أقدمية: يبقى شخص واحد. لذلك يُطبَّق الحد على التقاطع، لا على الفريق وحده.`,
        `**التعليقات الحرة.** نتعرف على زميل من أسلوبه، أو لغته، أو حكاية يرويها. نبّهوا قبل الكتابة، واعرضوا المواضيع بدل الاقتباسات.`,
        `**الأسئلة المائلة.** «هل أنتم راضون عن مطعمنا الجديد الجميل؟» ليس سؤالاً. الأفضل: «ما رأيكم في المطعم؟»، مع جواب «لا أذهب إليه».`,
        `**أسئلة كثيرة جداً.** خمسة أسئلة قصيرة خير من أربعين. عند السؤال العشرين قد يؤشّر الناس عشوائياً.`,
        `**الصمت بعد ذلك.** هذا هو الأخطر. اعرضوا خلال الأسبوع ما قرأتم، وما ستغيّرون، وما لن تغيّروه. **استطلاع بلا متابعة يعلّم الناس ألا يجيبوا.**`,
      ], after: [
        `كثيراً ما يجد تطبيق استطلاع الرأي مكانه في [الشبكة الداخلية للشركة](${L.intranet})، حيث يذهب الناس أصلاً. لكن احفظوا الأجوبة على حدة، حتى لا يتبعها اسم صاحب الجلسة.`,
      ] },
      { heading: 'الذكاء الاصطناعي يقرأ الجمل ولا يعدّ الأصوات', body: [
        `مئتا تعليق بالعربية والفرنسية والدارجة، وغالباً الثلاث في جملة واحدة. هنا يساعد الذكاء الاصطناعي حقاً.`,
      ], list: [
        `**التجميع حسب الموضوع مع العدد.** «أوقات الحافلة: 34 تعليقاً.» ويستطيع القارئ التحقق من التجميع.`,
        `**الترجمة** من دون فقدان معنى تعبير ما.`,
        `**كشف سؤال مائل** قبل إرسال الاستطلاع.`,
        `**التنبيه إلى تعليق يكشف هوية شخص،** ليعيد إنسان صياغته قبل عرضه.`,
      ], after: [
        `**ثلاثة أشياء يجب ألا يفعلها أبداً:** أن يخمّن من كتب تعليقاً، أو أن يتنبأ كيف سيصوّت شخص، أو أن يعدّ الأوراق. تكفي عملية جمع، وهي قابلة للتحقق. وللأجوبة الحساسة، يمكن أن يعمل الذكاء الاصطناعي على خوادمكم. انظروا [إدخال الذكاء الاصطناعي في تطبيق](${L.iaapp}) و[عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'خمسة أرقام تقول إن كان الأمر ينجح', body: [
        `انظروا إليها بعد كل تصويت، وقارنوها بالتصويت السابق.`,
      ], preOrdered: [
        `**المشاركة،** محسوبة على القائمة المجمَّدة. لا على الملف ذي 214 سطراً.`,
        `**من أُوقفوا عند الباب وحُلّت مشكلتهم قبل الإغلاق.** إن أُوقف عشرة وصوّت العشرة، فالنظام يعمل. وإن بقي اثنان في الخارج فابحثوا عن السبب.`,
        `**الأوراق المتنازع عليها لاحقاً.** الهدف هو صفر، لأن الشكوك تُحسم عند المدخل.`,
        `**الوقت بين الإغلاق ونشر المحضر.** كلما طال، استقرت الإشاعات.`,
        `**تصحيحات القائمة قبل إغلاقها.** كثرتها في أول تصويت علامة جيدة: أنتم تنظّفون. وكثرتها في الثالث تعني أن الملف مهمَل.`,
      ] },
      { heading: 'لمنظمتكم، أم للبيع لغيركم', body: [
        `بعد تصويت ناجح، تطلب اتحادية مجاورة الأداة نفسها. هل تبيعون برنامج التصويت الخاص بكم؟ نعم، ربما. لكنه مشروع ثانٍ.`,
      ], list: [
        `**كل منظمة منفصلة.** قوائمها، ولجان فرزها، ومفاتيحها. خطأ عرض واحد بين زبونين، وتنتهي الثقة. انظروا [برنامج SaaS بزبائن منفصلين جيداً](${L.multi}).`,
        `**تصبح القاعدة إعداداً.** النصاب، والأوراق البيضاء، والأوزان، والتوكيلات، والجولات. وكل إعداد تركيبة إضافية يجب اختبارها.`,
        `**تصبحون أنتم من يدير الخادم.** سيسألكم زبائنكم عمّا تستطيعون رؤيته. حضّروا جواباً صادقاً وقصيراً وقابلاً للتحقق.`,
        `**تأتي عمليات التصويت في وقت واحد.** قد تتجمع الجمعيات العامة في أسابيع قليلة، وأحياناً في المساء نفسه.`,
        `**اختاروا مجالاً أول.** النوادي، أو الملكيات المشتركة، أو الشركات. فالنادي مثلاً لديه رخصه وفرقه: انظروا [برنامج النادي الرياضي](${L.club}).`,
      ] },
      { heading: 'التقدم على مراحل، مع إثبات في كل مرة', body: [
        `لا يُحكم على برنامج التصويت من عرض تقديمي. يُحكم عليه بما تحققتم منه بأنفسكم.`,
      ], preOrdered: [
        `**تصويت تجريبي بالقائمة الحقيقية.** «شاي أم قهوة؟» الإثبات: صوّت الجميع مرة واحدة، وأعطى العدّ باليد الرقم نفسه.`,
        `**القائمة.** الإثبات: وُجدت الأسطر المكرّرة، وجُمّدت النسخة، وترك التصحيح المتأخر أثراً ظاهراً.`,
        `**الباب.** الإثبات: رابط أُعيد إرساله، ورقم مشترَك، وشخص بلا هاتف ذكي، تُعالَج الحالات الثلاث أمامكم.`,
        `**السرية.** الإثبات: شخص من الخارج يفتح قاعدة البيانات والسجلات، بكل الصلاحيات، ولا يستطيع ربط اسم باختيار.`,
        `**الانقطاع.** الإثبات: وضع الطيران لحظة الإرسال، وثلاث ضغطات، وورقة واحدة.`,
        `**الفتح بعدة مفاتيح.** الإثبات: مفتاح غائب، فيُفتح الصندوق وفق العتبة المتفق عليها، أو لا يُفتح إطلاقاً.`,
        `**تصويت حقيقي برهان صغير.** وبعده فقط الجمعية العامة.`,
      ], after: [
        `**إن كشفت المرحلة الأولى أن قائمتكم خاطئة، فقد ربحتم شيئاً.** كنتم ستكتشفون ذلك في اليوم التالي للجمعية العامة.`,
      ] },
      { heading: 'ممّ يتكوّن التطبيق', body: [
        `هذه هي القطع بكلمات بسيطة، لتقرؤوا أي عرض من دون أن تكونوا تقنيين.`,
      ], list: [
        `**صفحة ويب للتصويت.** تُفتح من رابط، من دون تثبيت أي شيء. ولتصويت مرة في السنة، تكاد تكون دائماً الاختيار الصحيح.`,
        `**تطبيق للهاتف،** إن كان أعضاؤكم يستعملونه لشيء آخر، أو إن كنتم تستطلعون الرأي كثيراً. انظروا [عملنا في التطبيقات](${L.mobile}).`,
        `**فضاء للجهة المنظِّمة:** القائمة، والقاعدة، والتذكيرات، والحوادث.`,
        `**فضاء للجنة الفرز،** بمفاتيحها، منفصل عن السابق.`,
        `**خادم** يحدّد الساعة، ويحفظ الصندوقين، ويرفض غير المسموح به.`,
        `**خدمة لإرسال الرسائل النصية والبريد** تُظهر ما وصل، لا ما أُرسل فقط.`,
      ], after: [
        `أما الأمن العام، من كلمات مرور وتحديثات وصلاحيات، فيتبع قواعد [كل تطبيق محمي جيداً](${L.secu}).`,
      ] },
      { heading: 'إلى المسؤول التقني لديكم', body: [
        `عشر نقاط دقيقة تقارنون بها أي مقترح تقني.`,
      ], list: [
        `**قيد تفرّد في قاعدة البيانات:** اقتراع واحد، وشخص واحد، وعلامة واحدة. لا تحقق داخل الشيفرة يتجاوزه طلبان متزامنان.`,
        `**تُكتب العلامة والورقة معاً أو لا تُكتبان.** معاملة واحدة. وإلا ترك العطل اسماً بلا ورقة، أو العكس.`,
        `**لكن يجب ألا يربط بينهما شيء بعد ذلك.** انتبهوا، فقاعدة البيانات تتذكر: يحفظ PostgreSQL في كل سطر [معرّف المعاملة التي كتبته](${L.pgsys}). وسطران كُتبا معاً يحملان المعرّف نفسه. أعيدوا كتابة الأوراق بترتيب عشوائي قبل فتح الصندوق، وفكّروا في سجلات القاعدة وفي النسخ الاحتياطية.`,
        `**معرّفات عشوائية** للأوراق والإيصالات. لا 1 و2 و3 أبداً.`,
        `**طلب يمكن تكراره.** مفتاح إرسال فريد، يُتحقق منه في الخادم، والجواب نفسه عند كل تكرار.`,
        `**لا اختيار في عنوان، ولا سجل، ولا أداة أخطاء أو زيارات.** ابحثوا عنه بأنفسكم بعد تصويت تجريبي.`,
        `**ساعة الخادم،** المرجع الوحيد للافتتاح والإغلاق.`,
        `**اختبار حمل في اللحظتين الساخنتين:** الافتتاح والدقائق العشر الأخيرة. والرسائل النصية أيضاً.`,
        `**اختبارات بجهازين** للشخص نفسه، في الثانية نفسها، أحدهما بلا شبكة.`,
        `**اقرؤوا قبل أن تخترعوا.** ينشر Belenios وHelios البروتوكول والشيفرة. ادرسوهما، وانطلقوا منهما لكل اقتراع سري ذي رهان.`,
      ] },
      { heading: 'صفحة واحدة تُملأ ثم تُرسَل', body: [
        `انسخوا هذه الأسطر، وأكملوها، وأرسلوا النص نفسه إلى كل شركة.`,
      ], preOrdered: [
        `**نوع التصويت لدينا:** استطلاع، أو تصويت اسمي، أو اقتراع سري ذو رهان.`,
        `**قائمتنا:** عدد الأسطر، وعدد الأشخاص، ومن يمسكها، وتاريخ الإغلاق.`,
        `**من له حق التصويت،** والحالات الحدّية: التأخر، والانضمام المتأخر، والمغادرة.`,
        `**قاعدتنا:** الحساب، والنصاب، والأوراق البيضاء، والتعادل.`,
        `**التوكيلات والأوزان:** الحد الأقصى، وآخر أجل، والسجل الأصلي.`,
        `**كيف يثبت أعضاؤنا هويتهم،** وكم منهم بلا هاتف ذكي.`,
        `**من يمسك المفاتيح،** وكم منها يلزم للفتح.`,
        `**ما يجب ألا تراه الجهة المنظِّمة أبداً.**`,
        `**اللغات،** وحجم النص.`,
        `**ما يُحفظ وما يُمحى، ومتى.**`,
        `**الإثبات الأول المطلوب:** تصويت بلا رهان، بالقائمة الحقيقية، يُعاد عدّه باليد.`,
      ], after: [
        `ثم لمقارنة الأجوبة، انظروا [دفتر الشروط وثلاثة عروض](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق تصويت في الجزائر', body: [
        `لا تقدّم هذه الصفحة أي ترتيب. ولنقلها بصراحة: **لم نتحقق أيُّ هذه الشركات سبق أن بنت تطبيق تصويت.** هذه قوائم بمصادرها، لتعرفوا بمن تتصلون.`,
      ], list: [
        `**لمنصة مرتبطة بملف أعضائكم:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**لتطبيق على آيفون وأندرويد:** [شركات تطوير التطبيقات](${L.topApp}).`,
        `**للتدقيق المستقل في السرية:** [شركات الأمن السيبراني](${L.cyber}). اختاروا شركة غير التي تبني.`,
        `**لبيع الأداة لمنظمات أخرى:** [تطوير برامج SaaS](${L.saasList}).`,
        `**لإرسال الرموز:** [خدمات الرسائل النصية](${L.sms}).`,
      ], after: [
        `ثم اطرحوا هذه الأسئلة السبعة على كل شركة، وعلينا نحن أيضاً.`,
      ], ordered: [
        `**«أروني قاعدة البيانات بعد تصويت تجريبي. أين كُتب اختياري، وبجانب ماذا؟»**`,
        `**«بكل الصلاحيات على الخادم، ماذا تستطيعون أن تقرؤوا أثناء التصويت؟»**`,
        `**«استوردوا قائمتي ذات 214 سطراً. كم شخصاً تجدون؟»**`,
        `**«أنا الرئاسة وأريد تغيير القاعدة بعد الافتتاح. بماذا يجيب التطبيق؟»**`,
        `**«اقطعوا الشبكة أثناء الإرسال واضغطوا ثلاث مرات. كم ورقة؟»**`,
        `**«أعطوني ملف التصدير. هل يستطيع شخص آخر إعادة العدّ من دونكم؟»**`,
        `**«من خارج شركتكم فحص السرية؟»** وإن كان الجواب «لا أحد»، فاسألوا كيف يمكنكم طلب هذا الفحص.`,
      ] },
      { heading: 'Symloop: أحضروا قائمتكم، وسنبدأ بها', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني البرمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات الويب، وبرامج SaaS، وأنظمة الذكاء الاصطناعي.`,
        `هكذا نعمل.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** نوع تصويتكم، وقاعدتكم، وما لن تراه الجهة المنظِّمة أبداً.`,
        `**عرض حيّ كل أسبوعين.** اطلبوا أن تصوّتوا فيه مرتين وأن تقطعوا الشبكة.`,
        `**الشيفرة والحسابات باسمكم.** ولأي قاعدة أخرى، حول البيانات أو التدقيق مثلاً، اطلبوا كتابتها في النطاق.`,
        `**ذكاء اصطناعي خاص إن احتاجته استطلاعاتكم،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** اقرؤوه بأنفسكم.`,
      ], after: [
        `انظروا [تطوير البرمجيات لدينا](${L.soft})، ثم [راسلونا](${L.contact}) بثلاثة أرقام: أسطر ملفكم، ومن لهم حق التصويت، والفارق في آخر تصويت لكم. وإن كانت أداة موجودة تكفي، فابدؤوا بها.`,
      ] },
      { heading: 'أسئلتكم عن التصويت عبر الإنترنت', faq: [
        { q: 'هل يوجد تطبيق مجاني للتصويت الإلكتروني؟', a: `نعم، ولاختيار تاريخ أو قائمة طعام أو لمعرفة رأي سريع تكفي استمارة مجانية. وللاقتراع السري تستحق أنظمة منشورة مثل Belenios التجربة. ويُبنى تطبيق خاص حين يجب ربط التصويت بملف الأعضاء، أو إدارة الأوزان والتوكيلات، أو التصويت كثيراً بقواعدكم.` },
        { q: 'هل تستطيع الجهة المنظِّمة أن ترى كيف صوّتّ؟', a: `لا، إن كان التطبيق مبنياً جيداً. إنها ترى القائمة، ومن صوّت، وعدد الأوراق. ولا ترى النتيجة الجزئية ولا اختيار أي شخص. اطلبوا رؤية قاعدة البيانات بعد تصويت تجريبي: إن كان اسمكم واختياركم في السطر نفسه، فعبارة «مجهول الهوية» لا تساوي شيئاً.` },
        { q: 'هل يمكن التصويت مرتين؟', a: `لا. لا تقبل قاعدة البيانات إلا علامة واحدة لكل شخص، حتى لو ضغط ثلاث مرات أو استعمل هاتفين. وتسمح بعض الأنظمة بإعادة التصويت عن قصد، فتُحسب الورقة الأخيرة وحدها. وهذا يتطلب بروتوكولاً مشفَّراً مُعدّاً لذلك، لا مجرد خانة تأشير.` },
        { q: 'ماذا عن الأعضاء الذين لا يملكون هاتفاً ذكياً؟', a: `يصوّتون على لوحة إلكترونية في القاعة، أو في نقطة تصويت مع شخص يساعد ولا يرى الشاشة، أو على الورق. وتخدم قائمة الحضور نفسها الجميع. وحين يصوّت شخص بطريقة، تُغلق أمامه الطرق الأخرى.` },
        { q: 'كيف تُدار التوكيلات عبر الإنترنت؟', a: `يمنحها الشخص الغائب بنفسه، قبل الافتتاح، بعد إثبات هويته. ويتحقق التطبيق من الحد الأقصى لكل شخص ويُعلم الطرفين. ويبقى التوكيل قابلاً للإلغاء ما لم يُستعمل. ويذكر المحضر عددها، لا الاختيارات أبداً.` },
        { q: 'كيف يُحسب النصاب؟', a: `على القائمة المجمَّدة، لا على الملف الخام. في مثالنا، تطلب قاعدة الثلثين 136 ناخباً حين يكون عدد الأشخاص 203، لكنها تطلب 143 حين يكون عدد الأسطر 214. ومع 138 ورقة يكون التصويت صحيحاً في الحالة الأولى وباطلاً في الثانية. احذفوا الأسطر المكرّرة قبل إغلاق القائمة.` },
        { q: 'هل يمكن التصويت بالحصص في الملكية المشتركة؟', a: `نعم. يأتي وزن كل شخص من السجل، في النسخة المجمَّدة من القائمة، ويُعرض قبل التصويت. وانتبهوا إلى السرية: إن كان لشخص واحد وزن نادر، فقد يكشف المجموع اختياره. انشروا النتيجة النهائية فقط، ونبّهوا الناس.` },
        { q: 'هل الاستطلاع المجهول في الشركة مجهول حقاً؟', a: `فقط إن حُجبت الفرق الصغيرة، ولم تتقاطع المرشّحات حتى تصل إلى شخص واحد، ولم يُحفظ الاسم مع الجواب. في مثالنا، حيث عدد الأشخاص 96، يفرض الحد 4 تغطية فريقين، فريق الـ3 وفريق الـ4، أي 7 أشخاص.` },
        { q: 'هل يمكن أن يكون التطبيق بالعربية والفرنسية؟', a: `نعم، على قدم المساواة. تُراجَع نسختا ورقة التصويت جنباً إلى جنب، ويبقى ترتيب الاختيارات نفسه في اللغتين للشخص الواحد. وفي الاستطلاع يمكن كتابة التعليقات بالدارجة: يساعد الذكاء الاصطناعي على تجميعها وترجمتها.` },
        { q: 'ماذا يحدث إن انقطعت الشبكة أثناء التصويت؟', a: `يحتفظ الهاتف برقم الإرسال ويحاول من جديد. وتعرض الشاشة «لم يُرسَل بعد» إلى أن يجيب الخادم. وتعطي المحاولات المتعددة ورقة واحدة وإيصالاً واحداً. وإن اقتربت ساعة الإغلاق، قالت الشاشة ذلك وبيّنت نقطة التصويت أو الرقم الذي يمكن الاتصال به.` },
        { q: 'هل التصويت عبر الإنترنت صحيح؟', a: `هذا يتوقف على نظامكم الأساسي وعلى القواعد التي تنطبق على منظمتكم. اطلبوا من محامٍ التحقق من هذه النقطة قبل البدء، والنص في يده. يستطيع التطبيق أن يوفّر القائمة المجمَّدة والقاعدة والمحضر وملف التصدير. ولا يستطيع أن يقرّر مكان القانون.` },
        { q: 'ماذا نحضّر قبل الاتصال بشركة؟', a: `ملفكم كما هو، من دون تنظيفه. ونظامكم الأساسي، أو الصفحة التي تتحدث عن التصويت. وعدد عمليات التصويت في السنة. وعدد الأشخاص بلا هاتف ذكي. وقصة آخر اعتراض لديكم: هي التي ستقول ماذا نبني أولاً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الشك يُحسم عند الباب، لا عند الفرز.' },
      { after: 10, text: '«مجهول الهوية» على الشاشة قد تكون مجرد ستارة.' },
      { after: 14, text: 'الخطأ هو اختيار القاعدة بعد رؤية الأوراق.' },
    ],
    cta: { eyebrow: 'ملفكم، وقواعدكم، وجمعيتكم العامة القادمة', title: 'كم سطراً في ملفكم، وكم شخصاً؟', body: 'إن اختلف الرقمان، فلدى تصويتكم القادم مشكلة من الآن، وحلّها قبل الافتتاح. أرسلوا إلينا هذين الرقمين. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض حيّ كل أسبوعين، والشيفرة والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.asso, kind: 'الجمعيات', name: 'موقع الجمعية: الأعضاء والاشتراكات' },
      { href: L.syndic, kind: 'الملكية المشتركة', name: 'برنامج الملكية المشتركة: الأعباء والشكاوى' },
      { href: L.roles, kind: 'الصلاحيات', name: 'من يرى ماذا ومن يغيّر ماذا: الأدوار والسجل' },
      { href: L.otp, kind: 'الدخول', name: 'رموز الرسائل النصية وواتساب: ماذا تثبت' },
      { href: L.intranet, kind: 'الشركة', name: 'إنشاء شبكة داخلية تفتحها الفرق' },
      { href: L.multi, kind: 'SaaS', name: 'برنامج SaaS يبقى فيه كل زبون منفصلاً' },
    ] },
  },
};

const KEYWORDS = "application de vote en ligne, application de vote, application vote en ligne algérie, vote en ligne algérie, logiciel vote en ligne, logiciel de vote, plateforme de vote en ligne, créer un vote en ligne, système de vote en ligne, vote en ligne association, vote en ligne assemblée générale, vote en ligne entreprise, vote en ligne copropriété, vote à distance, vote électronique association, scrutin secret en ligne, procuration en ligne, quorum assemblée générale, application sondage, logiciel de sondage, sondage interne entreprise, sondage anonyme salariés, créer une application de vote, meilleure entreprise application de vote algérie, online voting app, online voting software, online voting app Algeria, voting app development, online voting platform, association voting software, general meeting voting, company voting app, survey app for companies, employee survey software, anonymous staff survey, weighted voting, تطبيق التصويت الإلكتروني, منصة التصويت عبر الإنترنت, برنامج التصويت, نظام التصويت الإلكتروني, التصويت في الجمعية العامة, تطبيق استطلاع الرأي, استطلاع رأي الموظفين, التصويت الإلكتروني في الجزائر, إنشاء تطبيق تصويت";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
