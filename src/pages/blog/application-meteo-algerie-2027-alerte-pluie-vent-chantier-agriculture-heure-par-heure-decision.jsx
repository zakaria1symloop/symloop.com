import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-meteo-algerie-2027-alerte-pluie-vent-chantier-agriculture-heure-par-heure-decision.mjs';

const SLUG = 'application-meteo-algerie-2027-alerte-pluie-vent-chantier-agriculture-heure-par-heure-decision';
const FIGURES = ['fenetre', 'seuil', 'conditions', 'preavis', 'demandes'];
const DATE = '2027-01-01';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  topia: '/top-entreprises-ia-algerie/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  btp: '/blog/logiciel-entreprise-batiment-btp-algerie-2027-devis-metre-suivi-de-chantier-situations-de-travaux-achats-pointage-marge-par-chantier/',
  solaire: '/blog/installateur-solaire-algerie-2027-devis-chantier-monitoring-installations-maintenance/',
  planning: '/blog/personne-ne-sait-qui-travaille-demain-planning-des-equipes-application-algerie-2027-besoins-par-creneau-contraintes-echanges-pointage/',
  carte: '/blog/creer-une-carte-interactive-algerie-2027-logiciel-sig-cartographie-site-web-application/',
  gps: '/blog/application-gps-hors-ligne-algerie-2027-carte-sans-internet-sahara-montagne-trace-retour/',
  iot: '/blog/entreprise-iot-algerie-2027-choisir-un-integrateur-iot-ligne-pilote-coupure-reseau-arrets-par-cause/',
  ferme: '/blog/application-gestion-agricole-algerie-2026/',
  serre: '/blog/serre-intelligente-agriculture-algerie-2026/',
  livreur: '/blog/application-pour-livreur-algerie-2027-preuve-de-livraison-photo-code-signature-hors-ligne/',
  agenda: '/blog/agenda-partage-entreprise-algerie-2027-creneau-commun-salle-voiture-google-outlook-deux-fuseaux/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  evenement: '/blog/logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  met: 'https://api.met.no/doc/TermsOfService',
  lff: 'https://api.met.no/doc/locationforecast/FAQ',
  dm: 'https://api.met.no/doc/locationforecast/datamodel',
  ecm: 'https://www.ecmwf.int/en/forecasts/datasets/open-data',
  wk: 'https://developer.apple.com/weatherkit/',
  gwc: 'https://developers.google.com/maps/documentation/weather/coverage',
  pop: 'https://www.weather.gov/ffc/pop',
  cams: 'https://atmosphere.copernicus.eu/global-forecast-plots',
  fcm: 'https://firebase.google.com/docs/cloud-messaging/customize-messages/setting-message-priority',
  onm: 'https://www.meteo.dz/',
};

const CONTENT = {
  fr: {
    kind: 'Étanchéité, peinture, levage, solaire, fermes et serres, événements, livraison, tourisme, porteurs de projet · Algérie · 2027',
    title: 'Application météo en Algérie (2027) : l’icône disait soleil, il a plu une heure sur le toit ouvert',
    dek: 'La prévision existe déjà, et vous pouvez l’obtenir. Ce qu’une entreprise doit construire, c’est la décision : pour ce travail, à cet endroit, dans ces heures, on part, on attend ou on déplace, et qui est prévenu.',
    publishedAt: 'Janvier 2027', readTime: '40 min de lecture', author: 'Symloop', about: ['Application météo', 'Application météo Algérie', 'Logiciel météo', 'Application météo agricole', 'Alerte météo', 'Prévision heure par heure', 'Météo de chantier', 'API météo'],
    intro: [
      `**Application météo : la prévision elle-même s’obtient auprès d’un service existant ; ce qu’une entreprise doit construire, c’est la décision.** Pour ce travail, à cet endroit, dans ces heures : on part, on attend ou on déplace, et qui est prévenu. L’application se construit donc autour de quatre choses : le lieu du travail, ses heures, ses propres limites, et une personne qui décide.`,
      `Cette page s’adresse à une entreprise dont le travail s’arrête, se déplace ou s’abîme à cause du temps qu’il fait : étanchéité, peinture extérieure, béton, location d’engins de levage, panneaux solaires, fermes et serres, événements en plein air, livraison, ravitaillement de la pêche, tourisme. Elle sert aussi au porteur de projet qui a une idée de service météo. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous voulez seulement savoir s’il pleuvra demain ?** L’écran météo déjà présent sur votre téléphone et [le site de l’office national, meteo.dz](${L.onm}), répondent à cette question. Cette page ne vous apprendra rien de plus.`,
      `**Les exemples sont construits :** l’entreprise d’étanchéité, le toit, les cinq personnes, les 60 jours de travail, les 20 arrêts, les 24 travaux à risque, les 50 téléphones et les 12 sites. Ils montrent un mécanisme et ne mesurent aucune prévision réelle. Sont réelles les informations des pages citées, lues le 1er janvier 2027 ; ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Vingt-trois heures sans pluie, et une heure de pluie', body: [
        `La scène est construite pour l’exemple. Une entreprise d’étanchéité doit ouvrir un toit plat un mercredi, de 9 h 30 à 15 h : retirer l’ancienne couche, poser la nouvelle.`,
      ], preOrdered: [
        `**Mardi soir.** Cinq personnes regardent la météo, chacune sur son téléphone. Toutes voient le même dessin : un soleil, un petit nuage, 24 degrés, « 30 % ».`,
        `**Mercredi, 8 h.** Le ciel est bleu. L’équipe monte.`,
        `**9 h 30.** Le toit est ouvert. L’ancienne couche est retirée.`,
        `**De 11 h à 12 h, il pleut.** Une heure. La nouvelle couche n’est pas posée. L’eau entre dans l’appartement du dessous.`,
        `**12 h 10.** Le soleil est revenu.`,
      ], after: [
        `**L’icône n’avait pas tort.** Elle résumait une journée entière, pour toute la ville, en un seul dessin. Vingt-trois heures sur vingt-quatre, elle disait vrai.`,
        `Personne n’avait posé la question du travail : « de 9 h 30 à 15 h, sur ce toit, peut-on rester ouvert ? » La réponse existait. Heure par heure, la prévision du mardi soir montrait le risque entre 11 h et 13 h.`,
      ] },
      { heading: 'La réponse courte, en neuf décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**L’écran montre le créneau du travail,** pas la journée.`,
        `**30 % ne veut pas dire non.** Cela arrive trois fois sur dix.`,
        `**La limite appartient au type de travail,** pas à l’application.`,
        `**Le lieu est celui du travail,** avec son altitude, pas celui de la ville.`,
        `**Deux messages :** un premier, « ce travail risque d’être déplacé », puis une confirmation.`,
        `**Une absence de données ne ressemble jamais à une absence de pluie.**`,
        `**L’âge de la prévision est affiché.**`,
        `**Une personne nommée décide,** et sa décision est enregistrée.`,
        `**Notre calcul et un avertissement officiel** sont deux zones séparées.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Les canaux de notification : [push, SMS, WhatsApp](${L.notifs}). Le travail sans réseau : [l’application hors ligne](${L.horsligne}). La gestion d’une entreprise du bâtiment : [le logiciel BTP](${L.btp}). Les installateurs : [l’installateur solaire](${L.solaire}). Qui travaille demain : [le planning des équipes](${L.planning}). Les cartes : [la carte interactive](${L.carte}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Une personne, un lieu.** L’écran météo du téléphone, lu heure par heure, suffit.`,
        `**Quelques travaux par semaine.** Une règle écrite sur une feuille : « à 30 % dans le créneau, on n’ouvre pas ». Et une personne qui regarde chaque soir à 18 h. Essayez cela pendant un mois avant de parler de logiciel.`,
        `**Votre propre fonction.** Elle se justifie quand les travaux, les lieux, les équipes et les limites changent chaque jour, et que le message doit atteindre les bonnes personnes.`,
      ], after: [
        `La feuille de papier n’est pas un pis-aller. C’est le brouillon de l’application : si la règle ne tient pas en une phrase sur papier, aucun logiciel ne la trouvera à votre place.`,
      ] },
      { heading: 'Un dessin pour la journée, six cases pour le toit', body: [
        `Voici le même mercredi construit, avec la même prévision du mardi soir, montré de quatre façons. Une heure est « à risque » quand la probabilité de pluie atteint la limite de ce toit, 30 %, à l’intérieur du créneau. Il y en a deux : celle de 11 h et celle de 12 h. Elle est « nommée » quand l’écran lui donne sa propre case. Choisissez l’écran.`,
      ], visual: 'fenetre', after: [
        `**Une icône pour la journée :** 1 case à lire, 0 heure à risque nommée sur 2. Le risque est quelque part dans 24 heures. **Matin, après-midi, soir :** 3 cases, toujours 0 sur 2. Le risque se cache dans 12 heures, à cheval sur deux dessins.`,
        `**Heure par heure :** 24 cases, et 2 sur 2. Tout y est, à condition de connaître le créneau et la limite. **Le créneau du travail :** 6 cases, 2 sur 2, et une phrase : « Ce toit ne s’ouvre pas mercredi ».`,
        `**Les quatre écrans contiennent la même prévision. Un seul répond à la question.** Les 30 % de la journée et les 30 % de 11 h à 13 h sont la même averse possible : le dessin l’avait étalée sur toute la journée.`,
      ] },
      { heading: 'Ce que « 30 % » veut dire, et ce qu’il ne dit pas', body: [
        `La page d’un bureau du service météo des États-Unis, celui d’Atlanta, [explique ce pourcentage](${L.pop}) : c’est la probabilité que le point de la prévision reçoive au moins 0,01 pouce de pluie, soit environ 0,25 mm.`,
      ], list: [
        `**Il ne dit pas combien de temps** il pleuvra.`,
        `**Il ne dit pas combien** il tombera.`,
        `**Il porte sur une période.** « 30 % » pour une journée et « 30 % » pour une heure sont deux informations différentes.`,
        `**Il ne dit pas « non ».** Dix jours annoncés à 30 %, c’est à peu près trois jours de pluie, si la prévision est bien réglée.`,
      ], after: [
        `Demandez au service choisi sa propre définition, et recopiez-la dans le cahier des charges. Affichez aussi la quantité attendue quand elle existe : une trace d’eau et une averse n’arrêtent pas les mêmes travaux.`,
      ] },
      { heading: 'À partir de quel pourcentage déplacer le travail ?', body: [
        `Voici 60 jours de travail construits. Chacun porte la probabilité de pluie annoncée pour ses heures, puis ce qui est arrivé. L’ensemble est réglé honnêtement : parmi les jours annoncés à 30 %, trois sur dix ont eu de la pluie. Au total, il a plu 21 jours. Déplacez le seuil.`,
      ], visual: 'seuil', after: [
        `**À 10 % :** 34 jours déplacés pour rien, aucun surpris. **À 30 % :** 17 et 3. **À 50 % :** 7 et 8. **À 80 % :** 1 et 17. Aucun seuil ne donne zéro et zéro : nous les avons tous calculés.`,
        `**Le bon seuil dépend du prix d’une erreur, pas de la météo.** Dans cet exemple, si une journée surprise vous coûte autant que trois journées déplacées pour rien, le meilleur seuil est 30 %. Si elle en coûte dix, c’est 10 %. Si les deux erreurs se valent, 50 % ou 60 %.`,
        `Ouvrir un toit et peindre une clôture n’ont donc pas le même seuil, le même jour, au même endroit. **Écrivez-le par type de travail.** Demandez au chef d’équipe : « combien de matinées perdues pour rien accepteriez-vous afin d’éviter une seule surprise ? » Sa réponse est votre premier réglage.`,
      ] },
      { heading: 'Chaque travail a ses propres limites', body: [
        `La pluie arrête l’étanchéité, une rafale arrête le levage, la chaleur arrête une peinture. Voici des exemples construits, à remplacer par les réponses de vos équipes et par les notices des fabricants.`,
      ], list: [
        `**Étanchéité :** la pluie dans le créneau, et l’état du support avant.`,
        `**Peinture extérieure :** la pluie, la chaleur, le froid. Les bornes sont sur la fiche du produit.`,
        `**Levage :** les rafales. La limite est dans le manuel de l’engin, jamais dans cette page.`,
        `**Serre :** le froid de la nuit, les rafales.`,
        `**Événement en plein air :** les rafales pour les structures, la pluie pour le public et le matériel.`,
        `**Livraison :** le sable et la visibilité sur la route.`,
      ], after: [
        `**Nous ne donnons aucune limite chiffrée pour une grue, un échafaudage, un travail en hauteur ou une exposition à la chaleur.** Ces nombres viennent du manuel du fabricant, du responsable de la sécurité et de la loi. L’application les recopie, avec leur source et la date.`,
        `**Une application n’autorise jamais un travail dangereux.** Elle peut dire « la limite est atteinte ». Elle ne dit pas « vous pouvez y aller » : elle dit « aucune limite atteinte dans la prévision de 18 h », et le responsable regarde le ciel, le site et l’engin.`,
      ] },
      { heading: 'La ville n’est pas le chantier', body: [
        `« Météo Blida » ne décrit pas un site à 900 m au-dessus. La température peut y être tout autre, et le brouillard aussi. L’application demande donc l’endroit du travail, une seule fois, sur une carte.`,
      ], list: [
        `**Un point posé sur la carte** à la création du site, puis corrigé sur place si besoin. Voyez [la carte interactive](${L.carte}).`,
        `**L’altitude du sol,** en mètres. Dans le service Locationforecast de l’institut météorologique norvégien, [ce paramètre corrige la température](${L.lff}), et rien d’autre. La documentation du service précise que son relief intégré est assez grossier et peut être faux en terrain accidenté.`,
        `**Le vent à 10 mètres.** C’est la hauteur à laquelle [ce service donne le vent](${L.dm}). Le vent au sommet d’un mât ou d’un immeuble est une autre question.`,
      ], after: [
        `Si la décision dépend du vent à un endroit précis, mesurez-le à cet endroit : un anémomètre sur le site, relié à l’application. C’est le sujet de [l’intégrateur IoT](${L.iot}). Pour se repérer sans réseau, voyez [le GPS hors ligne](${L.gps}).`,
        `**Un site sans coordonnées n’a pas de prévision.** L’écran l’écrit ainsi, au lieu de prendre le centre-ville en silence.`,
      ] },
      { heading: 'Le vent de sable a sa propre source', body: [
        `Une livraison vers le Sud, une peinture fraîche, des panneaux à nettoyer : le sable compte autant que la pluie. Il ne figure pas forcément dans une prévision classique.`,
      ], list: [
        `**Une source publique existe.** Le service européen CAMS [publie chaque jour des prévisions à cinq jours](${L.cams}) des particules dans l’air, et la poussière du désert y est donnée à part.`,
        `**Ce n’est pas une visibilité en mètres sur votre route.** La page décrit une quantité de particules dans toute la hauteur de l’air. Il faut la comparer à ce que vos chauffeurs ont vraiment vu.`,
        `**Le chauffeur reste une source.** Un bouton « sable, je ne vois pas loin » prévient ceux qui arrivent derrière lui.`,
      ], after: [
        `Commencez par l’afficher sans alerte pendant une saison. Ajoutez une limite quand vous saurez à partir de quelle valeur vos tournées ont été arrêtées. Pour la tournée elle-même, voyez [l’application pour livreur](${L.livreur}).`,
      ] },
      { heading: 'Que doit surveiller l’application ?', body: [
        `Voici une saison construite : cinq équipes, une par type de travail, et 20 arrêts causés par la pluie, les rafales, la chaleur, le froid ou le sable. Chaque condition cochée envoie un message aux cinq équipes, chaque jour où elle est prévue. Seule la pluie est cochée au départ.`,
      ], visual: 'conditions', after: [
        `**La pluie seule :** 8 arrêts annoncés sur 20, et 45 messages. **Les cinq conditions pour tout le monde :** 20 sur 20, mais 160 messages. Le peintre reçoit les rafales de la grue, le grutier reçoit le gel de la serre.`,
        `**Les conditions rattachées à chaque type de travail : les mêmes 20 arrêts, et 54 messages.** Soit 106 messages de moins, sans perdre une seule annonce.`,
        `Un téléphone qui sonne pour les autres risque de finir en silencieux, même le jour où il sonne pour vous. Le réglage « qui reçoit quoi » n’est donc pas un détail à voir plus tard : c’est la moitié du produit.`,
      ] },
      { heading: 'Notre calcul, et l’avertissement officiel', body: [
        `« La limite de ce toit est atteinte » est un calcul de votre application. Un avertissement publié par une autorité est autre chose. Les mélanger serait une faute.`,
      ], list: [
        `**Un fait à connaître pour l’Algérie.** Dans [le tableau de couverture de l’API météo de Google](${L.gwc}), lu le 1er janvier 2027, la ligne de l’Algérie contient les conditions actuelles, la prévision par jour et par heure, l’historique horaire, la prévision à la minute et les cartes. Dans la colonne des alertes météo, il y a un tiret.`,
        `**Conséquence :** une application construite sur cette seule source ne reçoit aucun avertissement officiel pour l’Algérie. Un écran sans alerte n’y veut pas dire « rien à signaler ».`,
        `**Un registre international existe.** L’Organisation météorologique mondiale tient un registre des autorités d’alerte, sur alertingauthority.wmo.int. L’Algérie y a une entrée.`,
        `**L’information officielle algérienne** se lit sur [meteo.dz](${L.onm}), le site de l’office national. Nous n’avons pas vérifié s’il propose un accès aux données pour les applications : posez-lui la question.`,
      ], after: [
        `**À l’écran, deux zones.** « Notre calcul », avec la règle et la prévision utilisée. « Avertissement officiel », avec l’autorité, l’heure de publication et un lien. Si aucune source officielle n’est reliée, la zone dit : « non relié, consultez meteo.dz ». N’inventez jamais une couleur de vigilance.`,
      ] },
      { heading: 'Combien d’heures avant faut-il prévenir ?', body: [
        `Voici 24 travaux construits, tous à risque. Chaque équipe a besoin d’un certain délai pour faire autre chose de sa journée. Et chaque prévision devient juste à un certain moment, parfois deux jours avant, parfois la veille. Déplacez l’heure d’envoi.`,
      ], visual: 'preavis', after: [
        `**Une heure avant :** 1 seule alerte contredite, mais 2 seulement arrivent à temps. **6 heures :** 11 à temps, 10 utiles. **12 heures :** 18 à temps, 14 utiles, le meilleur résultat. **24 heures :** 22 à temps, mais 10 contredites, et 12 utiles. **48 heures :** toutes arrivent à temps, 15 sont contredites, 9 restent utiles.`,
        `**Trop tard, personne ne peut rien changer. Trop tôt, l’équipe apprend à ne plus lire.** Aucune heure unique ne règle les deux problèmes.`,
        `**Deux messages font mieux qu’un.** Le premier, 24 heures avant : « ce travail risque d’être déplacé, préparez l’autre ». Le second, 6 heures avant : « confirmé » ou « on garde le travail ». Dans le même exemple, 18 travaux sur 24 sont bien traités, contre 14 avec le meilleur message unique.`,
        `Comptez ces heures en heures éveillées. Pour un travail à 9 h 30, six heures avant, c’est 3 h 30 du matin : l’application calcule à 3 h 30 et écrit à 6 h.`,
      ] },
      { heading: 'Une phrase que l’on comprend dans l’escalier', body: [
        `Le message est lu debout, d’une main. Il tient en une phrase et contient cinq choses : le lieu, les heures, la raison, la proposition, et qui décide.`,
      ], list: [
        `**Un mauvais message :** « Attention intempéries. » Où ? Quand ? Que faut-il faire ?`,
        `**Un bon message :** « Toit de la résidence, mercredi : 30 % de pluie de 11 h à 13 h, à la limite fixée. Proposition : jeudi, même équipe. Le chef de chantier décide avant 19 h. »`,
        `**La confirmation :** « Toit de la résidence : déplacé à jeudi, 9 h 30. Mercredi, rendez-vous à l’atelier à 8 h. »`,
      ], after: [
        `Écrivez ces phrases avec les équipes, en français et en arabe, avant de dessiner un seul écran. Un message sans proposition laisse chacun chercher sa propre solution.`,
      ] },
      { heading: '« Vu », « décidé », « équipe prévenue »', body: [
        `Trois mots différents, trois moments différents. Un écran qui n’affiche que « envoyé » les confond.`,
      ], list: [
        `**« Vu » :** la personne qui décide a ouvert le message. Rien n’est encore tranché.`,
        `**« Décidé » :** elle a choisi, avec l’heure et la prévision qu’elle avait sous les yeux.`,
        `**« Équipe prévenue » :** chaque membre a reçu la décision, et l’écran nomme ceux qui ne l’ont pas ouverte.`,
      ], after: [
        `Le bureau regarde la troisième ligne. Il appelle la seule personne qui n’a pas ouvert, au lieu d’appeler les cinq. Le changement se reporte ensuite dans [le planning](${L.planning}) et dans [l’agenda partagé](${L.agenda}).`,
      ] },
      { heading: 'Le téléphone dort, le serveur veille', body: [
        `Qui surveille le ciel à 5 h du matin ? Pas l’application fermée dans une poche.`,
      ], list: [
        `**Sur Android,** la documentation des tâches de fond fixe un intervalle minimal de 15 minutes pour une tâche répétée, et l’intervalle réel dépend aussi des optimisations du système. Ce n’est pas une montre.`,
        `**Pour l’envoi,** la documentation de Firebase indique que les messages en [priorité haute](${L.fcm}) font l’objet d’une tentative de remise immédiate, même quand l’appareil est en veille prolongée.`,
      ], after: [
        `**C’est donc le serveur de l’entreprise qui surveille la météo, et il réveille le téléphone quand une limite est atteinte.** « Tentative immédiate » n’est pas « reçu » : un téléphone éteint ne sonne pas. C’est la raison de la ligne « équipe prévenue », et du second canal décrit dans [les notifications](${L.notifs}).`,
      ] },
      { heading: 'Une personne décide, et l’application s’en souvient', body: [
        `L’application conseille. Une personne nommée décide. Sans nom, la phrase « on a vu l’alerte » n’engage personne.`,
      ], list: [
        `**Un décideur par travail,** affiché dans le message.`,
        `**Un remplaçant,** prévenu si le premier n’a pas ouvert le message à l’heure limite.`,
        `**Trois boutons :** « on garde », « on déplace », « on attend la prochaine prévision ».`,
        `**Un enregistrement complet :** la décision, son heure, son auteur, et la prévision telle qu’elle était à ce moment-là.`,
      ], after: [
        `Ce dernier point protège la personne. Le lendemain, la prévision a changé et chacun la trouve évidente. La fiche montre ce que l’on savait au moment de choisir. On juge alors la règle, pas la personne.`,
      ] },
      { heading: 'D’où vient la prévision : quatre descriptions officielles', body: [
        `Quatre sources, dans un ordre qui n’est pas un classement. Tout vient de leurs pages, lues le 1er janvier 2027.`,
      ], list: [
        `**L’institut météorologique norvégien (MET Norway).** Hors de la région nordique, la prévision est mise à jour toutes les 6 heures. Données sous licence CC BY 4.0, avec mention obligatoire. [Ses conditions d’utilisation](${L.met}) demandent de s’identifier, de ne pas redemander avant l’heure indiquée dans « Expires », de rester sous 20 demandes par seconde pour toutes les installations réunies, sauf accord particulier, de donner 4 décimales au plus dans les coordonnées, et de faire passer une application mobile par son propre serveur, avec une exception pour les petits volumes.`,
        `**ECMWF, le centre européen.** [Une partie de ses prévisions en temps réel](${L.ecm}) est ouverte, sous licence CC BY 4.0, avec un usage commercial permis si la source est mentionnée. Depuis le 20 octobre 2026, une résolution plus fine de 0,1 degré est publiée. Les fichiers sont au format GRIB2 : c’est un travail d’équipe technique.`,
        `**Apple WeatherKit.** [Une interface Swift](${L.wk}) pour les plateformes d’Apple et une interface REST pour les autres. La marque Apple Weather et un lien vers les autres sources de données doivent être affichés.`,
        `**L’API météo de Google.** Sa page de présentation annonce jusqu’à 240 heures de prévision horaire et jusqu’à 10 jours de prévision journalière. Pour l’Algérie, revoyez le tableau de couverture cité plus haut.`,
      ], after: [
        `**Vérifiez que la donnée de votre règle existe pour l’Algérie.** Exemple réel : [la page des données de MET Norway](${L.dm}) montre un tableau pour la région nordique et un autre pour le reste du monde. Dans le second, on trouve la quantité de pluie heure par heure et la vitesse du vent, mais ni la probabilité de pluie, ni les rafales. Une règle « 30 % » ou « rafales » demanderait donc une autre source, ou une autre règle, par exemple en millimètres.`,
        `**Lisez les conditions avant de choisir, et écrivez la ligne de mention dans le cahier des charges.** Une licence ouverte n’est pas une absence de règles.`,
      ] },
      { heading: 'Qui interroge le service, et combien de fois ?', body: [
        `Une entreprise construite a 50 téléphones et 12 sites. Quatre conceptions donnent à peu près le même écran un jour normal. Choisissez, et regardez le nombre de demandes.`,
      ], visual: 'demandes', after: [
        `**Chaque téléphone à l’ouverture :** 600 demandes par jour, avec 12 ouvertures par téléphone. **Chaque téléphone à l’heure pile :** 1200, dont 50 dans la même seconde. **Le serveur, chaque heure, pour chaque site :** 288. **Le serveur, quand la prévision a expiré, toutes les 6 heures :** 48.`,
        `Comparez avec un fait réel : les conditions de MET Norway fixent 20 demandes par seconde pour une application entière, tous téléphones compris. Sa page de questions demande aussi de ne jamais programmer des demandes à l’heure pile. Dans l’exemple, 50 téléphones suffisent à dépasser cette limite.`,
        `**Si la prévision change toutes les 6 heures, 240 des 288 demandes du serveur rapportent la même réponse.** Interroger plus vite ne rend pas le ciel plus prévisible.`,
        `Et le jour où le service est muet, à 14 h 20 ? Dans les deux premières conceptions, l’équipe voit un écran vide. Dans les deux autres, elle voit la dernière prévision, avec son âge.`,
      ] },
      { heading: '« Pas de données » n’est pas « pas de pluie »', body: [
        `Une erreur silencieuse. Le service ne répond pas, la case est vide, et une case vide ressemble à un ciel vide.`,
      ], preOrdered: [
        `**D’abord, la dernière prévision reçue,** avec son âge en grands caractères : « prévision de 12 h, il y a 2 h 20 ».`,
        `**Ensuite, quand elle est trop vieille pour décider :** « aucune prévision depuis mardi 18 h ». Cet âge maximal s’écrit par type de travail.`,
        `**L’absence a son propre dessin.** Ni soleil, ni nuage, ni zéro : une case hachurée et un mot.`,
        `**Le serveur prévient le bureau,** qui regarde ailleurs et décide à la main.`,
      ], after: [
        `Le même soin vaut pour un « 0 ». Zéro millimètre annoncé et zéro donnée reçue sont deux phrases opposées : dans le logiciel, elles ne s’enregistrent pas de la même façon.`,
      ] },
      { heading: 'Changer de service sans refaire l’application', body: [
        `Un service change ses conditions, ou vous en trouvez un plus adapté. Votre application ne doit pas en dépendre partout.`,
      ], list: [
        `**Les unités.** Le vent arrive en mètres par seconde chez l’un, en kilomètres par heure chez l’autre : 10 m/s font 36 km/h. Une limite comparée à la mauvaise unité ne déclenche rien.`,
        `**Les heures.** Un service peut donner ses heures en temps universel (UTC). L’Algérie a une heure d’avance : la pluie de 10 h UTC tombe à 11 h.`,
        `**La période.** « Pluie de 11 h » peut vouloir dire l’heure qui commence ou celle qui se termine. Faites-le écrire.`,
        `**Un seul endroit du logiciel** traduit ces données dans votre propre format. Changer de service, c’est changer cet endroit-là.`,
      ], after: [
        `Testez avec un cas connu : une averse annoncée à 10 h UTC doit s’afficher à 11 h sur la fiche du toit. Pour relier d’autres outils à cette fonction, voyez [l’intégration par API](${L.api}).`,
      ] },
      { heading: 'Le soir, une seule question', body: [
        `Chaque soir, le chef d’équipe répond d’un toucher : « il a plu », « il n’a pas plu », « le vent nous a arrêtés ». Cinq secondes.`,
      ], after: [
        `Après une saison, l’entreprise possède ce qu’aucun service ne peut lui vendre : ses propres jours, avec ce qui était annoncé et ce qui est arrivé sur ses propres sites. Elle peut refaire le calcul des 60 jours avec de vrais jours, et régler le seuil de chaque travail.`,
        `**Cela améliore votre règle, pas la prévision.** N’écrivez jamais « notre prévision est plus précise ». Écrivez : « sur nos 60 derniers jours, ce seuil nous aurait évité telles surprises, au prix de tels déplacements ».`,
      ] },
      { heading: 'Ce que l’IA peut faire ici, et ce qu’elle ne fait pas', body: [
        `Une IA peut servir à trois endroits, sous contrôle.`,
      ], list: [
        `**Écrire le message** en français ou en arabe clair, à partir de la fiche.`,
        `**Proposer un nouvel ordre des travaux** quand deux toits et une peinture doivent être déplacés la même semaine. Une personne choisit.`,
        `**Relire les saisons passées :** « quels travaux avons-nous déplacés pour rien en octobre ? », avec les fiches ouvertes à côté de la réponse.`,
      ], after: [
        `**Elle n’invente pas de prévision.** Chaque nombre du message vient du service météo, et un toucher ouvre la ligne d’origine, avec son heure. Si la donnée manque, l’IA écrit qu’elle manque. Mesurez-la avec vos propres phrases avant de la laisser écrire aux équipes. Pour garder ces données chez vous, une [IA privée](${L.ai}) peut tourner sur vos serveurs.`,
      ] },
      { heading: 'Application météo agricole : la nuit, le vent et l’étiquette', body: [
        `Une ferme a les mêmes besoins qu’un toit : un lieu, des heures, une limite, quelqu’un qui décide. Seules les heures changent.`,
      ], list: [
        `**Le froid de la nuit dans une serre.** Le créneau va du coucher au lever du soleil. L’alerte utile arrive avant la tombée de la nuit, quand on peut encore fermer, chauffer ou couvrir.`,
        `**Le traitement et le vent.** La limite vient de l’étiquette du produit et de l’agronome. L’application la recopie, et cherche dans la journée les heures qui la respectent.`,
        `**La parcelle, pas la commune.** Un fond de vallée et un plateau peuvent avoir deux prévisions.`,
        `**Une mesure sur place** complète la prévision : un thermomètre dans la serre dit ce qu’il fait, la prévision dit ce qu’il pourrait faire.`,
      ], after: [
        `Cette page ne donne aucun conseil agricole. Pour le suivi des parcelles, voyez [l’application de gestion agricole](${L.ferme}) ; pour les capteurs, [la serre connectée](${L.serre}).`,
      ] },
      { heading: 'Au soleil, sans réseau, en deux langues', body: [
        `L’écran se lit sur un toit, à midi, avec des gants.`,
      ], list: [
        `**Un grand texte et un fort contraste.** Le créneau tient sur un écran, sans glisser.`,
        `**Hors ligne,** la dernière prévision et la dernière décision restent lisibles, avec leur âge. La fiche ne se vide pas dans une cave.`,
        `**Un dessin et un mot.** Jamais une couleur seule : au soleil, l’orange et le rouge se ressemblent.`,
        `**Français et arabe,** avec les mêmes heures et les mêmes nombres. Dans l’écran arabe, les heures du créneau se suivent de droite à gauche. Voyez [l’application en arabe et en français](${L.langues}).`,
      ], after: [
        `Pour un événement, la même fiche sert au montage, à la scène et au public, avec trois limites et trois personnes : voyez [le logiciel de gestion d’événement](${L.evenement}).`,
      ] },
      { heading: 'Une fiche de travail, remplie', body: [
        `Voici le toit de la scène, avec l’application cette fois. La fiche est construite, et les dates tombent bien un mardi, un mercredi et un jeudi.`,
      ], list: [
        `**Travail :** étanchéité d’un toit plat, dépose et pose.`,
        `**Lieu :** la résidence, point posé sur la carte. **Altitude :** 940 m.`,
        `**Créneau :** mercredi 14 octobre 2026, de 9 h 30 à 15 h.`,
        `**Condition et limite :** pluie, 30 % dans une heure du créneau. Fixée par le chef d’entreprise, revue chaque saison.`,
        `**Qui décide :** le chef de chantier, avant 19 h. **Remplaçant :** le conducteur de travaux.`,
        `**Premier message :** mardi 13 octobre à 9 h 30, « risque d’être déplacé ».`,
        `**Prévision vue :** celle du mardi, 18 h. 30 % à 11 h et à 12 h.`,
        `**Décision :** mardi à 18 h 40, « on déplace », à jeudi 15 octobre, même créneau.`,
        `**Plan B du mercredi :** préparation à l’atelier, à 8 h.`,
        `**Équipe prévenue :** cinq sur cinq, mardi à 19 h 05.`,
        `**Confirmation :** mercredi à 6 h, « le toit reste fermé aujourd’hui ».`,
        `**Le soir, sur place :** « il a plu ».`,
      ], after: [
        `Si la pluie n’était pas venue, la décision aurait été la même, et elle aurait été bonne : elle suivait la règle, avec ce que l’on savait mardi à 18 h 40.`,
      ] },
      { heading: 'La même fiche, vide, à copier', body: [
        `Remplissez-la à la main pour cinq travaux de la semaine prochaine. Les lignes difficiles à remplir sont celles qu’il faut régler avant de parler d’écrans.`,
      ], list: [
        `**Travail :** [ ]`,
        `**Lieu, point sur la carte :** [ ] **Altitude :** [ ] m`,
        `**Créneau :** [jour, de … à …]`,
        `**Condition et limite :** [pluie ; rafales ; chaleur ; froid ; sable] à partir de [ ], source de la limite : [ ]`,
        `**Qui décide, avant quelle heure :** [ ] **Remplaçant :** [ ]`,
        `**Premier message le :** [ ] **Confirmation le :** [ ]`,
        `**Plan B :** [ ]`,
        `**Décision :** [on garde ; on déplace ; on attend] **Heure :** [ ]`,
        `**Prévision vue :** [service, heure de la prévision, valeurs]`,
        `**Équipe prévenue :** [ ] sur [ ]`,
        `**Le soir, sur place :** [ ]`,
      ] },
      { heading: 'La première version : un travail, une équipe, une condition', body: [
        `Une version étroite, pendant un mois, montre si la règle tient.`,
      ], preOrdered: [
        `**Un seul type de travail,** celui dont la surprise coûte le plus.`,
        `**Une seule équipe** et ses sites, avec leurs coordonnées.`,
        `**Une seule condition,** la pluie par exemple.`,
        `**Une personne qui décide,** et un remplaçant.`,
        `**Deux messages,** le premier la veille, la confirmation le matin.`,
        `**L’âge de la prévision** et le dessin « pas de données », dès le premier jour.`,
      ], after: [
        `Peuvent attendre : les cartes animées, le sable, l’IA, les statistiques de saison, l’avis au client final.`,
      ] },
      { heading: 'Neuf erreurs à chercher dans une démonstration', body: [
        `Apportez un de vos sites et un créneau réel de demain. Demandez à voir chaque cas.`,
      ], list: [
        `**Une icône pour la journée** sur la fiche d’un travail de cinq heures.`,
        `**Un « 30 % » sans période :** de quelle heure à quelle heure ?`,
        `**Le centre-ville** utilisé pour un site en hauteur, sans le dire.`,
        `**Une limite unique** pour toutes les équipes.`,
        `**Une case vide** quand le service est coupé.`,
        `**Une prévision sans heure** de publication.`,
        `**« Aucune alerte »** affiché pour l’Algérie, alors qu’aucune source officielle n’est reliée.`,
        `**Une clé d’accès au service** rangée dans l’application du téléphone.`,
        `**Aucune ligne de mention** de la source des données.`,
      ] },
      { heading: 'Le premier mois : cinq choses à compter', body: [
        `Aucun gain n’est promis ici. Notez d’abord le mois précédent, même de mémoire.`,
      ], list: [
        `**Les travaux déplacés,** sur le total des travaux prévus.`,
        `**Les travaux déplacés pour rien.** Il y en aura. Zéro peut vouloir dire que le seuil est trop haut.`,
        `**Les travaux surpris.**`,
        `**Les messages ouverts,** et par qui.`,
        `**Les décisions prises avant l’heure limite.** C’est le nombre qui dépend de vous, pas du ciel.`,
      ], after: [
        `Si les messages sont ouverts et que les décisions arrivent tard, le problème n’est pas la météo : il manque un nom, ou une heure limite.`,
      ] },
      { heading: 'Douze phrases pour le cahier des charges', body: [
        `Chacune se vérifie. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Chaque travail porte un point sur la carte, une altitude, une heure de début et une heure de fin.`,
        `La fiche montre la prévision du créneau, heure par heure, et la limite du travail à côté.`,
        `Chaque limite est rattachée à un type de travail, avec sa source, son auteur et sa date ; le bureau la modifie sans développeur.`,
        `Chaque prévision affiche le nom du service, son heure de publication et son âge.`,
        `Sans prévision reçue, l’écran affiche « pas de données », avec un dessin différent de « pas de pluie ».`,
        `Le serveur interroge le service, jamais le téléphone ; il respecte l’heure d’expiration et n’envoie pas ses demandes à l’heure pile.`,
        `Un premier message et une confirmation partent aux heures fixées par type de travail ; aucun n’est envoyé la nuit sans accord écrit.`,
        `Chaque message contient le lieu, les heures, la raison, la proposition et le nom de la personne qui décide.`,
        `Sans réponse à l’heure limite, le remplaçant est prévenu.`,
        `Chaque décision est enregistrée avec son auteur, son heure et la prévision affichée à ce moment-là.`,
        `Un avertissement officiel a sa propre zone, avec l’autorité et l’heure ; sans source reliée, la zone le dit.`,
        `La mention exigée par le service météo figure dans l’application, et ses conditions ont été lues à une date notée.`,
      ] },
      { heading: 'La recevoir en rejouant le mercredi dernier', body: [
        `On ne peut pas commander la pluie le jour de l’essai. On peut rejouer un jour passé, avec la prévision enregistrée ce jour-là.`,
      ], list: [
        `**Choisissez trois jours :** un jour de pluie annoncée, un jour de surprise, un jour calme.`,
        `**Chargez la prévision de la veille,** telle qu’elle était, puis avancez l’horloge de l’essai.`,
        `**Notez les messages :** à quelle heure, à qui, avec quels mots.`,
        `**Coupez le service** au milieu de la journée. L’âge doit grandir à l’écran, puis « pas de données » apparaître.`,
        `**Laissez la personne qui décide ne pas répondre.** Le remplaçant doit être prévenu.`,
        `**Changez l’unité du vent** dans les données d’essai : la limite doit se déclencher au même moment.`,
        `**Ouvrez la fiche le lendemain.** La prévision affichée est celle du moment de la décision, pas la dernière.`,
      ], after: [
        `Demandez ces enregistrements dès le début du projet : une prévision passée qui n’a pas été gardée peut être introuvable ensuite. Pour organiser l’essai, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**La prévision change à 5 h.** La fiche est recalculée. « Nouvelle prévision : 10 % au lieu de 30 %. Garder la décision ? »`,
        `**Le service est muet.** La dernière prévision reste. « Prévision de minuit, il y a 7 heures. Service sans réponse. »`,
        `**Le bureau déplace le travail.** Les anciens messages s’annulent. « Toit : désormais jeudi, 9 h 30. Ignorez l’alerte de mercredi. »`,
        `**Deux équipes sur un site.** Chacune a sa limite. « Peinture : on déplace. Électricité intérieure : rien ne change. »`,
        `**Un site sans coordonnées.** Aucun calcul. « Ce site n’est pas placé sur la carte : pas de prévision. »`,
        `**30 % pendant le créneau.** Le décideur est prévenu. « Limite atteinte à 11 h et à 12 h. On garde, on déplace ou on attend ? »`,
        `**De la pluie hors du créneau.** Pas d’alerte, une ligne. « Pluie possible à 18 h, après la fin du travail. »`,
        `**Une rafale annoncée.** Seul le levage est prévenu. « Rafales au-dessus de la limite de l’engin à 14 h. Le responsable décide. »`,
        `**La personne qui décide est en congé.** Le remplaçant reçoit le message. « Vous décidez aujourd’hui, à la place du chef de chantier. »`,
        `**Un téléphone éteint.** Le bureau le voit. « Un membre de l’équipe n’a pas ouvert la décision. L’appeler ? »`,
        `**Un avertissement officiel est publié.** Il s’affiche dans sa zone. « Avertissement officiel, publié à 16 h. Lire le texte de l’autorité. »`,
        `**Le travail a déjà commencé.** Le ton change. « Pluie possible dans deux heures. Temps prévu pour refermer : une heure. »`,
      ], after: [
        `La dernière situation mérite sa propre règle : combien de temps faut-il pour refermer, ranger ou abriter ? Ce délai s’écrit sur la fiche, avant le premier jour.`,
      ] },
      { heading: 'Dix mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**API :** la porte par laquelle un logiciel demande des données à un autre.`,
        `**Passage du modèle (forecast run) :** un calcul complet de la prévision, avec son heure de départ.`,
        `**Résolution :** la taille des carreaux de la grille ; deux sites dans le même carreau partent de la même valeur.`,
        `**Percentile :** la valeur sous laquelle se trouve une part donnée des scénarios ; le 90e percentile du vent est dépassé par un scénario sur dix.`,
        `**UTC :** l’heure commune des services ; l’Algérie a une heure de plus.`,
        `**Cache :** la copie gardée par votre serveur pour ne pas redemander la même chose.`,
        `**Expiration :** l’heure à partir de laquelle une nouvelle demande a un sens.`,
        `**GRIB :** un format de fichiers pour les données de modèles météo.`,
        `**Mention de la source (attribution) :** la ligne que la licence oblige à afficher.`,
        `**Seuil (threshold) :** la valeur qui déclenche un message.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application météo en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez-en trois, et posez à chacune les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Les entreprises d’intelligence artificielle](${L.topia}), si vous voulez une IA dans les messages`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec les données météo. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Que voit l’équipe quand le service météo ne répond pas ? »**`,
        `**« Qui relit les conditions d’utilisation des données, et où est la ligne de mention ? »**`,
        `**« La donnée dont notre règle a besoin existe-t-elle pour l’Algérie ? »**`,
        `**« Combien de demandes par jour, et à quelle seconde partent-elles ? »**`,
        `**« Comment changeons-nous une limite sans vous appeler ? »**`,
        `**« Pouvez-vous rejouer un jour passé devant nous ? »**`,
      ] },
      { heading: 'Symloop, et votre prochain mercredi', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Apportez-y un jour passé à rejouer.`,
        `**Le code et les comptes au nom du client,** y compris le compte ouvert auprès du service météo. Pour toute autre règle, par exemple la durée de garde des prévisions, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Venez avec trois travaux de la saison dernière : un déplacé pour rien, un surpris, un sauvé. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur une application météo', faq: [
        { q: 'Quelle application météo utiliser en Algérie ?', a: `Pour un usage personnel, l’écran météo de votre téléphone, lu heure par heure, et le site de l’office national, meteo.dz, pour l’information officielle. Une application à vous n’a de sens que si une équipe, un lieu et une limite changent chaque jour.` },
        { q: 'Peut-on utiliser des données météo ouvertes dans une application commerciale ?', a: `Lisez la licence de chaque service. Deux des sources citées ici, MET Norway et ECMWF, publient des données sous licence CC BY 4.0, qui permet cet usage si la source est mentionnée. Les conditions d’accès s’ajoutent à la licence.` },
        { q: 'Combien de jours à l’avance peut-on prévoir ?', a: `L’API de Google annonce jusqu’à 10 jours, le service européen CAMS cinq jours pour la poussière, lu le 1er janvier 2027. Notre conseil : servez-vous des derniers jours pour préparer un plan B, et des dernières heures pour décider.` },
        { q: 'Que veut dire 30 % de pluie ?', a: `À peu près trois fois sur dix, il tombera au moins une petite quantité d’eau à cet endroit pendant la période indiquée. Ce nombre ne dit ni la durée ni la quantité. Regardez la période : une journée ou une heure ?` },
        { q: 'Peut-on avoir la prévision exacte de mon chantier ?', a: `On peut demander la prévision pour ses coordonnées et son altitude, ce qui vaut mieux que celle de la ville. « Exacte », non : la grille a une taille, et le relief compte. Pour savoir ce qu’il fait sur place, il faut mesurer sur place.` },
        { q: 'L’application recevra-t-elle les alertes officielles ?', a: `Pas automatiquement. Dans le tableau de couverture de Google lu le 1er janvier 2027, la colonne des alertes porte un tiret pour l’Algérie. Demandez à l’office national quel accès existe, et gardez une zone séparée pour l’avertissement officiel.` },
        { q: 'Peut-on prévoir le vent de sable ?', a: `Le service européen CAMS publie chaque jour des prévisions à cinq jours qui comprennent la poussière du désert. Comparez-les pendant une saison à ce que vos chauffeurs ont vu avant d’en faire une alerte.` },
        { q: 'Existe-t-il une application météo agricole à construire soi-même ?', a: `Le principe est le même que pour un toit : la parcelle, les heures, la limite, la personne. Les limites viennent de l’étiquette du produit et de l’agronome. Commencez par une serre et le froid de la nuit.` },
        { q: 'L’application fonctionne-t-elle sans réseau ?', a: `La dernière prévision et la dernière décision restent lisibles, avec leur âge. Une nouvelle prévision demande du réseau. L’écran doit distinguer les deux.` },
        { q: 'Faut-il sa propre station météo ?', a: `Seulement si la décision dépend d’une mesure à un endroit précis, comme le vent sur un mât. Une station dit ce qu’il fait maintenant, pas ce qu’il fera demain.` },
        { q: 'L’IA peut-elle mieux prévoir la pluie ?', a: `Ne croyez aucune promesse sur ce point sans essai sur vos propres sites. Dans votre application, l’IA sert à écrire le message et à relire les saisons. Les nombres viennent du service météo.` },
        { q: 'Par où commencer ?', a: `Par une feuille. Un type de travail, une limite en une phrase, une personne qui regarde à 18 h. Notez pendant un mois les travaux déplacés, déplacés pour rien et surpris. Ce cahier sera votre meilleur document de départ.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Vingt-trois heures sur vingt-quatre, elle disait vrai.' },
      { after: 3, text: 'Les quatre écrans contiennent la même prévision. Un seul répond à la question.' },
      { after: 11, text: 'Trop tard, personne ne peut rien changer. Trop tôt, l’équipe apprend à ne plus lire.' },
    ],
    cta: { eyebrow: 'Vos travaux, vos sites, vos limites', title: 'Quel travail la pluie a-t-elle surpris, chez vous ?', body: 'Envoyez-nous trois travaux de la saison dernière : le lieu, les heures, ce qui était annoncé et ce qui est arrivé. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.btp, kind: 'Bâtiment', name: 'Logiciel BTP : devis, chantier, marge' },
      { href: L.planning, kind: 'Équipe', name: 'Planning : qui travaille demain' },
      { href: L.notifs, kind: 'Messages', name: 'Notifications : quel canal pour quel message' },
      { href: L.iot, kind: 'Capteurs', name: 'Choisir un intégrateur IoT' },
      { href: L.ferme, kind: 'Agriculture', name: 'Application de gestion agricole' },
      { href: L.topapp, kind: 'Liste sourcée', name: 'Les entreprises de développement d’applications' },
    ] },
  },
  en: {
    kind: 'Waterproofing, painting, lifting, solar, farms and greenhouses, events, delivery, tourism, founders · Algeria · 2027',
    title: 'Weather app in Algeria (2027): the icon said sun, and it rained for one hour on the open roof',
    dek: 'The forecast already exists, and you can obtain it. What a company has to build is the decision: for this job, at this place, in these hours, do we go, wait or move it, and who is told.',
    publishedAt: 'January 2027', readTime: '40 min read', author: 'Symloop', about: ['Weather app', 'Weather app Algeria', 'Weather software for business', 'Farm weather app', 'Weather alerts', 'Hourly forecast', 'Site weather', 'Weather API'],
    intro: [
      `**Weather app: the forecast itself can be obtained from an existing service; what a company has to build is the decision.** For this job, at this place, in these hours: do we go, wait or move it, and who is told. The application is therefore built around four things: the place of the job, its hours, its own limits, and a person who decides.`,
      `This page is for a company whose work is stopped, moved or ruined by the weather: waterproofing, outdoor painting, concrete, lifting equipment hire, solar panels, farms and greenhouses, outdoor events, delivery, supplies for fishing boats, tourism. It is also useful to a founder with an idea for a weather service. No coding knowledge is needed.`,
      `**Do you only want to know if it will rain tomorrow?** The weather screen already on your phone and [the site of the national weather office, meteo.dz](${L.onm}), answer that question. This page will teach you nothing more.`,
      `**The examples are constructed:** the waterproofing company, the roof, the five people, the 60 job days, the 20 stoppages, the 24 jobs at risk, the 50 phones and the 12 sites. They show a mechanism and do not measure any real forecast. The information from the pages cited is real, read on 1 January 2027; these pages may change.`,
    ],
    sections: [
      { heading: 'Twenty-three dry hours, and one hour of rain', body: [
        `The scene is constructed for the example. A waterproofing company has to open a flat roof on a Wednesday, from 9:30 to 15:00: remove the old layer, lay the new one.`,
      ], preOrdered: [
        `**Tuesday evening.** Five people check the weather, each on their own phone. They all see the same drawing: a sun, a small cloud, 24 degrees, “30%”.`,
        `**Wednesday, 8:00.** The sky is blue. The crew goes up.`,
        `**9:30.** The roof is open. The old layer has been removed.`,
        `**From 11:00 to 12:00, it rains.** One hour. The new layer has not been laid. Water enters the flat below.`,
        `**12:10.** The sun is back.`,
      ], after: [
        `**The icon was not wrong.** It summed up a whole day, for the whole town, in one drawing. For twenty-three hours out of twenty-four, it was right.`,
        `Nobody had asked the question of the job: “from 9:30 to 15:00, on this roof, can we stay open?” The answer existed. Hour by hour, Tuesday evening’s forecast showed the risk between 11:00 and 13:00.`,
      ] },
      { heading: 'The short answer, in nine decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**The screen shows the window of the job,** not the day.`,
        `**30% does not mean no.** It happens three times out of ten.`,
        `**The limit belongs to the kind of job,** not to the application.`,
        `**The place is the place of the job,** with its altitude, not the town.`,
        `**Two messages:** a first one, “this job may move”, then a confirmation.`,
        `**Missing data never looks like missing rain.**`,
        `**The age of the forecast is displayed.**`,
        `**A named person decides,** and the decision is recorded.`,
        `**Our calculation and an official warning** are two separate areas.`,
      ], after: [
        `**What this page does not cover.** Notification channels: [push, SMS, WhatsApp](${L.notifs}). Working offline: [the offline application](${L.horsligne}). Running a construction company: [construction software](${L.btp}). Installers: [the solar installer](${L.solaire}). Who works tomorrow: [crew planning](${L.planning}). Maps: [the interactive map](${L.carte}).`,
      ] },
      { heading: 'Do you need to build one? Three honest cases', body: [
        `Only one of the three cases calls for development.`,
      ], preOrdered: [
        `**One person, one place.** The weather screen on the phone, read hour by hour, is enough.`,
        `**A few jobs a week.** A rule written on a sheet of paper: “at 30% in the window, we do not open”. And one person who checks every evening at 18:00. Try this for a month before talking about software.`,
        `**Your own feature.** It is justified when jobs, places, crews and limits change every day, and the message must reach the right people.`,
      ], after: [
        `The sheet of paper is not second best. It is the draft of the application: if the rule does not fit in one sentence on paper, no software will find it for you.`,
      ] },
      { heading: 'One drawing for the day, six boxes for the roof', body: [
        `Here is the same constructed Wednesday, with the same Tuesday evening forecast, shown in four ways. An hour is “at risk” when the chance of rain reaches the limit of this roof, 30%, inside the window. There are two: the 11:00 hour and the 12:00 hour. It is “named” when the screen gives it a box of its own. Choose the screen.`,
      ], visual: 'fenetre', after: [
        `**One icon for the day:** 1 box to read, 0 hours at risk named out of 2. The risk is somewhere in 24 hours. **Morning, afternoon, evening:** 3 boxes, still 0 out of 2. The risk hides in 12 hours, split between two drawings.`,
        `**Hour by hour:** 24 boxes, and 2 out of 2. Everything is there, provided you know the window and the limit. **The job’s window:** 6 boxes, 2 out of 2, and one sentence: “This roof stays closed on Wednesday”.`,
        `**All four screens hold the same forecast. Only one answers the question.** The 30% of the day and the 30% from 11:00 to 13:00 are the same possible shower: the drawing had spread it over the whole day.`,
      ] },
      { heading: 'What “30%” means, and what it does not say', body: [
        `The page of a United States weather service office, the Atlanta one, [explains this percentage](${L.pop}): it is the probability that the forecast point receives at least 0.01 inch of rain, about 0.25 mm.`,
      ], list: [
        `**It does not say how long** it will rain.`,
        `**It does not say how much** will fall.`,
        `**It covers a period.** “30%” for a day and “30%” for an hour are two different pieces of information.`,
        `**It does not say “no”.** Ten days forecast at 30% means about three days of rain, if the forecast is well calibrated.`,
      ], after: [
        `Ask the service you choose for its own definition, and copy it into the specification. Show the expected amount too when it exists: a trace of water and a downpour do not stop the same jobs.`,
      ] },
      { heading: 'At what percentage do we move the job?', body: [
        `Here are 60 constructed job days. Each one carries the chance of rain forecast for its hours, then what happened. The set is calibrated honestly: among the days forecast at 30%, three out of ten had rain. In total, it rained on 21 days. Move the threshold.`,
      ], visual: 'seuil', after: [
        `**At 10%:** 34 days moved for nothing, none caught. **At 30%:** 17 and 3. **At 50%:** 7 and 8. **At 80%:** 1 and 17. No threshold gives zero and zero: we calculated them all.`,
        `**The right threshold depends on the cost of a mistake, not on the weather.** In this example, if a day caught by rain costs you as much as three days moved for nothing, the best threshold is 30%. If it costs as much as ten, it is 10%. If the two mistakes cost the same, 50% or 60%.`,
        `Opening a roof and painting a fence therefore do not have the same threshold, on the same day, in the same place. **Write it for each kind of job.** Ask the crew leader: “how many mornings lost for nothing would you accept to avoid a single bad surprise?” Their answer is your first setting.`,
      ] },
      { heading: 'Each job has its own limits', body: [
        `Rain stops waterproofing, a gust stops lifting, heat stops a paint job. Here are constructed examples, to be replaced by the answers of your crews and by the manufacturers’ instructions.`,
      ], list: [
        `**Waterproofing:** rain in the window, and the condition of the surface beforehand.`,
        `**Outdoor painting:** rain, heat, cold. The bounds are on the product’s data sheet.`,
        `**Lifting:** gusts. The limit is in the manual of the machine, never on this page.`,
        `**Greenhouse:** cold at night, gusts.`,
        `**Outdoor event:** gusts for the structures, rain for the public and the equipment.`,
        `**Delivery:** dust and visibility on the road.`,
      ], after: [
        `**We give no limit in figures for a crane, scaffolding, work at height or exposure to heat.** Those numbers come from the manufacturer’s manual, the safety manager and the law. The application copies them, with their source and the date.`,
        `**An application never authorises a dangerous job.** It can say “the limit is reached”. It does not say “you can go”: it says “no limit reached in the 18:00 forecast”, and the person in charge looks at the sky, the site and the machine.`,
      ] },
      { heading: 'The town is not the site', body: [
        `“Weather in Blida” does not describe a site 900 m above it. The temperature there can be quite different, and so can the fog. So the application asks for the place of the job, once, on a map.`,
      ], list: [
        `**A point placed on the map** when the site is created, then corrected on site if needed. See [the interactive map](${L.carte}).`,
        `**The altitude of the ground,** in metres. In the Locationforecast service of the Norwegian Meteorological Institute, [this parameter adjusts the temperature](${L.lff}), and nothing else. The documentation of the service says that its built-in topography is rather coarse and may be incorrect in hilly terrain.`,
        `**Wind at 10 metres.** That is the height at which [this service gives the wind](${L.dm}). The wind at the top of a mast or a building is another question.`,
      ], after: [
        `If the decision depends on the wind at a precise spot, measure it at that spot: a wind gauge on site, connected to the application. That is the subject of [the IoT integrator](${L.iot}). To find your way offline, see [offline GPS](${L.gps}).`,
        `**A site without coordinates has no forecast.** The screen says so, instead of silently using the town centre.`,
      ] },
      { heading: 'Desert dust has its own source', body: [
        `A delivery to the South, fresh paint, panels to clean: dust matters as much as rain. It is not necessarily part of an ordinary forecast.`,
      ], list: [
        `**A public source exists.** The European service CAMS [publishes five-day forecasts every day](${L.cams}) of particles in the air, with desert dust given separately.`,
        `**It is not a visibility in metres on your road.** The page describes an amount of particles through the whole height of the air. It has to be compared with what your drivers really saw.`,
        `**The driver remains a source.** A button “dust, I cannot see far” alerts those coming behind.`,
      ], after: [
        `Start by showing it without any alert for one season. Add a limit when you know from which value your rounds were stopped. For the round itself, see [the app for delivery drivers](${L.livreur}).`,
      ] },
      { heading: 'What should the application watch?', body: [
        `Here is a constructed season: five crews, one for each kind of job, and 20 stoppages caused by rain, gusts, heat, cold or dust. Each condition ticked sends a message to all five crews, on every day it is forecast. Only rain is ticked at the start.`,
      ], visual: 'conditions', after: [
        `**Rain only:** 8 stoppages announced out of 20, and 45 messages. **All five conditions for everyone:** 20 out of 20, but 160 messages. The painter receives the gusts meant for the crane, the crane operator receives the frost meant for the greenhouse.`,
        `**Conditions attached to each kind of job: the same 20 stoppages, and 54 messages.** That is 106 messages fewer, without missing a single stoppage.`,
        `A phone that rings for other people may end up on silent, even on the day it rings for you. The setting “who receives what” is therefore not a detail for later: it is half of the product.`,
      ] },
      { heading: 'Our calculation, and the official warning', body: [
        `“The limit of this roof is reached” is a calculation made by your application. A warning published by an authority is something else. Mixing them would be a mistake.`,
      ], list: [
        `**A fact to know for Algeria.** In [the coverage table of Google’s Weather API](${L.gwc}), read on 1 January 2027, the row for Algeria has current conditions, daily and hourly forecast, hourly history, minute forecast and weather maps. In the weather alerts column, there is a dash.`,
        `**Consequence:** an application built on this source alone receives no official warning for Algeria. There, a screen with no alert does not mean “nothing to report”.`,
        `**An international register exists.** The World Meteorological Organization keeps a register of alerting authorities, at alertingauthority.wmo.int. Algeria has an entry in it.`,
        `**Official Algerian information** can be read on [meteo.dz](${L.onm}), the site of the national office. We have not checked whether it offers access to data for applications: ask them.`,
      ], after: [
        `**On the screen, two areas.** “Our calculation”, with the rule and the forecast used. “Official warning”, with the authority, the time of publication and a link. If no official source is connected, the area says: “not connected, see meteo.dz”. Never invent an official warning colour.`,
      ] },
      { heading: 'How many hours before should people be told?', body: [
        `Here are 24 constructed jobs, all at risk. Each crew needs a certain notice to do something else with its day. And each forecast becomes right at a certain moment, sometimes two days before, sometimes the day before. Move the sending time.`,
      ], visual: 'preavis', after: [
        `**One hour before:** only 1 alert contradicted, but only 2 arrive in time. **6 hours:** 11 in time, 10 useful. **12 hours:** 18 in time, 14 useful, the best result. **24 hours:** 22 in time, but 10 contradicted, and 12 useful. **48 hours:** all arrive in time, 15 are contradicted, 9 remain useful.`,
        `**Too late, nobody can change anything. Too early, the crew learns to stop reading.** No single hour solves both problems.`,
        `**Two messages do better than one.** The first, 24 hours before: “this job may move, prepare the other one”. The second, 6 hours before: “confirmed” or “the job goes ahead”. In the same example, 18 jobs out of 24 are handled well, against 14 with the best single message.`,
        `Count these hours in waking hours. For a job at 9:30, six hours before is 3:30 in the morning: the application calculates at 3:30 and writes at 6:00.`,
      ] },
      { heading: 'A sentence people understand on the stairs', body: [
        `The message is read standing up, with one hand. It fits in one sentence and holds five things: the place, the hours, the reason, the proposal, and who decides.`,
      ], list: [
        `**A bad message:** “Beware of bad weather.” Where? When? What should be done?`,
        `**A good message:** “Roof of the residence, Wednesday: 30% chance of rain from 11:00 to 13:00, at the limit we set. Proposal: Thursday, same crew. The site supervisor decides before 19:00.”`,
        `**The confirmation:** “Roof of the residence: moved to Thursday, 9:30. On Wednesday, meet at the workshop at 8:00.”`,
      ], after: [
        `Write these sentences with the crews, in French and in Arabic, before drawing a single screen. A message without a proposal leaves each person looking for their own solution.`,
      ] },
      { heading: '“Seen”, “decided”, “crew told”', body: [
        `Three different words, three different moments. A screen that only shows “sent” confuses them.`,
      ], list: [
        `**“Seen”:** the person who decides has opened the message. Nothing is settled yet.`,
        `**“Decided”:** they have chosen, with the time and the forecast they had in front of them.`,
        `**“Crew told”:** each member has received the decision, and the screen names those who have not opened it.`,
      ], after: [
        `The office looks at the third line. It calls the one person who has not opened it, instead of calling all five. The change is then carried over to [the crew planning](${L.planning}) and to [the shared calendar](${L.agenda}).`,
      ] },
      { heading: 'The phone sleeps, the server keeps watch', body: [
        `Who watches the sky at 5:00 in the morning? Not an application closed in a pocket.`,
      ], list: [
        `**On Android,** the documentation on background tasks sets a minimum interval of 15 minutes for a repeated task, and the real interval also depends on the optimisations of the system. It is not a clock.`,
        `**For sending,** the Firebase documentation says that delivery of [high priority](${L.fcm}) messages is attempted immediately, even when the device is in Doze mode.`,
      ], after: [
        `**So the company’s server watches the weather, and it wakes the phone when a limit is reached.** “Attempted immediately” is not “received”: a phone that is switched off does not ring. That is the reason for the “crew told” line, and for the second channel described in [notifications](${L.notifs}).`,
      ] },
      { heading: 'A person decides, and the application remembers', body: [
        `The application advises. A named person decides. Without a name, the sentence “we saw the alert” binds nobody.`,
      ], list: [
        `**One person in charge of the decision for each job,** shown in the message.`,
        `**A replacement,** told if the first person has not opened the message by the deadline.`,
        `**Three buttons:** “go ahead”, “move it”, “wait for the next forecast”.`,
        `**A complete record:** the decision, its time, its author, and the forecast as it was at that moment.`,
      ], after: [
        `This last point protects the person. The next day, the forecast has changed and everyone finds it obvious. The sheet shows what was known at the time of choosing. You then judge the rule, not the person.`,
      ] },
      { heading: 'Where the forecast comes from: four official descriptions', body: [
        `Four sources, in an order that is not a ranking. Everything comes from their pages, read on 1 January 2027.`,
      ], list: [
        `**The Norwegian Meteorological Institute (MET Norway).** Outside the Nordic region, the forecast is updated every 6 hours. Data under the CC BY 4.0 licence, with compulsory credit. [Its terms of service](${L.met}) ask you to identify yourself, not to ask again before the time given in “Expires”, to stay below 20 requests a second for all installations together unless there is a special agreement, to give 4 decimals at most in coordinates, and to run a mobile app through its own server, with an exception for low volumes.`,
        `**ECMWF, the European centre.** [A subset of its real-time forecasts](${L.ecm}) is open, under the CC BY 4.0 licence, with commercial use allowed if the source is credited. Since 20 October 2026, a finer resolution of 0.1 degree has been published. The files are in GRIB2 format: this is work for a technical team.`,
        `**Apple WeatherKit.** [A Swift interface](${L.wk}) for Apple’s platforms and a REST interface for the others. The Apple Weather trademark and a link to the other data sources must be displayed.`,
        `**Google’s Weather API.** Its overview page gives up to 240 hours of hourly forecast and up to 10 days of daily forecast. For Algeria, go back to the coverage table mentioned above.`,
      ], after: [
        `**Check that the data your rule needs exists for Algeria.** A real example: [the data page of MET Norway](${L.dm}) shows one table for the Nordic region and another for the rest of the world. The second has the amount of rain hour by hour and the wind speed, but neither the probability of rain nor gusts. A “30%” or “gusts” rule would therefore need another source, or another rule, in millimetres for example.`,
        `**Read the terms before choosing, and write the credit line into the specification.** An open licence is not an absence of rules.`,
      ] },
      { heading: 'Who asks the service, and how many times?', body: [
        `A constructed company has 50 phones and 12 sites. Four designs give more or less the same screen on a normal day. Choose one, and look at the number of requests.`,
      ], visual: 'demandes', after: [
        `**Each phone at every opening:** 600 requests a day, with 12 openings for each phone. **Each phone every hour on the hour:** 1200, 50 of them in the same second. **The server, every hour, for each site:** 288. **The server, once the forecast has expired, every 6 hours:** 48.`,
        `Compare with a real fact: the terms of MET Norway set 20 requests a second for a whole application, all phones included. Its questions page also asks you never to schedule requests on the hour. In the example, 50 phones are enough to go over that limit.`,
        `**If the forecast changes every 6 hours, 240 of the server’s 288 requests bring back the same answer.** Asking faster does not make the sky more predictable.`,
        `And when the service is silent, at 14:20? In the first two designs, the crew sees an empty screen. In the other two, it sees the last forecast, with its age.`,
      ] },
      { heading: '“No data” is not “no rain”', body: [
        `A silent error. The service does not answer, the box is empty, and an empty box looks like an empty sky.`,
      ], preOrdered: [
        `**First, the last forecast received,** with its age in large letters: “12:00 forecast, 2 h 20 min ago”.`,
        `**Then, when it is too old to decide with:** “no forecast since Tuesday 18:00”. This maximum age is written for each kind of job.`,
        `**Absence has a drawing of its own.** Not a sun, not a cloud, not a zero: a hatched box and a word.`,
        `**The server tells the office,** which looks elsewhere and decides by hand.`,
      ], after: [
        `The same care applies to a “0”. Zero millimetres forecast and zero data received are two opposite sentences: the software does not store them in the same way.`,
      ] },
      { heading: 'Changing service without rebuilding the application', body: [
        `A service changes its terms, or you find one that suits you better. Your application must not depend on it everywhere.`,
      ], list: [
        `**Units.** Wind comes in metres per second from one, in kilometres per hour from another: 10 m/s is 36 km/h. A limit compared with the wrong unit triggers nothing.`,
        `**Times.** A service may give its times in universal time (UTC). Algeria is one hour ahead: rain at 10:00 UTC falls at 11:00.`,
        `**The period.** “Rain at 11:00” can mean the hour that starts or the hour that ends. Have it written down.`,
        `**A single place in the software** translates this data into your own format. Changing service means changing that place.`,
      ], after: [
        `Test with a known case: a shower forecast at 10:00 UTC must appear at 11:00 on the sheet of the roof. To connect other tools to this feature, see [integration through an API](${L.api}).`,
      ] },
      { heading: 'In the evening, a single question', body: [
        `Every evening, the crew leader answers with one tap: “it rained”, “it did not rain”, “the wind stopped us”. Five seconds.`,
      ], after: [
        `After a season, the company owns what no service can sell it: its own days, with what was forecast and what happened on its own sites. It can redo the calculation of the 60 days with real days, and set the threshold of each job.`,
        `**This improves your rule, not the forecast.** Never write “our forecast is more accurate”. Write: “over our last 60 days, this threshold would have avoided these surprises, at the cost of these moves”.`,
      ] },
      { heading: 'What AI can do here, and what it does not do', body: [
        `AI can help in three places, under supervision.`,
      ], list: [
        `**Write the message** in plain French or Arabic, from the sheet.`,
        `**Propose a new order of jobs** when two roofs and a paint job have to move in the same week. A person chooses.`,
        `**Go through past seasons:** “which jobs did we move for nothing in October?”, with the sheets open next to the answer.`,
      ], after: [
        `**It does not invent a forecast.** Each number in the message comes from the weather service, and one tap opens the original line, with its time. If the data is missing, the AI writes that it is missing. Measure it with your own sentences before letting it write to the crews. To keep this data with you, a [private AI](${L.ai}) can run on your servers.`,
      ] },
      { heading: 'Farm weather app: the night, the wind and the label', body: [
        `A farm has the same needs as a roof: a place, hours, a limit, someone who decides. Only the hours change.`,
      ], list: [
        `**Cold at night in a greenhouse.** The window runs from sunset to sunrise. The useful alert arrives before nightfall, when it is still possible to close, heat or cover.`,
        `**Spraying and wind.** The limit comes from the product’s label and the agronomist. The application copies it, and looks for the hours of the day that respect it.`,
        `**The plot, not the municipality.** A valley floor and a plateau can have two forecasts.`,
        `**A measurement on site** completes the forecast: a thermometer in the greenhouse says what it is like, the forecast says what it could be like.`,
      ], after: [
        `This page gives no farming advice. To follow plots, see [the farm management application](${L.ferme}); for sensors, [the smart greenhouse](${L.serre}).`,
      ] },
      { heading: 'In the sun, offline, in two languages', body: [
        `The screen is read on a roof, at noon, with gloves on.`,
      ], list: [
        `**Large text and strong contrast.** The window fits on one screen, without scrolling.`,
        `**Offline,** the last forecast and the last decision stay readable, with their age. The sheet does not go blank in a basement.`,
        `**A drawing and a word.** Never a colour by itself: in the sun, orange and red look alike.`,
        `**French and Arabic,** with the same hours and the same numbers. On the Arabic screen, the hours of the window run from right to left. See [the application in Arabic and French](${L.langues}).`,
      ], after: [
        `For an event, the same sheet serves the set-up, the stage and the public, with three limits and three people: see [event management software](${L.evenement}).`,
      ] },
      { heading: 'A job sheet, filled in', body: [
        `Here is the roof of the scene, this time with the application. The sheet is constructed, and the dates do fall on a Tuesday, a Wednesday and a Thursday.`,
      ], list: [
        `**Job:** waterproofing of a flat roof, removal and laying.`,
        `**Place:** the residence, point placed on the map. **Altitude:** 940 m.`,
        `**Window:** Wednesday 14 October 2026, from 9:30 to 15:00.`,
        `**Condition and limit:** rain, 30% in any hour of the window. Set by the head of the company, reviewed every season.`,
        `**Who decides:** the site supervisor, before 19:00. **Replacement:** the works manager.`,
        `**First message:** Tuesday 13 October at 9:30, “may move”.`,
        `**Forecast seen:** Tuesday’s, 18:00. 30% at 11:00 and at 12:00.`,
        `**Decision:** Tuesday at 18:40, “move it”, to Thursday 15 October, same window.`,
        `**Plan B for Wednesday:** preparation at the workshop, at 8:00.`,
        `**Crew told:** five out of five, Tuesday at 19:05.`,
        `**Confirmation:** Wednesday at 6:00, “the roof stays closed today”.`,
        `**In the evening, on site:** “it rained”.`,
      ], after: [
        `If the rain had not come, the decision would have been the same, and it would have been a good one: it followed the rule, with what was known on Tuesday at 18:40.`,
      ] },
      { heading: 'The same sheet, empty, to copy', body: [
        `Fill it in by hand for five jobs of next week. The lines that are hard to fill in are the ones to settle before talking about screens.`,
      ], list: [
        `**Job:** [ ]`,
        `**Place, point on the map:** [ ] **Altitude:** [ ] m`,
        `**Window:** [day, from … to …]`,
        `**Condition and limit:** [rain; gusts; heat; cold; dust] at [ ] or more, source of the limit: [ ]`,
        `**Who decides, before what time:** [ ] **Replacement:** [ ]`,
        `**First message on:** [ ] **Confirmation on:** [ ]`,
        `**Plan B:** [ ]`,
        `**Decision:** [go ahead; move it; wait] **Time:** [ ]`,
        `**Forecast seen:** [service, time of the forecast, values]`,
        `**Crew told:** [ ] out of [ ]`,
        `**In the evening, on site:** [ ]`,
      ] },
      { heading: 'The first version: one job, one crew, one condition', body: [
        `A narrow version, for one month, shows whether the rule holds.`,
      ], preOrdered: [
        `**A single kind of job,** the one where a surprise costs the most.`,
        `**A single crew** and its sites, with their coordinates.`,
        `**A single condition,** rain for example.`,
        `**One person who decides,** and a replacement.`,
        `**Two messages,** the first the day before, the confirmation in the morning.`,
        `**The age of the forecast** and the “no data” drawing, from the first day.`,
      ], after: [
        `These can wait: animated maps, dust, AI, season statistics, notice to the end customer.`,
      ] },
      { heading: 'Nine mistakes to look for in a demonstration', body: [
        `Bring one of your sites and a real window for tomorrow. Ask to see each case.`,
      ], list: [
        `**One icon for the day** on the sheet of a five-hour job.`,
        `**A “30%” without a period:** from what time to what time?`,
        `**The town centre** used for a site on high ground, without saying so.`,
        `**A single limit** for all crews.`,
        `**An empty box** when the service is down.`,
        `**A forecast without its time** of publication.`,
        `**“No alert”** displayed for Algeria when no official source is connected.`,
        `**An access key to the service** stored in the phone application.`,
        `**No credit line** for the source of the data.`,
      ] },
      { heading: 'The first month: five things to count', body: [
        `No gain is promised here. First write down the previous month, even from memory.`,
      ], list: [
        `**Jobs moved,** out of all jobs planned.`,
        `**Jobs moved for nothing.** There will be some. Zero may mean the threshold is too high.`,
        `**Jobs caught by the weather.**`,
        `**Messages opened,** and by whom.`,
        `**Decisions taken before the deadline.** This is the number that depends on you, not on the sky.`,
      ], after: [
        `If messages are opened and decisions come late, the weather is not the problem: a name is missing, or a deadline.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be checked. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `Each job carries a point on the map, an altitude, a start time and an end time.`,
        `The sheet shows the forecast for the window, hour by hour, with the limit of the job beside it.`,
        `Each limit is attached to a kind of job, with its source, its author and its date; the office changes it without a developer.`,
        `Each forecast shows the name of the service, its time of publication and its age.`,
        `When no forecast has been received, the screen shows “no data”, with a drawing different from “no rain”.`,
        `The server asks the service, never the phone; it respects the expiry time and does not send its requests on the hour.`,
        `A first message and a confirmation leave at the times set for each kind of job; none is sent at night without written agreement.`,
        `Each message contains the place, the hours, the reason, the proposal and the name of the person who decides.`,
        `With no answer by the deadline, the replacement is told.`,
        `Each decision is recorded with its author, its time and the forecast displayed at that moment.`,
        `An official warning has its own area, with the authority and the time; with no source connected, the area says so.`,
        `The credit required by the weather service appears in the application, and its terms were read on a recorded date.`,
      ] },
      { heading: 'Accept it by replaying last Wednesday', body: [
        `You cannot order rain for the day of the test. You can replay a past day, with the forecast recorded on that day.`,
      ], list: [
        `**Choose three days:** a day when rain was forecast, a day that caught you out, a quiet day.`,
        `**Load the forecast of the day before,** as it was, then move the test clock forward.`,
        `**Write down the messages:** at what time, to whom, in what words.`,
        `**Cut off the service** in the middle of the day. The age must grow on the screen, then “no data” must appear.`,
        `**Let the person who decides stay silent.** The replacement must be told.`,
        `**Change the unit of the wind** in the test data: the limit must be triggered at the same moment.`,
        `**Open the sheet the next day.** The forecast displayed is the one from the time of the decision, not the latest.`,
      ], after: [
        `Ask for these recordings from the start of the project: a past forecast that was not kept may be impossible to find later. To organise the test, see [the acceptance test document](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the application does, what the person reads', body: [
        `For each case: the action, then the sentence displayed.`,
      ], list: [
        `**The forecast changes at 5:00.** The sheet is recalculated. “New forecast: 10% instead of 30%. Keep the decision?”`,
        `**The service is silent.** The last forecast stays. “Midnight forecast, 7 hours ago. No answer from the service.”`,
        `**The office moves the job.** The old messages are cancelled. “Roof: now Thursday, 9:30. Ignore Wednesday’s alert.”`,
        `**Two crews on one site.** Each has its own limit. “Painting: move it. Indoor electrical work: no change.”`,
        `**A site without coordinates.** No calculation. “This site is not placed on the map: no forecast.”`,
        `**30% during the window.** The person who decides is told. “Limit reached at 11:00 and at 12:00. Go ahead, move it or wait?”`,
        `**Rain outside the window.** No alert, one line. “Rain possible at 18:00, after the end of the job.”`,
        `**A gust is forecast.** Only the lifting crew is told. “Gusts above the limit of the machine at 14:00. The person in charge decides.”`,
        `**The person who decides is off duty.** The replacement receives the message. “You decide today, in place of the site supervisor.”`,
        `**A phone is switched off.** The office sees it. “One member of the crew has not opened the decision. Call them?”`,
        `**An official warning is published.** It appears in its own area. “Official warning, published at 16:00. Read the authority’s text.”`,
        `**The job has already started.** The tone changes. “Rain possible in two hours. Time planned for closing up: one hour.”`,
      ], after: [
        `The last situation deserves its own rule: how long does it take to close up, put away or cover? This time is written on the sheet, before the first day.`,
      ] },
      { heading: 'Ten words for talking with the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**API:** the door through which one piece of software asks another for data.`,
        `**Forecast run:** one complete calculation of the forecast, with its starting time.`,
        `**Resolution:** the size of the squares of the grid; two sites in the same square start from the same value.`,
        `**Percentile:** the value below which a given share of the scenarios falls; the 90th percentile of wind is exceeded by one scenario in ten.`,
        `**UTC:** the common time of the services; Algeria is one hour ahead.`,
        `**Cache:** the copy kept by your server so as not to ask for the same thing again.`,
        `**Expiry:** the time from which a new request makes sense.`,
        `**GRIB:** a file format for weather model data.`,
        `**Attribution:** the credit line that the licence requires you to display.`,
        `**Threshold:** the value that triggers a message.`,
      ] },
      { heading: 'The best companies to build a weather app in Algeria', body: [
        `This page ranks nobody. Start from lists with their sources, keep three, and ask each one the same questions.`,
      ], list: [
        `[Application development companies in Algeria, compared](${L.topapp})`,
        `[Mobile application development companies](${L.entapp})`,
        `[Artificial intelligence companies](${L.topia}), if you want AI in the messages`,
      ], after: [
        `These lists did not check the experience of these companies with weather data. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“What does the crew see when the weather service does not answer?”**`,
        `**“Who checks the terms of use of the data, and where is the credit line?”**`,
        `**“Does the data our rule needs exist for Algeria?”**`,
        `**“How many requests a day, and at which second do they leave?”**`,
        `**“How do we change a limit without calling you?”**`,
        `**“Can you replay a past day in front of us?”**`,
      ] },
      { heading: 'Symloop, and your next Wednesday', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Bring a past day to replay.`,
        `**Code and accounts in the client’s name,** including the account opened with the weather service. For any other rule, such as how long forecasts are kept, have it written in the scope.`,
        `**Rated 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Come with three jobs from last season: one moved for nothing, one caught by the weather, one saved. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about a weather app', faq: [
        { q: 'Which weather app should I use in Algeria?', a: `For personal use, the weather screen on your phone, read hour by hour, and the site of the national office, meteo.dz, for official information. An application of your own only makes sense if a crew, a place and a limit change every day.` },
        { q: 'Can open weather data be used in a commercial application?', a: `Read the licence of each service. Two of the sources cited here, MET Norway and ECMWF, publish data under the CC BY 4.0 licence, which allows this use if the source is credited. The terms of access come on top of the licence.` },
        { q: 'How many days ahead can we forecast?', a: `Google’s API gives up to 10 days, the European service CAMS five days for dust, read on 1 January 2027. Our advice: use the last days to prepare a plan B, and the last hours to decide.` },
        { q: 'What does a 30% chance of rain mean?', a: `About three times out of ten, at least a small amount of water will fall at that place during the period given. The number says nothing about how long or how much. Look at the period: a day or an hour?` },
        { q: 'Can I get the exact forecast for my site?', a: `You can ask for the forecast at its coordinates and altitude, which is better than the one for the town. “Exact”, no: the grid has a size, and the terrain matters. To know what the weather is on site, you have to measure on site.` },
        { q: 'Will the application receive official warnings?', a: `Not automatically. In Google’s coverage table read on 1 January 2027, the weather alerts column has a dash for Algeria. Ask the national office what access exists, and keep a separate area for the official warning.` },
        { q: 'Can desert dust be forecast?', a: `The European service CAMS publishes five-day forecasts every day that include desert dust. Compare them for one season with what your drivers saw before turning them into an alert.` },
        { q: 'Can a farm build its own weather app?', a: `The principle is the same as for a roof: the plot, the hours, the limit, the person. The limits come from the product’s label and the agronomist. Start with one greenhouse and the cold at night.` },
        { q: 'Does the application work offline?', a: `The last forecast and the last decision stay readable, with their age. A new forecast needs the network. The screen must tell the two apart.` },
        { q: 'Do we need our own weather station?', a: `Only if the decision depends on a measurement at a precise spot, such as the wind on a mast. A station says what is happening now, not what will happen tomorrow.` },
        { q: 'Can AI predict rain better?', a: `Believe no promise on this point without a trial on your own sites. In your application, AI is used to write the message and to go through past seasons. The numbers come from the weather service.` },
        { q: 'Where do we start?', a: `With a sheet of paper. One kind of job, one limit in one sentence, one person who checks at 18:00. For a month, write down the jobs moved, moved for nothing and caught. That notebook will be your best starting document.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'For twenty-three hours out of twenty-four, it was right.' },
      { after: 3, text: 'All four screens hold the same forecast. Only one answers the question.' },
      { after: 11, text: 'Too late, nobody can change anything. Too early, the crew learns to stop reading.' },
    ],
    cta: { eyebrow: 'Your jobs, your sites, your limits', title: 'Which of your jobs did the rain catch?', body: 'Send us three jobs from last season: the place, the hours, what was forecast and what happened. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.btp, kind: 'Construction', name: 'Construction software: quotes, sites, margin' },
      { href: L.planning, kind: 'Crew', name: 'Planning: who works tomorrow' },
      { href: L.notifs, kind: 'Messages', name: 'Notifications: which channel for which message' },
      { href: L.iot, kind: 'Sensors', name: 'Choosing an IoT integrator' },
      { href: L.ferme, kind: 'Farming', name: 'Farm management application' },
      { href: L.topapp, kind: 'Sourced list', name: 'Application development companies' },
    ] },
  },
  ar: {
    kind: 'عزل الأسطح، الدهان، الرفع، الطاقة الشمسية، المزارع والبيوت البلاستيكية، الفعاليات، التوصيل، السياحة، أصحاب المشاريع · الجزائر · 2027',
    title: 'تطبيق الطقس في الجزائر (2027): أظهرت الأيقونة شمساً، ونزل المطر ساعة واحدة على السطح المفتوح',
    dek: 'التوقعات موجودة، ويمكنك الحصول عليها. ما يجب أن تبنيه الشركة هو القرار: لهذا العمل، في هذا المكان، في هذه الساعات، هل ننطلق أم ننتظر أم نؤجل، ومن يُبلَّغ.',
    publishedAt: 'جانفي 2027', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق الطقس', 'تطبيق الطقس في الجزائر', 'برنامج الطقس للشركات', 'تطبيق الطقس الزراعي', 'تنبيهات الطقس', 'التوقعات ساعة بساعة', 'حالة الطقس في الورشة', 'واجهة بيانات الطقس'],
    intro: [
      `**تطبيق الطقس: التوقعات نفسها تُؤخذ من خدمة موجودة؛ وما يجب أن تبنيه الشركة هو القرار.** لهذا العمل، في هذا المكان، في هذه الساعات: هل ننطلق أم ننتظر أم نؤجل، ومن يُبلَّغ. لذلك يُبنى التطبيق حول أربعة أشياء: مكان العمل، وساعاته، وحدوده الخاصة، وشخص يقرر.`,
      `هذه الصفحة موجّهة إلى شركة يوقف الطقس عملها أو يؤجله أو يفسده: عزل الأسطح، والدهان الخارجي، والخرسانة، وكراء آلات الرفع، والألواح الشمسية، والمزارع والبيوت البلاستيكية، والفعاليات في الهواء الطلق، والتوصيل، وتموين قوارب الصيد، والسياحة. وتفيد أيضاً صاحب مشروع لديه فكرة خدمة للطقس. لا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تريد فقط أن تعرف إن كان المطر سينزل غداً؟** شاشة الطقس الموجودة في هاتفك و[موقع الديوان الوطني، meteo.dz](${L.onm})، يجيبان عن هذا السؤال. لن تعلّمك هذه الصفحة أكثر من ذلك.`,
      `**الأمثلة مركّبة:** شركة عزل الأسطح، والسطح، والأشخاص الخمسة، وأيام العمل الستون، والتوقّفات العشرون، والأعمال الأربعة والعشرون المعرّضة للخطر، والهواتف الخمسون، والمواقع الاثنا عشر. هي توضّح آلية ولا تقيس أي توقعات حقيقية. أما معلومات الصفحات المذكورة فحقيقية، وقد قُرئت في الأول من جانفي 2027؛ وقد تتغير هذه الصفحات.`,
    ],
    sections: [
      { heading: '23 ساعة بلا مطر، وساعة مطر واحدة', body: [
        `المشهد مركّب من أجل المثال. على شركة عزل أسطح أن تفتح سطحاً مستوياً يوم أربعاء، من 9:30 إلى 15:00: تنزع الطبقة القديمة وتضع الجديدة.`,
      ], preOrdered: [
        `**مساء الثلاثاء.** ينظر خمسة أشخاص إلى حالة الطقس، كل واحد على هاتفه. يرون جميعاً الرسم نفسه: شمس، وسحابة صغيرة، و24 درجة، و«30%».`,
        `**الأربعاء، الساعة 8:00.** السماء زرقاء. يصعد الفريق.`,
        `**الساعة 9:30.** السطح مفتوح. نُزعت الطبقة القديمة.`,
        `**من 11:00 إلى 12:00 ينزل المطر.** ساعة واحدة. لم توضع الطبقة الجديدة بعد. يدخل الماء إلى الشقة التي تحت السطح.`,
        `**الساعة 12:10.** عادت الشمس.`,
      ], after: [
        `**لم تكن الأيقونة مخطئة.** لخّصت يوماً كاملاً، للمدينة كلها، في رسم واحد. وكانت على صواب في 23 ساعة من أصل 24.`,
        `لم يطرح أحد سؤال العمل: «من 9:30 إلى 15:00، على هذا السطح، هل يمكن أن نبقيه مفتوحاً؟» كان الجواب موجوداً. فتوقعات مساء الثلاثاء، ساعة بساعة، أظهرت الخطر بين 11:00 و13:00.`,
      ] },
      { heading: 'الجواب المختصر في تسعة قرارات', body: [
        `كل قرار مشروح في ما يلي.`,
      ], list: [
        `**تعرض الشاشة نافذة العمل،** لا اليوم كله.`,
        `**30% لا تعني لا.** يحدث ذلك ثلاث مرات من كل عشر.`,
        `**الحدّ يخص نوع العمل،** لا التطبيق.`,
        `**المكان هو مكان العمل،** مع ارتفاعه، لا المدينة.`,
        `**رسالتان:** الأولى «قد يؤجَّل هذا العمل»، ثم رسالة تأكيد.`,
        `**غياب البيانات لا يشبه أبداً غياب المطر.**`,
        `**عمر التوقعات معروض.**`,
        `**شخص محدد بالاسم يقرر،** ويُسجَّل قراره.`,
        `**حسابنا والتحذير الرسمي** منطقتان منفصلتان.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** قنوات الإشعارات: [الإشعارات والرسائل القصيرة وواتساب](${L.notifs}). العمل بلا شبكة: [التطبيق بلا شبكة](${L.horsligne}). تسيير شركة بناء: [برنامج البناء](${L.btp}). المركّبون: [شركة تركيب الألواح الشمسية](${L.solaire}). من يعمل غداً: [جدول الفرق](${L.planning}). الخرائط: [الخريطة التفاعلية](${L.carte}).`,
      ] },
      { heading: 'هل يجب أن تبنيه؟ ثلاث حالات بصراحة', body: [
        `حالة واحدة فقط من الثلاث تتطلب تطويراً.`,
      ], preOrdered: [
        `**شخص واحد ومكان واحد.** تكفي شاشة الطقس في الهاتف، مقروءة ساعة بساعة.`,
        `**بضعة أعمال في الأسبوع.** قاعدة مكتوبة على ورقة: «عند 30% داخل نافذة العمل لا نفتح السطح». وشخص ينظر كل مساء على الساعة 18:00. جرّب ذلك شهراً قبل الحديث عن برنامج.`,
        `**وظيفة خاصة بك.** لها ما يبررها حين تتغير الأعمال والأماكن والفرق والحدود كل يوم، ويجب أن تصل الرسالة إلى الأشخاص المعنيين.`,
      ], after: [
        `ليست الورقة حلاً من الدرجة الثانية. إنها مسودة التطبيق: إذا لم تتسع جملة واحدة على الورق للقاعدة، فلن يجدها أي برنامج مكانك.`,
      ] },
      { heading: 'رسم واحد لليوم، وست خانات للسطح', body: [
        `هذا هو يوم الأربعاء المركّب نفسه، بتوقعات مساء الثلاثاء نفسها، معروضاً بأربع طرق. تكون الساعة «ساعة خطر» حين يبلغ احتمال المطر حدّ هذا السطح، أي 30%، داخل نافذة العمل. وهما ساعتان: التي تبدأ على 11:00 والتي تبدأ على 12:00. وتكون «مذكورة» حين تخصص لها الشاشة خانة. اختر الشاشة.`,
      ], visual: 'fenetre', after: [
        `**أيقونة واحدة لليوم:** خانة واحدة تُقرأ، ولا ساعة خطر مذكورة من أصل ساعتين. الخطر في مكان ما داخل 24 ساعة. **صباح وبعد الظهر ومساء:** ثلاث خانات، ولا ساعة خطر مذكورة أيضاً. يختبئ الخطر داخل 12 ساعة، موزعاً على رسمين.`,
        `**ساعة بساعة:** 24 خانة، والساعتان مذكورتان. كل شيء موجود، بشرط أن تعرف نافذة العمل والحدّ. **نافذة العمل:** ست خانات، والساعتان مذكورتان، وجملة واحدة: «لا يُفتح هذا السطح يوم الأربعاء».`,
        `**الشاشات الأربع تحمل التوقعات نفسها. شاشة واحدة تجيب عن السؤال.** نسبة 30% لليوم ونسبة 30% من 11:00 إلى 13:00 هما زخّة المطر المحتملة نفسها: الرسم وزّعها على اليوم كله.`,
      ] },
      { heading: 'ما تعنيه «30%»، وما لا تقوله', body: [
        `صفحة أحد مكاتب خدمة الطقس في الولايات المتحدة، مكتب أتلانتا، [تشرح هذه النسبة](${L.pop}): هي احتمال أن تتلقى نقطة التوقعات 0.01 بوصة من المطر على الأقل، أي نحو 0.25 مليمتر.`,
      ], list: [
        `**لا تقول كم من الوقت** سينزل المطر.`,
        `**لا تقول كم** سينزل منه.`,
        `**تخص فترة محددة.** «30%» ليوم و«30%» لساعة معلومتان مختلفتان.`,
        `**لا تقول «لا».** عشرة أيام متوقعة عند 30% تعني نحو ثلاثة أيام مطر، إذا كانت التوقعات مضبوطة جيداً.`,
      ], after: [
        `اطلب من الخدمة التي تختارها تعريفها الخاص، وانسخه في دفتر الشروط. واعرض الكمية المتوقعة أيضاً حين تكون متوفرة: قطرات قليلة ومطر غزير لا يوقفان الأعمال نفسها.`,
      ] },
      { heading: 'ابتداءً من أي نسبة نؤجل العمل؟', body: [
        `هذه 60 يوم عمل مركّبة. لكل يوم احتمال المطر المتوقع في ساعاته، ثم ما حدث فعلاً. المجموعة مضبوطة بأمانة: من بين الأيام المتوقعة عند 30%، نزل المطر في ثلاثة أيام من كل عشرة. وفي المجموع نزل المطر في 21 يوماً. حرّك العتبة.`,
      ], visual: 'seuil', after: [
        `**عند 10%:** 34 يوماً أُجّلت بلا سبب، ولا يوم فاجأه المطر. **عند 30%:** 17 يوماً أُجّلت بلا سبب وثلاثة أيام فاجأها المطر. **عند 50%:** سبعة أيام وثمانية أيام. **عند 80%:** يوم واحد و17 يوماً. لا توجد عتبة تعطي صفراً في الجهتين: حسبناها كلها.`,
        `**العتبة المناسبة تتوقف على ثمن الخطأ، لا على الطقس.** في هذا المثال، إذا كان اليوم الذي يفاجئه المطر يكلّفك مثل ثلاثة أيام مؤجلة بلا سبب، فأفضل عتبة هي 30%. وإذا كان يكلّف مثل عشرة أيام فهي 10%. وإذا تساوى الخطآن فهي 50% أو 60%.`,
        `إذن لا عتبة واحدة لفتح سطح ولدهان سياج، في اليوم نفسه وفي المكان نفسه. **اكتبها لكل نوع من العمل.** اسأل رئيس الفريق: «كم صباحاً تقبل أن يضيع بلا سبب كي تتفادى مفاجأة واحدة؟» جوابه هو أول ضبط لك.`,
      ] },
      { heading: 'لكل عمل حدوده الخاصة', body: [
        `المطر يوقف عزل الأسطح، وهبّة الريح توقف الرفع، والحر يوقف الدهان. هذه أمثلة مركّبة، تُستبدل بأجوبة فرقك وبتعليمات المصنّعين.`,
      ], list: [
        `**عزل الأسطح:** المطر داخل نافذة العمل، وحالة السطح قبلها.`,
        `**الدهان الخارجي:** المطر والحر والبرد. الحدود مكتوبة في بطاقة المنتج.`,
        `**الرفع:** هبّات الريح. الحدّ موجود في دليل الآلة، وليس أبداً في هذه الصفحة.`,
        `**البيت البلاستيكي:** برد الليل وهبّات الريح.`,
        `**فعالية في الهواء الطلق:** هبّات الريح للهياكل، والمطر للجمهور والعتاد.`,
        `**التوصيل:** الغبار ومدى الرؤية على الطريق.`,
      ], after: [
        `**لا نعطي أي حدّ بالأرقام لرافعة أو سقالة أو عمل في الأماكن المرتفعة أو تعرّض للحر.** هذه الأرقام تأتي من دليل المصنّع ومن مسؤول السلامة ومن القانون. ينسخها التطبيق مع مصدرها وتاريخها.`,
        `**لا يرخّص التطبيق أبداً لعمل خطير.** يمكنه أن يقول «بلغنا الحدّ». ولا يقول «يمكنكم الانطلاق»، بل يقول «لم يُبلغ أي حدّ في توقعات الساعة 18:00»، ثم ينظر المسؤول إلى السماء والموقع والآلة.`,
      ] },
      { heading: 'المدينة ليست هي الورشة', body: [
        `«حالة الطقس في البليدة» لا تصف موقعاً أعلى منها بـ900 متر. قد تكون الحرارة هناك مختلفة تماماً، والضباب كذلك. لذلك يطلب التطبيق مكان العمل، مرة واحدة، على خريطة.`,
      ], list: [
        `**نقطة على الخريطة** عند إنشاء الموقع، ثم تُصحَّح في المكان إذا لزم الأمر. انظر [الخريطة التفاعلية](${L.carte}).`,
        `**ارتفاع الأرض** بالأمتار. في خدمة Locationforecast التابعة للمعهد النرويجي للأرصاد الجوية، [هذا المعامل يصحّح الحرارة](${L.lff}) ولا شيء غيرها. وتوضّح وثائق الخدمة أن تضاريسها المدمجة تقريبية وقد تكون خاطئة في المناطق الوعرة.`,
        `**الريح على ارتفاع عشرة أمتار.** هذا هو الارتفاع الذي [تعطي عنده هذه الخدمة سرعة الريح](${L.dm}). أما الريح في أعلى صارية أو عمارة فسؤال آخر.`,
      ], after: [
        `إذا كان القرار يتوقف على الريح في نقطة محددة، فقِسها في تلك النقطة: مقياس ريح في الموقع، مربوط بالتطبيق. هذا موضوع [شركة إنترنت الأشياء](${L.iot}). ولتحديد المكان بلا شبكة، انظر [تحديد الموقع بلا شبكة](${L.gps}).`,
        `**موقع بلا إحداثيات لا توقعات له.** تكتب الشاشة ذلك بوضوح، بدل أن تأخذ وسط المدينة دون أن تقول.`,
      ] },
      { heading: 'لرياح الغبار مصدر خاص بها', body: [
        `توصيل نحو الجنوب، ودهان لم يجف، وألواح تحتاج إلى التنظيف: للغبار أهمية المطر نفسها. وهو ليس بالضرورة جزءاً من التوقعات العادية.`,
      ], list: [
        `**يوجد مصدر عمومي.** تنشر خدمة CAMS الأوروبية [كل يوم توقعات لخمسة أيام](${L.cams}) للجسيمات في الهواء، وفيها غبار الصحراء معروضاً وحده.`,
        `**ليست هذه مسافة رؤية بالأمتار على طريقك.** تصف الصفحة كمية الجسيمات في كامل ارتفاع الهواء. يجب مقارنتها بما رآه سائقوك فعلاً.`,
        `**يبقى السائق مصدراً.** زر «غبار، لا أرى بعيداً» ينبّه من يأتي خلفه.`,
      ], after: [
        `ابدأ بعرضه دون تنبيه طوال موسم واحد. ثم أضف حدّاً حين تعرف عند أي قيمة توقفت جولاتك. وللجولة نفسها، انظر [تطبيق عامل التوصيل](${L.livreur}).`,
      ] },
      { heading: 'ماذا يجب أن يراقب التطبيق؟', body: [
        `هذا موسم مركّب: خمس فرق، فريق لكل نوع من العمل، و20 توقّفاً سببها المطر أو هبّات الريح أو الحر أو البرد أو الغبار. كل شرط مختار يرسل رسالة إلى الفرق الخمس، في كل يوم يكون متوقعاً فيه. في البداية اختير المطر وحده.`,
      ], visual: 'conditions', after: [
        `**المطر وحده:** ثمانية توقّفات معلنة من أصل 20، و45 رسالة. **الشروط الخمسة للجميع:** 20 من أصل 20، لكن مع 160 رسالة. يتلقى الدهّان هبّات الريح الخاصة بالرافعة، ويتلقى سائق الرافعة الصقيع الخاص بالبيت البلاستيكي.`,
        `**الشروط مربوطة بكل نوع من العمل: التوقّفات العشرون نفسها، و54 رسالة.** أي أقل بـ106 رسائل، دون أن يضيع إعلان واحد.`,
        `هاتف يرنّ من أجل الآخرين قد يوضع على الصامت، حتى في اليوم الذي يرنّ فيه من أجلك. لذلك فإن ضبط «من يتلقى ماذا» ليس تفصيلاً يؤجَّل: إنه نصف المنتج.`,
      ] },
      { heading: 'حسابنا، والتحذير الرسمي', body: [
        `«بلغ هذا السطح حدّه» حساب يجريه تطبيقك. أما التحذير الذي تنشره سلطة فشيء آخر. والخلط بينهما خطأ.`,
      ], list: [
        `**معلومة تهم الجزائر.** في [جدول التغطية لواجهة الطقس من Google](${L.gwc})، المقروء في الأول من جانفي 2027، يتضمن سطر الجزائر الحالة الراهنة، والتوقعات اليومية والساعية، والسجل الساعي، وتوقعات الدقائق، والخرائط. وفي عمود تنبيهات الطقس توجد شَرطة.`,
        `**النتيجة:** تطبيق مبني على هذا المصدر وحده لا يتلقى أي تحذير رسمي خاص بالجزائر. وشاشة بلا تنبيه لا تعني فيه «لا شيء يستحق الذكر».`,
        `**يوجد سجل دولي.** تمسك المنظمة العالمية للأرصاد الجوية سجلاً لسلطات الإنذار على العنوان alertingauthority.wmo.int. وللجزائر خانة فيه.`,
        `**المعلومة الرسمية الجزائرية** تُقرأ على [meteo.dz](${L.onm})، موقع الديوان الوطني. لم نتحقق مما إذا كان يتيح للتطبيقات الوصول إلى البيانات: اطرح عليه السؤال.`,
      ], after: [
        `**على الشاشة منطقتان.** «حسابنا»، مع القاعدة والتوقعات المستعملة. و«تحذير رسمي»، مع السلطة وساعة النشر ورابط. وإذا لم يُربط أي مصدر رسمي، تقول المنطقة: «غير مربوط، راجع meteo.dz». لا تخترع أبداً لون تحذير رسمي.`,
      ] },
      { heading: 'قبل كم ساعة يجب التنبيه؟', body: [
        `هذه 24 عملاً مركّباً، كلها معرّضة للخطر. يحتاج كل فريق إلى مهلة معيّنة كي يستعمل يومه في عمل آخر. وتصبح كل توقعات صحيحة في لحظة معيّنة، أحياناً قبل يومين وأحياناً في اليوم السابق. حرّك ساعة الإرسال.`,
      ], visual: 'preavis', after: [
        `**قبل ساعة:** تنبيه واحد فقط كذّبه الطقس، لكن تنبيهين فقط يصلان في الوقت. **قبل ست ساعات:** 11 في الوقت، وعشرة مفيدة. **قبل 12 ساعة:** 18 في الوقت، و14 مفيدة، وهي أفضل نتيجة. **قبل 24 ساعة:** 22 في الوقت، لكن الطقس كذّب عشرة منها، و12 مفيدة. **قبل 48 ساعة:** كلها تصل في الوقت، وكذّب الطقس 15 منها، وتبقى تسعة مفيدة.`,
        `**إذا تأخر التنبيه لا يستطيع أحد تغيير شيء. وإذا بكّر كثيراً يتعلم الفريق ألّا يقرأ.** لا توجد ساعة واحدة تحل المشكلتين.`,
        `**رسالتان أفضل من رسالة.** الأولى قبل 24 ساعة: «قد يؤجَّل هذا العمل، حضّروا العمل الآخر». والثانية قبل ست ساعات: «مؤكد» أو «نُبقي العمل». في المثال نفسه، عولج 18 عملاً من أصل 24 كما ينبغي، مقابل 14 مع أفضل رسالة واحدة.`,
        `احسب هذه الساعات بساعات اليقظة. لعمل يبدأ على 9:30، ست ساعات قبله هي 3:30 صباحاً: يحسب التطبيق على 3:30 ويكتب على 6:00.`,
      ] },
      { heading: 'جملة تُفهم على الدرج', body: [
        `تُقرأ الرسالة وقوفاً وبيد واحدة. هي جملة واحدة فيها خمسة أشياء: المكان، والساعات، والسبب، والاقتراح، ومن يقرر.`,
      ], list: [
        `**رسالة سيئة:** «انتبهوا، طقس سيئ.» أين؟ ومتى؟ وما المطلوب؟`,
        `**رسالة جيدة:** «سطح الإقامة، الأربعاء: احتمال المطر 30% من 11:00 إلى 13:00، أي عند الحدّ المقرر. الاقتراح: الخميس، بالفريق نفسه. يقرر مسؤول الورشة قبل 19:00.»`,
        `**التأكيد:** «سطح الإقامة: أُجّل إلى الخميس، 9:30. يوم الأربعاء، الموعد في المشغل على الساعة 8:00.»`,
      ], after: [
        `اكتب هذه الجمل مع الفرق، بالفرنسية والعربية، قبل رسم أي شاشة. الرسالة التي لا تقترح شيئاً تترك كل واحد يبحث عن حل بمفرده.`,
      ] },
      { heading: '«شوهد»، «تقرر»، «أُبلغ الفريق»', body: [
        `ثلاث كلمات مختلفة لثلاث لحظات مختلفة. والشاشة التي لا تعرض إلا «أُرسل» تخلط بينها.`,
      ], list: [
        `**«شوهد»:** فتح صاحب القرار الرسالة. لم يُحسم شيء بعد.`,
        `**«تقرر»:** اختار، مع الساعة والتوقعات التي كانت أمامه.`,
        `**«أُبلغ الفريق»:** تلقى كل عضو القرار، وتذكر الشاشة أسماء من لم يفتحوه.`,
      ], after: [
        `ينظر المكتب إلى السطر الثالث. ويتصل بالشخص الوحيد الذي لم يفتح الرسالة، بدل الاتصال بالخمسة. ثم يُنقل التغيير إلى [جدول الفرق](${L.planning}) وإلى [الأجندة المشتركة](${L.agenda}).`,
      ] },
      { heading: 'الهاتف نائم والخادم يراقب', body: [
        `من يراقب السماء على الساعة 5:00 صباحاً؟ ليس تطبيقاً مغلقاً في جيب.`,
      ], list: [
        `**على Android،** تحدد وثائق المهام في الخلفية فترة دنيا من 15 دقيقة للمهمة المتكررة، وتتوقف الفترة الفعلية أيضاً على تحسينات النظام. فهي ليست ساعة دقيقة.`,
        `**وللإرسال،** تذكر وثائق Firebase أن الرسائل ذات [الأولوية العالية](${L.fcm}) تجري محاولة إيصالها فوراً، حتى عندما يكون الجهاز في وضع السكون العميق.`,
      ], after: [
        `**إذن خادم الشركة هو الذي يراقب الطقس، ويوقظ الهاتف عند بلوغ الحدّ.** «محاولة فورية» لا تعني «وصلت»: الهاتف المطفأ لا يرنّ. لهذا يوجد سطر «أُبلغ الفريق»، والقناة الثانية المشروحة في [الإشعارات](${L.notifs}).`,
      ] },
      { heading: 'شخص يقرر، والتطبيق يتذكر', body: [
        `التطبيق ينصح. وشخص محدد بالاسم يقرر. من دون اسم، لا تُلزم عبارة «رأينا التنبيه» أحداً.`,
      ], list: [
        `**مسؤول عن القرار لكل عمل،** يظهر في الرسالة.`,
        `**بديل** يُبلَّغ إذا لم يفتح الأول الرسالة قبل الساعة الأخيرة للقرار.`,
        `**ثلاثة أزرار:** «نُبقي العمل»، «نؤجل»، «ننتظر التوقعات القادمة».`,
        `**تسجيل كامل:** القرار، وساعته، وصاحبه، والتوقعات كما كانت في تلك اللحظة.`,
      ], after: [
        `هذه النقطة الأخيرة تحمي الشخص. في اليوم التالي تكون التوقعات قد تغيرت ويراها الجميع بديهية. تُظهر البطاقة ما كان معروفاً لحظة الاختيار. فنحكم عندها على القاعدة، لا على الشخص.`,
      ] },
      { heading: 'من أين تأتي التوقعات: أربعة أوصاف رسمية', body: [
        `أربعة مصادر، بترتيب ليس تصنيفاً. كل ما يلي من صفحاتها، المقروءة في الأول من جانفي 2027.`,
      ], list: [
        `**المعهد النرويجي للأرصاد الجوية (MET Norway).** خارج منطقة شمال أوروبا، تُحدَّث التوقعات كل ست ساعات. البيانات برخصة CC BY 4.0 مع وجوب ذكر المصدر. [شروط الاستعمال](${L.met}) تطلب أن تعرّف بنفسك، وألّا تعيد الطلب قبل الساعة المبيّنة في «Expires»، وأن تبقى تحت 20 طلباً في الثانية لكل النسخ المثبتة معاً ما لم يوجد اتفاق خاص، وأن تكتب أربع منازل عشرية على الأكثر في الإحداثيات، وأن يمر تطبيق الهاتف عبر خادمك الخاص، مع استثناء للأحجام الصغيرة.`,
        `**المركز الأوروبي ECMWF.** [جزء من توقعاته الآنية](${L.ecm}) مفتوح، برخصة CC BY 4.0، ويُسمح بالاستعمال التجاري إذا ذُكر المصدر. ومنذ 20 أكتوبر 2026 تُنشر دقة أعلى تبلغ 0.1 درجة. الملفات بصيغة GRIB2: هذا عمل فريق تقني.`,
        `**Apple WeatherKit.** [واجهة Swift](${L.wk}) لمنصات Apple وواجهة REST لغيرها. ويجب عرض علامة Apple Weather ورابط نحو مصادر البيانات الأخرى.`,
        `**واجهة الطقس من Google.** تذكر صفحة التقديم توقعات ساعية تصل إلى 240 ساعة وتوقعات يومية تصل إلى عشرة أيام. وبالنسبة إلى الجزائر، راجع جدول التغطية المذكور أعلاه.`,
      ], after: [
        `**تأكد من أن البيانات التي تحتاجها قاعدتك موجودة للجزائر.** مثال حقيقي: [صفحة بيانات MET Norway](${L.dm}) تعرض جدولاً لمنطقة شمال أوروبا وآخر لبقية العالم. في الثاني نجد كمية المطر ساعة بساعة وسرعة الريح، ولا نجد احتمال المطر ولا هبّات الريح. إذن تحتاج قاعدة «30%» أو قاعدة «هبّات الريح» إلى مصدر آخر، أو إلى قاعدة أخرى، بالمليمترات مثلاً.`,
        `**اقرأ الشروط قبل الاختيار، واكتب سطر ذكر المصدر في دفتر الشروط.** الرخصة المفتوحة لا تعني غياب القواعد.`,
      ] },
      { heading: 'من يسأل الخدمة، وكم مرة؟', body: [
        `لدى شركة مركّبة 50 هاتفاً و12 موقعاً. أربعة تصاميم تعطي الشاشة نفسها تقريباً في يوم عادي. اختر واحداً، وانظر إلى عدد الطلبات.`,
      ], visual: 'demandes', after: [
        `**كل هاتف عند كل فتح:** 600 طلب في اليوم، بمعدل 12 فتحاً لكل هاتف. **كل هاتف عند رأس كل ساعة:** 1200 طلب، منها 50 في الثانية نفسها. **الخادم كل ساعة لكل موقع:** 288 طلباً. **الخادم عند انتهاء صلاحية التوقعات، كل ست ساعات:** 48 طلباً.`,
        `قارن ذلك بمعلومة حقيقية: تحدد شروط MET Norway عشرين طلباً في الثانية للتطبيق كله، بكل هواتفه. وتطلب صفحة الأسئلة لديه أيضاً عدم برمجة الطلبات عند رأس الساعة. في المثال، يكفي 50 هاتفاً لتجاوز هذا الحدّ.`,
        `**إذا كانت التوقعات تتغير كل ست ساعات، فإن 240 من طلبات الخادم الـ288 تعيد الجواب نفسه.** السؤال بوتيرة أسرع لا يجعل السماء أسهل توقعاً.`,
        `وماذا لو سكتت الخدمة على الساعة 14:20؟ في التصميمين الأولين يرى الفريق شاشة فارغة. وفي الآخرين يرى آخر توقعات مع عمرها.`,
      ] },
      { heading: '«لا بيانات» لا تعني «لا مطر»', body: [
        `خطأ صامت. لا تجيب الخدمة، فتبقى الخانة فارغة، والخانة الفارغة تشبه سماءً صافية.`,
      ], preOrdered: [
        `**أولاً، آخر توقعات وصلت،** مع عمرها بحروف كبيرة: «توقعات الساعة 12:00، قبل ساعتين و20 دقيقة».`,
        `**ثم، حين تصبح أقدم من أن يُبنى عليها قرار:** «لا توقعات منذ الثلاثاء 18:00». يُكتب هذا العمر الأقصى لكل نوع من العمل.`,
        `**للغياب رسم خاص به.** لا شمس ولا سحابة ولا صفر: خانة مخطّطة وكلمة.`,
        `**يُبلغ الخادم المكتب،** فينظر المكتب في مصدر آخر ويقرر بنفسه.`,
      ], after: [
        `العناية نفسها واجبة مع «صفر». صفر مليمتر متوقع وصفر بيانات مستلمة جملتان متعاكستان: لا يسجلهما البرنامج بالطريقة نفسها.`,
      ] },
      { heading: 'تغيير الخدمة دون إعادة بناء التطبيق', body: [
        `قد تغيّر الخدمة شروطها، أو تجد خدمة أنسب لك. لا ينبغي أن يكون تطبيقك مرتبطاً بها في كل أجزائه.`,
      ], list: [
        `**الوحدات.** تصل سرعة الريح بالمتر في الثانية من خدمة، وبالكيلومتر في الساعة من أخرى: عشرة أمتار في الثانية تساوي 36 كيلومتراً في الساعة. الحدّ الذي يُقارن بالوحدة الخطأ لا يطلق أي تنبيه.`,
        `**الساعات.** قد تعطي الخدمة ساعاتها بالتوقيت العالمي UTC. والجزائر متقدمة بساعة: المطر المتوقع على 10:00 بالتوقيت العالمي ينزل على 11:00.`,
        `**الفترة.** قد تعني «مطر الساعة 11:00» الساعة التي تبدأ أو الساعة التي تنتهي. اطلب كتابة ذلك.`,
        `**مكان واحد في البرنامج** يترجم هذه البيانات إلى صيغتك الخاصة. تغيير الخدمة يعني تغيير ذلك المكان.`,
      ], after: [
        `اختبر بحالة معروفة: زخّة متوقعة على 10:00 بالتوقيت العالمي يجب أن تظهر على 11:00 في بطاقة السطح. ولربط أدوات أخرى بهذه الوظيفة، انظر [الربط عبر واجهة برمجية](${L.api}).`,
      ] },
      { heading: 'في المساء، سؤال واحد', body: [
        `كل مساء يجيب رئيس الفريق بلمسة واحدة: «نزل المطر»، «لم ينزل المطر»، «أوقفتنا الريح». خمس ثوانٍ.`,
      ], after: [
        `بعد موسم، تملك الشركة ما لا تستطيع أي خدمة أن تبيعها إياه: أيامها هي، مع ما كان متوقعاً وما حدث في مواقعها هي. فيمكنها أن تعيد حساب الستين يوماً بأيام حقيقية، وأن تضبط عتبة كل عمل.`,
        `**هذا يحسّن قاعدتك، لا التوقعات.** لا تكتب أبداً «توقعاتنا أدق». اكتب: «على آخر 60 يوماً لدينا، كانت هذه العتبة ستجنّبنا هذه المفاجآت، مقابل هذه التأجيلات».`,
      ] },
      { heading: 'ما يمكن أن يفعله الذكاء الاصطناعي هنا، وما لا يفعله', body: [
        `يمكن أن يفيد الذكاء الاصطناعي في ثلاثة مواضع، تحت المراقبة.`,
      ], list: [
        `**كتابة الرسالة** بعربية أو فرنسية واضحة، انطلاقاً من البطاقة.`,
        `**اقتراح ترتيب جديد للأعمال** حين يجب تأجيل سطحين ودهان في الأسبوع نفسه. ويختار شخص.`,
        `**مراجعة المواسم الماضية:** «ما الأعمال التي أجّلناها بلا سبب في أكتوبر؟»، مع البطاقات مفتوحة بجانب الجواب.`,
      ], after: [
        `**وهو لا يخترع توقعات.** كل رقم في الرسالة يأتي من خدمة الطقس، وبلمسة واحدة يُفتح السطر الأصلي مع ساعته. وإذا غابت المعلومة، يكتب الذكاء الاصطناعي أنها غائبة. قِس أداءه بجملك أنت قبل أن تتركه يكتب إلى الفرق. ولإبقاء هذه البيانات عندك، يمكن تشغيل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك.`,
      ] },
      { heading: 'تطبيق الطقس الزراعي: الليل والريح وملصق المنتج', body: [
        `للمزرعة حاجات السطح نفسها: مكان، وساعات، وحدّ، وشخص يقرر. الساعات وحدها تتغير.`,
      ], list: [
        `**برد الليل في البيت البلاستيكي.** تمتد نافذة العمل من الغروب إلى الشروق. ويصل التنبيه المفيد قبل حلول الليل، حين لا يزال ممكناً الإغلاق أو التدفئة أو التغطية.`,
        `**الرش والريح.** يأتي الحدّ من ملصق المنتج ومن المهندس الزراعي. ينسخه التطبيق، ويبحث في اليوم عن الساعات التي تحترمه.`,
        `**القطعة، لا البلدية.** قد تختلف توقعات قاع وادٍ عن توقعات هضبة.`,
        `**قياس في المكان** يكمل التوقعات: يقول ميزان الحرارة داخل البيت البلاستيكي ما هو حاصل، وتقول التوقعات ما قد يحصل.`,
      ], after: [
        `لا تقدم هذه الصفحة أي نصيحة زراعية. لمتابعة القطع، انظر [تطبيق تسيير المزرعة](${L.ferme})؛ وللحساسات، [البيت البلاستيكي الذكي](${L.serre}).`,
      ] },
      { heading: 'تحت الشمس، بلا شبكة، وبلغتين', body: [
        `تُقرأ الشاشة على سطح، في منتصف النهار، وفي اليدين قفازات.`,
      ], list: [
        `**نص كبير وتباين قوي.** تتسع شاشة واحدة لنافذة العمل، دون تمرير.`,
        `**بلا شبكة،** تبقى آخر توقعات وآخر قرار مقروءين، مع عمرهما. لا تفرغ البطاقة داخل قبو.`,
        `**رسم وكلمة.** لا لون وحده أبداً: تحت الشمس يتشابه البرتقالي والأحمر.`,
        `**العربية والفرنسية،** بالساعات نفسها والأرقام نفسها. في الشاشة العربية تتتابع ساعات النافذة من اليمين إلى اليسار. انظر [التطبيق بالعربية والفرنسية](${L.langues}).`,
      ], after: [
        `وفي فعالية، تخدم البطاقة نفسها التركيب والمنصة والجمهور، بثلاثة حدود وثلاثة أشخاص: انظر [برنامج تسيير الفعاليات](${L.evenement}).`,
      ] },
      { heading: 'بطاقة عمل مملوءة', body: [
        `هذا سطح المشهد، مع التطبيق هذه المرة. البطاقة مركّبة، والتواريخ توافق فعلاً أيام الثلاثاء والأربعاء والخميس.`,
      ], list: [
        `**العمل:** عزل سطح مستوٍ، نزع ووضع.`,
        `**المكان:** الإقامة، نقطة على الخريطة. **الارتفاع:** 940 متراً.`,
        `**نافذة العمل:** الأربعاء 14 أكتوبر 2026، من 9:30 إلى 15:00.`,
        `**الشرط والحدّ:** المطر، 30% في أي ساعة من نافذة العمل. حدّده صاحب الشركة، ويُراجع كل موسم.`,
        `**من يقرر:** مسؤول الورشة، قبل 19:00. **البديل:** مدير الأشغال.`,
        `**الرسالة الأولى:** الثلاثاء 13 أكتوبر على 9:30، «قد يؤجَّل».`,
        `**التوقعات التي شوهدت:** توقعات الثلاثاء 18:00. 30% على 11:00 وعلى 12:00.`,
        `**القرار:** الثلاثاء على 18:40، «نؤجل»، إلى الخميس 15 أكتوبر، بنافذة العمل نفسها.`,
        `**الخطة البديلة ليوم الأربعاء:** التحضير في المشغل، على 8:00.`,
        `**أُبلغ الفريق:** خمسة من خمسة، الثلاثاء على 19:05.`,
        `**التأكيد:** الأربعاء على 6:00، «يبقى السطح مغلقاً اليوم».`,
        `**في المساء، في الموقع:** «نزل المطر».`,
      ], after: [
        `لو لم ينزل المطر لكان القرار هو نفسه، ولكان قراراً جيداً: فقد اتبع القاعدة، بما كان معروفاً يوم الثلاثاء على 18:40.`,
      ] },
      { heading: 'البطاقة نفسها، فارغة، للنسخ', body: [
        `املأها بخط اليد لخمسة أعمال من الأسبوع القادم. الأسطر الصعبة هي التي يجب حسمها قبل الحديث عن الشاشات.`,
      ], list: [
        `**العمل:** [ ]`,
        `**المكان، نقطة على الخريطة:** [ ] **الارتفاع بالأمتار:** [ ]`,
        `**نافذة العمل:** [اليوم، من … إلى …]`,
        `**الشرط والحدّ:** [المطر؛ هبّات الريح؛ الحر؛ البرد؛ الغبار] ابتداءً من [ ]، مصدر الحدّ: [ ]`,
        `**من يقرر، وقبل أي ساعة:** [ ] **البديل:** [ ]`,
        `**الرسالة الأولى يوم:** [ ] **التأكيد يوم:** [ ]`,
        `**الخطة البديلة:** [ ]`,
        `**القرار:** [نُبقي العمل؛ نؤجل؛ ننتظر] **الساعة:** [ ]`,
        `**التوقعات التي شوهدت:** [الخدمة، ساعة التوقعات، القيم]`,
        `**أُبلغ الفريق:** [ ] من [ ]`,
        `**في المساء، في الموقع:** [ ]`,
      ] },
      { heading: 'النسخة الأولى: عمل واحد، وفريق واحد، وشرط واحد', body: [
        `نسخة ضيقة، لمدة شهر، تبيّن هل القاعدة صالحة.`,
      ], preOrdered: [
        `**نوع عمل واحد،** ذلك الذي تكلّف فيه المفاجأة أكثر.`,
        `**فريق واحد** ومواقعه، مع إحداثياتها.`,
        `**شرط واحد،** المطر مثلاً.`,
        `**شخص يقرر،** وبديل.`,
        `**رسالتان،** الأولى في اليوم السابق والتأكيد في الصباح.`,
        `**عمر التوقعات** ورسم «لا بيانات»، منذ اليوم الأول.`,
      ], after: [
        `يمكن أن تنتظر: الخرائط المتحركة، والغبار، والذكاء الاصطناعي، وإحصاءات الموسم، وإبلاغ الزبون النهائي.`,
      ] },
      { heading: 'تسعة أخطاء ابحث عنها في العرض التجريبي', body: [
        `أحضر أحد مواقعك ونافذة عمل حقيقية ليوم غد. واطلب رؤية كل حالة.`,
      ], list: [
        `**أيقونة واحدة لليوم** في بطاقة عمل مدته خمس ساعات.`,
        `**نسبة «30%» بلا فترة:** من أي ساعة إلى أي ساعة؟`,
        `**وسط المدينة** مستعمل لموقع مرتفع، دون ذكر ذلك.`,
        `**حدّ واحد** لكل الفرق.`,
        `**خانة فارغة** حين تنقطع الخدمة.`,
        `**توقعات بلا ساعة** نشر.`,
        `**«لا تنبيهات»** معروضة للجزائر، مع أن أي مصدر رسمي لم يُربط.`,
        `**مفتاح الوصول إلى الخدمة** محفوظ داخل تطبيق الهاتف.`,
        `**لا سطر يذكر** مصدر البيانات.`,
      ] },
      { heading: 'الشهر الأول: خمسة أشياء تُعدّ', body: [
        `لا نَعِد هنا بأي ربح. دوّن أولاً الشهر السابق، ولو من الذاكرة.`,
      ], list: [
        `**الأعمال المؤجلة،** من مجموع الأعمال المقررة.`,
        `**الأعمال المؤجلة بلا سبب.** سيكون هناك بعضها. وقد يعني الصفر أن العتبة مرتفعة جداً.`,
        `**الأعمال التي فاجأها الطقس.**`,
        `**الرسائل المفتوحة،** ومن فتحها.`,
        `**القرارات المتخذة قبل الساعة الأخيرة.** هذا هو الرقم الذي يتوقف عليك، لا على السماء.`,
      ], after: [
        `إذا فُتحت الرسائل وتأخرت القرارات، فالمشكلة ليست في الطقس: ينقص اسم، أو ساعة أخيرة للقرار.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة يمكن التحقق منها. ولبنية الوثيقة، انظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `يحمل كل عمل نقطة على الخريطة، وارتفاعاً، وساعة بداية، وساعة نهاية.`,
        `تعرض البطاقة توقعات نافذة العمل ساعة بساعة، وبجانبها حدّ العمل.`,
        `كل حدّ مربوط بنوع من العمل، مع مصدره وصاحبه وتاريخه؛ ويعدّله المكتب دون مطوّر.`,
        `تُظهر كل توقعات اسم الخدمة وساعة نشرها وعمرها.`,
        `إذا لم تصل توقعات، تعرض الشاشة «لا بيانات»، برسم مختلف عن «لا مطر».`,
        `الخادم هو الذي يسأل الخدمة، لا الهاتف أبداً؛ وهو يحترم ساعة انتهاء الصلاحية ولا يرسل طلباته عند رأس الساعة.`,
        `تنطلق رسالة أولى ورسالة تأكيد في الساعات المحددة لكل نوع من العمل؛ ولا تُرسل أي رسالة ليلاً دون اتفاق مكتوب.`,
        `تتضمن كل رسالة المكان والساعات والسبب والاقتراح واسم الشخص الذي يقرر.`,
        `إذا لم يصل جواب قبل الساعة الأخيرة، يُبلَّغ البديل.`,
        `يُسجَّل كل قرار مع صاحبه وساعته والتوقعات المعروضة في تلك اللحظة.`,
        `للتحذير الرسمي منطقة خاصة به، مع السلطة والساعة؛ وإذا لم يُربط مصدر، تقول المنطقة ذلك.`,
        `يظهر في التطبيق ذكر المصدر الذي تشترطه خدمة الطقس، وقد قُرئت شروطها في تاريخ مسجَّل.`,
      ] },
      { heading: 'استلمه بإعادة تشغيل يوم الأربعاء الماضي', body: [
        `لا يمكن أن نطلب المطر ليوم الاختبار. لكن يمكن أن نعيد تشغيل يوم مضى، بالتوقعات المسجلة في ذلك اليوم.`,
      ], list: [
        `**اختر ثلاثة أيام:** يوم مطر متوقع، ويوم مفاجأة، ويوم هادئ.`,
        `**حمّل توقعات اليوم السابق** كما كانت، ثم قدّم ساعة الاختبار.`,
        `**دوّن الرسائل:** في أي ساعة، وإلى من، وبأي كلمات.`,
        `**اقطع الخدمة** في منتصف اليوم. يجب أن يكبر العمر على الشاشة، ثم تظهر «لا بيانات».`,
        `**دع الشخص الذي يقرر لا يجيب.** يجب أن يُبلَّغ البديل.`,
        `**غيّر وحدة الريح** في بيانات الاختبار: يجب أن يُبلغ الحدّ في اللحظة نفسها.`,
        `**افتح البطاقة في اليوم التالي.** التوقعات المعروضة هي توقعات لحظة القرار، لا آخر توقعات.`,
      ], after: [
        `اطلب هذه التسجيلات منذ بداية المشروع: قد يتعذر العثور لاحقاً على توقعات ماضية لم تُحفظ. ولتنظيم الاختبار، انظر [دفتر الاستلام](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ما يفعله التطبيق، وما يقرؤه الشخص', body: [
        `لكل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**تتغير التوقعات على 5:00.** يُعاد حساب البطاقة. «توقعات جديدة: 10% بدل 30%. هل نُبقي القرار؟»`,
        `**الخدمة صامتة.** تبقى آخر توقعات. «توقعات منتصف الليل، قبل سبع ساعات. لا جواب من الخدمة.»`,
        `**يؤجل المكتب العمل.** تُلغى الرسائل القديمة. «السطح: أصبح الموعد الخميس، 9:30. تجاهلوا تنبيه الأربعاء.»`,
        `**فريقان في موقع واحد.** لكل فريق حدّه. «الدهان: نؤجل. الكهرباء الداخلية: لا تغيير.»`,
        `**موقع بلا إحداثيات.** لا حساب. «هذا الموقع غير محدد على الخريطة: لا توقعات.»`,
        `**30% داخل نافذة العمل.** يُبلَّغ من يقرر. «بلغنا الحدّ على 11:00 وعلى 12:00. نُبقي العمل أم نؤجل أم ننتظر؟»`,
        `**مطر خارج نافذة العمل.** لا تنبيه، بل سطر. «مطر محتمل على 18:00، بعد نهاية العمل.»`,
        `**هبّة ريح متوقعة.** يُبلَّغ فريق الرفع وحده. «هبّات ريح فوق حدّ الآلة على 14:00. المسؤول يقرر.»`,
        `**الشخص الذي يقرر في عطلة.** يتلقى البديل الرسالة. «أنت من يقرر اليوم، مكان مسؤول الورشة.»`,
        `**هاتف مطفأ.** يراه المكتب. «عضو من الفريق لم يفتح القرار. هل تتصل به؟»`,
        `**نُشر تحذير رسمي.** يظهر في منطقته. «تحذير رسمي، نُشر على 16:00. اقرأ نص السلطة.»`,
        `**العمل بدأ فعلاً.** تتغير النبرة. «مطر محتمل بعد ساعتين. الوقت المقرر للإغلاق: ساعة واحدة.»`,
      ], after: [
        `تستحق الحالة الأخيرة قاعدة خاصة: كم من الوقت يلزم للإغلاق أو الترتيب أو التغطية؟ تُكتب هذه المدة في البطاقة قبل اليوم الأول.`,
      ] },
      { heading: 'عشر كلمات للحديث مع الفريق التقني', body: [
        `جملة واحدة لكل كلمة.`,
      ], list: [
        `**واجهة برمجية (API):** الباب الذي يطلب منه برنامج بيانات من برنامج آخر.`,
        `**دورة حساب (forecast run):** حساب كامل للتوقعات، مع ساعة انطلاقه.`,
        `**الدقة المكانية (resolution):** حجم مربعات الشبكة؛ موقعان في المربع نفسه ينطلقان من القيمة نفسها.`,
        `**المئين (percentile):** القيمة التي تقع تحتها حصة معيّنة من السيناريوهات؛ المئين التسعون للريح يتجاوزه سيناريو واحد من كل عشرة.`,
        `**التوقيت العالمي (UTC):** التوقيت المشترك بين الخدمات؛ والجزائر متقدمة عليه بساعة.`,
        `**الذاكرة المؤقتة (cache):** النسخة التي يحتفظ بها خادمك كي لا يطلب الشيء نفسه مرة أخرى.`,
        `**انتهاء الصلاحية (expiry):** الساعة التي يصبح بعدها لطلب جديد معنى.`,
        `**GRIB:** صيغة ملفات لبيانات نماذج الطقس.`,
        `**ذكر المصدر (attribution):** السطر الذي تلزمك الرخصة بعرضه.`,
        `**العتبة (threshold):** القيمة التي تطلق رسالة.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق الطقس في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم مع مصادرها، واحتفظ بثلاث شركات، واطرح على كل واحدة الأسئلة نفسها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر، مقارنة](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[شركات الذكاء الاصطناعي](${L.topia})، إذا أردت ذكاءً اصطناعياً في الرسائل`,
      ], after: [
        `هذه القوائم لم تتحقق من خبرة هذه الشركات في بيانات الطقس. إليك ستة أسئلة تطرحها على الجميع، ونحن منهم. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«ماذا يرى الفريق حين لا تجيب خدمة الطقس؟»**`,
        `**«من يراجع شروط استعمال البيانات، وأين سطر ذكر المصدر؟»**`,
        `**«هل البيانات التي تحتاجها قاعدتنا موجودة للجزائر؟»**`,
        `**«كم طلباً في اليوم، وفي أي ثانية تنطلق؟»**`,
        `**«كيف نغيّر حدّاً دون الاتصال بكم؟»**`,
        `**«هل يمكنكم إعادة تشغيل يوم مضى أمامنا؟»**`,
      ] },
      { heading: 'Symloop ويوم الأربعاء القادم لديك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، أنجزت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها ذكاء اصطناعي خاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البداية.** يمكن أن تدخل فيه الجمل الاثنتا عشرة في هذه الصفحة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** أحضر إليه يوماً مضى لإعادة تشغيله.`,
        `**الشيفرة والحسابات باسم الزبون،** ومنها الحساب المفتوح لدى خدمة الطقس. ولأي قاعدة أخرى، كمدة الاحتفاظ بالتوقعات، اطلب كتابتها في النطاق.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `تعال بثلاثة أعمال من الموسم الماضي: عمل أُجّل بلا سبب، وعمل فاجأه المطر، وعمل أُنقذ. انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الطقس', faq: [
        { q: 'أي تطبيق طقس أستعمل في الجزائر؟', a: `للاستعمال الشخصي، شاشة الطقس في هاتفك، مقروءة ساعة بساعة، وموقع الديوان الوطني، meteo.dz، للمعلومة الرسمية. أما تطبيق خاص بك فلا معنى له إلا إذا كان الفريق والمكان والحدّ يتغيرون كل يوم.` },
        { q: 'هل يمكن استعمال بيانات طقس مفتوحة في تطبيق تجاري؟', a: `اقرأ رخصة كل خدمة. اثنان من المصادر المذكورة هنا، MET Norway وECMWF، ينشران بيانات برخصة CC BY 4.0 التي تسمح بهذا الاستعمال إذا ذُكر المصدر. وتضاف شروط الوصول إلى الرخصة.` },
        { q: 'كم يوماً مسبقاً يمكن التوقع؟', a: `تعطي واجهة Google توقعات تصل إلى عشرة أيام، وتعطي خدمة CAMS الأوروبية خمسة أيام للغبار، حسب ما قُرئ في الأول من جانفي 2027. نصيحتنا: استعمل الأيام البعيدة لتحضير خطة بديلة، والساعات الأخيرة للقرار.` },
        { q: 'ماذا يعني احتمال مطر 30%؟', a: `نحو ثلاث مرات من كل عشر، ستنزل كمية صغيرة من الماء على الأقل في ذلك المكان خلال الفترة المبيّنة. لا يقول هذا الرقم شيئاً عن المدة ولا عن الكمية. انظر إلى الفترة: يوم أم ساعة؟` },
        { q: 'هل يمكن الحصول على التوقعات الدقيقة لورشتي؟', a: `يمكن طلب التوقعات لإحداثياتها وارتفاعها، وهذا أفضل من توقعات المدينة. أما «الدقيقة» تماماً فلا: لمربعات الشبكة حجم، وللتضاريس أثر. ولمعرفة حالة الطقس في المكان، يجب القياس في المكان.` },
        { q: 'هل سيتلقى التطبيق التحذيرات الرسمية؟', a: `ليس تلقائياً. في جدول التغطية من Google المقروء في الأول من جانفي 2027، توجد شَرطة للجزائر في عمود تنبيهات الطقس. اسأل الديوان الوطني عن إمكانية الوصول المتاحة، واحتفظ بمنطقة منفصلة للتحذير الرسمي.` },
        { q: 'هل يمكن توقع رياح الغبار؟', a: `تنشر خدمة CAMS الأوروبية كل يوم توقعات لخمسة أيام تشمل غبار الصحراء. قارنها طوال موسم بما رآه سائقوك قبل أن تجعل منها تنبيهاً.` },
        { q: 'هل يمكن لمزرعة أن تبني تطبيق الطقس الخاص بها؟', a: `المبدأ هو نفسه كما في السطح: القطعة والساعات والحدّ والشخص. وتأتي الحدود من ملصق المنتج ومن المهندس الزراعي. ابدأ ببيت بلاستيكي واحد وببرد الليل.` },
        { q: 'هل يعمل التطبيق بلا شبكة؟', a: `تبقى آخر توقعات وآخر قرار مقروءين، مع عمرهما. أما التوقعات الجديدة فتحتاج إلى الشبكة. ويجب أن تميّز الشاشة بين الحالتين.` },
        { q: 'هل نحتاج إلى محطة طقس خاصة بنا؟', a: `فقط إذا كان القرار يتوقف على قياس في نقطة محددة، كالريح على صارية. تقول المحطة ما هو حاصل الآن، لا ما سيحصل غداً.` },
        { q: 'هل يتوقع الذكاء الاصطناعي المطر بشكل أفضل؟', a: `لا تصدّق أي وعد في هذا الشأن دون تجربة على مواقعك. في تطبيقك، يُستعمل الذكاء الاصطناعي لكتابة الرسالة ومراجعة المواسم. والأرقام تأتي من خدمة الطقس.` },
        { q: 'من أين نبدأ؟', a: `من ورقة. نوع عمل واحد، وحدّ في جملة واحدة، وشخص ينظر على الساعة 18:00. دوّن طوال شهر الأعمال المؤجلة، والمؤجلة بلا سبب، والتي فاجأها الطقس. سيكون هذا الدفتر أفضل وثيقة تنطلق منها.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'وكانت على صواب في 23 ساعة من أصل 24.' },
      { after: 3, text: 'الشاشات الأربع تحمل التوقعات نفسها. شاشة واحدة تجيب عن السؤال.' },
      { after: 11, text: 'إذا تأخر التنبيه لا يستطيع أحد تغيير شيء. وإذا بكّر كثيراً يتعلم الفريق ألّا يقرأ.' },
    ],
    cta: { eyebrow: 'أعمالك، ومواقعك، وحدودك', title: 'أي عمل من أعمالك فاجأه المطر؟', body: 'أرسل إلينا ثلاثة أعمال من الموسم الماضي: المكان، والساعات، وما كان متوقعاً، وما حدث. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، أنجزت أكثر من 100 مشروع. نطاق مكتوب قبل البداية، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.btp, kind: 'البناء', name: 'برنامج البناء: العروض والورشة والهامش' },
      { href: L.planning, kind: 'الفريق', name: 'الجدول: من يعمل غداً' },
      { href: L.notifs, kind: 'الرسائل', name: 'الإشعارات: أي قناة لأي رسالة' },
      { href: L.iot, kind: 'الحساسات', name: 'اختيار شركة إنترنت الأشياء' },
      { href: L.ferme, kind: 'الزراعة', name: 'تطبيق تسيير المزرعة' },
      { href: L.topapp, kind: 'قائمة بمصادرها', name: 'شركات تطوير التطبيقات' },
    ] },
  },
};

const KEYWORDS = "application météo, application météo Algérie, logiciel météo, logiciel météo pour entreprise, application météo agricole, alerte météo, prévision heure par heure, météo de chantier, API météo, weather app, weather app Algeria, farm weather app, weather API, تطبيق الطقس, حالة الطقس الجزائر, تطبيق الطقس الزراعي, تنبيهات الطقس";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
