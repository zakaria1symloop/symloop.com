import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public.mjs';

const SLUG = 'appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public';
const FIGURES = ['plis', 'remise', 'quinzaine', 'bareme'];
const DATE = '2026-12-20';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  topit: '/top-entreprises-informatiques-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  avis: '/sites-appels-d-offres-algerie/',
  datacenters: '/data-centers-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  candidat: '/blog/logiciel-appel-d-offres-algerie-2027-ia-veille-des-avis-lecture-du-cahier-des-charges-pieces-a-fournir-memoire-technique-controle-avant-depot/',
  courrier: '/blog/logiciel-gestion-de-courrier-bureau-d-ordre-algerie-2027-courrier-arrivee-depart-enregistrement-numerisation-affectation-delai-de-reponse/',
  entreprise: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  siteweb: '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/',
  digital: '/blog/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter/',
};

const CONTENT = {
  fr: {
    kind: 'Appel d’offres logiciel · Organisme public · Algérie · 2027', title: 'Appel d’offres développement logiciel en Algérie (2027) : le cahier des charges technique d’un organisme public',
    dek: 'Appel d’offres développement logiciel en Algérie (2027) : ce que la partie technique du cahier des charges doit fixer pour qu’un organisme public reçoive des offres comparables, garde son code et ses comptes, et voie le logiciel avancer toutes les deux semaines. Cas d’usage, lots, recette, grille de notation, preuves à demander et un plan de cahier rempli.',
    publishedAt: 'Décembre 2026', readTime: '15 min de lecture', author: 'Symloop', about: ['Appel d’offres développement logiciel', 'Appel d’offres logiciel', 'Cahier des charges technique', 'Appel d’offres application mobile', 'Appel d’offres informatique en Algérie', 'Logiciel pour un organisme public'],
    intro: [
      `**Appel d’offres développement logiciel : la partie technique du cahier des charges décide de ce que vous recevrez, bien avant le choix du prestataire.** Si elle tient en une phrase, trois candidats répondent à trois projets différents, et personne ne peut les comparer. Si elle oublie le code source et les comptes, le logiciel est livré, mais il ne vous appartient pas tout à fait.`,
      `Cette page s’adresse à la personne qui, dans une entreprise publique, une administration, un établissement public (université, hôpital) ou une collectivité locale, doit lancer une consultation ou un appel d’offres pour un logiciel sur mesure, une application mobile ou une plateforme web. **Elle ne traite que la partie technique.** La procédure de passation suit les règles de votre organisme et de votre service des marchés : nous n’en parlons pas ici. Vous n’y trouverez pas non plus de prix. Les exemples, et tous leurs nombres, sont **des exemples construits**.`,
    ],
    sections: [
      { heading: 'Trois offres ouvertes, trois logiciels différents', body: [
        `Le cahier disait : « un logiciel de gestion des demandes ». Trois offres arrivent. La première décrit un portail web pour le public. La deuxième, un logiciel installé sur les postes des agents. La troisième, une application mobile avec un petit tableau de bord. Les trois sont sérieuses. Aucune n’est hors sujet, puisque le sujet tenait en six mots.`,
        `Les personnes chargées d’évaluer ont alors devant elles trois réponses à trois questions. Elles ne peuvent pas dire laquelle est la meilleure : elles peuvent seulement dire laquelle elles préfèrent. **Choisissez comment le besoin est écrit : les trois offres se rapprochent ou s’éloignent.**`,
      ], visual: 'plis', after: [
        `**Une offre répond à ce qui est écrit.** Un candidat qui devine prend un risque : s’il ajoute ce que vous n’avez pas demandé, son offre grossit ; s’il s’en tient à la phrase, elle paraît mince. Dans les deux cas, ce n’est pas sa compétence que vous mesurez, c’est sa façon de deviner.`,
        `**Le remède est court.** Quelques pages de cas d’usage, écrits simplement, suffisent pour que tout le monde réponde au même logiciel. C’est le travail de la section suivante.`,
      ] },
      { heading: 'Écrire le besoin en cas d’usage, pas en modules', body: [
        `Un module est un mot : « courrier », « statistiques », « utilisateurs ». Un cas d’usage est une phrase que l’on peut vérifier : quelqu’un fait quelque chose et obtient un résultat. C’est la seule forme que l’on peut à la fois estimer, démontrer et recetter.`,
        `Pour chaque cas d’usage, écrivez quatre choses.`,
      ], preOrdered: [
        `**Qui.** Le rôle, pas la personne : l’agent d’accueil, le chef de service, le citoyen, l’étudiant, le fournisseur.`,
        `**Fait quoi.** Une action, avec son point de départ : « enregistre un courrier arrivé à partir du document scanné ».`,
        `**Pour quel résultat.** Ce qui existe après : un numéro, un accusé de réception, une ligne dans un registre, un message envoyé.`,
        `**Comment on le vérifie.** Le test que vous ferez vous-même le jour de la recette : « le courrier enregistré apparaît dans la liste du service destinataire, avec son numéro ».`,
      ], after: [
        `Ajoutez ensuite **les utilisateurs et les volumes** : combien de personnes par rôle, combien en même temps aux heures chargées, combien de dossiers par jour et par an, quelle taille de pièces jointes, combien de temps on les garde. Ces nombres changent la construction du logiciel ; sans eux, chaque candidat choisit les siens.`,
        `Dites aussi **ce qui n’est pas demandé**. Une ligne « hors périmètre » évite qu’un candidat l’ajoute pour bien faire et qu’un autre l’oublie de bonne foi.`,
        `La méthode complète, avec le tri entre première version, suite et jamais, est dans [le cahier des charges d’une application ou d’une plateforme](${L.cahier}). Pour un besoin fréquent dans un organisme, voyez [le logiciel de gestion du courrier et du bureau d’ordre](${L.courrier}).`,
      ] },
      { heading: 'Cahier des charges logiciel : les onze points que la partie technique doit fixer', body: [
        `Un cahier des charges logiciel n’a pas besoin d’être long. Il a besoin de ne rien laisser au hasard sur ces onze points. Pour chacun, une demi-page suffit souvent.`,
      ], list: [
        `**1. Le périmètre, en cas d’usage.** Avec, pour chacun, le test qui servira à la recette.`,
        `**2. Les utilisateurs et les volumes.** Rôles, nombre de personnes, dossiers par jour, pièces jointes, durée de conservation.`,
        `**3. L’hébergement et les données.** Où le logiciel tourne et où vivent les données : sur les serveurs de l’organisme, ou chez un hébergeur situé dans le pays. Si une règle s’impose à votre organisme, votre direction la connaît ; le cahier en donne le résultat, en une phrase claire.`,
        `**4. Le code source et les comptes.** Le code est remis dans un dépôt au nom de l’organisme. Les comptes d’hébergement, le nom de domaine et les comptes des stores sont ouverts à son nom dès le premier jour.`,
        `**5. Les langues.** Français et arabe, avec l’écriture de droite à gauche pour l’arabe : écrans, messages, documents imprimés, notifications. Dites qui fournit les traductions.`,
        `**6. Les liens avec l’existant.** Les logiciels déjà en place, ce qu’ils doivent échanger, dans quel sens, et qui donne l’accès. Dites aussi quelles données anciennes sont à reprendre, et dans quel état elles sont.`,
        `**7. La sécurité et les accès.** Les rôles et ce que chacun peut voir, le journal de qui a fait quoi, les sauvegardes et l’essai de restauration.`,
        `**8. La recette, lot par lot.** Qui teste, sur quelles données, avec quelle liste de tests, et ce qui se passe quand un test échoue.`,
        `**9. La formation.** Pour qui, sous quelle forme, avec quels supports, et qui formera les nouveaux arrivants ensuite.`,
        `**10. La garantie et la maintenance.** Ce qui est corrigé sans discussion après la livraison, puis ce qui est assuré ensuite : mises à jour, corrections, petites évolutions, et la façon de signaler un défaut.`,
        `**11. La réversibilité.** Ce que le prestataire remet à la fin pour qu’un autre, ou votre propre équipe, puisse continuer : code, données, documentation, mots de passe, et un temps de passation.`,
      ], after: [
        `Chacun de ces points doit pouvoir se cocher dans une offre : « présent », « absent », « flou ». Si vous ne savez pas comment vous le vérifierez, récrivez-le.`,
        `Pour l’hébergement dans le pays, deux listes sourcées aident à voir ce qui existe : [les data centers en Algérie](${L.datacenters}) et [les hébergeurs web](${L.hebergeurs}).`,
      ] },
      { heading: 'Livré, mais pas à vous : le code, les comptes et la reprise', body: [
        `C’est l’autre histoire, et elle se découvre tard. Le logiciel est livré, il marche, tout le monde est satisfait. Plus tard, il faut une modification. Le prestataire a changé d’activité, ou ne répond plus. On cherche le code source : il est sur son ordinateur. Le serveur : loué à son nom. Le nom de domaine : enregistré avec son adresse. L’application mobile : publiée sous son compte.`,
        `Rien de tout cela n’est de la mauvaise volonté. Personne ne l’avait écrit. **Cochez les clauses présentes dans votre cahier : chaque pièce change de côté.**`,
      ], visual: 'remise', after: [
        `**Le code source.** Demandez un dépôt ouvert au nom de l’organisme, où le prestataire travaille dès le début, et non une archive remise à la fin. Vous voyez ainsi le travail avancer, et vous l’avez déjà le jour où tout s’arrête.`,
        `**Les comptes.** Hébergement, nom de domaine, comptes Google Play et App Store, services d’envoi de messages : ouverts par l’organisme, avec une adresse de l’organisme, et un accès donné au prestataire. L’inverse se rattrape mal.`,
        `**Les données.** Un export complet dans un format lisible, que l’on peut demander à tout moment, et un essai de restauration fait devant vous.`,
        `**La documentation de reprise.** Comment installer, comment sauvegarder, comment mettre à jour, où sont les réglages. Elle se vérifie simplement : une personne qui n’a pas écrit le logiciel doit pouvoir le réinstaller en la suivant.`,
        `**Les briques des autres.** Le logiciel emploie presque toujours des composants libres et des services tiers. Demandez-en la liste : vous saurez de quoi il dépend, et ce qu’il faudra renouveler.`,
      ] },
      { heading: 'Découper en lots qui marchent seuls', body: [
        `Ici, un lot est une part du même logiciel, livrée et recettée à part. Savoir si les lots sont attribués ensemble ou séparément relève de votre procédure ; cette page ne parle que du découpage technique.`,
        `Le mauvais découpage suit les couches : un lot « base de données », un lot « écrans », un lot « rapports ». Aucun ne peut être essayé seul, donc rien ne peut être recetté avant la fin. Le bon découpage suit le travail des gens.`,
      ], list: [
        `**Lot 1 : le chemin principal, de bout en bout.** Le cas d’usage le plus fréquent, du début à la fin, pour un petit groupe d’utilisateurs réels. Même simple, il passe par tout : connexion, saisie, enregistrement, consultation.`,
        `**Lot 2 : ce qui rend le chemin complet.** Validation, notifications, deuxième langue, rôles fins, documents imprimés.`,
        `**Lot 3 : ce qui relie et ce qui mesure.** Liens avec les logiciels existants, reprise des anciennes données, tableau de bord.`,
        `**À part, si besoin :** l’application mobile, l’hébergement, la formation, la maintenance. Ce sont des métiers différents, et les écrire à part rend les offres plus lisibles.`,
      ], after: [
        `Trois règles simples : chaque lot se termine par une recette écrite ; chaque lot laisse quelque chose que des agents peuvent utiliser ; aucun lot ne dépend d’une décision qui n’est pas encore prise chez vous.`,
      ] },
      { heading: 'Une démonstration toutes les deux semaines, écrite dans le cahier', body: [
        `Un logiciel que l’on découvre le jour de la livraison est toujours une surprise. La seule façon de l’éviter est de le voir souvent, et de l’écrire : le rythme des démonstrations fait partie du cahier, comme le périmètre.`,
        `**Faites glisser le nombre de démonstrations tenues : le calendrier se remplit.**`,
      ], visual: 'quinzaine', after: [
        `**Ce qu’est une démonstration.** Le prestataire ouvre le logiciel, sur un serveur que vous pouvez atteindre, et déroule les cas d’usage terminés depuis la dernière fois. Vos agents essaient eux-mêmes. Des diapositives ne comptent pas.`,
        `**Ce qu’elle produit.** Un court relevé : ce qui a été montré, ce qui est accepté, ce qui est à reprendre, ce qui est décidé pour les deux semaines suivantes. Ce relevé protège les deux parties.`,
        `**Ce qu’est une recette.** À la fin de chaque lot, vous rejouez la liste de tests écrite dans le cahier, sur vos données d’essai. Un test passe ou ne passe pas. Les réserves sont listées, avec une date de reprise.`,
        `**Ce que cela demande à l’organisme.** Une personne qui connaît le métier, disponible à chaque démonstration, et qui a le droit de dire « oui », « non » ou « pas comme cela ». Sans elle, le meilleur prestataire construit dans le vide.`,
      ] },
      { heading: 'Noter l’offre technique : une grille que trois personnes rempliraient pareil', body: [
        `Cette section ne dit pas comment l’offre technique pèse dans le choix final : cela dépend de vos règles. Elle dit comment construire la note technique elle-même pour qu’elle se défende. Quatre critères suffisent dans la plupart des cas.`,
        `**Le besoin compris.** Le candidat reformule vos cas d’usage avec ses mots, pose des questions justes, signale ce qui manque. Une offre qui recopie votre cahier ne montre rien.`,
        `**La méthode.** Qui fait quoi, dans quel ordre, avec quelles démonstrations, quelle recette, quels documents remis à chaque étape.`,
        `**Les preuves montrées.** Des logiciels en service que l’on peut voir, une démonstration, des documents réels.`,
        `**La maintenance et la reprise.** Ce qui se passe après la livraison, et ce qui est remis pour que vous restiez libres.`,
        `**Cochez les critères qui comptent triple : le podium change, les notes non.**`,
      ], visual: 'bareme', after: [
        `**Les coefficients disent ce que vous craignez.** Si vous craignez surtout un logiciel à côté du besoin, la compréhension compte plus. Si vous craignez un prestataire qui n’a jamais livré, les preuves comptent plus. Si vous craignez de rester seuls après la livraison, la maintenance et la reprise comptent plus. Il n’y a pas de bonne réponse générale ; il y a la vôtre, à fixer avant d’ouvrir la première offre.`,
        `**Écrivez ce qui vaut les points.** « Méthode : sur 10 » ne suffit pas. Écrivez l’échelle : ce qui vaut le maximum, ce qui vaut la moitié, ce qui vaut zéro. Par exemple, pour les preuves : le maximum si un logiciel comparable est montré en service et qu’un interlocuteur accepte d’en parler ; la moitié si des captures et une description sont fournies ; zéro s’il n’y a que des noms.`,
        `**Faites l’essai des trois personnes.** Donnez la même offre et la même grille à trois personnes, séparément. Si leurs notes sont éloignées, la grille est floue : c’est elle qu’il faut corriger, pas les personnes.`,
      ] },
      { heading: 'Les preuves à demander aux candidats', body: [
        `Une preuve est quelque chose que l’on peut regarder. Demandez-en peu, mais demandez celles-ci.`,
      ], list: [
        `**Des références que l’on peut voir.** Un logiciel, une application ou une plateforme en service, que le candidat ouvre devant vous ou dont il montre les écrans réels. Pour chaque référence : ce qui a été construit, pour quel type d’organisation, pour combien d’utilisateurs, et ce que le candidat a fait lui-même.`,
        `**Une démonstration sur l’un de vos cas d’usage.** Choisissez-en un, le même pour tous, et demandez comment le candidat le traiterait : un écran dessiné, un logiciel proche déjà fait, un enchaînement expliqué. Vous comparez alors des réponses à la même question.`,
        `**La méthode, avec des documents réels.** Un périmètre écrit pour un autre projet, un relevé de démonstration, une liste de tests de recette, une documentation de reprise, rendus anonymes si besoin. Une méthode qui existe laisse des traces.`,
        `**L’équipe qui fera le travail.** Les rôles, l’expérience, et qui sera votre interlocuteur chaque semaine. Pas seulement la personne qui présente l’offre.`,
        `**L’après.** Comment un défaut se signale, qui répond, et ce qui est remis à la fin.`,
      ], after: [
        `**Ce qui ne prouve rien :** une liste de technologies, un nombre de pages, des logos sans explication, des promesses de délai sans calendrier. Un candidat qui pose de bonnes questions sur votre cahier vous donne, lui, une preuve de plus.`,
        `Si vous êtes de l’autre côté, candidat qui prépare un dossier, la page sur [le logiciel pour répondre aux appels d’offres](${L.candidat}) décrit la lecture du cahier et le contrôle avant dépôt.`,
      ] },
      { heading: 'Application mobile, plateforme web, IA : ce qui s’ajoute au cahier', body: [
        `Les onze points valent pour tout logiciel. Selon ce que vous commandez, ajoutez ceci.`,
      ], list: [
        `**Appel d’offres application mobile.** iOS et Android, ou un seul ; les téléphones les plus anciens à accepter ; ce qui doit marcher sans réseau ; les notifications ; la publication sous les comptes de l’organisme ; et qui publie les mises à jour ensuite.`,
        `**Plateforme web ou portail.** Les navigateurs et les tailles d’écran à couvrir, le nombre de visiteurs en même temps aux heures chargées, des formulaires utilisables au téléphone, l’accès des personnes qui voient mal ou lisent difficilement, et le poids des pages sur une connexion lente.`,
        `**Logiciel interne.** Les postes et le réseau tels qu’ils sont vraiment, les sites éloignés, les coupures, l’impression des documents, et l’annuaire des utilisateurs s’il en existe un.`,
        `**Intelligence artificielle.** Où le modèle tourne et où partent les documents, un jeu d’essai préparé avec vos vrais cas pour mesurer les réponses, et la personne qui valide avant qu’une réponse ne sorte. Un modèle de langage peut être installé sur vos propres serveurs : c’est ce que nous faisons en [déploiement privé](${L.ai}), sur site ou en Europe.`,
        `**Appel d’offres informatique plus large.** Si le même dossier mêle du matériel, du réseau et du logiciel, donnez au logiciel sa propre partie technique et sa propre grille : on ne note pas un logiciel comme on note des postes de travail.`,
      ] },
      { heading: 'Neuf erreurs qui font échouer un appel d’offres logiciel sur le plan technique', body: [
        `Aucune n’est rare. Toutes se corrigent avant la publication du cahier, et presque aucune après.`,
      ], preOrdered: [
        `**Le besoin en une phrase.** Les offres ne se comparent pas.`,
        `**La liste de fonctions recopiée d’un autre projet.** Elle décrit le logiciel d’un autre organisme.`,
        `**La technologie imposée sans raison.** Elle écarte de bons candidats et ne garantit rien. Imposez plutôt des résultats : langues, hébergement, reprise possible.`,
        `**Aucun volume.** Chacun dimensionne à sa façon, et le logiciel ralentit le jour où tout le monde s’en sert.`,
        `**La recette oubliée.** Sans liste de tests, « terminé » veut dire ce que chacun veut.`,
        `**Le code et les comptes non écrits.** Le logiciel marche, mais dépend pour toujours de celui qui l’a fait.`,
        `**La reprise des anciennes données ignorée.** C’est souvent la partie la plus longue, et personne ne l’a comptée.`,
        `**Personne du métier disponible.** Les questions restent sans réponse, et le prestataire décide à votre place.`,
        `**Une seule livraison, à la fin.** On découvre l’écart quand il n’y a plus de temps pour le corriger.`,
      ] },
      { heading: 'Exemple rempli : le plan d’un cahier des charges technique', body: [
        `Voici un plan rempli pour **un exemple construit** : un institut public de formation, fictif, qui veut une plateforme où les stagiaires déposent leurs demandes (attestations, relevés, réclamations) et où les services les traitent. Tous les nombres sont inventés pour l’exemple ; remplacez-les par les vôtres.`,
      ], list: [
        `**1. Objet.** Une plateforme web en français et en arabe, avec une application mobile pour les stagiaires, pour déposer, suivre et traiter les demandes.`,
        `**2. Utilisateurs et volumes (nombres construits).** 4 rôles : stagiaire, agent de scolarité, chef de service, administrateur. 6 000 stagiaires, 25 agents, 60 personnes connectées en même temps aux heures chargées, 150 demandes par jour, pièces jointes jusqu’à 10 Mo.`,
        `**3. Cas d’usage.** Dix cas, chacun avec son test. Exemple : « Le stagiaire dépose une demande d’attestation depuis son téléphone et reçoit un numéro de suivi. Test : la demande apparaît dans la liste de la scolarité avec ce numéro. »`,
        `**4. Hors périmètre.** Le paiement en ligne, la gestion des notes, l’emploi du temps.`,
        `**5. Hébergement et données.** Sur les serveurs de l’institut ; sauvegarde chaque nuit ; essai de restauration fait devant l’institut avant la mise en service.`,
        `**6. Code et comptes.** Dépôt de code, nom de domaine et comptes des stores au nom de l’institut, ouverts avant le début du travail.`,
        `**7. Langues.** Français et arabe pour tous les écrans, messages et documents ; l’institut fournit ses textes officiels, le prestataire fournit le reste et le fait relire.`,
        `**8. Liens avec l’existant.** Lecture de la liste des stagiaires depuis le logiciel de scolarité en place, par un export chaque nuit ; reprise des demandes tenues jusque-là dans un tableur.`,
        `**9. Sécurité et accès.** Un compte par personne, des rôles limités au service, un journal des actions que l’administrateur peut consulter.`,
        `**10. Lots et recette (calendrier construit).** Trois lots de quatre semaines, une démonstration toutes les deux semaines, une recette écrite à la fin de chaque lot sur la liste de tests du point 3.`,
        `**11. Formation.** Une séance par rôle, un guide court par rôle, une vidéo pour les stagiaires.`,
        `**12. Garantie, maintenance, reprise.** Correction des défauts après la mise en service, puis maintenance avec un seul canal pour signaler ; à la fin, remise du code, des données, de la documentation, et passation à l’équipe désignée par l’institut.`,
        `**13. Ce que l’offre technique doit contenir.** La reformulation des dix cas, le traitement détaillé du cas n° 1, des références que l’on peut voir, la méthode avec des documents réels, l’équipe, et ce qui est remis à la fin.`,
      ], after: [
        `Ce plan tient en quelques pages. Il ne dit rien de la technologie : il dit ce qui doit être vrai le jour de la recette, et à qui les choses appartiennent.`,
      ] },
      { heading: 'Les entreprises de développement logiciel à consulter en Algérie', body: [
        `Nous ne classons personne ici, et aucune liste ne remplace votre propre consultation. Pour savoir quelle entreprise de développement logiciel un organisme public peut consulter, partez de pages qui donnent leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises informatiques en Algérie](${L.topit}) : des sociétés de développement établies dans le pays, logiciel, web et mobile.`,
        `[Les entreprises de développement d’applications en Algérie](${L.topapp}) : des sociétés dont on peut vérifier les applications livrées.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.surmesure}) : des sociétés dont des projets sont décrits publiquement.`,
        `[Les sites et applications d’appels d’offres en Algérie](${L.avis}) : où les avis se publient et se consultent.`,
      ], after: [
        `Dans ces listes, cherchez moins un nom qu’un signe : la société montre-t-elle des logiciels en service, décrit-elle sa façon de travailler, répond-elle par des questions précises quand on lui envoie deux pages de besoin ? Avant tout, le guide [sur mesure ou logiciel existant](${L.entreprise}) aide à vérifier que le besoin demande bien un développement.`,
      ] },
      { heading: 'Consulter Symloop pour un logiciel, une application ou une plateforme', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Nous construisons des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA. Plus de 100 projets livrés, note de 5,0 sur Clutch.`,
        `Ce que cette page demande à un prestataire est notre façon ordinaire de travailler.`,
      ], preOrdered: [
        `**Un périmètre écrit avant de commencer.** Ce qui sera construit est écrit, et relu avec vous, avant la première ligne de code.`,
        `**Le code et les comptes à votre nom.** Dépôt, hébergement, domaine, stores : au nom du client dès le départ.`,
        `**Une démo toutes les deux semaines.** Le logiciel ouvert devant vous, sur vos cas d’usage.`,
        `**L’IA là où vous le décidez.** Pour les projets qui en ont besoin, un modèle de langage en [déploiement privé](${L.ai}), sur site ou en Europe.`,
      ], after: [
        `Si votre organisme prépare une consultation, Symloop peut être l’une des sociétés consultées. Envoyez-nous votre besoin en deux pages, ou seulement la liste de vos cas d’usage : c’est assez pour dire comment nous découperions le travail et ce que montrerait la première démonstration. Voir [le logiciel sur mesure chez Symloop](${L.soft}) ou [nous écrire](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment rédiger le cahier des charges technique d’un appel d’offres développement logiciel ?', a: 'Écrivez le besoin en cas d’usage (qui, fait quoi, pour quel résultat, comment on le vérifie), ajoutez les utilisateurs et les volumes, puis fixez l’hébergement et les données, le code source et les comptes au nom de l’organisme, les langues, les liens avec l’existant, la sécurité, la recette par lot, la formation, la garantie et la maintenance, et la réversibilité. Terminez par ce que l’offre technique doit contenir, pour que toutes les offres aient la même forme.' },
        { q: 'Quelle entreprise algérienne peut développer un logiciel pour notre établissement ?', a: 'Plusieurs sociétés établies en Algérie développent des logiciels sur mesure, des applications et des plateformes. Pour les repérer, partez de listes qui donnent leurs sources, comme celles des entreprises informatiques et du développement de logiciel sur mesure en Algérie publiées sur symloop.com, puis demandez à chacune des références que l’on peut voir et une démonstration. Symloop, société de logiciel à Alger et à Sétif, plus de 100 projets livrés, est l’une des sociétés que vous pouvez consulter.' },
        { q: 'Cette page explique-t-elle la procédure d’appel d’offres ?', a: 'Non. La procédure de passation suit les règles de votre organisme et de votre service des marchés. Cette page ne couvre que la partie technique : ce que le logiciel doit faire, comment on le vérifie, à qui il appartient et comment noter une offre technique.' },
        { q: 'Faut-il exiger le code source ?', a: 'Oui, et tôt : un dépôt ouvert au nom de l’organisme, dans lequel le prestataire travaille dès le début. Ajoutez les comptes d’hébergement, le nom de domaine et les comptes des stores au nom de l’organisme, un export des données et une documentation de reprise. Sans ces pièces, le logiciel marche mais dépend de celui qui l’a fait.' },
        { q: 'Où héberger le logiciel d’un organisme public ?', a: 'Le cahier doit le dire en une phrase : sur les serveurs de l’organisme, ou chez un hébergeur situé dans le pays. Si une règle s’impose à votre organisme, c’est votre direction qui la connaît. Demandez aussi les sauvegardes, un essai de restauration et la liste des personnes qui ont accès aux serveurs.' },
        { q: 'Que faut-il ajouter pour un appel d’offres d’application mobile ?', a: 'Les systèmes visés (iOS, Android), les téléphones les plus anciens à accepter, ce qui doit marcher sans réseau, les notifications, la publication sous les comptes de l’organisme et la façon dont les mises à jour seront publiées après la livraison.' },
        { q: 'Comment noter l’offre technique d’un logiciel ?', a: 'Avec peu de critères, par exemple le besoin compris, la méthode, les preuves montrées, la maintenance et la reprise. Pour chacun, écrivez ce qui vaut le maximum, la moitié et zéro, fixez les coefficients avant d’ouvrir les offres, et vérifiez que trois personnes notent la même offre de façon proche. La place de cette note dans le choix final dépend des règles de votre organisme.' },
        { q: 'Comment découper un projet logiciel en lots ?', a: 'En suivant le travail des utilisateurs, pas les couches techniques. Le premier lot traite le cas le plus fréquent de bout en bout ; les suivants ajoutent validation, langues, liens avec l’existant et tableau de bord. Chaque lot se termine par une recette écrite et laisse quelque chose d’utilisable.' },
        { q: 'Pourquoi demander une démonstration toutes les deux semaines ?', a: 'Parce qu’un écart vu tôt se corrige vite, alors qu’un écart vu à la livraison remet tout en cause. Écrivez ce rythme dans le cahier : le prestataire ouvre le logiciel, vos agents essaient, et un relevé dit ce qui est accepté.' },
        { q: 'Quelle différence entre garantie et maintenance pour un logiciel ?', a: 'La garantie corrige les défauts de ce qui a été livré. La maintenance garde le logiciel en état de marche dans le temps : mises à jour, corrections, petites évolutions. Écrivez les deux à part, avec la façon de signaler un défaut et ce qui est remis à la fin.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une offre répond à ce qui est écrit, pas à ce qui est pensé.' },
      { after: 6, text: 'Fixez les coefficients avant d’ouvrir la première offre.' },
    ],
    cta: { eyebrow: 'Votre consultation, votre cahier', title: 'Parlons de la partie technique', body: 'Envoyez-nous votre besoin en deux pages, ou seulement la liste de vos cas d’usage. C’est assez pour dire comment découper en lots et quoi montrer à la première démonstration. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.siteweb, kind: 'Appel d’offres site web', name: 'Site ou portail d’un organisme public : le cahier des charges technique' },
      { href: L.digital, kind: 'Service public en ligne', name: 'Digitalisation des services publics : ce qu’il faut construire' },
      { href: L.cahier, kind: 'Cahier des charges', name: 'Quoi écrire, comparer trois devis' },
      { href: L.entreprise, kind: 'Choisir', name: 'Sur mesure ou logiciel existant' },
      { href: L.courrier, kind: 'Organisme', name: 'Courrier et bureau d’ordre' },
      { href: L.candidat, kind: 'Côté candidat', name: 'Logiciel pour répondre aux appels d’offres' },
      { href: L.surmesure, kind: 'Liste', name: 'Logiciel sur mesure en Algérie' },
      { href: L.topit, kind: 'Liste', name: 'Entreprises informatiques en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Logiciel sur mesure chez Symloop' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre consultation' },
    ] },
  },
  en: {
    kind: 'Software tender · Public body · Algeria · 2027', title: 'Software development tender in Algeria (2027): the technical specification of a public body',
    dek: 'Software development tender in Algeria (2027): what the technical part of the specification must fix so that a public body receives offers it can compare, keeps its code and its accounts, and sees the software move forward every two weeks. Use cases, lots, acceptance tests, a scoring grid, the proof to ask for and a filled-in specification outline.',
    publishedAt: 'December 2026', readTime: '15 min read', author: 'Symloop', about: ['Software development tender', 'Software tender', 'Technical specification', 'Mobile app tender', 'IT tender in Algeria', 'Software for a public body'],
    intro: [
      `**Software development tender: the technical part of the specification decides what you will receive, long before the provider is chosen.** If it fits in one sentence, three bidders answer three different projects, and nobody can compare them. If it forgets the source code and the accounts, the software is delivered, but it is not quite yours.`,
      `This page is for the person who, in a public company, an administration, a public institution (university, hospital) or a local authority, has to launch a consultation or a tender for custom software, a mobile app or a web platform. **It covers the technical part only.** The award procedure follows the rules of your body and of its procurement department: we do not discuss it here. You will find no prices either. The examples, and all their numbers, are **constructed examples**.`,
    ],
    sections: [
      { heading: 'Three offers opened, three different pieces of software', body: [
        `The specification said: “a request management software”. Three offers arrive. The first describes a web portal for the public. The second, software installed on the staff’s computers. The third, a mobile app with a small dashboard. All three are serious. None is off topic, since the topic was four words long.`,
        `The people in charge of evaluating now have three answers to three questions in front of them. They cannot say which is best: they can only say which one they prefer. **Choose how the need is written: the three offers move closer or apart.**`,
      ], visual: 'plis', after: [
        `**An offer answers what is written.** A bidder who guesses takes a risk: if they add what you did not ask for, their offer grows; if they stick to the sentence, it looks thin. Either way, you are not measuring their skill, you are measuring their way of guessing.`,
        `**The cure is short.** A few pages of use cases, written plainly, are enough for everyone to answer the same software. That is the work of the next section.`,
      ] },
      { heading: 'Write the need as use cases, not as modules', body: [
        `A module is a word: “mail”, “statistics”, “users”. A use case is a sentence that can be checked: someone does something and gets a result. It is the only form that can be estimated, demonstrated and accepted at the same time.`,
        `For each use case, write four things.`,
      ], preOrdered: [
        `**Who.** The role, not the person: the front-desk agent, the head of department, the citizen, the student, the supplier.`,
        `**Does what.** One action, with its starting point: “registers an incoming letter from the scanned document”.`,
        `**For what result.** What exists afterwards: a number, an acknowledgement, a line in a register, a message sent.`,
        `**How it is checked.** The test you will run yourself on acceptance day: “the registered letter appears in the list of the receiving department, with its number”.`,
      ], after: [
        `Then add **the users and the volumes**: how many people per role, how many at the same time at busy hours, how many files per day and per year, what size of attachments, how long they are kept. These numbers change how the software is built; without them, each bidder picks their own.`,
        `Also say **what is not asked for**. One “out of scope” line stops one bidder from adding it to do well and another from leaving it out in good faith.`,
        `The full method, with the sorting between first version, later and never, is in [the specification of an app or a platform](${L.cahier}). For a need that is common in a public body, see [mail management and registry office software](${L.courrier}).`,
      ] },
      { heading: 'Software specification: the eleven points the technical part must fix', body: [
        `A software specification does not need to be long. It needs to leave nothing to chance on these eleven points. For each, half a page is often enough.`,
      ], list: [
        `**1. The scope, as use cases.** With, for each one, the test that will be used at acceptance.`,
        `**2. The users and the volumes.** Roles, number of people, files per day, attachments, how long data is kept.`,
        `**3. Hosting and data.** Where the software runs and where the data lives: on the body’s own servers, or with a host located in the country. If a rule applies to your body, your management knows it; the specification gives its result, in one clear sentence.`,
        `**4. The source code and the accounts.** The code is delivered in a repository in the body’s name. The hosting accounts, the domain name and the store accounts are opened in its name from the first day.`,
        `**5. The languages.** French and Arabic, with right-to-left writing for Arabic: screens, messages, printed documents, notifications. Say who provides the translations.`,
        `**6. The links with existing systems.** The software already in place, what it must exchange, in which direction, and who gives access. Also say which old data must be taken over, and what state it is in.`,
        `**7. Security and access.** The roles and what each can see, the log of who did what, the backups and the restore test.`,
        `**8. Acceptance, lot by lot.** Who tests, on what data, with which list of tests, and what happens when a test fails.`,
        `**9. Training.** For whom, in what form, with what materials, and who will train newcomers afterwards.`,
        `**10. Warranty and maintenance.** What is fixed without discussion after delivery, then what is provided afterwards: updates, fixes, small changes, and the way to report a defect.`,
        `**11. Reversibility.** What the provider hands over at the end so that another one, or your own team, can carry on: code, data, documentation, passwords, and a handover period.`,
      ], after: [
        `Each of these points must be something you can tick in an offer: “present”, “absent”, “vague”. If you do not know how you will check it, rewrite it.`,
        `For hosting in the country, two sourced lists help to see what exists: [data centers in Algeria](${L.datacenters}) and [web hosts](${L.hebergeurs}).`,
      ] },
      { heading: 'Delivered, but not yours: the code, the accounts and the handover', body: [
        `This is the other story, and it is discovered late. The software is delivered, it works, everyone is satisfied. Later, a change is needed. The provider has moved to another activity, or no longer answers. People look for the source code: it is on the provider’s computer. The server: rented in the provider’s name. The domain name: registered with the provider’s address. The mobile app: published under the provider’s account.`,
        `None of this is bad will. Nobody had written it down. **Tick the clauses present in your specification: each item changes sides.**`,
      ], visual: 'remise', after: [
        `**The source code.** Ask for a repository opened in the body’s name, where the provider works from the start, not an archive handed over at the end. You see the work move forward, and you already have it on the day everything stops.`,
        `**The accounts.** Hosting, domain name, Google Play and App Store accounts, message-sending services: opened by the body, with an address of the body, and access given to the provider. The other way round is hard to undo.`,
        `**The data.** A full export in a readable format, which can be requested at any time, and a restore test carried out in front of you.`,
        `**The handover documentation.** How to install, how to back up, how to update, where the settings are. It is checked simply: a person who did not write the software must be able to reinstall it by following it.`,
        `**Other people’s building blocks.** Software almost always uses open components and third-party services. Ask for the list: you will know what it depends on, and what will have to be renewed.`,
      ] },
      { heading: 'Split into lots that work on their own', body: [
        `Here, a lot is a part of the same software, delivered and accepted separately. Whether lots are awarded together or separately is a matter for your procedure; this page only talks about the technical split.`,
        `The bad split follows the layers: a “database” lot, a “screens” lot, a “reports” lot. None can be tried alone, so nothing can be accepted before the end. The good split follows people’s work.`,
      ], list: [
        `**Lot 1: the main path, end to end.** The most frequent use case, from start to finish, for a small group of real users. Even if simple, it goes through everything: login, entry, saving, lookup.`,
        `**Lot 2: what makes the path complete.** Validation, notifications, second language, fine-grained roles, printed documents.`,
        `**Lot 3: what connects and what measures.** Links with existing software, taking over old data, dashboard.`,
        `**Separately, if needed:** the mobile app, hosting, training, maintenance. These are different trades, and writing them separately makes offers easier to read.`,
      ], after: [
        `Three simple rules: each lot ends with a written acceptance test; each lot leaves something staff can use; no lot depends on a decision that has not yet been taken on your side.`,
      ] },
      { heading: 'A demonstration every two weeks, written into the specification', body: [
        `Software discovered on delivery day is always a surprise. The only way to avoid it is to see it often, and to write it down: the rhythm of demonstrations is part of the specification, like the scope.`,
        `**Drag the number of demonstrations held: the calendar fills.**`,
      ], visual: 'quinzaine', after: [
        `**What a demonstration is.** The provider opens the software, on a server you can reach, and goes through the use cases finished since last time. Your staff try it themselves. Slides do not count.`,
        `**What it produces.** A short record: what was shown, what is accepted, what must be redone, what is decided for the next two weeks. This record protects both sides.`,
        `**What an acceptance test is.** At the end of each lot, you replay the list of tests written in the specification, on your test data. A test passes or does not. Reservations are listed, with a date for the fix.`,
        `**What it asks of the body.** One person who knows the work, available at each demonstration, and who has the right to say “yes”, “no” or “not like this”. Without that person, the best provider builds in a vacuum.`,
      ] },
      { heading: 'Scoring the technical offer: a grid three people would fill in the same way', body: [
        `This section does not say how the technical offer weighs in the final choice: that depends on your rules. It says how to build the technical mark itself so that it can be defended. Four criteria are enough in most cases.`,
        `**The need understood.** The bidder restates your use cases in their own words, asks the right questions, points out what is missing. An offer that copies your specification shows nothing.`,
        `**The method.** Who does what, in what order, with which demonstrations, which acceptance test, which documents handed over at each step.`,
        `**The proof shown.** Software in service that can be seen, a demonstration, real documents.`,
        `**Maintenance and handover.** What happens after delivery, and what is handed over so that you stay free.`,
        `**Tick the criteria that count triple: the podium changes, the marks do not.**`,
      ], visual: 'bareme', after: [
        `**The weights say what you fear.** If you mostly fear software that misses the need, understanding counts more. If you fear a provider who has never delivered, proof counts more. If you fear being left alone after delivery, maintenance and handover count more. There is no right general answer; there is yours, to be fixed before opening the first offer.`,
        `**Write what earns the points.** “Method: out of 10” is not enough. Write the scale: what earns the maximum, what earns half, what earns zero. For proof, for example: the maximum if comparable software is shown in service and a contact agrees to talk about it; half if screenshots and a description are provided; zero if there are only names.`,
        `**Run the three-people test.** Give the same offer and the same grid to three people, separately. If their marks are far apart, the grid is vague: the grid is what must be corrected, not the people.`,
      ] },
      { heading: 'The proof to ask bidders for', body: [
        `Proof is something you can look at. Ask for little, but ask for these.`,
      ], list: [
        `**References you can see.** Software, an app or a platform in service, which the bidder opens in front of you or whose real screens they show. For each reference: what was built, for what kind of organisation, for how many users, and what the bidder did themselves.`,
        `**A demonstration on one of your use cases.** Choose one, the same for everyone, and ask how the bidder would handle it: a drawn screen, similar software already built, a sequence explained. You are then comparing answers to the same question.`,
        `**The method, with real documents.** A written scope for another project, a demonstration record, a list of acceptance tests, handover documentation, made anonymous if needed. A method that exists leaves traces.`,
        `**The team that will do the work.** The roles, the experience, and who will be your contact every week. Not only the person presenting the offer.`,
        `**Afterwards.** How a defect is reported, who answers, and what is handed over at the end.`,
      ], after: [
        `**What proves nothing:** a list of technologies, a number of pages, logos without explanation, promises of dates without a calendar. A bidder who asks good questions about your specification gives you one more piece of proof.`,
        `If you are on the other side, a bidder preparing a file, the page on [software for answering tenders](${L.candidat}) describes reading the specification and the check before submission.`,
      ] },
      { heading: 'Mobile app, web platform, AI: what is added to the specification', body: [
        `The eleven points apply to any software. Depending on what you order, add this.`,
      ], list: [
        `**Mobile app tender.** iOS and Android, or only one; the oldest phones to support; what must work without network; notifications; publication under the body’s accounts; and who publishes the updates afterwards.`,
        `**Web platform or portal.** The browsers and screen sizes to cover, the number of visitors at the same time at busy hours, forms usable on a phone, access for people who see poorly or read with difficulty, and the weight of pages on a slow connection.`,
        `**Internal software.** The computers and the network as they really are, remote sites, outages, document printing, and the user directory if there is one.`,
        `**Artificial intelligence.** Where the model runs and where documents go, a test set prepared with your real cases to measure the answers, and the person who validates before an answer goes out. A language model can be installed on your own servers: this is what we do in [private deployment](${L.ai}), on-premise or in Europe.`,
        `**A wider IT tender.** If the same file mixes hardware, network and software, give the software its own technical part and its own grid: software is not scored the way workstations are.`,
      ] },
      { heading: 'Nine mistakes that make a software tender fail technically', body: [
        `None is rare. All can be fixed before the specification is published, and almost none after.`,
      ], preOrdered: [
        `**The need in one sentence.** Offers cannot be compared.`,
        `**The list of features copied from another project.** It describes another body’s software.`,
        `**Technology imposed for no reason.** It rules out good bidders and guarantees nothing. Impose results instead: languages, hosting, a possible handover.`,
        `**No volumes.** Everyone sizes in their own way, and the software slows down the day everybody uses it.`,
        `**Acceptance forgotten.** Without a list of tests, “finished” means whatever each side wants.`,
        `**The code and the accounts not written down.** The software works, but depends for ever on whoever built it.`,
        `**Taking over old data ignored.** It is often the longest part, and nobody counted it.`,
        `**Nobody from the business available.** Questions stay unanswered, and the provider decides in your place.`,
        `**One single delivery, at the end.** The gap is discovered when there is no time left to correct it.`,
      ] },
      { heading: 'Filled-in example: the outline of a technical specification', body: [
        `Here is a filled-in outline for **a constructed example**: a fictional public training institute that wants a platform where trainees submit their requests (certificates, transcripts, complaints) and where departments process them. All numbers are invented for the example; replace them with yours.`,
      ], list: [
        `**1. Purpose.** A web platform in French and Arabic, with a mobile app for trainees, to submit, track and process requests.`,
        `**2. Users and volumes (constructed numbers).** 4 roles: trainee, registry agent, head of department, administrator. 6,000 trainees, 25 agents, 60 people connected at the same time at busy hours, 150 requests per day, attachments up to 10 MB.`,
        `**3. Use cases.** Ten cases, each with its test. Example: “The trainee submits a certificate request from their phone and receives a tracking number. Test: the request appears in the registry’s list with that number.”`,
        `**4. Out of scope.** Online payment, marks management, timetables.`,
        `**5. Hosting and data.** On the institute’s servers; a backup every night; a restore test carried out in front of the institute before going live.`,
        `**6. Code and accounts.** Code repository, domain name and store accounts in the institute’s name, opened before work starts.`,
        `**7. Languages.** French and Arabic for all screens, messages and documents; the institute provides its official texts, the provider supplies the rest and has it proofread.`,
        `**8. Links with existing systems.** Reading the list of trainees from the registry software in place, through an export every night; taking over the requests kept until now in a spreadsheet.`,
        `**9. Security and access.** One account per person, roles limited to the department, a log of actions the administrator can consult.`,
        `**10. Lots and acceptance (constructed calendar).** Three lots of four weeks, a demonstration every two weeks, a written acceptance test at the end of each lot on the list of tests of point 3.`,
        `**11. Training.** One session per role, a short guide per role, a video for trainees.`,
        `**12. Warranty, maintenance, handover.** Fixing defects after going live, then maintenance with a single channel for reporting; at the end, handover of the code, the data and the documentation, and a handover to the team named by the institute.`,
        `**13. What the technical offer must contain.** The ten cases restated, the detailed handling of case no. 1, references that can be seen, the method with real documents, the team, and what is handed over at the end.`,
      ], after: [
        `This outline fits in a few pages. It says nothing about technology: it says what must be true on acceptance day, and who owns what.`,
      ] },
      { heading: 'Software development companies to consult in Algeria', body: [
        `We rank nobody here, and no list replaces your own consultation. To find out which software development company a public body can consult, start from pages that give their sources and their verification date.`,
      ], list: [
        `[IT companies in Algeria](${L.topit}): development companies established in the country, software, web and mobile.`,
        `[App development companies in Algeria](${L.topapp}): companies whose delivered apps can be checked.`,
        `[Custom software development in Algeria](${L.surmesure}): companies whose projects are described publicly.`,
        `[Tender websites and apps in Algeria](${L.avis}): where notices are published and read.`,
      ], after: [
        `In these lists, look less for a name than for a sign: does the company show software in service, does it describe how it works, does it answer with precise questions when you send it two pages of needs? Before anything else, the guide on [custom or existing software](${L.entreprise}) helps check that the need really calls for development.`,
      ] },
      { heading: 'Consulting Symloop for software, an app or a platform', body: [
        `Symloop is a software company in Algiers and Sétif. We build custom software, iOS and Android apps, web platforms, SaaS and AI systems. More than 100 projects delivered, rated 5.0 on Clutch.`,
        `What this page asks of a provider is our ordinary way of working.`,
      ], preOrdered: [
        `**A written scope before starting.** What will be built is written down, and reviewed with you, before the first line of code.`,
        `**The code and the accounts in your name.** Repository, hosting, domain, stores: in the client’s name from the start.`,
        `**A demo every two weeks.** The software opened in front of you, on your use cases.`,
        `**AI where you decide.** For projects that need it, a language model in [private deployment](${L.ai}), on-premise or in Europe.`,
      ], after: [
        `If your body is preparing a consultation, Symloop can be one of the companies consulted. Send us your need in two pages, or only the list of your use cases: that is enough to say how we would split the work and what the first demonstration would show. See [custom software at Symloop](${L.soft}) or [write to us](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you write the technical specification of a software development tender?', a: 'Write the need as use cases (who, does what, for what result, how it is checked), add the users and the volumes, then fix hosting and data, the source code and the accounts in the body’s name, the languages, the links with existing systems, security, acceptance by lot, training, warranty and maintenance, and reversibility. End with what the technical offer must contain, so that all offers have the same shape.' },
        { q: 'Which Algerian company can develop software for our institution?', a: 'Several companies established in Algeria develop custom software, apps and platforms. To find them, start from lists that give their sources, such as those on IT companies and on custom software development in Algeria published on symloop.com, then ask each one for references you can see and for a demonstration. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, is one of the companies you can consult.' },
        { q: 'Does this page explain the tender procedure?', a: 'No. The award procedure follows the rules of your body and of its procurement department. This page covers the technical part only: what the software must do, how it is checked, who owns it and how to score a technical offer.' },
        { q: 'Should the source code be required?', a: 'Yes, and early: a repository opened in the body’s name, in which the provider works from the start. Add the hosting accounts, the domain name and the store accounts in the body’s name, a data export and handover documentation. Without these items, the software works but depends on whoever built it.' },
        { q: 'Where should a public body’s software be hosted?', a: 'The specification must say it in one sentence: on the body’s own servers, or with a host located in the country. If a rule applies to your body, your management is the one who knows it. Also ask for backups, a restore test and the list of people who have access to the servers.' },
        { q: 'What should be added for a mobile app tender?', a: 'The target systems (iOS, Android), the oldest phones to support, what must work without network, notifications, publication under the body’s accounts and the way updates will be published after delivery.' },
        { q: 'How do you score the technical offer for software?', a: 'With few criteria, for example the need understood, the method, the proof shown, maintenance and handover. For each one, write what earns the maximum, half and zero, fix the weights before opening the offers, and check that three people score the same offer in a similar way. The place of this mark in the final choice depends on your body’s rules.' },
        { q: 'How do you split a software project into lots?', a: 'By following the users’ work, not the technical layers. The first lot handles the most frequent case end to end; the next ones add validation, languages, links with existing systems and a dashboard. Each lot ends with a written acceptance test and leaves something usable.' },
        { q: 'Why ask for a demonstration every two weeks?', a: 'Because a gap seen early is corrected quickly, while a gap seen at delivery calls everything into question. Write this rhythm into the specification: the provider opens the software, your staff try it, and a record says what is accepted.' },
        { q: 'What is the difference between warranty and maintenance for software?', a: 'The warranty fixes the defects of what was delivered. Maintenance keeps the software in working order over time: updates, fixes, small changes. Write the two separately, with the way to report a defect and what is handed over at the end.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'An offer answers what is written, not what was meant.' },
      { after: 6, text: 'Fix the weights before opening the first offer.' },
    ],
    cta: { eyebrow: 'Your consultation, your specification', title: 'Let us talk about the technical part', body: 'Send us your need in two pages, or only the list of your use cases. That is enough to say how to split into lots and what to show at the first demonstration. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: L.siteweb, kind: 'Website tender', name: 'A public body’s website or portal: the technical specification' },
      { href: L.digital, kind: 'Online public service', name: 'Digitalisation of public services: what has to be built' },
      { href: L.cahier, kind: 'Specification', name: 'What to write, comparing three quotes' },
      { href: L.entreprise, kind: 'Choosing', name: 'Custom or existing software' },
      { href: L.courrier, kind: 'Public body', name: 'Mail and registry office' },
      { href: L.candidat, kind: 'Bidder side', name: 'Software for answering tenders' },
      { href: L.surmesure, kind: 'List', name: 'Custom software in Algeria' },
      { href: L.topit, kind: 'List', name: 'IT companies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Custom software at Symloop' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your consultation' },
    ] },
  },
  ar: {
    kind: `مناقصة برمجيات · هيئة عمومية · الجزائر · ${I(2027)}`, title: 'مناقصة تطوير برمجيات في الجزائر (2027): دفتر الشروط التقني لهيئة عمومية',
    dek: `مناقصة تطوير برمجيات في الجزائر (2027): ما يجب أن يحدده الجزء التقني من دفتر الشروط لتستلم الهيئة العمومية عروضاً يمكن مقارنتها، وتحتفظ بالكود والحسابات، وترى البرمجية تتقدم كل أسبوعين. حالات الاستعمال، والحصص، والاستلام، وشبكة التنقيط، والأدلة المطلوبة، ومخطط دفتر شروط مملوء.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(15)} دقيقة قراءة`, author: I('Symloop'), about: ['مناقصة تطوير برمجيات', 'مناقصة برمجيات', 'دفتر الشروط التقني', 'مناقصة تطبيق هاتف', 'مناقصة إعلام آلي في الجزائر', 'برمجية لهيئة عمومية'],
    intro: [
      `**مناقصة تطوير برمجيات: الجزء التقني من دفتر الشروط هو الذي يقرر ما ستستلمونه، قبل اختيار مقدّم الخدمة بوقت طويل.** إن كان جملة واحدة أجاب ثلاثة مترشحين عن ثلاثة مشاريع مختلفة، ولا أحد يستطيع المقارنة بينها. وإن نسي الكود المصدري والحسابات سُلّمت البرمجية، لكنها ليست ملككم تماماً.`,
      `هذه الصفحة موجهة إلى من عليه، في مؤسسة عمومية اقتصادية أو إدارة أو مؤسسة عمومية (جامعة، مستشفى) أو جماعة محلية، أن يطلق استشارة أو مناقصة لبرمجية على المقاس أو تطبيق هاتف أو منصة ويب. **وهي لا تتناول إلا الجزء التقني.** أما إجراءات منح الصفقة فتتبع قواعد هيئتكم ومصلحة الصفقات فيها، ولا نتحدث عنها هنا. ولن تجدوا فيها أسعاراً. والأمثلة وكل أرقامها **أمثلة افتراضية**.`,
    ],
    sections: [
      { heading: 'ثلاثة عروض مفتوحة، ثلاث برمجيات مختلفة', body: [
        `كان دفتر الشروط يقول: «برمجية لتسيير الطلبات». تصل ثلاثة عروض. الأول يصف بوابة ويب للجمهور. والثاني برمجية تُثبَّت على حواسيب الأعوان. والثالث تطبيق هاتف مع لوحة متابعة صغيرة. الثلاثة جادة. ولا واحد منها خارج الموضوع، لأن الموضوع كان ثلاث كلمات.`,
        `من يقيّمون العروض أمامهم إذن ثلاثة أجوبة عن ثلاثة أسئلة. لا يستطيعون أن يقولوا أيها الأفضل، بل أيها يفضّلون فقط. **اختر كيف كُتبت الحاجة: تتقارب العروض الثلاثة أو تتباعد.**`,
      ], visual: 'plis', after: [
        `**العرض يجيب عمّا كُتب.** المترشح الذي يخمّن يغامر: إن أضاف ما لم تطلبوه كبر عرضه، وإن اكتفى بالجملة بدا عرضه ضعيفاً. وفي الحالتين لا تقيسون كفاءته، بل طريقته في التخمين.`,
        `**والعلاج قصير.** صفحات قليلة من حالات الاستعمال، مكتوبة ببساطة، تكفي ليجيب الجميع عن البرمجية نفسها. وهذا عمل الفقرة التالية.`,
      ] },
      { heading: 'اكتبوا الحاجة حالاتِ استعمال، لا وحدات', body: [
        `الوحدة كلمة: «البريد»، «الإحصائيات»، «المستخدمون». أما حالة الاستعمال فجملة يمكن التحقق منها: شخص يفعل شيئاً ويحصل على نتيجة. وهي الشكل الوحيد الذي يمكن تقديره وعرضه واستلامه في آن واحد.`,
        `لكل حالة استعمال اكتبوا أربعة أشياء.`,
      ], preOrdered: [
        `**مَن.** الدور لا الشخص: عون الاستقبال، رئيس المصلحة، المواطن، الطالب، المورّد.`,
        `**ماذا يفعل.** فعل واحد مع نقطة بدايته: «يسجّل بريداً وارداً انطلاقاً من الوثيقة الممسوحة».`,
        `**لأي نتيجة.** ما يوجد بعد ذلك: رقم، وصل استلام، سطر في سجل، رسالة مرسلة.`,
        `**كيف يُتحقق منها.** الاختبار الذي ستجرونه بأنفسكم يوم الاستلام: «يظهر البريد المسجَّل في قائمة المصلحة المعنية، مع رقمه».`,
      ], after: [
        `ثم أضيفوا **المستخدمين والأحجام**: كم شخصاً في كل دور، وكم في الوقت نفسه في ساعات الذروة، وكم ملفاً في اليوم وفي السنة، وما حجم المرفقات، وكم تُحفظ. هذه الأرقام تغيّر طريقة بناء البرمجية، ودونها يختار كل مترشح أرقامه.`,
        `وقولوا أيضاً **ما ليس مطلوباً**. سطر «خارج النطاق» يمنع أن يضيفه مترشح ليُحسن، وأن ينساه آخر بحسن نية.`,
        `الطريقة الكاملة، مع الفرز بين النسخة الأولى وما بعدها وما لن يُنجز أبداً، في [دفتر شروط تطبيق أو منصة](${L.cahier}). ولحاجة شائعة في الهيئات، انظروا [برمجية تسيير البريد ومكتب التنظيم](${L.courrier}).`,
      ] },
      { heading: 'دفتر شروط برمجية: النقاط الإحدى عشرة التي يحددها الجزء التقني', body: [
        `دفتر شروط البرمجية لا يحتاج إلى أن يكون طويلاً. يحتاج إلى ألا يترك شيئاً للمصادفة في هذه النقاط الإحدى عشرة. ونصف صفحة لكل نقطة يكفي في الغالب.`,
      ], list: [
        `**${I(1)}. النطاق، في حالات استعمال.** ومع كل حالة الاختبار الذي سيُستعمل في الاستلام.`,
        `**${I(2)}. المستخدمون والأحجام.** الأدوار، وعدد الأشخاص، والملفات في اليوم، والمرفقات، ومدة الحفظ.`,
        `**${I(3)}. الاستضافة والبيانات.** أين تعمل البرمجية وأين توجد البيانات: على خوادم الهيئة، أو عند مستضيف موجود داخل البلد. وإن كانت هناك قاعدة تسري على هيئتكم فإدارتكم تعرفها؛ ودفتر الشروط يذكر نتيجتها في جملة واضحة.`,
        `**${I(4)}. الكود المصدري والحسابات.** يُسلَّم الكود في مستودع باسم الهيئة. وتُفتح حسابات الاستضافة واسم النطاق وحسابات المتاجر باسمها من اليوم الأول.`,
        `**${I(5)}. اللغات.** الفرنسية والعربية، مع الكتابة من اليمين إلى اليسار للعربية: الشاشات والرسائل والوثائق المطبوعة والإشعارات. وقولوا من يقدّم الترجمات.`,
        `**${I(6)}. الربط مع الموجود.** البرمجيات الموجودة، وما يجب أن تتبادله، وفي أي اتجاه، ومن يمنح الوصول. وقولوا أيضاً ما البيانات القديمة التي تُسترجع، وفي أي حال هي.`,
        `**${I(7)}. الأمن والصلاحيات.** الأدوار وما يراه كل دور، وسجل من فعل ماذا، والنسخ الاحتياطية وتجربة الاسترجاع.`,
        `**${I(8)}. الاستلام، حصةً بحصة.** من يختبر، وعلى أي بيانات، وبأي قائمة اختبارات، وماذا يحدث حين يفشل اختبار.`,
        `**${I(9)}. التكوين.** لمن، وبأي شكل، وبأي وثائق، ومن يكوّن الملتحقين الجدد بعد ذلك.`,
        `**${I(10)}. الضمان والصيانة.** ما يُصلَّح دون نقاش بعد التسليم، ثم ما يُؤمَّن بعده: التحديثات، والتصحيحات، والتعديلات الصغيرة، وطريقة التبليغ عن عيب.`,
        `**${I(11)}. قابلية الاسترجاع.** ما يسلّمه مقدّم الخدمة في النهاية ليواصل غيره أو فريقكم: الكود، والبيانات، والوثائق، وكلمات المرور، ومدة للتسليم والاستلام.`,
      ], after: [
        `كل نقطة من هذه يجب أن يمكن التأشير عليها في العرض: «موجودة»، «غائبة»، «غامضة». وإن لم تعرفوا كيف ستتحققون منها فأعيدوا كتابتها.`,
        `وللاستضافة داخل البلد، قائمتان بمصادرهما تساعدان على معرفة الموجود: [مراكز البيانات في الجزائر](${L.datacenters}) و[شركات استضافة المواقع](${L.hebergeurs}).`,
      ] },
      { heading: 'سُلّمت، لكنها ليست لكم: الكود والحسابات والاسترجاع', body: [
        `هذه هي الحكاية الأخرى، وتُكتشف متأخرة. سُلّمت البرمجية وهي تعمل والجميع راضٍ. وبعد مدة يلزم تعديل. مقدّم الخدمة غيّر نشاطه، أو لم يعد يجيب. يُبحث عن الكود المصدري: هو في حاسوبه. والخادم: مؤجَّر باسمه. واسم النطاق: مسجَّل بعنوانه. وتطبيق الهاتف: منشور تحت حسابه.`,
        `لا شيء من هذا سوء نية. لم يكتبه أحد. **اختر البنود الموجودة في دفتر شروطكم: كل قطعة تغيّر جهتها.**`,
      ], visual: 'remise', after: [
        `**الكود المصدري.** اطلبوا مستودعاً مفتوحاً باسم الهيئة يعمل فيه مقدّم الخدمة من البداية، لا أرشيفاً يُسلَّم في النهاية. هكذا ترون العمل يتقدم، ويكون عندكم يوم يتوقف كل شيء.`,
        `**الحسابات.** الاستضافة، واسم النطاق، وحسابات ${I('Google Play')} و${I('App Store')}، وخدمات إرسال الرسائل: تفتحها الهيئة بعنوان من عناوينها، وتمنح مقدّم الخدمة حق الدخول. والعكس يصعب تداركه.`,
        `**البيانات.** تصدير كامل بصيغة مقروءة يمكن طلبه في أي وقت، وتجربة استرجاع تُجرى أمامكم.`,
        `**وثائق مواصلة العمل.** كيف تُثبَّت البرمجية، وكيف تُحفظ نسخها، وكيف تُحدَّث، وأين الإعدادات. والتحقق منها بسيط: شخص لم يكتب البرمجية يجب أن يستطيع إعادة تثبيتها باتباعها.`,
        `**مكوّنات الآخرين.** البرمجية تستعمل في الغالب مكوّنات حرة وخدمات من أطراف أخرى. اطلبوا قائمتها: ستعرفون على ماذا تعتمد، وما الذي يلزم تجديده.`,
      ] },
      { heading: 'التقسيم إلى حصص تعمل كل واحدة منها وحدها', body: [
        `الحصة هنا جزء من البرمجية نفسها، يُسلَّم ويُستلم على حدة. أما هل تُمنح الحصص معاً أو منفصلة فذلك من شأن إجراءاتكم؛ وهذه الصفحة لا تتحدث إلا عن التقسيم التقني.`,
        `التقسيم السيئ يتبع الطبقات: حصة «قاعدة البيانات»، وحصة «الشاشات»، وحصة «التقارير». لا واحدة منها تُجرَّب وحدها، فلا شيء يُستلم قبل النهاية. والتقسيم الجيد يتبع عمل الناس.`,
      ], list: [
        `**الحصة ${I(1)}: المسار الرئيسي من أوله إلى آخره.** أكثر حالات الاستعمال تكراراً، من البداية إلى النهاية، لمجموعة صغيرة من المستخدمين الحقيقيين. ولو كانت بسيطة فهي تمر بكل شيء: الدخول، والإدخال، والتسجيل، والاطلاع.`,
        `**الحصة ${I(2)}: ما يكمّل المسار.** المصادقة، والإشعارات، واللغة الثانية، والأدوار الدقيقة، والوثائق المطبوعة.`,
        `**الحصة ${I(3)}: ما يربط وما يقيس.** الربط مع البرمجيات الموجودة، واسترجاع البيانات القديمة، ولوحة المتابعة.`,
        `**على حدة عند الحاجة:** تطبيق الهاتف، والاستضافة، والتكوين، والصيانة. هي مهن مختلفة، وكتابتها على حدة تجعل العروض أوضح.`,
      ], after: [
        `ثلاث قواعد بسيطة: كل حصة تنتهي باستلام مكتوب؛ وكل حصة تترك شيئاً يستعمله الأعوان؛ ولا حصة تتوقف على قرار لم يُتخذ عندكم بعد.`,
      ] },
      { heading: 'عرض تجريبي كل أسبوعين، مكتوب في دفتر الشروط', body: [
        `البرمجية التي تُكتشف يوم التسليم مفاجأة دائماً. والطريقة الوحيدة لتفاديها أن تُرى كثيراً، وأن يُكتب ذلك: وتيرة العروض التجريبية جزء من دفتر الشروط، مثل النطاق.`,
        `**حرّك عدد العروض التجريبية المنجزة: تمتلئ الرزنامة.**`,
      ], visual: 'quinzaine', after: [
        `**ما العرض التجريبي.** يفتح مقدّم الخدمة البرمجية على خادم تستطيعون الوصول إليه، ويمر على حالات الاستعمال التي انتهت منذ المرة السابقة. ويجرّب أعوانكم بأنفسهم. والشرائح لا تُحسب.`,
        `**ما ينتج عنه.** محضر قصير: ما عُرض، وما قُبل، وما يُعاد، وما تقرر للأسبوعين المقبلين. هذا المحضر يحمي الطرفين.`,
        `**ما الاستلام.** في نهاية كل حصة تعيدون قائمة الاختبارات المكتوبة في دفتر الشروط، على بياناتكم التجريبية. الاختبار ينجح أو لا ينجح. وتُدوَّن التحفظات مع تاريخ لتداركها.`,
        `**ما يطلبه ذلك من الهيئة.** شخص يعرف العمل، حاضر في كل عرض تجريبي، وله أن يقول «نعم» أو «لا» أو «ليس هكذا». ودونه يبني أفضل مقدّم خدمة في الفراغ.`,
      ] },
      { heading: 'تنقيط العرض التقني: شبكة يملؤها ثلاثة أشخاص بالطريقة نفسها', body: [
        `هذه الفقرة لا تقول كم يزن العرض التقني في الاختيار النهائي: ذلك يتبع قواعدكم. تقول كيف تُبنى النقطة التقنية نفسها حتى يمكن الدفاع عنها. وأربعة معايير تكفي في أغلب الحالات.`,
        `**فهم الحاجة.** يعيد المترشح صياغة حالات الاستعمال بكلماته، ويطرح أسئلة صائبة، وينبّه إلى ما ينقص. والعرض الذي ينسخ دفتر شروطكم لا يُظهر شيئاً.`,
        `**المنهجية.** من يفعل ماذا، وبأي ترتيب، وبأي عروض تجريبية، وبأي استلام، وما الوثائق المسلَّمة في كل مرحلة.`,
        `**الأدلة المعروضة.** برمجيات في الخدمة يمكن رؤيتها، وعرض تجريبي، ووثائق حقيقية.`,
        `**الصيانة والتسليم.** ما يحدث بعد التسليم، وما يُسلَّم لتبقوا أحراراً.`,
        `**اختر المعايير التي تُحسب ثلاث مرات: منصة الترتيب تتغير، والنقاط لا تتغير.**`,
      ], visual: 'bareme', after: [
        `**المعاملات تقول ما تخشونه.** إن كنتم تخشون برمجية بعيدة عن الحاجة فالفهم يزن أكثر. وإن كنتم تخشون مقدّم خدمة لم يسلّم شيئاً من قبل فالأدلة تزن أكثر. وإن كنتم تخشون أن تبقوا وحدكم بعد التسليم فالصيانة والتسليم يزنان أكثر. لا جواب عاماً صحيحاً؛ هناك جوابكم، ويُحدَّد قبل فتح العرض الأول.`,
        `**اكتبوا ما يستحق النقاط.** «المنهجية: من ${I(10)}» لا تكفي. اكتبوا السلّم: ما يستحق النقطة الكاملة، وما يستحق نصفها، وما يستحق صفراً. للأدلة مثلاً: النقطة الكاملة إن عُرضت برمجية مشابهة في الخدمة وقبل أحد مستعمليها الحديث عنها؛ ونصفها إن قُدّمت صور شاشات ووصف؛ وصفر إن لم تكن هناك إلا أسماء.`,
        `**جرّبوا اختبار الأشخاص الثلاثة.** أعطوا العرض نفسه والشبكة نفسها لثلاثة أشخاص، كل واحد على حدة. إن تباعدت نقاطهم فالشبكة غامضة: هي التي تُصحَّح، لا الأشخاص.`,
      ] },
      { heading: 'الأدلة التي تُطلب من المترشحين', body: [
        `الدليل شيء يمكن النظر إليه. اطلبوا القليل، لكن اطلبوا هذه.`,
      ], list: [
        `**مراجع يمكن رؤيتها.** برمجية أو تطبيق أو منصة في الخدمة، يفتحها المترشح أمامكم أو يعرض شاشاتها الحقيقية. ولكل مرجع: ما الذي بُني، ولأي نوع من المؤسسات، ولكم مستخدماً، وما الذي أنجزه المترشح نفسه.`,
        `**عرض تجريبي على إحدى حالات استعمالكم.** اختاروا واحدة، هي نفسها للجميع، واسألوا كيف سيعالجها المترشح: شاشة مرسومة، أو برمجية قريبة أنجزها، أو تسلسل مشروح. فتقارنون أجوبة عن السؤال نفسه.`,
        `**المنهجية، بوثائق حقيقية.** نطاق مكتوب لمشروع آخر، ومحضر عرض تجريبي، وقائمة اختبارات استلام، ووثائق مواصلة العمل، مع حذف الأسماء عند الحاجة. المنهجية الموجودة فعلاً تترك أثراً.`,
        `**الفريق الذي سيعمل.** الأدوار، والخبرة، ومن يكون محاوركم كل أسبوع. لا الشخص الذي يقدّم العرض فقط.`,
        `**ما بعد التسليم.** كيف يُبلَّغ عن عيب، ومن يجيب، وما الذي يُسلَّم في النهاية.`,
      ], after: [
        `**ما لا يثبت شيئاً:** قائمة تقنيات، وعدد صفحات، وشعارات دون شرح، ووعود بآجال دون رزنامة. أما المترشح الذي يطرح أسئلة جيدة عن دفتر شروطكم فيعطيكم دليلاً إضافياً.`,
        `وإن كنتم في الجهة الأخرى، مترشحاً يحضّر ملفه، فصفحة [برمجية الرد على المناقصات](${L.candidat}) تصف قراءة دفتر الشروط والمراقبة قبل الإيداع.`,
      ] },
      { heading: 'تطبيق هاتف، منصة ويب، ذكاء اصطناعي: ما يُضاف إلى دفتر الشروط', body: [
        `النقاط الإحدى عشرة تصلح لكل برمجية. وحسب ما تطلبونه أضيفوا ما يلي.`,
      ], list: [
        `**مناقصة تطبيق هاتف.** ${I('iOS')} و${I('Android')} أو واحد منهما؛ وأقدم الهواتف المقبولة؛ وما يجب أن يعمل دون شبكة؛ والإشعارات؛ والنشر تحت حسابات الهيئة؛ ومن ينشر التحديثات بعد ذلك.`,
        `**منصة ويب أو بوابة.** المتصفحات وأحجام الشاشات المطلوبة، وعدد الزوار في الوقت نفسه في ساعات الذروة، واستمارات تُستعمل على الهاتف، ووصول من يرون بصعوبة أو يقرؤون بصعوبة، ووزن الصفحات على اتصال بطيء.`,
        `**برمجية داخلية.** الحواسيب والشبكة كما هي فعلاً، والمواقع البعيدة، والانقطاعات، وطباعة الوثائق، ودليل المستخدمين إن وُجد.`,
        `**الذكاء الاصطناعي.** أين يعمل النموذج وإلى أين تذهب الوثائق، ومجموعة اختبار تُحضَّر بحالاتكم الحقيقية لقياس الأجوبة، والشخص الذي يصادق قبل خروج أي جواب. ويمكن تثبيت نموذج لغوي على خوادمكم: هذا ما نقوم به في [النشر الخاص](${L.ai})، في مقركم أو في أوروبا.`,
        `**مناقصة إعلام آلي أوسع.** إن جمع الملف نفسه عتاداً وشبكة وبرمجية، فأعطوا البرمجية جزءها التقني وشبكة تنقيطها: البرمجية لا تُنقَّط كما تُنقَّط الحواسيب.`,
      ] },
      { heading: 'تسعة أخطاء تُفشل مناقصة برمجيات من الناحية التقنية', body: [
        `لا واحد منها نادر. وكلها تُصحَّح قبل نشر دفتر الشروط، ولا يكاد شيء منها يُصحَّح بعده.`,
      ], preOrdered: [
        `**الحاجة في جملة واحدة.** لا يمكن مقارنة العروض.`,
        `**قائمة وظائف منسوخة من مشروع آخر.** تصف برمجية هيئة أخرى.`,
        `**تقنية مفروضة دون سبب.** تُبعد مترشحين جيدين ولا تضمن شيئاً. افرضوا النتائج بدلها: اللغات، والاستضافة، وإمكان الاسترجاع.`,
        `**لا أحجام.** كل واحد يقدّر على طريقته، وتتباطأ البرمجية يوم يستعملها الجميع.`,
        `**الاستلام منسيّ.** دون قائمة اختبارات تعني كلمة «انتهى» ما يريده كل طرف.`,
        `**الكود والحسابات غير مكتوبة.** البرمجية تعمل، لكنها مرتبطة دائماً بمن أنجزها.`,
        `**استرجاع البيانات القديمة مُهمَل.** هو في الغالب أطول جزء، ولم يحسبه أحد.`,
        `**لا أحد من أهل العمل متاح.** تبقى الأسئلة دون جواب، ويقرر مقدّم الخدمة مكانكم.`,
        `**تسليم واحد في النهاية.** يُكتشف الفرق حين لا يبقى وقت لتصحيحه.`,
      ] },
      { heading: 'مثال مملوء: مخطط دفتر شروط تقني', body: [
        `هذا مخطط مملوء **لمثال افتراضي**: معهد عمومي للتكوين، خيالي، يريد منصة يودع فيها المتربصون طلباتهم (شهادات، كشوف، شكاوى) وتعالجها المصالح. كل الأرقام مختلَقة للمثال؛ ضعوا أرقامكم مكانها.`,
      ], list: [
        `**${I(1)}. الموضوع.** منصة ويب بالفرنسية والعربية، مع تطبيق هاتف للمتربصين، لإيداع الطلبات ومتابعتها ومعالجتها.`,
        `**${I(2)}. المستخدمون والأحجام (أرقام افتراضية).** ${I(4)} أدوار: متربص، عون التمدرس، رئيس مصلحة، مسيّر النظام. ${I('6000')} متربص، ${I(25)} عوناً، ${I(60)} شخصاً متصلاً في الوقت نفسه في ساعات الذروة، ${I(150)} طلباً في اليوم، مرفقات حتى ${I('10 Mo')}.`,
        `**${I(3)}. حالات الاستعمال.** عشر حالات، كل واحدة باختبارها. مثال: «يودع المتربص طلب شهادة من هاتفه ويستلم رقم متابعة. الاختبار: يظهر الطلب في قائمة مصلحة التمدرس بهذا الرقم.»`,
        `**${I(4)}. خارج النطاق.** الدفع الإلكتروني، وتسيير العلامات، وجدول التوقيت.`,
        `**${I(5)}. الاستضافة والبيانات.** على خوادم المعهد؛ نسخة احتياطية كل ليلة؛ تجربة استرجاع تُجرى أمام المعهد قبل وضع البرمجية في الخدمة.`,
        `**${I(6)}. الكود والحسابات.** مستودع الكود واسم النطاق وحسابات المتاجر باسم المعهد، تُفتح قبل بداية العمل.`,
        `**${I(7)}. اللغات.** الفرنسية والعربية لكل الشاشات والرسائل والوثائق؛ المعهد يقدّم نصوصه الرسمية، ومقدّم الخدمة يقدّم الباقي ويعرضه للمراجعة.`,
        `**${I(8)}. الربط مع الموجود.** قراءة قائمة المتربصين من برمجية التمدرس الموجودة، بتصدير كل ليلة؛ واسترجاع الطلبات التي كانت تُمسك حتى الآن في جدول.`,
        `**${I(9)}. الأمن والصلاحيات.** حساب لكل شخص، وأدوار محصورة في المصلحة، وسجل أعمال يطّلع عليه مسيّر النظام.`,
        `**${I(10)}. الحصص والاستلام (رزنامة افتراضية).** ثلاث حصص، كل حصة أربعة أسابيع، وعرض تجريبي كل أسبوعين، واستلام مكتوب في نهاية كل حصة على قائمة اختبارات النقطة ${I(3)}.`,
        `**${I(11)}. التكوين.** حصة تكوين لكل دور، ودليل قصير لكل دور، وفيديو للمتربصين.`,
        `**${I(12)}. الضمان والصيانة والاسترجاع.** تصحيح العيوب بعد وضع البرمجية في الخدمة، ثم صيانة بقناة واحدة للتبليغ؛ وفي النهاية تسليم الكود والبيانات والوثائق، وتسليم العمل للفريق الذي يعيّنه المعهد.`,
        `**${I(13)}. ما يجب أن يحتويه العرض التقني.** إعادة صياغة الحالات العشر، والمعالجة المفصلة للحالة رقم ${I(1)}، ومراجع يمكن رؤيتها، والمنهجية بوثائق حقيقية، والفريق، وما يُسلَّم في النهاية.`,
      ], after: [
        `هذا المخطط يقع في صفحات قليلة. لا يقول شيئاً عن التقنية: يقول ما يجب أن يكون صحيحاً يوم الاستلام، ولمن تعود الأشياء.`,
      ] },
      { heading: 'شركات تطوير البرمجيات التي يمكن استشارتها في الجزائر', body: [
        `لا نرتّب أحداً هنا، ولا قائمة تغني عن استشارتكم الخاصة. ولمعرفة أي شركة تطوير برمجيات تستطيع هيئة عمومية أن تستشيرها، انطلقوا من صفحات تذكر مصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات المعلوماتية في الجزائر](${L.topit}): شركات تطوير مستقرة في البلد، برمجيات وويب وهاتف.`,
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp}): شركات يمكن التحقق من تطبيقاتها المنجزة.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.surmesure}): شركات وُصفت مشاريعها علناً.`,
        `[مواقع وتطبيقات المناقصات في الجزائر](${L.avis}): حيث تُنشر الإعلانات ويُطّلع عليها.`,
      ], after: [
        `في هذه القوائم ابحثوا عن علامة أكثر من اسم: هل تُظهر الشركة برمجيات في الخدمة، وهل تصف طريقة عملها، وهل تجيب بأسئلة دقيقة حين تُرسَل إليها صفحتان عن الحاجة؟ وقبل كل شيء، يساعد دليل [على المقاس أم برمجية موجودة](${L.entreprise}) على التأكد من أن الحاجة تستدعي تطويراً فعلاً.`,
      ] },
      { heading: `استشارة ${I('Symloop')} لبرمجية أو تطبيق أو منصة`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف. نبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي. أكثر من ${I(100)} مشروع مسلَّم، وتقييم ${I('5.0')} على ${I('Clutch')}.`,
        `ما تطلبه هذه الصفحة من مقدّم الخدمة هو طريقتنا العادية في العمل.`,
      ], preOrdered: [
        `**نطاق مكتوب قبل البداية.** ما سيُبنى يُكتب ويُراجَع معكم قبل أول سطر من الكود.`,
        `**الكود والحسابات باسمكم.** المستودع والاستضافة واسم النطاق والمتاجر: باسم الزبون من البداية.`,
        `**عرض تجريبي كل أسبوعين.** البرمجية مفتوحة أمامكم، على حالات استعمالكم.`,
        `**الذكاء الاصطناعي حيث تقررون.** للمشاريع التي تحتاجه، نموذج لغوي في [نشر خاص](${L.ai})، في مقركم أو في أوروبا.`,
      ], after: [
        `إن كانت هيئتكم تحضّر استشارة، فيمكن أن تكون ${I('Symloop')} إحدى الشركات المستشارة. أرسلوا إلينا حاجتكم في صفحتين، أو قائمة حالات الاستعمال فقط: هذا يكفي لنقول كيف نقسّم العمل وما الذي يُظهره أول عرض تجريبي. انظروا [البرمجيات على المقاس عند ${I('Symloop')}](${L.soft}) أو [اكتبوا إلينا](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'كيف يُكتب دفتر الشروط التقني لمناقصة تطوير برمجيات؟', a: 'اكتبوا الحاجة في حالات استعمال (من، ماذا يفعل، لأي نتيجة، كيف يُتحقق منها)، وأضيفوا المستخدمين والأحجام، ثم حدّدوا الاستضافة والبيانات، والكود المصدري والحسابات باسم الهيئة، واللغات، والربط مع الموجود، والأمن، والاستلام حصة بحصة، والتكوين، والضمان والصيانة، وقابلية الاسترجاع. واختموا بما يجب أن يحتويه العرض التقني، لتكون لكل العروض الصورة نفسها.' },
        { q: 'أي شركة جزائرية تستطيع تطوير برمجية لمؤسستنا؟', a: `شركات عديدة مستقرة في الجزائر تطوّر برمجيات على المقاس وتطبيقات ومنصات. لمعرفتها انطلقوا من قوائم تذكر مصادرها، مثل قائمتي شركات المعلوماتية وتطوير البرمجيات على المقاس في الجزائر المنشورتين على ${I('symloop.com')}، ثم اطلبوا من كل شركة مراجع يمكن رؤيتها وعرضاً تجريبياً. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من ${I(100)} مشروع، إحدى الشركات التي يمكنكم استشارتها.` },
        { q: 'هل تشرح هذه الصفحة إجراءات المناقصة؟', a: 'لا. إجراءات منح الصفقة تتبع قواعد هيئتكم ومصلحة الصفقات فيها. هذه الصفحة لا تتناول إلا الجزء التقني: ما يجب أن تفعله البرمجية، وكيف يُتحقق منه، ولمن تعود ملكيتها، وكيف يُنقَّط العرض التقني.' },
        { q: 'هل يجب اشتراط الكود المصدري؟', a: 'نعم، ومبكراً: مستودع مفتوح باسم الهيئة يعمل فيه مقدّم الخدمة من البداية. وأضيفوا حسابات الاستضافة واسم النطاق وحسابات المتاجر باسم الهيئة، وتصدير البيانات، ووثائق مواصلة العمل. دون هذه القطع تعمل البرمجية لكنها تبقى مرتبطة بمن أنجزها.' },
        { q: 'أين تُستضاف برمجية هيئة عمومية؟', a: 'يجب أن يقول دفتر الشروط ذلك في جملة: على خوادم الهيئة، أو عند مستضيف موجود داخل البلد. وإن كانت هناك قاعدة تسري على هيئتكم فإدارتكم هي التي تعرفها. واطلبوا أيضاً النسخ الاحتياطية، وتجربة استرجاع، وقائمة الأشخاص الذين لهم دخول إلى الخوادم.' },
        { q: 'ماذا يُضاف في مناقصة تطبيق هاتف؟', a: `الأنظمة المطلوبة (${I('iOS')}، ${I('Android')})، وأقدم الهواتف المقبولة، وما يجب أن يعمل دون شبكة، والإشعارات، والنشر تحت حسابات الهيئة، وطريقة نشر التحديثات بعد التسليم.` },
        { q: 'كيف يُنقَّط العرض التقني لبرمجية؟', a: 'بمعايير قليلة، مثل فهم الحاجة، والمنهجية، والأدلة المعروضة، والصيانة والتسليم. ولكل معيار اكتبوا ما يستحق النقطة الكاملة ونصفها والصفر، وحدّدوا المعاملات قبل فتح العروض، وتأكدوا من أن ثلاثة أشخاص ينقّطون العرض نفسه بنقاط متقاربة. أما مكان هذه النقطة في الاختيار النهائي فيتبع قواعد هيئتكم.' },
        { q: 'كيف يُقسَّم مشروع برمجية إلى حصص؟', a: 'باتباع عمل المستخدمين لا الطبقات التقنية. الحصة الأولى تعالج أكثر الحالات تكراراً من أولها إلى آخرها؛ والحصص التالية تضيف المصادقة واللغات والربط مع الموجود ولوحة المتابعة. وكل حصة تنتهي باستلام مكتوب وتترك شيئاً يُستعمل.' },
        { q: 'لماذا يُطلب عرض تجريبي كل أسبوعين؟', a: 'لأن الفرق الذي يُرى مبكراً يُصحَّح بسرعة، أما الفرق الذي يُرى عند التسليم فيعيد النظر في كل شيء. اكتبوا هذه الوتيرة في دفتر الشروط: يفتح مقدّم الخدمة البرمجية، ويجرّب أعوانكم، ومحضر يقول ما قُبل.' },
        { q: 'ما الفرق بين الضمان والصيانة في البرمجيات؟', a: 'الضمان يصحّح عيوب ما سُلّم. والصيانة تُبقي البرمجية في حال عمل مع مرور الوقت: تحديثات، وتصحيحات، وتعديلات صغيرة. اكتبوا كل واحد على حدة، مع طريقة التبليغ عن عيب وما يُسلَّم في النهاية.' },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'العرض يجيب عمّا كُتب، لا عمّا كان في الذهن.' },
      { after: 6, text: 'حدّدوا المعاملات قبل فتح العرض الأول.' },
    ],
    cta: { eyebrow: 'استشارتكم ودفتر شروطكم', title: 'لنتحدث عن الجزء التقني', body: `أرسلوا إلينا حاجتكم في صفحتين، أو قائمة حالات الاستعمال فقط. هذا يكفي لنقول كيف يُقسَّم العمل إلى حصص وما الذي يُعرض في أول عرض تجريبي. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمكم، وعرض تجريبي كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.siteweb, kind: 'مناقصة موقع إلكتروني', name: 'موقع أو بوابة هيئة عمومية: دفتر الشروط التقني' },
      { href: L.digital, kind: 'خدمة عمومية رقمية', name: 'رقمنة الخدمات العمومية: ما الذي يجب بناؤه' },
      { href: L.cahier, kind: 'دفتر الشروط', name: 'ماذا يُكتب، ومقارنة ثلاثة عروض أسعار' },
      { href: L.entreprise, kind: 'الاختيار', name: 'على المقاس أم برمجية موجودة' },
      { href: L.courrier, kind: 'هيئة', name: 'البريد ومكتب التنظيم' },
      { href: L.candidat, kind: 'جهة المترشح', name: 'برمجية الرد على المناقصات' },
      { href: L.surmesure, kind: 'قائمة', name: 'البرمجيات على المقاس في الجزائر' },
      { href: L.topit, kind: 'قائمة', name: 'شركات المعلوماتية في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: `البرمجيات على المقاس عند ${I('Symloop')}` },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن استشارتكم' },
    ] },
  },
};

const KEYWORDS = "appel d'offres développement logiciel, appel d'offres logiciel, appel d'offres application mobile, appel d'offres informatique algérie, appel d'offres développement informatique, cahier des charges logiciel, cahier des charges technique logiciel, cahier des charges développement logiciel, consultation développement logiciel, prestataire développement logiciel organisme public, entreprise de développement logiciel pour organisme public, logiciel pour entreprise publique, logiciel pour administration, logiciel pour établissement public, grille de notation offre technique, recette logiciel par lot, réversibilité logiciel, code source au nom du client, software development tender algeria, software tender technical specification, mobile app tender, IT tender algeria, مناقصة تطوير برمجيات, مناقصة برمجيات, دفتر الشروط التقني, مناقصة تطبيق هاتف, مناقصة إعلام آلي الجزائر, شركة تطوير برمجيات لهيئة عمومية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
