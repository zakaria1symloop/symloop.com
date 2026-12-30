import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes.mjs';

const SLUG = 'application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes';
const FIGURES = ['tapis', 'boite', 'portail', 'route', 'tuiles'];
const DATE = '2026-12-25';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  transport: '/applications-transport-algerie/',
  taxi: '/applications-taxi-vtc-algerie/',
  topApp: '/top-entreprises-developpement-application-algerie/',
  surMesure: '/developpement-logiciel-sur-mesure-algerie/',
  iaList: '/top-entreprises-ia-algerie/',
  saasList: '/developpement-saas-algerie/',
  uber: '/blog/creer-equivalent-uber-blablacar-algerie-2026/',
  briques: '/blog/creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire/',
  voyageurs: '/blog/transporteur-voyageurs-algerie-2027-billets-en-ligne-caisse-receveur-colis/',
  relation: '/blog/comment-creer-une-plateforme-de-mise-en-relation-algerie-2027-application-artisans-services-a-domicile-densite-verification-paiement-especes/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  pointeuse: '/blog/pointeuse-biometrique-logiciel-presence-algerie-2027-controle-d-acces-pointage-mobile-releve-d-heures-sans-ressaisie/',
  creneau: '/blog/meme-creneau-reserve-deux-fois-reservation-en-ligne-application-algerie-2027-creneaux-verrou-tenue-acompte-liste-d-attente-rappels/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  chat: '/blog/creer-une-application-de-chat-algerie-2027-messagerie-groupes-appels-hors-ligne-chiffrement/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  paiement: '/blog/integrer-paiement-en-ligne-cib-edahabia-application-algerie-2027-page-de-paiement-confirmation-webhook-etats-de-commande-rapprochement-remboursement/',
  iaapp: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  multi: '/blog/construire-saas-multi-tenant-algerie-2027-isolation-clients-base-partagee-rls-plans-abonnement-mises-a-jour/',
  saas: '/blog/idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire/',
  flutter: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  iphone: '/blog/creer-une-application-iphone-algerie-2027-ecran-verrouille-widget-face-id-testflight-app-store/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  // official pages, read on 25 December 2026
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  appleLoc: 'https://developer.apple.com/documentation/corelocation/requesting-authorization-to-use-location-services',
  androidLoc: 'https://developer.android.com/develop/sensors-and-location/location/permissions',
  playLoc: 'https://support.google.com/googleplay/android-developer/answer/9799150?hl=en',
  playDel: 'https://support.google.com/googleplay/android-developer/answer/13327111?hl=en',
  osm: 'https://www.openstreetmap.org/copyright',
  osrm: 'https://project-osrm.org/docs/v5.24.0/api/',
  pglock: 'https://www.postgresql.org/docs/current/explicit-locking.html',
};

const CONTENT = {
  fr: {
    kind: 'Covoiturage · Entreprise, campus, entre villes · Algérie · 2027',
    title: 'Application covoiturage en Algérie (2027) : créer une application où chacun sait, dès le matin, comment rentrer le soir',
    dek: 'Mettre deux collègues dans la même voiture le matin est facile. Le covoiturage casse le soir, quand la voiture part plus tôt, qu’une réunion déborde ou que quelqu’un attend au portail. Voici quand une application vaut la peine pour une entreprise, un campus ou des trajets entre wilayas, et comment on la construit.',
    publishedAt: 'Décembre 2026', readTime: '26 min de lecture', author: 'Symloop', about: ['Application covoiturage', 'Application covoiturage Algérie', 'Covoiturage entreprise', 'Plateforme covoiturage entreprise', 'Logiciel covoiturage entreprise', 'Covoiturage travail', 'Covoiturage entre villes', 'Covoiturage inter-wilayas', 'Créer une application de covoiturage', 'Parking d’entreprise'],
    intro: [
      `**Une application covoiturage vaut la peine quand elle garantit le retour du soir, pas quand elle affiche des voitures sur une carte.** Personne ne demande « comment vais-je arriver ? ». On demande « et si je reste coincé là-bas ? ». Toute cette page découle de cette question.`,
      `Vous dirigez les ressources humaines, les moyens généraux ou un site : une usine, un hôpital, un campus, une zone d’activité. Le parking déborde et des collègues voisins l’ignorent. Ou vous avez une idée de covoiturage entre villes. Ou vous transportez déjà des gens, avec des sièges vides. Cette page est pour vous.`,
      `**Si vous cherchez seulement un trajet, ou une application gratuite à télécharger, cette page ne vous aidera pas :** elle explique comment en faire construire une. Le site, la voiture et les personnes de l’exemple sont inventés pour le calcul. Les pages officielles citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Mardi, 16 h 35 : elle attend au portail, et la voiture est partie', body: [
        `Mardi matin, tout a marché. Une voiture, trois collègues du même quartier, une arrivée à l’heure. À 15 h 10, la personne qui conduit est appelée ailleurs. Elle prévient son responsable, prend ses clés et part. Elle pense à ses passagers sur la route, trop tard.`,
        `La passagère 7 finit à 16 h 30. À 16 h 35, elle est au portail. Elle regarde le parking, puis son téléphone. Rien. Elle écrit dans le groupe. Trois personnes répondent « désolé, déjà parti ». Son bus passe loin de là, et il commence à faire froid.`,
        `Elle finit par rentrer. Mais mercredi, elle reprend sa voiture. Jeudi aussi. **Un seul soir raté efface vingt matins réussis.** Et elle le raconte à midi, à table, à quatre personnes qui hésitaient encore.`,
        `Ce n’est pas un problème de carte, ni de bonne volonté. À 15 h 11, deux autres voitures avaient encore de la place pour elle. **Personne ne le savait, et personne n’avait la charge de le savoir.** C’est exactement le travail d’une application.`,
      ] },
      { heading: 'Le matin, en chiffres : 62 voitures pour 50 places', body: [
        `Restons sur ce site. 96 personnes y travaillent. 62 arrivent en voiture, seules à bord. Les 34 autres viennent à pied, en bus, ou sont déposées : 62 + 34 = 96. Le parking a 50 places. Il reste donc 62 − 50 = 12 voitures dehors, le long de la route, tous les jours.`,
        `Beaucoup de directions pensent alors à agrandir le parking. Regardez d’abord combien de voitures doivent changer d’habitude. **Faites glisser le curseur jusqu’au nombre qui vide la route.**`,
      ], visual: 'tapis', after: [
        `**Le nombre est six.** Six personnes au volant prennent chacune deux collègues qui conduisaient seuls. Douze voitures restent à la maison : 62 − 12 = 50. La route est vide et le parking est exactement plein.`,
        `Vous n’avez donc pas 62 personnes à convaincre. Vous avez dix-huit personnes à bien servir : six qui conduisent, douze qui montent. **Le covoiturage travail ne demande pas l’unanimité. Il demande un petit groupe qui ne soit jamais déçu.**`,
        `Exactement plein, c’est encore fragile : une visite, et la route se remplit. Visez une ou deux voitures partagées de plus. Avec huit, 62 − 16 = 46 voitures arrivent, et quatre places restent libres.`,
      ] },
      { heading: 'Qu’est-ce qu’une application de covoiturage ? Un mot pour quatre produits', body: [
        `**Une application de covoiturage réunit des personnes qui font déjà le même trajet, leur réserve un siège, et leur assure un retour.** La voiture roulait de toute façon. C’est ce qui la distingue d’un taxi.`,
        `Le même mot désigne pourtant quatre projets différents. Trouvez le vôtre avant de demander un devis.`,
      ], list: [
        `**Les collègues d’un seul site.** Les gens se connaissent un peu, les horaires se répètent, l’employeur peut réserver des places de parking. C’est l’application covoiturage entreprise, la plus simple à réussir. Commencez ici si vous êtes responsable de site ou de ressources humaines.`,
        `**Plusieurs entreprises d’une zone, ou un campus.** Plus de monde, donc plus de voitures possibles. Mais les personnes ne se connaissent pas. Il faut prouver que chacune appartient bien à la zone, et décider ensemble qui répond le soir.`,
        `**Des trajets entre villes, ouverts à tous.** On part d’Alger vers Sétif une fois, avec des inconnus. Tout repose sur la vérification d’identité, les sièges vendus par morceaux de route et la confiance. C’est le projet des fondateurs et des opérateurs.`,
        `**Une voiture avec une personne payée pour conduire.** Ce n’est plus du covoiturage, c’est du transport à la demande, un autre métier. Voyez notre page sur [l’équivalent d’Uber ou de BlaBlaCar](${L.uber}).`,
      ], after: [
        `Et si vous vendez déjà des billets d’autocar, le besoin est encore différent : voyez [la billetterie d’un transporteur de voyageurs](${L.voyageurs}). Si votre idée mélange plusieurs modèles connus, commencez par [les briques d’une application comme Uber ou Yango](${L.briques}).`,
      ] },
      { heading: 'Quand garder votre argent et votre temps', body: [
        `Une application ne crée pas des voisins. Voici les cas où nous vous dirons de ne rien construire.`,
      ], list: [
        `**Vingt personnes qui se connaissent, et un groupe de discussion qui marche.** Il répond en deux minutes, quelqu’un dépanne toujours. Gardez-le. Une application ferait moins bien.`,
        `**Personne n’habite près de personne.** Quarante employés venus de quarante endroits ne font pas une voiture.`,
        `**Chacun a ses heures.** Si l’un finit à 15 h, l’autre à 17 h 20 et le troisième « quand c’est fini », vous partagerez des matins et vous perdrez des soirs.`,
        `**Vous voulez surtout une liste.** Pour savoir une fois qui habite où, un formulaire et une carte suffisent. Faites-le ce mois-ci, sans nous.`,
        `**Personne ne veut répondre le soir.** Sans un numéro où quelqu’un décroche, l’application promettra ce que vous ne tiendrez pas.`,
      ], after: [
        `**Le bon signe est ailleurs :** des gens essaient déjà de partager leur voiture, ils y arrivent le matin, et ils abandonnent à cause du soir.`,
      ] },
      { heading: 'Le comptage à faire avant la première ligne de code', body: [
        `Oubliez le nombre d’employés. Une seule chose compte : combien de personnes partagent un quartier ET une heure. C’est ce que l’on appelle la densité.`,
        `Pensez à la boîte à formes d’un enfant. Chaque case est un quartier à une heure. Une voiture ne part que si sa case contient quatre personnes. Et le secours du soir n’existe que si la case contient deux voitures. **Faites varier le nombre d’inscrits, répartis également entre les cases.**`,
      ], visual: 'boite', after: [
        `La règle de l’exemple est simple : tout le monde est réparti aussi également que possible. Avec quatre quartiers et trois heures, il y a 4 × 3 = 12 cases. Il faut donc 8 × 12 = 96 personnes pour avoir deux voitures partout. C’est le site entier. Avec deux quartiers et une seule heure, 8 × 2 = 16 personnes suffisent.`,
        `**Moins de quartiers vaut mieux que plus d’inscrits.** Voilà pourquoi on ne lance pas « le covoiturage en Algérie ». On lance un site, deux quartiers, une ou deux heures de départ. Puis on ajoute une case quand la précédente tient toute seule.`,
        `Dans la vraie vie, personne n’est réparti également. C’est une bonne nouvelle : vous avez sûrement une case plus pleine que les autres. Trouvez-la avec une feuille et trois colonnes : quartier, heure d’arrivée, heure de départ. Une plateforme ouverte au public a le même problème en plus grand, expliqué dans [créer une plateforme de mise en relation](${L.relation}).`,
      ] },
      { heading: 'Ce que l’application demande, et ce qu’elle ne demande pas', body: [
        `L’inscription tient sur un écran. Chaque question en trop fait partir quelqu’un.`,
      ], preOrdered: [
        `**Le quartier, pas l’adresse.** « Près de la mosquée », « au rond-point de la sortie est ». C’est assez pour trouver un groupe, et personne n’apprend où vous dormez.`,
        `**Les jours et les heures habituels.** Du dimanche au jeudi, 8 h – 16 h 30, sauf le mardi. L’heure de retour est obligatoire. L’heure d’arrivée seule ne sert à rien.`,
        `**Conduire, monter, ou les deux.** Beaucoup acceptent de conduire deux jours, pas cinq.`,
        `**Le détour accepté.** « Cinq minutes de plus », « dix minutes », « aucun ». C’est la personne qui conduit qui le fixe, et l’application le respecte sans insister.`,
        `**Une préférence de compagnie,** par exemple voyager entre femmes. Elle ne s’affiche nulle part, elle filtre simplement les propositions.`,
      ], after: [
        `On ne demande ni la marque de la voiture au premier jour, ni une photo, ni la raison d’un retard. Cela viendra plus tard, si cela sert.`,
      ] },
      { heading: 'Rapprocher deux trajets : la route compte, pas le trait sur la carte', body: [
        `Deux maisons à un kilomètre l’une de l’autre peuvent être séparées par un oued, une voie rapide sans sortie ou un sens unique. À vol d’oiseau, ce sont des voisins. En voiture, non.`,
      ], list: [
        `**D’abord un tri grossier.** L’application garde les personnes dont le quartier est proche et l’heure compatible. C’est rapide, et cela élimine presque tout le monde.`,
        `**Ensuite le temps de route réel.** Pour les personnes restantes, on calcule la durée du trajet avec et sans le détour. La différence est comparée à ce que la personne qui conduit accepte.`,
        `**Un point de rencontre sur l’axe principal.** Pas de porte à porte. Une station, une pharmacie, un arrêt éclairé, où l’on s’arrête sans danger. Trois minutes à pied évitent dix minutes de ruelles, et l’adresse reste privée.`,
        `**Le même équipage pendant des semaines.** Une bonne proposition se fait une fois. L’application ne relance pas une recherche chaque matin. On doit pouvoir dormir sans se demander avec qui l’on part demain.`,
        `**Deux ou trois propositions, avec la raison.** « Même rond-point, même heure, quatre minutes de détour. » Une liste de vingt noms n’aide personne.`,
      ], after: [
        `Et la proposition reste une proposition. Les deux côtés disent oui. Un refus se fait d’une touche, sans explication, et l’autre personne lit seulement « ce trajet n’est plus disponible ».`,
      ] },
      { heading: 'Les 3×8 et les équipes qui tournent', body: [
        `Dans une usine, un hôpital ou un centre d’appels, l’heure de départ change chaque semaine. Un groupe formé lundi ne vaut plus rien le lundi suivant. C’est là que les tableaux partagés abandonnent.`,
      ], list: [
        `**Le groupe suit l’équipe, pas la personne.** Si l’équipe B passe du matin à l’après-midi, le covoiturage de l’équipe B y passe aussi, sans que personne ne ressaisisse rien.`,
        `**Le planning est la source.** L’application lit qui travaille quand, et prévient quand un échange de poste casse une voiture. Voyez [le planning des équipes](${L.planning}).`,
        `**Le pointage peut confirmer une présence, jamais surveiller un trajet.** Savoir que la personne qui conduit est absente ce matin permet de prévenir tôt. Rien de plus ne doit passer entre les deux. Voyez [la pointeuse et les heures de présence](${L.pointeuse}).`,
        `**La nuit a ses règles.** À 22 h, il y a moins de voitures et moins de choix. Pour ce poste, la solution de secours doit être décidée avant le premier trajet, pas le soir même.`,
      ] },
      { heading: 'Le retour se réserve le matin', body: [
        `Voici le cœur du produit. Quand la passagère 7 accepte la voiture du matin, l’application lui réserve en même temps une voiture du soir. Puis elle garde en mémoire les autres voitures possibles. **Choisissez ce qui arrive ce mardi, et regardez comment elle rentre.**`,
      ], visual: 'portail', after: [
        `Dans le premier cas, la personne qui conduit touche « je pars plus tôt » à 15 h 10. À 15 h 11, la passagère 7 voit deux autres voitures, qui partent à 16 h 45 et à 16 h 55. Une touche, et son siège est pris. Sans l’application, elle l’apprenait au portail à 16 h 35, soit 84 minutes plus tard.`,
        `**84 minutes, c’est toute la différence entre un imprévu et une mauvaise soirée.** L’application n’a rien fait d’extraordinaire. Elle a posé la question au moment où il restait des réponses.`,
        `Regardez aussi le cas où tout va bien. L’application y ressemble à un groupe de discussion. C’est pour cela que les démonstrations réussies ne prouvent rien. **Demandez toujours à voir le mauvais soir.**`,
      ] },
      { heading: 'Qui prévient qui, et dans quel ordre on cherche', body: [
        `Un secours improvisé dépend de la chance. Un secours écrit fonctionne aussi le jour où vous êtes en vacances. Voici un ordre à discuter avec votre société.`,
      ], preOrdered: [
        `**Une voiture du même quartier,** à moins d’une heure du départ prévu. L’application la propose toute seule.`,
        `**Une voiture d’un quartier voisin,** avec un point de rencontre sur l’axe commun.`,
        `**Une voiture décidée par l’entreprise :** véhicule de service, taxi, ou collègue de garde. Quelqu’un l’approuve d’une touche. La règle dit qui, et jusqu’à quelle heure.`,
        `**Une personne à appeler.** Un numéro, un être humain, tous les soirs où l’application est ouverte. Il sert rarement. Son existence rassure tout le monde.`,
      ], after: [
        `Qui est prévenu ? Les passagers d’abord, tous, à la même minute. Ensuite la personne dont la voiture est proposée, seulement quand quelqu’un la choisit. La personne de garde, seulement si les deux premières réponses échouent. **Le responsable hiérarchique, jamais :** un départ à 15 h 10 regarde le travail, pas le covoiturage.`,
        `Un message important ne compte pas sur un seul canal. Si la notification n’est pas ouverte après quelques minutes, un SMS part. Voyez [quel canal pour quel message](${L.notif}).`,
      ] },
      { heading: 'Entre deux villes, un siège se vend par morceaux de route', body: [
        `Changeons de projet. Une voiture part d’Alger vers Sétif, par Bouira et Bordj Bou Arréridj. Elle a trois sièges libres. La première idée est un compteur : « 3 places ». Chaque réservation en enlève une. C’est simple, et c’est faux.`,
        `Quelqu’un descend à Bouira. Son siège est vide sur deux tronçons sur trois, et le compteur dit toujours « complet ». **Cochez les demandes, dans l’ordre où elles arrivent, et regardez les trois sièges.**`,
      ], visual: 'route', after: [
        `Avec les six demandes, le calcul par tronçon en accepte cinq sur trois sièges : 1, 2, 3, 4 et 6. La demande 5 attend, car il y a déjà trois personnes entre Bouira et Bordj. Le compteur « 3 places », lui, s’arrête à trois personnes. Il refuse deux demandes à tort, la 4 et la 6.`,
        `On croit alors le réparer : « rendons la place quand quelqu’un descend ». C’est pire. Ce compteur oublie où la place se libère. Il accepte tout le monde, et entre Bouira et Bordj il y a quatre personnes pour trois sièges. **Un compteur qui refuse perd un client. Un compteur qui ment laisse quelqu’un sur le bord de la route.**`,
        `La bonne solution tient en une phrase : trois sièges sur trois tronçons font 3 × 3 = 9 cases à remplir, et l’on vérifie toutes les cases d’un trajet avant de dire oui.`,
      ] },
      { heading: 'Réserver, confirmer, annuler : la vie d’un siège', body: [
        `Deux personnes touchent le dernier siège à la même seconde. Une seule doit l’avoir, et l’autre doit le savoir tout de suite. C’est le même problème que [le créneau réservé deux fois](${L.creneau}).`,
      ], list: [
        `**Le siège est tenu quelques minutes** pendant que la personne qui conduit répond. L’écran montre le temps qui reste. Après, le siège se libère tout seul.`,
        `**Une confirmation à la fois.** Les demandes sur la même voiture passent l’une après l’autre, jamais ensemble.`,
        `**Une annulation libère ses tronçons, pas « une place ».** La première personne en attente dont le trajet tient dans ces tronçons est prévenue, et elle a quelques minutes pour répondre.`,
        `**La voiture change.** Celle de quatre places est au garage, la remplaçante en a trois. L’application ne choisit pas en silence qui reste. Elle demande à la personne qui conduit, puis prévient et propose autre chose à la personne sans siège.`,
        `**Une absence se note, sans drame.** « Personne au point de rencontre à 7 h 10. » Une fois, cela arrive. Plusieurs fois, quelqu’un en parle avec la personne.`,
      ] },
      { heading: 'Trajet de tous les jours ou voyage d’un vendredi', body: [
        `Le covoiturage du travail et le covoiturage entre villes se ressemblent sur une maquette. À l’usage, tout les sépare. Choisissez lequel vous construisez en premier.`,
      ], list: [
        `**Au travail, on réserve une habitude.** Du dimanche au jeudi, même équipage. L’exception est l’absence : « pas demain ». Un seul bouton, la veille.`,
        `**Entre villes, on réserve une date.** Il faut chercher, comparer, lire un profil, poser une question. Le trajet n’a lieu qu’une fois.`,
        `**Au travail, le retour est l’affaire de l’application.** Entre villes, le retour est un autre trajet, un autre jour, avec une autre voiture. On propose de le réserver au même moment, sans le garantir.`,
        `**Au travail, on se revoit demain.** Une impolitesse se règle. Entre inconnus, seules les règles et la vérification protègent.`,
        `**Les jours particuliers changent tout.** Veille d’Aïd, vacances, rentrée, matchs : entre villes, la demande vient d’un coup. Ramadan décale les départs du soir pour tout le monde.`,
      ], after: [
        `Si vous exploitez déjà des lignes ou des navettes, regardez d’abord vos sièges vides par tronçon, sur une semaine réelle. Vous saurez alors s’il faut vendre plus, ou seulement compter juste.`,
      ] },
      { heading: 'Savoir avec qui l’on monte', body: [
        `Personne ne monte avec « Utilisateur 4512 ». Et personne ne veut donner sa carte d’identité à dix inconnus. La confiance se règle entre ces deux extrêmes.`,
      ], list: [
        `**Entre collègues, la preuve est professionnelle.** Un e-mail de l’entreprise ou le numéro du badge, vérifié une fois. Quand la personne quitte l’entreprise, son accès s’arrête.`,
        `**Pour le public, une identité vérifiée avant le premier trajet.** L’application affiche « identité vérifiée », jamais le document. Dites aussi qui vérifie, et combien de temps la copie est gardée.`,
        `**Avant l’accord : un quartier, une heure, des signes de sérieux.** Après l’accord : le prénom, le point de rencontre, un moyen de se joindre.`,
        `**Des avis qui disent quelque chose.** « Ponctuelle », « conduite douce », « prévient en cas de retard ». Trois cases valent mieux que des étoiles, que tout le monde donne par politesse.`,
        `**Signaler et bloquer, en deux touches.** Un blocage prend effet tout de suite et n’est jamais annoncé. Pour les applications où des utilisateurs publient ou échangent, Apple demande [un moyen de signaler, une réponse rapide et la possibilité de bloquer](${L.apple}).`,
        `**Une personne lit les signalements.** Avec un nom, des heures, et le droit de suspendre un compte. Aucun classement public, aucune liste de « mauvais passagers » : on protège, on n’humilie pas.`,
      ] },
      { heading: 'Ce que des femmes vérifieront avant de s’inscrire', body: [
        `Une collègue lit votre annonce. Elle ne pense pas au parking. Elle se demande qui sera dans la voiture, où elle attendra, et qui saura qu’elle est montée. Si l’application ne répond pas, elle ne posera pas la question. Elle n’y viendra pas, c’est tout.`,
      ], list: [
        `**Voyager entre femmes, si elle le choisit.** Le choix vaut pour la voiture du matin, celle du soir et celle de secours. Une application qui l’oublie à 16 h 45 a menti le matin.`,
        `**Dire non sans se justifier,** et sans que l’autre voie autre chose qu’un trajet indisponible.`,
        `**Un point de rencontre public et éclairé.** Jamais devant chez elle, sauf si elle le demande. En hiver, à 17 h 30, il fait nuit.`,
        `**Partager son trajet avec un proche.** Un lien, le temps du voyage, avec l’heure et la position. Le lien s’éteint à l’arrivée.`,
        `**Personne ne commente.** L’application n’affiche pas son choix de voyager entre femmes, ni à ses collègues, ni à son responsable.`,
      ], after: [
        `Faites relire ces écrans par des femmes qui prennent vraiment la route, avant la première version. **Elles trouveront en dix minutes ce qu’aucune réunion n’aura vu.** Et ces règles servent à tous : un jeune stagiaire aussi préfère un endroit éclairé.`,
      ] },
      { heading: 'Vie privée : l’employeur lit des totaux, jamais des noms', body: [
        `Qui rentre avec qui est une information intime. Dans une entreprise, elle devient vite une rumeur. Alors la règle s’écrit avant l’application, et elle s’affiche sur le premier écran.`,
        `**Choisissez qui regarde, et comptez les tuiles qui se découvrent.**`,
      ], visual: 'tuiles', after: [
        `Une personne qui cherche voit deux tuiles sur huit. La personne qui conduit en voit six, une fois acceptée. L’employeur en voit zéro. Il lit combien de voitures sont partagées, combien de places se libèrent, combien de soirs sont restés sans solution. **Il a tout ce qu’il faut pour décider, et rien pour surveiller.** Une seule exception, annoncée à l’avance : quand quelqu’un demande la voiture de secours, la personne de garde voit cette demande-là, et rien d’autre.`,
        `Une précaution de plus : si un quartier ne compte que deux personnes, un total devient un nom. L’application n’affiche alors rien pour ce groupe.`,
        `Après le trajet, la position est effacée et le téléphone est recouvert. L’historique reste visible pour les personnes de la voiture. Celle qui part doit pouvoir supprimer son compte : Google Play demande [un chemin dans l’application et un lien sur le web](${L.playDel}), et Apple demande [que la suppression se fasse dans l’application](${L.apple}). Le reste suit les règles de [toute application bien sécurisée](${L.secu}).`,
      ] },
      { heading: 'La position du téléphone : seulement pendant le trajet', body: [
        `Une application de covoiturage n’a pas besoin de vous suivre toute la journée. Elle a besoin de savoir où est la voiture quand quelqu’un l’attend. Demander plus coûte cher en confiance.`,
      ], list: [
        `**Sur iPhone,** Apple présente l’autorisation « pendant l’utilisation » comme le choix à préférer. Sa documentation prévient aussi qu’une demande faite dès l’ouverture, sans lien clair avec une fonction, [risque d’être refusée](${L.appleLoc}).`,
        `**Sur Android,** une position partagée pendant une durée définie relève de l’accès « au premier plan ». L’accès continue écran éteint [si l’application affiche une notification permanente](${L.androidLoc}). C’est justement le cas d’un trajet : il commence, il se termine.`,
        `**L’accès permanent est une autre affaire.** Google Play le réserve [à ce qui est indispensable à la fonction principale](${L.playLoc}), après une déclaration et une explication affichée. Sans accord, une mise à jour peut être bloquée. Pour un trajet qui commence par une touche, vous pouvez vous en passer.`,
        `**Le bon moment pour demander :** quand on touche « je pars ». Pas à l’inscription. Une phrase explique : « pour que les personnes qui vous attendent voient la voiture arriver ».`,
      ], after: [
        `Et si la réponse est non, l’application marche quand même. On touche « je suis là », et les autres le savent. **La carte qui bouge est un confort. Le message est la fonction.** La batterie vous remerciera : un point de temps en temps suffit à dire « dans cinq minutes ».`,
      ] },
      { heading: 'Quand le réseau disparaît entre deux wilayas', body: [
        `Sur la route, le réseau va et vient. Au sous-sol d’une usine aussi. Une application qui affiche une page blanche à ce moment-là ne sert plus à rien.`,
      ], list: [
        `**Le trajet est gardé dans le téléphone.** Les heures, les points de rencontre, les prénoms, le numéro de secours. Tout se lit sans connexion.`,
        `**Des phrases prêtes, en une touche.** « Je suis là. » « Cinq minutes de retard. » « Je pars. » On ne tape pas au volant. L’application les propose à l’arrêt.`,
        `**Un message qui n’est pas parti le dit.** Il reste marqué « en attente », repart tout seul et n’arrive qu’une fois. Rien n’est pire que de croire avoir prévenu.`,
        `**Le SMS en second.** Il passe parfois là où Internet ne passe pas, et il s’affiche sur un écran verrouillé.`,
      ], after: [
        `La mécanique est expliquée dans [l’application hors ligne et sa synchronisation](${L.horsligne}). Pour de vraies conversations de groupe, lisez [ce que demande une application de chat](${L.chat}). Mais commencez par les phrases prêtes. Elles couvrent l’essentiel d’un trajet.`,
      ] },
      { heading: 'Chacun son tour : équilibrer sans parler d’argent', body: [
        `Au bout d’un mois, une question apparaît, et personne n’ose la poser. « C’est toujours moi qui conduis. » Le groupe se refroidit, puis s’arrête.`,
      ], list: [
        `**Des tours, pas des comptes.** L’application note qui a conduit, combien de fois, avec combien de personnes. Conduire donne des points, monter en prend. Tout le groupe voit le même nombre.`,
        `**Elle propose, elle n’exige pas.** « C’est peut-être le tour de quelqu’un d’autre jeudi. » Celles et ceux qui n’ont pas de voiture ne sont pas en faute.`,
        `**Une compensation reste possible,** si l’entreprise la décide : une place réservée, une priorité, un remerciement.`,
        `**Un paiement change la nature du projet.** Encaisser par carte CIB ou Edahabia est techniquement faisable : voyez [intégrer le paiement en ligne](${L.paiement}). Prévoyez-le plus tard, dans une étape séparée.`,
      ], after: [
        `Une seule phrase sur le droit, et elle est importante : le transport payant de passagers a ses propres règles, à vérifier avec un avocat ou une avocate avant toute ouverture au public.`,
      ] },
      { heading: 'La première semaine décide de l’année', body: [
        `Vous pouvez avoir une bonne application et zéro trajet. L’inscription n’est pas l’usage. Voici ce qui aide vraiment.`,
      ], preOrdered: [
        `**Réservez les meilleures places.** Les places les plus proches de la porte sont pour les voitures partagées. C’est visible, c’est immédiat, et tout le monde comprend sans affiche.`,
        `**Commencez avec des volontaires.** Dix-huit personnes qui en ont envie valent mieux que quatre-vingt-seize inscrites d’office.`,
        `**Choisissez l’équipe qui commence à la même heure.** Un atelier, un service, un amphithéâtre. La case est déjà pleine.`,
        `**Soyez au portail la première semaine, le soir.** Pas dans un bureau. Vous verrez qui hésite, qui attend, ce que l’écran ne dit pas.`,
        `**Provoquez un mauvais soir.** Avec l’accord du groupe, faites partir une voiture plus tôt. Si tout le monde rentre, racontez-le. C’est votre meilleure publicité.`,
      ], after: [
        `Ce qui tue un covoiturage, c’est un seul soir sans réponse. Ouvrez donc le service seulement pour les heures où quelqu’un décroche. **Mieux vaut un petit service toujours vrai qu’un grand service souvent vrai.**`,
      ] },
      { heading: 'L’IA : elle lit, elle propose, elle ne choisit pas pour vous', body: [
        `L’IA peut faire gagner du temps ici, à condition de rester à sa place.`,
      ], list: [
        `**Lire un horaire écrit ou dit comme on parle.** « Je finis à 16 h 30 sauf mardi. » En français, en arabe ou en darja, tapé ou dicté. L’IA remplit la grille, la personne la relit et valide.`,
        `**Proposer des groupes.** Quand cent personnes changent d’équipe, elle prépare des équipages possibles, que les personnes acceptent ou non.`,
        `**Repérer un trajet qui va mal finir.** Une réunion ajoutée à 16 h, une personne qui part tôt chaque mercredi, une case qui n’a plus qu’une voiture. Elle prévient avant le soir.`,
        `**Résumer les signalements** pour la personne qui les lit, sans décider à sa place.`,
      ], after: [
        `**Ce qu’elle ne doit pas faire :** mettre deux personnes ensemble sans leur accord, donner une note à quelqu’un, deviner pourquoi une femme a refusé un trajet, ou transmettre une habitude à l’employeur. Voyez [mettre de l’IA dans une application](${L.iaapp}) et [notre travail sur l’IA](${L.ai}).`,
      ] },
      { heading: 'Quatre nombres à regarder chaque semaine', body: [
        `Le nombre d’inscrits rassure et ne dit rien. Ces quatre-là disent si le service est vivant.`,
      ], preOrdered: [
        `**Les trajets partagés tenus jusqu’au bout, sur les trajets prévus.** Aller et retour. Un aller sans retour compte comme un échec.`,
        `**Les soirs sans solution.** L’objectif est zéro. Au premier, on arrête d’inscrire et l’on cherche pourquoi.`,
        `**Les voitures dans le parking.** Comptez-les à la même heure, trois jours avant l’ouverture, puis chaque semaine. Dans l’exemple, on part de 62 et l’on vise 50 ou moins.`,
        `**Les personnes qui partagent encore après six semaines.** Les deux premières semaines mesurent la curiosité. La sixième mesure l’habitude.`,
      ], after: [
        `Écrivez avant de commencer le résultat qui vous ferait arrêter. Si les soirs sont tous résolus et que personne ne reste, le problème n’était pas le retour. Allez demander aux gens, au portail.`,
      ] },
      { heading: 'Une entreprise, une zone, ou un service pour toutes', body: [
        `Votre voisin d’en face a le même parking plein. L’idée arrive vite : partager la plateforme covoiturage entreprise avec lui, ou la vendre à d’autres.`,
      ], list: [
        `**Les données de chaque entreprise restent séparées.** Un employé de l’une ne doit jamais apparaître dans la recherche de l’autre par accident. Cela se teste, avec deux comptes et de la mauvaise volonté.`,
        `**Une zone s’ouvre par accord, pas par défaut.** Les deux entreprises disent oui. Puis chaque personne choisit : « mes collègues seulement », ou « la zone aussi ».`,
        `**Qui répond le soir quand la voiture est à l’une et la passagère à l’autre ?** Écrivez-le avant l’ouverture.`,
        `**Chacun ses règles.** Ses horaires, ses places réservées, son numéro de secours, sa langue.`,
      ], after: [
        `Un logiciel covoiturage entreprise loué à beaucoup de clients est un SaaS, donc un second projet. Prévoyez la séparation dès le premier jour, même pour un seul site : voyez [un SaaS avec des clients bien séparés](${L.multi}) et [quinze idées de SaaS à tester](${L.saas}).`,
      ] },
      { heading: 'Construire par preuves : un site, un poste, deux quartiers', body: [
        `Créer une application de covoiturage ne commence pas par une carte. Chaque étape se termine par quelque chose que vous pouvez vérifier vous-même.`,
      ], preOrdered: [
        `**Le comptage.** Preuve : une feuille avec vos quartiers et vos heures, et au moins deux cases d’au moins huit personnes.`,
        `**La première preuve, en vrai.** Un site, un poste, deux quartiers, deux semaines, soirs compris. Preuve : zéro personne au portail sans réponse.`,
        `**Le mauvais soir.** Preuve : une voiture annulée à 15 h 10 devant vous, et toutes les personnes concernées ont un siège ou un numéro à appeler.`,
        `**Le mauvais réseau.** Preuve : téléphone en mode avion, le trajet s’ouvre, et le message repart une seule fois.`,
        `**Les droits.** Preuve : avec un compte employeur, vous cherchez un nom et vous ne le trouvez pas.`,
        `**Les équipes qui tournent.** Preuve : le planning change, les groupes suivent.`,
        `**Une case de plus,** puis une autre. Ensuite seulement, la zone ou les trajets entre villes.`,
      ], after: [
        `Pour un projet entre villes, remplacez la première preuve : une seule ligne, dix trajets, et aucun siège vendu deux fois sur le même tronçon. **Si la première preuve échoue, vous avez appris le plus important avec le moins de code.**`,
      ] },
      { heading: 'De quoi l’application est faite', body: [
        `Pas besoin d’être technicien pour comprendre une offre. Voici les pièces, et à quoi chacune sert.`,
      ], list: [
        `**Une application iPhone et Android.** Un seul code pour les deux est souvent raisonnable ici : [Flutter ou React Native](${L.flutter}). Le trajet en cours sur l’écran verrouillé demande un peu de travail propre à chaque téléphone : voyez [créer une application iPhone](${L.iphone}).`,
        `**Un site pour la personne responsable.** Les totaux, les règles, les places réservées, les signalements.`,
        `**Une carte et un calcul de temps de route.** Les données libres d’OpenStreetMap peuvent servir, à condition [de citer la source et la licence](${L.osm}). Un service de cartes payant est l’autre choix.`,
        `**Un serveur** qui garde les sièges, décide qui a le droit de voir quoi et relance les messages.`,
        `**Un registre des promesses.** Qui a été confirmé, à quelle minute, sur quelle voiture. Le jour d’une dispute, il répond à votre place.`,
      ] },
      { heading: 'À transmettre à votre informaticien ou informaticienne', body: [
        `Huit points concrets, à lire avant d’accepter une proposition technique.`,
      ], list: [
        `**Le tri par distance dans la base.** PostGIS sait trouver les points situés dans un rayon, avec un index. C’est le tri grossier, avant tout calcul de route.`,
        `**Une matrice de temps, calculée la nuit.** OSRM, ouvert et fondé sur OpenStreetMap, donne [la durée du trajet le plus rapide entre toutes les paires de points](${L.osrm}). Valhalla ou un service payant font le même travail. Le jour, on lit le résultat.`,
        `**L’inventaire par tronçon, dans une seule transaction.** On verrouille les lignes du trajet, on vérifie chaque tronçon, on écrit tout ou rien. PostgreSQL fait attendre [les autres écritures sur les lignes verrouillées](${L.pglock}) jusqu’à la fin.`,
        `**Un délai de tenue côté serveur,** jamais dans le téléphone.`,
        `**Les notifications avec un second canal.** Pas d’accusé de lecture après quelques minutes, alors un SMS. Une clé unique évite le doublon.`,
        `**Les droits vérifiés sur le serveur, à chaque lecture.** Le compte employeur n’a pas de route vers les noms. Il n’y a donc rien à cacher à l’écran.`,
        `**Un journal que l’on ne réécrit pas.** Chaque confirmation, chaque annulation, chaque proposition de secours est une ligne nouvelle.`,
        `**Un effacement programmé des positions.** Une tâche les supprime après l’arrivée, et une alerte sonne si elle ne tourne pas.`,
      ] },
      { heading: 'Le brief d’une page, à copier', body: [
        `Complétez ces lignes et envoyez la même page à chaque société. Les réponses deviendront comparables.`,
      ], preOrdered: [
        `**Pour qui :** un site, une zone, un campus, ou le public entre deux villes.`,
        `**Vos chiffres d’aujourd’hui :** personnes, voitures, places, voitures dehors.`,
        `**Votre case la plus pleine :** quel quartier, quelle heure, combien de personnes.`,
        `**Les horaires réels,** avec les équipes qui tournent et les départs imprévus.`,
        `**Votre ordre de secours du soir,** et le nom de la personne qui décroche.`,
        `**Ce que l’employeur verra,** et ce qu’il ne verra jamais.`,
        `**Les choix des femmes,** relus par des femmes du site.`,
        `**Les langues :** arabe, français, et la darja pour ce qui est dicté.`,
        `**Ce qui existe déjà :** planning, badge, annuaire.`,
        `**La première preuve demandée :** un site, un poste, deux quartiers, deux semaines, soirs compris.`,
        `**Ce que vous ne voulez pas au départ :** paiement, carte animée, trois villes.`,
      ], after: [
        `Pour comparer ensuite les offres ligne à ligne, voyez [le cahier des charges et trois devis](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de covoiturage en Algérie', body: [
        `Cette page ne classe personne. Et soyons clairs : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit une application de covoiturage.** Voici des listes avec leurs sources, pour savoir qui appeler et à qui demander une démonstration.`,
      ], list: [
        `**Pour voir les services de transport qui existent déjà :** les [applications de transport en Algérie](${L.transport}) et les [applications de taxi et VTC](${L.taxi}). Regardez-les avant de construire.`,
        `**Pour une application iPhone et Android :** les [entreprises de développement d’applications](${L.topApp}).`,
        `**Pour un outil relié à votre planning et à vos badges :** le [développement de logiciel sur mesure](${L.surMesure}).`,
        `**Pour un service loué à plusieurs entreprises :** le [développement de SaaS](${L.saasList}).`,
        `**Pour la lecture des horaires en darja :** les [entreprises d’IA](${L.iaList}).`,
      ], after: [
        `Puis posez ces sept questions à chacune, et à nous aussi.`,
      ], ordered: [
        `**« Annulez la voiture du soir devant moi. Que voit la passagère, et à quelle minute ? »**`,
        `**« Trois sièges, une descente à Bouira. Qui peut encore réserver ? »**`,
        `**« Deux personnes touchent le dernier siège en même temps. Montrez-moi. »**`,
        `**« Connectez-vous comme employeur, et cherchez un nom. »**`,
        `**« Quand demandez-vous la position, et quand s’arrête-t-elle ? »**`,
        `**« Une femme choisit de voyager entre femmes. Que devient ce choix dans la voiture de secours ? »**`,
        `**« Avec mes chiffres, combien de cases auront deux voitures ? »** Si la réponse est zéro, une bonne société vous le dira avant de signer.`,
      ] },
      { heading: 'Symloop : commençons par votre case la plus pleine', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Avec nous, vous recevez ceci.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** vos quartiers, vos heures, l’ordre de secours du soir, ce que l’employeur ne verra pas.`,
        `**Une démonstration toutes les deux semaines.** Demandez-nous d’y jouer un mauvais soir.`,
        `**Le code et les comptes à votre nom.** Si vous voulez une autre règle, sur les données par exemple, faites-la écrire dans le périmètre.`,
        `**Une IA privée si le projet en a besoin,** sur vos serveurs ou en Europe.`,
        `**Une note de 5,0 sur Clutch,** que vous pouvez lire vous-même.`,
      ], after: [
        `Voyez notre travail sur les [applications mobiles](${L.mobile}) et le [développement de logiciels](${L.soft}). Puis [écrivez-nous](${L.contact}) avec quatre nombres : vos personnes, vos voitures, vos places, et votre case la plus pleine. Si un groupe de discussion suffit, nous vous le dirons.`,
      ] },
      { heading: 'Vos questions sur le covoiturage', faq: [
        { q: 'Existe-t-il une application de covoiturage gratuite en Algérie ?', a: `Pour trouver un trajet ponctuel, regardez d’abord les services existants et les groupes locaux : c’est souvent suffisant. On construit la sienne quand il faut réserver les trajets à des collègues, garantir le retour, suivre des équipes qui tournent ou protéger des données que l’on ne veut pas confier à un groupe public.` },
        { q: 'Combien de personnes faut-il pour lancer un covoiturage d’entreprise ?', a: `Moins qu’on ne croit, si elles sont au bon endroit. Pour deux voitures de quatre dans une case, il faut huit personnes d’un même quartier, à la même heure. Avec deux quartiers et une heure, seize suffisent dans notre exemple. Avec douze cases, il en faut 96.` },
        { q: 'Que se passe-t-il si la personne qui conduit part plus tôt ?', a: `Elle touche un bouton, et tous les passagers le savent à la même minute. L’application propose les autres voitures du quartier, puis celles du quartier voisin. S’il n’y en a pas, une voiture décidée par l’entreprise prend le relais. En dernier, un numéro où quelqu’un répond.` },
        { q: 'Le covoiturage est-il sûr pour les femmes ?', a: `Aucune application ne peut promettre un risque nul. Elle peut donner de vrais choix : voyager entre femmes, y compris le soir et en secours, refuser sans explication, attendre dans un lieu public éclairé, partager le trajet avec un proche, bloquer et signaler. Et une personne doit lire les signalements.` },
        { q: 'L’employeur voit-il qui voyage avec qui ?', a: `Non, si l’application est bien construite. Il lit des totaux : voitures partagées, places libres, soirs sans solution. Les noms ne lui sont pas envoyés du tout. Et quand un groupe est trop petit, même le total est masqué, car on pourrait deviner.` },
        { q: 'Faut-il laisser le GPS allumé toute la journée ?', a: `Non. La position sert entre le départ et l’arrivée, puis elle s’arrête et s’efface. On la demande au moment où l’on touche « je pars ». Quelques points suffisent pour annoncer une arrivée, ce qui ménage la batterie. Sans position, les messages « je suis là » font le travail.` },
        { q: 'Comment partager les frais entre collègues ?', a: `Le plus simple est de compter des tours. L’application note qui a conduit et propose à quelqu’un d’autre de prendre la suite, sans aucun montant. Si vous envisagez un paiement entre personnes ou une ouverture au public, vérifiez d’abord les règles avec un avocat ou une avocate.` },
        { q: 'L’application marche-t-elle sur iPhone et sur Android ?', a: `Oui, et il faut les deux, car une voiture mélange les téléphones. Un seul code peut servir pour les deux, avec quelques parties écrites à part pour la position et l’écran verrouillé. Les personnes sans smartphone peuvent recevoir l’essentiel par SMS.` },
        { q: 'Peut-on l’avoir en arabe, en français et en darja ?', a: `Oui. L’arabe se prévoit dès le premier écran, car tout s’inverse, sauf les heures et les chiffres. La darja est surtout utile à la voix : « nkemmel f rab3a w noss, sauf mardi » devient un horaire, que la personne relit avant de valider.` },
        { q: 'Que se passe-t-il sans réseau sur la route ?', a: `Le trajet, les points de rencontre et les numéros sont gardés dans le téléphone. Les messages prêts attendent, partent dès que le réseau revient, et n’arrivent qu’une fois. L’écran dit clairement si un message n’est pas encore parti. Un SMS peut servir de second canal.` },
        { q: 'Covoiturage d’entreprise ou entre villes : par quoi commencer ?', a: `Si vous avez un site, commencez par lui : les gens reviennent demain et la preuve est rapide. Entre villes, il faut vérifier des inconnus et vendre les sièges par tronçon. Commencez alors par une seule ligne, et remplissez-la avant d’en ouvrir une deuxième.` },
        { q: 'Que faut-il préparer avant de contacter une société ?', a: `Une feuille avec les quartiers et les heures, le nombre de voitures et de places, vos équipes qui tournent, et surtout la réponse à cette question : qui décroche le soir ? Ajoutez ce que l’employeur ne doit pas voir. Le reste s’écrit ensemble.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Un seul soir raté efface vingt matins réussis.' },
      { after: 8, text: 'Demandez toujours à voir le mauvais soir.' },
      { after: 15, text: 'L’employeur a tout ce qu’il faut pour décider, et rien pour surveiller.' },
    ],
    cta: { eyebrow: 'Un site, un poste, deux quartiers', title: 'Ce soir, si une voiture part plus tôt, qui le saura à temps ?', body: 'Envoyez-nous quatre nombres : vos personnes, vos voitures, vos places, et combien habitent le même quartier à la même heure. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque/', kind: 'Parking', name: 'Application parking : places, barrière et sortie' },
      { href: L.briques, kind: 'Fondateurs', name: 'Une application comme Uber ou Yango : les briques' },
      { href: L.voyageurs, kind: 'Transport', name: 'Transporteur de voyageurs : billets, caisse, colis' },
      { href: L.planning, kind: 'Équipes', name: 'Planning : qui travaille demain ?' },
      { href: L.creneau, kind: 'Réservation', name: 'Le même créneau réservé deux fois' },
      { href: L.relation, kind: 'Plateforme', name: 'Mise en relation : la densité d’abord' },
      { href: L.notif, kind: 'Mobile', name: 'Push, SMS, WhatsApp : quel canal choisir' },
    ] },
  },
  en: {
    kind: 'Carpooling · Company, campus, between cities · Algeria · 2027',
    title: 'Carpooling app in Algeria (2027): building an app where everyone knows, in the morning, how they will get home',
    dek: 'Putting two colleagues in the same car in the morning is easy. Carpooling breaks in the evening, when the car leaves early, a meeting runs over or someone waits at the gate. Here is when an app is worth building for a company, a campus or trips between cities, and how the work is done.',
    publishedAt: 'December 2026', readTime: '26 min read', author: 'Symloop', about: ['Carpooling app', 'Carpooling app Algeria', 'Company carpooling', 'Company carpooling software', 'Carpooling app development', 'Commuter carpooling', 'Ride sharing between cities', 'Employee ride sharing', 'Building a carpooling app', 'Company car park'],
    intro: [
      `**A carpooling app is worth building when it guarantees the way home in the evening, not when it shows cars on a map.** Nobody asks “how will I arrive?”. People ask “what if I get stuck there?”. This whole page follows from that question.`,
      `You run human resources, general services or a site: a factory, a hospital, a campus, a business zone. The car park overflows, and colleagues who live next to each other do not know it. Or you have an idea for ride sharing between cities. Or you already move people, with empty seats. This page is for you.`,
      `**If you are only looking for a ride, or for a free app to download, this page will not help you:** it explains how to have one built. The site, the car and the people in the example are invented for the arithmetic. The official pages quoted were read in December 2026.`,
    ],
    sections: [
      { heading: 'Tuesday, 16:35: they are waiting at the gate, and the car has gone', body: [
        `On Tuesday morning, everything worked. One car, three colleagues from the same area, an arrival on time. At 15:10, the driver is called away. They tell their manager, pick up their keys and leave. They remember their passengers on the road, too late.`,
        `Passenger 7 finishes at 16:30. At 16:35 they are at the gate. They look at the car park, then at their phone. Nothing. They write in the group. Three people answer “sorry, already left”. Their bus stops far from there, and it is getting cold.`,
        `They get home in the end. But on Wednesday, they take their own car again. On Thursday too. **One failed evening wipes out twenty good mornings.** And they tell the story at lunch, to four people who were still hesitating.`,
        `This is not a map problem, nor a lack of goodwill. At 15:11, two other cars still had room for them. **Nobody knew it, and it was nobody’s job to know it.** That is exactly the work of an app.`,
      ] },
      { heading: 'The morning in numbers: 62 cars for 50 places', body: [
        `Let us stay on this site. 96 people work there. 62 arrive by car, alone on board. The other 34 come on foot, by bus, or are dropped off: 62 + 34 = 96. The car park has 50 places. So 62 − 50 = 12 cars stay outside, along the road, every day.`,
        `Many managers then think of a bigger car park. First look at how many cars need to change a habit. **Drag the slider to the number that empties the road.**`,
      ], visual: 'tapis', after: [
        `**The number is six.** Six drivers each take two colleagues who used to drive alone. Twelve cars stay at home: 62 − 12 = 50. The road is empty and the car park is exactly full.`,
        `So you do not have 62 people to convince. You have eighteen people to serve well: six who drive, twelve who ride. **Company carpooling does not need everyone. It needs a small group that is never let down.**`,
        `Exactly full is still fragile: one visitor, and the road fills again. Aim for one or two more shared cars. With eight, 62 − 16 = 46 cars arrive, and four places stay free.`,
      ] },
      { heading: 'What is a carpooling app? One word for four products', body: [
        `**A carpooling app brings together people who already make the same trip, keeps a seat for them, and makes sure they have a way back.** The car was going there anyway. That is what sets it apart from a taxi.`,
        `Yet that one word covers four different projects. Find yours before you ask for a quote.`,
      ], list: [
        `**Colleagues of a single site.** People know each other a little, hours repeat, and the employer can reserve parking places. This is company carpooling software, the easiest one to get right. Start here if you manage a site or human resources.`,
        `**Several companies in one zone, or a campus.** More people, so more possible cars. But they do not know each other. You need proof that each person belongs to the zone, and an agreement on who answers in the evening.`,
        `**Trips between cities, open to everyone.** Someone leaves Algiers for Sétif once, with strangers. Everything rests on identity checks, on seats sold by stretches of road, and on trust. This is the project of founders and operators.`,
        `**A car with a person paid to drive it.** That is no longer carpooling, it is ride-hailing, another trade. See our page on [the equivalent of Uber or BlaBlaCar](${L.uber}).`,
      ], after: [
        `And if you already sell coach tickets, the need is different again: see [ticketing for a passenger carrier](${L.voyageurs}). If your idea mixes several well-known models, start with [the building blocks of an app like Uber or Yango](${L.briques}).`,
      ] },
      { heading: 'When to keep your money and your time', body: [
        `An app does not create neighbours. These are the cases where we will tell you to build nothing.`,
      ], list: [
        `**Twenty people who know each other, and a group chat that works.** It answers in two minutes, and someone always helps out. Keep it. An app would do worse.`,
        `**Nobody lives near anybody.** Forty employees coming from forty places do not make one car.`,
        `**Everyone has their own hours.** If one finishes at 15:00, another at 17:20 and a third “when it is done”, you will share mornings and lose evenings.`,
        `**What you want is a list.** To find out once who lives where, a form and a map are enough. Do it this month, without us.`,
        `**Nobody wants to answer in the evening.** Without a number that someone picks up, the app will promise what you will not keep.`,
      ], after: [
        `**The good sign is elsewhere:** people are already trying to share cars, it works in the morning, and they give up because of the evening.`,
      ] },
      { heading: 'The count to make before the first line of code', body: [
        `Forget the number of employees. Only one thing matters: how many people share an area AND an hour. This is called density.`,
        `Think of a child’s shape sorter. Each box is one area at one hour. A car only leaves if its box holds four people. And the evening fallback only exists if the box holds two cars. **Change the number of people registered, spread evenly between the boxes.**`,
      ], visual: 'boite', after: [
        `The rule of the example is simple: everyone is spread as evenly as possible. With four areas and three hours, there are 4 × 3 = 12 boxes. So it takes 8 × 12 = 96 people to have two cars everywhere. That is the entire site. With two areas and a single hour, 8 × 2 = 16 people are enough.`,
        `**Fewer areas beat more people.** That is why nobody should launch “carpooling in Algeria”. You launch one site, two areas, one or two starting hours. Then you add a box once the previous one stands by itself.`,
        `In real life, nobody is spread evenly. That is good news: one of your boxes is surely fuller than the others. Find it with a sheet of paper and three columns: area, arrival time, leaving time. A platform open to the public has the same problem on a larger scale, explained in [creating a matching platform](${L.relation}).`,
      ] },
      { heading: 'What the app asks for, and what it does not', body: [
        `Registration fits on one screen. Every extra question sends someone away.`,
      ], preOrdered: [
        `**The area, not the address.** “Near the mosque”, “at the eastern roundabout”. That is enough to find a group, and nobody learns where you sleep.`,
        `**The usual days and hours.** Sunday to Thursday, 8:00 to 16:30, except Tuesday. The leaving time is required. An arrival time alone is useless.`,
        `**Drive, ride, or both.** Many people will drive two days a week, not five.`,
        `**The detour they accept.** “Five more minutes”, “ten minutes”, “none”. The driver sets it, and the app respects it without insisting.`,
        `**A preference about company,** for example travelling with women only. It is displayed nowhere, it simply filters the proposals.`,
      ], after: [
        `It does not ask for the make of the car on the first day, nor a photo, nor the reason for a delay. That comes later, if it proves useful.`,
      ] },
      { heading: 'Matching two trips: the road counts, not the line on the map', body: [
        `Two homes one kilometre apart can be separated by a riverbed, a fast road with no exit or a one-way street. In a straight line, they are neighbours. By car, they are not.`,
      ], list: [
        `**First, a rough sort.** The app keeps the people whose area is close and whose hours fit. It is fast, and it removes almost everyone.`,
        `**Then the real road time.** For those who remain, it computes the length of the trip with and without the detour. The difference is compared with what the driver accepts.`,
        `**A meeting point on the main road.** Not door to door. A station, a pharmacy, a lit bus stop, where a car can stop safely. Three minutes on foot avoid ten minutes of back streets, and the address stays private.`,
        `**The same crew for weeks.** A good match is made once. The app does not run a new search every morning. People should be able to sleep without wondering who they leave with tomorrow.`,
        `**Two or three proposals, with the reason.** “Same roundabout, same hour, four minutes of detour.” A list of twenty names helps nobody.`,
      ], after: [
        `And a proposal stays a proposal. Both sides say yes. Refusing takes one tap, with no explanation, and the other person only reads “this trip is no longer available”.`,
      ] },
      { heading: 'Three shifts, and teams that rotate', body: [
        `In a factory, a hospital or a call centre, the leaving time changes every week. A group formed on Monday is worth nothing the Monday after. This is where shared spreadsheets give up.`,
      ], list: [
        `**The group follows the team, not the person.** If team B moves from mornings to afternoons, team B’s carpool moves too, and nobody types anything again.`,
        `**The rota is the source.** The app reads who works when, and warns when a shift swap breaks a car. See [team planning](${L.planning}).`,
        `**The time clock may confirm a presence, never watch a trip.** Knowing that the driver is absent this morning means people can be told early. Nothing more should pass between the two. See [the time clock and attendance hours](${L.pointeuse}).`,
        `**The night has its own rules.** At 22:00 there are fewer cars and fewer choices. For that shift, the fallback must be decided before the first trip, not on the evening itself.`,
      ] },
      { heading: 'The way home is booked in the morning', body: [
        `Here is the heart of the product. When passenger 7 accepts the morning car, the app books an evening car for them at the same time. Then it keeps the other possible cars in mind. **Choose what happens this Tuesday, and watch how they get home.**`,
      ], visual: 'portail', after: [
        `In the first case, the driver taps “I am leaving early” at 15:10. At 15:11, passenger 7 sees two other cars, leaving at 16:45 and at 16:55. One tap, and the seat is theirs. Without the app, they would find out at the gate at 16:35, that is 84 minutes later.`,
        `**84 minutes is the whole difference between a change of plan and a bad evening.** The app did nothing extraordinary. It asked the question while there were still answers.`,
        `Look at the case where all goes well, too. There, the app looks just like a group chat. That is why successful demonstrations prove nothing. **Always ask to see the bad evening.**`,
      ] },
      { heading: 'Who tells whom, and in what order to search', body: [
        `An improvised fallback depends on luck. A written one also works on the day you are on holiday. Here is an order to discuss with your company.`,
      ], preOrdered: [
        `**A car from the same area,** within an hour of the planned departure. The app offers it by itself.`,
        `**A car from the next area,** with a meeting point on the shared main road.`,
        `**A car decided by the company:** a service vehicle, a taxi, or a colleague on duty. Someone approves it in one tap. The rule says who, and until what time.`,
        `**A person to call.** A number, a human being, every evening the app is open. It is rarely used. Its existence reassures everyone.`,
      ], after: [
        `Who is told? The passengers first, all of them, in the same minute. Then the driver whose car is offered, only once someone chooses it. The person on duty, only if the first two answers fail. **The line manager, never:** a departure at 15:10 concerns work, not carpooling.`,
        `An important message does not rely on a single channel. If the notification has not been opened after a few minutes, an SMS goes out. See [which channel for which message](${L.notif}).`,
      ] },
      { heading: 'Between two cities, a seat is sold by stretches of road', body: [
        `Now for the other project. A car leaves Algiers for Sétif, through Bouira and Bordj Bou Arréridj. It has three free seats. The first idea is a counter: “3 seats”. Each booking removes one. It is simple, and it is wrong.`,
        `Someone gets out at Bouira. Their seat is empty for two of the three stretches, and the counter still says “full”. **Tick the requests, in the order in which they arrive, and watch the three seats.**`,
      ], visual: 'route', after: [
        `With all six requests, counting by segment accepts five of them on three seats: 1, 2, 3, 4 and 6. Request 5 waits, because there are already three people between Bouira and Bordj. The “3 seats” counter stops at three people. It wrongly refuses two requests, 4 and 6.`,
        `Then someone tries to repair it: “let us give the seat back when a person gets out”. That is worse. This counter forgets where the seat becomes free. It accepts everyone, and between Bouira and Bordj there are four people for three seats. **A counter that refuses loses a customer. A counter that lies leaves someone on the roadside.**`,
        `The right answer fits in one sentence: three seats over three segments make 3 × 3 = 9 boxes to fill, and every box of a trip is checked before saying yes.`,
      ] },
      { heading: 'Book, confirm, cancel: the life of a seat', body: [
        `Two people tap the last seat in the same second. Only one must get it, and the other must know at once. It is the same problem as [the slot booked twice](${L.creneau}).`,
      ], list: [
        `**The seat is held for a few minutes** while the driver answers. The screen shows the time left. After that, the seat frees itself.`,
        `**One confirmation at a time.** Requests for the same car go through one after the other, never together.`,
        `**A cancellation frees its segments, not “a seat”.** The first person waiting whose trip fits in those segments is told, and they have a few minutes to answer.`,
        `**The car changes.** The one with four seats is at the garage, its replacement has three. The app does not quietly choose who stays. It asks the driver, then warns the person without a seat and offers them something else.`,
        `**A no-show is noted, without drama.** “Nobody at the meeting point at 7:10.” Once, it happens. Several times, someone has a word with the person.`,
      ] },
      { heading: 'An everyday trip, or one Friday journey', body: [
        `Commuter carpooling and ride sharing between cities look alike in a mock-up. In use, everything separates them. Choose which one you build first.`,
      ], list: [
        `**At work, people book a habit.** Sunday to Thursday, same crew. The exception is an absence: “not tomorrow”. A single button, the evening before.`,
        `**Between cities, people book a date.** They have to search, compare, read a profile, ask a question. The trip only happens once.`,
        `**At work, the way home is the app’s business.** Between cities, the return is another trip, another day, in another car. The app offers to book it at the same moment, without guaranteeing it.`,
        `**At work, people meet again tomorrow.** A rude moment gets settled. Between strangers, only the rules and the checks protect.`,
        `**Special days change everything.** The eve of Eid, holidays, the start of term, matches: between cities, demand arrives all at once. Ramadan shifts evening departures for everyone.`,
      ], after: [
        `If you already run lines or shuttles, look first at your empty seats per segment, over one real week. You will then know whether you need to sell more, or only to count properly.`,
      ] },
      { heading: 'Knowing who you are getting in with', body: [
        `Nobody gets into a car with “User 4512”. And nobody wants to show their identity card to ten strangers. Trust is set between those two extremes.`,
      ], list: [
        `**Between colleagues, the proof is professional.** A company e-mail or a badge number, checked once. When the person leaves the company, their access stops.`,
        `**For the public, an identity checked before the first trip.** The app shows “identity checked”, never the document. Say also who checks, and how long the copy is kept.`,
        `**Before agreement: an area, an hour, signs of reliability.** After agreement: the first name, the meeting point, a way to reach each other.`,
        `**Ratings that say something.** “Punctual”, “careful driving”, “warns when late”. Three boxes are worth more than stars, which everyone gives out of politeness.`,
        `**Report and block, in two taps.** A block takes effect at once and is never announced. For apps where users post or exchange, Apple asks for [a way to report, timely responses and the ability to block](${L.apple}).`,
        `**A person reads the reports.** With a name, working hours, and the right to suspend an account. No public ranking, no list of “bad passengers”: the aim is to protect, not to humiliate.`,
      ] },
      { heading: 'What women will check before they register', body: [
        `Your colleagues read the announcement. Many women among them are not thinking about parking. They wonder who will be in the car, where they will wait, and who will know that they got in. If the app does not answer, they will not ask. They will simply stay away.`,
      ], list: [
        `**Travelling with women only, for anyone who chooses it.** The choice holds for the morning car, the evening car and the fallback car. An app that forgets it at 16:45 was lying in the morning.`,
        `**Saying no without a reason,** and without the other person seeing anything but an unavailable trip.`,
        `**A public, well-lit meeting point.** Never outside the home, unless the passenger asks for it. In winter, at 17:30, it is dark.`,
        `**Sharing the trip with a relative.** A link, for the length of the journey, with the time and the position. The link goes dark on arrival.`,
        `**No comments.** The app does not display the choice to travel with women only, neither to colleagues nor to a manager.`,
      ], after: [
        `Have these screens read by women who really take that road, before the first version. **In ten minutes they will find what no meeting ever saw.** And these rules serve everyone: a young trainee also prefers a well-lit place.`,
      ] },
      { heading: 'Privacy: the employer reads totals, never names', body: [
        `Who goes home with whom is intimate information. In a company, it soon becomes a rumour. So the rule is written before the app, and it appears on the first screen.`,
        `**Choose who is looking, and count the tiles that are uncovered.**`,
      ], visual: 'tuiles', after: [
        `Someone searching sees two tiles out of eight. The driver sees six, once accepted. The employer sees zero. They read how many cars are shared, how many places are freed, how many evenings were left without a solution. **They have everything they need to decide, and nothing to watch people with.** There is a single exception, announced in advance: when someone asks for the fallback car, the person on duty sees that request, and nothing else.`,
        `One more precaution: if an area has only two people, a total becomes a name. The app then shows nothing for that group.`,
        `After the trip, the position is erased and the phone number is covered. The history stays visible to the people in the car. Anyone who leaves must be able to delete their account: Google Play asks for [a path in the app and a link on the web](${L.playDel}), and Apple asks for [deletion to be offered within the app](${L.apple}). The rest follows the rules of [any properly secured app](${L.secu}).`,
      ] },
      { heading: 'The phone’s position: during the trip only', body: [
        `A carpooling app has no need to follow you all day. It needs to know where the car is while someone is waiting for it. Asking for more costs a great deal of trust.`,
      ], list: [
        `**On iPhone,** Apple presents the “while in use” authorisation as the preferred choice. Its documentation also warns that a request made at launch, with no clear link to a feature, [may be denied](${L.appleLoc}).`,
        `**On Android,** a position shared for a defined amount of time counts as “foreground” access. That access continues with the screen off [if the app shows a persistent notification](${L.androidLoc}). A trip is exactly that: it starts, and it ends.`,
        `**Permanent access is another matter.** Google Play keeps it [for what the core function of the app requires](${L.playLoc}), after a declaration and an explanation on screen. Without approval, an update may be blocked. For a trip that starts with a tap, you can do without it.`,
        `**The right moment to ask:** when someone taps “I am leaving”. Not at registration. One sentence explains why: “so that the people waiting for you can see the car arrive”.`,
      ], after: [
        `And if the answer is no, the app still works. Someone taps “I am here”, and the others know. **The moving map is a comfort. The message is the function.** The battery will thank you: a point now and then is enough to say “in five minutes”.`,
      ] },
      { heading: 'When the signal disappears between two provinces', body: [
        `On the road, the signal comes and goes. In a factory basement too. An app that shows a blank page at that moment is no use to anyone.`,
      ], list: [
        `**The trip is kept on the phone.** The hours, the meeting points, the first names, the emergency number. All of it can be read with no connection.`,
        `**Ready sentences, in one tap.** “I am here.” “Five minutes late.” “I am leaving.” Nobody should type at the wheel. The app offers them when the car is stopped.`,
        `**A message that has not left says so.** It stays marked “waiting”, leaves again by itself and arrives only once. Nothing is worse than believing you warned someone.`,
        `**SMS as a second channel.** It sometimes gets through where the Internet does not, and it shows on a locked screen.`,
      ], after: [
        `The mechanics are explained in [the offline app and its synchronisation](${L.horsligne}). For real group conversations, read [what a chat app requires](${L.chat}). But start with the ready sentences. They cover most of what a trip needs.`,
      ] },
      { heading: 'Taking turns: a balance without talking about money', body: [
        `After a month, a question appears, and nobody dares to ask it. “It is always me who drives.” The group cools down, then stops.`,
      ], list: [
        `**Turns, not accounts.** The app notes who drove, how many times, with how many people. Driving gives points, riding takes some. The whole group sees the same number.`,
        `**It suggests, it does not demand.** “Perhaps it is someone else’s turn on Thursday.” People without a car are not at fault.`,
        `**A reward remains possible,** if the company decides on one: a reserved place, a priority, a thank-you.`,
        `**A payment changes the nature of the project.** Taking CIB or Edahabia cards is technically feasible: see [integrating online payment](${L.paiement}). Plan it later, as a separate step.`,
      ], after: [
        `One sentence about the law, and it matters: paid transport of passengers has its own rules, to be checked with a lawyer before opening to the public.`,
      ] },
      { heading: 'The first week decides the year', body: [
        `You can have a good app and zero trips. Registering is not using. Here is what really helps.`,
      ], preOrdered: [
        `**Reserve the best places.** The places nearest the door are for shared cars. It is visible, it is immediate, and everyone understands without a poster.`,
        `**Start with volunteers.** Eighteen people who want it are worth more than ninety-six registered by order.`,
        `**Choose the team that starts at the same hour.** A workshop, a department, a lecture hall. The box is already full.`,
        `**Be at the gate in the first week, in the evening.** Not in an office. You will see who hesitates, who waits, and what the screen does not say.`,
        `**Stage a bad evening.** With the group’s agreement, send one car away early. If everyone gets home, tell the story. It is your best advertising.`,
      ], after: [
        `What kills a carpool is one evening without an answer. So open the service only for the hours when someone picks up the phone. **A small service that is always true beats a large one that is often true.**`,
      ] },
      { heading: 'AI: it reads, it suggests, it does not choose for you', body: [
        `AI can save time here, as long as it stays in its place.`,
      ], list: [
        `**Reading a timetable written or spoken the way people talk.** “I finish at 16:30 except Tuesday.” In French, Arabic or darja, typed or dictated. The AI fills in the grid, the person reads it and confirms.`,
        `**Proposing groups.** When a hundred people change shifts, it prepares possible crews, which people accept or not.`,
        `**Spotting a trip that will end badly.** A meeting added at 16:00, someone who leaves early every Wednesday, a box with only one car left. It warns before the evening.`,
        `**Summarising the reports** for the person who reads them, without deciding for them.`,
      ], after: [
        `**What it must not do:** put two people together without their consent, give someone a score, guess why a woman refused a trip, or pass a habit on to the employer. See [adding AI to an app](${L.iaapp}) and [our work on AI](${L.ai}).`,
      ] },
      { heading: 'Four numbers to look at every week', body: [
        `The number of people registered is reassuring and says nothing. These four tell you whether the service is alive.`,
      ], preOrdered: [
        `**Shared trips kept to the end, out of trips planned.** There and back. A morning without its evening counts as a failure.`,
        `**Evenings without a solution.** The target is zero. At the first one, stop registering people and find out why.`,
        `**Cars in the car park.** Count them at the same hour, on three days before opening, then every week. In the example, we start from 62 and aim for 50 or fewer.`,
        `**People still sharing after six weeks.** The first two weeks measure curiosity. The sixth measures habit.`,
      ], after: [
        `Before starting, write down the result that would make you stop. If every evening is solved and nobody stays, the way home was not the problem. Go and ask people, at the gate.`,
      ] },
      { heading: 'One company, one zone, or a service for all', body: [
        `Your neighbour across the road has the same full car park. The idea comes quickly: share the company carpooling platform with them, or sell it to others.`,
      ], list: [
        `**Each company’s data stays separate.** An employee of one must never appear in the other’s search by accident. This can be tested, with two accounts and some ill will.`,
        `**A zone opens by agreement, not by default.** Both companies say yes. Then each person chooses: “my colleagues only”, or “the zone as well”.`,
        `**Who answers in the evening when the car belongs to one and the passenger to the other?** Write it down before opening.`,
        `**To each their own rules.** Their hours, their reserved places, their emergency number, their language.`,
      ], after: [
        `Company carpooling software rented to many clients is a SaaS, so a second project. Plan the separation from the first day, even for one site: see [a SaaS with properly separated clients](${L.multi}) and [fifteen SaaS ideas to test](${L.saas}).`,
      ] },
      { heading: 'Building by proofs: one site, one shift, two areas', body: [
        `Carpooling app development does not begin with a map. Each step ends with something you can check yourself.`,
      ], preOrdered: [
        `**The count.** Proof: a sheet with your areas and hours, and at least two boxes of at least eight people.`,
        `**The first proof, for real.** One site, one shift, two areas, two weeks, evenings included. Proof: zero people at the gate without an answer.`,
        `**The bad evening.** Proof: a car cancelled at 15:10 in front of you, and everyone concerned has a seat or a number to call.`,
        `**The bad signal.** Proof: with the phone in flight mode, the trip opens, and the message leaves again only once.`,
        `**The rights.** Proof: with an employer account, you search for a name and you do not find it.`,
        `**The rotating teams.** Proof: the rota changes, and the groups follow.`,
        `**One more box,** then another. Only then the zone, or the trips between cities.`,
      ], after: [
        `For a project between cities, replace the first proof: a single line, ten trips, and no seat sold twice on the same segment. **If the first proof fails, you have learned the most important thing with the least code.**`,
      ] },
      { heading: 'What the app is made of', body: [
        `You do not need to be a technician to understand an offer. Here are the parts, and what each one is for.`,
      ], list: [
        `**An iPhone and Android app.** One code base for both is often reasonable here: [Flutter or React Native](${L.flutter}). Showing the current trip on the locked screen takes a little work specific to each phone: see [creating an iPhone app](${L.iphone}).`,
        `**A website for the person in charge.** The totals, the rules, the reserved places, the reports.`,
        `**A map and a road-time calculation.** The open data of OpenStreetMap can be used, provided [the source and the licence are credited](${L.osm}). A paid maps service is the other choice.`,
        `**A server** that keeps the seats, decides who may see what and sends messages again.`,
        `**A record of promises.** Who was confirmed, at what minute, in which car. On the day of a dispute, it answers for you.`,
      ] },
      { heading: 'To pass on to your IT person', body: [
        `Eight concrete points, to read before accepting a technical proposal.`,
      ], list: [
        `**Sorting by distance in the database.** PostGIS can find the points within a radius, with an index. That is the rough sort, before any road calculation.`,
        `**A matrix of times, computed at night.** OSRM, open source and built on OpenStreetMap, gives [the duration of the fastest route between all pairs of points](${L.osrm}). Valhalla or a paid service does the same job. During the day, you read the result.`,
        `**The inventory by segment, in a single transaction.** Lock the rows of the trip, check every segment, write everything or nothing. PostgreSQL makes [other writes to the locked rows](${L.pglock}) wait until the end.`,
        `**A holding time kept on the server,** never on the phone.`,
        `**Notifications with a second channel.** No sign of reading after a few minutes, then an SMS. A unique key prevents the duplicate.`,
        `**Rights checked on the server, at every read.** The employer account has no route to the names. So there is nothing to hide on the screen.`,
        `**A journal that is never rewritten.** Every confirmation, every cancellation, every fallback offered is a new line.`,
        `**Scheduled erasure of positions.** A task deletes them after arrival, and an alert sounds if it does not run.`,
      ] },
      { heading: 'The one-page brief, to copy', body: [
        `Fill in these lines and send the same page to every company. The answers will become comparable.`,
      ], preOrdered: [
        `**For whom:** one site, a zone, a campus, or the public between two cities.`,
        `**Your numbers today:** people, cars, places, cars outside.`,
        `**Your fullest box:** which area, which hour, how many people.`,
        `**The real hours,** with rotating teams and unplanned departures.`,
        `**Your fallback order for the evening,** and the name of the person who picks up.`,
        `**What the employer will see,** and what they will never see.`,
        `**Women’s choices,** reviewed by women from the site.`,
        `**The languages:** Arabic, French, and darja for what is dictated.`,
        `**What exists already:** rota, badge, directory.`,
        `**The first proof you ask for:** one site, one shift, two areas, two weeks, evenings included.`,
        `**What you do not want at the start:** payment, a moving map, three cities.`,
      ], after: [
        `To compare the offers line by line afterwards, see [the specification and three quotes](${L.cahier}).`,
      ] },
      { heading: 'The best companies to build a carpooling app in Algeria', body: [
        `This page ranks nobody. And let us be clear: **we have not checked which of these companies have already built a carpooling app.** Here are lists with their sources, so that you know who to call and who to ask for a demonstration.`,
      ], list: [
        `**To see the transport services that already exist:** the [transport apps in Algeria](${L.transport}) and the [taxi and ride-hailing apps](${L.taxi}). Look at them before you build.`,
        `**For an iPhone and Android app:** the [app development companies](${L.topApp}).`,
        `**For a tool connected to your rota and your badges:** [custom software development](${L.surMesure}).`,
        `**For a service rented to several companies:** [SaaS development](${L.saasList}).`,
        `**For reading timetables in darja:** the [AI companies](${L.iaList}).`,
      ], after: [
        `Then ask each of them these seven questions, and ask us too.`,
      ], ordered: [
        `**“Cancel the evening car in front of me. What does the passenger see, and at what minute?”**`,
        `**“Three seats, one person gets out at Bouira. Who can still book?”**`,
        `**“Two people tap the last seat at the same time. Show me.”**`,
        `**“Log in as the employer, and search for a name.”**`,
        `**“When do you ask for the position, and when does it stop?”**`,
        `**“A woman chooses to travel with women only. What happens to that choice in the fallback car?”**`,
        `**“With my numbers, how many boxes will have two cars?”** If the answer is zero, a good company will tell you before you sign.`,
      ] },
      { heading: 'Symloop: let us start with your fullest box', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `With us, this is what you receive.`,
      ], list: [
        `**A written scope before starting:** your areas, your hours, the fallback order for the evening, what the employer will not see.`,
        `**A demonstration every two weeks.** Ask us to play a bad evening in it.`,
        `**The code and the accounts in your name.** If you want another rule, on the data for example, have it written in the scope.`,
        `**A private AI if the project needs one,** on your servers or in Europe.`,
        `**A 5.0 rating on Clutch,** which you can read for yourself.`,
      ], after: [
        `See our work on [mobile apps](${L.mobile}) and [software development](${L.soft}). Then [write to us](${L.contact}) with four numbers: your people, your cars, your places, and your fullest box. If a group chat is enough, we will tell you.`,
      ] },
      { heading: 'Your questions about carpooling', faq: [
        { q: 'Is there a free carpooling app in Algeria?', a: `To find a one-off ride, look first at existing services and local groups: they are often enough. You build your own when trips must be kept for colleagues, when the way home must be guaranteed, when teams rotate, or when some data should not be handed to a public group.` },
        { q: 'How many people does a company carpool need?', a: `Fewer than you think, if they are in the right place. Two cars of four in one box take eight people from the same area, at the same hour. With two areas and one hour, sixteen are enough in our example. With twelve boxes, it takes 96.` },
        { q: 'What happens if the driver leaves early?', a: `They tap one button, and every passenger knows in the same minute. The app offers the other cars from the area, then those from the next area. If there are none, a car decided by the company takes over. Last of all, a number that someone answers.` },
        { q: 'Is carpooling safe for women?', a: `No app can promise zero risk. It can give real choices: travelling with women only, in the evening and in the fallback car too, refusing without a reason, waiting in a public, well-lit place, sharing the trip with a relative, blocking and reporting. And a person must read the reports.` },
        { q: 'Does the employer see who travels with whom?', a: `No, if the app is well built. They read totals: shared cars, free places, evenings without a solution. The names are not sent to them at all. And when a group is too small, even the total is hidden, because one could guess.` },
        { q: 'Does the GPS have to stay on all day?', a: `No. The position is used between departure and arrival, then it stops and is erased. The app asks for it when someone taps “I am leaving”. A few points are enough to announce an arrival, which spares the battery. Without a position, the “I am here” messages do the work.` },
        { q: 'How can colleagues share the costs?', a: `The simplest way is to count turns. The app notes who drove and suggests that someone else takes the next one, with no amounts at all. If you are considering payment between people, or opening to the public, check the rules with a lawyer first.` },
        { q: 'Does the app work on iPhone and Android?', a: `Yes, and both are needed, because one car mixes phones. A single code base can serve both, with a few parts written separately for the position and the locked screen. People without a smartphone can receive the essentials by SMS.` },
        { q: 'Can it be in Arabic, French and darja?', a: `Yes. Arabic is planned from the first screen, because everything is mirrored except hours and digits. Darja is mostly useful for voice: “nkemmel f rab3a w noss, sauf mardi” becomes a timetable, which the person reads before confirming.` },
        { q: 'What happens on the road without a signal?', a: `The trip, the meeting points and the numbers are kept on the phone. Ready messages wait, leave as soon as the signal returns, and arrive only once. The screen says clearly when a message has not left yet. An SMS can serve as a second channel.` },
        { q: 'Company carpooling or trips between cities: where to start?', a: `If you have a site, start with it: people come back tomorrow and the proof is quick. Between cities, you must check strangers and sell seats by segment. In that case, start with a single line, and fill it before you open a second one.` },
        { q: 'What should we prepare before contacting a company?', a: `A sheet with areas and hours, the number of cars and places, your rotating teams, and above all the answer to this question: who picks up in the evening? Add what the employer must not see. The rest can be written together.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'One failed evening wipes out twenty good mornings.' },
      { after: 8, text: 'Always ask to see the bad evening.' },
      { after: 15, text: 'The employer has everything they need to decide, and nothing to watch people with.' },
    ],
    cta: { eyebrow: 'One site, one shift, two areas', title: 'Tonight, if a car leaves early, who will know in time?', body: 'Send us four numbers: your people, your cars, your places, and how many live in the same area at the same hour. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: '/blog/application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque/', kind: 'Car parks', name: 'Parking app: spaces, barrier and exit' },
      { href: L.briques, kind: 'Founders', name: 'An app like Uber or Yango: the building blocks' },
      { href: L.voyageurs, kind: 'Transport', name: 'Passenger carrier: tickets, cash desk, parcels' },
      { href: L.planning, kind: 'Teams', name: 'Planning: who works tomorrow?' },
      { href: L.creneau, kind: 'Booking', name: 'The same slot booked twice' },
      { href: L.relation, kind: 'Platform', name: 'Matching platforms: density first' },
      { href: L.notif, kind: 'Mobile', name: 'Push, SMS, WhatsApp: which channel to choose' },
    ] },
  },
  ar: {
    kind: 'مشاركة السيارات · شركة، جامعة، بين المدن · الجزائر · 2027',
    title: 'تطبيق مشاركة السيارات في الجزائر (2027): إنشاء تطبيق يعرف فيه كل شخص منذ الصباح كيف سيعود مساءً',
    dek: 'وضع زميلين في السيارة نفسها صباحاً أمر سهل. لكن مشاركة السيارات تنكسر في المساء، حين تغادر السيارة باكراً، أو يطول اجتماع، أو ينتظر أحدهم أمام البوابة. هنا نشرح متى يستحق التطبيق أن يُبنى لشركة أو جامعة أو لرحلات بين الولايات، وكيف يُنجز العمل.',
    publishedAt: 'ديسمبر 2026', readTime: '26 دقيقة قراءة', author: 'Symloop', about: ['تطبيق مشاركة السيارات', 'تطبيق مشاركة الرحلات', 'تطبيق النقل التشاركي', 'مشاركة السيارة بين الزملاء', 'تطوير تطبيق مشاركة السيارات', 'النقل التشاركي في الشركات', 'مشاركة الرحلات بين الولايات', 'منصة مشاركة السيارات للشركات', 'إنشاء تطبيق مشاركة السيارات في الجزائر', 'موقف سيارات الشركة'],
    intro: [
      `**تطبيق مشاركة السيارات يستحق أن يُبنى حين يضمن العودة في المساء، لا حين يعرض سيارات على خريطة.** لا أحد يسأل «كيف سأصل؟». الناس يسألون «وماذا لو علقتُ هناك؟». ومن هذا السؤال تنطلق الصفحة كلها.`,
      `تديرون الموارد البشرية أو الوسائل العامة أو موقعاً كاملاً: مصنعاً، أو مستشفى، أو جامعة، أو منطقة نشاط. الموقف يفيض، وزملاء يسكنون متجاورين لا يعرفون ذلك. أو لديكم فكرة لمشاركة الرحلات بين المدن. أو تنقلون الناس أصلاً ومقاعدكم نصف فارغة. هذه الصفحة لكم.`,
      `**إن كنتم تبحثون فقط عن رحلة، أو عن تطبيق مجاني للتنزيل، فلن تفيدكم هذه الصفحة:** فهي تشرح كيف يُبنى لكم تطبيق. الموقع والسيارة والأشخاص في المثال مخترعون من أجل الحساب. أما الصفحات الرسمية المذكورة فقُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'الثلاثاء، 16:35: تنتظر أمام البوابة، والسيارة غادرت', body: [
        `صباح الثلاثاء سار كل شيء كما يجب. سيارة واحدة، وثلاثة زملاء من الحي نفسه، ووصول في الموعد. عند 15:10 يُستدعى من يقود السيارة إلى مكان آخر. يُخبر مسؤوله، ويأخذ مفاتيحه، ويغادر. ثم يتذكّر ركابه وهو على الطريق، بعد فوات الأوان.`,
        `تنتهي الراكبة رقم 7 من عملها عند 16:30. وعند 16:35 تقف أمام البوابة. تنظر إلى الموقف، ثم إلى هاتفها. لا شيء. تكتب في المجموعة. يجيبها ثلاثة أشخاص: «آسف، غادرتُ». وحافلتها تمرّ بعيداً من هناك، والجو بدأ يبرد.`,
        `في النهاية تصل إلى بيتها. لكنها يوم الأربعاء تأخذ سيارتها من جديد. والخميس أيضاً. **مساء فاشل واحد يمحو عشرين صباحاً ناجحاً.** وتحكي القصة وقت الغداء لأربعة أشخاص كانوا ما زالوا متردّدين.`,
        `ليست هذه مشكلة خريطة، ولا مشكلة نية. عند 15:11 كان في سيارتين أخريين مكان لها. **لم يكن أحد يعرف ذلك، ولم يكن أحد مكلّفاً بأن يعرفه.** وهذا بالضبط عمل التطبيق.`,
      ] },
      { heading: 'الصباح بالأرقام: 62 سيارة و50 مكاناً', body: [
        `لنبقَ في هذا الموقع. يعمل فيه 96 شخصاً. يصل 62 منهم بالسيارة، كل واحد وحده. أما الـ34 الآخرون فيأتون مشياً أو بالحافلة أو يوصلهم أحد: 62 + 34 = 96. وفي الموقف 50 مكاناً. فتبقى خارجاً على حافة الطريق كل يوم 62 − 50 = 12 سيارة.`,
        `كثير من المديرين يفكّرون عندها في توسيع الموقف. انظروا أولاً كم سيارة يجب أن تغيّر عادتها. **حرّكوا المؤشّر حتى الرقم الذي يُفرغ الطريق.**`,
      ], visual: 'tapis', after: [
        `**الرقم هو ستة.** ستة أشخاص يقودون، ويأخذ كل واحد منهم زميلين كانا يقودان وحدهما. فتبقى اثنتا عشرة سيارة في البيت: 62 − 12 = 50. الطريق فارغ والموقف ممتلئ تماماً.`,
        `فأنتم لستم مطالبين بإقناع 62 شخصاً. أمامكم ثمانية عشر شخصاً يجب أن تخدموهم جيداً: ستة يقودون واثنا عشر يركبون. **مشاركة السيارة بين الزملاء لا تحتاج إلى إجماع. تحتاج إلى مجموعة صغيرة لا يخيب أملها أبداً.**`,
        `«ممتلئ تماماً» وضع هشّ: زائر واحد، ويمتلئ الطريق من جديد. اطلبوا سيارة مشترَكة أو سيارتين زيادة. فمع ثماني سيارات تصل 62 − 16 = 46 سيارة، وتبقى أربعة أماكن شاغرة.`,
      ] },
      { heading: 'ما هو تطبيق مشاركة السيارات؟ كلمة واحدة لأربعة منتجات', body: [
        `**تطبيق مشاركة السيارات يجمع أشخاصاً يقطعون الطريق نفسه أصلاً، ويحجز لهم مقعداً، ويضمن لهم طريقاً للعودة.** السيارة كانت ستسير على أي حال. وهذا ما يميّزها عن سيارة الأجرة.`,
        `ومع ذلك تدلّ الكلمة نفسها على أربعة مشاريع مختلفة. حدّدوا مشروعكم قبل طلب عرض السعر.`,
      ], list: [
        `**زملاء موقع واحد.** يعرف الناس بعضهم قليلاً، والمواعيد تتكرّر، وصاحب العمل يستطيع حجز أماكن في الموقف. هذا هو النقل التشاركي في الشركات، وهو الأسهل نجاحاً. ابدؤوا من هنا إن كنتم مسؤولين عن موقع أو عن الموارد البشرية.`,
        `**عدة شركات في منطقة واحدة، أو جامعة.** عدد أكبر، أي سيارات ممكنة أكثر. لكن الأشخاص لا يعرف بعضهم بعضاً. يجب إثبات أن كل واحد ينتمي فعلاً إلى المنطقة، والاتفاق على من يجيب مساءً.`,
        `**رحلات بين المدن، مفتوحة للجميع.** يسافر الشخص من الجزائر إلى سطيف مرة واحدة مع غرباء. كل شيء يقوم على التحقق من الهوية، وعلى مقاعد تُحجز لكل مقطع من الطريق، وعلى الثقة. هذا مشروع المؤسسين والمتعاملين.`,
        `**سيارة مع شخص يتقاضى أجراً ليقودها.** لم يعد هذا مشاركة سيارات، بل نقلاً عند الطلب، وهو مهنة أخرى. انظروا صفحتنا عن [ما يعادل أوبر أو بلابلاكار](${L.uber}).`,
      ], after: [
        `وإن كنتم تبيعون تذاكر حافلات، فالحاجة مختلفة أيضاً: انظروا [تذاكر ناقل المسافرين](${L.voyageurs}). وإن كانت فكرتكم تمزج عدة نماذج معروفة، فابدؤوا من [اللبنات التي يتكوّن منها تطبيق مثل أوبر أو يانغو](${L.briques}).`,
      ] },
      { heading: 'متى تحتفظون بمالكم ووقتكم', body: [
        `التطبيق لا يصنع جيراناً. هذه هي الحالات التي سنقول لكم فيها ألا تبنوا شيئاً.`,
      ], list: [
        `**عشرون شخصاً يعرف بعضهم بعضاً، ومجموعة محادثة تعمل.** يأتي الجواب في دقيقتين، وهناك دائماً من يساعد. احتفظوا بها. التطبيق سيكون أسوأ منها.`,
        `**لا أحد يسكن قرب أحد.** أربعون موظفاً من أربعين مكاناً لا يملؤون سيارة واحدة.`,
        `**لكل واحد ساعاته.** إن انتهى الأول عند 15:00، والثاني عند 17:20، والثالث «حين ينتهي العمل»، فستتقاسمون الصباحات وتخسرون الأمسيات.`,
        `**تريدون قائمة فقط.** لمعرفة من يسكن أين مرة واحدة، تكفي استمارة وخريطة. افعلوها هذا الشهر من دوننا.`,
        `**لا أحد يريد أن يجيب مساءً.** من دون رقم يردّ عليه إنسان، سيَعِد التطبيق بما لن تفوا به.`,
      ], after: [
        `**العلامة الجيدة في مكان آخر:** أشخاص يحاولون منذ الآن مشاركة سياراتهم، وينجحون صباحاً، ثم يتخلّون عن ذلك بسبب المساء.`,
      ] },
      { heading: 'العدّ الذي يسبق أول سطر من البرنامج', body: [
        `انسوا عدد الموظفين. شيء واحد يهمّ: كم شخصاً يجمعهم حيّ واحد وساعة واحدة معاً. هذا ما يُسمّى الكثافة.`,
        `فكّروا في علبة الأشكال التي يلعب بها الأطفال. كل خانة هي حيّ في ساعة معيّنة. لا تنطلق السيارة إلا إذا كان في خانتها أربعة أشخاص. ولا يوجد بديل في المساء إلا إذا كان في الخانة سيارتان. **غيّروا عدد المسجّلين، وهم موزّعون بالتساوي بين الخانات.**`,
      ], visual: 'boite', after: [
        `قاعدة المثال بسيطة: يُوزَّع الجميع بأكبر قدر ممكن من التساوي. مع أربعة أحياء وثلاث ساعات تكون الخانات 4 × 3 = 12. فيلزم 8 × 12 = 96 شخصاً حتى تكون في كل خانة سيارتان. وهذا هو الموقع كله. أما مع حيّين وساعة واحدة، فيكفي 8 × 2 = 16 شخصاً.`,
        `**تقليل الأحياء أفضل من زيادة المسجّلين.** لذلك لا يُطلق أحد «مشاركة السيارات في الجزائر» دفعة واحدة. نطلق موقعاً واحداً، وحيّين، وساعة أو ساعتين للانطلاق. ثم نضيف خانة حين تصمد السابقة وحدها.`,
        `في الواقع لا يتوزّع الناس بالتساوي. وهذا خبر سار: عندكم بالتأكيد خانة أكثر امتلاءً من غيرها. ابحثوا عنها بورقة وثلاثة أعمدة: الحي، وساعة الوصول، وساعة المغادرة. والمنصة المفتوحة للجمهور تواجه المشكلة نفسها على نطاق أوسع، كما نشرح في [إنشاء منصة ربط](${L.relation}).`,
      ] },
      { heading: 'ما يسأل عنه التطبيق، وما لا يسأل عنه', body: [
        `التسجيل يتّسع في شاشة واحدة. وكل سؤال زائد يجعل أحدهم ينصرف.`,
      ], preOrdered: [
        `**الحي، لا العنوان.** «قرب المسجد»، «عند الدوّار الشرقي». هذا يكفي لإيجاد مجموعة، ولا يعرف أحد أين تنامون.`,
        `**الأيام والساعات المعتادة.** من الأحد إلى الخميس، من 8:00 إلى 16:30، ما عدا الثلاثاء. ساعة العودة إلزامية. فساعة الوصول وحدها لا تفيد في شيء.`,
        `**القيادة أو الركوب أو كلاهما.** كثيرون يقبلون القيادة يومين في الأسبوع، لا خمسة.`,
        `**الانعطاف المقبول.** «خمس دقائق إضافية»، «عشر دقائق»، «لا شيء». من يقود هو من يحدّده، والتطبيق يحترمه من دون إلحاح.`,
        `**تفضيل في الصحبة،** مثل السفر بين النساء فقط. لا يظهر في أي مكان، بل يصفّي الاقتراحات فحسب.`,
      ], after: [
        `ولا يسأل في اليوم الأول عن نوع السيارة، ولا عن صورة، ولا عن سبب تأخّر. يأتي ذلك لاحقاً إن كان مفيداً.`,
      ] },
      { heading: 'التقريب بين رحلتين: المهم هو الطريق، لا الخط على الخريطة', body: [
        `قد يفصل بين بيتين متباعدين بكيلومتر واحد وادٍ، أو طريق سريع بلا مخرج، أو شارع باتجاه واحد. بالخط المستقيم هما جاران. وبالسيارة ليسا كذلك.`,
      ], list: [
        `**أولاً فرز سريع.** يُبقي التطبيق على من حيّهم قريب وساعاتهم متوافقة. إنه سريع، ويستبعد الجميع تقريباً.`,
        `**ثم الوقت الحقيقي على الطريق.** لمن بقوا، تُحسب مدة الرحلة مع الانعطاف ومن دونه. ثم يُقارَن الفرق بما يقبله من يقود السيارة.`,
        `**نقطة لقاء على الطريق الرئيسي.** لا من باب إلى باب. محطة، أو صيدلية، أو موقف حافلات مضاء، حيث يمكن التوقف بأمان. ثلاث دقائق مشياً توفّر عشر دقائق في الأزقة، ويبقى العنوان خاصاً.`,
        `**الفريق نفسه طوال أسابيع.** الاقتراح الجيد يُقدَّم مرة واحدة. لا يعيد التطبيق البحث كل صباح. يجب أن ينام الناس من دون أن يتساءلوا مع من سيذهبون غداً.`,
        `**اقتراحان أو ثلاثة، مع السبب.** «الدوّار نفسه، الساعة نفسها، انعطاف بأربع دقائق.» قائمة من عشرين اسماً لا تساعد أحداً.`,
      ], after: [
        `ويبقى الاقتراح اقتراحاً. الطرفان يقولان نعم. والرفض بلمسة واحدة بلا تفسير، ولا يقرأ الطرف الآخر سوى «لم تعد هذه الرحلة متاحة».`,
      ] },
      { heading: 'المناوبات الثلاث والفرق التي تتناوب', body: [
        `في المصنع أو المستشفى أو مركز الاتصال، تتغيّر ساعة المغادرة كل أسبوع. والمجموعة التي تشكّلت يوم الاثنين لا تصلح للاثنين التالي. هنا تستسلم الجداول المشتركة.`,
      ], list: [
        `**المجموعة تتبع الفريق، لا الشخص.** إذا انتقل الفريق «ب» من الصباح إلى ما بعد الظهر، تنتقل معه مشاركة السيارات، ولا يعيد أحد إدخال شيء.`,
        `**جدول المناوبات هو المصدر.** يقرأ التطبيق من يعمل ومتى، ويُنبّه حين يكسر تبادل مناوبة سيارةً قائمة. انظروا [تخطيط الفرق](${L.planning}).`,
        `**قد يؤكّد جهاز الحضور وجود شخص، لكنه لا يراقب رحلة أبداً.** معرفة أن من يقود غائب هذا الصباح تسمح بإخبار الركاب باكراً. ولا يجب أن ينتقل بين النظامين أكثر من ذلك. انظروا [جهاز البصمة وساعات الحضور](${L.pointeuse}).`,
        `**لليل قواعده.** عند 22:00 تقلّ السيارات وتقلّ الخيارات. في هذه المناوبة يجب أن يُقرَّر البديل قبل الرحلة الأولى، لا في المساء نفسه.`,
      ] },
      { heading: 'العودة تُحجز في الصباح', body: [
        `هنا قلب المنتج. حين تقبل الراكبة رقم 7 سيارة الصباح، يحجز لها التطبيق في الوقت نفسه سيارة للمساء. ثم يحتفظ بالسيارات الأخرى الممكنة. **اختاروا ما يحدث هذا الثلاثاء، وانظروا كيف تعود.**`,
      ], visual: 'portail', after: [
        `في الحالة الأولى يضغط من يقود السيارة على «سأغادر باكراً» عند 15:10. وعند 15:11 ترى الراكبة رقم 7 سيارتين أخريين، تغادران عند 16:45 وعند 16:55. لمسة واحدة، ويصبح المقعد لها. ومن دون التطبيق كانت ستكتشف الأمر أمام البوابة عند 16:35، أي بعد 84 دقيقة.`,
        `**هذه الـ84 دقيقة هي كل الفرق بين تغيير بسيط في الخطة ومساء سيئ.** لم يفعل التطبيق شيئاً خارقاً. لقد طرح السؤال حين كانت الأجوبة ما زالت موجودة.`,
        `وانظروا أيضاً إلى الحالة التي يسير فيها كل شيء جيداً. هناك يشبه التطبيق مجموعة محادثة. لذلك لا تثبت العروض الناجحة شيئاً. **اطلبوا دائماً أن تروا المساء السيئ.**`,
      ] },
      { heading: 'من يُخبر من، وبأي ترتيب نبحث', body: [
        `البديل المرتجل يعتمد على الحظ. أما البديل المكتوب فيعمل حتى يوم تكونون في عطلة. هذا ترتيب تناقشونه مع شركتكم.`,
      ], preOrdered: [
        `**سيارة من الحي نفسه،** في حدود ساعة من موعد المغادرة. يقترحها التطبيق وحده.`,
        `**سيارة من حيّ مجاور،** مع نقطة لقاء على الطريق الرئيسي المشترك.`,
        `**سيارة تقرّرها الشركة:** سيارة مصلحة، أو سيارة أجرة، أو زميل مناوب. يوافق عليها شخص بلمسة. والقاعدة تحدّد من هو، وحتى أي ساعة.`,
        `**شخص يُتصل به.** رقم وإنسان، في كل مساء يعمل فيه التطبيق. نادراً ما يُستعمل. لكن وجوده يطمئن الجميع.`,
      ], after: [
        `من يُخبَر؟ الركاب أولاً، كلهم، في الدقيقة نفسها. ثم من عُرضت سيارته، فقط حين يختارها أحد. ثم الشخص المناوب، فقط إذا فشل الجوابان الأولان. **أما المسؤول المباشر فلا، أبداً:** مغادرة عند 15:10 تخصّ العمل، لا مشاركة السيارات.`,
        `الرسالة المهمة لا تعتمد على قناة واحدة. إذا لم يُفتح الإشعار بعد دقائق، تُرسَل رسالة نصية. انظروا [أي قناة لأي رسالة](${L.notif}).`,
      ] },
      { heading: 'بين مدينتين، يُحجز المقعد مقطعاً مقطعاً', body: [
        `لننتقل إلى المشروع الآخر. تنطلق سيارة من الجزائر إلى سطيف عبر البويرة وبرج بوعريريج. فيها ثلاثة مقاعد شاغرة. الفكرة الأولى هي عدّاد: «3 مقاعد». وكل حجز يُنقص منه واحداً. هذا بسيط، وهذا خطأ.`,
        `ينزل أحدهم في البويرة. فيبقى مقعده فارغاً في مقطعين من ثلاثة، والعدّاد ما زال يقول «ممتلئ». **ضعوا العلامة على الطلبات بترتيب وصولها، وانظروا إلى المقاعد الثلاثة.**`,
      ], visual: 'route', after: [
        `مع الطلبات الستة، يقبل الحساب لكل مقطع خمسة طلبات على ثلاثة مقاعد: 1 و2 و3 و4 و6. وينتظر الطلب رقم 5، لأن بين البويرة والبرج ثلاثة أشخاص أصلاً. أما عدّاد «3 مقاعد» فيتوقف عند ثلاثة أشخاص. ويرفض طلبين خطأً: رقم 4 ورقم 6.`,
        `فيظنّ البعض أنه يصلحه هكذا: «لنُعِد المقعد حين ينزل أحد». والنتيجة أسوأ. فهذا العدّاد ينسى أين يفرغ المقعد. يقبل الجميع، ويصبح بين البويرة والبرج أربعة أشخاص على ثلاثة مقاعد. **العدّاد الذي يرفض يخسر زبوناً. والعدّاد الذي يكذب يترك شخصاً على حافة الطريق.**`,
        `الحل الصحيح في جملة واحدة: ثلاثة مقاعد في ثلاثة مقاطع تعطي 3 × 3 = 9 خانات تُملأ، ونتحقق من كل خانات الرحلة قبل أن نقول نعم.`,
      ] },
      { heading: 'حجز، تأكيد، إلغاء: حياة مقعد', body: [
        `يضغط شخصان على المقعد الأخير في الثانية نفسها. يجب أن يحصل عليه واحد فقط، وأن يعرف الآخر ذلك فوراً. إنها مشكلة [الموعد المحجوز مرتين](${L.creneau}) نفسها.`,
      ], list: [
        `**يُمسَك المقعد بضع دقائق** ريثما يجيب من يقود السيارة. تعرض الشاشة الوقت المتبقي. وبعده يتحرّر المقعد وحده.`,
        `**تأكيد واحد في كل مرة.** الطلبات على السيارة نفسها تمرّ واحداً بعد الآخر، لا معاً أبداً.`,
        `**الإلغاء يحرّر مقاطعه، لا «مقعداً».** يُخبَر أول شخص في الانتظار تتّسع رحلته لهذه المقاطع، ولديه بضع دقائق ليجيب.`,
        `**السيارة تتغيّر.** السيارة ذات المقاعد الأربعة عند الميكانيكي، والبديلة فيها ثلاثة. لا يختار التطبيق في صمت من يبقى. يسأل من يقود، ثم يُخبر من بقي بلا مقعد ويقترح عليه حلاً آخر.`,
        `**يُسجَّل الغياب بلا ضجة.** «لا أحد في نقطة اللقاء عند 7:10.» مرة واحدة، هذا يحدث. وإذا تكرّر، يتحدث أحدهم مع الشخص المعني.`,
      ] },
      { heading: 'رحلة كل يوم، أو سفر يوم جمعة', body: [
        `مشاركة السيارة إلى العمل ومشاركة الرحلات بين المدن تتشابهان على الورق. وفي الاستعمال يفرّق بينهما كل شيء. اختاروا أيهما تبنون أولاً.`,
      ], list: [
        `**في العمل نحجز عادة.** من الأحد إلى الخميس، الفريق نفسه. والاستثناء هو الغياب: «ليس غداً». زر واحد في الليلة السابقة.`,
        `**بين المدن نحجز تاريخاً.** يجب البحث، والمقارنة، وقراءة ملف، وطرح سؤال. والرحلة لا تحدث إلا مرة واحدة.`,
        `**في العمل، العودة شأن التطبيق.** أما بين المدن فالعودة رحلة أخرى، في يوم آخر، بسيارة أخرى. يقترح التطبيق حجزها في اللحظة نفسها، من دون أن يضمنها.`,
        `**في العمل نلتقي غداً من جديد.** والتصرّف غير اللائق يُحلّ. أما بين الغرباء فلا تحمي إلا القواعد والتحقق.`,
        `**الأيام الخاصة تغيّر كل شيء.** ليلة العيد، والعطل، والدخول المدرسي، والمباريات: بين المدن يأتي الطلب دفعة واحدة. ورمضان يغيّر مواعيد المغادرة مساءً للجميع.`,
      ], after: [
        `إن كنتم تستغلّون خطوطاً أو حافلات نقل عمال، فانظروا أولاً إلى مقاعدكم الفارغة في كل مقطع، خلال أسبوع حقيقي. عندها تعرفون هل يجب أن تبيعوا أكثر، أم أن تعدّوا بدقة فقط.`,
      ] },
      { heading: 'أن تعرفوا مع من تركبون', body: [
        `لا أحد يركب مع «المستخدم 4512». ولا أحد يريد أن يُري بطاقة هويته لعشرة غرباء. الثقة تُضبط بين هذين الطرفين.`,
      ], list: [
        `**بين الزملاء، الدليل مهني.** بريد إلكتروني للشركة أو رقم الشارة، يُتحقق منه مرة واحدة. وحين يغادر الشخص الشركة، يتوقف دخوله.`,
        `**للجمهور، هوية يُتحقق منها قبل الرحلة الأولى.** يعرض التطبيق «هوية متحقَّق منها»، ولا يعرض الوثيقة أبداً. قولوا أيضاً من يتحقق، وكم تُحفظ النسخة.`,
        `**قبل الموافقة: حيّ، وساعة، وعلامات جدية.** وبعد الموافقة: الاسم الأول، ونقطة اللقاء، ووسيلة للتواصل.`,
        `**تقييمات تقول شيئاً.** «دقيق في المواعيد»، «قيادة هادئة»، «يُخبر عند التأخر». ثلاث خانات أفضل من النجوم التي يمنحها الجميع مجاملةً.`,
        `**الإبلاغ والحظر بلمستين.** يسري الحظر فوراً ولا يُعلَن عنه أبداً. وفي التطبيقات التي ينشر فيها المستخدمون أو يتبادلون محتوى، تطلب آبل [وسيلة للإبلاغ، ورداً سريعاً، وإمكانية الحظر](${L.apple}).`,
        `**إنسان يقرأ البلاغات.** له اسم وساعات عمل، وحق تعليق حساب. لا ترتيب علني، ولا قائمة «ركاب سيئين»: نحمي ولا نُهين.`,
      ] },
      { heading: 'ما ستتحقق منه النساء قبل التسجيل', body: [
        `تقرأ زميلة إعلانكم. لا تفكّر في الموقف. تتساءل من سيكون في السيارة، وأين ستنتظر، ومن سيعرف أنها ركبت. وإن لم يُجب التطبيق، فلن تطرح السؤال. لن تأتي، وهذا كل شيء.`,
      ], list: [
        `**السفر بين النساء فقط، إن اختارت ذلك.** يسري الاختيار على سيارة الصباح وسيارة المساء والسيارة البديلة. والتطبيق الذي ينساه عند 16:45 كان يكذب في الصباح.`,
        `**قول لا بلا تبرير،** ولا يرى الطرف الآخر سوى رحلة غير متاحة.`,
        `**نقطة لقاء عامة ومضاءة.** لا أمام بيتها أبداً، إلا إذا طلبت ذلك. في الشتاء يحلّ الظلام عند 17:30.`,
        `**مشاركة الرحلة مع قريب.** رابط يدوم بقدر الرحلة، فيه الساعة والموقع. وينطفئ الرابط عند الوصول.`,
        `**لا أحد يعلّق.** لا يعرض التطبيق اختيارها السفر بين النساء، لا لزملائها ولا لمسؤولها.`,
      ], after: [
        `اطلبوا من نساء يسلكن الطريق فعلاً أن يراجعن هذه الشاشات قبل النسخة الأولى. **سيجدن في عشر دقائق ما لم يره أي اجتماع.** وهذه القواعد تنفع الجميع: فالمتربّص الشاب يفضّل هو أيضاً مكاناً مضاءً.`,
      ] },
      { heading: 'الخصوصية: صاحب العمل يقرأ مجاميع، لا أسماء', body: [
        `من يعود مع من معلومة شخصية جداً. وفي الشركة سرعان ما تصبح إشاعة. لذلك تُكتب القاعدة قبل التطبيق، وتظهر على الشاشة الأولى.`,
        `**اختاروا من ينظر، وعدّوا البطاقات التي تنكشف.**`,
      ], visual: 'tuiles', after: [
        `من يبحث يرى بطاقتين من ثمانٍ. ومن يقود يرى ستاً بعد القبول. وصاحب العمل يرى صفراً. إنه يقرأ كم سيارة مشترَكة، وكم مكاناً تحرّر، وكم مساءً بقي بلا حلّ. **لديه كل ما يلزم ليقرّر، ولا شيء ليراقب.** وهناك استثناء واحد يُعلَن مسبقاً: حين يطلب أحدهم السيارة البديلة، يرى الشخص المناوب ذلك الطلب، ولا شيء غيره.`,
        `واحتياط إضافي: إذا لم يكن في حيّ سوى شخصين، يصبح المجموع اسماً. عندها لا يعرض التطبيق شيئاً عن هذه المجموعة.`,
        `بعد الرحلة يُمحى الموقع ويُغطّى رقم الهاتف. ويبقى السجل ظاهراً لركاب السيارة. ومن يغادر يجب أن يستطيع حذف حسابه: تطلب غوغل بلاي [مساراً داخل التطبيق ورابطاً على الويب](${L.playDel})، وتطلب آبل [أن يُتاح الحذف داخل التطبيق](${L.apple}). والباقي يتبع قواعد [كل تطبيق مؤمَّن جيداً](${L.secu}).`,
      ] },
      { heading: 'موقع الهاتف: أثناء الرحلة فقط', body: [
        `لا يحتاج تطبيق النقل التشاركي إلى أن يتابعكم طوال اليوم. يحتاج إلى معرفة مكان السيارة حين ينتظرها أحد. وطلب أكثر من ذلك يكلّف الكثير من الثقة.`,
      ], list: [
        `**على آيفون،** تقدّم آبل إذن «أثناء الاستخدام» على أنه الخيار المفضّل. وتنبّه وثائقها إلى أن الطلب عند فتح التطبيق، بلا صلة واضحة بوظيفة، [قد يُرفض](${L.appleLoc}).`,
        `**على أندرويد،** مشاركة الموقع لمدة محدّدة تدخل ضمن الوصول «في الواجهة». ويستمر هذا الوصول والشاشة مطفأة [إذا عرض التطبيق إشعاراً دائماً](${L.androidLoc}). وهذه هي الرحلة بالضبط: تبدأ ثم تنتهي.`,
        `**الوصول الدائم قصة أخرى.** تحصره غوغل بلاي [فيما تتطلّبه الوظيفة الأساسية للتطبيق](${L.playLoc})، بعد تصريح وشرح ظاهر على الشاشة. ومن دون موافقة قد يُوقَف تحديث التطبيق. وفي رحلة تبدأ بلمسة يمكنكم الاستغناء عنه.`,
        `**اللحظة المناسبة للطلب:** حين يضغط الشخص على «أنطلق الآن». لا عند التسجيل. وتشرح جملة واحدة السبب: «حتى يرى من ينتظرونكم السيارة وهي تقترب».`,
      ], after: [
        `وإن كان الجواب لا، يعمل التطبيق مع ذلك. يضغط الشخص على «أنا هنا»، فيعرف الآخرون. **الخريطة المتحركة راحة إضافية. أما الرسالة فهي الوظيفة.** والبطارية ستشكركم: نقطة من حين إلى آخر تكفي لقول «بعد خمس دقائق».`,
      ] },
      { heading: 'حين تختفي الشبكة بين ولايتين', body: [
        `على الطريق تأتي الشبكة وتذهب. وفي قبو المصنع أيضاً. والتطبيق الذي يعرض صفحة بيضاء في تلك اللحظة لا يفيد أحداً.`,
      ], list: [
        `**الرحلة محفوظة في الهاتف.** الساعات، ونقاط اللقاء، والأسماء الأولى، ورقم النجدة. كل ذلك يُقرأ بلا اتصال.`,
        `**جمل جاهزة بلمسة واحدة.** «أنا هنا.» «تأخّر بخمس دقائق.» «أنطلق الآن.» لا أحد يكتب وهو يقود. يعرضها التطبيق حين تتوقف السيارة.`,
        `**الرسالة التي لم تُرسَل تقول ذلك.** تبقى معلَّمة «في الانتظار»، ثم تنطلق وحدها وتصل مرة واحدة فقط. لا شيء أسوأ من أن تظنوا أنكم أخبرتم أحداً.`,
        `**الرسالة النصية قناة ثانية.** قد تصل أحياناً حيث لا يصل الإنترنت، وتظهر على شاشة مقفلة.`,
      ], after: [
        `الآلية مشروحة في [التطبيق بلا اتصال ومزامنته](${L.horsligne}). ولمحادثات جماعية حقيقية، اقرؤوا [ما يتطلّبه تطبيق محادثة](${L.chat}). لكن ابدؤوا بالجمل الجاهزة. فهي تغطي معظم ما تحتاجه الرحلة.`,
      ] },
      { heading: 'لكل واحد دوره: توازن بلا كلام عن المال', body: [
        `بعد شهر يظهر سؤال لا يجرؤ أحد على طرحه. «أنا من يقود دائماً.» تبرد المجموعة، ثم تتوقف.`,
      ], list: [
        `**أدوار، لا حسابات.** يسجّل التطبيق من قاد، وكم مرة، ومع كم شخص. القيادة تمنح نقاطاً، والركوب يأخذ منها. والمجموعة كلها ترى الرقم نفسه.`,
        `**يقترح ولا يفرض.** «ربما جاء دور شخص آخر يوم الخميس.» ومن لا يملك سيارة ليس مقصّراً.`,
        `**المكافأة ممكنة،** إن قرّرتها الشركة: مكان محجوز، أو أولوية، أو كلمة شكر.`,
        `**الدفع يغيّر طبيعة المشروع.** القبض ببطاقة CIB أو الذهبية ممكن تقنياً: انظروا [دمج الدفع الإلكتروني](${L.paiement}). لكن خطّطوا له لاحقاً، في مرحلة منفصلة.`,
      ], after: [
        `جملة واحدة عن القانون، وهي مهمة: نقل الركاب بمقابل له قواعده الخاصة، ويجب التحقق منها مع محامٍ قبل أي فتح للجمهور.`,
      ] },
      { heading: 'الأسبوع الأول يحسم السنة', body: [
        `قد يكون لديكم تطبيق جيد وصفر رحلات. التسجيل ليس استعمالاً. هذا ما يساعد حقاً.`,
      ], preOrdered: [
        `**احجزوا أفضل الأماكن.** أقرب الأماكن إلى الباب للسيارات المشترَكة. هذا مرئي وفوري، ويفهمه الجميع بلا ملصق.`,
        `**ابدؤوا بمتطوّعين.** ثمانية عشر شخصاً يريدون ذلك أفضل من ستة وتسعين سُجّلوا بأمر.`,
        `**اختاروا الفريق الذي يبدأ في الساعة نفسها.** ورشة، أو مصلحة، أو مدرّج. الخانة ممتلئة أصلاً.`,
        `**كونوا أمام البوابة في الأسبوع الأول، مساءً.** لا في مكتب. سترون من يتردّد، ومن ينتظر، وما لا تقوله الشاشة.`,
        `**اصنعوا مساءً سيئاً.** بموافقة المجموعة، اجعلوا سيارة تغادر باكراً. وإن عاد الجميع إلى بيوتهم، فاحكوا القصة. إنها أفضل دعاية لكم.`,
      ], after: [
        `ما يقتل مشاركة السيارات هو مساء واحد بلا جواب. فافتحوا الخدمة فقط في الساعات التي يردّ فيها أحد على الهاتف. **خدمة صغيرة صادقة دائماً أفضل من خدمة كبيرة صادقة غالباً.**`,
      ] },
      { heading: 'الذكاء الاصطناعي: يقرأ ويقترح، ولا يختار بدلاً منكم', body: [
        `يستطيع الذكاء الاصطناعي أن يوفّر الوقت هنا، بشرط أن يبقى في مكانه.`,
      ], list: [
        `**قراءة توقيت مكتوب أو منطوق كما يتحدث الناس.** «أنتهي عند 16:30 ما عدا الثلاثاء.» بالفرنسية أو العربية أو الدارجة، كتابةً أو صوتاً. يملأ الذكاء الاصطناعي الجدول، والشخص يراجعه ويؤكّده.`,
        `**اقتراح مجموعات.** حين يغيّر مئة شخص مناوبتهم، يحضّر فرقاً ممكنة يقبلها الأشخاص أو يرفضونها.`,
        `**اكتشاف رحلة ستنتهي بشكل سيئ.** اجتماع أُضيف عند 16:00، أو شخص يغادر باكراً كل أربعاء، أو خانة لم يبقَ فيها سوى سيارة واحدة. فيُنبّه قبل المساء.`,
        `**تلخيص البلاغات** لمن يقرؤها، من دون أن يقرّر بدلاً منه.`,
      ], after: [
        `**ما لا يجب أن يفعله:** أن يجمع شخصين بلا موافقتهما، أو يعطي أحداً علامة، أو يخمّن لماذا رفضت امرأة رحلة، أو ينقل عادة إلى صاحب العمل. انظروا [إدخال الذكاء الاصطناعي في تطبيق](${L.iaapp}) و[عملنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'أربعة أرقام تُقرأ كل أسبوع', body: [
        `عدد المسجّلين يطمئن ولا يقول شيئاً. هذه الأربعة تقول هل الخدمة حيّة.`,
      ], preOrdered: [
        `**الرحلات المشترَكة التي تمّت حتى النهاية، من الرحلات المبرمجة.** ذهاباً وإياباً. الذهاب بلا عودة يُحسب فشلاً.`,
        `**الأمسيات بلا حلّ.** الهدف صفر. عند أول واحدة، أوقفوا التسجيل وابحثوا عن السبب.`,
        `**السيارات في الموقف.** عدّوها في الساعة نفسها ثلاثة أيام قبل الافتتاح، ثم كل أسبوع. في المثال ننطلق من 62 ونستهدف 50 أو أقل.`,
        `**من ما زالوا يتشاركون بعد ستة أسابيع.** الأسبوعان الأولان يقيسان الفضول. والسادس يقيس العادة.`,
      ], after: [
        `اكتبوا قبل البدء النتيجة التي ستجعلكم تتوقفون. إن حُلّت كل الأمسيات ولم يبقَ أحد، فالمشكلة لم تكن في العودة. اذهبوا واسألوا الناس أمام البوابة.`,
      ] },
      { heading: 'شركة واحدة، أو منطقة، أو خدمة للجميع', body: [
        `جاركم المقابل عنده الموقف الممتلئ نفسه. وتأتي الفكرة بسرعة: أن تتقاسموا معه منصة مشاركة السيارات للشركات، أو تبيعوها لغيره.`,
      ], list: [
        `**تبقى بيانات كل شركة منفصلة.** لا يجب أن يظهر موظف من إحداهما في بحث الأخرى عن طريق الخطأ أبداً. وهذا يُختبر، بحسابين وقليل من سوء النية.`,
        `**المنطقة تُفتح بالاتفاق، لا تلقائياً.** الشركتان تقولان نعم. ثم يختار كل شخص: «زملائي فقط»، أو «المنطقة أيضاً».`,
        `**من يجيب مساءً حين تكون السيارة من شركة والراكبة من أخرى؟** اكتبوا ذلك قبل الافتتاح.`,
        `**لكل واحدة قواعدها.** ساعاتها، وأماكنها المحجوزة، ورقم النجدة، ولغتها.`,
      ], after: [
        `برنامج مشاركة سيارات يُؤجَّر لعدة زبائن هو SaaS، أي مشروع ثانٍ. خطّطوا للفصل منذ اليوم الأول، ولو لموقع واحد: انظروا [منصة SaaS بزبائن منفصلين جيداً](${L.multi}) و[خمس عشرة فكرة SaaS تُختبر](${L.saas}).`,
      ] },
      { heading: 'البناء بالإثبات: موقع واحد، ومناوبة واحدة، وحيّان', body: [
        `تطوير تطبيق مشاركة السيارات لا يبدأ بخريطة. كل خطوة تنتهي بشيء تستطيعون التحقق منه بأنفسكم.`,
      ], preOrdered: [
        `**العدّ.** الإثبات: ورقة فيها أحياؤكم وساعاتكم، وخانتان على الأقل في كل منهما ثمانية أشخاص على الأقل.`,
        `**الإثبات الأول، في الواقع.** موقع واحد، ومناوبة واحدة، وحيّان، وأسبوعان، والأمسيات مشمولة. الإثبات: صفر شخص أمام البوابة بلا جواب.`,
        `**المساء السيئ.** الإثبات: سيارة تُلغى أمامكم عند 15:10، ولكل المعنيين مقعد أو رقم يتصلون به.`,
        `**الشبكة السيئة.** الإثبات: الهاتف في وضع الطيران، والرحلة تُفتح، والرسالة تُرسَل من جديد مرة واحدة فقط.`,
        `**الصلاحيات.** الإثبات: تبحثون عن اسم بحساب صاحب العمل، فلا تجدونه.`,
        `**الفرق المتناوبة.** الإثبات: يتغيّر الجدول، فتتبعه المجموعات.`,
        `**خانة إضافية،** ثم أخرى. وبعدها فقط المنطقة أو الرحلات بين المدن.`,
      ], after: [
        `في مشروع بين المدن، غيّروا الإثبات الأول: خط واحد، وعشر رحلات، ولا مقعد يُباع مرتين في المقطع نفسه. **إن فشل الإثبات الأول، تكونون قد تعلّمتم الأهم بأقل قدر من البرمجة.**`,
      ] },
      { heading: 'ممّ يتكوّن التطبيق', body: [
        `لا حاجة إلى أن تكونوا تقنيين لتفهموا عرضاً. هذه هي القطع، وفائدة كل واحدة.`,
      ], list: [
        `**تطبيق لآيفون وأندرويد.** برنامج واحد للاثنين خيار معقول غالباً هنا: [Flutter أم React Native](${L.flutter}). أما إظهار الرحلة الجارية على الشاشة المقفلة فيحتاج إلى عمل خاص بكل هاتف: انظروا [إنشاء تطبيق آيفون](${L.iphone}).`,
        `**موقع ويب للشخص المسؤول.** المجاميع، والقواعد، والأماكن المحجوزة، والبلاغات.`,
        `**خريطة وحساب لوقت الطريق.** يمكن استعمال بيانات OpenStreetMap المفتوحة، بشرط [ذكر المصدر والرخصة](${L.osm}). والخيار الآخر خدمة خرائط مدفوعة.`,
        `**خادم** يحفظ المقاعد، ويقرّر من له الحق في رؤية ماذا، ويعيد إرسال الرسائل.`,
        `**سجل للوعود.** من تأكّد حجزه، وفي أي دقيقة، وفي أي سيارة. وفي يوم الخلاف يجيب بدلاً منكم.`,
      ] },
      { heading: 'تُسلَّم إلى المسؤول عن المعلوماتية', body: [
        `ثماني نقاط عملية، تُقرأ قبل قبول أي عرض تقني.`,
      ], list: [
        `**الفرز حسب المسافة داخل قاعدة البيانات.** يستطيع PostGIS إيجاد النقاط الموجودة ضمن نطاق معيّن بواسطة فهرس. هذا هو الفرز السريع، قبل أي حساب للطريق.`,
        `**مصفوفة أوقات تُحسب ليلاً.** يعطي OSRM، المفتوح المصدر والمبني على OpenStreetMap، [مدة أسرع طريق بين كل أزواج النقاط](${L.osrm}). ويقوم Valhalla أو خدمة مدفوعة بالعمل نفسه. وفي النهار تُقرأ النتيجة.`,
        `**جرد المقاعد لكل مقطع، في معاملة واحدة.** تُقفَل أسطر الرحلة، ويُتحقق من كل مقطع، ثم يُكتب كل شيء أو لا شيء. ويجعل PostgreSQL [عمليات الكتابة الأخرى على الأسطر المقفلة](${L.pglock}) تنتظر حتى النهاية.`,
        `**مهلة الإمساك بالمقعد على الخادم،** لا في الهاتف أبداً.`,
        `**إشعارات بقناة ثانية.** لا علامة قراءة بعد دقائق، إذن رسالة نصية. ومفتاح فريد يمنع التكرار.`,
        `**الصلاحيات تُفحص على الخادم، عند كل قراءة.** لا يملك حساب صاحب العمل أي مسار إلى الأسماء. فلا شيء يُخفى على الشاشة أصلاً.`,
        `**سجل لا تُعاد كتابته.** كل تأكيد، وكل إلغاء، وكل بديل مقترح هو سطر جديد.`,
        `**محو مبرمج للمواقع.** مهمة تحذفها بعد الوصول، وتنبيه يرنّ إن لم تعمل.`,
      ] },
      { heading: 'ملخّص من صفحة واحدة، للنسخ', body: [
        `أكملوا هذه الأسطر وأرسلوا الصفحة نفسها إلى كل شركة. عندها تصبح الأجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**لمن:** موقع واحد، أو منطقة، أو جامعة، أو الجمهور بين مدينتين.`,
        `**أرقامكم اليوم:** الأشخاص، والسيارات، والأماكن، والسيارات المتروكة خارجاً.`,
        `**خانتكم الأكثر امتلاءً:** أي حيّ، وأي ساعة، وكم شخصاً.`,
        `**الساعات الحقيقية،** مع الفرق المتناوبة والمغادرات المفاجئة.`,
        `**ترتيب البدائل مساءً،** واسم الشخص الذي يردّ على الهاتف.`,
        `**ما سيراه صاحب العمل،** وما لن يراه أبداً.`,
        `**خيارات النساء،** بعد أن تراجعها نساء من الموقع.`,
        `**اللغات:** العربية، والفرنسية، والدارجة لما يُملى صوتاً.`,
        `**ما هو موجود أصلاً:** جدول المناوبات، والشارة، ودليل الموظفين.`,
        `**الإثبات الأول المطلوب:** موقع واحد، ومناوبة واحدة، وحيّان، وأسبوعان، والأمسيات مشمولة.`,
        `**ما لا تريدونه في البداية:** الدفع، والخريطة المتحركة، وثلاث مدن.`,
      ], after: [
        `ولمقارنة العروض بعد ذلك سطراً بسطر، انظروا [دفتر الشروط وثلاثة عروض](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق مشاركة السيارات في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنكن واضحين: **لم نتحقق من أيٍّ من هذه الشركات سبق أن بنت تطبيقاً لمشاركة السيارات.** هذه قوائم بمصادرها، لتعرفوا بمن تتصلون وممّن تطلبون عرضاً حياً.`,
      ], list: [
        `**لرؤية خدمات النقل الموجودة أصلاً:** [تطبيقات النقل في الجزائر](${L.transport}) و[تطبيقات سيارات الأجرة والنقل عند الطلب](${L.taxi}). اطّلعوا عليها قبل البناء.`,
        `**لتطبيق على آيفون وأندرويد:** [شركات تطوير التطبيقات](${L.topApp}).`,
        `**لأداة مرتبطة بجدول مناوباتكم وشاراتكم:** [تطوير البرمجيات حسب الطلب](${L.surMesure}).`,
        `**لخدمة تُؤجَّر لعدة شركات:** [تطوير منصات SaaS](${L.saasList}).`,
        `**لقراءة المواعيد بالدارجة:** [شركات الذكاء الاصطناعي](${L.iaList}).`,
      ], after: [
        `ثم اطرحوا هذه الأسئلة السبعة على كل واحدة، وعلينا نحن أيضاً.`,
      ], ordered: [
        `**«ألغوا سيارة المساء أمامي. ماذا ترى الراكبة، وفي أي دقيقة؟»**`,
        `**«ثلاثة مقاعد، ونزول واحد في البويرة. من يستطيع الحجز بعد؟»**`,
        `**«يضغط شخصان على المقعد الأخير في الوقت نفسه. أروني.»**`,
        `**«ادخلوا بحساب صاحب العمل، وابحثوا عن اسم.»**`,
        `**«متى تطلبون الموقع، ومتى يتوقف؟»**`,
        `**«تختار امرأة السفر بين النساء فقط. ماذا يحدث لهذا الاختيار في السيارة البديلة؟»**`,
        `**«بأرقامي، كم خانة ستكون فيها سيارتان؟»** إن كان الجواب صفراً، فالشركة الجيدة ستقوله لكم قبل التوقيع.`,
      ] },
      { heading: 'Symloop: لنبدأ من خانتكم الأكثر امتلاءً', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، ومنصات SaaS، وأنظمة ذكاء اصطناعي.`,
        `هذا ما تحصلون عليه معنا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء:** أحياؤكم، وساعاتكم، وترتيب البدائل مساءً، وما لن يراه صاحب العمل.`,
        `**عرض حيّ كل أسبوعين.** اطلبوا منا أن نمثّل فيه مساءً سيئاً.`,
        `**البرنامج والحسابات باسمكم.** وإن أردتم قاعدة أخرى، بشأن البيانات مثلاً، فاطلبوا كتابتها في النطاق.`,
        `**ذكاء اصطناعي خاص إن احتاج إليه المشروع،** على خوادمكم أو في أوروبا.`,
        `**تقييم 5.0 على Clutch،** يمكنكم قراءته بأنفسكم.`,
      ], after: [
        `انظروا عملنا في [تطبيقات الهاتف](${L.mobile}) و[تطوير البرمجيات](${L.soft}). ثم [اكتبوا إلينا](${L.contact}) بأربعة أرقام: أشخاصكم، وسياراتكم، وأماكنكم، وخانتكم الأكثر امتلاءً. وإن كانت مجموعة محادثة تكفي، فسنقول لكم ذلك.`,
      ] },
      { heading: 'أسئلتكم عن مشاركة السيارات', faq: [
        { q: 'هل يوجد تطبيق مجاني لمشاركة السيارات في الجزائر؟', a: `لإيجاد رحلة واحدة، انظروا أولاً إلى الخدمات الموجودة والمجموعات المحلية: غالباً ما يكفي ذلك. ويُبنى تطبيق خاص حين يجب حجز الرحلات للزملاء، أو ضمان العودة، أو متابعة فرق متناوبة، أو حماية بيانات لا تريدون تسليمها إلى مجموعة عامة.` },
        { q: 'كم شخصاً يلزم لإطلاق مشاركة السيارات في شركة؟', a: `أقل مما تظنون، إن كانوا في المكان المناسب. لسيارتين من أربعة في خانة واحدة، يلزم ثمانية أشخاص من الحي نفسه في الساعة نفسها. ومع حيّين وساعة واحدة يكفي ستة عشر في مثالنا. ومع اثنتي عشرة خانة يلزم 96.` },
        { q: 'ماذا يحدث إذا غادر من يقود السيارة باكراً؟', a: `يضغط زراً واحداً، فيعرف كل الركاب في الدقيقة نفسها. يقترح التطبيق السيارات الأخرى من الحي، ثم سيارات الحي المجاور. وإن لم توجد، تأتي سيارة تقرّرها الشركة. وفي الأخير رقم يجيب عنه إنسان.` },
        { q: 'هل مشاركة السيارات آمنة للنساء؟', a: `لا يستطيع أي تطبيق أن يعد بخطر معدوم. لكنه يستطيع أن يمنح خيارات حقيقية: السفر بين النساء فقط، مساءً وفي السيارة البديلة أيضاً، والرفض بلا تفسير، والانتظار في مكان عام مضاء، ومشاركة الرحلة مع قريب، والحظر والإبلاغ. ويجب أن يقرأ إنسان البلاغات.` },
        { q: 'هل يرى صاحب العمل من يسافر مع من؟', a: `لا، إن كان التطبيق مبنياً جيداً. إنه يقرأ مجاميع: السيارات المشترَكة، والأماكن الشاغرة، والأمسيات بلا حلّ. ولا تُرسَل إليه الأسماء أصلاً. وحين تكون المجموعة صغيرة جداً، يُخفى حتى المجموع، لأن التخمين يصبح ممكناً.` },
        { q: 'هل يجب ترك نظام تحديد الموقع مشغّلاً طوال اليوم؟', a: `لا. يُستعمل الموقع بين الانطلاق والوصول، ثم يتوقف ويُمحى. ويطلبه التطبيق حين يضغط الشخص على «أنطلق الآن». نقاط قليلة تكفي للإعلان عن الوصول، وهذا يحفظ البطارية. ومن دون موقع تقوم رسائل «أنا هنا» بالعمل.` },
        { q: 'كيف يتقاسم الزملاء المصاريف؟', a: `الأبسط هو عدّ الأدوار. يسجّل التطبيق من قاد، ويقترح أن يتولى شخص آخر المرة القادمة، بلا أي مبلغ. وإن كنتم تفكّرون في دفع بين الأشخاص أو في الفتح للجمهور، فتحقّقوا أولاً من القواعد مع محامٍ.` },
        { q: 'هل يعمل التطبيق على آيفون وأندرويد؟', a: `نعم، والاثنان ضروريان، لأن السيارة الواحدة تجمع هواتف مختلفة. يمكن لبرنامج واحد أن يخدمهما، مع أجزاء تُكتب على حدة للموقع والشاشة المقفلة. ومن لا يملك هاتفاً ذكياً يمكنه تلقي الأساسي برسالة نصية.` },
        { q: 'هل يمكن أن يكون بالعربية والفرنسية والدارجة؟', a: `نعم. تُخطَّط العربية منذ الشاشة الأولى، لأن كل شيء ينعكس، ما عدا الساعات والأرقام. والدارجة مفيدة خاصة للصوت: «نكمّل في الربعة ونص، غير الثلاثاء» تصبح توقيتاً يراجعه الشخص قبل أن يؤكّده.` },
        { q: 'ماذا يحدث على الطريق بلا شبكة؟', a: `الرحلة ونقاط اللقاء والأرقام محفوظة في الهاتف. وتنتظر الرسائل الجاهزة، ثم تنطلق فور عودة الشبكة، وتصل مرة واحدة فقط. وتقول الشاشة بوضوح إن كانت رسالة لم تُرسَل بعد. ويمكن أن تكون الرسالة النصية قناة ثانية.` },
        { q: 'مشاركة سيارات في الشركة أم بين المدن: بماذا نبدأ؟', a: `إن كان لديكم موقع عمل، فابدؤوا به: الناس يعودون غداً والإثبات سريع. أما بين المدن فيجب التحقق من غرباء وحجز المقاعد لكل مقطع. ابدؤوا عندها بخط واحد، واملؤوه قبل فتح خط ثانٍ.` },
        { q: 'ماذا نحضّر قبل الاتصال بشركة؟', a: `ورقة فيها الأحياء والساعات، وعدد السيارات والأماكن، وفرقكم المتناوبة، وقبل كل شيء جواب هذا السؤال: من يردّ على الهاتف مساءً؟ أضيفوا ما لا يجب أن يراه صاحب العمل. والباقي نكتبه معاً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'مساء فاشل واحد يمحو عشرين صباحاً ناجحاً.' },
      { after: 8, text: 'اطلبوا دائماً أن تروا المساء السيئ.' },
      { after: 15, text: 'لدى صاحب العمل كل ما يلزم ليقرّر، ولا شيء ليراقب.' },
    ],
    cta: { eyebrow: 'موقع واحد، ومناوبة واحدة، وحيّان', title: 'هذا المساء، إن غادرت سيارة باكراً، فمن سيعرف في الوقت المناسب؟', body: 'أرسلوا إلينا أربعة أرقام: أشخاصكم، وسياراتكم، وأماكنكم، وكم شخصاً يسكنون الحي نفسه في الساعة نفسها. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض حيّ كل أسبوعين، والبرنامج والحسابات باسمكم.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-parking-algerie-2027-logiciel-gestion-parking-reservation-barriere-lecture-plaque/', kind: 'المواقف', name: 'تطبيق مواقف السيارات: الأماكن والحاجز والخروج' },
      { href: L.briques, kind: 'للمؤسسين', name: 'تطبيق مثل أوبر أو يانغو: اللبنات' },
      { href: L.voyageurs, kind: 'النقل', name: 'ناقل المسافرين: تذاكر وصندوق وطرود' },
      { href: L.planning, kind: 'الفرق', name: 'التخطيط: من يعمل غداً؟' },
      { href: L.creneau, kind: 'الحجز', name: 'الموعد نفسه محجوز مرتين' },
      { href: L.relation, kind: 'منصة', name: 'منصات الربط: الكثافة أولاً' },
      { href: L.notif, kind: 'الهاتف', name: 'إشعار أم رسالة نصية أم واتساب: أي قناة نختار' },
    ] },
  },
};

const KEYWORDS = "application covoiturage, application covoiturage algérie, covoiturage algérie, covoiturage entreprise, application covoiturage entreprise, plateforme covoiturage entreprise, logiciel covoiturage entreprise, application covoiturage travail, covoiturage domicile travail, covoiturage entre collègues, covoiturage campus, covoiturage entre villes, covoiturage inter-wilayas, créer une application de covoiturage, développement application covoiturage, application covoiturage gratuite, parking entreprise plein, covoiturage 3x8, covoiturage entre femmes, application de transport algérie, meilleure entreprise application covoiturage algérie, carpooling app, carpooling app Algeria, carpooling app development, company carpooling software, corporate carpooling app, employee ride sharing, commuter carpooling, ride sharing between cities, build a carpooling app, تطبيق مشاركة السيارات, تطبيق مشاركة السيارات في الجزائر, تطبيق مشاركة الرحلات, تطبيق النقل التشاركي, مشاركة السيارة بين الزملاء, تطوير تطبيق مشاركة السيارات, إنشاء تطبيق مشاركة السيارات, مشاركة الرحلات بين الولايات, أفضل شركة لإنشاء تطبيق مشاركة السيارات في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
