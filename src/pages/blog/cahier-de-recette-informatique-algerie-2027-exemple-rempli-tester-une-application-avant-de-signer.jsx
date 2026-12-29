import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer.mjs';

const SLUG = 'cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer';
const FIGURES = ['familles', 'mots', 'appareils', 'reponses', 'rejeu'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  agences: '/top-agences-creation-site-web-algerie/',
  infos: '/entreprises-informatiques-algerie/',
  livrer: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  cahiersite: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  plante: '/blog/application-qui-plante-algerie-2027-pourquoi-elle-se-ferme-chez-vos-clients-rapports-de-plantage-taux-sans-plantage-telephones-modestes/',
  audit: '/blog/audit-de-code-source-application-algerie-2027-garder-reparer-ou-reecrire-preuves-a-demander/',
  idee: '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  metier: '/blog/developpement-logiciel-metier-algerie-2027-regles-exceptions-application-metier-sur-mesure/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  donnees: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  govtest: 'https://www.gov.uk/service-manual/technology/quality-assurance-testing-your-service-regularly',
  gherkin: 'https://cucumber.io/docs/gherkin/reference/',
  quality: 'https://developer.android.com/docs/quality-guidelines/core-app-quality',
  testflight: 'https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/',
  playtracks: 'https://support.google.com/googleplay/android-developer/answer/9845334?hl=en',
  play12: 'https://support.google.com/googleplay/android-developer/answer/14151465?hl=en',
  target: 'https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html',
  bug: 'https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html',
  scrum: 'https://scrumguides.org/scrum-guide.html',
};

const CONTENT = {
  fr: {
    kind: 'Direction, équipe, fondateurs · Tester avant d’accepter, exemple rempli, PV de recette · Algérie · 2027',
    title: 'Cahier de recette informatique en Algérie (2027) : un exemple rempli pour tester une application avant de dire oui',
    dek: 'On vous annonce que l’application est prête. On vous demande de « tester et confirmer ». Voici quoi jouer, comment l’écrire, sur quels téléphones, et quoi répondre le jour venu.',
    publishedAt: 'Décembre 2026', readTime: '38 min de lecture', author: 'Symloop', about: ['Cahier de recette informatique', 'Recette informatique', 'Recette logiciel', 'PV de recette', 'Plan de test', 'Cas de test', 'Tester une application mobile', 'Tester une application web'],
    intro: [
      `**Cahier de recette informatique : c’est la liste écrite des situations réelles que vous allez jouer vous-même dans le logiciel avant de l’accepter, avec, pour chacune, le résultat attendu.** Une ligne passe ou échoue ; ce qui échoue est noté avec une preuve, puis rejoué après la correction.`,
      `**Ici, « recette » veut dire accepter un logiciel.** Il n’est question ni de cuisine, ni d’argent encaissé. Et vous n’avez pas besoin de savoir coder : vous avez besoin de connaître votre travail.`,
      `Cette page est écrite pour trois personnes. La direction qui reçoit un logiciel et doit donner une réponse. La personne de l’équipe à qui l’on dit « teste et dis-nous ». Et la personne qui fonde un projet, seule devant son application terminée, qui ne sait pas par où commencer.`,
      `**Deux précisions, une seule fois.** L’entreprise de distribution et son application, les trente-six défauts, les dix personnes, les vingt-sept remarques, les soixante lignes, les quarante utilisateurs et tous les comptes sont des exemples construits, pas des mesures. Et les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'Jeudi, tout le monde a dit oui', body: [
        `La scène est construite pour l’exemple. Une entreprise de distribution reçoit sa nouvelle application de commandes. Un jeudi après-midi, tout le monde se réunit. On crée une commande. Elle apparaît. Le total est juste. Les têtes approuvent, et quelqu’un dit oui.`,
        `Dimanche matin, deux vendeurs vendent la même dernière boîte. Une commande est annulée alors qu’elle est déjà préparée. Un client rend trois articles sur dix. Un téléphone perd le réseau au milieu d’une livraison.`,
      ], after: [
        `Rien de cela n’avait été joué le jeudi. **Personne n’a mal travaillé : personne n’avait écrit la liste.**`,
        `Imaginez un pont neuf. Le traverser à pied prouve qu’il existe. Avant de l’ouvrir à tous, vous y faites passer des camions chargés, et vous mesurez de combien il fléchit. Le ruban vient après. **La démonstration du jeudi était une promenade. La recette, ce sont les camions.**`,
        `Sept idées tiennent la page. L’équipe qui construit connaît déjà le cas normal : apportez vos mauvais matins. Une ligne sans résultat attendu est une promenade. Vos meilleurs tests sont déjà dans vos tiroirs. Les personnes qui se serviront de l’outil doivent le tenir en main. Une remarque sans étapes ne peut pas être corrigée. Une correction peut dérégler autre chose. Et il existe quatre réponses honnêtes, pas une.`,
      ] },
      { heading: 'Ce que le cahier vous permet de faire', body: [
        `Un cahier de recette tient dans un tableur ou sur du papier. Bien rempli, il sert à quatre choses.`,
      ], list: [
        `**Décider sur des faits.** Combien de lignes jouées, combien passent, lesquelles échouent.`,
        `**Montrer.** L’équipe qui construit voit la même chose que vous, dans le même ordre.`,
        `**Rejouer.** Après une correction, vous refaites la même ligne, avec les mêmes données.`,
        `**Garder une trace.** Dans six mois, vous saurez ce qui a été essayé, et par qui.`,
      ], after: [
        `**Un défaut trouvé ensemble avant l’ouverture est une bonne nouvelle.** C’est à cela que sert la journée. Il ne dit rien contre la personne qui a construit, ni contre celle qui l’a trouvé.`,
        `Cette page parle de votre propre essai. Comment l’équipe livre sans casser est dans [livrer une application](${L.livrer}). Ce qu’il faut écrire avant de construire est dans [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les mots que vous allez entendre', body: [
        `Sept mots reviennent dans les réunions. Voici leur sens dans cette page.`,
      ], list: [
        `**La recette.** Le moment où vous essayez le logiciel pour décider si vous l’acceptez.`,
        `**Le cahier de recette.** La liste des lignes à jouer, avec le résultat attendu et le résultat vu.`,
        `**Le cas de test.** Une ligne du cahier : un départ, une action, un résultat.`,
        `**Le plan de test.** La page qui organise le tout : quelles lignes, qui, quand, sur quels appareils, et ce que l’on ne testera pas.`,
        `**Le PV de recette.** Le document d’une ou deux pages qui dit ce qui a été joué, ce qui a été vu et ce qui a été décidé.`,
        `**Vérifier et valider.** L’équipe qui construit vérifie : « avons-nous fait ce qui était écrit ? » Vous validez : « est-ce que cela sert notre travail ? » Il faut les deux.`,
        `**Le pilote.** Une petite équipe, ou un seul dépôt, qui utilise l’outil pour de vrai avant les autres.`,
      ], after: [
        `**Si un autre mot vous arrête, demandez un exemple, pas une définition.** Douze mots techniques sont expliqués plus bas.`,
      ] },
      { heading: 'Quels camions faites-vous passer ?', body: [
        `Revenons à l’entreprise de distribution. Imaginons que son application contienne trente-six défauts. Certains se voient en jouant une seule famille de situations. D’autres demandent deux familles ensemble : annuler une commande pendant que le réseau est coupé, par exemple.`,
        `**Cochez les familles que vous jouez avant l’ouverture,** et regardez le tablier du pont.`,
      ], visual: 'familles', after: [
        `Jeudi, une seule famille est passée : la journée ordinaire. Elle montre 3 défauts sur 36. Les 33 autres attendent un client, un vendeur ou un livreur. Ajoutez l’erreur, et vous en voyez 9.`,
        `**Neuf défauts ne se montrent que si deux familles roulent ensemble.** C’est pour cela que les six comptent, et que l’on termine en les mélangeant.`,
        `**Et avec les six, il en reste deux.** Un essai montre des défauts. Il ne prouve jamais qu’il n’en reste aucun. Une page de l’administration britannique sur les tests le dit autrement : il faut des simulations de conditions normales et inhabituelles ([la page](${L.govtest})).`,
      ] },
      { heading: 'Les six familles, avec trois lignes chacune', body: [
        `Prenez une feuille par famille. Trois lignes suffisent pour commencer.`,
      ], list: [
        `**Une journée ordinaire.** Créer une commande de trois articles. La préparer. La livrer et la faire signer.`,
        `**L’erreur.** Taper 100 au lieu de 10. Appuyer sur la touche retour au milieu. Appuyer deux fois sur « Valider ».`,
        `**Deux personnes en même temps.** Deux vendeurs prennent la dernière boîte. Deux employés modifient la même adresse. Un vendeur change une commande pendant qu’elle est préparée.`,
        `**Le réseau qui part.** Couper le réseau avant de valider. Le couper pendant l’envoi. Le remettre après trois livraisons.`,
        `**Qui voit et fait quoi.** Le magasinier ouvre une commande : voit-il les prix ? Le vendeur cherche les clients d’un collègue. Une personne partie essaie son ancien compte.`,
        `**Le soir.** Le total du jour est-il celui que l’on compte à la main ? Une commande annulée en sort-elle ? Un retour de trois articles sur dix est-il compté une seule fois ?`,
      ], after: [
        `**Puis mélangez.** Un retour, sans réseau, saisi avec la mauvaise quantité : c’est un mauvais matin réel. Une ligne mélangée vaut la peine quand chaque famille est déjà passée seule.`,
      ] },
      { heading: 'Qui écrit les lignes, et qui les joue', body: [
        `**La personne qui fait le travail écrit les lignes.** Pas celle qui a commandé le logiciel, ni celle qui l’a construit. Elle connaît les exceptions, parce qu’elle les vit.`,
      ], list: [
        `**La vente** écrit les commandes, les remises et les clients difficiles.`,
        `**Le dépôt** écrit la préparation, les manques et les retours.`,
        `**La livraison** écrit le réseau, la pluie, la signature et l’adresse introuvable.`,
        `**Le bureau** écrit les totaux, les corrections et la fin du mois.`,
        `**La direction** écrit ce que personne ne doit pouvoir faire.`,
      ], after: [
        `**Pour jouer, une règle : chacun tient l’appareil lui-même.** Si le chef de projet appuie à la place du magasinier, vous testez le chef de projet.`,
        `Demandez aussi à une personne de jouer les lignes d’un autre métier. Si elle ne comprend pas une ligne, la ligne est à réécrire.`,
      ] },
      { heading: 'Trente lignes en une heure : ouvrez huit tiroirs', body: [
        `Vous n’avez rien à inventer. Vos meilleures lignes ont déjà eu lieu. Réunissez trois personnes, avec les incidents du mois dernier sur la table, et ouvrez huit tiroirs.`,
      ], preOrdered: [
        `**Les commandes revenues.** Pourquoi, et combien d’articles sur combien ?`,
        `**Les factures corrigées.** Qu’est-ce qui était faux, et qui l’a vu ?`,
        `**Les écarts du soir.** Un jour où la caisse, le stock ou le total ne tombait pas juste.`,
        `**Les appels de clients.** Les trois derniers appels mécontents, racontés tels quels.`,
        `**Les exceptions données par la direction.** « Pour lui, on accepte. » Écrivez pour qui, et jusqu’où.`,
        `**La fin du mois.** Ce que l’on fait ce jour-là et aucun autre.`,
        `**Le premier jour d’une nouvelle personne.** Où s’est-elle trompée ? Qu’a-t-elle demandé trois fois ?`,
        `**Les choses interdites.** Ce que certaines personnes ne doivent ni voir, ni changer, ni supprimer.`,
      ], after: [
        `**Quatre lignes par tiroir donnent 32 lignes.** Écrivez-les d’abord comme elles viennent. On les mettra en forme ensuite.`,
        `Si votre [cahier des charges](${L.cahier}) existe, ouvrez-le aussi : chaque phrase qui commence par « l’utilisateur peut » est une ligne à jouer. Et chaque [règle avec ses exceptions](${L.metier}) en donne plusieurs.`,
      ] },
      { heading: 'Une bonne ligne a sept parties', body: [
        `**Une ligne sans résultat attendu n’est pas un test : c’est une promenade.** Voici les sept parties, dans l’ordre des colonnes.`,
      ], preOrdered: [
        `**Le départ.** Ce qui existe déjà : le client, le produit, la quantité en stock, le compte utilisé.`,
        `**L’action.** Ce que la personne fait, dans l’ordre, avec les valeurs exactes.`,
        `**Le résultat attendu.** Ce que l’on doit voir à la fin. Un nombre, un message, un état. Écrit avant de jouer.`,
        `**Qui.** Le rôle, puis le nom de la personne.`,
        `**Sur quoi.** L’appareil, et la version de l’application.`,
        `**Le résultat vu.** Passe ou échoue. Rien entre les deux.`,
        `**La preuve.** Une capture d’écran, un numéro de commande, une heure.`,
      ], after: [
        `Il existe une forme simple pour les trois premières parties : « étant donné », « quand », « alors ». Elle vient de Gherkin, un langage utilisé pour écrire des exemples que l’on peut vérifier. Sa documentation demande que le résultat soit observable, comme un message ou un écran, et non caché au fond du système ([la page](${L.gherkin})).`,
        `**Étant donné** qu’il reste 10 boîtes, **quand** un vendeur en commande 12, **alors** l’application refuse et affiche « Il en reste 10 ».`,
      ] },
      { heading: 'La même vérification, écrite de quatre façons', body: [
        `Dans notre exemple, l’application contient un vrai défaut : elle accepte une commande plus grande que le stock. On donne la même vérification à dix personnes, avec quatre écritures différentes.`,
        `**Choisissez une écriture, et regardez ce que les dix personnes concluent.**`,
      ], visual: 'mots', after: [
        `« Tester les commandes » : 4 disent « passe », 1 dit « échoue » pour une autre raison, 5 demandent quoi regarder. Personne ne trouve le défaut. « Créer une commande et vérifier que ça marche » : 8 disent « passe », et une seule personne trouve.`,
        `« Commander 12 boîtes alors qu’il en reste 10 » : 4 personnes trouvent, 3 disent « passe », 3 hésitent. L’application accepte, et la ligne ne dit pas si c’est normal. Avec le départ, l’action, le résultat attendu et la personne qui joue : les 10 trouvent, et la ligne se rejoue demain à l’identique.`,
        `**La différence n’est pas la longueur, c’est la précision.** La deuxième et la troisième écriture ont presque la même taille. L’une fait trouver 1 personne, l’autre 4.`,
      ] },
      { heading: 'Un exemple de cahier de recette, rempli', body: [
        `Voici les quatorze premières lignes du cahier de l’entreprise de distribution. Tout est inventé. L’ordre compte : d’abord ce qui porte l’argent et le stock.`,
        `**Le départ est le même pour chaque ligne, sauf quand elle dit autre chose.** Produits : boîte bleue, prix 100, stock 10 ; boîte verte, prix 50, stock 100. Clients : « Épicerie Essai », sans remise ; « Café Essai », avec 10 % de remise. On remet ces données en place avant chaque ligne.`,
      ], preOrdered: [
        `**Commande ordinaire.** Action : 3 boîtes bleues et 2 vertes pour Épicerie Essai. Attendu : total 400 ; stock 7 et 98. Qui : vendeur, sur téléphone. Vu : passe.`,
        `**Total avec une remise.** Action : 4 bleues pour Café Essai. Attendu : 400, puis remise de 40 sur une ligne à part, total 360. Qui : vendeur. Vu : passe.`,
        `**Trop demandé.** Action : 12 bleues. Attendu : refus, message « Il en reste 10 », stock toujours à 10. Qui : vendeur. Vu : échoue, la commande est acceptée et le stock affiche −2. Capture jointe.`,
        `**Dernière boîte.** Départ : il reste 1 bleue. Action : deux vendeurs valident au même moment. Attendu : une commande acceptée, l’autre refusée avec un message, stock à 0. Qui : deux vendeurs, deux téléphones. Vu : passe.`,
        `**Stock après une annulation.** Action : commander 3 bleues, les préparer, puis annuler. Attendu : stock revenu à 10, commande marquée « annulée » au dépôt. Qui : vendeur et magasinier. Vu : passe.`,
        `**Retour de 3 articles sur 10.** Départ : 10 vertes livrées, total 500. Action : en reprendre 3. Attendu : avoir de 150, stock des vertes à 93. Qui : livreur, puis bureau. Vu : passe.`,
        `**Double appui.** Action : appuyer deux fois très vite sur « Valider ». Attendu : une seule commande. Qui : vendeur. Vu : passe.`,
        `**Quantités impossibles.** Action : saisir 0, puis −1, puis des lettres. Attendu : un refus clair chaque fois, aucune commande créée. Qui : vendeur. Vu : passe.`,
        `**Fin de journée.** Départ : trois commandes livrées de 400, 360 et 500, et un avoir de 150. Action : ouvrir le total du jour. Attendu : 1 110. Qui : bureau, sur ordinateur. Vu : passe.`,
        `**Numéro de facture.** Action : créer deux factures à la suite, depuis deux postes. Attendu : deux numéros différents, dans l’ordre. Qui : bureau. Vu : passe.`,
        `**Touche retour.** Action : remplir la commande à moitié, revenir en arrière, rouvrir. Attendu : rien n’est envoyé, et la saisie est retrouvée ou abandonnée avec un message clair. Qui : vendeur. Vu : échoue, l’écran est vide et ne dit rien.`,
        `**La commande d’un collègue.** Action : ouvrir avec son propre compte le lien d’une commande d’un autre vendeur. Attendu : accès refusé. Qui : vendeur. Vu : passe.`,
        `**Commande sans réseau.** Action : mode avion, 2 vertes pour Épicerie Essai, valider, puis remettre le réseau. Attendu : l’écran dit « en attente », puis la commande part une seule fois. Qui : vendeur, dehors. Vu : passe.`,
        `**Message au client.** Action : valider une commande de 400. Attendu : un seul message, sur le téléphone d’essai, avec le bon nom et le bon total. Qui : bureau. Vu : passe.`,
      ], after: [
        `**Douze passent, deux échouent. C’est une bonne journée.** La ligne 3 aurait vendu des boîtes qui n’existent pas. Elle a été trouvée par un vendeur, sur une commande inventée.`,
        `Remarquez les montants : 100, 50, 10 %. Vous devez pouvoir vérifier chaque résultat de tête.`,
      ] },
      { heading: 'Le modèle vide, à copier', body: [
        `Une ligne par situation, une colonne par partie. Dans un tableur, collez ces dix titres sur la première rangée.`,
      ], preOrdered: [
        `**N°.** Il ne change jamais, même si la ligne est supprimée.`,
        `**Titre.** Quelques mots, sans le mot « tester ».`,
        `**Départ.**`,
        `**Action.**`,
        `**Résultat attendu.**`,
        `**Qui joue.**`,
        `**Appareil et version.**`,
        `**Passe ou échoue.**`,
        `**Preuve, et numéro de la remarque.**`,
        `**Date du prochain passage.** Vide quand la ligne passe.`,
      ], after: [
        `**Ne remplissez jamais la colonne « attendu » après avoir joué.** Votre mémoire donnerait raison à l’écran.`,
      ] },
      { heading: 'Le plan de test : une page, pas un dossier', body: [
        `Vous avez des lignes. Il reste à dire lesquelles, dans quel ordre, et où vous vous arrêtez. Combien en faut-il ? **Autant que vous avez de situations qui coûteraient cher un dimanche matin.** L’entreprise de l’exemple en a soixante. Une petite application peut commencer avec vingt.`,
      ], list: [
        `**Les lignes d’argent et de stock d’abord.** Si la journée est coupée, elles sont passées.`,
        `**Puis ce que tout le monde fait.** Se connecter, chercher, créer, modifier.`,
        `**Puis ce qui est rare et grave.** Supprimer, rembourser, fermer un compte.`,
        `**Puis les mélanges.** Deux familles à la fois.`,
        `**Ce que l’on ne testera pas.** Écrivez-le. « Le module de paie n’est pas concerné » évite une surprise.`,
        `**La règle d’arrêt.** Par exemple : « Si une ligne de stock échoue, on s’arrête, on note, on appelle. »`,
      ], after: [
        `Si vous commandez aussi un site, une liste d’acceptation plus courte existe déjà, page par page, dans [le cahier des charges d’un site web](${L.cahiersite}).`,
      ] },
      { heading: 'Les données d’essai : inventées, et faciles à compter', body: [
        `Vos vraies données n’ont rien à faire dans un essai. Un nom, une adresse, un numéro de téléphone peuvent partir dans un message, une capture, un fichier. **Inventez des clients qui ressemblent aux vôtres.**`,
      ], list: [
        `**Dix clients inventés.** Un nom très long, un nom en arabe, deux noms presque identiques, un client sans adresse complète.`,
        `**Dix produits.** Un à stock zéro, un à stock un, un vendu au poids, un avec un nom qui dépasse la ligne.`,
        `**Des prix ronds.** 100, 50, 10. Le bon total doit se calculer de tête.`,
        `**Un compte par rôle, et un par personne.** Si tout le monde utilise le même compte, vous ne saurez jamais qui a fait quoi, ni si les droits marchent.`,
        `**Un numéro et une adresse d’essai,** pour recevoir les messages que l’application envoie.`,
        `**Une copie du départ.** Un bouton, ou une demande à l’équipe, pour remettre les données comme au début.`,
      ], after: [
        `Reprendre vos vrais fichiers est un autre travail, avec sa propre répétition : [reprendre ses données](${L.donnees}).`,
      ] },
      { heading: 'L’environnement d’essai : une copie qui ne dérange personne', body: [
        `On n’essaie pas sur l’outil que les clients utilisent. Demandez une copie séparée, et vérifiez cinq choses avant la première ligne.`,
      ], preOrdered: [
        `**Elle est marquée.** Un bandeau « ESSAI » en couleur, visible sur chaque écran.`,
        `**Elle n’envoie rien à de vraies personnes.** Ni SMS, ni e-mail, ni notification. Envoyez un message à votre propre numéro d’essai pour le voir.`,
        `**Elle n’encaisse rien.** Si l’application prend des paiements, demandez à voir le mode d’essai.`,
        `**Elle porte un numéro de version.** Notez-le. Une remarque sans version perd la moitié de sa valeur.`,
        `**Elle ne change pas pendant la journée.** Les corrections attendent la fin des lignes. Sinon, deux personnes testent deux logiciels.`,
      ], after: [
        `**Faites cette vérification la veille, pas le matin même.** Une journée où huit personnes attendent un mot de passe est perdue pour tout le monde.`,
      ] },
      { heading: 'Sur quels téléphones ?', body: [
        `Dans la salle, il y a deux beaux téléphones et une bonne connexion. Vos utilisateurs ont autre chose. Dans l’exemple, ils sont quarante, dans dix situations différentes.`,
        `**Cochez les appareils que vous pouvez emprunter une heure.** Une petite voiture est une personne. Elle prend sa couleur quand chaque particularité de son appareil a été essayée au moins une fois.`,
      ], visual: 'appareils', after: [
        `Avec un Android récent et un iPhone, la situation de 13 personnes sur 40 a été vue. Il en reste 27. L’appareil le plus utile à ajouter n’est pas le plus récent : c’est un téléphone réglé en arabe. On passe à 19.`,
        `Avec les sept, les 40 sont vues une fois. **Vu une fois ne veut pas dire sans défaut.** C’est un minimum raisonnable.`,
        `**Comment connaître votre propre liste ? Demandez.** Un message suffit : « Quel téléphone avez-vous, dans quelle langue, et reste-t-il de la place dedans ? » Google conseille lui aussi de tester sur un petit nombre d’appareils représentatifs, sans chercher à les avoir tous ([la page](${L.quality})).`,
      ] },
      { heading: 'Comment tester une application mobile, en douze gestes', body: [
        `Prenez une ligne qui passe, par exemple « Commande ordinaire ». Rejouez-la en ajoutant un geste. **Le résultat attendu ne change pas : rien n’est perdu, rien n’est compté deux fois.**`,
      ], preOrdered: [
        `**Un appel arrive au milieu.** Répondez, raccrochez, revenez.`,
        `**Mode avion,** juste avant de valider.`,
        `**Économie de batterie** activée, puis une commande complète.`,
        `**La touche retour,** à chaque écran.`,
        `**La rotation** de l’écran pendant la saisie.`,
        `**Le texte en grand,** dans les réglages du téléphone. Les boutons restent-ils lisibles ?`,
        `**Refuser l’appareil photo ou la position.** L’application explique-t-elle, et peut-on continuer ?`,
        `**Un téléphone presque plein.** Prenez une photo dans l’application.`,
        `**La mise à jour** par-dessus l’ancienne version, avec une commande commencée.`,
        `**Une notification touchée** quand l’application est fermée. Ouvre-t-elle le bon écran ?`,
        `**Passer de l’arabe au français,** puis revenir. Le sens des écrans suit-il ?`,
        `**Désinstaller, puis réinstaller.** Que retrouve-t-on après la connexion ?`,
      ], after: [
        `Plusieurs de ces gestes figurent dans les tests de qualité publiés par Google pour Android : provoquer une interruption comme un appel ou une notification, changer l’état du réseau, faire tourner chaque écran, refuser une autorisation ([la page](${L.quality})).`,
        `Pour aller plus loin sur un sujet : [l’application hors ligne](${L.horsligne}), [les notifications](${L.notif}), [la mise à jour](${L.maj}) et [l’application qui se ferme](${L.plante}).`,
      ] },
      { heading: 'Comment l’application arrive sur vos téléphones avant le public', body: [
        `L’application n’est pas encore dans les magasins, et vous devez l’avoir en main. Apple et Google ont chacun un chemin prévu pour cela. Voici ce que leurs pages disaient le 29 décembre 2026.`,
      ], list: [
        `**iPhone : TestFlight.** Jusqu’à 100 testeurs internes, qui sont des utilisateurs du compte App Store Connect, et jusqu’à 10 000 testeurs externes. Une version peut être essayée pendant 90 jours au plus. Pour des testeurs externes, la version peut passer par une revue d’Apple ([la page](${L.testflight})).`,
        `**Android : le test interne.** Une diffusion rapide, jusqu’à 100 testeurs, pour les premières vérifications ([la page](${L.playtracks})).`,
        `**Android : le test fermé.** Un groupe plus large que vous choisissez, par des listes d’adresses e-mail ou un groupe Google.`,
        `**Android : le test ouvert.** La version d’essai devient visible sur Google Play, et tout le monde peut la rejoindre.`,
        `**Un point à connaître tôt.** Pour un compte développeur personnel créé après le 13 novembre 2023, Google demande un test fermé avec au moins 12 testeurs inscrits pendant 14 jours de suite, avant de pouvoir demander la mise en production ([la page](${L.play12})).`,
      ], after: [
        `**Vos testeurs et vos lignes peuvent servir deux fois :** pour ce test demandé par Google, et pour votre propre recette. La suite, jusqu’à la publication, est dans [publier une application](${L.publier}).`,
      ] },
      { heading: 'Tester un site ou une application web', body: [
        `Un site s’ouvre partout, donc il se teste partout. Commencez par le téléphone, avec une main.`,
      ], preOrdered: [
        `**Le téléphone d’abord.** Lisez, cherchez, achetez, sans agrandir l’écran avec deux doigts.`,
        `**Le formulaire, jusqu’au bout.** Envoyez-le, puis vérifiez qu’il est reçu, par la bonne personne, avec chaque champ. Un message « Merci » à l’écran ne prouve pas la réception.`,
        `**Les liens.** Chaque lien du menu, du bas de page et des boutons. Le numéro de téléphone lance-t-il l’appel ?`,
        `**Le clavier.** Sur ordinateur, avancez avec la touche Tab. Voit-on toujours où l’on est ? Peut-on valider ?`,
        `**La taille des boutons.** La règle 2.5.8 de WCAG 2.2 demande une cible d’au moins 24 sur 24 pixels CSS, avec des exceptions ([la page](${L.target})). Le doigt d’une personne pressée est un bon juge aussi.`,
        `**Le texte à 200 %.** Rien ne doit disparaître ni se superposer.`,
        `**La connexion lente.** Quittez le Wi-Fi, marchez jusqu’à l’endroit où le réseau est faible, et refaites une commande.`,
        `**Deux navigateurs au moins,** dont celui du vieil ordinateur du comptoir.`,
      ], after: [
        `Pour une application web avec des comptes, ajoutez : deux onglets ouverts sur la même commande, une session laissée ouverte toute la nuit, et un lien partagé à quelqu’un qui n’est pas connecté.`,
      ] },
      { heading: 'La vitesse, avec vos quantités', body: [
        `Avec dix produits, tout est rapide. **Demandez que la copie d’essai contienne vos vraies quantités, avec des données inventées.** Le nombre de produits, de clients, de commandes d’une année.`,
      ], list: [
        `**Cherchez un produit** par les trois premières lettres, dans la liste entière.`,
        `**Ouvrez le client le plus actif,** celui qui a des centaines de commandes.`,
        `**Sortez le rapport du mois.** L’écran dit-il qu’il travaille, ou semble-t-il arrêté ?`,
        `**Faites valider dix personnes à la même minute.** Comptez les commandes à la fin : dix, ni neuf ni onze.`,
      ], after: [
        `**Écrivez la vitesse attendue comme une ligne.** « La recherche répond avant que le client au téléphone répète sa phrase » se comprend mieux que « doit être rapide ». Ajoutez un nombre de secondes, mesuré à votre comptoir.`,
      ] },
      { heading: 'Les droits : essayez ce que vous ne devez pas pouvoir faire', body: [
        `Un test de droits se joue à l’envers. La ligne passe quand l’application dit non.`,
      ], list: [
        `**Le magasinier cherche un prix.** Sur l’écran, dans l’export, dans le document imprimé.`,
        `**Le vendeur ouvre la commande d’un autre,** par la recherche, puis par un lien copié.`,
        `**L’employé supprime une facture.** Le bouton est-il absent, ou seulement gris ? Que se passe-t-il si l’on insiste ?`,
        `**Une personne quitte l’équipe.** On ferme son compte pendant qu’elle est connectée. Que peut-elle encore faire ?`,
        `**Quelqu’un change un prix.** Trouve-t-on qui, quand, et l’ancienne valeur ?`,
      ], after: [
        `Le tableau des rôles à écrire avant ces essais est dans [rôles, droits et journal](${L.roles}). Un essai de droits fait par l’équipe n’est pas un audit de sécurité : c’est un premier regard, utile.`,
      ] },
      { heading: 'Tester une fonction d’IA : cinquante questions, écrites avant', body: [
        `Une fonction d’IA peut répondre juste aujourd’hui et autrement demain. Une seule question ne dit donc presque rien. **Préparez cinquante vraies questions, avec la réponse attendue écrite avant de les poser.**`,
      ], list: [
        `**Trente questions courantes,** avec les mots de vos clients : fautes, arabe, français, darija, abréviations.`,
        `**Dix questions difficiles,** où deux documents se contredisent, ou dont la réponse a changé ce mois-ci.`,
        `**Dix questions auxquelles l’outil doit dire « je ne sais pas ».** Un produit que vous ne vendez pas, un prix qui n’existe pas, une promesse que personne n’a faite.`,
        `**Notez trois états :** juste, faux, « ne sait pas ». Une réponse fausse dite avec assurance est la plus grave.`,
        `**Demandez la source.** Quel document l’outil a-t-il utilisé ? Ouvrez-le.`,
      ], after: [
        `**La compréhension du darija se mesure avec vos phrases, pas avec une promesse.** Reposez les cinquante questions après chaque changement de document ou de réglage, et comparez les comptes.`,
        `Décidez aussi ce qui se passe quand l’outil ne sait pas : à quelle personne passe-t-on la main ? Voyez [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'La feuille d’une page, pour préparer la journée', body: [
        `Remplissez ces dix lignes la veille. Elles tiennent sur une feuille, affichée dans la salle.`,
      ], preOrdered: [
        `**Quoi.** Le nom de l’application et le numéro de version.`,
        `**Qui.** Une personne par rôle, avec son nom. Et une personne de l’équipe qui construit, pour répondre, pas pour jouer.`,
        `**Où.** Une salle, et un endroit au réseau faible : le dépôt, la rue, la camionnette.`,
        `**Comptes.** Un par personne, essayé la veille.`,
        `**Données.** Les clients et les produits inventés, remis au départ.`,
        `**Appareils.** La liste, avec les chargeurs.`,
        `**Ordre des lignes.** Argent et stock d’abord. Les mélanges à la fin.`,
        `**Qui écrit.** Une seule personne tient le registre des remarques.`,
        `**Les pauses.** Une personne fatiguée appuie sur « passe ».`,
        `**La fin.** L’heure où l’on arrête de jouer, et celle où l’on décide.`,
      ], after: [
        `**Commencez par dire une phrase à voix haute :** « Nous cherchons ce qui ne va pas dans le logiciel, pas chez quelqu’un. » Les personnes qui testent oseront parler, et celles qui ont construit pourront écouter.`,
      ] },
      { heading: 'La remarque que l’on peut corriger', body: [
        `« Ça ne marche pas » est vrai, et personne ne peut rien en faire. Mozilla publie un guide pour signaler un défaut dans ses logiciels. Il y est écrit que les étapes pour le reproduire sont « la partie la plus importante » d’un rapport (notre traduction, [la page](${L.bug})). Le guide demande aussi un rapport par problème, et de séparer les faits des suppositions.`,
        `**Une mauvaise remarque :** « Le stock est faux, à revoir, urgent !!! » La bonne tient en huit lignes. C’est la ligne 3 de notre exemple.`,
      ], preOrdered: [
        `**Titre.** Une commande de 12 boîtes est acceptée alors qu’il en reste 10.`,
        `**Étapes.** Compte vendeur. Ouvrir « Nouvelle commande ». Choisir Épicerie Essai. Ajouter la boîte bleue, quantité 12. Appuyer sur « Valider ».`,
        `**Attendu.** Un refus, avec le message « Il en reste 10 ».`,
        `**Vu.** La commande est créée. Le stock affiche −2.`,
        `**Se répète.** Oui, trois fois sur trois.`,
        `**Appareil et version.** Android récent, en français, version 1.4 d’essai.`,
        `**Date et heure.** Mardi, 10 h 20.`,
        `**Preuve.** Deux captures : la commande, puis le stock.`,
      ], after: [
        `**Une remarque par fiche.** Deux problèmes dans la même fiche, et l’un des deux sera oublié.`,
        `Si vous n’arrivez pas à refaire le problème, écrivez-le quand même, avec l’heure exacte et ce que vous faisiez. L’heure permet à l’équipe de chercher dans le journal technique.`,
      ] },
      { heading: 'Trois gravités, pas dix', body: [
        `La question n’est pas « est-ce agaçant ? », mais « peut-on travailler dimanche ? ».`,
      ], list: [
        `**Cela arrête le travail.** Aucun autre chemin. Le vendeur ne peut pas vendre, ou l’argent et le stock deviennent faux.`,
        `**Cela gêne, mais un détour existe.** On peut faire autrement, et le détour est écrit. « Imprimer depuis l’ordinateur en attendant. »`,
        `**C’est un détail.** Une couleur, un mot, un alignement. Tout le monde travaille.`,
      ], after: [
        `**La gravité dit ce que cela fait. La priorité dit quand on s’en occupe.** Une faute dans le nom de votre entreprise est un détail, et elle passe peut-être en premier.`,
        `Laissez la personne du métier choisir la gravité, et l’équipe qui construit dire ce que demande la correction. En cas de désaccord, rejouez la ligne ensemble.`,
      ] },
      { heading: 'Vingt-sept remarques, quatre réponses honnêtes', body: [
        `La journée est finie. Dans l’exemple, il y a 27 remarques : 5 arrêtent le travail, 12 gênent avec un détour possible, 10 sont des détails. Vingt-quatre personnes devraient commencer dimanche : dix au dépôt Nord, huit au dépôt Sud, six sur la route.`,
        `**Choisissez une réponse, et regardez qui commence, et avec quoi.**`,
      ], visual: 'reponses', after: [
        `Oui à tout : les 24 personnes commencent, rencontrent les 5 blocages, et les 27 remarques restent dans la tête de ceux qui les ont vues. Oui, avec les remarques écrites et datées : les mêmes 24 personnes, les mêmes 5 blocages, mais les 27 remarques ont une fiche et une date.`,
        `Oui pour le dépôt Nord d’abord : 10 personnes commencent, avec 1 blocage au lieu de 5, et 14 gardent l’ancien outil. Pas encore : personne ne rencontre de blocage, et personne ne gagne rien non plus.`,
        `**Aucune réponse n’est toujours la bonne.** Un seul blocage peut suffire à attendre. Cinq blocages dans une partie que personne n’utilise ce mois-ci peuvent se discuter. Regardez votre tableau, puis décidez. Une seule chose n’aide personne : dire oui sans rien écrire.`,
      ] },
      { heading: 'Le PV de recette, rempli, à copier', body: [
        `Le procès-verbal de recette résume la journée en une page. Il sert à la mémoire de tous. Voici celui de l’exemple. L’entreprise, les noms de rôles et les dates sont inventés.`,
      ], preOrdered: [
        `**Objet.** Application de commandes, version 1.4 d’essai.`,
        `**Date et lieu.** Mardi 8 décembre, bureau et dépôt Nord.`,
        `**Personnes présentes.** Deux vendeurs, un magasinier, un livreur, une personne du bureau, la direction, une personne de l’équipe qui a construit.`,
        `**Ce qui a été joué.** 60 lignes prévues, 60 jouées, sur cinq appareils. Liste jointe.`,
        `**Résultat.** 38 lignes passent, 22 échouent.`,
        `**Remarques.** 27 fiches : 5 arrêtent le travail, 12 gênent avec un détour écrit, 10 sont des détails. Chaque fiche porte un nom et une date de prochain passage.`,
        `**Ce qui n’a pas été joué.** Le module de paie, et l’impression sur l’ancienne imprimante.`,
        `**Décision.** Oui pour le dépôt Nord, dimanche, quand le blocage n° 12 aura été corrigé et rejoué. Les autres équipes gardent l’ancien outil.`,
        `**Prochaine date.** Mardi suivant : corrections, puis nouveau passage.`,
        `**Signatures,** avec le rôle de chacun, et une copie pour chaque partie.`,
      ], after: [
        `**Plus de remarques que de lignes échouées, c’est normal :** une ligne peut en montrer deux, et l’on voit aussi des choses en passant.`,
        `**Cette page décrit seulement le contenu du document.** Ce que sa signature change, pour un paiement ou une obligation, dépend de votre contrat : posez la question à un avocat avant de signer.`,
      ] },
      { heading: 'On corrige, puis on repasse', body: [
        `Les corrections arrivent. Vous rejouez les lignes qui avaient échoué, et elles passent. **Il reste un risque : une correction peut dérégler autre chose.** Dans l’exemple, quatre livraisons de corrections se suivent, et sept choses qui marchaient ne marchent plus. Chacune se voit depuis une ligne précise du cahier.`,
        `**Faites glisser le nombre d’anciennes lignes que vous rejouez à chaque fois.** Le cahier est rangé : l’argent et le stock d’abord.`,
      ], visual: 'rejeu', after: [
        `Aucune ligne rejouée : les 7 arrivent chez les clients. Six lignes : 3 sont vues le jour même, 4 arrivent chez les clients, pour 24 lignes rejouées en tout. Treize lignes : 5 vues, pour 52 lignes. Vingt lignes : 6 vues, pour 80 lignes.`,
        `**La septième est à la ligne 37.** Rejouer vingt lignes ne la montre pas. Chaque liste courte a un bord, et il vaut mieux savoir où il est.`,
        `**Choisissez vos dix à quinze lignes, écrivez-les, et rejouez toujours les mêmes.** Ajoutez-y une ligne chaque fois qu’un client trouve quelque chose avant vous.`,
      ] },
      { heading: 'Les tests de l’équipe et les vôtres', body: [
        `Une bonne équipe a ses propres essais, dont certains tournent tout seuls à chaque changement. Demandez à les voir. Ils ne remplacent pas les vôtres, et les vôtres ne remplacent pas les siens.`,
      ], list: [
        `**L’équipe sait comment c’est construit.** Elle vérifie que chaque pièce fait ce qui était écrit.`,
        `**Vous savez comment on travaille.** Vous vérifiez que l’ensemble sert, un mauvais matin, avec une main occupée.`,
        `**Ce qui mérite d’être automatisé :** les lignes que vous rejouez à chaque livraison, avec un résultat exact. Un total, un stock, un refus.`,
        `**Ce qui reste à la main :** est-ce clair, est-ce trop long, est-ce que la nouvelle personne comprend ?`,
      ], after: [
        `**Donnez votre cahier à l’équipe dès le début, pas le dernier jour.** Une ligne connue pendant la construction évite un défaut. La même ligne, découverte le jeudi, demande une correction de plus.`,
        `La façon dont ces tests s’organisent du côté de l’équipe est dans [livrer une application sans la casser](${L.livrer}).`,
      ] },
      { heading: 'La première semaine après l’ouverture', body: [
        `Le ruban est coupé. Les vraies voitures arrivent, et elles ne lisent pas votre cahier. Préparez la semaine comme une ligne de plus.`,
      ], preOrdered: [
        `**Commencez un jour calme,** avec un groupe, si votre activité le permet.`,
        `**Gardez l’ancien à côté.** Le même petit nombre de commandes dans les deux, et une comparaison le soir.`,
        `**Une personne à appeler.** Un nom, un numéro, écrits sur le mur. Pas un groupe de quarante personnes.`,
        `**La vérification du soir.** Trois nombres : commandes, argent, stock. Ceux de l’outil et ceux que l’on compte à la main.`,
        `**Une ligne pour revenir.** Écrivez avant l’ouverture ce qui vous ferait reprendre l’ancien outil. Par exemple : « Le stock est faux deux soirs de suite. »`,
        `**Les remarques continuent,** sur les mêmes fiches, avec les mêmes trois gravités.`,
        `**Une date pour arrêter l’ancien.** Deux outils pour toujours, c’est deux vérités.`,
      ], after: [
        `**Remerciez la première personne qui signale un problème, devant les autres.** Vous recevrez les suivants.`,
      ] },
      { heading: 'Dix erreurs d’une journée d’essai', body: [
        `Elles sont humaines. Il suffit de les connaître pour ne pas les refaire.`,
      ], preOrdered: [
        `**Seule la direction teste.** Elle connaît l’objectif, pas les gestes de chaque jour.`,
        `**Tout le monde sur le même compte.** Les droits ne sont jamais essayés.`,
        `**Aucun résultat attendu écrit.** Chacun donne son avis, et personne n’a tort.`,
        `**Le bon Wi-Fi du bureau.** Le camion n’a pas le même.`,
        `**Des remarques en messages vocaux dans un groupe.** Personne ne les retrouve le mardi.`,
        `**Dix produits dans la liste.** Le vrai catalogue arrive le jour de l’ouverture.`,
        `**La personne qui a construit tient la souris.** Elle connaît le bon chemin par cœur. Vos collègues, le premier jour, ne le connaissent pas.`,
        `**On corrige pendant que l’on teste.** À midi, personne ne sait quelle version est à l’écran.`,
        `**On ne rejoue que ce qui a été corrigé.** Le reste a pu bouger.`,
        `**On dit oui parce qu’il est tard.** Une décision peut attendre le lendemain matin.`,
      ] },
      { heading: 'Votre logiciel est ouvert depuis des mois, sans cahier', body: [
        `Il n’est pas trop tard, et il n’y a rien à regretter. Commencez avec dix lignes, cette semaine.`,
      ], preOrdered: [
        `**Prenez les cinq derniers problèmes** que quelqu’un a dû corriger à la main.`,
        `**Ajoutez cinq lignes d’argent et de stock.** Une commande, une remise, une annulation, un retour, un total du soir.`,
        `**Écrivez le résultat attendu,** et faites-le relire par deux personnes. Si elles ne sont pas d’accord, vous venez de trouver une règle qui n’était écrite nulle part.`,
        `**Jouez-les sur la copie d’essai.** S’il n’y en a pas, c’est votre première demande.`,
        `**Rejouez-les avant chaque mise à jour.** Et ajoutez une ligne à chaque nouvelle surprise.`,
      ], after: [
        `Si les lignes montrent que chaque changement en casse un autre, la question devient plus large. Elle a sa page : [l’audit de code](${L.audit}).`,
        `Et si vous n’avez encore rien construit, ce n’est pas un logiciel que vous devez essayer, c’est une idée : [tester une idée d’application](${L.idee}).`,
      ] },
      { heading: 'Douze mots pour la personne technique', body: [
        `Une phrase par mot, pour suivre la réunion.`,
      ], list: [
        `**UAT, user acceptance testing.** Le nom anglais de votre recette : l’essai fait par les personnes qui utiliseront l’outil.`,
        `**Regression, ou régression.** Une chose qui marchait, et qui ne marche plus après un changement.`,
        `**Smoke test.** Quelques vérifications très courtes, pour savoir si la version mérite d’être testée.`,
        `**Staging, ou préproduction.** La copie d’essai, proche de l’outil réel.`,
        `**Fixture, ou jeu de données.** Les clients et les produits inventés, remis au départ avant un test.`,
        `**Severity, ou gravité.** Ce que le problème empêche.`,
        `**Priority, ou priorité.** Quand on s’en occupe.`,
        `**Edge case, ou cas limite.** Zéro, un, le maximum, le dernier jour du mois.`,
        `**Build.** Une version précise de l’application, avec son numéro.`,
        `**Release candidate.** La version que l’on compte ouvrir, si rien d’important n’est trouvé.`,
        `**Exploratory test, ou test exploratoire.** Une personne cherche librement, sans liste, et note ce qu’elle fait. Utile après les lignes, pas à leur place.`,
        `**Definition of done.** Ce qui doit être vrai pour qu’un travail soit dit terminé. Le Scrum Guide en parle comme d’une description formelle de l’état du produit quand il atteint la qualité demandée ([la page](${L.scrum})).`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié comment chacune organise une recette.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Une application, toutes plateformes :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un logiciel de gestion à votre mesure :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une application mobile :** les [entreprises de développement mobile](${L.mobiles}).`,
        `**Un site :** les [agences de création de site web](${L.agences}).`,
        `**Une vue plus large :** les [entreprises informatiques](${L.infos}).`,
      ], after: [
        `Puis six questions sur la recette, à toutes, la nôtre comprise. **Écoutez surtout si la réponse est précise.**`,
      ], ordered: [
        `**« Aurons-nous une copie d’essai séparée, et à partir de quand ? »**`,
        `**« Pouvons-nous vous donner nos lignes de test avant le début ? »**`,
        `**« Où écrit-on les remarques, et qui voit la liste ? »**`,
        `**« Que rejouez-vous de votre côté après chaque correction ? »**`,
        `**« Comment l’application arrivera-t-elle sur nos téléphones avant la publication ? »**`,
        `**« Que dit le contrat sur les remarques ouvertes au moment d’accepter ? »** Faites relire la réponse par un avocat.`,
      ] },
      { heading: 'Symloop, et vos lignes de test', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Vous préparez une application ? Apportez dix lignes de test au premier échange.** Elles décrivent votre besoin mieux qu’une longue présentation. Quatre points à connaître.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** C’est la source naturelle de vos lignes : chaque phrase du périmètre peut devenir une situation à jouer.`,
        `**Une démonstration toutes les deux semaines.** Vous pouvez y jouer vos lignes au fur et à mesure, au lieu de tout découvrir à la fin.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Si un point de la recette compte pour vous, comme la copie d’essai, le nombre de passages ou le suivi des remarques, demandez qu’il soit écrit dans le périmètre avant de commencer. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur le cahier de recette', faq: [
        { q: 'Qu’est-ce qu’un cahier de recette informatique ?', a: `C’est la liste écrite des situations réelles que vous jouez dans un logiciel avant de l’accepter. Chaque ligne donne le départ, l’action, le résultat attendu, la personne qui joue et l’appareil. Elle passe ou elle échoue. Ce qui échoue devient une remarque avec une preuve, puis la ligne est rejouée après la correction.` },
        { q: 'Quelle différence entre un cahier de recette et un cahier des charges ?', a: `Le [cahier des charges](${L.cahier}) dit ce que l’on veut, avant de construire. Le cahier de recette dit comment on verra que c’est là, avant d’accepter. L’un nourrit l’autre : chaque demande du premier peut donner une ou plusieurs lignes du second.` },
        { q: 'Qui doit écrire le cahier de recette ?', a: `Les personnes qui font le travail : vente, dépôt, livraison, bureau. La direction ajoute ce qui est interdit. L’équipe qui construit peut relire et compléter. Une seule personne tient le fichier, pour que les numéros et les mots restent les mêmes.` },
        { q: 'Combien de lignes faut-il ?', a: `Autant que vous avez de situations qui coûteraient cher si elles échouaient. Notre exemple construit en compte 60. Pour une petite application, commencez avec vingt : cinq d’argent, cinq d’erreurs, cinq de droits, et cinq mauvais matins réels. Ajoutez-en une à chaque surprise.` },
        { q: 'Avez-vous un exemple de cas de test pour une application mobile ?', a: `Oui. Départ : il reste 10 boîtes, compte vendeur, téléphone en mode avion. Action : commander 2 boîtes, valider, puis remettre le réseau. Attendu : l’écran affiche « en attente », la commande part une seule fois, et le stock passe à 8. Quatorze lignes remplies sont plus haut.` },
        { q: 'Qu’est-ce qu’un PV de recette ?', a: `C’est le document qui résume l’essai : version, date, personnes, lignes jouées, passées et échouées, remarques avec leur responsable et leur date, puis décision. Un modèle rempli est plus haut. Son effet dépend de votre contrat : posez la question à un avocat avant de le signer.` },
        { q: 'Peut-on accepter avec des remarques ?', a: `C’est l’une des quatre réponses. Écrivez chaque remarque, sa gravité, le détour possible, la personne qui la suit et la date du prochain passage. Vérifiez ce que prévoit votre contrat. Si une remarque arrête le travail d’une équipe, pensez à commencer par une autre.` },
        { q: 'Combien de temps faut-il tester ?', a: `Comptez en lignes, pas en jours. L’essai est fini quand les lignes prévues ont été jouées, que les échecs ont été corrigés et rejoués, et que votre liste courte passe encore. Si le temps manque, coupez les détails, jamais l’argent, le stock et les droits.` },
        { q: 'Les tests de l’équipe qui construit peuvent-ils remplacer les miens ?', a: `Non, et l’inverse est vrai aussi. L’équipe vérifie que le logiciel fait ce qui était écrit. Vous vérifiez qu’il sert votre travail, avec vos exceptions et vos appareils. Demandez à voir ses tests, et donnez-lui vos lignes tôt.` },
        { q: 'Faut-il tester avec de vrais clients ?', a: `Pas pour la recette. Utilisez des clients inventés, sur une copie d’essai qui n’envoie rien à de vraies personnes. Ensuite, un pilote avec une petite équipe permet de voir de vraies journées, avec l’ancien outil encore à côté.` },
        { q: 'Comment tester une application sur iPhone et Android avant la publication ?', a: `Sur iPhone, avec TestFlight : jusqu’à 100 testeurs internes et 10 000 externes, 90 jours au plus par version. Sur Android, avec les tests interne, fermé ou ouvert de Google Play. L’équipe envoie une invitation, et vous installez la version d’essai sur votre propre téléphone.` },
        { q: 'Que faire quand une correction casse autre chose ?', a: `Notez-le comme une remarque normale, avec ses étapes. Puis ajoutez la ligne qui l’a montré à votre liste courte, celle que vous rejouez après chaque livraison. Dans notre exemple construit, rejouer 13 lignes sur 60 montre 5 des 7 choses qui s’étaient déréglées.` },
      ] },
    ],
    pullQuotes: [
      { after: 7, text: 'Une ligne sans résultat attendu est une promenade.' },
      { after: 14, text: 'Le Wi-Fi du bureau ne monte pas dans le camion.' },
      { after: 25, text: 'Le ruban vient après les camions.' },
    ],
    cta: { eyebrow: 'Dix lignes pour commencer', title: 'Quel mauvais matin voulez-vous éviter ?', body: 'Racontez-nous dix situations réelles de votre travail, sans aucune donnée de client. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.livrer, kind: 'Livrer', name: 'Livrer une application sans la casser' },
      { href: L.cahier, kind: 'Avant', name: 'Le cahier des charges d’une application' },
      { href: L.audit, kind: 'Comprendre', name: 'Audit de code : garder, réparer ou réécrire' },
      { href: L.publier, kind: 'Publier', name: 'Google Play et App Store, étape par étape' },
      { href: L.roles, kind: 'Droits', name: 'Qui voit quoi, qui modifie quoi' },
      { href: L.maj, kind: 'Ensuite', name: 'Mettre à jour une application mobile' },
    ] },
  },
  en: {
    kind: 'Management, team, founders · Test before you accept, filled example, acceptance report · Algeria · 2027',
    title: 'User acceptance testing (UAT) for an app in Algeria (2027): a filled example to test an application before you say yes',
    dek: 'You are told that the application is ready. You are asked to “test and confirm”. Here is what to run, how to write it down, on which phones, and what to answer on the day.',
    publishedAt: 'December 2026', readTime: '38 min read', author: 'Symloop', about: ['User acceptance testing', 'UAT test cases example', 'Acceptance test plan', 'Acceptance report', 'How to test a mobile app before launch', 'Test cases', 'Testing a web application'],
    intro: [
      `**User acceptance testing means running, yourself, a written list of real situations in the software before you accept it, with the expected result written next to each one.** A line passes or fails; whatever fails is noted with a proof, then run again after the fix.`,
      `**In French, this list is called a “cahier de recette”.** On this page we call it the test notebook. You do not need to know how to code: you need to know your own work.`,
      `This page is written for three people. The manager who receives a piece of software and has to give an answer. The person on the team who is told “test it and let us know”. And the founder of a project, alone in front of a finished application, who does not know where to start.`,
      `**Two notes, once only.** The distribution business and its application, the thirty-six defects, the ten people, the twenty-seven issues, the sixty lines, the forty users and all the counts are constructed examples, not measurements. And the official pages quoted here were read on 29 December 2026: they may change.`,
    ],
    sections: [
      { heading: 'On Thursday, everybody said yes', body: [
        `The scene is constructed for the example. A distribution business receives its new ordering application. On a Thursday afternoon, everybody meets. An order is created. It appears. The total is right. People nod, and someone says yes.`,
        `On Sunday morning, two sellers sell the same last box. An order is cancelled when it has already been prepared. A customer returns three items out of ten. A phone loses its network in the middle of a delivery.`,
      ], after: [
        `None of this had been tried on Thursday. **Nobody did a bad job: nobody had written the list.**`,
        `Imagine a new bridge. Walking across it proves that it exists. Before you open it to everybody, you drive loaded lorries onto it and measure how far it bends. The ribbon comes after. **Thursday’s demonstration was a walk. The acceptance test is the lorries.**`,
        `Seven ideas hold this page together. The team that builds already knows the normal case: bring your bad mornings. A line without an expected result is a walk. Your best tests are already in your drawers. The people who will use the tool must hold it in their own hands. An issue without steps cannot be fixed. A fix can break something else. And there are four honest answers, not one.`,
      ] },
      { heading: 'What the test notebook lets you do', body: [
        `A test notebook fits in a spreadsheet or on paper. Once it is filled in, it does four things for you.`,
      ], list: [
        `**Decide on facts.** How many lines were run, how many pass, which ones fail.`,
        `**Show.** The team that builds sees the same thing as you, in the same order.`,
        `**Run it again.** After a fix, you repeat the same line with the same data.`,
        `**Keep a record.** Six months from now, you will know what was tried, and by whom.`,
      ], after: [
        `**A defect found together before opening is good news.** That is what the day is for. It says nothing against the person who built the software, or the person who found the defect.`,
        `This page is about your own test. How the team delivers without breaking things is in [delivering an application](${L.livrer}). What to write before building is in [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The words you are going to hear', body: [
        `Seven terms come back in meetings. Here is what they mean on this page.`,
      ], list: [
        `**The acceptance test.** The moment when you try the software to decide whether you accept it.`,
        `**The test notebook.** The list of lines to run, with the expected result and the result seen.`,
        `**The test case.** One line of the notebook: a start, an action, a result.`,
        `**The acceptance test plan.** The page that organises it all: which lines, who, when, on which devices, and what will not be tested.`,
        `**The acceptance report.** The document of one or two pages that says what was run, what was seen and what was decided. In French: “PV de recette”.`,
        `**Verifying and validating.** The team that builds verifies: “did we make what was written?” You validate: “does this serve our work?” Both are needed.`,
        `**The pilot.** A small team, or a single depot, that uses the tool for real before the others.`,
      ], after: [
        `**If another word stops you, ask for an example, not a definition.** Twelve technical words are explained further down.`,
      ] },
      { heading: 'Which lorries do you drive across?', body: [
        `Back to the distribution business. Suppose its application contains thirty-six defects. Some show up when a single family of situations is run. Others need two families together: cancelling an order while the network is cut, for example.`,
        `**Tick the families you run before opening,** and watch the deck of the bridge.`,
      ], visual: 'familles', after: [
        `On Thursday, only one family went across: the ordinary day. It shows 3 defects out of 36. The other 33 are waiting for a customer, a seller or a driver. Add the mistake, and you see 9.`,
        `**Nine defects only show when two families are on the bridge together.** That is why all six matter, and why you finish by mixing them.`,
        `**And with all six, two remain.** A test shows defects. It never proves that none is left. A page of the British government about testing puts it another way: you need simulations of both normal and unusual conditions ([the page](${L.govtest})).`,
      ] },
      { heading: 'The six families, with three lines each', body: [
        `Take one sheet per family. Three lines are enough to start.`,
      ], list: [
        `**An ordinary day.** Create an order of three items. Prepare it. Deliver it and have it signed.`,
        `**The mistake.** Type 100 instead of 10. Press the back button halfway through. Press “Confirm” twice.`,
        `**Two people at the same moment.** Two sellers take the last box. Two employees change the same address. A seller edits an order while it is being prepared.`,
        `**The network that goes.** Cut the network before confirming. Cut it while sending. Bring it back after three deliveries.`,
        `**Who sees and does what.** The storekeeper opens an order: can they see the prices? The seller looks for a colleague’s customers. A person who has left tries their old account.`,
        `**The evening.** Is the day’s total the one you get by hand? Does a cancelled order leave it? Is a return of three items out of ten counted only once?`,
      ], after: [
        `**Then mix them.** A return, with no network, entered with the wrong quantity: that is a real bad morning. A mixed line is worth running once each family has passed on its own.`,
      ] },
      { heading: 'Who writes the lines, and who runs them', body: [
        `**The person who does the work writes the lines.** Not the person who ordered the software, nor the one who built it. They know the exceptions, because they live with them.`,
      ], list: [
        `**Sales** writes the orders, the discounts and the difficult customers.`,
        `**The depot** writes the preparation, the shortages and the returns.`,
        `**Delivery** writes the network, the rain, the signature and the address nobody can find.`,
        `**The office** writes the totals, the corrections and the end of the month.`,
        `**Management** writes what nobody must be able to do.`,
      ], after: [
        `**To run them, one rule: everybody holds the device themselves.** If the project leader presses the buttons for the storekeeper, you are testing the project leader.`,
        `Also ask one person to run the lines of another trade. If they do not understand a line, the line needs rewriting.`,
      ] },
      { heading: 'Thirty lines in one hour: open eight drawers', body: [
        `You have nothing to invent. Your best lines have already happened. Bring three people together, with last month’s incidents on the table, and open eight drawers.`,
      ], preOrdered: [
        `**The orders that came back.** Why, and how many items out of how many?`,
        `**The corrected invoices.** What was wrong, and who noticed?`,
        `**The evening’s differences.** A day when the till, the stock or the total did not match.`,
        `**The customer calls.** The last three unhappy calls, told exactly as they happened.`,
        `**The exceptions given by management.** “For this customer, we accept it.” Write for whom, and up to what limit.`,
        `**The end of the month.** What you do on that day and on no other.`,
        `**A new person’s first day.** Where did they go wrong? What did they ask three times?`,
        `**The forbidden things.** What some people must not see, change or delete.`,
      ], after: [
        `**Four lines per drawer make 32 lines.** Write them down first as they come. You will put them in shape afterwards.`,
        `If you have [a specification](${L.cahier}), open it too: every sentence that starts with “the user can” is a line to run. And every [rule with its exceptions](${L.metier}) gives several.`,
      ] },
      { heading: 'A good line has seven parts', body: [
        `**A line without an expected result is not a test: it is a walk.** Here are the seven parts, in the order of the columns.`,
      ], preOrdered: [
        `**The start.** What already exists: the customer, the product, the quantity in stock, the account used.`,
        `**The action.** What the person does, in order, with the exact values.`,
        `**The expected result.** What must be seen at the end. A number, a message, a status. Written before the run.`,
        `**Who.** The role, then the person’s name.`,
        `**On what.** The device, and the version of the application.`,
        `**The result seen.** Pass or fail. Nothing in between.`,
        `**The proof.** A screen capture, an order number, a time.`,
      ], after: [
        `There is a simple frame for the first three parts: “given”, “when”, “then”. It comes from Gherkin, a language used to write examples that can be checked. Its documentation asks for an outcome that can be observed, such as a message or a screen, and not one hidden deep inside the system ([the page](${L.gherkin})).`,
        `**Given** that 10 boxes are left, **when** a seller orders 12, **then** the application refuses and shows “10 left”.`,
      ] },
      { heading: 'The same check, written in four ways', body: [
        `In our example, the application contains one real defect: it accepts an order larger than the stock. The same check is given to ten people, written in four different ways.`,
        `**Choose a wording, and see what the ten people conclude.**`,
      ], visual: 'mots', after: [
        `“Test the orders”: 4 say “pass”, 1 says “fail” for another reason, 5 ask what to look at. Nobody finds the defect. “Create an order and check that it works”: 8 say “pass”, and a single person finds it.`,
        `“Order 12 boxes when 10 are left”: 4 people find it, 3 say “pass”, 3 hesitate. The application accepts, and the line does not say whether that is normal. With the start, the action, the expected result and the person who runs it: all 10 find it, and the line can be rerun tomorrow in exactly the same way.`,
        `**The difference is not length, it is precision.** The second and third wordings are almost the same size. One lets 1 person find the defect, the other 4.`,
      ] },
      { heading: 'UAT test cases: a filled example', body: [
        `Here are the first fourteen lines of the distribution business’s notebook. Everything in it is invented. The order matters: whatever carries money and stock comes first.`,
        `**The start is the same for every line, unless the line says otherwise.** Products: blue box, price 100, stock 10; green box, price 50, stock 100. Customers: “Trial Grocery”, no discount; “Trial Café”, with a 10% discount. This data is put back in place before each line.`,
      ], preOrdered: [
        `**Ordinary order.** Action: 3 blue boxes and 2 green ones for Trial Grocery. Expected: total 400; stock 7 and 98. Who: seller, on a phone. Seen: pass.`,
        `**Total with a discount.** Action: 4 blue boxes for Trial Café. Expected: 400, then a discount of 40 on its own line, total 360. Who: seller. Seen: pass.`,
        `**Too many ordered.** Action: 12 blue boxes. Expected: refusal, message “10 left”, stock still at 10. Who: seller. Seen: fail, the order is accepted and the stock shows −2. Capture attached.`,
        `**Last box.** Start: 1 blue box is left. Action: two sellers confirm at the same moment. Expected: one order accepted, the other refused with a message, stock at 0. Who: two sellers, two phones. Seen: pass.`,
        `**Stock after a cancellation.** Action: order 3 blue boxes, prepare them, then cancel. Expected: stock back to 10, order marked “cancelled” at the depot. Who: seller and storekeeper. Seen: pass.`,
        `**Return of 3 items out of 10.** Start: 10 green boxes delivered, total 500. Action: take 3 back. Expected: credit of 150, green stock at 93. Who: driver, then office. Seen: pass.`,
        `**Double press.** Action: press “Confirm” twice, very quickly. Expected: one order only. Who: seller. Seen: pass.`,
        `**Impossible quantities.** Action: enter 0, then −1, then letters. Expected: a clear refusal each time, no order created. Who: seller. Seen: pass.`,
        `**End of the day.** Start: three orders delivered, of 400, 360 and 500, and a credit of 150. Action: open the day’s total. Expected: 1,110. Who: office, on a computer. Seen: pass.`,
        `**Invoice number.** Action: create two invoices one after the other, from two computers. Expected: two different numbers, in order. Who: office. Seen: pass.`,
        `**Back button.** Action: fill in half an order, go back, open it again. Expected: nothing is sent, and the entry is either restored or dropped with a clear message. Who: seller. Seen: fail, the screen is empty and says nothing.`,
        `**A colleague’s order.** Action: with your own account, open the link to another seller’s order. Expected: access refused. Who: seller. Seen: pass.`,
        `**Order with no network.** Action: airplane mode, 2 green boxes for Trial Grocery, confirm, then bring the network back. Expected: the screen says “waiting”, then the order is sent once only. Who: seller, outdoors. Seen: pass.`,
        `**Message to the customer.** Action: confirm an order of 400. Expected: a single message, on the test phone, with the right name and the right total. Who: office. Seen: pass.`,
      ], after: [
        `**Twelve pass, two fail. That is a good day.** Line 3 would have sold boxes that do not exist. A seller found it, on an invented order.`,
        `Notice the amounts: 100, 50, 10%. You must be able to check every result in your head.`,
      ] },
      { heading: 'The empty template, ready to copy', body: [
        `One row per situation, one column per part. In a spreadsheet, paste these ten titles into the first row.`,
      ], preOrdered: [
        `**No.** It never changes, even if the line is deleted.`,
        `**Title.** A few words, without the word “test”.`,
        `**Start.**`,
        `**Action.**`,
        `**Expected result.**`,
        `**Who runs it.**`,
        `**Device and version.**`,
        `**Pass or fail.**`,
        `**Proof, and number of the issue.**`,
        `**Date of the next attempt.** Empty when the line passes.`,
      ], after: [
        `**Never fill in the “expected” column after the run.** Your memory would agree with the screen.`,
      ] },
      { heading: 'The acceptance test plan: one page, not a folder', body: [
        `You have lines. You still have to say which ones, in what order, and where you stop. How many do you need? **As many as you have situations that would cost you dearly on a Sunday morning.** The business in the example has sixty. A small application can start with twenty.`,
      ], list: [
        `**Money and stock lines first.** If the day is cut short, they have been run.`,
        `**Then what everybody does.** Sign in, search, create, change.`,
        `**Then what is rare and serious.** Delete, refund, close an account.`,
        `**Then the mixtures.** Two families at once.`,
        `**What will not be tested.** Write it down. “The payroll module is not included” avoids a surprise.`,
        `**The stopping rule.** For example: “If a stock line fails, we stop, we write it down, we call.”`,
      ], after: [
        `If you are also ordering a website, a shorter acceptance list already exists, page by page, in [the specification of a website](${L.cahiersite}).`,
      ] },
      { heading: 'The test data: invented, and easy to add up', body: [
        `Your real data has no place in a test. A name, an address or a phone number can leave in a message, a capture or a file. **Invent customers who look like yours.**`,
      ], list: [
        `**Ten invented customers.** One very long name, one name in Arabic, two almost identical names, one customer without a full address.`,
        `**Ten products.** One with zero stock, one with a stock of one, one sold by weight, one whose name is too long for its line.`,
        `**Round prices.** 100, 50, 10. You must be able to work out the right total in your head.`,
        `**One account per role, and one per person.** If everybody uses the same account, you will never know who did what, or whether the permissions work.`,
        `**A test phone number and address,** to receive the messages that the application sends.`,
        `**A copy of the start.** A button, or a request to the team, that puts the data back as it was at the beginning.`,
      ], after: [
        `Bringing your real files across is another job, with its own rehearsal: [moving your data](${L.donnees}).`,
      ] },
      { heading: 'The test environment: a copy that disturbs nobody', body: [
        `You do not test on the tool that customers are using. Ask for a separate copy, and check five things before the first line.`,
      ], preOrdered: [
        `**It is marked.** A coloured “TEST” banner, visible on every screen.`,
        `**It sends nothing to real people.** No SMS, no e-mail, no notification. Send a message to your own test number to see it.`,
        `**It takes no money.** If the application takes payments, ask to see the test mode.`,
        `**It carries a version number.** Write it down. An issue without a version loses half its value.`,
        `**It does not change during the day.** Corrections wait until the lines are finished. Otherwise, two people are testing two different pieces of software.`,
      ], after: [
        `**Do this check the day before, not that same morning.** A day when eight people are waiting for a password is lost for everybody.`,
      ] },
      { heading: 'On which phones?', body: [
        `In the meeting room there are two fine phones and a good connection. Your users have something else. In the example there are forty of them, in ten different situations.`,
        `**Tick the devices you can borrow for an hour.** One small car is one person. It takes on its colour when every particular feature of their device has been tried at least once.`,
      ], visual: 'appareils', after: [
        `With a recent Android phone and an iPhone, the situation of 13 people out of 40 has been seen. That leaves 27. The most useful device to add is not a more expensive one: it is a phone set in Arabic. The count goes up to 19.`,
        `With all seven, all 40 have been seen once. **Seen once does not mean free of defects.** It is a reasonable minimum.`,
        `**How do you find out your own list? Ask.** One message is enough: “Which phone do you have, in which language, and is there any space left on it?” Google also advises testing on a small number of representative devices, without trying to have them all ([the page](${L.quality})).`,
      ] },
      { heading: 'How to test a mobile app before launch, in twelve checks', body: [
        `Take a line that passes, for example “Ordinary order”. Run it again with one twist added. **The expected result does not change: nothing is lost, nothing is counted twice.**`,
      ], preOrdered: [
        `**A call comes in halfway through.** Answer, hang up, come back.`,
        `**Airplane mode,** just before you confirm.`,
        `**Battery saver** on, then a complete order.`,
        `**The back button,** on every screen.`,
        `**Rotation** of the screen while typing.`,
        `**Large text,** in the phone’s settings. Can the buttons still be read?`,
        `**Refuse the camera or the location.** Does the application explain, and can you carry on?`,
        `**A phone that is almost full.** Take a photo in the application.`,
        `**The update** over the previous version, with an order already started.`,
        `**A notification touched** when the application is closed. Does it open the right screen?`,
        `**Switch from Arabic to French,** then back. Does the direction of the screens follow?`,
        `**Uninstall, then reinstall.** What do you find after signing in?`,
      ], after: [
        `Several of these checks appear in the quality tests that Google publishes for Android: causing an interruption such as a call or a notification, changing the state of the network, rotating each screen, refusing a permission ([the page](${L.quality})).`,
        `To go further on one subject: [the offline application](${L.horsligne}), [notifications](${L.notif}), [the update](${L.maj}) and [the application that closes by itself](${L.plante}).`,
      ] },
      { heading: 'How the application reaches your phones before the public', body: [
        `The application is not in the stores yet, and you need it in your hands. Apple and Google each have a route for this. Here is what their pages said on 29 December 2026.`,
      ], list: [
        `**iPhone: TestFlight.** Up to 100 internal testers, who are users of the App Store Connect account, and up to 10,000 external testers. A build can be tested for up to 90 days. For external testers, the build may go through a review by Apple ([the page](${L.testflight})).`,
        `**Android: the internal test.** Quick distribution to up to 100 testers, for the first checks ([the page](${L.playtracks})).`,
        `**Android: the closed test.** A wider group that you choose, through lists of e-mail addresses or a Google group.`,
        `**Android: the open test.** The test version becomes visible on Google Play, and anyone can join.`,
        `**One point to know early.** For a personal developer account created after 13 November 2023, Google asks for a closed test with at least 12 testers opted in for 14 days in a row, before you can apply for production ([the page](${L.play12})).`,
      ], after: [
        `**Your testers and your lines can serve twice:** for this test requested by Google, and for your own acceptance. The rest of the road to publication is in [publishing an application](${L.publier}).`,
      ] },
      { heading: 'Testing a website or a web application', body: [
        `A website opens everywhere, so it is tested everywhere. Start with the phone, in one hand.`,
      ], preOrdered: [
        `**The phone first.** Read, search and buy without zooming in with two fingers.`,
        `**The form, right to the end.** Send it, then check that it has arrived, with the right person, with every field. A “Thank you” on the screen does not prove that anything was received.`,
        `**The links.** Every link in the menu, the footer and the buttons. Does the phone number start a call?`,
        `**The keyboard.** On a computer, move forward with the Tab key. Can you always see where you are? Can you confirm?`,
        `**The size of the buttons.** Rule 2.5.8 of WCAG 2.2 asks for a target of at least 24 by 24 CSS pixels, with exceptions ([the page](${L.target})). The thumb of a person in a hurry is a good judge too.`,
        `**Text at 200%.** Nothing should disappear or overlap.`,
        `**The slow connection.** Leave the Wi-Fi, walk to the place where the network is weak, and place an order again.`,
        `**Two browsers at least,** including the one on the old computer at the counter.`,
      ], after: [
        `For a web application with accounts, add: two tabs open on the same order, a session left open all night, and a link shared with someone who is not signed in.`,
      ] },
      { heading: 'Speed, with your own quantities', body: [
        `With ten products, everything is fast. **Ask for the test copy to hold your real quantities, with invented data.** The number of products, of customers, of orders in a year.`,
      ], list: [
        `**Search for a product** by its first three letters, in the full list.`,
        `**Open the most active customer,** the one with hundreds of orders.`,
        `**Produce the monthly report.** Does the screen say that it is working, or does it look frozen?`,
        `**Have ten people confirm in the same minute.** Count the orders at the end: ten, not nine and not eleven.`,
      ], after: [
        `**Write the expected speed as a line.** “The search answers before the customer on the phone repeats their sentence” is clearer than “must be fast”. Add a number of seconds, measured at your own counter.`,
      ] },
      { heading: 'Permissions: try what you must not be able to do', body: [
        `A permissions test works the other way round. The line passes when the application says no.`,
      ], list: [
        `**The storekeeper looks for a price.** On the screen, in the export, in the printed document.`,
        `**The seller opens somebody else’s order,** through the search, then through a copied link.`,
        `**The employee deletes an invoice.** Is the button missing, or only greyed out? What happens if they insist?`,
        `**A person leaves the team.** Their account is closed while they are signed in. What can they still do?`,
        `**Someone changes a price.** Can you find who, when, and the old value?`,
      ], after: [
        `The table of roles to write before these tests is in [roles, permissions and log](${L.roles}). A permissions test run by the team is not a security audit: it is a first look, and a useful one.`,
      ] },
      { heading: 'Testing an AI function: fifty questions, written beforehand', body: [
        `An AI function can answer correctly today and differently tomorrow. A single question therefore tells you almost nothing. **Prepare fifty real questions, with the expected answer written before you ask them.**`,
      ], list: [
        `**Thirty everyday questions,** in your customers’ own words: spelling mistakes, Arabic, French, Darija, abbreviations.`,
        `**Ten difficult questions,** where two documents contradict each other, or where the answer changed this month.`,
        `**Ten questions to which the tool must say “I do not know”.** A product you do not sell, a price that does not exist, a promise nobody made.`,
        `**Record three states:** right, wrong, “does not know”. A wrong answer given with confidence is the most serious.`,
        `**Ask for the source.** Which document did the tool use? Open it.`,
      ], after: [
        `**Understanding of Darija is measured with your sentences, not with a promise.** Ask the fifty questions again after every change of document or setting, and compare the counts.`,
        `Decide as well what happens when the tool does not know: which person takes over? See [our AI systems](${L.ai}).`,
      ] },
      { heading: 'The one-page sheet to prepare the day', body: [
        `Fill in these ten lines the day before. They fit on one sheet, on the wall of the room.`,
      ], preOrdered: [
        `**What.** The name of the application and the version number.`,
        `**Who.** One person per role, with their name. And one person from the team that builds, to answer questions, not to test.`,
        `**Where.** A room, and a place where the network is weak: the depot, the street, the van.`,
        `**Accounts.** One per person, tried the day before.`,
        `**Data.** The invented customers and products, put back to the start.`,
        `**Devices.** The list, with the chargers.`,
        `**Order of the lines.** Money and stock first. The mixtures at the end.`,
        `**Who writes.** A single person keeps the list of issues.`,
        `**The breaks.** A tired person presses “pass”.`,
        `**The end.** The time when you stop testing, and the time when you decide.`,
      ], after: [
        `**Start by saying one sentence out loud:** “We are looking for what is wrong in the software, not in a person.” Those who test will dare to speak, and those who built will be able to listen.`,
      ] },
      { heading: 'The issue that can be fixed', body: [
        `“It does not work” is true, and nobody can do anything with it. Mozilla publishes a guide to reporting a defect in its software. It calls the steps to reproduce “the most important part of any bug report” ([the page](${L.bug})). The guide also asks for one report per problem, and for facts to be kept apart from guesses.`,
        `**A poor report:** “The stock is wrong, look at it again, urgent!!!” The good one takes eight lines. It is line 3 of our example.`,
      ], preOrdered: [
        `**Title.** An order for 12 boxes is accepted when 10 are left.`,
        `**Steps.** Seller account. Open “New order”. Choose Trial Grocery. Add the blue box, quantity 12. Press “Confirm”.`,
        `**Expected.** A refusal, with the message “10 left”.`,
        `**Seen.** The order is created. The stock shows −2.`,
        `**Repeats.** Yes, three times out of three.`,
        `**Device and version.** Recent Android phone, in French, test version 1.4.`,
        `**Date and time.** Tuesday, 10:20.`,
        `**Proof.** Two captures: the order, then the stock.`,
      ], after: [
        `**One issue per card.** Put two problems on the same card, and one of them will be forgotten.`,
        `If you cannot make the problem happen again, write it down anyway, with the exact time and what you were doing. The time lets the team search the technical log.`,
      ] },
      { heading: 'Three levels of severity, not ten', body: [
        `The question is not “is it annoying?” but “can we work on Sunday?”.`,
      ], list: [
        `**It stops the work.** There is no other way. The seller cannot sell, or the money and the stock become wrong.`,
        `**It slows the work, but there is a workaround.** It can be done another way, and the workaround is written down. “Print from the computer in the meantime.”`,
        `**It is a detail.** A colour, a word, an alignment. Everybody can work.`,
      ], after: [
        `**Severity says what it does. Priority says when it will be dealt with.** A spelling mistake in your company’s name is a detail, and it may well come first.`,
        `Let the person who does the work choose the severity, and let the team that builds say what the fix involves. If they disagree, run the line again together.`,
      ] },
      { heading: 'Twenty-seven issues, four honest answers', body: [
        `The day is over. In the example there are 27 issues: 5 stop the work, 12 slow it down but have a workaround, 10 are details. Twenty-four people are due to start on Sunday: ten at the North depot, eight at the South depot, six on the road.`,
        `**Choose an answer, and see who starts, and with what.**`,
      ], visual: 'reponses', after: [
        `Yes to everything: all 24 people start, meet the 5 blockers, and the 27 issues stay in the heads of those who saw them. Yes, with the issues written and dated: the same 24 people, the same 5 blockers, but the 27 issues each have a card and a date.`,
        `Yes for the North depot first: 10 people start, with 1 blocker instead of 5, and 14 keep the old tool. Not yet: nobody meets a blocker, and nobody gains anything either.`,
        `**No answer is always the right one.** A single blocker can be reason enough to wait. Five blockers in a part that nobody uses this month can be discussed. Look at your table, then decide. Only one thing helps nobody: saying yes without writing anything down.`,
      ] },
      { heading: 'The acceptance report, filled in, ready to copy', body: [
        `The acceptance report sums up the day on one page. It is a shared memory. Here is the one from the example. The business, the roles and the dates are invented.`,
      ], preOrdered: [
        `**Subject.** Ordering application, test version 1.4.`,
        `**Date and place.** Tuesday 8 December, office and North depot.`,
        `**People present.** Two sellers, a storekeeper, a driver, a person from the office, management, a person from the team that built it.`,
        `**What was run.** 60 lines planned, 60 run, on five devices. List attached.`,
        `**Result.** 38 lines pass, 22 fail.`,
        `**Issues.** 27 cards: 5 stop the work, 12 slow it down, with a written workaround, 10 are details. Each card carries a name and the date of the next attempt.`,
        `**What was not run.** The payroll module, and printing on the old printer.`,
        `**Decision.** Yes for the North depot, on Sunday, once blocker no. 12 has been fixed and run again. The other teams keep the old tool.`,
        `**Next date.** The following Tuesday: fixes, then another round.`,
        `**Signatures,** with each person’s role, and a copy for each party.`,
      ], after: [
        `**More issues than failed lines is normal:** one line can show two of them, and people also notice things in passing.`,
        `**This page only describes what the document contains.** What signing it changes, for a payment or an obligation, depends on your contract: ask a lawyer before you sign.`,
      ] },
      { heading: 'Fix, then drive across again', body: [
        `The fixes arrive. You rerun the lines that had failed, and they pass. **One risk remains: a fix can break something else.** In the example, four deliveries of fixes follow one another, and seven things that worked stop working. Each one can be seen from one particular line of the notebook.`,
        `**Slide the number of old lines that you rerun each time.** The notebook is in order: money and stock first.`,
      ], visual: 'rejeu', after: [
        `No line rerun: all 7 reach the customers. Six lines: 3 are seen the same day, 4 reach the customers, for 24 lines rerun in all. Thirteen lines: 5 seen, for 52 lines. Twenty lines: 6 seen, for 80 lines.`,
        `**The seventh is on line 37.** Rerunning twenty lines does not show it. Every short list has an edge, and it is better to know where it is.`,
        `**Choose your ten to fifteen lines, write them down, and always rerun the same ones.** Add a line each time a customer finds something before you do.`,
      ] },
      { heading: 'The team’s tests and yours', body: [
        `A good team has its own tests, some of which run by themselves at every change. Ask to see them. They do not replace yours, and yours do not replace theirs.`,
      ], list: [
        `**The team knows how it is built.** It checks that each piece does what was written.`,
        `**You know how the work is done.** You check that the whole thing is useful, on a bad morning, with one hand full.`,
        `**What is worth automating:** the lines you rerun at every delivery, with an exact result. A total, a stock, a refusal.`,
        `**What stays manual:** is it clear, does it take too long, does the new person understand?`,
      ], after: [
        `**Give your notebook to the team at the beginning, not on the last day.** A line known while building avoids a defect. The same line, discovered on Thursday, calls for one more fix.`,
        `How these tests are organised on the team’s side is in [delivering an application without breaking it](${L.livrer}).`,
      ] },
      { heading: 'The first week after opening', body: [
        `The ribbon is cut. The real cars arrive, and they do not read your notebook. Prepare the week as if it were one more line.`,
      ], preOrdered: [
        `**Start on a quiet day,** with one group, if your business allows it.`,
        `**Keep the old tool alongside.** The same small number of orders in both, and a comparison in the evening.`,
        `**One person to call.** One name and one number, written on the wall. Not a group chat of forty people.`,
        `**The evening check.** Three numbers: orders, money, stock. The tool’s figures and the ones you count by hand.`,
        `**A line for going back.** Before opening, write down what would make you return to the old tool. For example: “The stock is wrong two evenings in a row.”`,
        `**The issues continue,** on the same cards, with the same three levels.`,
        `**A date to stop the old tool.** Two tools for ever means two versions of the truth.`,
      ], after: [
        `**Thank the first person who reports a problem, in front of the others.** You will hear about the next ones.`,
      ] },
      { heading: 'Ten mistakes of a test day', body: [
        `They are human. Knowing them is enough to avoid repeating them.`,
      ], preOrdered: [
        `**Only management tests.** Management knows the goal, not the everyday tasks.`,
        `**Everybody on the same account.** The permissions are never tried.`,
        `**No written expected result.** Everybody gives an opinion, and nobody is wrong.`,
        `**The office’s good Wi-Fi.** The lorry does not have it.`,
        `**Issues as voice messages in a group.** Nobody can find them on Tuesday.`,
        `**Ten products in the list.** The real catalogue arrives on opening day.`,
        `**The person who built it holds the mouse.** They know the right path by heart. Your colleagues, on their first day, do not.`,
        `**Fixing while testing.** By noon, nobody knows which version is on the screen.`,
        `**Rerunning only what was fixed.** The rest may have changed.`,
        `**Saying yes because it is late.** A decision can wait until the next morning.`,
      ] },
      { heading: 'Your software has been open for months, with no notebook', body: [
        `It is not too late, and there is nothing to regret. Start with ten lines, this week.`,
      ], preOrdered: [
        `**Take the last five problems** that somebody had to fix by hand.`,
        `**Add five money and stock lines.** An order, a discount, a cancellation, a return, an evening total.`,
        `**Write the expected result,** and have two people read it. If they disagree, you have just found a rule that was not written anywhere.`,
        `**Run them on the test copy.** If there is none, that is your first request.`,
        `**Rerun them before every update.** And add a line for each new surprise.`,
      ], after: [
        `If the lines show that every change breaks something else, the question becomes wider. It has its own page: [the code audit](${L.audit}).`,
        `And if you have not built anything yet, it is not software you need to test but an idea: [testing an app idea](${L.idee}).`,
      ] },
      { heading: 'Twelve words for the technical reader', body: [
        `One sentence per word, so that you can follow the meeting.`,
      ], list: [
        `**UAT, user acceptance testing.** The test run by the people who will use the tool. In French: “recette”.`,
        `**Regression.** Something that worked and no longer works after a change.`,
        `**Smoke test.** A few very short checks, to find out whether the version is worth testing.`,
        `**Staging.** The test copy, close to the real tool.`,
        `**Fixture.** The invented customers and products, put back to the start before a test.`,
        `**Severity.** What the problem prevents.`,
        `**Priority.** When it will be dealt with.`,
        `**Edge case.** Zero, one, the maximum, the last day of the month.`,
        `**Build.** One precise version of the application, with its number.`,
        `**Release candidate.** The version you intend to open, if nothing important is found.`,
        `**Exploratory test.** A person searches freely, without a list, and notes what they do. Useful after the lines, not instead of them.`,
        `**Definition of done.** What must be true for a piece of work to be called finished. The Scrum Guide speaks of a formal description of the state of the product when it meets the quality required ([the page](${L.scrum})).`,
      ] },
      { heading: 'The best companies to develop an application in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date it was read. **They did not check how each one organises an acceptance test.** Here is where to look, and then what to ask.`,
      ], list: [
        `**An application, on any platform:** the [application development companies](${L.apps}).`,
        `**Management software made to measure:** [custom software development](${L.sm}).`,
        `**A mobile application:** the [mobile development companies](${L.mobiles}).`,
        `**A website:** the [website design agencies](${L.agences}).`,
        `**A wider view:** the [IT companies](${L.infos}).`,
      ], after: [
        `Then six questions about acceptance, for all of them, ours included. **Listen above all for a precise answer.**`,
      ], ordered: [
        `**“Will we have a separate test copy, and from when?”**`,
        `**“Can we give you our test lines before you begin?”**`,
        `**“Where are the issues written, and who can see the list?”**`,
        `**“What do you rerun on your side after each fix?”**`,
        `**“How will the application reach our phones before publication?”**`,
        `**“What does the contract say about issues still open when we accept?”** Have a lawyer read the answer.`,
      ] },
      { heading: 'Symloop, and your test lines', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS products and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**Are you preparing an application? Bring ten test lines to the first conversation.** They describe your need better than a long presentation. Four points to know.`,
      ], list: [
        `**A written scope before starting.** It is the natural source of your lines: each sentence of the scope can become a situation to run.`,
        `**A demonstration every two weeks.** You can run your lines there as the work advances, instead of discovering everything at the end.`,
        `**The code and the accounts in the client’s name.** If you want another rule, have it written into the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `If one point of the acceptance test matters to you, such as the test copy, the number of rounds or the follow-up of issues, ask for it to be written into the scope before the start. See [software development](${L.soft}) and [mobile applications](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about user acceptance testing', faq: [
        { q: 'What is user acceptance testing?', a: `It is the test you run yourself, in the software, before you accept it, from a written list of real situations. Each line gives the start, the action, the expected result, the person who runs it and the device. It passes or it fails. A failure becomes an issue with a proof, then the line is rerun after the fix.` },
        { q: 'What is the difference between a test notebook and a specification?', a: `The [specification](${L.cahier}) says what you want, before building. The test notebook says how you will see that it is there, before accepting. One feeds the other: each request in the first can give one or more lines in the second.` },
        { q: 'Who should write the acceptance test cases?', a: `The people who do the work: sales, depot, delivery, office. Management adds what is forbidden. The team that builds can read and complete the list. A single person keeps the file, so that the numbers and the words stay the same.` },
        { q: 'How many lines do you need?', a: `As many as you have situations that would cost you dearly if they failed. Our constructed example has 60. For a small application, start with twenty: five about money, five about mistakes, five about permissions, and five real bad mornings. Add one for each surprise.` },
        { q: 'Do you have an example of a test case for a mobile app?', a: `Yes. Start: 10 boxes left, seller account, phone in airplane mode. Action: order 2 boxes, confirm, then bring the network back. Expected: the screen shows “waiting”, the order is sent once only, and the stock goes down to 8. Fourteen filled lines are further up.` },
        { q: 'What is an acceptance report?', a: `It is the document that sums up the test: version, date, people, lines run, passed and failed, issues with their owner and date, then the decision. A filled template is further up. Its effect depends on your contract: ask a lawyer before you sign it.` },
        { q: 'Can you accept with issues?', a: `It is one of the four answers. Write down each issue, its severity, the possible workaround, the person who follows it and the date of the next attempt. Check what your contract provides for. If an issue stops one team’s work, consider starting with another team.` },
        { q: 'How long should you test?', a: `Count in lines, not in days. The test is finished when the planned lines have been run, the failures have been fixed and rerun, and your short list still passes. If time runs out, cut the details, never the money, the stock or the permissions.` },
        { q: 'Can the tests of the team that builds replace mine?', a: `No, and the reverse is true as well. The team checks that the software does what was written. You check that it serves your work, with your exceptions and your devices. Ask to see its tests, and give it your lines early.` },
        { q: 'Should you test with real customers?', a: `Not for the acceptance test. Use invented customers, on a test copy that sends nothing to real people. Afterwards, a pilot with a small team lets you see real days, with the old tool still alongside.` },
        { q: 'How do you test an app on iPhone and Android before publication?', a: `On iPhone, with TestFlight: up to 100 internal testers and 10,000 external ones, 90 days at most per build. On Android, with the internal, closed or open tests of Google Play. The team sends an invitation, and you install the test version on your own phone.` },
        { q: 'What should you do when a fix breaks something else?', a: `Record it as a normal issue, with its steps. Then add the line that showed it to your short list, the one you rerun after every delivery. In our constructed example, rerunning 13 lines out of 60 shows 5 of the 7 things that had broken.` },
      ] },
    ],
    pullQuotes: [
      { after: 7, text: 'A line without an expected result is a walk.' },
      { after: 14, text: 'The office Wi-Fi does not ride in the lorry.' },
      { after: 25, text: 'The ribbon comes after the lorries.' },
    ],
    cta: { eyebrow: 'Ten lines to start with', title: 'Which bad morning do you want to avoid?', body: 'Tell us ten real situations from your work, without any customer data. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Scope written before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.livrer, kind: 'Deliver', name: 'Delivering an application without breaking it' },
      { href: L.cahier, kind: 'Before', name: 'The specification of an application' },
      { href: L.audit, kind: 'Understand', name: 'Code audit: keep, repair or rewrite' },
      { href: L.publier, kind: 'Publish', name: 'Google Play and the App Store, step by step' },
      { href: L.roles, kind: 'Permissions', name: 'Who sees what, who changes what' },
      { href: L.maj, kind: 'Afterwards', name: 'Updating a mobile application' },
    ] },
  },
  ar: {
    kind: 'الإدارة والفريق والمؤسسون · الاختبار قبل القبول، مثال مملوء، محضر اختبار القبول · الجزائر · 2027',
    title: 'اختبار قبول البرمجيات في الجزائر (2027): دفتر اختبار مملوء لتجربة تطبيق قبل أن تقول نعم',
    dek: 'يقال لك إن التطبيق جاهز، ويُطلب منك أن «تجرّب وتؤكّد». إليك ما تجرّبه، وكيف تكتبه، وعلى أي هواتف، وبماذا تجيب في اليوم الموعود.',
    publishedAt: 'ديسمبر 2026', readTime: '38 دقيقة قراءة', author: 'Symloop', about: ['اختبار قبول البرمجيات', 'دفتر الاختبار', 'اختبار القبول', 'حالات الاختبار', 'خطة الاختبار', 'محضر اختبار القبول', 'اختبار تطبيق جوال قبل إطلاقه'],
    intro: [
      `**اختبار قبول البرمجيات هو أن تجرّب بنفسك في البرنامج، قبل أن تقبله، قائمة مكتوبة من المواقف الحقيقية، وبجانب كل موقف نتيجته المتوقعة.** السطر ينجح أو يفشل؛ وما يفشل يُسجَّل مع دليل، ثم يُجرَّب من جديد بعد التصحيح.`,
      `**تسمّى هذه القائمة «دفتر الاختبار»**، وتسمّى بالفرنسية «cahier de recette». لا تحتاج إلى معرفة البرمجة، بل إلى معرفة عملك.`,
      `كُتبت هذه الصفحة لثلاثة أشخاص. المدير الذي يستلم برنامجاً وعليه أن يعطي جواباً. والشخص الذي يقال له في الفريق: «جرّبه وأخبرنا». ومن يؤسس مشروعاً ويجلس وحده أمام تطبيق مكتمل ولا يعرف من أين يبدأ.`,
      `**ملاحظتان، مرة واحدة فقط.** شركة التوزيع وتطبيقها، والعيوب الستة والثلاثون، والأشخاص العشرة، والملاحظات السبع والعشرون، والأسطر الستون، والمستخدمون الأربعون، وكل الأعداد أمثلة مركّبة وليست قياسات. أما الصفحات الرسمية المذكورة فقد قرأناها في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'يوم الخميس، قال الجميع نعم', body: [
        `هذا المشهد مركّب للمثال. تستلم شركة توزيع تطبيقها الجديد للطلبات. بعد ظهر يوم خميس، يجتمع الجميع. يُنشأ طلب، فيظهر على الشاشة، ومجموعه صحيح. يومئ الحاضرون برؤوسهم، ويقول أحدهم: نعم.`,
        `صباح الأحد، يبيع بائعان العلبة الأخيرة نفسها. ويُلغى طلب بعد تحضيره. ويُرجع زبون ثلاث علب من أصل عشر. وينقطع الاتصال عن هاتف في منتصف عملية توصيل.`,
      ], after: [
        `لم يُجرَّب شيء من هذا يوم الخميس. **لم يقصّر أحد في عمله: لم يكتب أحد القائمة.**`,
        `تخيّل جسراً جديداً. عبوره مشياً يثبت أنه موجود. وقبل فتحه للجميع، تُدخل إليه شاحنات محمَّلة وتقيس مقدار انحنائه. أما الشريط فيُقصّ بعد ذلك. **كان عرض يوم الخميس نزهة. واختبار القبول هو الشاحنات.**`,
        `سبع أفكار تحمل هذه الصفحة. الحالة العادية يعرفها الفريق المطوّر من قبل، فأحضر أنت صباحاتك الصعبة. والسطر الذي لا يحمل نتيجة متوقعة نزهة. وأفضل اختباراتك موجودة في أدراجك. ومن سيستخدمون الأداة يجب أن يمسكوها بأيديهم. والملاحظة التي لا تذكر الخطوات لا يمكن تصحيحها. والتصحيح قد يعطّل شيئاً آخر. وهناك أربعة أجوبة صادقة، لا جواب واحد.`,
      ] },
      { heading: 'ما الذي يتيحه لك دفتر الاختبار', body: [
        `يمكن أن يكون دفتر الاختبار جدولاً على الحاسوب أو ورقة. وإذا مُلئ جيداً، أفادك في أربعة أمور.`,
      ], list: [
        `**أن تقرّر بناءً على وقائع.** كم سطراً جُرّب، وكم سطراً نجح، وأي الأسطر فشل.`,
        `**أن تُري غيرك.** يرى الفريق المطوّر ما تراه أنت، وبالترتيب نفسه.`,
        `**أن تعيد التجربة.** بعد التصحيح، تكرّر السطر نفسه بالبيانات نفسها.`,
        `**أن تحتفظ بأثر.** بعد ستة أشهر، ستعرف ما الذي جُرّب ومن جرّبه.`,
      ], after: [
        `**العيب الذي تكتشفونه معاً قبل الافتتاح خبر جيد.** لهذا خُصّص ذلك اليوم. وهو لا يسيء إلى من طوّر البرنامج ولا إلى من وجد العيب.`,
        `تتحدث هذه الصفحة عن اختبارك أنت. أما كيف يسلّم الفريق دون أن يعطّل شيئاً فتجده في [تسليم تطبيق](${L.livrer}). وما يُكتب قبل البناء تجده في [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'الكلمات التي ستسمعها', body: [
        `سبعة مصطلحات تتكرر في الاجتماعات. وهذا معناها في هذه الصفحة.`,
      ], list: [
        `**اختبار القبول.** اللحظة التي تجرّب فيها البرنامج لتقرّر هل تقبله.`,
        `**دفتر الاختبار.** قائمة الأسطر التي ستُجرَّب، مع النتيجة المتوقعة والنتيجة التي شوهدت.`,
        `**حالة اختبار.** سطر واحد من الدفتر: بداية، ثم فعل، ثم نتيجة.`,
        `**خطة الاختبار.** الصفحة التي تنظّم كل ذلك: أي الأسطر، ومن، ومتى، وعلى أي أجهزة، وما الذي لن يُختبر.`,
        `**محضر اختبار القبول.** وثيقة من صفحة أو صفحتين تذكر ما جُرّب وما شوهد وما تقرّر. واسمها بالفرنسية «PV de recette».`,
        `**التحقق والاعتماد.** يتحقق الفريق المطوّر: «هل صنعنا ما كُتب؟» وتعتمد أنت: «هل يخدم هذا عملنا؟» وكلاهما ضروري.`,
        `**المرحلة التجريبية.** فريق صغير، أو مستودع واحد، يستخدم الأداة في العمل الحقيقي قبل الآخرين.`,
      ], after: [
        `**إذا أوقفتك كلمة أخرى، فاطلب مثالاً لا تعريفاً.** وستجد في آخر الصفحة شرح اثنتي عشرة كلمة تقنية.`,
      ] },
      { heading: 'أي شاحنات تجعلها تعبر الجسر؟', body: [
        `لنعد إلى شركة التوزيع. لنفترض أن في تطبيقها ستة وثلاثين عيباً. يظهر بعضها عند تجربة مجموعة واحدة من المواقف. ويحتاج بعضها الآخر إلى مجموعتين معاً: إلغاء طلب والشبكة مقطوعة، مثلاً.`,
        `**حدّد المجموعات التي تجرّبها قبل الافتتاح،** وراقب سطح الجسر.`,
      ], visual: 'familles', after: [
        `يوم الخميس، عبرت مجموعة واحدة: اليوم العادي. وقد أظهرت ثلاثة عيوب من أصل 36. أما العيوب الـ33 الباقية فتنتظر زبوناً أو بائعاً أو سائقاً. أضف الخطأ في الإدخال، فترى تسعة عيوب.`,
        `**تسعة عيوب لا تظهر إلا إذا اجتمعت مجموعتان على الجسر.** لهذا تهمّ المجموعات الست كلها، ولهذا نختم بمزجها.`,
        `**وحتى مع المجموعات الست، يبقى عيبان.** الاختبار يُظهر عيوباً، ولا يثبت أبداً أنه لم يبقَ شيء منها. وتقول صفحة للحكومة البريطانية عن الاختبار ذلك بطريقة أخرى: يجب محاكاة ظروف عادية وظروف غير معتادة ([الصفحة](${L.govtest})).`,
      ] },
      { heading: 'المجموعات الست، ولكل منها ثلاثة أسطر', body: [
        `خصّص ورقة لكل مجموعة. ثلاثة أسطر تكفي للبداية.`,
      ], list: [
        `**يوم عادي.** إنشاء طلب من ثلاثة منتجات. ثم تحضيره. ثم توصيله وتوقيع الزبون عليه.`,
        `**الخطأ في الإدخال.** كتابة 100 بدل 10. والضغط على زر الرجوع في منتصف العملية. والضغط مرتين على «تأكيد».`,
        `**شخصان في اللحظة نفسها.** بائعان يأخذان العلبة الأخيرة. وموظفان يعدّلان العنوان نفسه. وبائع يغيّر طلباً وهو قيد التحضير.`,
        `**انقطاع الشبكة.** اقطع الشبكة قبل التأكيد. واقطعها أثناء الإرسال. ثم أعدها بعد ثلاث عمليات توصيل.`,
        `**من يرى ماذا ومن يفعل ماذا.** يفتح عامل المستودع طلباً: هل يرى الأسعار؟ ويبحث البائع عن زبائن زميله. ويجرّب شخص غادر الشركة حسابه القديم.`,
        `**المساء.** هل مجموع اليوم هو ما تحسبه يدوياً؟ وهل يخرج منه الطلب الملغى؟ وهل يُحتسب إرجاع ثلاث علب من أصل عشر مرة واحدة فقط؟`,
      ], after: [
        `**ثم امزج بينها.** إرجاع بلا شبكة وبكمية خاطئة: هذا صباح صعب حقيقي. ويصبح السطر الممزوج مفيداً بعد أن تنجح كل مجموعة وحدها.`,
      ] },
      { heading: 'من يكتب الأسطر، ومن يجرّبها', body: [
        `**من يقوم بالعمل هو من يكتب الأسطر.** لا من طلب البرنامج، ولا من طوّره. فهو يعرف الاستثناءات لأنه يعيشها.`,
      ], list: [
        `**المبيعات** تكتب الطلبات والتخفيضات والزبائن الصعبين.`,
        `**المستودع** يكتب التحضير والنقص والإرجاعات.`,
        `**التوصيل** يكتب الشبكة والمطر والتوقيع والعنوان الذي لا يُعثر عليه.`,
        `**المكتب** يكتب المجاميع والتصحيحات ونهاية الشهر.`,
        `**الإدارة** تكتب ما يجب ألا يستطيع أحد فعله.`,
      ], after: [
        `**وللتجربة قاعدة واحدة: كل شخص يمسك الجهاز بنفسه.** إذا ضغط قائد المشروع على الأزرار بدل عامل المستودع، فأنت تختبر قائد المشروع.`,
        `واطلب أيضاً من شخص أن يجرّب أسطر مهنة أخرى. إذا لم يفهم سطراً، فالسطر يحتاج إلى إعادة كتابة.`,
      ] },
      { heading: 'ثلاثون سطراً في ساعة: افتح ثمانية أدراج', body: [
        `لا حاجة إلى اختراع شيء. أفضل أسطرك وقعت من قبل. اجمع ثلاثة أشخاص، وضعوا حوادث الشهر الماضي على الطاولة، وافتحوا ثمانية أدراج.`,
      ], preOrdered: [
        `**الطلبات المُرجَعة.** لماذا رجعت، وكم منتجاً من أصل كم؟`,
        `**الفواتير المصحَّحة.** ما الذي كان خاطئاً، ومن لاحظه؟`,
        `**فروق المساء.** يوم لم يتطابق فيه الصندوق أو المخزون أو المجموع.`,
        `**اتصالات الزبائن.** آخر ثلاثة اتصالات غاضبة، كما حدثت تماماً.`,
        `**الاستثناءات التي تمنحها الإدارة.** «لهذا الزبون نقبل». اكتب لمن، وإلى أي حدّ.`,
        `**نهاية الشهر.** ما تفعلونه في ذلك اليوم دون غيره.`,
        `**اليوم الأول لموظف جديد.** أين أخطأ؟ وما الذي سأل عنه ثلاث مرات؟`,
        `**الأمور الممنوعة.** ما يجب ألا يراه بعض الأشخاص أو يغيّروه أو يحذفوه.`,
      ], after: [
        `**أربعة أسطر من كل درج تعطي 32 سطراً.** اكتبها أولاً كما تأتي، ثم رتّبها بعد ذلك.`,
        `وإذا كان لديك [دفتر شروط](${L.cahier})، فافتحه أيضاً: كل جملة تبدأ بعبارة «يستطيع المستخدم» سطر يُجرَّب. وكل [قاعدة مع استثناءاتها](${L.metier}) تعطي عدة أسطر.`,
      ] },
      { heading: 'للسطر الجيد سبعة أجزاء', body: [
        `**السطر الذي لا يحمل نتيجة متوقعة ليس اختباراً، بل نزهة.** هذه هي الأجزاء السبعة، بترتيب الأعمدة.`,
      ], preOrdered: [
        `**البداية.** ما هو موجود من قبل: الزبون والمنتج والكمية في المخزون والحساب المستخدم.`,
        `**الفعل.** ما يفعله الشخص، بالترتيب، وبالقيم الدقيقة.`,
        `**النتيجة المتوقعة.** ما يجب أن تراه في النهاية: رقم أو رسالة أو حالة. وتُكتب قبل التجربة.`,
        `**من.** الدور، ثم اسم الشخص.`,
        `**على ماذا.** الجهاز، وإصدار التطبيق.`,
        `**النتيجة التي شوهدت.** نجح أو فشل، ولا شيء بينهما.`,
        `**الدليل.** لقطة شاشة، أو رقم طلب، أو ساعة.`,
      ], after: [
        `هناك صيغة بسيطة للأجزاء الثلاثة الأولى: «بافتراض أن»، «عندما»، «إذن». وهي من Gherkin، وهي لغة تُكتب بها أمثلة يمكن التحقق منها. وتطلب وثائقها أن تكون النتيجة قابلة للملاحظة، كرسالة أو شاشة، لا مخفية في عمق النظام ([الصفحة](${L.gherkin})).`,
        `**بافتراض أن** المتبقي 10 علب، **عندما** يطلب بائع 12 علبة، **إذن** يرفض التطبيق ويعرض «المتبقي 10».`,
      ] },
      { heading: 'التحقق نفسه، مكتوباً بأربع طرق', body: [
        `في مثالنا، يحتوي التطبيق على عيب حقيقي واحد: يقبل طلباً أكبر من المخزون. ونعطي التحقق نفسه لعشرة أشخاص، بأربع صيغ مختلفة.`,
        `**اختر صيغة، وانظر ماذا يستنتج الأشخاص العشرة.**`,
      ], visual: 'mots', after: [
        `«اختبار الطلبات»: يقول أربعة «نجح»، ويقول واحد «فشل» لسبب آخر، ويسأل خمسة إلى ماذا ينظرون. ولا يجد أحد العيب. «إنشاء طلب والتأكد من أنه يعمل»: يقول ثمانية «نجح»، ولا يجد العيب إلا شخص واحد.`,
        `«طلب 12 علبة والمتبقي 10»: يجد العيب أربعة، ويقول ثلاثة «نجح»، ويتردد ثلاثة. فالتطبيق يقبل، والسطر لا يقول هل هذا طبيعي. أما مع بيانات البداية والفعل والنتيجة المتوقعة ومن يجرّب، فيجد العيبَ الأشخاصُ العشرة كلهم، ويمكن إعادة السطر غداً كما هو.`,
        `**الفرق ليس في الطول، بل في الدقة.** الصيغتان الثانية والثالثة متقاربتان في الطول. الأولى منهما جعلت شخصاً واحداً يجد العيب، والأخرى جعلت أربعة يجدونه.`,
      ] },
      { heading: 'مثال مملوء من دفتر الاختبار', body: [
        `هذه أول أربعة عشر سطراً من دفتر شركة التوزيع. كل ما فيه مُختلَق. والترتيب مهم: نبدأ بما يحمل المال والمخزون.`,
        `**البداية واحدة لكل الأسطر، إلا إذا ذكر السطر غير ذلك.** المنتجات: علبة زرقاء، سعرها 100 ومخزونها 10؛ وعلبة خضراء، سعرها 50 ومخزونها 100. والزبائن: «بقالة التجربة» دون تخفيض، و«مقهى التجربة» بتخفيض 10%. وتُعاد هذه البيانات إلى مكانها قبل كل سطر.`,
      ], preOrdered: [
        `**طلب عادي.** الفعل: ثلاث علب زرقاء وعلبتان خضراوان لبقالة التجربة. المتوقع: المجموع 400؛ ويبقى في المخزون سبع علب زرقاء و98 خضراء. من: بائع، على هاتف. شوهد: نجح.`,
        `**المجموع مع تخفيض.** الفعل: أربع علب زرقاء لمقهى التجربة. المتوقع: 400، ثم تخفيض 40 في سطر مستقل، والمجموع 360. من: بائع. شوهد: نجح.`,
        `**طلب أكبر من المخزون.** الفعل: 12 علبة زرقاء. المتوقع: رفض، ورسالة «المتبقي 10»، ويبقى المخزون عند 10. من: بائع. شوهد: فشل، قُبل الطلب وصار المخزون ناقص اثنين. اللقطة مرفقة.`,
        `**العلبة الأخيرة.** البداية: بقيت علبة زرقاء واحدة. الفعل: يؤكّد بائعان في اللحظة نفسها. المتوقع: طلب مقبول، وآخر مرفوض مع رسالة، ومخزون فارغ. من: بائعان، على هاتفين. شوهد: نجح.`,
        `**المخزون بعد إلغاء طلب.** الفعل: طلب ثلاث علب زرقاء وتحضيرها ثم إلغاء الطلب. المتوقع: يعود المخزون إلى 10، ويظهر الطلب «ملغى» في المستودع. من: بائع وعامل المستودع. شوهد: نجح.`,
        `**إرجاع ثلاث علب من عشر.** البداية: وُصّلت 10 علب خضراء بمجموع 500. الفعل: استرجاع ثلاث منها. المتوقع: رصيد للزبون قدره 150، ومخزون العلب الخضراء 93. من: السائق ثم المكتب. شوهد: نجح.`,
        `**ضغط مزدوج.** الفعل: الضغط مرتين بسرعة كبيرة على «تأكيد». المتوقع: طلب واحد فقط. من: بائع. شوهد: نجح.`,
        `**كميات مستحيلة.** الفعل: إدخال صفر، ثم ناقص واحد، ثم حروف. المتوقع: رفض واضح في كل مرة، ولا يُنشأ أي طلب. من: بائع. شوهد: نجح.`,
        `**نهاية اليوم.** البداية: ثلاثة طلبات وُصّلت بقيمة 400 و360 و500، ورصيد مُرجَع قدره 150. الفعل: فتح مجموع اليوم. المتوقع: 1 110. من: المكتب، على حاسوب. شوهد: نجح.`,
        `**رقم الفاتورة.** الفعل: إنشاء فاتورتين متتاليتين من حاسوبين. المتوقع: رقمان مختلفان ومتسلسلان. من: المكتب. شوهد: نجح.`,
        `**زر الرجوع.** الفعل: ملء نصف الطلب، ثم الرجوع، ثم فتحه من جديد. المتوقع: لا يُرسَل شيء، وتُستعاد البيانات أو تُلغى مع رسالة واضحة. من: بائع. شوهد: فشل، الشاشة فارغة ولا تقول شيئاً.`,
        `**طلب زميل.** الفعل: فتح رابط طلب يخص بائعاً آخر، من حسابك أنت. المتوقع: الدخول مرفوض. من: بائع. شوهد: نجح.`,
        `**طلب دون شبكة.** الفعل: وضع الطيران، ثم علبتان خضراوان لبقالة التجربة، ثم التأكيد، ثم إعادة الشبكة. المتوقع: تعرض الشاشة «قيد الانتظار»، ثم يُرسَل الطلب مرة واحدة فقط. من: بائع، خارج المكتب. شوهد: نجح.`,
        `**رسالة إلى الزبون.** الفعل: تأكيد طلب بقيمة 400. المتوقع: رسالة واحدة، على هاتف الاختبار، بالاسم الصحيح والمجموع الصحيح. من: المكتب. شوهد: نجح.`,
      ], after: [
        `**نجح اثنا عشر سطراً وفشل سطران. هذا يوم جيد.** كان السطر الثالث سيبيع علباً غير موجودة. وقد اكتشفه بائع في طلب مُختلَق.`,
        `لاحظ المبالغ: 100 و50 و10%. يجب أن تستطيع التحقق من كل نتيجة ذهنياً.`,
      ] },
      { heading: 'النموذج الفارغ، جاهز للنسخ', body: [
        `صف لكل موقف، وعمود لكل جزء. في جدول على الحاسوب، ألصق هذه العناوين العشرة في الصف الأول.`,
      ], preOrdered: [
        `**الرقم.** لا يتغير أبداً، حتى لو حُذف السطر.`,
        `**العنوان.** بضع كلمات، دون كلمة «اختبار».`,
        `**البداية.**`,
        `**الفعل.**`,
        `**النتيجة المتوقعة.**`,
        `**من يجرّب.**`,
        `**الجهاز والإصدار.**`,
        `**نجح أو فشل.**`,
        `**الدليل، ورقم الملاحظة.**`,
        `**تاريخ المحاولة القادمة.** يبقى فارغاً حين ينجح السطر.`,
      ], after: [
        `**لا تملأ عمود «المتوقع» بعد التجربة أبداً.** ستوافق ذاكرتك ما تراه على الشاشة.`,
      ] },
      { heading: 'خطة الاختبار: صفحة واحدة، لا ملف كامل', body: [
        `لديك أسطر. ويبقى أن تحدّد أيها، وبأي ترتيب، وأين تتوقف. كم سطراً تحتاج؟ **بقدر ما لديك من مواقف تكلّفك كثيراً صباح يوم أحد.** لدى شركة المثال ستون سطراً. ويمكن لتطبيق صغير أن يبدأ بعشرين.`,
      ], list: [
        `**أسطر المال والمخزون أولاً.** إذا انقطع اليوم، تكون قد جُرّبت.`,
        `**ثم ما يفعله الجميع.** الدخول والبحث والإنشاء والتعديل.`,
        `**ثم النادر والخطير.** الحذف وردّ المبلغ وإغلاق حساب.`,
        `**ثم الممزوج.** مجموعتان في وقت واحد.`,
        `**ما لن يُختبر.** اكتبه. «جزء الرواتب غير مشمول» جملة تجنّبك مفاجأة.`,
        `**قاعدة التوقف.** مثلاً: «إذا فشل سطر يخص المخزون، نتوقف ونكتب ونتصل».`,
      ], after: [
        `وإذا كنت تطلب موقعاً أيضاً، فهناك قائمة قبول أقصر، صفحة بصفحة، في [دفتر شروط الموقع](${L.cahiersite}).`,
      ] },
      { heading: 'بيانات الاختبار: مُختلَقة وسهلة الحساب', body: [
        `لا مكان لبياناتك الحقيقية في اختبار. فقد يخرج اسم أو عنوان أو رقم هاتف في رسالة أو لقطة شاشة أو ملف. **اختلق زبائن يشبهون زبائنك.**`,
      ], list: [
        `**عشرة زبائن مُختلَقين.** اسم طويل جداً، واسم بالعربية وآخر بالفرنسية، واسمان شبه متطابقين، وزبون بلا عنوان كامل.`,
        `**عشرة منتجات.** واحد نفد مخزونه، وواحد بقيت منه قطعة، وواحد يباع بالوزن، وواحد اسمه أطول من السطر.`,
        `**أسعار سهلة.** 100 و50 و10. يجب أن يُحسب المجموع الصحيح ذهنياً.`,
        `**حساب لكل دور، وحساب لكل شخص.** إذا استخدم الجميع الحساب نفسه، فلن تعرف من فعل ماذا، ولا هل تعمل الصلاحيات.`,
        `**رقم وعنوان للاختبار،** لاستقبال الرسائل التي يرسلها التطبيق.`,
        `**نسخة من البداية.** زر، أو طلب إلى الفريق، يعيد البيانات كما كانت في الأول.`,
      ], after: [
        `أما نقل ملفاتك الحقيقية فعمل آخر له تمرين خاص به: [نقل بياناتك](${L.donnees}).`,
      ] },
      { heading: 'بيئة الاختبار: نسخة لا تزعج أحداً', body: [
        `لا تختبر على الأداة التي يستخدمها الزبائن. اطلب نسخة منفصلة، وتحقق من خمسة أمور قبل السطر الأول.`,
      ], preOrdered: [
        `**عليها علامة.** شريط ملوّن كُتب عليه «اختبار»، يظهر في كل شاشة.`,
        `**لا ترسل شيئاً إلى أشخاص حقيقيين.** لا رسائل قصيرة ولا بريد إلكتروني ولا إشعارات. أرسل رسالة إلى رقم الاختبار لديك لتتأكد.`,
        `**لا تقبض مالاً.** إذا كان التطبيق يستقبل المدفوعات، فاطلب رؤية وضع الاختبار.`,
        `**تحمل رقم إصدار.** اكتبه. الملاحظة التي لا تذكر الإصدار تفقد نصف قيمتها.`,
        `**لا تتغير خلال اليوم.** تنتظر التصحيحات نهاية الأسطر. وإلا اختبر شخصان برنامجين مختلفين.`,
      ], after: [
        `**قم بهذا التحقق في اليوم السابق، لا في الصباح نفسه.** اليوم الذي ينتظر فيه ثمانية أشخاص كلمة مرور يوم ضائع على الجميع.`,
      ] },
      { heading: 'على أي هواتف؟', body: [
        `في قاعة الاجتماع هاتفان ممتازان واتصال جيد. أما مستخدموك فلديهم شيء آخر. في المثال، هم أربعون مستخدماً في عشر حالات مختلفة.`,
        `**حدّد الأجهزة التي تستطيع استعارتها ساعة واحدة.** كل سيارة صغيرة شخص. وتأخذ لونها حين تُجرَّب كل خاصية من خصائص جهازه مرة على الأقل.`,
      ], visual: 'appareils', after: [
        `مع هاتف Android حديث وهاتف iPhone، شوهدت حالة 13 مستخدماً من أصل 40، وبقي 27. والجهاز الأكثر فائدة بعد ذلك ليس الأغلى: إنه هاتف مضبوط على العربية. فيرتفع العدد إلى 19.`,
        `ومع الأجهزة السبعة، شوهدت حالات المستخدمين الأربعين مرة واحدة. **المشاهدة مرة واحدة لا تعني غياب العيوب.** إنها حدّ أدنى معقول.`,
        `**كيف تعرف قائمتك أنت؟ اسأل.** تكفي رسالة واحدة: «ما هاتفك، وبأي لغة، وهل بقيت فيه مساحة؟» وتنصح Google أيضاً بالاختبار على عدد صغير من الأجهزة التي تمثّل غيرها، دون محاولة امتلاكها كلها ([الصفحة](${L.quality})).`,
      ] },
      { heading: 'كيف تختبر تطبيق جوال قبل إطلاقه: اثنتا عشرة حركة', body: [
        `خذ سطراً ناجحاً، مثل «طلب عادي». ثم أعده مع إضافة حركة واحدة. **النتيجة المتوقعة لا تتغير: لا يضيع شيء، ولا يُحتسب شيء مرتين.**`,
      ], preOrdered: [
        `**مكالمة تصل في منتصف العملية.** أجب، ثم أنهِ المكالمة، ثم عد.`,
        `**وضع الطيران،** قبل التأكيد مباشرة.`,
        `**وضع توفير البطارية** مفعّلاً، ثم طلب كامل.`,
        `**زر الرجوع،** في كل شاشة.`,
        `**تدوير الشاشة** أثناء الكتابة.`,
        `**تكبير النص** من إعدادات الهاتف. هل تبقى الأزرار مقروءة؟`,
        `**رفض الكاميرا أو الموقع.** هل يشرح التطبيق الأمر، وهل يمكن المتابعة؟`,
        `**هاتف شبه ممتلئ.** التقط صورة من داخل التطبيق.`,
        `**التحديث** فوق الإصدار السابق، وهناك طلب لم يكتمل.`,
        `**لمس إشعار** والتطبيق مغلق. هل يفتح الشاشة الصحيحة؟`,
        `**الانتقال من العربية إلى الفرنسية،** ثم العودة. هل يتبع اتجاه الشاشات اللغة؟`,
        `**حذف التطبيق ثم تثبيته من جديد.** ماذا تجد بعد تسجيل الدخول؟`,
      ], after: [
        `عدد من هذه الحركات موجود في اختبارات الجودة التي تنشرها Google لنظام Android: إحداث مقاطعة مثل مكالمة أو إشعار، وتغيير حالة الشبكة، وتدوير كل شاشة، ورفض إذن ([الصفحة](${L.quality})).`,
        `وللتوسع في موضوع بعينه: [التطبيق دون اتصال](${L.horsligne})، و[الإشعارات](${L.notif})، و[التحديث](${L.maj})، و[التطبيق الذي ينغلق وحده](${L.plante}).`,
      ] },
      { heading: 'كيف يصل التطبيق إلى هواتفكم قبل الجمهور', body: [
        `التطبيق ليس في المتاجر بعد، وأنت تحتاج إليه بين يديك. لدى Apple وGoogle طريق مخصص لذلك. وهذا ما كانت تقوله صفحاتهما في 29 ديسمبر 2026.`,
      ], list: [
        `**هواتف iPhone: خدمة TestFlight.** حتى 100 مختبِر داخلي، وهم من مستخدمي حساب App Store Connect، وحتى 10 000 مختبِر خارجي. ويمكن تجربة الإصدار مدة أقصاها 90 يوماً. وقد يمر الإصدار بمراجعة من Apple إذا كان المختبِرون خارجيين ([الصفحة](${L.testflight})).`,
        `**هواتف Android: الاختبار الداخلي.** توزيع سريع على 100 مختبِر على الأكثر، لأول عمليات التحقق ([الصفحة](${L.playtracks})).`,
        `**هواتف Android: الاختبار المغلق.** مجموعة أوسع تختارها أنت، عبر قوائم عناوين بريد إلكتروني أو مجموعة Google.`,
        `**هواتف Android: الاختبار المفتوح.** يصبح إصدار الاختبار ظاهراً على Google Play، ويستطيع أي شخص الانضمام إليه.`,
        `**نقطة تُعرف مبكراً.** بالنسبة إلى حساب مطوّر شخصي أُنشئ بعد 13 نوفمبر 2023، تطلب Google اختباراً مغلقاً يشارك فيه 12 مختبِراً على الأقل مدة 14 يوماً متتالية، قبل أن يمكن طلب النشر للجمهور ([الصفحة](${L.play12})).`,
      ], after: [
        `**يمكن أن يفيدك المختبِرون والأسطر مرتين:** في هذا الاختبار الذي تطلبه Google، وفي اختبار القبول الخاص بك. أما بقية الطريق إلى النشر فتجدها في [نشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'اختبار موقع أو تطبيق ويب', body: [
        `الموقع يُفتح في كل مكان، فيُختبر في كل مكان. ابدأ بالهاتف وبيد واحدة.`,
      ], preOrdered: [
        `**الهاتف أولاً.** اقرأ وابحث واشترِ دون تكبير الشاشة بإصبعين.`,
        `**النموذج حتى آخره.** أرسله، ثم تأكد من وصوله إلى الشخص الصحيح ومعه كل الخانات. فكلمة «شكراً» على الشاشة لا تثبت أن شيئاً قد وصل.`,
        `**الروابط.** كل رابط في القائمة وأسفل الصفحة والأزرار. هل يبدأ رقم الهاتف مكالمة؟`,
        `**لوحة المفاتيح.** على الحاسوب، تقدّم بمفتاح Tab. هل ترى دائماً أين أنت؟ وهل يمكنك التأكيد؟`,
        `**حجم الأزرار.** تطلب القاعدة 2.5.8 من WCAG 2.2 هدفاً لا يقل عن 24 في 24 بكسل CSS، مع استثناءات ([الصفحة](${L.target})). وإصبع شخص مستعجل حَكَم جيد أيضاً.`,
        `**النص بحجم 200%.** يجب ألا يختفي شيء أو يتداخل.`,
        `**الاتصال البطيء.** اترك شبكة Wi-Fi، وامشِ إلى المكان الذي تضعف فيه الشبكة، وأعد طلباً كاملاً.`,
        `**متصفحان على الأقل،** ومنهما متصفح الحاسوب القديم في مكتب البيع.`,
      ], after: [
        `ولتطبيق ويب فيه حسابات، أضف: نافذتين مفتوحتين على الطلب نفسه، وجلسة تُترك مفتوحة طوال الليل، ورابطاً يُرسَل إلى شخص لم يسجّل الدخول.`,
      ] },
      { heading: 'السرعة، بكمياتك أنت', body: [
        `مع عشرة منتجات، كل شيء سريع. **اطلب أن تحتوي نسخة الاختبار على كمياتك الحقيقية ببيانات مُختلَقة.** عدد المنتجات، وعدد الزبائن، وعدد طلبات سنة كاملة.`,
      ], list: [
        `**ابحث عن منتج** بأول ثلاثة أحرف من اسمه، في القائمة الكاملة.`,
        `**افتح أنشط زبون،** الذي لديه مئات الطلبات.`,
        `**أخرج تقرير الشهر.** هل تقول الشاشة إنها تعمل، أم تبدو متوقفة؟`,
        `**اجعل عشرة أشخاص يؤكّدون في الدقيقة نفسها.** ثم عدّ الطلبات: عشرة، لا تسعة ولا أحد عشر.`,
      ], after: [
        `**اكتب السرعة المتوقعة كأنها سطر.** «يجيب البحث قبل أن يكرّر الزبون جملته على الهاتف» أوضح من «يجب أن يكون سريعاً». وأضف عدداً من الثواني، تقيسه في مكتب البيع لديك.`,
      ] },
      { heading: 'الصلاحيات: جرّب ما يجب ألا تستطيع فعله', body: [
        `اختبار الصلاحيات يُجرى بالعكس. ينجح السطر حين يقول التطبيق لا.`,
      ], list: [
        `**عامل المستودع يبحث عن سعر.** على الشاشة، وفي الملف المصدَّر، وفي الوثيقة المطبوعة.`,
        `**البائع يفتح طلب شخص آخر،** بالبحث، ثم برابط منسوخ.`,
        `**الموظف يحذف فاتورة.** هل الزر غائب، أم رمادي فقط؟ وماذا يحدث إذا أصرّ؟`,
        `**شخص يغادر الفريق.** يُغلَق حسابه وهو متصل. ماذا يستطيع أن يفعل بعد ذلك؟`,
        `**شخص يغيّر سعراً.** هل تجد من غيّره، ومتى، وما كانت القيمة السابقة؟`,
      ], after: [
        `جدول الأدوار الذي يُكتب قبل هذه الاختبارات موجود في [الأدوار والصلاحيات والسجل](${L.roles}). واختبار الصلاحيات الذي يجريه الفريق ليس تدقيقاً أمنياً، بل نظرة أولى مفيدة.`,
      ] },
      { heading: 'اختبار وظيفة ذكاء اصطناعي: خمسون سؤالاً تُكتب من قبل', body: [
        `قد تجيب وظيفة الذكاء الاصطناعي إجابة صحيحة اليوم وإجابة مختلفة غداً. لذلك لا يخبرك سؤال واحد بشيء يُذكر. **حضّر خمسين سؤالاً حقيقياً، واكتب الجواب المتوقع قبل أن تطرحها.**`,
      ], list: [
        `**ثلاثون سؤالاً يومياً،** بكلمات زبائنك: أخطاء إملائية وعربية وفرنسية ودارجة واختصارات.`,
        `**عشرة أسئلة صعبة،** تتناقض فيها وثيقتان، أو تغيّر جوابها هذا الشهر.`,
        `**عشرة أسئلة يجب أن تقول فيها الأداة «لا أعرف».** منتج لا تبيعه، أو سعر غير موجود، أو وعد لم يقدّمه أحد.`,
        `**سجّل ثلاث حالات:** صحيح، أو خاطئ، أو «لا يعرف». والجواب الخاطئ الذي يقال بثقة هو الأخطر.`,
        `**اطلب المصدر.** أي وثيقة استخدمت الأداة؟ افتحها.`,
      ], after: [
        `**فهم الدارجة يُقاس بجملك أنت، لا بوعد.** أعد طرح الأسئلة الخمسين بعد كل تغيير في الوثائق أو الإعدادات، وقارن الأعداد.`,
        `وقرّر أيضاً ما يحدث حين لا تعرف الأداة: إلى أي شخص يُحوَّل السؤال؟ انظر [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'ورقة من صفحة واحدة لتحضير اليوم', body: [
        `املأ هذه الأسطر العشرة في اليوم السابق. تكفيها ورقة واحدة تُعلَّق في القاعة.`,
      ], preOrdered: [
        `**ماذا.** اسم التطبيق ورقم الإصدار.`,
        `**من.** شخص لكل دور، مع اسمه. وشخص من الفريق المطوّر، ليجيب لا ليجرّب.`,
        `**أين.** قاعة، ومكان شبكته ضعيفة: المستودع أو الشارع أو سيارة التوصيل.`,
        `**الحسابات.** حساب لكل شخص، جُرّب في اليوم السابق.`,
        `**البيانات.** الزبائن والمنتجات المُختلَقة، معادة إلى البداية.`,
        `**الأجهزة.** القائمة، ومعها الشواحن.`,
        `**ترتيب الأسطر.** المال والمخزون أولاً. والممزوج في النهاية.`,
        `**من يكتب.** شخص واحد يمسك سجل الملاحظات.`,
        `**فترات الراحة.** الشخص المتعب يضغط على «نجح».`,
        `**النهاية.** الساعة التي تتوقف فيها التجربة، والساعة التي يُتخذ فيها القرار.`,
      ], after: [
        `**ابدأ بقول جملة واحدة بصوت مسموع:** «نبحث عمّا لا يعمل في البرنامج، لا عن خطأ في شخص». فيجرؤ من يختبر على الكلام، ويستطيع من طوّر أن يستمع.`,
      ] },
      { heading: 'الملاحظة التي يمكن تصحيحها', body: [
        `جملة «لا يعمل» صحيحة، لكن لا أحد يستطيع أن يفعل بها شيئاً. تنشر Mozilla دليلاً للإبلاغ عن عيب في برامجها. وتقول فيه إن خطوات إعادة إظهار العيب هي «أهم جزء» في أي تقرير (ترجمتنا، [الصفحة](${L.bug})). ويطلب الدليل أيضاً تقريراً لكل مشكلة، وفصل الوقائع عن التخمينات.`,
        `**ملاحظة ضعيفة:** «المخزون خاطئ، يُراجَع، عاجل!!!» أما الجيدة فمن ثمانية أسطر. وهي السطر الثالث من مثالنا.`,
      ], preOrdered: [
        `**العنوان.** يُقبل طلب من 12 علبة والمتبقي 10.`,
        `**الخطوات.** حساب بائع. فتح «طلب جديد». اختيار بقالة التجربة. إضافة العلبة الزرقاء بكمية 12. الضغط على «تأكيد».`,
        `**المتوقع.** رفض، مع رسالة «المتبقي 10».`,
        `**ما شوهد.** أُنشئ الطلب، وصار المخزون ناقص اثنين.`,
        `**يتكرر.** نعم، في المحاولات الثلاث كلها.`,
        `**الجهاز والإصدار.** هاتف Android حديث، بالفرنسية، إصدار الاختبار 1.4.`,
        `**التاريخ والساعة.** الثلاثاء، 10:20.`,
        `**الدليل.** لقطتان: الطلب، ثم المخزون.`,
      ], after: [
        `**ملاحظة واحدة في كل بطاقة.** إذا وضعت مشكلتين في بطاقة واحدة، نُسيت إحداهما.`,
        `وإذا لم تستطع إظهار المشكلة من جديد، فاكتبها مع ذلك، مع الساعة الدقيقة وما كنت تفعله. فالساعة تتيح للفريق أن يبحث في السجل التقني.`,
      ] },
      { heading: 'ثلاث درجات للخطورة، لا عشر', body: [
        `السؤال ليس «هل هذا مزعج؟» بل «هل نستطيع العمل يوم الأحد؟».`,
      ], list: [
        `**مانعة: توقف العمل.** لا توجد طريقة أخرى. لا يستطيع البائع أن يبيع، أو يصبح المال والمخزون خاطئين.`,
        `**معيقة: لكن يوجد حل بديل.** يمكن إنجاز العمل بطريقة أخرى، والحل البديل مكتوب: «نطبع من الحاسوب في الأثناء».`,
        `**تفصيل.** لون أو كلمة أو محاذاة. والجميع يستطيع العمل.`,
      ], after: [
        `**الخطورة تقول ماذا يسبّب العيب. والأولوية تقول متى نهتم به.** فخطأ في كتابة اسم شركتك تفصيل، وقد يأتي في المقدمة.`,
        `دع صاحب المهنة يختار درجة الخطورة، ودع الفريق المطوّر يشرح ما يتطلبه التصحيح. وإذا اختلفتما، فأعيدا تجربة السطر معاً.`,
      ] },
      { heading: 'سبع وعشرون ملاحظة، وأربعة أجوبة صادقة', body: [
        `انتهى اليوم. في المثال 27 ملاحظة: خمس مانعة توقف العمل، و12 معيقة لها حل بديل، و10 تفاصيل. ومن المقرر أن يبدأ أربعة وعشرون شخصاً يوم الأحد: عشرة في مستودع الشمال، وثمانية في مستودع الجنوب، وستة على الطريق.`,
        `**اختر جواباً، وانظر من يبدأ، وماذا يصادف.**`,
      ], visual: 'reponses', after: [
        `نعم على كل شيء: يبدأ الأشخاص الـ24، ويصادفون الموانع الخمسة، وتبقى الملاحظات الـ27 في رؤوس من رأوها. نعم، مع كتابة الملاحظات وتواريخها: الأشخاص أنفسهم، والموانع الخمسة نفسها، لكن لكل ملاحظة من الملاحظات الـ27 بطاقة وتاريخاً.`,
        `نعم لمستودع الشمال أولاً: يبدأ عشرة أشخاص، ويصادفون مانعاً واحداً بدل خمسة، ويبقى 14 شخصاً على الأداة القديمة. ليس بعد: لا يصادف أحد مانعاً، ولا يستفيد أحد شيئاً أيضاً.`,
        `**لا يوجد جواب صحيح دائماً.** قد يكفي مانع واحد للانتظار. وقد تكون خمسة موانع في جزء لا يستخدمه أحد هذا الشهر موضوعاً للنقاش. انظر إلى جدولك، ثم قرّر. أمر واحد لا يفيد أحداً: أن تقول نعم دون أن تكتب شيئاً.`,
      ] },
      { heading: 'محضر اختبار القبول، مملوءاً وجاهزاً للنسخ', body: [
        `يلخّص محضر اختبار القبول اليوم في صفحة واحدة، وهو ذاكرة للجميع. هذا محضر المثال. الشركة والأدوار والتواريخ مُختلَقة.`,
      ], preOrdered: [
        `**الموضوع.** تطبيق الطلبات، إصدار الاختبار 1.4.`,
        `**التاريخ والمكان.** الثلاثاء، الثامن من ديسمبر، في المكتب ومستودع الشمال.`,
        `**الحاضرون.** بائعان، وعامل المستودع، وسائق، وشخص من المكتب، والإدارة، وشخص من الفريق المطوّر.`,
        `**ما جُرّب.** 60 سطراً مقرراً، و60 سطراً مجرَّباً، على خمسة أجهزة. القائمة مرفقة.`,
        `**النتيجة.** نجح 38 سطراً وفشل 22.`,
        `**الملاحظات.** 27 بطاقة: خمس مانعة، و12 معيقة لها حل بديل مكتوب، و10 تفاصيل. وعلى كل بطاقة اسم وتاريخ للمحاولة القادمة.`,
        `**ما لم يُجرَّب.** جزء الرواتب، والطباعة على الطابعة القديمة.`,
        `**القرار.** نعم لمستودع الشمال، يوم الأحد، بعد تصحيح المانع رقم 12 وإعادة تجربته. وتبقى الفرق الأخرى على الأداة القديمة.`,
        `**الموعد القادم.** الثلاثاء التالي: تصحيحات، ثم جولة جديدة.`,
        `**التوقيعات،** مع دور كل شخص، ونسخة لكل طرف.`,
      ], after: [
        `**من الطبيعي أن يزيد عدد الملاحظات على عدد الأسطر الفاشلة:** فقد يُظهر سطر واحد ملاحظتين، وقد نلاحظ أشياء أخرى أثناء المرور.`,
        `**تصف هذه الصفحة محتوى الوثيقة فقط.** أما ما يغيّره توقيعها في دفعة مالية أو التزام، فيتوقف على عقدك: اسأل محامياً قبل أن توقّع.`,
      ] },
      { heading: 'نصحّح، ثم نعبر من جديد', body: [
        `تصل التصحيحات. تعيد الأسطر التي فشلت، فتنجح. **ويبقى خطر واحد: قد يعطّل التصحيح شيئاً آخر.** في المثال، تتوالى أربع دفعات من التصحيحات، وتتوقف سبعة أمور كانت تعمل. وكل واحد منها يظهر من سطر محدد في الدفتر.`,
        `**حرّك عدد الأسطر القديمة التي تعيدها في كل مرة.** والدفتر مرتّب: المال والمخزون أولاً.`,
      ], visual: 'rejeu', after: [
        `دون إعادة أي سطر: تصل الأمور السبعة كلها إلى الزبائن. ومع ستة أسطر: يُشاهَد ثلاثة منها في اليوم نفسه، ويصل أربعة إلى الزبائن، بمجموع 24 سطراً معاداً. ومع 13 سطراً: خمسة، بمجموع 52 سطراً. ومع 20 سطراً: ستة، بمجموع 80 سطراً.`,
        `**والأمر السابع في السطر 37.** إعادة عشرين سطراً لا تُظهره. لكل قائمة قصيرة حدّ، والأفضل أن تعرف أين يقع.`,
        `**اختر من عشرة إلى خمسة عشر سطراً، واكتبها، وأعد الأسطر نفسها دائماً.** وأضف إليها سطراً كلما وجد زبون شيئاً قبلك.`,
      ] },
      { heading: 'اختبارات الفريق المطوّر واختباراتك', body: [
        `للفريق الجيد اختباراته، وبعضها يعمل تلقائياً عند كل تغيير. اطلب أن تراها. هي لا تعوّض اختباراتك، واختباراتك لا تعوّضها.`,
      ], list: [
        `**الفريق يعرف كيف بُني البرنامج.** ويتحقق من أن كل قطعة تفعل ما كُتب.`,
        `**وأنت تعرف كيف يسير العمل.** وتتحقق من أن الكل مفيد، في صباح صعب، وإحدى يديك مشغولة.`,
        `**ما يستحق أن يصبح تلقائياً:** الأسطر التي تعيدها عند كل دفعة، ونتيجتها دقيقة. مجموع، أو مخزون، أو رفض.`,
        `**وما يبقى يدوياً:** هل هو واضح؟ وهل هو طويل؟ وهل يفهمه الموظف الجديد؟`,
      ], after: [
        `**أعطِ دفترك للفريق من البداية، لا في اليوم الأخير.** السطر المعروف أثناء البناء يجنّبك عيباً. والسطر نفسه، إذا اكتُشف يوم الخميس، يتطلب تصحيحاً إضافياً.`,
        `أما كيف تُنظَّم هذه الاختبارات لدى الفريق فتجده في [تسليم تطبيق دون تعطيله](${L.livrer}).`,
      ] },
      { heading: 'الأسبوع الأول بعد الافتتاح', body: [
        `قُصّ الشريط. تصل السيارات الحقيقية، وهي لا تقرأ دفترك. حضّر هذا الأسبوع كأنه سطر إضافي.`,
      ], preOrdered: [
        `**ابدأ في يوم هادئ،** بمجموعة واحدة، إذا سمح نشاطك بذلك.`,
        `**أبقِ الأداة القديمة إلى جانب الجديدة.** العدد الصغير نفسه من الطلبات في الاثنتين، ومقارنة في المساء.`,
        `**شخص واحد يُتصل به.** اسم ورقم مكتوبان على الحائط. لا مجموعة محادثة من أربعين شخصاً.`,
        `**تحقق المساء.** ثلاثة أرقام: الطلبات والمال والمخزون. ما تقوله الأداة وما تعدّه يدوياً.`,
        `**سطر للرجوع.** اكتب قبل الافتتاح ما الذي يعيدك إلى الأداة القديمة. مثلاً: «المخزون خاطئ مساءين متتاليين».`,
        `**الملاحظات تستمر،** على البطاقات نفسها، وبالدرجات الثلاث نفسها.`,
        `**تاريخ لإيقاف القديمة.** أداتان إلى الأبد تعنيان حقيقتين.`,
      ], after: [
        `**اشكر أول شخص يبلّغ عن مشكلة، أمام الآخرين.** وستصلك المشكلات التالية.`,
      ] },
      { heading: 'عشرة أخطاء في يوم الاختبار', body: [
        `هي أخطاء بشرية. ويكفي أن تعرفها حتى لا تكررها.`,
      ], preOrdered: [
        `**الإدارة وحدها تختبر.** هي تعرف الهدف، لا حركات كل يوم.`,
        `**الجميع على الحساب نفسه.** فلا تُجرَّب الصلاحيات أبداً.`,
        `**لا نتيجة متوقعة مكتوبة.** يعطي كل شخص رأيه، ولا أحد مخطئ.`,
        `**شبكة Wi-Fi الجيدة في المكتب.** الشاحنة لا تملكها.`,
        `**ملاحظات صوتية في مجموعة محادثة.** لا يجدها أحد يوم الثلاثاء.`,
        `**عشرة منتجات في القائمة.** ويصل الكتالوج الحقيقي يوم الافتتاح.`,
        `**من طوّر البرنامج يمسك الفأرة.** هو يحفظ الطريق الصحيح. وزملاؤك في يومهم الأول لا يعرفونه.`,
        `**التصحيح أثناء الاختبار.** عند الظهر، لا يعرف أحد أي إصدار على الشاشة.`,
        `**إعادة ما صُحّح فقط.** وقد يكون الباقي قد تغيّر.`,
        `**قول نعم لأن الوقت تأخر.** يمكن أن ينتظر القرار صباح اليوم التالي.`,
      ] },
      { heading: 'برنامجك مفتوح منذ أشهر، ولا دفتر له', body: [
        `لم يفت الأوان، ولا داعي للندم. ابدأ بعشرة أسطر هذا الأسبوع.`,
      ], preOrdered: [
        `**خذ آخر خمس مشكلات** اضطر أحد إلى إصلاحها يدوياً.`,
        `**أضف خمسة أسطر للمال والمخزون.** طلب، وتخفيض، وإلغاء، وإرجاع، ومجموع المساء.`,
        `**اكتب النتيجة المتوقعة،** واطلب من شخصين قراءتها. إذا اختلفا، فقد وجدت قاعدة لم تكن مكتوبة في أي مكان.`,
        `**جرّبها على نسخة الاختبار.** إذا لم تكن هناك نسخة، فهذا أول طلب لك.`,
        `**أعدها قبل كل تحديث.** وأضف سطراً عند كل مفاجأة جديدة.`,
      ], after: [
        `وإذا أظهرت الأسطر أن كل تغيير يعطّل شيئاً آخر، صار السؤال أوسع. وله صفحته: [تدقيق الشيفرة](${L.audit}).`,
        `وإذا لم تبنِ شيئاً بعد، فما تحتاج إلى اختباره ليس برنامجاً بل فكرة: [اختبار فكرة تطبيق](${L.idee}).`,
      ] },
      { heading: 'اثنتا عشرة كلمة للشخص التقني', body: [
        `جملة لكل كلمة، حتى تتابع الاجتماع.`,
      ], list: [
        `**اختبار القبول (UAT).** الاختبار الذي يجريه من سيستخدمون الأداة.`,
        `**التراجع (Regression).** شيء كان يعمل، ثم توقف بعد تغيير.`,
        `**الاختبار السريع (Smoke test).** بضع عمليات تحقق قصيرة جداً، لمعرفة هل يستحق الإصدار أن يُختبر.`,
        `**بيئة ما قبل النشر (Staging).** نسخة الاختبار، القريبة من الأداة الحقيقية.`,
        `**البيانات الثابتة (Fixture).** الزبائن والمنتجات المُختلَقة، معادة إلى البداية قبل الاختبار.`,
        `**الخطورة (Severity).** ما الذي تمنعه المشكلة.`,
        `**الأولوية (Priority).** متى نهتم بها.`,
        `**الحالة الحدّية (Edge case).** الصفر، والواحد، والحد الأقصى، وآخر يوم في الشهر.`,
        `**النسخة المبنية (Build).** إصدار محدد من التطبيق، له رقمه.`,
        `**الإصدار المرشّح (Release candidate).** الإصدار الذي تنوي فتحه إذا لم يُكتشف شيء مهم.`,
        `**الاختبار الاستكشافي (Exploratory test).** شخص يبحث بحرية، دون قائمة، ويسجّل ما يفعله. وهو مفيد بعد الأسطر، لا بدلاً منها.`,
        `**تعريف الإنجاز (Definition of done).** ما يجب أن يتحقق حتى يقال إن العمل انتهى. ويصفه دليل Scrum بأنه وصف رسمي لحالة المنتج حين يبلغ الجودة المطلوبة ([الصفحة](${L.scrum})).`,
      ] },
      { heading: 'أفضل الشركات لتطوير تطبيق في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تنقل قوائمنا ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **ولم تتحقق هذه القوائم من الطريقة التي تنظّم بها كل شركة اختبار القبول.** إليك أين تنظر، ثم ماذا تسأل.`,
      ], list: [
        `**تطبيق، على أي منصة:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**برنامج إدارة على مقاس عملك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**تطبيق جوال:** [شركات تطوير تطبيقات الجوال](${L.mobiles}).`,
        `**موقع:** [وكالات تصميم المواقع](${L.agences}).`,
        `**نظرة أوسع:** [شركات المعلوماتية](${L.infos}).`,
      ], after: [
        `ثم ستة أسئلة عن اختبار القبول، للجميع، ومنهم نحن. **وانتبه قبل كل شيء إلى دقة الجواب.**`,
      ], ordered: [
        `**«هل ستكون لنا نسخة اختبار منفصلة، وابتداءً من متى؟»**`,
        `**«هل يمكننا أن نعطيكم أسطر الاختبار قبل البداية؟»**`,
        `**«أين تُكتب الملاحظات، ومن يرى القائمة؟»**`,
        `**«ما الذي تعيدون تجربته من جهتكم بعد كل تصحيح؟»**`,
        `**«كيف سيصل التطبيق إلى هواتفنا قبل نشره؟»**`,
        `**«ماذا يقول العقد عن الملاحظات المفتوحة وقت القبول؟»** اطلب من محامٍ أن يقرأ الجواب.`,
      ] },
      { heading: 'Symloop وأسطر اختبارك', body: [
        `شركة Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تطوّر برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، ومنتجات SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون أو في أوروبا.`,
        `**هل تحضّر لتطبيق؟ أحضر عشرة أسطر اختبار إلى أول لقاء.** فهي تصف حاجتك أفضل من عرض طويل. أربع نقاط تعرفها.`,
      ], list: [
        `**نطاق مكتوب قبل البداية.** وهو المصدر الطبيعي لأسطرك: كل جملة فيه يمكن أن تصبح موقفاً يُجرَّب.`,
        `**عرض توضيحي كل أسبوعين.** يمكنك أن تجرّب فيه أسطرك مع تقدّم العمل، بدل أن تكتشف كل شيء في النهاية.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** اقرأه في مصدره.`,
      ], after: [
        `إذا كانت نقطة من اختبار القبول تهمّك، مثل نسخة الاختبار أو عدد الجولات أو متابعة الملاحظات، فاطلب كتابتها في النطاق قبل البداية. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الجوال](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن اختبار القبول', faq: [
        { q: 'ما هو دفتر الاختبار؟', a: `هو القائمة المكتوبة للمواقف الحقيقية التي تجرّبها في برنامج قبل أن تقبله. يذكر كل سطر البداية والفعل والنتيجة المتوقعة ومن يجرّب وعلى أي جهاز. وينجح السطر أو يفشل. وما يفشل يصبح ملاحظة مع دليل، ثم يُعاد السطر بعد التصحيح.` },
        { q: 'ما الفرق بين دفتر الاختبار ودفتر الشروط؟', a: `يقول [دفتر الشروط](${L.cahier}) ما تريده قبل البناء. ويقول دفتر الاختبار كيف سترى أنه موجود قبل القبول. وأحدهما يغذّي الآخر: كل طلب في الأول قد يعطي سطراً أو عدة أسطر في الثاني.` },
        { q: 'من يكتب دفتر الاختبار؟', a: `من يقومون بالعمل: المبيعات والمستودع والتوصيل والمكتب. وتضيف الإدارة ما هو ممنوع. ويمكن للفريق المطوّر أن يقرأ ويُكمل. ويمسك شخص واحد الملف حتى تبقى الأرقام والكلمات نفسها.` },
        { q: 'كم سطراً يلزم؟', a: `بقدر ما لديك من مواقف تكلّفك كثيراً إذا فشلت. في مثالنا المركّب 60 سطراً. ولتطبيق صغير، ابدأ بعشرين: خمسة للمال، وخمسة للأخطاء، وخمسة للصلاحيات، وخمسة صباحات صعبة حقيقية. وأضف سطراً عند كل مفاجأة.` },
        { q: 'هل لديكم مثال لحالة اختبار لتطبيق جوال؟', a: `نعم. البداية: المتبقي 10 علب، وحساب بائع، وهاتف في وضع الطيران. الفعل: طلب علبتين، ثم التأكيد، ثم إعادة الشبكة. المتوقع: تعرض الشاشة «قيد الانتظار»، ويُرسَل الطلب مرة واحدة فقط، ويصبح المخزون ثماني علب. وتجد أربعة عشر سطراً مملوءاً في أعلى الصفحة.` },
        { q: 'ما هو محضر اختبار القبول؟', a: `هو الوثيقة التي تلخّص الاختبار: الإصدار والتاريخ والحاضرون، والأسطر المجرَّبة والناجحة والفاشلة، والملاحظات مع المسؤول عنها وتاريخها، ثم القرار. وتجد نموذجاً مملوءاً في أعلى الصفحة. أما أثره فيتوقف على عقدك: اسأل محامياً قبل توقيعه.` },
        { q: 'هل يمكن القبول مع وجود ملاحظات؟', a: `هذا واحد من الأجوبة الأربعة. اكتب كل ملاحظة ودرجة خطورتها والحل البديل الممكن ومن يتابعها وتاريخ المحاولة القادمة. وتحقق مما ينص عليه عقدك. وإذا كانت ملاحظة توقف عمل فريق، ففكّر في البدء بفريق آخر.` },
        { q: 'كم من الوقت يستمر الاختبار؟', a: `احسب بالأسطر لا بالأيام. ينتهي الاختبار حين تُجرَّب الأسطر المقررة، وتُصحَّح الأسطر الفاشلة وتُعاد، وتبقى قائمتك القصيرة ناجحة. وإذا ضاق الوقت، فاحذف التفاصيل، ولا تحذف المال ولا المخزون ولا الصلاحيات.` },
        { q: 'هل تعوّض اختبارات الفريق المطوّر اختباراتي؟', a: `لا، والعكس صحيح أيضاً. يتحقق الفريق من أن البرنامج يفعل ما كُتب. وتتحقق أنت من أنه يخدم عملك، باستثناءاتك وأجهزتك. اطلب رؤية اختباراته، وأعطه أسطرك مبكراً.` },
        { q: 'هل يجب الاختبار مع زبائن حقيقيين؟', a: `ليس في اختبار القبول. استخدم زبائن مُختلَقين، على نسخة اختبار لا ترسل شيئاً إلى أشخاص حقيقيين. وبعد ذلك، تتيح لك مرحلة تجريبية مع فريق صغير أن ترى أيام عمل حقيقية، والأداة القديمة ما زالت بجانبك.` },
        { q: 'كيف أختبر تطبيقاً على iPhone وAndroid قبل نشره؟', a: `على iPhone عبر TestFlight: حتى 100 مختبِر داخلي و10 000 مختبِر خارجي، و90 يوماً على الأكثر لكل إصدار. وعلى Android عبر الاختبار الداخلي أو المغلق أو المفتوح في Google Play. يرسل الفريق دعوة، وتثبّت أنت إصدار الاختبار على هاتفك.` },
        { q: 'ماذا أفعل إذا عطّل تصحيح شيئاً آخر؟', a: `سجّله ملاحظةً عادية مع خطواتها. ثم أضف السطر الذي أظهره إلى قائمتك القصيرة، التي تعيدها بعد كل دفعة. في مثالنا المركّب، تُظهر إعادة 13 سطراً من أصل 60 خمسة من الأمور السبعة التي تعطّلت.` },
      ] },
    ],
    pullQuotes: [
      { after: 7, text: 'السطر الذي لا يحمل نتيجة متوقعة نزهة.' },
      { after: 14, text: 'شبكة المكتب لا تركب الشاحنة.' },
      { after: 25, text: 'يأتي الشريط بعد الشاحنات.' },
    ],
    cta: { eyebrow: 'عشرة أسطر للبداية', title: 'أي صباح صعب تريد أن تتجنّبه؟', body: 'أخبرنا بعشرة مواقف حقيقية من عملك، دون أي بيانات زبائن. شركة Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البداية، وعرض توضيحي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.livrer, kind: 'التسليم', name: 'تسليم تطبيق دون تعطيله' },
      { href: L.cahier, kind: 'قبل البناء', name: 'دفتر شروط التطبيق' },
      { href: L.audit, kind: 'الفهم', name: 'تدقيق الشيفرة: إبقاء أو إصلاح أو إعادة كتابة' },
      { href: L.publier, kind: 'النشر', name: 'نشر التطبيق على Google Play وApp Store خطوة بخطوة' },
      { href: L.roles, kind: 'الصلاحيات', name: 'من يرى ماذا، ومن يغيّر ماذا' },
      { href: L.maj, kind: 'بعد ذلك', name: 'تحديث تطبيق جوال' },
    ] },
  },
};

const KEYWORDS = "cahier de recette informatique, cahier de recette, recette informatique, recette logiciel, exemple de cahier de recette, PV de recette, plan de test, cas de test, comment tester une application mobile, tester une application web, user acceptance testing, UAT test cases example, acceptance test plan, how to test a mobile app before launch, اختبار قبول البرمجيات, دفتر الاختبار, اختبار القبول, محضر اختبار القبول, خطة الاختبار, حالات الاختبار";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
