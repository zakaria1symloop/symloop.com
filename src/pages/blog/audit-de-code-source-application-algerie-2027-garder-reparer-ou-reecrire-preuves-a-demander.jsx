import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/audit-de-code-source-application-algerie-2027-garder-reparer-ou-reecrire-preuves-a-demander.mjs';

const SLUG = 'audit-de-code-source-application-algerie-2027-garder-reparer-ou-reecrire-preuves-a-demander';
const FIGURES = ['preuves', 'plans', 'copies', 'tri', 'temps'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  cybers: '/entreprises-cybersecurite-algerie/',
  infos: '/entreprises-informatiques-algerie/',
  freelance: '/freelance-algerie/',
  bloque: '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/',
  cyber: '/blog/cybersecurite-entreprise-algerie-2027-audit-de-securite-informatique-ou-test-d-intrusion-ce-qu-il-regarde-rapport-priorites-corrections/',
  plante: '/blog/application-qui-plante-algerie-2027-pourquoi-elle-se-ferme-chez-vos-clients-rapports-de-plantage-taux-sans-plantage-telephones-modestes/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  livrer: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
  donnees: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  creeria: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  maint: '/blog/maintenance-support-application-algerie/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  metier: '/blog/developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  choisir: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  debt: 'https://martinfowler.com/bliki/TechnicalDebt.html',
  review: 'https://google.github.io/eng-practices/review/reviewer/looking-for.html',
  shortlog: 'https://git-scm.com/docs/git-shortlog',
  ghsecret: 'https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning',
  sbom: 'https://www.cisa.gov/topics/information-communications-technology-supply-chain-security/sbom',
  npm: 'https://docs.npmjs.com/cli/v11/commands/npm-audit/',
  semver: 'https://semver.org/',
  play: 'https://developer.android.com/google/play/requirements/target-sdk',
  apple: 'https://developer.apple.com/support/upcoming-requirements/',
};

const CONTENT = {
  fr: {
    kind: 'Propriétaires d’application, reprise, rachat, prototype · Garder, réparer ou réécrire, preuves à demander · Algérie · 2027',
    title: 'Audit de code source d’une application en Algérie (2027) : garder, réparer ou réécrire, les preuves à demander sans savoir coder',
    dek: 'À l’écran, tout répond. Mais chaque changement prend plus de temps que le précédent, et personne ne sait dire pourquoi. Voici comment faire ouvrir l’application, quoi demander à voir, et comment décider partie par partie.',
    publishedAt: 'Décembre 2026', readTime: '37 min de lecture', author: 'Symloop', about: ['Audit de code', 'Audit de code source', 'Audit application mobile', 'Dette technique', 'Qualité du code', 'Reprise d’une application existante', 'Due diligence technique', 'Preuves à demander sans savoir coder'],
    intro: [
      `**Audit de code : une personne qui n’a pas écrit votre application la lit, et vous dit quoi garder, quoi réparer et quoi réécrire, avec une preuve pour chaque constat.** Il vaut la peine avant d’accepter une livraison, de reprendre ou d’acheter une application, ou d’ajouter une grande fonction à une application ancienne.`,
      `**Vous n’avez pas besoin de savoir coder pour le commander, ni pour le lire.** Vous avez besoin de savoir quoi demander à voir. Cette page donne huit preuves que l’on regarde avec ses propres yeux, un petit test que tout le monde peut demander, une fiche de constat remplie, et la façon de décider partie par partie.`,
      `Elle est écrite pour trois personnes. Celle qui possède déjà une application ou un logiciel de gestion qui marche, mais où chaque changement est plus long que le dernier. L’entreprise qui va accepter une livraison, changer de prestataire, ou acheter une société dont la valeur est dans son logiciel. Et la personne qui a construit vite, seule, avec un développeur indépendant ou avec un assistant d’IA, et qui va ouvrir à de vrais clients.`,
      `**Deux précisions, une seule fois.** Le commerce, son application, les dix parties, les quatorze questions, les quarante-huit remarques, les trente bibliothèques, les mois et tous les comptes sont des exemples construits, pas des mesures. Et les pages officielles citées ont été lues le 28 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'L’horloge donne l’heure juste', body: [
        `La scène est construite pour l’exemple. Un commerce vend et livre avec une application de commandes. Elle s’ouvre, elle répond, les clients commandent. Un matin, la direction demande une petite chose : des frais de livraison différents le vendredi.`,
        `On répond que c’est simple. Le vendredi, le montant est juste dans le panier, et faux sur les factures. On corrige. La semaine suivante, ce sont les commandes déjà payées qui changent de total.`,
      ], after: [
        `Personne ne sait dire pourquoi. Autour de la table, une voix propose de tout réécrire. Une autre propose de ne plus toucher à rien. **Ce sont deux paris : personne n’a encore ouvert l’arrière.**`,
        `Pensez à une horloge murale. Ses aiguilles montrent la bonne heure. Cela ne dit pas si elle la montrera encore après le prochain remontage. Pour le savoir, on la décroche, on la pose sur un tapis, et on ouvre l’arrière. **Une démonstration montre le cadran. Un audit ouvre le mouvement.**`,
        `Six idées tiennent toute la page. On regarde le mouvement, pas le cadran. Un constat sans preuve est une opinion. Une longue liste de remarques n’est pas un audit : c’est l’ordre qui en fait un. Un code ancien contient des règles qui ne sont écrites nulle part ailleurs. « Tout réécrire » et « ne rien toucher » sont deux décisions, à prendre partie par partie. Et vous pouvez demander huit preuves sans lire une ligne.`,
      ] },
      { heading: 'Ce qu’un audit de code source vous remet', body: [
        `Au bout de la lecture, vous devez pouvoir faire trois choses.`,
      ], list: [
        `**Garder, réparer ou réécrire,** avec une réponse par partie de l’application, et non une seule réponse pour l’ensemble.`,
        `**Vérifier.** Chaque constat dit où il se trouve, et comment une autre personne peut le voir à son tour.`,
        `**Commencer.** Les constats sont dans un ordre, avec les trois premières actions, et ce qui se passe si l’on ne fait rien.`,
      ], after: [
        `**Un audit ne trouve pas tout.** Il regarde une version du code, à une date, avec les accès qu’on lui a donnés. Un bon rapport dit aussi ce qui n’a pas été regardé.`,
        `Il ne dit pas non plus si votre produit plaît, ni s’il se vend. Et il ne remplace pas un audit de sécurité avec test d’intrusion, où l’on essaie de l’extérieur ce qui résiste : ce travail a [sa propre page](${L.cyber}).`,
      ] },
      { heading: 'Cinq moments où il vaut la peine', body: [
        `Le bon moment est celui où la réponse peut encore changer une décision.`,
      ], preOrdered: [
        `**Avant d’accepter une livraison.** Après la signature, une question devient une discussion. Avant, c’est une vérification.`,
        `**Avant de changer de prestataire.** L’équipe qui arrive saura ce qu’elle reprend, et vous saurez si ses questions sont normales.`,
        `**Avant d’acheter une entreprise ou un produit** dont la valeur est dans son logiciel. On parle alors de due diligence technique.`,
        `**Avant une grande fonction.** Ajouter le paiement ou une deuxième agence sur une base que personne n’a regardée, c’est poser un étage sans avoir vu le rez-de-chaussée.`,
        `**Avant d’ouvrir un prototype au public.** Il a été construit pour montrer une idée. On lui demande maintenant de garder des données et de tenir un lundi matin.`,
      ], after: [
        `Dans le dernier cas, lisez aussi [comment un prototype fait avec l’IA devient une application en service](${L.creeria}). Et si le problème est que le développeur ne répond plus et que les comptes ne sont pas à vous, commencez par [reprendre la main sur le projet](${L.bloque}) : cette page-là récupère la propriété, celle-ci dit si ce que vous possédez est sain.`,
      ] },
      { heading: 'Trois cas où il vaut mieux faire autre chose', body: [
        `Un audit demande du temps à plusieurs personnes. Gardez ce temps quand la réponse est ailleurs.`,
      ], list: [
        `**L’application sera abandonnée de toute façon.** Sauvez les données et les règles, pas le code. La suite est dans [reprendre ses données d’un ancien logiciel](${L.donnees}).`,
        `**Un seul plantage à corriger.** Une panne précise se cherche avec ses rapports, comme l’explique [l’application qui plante](${L.plante}).`,
        `**Vous voulez savoir si l’application plaît.** Aucun code ne répond à cette question. Demandez à dix clients ce qu’ils ont fait la dernière fois.`,
      ], after: [
        `**Une phrase pour décider :** si la réponse était mauvaise, que feriez-vous de différent ? Si vous ne savez pas, attendez avant de commander quoi que ce soit.`,
      ] },
      { heading: 'Ce que l’on regarde au dos de l’horloge', body: [
        `Huit sujets. Pour chacun, la question en mots simples, et la preuve qui permet d’y répondre.`,
      ], list: [
        `**La construction.** Peut-on refaire l’application à partir du code déposé ? Preuve : elle est reconstruite devant vous, sur un ordinateur vide.`,
        `**La clarté.** Une personne qui arrive comprend-elle une partie en la lisant ? Preuve : elle vous l’explique avec ses mots, et vous reconnaissez votre métier.`,
        `**La solidité.** Qu’est-ce qui prévient quand un changement casse autre chose ? Preuve : les tests automatiques, lancés en direct.`,
        `**Les données et les droits.** Chacun voit-il seulement ce qu’il doit voir ? Preuve : deux comptes d’essai, côte à côte. Les règles à écrire sont dans [rôles, droits et journal](${L.roles}).`,
        `**Les mises à jour.** Peut-on encore publier ? Preuve : une version d’essai part jusqu’au canal de test du magasin.`,
        `**La reprise.** Une autre équipe pourrait-elle commencer demain ? Preuve : une personne extérieure suit la documentation, sans aide.`,
        `**Les dépendances.** De quoi l’application a-t-elle besoin pour vivre ? Preuve : la liste des bibliothèques et des services, avec leurs versions et leurs comptes.`,
        `**La lenteur.** Qu’est-ce qui ralentit quand les données grossissent ? Preuve : la même recherche, avec cent commandes puis avec cent mille commandes inventées.`,
      ], after: [
        `**La qualité du code n’est pas une note.** C’est la réponse à une question pratique : combien d’efforts faut-il pour changer une chose sans en casser une autre ?`,
        `Google publie [les points que ses relecteurs regardent](${L.review}) dans un changement de code : la conception, la complexité, les tests, les noms, les commentaires. La page met en garde contre le code rendu plus général que nécessaire, et demande de ne pas bloquer un changement pour une simple préférence de style. C’est un bon esprit pour un audit aussi.`,
      ] },
      { heading: 'Huit preuves, sans lire une ligne', body: [
        `Vous pouvez demander à voir huit choses. Aucune ne demande de lire du code. Chacune se regarde, avec une date et des témoins.`,
        `Voici quatorze questions que pourrait poser la direction du commerce de l’exemple. **Cochez les preuves que vous avez déjà vues,** et regardez ce qui reste ouvert.`,
      ], visual: 'preuves', after: [
        `Au départ, trois preuves sont cochées : l’application a été reconstruite, l’historique a été montré, les tests ont tourné. Trois questions sur quatorze ont leur réponse. Ajoutez la liste des comptes : six. Une seule preuve de plus en ferme trois, parce que reprendre et publier demandent à la fois du code et des comptes.`,
        `**Seule, une preuve ne répond qu’à une ou deux questions.** Avec les huit, douze questions sont fermées.`,
        `**Et deux questions restent ouvertes, quoi que l’on montre :** les clients aiment-ils l’application, et la prochaine fonction sera-t-elle utile ? Le code ne le sait pas. Un audit honnête le dit.`,
      ] },
      { heading: 'Comment demander chaque preuve', body: [
        `Une demande précise reçoit une réponse précise. Voici les huit, dans les mots que vous pouvez utiliser.`,
      ], preOrdered: [
        `**La reconstruction.** « Pouvez-vous prendre un ordinateur vide, le code déposé et la documentation, et lancer l’application devant moi ? »`,
        `**Les comptes.** « Montrez-moi la liste : service, nom du titulaire, adresse de récupération, carte qui paie. »`,
        `**L’historique.** « Qui a écrit quoi, et quand ? » Une commande de Git, [git shortlog](${L.shortlog}), résume les modifications enregistrées en les regroupant par auteur.`,
        `**Les bibliothèques.** « Montrez-moi la liste, la version de chacune, et celles qui ne sont plus entretenues. »`,
        `**Les tests.** « Lancez-les maintenant. Combien passent, combien échouent, et quelles parties n’en ont aucun ? »`,
        `**La sauvegarde.** « Restaurez celle d’hier sur une autre machine, et montrez-moi trois commandes que je connais. »`,
        `**Les clés.** « Cherchez les clés et les mots de passe écrits dans le code, y compris dans les anciennes versions. Montrez-moi le nombre, pas les valeurs. »`,
        `**Le petit changement.** « Changeons une phrase, de ma demande jusqu’à l’écran. » La section suivante est faite pour cela.`,
      ], after: [
        `**Écoutez aussi la façon de répondre.** « Je ne sais pas, je vérifie » est une bonne réponse. Une preuve remise à plus tard reste simplement une question ouverte : notez-la, sans en tirer de conclusion.`,
      ] },
      { heading: 'Le test que tout le monde peut commander : un très petit changement', body: [
        `Choisissez une chose minuscule et visible : le texte d’un bouton, ou un mot dans le message envoyé au client. Demandez à la suivre, de la demande jusqu’à l’écran. **Ce n’est pas le changement que vous testez, c’est le chemin.**`,
      ], preOrdered: [
        `**La demande.** Est-elle écrite quelque part, avec une date et un nom ?`,
        `**L’endroit.** Sait-on tout de suite où ce texte se trouve ? À combien d’endroits ?`,
        `**La copie de travail.** Le changement est-il fait à côté, ou directement dans l’application que vos clients utilisent ?`,
        `**La vérification.** Quelqu’un d’autre le regarde-t-il ? Les tests tournent-ils ?`,
        `**La mise en ligne.** Combien de gestes à la main ? Qui sait les faire ?`,
        `**Le retour.** Si le résultat est mauvais, comment revient-on à la version d’avant ?`,
      ], after: [
        `**Comptez les personnes, les gestes et les surprises.** Si un mot demande trois personnes et une soirée, une règle de calcul en demandera davantage. Vous venez d’apprendre plus qu’avec une heure de démonstration.`,
        `Ce que devrait être ce chemin est décrit dans [livrer une application sans la casser](${L.livrer}).`,
      ] },
      { heading: 'On juge le code, pas la personne', body: [
        `Un code est écrit dans des conditions que l’auditeur ne connaît pas : une date qui ne bougeait pas, une demande changée trois fois, une règle donnée au téléphone, un outil choisi il y a cinq ans parce qu’il était le bon à ce moment-là.`,
        `**Un constat décrit donc ce que l’on voit, pas la valeur de quelqu’un.** « Le montant de livraison est calculé dans cinq endroits » est un constat. « C’est mal fait » n’en est pas un.`,
      ], after: [
        `Demandez que le rapport dise aussi ce qui est bien. Une partie claire, un test utile, un choix prudent : cela vous dit quoi garder, et cela rend le reste plus facile à entendre.`,
        `**Si la personne qui a écrit le code est joignable, demandez-lui une heure au début.** Elle sait pourquoi. L’auditeur, lui, voit seulement comment.`,
      ] },
      { heading: 'Garder, réparer ou réécrire : partie par partie', body: [
        `Revenons au commerce de l’exemple. Son application est découpée en dix parties. Pour chacune, quatre faits : un test la protège-t-il, combien de règles sont connues du seul code, combien d’incidents en six mois, et combien d’autres parties dépendent d’elle.`,
        `**Choisissez un plan et regardez quatre comptes.** Deux roues qui se touchent sont deux parties qui dépendent l’une de l’autre : quand l’une bouge, l’autre bouge aussi.`,
      ], visual: 'plans', after: [
        `Ne rien toucher : aucune partie traitée, et les 20 incidents restent où ils sont. Réparer là où ça casse : 5 parties, où se trouvent 18 incidents, et 5 règles à écrire avant de commencer. Réécrire trois parties, l’une après l’autre : 14 incidents situés là, 18 règles à écrire, une partie gelée à la fois. Tout réécrire d’un coup : les 20 incidents, mais 34 règles à écrire d’abord, et les 10 parties gelées ensemble. « Gelée » veut dire : aucune nouvelle fonction à cet endroit pendant le travail.`,
        `**« Situés là » ne veut pas dire « supprimés ».** Le tableau dit où ça casse, pas ce que deviendront ces incidents.`,
        `**Aucun de ces plans n’est toujours le bon.** Il y a des applications que l’on répare, et d’autres que l’on remplace. Ce que l’audit doit vous donner, c’est ce tableau, rempli avec vos parties. La décision est à vous.`,
        `Regardez aussi la colonne « en dépendent ». Dans l’exemple, quatre parties s’appuient sur les commandes. Et les factures s’appuient sur les frais de livraison : voilà pourquoi un vendredi a cassé une facture.`,
      ] },
      { heading: 'Les règles que seul le code connaît', body: [
        `Une application qui sert depuis des années a appris des choses. Quelqu’un a demandé une exception, un soir, et elle a été ajoutée. La personne est partie. La règle est restée, écrite dans le code et nulle part ailleurs. **Remplacer cette partie sans l’avoir lue, c’est perdre la règle, et l’apprendre par un client mécontent.**`,
        `Six exemples de règles que l’on pourrait trouver dans une application de commandes.`,
      ], list: [
        `Un client ancien garde l’ancien tarif de livraison jusqu’à la fin de son contrat.`,
        `Une commande passée après 16 heures compte pour le lendemain, sauf le jeudi.`,
        `Un article lourd ne peut pas partir avec un article fragile.`,
        `Une remise ne s’ajoute jamais à une autre, mais l’employé peut choisir la plus grande.`,
        `Une facture annulée garde son numéro.`,
        `Une adresse sans numéro de rue demande un appel avant le départ.`,
      ], after: [
        `**Pour les faire sortir, trois sources valent mieux qu’une réunion.** Les cas passés : prenez trente commandes réelles, dont dix étranges, avec les noms cachés, et demandez pourquoi le résultat est celui-là. Les factures déjà envoyées : elles montrent ce que l’application a vraiment calculé. Les personnes du comptoir : demandez-leur « quand devez-vous corriger à la main ? ».`,
        `Écrivez chaque règle en une phrase, avec un exemple et un résultat attendu. Cette liste deviendra vos tests. La méthode complète est dans [le logiciel métier et ses exceptions](${L.metier}).`,
      ] },
      { heading: 'La dette technique, en mots simples', body: [
        `Une règle est écrite à un endroit. Un jour, faute de temps, on la recopie dans un deuxième écran, puis dans un troisième. Tout marche. Mais désormais, chaque changement doit être fait partout. **La dette technique, c’est ce travail en plus, à payer à chaque changement, tant que l’on n’a pas remis la règle à un seul endroit.**`,
        `L’image de la dette a été créée par Ward Cunningham. Martin Fowler l’explique ainsi : l’effort en plus pour ajouter une fonction « est l’intérêt payé sur la dette » (notre traduction, [la page](${L.debt})).`,
        `Regardez-la grandir. Notre commerce change ses frais de livraison six fois dans l’année. **Faites glisser le nombre d’endroits où la règle est écrite.**`,
      ], visual: 'copies', after: [
        `Un seul endroit : 6 retouches dans l’année, 18 vérifications, et les neuf écrans disent la même chose. Cinq endroits : 30 retouches, 90 vérifications, et 4 écrans sur 9 affichent un autre montant à la fin de l’année. Neuf endroits : 54 retouches, 162 vérifications, 6 écrans différents.`,
        `La règle de calcul est la nôtre, et elle est simple. Chaque endroit se vérifie dans trois cas. Jusqu’à trois endroits, on les retrouve tous. Au-delà, un endroit est oublié à chaque changement, et il reste en retard. Votre application n’obéit pas à ce chiffre. Elle obéit à l’idée.`,
        `**Toute dette n’est pas à rembourser.** Martin Fowler fait remarquer qu’une zone peu soignée mais stable peut être laissée tranquille : on ne paie que lorsqu’on doit y travailler. C’est pourquoi un audit demande toujours : « Allez-vous changer cette partie bientôt ? »`,
      ] },
      { heading: 'Quarante-huit remarques, et personne ne commence', body: [
        `Dans notre exemple, l’auditeur remet quarante-huit remarques, dans l’ordre des fichiers. Tout est vrai. Une facture visible par un autre client est à la ligne 22, juste après un nom mal choisi. **Une liste sans ordre est lue une fois, puis fermée.**`,
        `Cinq questions suffisent pour la mettre en ordre. Cochez celles qui comptent pour vous cette saison.`,
      ], visual: 'tri', after: [
        `Rien de coché : 48 remarques, et aucune raison de commencer par l’une plutôt que par l’autre. Avec les deux premières questions, 15 sont à traiter maintenant, 22 quand on travaillera dans la partie concernée, et 11 sont laissées. La première est la n° 31 : la clé du service de paiement est écrite dans le code.`,
        `Cochez les cinq : 37 remarques passent devant. **Quand tout est urgent, l’ordre a disparu une deuxième fois.** Choisissez deux ou trois questions, pas cinq.`,
        `**Onze remarques ne répondent oui à aucune question.** Un nom, un style, un commentaire. Elles peuvent être justes, et n’avoir aucune conséquence pour vos clients. Un bon rapport les écrit à part, et le dit.`,
      ] },
      { heading: 'Ce que contient un bon rapport', body: [
        `Deux lecteurs, donc deux parties. La direction lit une page. La personne technique lit les fiches.`,
      ], list: [
        `**Une page pour la direction.** La réponse en trois phrases, le tableau des parties avec garder, réparer ou réécrire, et les trois premières actions.`,
        `**Une fiche par constat.** Quoi, où, la preuve, la conséquence pour l’activité, quoi faire, et ce qui arrive si l’on ne fait rien.`,
        `**Ce qui va bien.** Les parties à garder, et pourquoi.`,
        `**Ce qui n’a pas été regardé.** Les accès qui manquaient, les parties laissées de côté, la date et la version lues.`,
        `**Les questions sans réponse.** Celles que seule votre équipe, ou l’auteur du code, peut fermer.`,
      ], after: [
        `**Le test est simple : donnez une fiche à une personne technique qui n’a pas participé.** Si elle retrouve le problème sans appeler personne, c’est un constat. Sinon, c’est encore une remarque.`,
        `Mettez-vous d’accord sur ce contenu avant de commencer, par écrit, ainsi que sur un point : le rapport vous est remis en entier, et vous pouvez le montrer à une autre équipe.`,
      ] },
      { heading: 'Une fiche de constat, remplie, à copier', body: [
        `Voici la remarque n° 10 de notre exemple, transformée en fiche. Le commerce, les fichiers et les dates sont inventés. Copiez les huit lignes, et remplacez la suite.`,
      ], preOrdered: [
        `**Titre.** Le montant de livraison est écrit dans cinq endroits.`,
        `**Où.** Partie « frais de livraison » : panier, commande, facture, application mobile, devis. Un fichier et un numéro de ligne pour chacun, dans la version lue le 3 décembre.`,
        `**Preuve.** Commande d’essai passée un vendredi, avec un client inventé : le panier affiche le nouveau montant, la facture affiche l’ancien. Refait deux fois, avec le même résultat. Deux captures jointes.`,
        `**Conséquence.** Le client voit un total, puis en reçoit un autre. Le comptoir corrige à la main.`,
        `**Décision proposée.** Réparer : une seule règle, lue par les cinq écrans.`,
        `**Avant de commencer.** Écrire la règle du vendredi en une phrase, avec trois cas et leurs résultats, puis en faire des tests.`,
        `**Si l’on ne fait rien.** Chaque changement de tarif demande cinq retouches, et un oubli se voit chez le client.`,
        `**Reste à demander.** Les devis déjà envoyés gardent-ils l’ancien montant ? Réponse attendue de la direction.`,
      ], after: [
        `**Aucune ligne ne parle de la personne qui a écrit le code.** Et la dernière est une question : un audit qui ne pose aucune question à votre équipe n’a pas encore rencontré votre métier.`,
      ] },
      { heading: 'Trois rapports à refuser', body: [
        `Refuser un rapport, c’est demander la partie qui manque, avec courtoisie.`,
      ], list: [
        `**La liste sortie d’un outil, sans explication.** Des centaines de lignes, des codes, des couleurs. Demandez : « Lesquelles touchent mes clients, et comment l’avez-vous vérifié ? »`,
        `**Le jugement sur l’auteur.** « Amateur », « n’importe quoi ». Demandez la même phrase sans la personne : que voit-on, où, avec quel effet ?`,
        `**« Il faut tout refaire », sans tableau.** C’est peut-être vrai. Demandez les parties une par une, les règles qu’elles contiennent, et ce qui serait gardé.`,
      ], after: [
        `**Un quatrième mérite une question aussi : le rapport qui dit que tout va bien.** Demandez ce qui a été ouvert, ce qui a été lancé, et ce qui n’a pas été regardé.`,
      ] },
      { heading: 'Ce que les outils automatiques voient, et ce qu’ils ignorent', body: [
        `Un outil lit vite et ne se lasse pas. Il compare votre code à des listes et à des règles générales. C’est utile, et ce n’est pas un audit.`,
      ], list: [
        `**Les vulnérabilités connues dans les bibliothèques.** Pour un projet JavaScript, la commande [npm audit](${L.npm}) envoie une description des dépendances et demande un rapport des vulnérabilités connues.`,
        `**Les clés dans l’historique.** GitHub décrit une [recherche de secrets](${L.ghsecret}) qui parcourt tout l’historique Git, sur toutes les branches du dépôt. Sa disponibilité dépend de l’offre et du dépôt.`,
        `**Les répétitions, les fichiers très longs, le code jamais appelé.** De bons endroits où commencer à lire.`,
        `**Ce qu’ils ignorent : vos règles.** Aucun outil ne sait que le jeudi est différent, ni que ce client garde son ancien tarif.`,
        `**Ce qu’ils ignorent aussi : la conséquence.** Une alerte peut concerner une fonction que votre application n’utilise pas. Une autre, plus discrète, peut toucher chaque commande.`,
      ], after: [
        `**La question à poser :** « Qu’avez-vous trouvé que l’outil n’avait pas signalé ? » C’est là que commence le travail d’une personne.`,
      ] },
      { heading: 'Un assistant d’IA peut-il auditer un code ?', body: [
        `Il peut aider la personne qui audite. Demandez-lui deux choses : expliquer un passage avec des mots simples, et chercher. « Où ce montant est-il calculé ? » « Quels écrans utilisent cette règle ? » Sur un code que personne ne connaît, c’est un point de départ.`,
      ], list: [
        `**Vérifiez d’abord que vous avez le droit d’y coller ce code.** Le contrat avec l’auteur, les conditions du service, la politique de votre entreprise. En cas de doute, demandez à un avocat.`,
        `**Aucune clé, aucune donnée de client dans la question.** Même pour aller plus vite.`,
        `**Chaque constat doit être reproduit.** Une réponse peut être bien écrite et fausse. Tant que personne n’a vu le problème se produire, c’est une piste.`,
        `**Demandez toujours l’endroit.** Un fichier, une ligne, une façon de refaire. Une réponse sans endroit ne se vérifie pas.`,
        `**Mesurez-le sur votre code.** Prenez cinq règles que vous connaissez, demandez-lui où elles sont, et comptez les bonnes réponses.`,
      ], after: [
        `**Une IA privée est une autre possibilité,** quand le code ne doit pas sortir : elle tourne sur vos serveurs, ou en Europe. C’est l’un des sujets de [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Un code écrit avec l’aide d’une IA', body: [
        `Les huit preuves restent les mêmes. L’application se reconstruit-elle ? Les tests tournent-ils ? Où sont les clés ? La façon dont le code a été écrit ne change pas les questions, et ne donne pas la réponse.`,
        `**On en ajoute une : qui peut expliquer cette partie ?** Prenez les trois parties qui comptent, par exemple la connexion, le paiement et les droits. Demandez à la personne responsable de raconter ce qui se passe, dans l’ordre, sans lire l’écran.`,
      ], after: [
        `Si elle le raconte, vous avez un code connu. Si personne ne le peut, la partie n’est pas forcément mauvaise : elle est orpheline. Elle doit être lue, testée et adoptée par quelqu’un avant l’ouverture au public.`,
        `Cherchez aussi les choses écrites deux fois, les écrans que plus rien n’ouvre, et les bibliothèques ajoutées pour une seule ligne. La suite, étape par étape, est dans [créer une application avec l’IA](${L.creeria}).`,
      ] },
      { heading: 'Une clé trouvée dans le code : changer d’abord, nettoyer ensuite', body: [
        `Une clé est un mot de passe entre deux logiciels. Si elle est écrite dans le code, toute personne qui a eu une copie du code l’a eue aussi, y compris dans une ancienne version.`,
      ], preOrdered: [
        `**Changer la clé, tout de suite.** GitHub conseille de remplacer immédiatement l’identifiant concerné quand un secret est détecté ([sa page](${L.ghsecret})).`,
        `**Vérifier que l’ancienne ne marche plus.** Un essai, une capture, une date.`,
        `**Ranger la nouvelle hors du code,** dans un endroit prévu pour les secrets, avec la liste des personnes qui y ont accès.`,
        `**Regarder l’usage récent** de l’ancienne clé, dans le tableau de bord du service.`,
        `**Nettoyer ensuite, si c’est utile.** La même page précise que retirer un secret de l’historique prend du temps, et n’est souvent pas nécessaire s’il a déjà été révoqué.`,
      ], after: [
        `**Dans le rapport, on écrit l’endroit et le nom du service, jamais la clé.** Un rapport peut circuler : il ne doit pas devenir la prochaine fuite.`,
        `Le changement d’une clé peut arrêter un service qui l’utilise encore. Faites la liste avant, et choisissez une heure calme.`,
      ] },
      { heading: 'La liste des ingrédients', body: [
        `Votre application contient du code que votre équipe n’a pas écrit : des bibliothèques, pour les dates, les images, le paiement. Chacune a son auteur, sa version et sa propre vie.`,
        `L’agence américaine CISA décrit la nomenclature d’un logiciel, ou SBOM, comme « une liste d’ingrédients qui composent les logiciels » (notre traduction, [sa page](${L.sbom})). **Demandez cette liste. Elle tient en quatre colonnes :** le nom, la version, ce à quoi elle sert, et si elle est encore entretenue.`,
      ], after: [
        `Regardez les numéros. Avec la convention [SemVer](${L.semver}), le premier chiffre change quand une version n’est plus compatible avec la précédente. Un retard sur ce chiffre-là annonce donc un travail, pas une simple mise à jour. Toutes les bibliothèques ne suivent pas cette convention.`,
        `**Trois questions par ligne :** à quoi sert-elle, que se passe-t-il si elle disparaît, et qui regarde les avis la concernant ? Quant aux licences, demandez la liste, et confiez-la à un avocat.`,
      ] },
      { heading: 'Personne n’y touche, et pourtant', body: [
        `« On n’y touche plus, donc ça ne bougera pas. » Le code ne bouge pas, c’est vrai. Autour de lui, tout avance : les bibliothèques, les téléphones, les règles des magasins.`,
        `Voici trente bibliothèques inventées, et les mois qui passent sans aucune mise à jour. **C’est un exemple, pas une prévision.** Avancez l’aiguille.`,
      ], visual: 'temps', after: [
        `Le premier jour, les 30 sont à jour. Après 9 mois : 17 à jour, 8 en retard d’une version majeure, 4 avec un avis de sécurité connu, 1 qui n’est plus entretenue. Après 24 mois : 4 à jour, 10 en retard, 10 avec un avis, 6 sans entretien.`,
        `**« Ne rien toucher » n’arrête donc pas le temps.** C’est une décision possible, pour une partie, avec une date de relecture. Ce n’est pas une absence de décision.`,
        `Ce qu’il faut prévoir chaque mois est dans [la maintenance et le support d’une application](${L.maint}).`,
      ] },
      { heading: 'Audit d’une application mobile : ce que les magasins demandent en 2026', body: [
        `Pour une application mobile, une question passe avant les autres : pourrait-on publier une mise à jour demain ? Les deux magasins fixent des versions minimales, et les font avancer. Voici ce que leurs pages disaient le 28 décembre 2026. **Relisez-les avant de décider : ces dates changent.**`,
      ], list: [
        `**Google Play.** Depuis le 31 août 2026, les nouvelles applications et les mises à jour doivent cibler Android 16 (niveau d’API 36) ou plus, avec des exceptions pour les montres, les voitures, les téléviseurs et Android XR. Une application déjà en ligne doit cibler Android 15 (niveau 35) ou plus pour rester proposée aux nouveaux utilisateurs dont le téléphone a un Android plus récent que la version qu’elle cible ([la page](${L.play})).`,
        `**App Store.** Depuis le 28 avril 2026, une application envoyée à App Store Connect doit être construite avec Xcode 26 ou plus, et un SDK d’iOS 26 ou plus pour l’iPhone ([la page](${L.apple})).`,
        `**Ce que cela change pour vous.** Une application que l’on n’a pas reconstruite depuis un an peut demander un travail avant sa prochaine mise à jour, même pour corriger un mot.`,
      ], after: [
        `**La preuve à demander :** une version d’essai, construite aujourd’hui, envoyée au canal de test de chaque magasin. Pas la vidéo de l’an dernier.`,
        `Ajoutez quatre points propres au mobile : le compte de chaque magasin et son titulaire, la clé qui signe l’application, les autorisations demandées au téléphone, et ce qui se passe sans réseau. La suite est dans [mettre à jour une application sans la casser](${L.maj}) et [publier une application](${L.publier}).`,
      ] },
      { heading: 'Quoi donner à l’auditeur, et quoi garder', body: [
        `L’auditeur a besoin de lire et d’essayer. Il n’a pas besoin de vos clients.`,
      ], list: [
        `**Donnez une copie du code avec son historique,** en lecture seule.`,
        `**Donnez un environnement d’essai,** avec des données inventées ou masquées. Cent commandes inventées suffisent pour commencer.`,
        `**Donnez les documents qui existent,** même incomplets : le cahier des charges, les messages où une règle a été décidée, la liste des incidents.`,
        `**Donnez une heure avec le comptoir.** La personne qui corrige à la main connaît la partie fragile.`,
        `**Ne donnez aucun mot de passe de production.** Si une mesure doit être faite sur le vrai serveur, une personne de chez vous la fait, et montre le résultat.`,
        `**Ne donnez aucun accès partagé.** Un accès par personne, à son nom, avec une date de fin.`,
      ], after: [
        `**Le dernier jour, retirez les accès et notez-le.** Demandez aussi ce que deviennent les copies. Pour tout engagement de confidentialité, faites relire le texte par un avocat.`,
      ] },
      { heading: 'Qui peut faire l’audit ?', body: [
        `Une seule condition absolue : **pas la personne qui a écrit le code.** Elle voit ce qu’elle voulait écrire. Pour le reste, trois possibilités, avec leur limite.`,
      ], list: [
        `**Une personne indépendante,** qui ne fera pas la suite. Elle n’a rien à gagner à « réécrire ». Vérifiez qu’elle connaît la technologie de votre application.`,
        `**L’équipe qui reprendra le projet.** C’est possible, et utile : elle apprend en lisant. Mais demandez les preuves, et gardez le rapport.`,
        `**Quelqu’un de chez vous,** si vous avez une personne technique. Elle connaît les règles. Un regard extérieur sur trois parties peut suffire à compléter le sien.`,
      ], after: [
        `**Disons-le simplement : une société qui espère reconstruire l’application a un intérêt dans le mot « réécrire ». La nôtre comprise.** Ce n’est pas une raison de ne pas l’écouter. C’est une raison de demander, pour chaque partie à réécrire, la preuve et ce que coûterait le fait de la garder.`,
      ] },
      { heading: 'Prévenir le développeur actuel, avec respect', body: [
        `Un audit caché peut se découvrir, et il abîmerait une relation dont vous avez encore besoin. Dites-le tôt, et dites pourquoi. Voici un message à copier et à adapter.`,
      ], list: [
        `« Bonjour. Avant d’ajouter la prochaine grande fonction, nous faisons relire l’application par une personne extérieure. »`,
        `« Cette relecture porte sur le code, pas sur vous. Nous savons que plusieurs choix ont été faits avec des délais courts, et des demandes venues de nous qui ont changé. »`,
        `« Pourriez-vous nous accorder une heure, pour expliquer les parties délicates et les règles que nous vous avons données de vive voix ? »`,
        `« Merci de préparer un accès en lecture au code, et la liste des comptes. Aucun mot de passe par message. »`,
        `« Vous lirez les constats avant la réunion, et votre réponse sera jointe au rapport. »`,
      ], after: [
        `**Tenez la dernière promesse.** Une réponse de l’auteur ferme parfois un constat en une phrase : « ce calcul est étrange parce que le transporteur arrondit ainsi ». Vous venez de sauver une règle.`,
        `Et si la personne ne répond plus du tout, passez d’abord par [la reprise d’un projet bloqué](${L.bloque}).`,
      ] },
      { heading: 'Due diligence technique : sept questions avant d’acheter', body: [
        `Vous achetez une entreprise, ou un produit, et sa valeur est dans son logiciel. Vous étudiez les comptes et les contrats. Faites de même avec le code : une démonstration ne suffit pas. **Posez sept questions, et demandez à voir.**`,
      ], preOrdered: [
        `**Qui a écrit ce code, et qu’est-ce qui dit à qui il appartient ?** Rassemblez les documents, et portez-les à un avocat.`,
        `**Qui peut le reconstruire aujourd’hui ?** Demandez à voir, sur un ordinateur vide.`,
        `**Combien de personnes le connaissent, et resteront-elles ?** L’historique montre qui a travaillé où. Seule une conversation dit qui restera.`,
        `**Quelles bibliothèques contient-il, avec quelles licences ?** La liste vient de la personne technique, sa lecture vient d’un avocat.`,
        `**Quels comptes font vivre le produit, et à quel nom ?** Magasins, domaine, hébergement, paiement, messages.`,
        `**Qu’est-ce qui est promis aux clients et n’existe pas encore ?** Demandez la liste, puis essayez trois fonctions au hasard.`,
        `**Que faudrait-il faire dans les six premiers mois,** même sans ajouter une seule fonction ?`,
      ], after: [
        `**Demandez le temps de vérifier avant de signer, pas après.** La forme de l’accord, les garanties et la propriété sont des questions pour un avocat. Cette page ne donne que les questions à poser au logiciel.`,
      ] },
      { heading: 'Lire le rapport en une heure, sans être technique', body: [
        `Vous avez le document. Prenez un stylo, et lisez dans cet ordre.`,
      ], preOrdered: [
        `**La page de la direction.** Pouvez-vous la répéter avec vos mots ? Sinon, demandez qu’elle soit réécrite.`,
        `**Ce qui n’a pas été regardé.** Une partie qui compte pour vous y figure-t-elle ?`,
        `**Le tableau des parties.** Entourez celles où vos clients perdent du temps. Le rapport en parle-t-il ?`,
        `**Trois fiches, au hasard.** Y a-t-il un endroit, une preuve et une conséquence ?`,
        `**Une preuve, en direct.** Demandez à voir un seul constat se produire devant vous.`,
        `**Les mots « tout », « jamais », « impossible ».** Demandez derrière chacun : « Comment le savez-vous ? »`,
      ], after: [
        `**Écrivez vos questions dans la marge, et envoyez-les avant la réunion.** Une réunion qui commence par vos questions finit par des décisions.`,
      ] },
      { heading: 'Après le rapport : la réunion, puis trois actions', body: [
        `Un rapport qui dort ne répare rien. Prévoyez la réunion avant même de recevoir le document.`,
      ], preOrdered: [
        `**Réunissez trois personnes :** celle qui décide, celle qui utilise l’application chaque jour, celle qui la modifiera.`,
        `**Remplissez le tableau.** Une ligne par partie : garder, réparer, réécrire, et une date pour en reparler.`,
        `**Choisissez trois actions, pas dix.** D’abord ce qui expose des données. Puis ce qui arrête les commandes. Puis ce qui empêche de publier.`,
        `**Écrivez les règles de la première partie,** avec leurs cas et leurs résultats attendus.`,
        `**Faites-en des tests, avant de changer quoi que ce soit.** Ils disent si l’on a cassé une chose qui marchait.`,
        `**Traitez une partie, montrez-la, puis passez à la suivante.**`,
        `**Prévoyez une deuxième lecture,** plus tard et plus courte, sur les seules parties modifiées.`,
      ], after: [
        `**Gardez le tableau après les travaux.** Dans un an, il dira ce qui a été décidé, par qui, et pourquoi une partie étrange a été gardée.`,
      ] },
      { heading: 'Remplacer une partie sans arrêter l’application', body: [
        `Quand une partie doit être réécrite, l’ancienne continue de travailler pendant que la nouvelle apprend. C’est moins spectaculaire qu’un grand lancement. C’est aussi ce qui permet de revenir en arrière.`,
      ], preOrdered: [
        `**Écrivez ce que la partie sait.** Les règles, les cas étranges, les résultats attendus.`,
        `**Donnez-lui une seule porte d’entrée.** Le reste de l’application doit la demander à un seul endroit.`,
        `**Faites calculer les deux en même temps.** L’ancienne répond aux clients. La nouvelle calcule à côté, sans rien envoyer.`,
        `**Comparez chaque jour.** Un écart est une règle oubliée, ou une ancienne erreur. Une personne du métier tranche.`,
        `**Basculez un petit groupe,** puis les autres, avec un retour possible.`,
        `**Retirez l’ancienne partie, et sa copie des règles.** Une partie remplacée que l’on garde « au cas où » devient la prochaine remarque.`,
      ], after: [
        `Les données demandent leur propre soin : le nettoyage, les doublons et la répétition sont dans [reprendre ses données](${L.donnees}).`,
      ] },
      { heading: 'Quand réécrire une partie sans regret', body: [
        `Réécrire n’est pas un échec. Voici des signes qui vont dans ce sens. Un seul ne suffit pas : cherchez-en deux ou trois sur la même partie.`,
      ], list: [
        `**Personne ne peut la reconstruire,** et personne ne peut dire pourquoi.`,
        `**Elle repose sur un outil qui n’est plus entretenu,** et rien ne permet d’en changer par morceaux.`,
        `**La règle a changé de nature.** Elle calculait un prix par ville, et votre activité vend maintenant par abonnement.`,
        `**Chaque réparation en demande une autre,** et la liste des incidents le montre, mois après mois.`,
        `**Ses règles sont écrites et vérifiées.** Sans cette condition, attendez : vous réécririez ce que vous avez compris, pas ce qu’elle fait.`,
      ] },
      { heading: 'Quand garder une partie laide qui marche', body: [
        `Un code peut être difficile à lire, et rendre service chaque jour. Laissez-le tranquille dans ces cas.`,
      ], list: [
        `**Aucun incident, et aucun changement prévu.** Dans notre exemple, les rapports et l’administration sont ainsi : aucun test, et aucun incident en six mois.`,
        `**Elle ne touche ni les données des clients, ni les commandes.**`,
        `**Elle sera remplacée de toute façon,** à une date décidée.`,
        `**La seule remarque concerne le style.** « Je l’aurais écrit autrement » n’est pas un constat.`,
      ], after: [
        `**Garder ne veut pas dire oublier.** Notez-le dans le tableau, avec la raison et une date. Et si un jour il faut y travailler, commencez par écrire ses règles.`,
      ] },
      { heading: 'Treize mots pour la personne technique', body: [
        `Une phrase par mot, pour préparer la réunion.`,
      ], list: [
        `**Repository, ou dépôt.** L’endroit où vit le code, avec toute son histoire.`,
        `**Commit.** Une modification enregistrée, avec un auteur, une date et un message.`,
        `**Dependency, ou dépendance.** Un code écrit par d’autres, dont votre application a besoin.`,
        `**Lock file.** Le fichier qui note la version exacte de chaque dépendance, pour reconstruire la même application.`,
        `**Coverage, ou couverture.** La part du code qui s’exécute pendant les tests : elle ne dit pas si les tests vérifient les bonnes choses.`,
        `**Static analysis, ou analyse statique.** La lecture du code par un outil, sans le lancer.`,
        `**Refactoring.** Une réorganisation du code, sans changer ce qu’il fait.`,
        `**Regression, ou régression.** Une chose qui marchait, et qui ne marche plus après un changement.`,
        `**Coupling, ou couplage.** Le lien entre deux parties : changer l’une oblige à regarder l’autre.`,
        `**SBOM, ou nomenclature logicielle.** La liste des composants d’un logiciel, avec leurs versions.`,
        `**End of life, ou fin de vie.** La date après laquelle une version ne reçoit plus de corrections.`,
        `**Strangler pattern.** Le remplacement d’une ancienne application partie par partie, pendant qu’elle tourne.`,
        `**Secret rotation.** Le remplacement d’une clé par une nouvelle, puis l’arrêt de l’ancienne.`,
      ] },
      { heading: 'La feuille d’une page à préparer avant de commander', body: [
        `Neuf lignes. Aucune connaissance technique. Envoyez la même à toutes les personnes que vous consultez : vous pourrez comparer leurs réponses.`,
      ], preOrdered: [
        `**Ce que fait l’application,** en deux phrases, et pour qui.`,
        `**La décision à prendre.** « Accepter la livraison », « changer d’équipe », « ajouter le paiement ».`,
        `**Les trois choses qui coincent,** avec un exemple daté pour chacune.`,
        `**La dernière modification,** et ce qu’elle a demandé.`,
        `**Ce que vous avez entre les mains :** code, comptes, documents, sauvegardes. Écrivez « je ne sais pas » quand c’est le cas.`,
        `**Les huit preuves,** avec « vue », « jamais vue » ou « refusée » devant chacune.`,
        `**Les cinq règles que tout le monde oublie.** Demandez-les au comptoir.`,
        `**Ce qui va changer dans l’année :** une ville, un produit, une règle de votre métier.`,
        `**Qui lira le rapport,** et qui décidera.`,
      ], after: [
        `**La ligne deux est la plus importante.** Une lecture sans décision à prendre finit dans un tiroir. Si l’application doit ensuite être complétée, la feuille sert de début au [cahier des charges](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour auditer et reprendre une application en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié qui réalise des audits de code, ni comment.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Un logiciel de gestion à reprendre :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une application mobile :** les [entreprises de développement mobile](${L.mobiles}) et les [entreprises de développement d’application](${L.apps}).`,
        `**Une question de sécurité avant tout :** les [entreprises de cybersécurité](${L.cybers}).`,
        `**Une vue plus large :** les [entreprises informatiques](${L.infos}).`,
        `**Une personne indépendante, pour un regard extérieur :** les [plateformes de freelances](${L.freelance}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Écoutez surtout si la réponse est précise.**`,
      ], ordered: [
        `**« Qui lira le code, et connaît-il cette technologie ? »**`,
        `**« Montrez-moi une fiche de constat, avec des données inventées. »**`,
        `**« Que ne regarderez-vous pas ? »** Une réponse courte et claire est bon signe.`,
        `**« De quoi avez-vous besoin, et de quoi n’avez-vous pas besoin ? »** Les données de vos clients devraient être dans la deuxième liste.`,
        `**« Si vous conseillez de réécrire, qui fera ce travail ? »**`,
        `**« Dans quel cas conseilleriez-vous de garder ? »**`,
        `**« Pourrai-je montrer le rapport à une autre équipe ? »** Faites écrire la réponse.`,
      ] },
      { heading: 'Symloop, et votre application existante', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Vous avez déjà une application, et une décision à prendre ? Écrivez-nous avec la feuille d’une page.** Quatre points à connaître avant.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Demandez que la liste des parties, les règles à écrire et la remise finale y figurent, comme tout point qui compte pour vous.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une démonstration toutes les deux semaines.** Demandez à voir le cadran, puis l’arrière.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `N’envoyez ni code, ni clé, ni donnée de client dans le premier message : la feuille suffit. Et posez-nous les sept questions, la cinquième surtout. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’audit de code', faq: [
        { q: 'Qu’est-ce qu’un audit de code ?', a: `C’est la lecture d’une application par une personne qui ne l’a pas écrite. Elle dit quoi garder, quoi réparer et quoi réécrire, partie par partie, avec une preuve pour chaque constat : l’endroit, la façon de le refaire et la conséquence pour votre activité. Le résultat sert à décider, pas à donner une note.` },
        { q: 'Quelle différence avec un audit de sécurité ?', a: `L’audit de code demande si l’application peut être comprise, changée, reprise et mise à jour. L’audit de sécurité cherche ce qu’une personne malveillante pourrait faire, et peut comprendre un test d’intrusion. Les deux se croisent sur les clés et les droits. Le second a [sa propre page](${L.cyber}).` },
        { q: 'Puis-je commander un audit sans savoir coder ?', a: `Oui. Préparez la feuille d’une page, demandez les huit preuves, et exigez une page écrite pour la direction. Puis faites reproduire un constat devant vous. Si l’on ne peut pas vous expliquer une remarque avec des mots simples, elle n’est pas encore prête.` },
        { q: 'L’auditeur a-t-il besoin des données de mes clients ?', a: `Pas pour lire le code. Une copie du code, un environnement d’essai et des données inventées ou masquées suffisent pour commencer. Si une mesure doit être faite sur le vrai serveur, une personne de votre équipe la fait. Aucun mot de passe de production ne part par message.` },
        { q: 'Mon développeur va-t-il mal le prendre ?', a: `C’est possible si on le lui cache. Dites-le tôt, dites pourquoi, et précisez que la lecture porte sur le code. Demandez-lui une heure pour expliquer les parties délicates, et joignez sa réponse au rapport. Un modèle de message est plus haut, prêt à copier.` },
        { q: 'Faut-il tout réécrire ?', a: `Cela se décide partie par partie, avec un tableau : tests, règles, incidents, dépendances. Dans notre exemple construit de dix parties, tout réécrire oblige à écrire 34 règles avant de commencer et gèle les dix parties ensemble. Réparer cinq parties demande d’en écrire 5. Votre tableau donnera d’autres chiffres.` },
        { q: 'Qu’est-ce que la dette technique ?', a: `C’est le travail en plus que demande chaque changement, parce qu’un raccourci pris un jour n’a pas été repris. Une règle recopiée dans cinq écrans en est un exemple : il faut la changer cinq fois, et la vérifier cinq fois. On rembourse d’abord là où l’on va travailler.` },
        { q: 'Les outils automatiques suffisent-ils ?', a: `Non. Ils trouvent des vulnérabilités connues dans les bibliothèques, des clés dans l’historique, des répétitions. Ils ne connaissent pas vos règles, et ne savent pas quelle alerte touche vos clients. Demandez ce que la personne a trouvé en plus de l’outil.` },
        { q: 'Une IA peut-elle auditer mon code ?', a: `Elle peut aider à expliquer un passage et à chercher où une règle est écrite. Chaque constat doit ensuite être reproduit par une personne. Vérifiez d’abord que vous avez le droit de coller ce code dans l’outil, et n’y mettez ni clé ni donnée de client.` },
        { q: 'Comment auditer une application mobile ?', a: `Ajoutez aux huit preuves une version d’essai construite aujourd’hui et envoyée au canal de test de chaque magasin. Vérifiez les versions demandées par Google Play et par Apple, le titulaire de chaque compte, la clé de signature, les autorisations et le comportement sans réseau.` },
        { q: 'Que doit contenir le rapport ?', a: `Une page pour la direction, un tableau des parties, et une fiche par constat : quoi, où, preuve, conséquence, quoi faire, et ce qui arrive si l’on ne fait rien. Ajoutez ce qui va bien, ce qui n’a pas été regardé, la version lue et les questions encore ouvertes.` },
        { q: 'Qui peut faire un audit de code en Algérie ?', a: `Une personne indépendante, l’équipe qui reprendra le projet, ou une société de logiciel, mais pas l’auteur du code. Cette page renvoie vers des listes avec leurs sources, sans classer personne, et ces listes n’ont pas vérifié qui fait des audits. Posez les sept questions à chacune, Symloop comprise.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Une démonstration montre le cadran. Un audit ouvre le mouvement.' },
      { after: 13, text: 'Un constat sans preuve est une opinion.' },
      { after: 22, text: 'Le code ne bouge pas. Autour de lui, tout avance.' },
    ],
    cta: { eyebrow: 'La feuille d’une page', title: 'Quelle décision devez-vous prendre ?', body: 'Décrivez votre application en neuf lignes, sans code et sans clé. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.bloque, kind: 'Reprendre', name: 'Quand le développeur a disparu avec le projet' },
      { href: L.livrer, kind: 'Livrer', name: 'Tests, mise en ligne et retour arrière' },
      { href: L.cyber, kind: 'Sécurité', name: 'Audit de sécurité ou test d’intrusion' },
      { href: L.metier, kind: 'Règles', name: 'Un logiciel métier et ses exceptions' },
      { href: L.creeria, kind: 'Prototype', name: 'Du prototype fait avec l’IA à l’application en service' },
      { href: L.choisir, kind: 'Choisir', name: 'Choisir une société de développement mobile' },
    ] },
  },
  en: {
    kind: 'Application owners, takeover, acquisition, prototype · Keep, repair or rewrite, the proofs to ask for · Algeria · 2027',
    title: 'Source code audit for an app in Algeria (2027): keep, repair or rewrite, and the proofs to ask for without knowing how to code',
    dek: 'On screen, everything works. But each change takes longer than the last, and nobody can say why. Here is how to have the application opened up, what to ask to see, and how to decide part by part.',
    publishedAt: 'December 2026', readTime: '37 min read', author: 'Symloop', about: ['Source code audit', 'Code audit', 'Code review service', 'Mobile app audit', 'Technical debt', 'Code quality', 'Technical due diligence for software', 'Taking over an existing application'],
    intro: [
      `**Source code audit: somebody who did not write your application reads it, and tells you what to keep, what to repair and what to rewrite, with a proof for each finding.** It is worth it before you accept a delivery, take over or buy an application, or add a major feature to an old one.`,
      `**You do not need to know how to code to order one, or to read the result.** You need to know what to ask to see. This page gives eight proofs you can watch with your own eyes, a small test anybody can ask for, a finding card already filled in, and a way to decide part by part.`,
      `It is written for three readers. The owner of an application or business software that works, but where each change takes longer than the last. The company about to accept a delivery, change provider, or buy a business whose value is in its software. And the founder who built fast, alone, with a freelance developer or with an AI assistant, and is about to open to real customers.`,
      `**Two points, said once.** The business, its application, the ten parts, the fourteen questions, the forty-eight remarks, the thirty libraries, the months and every count are constructed examples, not measurements. And the official pages quoted here were read on 28 December 2026: they may change.`,
    ],
    sections: [
      { heading: 'The clock tells the right time', body: [
        `The scene is made up for the example. A business sells and delivers through an ordering application. It opens, it responds, customers order. One morning, management asks for a small thing: a different delivery charge on Fridays.`,
        `The answer is that it is simple. On Friday, the amount is right in the basket, and wrong on the invoices. It gets corrected. The week after, orders that were already paid change their total.`,
      ], after: [
        `Nobody can say why. Around the table, one voice suggests rewriting everything. Another suggests touching nothing ever again. **Both are bets: nobody has opened the back yet.**`,
        `Think of a wall clock. Its hands show the right time. That does not tell you whether they still will after the next winding. To find out, you take it down, lay it on a cloth, and open the back. **A demonstration shows the dial. An audit opens the movement.**`,
        `Six ideas hold this page together. Look at the movement, not the dial. A finding without a proof is an opinion. A long list of remarks is not an audit: the order is what makes it one. Old code holds rules that are written nowhere else. “Rewrite everything” and “touch nothing” are two decisions, to be taken part by part. And you can ask for eight proofs without reading a line.`,
      ] },
      { heading: 'What a source code audit gives you', body: [
        `Once the reading is done, you should be able to do three things.`,
      ], list: [
        `**Keep, repair or rewrite,** with one answer for each part of the application, not a single answer for the whole.`,
        `**Check.** Each finding says where it is, and how another person can see it too.`,
        `**Start.** The findings come in an order, with the first three actions, and what happens if nothing is done.`,
      ], after: [
        `**An audit does not find everything.** It looks at one version of the code, on one date, with the access it was given. A good report also says what was not looked at.`,
        `Nor does it say whether people like your product, or whether it sells. And it does not replace a security audit with an intrusion test, where somebody tries from outside to see what holds: that work has [its own page](${L.cyber}).`,
      ] },
      { heading: 'Five moments when it is worth it', body: [
        `The right moment is when the answer can still change a decision.`,
      ], preOrdered: [
        `**Before accepting a delivery.** After you sign, a question becomes an argument. Before, it is a check.`,
        `**Before changing provider.** The incoming team will know what it is taking on, and you will know whether its questions are normal.`,
        `**Before buying a company or a product** whose value is in its software. This is called technical due diligence.`,
        `**Before a major feature.** Adding payment or a second branch to a base nobody has looked at is like adding a floor without having seen the ground floor.`,
        `**Before opening a prototype to the public.** It was built to show an idea. It is now being asked to keep data safe and to get through a Monday morning.`,
      ], after: [
        `In the last case, also read [how a prototype made with AI becomes an application in service](${L.creeria}). And if the problem is that the developer no longer answers and the accounts are not yours, start with [getting the project back](${L.bloque}): that page recovers ownership, this one tells you whether what you own is sound.`,
      ] },
      { heading: 'Three cases where something else is better', body: [
        `An audit takes time from several people. Save that time when the answer lies elsewhere.`,
      ], list: [
        `**The application will be dropped in any case.** Save the data and the rules, not the code. The rest is in [moving your data out of an old tool](${L.donnees}).`,
        `**There is a single crash to fix.** A specific failure is tracked down with its reports, as explained in [the application that crashes](${L.plante}).`,
        `**You want to know whether people like the application.** No code answers that. Ask ten customers what they did the last time they used it.`,
      ], after: [
        `**One sentence to decide:** if the answer were bad, what would you do differently? If you do not know, wait before ordering anything.`,
      ] },
      { heading: 'What to look at in the back of the clock', body: [
        `Eight subjects. For each one, the question in plain words, and the proof that answers it.`,
      ], list: [
        `**Building.** Can the application be made again from the code on file? Proof: it is rebuilt in front of you, on an empty computer.`,
        `**Clarity.** Does a newcomer understand a part by reading it? Proof: they explain it to you in their own words, and you recognise your business.`,
        `**Solidity.** What gives a warning when a change breaks something else? Proof: the automatic tests, run live.`,
        `**Data and rights.** Does each person see only what they should? Proof: two test accounts, side by side. The rules to write are in [roles, rights and logs](${L.roles}).`,
        `**Updates.** Can it still be published? Proof: a trial version goes all the way to the store’s test channel.`,
        `**Takeover.** Could another team start tomorrow? Proof: somebody from outside follows the documentation, without help.`,
        `**Dependencies.** What does the application need to stay alive? Proof: the list of libraries and services, with their versions and accounts.`,
        `**Slowness.** What slows down as the data grows? Proof: the same search, with a hundred orders and then with a hundred thousand invented ones.`,
      ], after: [
        `**Code quality is not a grade.** It is the answer to a practical question: how much effort does it take to change one thing without breaking another?`,
        `Google publishes [what its reviewers look for](${L.review}) in a code change: design, complexity, tests, names, comments. The page warns against code made more general than it needs to be, and asks reviewers not to block a change over a mere preference of style. That is a good spirit for an audit too.`,
      ] },
      { heading: 'Eight proofs, no code to read', body: [
        `You can ask to see eight things. None of them requires reading code. Each can be watched, with a date and witnesses.`,
        `Here are fourteen questions the management of our example business could ask. **Tick the proofs you have already seen,** and look at what stays open.`,
      ], visual: 'preuves', after: [
        `At the start, three proofs are ticked: the application was rebuilt, the history was shown, the tests were run. Three questions out of fourteen have their answer. Add the list of accounts: six. One more proof closes three of them, because taking over and publishing need both the code and the accounts.`,
        `**On its own, a proof answers only one or two questions.** With all eight, twelve questions are closed.`,
        `**And two questions stay open, whatever is shown:** do customers like the application, and will the next feature be useful? The code does not know. An honest audit says so.`,
      ] },
      { heading: 'How to ask for each proof', body: [
        `A precise request gets a precise answer. Here are the eight, in words you can use.`,
      ], preOrdered: [
        `**The rebuild.** “Can you take an empty computer, the code on file and the documentation, and start the application in front of me?”`,
        `**The accounts.** “Show me the list: service, name of the holder, recovery address, card that pays.”`,
        `**The history.** “Who wrote what, and when?” A Git command, [git shortlog](${L.shortlog}), summarises the recorded changes by grouping them by author.`,
        `**The libraries.** “Show me the list, the version of each one, and those that are no longer maintained.”`,
        `**The tests.** “Run them now. How many pass, how many fail, and which parts have none?”`,
        `**The backup.** “Restore yesterday’s on another machine, and show me three orders I know.”`,
        `**The keys.** “Search for keys and passwords written in the code, including in old versions. Show me the number, not the values.”`,
        `**The small change.** “Let us change one sentence, from my request to the screen.” The next section is about this.`,
      ], after: [
        `**Listen to the way you are answered, too.** “I do not know, I will check” is a good answer. A proof put off until later is simply an open question: write it down, without drawing a conclusion.`,
      ] },
      { heading: 'The test anybody can order: one very small change', body: [
        `Choose something tiny and visible: the text of a button, or a word in the message sent to customers. Ask to follow it, from the request to the screen. **You are not testing the change, you are testing the path.**`,
      ], preOrdered: [
        `**The request.** Is it written down somewhere, with a date and a name?`,
        `**The place.** Does somebody know straight away where this text is? In how many places?`,
        `**The working copy.** Is the change made on the side, or directly in the application your customers are using?`,
        `**The check.** Does somebody else look at it? Are the tests run?`,
        `**Going live.** How many steps by hand? Who knows how to do them?`,
        `**Going back.** If the result is bad, how is the previous version restored?`,
      ], after: [
        `**Count the people, the steps and the surprises.** If one word takes three people and an evening, a calculation rule will take more. You have just learned more than in an hour of demonstration.`,
        `What this path should look like is described in [shipping an application without breaking it](${L.livrer}).`,
      ] },
      { heading: 'The code is judged, not the person', body: [
        `Code is written under conditions the auditor does not know: a deadline that would not move, a request that changed three times, a rule given over the phone, a tool chosen five years ago because it was the right one at the time.`,
        `**So a finding describes what can be seen, not what somebody is worth.** “The delivery charge is calculated in five places” is a finding. “This is badly done” is not.`,
      ], after: [
        `Ask for the report to say what is good as well. A clear part, a useful test, a careful choice: this tells you what to keep, and makes the rest easier to hear.`,
        `**If the person who wrote the code can be reached, ask them for an hour at the start.** They know why. The auditor can only see how.`,
      ] },
      { heading: 'Keep, repair or rewrite: part by part', body: [
        `Back to our example business. Its application is divided into ten parts. For each one, four facts: is it protected by a test, how many rules are known only by the code, how many incidents in six months, and how many other parts rely on it.`,
        `**Choose a plan and look at four counts.** Two wheels that touch are two parts that depend on each other: when one moves, so does the other.`,
      ], visual: 'plans', after: [
        `Touch nothing: no part treated, and the 20 incidents stay where they are. Repair where it breaks: 5 parts, where 18 incidents are located, and 5 rules to write down before starting. Rewrite three parts, one after another: 14 incidents located there, 18 rules to write down, one part frozen at a time. Rewrite everything at once: all 20 incidents, but 34 rules to write down first, and all 10 parts frozen together. “Frozen” means: no new feature there while the work goes on.`,
        `**“Located there” does not mean “removed”.** The table says where it breaks, not what will become of those incidents.`,
        `**None of these plans is always the right one.** Some applications are repaired, others are replaced. What the audit must give you is this table, filled in with your own parts. The decision is yours.`,
        `Look at the “rely on it” column as well. In the example, four parts rely on orders. And invoices rely on delivery charges: that is how a Friday broke an invoice.`,
      ] },
      { heading: 'The rules only the code knows', body: [
        `An application that has been in use for years has learned things. Somebody asked for an exception one evening, and it was added. That person left. The rule stayed, written in the code and nowhere else. **Replacing that part without reading it means losing the rule, and hearing about it from an unhappy customer.**`,
        `Six examples of rules that could be found in an ordering application.`,
      ], list: [
        `A long-standing customer keeps the old delivery rate until their contract ends.`,
        `An order placed after 4 p.m. counts for the next day, except on Thursdays.`,
        `A heavy item cannot travel with a fragile one.`,
        `Discounts are never added together, but staff can choose the larger one.`,
        `A cancelled invoice keeps its number.`,
        `An address without a street number requires a phone call before departure.`,
      ], after: [
        `**To bring them out, three sources are better than one meeting.** Past cases: take thirty real orders, ten of them odd, with the names hidden, and ask why each result is what it is. Invoices already sent: they show what the application really calculated. The people at the counter: ask them, “When do you have to correct something by hand?”`,
        `Write each rule in one sentence, with an example and an expected result. That list will become your tests. The full method is in [business software and its exceptions](${L.metier}).`,
      ] },
      { heading: 'Technical debt, in plain words', body: [
        `A rule is written in one place. One day, for lack of time, it is copied into a second screen, then a third. Everything works. But from now on, every change must be made everywhere. **Technical debt is that extra work, paid at each change, until the rule is put back in one place.**`,
        `The image of debt was coined by Ward Cunningham. Martin Fowler puts it this way: the extra effort needed to add new features “is the interest paid on the debt” ([the page](${L.debt})).`,
        `Watch it grow. Our example business changes its delivery charge six times in the year. **Slide the number of places where the rule is written.**`,
      ], visual: 'copies', after: [
        `One place: 6 edits in the year, 18 checks, and all nine screens say the same thing. Five places: 30 edits, 90 checks, and 4 screens out of 9 show another amount at the end of the year. Nine places: 54 edits, 162 checks, 6 screens that differ.`,
        `The calculation rule is ours, and it is simple. Each place is checked in three cases. Up to three places, all of them are found. Beyond that, one place is forgotten at each change, and it stays behind. Your application does not follow this number. It follows the idea.`,
        `**Not every debt has to be paid back.** Martin Fowler points out that an untidy but stable area can be left alone: you pay only when you have to work there. That is why an audit always asks, “Will you be changing this part soon?”`,
      ] },
      { heading: 'Forty-eight remarks, and nobody starts', body: [
        `In our example, the auditor hands over forty-eight remarks, in the order of the files. All of it is true. An invoice that another customer can see is on line 22, just after a badly chosen name. **A list without an order is read once, then closed.**`,
        `Five questions are enough to put it in order. Tick the ones that matter to you this season.`,
      ], visual: 'tri', after: [
        `Nothing ticked: 48 remarks, and no reason to start with one more than another. With the first two questions, 15 are to be treated now, 22 when somebody is working in that part, and 11 are left alone. The first is no. 31: the key of the payment service is written in the code.`,
        `Tick all five: 37 remarks move to the front. **When everything is urgent, the order is lost a second time.** Choose two or three questions, not five.`,
        `**Eleven remarks answer yes to none of the questions.** A name, a style, a comment. They may be correct, and have no consequence at all for your customers. A good report lists them separately, and says so.`,
      ] },
      { heading: 'What a good report contains', body: [
        `Two readers, so two parts. Management reads one page. The technical person reads the cards.`,
      ], list: [
        `**One page for management.** The answer in three sentences, the table of parts with keep, repair or rewrite, and the first three actions.`,
        `**One card per finding.** What, where, the proof, the consequence for the business, what to do, and what happens if nothing is done.`,
        `**What is in good order.** The parts to keep, and why.`,
        `**What was not looked at.** Missing access, parts left aside, the date and the version that was read.`,
        `**The questions without an answer.** The ones only your team, or the author of the code, can close.`,
      ], after: [
        `**The test is simple: give one card to a technical person who took no part in the audit.** If they find the problem without calling anybody, it is a finding. If not, it is still a remark.`,
        `Agree on this content before starting, in writing, along with one more point: the report is handed to you in full, and you may show it to another team.`,
      ] },
      { heading: 'A finding card, filled in, ready to copy', body: [
        `Here is remark no. 10 from our example, turned into a card. The business, the files and the dates are invented. Copy the eight lines, and replace what follows.`,
      ], preOrdered: [
        `**Title.** The delivery charge is written in five places.`,
        `**Where.** “Delivery charges” part: basket, order, invoice, mobile app, quote. One file and one line number for each, in the version read on 3 December.`,
        `**Proof.** Test order placed on a Friday, with an invented customer: the basket shows the new amount, the invoice shows the old one. Done twice, with the same result. Two screenshots attached.`,
        `**Consequence.** The customer sees one total, then receives another. Counter staff correct it by hand.`,
        `**Proposed decision.** Repair: a single rule, read by the five screens.`,
        `**Before starting.** Write the Friday rule in one sentence, with three cases and their results, then turn them into tests.`,
        `**If nothing is done.** Each change of rate takes five edits, and one that is forgotten shows up at the customer’s end.`,
        `**Still to ask.** Do quotes already sent keep the old amount? Answer expected from management.`,
      ], after: [
        `**No line mentions the person who wrote the code.** And the last one is a question: an audit that asks your team nothing has not met your business yet.`,
      ] },
      { heading: 'Three reports to turn down', body: [
        `Turning down a report means asking, politely, for the part that is missing.`,
      ], list: [
        `**The list straight out of a tool, with no explanation.** Hundreds of lines, codes, colours. Ask: “Which ones affect my customers, and how did you check?”`,
        `**The verdict on the author.** “Amateur”, “a mess”. Ask for the same sentence without the person: what can be seen, where, and with what effect?`,
        `**“It all has to be redone”, with no table.** It may be true. Ask for the parts one by one, the rules they hold, and what would be kept.`,
      ], after: [
        `**A fourth one deserves a question too: the report that says all is well.** Ask what was opened, what was run, and what was not looked at.`,
      ] },
      { heading: 'What automatic tools see, and what they do not know', body: [
        `A tool reads fast and does not get tired. It compares your code with lists and general rules. That is useful, and it is not an audit.`,
      ], list: [
        `**Known vulnerabilities in libraries.** For a JavaScript project, the [npm audit](${L.npm}) command sends a description of the dependencies and asks for a report of known vulnerabilities.`,
        `**Keys in the history.** GitHub describes a [secret scanning](${L.ghsecret}) feature that goes through the entire Git history, on all branches of the repository. Whether you have it depends on the plan and the repository.`,
        `**Repetitions, very long files, code that is never called.** Good places to start reading.`,
        `**What they do not know: your rules.** No tool knows that Thursdays are different, or that this customer keeps an old rate.`,
        `**What they do not know either: the consequence.** One alert may concern a function your application does not use. Another, less visible, may affect every order.`,
      ], after: [
        `**The question to ask:** “What did you find that the tool had not reported?” That is where a person’s work begins.`,
      ] },
      { heading: 'Can an AI assistant audit code?', body: [
        `It can help the person doing the audit. Ask it for two things: to explain a passage in plain words, and to search. “Where is this amount calculated?” “Which screens use this rule?” With code that nobody knows, that is a starting point.`,
      ], list: [
        `**First check that you have the right to paste this code into it.** The contract with the author, the terms of the service, your company’s policy. If in doubt, ask a lawyer.`,
        `**No key and no customer data in the question.** Not even to save time.`,
        `**Every finding must be reproduced.** An answer can be well written and wrong. Until somebody has seen the problem happen, it is a lead.`,
        `**Always ask for the place.** A file, a line, a way to do it again. An answer without a place cannot be checked.`,
        `**Measure it on your own code.** Take five rules you know, ask where they are, and count the right answers.`,
      ], after: [
        `**A private AI is another possibility,** when the code must not leave: it runs on your servers, or in Europe. This is one of the subjects of [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Code written with the help of AI', body: [
        `The eight proofs stay the same. Can the application be rebuilt? Do the tests run? Where are the keys? The way the code was written does not change the questions, and does not give the answer.`,
        `**Add one more: who can explain this part?** Take the three parts that matter, for example sign-in, payment and rights. Ask the person in charge to describe what happens, in order, without reading from the screen.`,
      ], after: [
        `If they can describe it, you have code that somebody knows. If nobody can, the part is not necessarily bad: it has no owner. Somebody must read it, test it and take responsibility for it before you open to the public.`,
        `Look as well for things written twice, screens that nothing opens any more, and libraries added for a single line. The rest, step by step, is in [creating an application with AI](${L.creeria}).`,
      ] },
      { heading: 'A key found in the code: change first, clean up afterwards', body: [
        `A key is a password between two pieces of software. If it is written in the code, anybody who has had a copy of the code has had the key too, including from an old version.`,
      ], preOrdered: [
        `**Change the key, right away.** When a secret is detected, GitHub’s advice is to “rotate the affected credential immediately” ([its page](${L.ghsecret})).`,
        `**Check that the old one no longer works.** One attempt, one screenshot, one date.`,
        `**Keep the new one outside the code,** in a place made for secrets, with the list of people who have access to it.`,
        `**Look at the recent use** of the old key, in the dashboard of the service.`,
        `**Clean up afterwards, if it helps.** The same page notes that removing a secret from the history takes time, and is often unnecessary once it has been revoked.`,
      ], after: [
        `**The report states the place and the name of the service, never the key.** A report can be passed around: it must not become the next leak.`,
        `Changing a key can stop a service that still uses it. Make the list first, and choose a quiet hour.`,
      ] },
      { heading: 'The list of ingredients', body: [
        `Your application contains code your team did not write: libraries, for dates, images, payment. Each has its author, its version and a life of its own.`,
        `The American agency CISA describes a software bill of materials, or SBOM, as “a list of ingredients that make up software components” ([its page](${L.sbom})). **Ask for this list. It fits in four columns:** the name, the version, what it is for, and whether it is still maintained.`,
      ], after: [
        `Look at the numbers. Under the [SemVer](${L.semver}) convention, the first number changes when a version is no longer compatible with the one before. Being behind on that number therefore points to some work, not a simple update. Not every library follows this convention.`,
        `**Three questions per line:** what is it for, what happens if it disappears, and who reads the notices about it? As for licences, ask for the list, and take it to a lawyer.`,
      ] },
      { heading: 'Nobody touches it, and yet', body: [
        `“We do not touch it any more, so it will not move.” The code does not move, that is true. Around it, everything moves forward: libraries, phones, store rules.`,
        `Here are thirty invented libraries, and the months going by without any update. **This is an example, not a forecast.** Move the hand forward.`,
      ], visual: 'temps', after: [
        `On the first day, all 30 are up to date. After 9 months: 17 up to date, 8 one major version behind, 4 with a known security notice, 1 no longer maintained. After 24 months: 4 up to date, 10 behind, 10 with a notice, 6 without maintenance.`,
        `**So “touch nothing” does not stop time.** It is a possible decision, for one part, with a date to look at it again. It is not the absence of a decision.`,
        `What to plan for every month is in [application maintenance and support](${L.maint}).`,
      ] },
      { heading: 'Auditing a mobile app: what the stores ask for in 2026', body: [
        `For a mobile application, one question comes before the others: could an update be published tomorrow? Both stores set minimum versions, and move them forward. Here is what their pages said on 28 December 2026. **Read them again before you decide: these dates change.**`,
      ], list: [
        `**Google Play.** Since 31 August 2026, new apps and updates must target Android 16 (API level 36) or higher, with exceptions for watches, cars, televisions and Android XR. An app that is already online must target Android 15 (level 35) or higher to stay available to new users whose phone runs a more recent Android than the version it targets ([the page](${L.play})).`,
        `**App Store.** Since 28 April 2026, an app uploaded to App Store Connect must be built with Xcode 26 or later, and an iOS 26 SDK or later for the iPhone ([the page](${L.apple})).`,
        `**What this changes for you.** An application that has not been rebuilt for a year may need some work before its next update, even to correct one word.`,
      ], after: [
        `**The proof to ask for:** a trial version, built today, sent to the test channel of each store. Not last year’s video.`,
        `Add four points that belong to mobile: each store account and its holder, the key that signs the application, the permissions requested from the phone, and what happens without a network. The rest is in [updating an application without breaking it](${L.maj}) and [publishing an application](${L.publier}).`,
      ] },
      { heading: 'What to give the auditor, and what to keep', body: [
        `The auditor needs to read and to try things out. They do not need your customers.`,
      ], list: [
        `**Give a copy of the code with its history,** read-only.`,
        `**Give a test environment,** with invented or masked data. A hundred invented orders are enough to start.`,
        `**Give the documents that exist,** even incomplete: the specification, the messages where a rule was decided, the list of incidents.`,
        `**Give an hour with the counter staff.** The person who corrects things by hand knows the fragile part.`,
        `**Give no production password.** If something must be measured on the real server, somebody from your company does it, and shows the result.`,
        `**Give no shared access.** One access per person, in their name, with an end date.`,
      ], after: [
        `**On the last day, remove the access and make a note of it.** Ask what becomes of the copies as well. For any confidentiality commitment, have the text read by a lawyer.`,
      ] },
      { heading: 'Who can do the audit?', body: [
        `There is only one absolute condition: **not the person who wrote the code.** They see what they meant to write. Beyond that, three possibilities, each with its limit.`,
      ], list: [
        `**An independent person,** who will not do the work that follows. They have nothing to gain from “rewrite”. Check that they know the technology your application is built with.`,
        `**The team that will take over the project.** This is possible, and useful: it learns by reading. But ask for the proofs, and keep the report.`,
        `**Somebody in your company,** if you have a technical person. They know the rules. An outside look at three parts may be enough to complete theirs.`,
      ], after: [
        `**Let us say it plainly: a company that hopes to rebuild the application has an interest in the word “rewrite”. Ours included.** That is no reason not to listen to it. It is a reason to ask, for each part to be rewritten, for the proof and for what keeping it would involve.`,
      ] },
      { heading: 'Telling the current developer, with respect', body: [
        `A hidden audit can be found out, and it would damage a relationship you still need. Say it early, and say why. Here is a message to copy and adapt.`,
      ], list: [
        `“Hello. Before adding the next major feature, we are having the application read by somebody from outside.”`,
        `“This reading is about the code, not about you. We know that several choices were made under short deadlines, with changing requests that came from us.”`,
        `“Could you give us an hour, to explain the delicate parts and the rules we gave you by word of mouth?”`,
        `“Please prepare read access to the code, and the list of accounts. No password by message.”`,
        `“You will read the findings before the meeting, and your answer will be attached to the report.”`,
      ], after: [
        `**Keep that last promise.** An answer from the author sometimes closes a finding in one sentence: “this calculation looks strange because that is how the carrier rounds”. You have just saved a rule.`,
        `And if the person no longer answers at all, first go through [getting a stalled project back](${L.bloque}).`,
      ] },
      { heading: 'Technical due diligence: seven questions before you buy', body: [
        `You are buying a company, or a product, and its value is in its software. You study the accounts and the contracts. Do the same with the code: a demonstration is not enough. **Ask seven questions, and ask to see.**`,
      ], preOrdered: [
        `**Who wrote this code, and what says who owns it?** Gather the documents, and take them to a lawyer.`,
        `**Who can rebuild it today?** Ask to see it done, on an empty computer.`,
        `**How many people know it, and will they stay?** The history shows who worked where. Only a conversation tells you who will stay.`,
        `**Which libraries does it contain, under which licences?** The list comes from the technical person, its reading from a lawyer.`,
        `**Which accounts keep the product alive, and in whose name?** Stores, domain, hosting, payment, messages.`,
        `**What has been promised to customers and does not exist yet?** Ask for the list, then try three features at random.`,
        `**What would have to be done in the first six months,** even without adding a single feature?`,
      ], after: [
        `**Ask for time to check before signing, not after.** The form of the agreement, the guarantees and ownership are questions for a lawyer. This page only gives the questions to put to the software.`,
      ] },
      { heading: 'Reading the report in an hour, without being technical', body: [
        `You have the document. Take a pen, and read in this order.`,
      ], preOrdered: [
        `**The management page.** Can you repeat it in your own words? If not, ask for it to be rewritten.`,
        `**What was not looked at.** Does it include a part that matters to you?`,
        `**The table of parts.** Circle the ones where your customers lose time. Does the report mention them?`,
        `**Three cards, at random.** Is there a place, a proof and a consequence?`,
        `**One proof, live.** Ask to see a single finding happen in front of you.`,
        `**The words “everything”, “never”, “impossible”.** Behind each one, ask: “How do you know?”`,
      ], after: [
        `**Write your questions in the margin, and send them before the meeting.** A meeting that starts with your questions ends with decisions.`,
      ] },
      { heading: 'After the report: the meeting, then three actions', body: [
        `A report left in a drawer repairs nothing. Set the date of the meeting before the document even arrives.`,
      ], preOrdered: [
        `**Bring three people together:** the one who decides, the one who uses the application every day, the one who will change it.`,
        `**Fill in the table.** One line per part: keep, repair, rewrite, and a date to discuss it again.`,
        `**Choose three actions, not ten.** First whatever exposes data. Then whatever stops orders. Then whatever prevents publishing.`,
        `**Write down the rules of the first part,** with their cases and expected results.`,
        `**Turn them into tests, before changing anything.** They tell you if something that worked has been broken.`,
        `**Treat one part, show it, then move on to the next.**`,
        `**Plan a second reading,** later and shorter, of the changed parts only.`,
      ], after: [
        `**Keep the table once the work is done.** In a year, it will say what was decided, by whom, and why an odd part was kept.`,
      ] },
      { heading: 'Replacing a part without stopping the application', body: [
        `When a part has to be rewritten, the old one keeps working while the new one learns. It is less spectacular than a grand launch. It is also what makes it possible to go back.`,
      ], preOrdered: [
        `**Write down what the part knows.** The rules, the odd cases, the expected results.`,
        `**Give it a single entrance.** The rest of the application must call it in one place only.`,
        `**Have both calculate at the same time.** The old one answers customers. The new one calculates alongside, without sending anything.`,
        `**Compare every day.** A difference is a forgotten rule, or an old error. Somebody who knows the business decides which.`,
        `**Switch a small group over,** then the others, with a way back.`,
        `**Remove the old part, and its copy of the rules.** A replaced part kept “just in case” becomes the next remark.`,
      ], after: [
        `Data needs its own care: cleaning, duplicates and the rehearsal are in [moving your data](${L.donnees}).`,
      ] },
      { heading: 'When to rewrite a part without regret', body: [
        `Rewriting is not a failure. Here are signs that point that way. One is not enough: look for two or three on the same part.`,
      ], list: [
        `**Nobody can rebuild it,** and nobody can say why.`,
        `**It rests on a tool that is no longer maintained,** and there is no way to replace that tool piece by piece.`,
        `**The rule has changed in nature.** It used to calculate a price per city, and your business now sells subscriptions.`,
        `**Each repair calls for another,** and the list of incidents shows it, month after month.`,
        `**Its rules are written down and checked.** Without this condition, wait: you would be rewriting what you understood, not what it does.`,
      ] },
      { heading: 'When to keep an ugly part that works', body: [
        `Code can be hard to read, and be useful every day. Leave it alone in these cases.`,
      ], list: [
        `**No incident, and no change planned.** In our example, reports and administration are like this: no test, and no incident in six months.`,
        `**It touches neither customers’ data nor orders.**`,
        `**It will be replaced in any case,** on a date that has been decided.`,
        `**The only remark is about style.** “I would have written it differently” is not a finding.`,
      ], after: [
        `**Keeping does not mean forgetting.** Note it in the table, with the reason and a date. And if one day somebody has to work on it, start by writing down its rules.`,
      ] },
      { heading: 'Thirteen words for the technical person', body: [
        `One sentence per word, to prepare the meeting.`,
      ], list: [
        `**Repository.** The place where the code lives, with its whole history.`,
        `**Commit.** One recorded change, with an author, a date and a message.`,
        `**Dependency.** Code written by others that your application needs.`,
        `**Lock file.** The file that records the exact version of each dependency, so that the same application can be rebuilt.`,
        `**Coverage.** The share of the code that runs during the tests: it does not say whether the tests check the right things.`,
        `**Static analysis.** The reading of code by a tool, without running it.`,
        `**Refactoring.** Reorganising the code without changing what it does.`,
        `**Regression.** Something that worked, and no longer works after a change.`,
        `**Coupling.** The tie between two parts: changing one means looking at the other.`,
        `**SBOM, or software bill of materials.** The list of the components of a piece of software, with their versions.`,
        `**End of life.** The date after which a version no longer receives fixes.`,
        `**Strangler pattern.** Replacing an old application part by part, while it is running.`,
        `**Secret rotation.** Replacing a key with a new one, then switching off the old one.`,
      ] },
      { heading: 'The one-page sheet to prepare before ordering', body: [
        `Nine lines. No technical knowledge. Send the same sheet to everybody you consult: you will be able to compare their answers.`,
      ], preOrdered: [
        `**What the application does,** in two sentences, and for whom.`,
        `**The decision to be made.** “Accept the delivery”, “change team”, “add payment”.`,
        `**The three things that cause trouble,** with a dated example for each.`,
        `**The last change,** and what it took.`,
        `**What you have in your hands:** code, accounts, documents, backups. Write “I do not know” when that is the case.`,
        `**The eight proofs,** with “seen”, “never seen” or “refused” next to each.`,
        `**The five rules everybody forgets.** Ask the counter staff for them.`,
        `**What will change this year:** a city, a product, a rule of your trade.`,
        `**Who will read the report,** and who will decide.`,
      ], after: [
        `**Line two matters most.** A reading with no decision to make ends up in a drawer. If the application then has to be extended, the sheet is the beginning of a [specification](${L.cahier}).`,
      ] },
      { heading: 'The best companies to audit and take over an application in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date it was read. **They did not check who carries out code audits, or how.** Here is where to look, then what to ask.`,
      ], list: [
        `**Business software to take over:** [custom software development](${L.sm}).`,
        `**A mobile application:** [mobile development companies](${L.mobiles}) and [application development companies](${L.apps}).`,
        `**A question of security above all:** [cybersecurity companies](${L.cybers}).`,
        `**A wider view:** [IT companies](${L.infos}).`,
        `**An independent person, for an outside look:** [freelance platforms](${L.freelance}).`,
      ], after: [
        `Then seven questions, to all of them, ours included. **Above all, listen for a precise answer.**`,
      ], ordered: [
        `**“Who will read the code, and do they know this technology?”**`,
        `**“Show me a finding card, with invented data.”**`,
        `**“What will you not look at?”** A short, clear answer is a good sign.`,
        `**“What do you need, and what do you not need?”** Your customers’ data should be on the second list.`,
        `**“If you advise rewriting, who will do that work?”**`,
        `**“In which case would you advise keeping?”**`,
        `**“May I show the report to another team?”** Have the answer put in writing.`,
      ] },
      { heading: 'Symloop, and your existing application', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**You already have an application, and a decision to make? Write to us with the one-page sheet.** Four points to know first.`,
      ], list: [
        `**A written scope before starting.** Ask for the list of parts, the rules to write down and the final handover to be in it, like any point that matters to you.`,
        `**Code and accounts in the client’s name.** For any other rule, have it written in the scope.`,
        `**A demonstration every two weeks.** Ask to see the dial, then the back.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Send no code, no key and no customer data in the first message: the sheet is enough. And ask us the seven questions, the fifth above all. See [software development](${L.soft}) and [mobile applications](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about code audits', faq: [
        { q: 'What is a source code audit?', a: `It is the reading of an application by somebody who did not write it. They say what to keep, what to repair and what to rewrite, part by part, with a proof for each finding: the place, how to see it again and the consequence for your business. The result is there to help you decide, not to give a grade.` },
        { q: 'How is it different from a security audit?', a: `A code audit asks whether the application can be understood, changed, taken over and updated. A security audit looks for what a malicious person could do, and may include an intrusion test. The two meet on keys and rights. The second has [its own page](${L.cyber}).` },
        { q: 'Can I order a code review without knowing how to code?', a: `Yes. Prepare the one-page sheet, ask for the eight proofs, and insist on one page written for management. Then have one finding reproduced in front of you. If a remark cannot be explained to you in plain words, it is not ready yet.` },
        { q: 'Does the auditor need my customers’ data?', a: `Not to read the code. A copy of the code, a test environment and invented or masked data are enough to start. If something must be measured on the real server, somebody from your team does it. No production password is sent by message.` },
        { q: 'Will my developer take it badly?', a: `They may, if it is hidden from them. Say it early, say why, and make it clear that the reading is about the code. Ask them for an hour to explain the delicate parts, and attach their answer to the report. A model message is above, ready to copy.` },
        { q: 'Does everything have to be rewritten?', a: `That is decided part by part, with a table: tests, rules, incidents, dependencies. In our constructed example of ten parts, rewriting everything means writing down 34 rules before starting and freezes all ten parts together. Repairing five parts means writing down 5. Your table will give other numbers.` },
        { q: 'What is technical debt?', a: `It is the extra work each change requires, because a shortcut taken one day was never put right. A rule copied into five screens is one example: it has to be changed five times, and checked five times. Pay it back first where you are about to work.` },
        { q: 'Are automatic tools enough?', a: `No. They find known vulnerabilities in libraries, keys in the history, repetitions. They do not know your rules, and cannot tell which alert affects your customers. Ask what the person found beyond the tool.` },
        { q: 'Can AI audit my code?', a: `It can help to explain a passage and to search for where a rule is written. Each finding must then be reproduced by a person. First check that you have the right to paste this code into the tool, and put neither a key nor customer data in it.` },
        { q: 'How do you audit a mobile application?', a: `Add to the eight proofs a trial version built today and sent to the test channel of each store. Check the versions required by Google Play and Apple, the holder of each account, the signing key, the permissions and how it behaves without a network.` },
        { q: 'What must the report contain?', a: `One page for management, a table of parts, and one card per finding: what, where, proof, consequence, what to do, and what happens if nothing is done. Add what is in good order, what was not looked at, the version that was read and the questions still open.` },
        { q: 'Who can carry out a code audit in Algeria?', a: `An independent person, the team that will take over the project, or a software company, but not the author of the code. This page points to lists with their sources, without ranking anybody, and those lists did not check who does audits. Put the seven questions to each one, Symloop included.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'A demonstration shows the dial. An audit opens the movement.' },
      { after: 13, text: 'A finding without a proof is an opinion.' },
      { after: 22, text: 'The code does not move. Around it, everything moves forward.' },
    ],
    cta: { eyebrow: 'The one-page sheet', title: 'What decision do you have to make?', body: 'Describe your application in nine lines, with no code and no key. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.bloque, kind: 'Take back', name: 'When the developer disappears with the project' },
      { href: L.livrer, kind: 'Deliver', name: 'Tests, going live and going back' },
      { href: L.cyber, kind: 'Security', name: 'Security audit or intrusion test' },
      { href: L.metier, kind: 'Rules', name: 'Business software and its exceptions' },
      { href: L.creeria, kind: 'Prototype', name: 'From a prototype made with AI to an application in service' },
      { href: L.choisir, kind: 'Choose', name: 'Choosing a mobile development company' },
    ] },
  },
  ar: {
    kind: 'أصحاب التطبيقات، تسلُّم مشروع، شراء شركة، نموذج أولي · إبقاء أو إصلاح أو إعادة كتابة، والأدلة التي تُطلب · الجزائر · 2027',
    title: 'تدقيق الشيفرة المصدرية لتطبيق في الجزائر (2027): إبقاء أو إصلاح أو إعادة كتابة، والأدلة التي تطلبها دون معرفة البرمجة',
    dek: 'على الشاشة، كل شيء يستجيب. لكن كل تغيير يستغرق وقتاً أطول من الذي قبله، ولا أحد يعرف السبب. إليك كيف تطلب فتح التطبيق من الخلف، وماذا تطلب أن ترى، وكيف تقرّر جزءاً بعد جزء.',
    publishedAt: 'ديسمبر 2026', readTime: '37 دقيقة قراءة', author: 'Symloop', about: ['تدقيق الشيفرة المصدرية', 'تدقيق الشيفرة', 'مراجعة الشيفرة', 'تدقيق تطبيق هاتف', 'الدَّين التقني', 'جودة الشيفرة', 'الفحص التقني قبل الشراء', 'تسلُّم تطبيق قائم'],
    intro: [
      `**تدقيق الشيفرة المصدرية: شخص لم يكتب تطبيقك يقرؤه، ثم يقول لك ما الذي تُبقيه، وما الذي تُصلحه، وما الذي تُعيد كتابته، مع دليل على كل ملاحظة.** وهو مفيد قبل قبول تسليم، أو قبل تسلُّم تطبيق أو شرائه، أو قبل إضافة وظيفة كبيرة إلى تطبيق قديم.`,
      `**لا تحتاج إلى معرفة البرمجة لتطلبه، ولا لتقرأ نتيجته.** تحتاج إلى معرفة ما تطلب رؤيته. تعطيك هذه الصفحة ثمانية أدلة تراها بعينيك، واختباراً صغيراً يستطيع أي شخص أن يطلبه، وبطاقة ملاحظة مملوءة، وطريقة لاتخاذ القرار جزءاً بعد جزء.`,
      `كُتبت لثلاثة قرّاء. صاحب تطبيق أو برنامج تسيير يعمل، لكن كل تغيير فيه أطول من سابقه. وشركة على وشك أن تقبل تسليماً، أو تغيّر المزوّد، أو تشتري مؤسسة قيمتها في برنامجها. ومؤسس بنى بسرعة، وحده أو مع مطوّر مستقل أو بمساعدة ذكاء اصطناعي، ويستعد لفتح التطبيق أمام زبائن حقيقيين.`,
      `**توضيحان نقولهما مرة واحدة.** المتجر وتطبيقه، والأجزاء العشرة، والأسئلة الأربعة عشر، والملاحظات الثماني والأربعون، والمكتبات الثلاثون، والأشهر وكل الأعداد، أمثلة مركّبة وليست قياسات. أما الصفحات الرسمية المذكورة فقد قُرئت في 28 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'الساعة تعطي الوقت الصحيح', body: [
        `المشهد مركّب من أجل المثال. متجر يبيع ويوصل عبر تطبيق للطلبات. التطبيق يُفتح، ويستجيب، والزبائن يطلبون. وذات صباح، تطلب الإدارة أمراً صغيراً: رسوم توصيل مختلفة يوم الجمعة.`,
        `يُقال لها إن الأمر بسيط. يوم الجمعة، المبلغ صحيح في السلة، وخاطئ في الفواتير. يُصحَّح الخطأ. وفي الأسبوع التالي، يتغيّر مجموع طلبات سبق دفعها.`,
      ], after: [
        `لا أحد يعرف السبب. حول الطاولة، يقترح أحدهم إعادة كتابة كل شيء. ويقترح آخر ألا يلمس أحد أي شيء بعد اليوم. **كلاهما رهان: فلم يفتح أحد ظهر الساعة بعد.**`,
        `تخيّل ساعة حائط. عقرباها يشيران إلى الوقت الصحيح. وهذا لا يخبرك هل سيبقى صحيحاً بعد المرة القادمة التي تُملأ فيها. لتعرف، تُنزلها عن الحائط، وتضعها على قطعة قماش، وتفتح ظهرها. **العرض التوضيحي يُريك وجه الساعة. أما التدقيق فيفتح آليتها.**`,
        `ست أفكار تحمل هذه الصفحة. ننظر إلى آلية الساعة، لا إلى وجهها. والملاحظة التي لا دليل عليها مجرد رأي. والقائمة الطويلة من الملاحظات ليست تدقيقاً: الترتيب هو ما يجعلها كذلك. والشيفرة القديمة تحمل قواعد لم تُكتب في أي مكان آخر. و«إعادة كتابة كل شيء» و«عدم لمس أي شيء» قراران يُتخذان جزءاً بعد جزء. وتستطيع أن تطلب ثمانية أدلة دون قراءة سطر واحد.`,
      ] },
      { heading: 'ماذا يعطيك تدقيق الشيفرة المصدرية', body: [
        `بعد انتهاء القراءة، يجب أن تستطيع القيام بثلاثة أمور.`,
      ], list: [
        `**الإبقاء أو الإصلاح أو إعادة الكتابة،** مع جواب لكل جزء من التطبيق، لا جواب واحد للكل.`,
        `**التحقق.** كل ملاحظة تقول أين توجد، وكيف يراها شخص آخر بنفسه.`,
        `**البدء.** تأتي الملاحظات مرتّبة، مع أول ثلاثة إجراءات، وما الذي يحدث إن لم يُفعل شيء.`,
      ], after: [
        `**التدقيق لا يجد كل شيء.** فهو ينظر إلى نسخة واحدة من الشيفرة، في تاريخ محدد، وبالصلاحيات التي أُعطيت له. والتقرير الجيد يذكر أيضاً ما لم يُنظر فيه.`,
        `وهو لا يقول هل يعجب منتجك الناس، ولا هل يُباع. ولا يُغني عن تدقيق أمني مع اختبار اختراق، حيث يحاول شخص من الخارج أن يعرف ما الذي يصمد: لذلك العمل [صفحته الخاصة](${L.cyber}).`,
      ] },
      { heading: 'خمس لحظات يكون فيها مفيداً', body: [
        `اللحظة المناسبة هي التي ما زال الجواب فيها قادراً على تغيير قرار.`,
      ], preOrdered: [
        `**قبل قبول تسليم.** بعد التوقيع يصبح السؤال خلافاً. وقبله هو مجرد تحقُّق.`,
        `**قبل تغيير المزوّد.** سيعرف الفريق القادم ما الذي يتسلّمه، وستعرف أنت هل أسئلته طبيعية.`,
        `**قبل شراء شركة أو منتج** قيمته في برنامجه. ويسمّى هذا الفحص التقني قبل الشراء، أو technical due diligence.`,
        `**قبل وظيفة كبيرة.** إضافة الدفع أو فرع ثانٍ فوق أساس لم ينظر فيه أحد تشبه بناء طابق دون رؤية الطابق الأرضي.`,
        `**قبل فتح نموذج أولي للجمهور.** بُني ليعرض فكرة. والآن يُطلب منه أن يحفظ البيانات وأن يصمد صباح يوم عمل مزدحم.`,
      ], after: [
        `في الحالة الأخيرة، اقرأ أيضاً [كيف يصبح النموذج المصنوع بالذكاء الاصطناعي تطبيقاً في الخدمة](${L.creeria}). وإذا كانت المشكلة أن المطوّر لم يعد يجيب وأن الحسابات ليست باسمك، فابدأ بصفحة [استعادة المشروع](${L.bloque}): تلك الصفحة تستعيد الملكية، وهذه تقول لك هل ما تملكه سليم.`,
      ] },
      { heading: 'ثلاث حالات يكون فيها أمر آخر أفضل', body: [
        `يأخذ التدقيق وقتاً من عدة أشخاص. وفّر هذا الوقت حين يكون الجواب في مكان آخر.`,
      ], list: [
        `**سيُترك التطبيق في كل الأحوال.** أنقذ البيانات والقواعد، لا الشيفرة. والبقية في صفحة [نقل البيانات من برنامج قديم](${L.donnees}).`,
        `**هناك توقف واحد يجب إصلاحه.** العطل المحدد يُبحث عنه بتقاريره، كما تشرح صفحة [التطبيق الذي يتوقف فجأة](${L.plante}).`,
        `**تريد أن تعرف هل يعجب التطبيق الناس.** لا توجد شيفرة تجيب عن هذا السؤال. اسأل عشرة زبائن عمّا فعلوه في آخر مرة.`,
      ], after: [
        `**جملة واحدة لتقرّر:** لو كان الجواب سيئاً، فماذا ستفعل بشكل مختلف؟ إن كنت لا تعرف، فانتظر قبل أن تطلب أي شيء.`,
      ] },
      { heading: 'ما الذي يُنظر فيه خلف الساعة', body: [
        `ثمانية مواضيع. ولكل موضوع سؤال بكلمات بسيطة، والدليل الذي يجيب عنه.`,
      ], list: [
        `**البناء.** هل يمكن صنع التطبيق من جديد انطلاقاً من الشيفرة المودَعة؟ الدليل: يُعاد بناؤه أمامك على حاسوب فارغ.`,
        `**الوضوح.** هل يفهم القادم الجديد جزءاً حين يقرؤه؟ الدليل: يشرحه لك بكلماته، فتتعرّف على عملك.`,
        `**المتانة.** ما الذي يُنبّه حين يُفسد تغييرٌ شيئاً آخر؟ الدليل: الاختبارات الآلية، وهي تعمل أمامك.`,
        `**البيانات والصلاحيات.** هل يرى كل شخص ما يجب أن يراه فقط؟ الدليل: حسابان تجريبيان جنباً إلى جنب. والقواعد التي تُكتب موجودة في صفحة [الأدوار والصلاحيات والسجل](${L.roles}).`,
        `**التحديثات.** هل ما زال النشر ممكناً؟ الدليل: نسخة تجريبية تصل إلى قناة الاختبار في المتجر.`,
        `**التسلُّم.** هل يستطيع فريق آخر أن يبدأ غداً؟ الدليل: شخص من الخارج يتبع التوثيق دون مساعدة.`,
        `**الاعتماد على الغير.** إلى ماذا يحتاج التطبيق ليعيش؟ الدليل: قائمة المكتبات البرمجية والخدمات، مع إصداراتها وحساباتها.`,
        `**البطء.** ما الذي يتباطأ حين تكبر البيانات؟ الدليل: البحث نفسه، مع مئة طلب ثم مع مئة ألف طلب مُختلَق.`,
      ], after: [
        `**جودة الشيفرة ليست علامة مدرسية.** إنها جواب عن سؤال عملي: كم من الجهد يلزم لتغيير شيء دون إفساد شيء آخر؟`,
        `تنشر Google [ما ينظر فيه مراجعوها](${L.review}) عند كل تغيير في الشيفرة: التصميم، والتعقيد، والاختبارات، والأسماء، والتعليقات. وتحذّر الصفحة من شيفرة أعمّ مما يلزم، وتطلب ألا يُوقَف تغيير من أجل تفضيل شخصي في الأسلوب. وهذه روح جيدة للتدقيق أيضاً.`,
      ] },
      { heading: 'ثمانية أدلة دون قراءة سطر واحد', body: [
        `تستطيع أن تطلب رؤية ثمانية أشياء. لا يتطلب أي منها قراءة شيفرة. وكل واحد منها يُشاهَد، بتاريخ وشهود.`,
        `هذه أربعة عشر سؤالاً قد تطرحها إدارة المتجر في مثالنا. **حدّد الأدلة التي سبق أن رأيتها،** وانظر إلى ما يبقى مفتوحاً.`,
      ], visual: 'preuves', after: [
        `في البداية، ثلاثة أدلة محدَّدة: أُعيد بناء التطبيق، وعُرض تاريخ الشيفرة، وشُغّلت الاختبارات. ثلاثة أسئلة من أصل أربعة عشر وجدت جوابها. أضف قائمة الحسابات: تصبح ستة. دليل واحد إضافي يُغلق ثلاثة منها، لأن التسلُّم والنشر يحتاجان إلى الشيفرة وإلى الحسابات معاً.`,
        `**الدليل وحده لا يجيب إلا عن سؤال أو سؤالين.** ومع الأدلة الثمانية، يُغلق اثنا عشر سؤالاً.`,
        `**ويبقى سؤالان مفتوحين مهما عُرض عليك:** هل يحب الزبائن التطبيق، وهل ستكون الوظيفة القادمة مفيدة؟ الشيفرة لا تعرف. والتدقيق الصادق يقول ذلك.`,
      ] },
      { heading: 'كيف تطلب كل دليل', body: [
        `الطلب الدقيق يلقى جواباً دقيقاً. هذه هي الأدلة الثمانية، بكلمات يمكنك استعمالها.`,
      ], preOrdered: [
        `**إعادة البناء.** «هل يمكنكم أن تأخذوا حاسوباً فارغاً، والشيفرة المودَعة والتوثيق، وأن تشغّلوا التطبيق أمامي؟»`,
        `**الحسابات.** «أروني القائمة: الخدمة، واسم صاحب الحساب، وعنوان الاسترجاع، والبطاقة التي تدفع.»`,
        `**تاريخ الشيفرة.** «من كتب ماذا، ومتى؟» يوجد في Git أمر اسمه [git shortlog](${L.shortlog}) يلخّص التعديلات المسجَّلة ويجمعها حسب صاحبها.`,
        `**المكتبات البرمجية.** «أروني القائمة، وإصدار كل واحدة، وما لم يعد مُصاناً منها.»`,
        `**الاختبارات.** «شغّلوها الآن. كم ينجح منها، وكم يفشل، وأي الأجزاء ليس لها أي اختبار؟»`,
        `**النسخة الاحتياطية.** «استعيدوا نسخة أمس على جهاز آخر، وأروني ثلاثة طلبات أعرفها.»`,
        `**المفاتيح.** «ابحثوا عن المفاتيح وكلمات المرور المكتوبة في الشيفرة، حتى في النسخ القديمة. أروني العدد، لا القيم.»`,
        `**التغيير الصغير.** «لنغيّر جملة واحدة، من طلبي حتى الشاشة.» الفقرة التالية مخصصة له.`,
      ], after: [
        `**انتبه أيضاً إلى طريقة الجواب.** «لا أعرف، سأتحقق» جواب جيد. والدليل المؤجَّل يبقى سؤالاً مفتوحاً لا غير: سجّله دون أن تستنتج منه شيئاً.`,
      ] },
      { heading: 'الاختبار الذي يستطيع أي شخص أن يطلبه: تغيير صغير جداً', body: [
        `اختر شيئاً صغيراً وظاهراً: نص زر، أو كلمة في الرسالة التي تصل إلى الزبون. واطلب أن تتابعه من الطلب حتى الشاشة. **أنت لا تختبر التغيير، بل تختبر الطريق.**`,
      ], preOrdered: [
        `**الطلب.** هل هو مكتوب في مكان ما، بتاريخ واسم؟`,
        `**الموضع.** هل يُعرف فوراً أين يوجد هذا النص؟ وفي كم موضع؟`,
        `**نسخة العمل.** هل يتم التغيير جانباً، أم مباشرة في التطبيق الذي يستعمله زبائنك؟`,
        `**المراجعة.** هل ينظر فيه شخص آخر؟ وهل تُشغَّل الاختبارات؟`,
        `**النشر.** كم خطوة تتم باليد؟ ومن يعرف القيام بها؟`,
        `**الرجوع.** إذا كانت النتيجة سيئة، فكيف نعود إلى النسخة السابقة؟`,
      ], after: [
        `**احسب الأشخاص والخطوات والمفاجآت.** إذا تطلبت كلمة واحدة ثلاثة أشخاص وسهرة كاملة، فستتطلب قاعدة حساب أكثر من ذلك. لقد تعلّمت الآن أكثر مما تتعلمه في ساعة من العرض التوضيحي.`,
        `أما كيف ينبغي أن يكون هذا الطريق، فتصفه صفحة [تسليم تطبيق دون إفساده](${L.livrer}).`,
      ] },
      { heading: 'الحكم على الشيفرة، لا على الشخص', body: [
        `تُكتب الشيفرة في ظروف لا يعرفها المدقّق: موعد لا يتحرك، وطلب تغيّر ثلاث مرات، وقاعدة قيلت في الهاتف، وأداة اختيرت قبل خمس سنوات لأنها كانت المناسبة في ذلك الوقت.`,
        `**لذلك تصف الملاحظة ما نراه، لا قيمة إنسان.** «رسوم التوصيل محسوبة في خمسة مواضع» ملاحظة. أما «هذا عمل رديء» فليس ملاحظة.`,
      ], after: [
        `اطلب أن يذكر التقرير ما هو جيد أيضاً. جزء واضح، أو اختبار نافع، أو اختيار حذر: هذا يخبرك بما تُبقيه، ويجعل سماع الباقي أسهل.`,
        `**إذا كان من كتب الشيفرة متاحاً، فاطلب منه ساعة في البداية.** فهو يعرف لماذا. أما المدقّق فلا يرى إلا كيف.`,
      ] },
      { heading: 'إبقاء أو إصلاح أو إعادة كتابة: جزءاً بعد جزء', body: [
        `نعود إلى المتجر في مثالنا. تطبيقه مقسّم إلى عشرة أجزاء. ولكل جزء أربع معلومات: هل يحميه اختبار، وكم قاعدة لا تعرفها إلا الشيفرة، وكم حادثة وقعت فيه خلال ستة أشهر، وكم جزءاً آخر يعتمد عليه.`,
        `**اختر خطة وانظر إلى أربعة أعداد.** العجلتان المتلامستان جزءان يعتمد أحدهما على الآخر: إذا تحركت واحدة تحركت الأخرى.`,
      ], visual: 'plans', after: [
        `عدم لمس أي شيء: لا جزء معنيّ، وتبقى الحوادث العشرون في مكانها. إصلاح ما يتعطل: خمسة أجزاء، وقعت فيها 18 حادثة، وخمس قواعد تُكتب قبل البدء. إعادة كتابة ثلاثة أجزاء، واحداً بعد واحد: 14 حادثة واقعة فيها، و18 قاعدة تُكتب، وجزء واحد مجمّد في كل مرة. إعادة كتابة كل شيء دفعة واحدة: الحوادث العشرون كلها، لكن 34 قاعدة تُكتب أولاً، والأجزاء العشرة مجمّدة معاً. و«مجمّد» تعني: لا وظيفة جديدة في هذا الجزء أثناء العمل.`,
        `**وقوع الحوادث في جزء لا يعني زوالها.** الجدول يقول أين يقع العطل، ولا يقول ماذا سيحدث لتلك الحوادث.`,
        `**ليست أي من هذه الخطط هي الصحيحة دائماً.** هناك تطبيقات تُصلَح، وأخرى تُستبدل. وما يجب أن يعطيك إياه التدقيق هو هذا الجدول مملوءاً بأجزاء تطبيقك. أما القرار فلك.`,
        `انظر أيضاً إلى خانة «تعتمد عليه». في المثال، تعتمد أربعة أجزاء على الطلبات. وتعتمد الفواتير على رسوم التوصيل: وهكذا أفسد يومُ جمعة فاتورةً.`,
      ] },
      { heading: 'القواعد التي لا تعرفها إلا الشيفرة', body: [
        `التطبيق الذي يُستعمل منذ سنوات تعلّم أشياء. طلب أحدهم استثناءً ذات مساء، فأُضيف. ثم غادر ذلك الشخص. وبقيت القاعدة مكتوبة في الشيفرة وليس في أي مكان آخر. **استبدال هذا الجزء دون قراءته يعني فقدان القاعدة، ثم معرفتها من زبون غير راضٍ.**`,
        `هذه ستة أمثلة لقواعد يمكن أن توجد في تطبيق للطلبات.`,
      ], list: [
        `زبون قديم يحتفظ بتعرفة التوصيل القديمة حتى نهاية عقده.`,
        `الطلب المسجَّل بعد الرابعة مساءً يُحسب لليوم التالي، ما عدا يوم الخميس.`,
        `لا يمكن أن تسافر سلعة ثقيلة مع سلعة هشّة.`,
        `لا يُجمع تخفيضان أبداً، لكن الموظف يستطيع اختيار الأكبر.`,
        `الفاتورة الملغاة تحتفظ برقمها.`,
        `العنوان الذي ليس فيه رقم شارع يتطلب مكالمة قبل الانطلاق.`,
      ], after: [
        `**لإخراج هذه القواعد، ثلاثة مصادر أفضل من اجتماع واحد.** الحالات السابقة: خذ ثلاثين طلباً حقيقياً، منها عشرة غريبة، مع إخفاء الأسماء، واسأل لماذا جاءت النتيجة هكذا. والفواتير التي أُرسلت: فهي تُظهر ما حسبه التطبيق فعلاً. وموظفو البيع: اسألهم «متى تضطرون إلى التصحيح باليد؟».`,
        `اكتب كل قاعدة في جملة واحدة، مع مثال ونتيجة منتظرة. ستصبح هذه القائمة اختباراتك. والطريقة الكاملة في صفحة [برنامج المهنة واستثناءاته](${L.metier}).`,
      ] },
      { heading: 'الدَّين التقني بكلمات بسيطة', body: [
        `قاعدة مكتوبة في موضع واحد. وذات يوم، لضيق الوقت، تُنسخ في شاشة ثانية، ثم في ثالثة. كل شيء يعمل. لكن من الآن فصاعداً يجب أن يتم كل تغيير في كل المواضع. **الدَّين التقني هو هذا العمل الإضافي، الذي يُدفع عند كل تغيير، ما دامت القاعدة لم تَعُد إلى موضع واحد.**`,
        `صاحب صورة الدَّين هو Ward Cunningham. ويشرحها Martin Fowler هكذا: الجهد الإضافي لإضافة وظائف جديدة «هو الفائدة المدفوعة على الدَّين» (ترجمتنا، [الصفحة](${L.debt})).`,
        `انظر إليه وهو يكبر. يغيّر المتجر في مثالنا رسوم التوصيل ست مرات في السنة. **حرّك عدد المواضع التي كُتبت فيها القاعدة.**`,
      ], visual: 'copies', after: [
        `موضع واحد: ستة تعديلات في السنة، و18 مراجعة، والشاشات التسع تقول الشيء نفسه. خمسة مواضع: 30 تعديلاً، و90 مراجعة، وأربع شاشات من أصل تسع تعرض مبلغاً آخر في نهاية السنة. تسعة مواضع: 54 تعديلاً، و162 مراجعة، وست شاشات مختلفة.`,
        `قاعدة الحساب من اختيارنا، وهي بسيطة. يُراجَع كل موضع في ثلاث حالات. وحتى ثلاثة مواضع، نجدها كلها. وفوق ذلك، يُنسى موضع واحد في كل تغيير، ويبقى متأخراً. تطبيقك لا يخضع لهذا الرقم، بل يخضع للفكرة.`,
        `**ليس كل دَين واجب السداد.** يلاحظ Martin Fowler أن منطقة قليلة الترتيب لكنها مستقرة يمكن أن تُترك كما هي: فأنت لا تدفع إلا حين تضطر إلى العمل فيها. ولهذا يسأل التدقيق دائماً: «هل ستغيّرون هذا الجزء قريباً؟»`,
      ] },
      { heading: 'ثمانٍ وأربعون ملاحظة، ولا أحد يبدأ', body: [
        `في مثالنا، يسلّم المدقّق ثماني وأربعين ملاحظة، بترتيب الملفات. كلها صحيحة. فاتورة يستطيع زبون آخر أن يراها موجودة في السطر 22، مباشرة بعد اسم لم يُحسن اختياره. **القائمة التي لا ترتيب لها تُقرأ مرة واحدة، ثم تُغلق.**`,
        `خمسة أسئلة تكفي لترتيبها. حدّد ما يهمك منها في هذا الموسم.`,
      ], visual: 'tri', after: [
        `دون أي تحديد: 48 ملاحظة، ولا سبب للبدء بواحدة قبل أخرى. ومع السؤالين الأولين، 15 ملاحظة تُعالَج الآن، و22 تُعالَج عند العمل في الجزء المعنيّ، و11 تُترك. والأولى هي رقم 31: مفتاح خدمة الدفع مكتوب داخل الشيفرة.`,
        `حدّد الأسئلة الخمسة كلها: تنتقل 37 ملاحظة إلى المقدمة. **حين يصبح كل شيء عاجلاً، يضيع الترتيب مرة ثانية.** اختر سؤالين أو ثلاثة، لا خمسة.`,
        `**إحدى عشرة ملاحظة لا يُجاب عنها بنعم في أي سؤال.** اسم، أو أسلوب، أو تعليق. قد تكون صحيحة دون أن يكون لها أثر على زبائنك. والتقرير الجيد يكتبها على حدة، ويقول ذلك.`,
      ] },
      { heading: 'ماذا يحتوي التقرير الجيد', body: [
        `قارئان، إذن قسمان. الإدارة تقرأ صفحة واحدة. والتقني يقرأ البطاقات.`,
      ], list: [
        `**صفحة واحدة للإدارة.** الجواب في ثلاث جمل، وجدول الأجزاء مع الإبقاء أو الإصلاح أو إعادة الكتابة، وأول ثلاثة إجراءات.`,
        `**بطاقة لكل ملاحظة.** ماذا، وأين، والدليل، والأثر على النشاط، وما العمل، وما الذي يحدث إن لم يُفعل شيء.`,
        `**ما هو في حالة جيدة.** الأجزاء التي تُبقى، ولماذا.`,
        `**ما لم يُنظر فيه.** الصلاحيات الناقصة، والأجزاء المتروكة جانباً، والتاريخ والنسخة التي قُرئت.`,
        `**الأسئلة التي بقيت بلا جواب.** تلك التي لا يغلقها إلا فريقك أو من كتب الشيفرة.`,
      ], after: [
        `**الاختبار بسيط: أعطِ بطاقة لتقني لم يشارك في التدقيق.** إذا وجد المشكلة دون أن يتصل بأحد، فهي ملاحظة مثبتة. وإلا فما زالت رأياً.`,
        `اتفقوا على هذا المحتوى كتابةً قبل البدء، وعلى نقطة أخرى أيضاً: يُسلَّم إليك التقرير كاملاً، ويمكنك أن تعرضه على فريق آخر.`,
      ] },
      { heading: 'بطاقة ملاحظة مملوءة، جاهزة للنسخ', body: [
        `هذه الملاحظة رقم 10 من مثالنا، وقد أصبحت بطاقة. المتجر والملفات والتواريخ من وحي المثال. انسخ الأسطر الثمانية، واستبدل ما بعدها.`,
      ], preOrdered: [
        `**العنوان.** رسوم التوصيل مكتوبة في خمسة مواضع.`,
        `**أين.** جزء «رسوم التوصيل»: السلة، والطلب، والفاتورة، وتطبيق الهاتف، وعرض السعر. ملف ورقم سطر لكل واحد، في النسخة التي قُرئت في الثالث من ديسمبر.`,
        `**الدليل.** طلب تجريبي يوم جمعة، بزبون مُختلَق: السلة تعرض المبلغ الجديد، والفاتورة تعرض القديم. أُعيد مرتين بالنتيجة نفسها. ومرفق به صورتان للشاشة.`,
        `**الأثر.** يرى الزبون مجموعاً، ثم يصله مجموع آخر. ويصحّح موظفو البيع باليد.`,
        `**القرار المقترح.** إصلاح: قاعدة واحدة تقرؤها الشاشات الخمس.`,
        `**قبل البدء.** كتابة قاعدة يوم الجمعة في جملة، مع ثلاث حالات ونتائجها، ثم تحويلها إلى اختبارات.`,
        `**إن لم يُفعل شيء.** كل تغيير في التعرفة يتطلب خمسة تعديلات، والموضع المنسيّ يظهر عند الزبون.`,
        `**ما بقي للسؤال.** هل تحتفظ عروض السعر المرسَلة بالمبلغ القديم؟ الجواب منتظر من الإدارة.`,
      ], after: [
        `**لا يتحدث أي سطر عمّن كتب الشيفرة.** والسطر الأخير سؤال: فالتدقيق الذي لا يسأل فريقك شيئاً لم يتعرّف على عملك بعد.`,
      ] },
      { heading: 'ثلاثة تقارير ترفضها', body: [
        `رفض تقرير يعني أن تطلب، بلطف، الجزء الناقص منه.`,
      ], list: [
        `**القائمة الخارجة من أداة، دون شرح.** مئات الأسطر، ورموز، وألوان. اسأل: «أيها يمسّ زبائني، وكيف تحققتم؟»`,
        `**الحكم على من كتب الشيفرة.** «هاوٍ»، «فوضى». اطلب الجملة نفسها دون ذكر الشخص: ماذا نرى، وأين، وما الأثر؟`,
        `**«يجب إعادة كل شيء»، دون جدول.** قد يكون ذلك صحيحاً. اطلب الأجزاء واحداً واحداً، والقواعد التي تحملها، وما الذي سيُبقى.`,
      ], after: [
        `**وهناك تقرير رابع يستحق سؤالاً: الذي يقول إن كل شيء على ما يرام.** اسأل ما الذي فُتح، وما الذي شُغّل، وما الذي لم يُنظر فيه.`,
      ] },
      { heading: 'ما تراه الأدوات الآلية، وما تجهله', body: [
        `الأداة تقرأ بسرعة ولا تتعب. وهي تقارن شيفرتك بقوائم وقواعد عامة. هذا مفيد، لكنه ليس تدقيقاً.`,
      ], list: [
        `**الثغرات المعروفة في المكتبات البرمجية.** في مشروع JavaScript، يرسل الأمر [npm audit](${L.npm}) وصفاً للمكتبات المستعملة ويطلب تقريراً عن الثغرات المعروفة.`,
        `**المفاتيح في تاريخ الشيفرة.** تصف GitHub خاصية [للبحث عن الأسرار](${L.ghsecret}) تمرّ على تاريخ Git كاملاً، في جميع فروع المستودع. وتوفّرها يتوقف على الاشتراك وعلى المستودع.`,
        `**التكرار، والملفات الطويلة جداً، والشيفرة التي لا تُستدعى أبداً.** مواضع جيدة لبدء القراءة.`,
        `**ما تجهله: قواعدك.** لا توجد أداة تعرف أن يوم الخميس مختلف، ولا أن هذا الزبون يحتفظ بتعرفته القديمة.`,
        `**وما تجهله أيضاً: الأثر.** قد يخص تنبيهٌ وظيفةً لا يستعملها تطبيقك. وقد يمسّ تنبيه آخر، أقل ظهوراً، كل طلب.`,
      ], after: [
        `**السؤال الذي تطرحه:** «ماذا وجدتم ولم تُشر إليه الأداة؟» هناك يبدأ عمل الإنسان.`,
      ] },
      { heading: 'هل يستطيع مساعد ذكاء اصطناعي تدقيق الشيفرة؟', body: [
        `يستطيع أن يساعد من يقوم بالتدقيق. اطلب منه أمرين: أن يشرح مقطعاً بكلمات بسيطة، وأن يبحث. «أين يُحسب هذا المبلغ؟» «أي الشاشات تستعمل هذه القاعدة؟» ومع شيفرة لا يعرفها أحد، هذه نقطة بداية.`,
      ], list: [
        `**تحقّق أولاً من أن لك الحق في لصق هذه الشيفرة فيه.** العقد مع من كتبها، وشروط الخدمة، وسياسة شركتك. وعند الشك، اسأل محامياً.`,
        `**لا مفتاح ولا بيانات زبائن في السؤال.** ولو لكسب الوقت.`,
        `**يجب إعادة إنتاج كل ملاحظة.** قد يكون الجواب حسن الصياغة وخاطئاً. وما دام لم يرَ أحد المشكلة وهي تحدث، فهي مجرد خيط للبحث.`,
        `**اطلب الموضع دائماً.** ملف، وسطر، وطريقة للإعادة. فالجواب الذي لا موضع له لا يمكن التحقق منه.`,
        `**قِسه على شيفرتك.** خذ خمس قواعد تعرفها، واسأله أين توجد، واحسب الأجوبة الصحيحة.`,
      ], after: [
        `**والذكاء الاصطناعي الخاص إمكانية أخرى،** حين لا يجوز أن تخرج الشيفرة: يعمل على خوادمك، أو في أوروبا. وهذا أحد مواضيع [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'شيفرة كُتبت بمساعدة الذكاء الاصطناعي', body: [
        `تبقى الأدلة الثمانية نفسها. هل يُعاد بناء التطبيق؟ هل تعمل الاختبارات؟ أين المفاتيح؟ فالطريقة التي كُتبت بها الشيفرة لا تغيّر الأسئلة، ولا تعطي الجواب.`,
        `**ونضيف سؤالاً واحداً: من يستطيع شرح هذا الجزء؟** خذ الأجزاء الثلاثة المهمة، مثل الدخول والدفع والصلاحيات. واطلب من المسؤول أن يروي ما يحدث، بالترتيب، دون أن يقرأ من الشاشة.`,
      ], after: [
        `إذا رواه، فلديك شيفرة يعرفها أحد. وإذا لم يستطع أحد ذلك، فالجزء ليس سيئاً بالضرورة: ليس له مسؤول. ويجب أن يقرأه شخص ويختبره ويتحمل مسؤوليته قبل فتح التطبيق للجمهور.`,
        `ابحث أيضاً عن الأشياء المكتوبة مرتين، والشاشات التي لم يعد شيء يفتحها، والمكتبات التي أُضيفت من أجل سطر واحد. والبقية، خطوة بخطوة، في صفحة [إنشاء تطبيق بالذكاء الاصطناعي](${L.creeria}).`,
      ] },
      { heading: 'مفتاح وُجد في الشيفرة: غيّره أولاً، ونظّف بعد ذلك', body: [
        `المفتاح كلمة مرور بين برنامجين. وإذا كان مكتوباً في الشيفرة، فكل من حصل على نسخة منها حصل على المفتاح أيضاً، حتى من نسخة قديمة.`,
      ], preOrdered: [
        `**تغيير المفتاح فوراً.** عند اكتشاف سر، تنصح GitHub باستبدال بيانات الدخول المعنيّة على الفور ([صفحتها](${L.ghsecret})).`,
        `**التحقق من أن القديم لم يعد يعمل.** محاولة، وصورة للشاشة، وتاريخ.`,
        `**حفظ الجديد خارج الشيفرة،** في مكان مخصص للأسرار، مع قائمة من يصل إليه.`,
        `**النظر في الاستعمال الأخير** للمفتاح القديم، في لوحة الخدمة.`,
        `**التنظيف بعد ذلك، إن كان مفيداً.** وتوضّح الصفحة نفسها أن حذف سر من التاريخ يأخذ وقتاً، وأنه في كثير من الأحيان غير ضروري إذا سبق إبطاله.`,
      ], after: [
        `**يُكتب في التقرير الموضع واسم الخدمة، ولا يُكتب المفتاح أبداً.** فقد ينتقل التقرير من يد إلى يد، ويجب ألا يصبح التسريب القادم.`,
        `قد يوقف تغيير المفتاح خدمة ما زالت تستعمله. أعدّ القائمة قبل ذلك، واختر ساعة هادئة.`,
      ] },
      { heading: 'قائمة المكونات', body: [
        `يحتوي تطبيقك على شيفرة لم يكتبها فريقك: مكتبات برمجية للتواريخ والصور والدفع. ولكل واحدة صاحبها وإصدارها وحياتها الخاصة.`,
        `تصف الوكالة الأمريكية CISA قائمة مكونات البرنامج، أو SBOM، بأنها «قائمة المكونات التي تتألف منها البرامج» (ترجمتنا، [صفحتها](${L.sbom})). **اطلب هذه القائمة. تكفيها أربع خانات:** الاسم، والإصدار، وفائدتها، وهل ما زالت مُصانة.`,
      ], after: [
        `انظر إلى الأرقام. وفق اصطلاح [SemVer](${L.semver})، يتغيّر الرقم الأول حين لا يعود الإصدار متوافقاً مع الذي قبله. فالتأخر في هذا الرقم يُنبئ بعمل، لا بمجرد تحديث بسيط. ولا تتبع كل المكتبات هذا الاصطلاح.`,
        `**ثلاثة أسئلة لكل سطر:** ما فائدتها، وماذا يحدث إن اختفت، ومن يقرأ التنبيهات المتعلقة بها؟ أما التراخيص، فاطلب قائمتها وسلّمها إلى محامٍ.`,
      ] },
      { heading: 'لا أحد يلمسها، ومع ذلك تتغيّر', body: [
        `«لم نعد نلمسه، إذن لن يتحرك.» الشيفرة لا تتحرك، هذا صحيح. لكن كل ما حولها يتقدم: المكتبات، والهواتف، وقواعد المتاجر.`,
        `هذه ثلاثون مكتبة مُختلَقة، وأشهر تمرّ دون أي تحديث. **هذا مثال، لا توقّع.** حرّك العقرب.`,
      ], visual: 'temps', after: [
        `في اليوم الأول، المكتبات الثلاثون كلها محدَّثة. بعد تسعة أشهر: 17 محدَّثة، وثمانٍ متأخرة عن إصدار رئيسي، وأربع صدر بشأنها تنبيه أمني، وواحدة لم تعد مُصانة. وبعد 24 شهراً: أربع محدَّثة، وعشر متأخرة، وعشر صدر بشأنها تنبيه، وست لم تعد مُصانة.`,
        `**فعبارة «عدم لمس أي شيء» لا توقف الزمن.** هي قرار ممكن، لجزء معيّن، مع تاريخ للنظر فيه من جديد. وليست غياباً للقرار.`,
        `أما ما يجب التخطيط له كل شهر، ففي صفحة [صيانة التطبيق ودعمه](${L.maint}).`,
      ] },
      { heading: 'تدقيق تطبيق هاتف: ما تطلبه المتاجر في 2026', body: [
        `في تطبيق الهاتف، يأتي سؤال قبل غيره: هل يمكن نشر تحديث غداً؟ المتجران يحددان إصدارات دنيا ويرفعانها مع الوقت. هذا ما كانت تقوله صفحاتهما في 28 ديسمبر 2026. **أعد قراءتها قبل أن تقرّر: فهذه التواريخ تتغيّر.**`,
      ], list: [
        `**Google Play.** منذ 31 أغسطس 2026، يجب أن تستهدف التطبيقات الجديدة والتحديثات Android 16 (مستوى API 36) أو أعلى، مع استثناءات للساعات والسيارات وأجهزة التلفاز وAndroid XR. والتطبيق الموجود في المتجر يجب أن يستهدف Android 15 (المستوى 35) أو أعلى ليبقى متاحاً للمستخدمين الجدد الذين يعمل هاتفهم بإصدار من Android أحدث مما يستهدفه التطبيق ([الصفحة](${L.play})).`,
        `**App Store.** منذ 28 أبريل 2026، يجب أن يُبنى التطبيق المرسَل إلى App Store Connect بواسطة Xcode 26 أو أحدث، وبحزمة SDK لنظام iOS 26 أو أحدث على iPhone ([الصفحة](${L.apple})).`,
        `**ما الذي يغيّره هذا لك.** التطبيق الذي لم يُعَد بناؤه منذ سنة قد يحتاج إلى عمل قبل تحديثه القادم، ولو لتصحيح كلمة.`,
      ], after: [
        `**الدليل الذي تطلبه:** نسخة تجريبية تُبنى اليوم وتُرسل إلى قناة الاختبار في كل متجر. لا فيديو السنة الماضية.`,
        `أضف أربع نقاط خاصة بالهاتف: حساب كل متجر وصاحبه، والمفتاح الذي يوقّع التطبيق، والأذونات المطلوبة من الهاتف، وما يحدث دون شبكة. والبقية في صفحتي [تحديث تطبيق دون إفساده](${L.maj}) و[نشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'ماذا تعطي للمدقّق، وبماذا تحتفظ', body: [
        `يحتاج المدقّق إلى القراءة والتجربة. ولا يحتاج إلى زبائنك.`,
      ], list: [
        `**أعطِه نسخة من الشيفرة مع تاريخها،** للقراءة فقط.`,
        `**أعطِه بيئة تجريبية،** ببيانات مُختلَقة أو محجوبة. مئة طلب مُختلَق تكفي للبدء.`,
        `**أعطِه الوثائق الموجودة،** ولو كانت ناقصة: دفتر الشروط، والرسائل التي تقررت فيها قاعدة، وقائمة الحوادث.`,
        `**أعطِه ساعة مع موظفي البيع.** فمن يصحّح باليد يعرف الجزء الهش.`,
        `**لا تعطِه أي كلمة مرور للنظام الحقيقي.** وإذا وجب القيام بقياس على الخادم الفعلي، يقوم به شخص من عندك ويُري النتيجة.`,
        `**لا تعطِه أي حساب مشترك.** حساب لكل شخص، باسمه، مع تاريخ انتهاء.`,
      ], after: [
        `**في اليوم الأخير، اسحب الصلاحيات وسجّل ذلك.** واسأل أيضاً عن مصير النسخ. ولأي التزام بالسرية، اطلب من محامٍ قراءة النص.`,
      ] },
      { heading: 'من يستطيع القيام بالتدقيق؟', body: [
        `شرط واحد لا استثناء فيه: **ألا يكون من كتب الشيفرة.** فهو يرى ما أراد أن يكتبه. وفيما عدا ذلك، ثلاث إمكانيات، ولكل منها حدودها.`,
      ], list: [
        `**شخص مستقل،** لن يقوم بالعمل اللاحق. لا يربح شيئاً من عبارة «إعادة كتابة». تحقّق من أنه يعرف التقنية التي بُني بها تطبيقك.`,
        `**الفريق الذي سيتسلّم المشروع.** هذا ممكن ومفيد: فهو يتعلّم أثناء القراءة. لكن اطلب الأدلة، واحتفظ بالتقرير.`,
        `**شخص من شركتك،** إن كان لديك تقني. فهو يعرف القواعد. ونظرة من الخارج على ثلاثة أجزاء قد تكفي لتكملة نظرته.`,
      ], after: [
        `**لنقلها ببساطة: الشركة التي تأمل في إعادة بناء التطبيق لها مصلحة في عبارة «إعادة كتابة». وشركتنا منها.** ليس هذا سبباً لعدم الاستماع إليها. بل هو سبب لتطلب، لكل جزء يُراد إعادة كتابته، الدليل وما الذي يتطلبه الإبقاء عليه.`,
      ] },
      { heading: 'إخبار المطوّر الحالي باحترام', body: [
        `التدقيق المخفيّ قد يُكتشف، فيضرّ بعلاقة ما زلت تحتاج إليها. قل ذلك مبكراً، وقل لماذا. وهذه رسالة تنسخها وتكيّفها.`,
      ], list: [
        `«السلام عليكم. قبل إضافة الوظيفة الكبيرة القادمة، سيقرأ شخصٌ من الخارج شيفرة التطبيق.»`,
        `«هذه القراءة تخص الشيفرة، ولا تخصك أنت. ونعلم أن اختيارات عدة تمت في آجال قصيرة، ومع طلبات منا تغيّرت.»`,
        `«هل يمكنك أن تخصص لنا ساعة لتشرح الأجزاء الدقيقة والقواعد التي أخبرناك بها شفهياً؟»`,
        `«نرجو تحضير وصول إلى الشيفرة للقراءة فقط، وقائمة الحسابات. دون أي كلمة مرور في رسالة.»`,
        `«ستقرأ الملاحظات قبل الاجتماع، وسيُرفق جوابك بالتقرير.»`,
      ], after: [
        `**التزم بهذا الوعد الأخير.** قد يُغلق جوابٌ ممن كتب الشيفرة ملاحظةً في جملة واحدة: «يبدو هذا الحساب غريباً لأن الناقل يدوّر الأرقام هكذا». لقد أنقذت قاعدة.`,
        `وإذا لم يعد الشخص يجيب إطلاقاً، فابدأ بصفحة [استعادة مشروع متوقف](${L.bloque}).`,
      ] },
      { heading: 'الفحص التقني قبل الشراء: سبعة أسئلة', body: [
        `تشتري شركة أو منتجاً، وقيمته في برنامجه. تدرس الحسابات المالية والعقود. افعل الشيء نفسه مع الشيفرة: فالعرض التوضيحي لا يكفي. **اطرح سبعة أسئلة، واطلب أن ترى.**`,
      ], preOrdered: [
        `**من كتب هذه الشيفرة، وما الذي يثبت لمن هي؟** اجمع الوثائق، واحملها إلى محامٍ.`,
        `**من يستطيع إعادة بنائها اليوم؟** اطلب أن ترى ذلك على حاسوب فارغ.`,
        `**كم شخصاً يعرفها، وهل سيبقون؟** تاريخ الشيفرة يُظهر من عمل وأين. والحديث وحده يخبرك بمن سيبقى.`,
        `**ما المكتبات البرمجية التي تحتويها، وبأي تراخيص؟** القائمة من التقني، وقراءتها من محامٍ.`,
        `**ما الحسابات التي تُبقي المنتج حياً، وبأي اسم؟** المتاجر، واسم النطاق، والاستضافة، والدفع، والرسائل.`,
        `**ما الذي وُعد به الزبائن ولم يوجد بعد؟** اطلب القائمة، ثم جرّب ثلاث وظائف تختارها عشوائياً.`,
        `**ما الذي يجب القيام به في الأشهر الستة الأولى،** حتى دون إضافة أي وظيفة؟`,
      ], after: [
        `**اطلب وقتاً للتحقق قبل التوقيع، لا بعده.** شكل الاتفاق والضمانات والملكية أسئلة لمحامٍ. وهذه الصفحة لا تعطي إلا الأسئلة التي تُطرح على البرنامج.`,
      ] },
      { heading: 'قراءة التقرير في ساعة، دون أن تكون تقنياً', body: [
        `الوثيقة بين يديك. خذ قلماً، واقرأ بهذا الترتيب.`,
      ], preOrdered: [
        `**صفحة الإدارة.** هل تستطيع أن تعيدها بكلماتك؟ إن لم تستطع، فاطلب إعادة صياغتها.`,
        `**ما لم يُنظر فيه.** هل يوجد فيه جزء يهمك؟`,
        `**جدول الأجزاء.** ضع دائرة حول الأجزاء التي يضيع فيها وقت زبائنك. هل يتحدث عنها التقرير؟`,
        `**ثلاث بطاقات تختارها عشوائياً.** هل فيها موضع ودليل وأثر؟`,
        `**دليل واحد أمامك.** اطلب أن ترى ملاحظة واحدة وهي تحدث.`,
        `**كلمات «كل» و«أبداً» و«مستحيل».** اسأل عن كل واحدة: «كيف عرفتم ذلك؟»`,
      ], after: [
        `**اكتب أسئلتك في الهامش، وأرسلها قبل الاجتماع.** فالاجتماع الذي يبدأ بأسئلتك ينتهي بقرارات.`,
      ] },
      { heading: 'بعد التقرير: الاجتماع، ثم ثلاثة إجراءات', body: [
        `التقرير الذي يبقى في الدرج لا يُصلح شيئاً. حدّد موعد الاجتماع حتى قبل وصول الوثيقة.`,
      ], preOrdered: [
        `**اجمع ثلاثة أشخاص:** من يقرّر، ومن يستعمل التطبيق كل يوم، ومن سيغيّره.`,
        `**املأ الجدول.** سطر لكل جزء: إبقاء، أو إصلاح، أو إعادة كتابة، وتاريخ للحديث عنه من جديد.`,
        `**اختر ثلاثة إجراءات، لا عشرة.** أولاً ما يكشف البيانات. ثم ما يوقف الطلبات. ثم ما يمنع النشر.`,
        `**اكتب قواعد الجزء الأول،** مع حالاتها ونتائجها المنتظرة.`,
        `**حوّلها إلى اختبارات قبل تغيير أي شيء.** فهي تخبرك هل أُفسد شيء كان يعمل.`,
        `**عالج جزءاً، واعرضه، ثم انتقل إلى التالي.**`,
        `**خطّط لقراءة ثانية،** لاحقة وأقصر، للأجزاء التي تغيّرت فقط.`,
      ], after: [
        `**احتفظ بالجدول بعد انتهاء العمل.** بعد سنة، سيقول ما الذي تقرر، ومن قرّره، ولماذا أُبقي جزء غريب.`,
      ] },
      { heading: 'استبدال جزء دون إيقاف التطبيق', body: [
        `حين تجب إعادة كتابة جزء، يواصل القديم عمله بينما يتعلّم الجديد. هذا أقل إبهاراً من إطلاق كبير. وهو أيضاً ما يجعل الرجوع ممكناً.`,
      ], preOrdered: [
        `**اكتب ما يعرفه الجزء.** القواعد، والحالات الغريبة، والنتائج المنتظرة.`,
        `**اجعل له مدخلاً واحداً.** يجب أن يستدعيه باقي التطبيق من موضع واحد.`,
        `**اجعل الاثنين يحسبان في الوقت نفسه.** القديم يجيب الزبائن. والجديد يحسب جانباً دون أن يرسل شيئاً.`,
        `**قارن كل يوم.** الفرق قاعدة منسية، أو خطأ قديم. ويحسم الأمر شخص يعرف المهنة.`,
        `**انقل مجموعة صغيرة،** ثم الباقي، مع إمكانية الرجوع.`,
        `**احذف الجزء القديم ونسخته من القواعد.** فالجزء المستبدَل الذي يُحتفظ به «للاحتياط» يصبح الملاحظة القادمة.`,
      ], after: [
        `وللبيانات عناية خاصة: التنظيف والتكرار والتجربة المسبقة في صفحة [نقل البيانات](${L.donnees}).`,
      ] },
      { heading: 'متى تعيد كتابة جزء دون ندم', body: [
        `إعادة الكتابة ليست فشلاً. هذه علامات تشير إليها. وعلامة واحدة لا تكفي: ابحث عن علامتين أو ثلاث في الجزء نفسه.`,
      ], list: [
        `**لا أحد يستطيع إعادة بنائه،** ولا أحد يعرف السبب.`,
        `**يقوم على أداة لم تعد مُصانة،** ولا توجد طريقة لاستبدالها قطعة قطعة.`,
        `**تغيّرت طبيعة القاعدة.** كان يحسب سعراً لكل مدينة، ونشاطك اليوم يبيع اشتراكات.`,
        `**كل إصلاح يستدعي إصلاحاً آخر،** وقائمة الحوادث تُظهر ذلك شهراً بعد شهر.`,
        `**قواعده مكتوبة ومتحقَّق منها.** ودون هذا الشرط، انتظر: فستعيد كتابة ما فهمته، لا ما يفعله الجزء.`,
      ] },
      { heading: 'متى تُبقي جزءاً غير جميل لكنه يعمل', body: [
        `قد تكون الشيفرة صعبة القراءة ومفيدة كل يوم. اتركها كما هي في هذه الحالات.`,
      ], list: [
        `**لا حوادث، ولا تغيير مخطط له.** في مثالنا، التقارير والإدارة هكذا: لا اختبار، ولا حادثة خلال ستة أشهر.`,
        `**لا يمسّ بيانات الزبائن ولا الطلبات.**`,
        `**سيُستبدل في كل الأحوال،** في تاريخ تقرّر.`,
        `**الملاحظة الوحيدة تخص الأسلوب.** عبارة «كنت سأكتبه بطريقة أخرى» ليست ملاحظة.`,
      ], after: [
        `**الإبقاء لا يعني النسيان.** سجّل ذلك في الجدول، مع السبب وتاريخ. وإذا وجب العمل فيه يوماً، فابدأ بكتابة قواعده.`,
      ] },
      { heading: 'ثلاث عشرة كلمة للتقني', body: [
        `جملة لكل كلمة، لتحضير الاجتماع.`,
      ], list: [
        `**Repository، أو المستودع.** المكان الذي توجد فيه الشيفرة مع كل تاريخها.`,
        `**Commit.** تعديل مسجَّل، له صاحب وتاريخ ورسالة.`,
        `**Dependency، أو الاعتمادية.** شيفرة كتبها آخرون ويحتاج إليها تطبيقك.`,
        `**Lock file.** الملف الذي يسجّل الإصدار الدقيق لكل اعتمادية، ليُعاد بناء التطبيق نفسه.`,
        `**Coverage، أو التغطية.** نسبة الشيفرة التي تُنفَّذ أثناء الاختبارات: وهي لا تقول هل تتحقق الاختبارات من الأمور الصحيحة.`,
        `**Static analysis، أو التحليل الساكن.** قراءة أداةٍ للشيفرة دون تشغيلها.`,
        `**Refactoring.** إعادة تنظيم الشيفرة دون تغيير ما تفعله.`,
        `**Regression، أو التراجع.** شيء كان يعمل، ولم يعد يعمل بعد تغيير.`,
        `**Coupling، أو الترابط.** الصلة بين جزأين: تغيير أحدهما يوجب النظر في الآخر.`,
        `**SBOM، أو قائمة مكونات البرنامج.** قائمة ما يتألف منه البرنامج، مع الإصدارات.`,
        `**End of life، أو نهاية الدعم.** التاريخ الذي لا يتلقى الإصدار بعده أي تصحيح.`,
        `**Strangler pattern.** استبدال تطبيق قديم جزءاً بعد جزء وهو يعمل.`,
        `**Secret rotation.** استبدال مفتاح بآخر جديد، ثم إيقاف القديم.`,
      ] },
      { heading: 'ورقة من صفحة واحدة تُحضَّر قبل الطلب', body: [
        `تسعة أسطر. دون أي معرفة تقنية. أرسل الورقة نفسها إلى كل من تستشيره: فتستطيع مقارنة الأجوبة.`,
      ], preOrdered: [
        `**ما الذي يفعله التطبيق،** في جملتين، ولمن.`,
        `**القرار الذي يجب اتخاذه.** «قبول التسليم»، «تغيير الفريق»، «إضافة الدفع».`,
        `**الأمور الثلاثة التي تتعثر،** مع مثال مؤرَّخ لكل منها.`,
        `**آخر تعديل،** وما الذي تطلّبه.`,
        `**ما هو بين يديك:** الشيفرة، والحسابات، والوثائق، والنسخ الاحتياطية. واكتب «لا أعرف» حين تكون تلك هي الحال.`,
        `**الأدلة الثمانية،** مع «رأيته» أو «لم أره» أو «رُفض» أمام كل واحد.`,
        `**القواعد الخمس التي ينساها الجميع.** اسأل عنها موظفي البيع.`,
        `**ما سيتغيّر خلال السنة:** مدينة، أو منتج، أو قاعدة في مهنتك.`,
        `**من سيقرأ التقرير،** ومن سيقرّر.`,
      ], after: [
        `**السطر الثاني هو الأهم.** فالقراءة التي لا ينتظرها قرار تنتهي في درج. وإذا وجب بعد ذلك إكمال التطبيق، فالورقة بداية [دفتر الشروط](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لتدقيق تطبيق وتسلُّمه في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. قوائمنا تنقل ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **ولم تتحقق هذه القوائم ممن يقوم بتدقيق الشيفرة، ولا كيف يقوم به.** إليك أين تنظر، ثم ماذا تسأل.`,
      ], list: [
        `**برنامج تسيير يُراد تسلُّمه:** [تطوير البرامج حسب الطلب](${L.sm}).`,
        `**تطبيق هاتف:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}) و[شركات تطوير التطبيقات](${L.apps}).`,
        `**سؤال أمني قبل كل شيء:** [شركات الأمن السيبراني](${L.cybers}).`,
        `**نظرة أوسع:** [شركات الإعلام الآلي](${L.infos}).`,
        `**شخص مستقل، لنظرة من الخارج:** [منصات العمل المستقل](${L.freelance}).`,
      ], after: [
        `ثم سبعة أسئلة للجميع، وشركتنا منهم. **واستمع قبل كل شيء إلى دقة الجواب.**`,
      ], ordered: [
        `**«من سيقرأ الشيفرة، وهل يعرف هذه التقنية؟»**`,
        `**«أروني بطاقة ملاحظة ببيانات مُختلَقة.»**`,
        `**«ما الذي لن تنظروا فيه؟»** الجواب القصير الواضح علامة جيدة.`,
        `**«ما الذي تحتاجون إليه، وما الذي لا تحتاجون إليه؟»** ينبغي أن تكون بيانات زبائنك في القائمة الثانية.`,
        `**«إذا نصحتم بإعادة الكتابة، فمن سيقوم بهذا العمل؟»**`,
        `**«في أي حالة تنصحون بالإبقاء؟»**`,
        `**«هل يمكنني أن أعرض التقرير على فريق آخر؟»** اطلب أن يُكتب الجواب.`,
      ] },
      { heading: 'Symloop وتطبيقك القائم', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها الخاصة على خوادم العميل أو في أوروبا.`,
        `**لديك تطبيق قائم وقرار تتخذه؟ راسلنا بالورقة ذات الصفحة الواحدة.** أربع نقاط تعرفها قبل ذلك.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** اطلب أن تُذكر فيه قائمة الأجزاء، والقواعد التي تُكتب، والتسليم النهائي، مثل كل نقطة تهمك.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**عرض توضيحي كل أسبوعين.** اطلب أن ترى وجه الساعة، ثم ظهرها.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `لا ترسل في الرسالة الأولى شيفرة ولا مفتاحاً ولا بيانات زبائن: الورقة تكفي. واطرح علينا الأسئلة السبعة، وخصوصاً الخامس. انظر [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تدقيق الشيفرة', faq: [
        { q: 'ما هو تدقيق الشيفرة المصدرية؟', a: `هو قراءة تطبيق من طرف شخص لم يكتبه. يقول ما الذي تُبقيه، وما الذي تُصلحه، وما الذي تُعيد كتابته، جزءاً بعد جزء، مع دليل على كل ملاحظة: الموضع، وطريقة إعادة رؤيتها، وأثرها على نشاطك. والغاية من النتيجة اتخاذ قرار، لا إعطاء علامة.` },
        { q: 'ما الفرق بينه وبين التدقيق الأمني؟', a: `يسأل تدقيق الشيفرة هل يمكن فهم التطبيق وتغييره وتسلُّمه وتحديثه. أما التدقيق الأمني فيبحث عمّا قد يفعله شخص سيئ النية، وقد يتضمن اختبار اختراق. ويلتقيان عند المفاتيح والصلاحيات. وللثاني [صفحته الخاصة](${L.cyber}).` },
        { q: 'هل يمكنني طلب التدقيق دون معرفة البرمجة؟', a: `نعم. حضّر الورقة ذات الصفحة الواحدة، واطلب الأدلة الثمانية، وأصرّ على صفحة مكتوبة للإدارة. ثم اطلب إعادة إنتاج ملاحظة أمامك. وإذا تعذّر شرح ملاحظة لك بكلمات بسيطة، فهي ليست جاهزة بعد.` },
        { q: 'هل يحتاج المدقّق إلى بيانات زبائني؟', a: `ليس لقراءة الشيفرة. نسخة من الشيفرة، وبيئة تجريبية، وبيانات مُختلَقة أو محجوبة تكفي للبدء. وإذا وجب القيام بقياس على الخادم الفعلي، يقوم به شخص من فريقك. ولا تُرسل أي كلمة مرور للنظام الحقيقي في رسالة.` },
        { q: 'هل سيستاء المطوّر الذي أعمل معه؟', a: `ربما، إذا أُخفي عنه الأمر. قل ذلك مبكراً، وقل لماذا، ووضّح أن القراءة تخص الشيفرة. واطلب منه ساعة لشرح الأجزاء الدقيقة، وأرفق جوابه بالتقرير. وفي الأعلى نموذج رسالة جاهز للنسخ.` },
        { q: 'هل يجب إعادة كتابة كل شيء؟', a: `يُقرَّر ذلك جزءاً بعد جزء، بجدول: الاختبارات، والقواعد، والحوادث، والاعتماد المتبادل. في مثالنا المركّب من عشرة أجزاء، تتطلب إعادة كتابة كل شيء كتابة 34 قاعدة قبل البدء، وتجمّد الأجزاء العشرة معاً. أما إصلاح خمسة أجزاء فيتطلب كتابة خمس قواعد. وسيعطي جدولك أعداداً أخرى.` },
        { q: 'ما هو الدَّين التقني؟', a: `هو العمل الإضافي الذي يتطلبه كل تغيير، لأن حلاً سريعاً اتُّخذ ذات يوم ولم يُصحَّح بعد ذلك. ومن أمثلته قاعدة منسوخة في خمس شاشات: يجب تغييرها خمس مرات ومراجعتها خمس مرات. ابدأ بالسداد حيث ستعمل قريباً.` },
        { q: 'هل تكفي الأدوات الآلية؟', a: `لا. فهي تجد ثغرات معروفة في المكتبات البرمجية، ومفاتيح في تاريخ الشيفرة، وتكرارات. لكنها لا تعرف قواعدك، ولا تعرف أي تنبيه يمسّ زبائنك. اسأل عمّا وجده الشخص زيادة على الأداة.` },
        { q: 'هل يستطيع الذكاء الاصطناعي تدقيق شيفرتي؟', a: `يمكنه أن يساعد في شرح مقطع وفي البحث عن موضع قاعدة. ثم يجب أن يعيد إنسانٌ إنتاج كل ملاحظة. وتحقّق أولاً من أن لك الحق في لصق هذه الشيفرة في الأداة، ولا تضع فيها مفتاحاً ولا بيانات زبائن.` },
        { q: 'كيف يُدقَّق تطبيق هاتف؟', a: `أضف إلى الأدلة الثمانية نسخة تجريبية تُبنى اليوم وتُرسل إلى قناة الاختبار في كل متجر. وتحقّق من الإصدارات التي تطلبها Google Play وApple، ومن صاحب كل حساب، ومفتاح التوقيع، والأذونات، والسلوك دون شبكة.` },
        { q: 'ماذا يجب أن يحتوي التقرير؟', a: `صفحة للإدارة، وجدول للأجزاء، وبطاقة لكل ملاحظة: ماذا، وأين، والدليل، والأثر، وما العمل، وما الذي يحدث إن لم يُفعل شيء. أضف إليها ما هو في حالة جيدة، وما لم يُنظر فيه، والنسخة التي قُرئت، والأسئلة التي ما زالت مفتوحة.` },
        { q: 'من يستطيع القيام بتدقيق الشيفرة في الجزائر؟', a: `شخص مستقل، أو الفريق الذي سيتسلّم المشروع، أو شركة برمجيات، على ألا يكون من كتب الشيفرة. تحيل هذه الصفحة إلى قوائم بمصادرها دون ترتيب أحد، ولم تتحقق تلك القوائم ممن يقوم بالتدقيق. اطرح الأسئلة السبعة على كل واحدة، ومنها Symloop.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'العرض التوضيحي يُريك وجه الساعة. أما التدقيق فيفتح آليتها.' },
      { after: 13, text: 'الملاحظة التي لا دليل عليها مجرد رأي.' },
      { after: 22, text: 'الشيفرة لا تتحرك. لكن كل ما حولها يتقدم.' },
    ],
    cta: { eyebrow: 'الورقة ذات الصفحة الواحدة', title: 'ما القرار الذي عليك اتخاذه؟', body: 'صِف تطبيقك في تسعة أسطر، دون شيفرة ودون مفاتيح. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض توضيحي كل أسبوعين، وشيفرة وحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.bloque, kind: 'استعادة', name: 'حين يختفي المطوّر مع المشروع' },
      { href: L.livrer, kind: 'تسليم', name: 'الاختبارات والنشر والرجوع إلى الخلف' },
      { href: L.cyber, kind: 'أمن', name: 'تدقيق أمني أم اختبار اختراق' },
      { href: L.metier, kind: 'قواعد', name: 'برنامج المهنة واستثناءاته' },
      { href: L.creeria, kind: 'نموذج أولي', name: 'من نموذج بالذكاء الاصطناعي إلى تطبيق في الخدمة' },
      { href: L.choisir, kind: 'اختيار', name: 'اختيار شركة لتطوير تطبيقات الهاتف' },
    ] },
  },
};

const KEYWORDS = "audit de code, audit de code source, audit application mobile, audit logiciel, dette technique, qualité du code, reprise d'une application existante, due diligence technique, source code audit, code audit, code review service, technical debt, technical due diligence for software, mobile app audit, تدقيق الشيفرة المصدرية, تدقيق الشيفرة, الدين التقني, مراجعة شيفرة تطبيق";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
