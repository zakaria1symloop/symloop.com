import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-femme-de-menage-algerie-2027-menage-a-domicile-meme-personne-cles-remplacement.mjs';

const SLUG = 'application-femme-de-menage-algerie-2027-menage-a-domicile-meme-personne-cles-remplacement';
const FIGURES = ['sonnette', 'duree', 'calendrier', 'journee', 'proteger'];
const DATE = '2026-12-29';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  apps: '/top-entreprises-developpement-application-algerie/',
  mobiles: '/entreprises-developpement-application-mobile-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  saas: '/developpement-saas-algerie/',
  feries: '/jours-feries-algerie-2027-calendrier-excel-ics-json/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  nettoyage: '/blog/logiciel-societe-de-nettoyage-algerie-2027-planning-des-agents-pointage-sur-site-controle-qualite/',
  saison: '/blog/logiciel-location-saisonniere-algerie-2027-conciergerie-calendrier-menage-arrivees-proprietaires/',
  uber: '/blog/creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  arfr: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  acces: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  mesure: '/blog/mesurer-qu-une-ia-marche-avant-la-production-algerie-2027-jeu-d-evaluation-taux-d-erreur-hallucinations-regressions-seuil-de-livraison/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  rfc: 'https://www.rfc-editor.org/rfc/rfc5545.html',
  loc: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
  playloc: 'https://support.google.com/googleplay/android-developer/answer/9799150?hl=en',
  photo: 'https://developer.android.com/training/data-storage/shared/photo-picker',
  playpay: 'https://support.google.com/googleplay/android-developer/answer/9858738?hl=en',
  regles: 'https://developer.apple.com/app-store/review/guidelines/',
  playdel: 'https://support.google.com/googleplay/android-developer/answer/13327111?hl=en',
  playugc: 'https://support.google.com/googleplay/android-developer/answer/9876937?hl=en',
  dial: 'https://developer.android.com/guide/components/intents-common',
};

const CONTENT = {
  fr: {
    kind: 'Services à domicile, sociétés de ménage, conciergeries, fondateurs · Le ménage qui revient chaque semaine · Algérie · 2027',
    title: 'Application femme de ménage en Algérie (2027) : la même personne chaque lundi, les clés, le remplacement',
    dek: 'Le client ne cherche pas quelqu’un de rapide. Il cherche la même personne la semaine prochaine, et un remplacement déjà connu le jour où elle est absente. Voici ce que l’application doit tenir pour cela.',
    publishedAt: 'Décembre 2026', readTime: '38 min de lecture', author: 'Symloop', about: ['Application femme de ménage', 'Application de ménage à domicile', 'Application services à domicile', 'Application aide ménagère', 'Trouver une femme de ménage', 'Remplacement', 'Fiche de la maison', 'Clés et codes'],
    intro: [
      `**Application femme de ménage : ce n’est pas une application de taxi, car le client ne veut pas quelqu’un vite, il veut la même personne chaque lundi, et un remplacement connu le jour où elle ne peut pas venir.** Elle se construit donc autour d’une relation qui revient, avec une fiche de la maison, un calendrier de visites, une personne et son remplacement, et elle protège deux personnes : celle qui ouvre sa maison, et celle qui entre seule chez quelqu’un qu’elle ne connaît pas.`,
      `« Femme de ménage » : ce sont les mots que l’on tape. Le métier est fait par des femmes et par des hommes. Dans la suite, nous écrivons « l’agent de ménage » ou « la personne ».`,
      `Cette page s’adresse à qui veut créer une telle application ou un tel service : une personne qui a une idée, en Algérie ou depuis l’étranger, une société de ménage ou de services à domicile qui prend ses commandes par téléphone et par messages, une conciergerie, un gestionnaire d’immeubles. Vous n’avez pas besoin de savoir coder. **Et si vous cherchez simplement quelqu’un pour votre maison, une partie courte est pour vous, juste après la réponse.**`,
      `**Une précision, valable pour toute la page.** La maison, les cinq agents de ménage, les douze semaines, les malentendus, la journée de demandes, les inquiétudes et tous leurs nombres sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 29 décembre 2026 : elles peuvent changer.`,
    ],
    sections: [
      { heading: 'Le deuxième lundi, quelqu’un d’autre sonne', body: [
        `La scène est construite pour l’exemple. La première visite s’est très bien passée. La cuisine est propre, le chien a été sage, tout le monde est content.`,
        `Le deuxième lundi, la sonnette retentit. Ce n’est pas la même personne. Il faut montrer de nouveau où sont les produits, dire quelle porte reste fermée, expliquer que le chien est gentil.`,
        `Le troisième lundi, personne ne vient. Un message dit : « Votre demande est en cours. »`,
      ], after: [
        `Dans le logiciel, pourtant, chaque visite était marquée « assignée ». Rien n’avait échoué. **L’application avait réussi deux fois une première visite. Elle n’avait jamais réussi la deuxième.**`,
        `Toute la page part de là. Trouver quelqu’un une fois est un problème. Faire revenir la même personne dans la même maison, semaine après semaine, en est un autre, et c’est celui-ci que nous traitons.`,
      ] },
      { heading: 'La réponse courte, en huit idées', body: [
        `Gardez ces huit phrases à côté de vous. Chacune a sa partie dans la page.`,
      ], list: [
        `**L’unité n’est pas la demande, c’est la relation.** Une maison, une personne, un rythme.`,
        `**La fiche de la maison s’écrit une fois.** Le remplacement la lit, et personne n’explique la maison une deuxième fois.`,
        `**Le remplacement se choisit avant l’absence.** Le client l’a déjà rencontré, ou l’a accepté.`,
        `**Un changement a toujours une portée.** Cette visite, ou celle-ci et les suivantes.`,
        `**La protection va dans les deux sens.** L’agent de ménage est seul derrière une porte fermée.`,
        `**La durée vient de questions,** pas d’une promesse.`,
        `**Une clé a une vie.** Reçue, utilisée, rendue. Un code d’alarme n’est jamais dans une conversation.`,
        `**L’application dit ce qu’elle a vérifié, et ce qu’elle ne sait pas.** Un document regardé ne garantit pas un comportement.`,
      ], after: [
        `Des sujets voisins ont déjà leur page, et nous ne les répétons pas ici. Lancer une place de marché d’artisans et la faire vivre : [créer une plateforme de mise en relation](${L.relation}). Nettoyer des bureaux, avec des équipes et un contrôle qualité : [le logiciel d’une société de nettoyage](${L.nettoyage}). Préparer un logement entre deux voyageurs : [la location saisonnière](${L.saison}).`,
      ] },
      { heading: 'Vous cherchez une personne pour votre maison : six points à fixer avant la première visite', body: [
        `Pour trouver une femme de ménage, commencez par votre maison et non par une annonce. Écrivez ces six points sur une feuille. Vous pourrez la donner à une personne recommandée, à une société ou à une application.`,
      ], preOrdered: [
        `**Ce qui est fait à chaque visite, et ce qui ne l’est qu’une fois par mois.** « La cuisine, les deux salles de bains et les sols » se comprend mieux que « le ménage ».`,
        `**La durée, et ce qui passe en premier si le temps manque.** L’ordre des pièces évite une discussion à la porte.`,
        `**Les produits et le matériel.** Qui les achète, où ils sont, lequel ne va pas sur le marbre ou le bois.`,
        `**Ce que l’on ne touche pas.** Une pièce fermée, un bureau, des papiers, une plante, un animal.`,
        `**La porte.** Qui ouvre, qui est présent, et si une clé existe, qui la garde et comment elle revient.`,
        `**L’absence.** De chaque côté : combien de temps à l’avance on prévient, par quel moyen, et qui vient à la place.`,
      ], after: [
        `**Rencontrez-vous avant la première visite,** dix minutes, dans la maison, avec la feuille. Les deux personnes posent des questions, et les deux peuvent dire non.`,
        `Pour tout ce qui touche au contrat, à la déclaration, à l’assurance ou à la rémunération, demandez à un juriste. Cette page n’énonce aucune règle sur ces sujets.`,
      ] },
      { heading: 'Pourquoi ce n’est pas une application de taxi', body: [
        `Sur l’écran, les deux se ressemblent : une demande, une carte, une personne qui accepte. Prenons six points, l’un après l’autre.`,
      ], list: [
        `**La vitesse.** Taxi : quelques minutes comptent. Ménage : le client peut attendre trois jours, mais pas changer de personne chaque semaine.`,
        `**La personne.** Taxi : n’importe quel chauffeur disponible convient. Ménage : la valeur vient de la personne qui connaît déjà la maison.`,
        `**L’intérieur.** Taxi : le trajet se passe dehors. Ménage : une personne entre seule dans une cuisine, une chambre, une salle de bains.`,
        `**La durée.** Taxi : elle suit la route. Ménage : elle dépend des pièces, des produits, des escaliers et de ce que l’on a oublié de dire.`,
        `**Les clés.** Taxi : il n’y en a pas. Ménage : il y en a parfois une, et quelqu’un doit savoir où elle se trouve.`,
        `**La fin.** Taxi : le trajet se termine, la relation aussi. Ménage : la fin d’une visite prépare la suivante.`,
      ], after: [
        `Copier l’écran d’une [application de trajet à la demande](${L.uber}) donne donc une belle première visite, puis le deuxième lundi que vous avez vu. **Le bouton « Commander à nouveau » n’est pas une relation : il recommence la recherche.**`,
      ] },
      { heading: 'Qui sonne à la porte ? Trois règles sur douze lundis', body: [
        `Prenons une maison, une visite chaque lundi, douze semaines et cinq agents de ménage, A, B, C, D et E. A est la personne habituelle. Pour chaque lundi, un tableau donne les personnes libres, la plus proche en premier :`,
      ], list: [
        `**Lundis 1 à 4 :** A, B, D ; puis C, A, B ; puis personne ; puis D, A.`,
        `**Lundis 5 à 8 :** A, B, E ; puis E, A, C ; puis B, C ; puis C, A, D.`,
        `**Lundis 9 à 12 :** A, B, E ; puis D, B ; puis E, A, B ; puis A, B.`,
        `**Quand explique-t-on la maison ?** Sans fiche, à une personne qui n’est jamais venue, ou qui n’est pas venue depuis plus de quatre semaines. Avec un remplacement prévu, B accompagne A le lundi 2, on lui montre la maison une fois, et la fiche fait le reste.`,
        `**Choisissez une règle,** et regardez les tabliers qui pendent au crochet.`,
      ], visual: 'sonnette', after: [
        `Dans cet exemple construit, « la plus proche, si elle est libre » donne 11 visites sur 12, 5 personnes différentes dans la maison, et 8 explications. « La même personne, sinon personne » donne 9 visites, 1 personne et 1 explication. « La même, sinon la personne déjà présentée » donne 11 visites, 2 personnes et 2 explications.`,
        `**La première et la troisième règle font le même nombre de visites. L’une a ouvert la porte à cinq personnes, l’autre à deux.** Un tableau de bord qui compte seulement les visites les déclare égales.`,
        `Le lundi 3 reste vide partout : personne n’était libre. Aucune règle ne remplace une personne qui n’existe pas. Une bonne application l’écrit la veille et propose un autre jour, au lieu d’afficher « en cours ».`,
      ] },
      { heading: 'Une relation, quatre objets', body: [
        `Dans une application de demandes, le centre est la commande. Ici, le centre est la relation, et quatre objets la portent. Demandez à les voir sur la première maquette.`,
      ], preOrdered: [
        `**La maison.** Une fiche, qui appartient au client et vit plus longtemps que chaque visite.`,
        `**La personne habituelle.** Un nom, accepté par le client, et un client accepté par cette personne.`,
        `**Le rythme.** Chaque lundi ou un lundi sur deux, une heure, une durée, une date de début, et une fin quand elle existe.`,
        `**Le remplacement.** Une deuxième personne, présentée avant d’être nécessaire.`,
      ], after: [
        `**La visite vient ensuite.** Elle naît du rythme, elle porte une date, elle peut bouger ou être annulée, et elle garde ce qui s’est passé ce jour-là.`,
        `Un mot à surveiller : « assignée ». Une visite assignée signifie seulement qu’un nom est dans une case. Écrivez plutôt « confirmée par la personne », « confirmée par le client », « commencée », « terminée ». Et pour éviter qu’une même heure soit donnée à deux maisons, le mécanisme est dans [un créneau réservé deux fois](${L.creneau}).`,
      ] },
      { heading: 'La fiche de la maison, remplie', body: [
        `Voici la fiche d’une maison inventée pour l’exemple. Elle tient sur un écran, et elle se lit en deux minutes avant d’entrer.`,
      ], list: [
        `**Accès.** Portail bleu, deuxième entrée. Sonnette « 6 ». L’adresse exacte et le repère sont visibles une fois la visite acceptée.`,
        `**Étage.** Troisième, sans ascenseur.`,
        `**Pièces, dans l’ordre.** Cuisine, deux salles de bains, séjour, couloir, deux chambres. Si le temps manque, on s’arrête avant les chambres.`,
        `**Chaque semaine.** Plan de travail, évier, salles de bains, sols, poubelles.`,
        `**Une fois par mois.** Réfrigérateur, intérieur du four, portes des placards.`,
        `**Produits.** Fournis par la maison, sous l’évier. Sur le marbre du couloir : de l’eau et le produit de la bouteille verte, rien d’autre.`,
        `**Ce que l’on ne touche pas.** La pièce du fond reste fermée. Les papiers du séjour restent où ils sont.`,
        `**Animaux.** Un chien, gentil, bruyant à l’arrivée. Il reste dans la cour pendant la visite.`,
        `**Si l’eau est coupée.** Une réserve est dans la salle de bains. On fait la poussière, les lits et les sols à la serpillière humide, et l’on note le reste.`,
        `**Si l’électricité est coupée.** Pas d’aspirateur : le balai est derrière la porte de la cuisine.`,
        `**Se garer, se poser.** Une place devant le portail. Les chaussures et le sac restent sur le palier intérieur.`,
        `**Qui est là.** Le lundi matin, une personne est dans le séjour. On commence par la cuisine.`,
        `**Photo de départ.** Autorisée pour la cuisine seulement. Aucune personne sur l’image.`,
      ], after: [
        `**Regardez les deux lignes sur les coupures.** Elles ne sont pas des détails : le jour où l’eau manque, elles évitent un appel, une visite perdue et un désaccord.`,
        `La ligne d’accès a son propre métier quand la rue n’a pas de numéro. Il est dans [livrer sans adresse](${L.adresse}).`,
      ] },
      { heading: 'Le modèle vide, prêt à copier', body: [
        `Copiez ces treize lignes. Une maison dont la fiche est vide n’est pas prête pour un remplacement.`,
      ], preOrdered: [
        `**Accès.** Entrée, sonnette, repère.`,
        `**Étage.** Escaliers, ascenseur.`,
        `**Pièces, dans l’ordre.** Et où l’on s’arrête si le temps manque.`,
        `**Chaque semaine.** Cinq lignes au plus.`,
        `**Une fois par mois.** Et la date de la dernière fois.`,
        `**Produits.** Qui les fournit, où ils sont, les surfaces fragiles.`,
        `**Ce que l’on ne touche pas.** Pièces, objets, papiers.`,
        `**Animaux.** Nom, caractère, endroit pendant la visite.`,
        `**Si l’eau est coupée.** Ce que l’on fait quand même.`,
        `**Si l’électricité est coupée.** Ce que l’on fait autrement.`,
        `**Se garer, se poser.** Voiture, chaussures, sac, pause.`,
        `**Qui est là.** Quel jour, dans quelle pièce.`,
        `**Photo de départ.** Oui ou non, et de quoi exactement.`,
      ], after: [
        `Deux règles d’écriture. **La fiche décrit la maison, jamais les personnes :** ni santé, ni habitudes, ni jugement. Et elle porte une date : « relue le », par le client et par la personne qui vient.`,
      ] },
      { heading: 'Application aide ménagère : combien de temps faut-il ?', body: [
        `Un formulaire qui affiche une durée après une seule question fait une promesse que quelqu’un d’autre devra tenir. Voici six questions possibles, et seize malentendus du premier jour, construits pour l’exemple. Chacun est évité par une question précise, ou par aucune.`,
        `**Cochez les questions que vous poseriez,** et regardez quelles vitres sont essuyées.`,
      ], visual: 'duree', after: [
        `Avec la seule question « pièces et surface », 4 malentendus sur 16 sont évités. En ajoutant « qui fournit les produits », on arrive à 7. Avec les six questions, à 13.`,
        `**Trois échappent à toutes les questions :** pas d’eau ce matin-là, des travaux en cours, un invité qui dort encore. Pour ceux-là, il faut autre chose : un message la veille, « Rien n’a changé pour demain ? », avec deux réponses à toucher.`,
        `Peu de questions, mais les bonnes. Chacune des six doit changer quelque chose : la durée, le matériel à apporter ou la personne proposée. Si une question ne change rien, retirez-la.`,
        `**Affichez une fourchette et sa raison.** « Entre 2 h 30 et 3 h 30, parce qu’il y a deux salles de bains et trois étages » se discute. « 3 h » se conteste.`,
      ] },
      { heading: 'La première visite est plus longue, et c’est normal', body: [
        `Dites-le avant, aux deux personnes. La première visite sert à faire le ménage et à finir la fiche.`,
      ], preOrdered: [
        `**On fait le tour ensemble.** L’application affiche la fiche commencée, pièce par pièce.`,
        `**On complète ce qui manque.** Un mot, une photo du produit, un « ne pas toucher ».`,
        `**On choisit l’ordre.** Le client dit ce qui compte, l’agent de ménage dit ce qui est faisable dans le temps prévu.`,
        `**On note le temps réel, pièce par pièce si possible.** La prochaine durée partira de là.`,
        `**À la fin, une question à chacun, en privé :** « Souhaitez-vous que cela continue ? »`,
      ], after: [
        `Si les deux répondent oui, la série commence. Si l’une des deux répond non, l’autre voit seulement « cette série ne continue pas », sans raison affichée. **Le bureau, lui, propose quelqu’un d’autre avant le lundi suivant.**`,
      ] },
      { heading: '« On passe au mercredi » : une phrase, trois sens', body: [
        `Le client écrit ce message en semaine 5 d’une série de douze visites, le lundi. Quatre visites sont déjà faites. Que doit faire l’application ? Dans notre exemple construit, la personne habituelle n’est pas libre un mercredi sur trois : semaines 3, 6, 9 et 12.`,
        `Les messages se comptent ainsi : un à chaque personne pour le changement, deux pour chaque mercredi à venir sans la personne habituelle, et deux pour chaque visite passée que l’on aurait réécrite. **Choisissez un sens.**`,
      ], visual: 'calendrier', after: [
        `**Cette visite seulement :** 1 visite bouge, 2 messages. **Cette visite et les suivantes :** 8 visites bougent, 3 mercredis demandent un remplacement, 8 messages. **Toute la série, depuis le début :** 12 visites bougent, dont 4 déjà faites, et 16 messages.`,
        `**Le troisième choix ne doit pas exister.** Il efface quatre lundis où une personne est venue. L’historique ne correspond plus à ce qui a été fait, ni à ce qui a été réglé. Le passé ne se déplace pas.`,
        `Une bonne application pose donc une seule question, avec deux boutons : « cette visite » ou « cette visite et les suivantes ». Et elle montre la conséquence avant de valider : « Trois mercredis sans la personne habituelle. B est libre deux fois. On continue ? »`,
        `**Pour la personne technique.** La norme iCalendar a déjà des noms pour cela ([RFC 5545](${L.rfc})). RRULE écrit la règle de répétition. EXDATE liste les dates exclues. RECURRENCE-ID désigne une occurrence par sa date d’origine, même quand elle a bougé, et RANGE=THISANDFUTURE étend le changement à toutes les occurrences suivantes. Le texte déclare obsolète la valeur contraire, THISANDPRIOR, et interdit aux applications de la produire.`,
      ] },
      { heading: 'Jours fériés, ramadan, vacances : la série respire', body: [
        `Une série de cinquante lundis rencontre des fêtes, un mois d’horaires différents et des départs. L’application doit les prévoir sans tout recommencer.`,
      ], list: [
        `**Les jours fériés à date fixe** se posent dès le début de l’année. L’application demande : « Le 5 juillet 2027 est un lundi férié. On garde, on déplace ou on saute ? »`,
        `**Les dates de l’Aïd sont estimées, puis annoncées tard.** Marquez-les « à confirmer », et préparez les deux jours possibles. Notre [calendrier des jours fériés 2027](${L.feries}) donne pour chaque fête la date calculée et l’autre date possible, avec des fichiers à importer.`,
        `**Pendant le ramadan, l’heure peut changer.** Le client et la personne se mettent d’accord. L’application déplace l’heure pour une période, avec une date de début et une date de fin, puis revient seule à l’heure d’avant.`,
        `**Les vacances scolaires et les voyages** sont une pause, pas une annulation. La série s’arrête deux semaines et repart, avec la même personne.`,
        `**Les congés de l’agent de ménage** ont la même place. La personne les pose, le client est prévenu, le remplacement est proposé.`,
      ], after: [
        `**Personne ne devrait avoir à annuler douze visites pour dire « je pars en août ».** Un bouton « pause », deux dates, et la relation reste entière.`,
      ] },
      { heading: 'Une journée entre les maisons', body: [
        `Regardez maintenant du côté de la personne qui travaille. Voici une journée construite pour l’exemple : huit demandes, dans quatre quartiers que nous appelons A, B, C et D.`,
      ], list: [
        `**Les demandes :** B de 8 h à 10 h ; A de 10 h à 12 h 30 ; D de 11 h à 12 h 30 ; A de 12 h à 15 h ; B de 13 h 30 à 15 h 30 ; A de 14 h 30 à 16 h 30 ; D de 15 h 30 à 17 h 30 ; C de 16 h à 18 h.`,
        `**Les trajets, en minutes :** 10 à l’intérieur d’un même quartier ; A–B 20 ; B–C 30 ; C–D 40 ; A–C 50 ; A–D 60 ; B–D 60.`,
        `**Le calcul :** toutes les journées possibles sont essayées. On garde celle qui donne le plus d’heures de travail, puis le moins de trajet, puis le moins d’attente. Le trajet depuis le domicile et le retour ne sont pas comptés.`,
        `**Faites glisser le trajet le plus long accepté,** et regardez les heures, puis les minutes sur la route.`,
      ], visual: 'journee', after: [
        `Avec 30 minutes au plus : 3 visites, 6 h 30 de travail, 50 minutes de trajet. Avec 60 minutes : 4 visites, 7 h 30 de travail, 150 minutes de trajet, et aucune minute d’attente.`,
        `**Une heure de travail en plus a coûté une heure et quarante minutes de route.** Et zéro minute d’attente n’est pas une bonne nouvelle : le premier retard décale tout le reste de la journée.`,
        `Les trajets font partie de la journée. Une application qui propose tout remplit une journée d’autobus. Laissez la personne régler sa limite, ses quartiers et sa dernière heure, et refuser une demande **sans que cela change les propositions suivantes.**`,
        `Pour répartir toute une équipe, voyez [le planning des équipes](${L.planning}).`,
      ] },
      { heading: 'Le remplacement se prépare un jour où l’on n’en a pas besoin', body: [
        `Le matin de l’absence, il est trop tard pour faire connaissance. Le client accepte alors n’importe qui, ou personne.`,
      ], preOrdered: [
        `**Dès la deuxième visite, l’application propose un nom.** « Voici la personne qui viendrait si A est absente. Voulez-vous la rencontrer ? »`,
        `**Une courte rencontre.** La deuxième personne passe avec la personne habituelle, ou fait une visite seule un jour calme.`,
        `**Les deux côtés acceptent.** Le client accepte la personne, et la personne accepte la maison.`,
        `**Le jour venu, elle lit la fiche.** Les pièces, l’ordre, le marbre, le chien, la réserve d’eau.`,
        `**Elle ne lit pas les messages privés** échangés entre le client et la personne habituelle. Ce qui est utile à la maison est dans la fiche. Le reste ne la regarde pas.`,
        `**Après sa visite, elle ajoute ce qui a changé.** La personne habituelle le voit en revenant.`,
      ], after: [
        `**La personne habituelle garde sa place.** Dites-le clairement dans l’application : un remplacement remplace une visite, pas une personne. Sans cette phrase, prévenir d’une absence devient risqué, et l’absence s’annonce au dernier moment.`,
        `Si le remplacement n’est pas libre non plus, l’application le dit et offre trois choix : un autre jour, une troisième personne présentée comme nouvelle, ou une visite sautée. **Aucune application ne peut garantir une présence chaque lundi.**`,
      ] },
      { heading: 'La clé a une vie, le code d’alarme a une heure', body: [
        `Une clé confiée n’est pas une ligne dans une conversation. C’est un objet, avec un reçu.`,
      ], list: [
        `**Reçue.** Une date, un seul nom, une photo de l’étiquette si le client le veut. Les deux personnes confirment.`,
        `**L’étiquette ne porte jamais l’adresse.** Un numéro, « clé 41 », et la correspondance reste dans l’application. Une clé perdue avec une adresse ouvre une porte.`,
        `**Utilisée.** Chaque sortie de la clé porte une visite. Pas de visite, pas de clé dehors.`,
        `**Passée au remplacement.** Le nom change dans l’application au moment où la clé change de main, et le client le voit.`,
        `**Rendue.** Une date et une double confirmation. La fin d’une relation commence par cette ligne.`,
        `**Perdue.** Un bouton. Le client et le bureau le savent dans la minute, et le client décide s’il change la serrure.`,
      ], after: [
        `**Le code d’alarme, lui, s’affiche seulement à l’heure de la visite, à la personne qui vient, puis disparaît de l’écran.** L’application note qui l’a vu et quand. Il ne se trouve ni dans la fiche, ni dans un message, ni dans une notification.`,
        `Soyez honnête sur la limite : une personne qui a lu un code peut s’en souvenir. Le client le change quand la relation se termine, et l’application le lui rappelle.`,
        `**La solution la plus simple reste une personne présente à l’ouverture.** Si c’est possible, ne créez pas de clé du tout.`,
      ] },
      { heading: 'Deux personnes à protéger, pas une', body: [
        `Un premier réglage paraît évident : vérifier l’identité de la personne qui vient. Voici sept protections possibles, et quatorze inquiétudes construites pour l’exemple, sept pour la personne qui ouvre sa porte et sept pour celle qui entre. Chacune a une réponse grâce à une ou deux protections, ou à aucune.`,
        `**Cochez, et regardez les deux fenêtres séparément.**`,
      ], visual: 'proteger', after: [
        `Avec la seule identité de l’agent de ménage vérifiée, le client a 2 réponses sur 7. **La personne qui entre en a 0.** Ajoutez l’identité du client : 2 et 2. Avec les sept protections : 6 et 6.`,
        `**Les deux dernières inquiétudes n’ont pas de bouton.** « Un objet est cassé, qui décide ? » demande une personne au bureau. « On me demande autre chose que prévu » demande une fiche écrite, et le droit de dire « pas aujourd’hui ».`,
        `**« Ne plus travailler ensemble » existe des deux côtés, avec le même mot et le même effet.** L’application ne propose plus ces deux personnes l’une à l’autre. Elle n’oblige pas à donner une raison, et n’en parle pas à l’autre.`,
        `**Une application n’est pas un service de secours.** Un bouton « j’ai besoin d’aide » peut prévenir le bureau et un proche. Il ne remplace pas un appel. En danger, on sort si l’on peut, et on appelle les secours. Écrivez cette phrase dans l’application, en arabe et en français.`,
      ] },
      { heading: 'Vérifier : ce que l’on peut dire honnêtement', body: [
        `« Profil vérifié » ne veut rien dire tant que l’on n’écrit pas ce qui a été regardé. Voici une façon de faire, à soumettre à votre juriste.`,
      ], list: [
        `**Une personne de la société regarde,** pas un automate seul : le document, le visage, et une courte rencontre.`,
        `**L’application garde le résultat :** « identité vérifiée le », et par qui. C’est ce que l’autre côté a besoin de voir.`,
        `**La copie du document n’a peut-être pas à être conservée.** Demandez à un juriste ce que vous pouvez garder, combien de temps, et ce que vous devez dire à la personne.`,
        `**Le client passe par la même étape.** Qui demande, à quelle adresse, à quel titre : propriétaire, locataire, enfant des habitants.`,
        `**Les références se demandent avec accord.** On appelle une personne qui a accepté d’être appelée.`,
      ], after: [
        `**Un document regardé n’est pas une garantie de comportement.** Il dit qui est la personne, pas ce qu’elle fera. Écrivez-le sous le mot « vérifié », en une ligne. Une promesse plus grande se retournerait contre tout le monde, les agents de ménage compris.`,
        `Et n’écrivez jamais, dans aucun champ, une remarque sur la vie privée d’une personne.`,
      ] },
      { heading: 'Un avis chaque lundi ne sert à rien', body: [
        `Une note sur cinq a un sens après une course unique. Dans une relation qui dure, elle devient un bruit, puis une pression. Demandez peu, et au bon moment.`,
      ], preOrdered: [
        `**Après la première visite.** Trois questions, sur la visite et non sur la personne : l’heure, la liste, la fiche.`,
        `**Une question privée, aux deux côtés :** « Souhaitez-vous la même personne à nouveau ? » et « Souhaitez-vous revenir dans cette maison ? » Les réponses vont au bureau, pas à l’autre.`,
        `**Ensuite, silence.** Une visite confirmée des deux côtés n’a pas besoin d’étoiles.`,
        `**Quand quelque chose change :** un remplacement, un nouveau jour, un désaccord réglé.`,
      ], after: [
        `**La meilleure mesure est déjà dans votre calendrier :** combien de maisons ont eu la même personne le mois dernier, et combien en ont vu trois différentes ?`,
      ] },
      { heading: 'Un vase cassé, un désaccord', body: [
        `Cela peut arriver dans n’importe quel service. Ce qui compte est l’heure qui suit.`,
      ], preOrdered: [
        `**Déclarer le jour même.** Par la personne qui le voit la première, client ou agent de ménage. Un bouton, une photo de l’objet, une phrase.`,
        `**Deux versions, côte à côte.** Chacune écrit ou dicte la sienne. Aucune ne peut modifier celle de l’autre.`,
        `**Les faits que l’application possède :** heure d’arrivée, heure de départ, fiche du jour, photo de départ si elle était autorisée.`,
        `**Une personne décide.** Elle a un nom, elle appelle les deux, et elle écrit ce qui est convenu.`,
        `**La suite.** La relation continue, change ou s’arrête, et chacun le dit.`,
      ], after: [
        `Ce que vous promettez en cas de dommage est une question d’assurance et de contrat : demandez à un juriste avant d’écrire une seule ligne dans l’application.`,
        `**Signaler soi-même un objet cassé ne doit rien coûter dans le classement.** Sinon, la règle récompense le silence.`,
      ] },
      { heading: 'Arrivée et départ : un appui, pas un suivi', body: [
        `Le client veut savoir que la visite a commencé. Il n’a pas besoin d’un point qui bouge sur une carte toute la journée.`,
      ], list: [
        `**Un appui à l’arrivée, un appui au départ.** Sans réseau aussi : l’heure est gardée et part plus tard.`,
        `**La position, si vous y tenez : à ce moment-là seulement,** une fois, avec une phrase qui dit pourquoi, et la visite se poursuit si la personne refuse.`,
        `**Rien entre deux visites, rien le soir.** L’application ne sait pas, et le dit.`,
      ], after: [
        `**Les pages officielles vont dans ce sens.** Celle d’Android distingue la position au premier plan et en arrière-plan, et la position précise et approximative ([la page](${L.loc})). Une fonction qui prend la position une seule fois relève du premier plan. Un repérage automatique autour d’une maison relève, lui, de l’arrière-plan.`,
        `Celle de Google Play demande le minimum : les applications devraient préférer le premier plan à l’arrière-plan, et utiliser le bouton de localisation pour une demande ponctuelle. Elle fixe des exigences pour ce bouton dans les applications qui visent Android 17 ou une version supérieure ([la page](${L.playloc})).`,
        `**Notre conseil : commencez sans aucune position.** L’appui de la personne et la confirmation du client suffisent pour une première version.`,
      ] },
      { heading: 'Des photos à l’intérieur d’une maison', body: [
        `Une photo « avant, après » semble pratique. C’est aussi l’intérieur d’une famille sur le téléphone de quelqu’un. Décidez avant la première image.`,
      ], list: [
        `**Seulement ce qui est utile :** un objet cassé, une surface fragile, la bouteille du bon produit.`,
        `**Jamais une personne,** même de dos, même un enfant dans un coin de l’image. L’application le rappelle avant l’appareil photo.`,
        `**Avec un accord écrit dans la fiche,** pièce par pièce. Pas de réponse signifie non.`,
        `**Elle reste dans l’application,** pas dans la galerie du téléphone ni dans une conversation.`,
        `**Elle s’efface.** Fixez une durée avec votre juriste, et tenez-la.`,
      ], after: [
        `Sur Android, le sélecteur de photos permet à une personne de donner à l’application l’accès aux seules images choisies, et non à toute sa galerie ([la page](${L.photo})). C’est le bon outil pour joindre une image déjà prise.`,
      ] },
      { heading: 'Le téléphone de la personne qui fait le ménage', body: [
        `Dessinez pour lui d’abord. Dans notre exemple, il a peu de mémoire, une batterie fatiguée, des données payées d’avance, et la personne qui le tient préfère l’arabe au français, ou la voix à l’écrit.`,
      ], preOrdered: [
        `**L’écran du jour s’ouvre sans réseau.** L’heure, la maison, la fiche, le trajet. Le mécanisme est dans [l’application hors ligne](${L.horsligne}).`,
        `**Une icône et un mot pour chaque action.** Une porte pour « je suis là », une clé, une goutte barrée pour « pas d’eau ».`,
        `**L’arabe est une vraie version,** de droite à gauche, et non une traduction posée sur l’écran français ([la construire](${L.arfr})).`,
        `**Des messages vocaux,** courts, que le client peut lire si un texte est préparé à côté.`,
        `**Une application légère.** Pas de vidéo au démarrage, des images réduites avant l’envoi, une taille affichée.`,
        `**Une main libre, parfois mouillée.** De grands boutons, et pas de geste caché.`,
        `**Un grand texte ne casse rien.** Faites l’essai avec les réglages du téléphone, comme dans [la page sur l’accessibilité](${L.acces}).`,
      ], after: [
        `**Essayez cet écran avec une personne du métier avant de dessiner celui du client.** Payez son temps, et écoutez.`,
      ] },
      { heading: 'Son côté : accepter, refuser, garder la trace de son travail', body: [
        `Une application de ménage à domicile doit convenir aux deux côtés, sinon l’un des deux la quitte. Voici ce que la personne qui travaille doit trouver.`,
      ], list: [
        `**Avant d’accepter :** le quartier, la durée, l’étage, les animaux, qui sera présent. L’adresse exacte vient après l’accord.`,
        `**Refuser en un geste,** sans explication et sans conséquence cachée. Si un refus a un effet, écrivez-le clairement.`,
        `**Ses limites :** les jours, les quartiers, la dernière heure, le trajet le plus long.`,
        `**Ses jours libres,** posés à l’avance, qui bloquent vraiment le calendrier.`,
        `**« Pas dans la fiche ».** Un bouton calme pour une demande en plus : le client la propose, la durée change, ou la réponse est non.`,
        `**Son historique.** Les maisons, les dates, les heures, ce qui a été confirmé. La personne peut le télécharger, et le montrer si elle le souhaite.`,
      ], after: [
        `**Cet historique lui appartient autant qu’à vous.** Des mois de lundis réguliers disent quelque chose de solide. Une personne qui part doit pouvoir l’emporter, sans les noms ni les adresses des clients.`,
      ] },
      { heading: 'Un enfant à l’étranger, des parents en Algérie', body: [
        `Prenons un cas construit. Une fille vit en France. Elle organise une visite chaque semaine chez ses parents, à Sétif. Trois personnes utilisent l’application, et elles n’ont pas les mêmes droits.`,
      ], preOrdered: [
        `**Le parent décide qui entre.** Il rencontre la personne, dit oui, dit non, change d’avis. Payer ne donne pas ce droit à quelqu’un d’autre.`,
        `**La fille organise.** Elle propose le jour, écrit la fiche avec ses parents, règle ce qui est convenu.`,
        `**Elle voit « visite faite »,** l’heure de début et l’heure de fin. Ni photo du séjour, ni commentaire sur ses parents.`,
        `**L’agent de ménage a un seul interlocuteur à la porte :** le parent. Une consigne venue de loin passe par la fiche.`,
        `**Le téléphone du parent est simple.** Un message vocal la veille, deux boutons, ou un appel du bureau.`,
      ], after: [
        `**Ce n’est pas un service de soin.** Aider une personne âgée à se laver, lui donner un médicament ou la surveiller est un autre métier, avec d’autres compétences et d’autres règles. L’application le dit sur l’écran de commande, et la personne qui fait le ménage a le droit de le rappeler.`,
      ] },
      { heading: 'Au bureau : trois listes chaque matin', body: [
        `Si vous prenez aujourd’hui vos commandes par téléphone et par messages, voici l’écran qui change la journée. Pas de carte, pas de courbe. Trois listes.`,
      ], preOrdered: [
        `**Les visites de la semaine sans personne.** Avec le jour, la maison, et la raison : congé, refus, série nouvelle.`,
        `**Les maisons sans remplacement présenté.** Ce sont les absences de demain. On en traite deux par jour, au calme.`,
        `**Les maisons sans fiche, ou avec une fiche ancienne.** Un appel de cinq minutes suffit.`,
      ], after: [
        `Ajoutez une ligne d’alerte : **« Cette maison a vu trois personnes différentes en un mois. »** Elle doit apparaître avant la plainte du client.`,
        `Le bureau peut toujours tout faire à la place de quelqu’un : créer une visite dictée au téléphone, noter une absence, déplacer une heure. L’application garde le nom de la personne qui l’a fait. Pour le choix du message, de la notification ou du SMS, voyez [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'Ce qui est convenu, ce qui est réglé, qui a confirmé', body: [
        `L’application enregistre d’abord trois choses : la visite faite, ce qui était convenu, et la confirmation de chaque côté. Le moyen de payer vient après.`,
      ], list: [
        `**Google Play.** Sa page donne les services de nettoyage comme exemple de services physiques, pour lesquels son système de facturation ne doit pas être utilisé ([la page](${L.playpay})).`,
        `**Apple.** La règle 3.1.3(e) va dans le même sens : pour un service consommé en dehors de l’application, il faut un autre moyen que l’achat intégré ([les règles](${L.regles})).`,
        `**Donc carte bancaire, virement ou espèces.** Pour la carte bancaire, la confirmation et le remboursement, voyez [intégrer le paiement en ligne](${L.paiement}).`,
        `**En espèces : deux confirmations.** « J’ai remis » et « j’ai reçu », le même jour, chacune sur son téléphone. Si l’une manque, le bureau appelle.`,
      ], after: [
        `**Une visite annulée, écourtée ou prolongée** suit une règle écrite avant la première série, lue par les deux personnes. Pour ce qui touche à la rémunération, au contrat et aux obligations de chacun, demandez à un juriste : nous n’en disons rien ici.`,
      ] },
      { heading: 'Supprimer son compte, signaler, bloquer', body: [
        `Trois fonctions faciles à laisser pour la fin, et que les boutiques d’applications demandent.`,
      ], list: [
        `**Supprimer son compte.** Google Play demande un chemin dans l’application et un lien web où la suppression peut être demandée, dès que l’application permet de créer un compte ([la page](${L.playdel})). Apple demande aussi que la suppression soit proposée dans l’application (règle 5.1.1(v)).`,
        `**Signaler.** Dès que des personnes écrivent des avis ou des messages, la page de Google Play sur les contenus demande des conditions acceptées avant de publier et un moyen de signaler dans l’application ([la page](${L.playugc})).`,
        `**Bloquer.** La même page demande une fonction de blocage quand deux utilisateurs peuvent s’écrire directement.`,
      ], after: [
        `**Supprimer un compte ne doit pas effacer le passé de l’autre.** L’agent de ménage garde ses visites, sans le nom du client. Ce qu’il faut conserver, et combien de temps, se décide avec un juriste. Le parcours complet est dans [publier une application](${L.publier}).`,
        `**Et les numéros de téléphone ?** Un simple bouton « appeler » montre le numéro : la page d’Android le dit, l’application téléphone affiche le numéro et la personne appuie pour lancer l’appel ([la page](${L.dial})). Pour ne pas échanger les numéros, il faut un service d’appel qui fait l’intermédiaire, ou la messagerie de l’application avec le bureau comme recours.`,
      ] },
      { heading: 'Ce que l’IA peut faire ici, et ce qu’elle ne doit pas faire', body: [
        `Elle prépare, une personne valide. Quatre usages méritent un essai.`,
      ], list: [
        `**Transformer un message vocal en fiche.** Le client parle deux minutes, l’IA propose les treize lignes, une personne les relit avec lui.`,
        `**Traduire entre l’arabe et le français** une consigne ou un message, avec l’original toujours visible.`,
        `**Proposer un remplacement et dire pourquoi.** « Libre mercredi, même quartier, déjà venue dans une maison avec un chien. » Le bureau choisit.`,
        `**Remarquer une maison qui a vu trois personnes différentes,** ou une fiche que plus personne n’ouvre.`,
      ], after: [
        `**Trois choses qu’elle ne doit pas faire.** Donner une note à l’honnêteté ou au caractère d’une personne : aucune donnée de l’application ne dit cela. Trancher seule un désaccord. Refuser ou écarter un agent de ménage sans qu’un être humain regarde et réponde.`,
        `Avant de vous y fier, mesurez-la avec vos propres messages, darija comprise : la méthode est dans [mesurer qu’une IA marche](${L.mesure}). Voyez aussi [nos systèmes d’IA](${L.ai}).`,
      ] },
      { heading: 'Deux applications, ou une seule ?', body: [
        `Il y a trois places à tenir : le client, l’agent de ménage, le bureau. Cela ne veut pas dire trois applications dès le premier jour.`,
      ], preOrdered: [
        `**L’agent de ménage : une application installée.** Elle s’ouvre sans réseau, chaque jour, dans une cage d’escalier.`,
        `**Le client : un site peut suffire au départ.** S’il ne l’ouvre que deux fois par mois, un lien reçu par message, sans mot de passe à retenir, lui convient.`,
        `**Le bureau : une page web,** sur un grand écran, avec les trois listes.`,
      ], after: [
        `Une seule application avec deux visages est possible aussi. Elle coûte des écrans en plus à chaque changement, et le client voit parfois un bouton qui ne le concerne pas. **Séparez les droits dans tous les cas :** un client ne peut jamais lire la fiche d’une autre maison.`,
        `Pour construire, voyez [les applications mobiles](${L.mobile}) et [le développement de logiciels](${L.soft}).`,
      ] },
      { heading: 'Prêt à l’emploi, outils que vous avez déjà, ou sur mesure', body: [
        `Trois cas honnêtes. Aucun produit n’est nommé.`,
      ], preOrdered: [
        `**Commencez avec un agenda partagé et un formulaire.** Vous avez une dizaine de maisons et une personne qui décroche le téléphone. Un agenda sait déjà déplacer « cet événement » ou « celui-ci et les suivants ». La fiche est un document. Vous apprendrez beaucoup, et vous saurez quoi demander.`,
        `**Une solution prête convient.** Votre service ressemble à celui des autres, vous acceptez ses règles, et elle passe l’essai du deuxième lundi : une série, un remplacement déjà présenté, une fiche lue par lui, l’arabe à l’écran.`,
        `**Le sur-mesure se justifie.** La relation est votre métier : vos règles de remplacement, vos clés, un client à l’étranger et un parent sur place, l’usage sans réseau, un lien avec un logiciel que vous avez déjà.`,
      ], after: [
        `**Un essai pour choisir, en dix minutes :** créez une série, rendez la personne habituelle absente la semaine prochaine, et regardez ce que chacun voit. Si l’écran dit « en cours », vous avez votre réponse.`,
      ] },
      { heading: 'La première version : un quartier, un métier, des clients réguliers', body: [
        `Ne commencez pas par une ville entière. Commencez par vingt maisons où la même personne revient. Voici un ordre possible.`,
      ], preOrdered: [
        `**Choisissez un quartier et un seul métier :** le ménage régulier, chaque semaine ou toutes les deux semaines.`,
        `**Prenez des clients qui existent.** Une société en a. Une personne qui commence peut en trouver par recommandation.`,
        `**Écrivez les fiches à la main** avec les premières familles, puis corrigez le modèle.`,
        `**Construisez la série, la visite, les deux confirmations** et l’écran du jour.`,
        `**Ajoutez le remplacement** avant toute autre fonction. C’est la promesse du service.`,
        `**Ajoutez le changement en deux boutons,** puis la pause.`,
        `**Ajoutez les clés et les signalements.**`,
        `**Seulement ensuite,** la carte des quartiers, le paiement en ligne, un deuxième quartier.`,
      ], after: [
        `**Un seul nombre pour juger l’essai :** sur les visites prévues, combien ont été faites par la personne habituelle ou par son remplacement déjà présenté ?`,
      ] },
      { heading: 'Application services à domicile : ajouter d’autres métiers', body: [
        `Une fois le ménage régulier en place, des clients peuvent demander autre chose. Regardez d’abord si ce travail revient.`,
      ], list: [
        `**Le repassage** revient chaque semaine. Même relation, une ligne de plus dans la fiche.`,
        `**Les vitres** reviennent chaque mois ou chaque saison. Même maison, autre rythme, parfois une autre personne.`,
        `**Le jardin** revient avec les saisons, et sa fiche parle d’eau, de plantes et d’un portail.`,
        `**La plomberie** ne revient pas chaque lundi. On veut quelqu’un vite, une fois, avec un devis. C’est l’autre modèle, celui de [la mise en relation avec des artisans](${L.relation}).`,
        `**La garde d’enfants et l’aide aux personnes** sont d’autres métiers. Une application de ménage ne s’y étend pas en ajoutant une case.`,
      ], after: [
        `**La règle :** ce qui revient dans la même maison entre dans votre application. Ce qui n’arrive qu’une fois a besoin d’un autre parcours.`,
      ] },
      { heading: 'Douze situations : ce que voit le client, ce que voit l’agent de ménage', body: [
        `À remplir avec votre équipe avant de construire. Chaque ligne donne la situation, puis les deux écrans.`,
      ], preOrdered: [
        `**Absence annoncée la veille au soir.** Le client : « A est absente demain. B, déjà présentée, peut venir. » L’agent : « Votre place est gardée. »`,
        `**Personne n’ouvre.** Le client : un appel et un message, avec l’heure. L’agent : un compteur d’attente convenu à l’avance, puis « vous pouvez partir ».`,
        `**Le client annule à la porte.** Le client : la règle écrite au début. L’agent : la visite reste notée comme un déplacement fait.`,
        `**L’eau est coupée.** Le client : « on fait la liste sans eau ». L’agent : la ligne de la fiche, et le reste reporté.`,
        `**Un objet est cassé.** Le client : une déclaration du jour, avec photo. L’agent : sa version, à côté, et le nom de la personne qui décide.`,
        `**La visite prend une heure de plus.** Le client : une demande avant de continuer. L’agent : « accordé » ou « on s’arrête ici ».`,
        `**La clé est perdue.** Le client : prévenu tout de suite, il choisit la suite. L’agent : un bouton, puis un appel du bureau.`,
        `**L’adresse est fausse.** Le client : « montrez l’entrée », avec un repère à placer. L’agent : le temps d’attente est compté.`,
        `**La personne ne veut plus revenir.** Le client : « cette série ne continue pas », et une proposition. L’agent : aucune raison à donner.`,
        `**Une demande hors de la fiche.** Le client : il la propose, avec du temps en plus. L’agent : oui, non, ou une autre fois.`,
        `**L’Aïd tombe un jour plus tard.** Le client : la visite « à confirmer » se déplace, il valide. L’agent : une seule notification, avec la nouvelle date.`,
        `**Le téléphone n’a pas de réseau.** Le client : « arrivée confirmée plus tard », avec la bonne heure. L’agent : tout s’ouvre, rien à ressaisir.`,
      ], after: [
        `**Si l’une des deux colonnes reste vide, votre application n’a pensé qu’à une personne.**`,
      ] },
      { heading: 'Douze phrases pour votre cahier des charges', body: [
        `« L’application sera simple et sécurisée » ne se vérifie pas. Ces phrases, oui.`,
      ], preOrdered: [
        `**Une série garde la même personne tant que l’une des deux parties ne dit pas le contraire.**`,
        `**Chaque maison a un remplacement accepté par les deux côtés, ou apparaît dans une liste au bureau.**`,
        `**Quand la personne habituelle est absente, le client reçoit un nom, pas « en cours ».**`,
        `**Le remplacement lit la fiche, et ne lit pas les messages privés.**`,
        `**Tout changement propose « cette visite » ou « cette visite et les suivantes ». Aucune visite passée n’est modifiée.**`,
        `**L’adresse exacte s’affiche seulement après l’accord des deux côtés.**`,
        `**Chaque clé a un reçu, un seul nom et une date de retour. Son étiquette ne porte pas l’adresse.**`,
        `**Le code d’alarme s’affiche à l’heure de la visite, puis disparaît. Chaque lecture est notée.**`,
        `**La position n’est jamais prise en dehors d’un appui sur « arrivée » ou « départ ».**`,
        `**Chaque côté peut signaler, et arrêter de travailler avec l’autre.**`,
        `**En mode avion, la liste du jour et les fiches s’ouvrent, et les appuis sont gardés.**`,
        `**L’identité vérifiée affiche une date et le nom de la personne qui l’a vérifiée.**`,
      ], after: [
        `Le document complet est dans [le cahier des charges d’une application](${L.cahier}). Le jour de la livraison, reprenez les douze phrases avec [une fiche de recette remplie](${L.recette}) : une maison d’essai, une absence, un changement, une clé, un téléphone en mode avion.`,
      ] },
      { heading: 'Dix mots pour la personne technique', body: [
        `Une phrase par mot, pour suivre la réunion.`,
      ], list: [
        `**Règle de récurrence, ou recurrence rule.** La phrase « chaque lundi à 9 h » écrite pour une machine.`,
        `**Exception.** Une date retirée de la série, ou une visite qui ne suit pas la règle.`,
        `**Série et occurrence.** L’ensemble des visites, et une seule d’entre elles.`,
        `**Appariement, ou matching.** Le choix d’une personne pour une maison ; ici, il sert une fois, puis au remplacement.`,
        `**Géorepérage, ou geofence.** Un cercle sur une carte qui déclenche une action ; vous n’en avez pas besoin pour commencer.`,
        `**Numéro masqué.** Un numéro intermédiaire qui relie deux personnes sans montrer leurs vrais numéros.`,
        `**Suppression douce, ou soft delete.** Une ligne cachée mais encore présente ; à distinguer d’une vraie suppression quand une personne la demande.`,
        `**Journal, ou audit log.** La liste de qui a fait quoi et quand, que personne ne réécrit.`,
        `**Rôle.** Ce qu’une personne a le droit de voir et de faire : client, parent, agent, bureau.`,
        `**Idempotence.** Appuyer deux fois sur « arrivée » n’enregistre qu’une arrivée.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de services à domicile en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Elles n’ont pas vérifié l’expérience des services à domicile.** Voici où regarder, puis quoi demander.`,
      ], list: [
        `**Une application, toutes plateformes :** les [entreprises de développement d’application](${L.apps}).`,
        `**Une application mobile pour les agents de ménage :** les [entreprises de développement mobile](${L.mobiles}).`,
        `**Un logiciel à votre mesure, avec l’écran du bureau :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Un service vendu à plusieurs sociétés de ménage :** le [développement SaaS](${L.saas}).`,
      ], after: [
        `Puis six questions, à toutes, la nôtre comprise. **Regardez surtout si l’on vous montre quelque chose.**`,
      ], ordered: [
        `**« Montrez-moi ce qui se passe le lundi où la personne habituelle est absente. »**`,
        `**« Passez cette série au mercredi à partir de la semaine 5. Que deviennent les visites déjà faites ? »**`,
        `**« Que voit l’agent de ménage avant d’accepter une maison ? »**`,
        `**« Où est la clé 41 en ce moment, et qui peut le savoir ? »**`,
        `**« Quand la position est-elle prise, et comment le vérifier ? »**`,
        `**« Montrez-moi l’écran du jour en arabe, en mode avion, sur un vieux téléphone. »**`,
      ] },
      { heading: 'Symloop, et votre deuxième lundi', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `**Pour ce sujet, cela veut dire trois écrans qui se parlent :** celui de l’agent de ménage, celui du client et celui du bureau. Quatre points à connaître.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Vos douze phrases peuvent y entrer, avec la façon de les vérifier.`,
        `**Une démonstration toutes les deux semaines.** Demandez-y une absence, un remplacement, un changement de jour.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez une fiche de maison remplie au premier échange, même à la main. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application femme de ménage', faq: [
        { q: 'Comment créer une application femme de ménage ?', a: `Commencez par un quartier, le ménage régulier et des clients qui existent. Écrivez les fiches des maisons, construisez la série de visites, puis le remplacement déjà présenté, puis le changement en deux boutons. La carte des quartiers, le paiement en ligne et les autres métiers viennent après.` },
        { q: 'Comment avoir la même personne chaque semaine ?', a: `La série est liée à un nom, pas à une demande nouvelle chaque lundi. L’application garde cette personne tant qu’aucun des deux côtés ne dit le contraire, et elle demande aux deux, en privé, s’ils souhaitent continuer.` },
        { q: 'Que se passe-t-il quand la personne est absente ?', a: `Un remplacement choisi à l’avance, déjà rencontré, reçoit la fiche de la maison. Le client voit un nom la veille. S’il n’est pas libre, l’application propose un autre jour ou une visite sautée. Aucune application ne peut garantir une présence chaque semaine.` },
        { q: 'Comment vérifier l’identité des personnes ?', a: `Une personne de la société regarde le document et rencontre la personne. L’application affiche la date et le nom de qui a vérifié. Faites de même pour le client. Un document ne garantit pas un comportement. Pour la conservation des copies, demandez à un juriste.` },
        { q: 'Qui garde les clés ?', a: `Une seule personne à la fois, nommée dans l’application, avec une date de réception et une date de retour confirmées des deux côtés. L’étiquette porte un numéro, jamais l’adresse. Si quelqu’un peut ouvrir, le plus simple est de ne pas confier de clé.` },
        { q: 'L’application peut-elle suivre la personne par GPS ?', a: `Techniquement, oui. Nous ne le conseillons pas. Un appui à l’arrivée et un au départ répondent à la question du client. Google Play demande de limiter la position au minimum nécessaire, et le premier plan avant l’arrière-plan.` },
        { q: 'Peut-on payer dans l’application ?', a: `Oui, par carte bancaire ou par virement selon ce que vous intégrez, et les espèces peuvent être confirmées des deux côtés. Le système de facturation de Google Play ne doit pas servir pour un service de nettoyage, et Apple demande aussi un autre moyen que l’achat intégré.` },
        { q: 'Faut-il une application ou deux ?', a: `Pour commencer : une application installée pour l’agent de ménage, un site pour le client, une page web pour le bureau. Vous ajouterez l’application du client quand il l’ouvrira assez pour vouloir la garder.` },
        { q: 'L’application marche-t-elle sans réseau ?', a: `Elle le doit, pour la personne qui travaille : la liste du jour et les fiches s’ouvrent, les appuis « arrivée » et « départ » sont gardés avec leur heure, puis envoyés. Vérifiez en mode avion, pas dans le bureau.` },
        { q: 'Peut-on commencer avec une messagerie et un tableur ?', a: `Oui, et cela vous apprendra beaucoup. Un agenda partagé pour les séries, un document par maison, un tableur pour les clés. Vous saurez qu’il faut autre chose le jour où une absence demande six appels.` },
        { q: 'Que fait l’IA dans ce genre d’application ?', a: `Elle propose : une fiche à partir d’un message vocal, une traduction, un remplacement avec ses raisons. Une personne valide. Elle ne note pas l’honnêteté de quelqu’un, ne tranche pas un désaccord et n’écarte personne seule.` },
        { q: 'Peut-elle servir pour d’autres métiers ?', a: `Oui, pour ceux qui reviennent dans la même maison : repassage, vitres, jardin. Un dépannage arrive une fois et demande un autre parcours. La garde d’enfants et l’aide aux personnes sont d’autres métiers, avec d’autres règles à voir avec un juriste.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'L’application avait réussi deux fois une première visite. Elle n’avait jamais réussi la deuxième.' },
      { after: 13, text: 'Un remplacement remplace une visite, pas une personne.' },
      { after: 23, text: 'Payer ne donne pas le droit de décider qui entre.' },
    ],
    cta: { eyebrow: 'Le deuxième lundi', title: 'Qui sonne à la porte la semaine où la personne habituelle est absente ?', body: 'Écrivez-nous une seule maison : le jour, la personne, le remplacement, et ce que chacun voit ce matin-là. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.relation, kind: 'Artisans', name: 'Créer une plateforme de mise en relation' },
      { href: L.nettoyage, kind: 'Bureaux', name: 'Logiciel pour une société de nettoyage' },
      { href: L.planning, kind: 'Équipes', name: 'Le planning, les contraintes et les échanges' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.paiement, kind: 'Paiement', name: 'Intégrer le paiement en ligne' },
      { href: L.feries, kind: 'Calendrier', name: 'Les jours fériés 2027, en Excel et ICS' },
    ] },
  },
  en: {
    kind: 'Home services, cleaning companies, concierge services, founders · Cleaning that comes back every week · Algeria · 2027',
    title: 'Home cleaning app in Algeria (2027): the same person every Monday, the keys, the replacement',
    dek: 'The client is not looking for somebody fast. They are looking for the same person next week, and a replacement they already know on the day that person is away. Here is what the app has to hold for that.',
    publishedAt: 'December 2026', readTime: '38 min read', author: 'Symloop', about: ['Home cleaning app', 'Home services app', 'House cleaning at home', 'Finding a cleaner', 'Recurring visits', 'Replacement', 'Home sheet', 'Keys and codes'],
    intro: [
      `**Home cleaning app: it is not a taxi app, because the client does not want somebody quickly, they want the same person every Monday, and a replacement they know on the day that person cannot come.** So it is built around a relationship that repeats, with a home sheet, a calendar of visits, one person and their replacement, and it protects two people: the one who opens their home, and the one who goes alone into the home of somebody they do not know.`,
      `The trade is done by women and by men. On this page, we write “the cleaner” or “the person”.`,
      `This page is for anyone who wants to create such an app or such a service: a person with an idea, in Algeria or abroad, a cleaning or home-services company that takes its orders by phone and by message, a concierge service, a manager of apartment buildings. You do not need to know how to code. **And if you are simply looking for somebody for your own home, a short section is for you, just after the answer.**`,
      `**One clarification, valid for the whole page.** The home, the five cleaners, the twelve weeks, the misunderstandings, the day of requests, the worries and all their numbers are constructed examples, not measurements. The official pages quoted were read on 29 December 2026: they can change.`,
    ],
    sections: [
      { heading: 'On the second Monday, somebody else rings the bell', body: [
        `The scene is constructed for the example. The first visit went very well. The kitchen is clean, the dog behaved, everyone is happy.`,
        `On the second Monday, the bell rings. It is not the same person. The cleaning products have to be shown again, the closed door pointed out again, the friendly dog introduced again.`,
        `On the third Monday, nobody comes. A message says: “Your request is being processed.”`,
      ], after: [
        `In the software, though, every visit was marked “assigned”. Nothing had failed. **The app had succeeded twice at a first visit. It had never managed a second one.**`,
        `The whole page starts from there. Finding somebody once is one problem. Having the same person come back to the same home, week after week, is another, and that is the one covered here.`,
      ] },
      { heading: 'The short answer, in eight ideas', body: [
        `Keep these eight sentences beside you. Each one has its own section on this page.`,
      ], list: [
        `**The unit is not the request, it is the relationship.** A home, a person, a rhythm.`,
        `**The home sheet is written once.** The replacement reads it, and nobody explains the home a second time.`,
        `**The replacement is chosen before the absence.** The client has already met them, or accepted them.`,
        `**A change always has a scope.** This visit, or this one and the following ones.`,
        `**Protection goes both ways.** The cleaner is alone behind a closed door.`,
        `**The duration comes from questions,** not from a promise.`,
        `**A key has a life.** Received, used, returned. An alarm code is never in a chat.`,
        `**The app says what it checked, and what it does not know.** A document that was looked at does not guarantee behaviour.`,
      ], after: [
        `Neighbouring subjects already have their own page, and are not repeated here. Launching a marketplace of tradespeople and keeping it alive: [creating a platform that connects people](${L.relation}). Cleaning offices, with teams and a quality check: [software for a cleaning company](${L.nettoyage}). Preparing a home between two travellers: [holiday rentals](${L.saison}).`,
      ] },
      { heading: 'Looking for someone for your home: six points to agree before the first visit', body: [
        `To find a cleaner, start with your home and not with an advert. Write these six points on a sheet of paper. You can give it to a person who was recommended to you, to a company or to an app.`,
      ], preOrdered: [
        `**What is done at every visit, and what is done only once a month.** “The kitchen, both bathrooms and the floors” is easier to understand than “the cleaning”.`,
        `**How long it lasts, and what comes first if time runs short.** The order of the rooms avoids a discussion at the door.`,
        `**Products and equipment.** Who buys them, where they are, which one must not touch marble or wood.`,
        `**What is never touched.** A closed room, a desk, papers, a plant, an animal.`,
        `**The door.** Who opens, who is present, and if there is a key, who keeps it and how it comes back.`,
        `**Absence.** On each side: how long in advance you say so, how, and who comes instead.`,
      ], after: [
        `**Meet before the first visit,** for ten minutes, in the home, with the sheet. Both people ask questions, and both can say no.`,
        `For everything to do with a contract, declaration, insurance or pay, ask a lawyer. This page states no rule on these subjects.`,
      ] },
      { heading: 'Why it is not a taxi app', body: [
        `On the screen, the two look alike: a request, a map, a person who accepts. Here are six points, one by one.`,
      ], list: [
        `**Speed.** Taxi: a few minutes matter. Cleaning: the client can wait three days, but does not want a new person every week.`,
        `**The person.** Taxi: any available driver will do. Cleaning: the value comes from the person who already knows the home.`,
        `**Inside.** Taxi: the trip happens outdoors. Cleaning: a person goes alone into a kitchen, a bedroom, a bathroom.`,
        `**Duration.** Taxi: it follows the road. Cleaning: it depends on the rooms, the products, the stairs and what somebody forgot to say.`,
        `**Keys.** Taxi: there are none. Cleaning: there is sometimes one, and somebody has to know where it is.`,
        `**The end.** Taxi: the trip ends, and so does the relationship. Cleaning: the end of one visit prepares the next.`,
      ], after: [
        `Copying the screen of [a ride-hailing app](${L.uber}) therefore gives a good first visit, then the second Monday you have just seen. **The “Order again” button is not a relationship: it starts the search again.**`,
      ] },
      { heading: 'Who rings the bell? Three rules over twelve Mondays', body: [
        `Take one home, one visit every Monday, twelve weeks and five cleaners, A, B, C, D and E. A is the usual person. For each Monday, a table gives the people who are free, the nearest first:`,
      ], list: [
        `**Mondays 1 to 4:** A, B, D; then C, A, B; then nobody; then D, A.`,
        `**Mondays 5 to 8:** A, B, E; then E, A, C; then B, C; then C, A, D.`,
        `**Mondays 9 to 12:** A, B, E; then D, B; then E, A, B; then A, B.`,
        `**When is the home explained?** Without a sheet, to a person who has never come, or who has not come for more than four weeks. With a planned replacement, B comes along with A on Monday 2, is shown the home once, and the sheet does the rest.`,
        `**Choose a rule,** and look at the aprons on the hook.`,
      ], visual: 'sonnette', after: [
        `In this constructed example, “whoever is nearest and free” gives 11 visits out of 12, 5 different people in the home, and 8 explanations. “The same person, otherwise nobody” gives 9 visits, 1 person and 1 explanation. “The same, otherwise the replacement already met” gives 11 visits, 2 people and 2 explanations.`,
        `**The first and the third rule do the same number of visits. One opened the door to five people, the other to two.** A dashboard that counts only visits treats them as equal.`,
        `Monday 3 stays empty everywhere: nobody was free. No rule replaces a person who does not exist. A good app says so the evening before and offers another day, instead of showing “being processed”.`,
      ] },
      { heading: 'One relationship, four objects', body: [
        `In an app built around requests, the centre is the order. Here, the centre is the relationship, and four objects carry it. Ask to see them in the first mock-up.`,
      ], preOrdered: [
        `**The home.** A sheet, which belongs to the client and outlasts any single visit.`,
        `**The usual person.** A name, accepted by the client, and a client accepted by that person.`,
        `**The rhythm.** Every Monday or every other Monday, a time, a duration, a start date, and an end date when there is one.`,
        `**The replacement.** A second person, introduced before they are needed.`,
      ], after: [
        `**The visit comes after that.** It comes from the rhythm, it has a date, it can move or be cancelled, and it keeps what happened on that day.`,
        `One word to watch: “assigned”. An assigned visit only means that a name is in a box. Write “confirmed by the person”, “confirmed by the client”, “started”, “finished” instead. And to avoid giving the same hour to two homes, the mechanism is in [a slot booked twice](${L.creneau}).`,
      ] },
      { heading: 'The home sheet, filled in', body: [
        `Here is the sheet of a home invented for the example. It fits on one screen, and it takes two minutes to read before going in.`,
      ], list: [
        `**Access.** Blue gate, second entrance. Bell “6”. The exact address and the landmark appear once the visit is accepted.`,
        `**Floor.** Third, no lift.`,
        `**Rooms, in order.** Kitchen, two bathrooms, living room, corridor, two bedrooms. If time runs short, stop before the bedrooms.`,
        `**Every week.** Worktop, sink, bathrooms, floors, bins.`,
        `**Once a month.** Fridge, inside of the oven, cupboard doors.`,
        `**Products.** Supplied by the home, under the sink. On the marble in the corridor: water and the product in the green bottle, nothing else.`,
        `**What is never touched.** The room at the end stays closed. The papers in the living room stay where they are.`,
        `**Animals.** One dog, friendly, noisy on arrival. It stays in the courtyard during the visit.`,
        `**If the water is cut off.** There is a reserve in the bathroom. Do the dusting, the beds and the floors with a damp mop, and note the rest.`,
        `**If the electricity is cut off.** No vacuum cleaner: the broom is behind the kitchen door.`,
        `**Where to park, where to put things.** One space in front of the gate. Shoes and bag stay on the inside landing.`,
        `**Who is there.** On Monday mornings, one person is in the living room. Start with the kitchen.`,
        `**Photo before starting.** Allowed for the kitchen only. Nobody in the picture.`,
      ], after: [
        `**Look at the two lines about water and power cuts.** They are not details: on the day there is no water, they avoid a phone call, a lost visit and a disagreement.`,
        `The access line becomes a subject of its own when the street has no numbers. It is covered in [delivering without an address](${L.adresse}).`,
      ] },
      { heading: 'The empty template, ready to copy', body: [
        `Copy these thirteen lines. A home whose sheet is empty is not ready for a replacement.`,
      ], preOrdered: [
        `**Access.** Entrance, bell, landmark.`,
        `**Floor.** Stairs, lift.`,
        `**Rooms, in order.** And where to stop if time runs short.`,
        `**Every week.** Five lines at most.`,
        `**Once a month.** And the date of the last time.`,
        `**Products.** Who supplies them, where they are, the fragile surfaces.`,
        `**What is never touched.** Rooms, objects, papers.`,
        `**Animals.** Name, character, place during the visit.`,
        `**If the water is cut off.** What is done anyway.`,
        `**If the electricity is cut off.** What is done differently.`,
        `**Where to park, where to put things.** Car, shoes, bag, break.`,
        `**Who is there.** Which day, in which room.`,
        `**Photo before starting.** Yes or no, and of what exactly.`,
      ], after: [
        `Two rules for writing it. **The sheet describes the home, never the people:** no health, no habits, no judgement. And it carries a date: “checked on”, by the client and by the person who comes.`,
      ] },
      { heading: 'Home services app: how long will it take?', body: [
        `A form that shows a duration after a single question makes a promise that somebody else will have to keep. Here are six possible questions, and sixteen misunderstandings of the first day, constructed for the example. Each one is avoided by one precise question, or by none.`,
        `**Tick the questions you would ask,** and see which panes are wiped.`,
      ], visual: 'duree', after: [
        `With the single question “rooms and floor area”, 4 misunderstandings out of 16 are avoided. Adding “who supplies products” brings it to 7. With all six questions, 13.`,
        `**Three are not avoided by any question:** no water that morning, building work under way, a guest who is still asleep. Those need something else: a message the evening before, “Has anything changed for tomorrow?”, with two answers to press.`,
        `Few questions, but the right ones. Each of the six must change something: the duration, the equipment to bring or the person proposed. If a question changes nothing, remove it.`,
        `**Show a range and its reason.** “Between 2 h 30 and 3 h 30, because there are two bathrooms and three flights of stairs” can be discussed. “3 h” will be disputed.`,
      ] },
      { heading: 'The first visit is longer, and that is normal', body: [
        `Say so in advance, to both people. The first visit is for cleaning and for finishing the sheet.`,
      ], preOrdered: [
        `**Walk round together.** The app shows the sheet as it stands, room by room.`,
        `**Fill in what is missing.** A word, a photo of the product, a “do not touch”.`,
        `**Choose the order.** The client says what matters, the cleaner says what can be done in the time planned.`,
        `**Note the real time, room by room if possible.** The next duration will start from there.`,
        `**At the end, one question to each, in private:** “Would you like this to continue?”`,
      ], after: [
        `If both say yes, the series begins. If one of them says no, the other sees only “this series will not continue”, with no reason shown. **The office, meanwhile, proposes somebody else before the following Monday.**`,
      ] },
      { heading: '“Let us move it to Wednesday”: one sentence, three meanings', body: [
        `The client writes this message in week 5 of a series of twelve Monday visits. Four visits have already been done. What should the app do? In our constructed example, the usual person is not free on one Wednesday in three: weeks 3, 6, 9 and 12.`,
        `The messages are counted this way: one to each person for the change, two for each coming Wednesday without the usual person, and two for each past visit that would be rewritten. **Choose a meaning.**`,
      ], visual: 'calendrier', after: [
        `**This visit only:** 1 visit moves, 2 messages. **This visit and the following ones:** 8 visits move, 3 Wednesdays need a replacement, 8 messages. **The whole series, from the start:** 12 visits move, 4 of which were already done, and 16 messages.`,
        `**The third choice must not exist.** It erases four Mondays on which a person came. The history no longer matches what was done, or what was settled. The past does not move.`,
        `So a good app asks a single question, with two buttons: “this visit” or “this visit and the following ones”. And it shows the consequence before confirming: “Three Wednesdays without the usual person. B is free on two of them. Continue?”`,
        `**For the technical reader.** The iCalendar standard already has names for this ([RFC 5545](${L.rfc})). RRULE writes the rule of repetition. EXDATE lists the excluded dates. RECURRENCE-ID designates one instance by its original date, even when it has moved, and RANGE=THISANDFUTURE extends the change to all subsequent instances. The text deprecates the opposite value, THISANDPRIOR, and forbids applications from generating it.`,
      ] },
      { heading: 'Public holidays, Ramadan, school breaks: the series pauses and resumes', body: [
        `A series of fifty Mondays meets holidays, a month with different hours, and trips. The app has to plan for them without starting everything again.`,
      ], list: [
        `**Holidays with a fixed date** are entered at the start of the year. The app asks: “5 July 2027 is a Monday and a public holiday. Keep, move or skip?”`,
        `**The dates of Eid are estimated, then announced late.** Mark them “to be confirmed”, and prepare both possible days. Our [2027 public holiday calendar](${L.feries}) gives, for each feast, the calculated date and the other possible date, with files to import.`,
        `**During Ramadan, the time may change.** The client and the person agree on it. The app moves the time for a period, with a start date and an end date, then goes back to the earlier time without being asked.`,
        `**School holidays and trips** are a pause, not a cancellation. The series stops for two weeks and starts again, with the same person.`,
        `**The cleaner’s days off** have the same place. They enter them, the client is told, the replacement is proposed.`,
      ], after: [
        `**Nobody should have to cancel twelve visits to say “I am away in August”.** A “pause” button, two dates, and the relationship stays intact.`,
      ] },
      { heading: 'A day between homes', body: [
        `Now look at it from the side of the person who works. Here is a day constructed for the example: eight requests, in four districts that we call A, B, C and D.`,
      ], list: [
        `**The requests:** B from 8:00 to 10:00; A from 10:00 to 12:30; D from 11:00 to 12:30; A from 12:00 to 15:00; B from 13:30 to 15:30; A from 14:30 to 16:30; D from 15:30 to 17:30; C from 16:00 to 18:00.`,
        `**The trips, in minutes:** 10 inside the same district; A–B 20; B–C 30; C–D 40; A–C 50; A–D 60; B–D 60.`,
        `**The calculation:** every possible day is tried. The one kept has the most hours of work, then the least travel, then the least waiting. The trip from home and the way back are not counted.`,
        `**Move the longest trip accepted,** and watch the hours, then the minutes on the road.`,
      ], visual: 'journee', after: [
        `With 30 minutes at most: 3 visits, 6 h 30 of work, 50 minutes of travel. With 60 minutes: 4 visits, 7 h 30 of work, 150 minutes of travel, and no waiting at all.`,
        `**One extra hour of work cost one hour and forty minutes on the road.** And zero minutes of waiting is not good news: the first delay pushes back the rest of the day.`,
        `Trips are part of the day. An app that proposes everything fills a day with buses. Let the person set their limit, their districts and their last hour, and refuse a request **without this changing the next proposals.**`,
        `To share out the work of a whole team, see [team scheduling](${L.planning}).`,
      ] },
      { heading: 'The replacement is prepared on a day when nobody needs one', body: [
        `On the morning of the absence, it is too late to get to know each other. The client then accepts anybody, or nobody.`,
      ], preOrdered: [
        `**From the second visit, the app proposes a name.** “Here is the person who would come if A is away. Would you like to meet them?”`,
        `**A short meeting.** They come by with the usual person, or do one visit on their own on a quiet day.`,
        `**Both sides accept.** The client accepts the person, and the person accepts the home.`,
        `**On the day, they read the sheet.** The rooms, the order, the marble, the dog, the reserve of water.`,
        `**They do not read the private messages** between the client and the usual person. What is useful for the home is in the sheet. The rest does not concern them.`,
        `**After their visit, they add what has changed.** The usual person sees it when they come back.`,
      ], after: [
        `**The usual person keeps their place.** Say so clearly in the app: a replacement replaces a visit, not a person. Without that sentence, announcing an absence becomes risky, and absences are announced at the last moment.`,
        `If the replacement is not free either, the app says so and offers three choices: another day, a third person introduced as new, or a skipped visit. **No app can guarantee that somebody will be there every Monday.**`,
      ] },
      { heading: 'A key has a life, an alarm code has its moment', body: [
        `A key that has been handed over is not a line in a chat. It is an object, with a receipt.`,
      ], list: [
        `**Received.** A date, a single name, a photo of the label if the client wants one. Both people confirm.`,
        `**The label never carries the address.** A number, “key 41”, and the match stays in the app. A lost key with an address opens a door.`,
        `**Used.** Each time the key goes out, it goes with a visit. No visit, no key outside.`,
        `**Passed to the replacement.** The name changes in the app at the moment the key changes hands, and the client sees it.`,
        `**Returned.** A date and a double confirmation. The end of a relationship begins with this line.`,
        `**Lost.** One button. The client and the office know within the minute, and the client decides whether to change the lock.`,
      ], after: [
        `**The alarm code is shown only at the hour of the visit, to the person who comes, then disappears from the screen.** The app records who saw it and when. It is not in the sheet, not in a message, not in a notification.`,
        `Be honest about the limit: a person who has read a code can remember it. The client changes it when the relationship ends, and the app reminds them.`,
        `**The simplest solution is still somebody present to open the door.** If that is possible, do not create a key at all.`,
      ] },
      { heading: 'Two people to protect, not one', body: [
        `A first setting seems obvious: check the identity of the person who comes. Here are seven possible protections, and fourteen worries constructed for the example, seven for the person who opens their door and seven for the one who enters. Each has an answer thanks to one or two protections, or to none.`,
        `**Tick, and look at the two windows separately.**`,
      ], visual: 'proteger', after: [
        `With only the cleaner’s identity verified, the client has 2 answers out of 7. **The person who enters has 0.** Add the client’s identity: 2 and 2. With all seven protections: 6 and 6.`,
        `**The last two worries have no button.** “Something is broken: who decides?” needs a person in the office. “I am asked for something not agreed” needs a written sheet, and the right to say “not today”.`,
        `**“Stop working together” exists on both sides, with the same words and the same effect.** The app no longer proposes these two people to each other. It does not require a reason, and does not tell the other one.`,
        `**An app is not a rescue service.** An “I need help” button can alert the office and a trusted person. It does not replace a call. In danger, leave if you can, and call the emergency services. Write that sentence in the app, in Arabic and in French.`,
      ] },
      { heading: 'Verifying: what can honestly be said', body: [
        `“Verified profile” means nothing until you write down what was looked at. Here is one way of doing it, to put to your lawyer.`,
      ], list: [
        `**A person from the company looks,** not an automatic check alone: the document, the face, and a short meeting.`,
        `**The app keeps the result:** “identity verified on”, and by whom. That is what the other side needs to see.`,
        `**The copy of the document may not need to be kept.** Ask a lawyer what you may keep, for how long, and what you must tell the person.`,
        `**The client goes through the same step.** Who is asking, at which address, in what capacity: owner, tenant, child of the residents.`,
        `**References are asked for with consent.** You call somebody who agreed to be called.`,
      ], after: [
        `**A document that was looked at is not a guarantee of behaviour.** It says who the person is, not what they will do. Write that under the word “verified”, in one line. A bigger promise would turn against everyone, cleaners included.`,
        `And never write, in any field, a remark about somebody’s private life.`,
      ] },
      { heading: 'A review every Monday is useless', body: [
        `A rating out of five makes sense after a single ride. In a relationship that lasts, it becomes noise, then pressure. Ask for little, at the right time.`,
      ], preOrdered: [
        `**After the first visit.** Three questions, about the visit and not about the person: the time, the list, the sheet.`,
        `**One private question, to both sides:** “Would you like the same person again?” and “Would you like to come back to this home?” The answers go to the office, not to the other person.`,
        `**Then, silence.** A visit confirmed on both sides does not need stars.`,
        `**When something changes:** a replacement, a new day, a disagreement that was settled.`,
      ], after: [
        `**The best measure is already in your calendar:** how many homes had the same person last month, and how many saw three different ones?`,
      ] },
      { heading: 'A broken vase, a disagreement', body: [
        `It can happen in any service. What matters is the hour that follows.`,
      ], preOrdered: [
        `**Declare it the same day.** By whoever sees it first, client or cleaner. One button, one photo of the object, one sentence.`,
        `**Two versions, side by side.** Each person writes or dictates their own. Neither can change the other’s.`,
        `**The facts the app holds:** time of arrival, time of departure, the sheet on that day, the photo taken before starting if it was allowed.`,
        `**A person decides.** They have a name, they call both, and they write down what was agreed.`,
        `**What comes next.** The relationship continues, changes or stops, and each side says so.`,
      ], after: [
        `What you promise in the event of damage is a question of insurance and contract: ask a lawyer before writing a single line in the app.`,
        `**Reporting a broken object yourself must cost nothing in the ranking.** Otherwise, the rule rewards silence.`,
      ] },
      { heading: 'Arrival and departure: one press, not tracking', body: [
        `The client wants to know that the visit has started. They do not need a dot moving on a map all day.`,
      ], list: [
        `**One press on arrival, one press on departure.** Offline too: the time is kept and sent later.`,
        `**Location, if you insist: at that moment only,** once, with a sentence that says why, and the visit goes ahead if the person refuses.`,
        `**Nothing between two visits, nothing in the evening.** The app does not know, and says so.`,
      ], after: [
        `**The official pages point the same way.** Android’s page distinguishes foreground from background location, and precise from approximate location ([the page](${L.loc})). A feature that takes the location only once belongs to the foreground. Automatic detection around a home belongs to the background.`,
        `Google Play’s page asks for the minimum: apps should prefer the foreground to the background, and use the location button for a one-time request. It sets requirements for that button in apps that target Android 17 or higher ([the page](${L.playloc})).`,
        `**Our advice: start with no location at all.** The person’s press and the client’s confirmation are enough for a first version.`,
      ] },
      { heading: 'Photos inside a home', body: [
        `A “before and after” photo seems practical. It is also the inside of a family’s home on somebody’s phone. Decide before the first picture.`,
      ], list: [
        `**Only what is useful:** a broken object, a fragile surface, the bottle of the right product.`,
        `**Never a person,** not even from behind, not even a child at the edge of the picture. The app says so before opening the camera.`,
        `**With consent written in the sheet,** room by room. No answer means no.`,
        `**It stays in the app,** not in the phone’s gallery and not in a chat.`,
        `**It is deleted.** Set a period with your lawyer, and keep to it.`,
      ], after: [
        `On Android, the photo picker lets a person give the app access to the selected pictures only, and not to their whole library ([the page](${L.photo})). It is the right tool for attaching a picture that already exists.`,
      ] },
      { heading: 'The phone of the person who cleans', body: [
        `Design for that phone first. In our example, it has little storage, a tired battery and prepaid data, and the person holding it prefers Arabic to French, or voice to writing.`,
      ], preOrdered: [
        `**Today’s screen opens offline.** The time, the home, the sheet, the trip. The mechanism is in [the offline app](${L.horsligne}).`,
        `**One icon and one word for each action.** A door for “I am here”, a key, a crossed-out drop for “no water”.`,
        `**Arabic is a real version,** from right to left, and not a translation laid over the French screen ([building it](${L.arfr})).`,
        `**Voice messages,** short ones, which the client can read if a text is prepared beside them.`,
        `**A light app.** No video at the start, pictures reduced before sending, the size displayed.`,
        `**One free hand, sometimes wet.** Large buttons, and no hidden gesture.`,
        `**Large text breaks nothing.** Try it with the phone’s settings, as on [the accessibility page](${L.acces}).`,
      ], after: [
        `**Try this screen with a person from the trade before drawing the client’s.** Pay for their time, and listen.`,
      ] },
      { heading: 'Their side: accept, refuse, keep a record of their work', body: [
        `A home cleaning app has to suit both sides, or one of them leaves it. Here is what the person who works should find.`,
      ], list: [
        `**Before accepting:** the district, the duration, the floor, the animals, who will be present. The exact address comes after both have agreed.`,
        `**Refuse in one press,** with no explanation and no hidden consequence. If a refusal has an effect, write it clearly.`,
        `**Their limits:** the days, the districts, the last hour, the longest trip.`,
        `**Their days off,** entered in advance, which really block the calendar.`,
        `**“Not in the sheet”.** A calm button for an extra request: the client proposes it, the duration changes, or the answer is no.`,
        `**Their history.** The homes, the dates, the hours, what was confirmed. The person can download it, and show it if they wish.`,
      ], after: [
        `**That history belongs to them as much as to you.** Months of regular Mondays say something solid. A person who leaves should be able to take it with them, without the names or addresses of the clients.`,
      ] },
      { heading: 'A child abroad, parents in Algeria', body: [
        `Take a constructed case. A daughter living in France organises a weekly visit to the parents’ home, in Sétif. Three people use the app, and they do not have the same rights.`,
      ], preOrdered: [
        `**The parent decides who enters.** They meet the person, say yes, say no, change their mind. Paying does not give that right to somebody else.`,
        `**The daughter organises.** That means proposing the day, writing the sheet with the parents, settling what was agreed.`,
        `**The daughter sees “visit done”,** the start time and the end time. No photo of the living room, no comment about the parents.`,
        `**The cleaner has a single person to answer to at the door:** the parent. An instruction from far away goes through the sheet.`,
        `**The parent’s phone is simple.** A voice message the evening before, two buttons, or a call from the office.`,
      ], after: [
        `**This is not a care service.** Helping an elderly person wash, giving them medicine or watching over them is another trade, with other skills and other rules. The app says so on the order screen, and the person who cleans has the right to repeat it.`,
      ] },
      { heading: 'In the office: three lists every morning', body: [
        `If you take your orders by phone and by message today, here is the screen that changes the day. No map, no chart. Three lists.`,
      ], preOrdered: [
        `**This week’s visits without a person.** With the day, the home, and the reason: day off, refusal, new series.`,
        `**Homes with no replacement introduced.** These are the absences to come. Deal with two a day, calmly.`,
        `**Homes with no sheet, or with an old one.** A five-minute call is enough.`,
      ], after: [
        `Add one warning line: **“This home has seen three different people in a month.”** It should appear before the client complains.`,
        `The office can always do everything on somebody’s behalf: create a visit dictated by phone, record an absence, move a time. The app keeps the name of the person who did it. For choosing between a message, a notification and an SMS, see [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'What was agreed, what was settled, who confirmed', body: [
        `The app first records three things: the visit done, what had been agreed, and the confirmation of each side. The means of payment comes after.`,
      ], list: [
        `**Google Play.** Its page gives cleaning services as an example of physical services, for which its billing system must not be used ([the page](${L.playpay})).`,
        `**Apple.** Rule 3.1.3(e) says the same kind of thing: for a service consumed outside the app, a method other than in-app purchase must be used ([the guidelines](${L.regles})).`,
        `**So: bank card, transfer or cash.** For the card, the confirmation and the refund, see [integrating online payment](${L.paiement}).`,
        `**In cash: two confirmations.** “I handed it over” and “I received it”, on the same day, each on their own phone. If one is missing, the office calls.`,
      ], after: [
        `**A visit that is cancelled, shortened or extended** follows a rule written before the first series and read by both people. For anything to do with pay, contracts and each side’s obligations, ask a lawyer: we say nothing about it here.`,
      ] },
      { heading: 'Delete an account, report, block', body: [
        `Three features that are easy to leave until the end of a project, and that the stores ask for.`,
      ], list: [
        `**Delete an account.** Google Play requires a path in the app and a web link where deletion can be requested, as soon as the app lets people create an account ([the page](${L.playdel})). Apple also requires deletion to be offered within the app (rule 5.1.1(v)).`,
        `**Report.** As soon as people write reviews or messages, Google Play’s page on user content asks for terms accepted before publishing and a way to report inside the app ([the page](${L.playugc})).`,
        `**Block.** The same page asks for a blocking function when two users can write to each other directly.`,
      ], after: [
        `**Deleting one account must not erase the other person’s past.** The cleaner keeps their visits, without the client’s name. What has to be kept, and for how long, is decided with a lawyer. The full path is in [publishing an app](${L.publier}).`,
        `**And phone numbers?** A simple “call” button shows the number: Android’s page says so, the phone app displays the number and the person taps to start the call ([the page](${L.dial})). To avoid exchanging numbers, you need a calling service that stands in between, or the app’s own messages with the office as a fallback.`,
      ] },
      { heading: 'What AI can do here, and what it must not do', body: [
        `It prepares, a person approves. Four uses are worth a trial.`,
      ], list: [
        `**Turn a voice message into a sheet.** The client talks for two minutes, the AI proposes the thirteen lines, a person checks them with the client.`,
        `**Translate between Arabic and French** an instruction or a message, with the original always visible.`,
        `**Propose a replacement and say why.** “Free on Wednesday, same district, has already worked in a home with a dog.” The office chooses.`,
        `**Notice a home that has seen three different people,** or a sheet that nobody opens any more.`,
      ], after: [
        `**Three things it must not do.** Score a person’s honesty or character: no data in the app says that. Settle a disagreement alone. Refuse or set aside a cleaner without a human being looking and answering.`,
        `Before relying on it, measure it with your own messages, Algerian Arabic included: the method is in [measuring whether an AI works](${L.mesure}). See also [our AI systems](${L.ai}).`,
      ] },
      { heading: 'Two apps, or just one?', body: [
        `There are three places to fill: the client, the cleaner, the office. That does not mean three apps on the first day.`,
      ], preOrdered: [
        `**The cleaner: an installed app.** It opens offline, every day, in a stairwell.`,
        `**The client: a website may be enough at first.** If they open it only twice a month, a link received by message, with no password to remember, suits them.`,
        `**The office: a web page,** on a large screen, with the three lists.`,
      ], after: [
        `A single app with two faces is also possible. It adds screens to check at every change, and a client may see a button that is not meant for them. **Separate the rights in every case:** a client can never read the sheet of another home.`,
        `To build, see [mobile apps](${L.mobile}) and [software development](${L.soft}).`,
      ] },
      { heading: 'Ready-made, tools you already have, or custom', body: [
        `Three honest cases. No product is named.`,
      ], preOrdered: [
        `**Start with a shared calendar and a form.** You have about ten homes and one person who answers the phone. A calendar already knows how to move “this event” or “this and the following ones”. The sheet is a document. You will learn a lot, and you will know what to ask for.`,
        `**A ready-made solution fits.** Your service is similar to others, you accept its rules, and it passes the second Monday test: a series, a replacement already introduced, a sheet that they read, Arabic on the screen.`,
        `**Custom software is justified.** The relationship is your trade: your replacement rules, your keys, a client abroad and a parent on the spot, offline use, a connection with software you already have.`,
      ], after: [
        `**A ten-minute test for choosing:** create a series, make the usual person absent next week, and look at what each side sees. If the screen says “being processed”, you have your answer.`,
      ] },
      { heading: 'The first version: one district, one trade, regular clients', body: [
        `Do not start with a whole city. Start with twenty homes to which the same person returns. Here is a possible order.`,
      ], preOrdered: [
        `**Choose one district and a single trade:** regular cleaning, every week or every two weeks.`,
        `**Take existing clients.** A company has some. A person starting out can find some by recommendation.`,
        `**Write the sheets by hand** with the first families, then correct the template.`,
        `**Build the series, the visit, the two confirmations** and today’s screen.`,
        `**Add the replacement** before any other feature. It is the promise of the service.`,
        `**Add the two-button change,** then the pause.`,
        `**Add the keys and the reports.**`,
        `**Only then,** the map, online payment, a second district.`,
      ], after: [
        `**A single number for judging the trial:** of the visits planned, how many were done by the usual person or by the replacement already introduced?`,
      ] },
      { heading: 'Then a wider home services app: adding other trades', body: [
        `Once regular cleaning is in place, clients may ask for something else. First look at whether that work comes back.`,
      ], list: [
        `**Ironing** comes back every week. Same relationship, one more line in the sheet.`,
        `**Windows** come back every month or every season. Same home, another rhythm, sometimes another person.`,
        `**The garden** comes back with the seasons, and its sheet talks about water, plants and a gate.`,
        `**Plumbing** does not come back every Monday. You want somebody quickly, once, with a quote. That is the other model, the one for [connecting people with tradespeople](${L.relation}).`,
        `**Childcare and personal care** are other trades. A cleaning app does not extend to them by adding a tick box.`,
      ], after: [
        `**The rule:** what comes back to the same home goes into your app. What happens only once needs another path.`,
      ] },
      { heading: 'Twelve situations: what the client sees, what the cleaner sees', body: [
        `To be filled in with your team before building. Each line gives the situation, then the two screens.`,
      ], preOrdered: [
        `**Absence announced the evening before.** The client: “A is away tomorrow. B, whom you have already met, can come.” The cleaner: “Your place is kept.”`,
        `**Nobody opens the door.** The client: a call and a message, with the time. The cleaner: a waiting time agreed in advance, then “you may leave”.`,
        `**The client cancels at the door.** The client: the rule written at the start. The cleaner: the visit stays recorded as a trip that was made.`,
        `**The water is cut off.** The client: “we are doing the list without water”. The cleaner: the line in the sheet, and the rest put off.`,
        `**An object is broken.** The client: a report made that day, with a photo. The cleaner: their version, beside it, and the name of the person who decides.`,
        `**The visit takes an hour more.** The client: a request before going on. The cleaner: “agreed” or “we stop here”.`,
        `**The key is lost.** The client: told at once, and chooses what happens next. The cleaner: one button, then a call from the office.`,
        `**The address is wrong.** The client: “show the entrance”, with a pin to place. The cleaner: the waiting time is counted.`,
        `**The person does not want to come back.** The client: “this series will not continue”, and a proposal. The cleaner: no reason to give.`,
        `**A request outside the sheet.** The client: proposes it, with extra time. The cleaner: yes, no, or another time.`,
        `**Eid falls one day later.** The client: the visit “to be confirmed” moves, and they approve it. The cleaner: a single notification, with the new date.`,
        `**The phone has no network.** The client: “arrival confirmed later”, with the right time. The cleaner: everything opens, nothing to type again.`,
      ], after: [
        `**If one of the two columns stays empty, your app has thought of only one person.**`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `“The app will be simple and secure” cannot be checked. These sentences can.`,
      ], preOrdered: [
        `**A series keeps the same person until one of the two sides says otherwise.**`,
        `**Every home has a replacement accepted by both sides, or appears in a list in the office.**`,
        `**When the usual person is away, the client receives a name, not “being processed”.**`,
        `**The replacement reads the sheet, and does not read the private messages.**`,
        `**Every change offers “this visit” or “this visit and the following ones”. No past visit is modified.**`,
        `**The exact address is shown only once both sides have agreed.**`,
        `**Each key has a receipt, a single name and a return date. Its label does not carry the address.**`,
        `**The alarm code is shown at the hour of the visit, then disappears. Every viewing is recorded.**`,
        `**Location is never recorded outside a press on “arrival” or “departure”.**`,
        `**Each side can report, and stop working with the other.**`,
        `**In flight mode, today’s list and the sheets open, and the presses are kept.**`,
        `**A verified identity shows a date and the name of the person who verified it.**`,
      ], after: [
        `The full document is in [the specification of an app](${L.cahier}). On delivery day, go through the twelve sentences with [a filled acceptance sheet](${L.recette}): a test home, an absence, a change, a key, a phone in flight mode.`,
      ] },
      { heading: 'Ten terms for the technical reader', body: [
        `One sentence each, to follow the meeting.`,
      ], list: [
        `**Recurrence rule.** The sentence “every Monday at 9:00” written for a machine.`,
        `**Exception.** A date removed from the series, or a visit that does not follow the rule.`,
        `**Series and instance.** The whole set of visits, and a single one of them.`,
        `**Matching.** Choosing a person for a home; here it is used once, then for the replacement.`,
        `**Geofence.** A circle on a map that triggers an action; you do not need one to start.`,
        `**Masked number.** A number in between that connects two people without showing their real numbers.`,
        `**Soft delete.** A line that is hidden but still present; not to be confused with a real deletion when a person asks for one.`,
        `**Audit log.** The list of who did what and when, which nobody rewrites.`,
        `**Role.** What a person has the right to see and do: client, parent, cleaner, office.`,
        `**Idempotence.** Pressing “arrival” twice records only one arrival.`,
      ] },
      { heading: 'The best companies for creating a home services app in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date of reading. **They did not check experience with home services.** Here is where to look, then what to ask.`,
      ], list: [
        `**An app, on any platform:** the [app development companies](${L.apps}).`,
        `**A mobile app for the cleaners:** the [mobile development companies](${L.mobiles}).`,
        `**Software made for you, with the office screen:** [custom software development](${L.sm}).`,
        `**A service sold to several cleaning companies:** [SaaS development](${L.saas}).`,
      ], after: [
        `Then six questions for all of them, ours included. **Above all, see whether they show you something.**`,
      ], ordered: [
        `**“Show me what happens on the Monday when the usual person is away.”**`,
        `**“Move this series to Wednesday from week 5. What becomes of the visits already done?”**`,
        `**“What does the cleaner see before accepting a home?”**`,
        `**“Where is key 41 right now, and who can find out?”**`,
        `**“When is the location recorded, and how can that be checked?”**`,
        `**“Show me today’s screen in Arabic, in flight mode, on an old phone.”**`,
      ] },
      { heading: 'Symloop, and your second Monday', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe.`,
        `**For this subject, that means three screens that work together:** the cleaner’s, the client’s and the office’s. Four points to know.`,
      ], list: [
        `**A written scope before starting.** Your twelve sentences can go into it, with the way to check them.`,
        `**A demo every two weeks.** Ask to see an absence, a replacement, a change of day.`,
        `**The code and the accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** which you can read at the source.`,
      ], after: [
        `Bring a filled home sheet to the first conversation, even a handwritten one. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the home cleaning app', faq: [
        { q: 'How do I create a home cleaning app?', a: `Start with one district, regular cleaning and existing clients. Write the home sheets, build the series of visits, then the replacement already introduced, then the two-button change. The map, online payment and other trades come after.` },
        { q: 'How can a client have the same person every week?', a: `The series is tied to a name, not to a new request every Monday. The app keeps that person until one of the two sides says otherwise, and it asks both, in private, whether they wish to continue.` },
        { q: 'What happens when the person is away?', a: `A replacement chosen in advance, whom the client has already met, receives the home sheet. The client sees a name the evening before. If the replacement is not free, the app offers another day or a skipped visit. No app can guarantee that somebody will be there every week.` },
        { q: 'How are people’s identities verified?', a: `Somebody from the company looks at the document and meets the person. The app shows the date and the name of whoever verified it. Do the same for the client. A document does not guarantee behaviour. For keeping copies, ask a lawyer.` },
        { q: 'Who keeps the keys?', a: `One person at a time, named in the app, with a date of receipt and a date of return confirmed on both sides. The label carries a number, never the address. If somebody can open the door, the simplest is not to hand over a key.` },
        { q: 'Can the app follow the person by GPS?', a: `Technically, yes. We do not advise it. One press on arrival and one on departure answer the client’s question. Google Play asks for location to be limited to the minimum necessary, and for the foreground before the background.` },
        { q: 'Can people pay in the app?', a: `Yes, by card or by transfer depending on what you integrate, and cash can be confirmed on both sides. Google Play’s billing system must not be used for a cleaning service, and Apple also requires a method other than in-app purchase.` },
        { q: 'One app or two?', a: `To start: an installed app for the cleaner, a website for the client, a web page for the office. Add the client’s app when they open it enough to want to keep it.` },
        { q: 'Does the app work offline?', a: `It has to, for the person who works: today’s list and the sheets open, the “arrival” and “departure” presses are kept with their time, then sent. Check it in flight mode, not in the office.` },
        { q: 'Can we start with a messaging app and a spreadsheet?', a: `Yes, and you will learn a lot from it. A shared calendar for the series, one document per home, a spreadsheet for the keys. You will know you need something else on the day an absence takes six phone calls.` },
        { q: 'What does AI do in this kind of app?', a: `It proposes: a sheet from a voice message, a translation, a replacement with its reasons. A person approves. It does not score anybody’s honesty, does not settle a disagreement and does not set anybody aside alone.` },
        { q: 'Can it serve other trades?', a: `Yes, for those that come back to the same home: ironing, windows, garden. A repair happens once and needs another path. Childcare and personal care are other trades, with other rules to look at with a lawyer.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The app had succeeded twice at a first visit. It had never managed a second one.' },
      { after: 13, text: 'A replacement replaces a visit, not a person.' },
      { after: 23, text: 'Paying does not give the right to decide who enters.' },
    ],
    cta: { eyebrow: 'The second Monday', title: 'Who rings the bell in the week when the usual person is away?', body: 'Write to us about a single home: the day, the person, the replacement, and what each side sees that morning. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.relation, kind: 'Tradespeople', name: 'Creating a platform that connects people' },
      { href: L.nettoyage, kind: 'Offices', name: 'Software for a cleaning company' },
      { href: L.planning, kind: 'Teams', name: 'The schedule, the constraints and the swaps' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app and synchronisation' },
      { href: L.paiement, kind: 'Payment', name: 'Integrating online payment' },
      { href: L.feries, kind: 'Calendar', name: 'The 2027 public holidays, in Excel and ICS' },
    ] },
  },
  ar: {
    kind: 'خدمات منزلية، شركات تنظيف، خدمات الاستقبال، مؤسسو المشاريع · تنظيف يتكرر كل أسبوع · الجزائر · 2027',
    title: 'تطبيق خدمات منزلية للتنظيف في الجزائر (2027): الشخص نفسه كل اثنين، والمفاتيح، والبديل',
    dek: 'لا يبحث الزبون عن شخص سريع. يبحث عن الشخص نفسه في الأسبوع القادم، وعن بديل يعرفه مسبقاً يوم يغيب. وهذا ما يجب أن يحمله التطبيق من أجل ذلك.',
    publishedAt: 'ديسمبر 2026', readTime: '38 دقيقة قراءة', author: 'Symloop', about: ['تطبيق خدمات منزلية', 'تطبيق تنظيف المنازل', 'خدمات التنظيف في المنزل', 'البحث عن عامل تنظيف', 'الزيارات المتكررة', 'البديل', 'بطاقة المنزل', 'المفاتيح والرموز'],
    intro: [
      `**تطبيق خدمات منزلية للتنظيف: ليس تطبيق سيارات أجرة، لأن الزبون لا يريد أي شخص بسرعة، بل يريد الشخص نفسه كل اثنين، وبديلاً يعرفه يوم لا يستطيع ذلك الشخص المجيء.** لذلك يُبنى حول علاقة تتكرر، فيها بطاقة للمنزل، ورزنامة زيارات، وشخص وبديله. وهو يحمي شخصين: من يفتح منزله، ومن يدخل وحده منزل شخص لا يعرفه.`,
      `هذه المهنة تمارسها نساء ويمارسها رجال. وعبارة «عامل التنظيف» في هذه الصفحة تعني المرأة والرجل معاً.`,
      `كُتبت هذه الصفحة لمن يريد إنشاء تطبيق أو خدمة كهذه: صاحب فكرة في الجزائر أو خارجها، أو شركة تنظيف أو خدمات منزلية تتلقى طلباتها بالهاتف والرسائل، أو خدمة استقبال، أو مسيّر عمارات. لا تحتاج إلى معرفة البرمجة. **وإن كنت تبحث فقط عن شخص لمنزلك، فهناك جزء قصير لك، بعد الجواب مباشرة.**`,
      `**توضيح يخص الصفحة كلها.** المنزل وعمال التنظيف الخمسة والأسابيع الاثنا عشر وحالات سوء الفهم ويوم الطلبات والهواجس وكل أعدادها أمثلة مركّبة، لا قياسات. والصفحات الرسمية المذكورة قُرئت في 29 ديسمبر 2026، وقد تتغيّر.`,
    ],
    sections: [
      { heading: 'في الاثنين الثاني، شخص آخر يدق الجرس', body: [
        `المشهد مركّب من أجل المثال. مرت الزيارة الأولى على أحسن ما يرام. المطبخ نظيف، والكلب كان هادئاً، والجميع راضون.`,
        `في الاثنين الثاني، يدق الجرس. ليس الشخص نفسه. يجب أن تُريه من جديد مكان مواد التنظيف، وأن تقول له أي باب يبقى مغلقاً، وأن تطمئنه إلى أن الكلب لطيف.`,
        `في الاثنين الثالث، لا يأتي أحد. وتقول رسالة: «طلبكم قيد المعالجة.»`,
      ], after: [
        `ومع ذلك، كانت كل زيارة في البرنامج تحمل كلمة «مُسندة». لم يتعطّل شيء. **نجح التطبيق مرتين في زيارة أولى. ولم ينجح قط في زيارة ثانية.**`,
        `من هنا تبدأ الصفحة كلها. العثور على شخص مرة واحدة مسألة. وأن يعود الشخص نفسه إلى المنزل نفسه، أسبوعاً بعد أسبوع، مسألة أخرى، وهي موضوعنا هنا.`,
      ] },
      { heading: 'الجواب القصير، في ثماني أفكار', body: [
        `احتفظ بهذه الجمل الثماني قربك. لكل واحدة منها جزء خاص في الصفحة.`,
      ], list: [
        `**الوحدة ليست الطلب، بل العلاقة.** منزل، وشخص، وإيقاع.`,
        `**بطاقة المنزل تُكتب مرة واحدة.** يقرؤها البديل، ولا يشرح أحد المنزل مرة ثانية.`,
        `**البديل يُختار قبل الغياب.** سبق أن التقاه الزبون، أو قبِله.`,
        `**لكل تغيير مدى.** هذه الزيارة وحدها، أو هذه وما بعدها.`,
        `**الحماية في الاتجاهين.** عامل التنظيف وحده خلف باب مغلق.`,
        `**المدة تأتي من أسئلة،** لا من وعد.`,
        `**للمفتاح حياة.** يُستلم، ويُستعمل، ويُعاد. ولا يوضع رمز الإنذار في محادثة أبداً.`,
        `**يقول التطبيق ما تحقق منه، وما لا يعرفه.** الاطلاع على وثيقة لا يضمن سلوك صاحبها.`,
      ], after: [
        `لمواضيع قريبة صفحاتها، ولا نكررها هنا. إطلاق منصة للحرفيين والمحافظة على نشاطها: [إنشاء منصة وساطة](${L.relation}). تنظيف المكاتب بفرق ومراقبة للجودة: [برنامج شركة تنظيف](${L.nettoyage}). تحضير مسكن بين مسافرَين: [الكراء الموسمي](${L.saison}).`,
      ] },
      { heading: 'تبحث عن شخص لمنزلك: ست نقاط تتفقان عليها قبل الزيارة الأولى', body: [
        `للبحث عن عامل تنظيف، ابدأ بمنزلك لا بإعلان. اكتب هذه النقاط الست على ورقة. يمكنك أن تعطيها لشخص أوصاك به أحد، أو لشركة، أو لتطبيق.`,
      ], preOrdered: [
        `**ما يُنجز في كل زيارة، وما يُنجز مرة في الشهر فقط.** «المطبخ والحمّامان والأرضيات» أوضح من «التنظيف».`,
        `**المدة، وما يأتي أولاً إذا ضاق الوقت.** ترتيب الغرف يُغني عن نقاش عند الباب.`,
        `**مواد التنظيف والأدوات.** من يشتريها، وأين توضع، وأيها لا يصلح للرخام أو الخشب.`,
        `**ما لا يُلمس.** غرفة مغلقة، أو مكتب، أو أوراق، أو نبتة، أو حيوان.`,
        `**الباب.** من يفتح، ومن يكون حاضراً، وإن كان هناك مفتاح، فمن يحتفظ به وكيف يعود.`,
        `**الغياب.** من الجهتين: قبل كم من الوقت يُعلَن، وبأي وسيلة، ومن يأتي مكان الغائب.`,
      ], after: [
        `**التقيا قبل الزيارة الأولى،** عشر دقائق، في المنزل، والورقة أمامكما. يطرح الطرفان أسئلتهما، ويمكن لكل منهما أن يرفض.`,
        `وكل ما يخص العقد أو التصريح أو التأمين أو الأجر، اسأل عنه محامياً. لا تذكر هذه الصفحة أي قاعدة في هذه المواضيع.`,
      ] },
      { heading: 'لماذا ليس تطبيق سيارات أجرة؟', body: [
        `على الشاشة يتشابهان: طلب، وخريطة، وشخص يقبل. لننظر إلى ست نقاط، واحدة بعد أخرى.`,
      ], list: [
        `**السرعة.** سيارة الأجرة: لبضع دقائق أهمية. التنظيف: يستطيع الزبون أن ينتظر ثلاثة أيام، لكنه لا يريد شخصاً جديداً كل أسبوع.`,
        `**الشخص.** سيارة الأجرة: أي سائق متفرغ مناسب. التنظيف: القيمة في الشخص الذي يعرف المنزل.`,
        `**الداخل.** سيارة الأجرة: الرحلة في الخارج. التنظيف: شخص يدخل وحده مطبخاً وغرفة نوم وحمّاماً.`,
        `**المدة.** سيارة الأجرة: تتبع الطريق. التنظيف: تتوقف على الغرف والمواد والسلالم وما نسي أحدهم أن يقوله.`,
        `**المفاتيح.** سيارة الأجرة: لا مفاتيح. التنظيف: يوجد مفتاح أحياناً، ويجب أن يعرف أحد مكانه.`,
        `**النهاية.** سيارة الأجرة: تنتهي الرحلة وتنتهي معها العلاقة. التنظيف: نهاية زيارة تُحضّر الزيارة التالية.`,
      ], after: [
        `لذلك فإن نسخ شاشة [تطبيق نقل عند الطلب](${L.uber}) يعطي زيارة أولى جيدة، ثم الاثنين الثاني الذي رأيته. **وزر «اطلب من جديد» ليس علاقة: إنه يعيد البحث من أوله.**`,
      ] },
      { heading: 'من يدق الجرس؟ ثلاث قواعد على مدى 12 يوم اثنين', body: [
        `لنأخذ منزلاً واحداً، وزيارة كل اثنين، واثني عشر أسبوعاً، وخمسة عمال تنظيف: A وB وC وD وE. وA هو الشخص المعتاد. ولكل يوم اثنين، يبيّن جدول من هم متفرغون، والأقرب أولاً:`,
      ], list: [
        `**من الاثنين الأول إلى الرابع:** A ثم B ثم D؛ وبعده C ثم A ثم B؛ وبعده لا أحد؛ وبعده D ثم A.`,
        `**من الخامس إلى الثامن:** A ثم B ثم E؛ وبعده E ثم A ثم C؛ وبعده B ثم C؛ وبعده C ثم A ثم D.`,
        `**من التاسع إلى الثاني عشر:** A ثم B ثم E؛ وبعده D ثم B؛ وبعده E ثم A ثم B؛ وبعده A ثم B.`,
        `**متى يُشرح المنزل؟** دون بطاقة، يُشرح لمن لم يأت من قبل، أو لمن لم يأت منذ أكثر من أربعة أسابيع. ومع بديل محضَّر، يرافق B زميله A في الاثنين الثاني، فيُعرض عليه المنزل مرة واحدة، وتتولى البطاقة الباقي.`,
        `**اختر قاعدة،** وانظر إلى المآزر المعلّقة على الخطّاف.`,
      ], visual: 'sonnette', after: [
        `في هذا المثال المركّب، تعطي قاعدة «الأقرب، إن كان متفرغاً» 11 زيارة من أصل 12، وخمسة أشخاص مختلفين في المنزل، وثمانية شروح. وتعطي «عامل التنظيف نفسه، وإلا فلا أحد» تسع زيارات، وشخصاً واحداً، وشرحاً واحداً. وتعطي «عامل التنظيف نفسه، وإلا فالبديل المعروف» 11 زيارة، وشخصين، وشرحين.`,
        `**القاعدة الأولى والقاعدة الثالثة تنجزان العدد نفسه من الزيارات. الأولى فتحت الباب لخمسة أشخاص، والثالثة لشخصين.** ولوحة متابعة لا تعدّ إلا الزيارات تراهما متساويتين.`,
        `يبقى الاثنين الثالث فارغاً في كل الحالات: لم يكن أحد متفرغاً. لا توجد قاعدة تعوّض شخصاً غير موجود. والتطبيق الجيد يكتب ذلك في الليلة السابقة ويقترح يوماً آخر، بدل أن يعرض «قيد المعالجة».`,
      ] },
      { heading: 'علاقة واحدة، وأربعة عناصر', body: [
        `في تطبيق قائم على الطلبات، المركز هو الطلب. وهنا، المركز هو العلاقة، وتحملها أربعة عناصر. اطلب أن تراها في أول نموذج للشاشات.`,
      ], preOrdered: [
        `**المنزل.** بطاقة تخص الزبون، وتعيش أطول من أي زيارة.`,
        `**الشخص المعتاد.** اسم قبِله الزبون، وزبون قبِله هذا الشخص.`,
        `**الإيقاع.** كل اثنين أو مرة كل أسبوعين، وساعة، ومدة، وتاريخ بداية، وتاريخ نهاية إن وُجد.`,
        `**البديل.** شخص ثانٍ، يُقدَّم قبل أن نحتاج إليه.`,
      ], after: [
        `**ثم تأتي الزيارة.** تنشأ من الإيقاع، ولها تاريخ، ويمكن أن تُنقل أو تُلغى، وتحتفظ بما جرى في ذلك اليوم.`,
        `وكلمة يجب الانتباه إليها: «مُسندة». زيارة مُسندة تعني فقط أن اسماً كُتب في خانة. اكتب بدلها: «أكّدها الشخص»، و«أكّدها الزبون»، و«بدأت»، و«انتهت». ولكي لا تُعطى الساعة نفسها لمنزلين، ستجد الآلية في [موعد حُجز مرتين](${L.creneau}).`,
      ] },
      { heading: 'بطاقة المنزل، مملوءة', body: [
        `هذه بطاقة منزل مُتخيَّل من أجل المثال. تسعها شاشة واحدة، وتُقرأ في دقيقتين قبل الدخول.`,
      ], list: [
        `**الدخول.** بوابة زرقاء، المدخل الثاني، الجرس السادس. ويظهر العنوان الدقيق والمَعلَم القريب بعد قبول الزيارة.`,
        `**الطابق.** الثالث، دون مصعد.`,
        `**الغرف، بالترتيب.** المطبخ، ثم حمّامان، ثم غرفة الجلوس، ثم الرواق، ثم غرفتا نوم. وإذا ضاق الوقت، نتوقف قبل غرفتي النوم.`,
        `**كل أسبوع.** سطح العمل، والمغسلة، والحمّامان، والأرضيات، والقمامة.`,
        `**مرة في الشهر.** الثلاجة، وداخل الفرن، وأبواب الخزائن.`,
        `**مواد التنظيف.** يوفّرها المنزل، وهي تحت المغسلة. ولرخام الرواق: الماء والمادة التي في القارورة الخضراء، ولا شيء غيرهما.`,
        `**ما لا يُلمس.** الغرفة الأخيرة تبقى مغلقة. وأوراق غرفة الجلوس تبقى في مكانها.`,
        `**الحيوانات.** كلب لطيف، ينبح عند الوصول. يبقى في الفناء أثناء الزيارة.`,
        `**إذا انقطع الماء.** يوجد احتياطي في الحمّام. نمسح الغبار، ونرتب الأسرّة، ونمسح الأرضيات بممسحة رطبة، ونسجل ما بقي.`,
        `**إذا انقطعت الكهرباء.** لا مكنسة كهربائية: المكنسة اليدوية خلف باب المطبخ.`,
        `**ركن السيارة ووضع الأغراض.** مكان أمام البوابة. ويبقى الحذاء والحقيبة عند المدخل الداخلي.`,
        `**من يكون هناك.** صباح الاثنين، يوجد شخص في غرفة الجلوس. نبدأ بالمطبخ.`,
        `**صورة قبل البدء.** مسموح بها في المطبخ فقط، ولا يظهر فيها أحد.`,
      ], after: [
        `**انظر إلى سطري الانقطاع.** ليسا تفصيلين: يوم ينقطع الماء، يوفّران مكالمة وزيارة ضائعة وخلافاً.`,
        `ويصبح سطر الدخول موضوعاً قائماً بذاته حين لا تحمل بيوت الشارع أرقاماً. ستجده في [التوصيل دون عنوان](${L.adresse}).`,
      ] },
      { heading: 'النموذج الفارغ، جاهز للنسخ', body: [
        `انسخ هذه السطور الثلاثة عشر. منزل بطاقته فارغة ليس جاهزاً لاستقبال بديل.`,
      ], preOrdered: [
        `**الدخول.** المدخل، والجرس، والمَعلَم القريب.`,
        `**الطابق.** السلالم، والمصعد.`,
        `**الغرف، بالترتيب.** وأين نتوقف إذا ضاق الوقت.`,
        `**كل أسبوع.** خمسة أسطر على الأكثر.`,
        `**مرة في الشهر.** وتاريخ آخر مرة.`,
        `**مواد التنظيف.** من يوفّرها، وأين توضع، والأسطح الحساسة.`,
        `**ما لا يُلمس.** غرف، وأغراض، وأوراق.`,
        `**الحيوانات.** الاسم، والطبع، والمكان أثناء الزيارة.`,
        `**إذا انقطع الماء.** ما الذي يُنجز رغم ذلك.`,
        `**إذا انقطعت الكهرباء.** ما الذي يُنجز بطريقة أخرى.`,
        `**ركن السيارة ووضع الأغراض.** السيارة، والحذاء، والحقيبة، والاستراحة.`,
        `**من يكون هناك.** في أي يوم، وفي أي غرفة.`,
        `**صورة قبل البدء.** نعم أو لا، ولأي شيء بالضبط.`,
      ], after: [
        `وقاعدتان للكتابة. **البطاقة تصف المنزل، ولا تصف الأشخاص أبداً:** لا صحة، ولا عادات، ولا أحكام. وعليها تاريخ: «رُوجعت في»، يؤكده الزبون والشخص الذي يأتي.`,
      ] },
      { heading: 'تطبيق تنظيف المنازل: كم من الوقت يلزم؟', body: [
        `استمارة تعرض مدة بعد سؤال واحد تعطي وعداً على شخص آخر أن يفي به. هذه ستة أسئلة ممكنة، و16 سوء فهم في اليوم الأول، مركّبة من أجل المثال. كل حالة يتفاداها سؤال محدد، أو لا يتفاداها أي سؤال.`,
        `**ضع علامة على الأسئلة التي ستطرحها،** وانظر أي الألواح يُمسح.`,
      ], visual: 'duree', after: [
        `بسؤال «الغرف والمساحة» وحده، نتفادى أربع حالات من أصل 16. وبإضافة «من يوفّر مواد التنظيف»، يصبح العدد سبع حالات. وبالأسئلة الستة، 13 حالة.`,
        `**ثلاث حالات لا يكشفها أي سؤال:** انقطاع الماء في ذلك الصباح، وأشغال جارية، وضيف ما زال نائماً. وهذه تحتاج إلى شيء آخر: رسالة في الليلة السابقة، «هل تغيّر شيء بخصوص الغد؟»، وجوابان بضغطة واحدة.`,
        `أسئلة قليلة، لكنها الأسئلة المناسبة. كل سؤال من الستة يجب أن يغيّر شيئاً: المدة، أو الأدوات التي تُحمل، أو الشخص المقترح. وإذا كان سؤال لا يغيّر شيئاً، فاحذفه.`,
        `**اعرض مجالاً وسببه.** «بين ساعتين ونصف وثلاث ساعات ونصف، لوجود حمّامين وثلاثة طوابق» كلام يمكن مناقشته. أما «ثلاث ساعات» وحدها فتفتح باب الخلاف.`,
      ] },
      { heading: 'الزيارة الأولى أطول، وهذا طبيعي', body: [
        `قل ذلك مسبقاً للطرفين. الزيارة الأولى للتنظيف ولإكمال البطاقة.`,
      ], preOrdered: [
        `**نتجول معاً في المنزل.** يعرض التطبيق البطاقة كما هي، غرفة بعد غرفة.`,
        `**نكمل ما ينقص.** كلمة، أو صورة لمادة التنظيف، أو «لا يُلمس».`,
        `**نختار الترتيب.** يقول الزبون ما يهمه، ويقول عامل التنظيف ما يمكن إنجازه في الوقت المحدد.`,
        `**نسجل الوقت الفعلي، غرفة بغرفة إن أمكن.** منه تنطلق المدة القادمة.`,
        `**في النهاية، سؤال لكل طرف على حدة:** «هل ترغب في أن يستمر هذا؟»`,
      ], after: [
        `إذا أجاب الاثنان بنعم، بدأت السلسلة. وإذا أجاب أحدهما بلا، رأى الآخر فقط «هذه السلسلة لن تستمر»، دون عرض أي سبب. **أما المكتب، فيقترح شخصاً آخر قبل الاثنين الموالي.**`,
      ] },
      { heading: '«ننقلها إلى الأربعاء»: جملة واحدة، وثلاثة معانٍ', body: [
        `يكتب الزبون هذه الرسالة في الأسبوع الخامس من سلسلة فيها 12 زيارة، كل اثنين. أُنجزت أربع زيارات. ماذا على التطبيق أن يفعل؟ في مثالنا المركّب، لا يكون الشخص المعتاد متفرغاً في أربعاء واحد من كل ثلاثة: في الأسابيع الثالث والسادس والتاسع والثاني عشر.`,
        `وتُحسب الرسائل هكذا: رسالة لكل طرف بشأن التغيير، ورسالتان لكل أربعاء قادم دون الشخص المعتاد، ورسالتان لكل زيارة ماضية تُعاد كتابتها. **اختر معنى.**`,
      ], visual: 'calendrier', after: [
        `**هذه الزيارة فقط:** تُنقل زيارة واحدة، وتُرسل رسالتان. **هذه الزيارة وما بعدها:** تُنقل ثماني زيارات، وتحتاج ثلاثة أيام أربعاء إلى بديل، وتُرسل ثماني رسائل. **السلسلة كلها منذ البداية:** تُنقل 12 زيارة، منها أربع أُنجزت من قبل، وتُرسل 16 رسالة.`,
        `**الخيار الثالث يجب ألا يوجد.** إنه يمحو أربعة أيام اثنين جاء فيها شخص فعلاً. فلا يعود السجل مطابقاً لما أُنجز، ولا لما سُوّي. الماضي لا يُنقل.`,
        `لذلك يطرح التطبيق الجيد سؤالاً واحداً بزرين: «هذه الزيارة» أو «هذه الزيارة وما بعدها». ويعرض النتيجة قبل التأكيد: «ثلاثة أيام أربعاء دون الشخص المعتاد. B متفرغ في اثنين منها. هل نواصل؟»`,
        `**للقارئ التقني.** لمعيار iCalendar أسماء جاهزة لهذا ([RFC 5545](${L.rfc})). RRULE تكتب قاعدة التكرار. وEXDATE تسرد التواريخ المستثناة. وRECURRENCE-ID تعيّن موعداً واحداً بتاريخه الأصلي، حتى بعد نقله، وRANGE=THISANDFUTURE تمدّ التغيير إلى كل المواعيد اللاحقة. أما القيمة المعاكسة THISANDPRIOR، فيعدّها النص متجاوَزة ويمنع التطبيقات من إنتاجها.`,
      ] },
      { heading: 'الأعياد ورمضان والعطل: السلسلة تتوقف ثم تعود', body: [
        `سلسلة من خمسين يوم اثنين تصادف أعياداً، وشهراً بساعات مختلفة، وأسفاراً. على التطبيق أن يحسب حسابها دون البدء من جديد.`,
      ], list: [
        `**الأعياد ذات التاريخ الثابت** تُسجَّل من بداية السنة. ويسأل التطبيق: «يوم الاثنين 5 جويلية 2027 عطلة رسمية. نبقيها أم ننقلها أم نتجاوزها؟»`,
        `**تواريخ عيد الفطر وعيد الأضحى تقديرية، ثم تُعلَن في وقت متأخر.** ضع عليها «في انتظار التأكيد»، وحضّر اليومين الممكنين. وتعطي [رزنامة العطل الرسمية 2027](${L.feries}) لكل عيد التاريخ المحسوب والتاريخ الآخر الممكن، مع ملفات للاستيراد.`,
        `**في رمضان، قد تتغيّر الساعة.** يتفق الزبون والشخص عليها. وينقل التطبيق الساعة لفترة لها تاريخ بداية وتاريخ نهاية، ثم يعود تلقائياً إلى الساعة السابقة.`,
        `**العطل المدرسية والأسفار** توقّف مؤقت، لا إلغاء. تتوقف السلسلة أسبوعين ثم تعود، مع الشخص نفسه.`,
        `**عطلة عامل التنظيف** لها المكانة نفسها. يسجلها، فيُخبَر الزبون، ويُقترح البديل.`,
      ], after: [
        `**لا ينبغي أن يُلغي أحد 12 زيارة ليقول «سأسافر في أوت».** زر «توقّف مؤقت»، وتاريخان، وتبقى العلاقة كاملة.`,
      ] },
      { heading: 'يوم بين المنازل', body: [
        `انظر الآن من جهة الشخص الذي يعمل. هذا يوم مركّب من أجل المثال: ثمانية طلبات، في أربعة أحياء نسميها A وB وC وD.`,
      ], list: [
        `**الطلبات:** B من 8:00 إلى 10:00؛ وA من 10:00 إلى 12:30؛ وD من 11:00 إلى 12:30؛ وA من 12:00 إلى 15:00؛ وB من 13:30 إلى 15:30؛ وA من 14:30 إلى 16:30؛ وD من 15:30 إلى 17:30؛ وC من 16:00 إلى 18:00.`,
        `**التنقّلات، بالدقائق:** 10 داخل الحي الواحد؛ و20 بين A وB؛ و30 بين B وC؛ و40 بين C وD؛ و50 بين A وC؛ و60 بين A وD؛ و60 بين B وD.`,
        `**الحساب:** تُجرَّب كل الأيام الممكنة. ونحتفظ باليوم الذي فيه أكبر عدد من ساعات العمل، ثم أقل تنقّل، ثم أقل انتظار. ولا يُحسب الطريق من البيت ولا طريق العودة.`,
        `**حرّك أطول تنقّل مقبول،** وانظر إلى الساعات، ثم إلى الدقائق في الطريق.`,
      ], visual: 'journee', after: [
        `بحدّ 30 دقيقة: ثلاث زيارات، وست ساعات ونصف من العمل، و50 دقيقة من التنقّل. وبحدّ 60 دقيقة: أربع زيارات، وسبع ساعات ونصف من العمل، و150 دقيقة من التنقّل، دون أي دقيقة انتظار.`,
        `**ساعة عمل إضافية كلّفت ساعة وأربعين دقيقة في الطريق.** وغياب الانتظار ليس خبراً جيداً: أول تأخر يؤخر بقية اليوم كلها.`,
        `التنقّلات جزء من اليوم. وتطبيق يقترح كل شيء يملأ اليوم بالحافلات. دع الشخص يضبط حدّه وأحياءه وآخر ساعة له، ويرفض طلباً **دون أن يغيّر ذلك الاقتراحات التالية.**`,
        `ولتوزيع العمل على فريق كامل، انظر [جدول عمل الفرق](${L.planning}).`,
      ] },
      { heading: 'البديل يُحضَّر في يوم لا نحتاج فيه إليه', body: [
        `في صباح الغياب، فات وقت التعارف. فيقبل الزبون أي شخص، أو لا يقبل أحداً.`,
      ], preOrdered: [
        `**منذ الزيارة الثانية، يقترح التطبيق اسماً.** «هذا من سيأتي إذا غاب A. هل ترغب في لقائه؟»`,
        `**لقاء قصير.** يمر مع الشخص المعتاد، أو ينجز زيارة وحده في يوم هادئ.`,
        `**يوافق الطرفان.** يقبل الزبون الشخص، ويقبل الشخص المنزل.`,
        `**وحين يأتي اليوم، يقرأ البطاقة.** الغرف، والترتيب، والرخام، والكلب، واحتياطي الماء.`,
        `**لا يقرأ الرسائل الخاصة** بين الزبون والشخص المعتاد. ما ينفع المنزل موجود في البطاقة. والباقي لا يعنيه.`,
        `**بعد زيارته، يضيف ما تغيّر.** ويراه الشخص المعتاد حين يعود.`,
      ], after: [
        `**يحتفظ الشخص المعتاد بمكانه.** قل ذلك بوضوح في التطبيق: البديل يعوّض زيارة، لا شخصاً. ودون هذه الجملة يصبح الإعلان عن غياب مخاطرة، فيُعلَن في آخر لحظة.`,
        `وإذا لم يكن البديل متفرغاً أيضاً، قال التطبيق ذلك وعرض ثلاثة خيارات: يوماً آخر، أو شخصاً ثالثاً يُقدَّم على أنه جديد، أو تجاوز الزيارة. **لا يستطيع أي تطبيق أن يضمن حضور شخص كل اثنين.**`,
      ] },
      { heading: 'للمفتاح حياة، ولرمز الإنذار ساعة', body: [
        `المفتاح المسلَّم ليس سطراً في محادثة. إنه غرض له وصل استلام.`,
      ], list: [
        `**استُلم.** تاريخ، واسم واحد، وصورة للبطاقة المعلّقة به إن أراد الزبون. ويؤكد الطرفان.`,
        `**البطاقة المعلّقة لا تحمل العنوان أبداً.** عليها رقم، «المفتاح 41»، ويبقى الربط بالمنزل داخل التطبيق. فمفتاح ضائع معه عنوان يفتح باباً.`,
        `**استُعمل.** كل خروج للمفتاح مرتبط بزيارة. لا زيارة، إذن لا يخرج المفتاح.`,
        `**انتقل إلى البديل.** يتغيّر الاسم في التطبيق لحظة انتقال المفتاح من يد إلى يد، ويرى الزبون ذلك.`,
        `**أُعيد.** تاريخ وتأكيد من الطرفين. ونهاية العلاقة تبدأ بهذا السطر.`,
        `**ضاع.** زر واحد. يعلم الزبون والمكتب في الدقيقة نفسها، ويقرر الزبون هل يغيّر القفل.`,
      ], after: [
        `**أما رمز الإنذار، فيظهر في ساعة الزيارة فقط، لمن يأتي، ثم يختفي من الشاشة.** ويسجل التطبيق من رآه ومتى. ولا يوجد في البطاقة، ولا في رسالة، ولا في إشعار.`,
        `كن صريحاً في الحدود: من قرأ رمزاً قد يتذكره. يغيّره الزبون حين تنتهي العلاقة، ويذكّره التطبيق بذلك.`,
        `**ويبقى الحل الأبسط أن يكون أحد حاضراً ليفتح الباب.** إن كان ذلك ممكناً، فلا تُسلّم أي مفتاح.`,
      ] },
      { heading: 'شخصان تجب حمايتهما، لا واحد', body: [
        `يبدو الإعداد الأول بديهياً: التحقق من هوية من يأتي. هذه سبع حمايات ممكنة، و14 هاجساً مركّباً من أجل المثال: سبعة لدى من يفتح بابه، وسبعة لدى من يدخل. لكل هاجس جواب بفضل حماية أو حمايتين، أو لا جواب له.`,
        `**ضع العلامات، وانظر إلى النافذتين كل واحدة على حدة.**`,
      ], visual: 'proteger', after: [
        `بالتحقق من هوية عامل التنظيف وحدها، يجد الزبون جوابين من أصل سبعة. **ومن يدخل لا يجد أي جواب.** أضف التحقق من هوية الزبون: جوابان لكل طرف. وبالحمايات السبع: ستة أجوبة لكل طرف.`,
        `**الهاجسان الأخيران لا زر لهما.** «انكسر غرض، فمن يقرر؟» يحتاج إلى شخص في المكتب. و«طُلب مني غير المتفق عليه» يحتاج إلى بطاقة مكتوبة، وإلى الحق في قول «ليس اليوم».`,
        `**«إيقاف العمل معاً» موجود لدى الطرفين، بالكلمات نفسها وبالأثر نفسه.** لا يعود التطبيق يقترح أحدهما على الآخر. ولا يفرض ذكر سبب، ولا يخبر الطرف الآخر.`,
        `**التطبيق ليس خدمة إنقاذ.** زر «أحتاج إلى مساعدة» يمكن أن ينبّه المكتب وشخصاً موثوقاً. لكنه لا يعوّض مكالمة. عند الخطر، اخرج إن استطعت، واتصل بالنجدة. اكتب هذه الجملة في التطبيق، بالعربية والفرنسية.`,
      ] },
      { heading: 'التحقق: ما يمكن قوله بصدق', body: [
        `عبارة «ملف متحقَّق منه» لا تعني شيئاً ما لم نكتب ما الذي نُظر فيه. هذه طريقة ممكنة، تعرضها على محاميك.`,
      ], list: [
        `**ينظر شخص من الشركة،** لا نظام آلي وحده: في الوثيقة، والوجه، مع لقاء قصير.`,
        `**يحتفظ التطبيق بالنتيجة:** «جرى التحقق من الهوية في»، ومن قام به. هذا ما يحتاج الطرف الآخر إلى رؤيته.`,
        `**قد لا تكون هناك حاجة إلى الاحتفاظ بنسخة الوثيقة.** اسأل محامياً عمّا يمكنك الاحتفاظ به، وكم من الوقت، وما يجب أن تقوله للشخص.`,
        `**يمر الزبون بالخطوة نفسها.** من يطلب، وفي أي عنوان، وبأي صفة: مالك، أو مستأجر، أو ابن السكان أو ابنتهم.`,
        `**تُطلب المراجع المهنية بموافقة أصحابها.** نتصل بشخص قبِل أن يُتصل به.`,
      ], after: [
        `**الاطلاع على وثيقة ليس ضماناً للسلوك.** إنها تقول من هو الشخص، لا ما سيفعله. اكتب ذلك تحت عبارة «جرى التحقق»، في سطر واحد. فوعد أكبر من هذا يضر الجميع، وعمالَ التنظيف أيضاً.`,
        `ولا تكتب أبداً، في أي خانة، ملاحظة عن الحياة الخاصة لشخص.`,
      ] },
      { heading: 'تقييم كل اثنين لا يفيد', body: [
        `علامة من خمس نجوم لها معنى بعد رحلة واحدة. وفي علاقة تدوم، تصبح بلا معنى، ثم تصبح ضغطاً. اسأل قليلاً، وفي الوقت المناسب.`,
      ], preOrdered: [
        `**بعد الزيارة الأولى.** ثلاثة أسئلة عن الزيارة لا عن الشخص: الساعة، والقائمة، والبطاقة.`,
        `**سؤال خاص لكل طرف:** «هل ترغب في الشخص نفسه من جديد؟» و«هل ترغب في العودة إلى هذا المنزل؟» تذهب الأجوبة إلى المكتب، لا إلى الطرف الآخر.`,
        `**بعد ذلك، لا أسئلة.** زيارة أكّدها الطرفان لا تحتاج إلى نجوم.`,
        `**حين يتغيّر شيء:** بديل، أو يوم جديد، أو خلاف سُوّي.`,
      ], after: [
        `**أفضل مقياس موجود في رزنامتك:** كم منزلاً جاءه الشخص نفسه في الشهر الماضي، وكم منزلاً رأى ثلاثة أشخاص مختلفين؟`,
      ] },
      { heading: 'مزهرية مكسورة، وخلاف', body: [
        `قد يحدث هذا في أي خدمة. والمهم هو الساعة التي تلي.`,
      ], preOrdered: [
        `**التصريح في اليوم نفسه.** من أول من يرى ذلك، زبوناً كان أو عامل تنظيف. زر، وصورة للغرض، وجملة.`,
        `**روايتان، جنباً إلى جنب.** يكتب كل طرف روايته أو يمليها. ولا يستطيع أحدهما تعديل رواية الآخر.`,
        `**الوقائع الموجودة في التطبيق:** ساعة الوصول، وساعة المغادرة، وبطاقة ذلك اليوم، والصورة المأخوذة قبل البدء إن كان مسموحاً بها.`,
        `**شخص يقرر.** له اسم، ويتصل بالطرفين، ويكتب ما اتُّفق عليه.`,
        `**ما يلي ذلك.** تستمر العلاقة أو تتغيّر أو تتوقف، ويقول كل طرف رأيه.`,
      ], after: [
        `ما تعد به عند حدوث ضرر مسألة تأمين وعقد: اسأل محامياً قبل أن تكتب سطراً واحداً عن ذلك في التطبيق.`,
        `**ومن يصرّح بنفسه بغرض مكسور، يجب ألا يخسر شيئاً في الترتيب.** وإلا كافأت القاعدةُ الصمتَ.`,
      ] },
      { heading: 'الوصول والمغادرة: ضغطة واحدة، لا تتبّع', body: [
        `يريد الزبون أن يعرف أن الزيارة بدأت. ولا يحتاج إلى نقطة تتحرك على خريطة طوال اليوم.`,
      ], list: [
        `**ضغطة عند الوصول، وضغطة عند المغادرة.** ودون شبكة أيضاً: تُحفظ الساعة وتُرسل لاحقاً.`,
        `**والموقع الجغرافي، إن أردته: في تلك اللحظة فقط،** مرة واحدة، مع جملة تقول لماذا، وتستمر الزيارة إذا رفض الشخص.`,
        `**لا شيء بين زيارتين، ولا شيء في المساء.** التطبيق لا يعرف، ويقول ذلك.`,
      ], after: [
        `**الصفحات الرسمية تسير في هذا الاتجاه.** تميّز صفحة Android بين الموقع حين يكون التطبيق مفتوحاً أمام المستخدم والموقع في الخلفية، وبين الموقع الدقيق والموقع التقريبي ([الصفحة](${L.loc})). وظيفة تأخذ الموقع مرة واحدة تنتمي إلى الحالة الأولى. أما الرصد التلقائي حول منزل، فينتمي إلى الخلفية.`,
        `وتطلب صفحة Google Play الحد الأدنى: ينبغي للتطبيقات أن تفضّل الموقع أثناء الاستعمال على الموقع في الخلفية، وأن تستعمل زر الموقع عند طلبه مرة واحدة. وتضع متطلبات لهذا الزر في التطبيقات التي تستهدف Android 17 أو إصداراً أحدث ([الصفحة](${L.playloc})).`,
        `**نصيحتنا: ابدأ دون أي موقع جغرافي.** ضغطة الشخص وتأكيد الزبون كافيان لنسخة أولى.`,
      ] },
      { heading: 'صور داخل منزل', body: [
        `تبدو صورة «قبل وبعد» عملية. وهي أيضاً داخل بيت عائلة، على هاتف شخص. قرّر قبل الصورة الأولى.`,
      ], list: [
        `**ما هو مفيد فقط:** غرض مكسور، أو سطح حساس، أو قارورة المادة المناسبة.`,
        `**لا أشخاص أبداً،** ولو من الخلف، ولو طفل في طرف الصورة. ويذكّر التطبيق بذلك قبل فتح الكاميرا.`,
        `**بموافقة مكتوبة في البطاقة،** غرفة بغرفة. وعدم الجواب يعني لا.`,
        `**تبقى في التطبيق،** لا في معرض صور الهاتف ولا في محادثة.`,
        `**تُحذف.** حدّد مدة مع محاميك، والتزم بها.`,
      ], after: [
        `في Android، يتيح منتقي الصور للشخص أن يعطي التطبيق الصور المختارة وحدها، لا مكتبة صوره كلها ([الصفحة](${L.photo})). وهو الأداة المناسبة لإرفاق صورة موجودة.`,
      ] },
      { heading: 'هاتف الشخص الذي ينظّف', body: [
        `صمّم لهذا الهاتف أولاً. في مثالنا، ذاكرته قليلة، وبطاريته ضعيفة، وبياناته مدفوعة مسبقاً، وصاحبه يفضّل العربية على الفرنسية، أو الصوت على الكتابة.`,
      ], preOrdered: [
        `**شاشة اليوم تُفتح دون شبكة.** الساعة، والمنزل، والبطاقة، والطريق. والآلية في [التطبيق دون اتصال](${L.horsligne}).`,
        `**أيقونة وكلمة لكل فعل.** باب يعني «أنا هنا»، ومفتاح، وقطرة مشطوبة تعني «لا ماء».`,
        `**العربية نسخة حقيقية،** من اليمين إلى اليسار، لا ترجمة موضوعة فوق الشاشة الفرنسية ([طريقة بنائها](${L.arfr})).`,
        `**رسائل صوتية** قصيرة، يستطيع الزبون قراءتها إذا أُعدّ نص بجانبها.`,
        `**تطبيق خفيف.** لا فيديو عند الفتح، وصور تُصغَّر قبل الإرسال، وحجم معروض.`,
        `**يد واحدة متفرغة، وقد تكون مبلّلة.** أزرار كبيرة، ولا حركة خفية.`,
        `**النص الكبير لا يُفسد شيئاً.** جرّب ذلك بإعدادات الهاتف، كما في [صفحة سهولة الوصول](${L.acces}).`,
      ], after: [
        `**جرّب هذه الشاشة مع شخص من المهنة قبل رسم شاشة الزبون.** ادفع مقابل وقته، واستمع.`,
      ] },
      { heading: 'من جهته: القبول والرفض والاحتفاظ بسجل عمله', body: [
        `يجب أن يناسب تطبيق التنظيف الطرفين، وإلا غادره أحدهما. هذا ما ينبغي أن يجده الشخص الذي يعمل.`,
      ], list: [
        `**قبل القبول:** الحي، والمدة، والطابق، والحيوانات، ومن سيكون حاضراً. والعنوان الدقيق يأتي بعد موافقة الطرفين.`,
        `**الرفض بضغطة واحدة،** دون تبرير ودون نتيجة خفية. وإذا كان للرفض أثر، فاكتبه بوضوح.`,
        `**حدوده:** الأيام، والأحياء، وآخر ساعة، وأطول تنقّل.`,
        `**أيام راحته،** يسجلها مسبقاً، فتُغلق الرزنامة فعلاً.`,
        `**«ليس في البطاقة».** زر هادئ لطلب إضافي: يقترحه الزبون، فتتغيّر المدة، أو يكون الجواب لا.`,
        `**سجله.** المنازل، والتواريخ، والساعات، وما أُكّد. يستطيع الشخص تنزيله، وعرضه إن أراد.`,
      ], after: [
        `**هذا السجل ملك له كما هو ملك لك.** أشهر من أيام الاثنين المنتظمة تقول شيئاً متيناً. ومن يغادر ينبغي أن يستطيع أخذه معه، دون أسماء الزبائن ولا عناوينهم.`,
      ] },
      { heading: 'ابنة في الخارج، ووالدان في الجزائر', body: [
        `لنأخذ حالة مركّبة. ابنة تعيش في فرنسا، وتنظّم زيارة كل أسبوع في منزل والديها في سطيف. ثلاثة أشخاص يستعملون التطبيق، وليست لهم الحقوق نفسها.`,
      ], preOrdered: [
        `**أحد الوالدين يقرر من يدخل.** يلتقي الشخص، ويقبل، ويرفض، ويغيّر رأيه. والدفع لا يعطي هذا الحق لغيره.`,
        `**الابنة تنظّم.** تقترح اليوم، وتكتب البطاقة مع والديها، وتسوّي ما اتُّفق عليه.`,
        `**ترى «أُنجزت الزيارة»،** وساعة البداية وساعة النهاية. لا صورة لغرفة الجلوس، ولا تعليق على والديها.`,
        `**لعامل التنظيف مخاطَب واحد عند الباب:** أحد الوالدين. وأي تعليمة من بعيد تمر عبر البطاقة.`,
        `**هاتف الوالدين بسيط.** رسالة صوتية في الليلة السابقة، وزران، أو مكالمة من المكتب.`,
      ], after: [
        `**هذه ليست خدمة رعاية.** مساعدة شخص مسنّ على الاغتسال أو إعطاؤه دواء أو مراقبته مهنة أخرى، بكفاءات أخرى وقواعد أخرى. يقول التطبيق ذلك في شاشة الطلب، ولمن ينظّف الحق في التذكير به.`,
      ] },
      { heading: 'في المكتب: ثلاث قوائم كل صباح', body: [
        `إن كنت تتلقى طلباتك اليوم بالهاتف والرسائل، فهذه هي الشاشة التي تغيّر يومك. لا خريطة ولا منحنى. ثلاث قوائم.`,
      ], preOrdered: [
        `**زيارات هذا الأسبوع التي لا شخص لها.** مع اليوم والمنزل والسبب: عطلة، أو رفض، أو سلسلة جديدة.`,
        `**منازل لم يُقدَّم لها بديل.** هذه هي حالات الغياب القادمة. عالج منها اثنتين كل يوم، بهدوء.`,
        `**منازل دون بطاقة، أو بطاقتها قديمة.** تكفي مكالمة من خمس دقائق.`,
      ], after: [
        `وأضف سطر تنبيه: **«هذا المنزل رأى ثلاثة أشخاص مختلفين في شهر واحد.»** يجب أن يظهر قبل شكوى الزبون.`,
        `ويستطيع المكتب دائماً أن يفعل كل شيء نيابة عن غيره: إنشاء زيارة أُمليت بالهاتف، أو تسجيل غياب، أو نقل ساعة. ويحتفظ التطبيق باسم من فعل ذلك. وللاختيار بين الرسالة والإشعار والرسالة النصية القصيرة، انظر [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: 'ما اتُّفق عليه، وما سُوّي، ومن أكّد', body: [
        `يسجل التطبيق أولاً ثلاثة أشياء: الزيارة المنجزة، وما اتُّفق عليه، وتأكيد كل طرف. ثم تأتي وسيلة الدفع.`,
      ], list: [
        `**Google Play.** تذكر صفحته خدمات التنظيف مثالاً على الخدمات المادية التي يجب ألا يُستعمل لها نظام الفوترة الخاص به ([الصفحة](${L.playpay})).`,
        `**Apple.** القاعدة 3.1.3(e) في الاتجاه نفسه: لخدمة تُستهلك خارج التطبيق، يجب استعمال وسيلة غير الشراء داخل التطبيق ([القواعد](${L.regles})).`,
        `**إذن: البطاقة البنكية أو التحويل أو النقد.** وللبطاقة البنكية والتأكيد واسترجاع المبلغ، انظر [دمج الدفع الإلكتروني](${L.paiement}).`,
        `**نقداً: تأكيدان.** «سلّمت» و«استلمت»، في اليوم نفسه، كل واحد على هاتفه. وإذا غاب أحدهما، اتصل المكتب.`,
      ], after: [
        `**الزيارة الملغاة أو المختصرة أو الممدّدة** تتبع قاعدة مكتوبة قبل السلسلة الأولى، قرأها الطرفان. أما ما يخص الأجر والعقد والتزامات كل طرف، فاسأل عنه محامياً: لا نقول عنه شيئاً هنا.`,
      ] },
      { heading: 'حذف الحساب والإبلاغ والحظر', body: [
        `ثلاث وظائف يسهل تأجيلها إلى آخر المشروع، ويطلبها المتجران.`,
      ], list: [
        `**حذف الحساب.** يشترط Google Play مساراً داخل التطبيق ورابط ويب يُطلب منه الحذف، ما دام التطبيق يسمح بإنشاء حساب ([الصفحة](${L.playdel})). وتشترط Apple أيضاً أن يكون الحذف متاحاً داخل التطبيق (القاعدة 5.1.1(v)).`,
        `**الإبلاغ.** حين يكتب الأشخاص آراء أو رسائل، تطلب صفحة Google Play عن محتوى المستخدمين شروطاً تُقبل قبل النشر ووسيلة للإبلاغ داخل التطبيق ([الصفحة](${L.playugc})).`,
        `**الحظر.** وتطلب الصفحة نفسها وظيفة حظر حين يستطيع مستخدمان أن يتراسلا مباشرة.`,
      ], after: [
        `**حذف حساب يجب ألا يمحو ماضي الطرف الآخر.** يحتفظ عامل التنظيف بزياراته، دون اسم الزبون. وما يجب الاحتفاظ به، وكم من الوقت، يُقرَّر مع محامٍ. والمسار الكامل في [نشر تطبيق](${L.publier}).`,
        `**وأرقام الهواتف؟** زر «اتصال» بسيط يُظهر الرقم: تقول صفحة Android إن تطبيق الهاتف يعرض الرقم، ثم يضغط الشخص لبدء المكالمة ([الصفحة](${L.dial})). ولكي لا يُتبادل الرقمان، يلزم وسيط للمكالمات، أو رسائل التطبيق مع الرجوع إلى المكتب عند الحاجة.`,
      ] },
      { heading: 'ما يمكن أن يفعله الذكاء الاصطناعي هنا، وما يجب ألا يفعله', body: [
        `هو يُحضّر، وشخص يوافق. أربعة استعمالات تستحق التجربة.`,
      ], list: [
        `**تحويل رسالة صوتية إلى بطاقة.** يتكلم الزبون دقيقتين، ويقترح الذكاء الاصطناعي السطور الثلاثة عشر، ويراجعها شخص معه.`,
        `**ترجمة تعليمة أو رسالة بين العربية والفرنسية،** مع بقاء النص الأصلي ظاهراً دائماً.`,
        `**اقتراح بديل وذكر السبب.** «متفرغ يوم الأربعاء، ومن الحي نفسه، وعمل من قبل في منزل فيه كلب.» والمكتب يختار.`,
        `**ملاحظة منزل رأى ثلاثة أشخاص مختلفين،** أو بطاقة لم يعد يفتحها أحد.`,
      ], after: [
        `**ثلاثة أشياء يجب ألا يفعلها.** أن يعطي علامة لأمانة شخص أو طبعه: لا توجد في التطبيق أي بيانات تقول ذلك. وأن يفصل وحده في خلاف. وأن يرفض عامل تنظيف أو يستبعده دون أن ينظر إنسان ويجيب.`,
        `وقبل الاعتماد عليه، قِسه برسائلك أنت، بما فيها الدارجة: الطريقة في [قياس عمل الذكاء الاصطناعي](${L.mesure}). وانظر أيضاً [أنظمة الذكاء الاصطناعي لدينا](${L.ai}).`,
      ] },
      { heading: 'تطبيقان، أم تطبيق واحد؟', body: [
        `هناك ثلاثة أدوار: الزبون، وعامل التنظيف، والمكتب. وهذا لا يعني ثلاثة تطبيقات من اليوم الأول.`,
      ], preOrdered: [
        `**عامل التنظيف: تطبيق مثبّت.** يُفتح دون شبكة، كل يوم، على درج عمارة.`,
        `**الزبون: قد يكفي موقع في البداية.** إذا كان يفتحه مرتين في الشهر فقط، ناسبه رابط يصل في رسالة، دون كلمة سر يحفظها.`,
        `**المكتب: صفحة ويب،** على شاشة كبيرة، فيها القوائم الثلاث.`,
      ], after: [
        `وتطبيق واحد بوجهين ممكن أيضاً. لكنه يضيف شاشات يجب فحصها مع كل تغيير، وقد يرى الزبون زراً لا يعنيه. **افصل الحقوق في كل الحالات:** لا يستطيع زبون أبداً أن يقرأ بطاقة منزل آخر.`,
        `وللبناء، انظر [تطبيقات الهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft}).`,
      ] },
      { heading: 'حل جاهز، أم أدوات لديك، أم تطوير على المقاس', body: [
        `ثلاث حالات بصراحة. ولا نذكر اسم أي منتج.`,
      ], preOrdered: [
        `**ابدأ برزنامة مشتركة واستمارة.** لديك نحو عشرة منازل وشخص يرد على الهاتف. الرزنامة تعرف أصلاً كيف تنقل «هذا الموعد» أو «هذا وما بعده». والبطاقة مستند. ستتعلم الكثير، وستعرف ما الذي تطلبه.`,
        `**حل جاهز يناسبك.** خدمتك تشبه خدمات غيرك، وتقبل قواعده، وهو ينجح في اختبار الاثنين الثاني: سلسلة، وبديل سبق تقديمه، وبطاقة يقرؤها، وعربية على الشاشة.`,
        `**التطوير على المقاس مبرَّر.** العلاقة هي مهنتك: قواعدك في التعويض، ومفاتيحك، وزبون في الخارج ووالدان هنا، واستعمال دون شبكة، وربط ببرنامج لديك.`,
      ], after: [
        `**اختبار للاختيار، في عشر دقائق:** أنشئ سلسلة، واجعل الشخص المعتاد غائباً في الأسبوع القادم، وانظر ماذا يرى كل طرف. إذا قالت الشاشة «قيد المعالجة»، فقد حصلت على جوابك.`,
      ] },
      { heading: 'النسخة الأولى: حي واحد، ومهنة واحدة، وزبائن دائمون', body: [
        `لا تبدأ بمدينة كاملة. ابدأ بعشرين منزلاً يعود إليها الشخص نفسه. هذا ترتيب ممكن.`,
      ], preOrdered: [
        `**اختر حياً ومهنة واحدة:** التنظيف المنتظم، كل أسبوع أو كل أسبوعين.`,
        `**خذ زبائن موجودين.** الشركة لديها زبائن. ومن يبدأ يمكنه أن يجدهم بالتوصية.`,
        `**اكتب البطاقات بخط اليد** مع العائلات الأولى، ثم صحّح النموذج.`,
        `**ابنِ السلسلة والزيارة والتأكيدين** وشاشة اليوم.`,
        `**أضف البديل** قبل أي وظيفة أخرى. إنه وعد الخدمة.`,
        `**أضف التغيير بزرين،** ثم التوقف المؤقت.`,
        `**أضف المفاتيح والإبلاغ.**`,
        `**وبعد ذلك فقط،** الخريطة، والدفع الإلكتروني، وحي ثانٍ.`,
      ], after: [
        `**عدد واحد للحكم على التجربة:** من الزيارات المخطط لها، كم زيارة أنجزها الشخص المعتاد أو بديله الذي سبق تقديمه؟`,
      ] },
      { heading: 'تطبيق خدمات منزلية أوسع: إضافة مهن أخرى', body: [
        `حين يستقر التنظيف المنتظم، قد يطلب الزبائن شيئاً آخر. انظر أولاً هل هذا العمل يتكرر.`,
      ], list: [
        `**الكيّ** يتكرر كل أسبوع. العلاقة نفسها، وسطر إضافي في البطاقة.`,
        `**النوافذ** تتكرر كل شهر أو كل فصل. المنزل نفسه، وإيقاع آخر، وأحياناً شخص آخر.`,
        `**الحديقة** تتكرر مع الفصول، وبطاقتها عن الماء والنباتات والبوابة.`,
        `**السباكة** لا تتكرر كل اثنين. نريد شخصاً بسرعة، مرة واحدة، بعرض سعر. هذا هو النموذج الآخر، نموذج [الوساطة مع الحرفيين](${L.relation}).`,
        `**رعاية الأطفال ومساعدة الأشخاص** مهنتان أخريان. لا يمتد إليهما تطبيق تنظيف بإضافة خانة.`,
      ], after: [
        `**القاعدة:** ما يتكرر في المنزل نفسه يدخل تطبيقك. وما يحدث مرة واحدة يحتاج إلى مسار آخر.`,
      ] },
      { heading: 'اثنا عشر موقفاً: ما يراه الزبون، وما يراه عامل التنظيف', body: [
        `املأها مع فريقك قبل البناء. يعطي كل سطر الموقف، ثم الشاشتين.`,
      ], preOrdered: [
        `**غياب أُعلن مساء اليوم السابق.** الزبون: «A غائب غداً. ويستطيع B، الذي سبق أن التقيته، أن يأتي.» عامل التنظيف: «مكانك محفوظ.»`,
        `**لا أحد يفتح الباب.** الزبون: مكالمة ورسالة، مع الساعة. عامل التنظيف: مدة انتظار متفق عليها مسبقاً، ثم «يمكنك المغادرة».`,
        `**الزبون يُلغي عند الباب.** الزبون: القاعدة المكتوبة في البداية. عامل التنظيف: تبقى الزيارة مسجّلة على أنها تنقّل حصل.`,
        `**انقطع الماء.** الزبون: «ننجز قائمة ما لا يحتاج إلى ماء». عامل التنظيف: سطر البطاقة، وتأجيل الباقي.`,
        `**انكسر غرض.** الزبون: تصريح في اليوم نفسه، مع صورة. عامل التنظيف: روايته بجانبه، واسم من يقرر.`,
        `**تحتاج الزيارة إلى ساعة إضافية.** الزبون: طلب قبل المواصلة. عامل التنظيف: «موافَق» أو «نتوقف هنا».`,
        `**ضاع المفتاح.** الزبون: يُخبَر فوراً، ويختار ما يلي. عامل التنظيف: زر، ثم مكالمة من المكتب.`,
        `**العنوان خاطئ.** الزبون: «بيّن المدخل»، مع علامة يضعها. عامل التنظيف: يُحسب له وقت الانتظار.`,
        `**لا يريد الشخص أن يعود.** الزبون: «هذه السلسلة لن تستمر»، واقتراح. عامل التنظيف: لا سبب مطلوب.`,
        `**طلب خارج البطاقة.** الزبون: يقترحه، مع وقت إضافي. عامل التنظيف: نعم، أو لا، أو مرة أخرى.`,
        `**تأخر العيد يوماً.** الزبون: تُنقل الزيارة التي كانت «في انتظار التأكيد»، فيوافق. عامل التنظيف: إشعار واحد بالتاريخ الجديد.`,
        `**الهاتف دون شبكة.** الزبون: «أُكّد الوصول لاحقاً»، بالساعة الصحيحة. عامل التنظيف: كل شيء يُفتح، ولا شيء يُعاد إدخاله.`,
      ], after: [
        `**إذا بقي أحد العمودين فارغاً، فقد فكّر تطبيقك في شخص واحد فقط.**`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `جملة «سيكون التطبيق بسيطاً وآمناً» لا يمكن التحقق منها. أما هذه فيمكن.`,
      ], preOrdered: [
        `**تحتفظ السلسلة بالشخص نفسه ما لم يقل أحد الطرفين غير ذلك.**`,
        `**لكل منزل بديل قبِله الطرفان، وإلا ظهر المنزل في قائمة لدى المكتب.**`,
        `**حين يغيب الشخص المعتاد، يصل إلى الزبون اسم، لا «قيد المعالجة».**`,
        `**يقرأ البديل البطاقة، ولا يقرأ الرسائل الخاصة.**`,
        `**كل تغيير يعرض «هذه الزيارة» أو «هذه الزيارة وما بعدها». ولا تُعدَّل أي زيارة ماضية.**`,
        `**لا يظهر العنوان الدقيق إلا بعد موافقة الطرفين.**`,
        `**لكل مفتاح وصل استلام واسم واحد وتاريخ إعادة. ولا تحمل بطاقته العنوان.**`,
        `**يظهر رمز الإنذار في ساعة الزيارة ثم يختفي. وتُسجَّل كل قراءة له.**`,
        `**لا يؤخذ الموقع الجغرافي أبداً إلا عند الضغط على «وصول» أو «مغادرة».**`,
        `**يستطيع كل طرف أن يبلّغ، وأن يوقف العمل مع الآخر.**`,
        `**في وضع الطيران، تُفتح قائمة اليوم والبطاقات، وتُحفظ الضغطات.**`,
        `**الهوية المتحقَّق منها تعرض تاريخاً واسم من تحقق منها.**`,
      ], after: [
        `المستند الكامل في [دفتر شروط تطبيق](${L.cahier}). ويوم التسليم، راجع الجمل الاثنتي عشرة بواسطة [بطاقة اختبار قبول مملوءة](${L.recette}): منزل للتجربة، وغياب، وتغيير، ومفتاح، وهاتف في وضع الطيران.`,
      ] },
      { heading: 'عشرة مصطلحات للقارئ التقني', body: [
        `جملة لكل مصطلح، لمتابعة الاجتماع.`,
      ], list: [
        `**قاعدة التكرار (recurrence rule).** جملة «كل اثنين على الساعة 9:00» مكتوبة للآلة.`,
        `**الاستثناء (exception).** تاريخ حُذف من السلسلة، أو زيارة لا تتبع القاعدة.`,
        `**السلسلة والموعد الواحد (series, instance).** مجموع الزيارات، وواحدة منها.`,
        `**المطابقة (matching).** اختيار شخص لمنزل؛ وهنا تُستعمل مرة واحدة، ثم للبديل.`,
        `**السياج الجغرافي (geofence).** دائرة على خريطة تُطلق فعلاً؛ لا تحتاج إليه في البداية.`,
        `**الرقم المحجوب (masked number).** رقم وسيط يربط شخصين دون إظهار رقميهما الحقيقيين.`,
        `**الحذف المؤقت (soft delete).** سطر مخفي لكنه ما زال موجوداً؛ ولا يعوّض الحذف الحقيقي حين يطلبه شخص.`,
        `**سجل العمليات (audit log).** قائمة من فعل ماذا ومتى، ولا يعيد أحد كتابتها.`,
        `**الدور (role).** ما يحق للشخص أن يراه ويفعله: زبون، أو أحد الوالدين، أو عامل تنظيف، أو مكتب.`,
        `**تكرار بلا أثر (idempotence).** الضغط مرتين على «وصول» يسجل وصولاً واحداً.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق خدمات منزلية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. تنقل قوائمنا ما تنشره كل شركة في صفحاتها، مع تاريخ القراءة. **ولم تتحقق من الخبرة في الخدمات المنزلية.** إليك أين تبحث، ثم ماذا تسأل.`,
      ], list: [
        `**تطبيق، على أي منصة:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**تطبيق هاتف لعمال التنظيف:** [شركات تطوير تطبيقات الهاتف](${L.mobiles}).`,
        `**برنامج على مقاسك، مع شاشة المكتب:** [تطوير البرمجيات على المقاس](${L.sm}).`,
        `**خدمة تُباع لعدة شركات تنظيف:** [تطوير SaaS](${L.saas}).`,
      ], after: [
        `ثم ستة أسئلة للجميع، ونحن منهم. **وانظر خصوصاً هل يعرضون عليك شيئاً.**`,
      ], ordered: [
        `**«أرني ماذا يحدث في الاثنين الذي يغيب فيه الشخص المعتاد.»**`,
        `**«انقل هذه السلسلة إلى الأربعاء من الأسبوع الخامس. ماذا يحدث للزيارات المنجزة؟»**`,
        `**«ماذا يرى عامل التنظيف قبل أن يقبل منزلاً؟»**`,
        `**«أين المفتاح 41 الآن، ومن يستطيع أن يعرف ذلك؟»**`,
        `**«متى يؤخذ الموقع الجغرافي، وكيف نتحقق من ذلك؟»**`,
        `**«أرني شاشة اليوم بالعربية، في وضع الطيران، على هاتف قديم.»**`,
      ] },
      { heading: 'Symloop، والاثنين الثاني عندك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وحلول SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم العميل أو في أوروبا.`,
        `**في هذا الموضوع، يعني ذلك ثلاث شاشات تعمل معاً:** شاشة عامل التنظيف، وشاشة الزبون، وشاشة المكتب. وهذه أربع نقاط تعرفها.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** يمكن أن تدخل فيه جملك الاثنتا عشرة، مع طريقة التحقق منها.`,
        `**عرض كل أسبوعين.** اطلب أن ترى فيه غياباً، وبديلاً، وتغيير يوم.`,
        `**الشيفرة والحسابات باسم العميل.** إن أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر بطاقة منزل مملوءة إلى أول حديث، ولو بخط اليد. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق خدمات منزلية للتنظيف', faq: [
        { q: 'كيف أنشئ تطبيق خدمات منزلية للتنظيف؟', a: `ابدأ بحي واحد وبالتنظيف المنتظم وبزبائن موجودين. اكتب بطاقات المنازل، وابنِ سلسلة الزيارات، ثم البديل الذي سبق تقديمه، ثم التغيير بزرين. وتأتي الخريطة والدفع الإلكتروني والمهن الأخرى بعد ذلك.` },
        { q: 'كيف يحصل الزبون على الشخص نفسه كل أسبوع؟', a: `ترتبط السلسلة باسم، لا بطلب جديد كل اثنين. ويحتفظ التطبيق بهذا الشخص ما لم يقل أحد الطرفين غير ذلك، ويسأل كل طرف على حدة هل يرغب في الاستمرار.` },
        { q: 'ماذا يحدث حين يغيب الشخص؟', a: `بديل اختير مسبقاً وسبق أن التقاه الزبون يتلقى بطاقة المنزل. ويرى الزبون اسماً في الليلة السابقة. وإذا لم يكن متفرغاً، اقترح التطبيق يوماً آخر أو تجاوز الزيارة. لا يستطيع أي تطبيق أن يضمن الحضور كل أسبوع.` },
        { q: 'كيف نتحقق من هوية الأشخاص؟', a: `ينظر شخص من الشركة في الوثيقة ويلتقي صاحبها. ويعرض التطبيق التاريخ واسم من تحقق. افعل الشيء نفسه مع الزبون. والوثيقة لا تضمن السلوك. وللاحتفاظ بالنسخ، اسأل محامياً.` },
        { q: 'من يحتفظ بالمفاتيح؟', a: `شخص واحد في كل مرة، اسمه مكتوب في التطبيق، مع تاريخ استلام وتاريخ إعادة يؤكدهما الطرفان. وتحمل البطاقة المعلّقة رقماً، لا عنواناً أبداً. وإذا كان أحد يستطيع أن يفتح الباب، فالأبسط ألا يُسلَّم أي مفتاح.` },
        { q: 'هل يستطيع التطبيق تتبّع الشخص بنظام GPS؟', a: `تقنياً نعم. ولا ننصح بذلك. ضغطة عند الوصول وضغطة عند المغادرة تجيبان عن سؤال الزبون. ويطلب Google Play حصر الموقع في الحد الأدنى اللازم، وتفضيل الموقع أثناء الاستعمال على الموقع في الخلفية.` },
        { q: 'هل يمكن الدفع داخل التطبيق؟', a: `نعم، بالبطاقة البنكية أو بالتحويل حسب ما تدمجه، ويمكن أن يؤكد الطرفان النقد. ويجب ألا يُستعمل نظام فوترة Google Play لخدمة تنظيف، وتشترط Apple أيضاً وسيلة غير الشراء داخل التطبيق.` },
        { q: 'هل يلزم تطبيق واحد أم تطبيقان؟', a: `للبداية: تطبيق مثبّت لعامل التنظيف، وموقع للزبون، وصفحة ويب للمكتب. وتضيف تطبيق الزبون حين يفتحه بما يكفي ليرغب في الاحتفاظ به.` },
        { q: 'هل يعمل التطبيق دون شبكة؟', a: `يجب ذلك لمن يعمل: تُفتح قائمة اليوم والبطاقات، وتُحفظ ضغطتا «وصول» و«مغادرة» مع ساعتهما، ثم تُرسلان. تحقق من ذلك في وضع الطيران، لا في المكتب.` },
        { q: 'هل يمكن البدء بتطبيق مراسلة وجدول حسابات؟', a: `نعم، وستتعلم منه الكثير. رزنامة مشتركة للسلاسل، ومستند لكل منزل، وجدول للمفاتيح. وستعرف أنك تحتاج إلى شيء آخر يوم يتطلب غياب واحد ست مكالمات.` },
        { q: 'ماذا يفعل الذكاء الاصطناعي في تطبيق كهذا؟', a: `يقترح: بطاقة من رسالة صوتية، أو ترجمة، أو بديلاً مع الأسباب. وشخص يوافق. ولا يعطي علامة لأمانة أحد، ولا يفصل في خلاف، ولا يستبعد أحداً وحده.` },
        { q: 'هل يصلح لمهن أخرى؟', a: `نعم، للمهن التي تتكرر في المنزل نفسه: الكيّ والنوافذ والحديقة. أما الإصلاح فيحدث مرة ويحتاج إلى مسار آخر. ورعاية الأطفال ومساعدة الأشخاص مهنتان أخريان، لهما قواعد أخرى تُراجَع مع محامٍ.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'نجح التطبيق مرتين في زيارة أولى. ولم ينجح قط في زيارة ثانية.' },
      { after: 13, text: 'البديل يعوّض زيارة، لا شخصاً.' },
      { after: 23, text: 'الدفع لا يعطي الحق في تقرير من يدخل.' },
    ],
    cta: { eyebrow: 'الاثنين الثاني', title: 'من يدق الجرس في الأسبوع الذي يغيب فيه الشخص المعتاد؟', body: 'اكتب لنا عن منزل واحد: اليوم، والشخص، والبديل، وما يراه كل طرف في ذلك الصباح. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.relation, kind: 'الحرفيون', name: 'إنشاء منصة وساطة' },
      { href: L.nettoyage, kind: 'المكاتب', name: 'برنامج لشركة تنظيف' },
      { href: L.planning, kind: 'الفرق', name: 'جدول العمل والقيود وتبادل المناوبات' },
      { href: L.horsligne, kind: 'دون شبكة', name: 'تطبيق دون اتصال والمزامنة' },
      { href: L.paiement, kind: 'الدفع', name: 'دمج الدفع الإلكتروني' },
      { href: L.feries, kind: 'الرزنامة', name: 'العطل الرسمية 2027، بصيغتي Excel وICS' },
    ] },
  },
};

const KEYWORDS = "application femme de ménage, application femme de ménage algérie, application de ménage à domicile, application services à domicile, application aide ménagère, trouver une femme de ménage, home cleaning app, home services app, house cleaning app, home cleaning app development, تطبيق خدمات منزلية, تطبيق تنظيف المنازل, تطبيق خدمات التنظيف, خدمات منزلية الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
