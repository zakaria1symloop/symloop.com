import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-medicament-algerie-2027-rappel-de-prise-pilulier-boite-scannee-famille-prevenue.mjs';

const SLUG = 'application-medicament-algerie-2027-rappel-de-prise-pilulier-boite-scannee-famille-prevenue';
const FIGURES = ['reponse', 'nuits', 'places', 'famille', 'boite'];
const DATE = '2026-12-30';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  liste: '/nomenclature-nationale-medicaments-algerie-liste-dci-recherche-excel-csv-json/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  medicales: '/applications-medicales-algerie/',
  pharmacies: '/logiciels-pharmacie-algerie/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  clinique: '/blog/logiciel-hopital-clinique-algerie-2027-dossier-patient-admissions-bloc-facturation-des-sejours/',
  kine: '/blog/logiciel-kine-algerie-2027-application-seances-prescrites-bilan-exercices-a-domicile-agenda/',
  officines: '/blog/pharmacie-trois-officines-stock-excel-dates-de-peremption-algerie-2026/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  acces: '/blog/accessibilite-site-web-application-mobile-algerie-2027-malvoyant-lecteur-d-ecran-contraste-tests/',
  langues: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  alarmes: 'https://developer.android.com/develop/background-work/services/alarms',
  doze: 'https://developer.android.com/training/monitoring-device-state/doze-standby',
  permission: 'https://developer.android.com/develop/ui/views/notifications/notification-permission',
  places64: 'https://developer.apple.com/documentation/uikit/uilocalnotification',
  alarmkit: 'https://developer.apple.com/documentation/alarmkit',
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  google: 'https://support.google.com/googleplay/android-developer/answer/16679511',
  mlkit: 'https://developers.google.com/ml-kit/vision/barcode-scanning',
  fhir: 'https://hl7.org/fhir/R4/medicationstatement.html',
};

const CONTENT = {
  fr: {
    kind: 'Cliniques, pharmacies, laboratoires, associations, fondateurs, familles · Algérie · 2027',
    title: 'Application médicament en Algérie (2027) : le rappel a sonné, le comprimé est-il pris ?',
    dek: 'Un rappel envoyé n’est pas une dose prise. Voici comment construire une application de rappel qui sonne après une nuit en veille ou un redémarrage, reconnaît la boîte, prévient un proche choisi, et sait dire « on ne sait pas ».',
    publishedAt: 'Décembre 2026', readTime: '40 min de lecture', author: 'Symloop', about: ['Application médicament', 'Application rappel médicament', 'Application pilulier', 'Rappel de prise de médicament', 'Application médicaments en Algérie', 'Prévenir la famille d’une dose oubliée', 'Scanner une boîte de médicament', 'Rappel qui sonne en veille'],
    intro: [
      `**Application médicament : elle est utile quand elle distingue « le rappel a sonné », « la personne a répondu » et « on ne sait pas », et quand elle sonne encore après une nuit en veille ou un redémarrage.** Construisez la vôtre si elle doit suivre vos patients, vos pharmacies ou vos langues ; sinon, une alarme ou une application prête suffit.`,
      `Cette page s’adresse à une clinique, un groupe de pharmacies, un laboratoire, un assureur ou une association qui veut offrir une application de rappel de médicaments à ses patients. Elle s’adresse aussi à qui veut en créer une, par exemple parce qu’un parent vit seul en Algérie et que ses enfants sont loin. Aucune connaissance en code n’est nécessaire.`,
      `**Vous cherchez seulement un médicament par son nom ? Cette page ne le trouvera pas.** Notre [liste nationale consultable](${L.liste}) permet de chercher par marque, par dénomination commune (DCI), par laboratoire ou par numéro d’enregistrement.`,
      `**Cette page parle de logiciel. Elle ne donne aucun conseil médical.** Pour une question sur votre traitement, demandez à votre médecin ou à votre pharmacien.`,
      `**Les exemples sont construits :** la famille, la semaine de 28 doses, les huit nuits, les 24 réponses tardives et les cinq boîtes. Ils montrent un mécanisme et ne mesurent aucun patient. Seule la division des 64 places d’un iPhone est un calcul réel. Les pages officielles citées ont été lues le 30 décembre 2026 et peuvent changer.`,
    ],
    sections: [
      { heading: 'Dimanche soir : 28 rappels sur 28, et quatre comprimés qui restent', body: [
        `La scène est construite pour l’exemple. Une personne de 74 ans vit à Sétif, sa fille vit à Lyon. Quatre médicaments, que nous appelons A, B, C et D, avec une prise de chacun par jour.`,
      ], preOrdered: [
        `**Lundi matin.** Le pilulier de la semaine est rempli : 28 comprimés. L’application est installée, les heures sont réglées.`,
        `**Toute la semaine.** Le téléphone sonne à 8 h pour A et B, à 13 h pour C, à 20 h pour D.`,
        `**Dimanche, 21 h.** La fille ouvre l’application à Lyon. Elle lit : « 100 % des rappels envoyés », 28 sur 28.`,
        `**Dimanche, 21 h 05.** Pendant l’appel vidéo, le pilulier est sur la table. Il contient encore quatre comprimés.`,
      ], after: [
        `Le nombre était vrai. **Il comptait les rappels, pas les comprimés.** Mercredi, un rappel a été fermé d’un geste, par réflexe. Vendredi, une autre boîte a été ouverte à la place. Samedi soir, la dose n’a pas été prise, et aucun bouton ne permettait de le dire. Dimanche, la réponse « pris » a été donnée juste avant que quelqu’un sonne à la porte.`,
        `Personne n’a commis de faute. La personne de Sétif est adulte, c’est elle qui décide. C’est l’outil qui a répondu à une question que personne ne posait.`,
        `Que faire de ces quatre comprimés ? Cette page ne le dit pas, et l’application ne doit pas le dire non plus : c’est une question pour le médecin ou le pharmacien.`,
      ] },
      { heading: 'La réponse courte, en huit décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**Trois états au lieu de deux :** pris, pas pris, on ne sait pas. Le silence n’est jamais « pris ».`,
        `**Le rappel vit dans le téléphone,** pas sur un serveur. Il est remis en place après un redémarrage.`,
        `**La phrase du médecin est gardée mot pour mot.** Les heures sont choisies ensuite, avec le patient.`,
        `**La boîte dans la main passe avant un nom choisi dans une liste.**`,
        `**Un rappel qui ne peut pas sonner s’affiche.** L’écran le dit, et dit comment le réparer.`,
        `**Prévenir un proche est un choix du patient,** avec un délai par médicament.`,
        `**L’application ne calcule aucune dose,** ne remplace aucun médicament, n’en décale aucun seule.`,
        `**Ce qui est inconnu reste écrit « inconnu »,** jusque dans la page remise au médecin.`,
      ], after: [
        `**Ce que cette page ne couvre pas.** Le logiciel du médecin et l’ordonnance imprimée : [la gestion du cabinet médical](${L.cabinet}). Le comptoir et le stock : [trois officines, un stock](${L.officines}) et notre [liste de logiciels de pharmacie](${L.pharmacies}). Les séjours : [hôpital et clinique](${L.clinique}). Les exercices à la maison : [le logiciel du kiné](${L.kine}).`,
      ] },
      { heading: 'Faut-il construire la vôtre ?', body: [
        `Trois cas, et un seul demande une application à vous.`,
      ], preOrdered: [
        `**Une personne, un médicament, une heure fixe.** L’alarme du téléphone suffit, avec un nom clair. Ne construisez rien et n’installez rien.`,
        `**Une personne, plusieurs médicaments.** Essayez une application prête à l’emploi pendant une semaine, avec trois épreuves : un redémarrage le soir, une nuit entière en veille, et une dose laissée volontairement sans réponse. Regardez ce qu’elle affiche. Si elle écrit « pris » pour la dose sans réponse, cherchez-en une autre.`,
        `**Vos patients, vos pharmacies, vos langues.** Une clinique veut que la fiche vienne de son équipe. Des pharmacies veulent relire la boîte. Des familles veulent la darija et une photo. Là, une application à vous a un sens.`,
      ], after: [
        `Pour voir ce qui existe déjà, partez de notre [liste sourcée d’applications médicales en Algérie](${L.medicales}). Elle ne teste pas les rappels : faites les trois épreuves vous-même.`,
      ] },
      { heading: 'Sonner, répondre, avaler : trois choses différentes', body: [
        `Un téléphone sait qu’il a sonné. Il peut savoir qu’un doigt a touché l’écran. Il ne sait pas ce qui s’est passé dans la cuisine.`,
        `Reprenons la semaine de 28 doses de notre exemple construit. Pour chacune, nous connaissons la vérité : 24 ont été prises, 4 sont restées. Changez la façon de confirmer et regardez ce que l’application affiche.`,
      ], visual: 'reponse', after: [
        `**Compter les rappels partis** donne 4 doses affichées « prises » à tort, et aucun doute exprimé. **Compter les rappels fermés** en laisse 3, avec 4 « on ne sait pas ». **Demander une réponse claire** en laisse 2, avec 4 inconnues et une dose honnêtement dite « pas prise ». **Ajouter la boîte lue** en laisse 1, avec 5 inconnues, et arrête 2 deuxièmes confirmations. (La boîte se lit quand le médicament en sort ; le cas du pilulier déjà rempli est traité plus bas.)`,
        `Regardez la case « On ne sait pas » : la meilleure façon affiche plus d’inconnues que les autres. Ce n’est pas un défaut. Une inconnue écrite peut être vérifiée, une erreur affichée en vert ne le sera pas.`,
        `Il reste 1 erreur, celle de dimanche : la bonne boîte, une réponse claire, et un comprimé resté sur la table. **Aucune application ne voit un comprimé avalé.** Écrivez-le dans la vôtre, à l’endroit où le proche lit le résultat.`,
      ] },
      { heading: 'Trois états, et ce que chacun demande', body: [
        `Voici les règles que nous écririons pour chaque état.`,
      ], list: [
        `**Pris.** La personne a répondu « pris ». L’heure de la réponse est enregistrée, et l’heure prévue aussi : ce sont deux informations.`,
        `**Pas pris.** La personne l’a dit. L’application n’insiste pas et ne gronde pas. Elle montre ce que le médecin ou le pharmacien a écrit pour ce cas, et qui appeler. Si rien n’a été écrit, elle le dit.`,
        `**On ne sait pas.** Personne n’a répondu, ou la réponse ne va pas avec la boîte. La question reste ouverte et peut être complétée plus tard, avec la mention « ajouté le soir ».`,
      ], after: [
        `**Fermer un rappel n’est pas une réponse.** Un geste pour faire taire la sonnerie veut dire « j’ai entendu ». La question « l’avez-vous pris ? » reste donc à l’écran.`,
        `**Une deuxième confirmation déclenche une question :** « Vous avez déjà répondu “pris” à 8 h 10. Est-ce une correction ? » L’application enregistre la réponse. Elle ne dit pas quoi faire si deux prises ont eu lieu : elle montre qui appeler, tout de suite.`,
      ] },
      { heading: 'L’écran de l’heure, rempli', body: [
        `Voici l’écran que la personne devrait voir à 8 h. L’exemple est construit.`,
      ], list: [
        `**Il est 8 h.**`,
        `**Médicament A,** écrit en grand, avec la photo de sa boîte.`,
        `**Écrit par le médecin :** « une fois par jour, le matin ».`,
        `**Trois grandes réponses :** « Pris », « Plus tard », « Pas pris ».`,
        `**Un seul numéro :** la pharmacie notée sur la fiche.`,
        `**En bas, en petit :** « Prochain rappel : 13 h. »`,
      ], after: [
        `Rien d’autre : ni menu, ni conseil du jour, ni publicité. « Plus tard » demande quand, avec deux choix, et ne propose jamais une heure au-delà de ce que la fiche autorise. Si la fiche ne dit rien, l’écran affiche « demandez à votre pharmacien jusqu’à quelle heure ».`,
        `À 8 h, deux médicaments sont prévus dans notre scène. Un seul rappel suffit, mais il pose deux questions : une réponse pour A, une réponse pour B.`,
      ] },
      { heading: 'La fiche du traitement, vide, à copier', body: [
        `Une fiche par médicament. Elle se remplit avec l’ordonnance et la boîte devant soi, et une deuxième personne la relit.`,
      ], list: [
        `**Médicament :** [le nom, écrit comme sur la boîte]`,
        `**Photo de la boîte :** [face avant, et code]`,
        `**Phrase de l’ordonnance :** [mot pour mot, entre guillemets]`,
        `**Heures choisies :** [avec le patient, le jour où la fiche est faite]`,
        `**Début :** [date]`,
        `**Fin :** [date, ou « à demander »]`,
        `**En cas d’oubli :** [ce que le médecin ou le pharmacien a écrit, mot pour mot, ou « rien n’est écrit »]`,
        `**Qui appeler :** [nom, numéro]`,
        `**Proche prévenu :** [non, ou qui, et après combien de temps]`,
        `**Relue par :** [nom, date]`,
      ], after: [
        `La ligne « en cas d’oubli » est celle qui manque le jour où on en a besoin. Posez la question au médecin ou au pharmacien quand vous remplissez la fiche. **L’application n’a pas de réponse à proposer à cette ligne, et elle ne doit pas en inventer.**`,
      ] },
      { heading: 'La phrase du médecin d’abord, les heures ensuite', body: [
        `« Trois fois par jour » et « toutes les 8 heures » ne disent pas la même chose. Seule la personne qui a prescrit sait ce qu’elle voulait. Une application qui transforme l’une en l’autre a pris une décision médicale sans le savoir.`,
      ], preOrdered: [
        `**Copier la phrase.** Telle qu’elle est écrite, avec ses abréviations.`,
        `**Demander si elle est ambiguë.** L’application repère quelques mots, « par jour », « toutes les », « avant », « après », et affiche une question à poser. Elle ne choisit pas.`,
        `**Choisir les heures avec le patient.** « Le matin » veut dire 6 h pour l’un et 9 h pour l’autre. Partez de sa journée : lever, repas, coucher.`,
        `**Faire relire.** Une deuxième personne, pharmacien, infirmière ou proche, compare la fiche, la phrase et la boîte.`,
      ], after: [
        `La phrase d’origine reste visible à côté des heures, sur chaque écran. Si l’ordonnance change, l’ancienne fiche est fermée avec sa date, et une nouvelle commence. On n’écrase jamais une fiche : le médecin doit pouvoir lire ce qui était prévu le mois dernier.`,
      ] },
      { heading: 'Un jour sur deux, une semaine sur deux, « si besoin »', body: [
        `Un traitement n’est pas toujours quotidien. Demandez à voir ces quatre cas avant d’accepter un écran de réglage.`,
      ], list: [
        `**Un jour sur deux.** Le calendrier part d’une date de début, et chaque jour porte « oui » ou « non ». Les jours de la semaine changent d’une semaine à l’autre : un réglage « lundi, mercredi, vendredi » n’est pas la même chose.`,
        `**Une semaine sur deux, ou un cycle.** L’écran montre le mois entier, pour que la personne vérifie avec ses propres yeux.`,
        `**Un traitement qui finit.** Le dernier jour est annoncé à l’avance, puis les rappels s’arrêtent. L’application écrit « fin prévue par l’ordonnance », jamais « vous êtes guéri ».`,
        `**« Si besoin ».** Aucun rappel. Un bouton note chaque prise avec son heure, et l’écran affiche les heures déjà notées aujourd’hui. Si l’ordonnance donne une limite, elle est affichée mot pour mot.`,
      ] },
      { heading: 'Ramadan, voyage : l’application ne déplace aucune heure seule', body: [
        `Deux moments bousculent les heures. Dans les deux cas, la bonne réponse appartient au médecin ou au pharmacien, et l’application peut aider à la demander à temps.`,
      ], list: [
        `**Avant le Ramadan.** Deux semaines avant, elle affiche : « Vos heures de prise sont 8 h, 13 h et 20 h. Demandez à votre médecin ou à votre pharmacien ce qui est prévu pour vous. » Elle prépare la liste des heures, à montrer. Elle ne propose aucun nouvel horaire.`,
        `**En voyage.** Le téléphone change de fuseau. L’application garde les deux heures à l’écran, « 13 h chez vous, 14 h ici », et demande laquelle suivre, avec la question à poser si la fiche ne dit rien.`,
        `**Quand la réponse arrive,** une personne l’écrit dans la fiche, avec le nom de qui l’a donnée et la date.`,
      ], after: [
        `Une application qui décale tout d’une heure en silence, parce que le téléphone a changé de pays, a pris une décision à la place de quelqu’un.`,
      ] },
      { heading: 'Un parent à Sétif, une fille à Lyon : quelle heure compte ?', body: [
        `Celle du parent. En été, Lyon a une heure d’avance sur Sétif ; en hiver, les deux villes ont la même heure. Une application construite sur l’heure de la fille se tromperait donc à chaque changement d’heure en France.`,
      ], list: [
        `**Chaque fiche porte un lieu,** « heure de Sétif », et non « 8 h » sans autre précision.`,
        `**L’écran de la fille affiche les deux :** « 8 h à Sétif, 9 h à Lyon ».`,
        `**Un message au proche respecte aussi son heure.** S’il tombe en pleine nuit à Lyon, il part vers une autre personne si le patient en a choisi une.`,
        `**Le téléphone du parent est la source.** Celui de la fille montre une copie, avec l’heure de la dernière réception : « reçu à 8 h 12 ».`,
      ], after: [
        `Sans réseau à Sétif, le rappel sonne quand même, et la fille lit « pas de nouvelle depuis 13 h ». C’est une phrase sur le réseau, pas sur le parent. Pour la copie entre deux téléphones, voyez [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Va-t-il sonner cette nuit ?', body: [
        `C’est la question la moins visible et la plus importante. Voici huit nuits construites pour l’exemple, à partir de ce que décrit la documentation d’Android. Choisissez une façon de construire le rappel. Les trois alarmes posées dans le téléphone sont ici des alarmes exactes : sans leur autorisation, elles ne sonnent pas.`,
      ], visual: 'nuits', after: [
        `**Un message envoyé par un serveur à l’heure dite :** 2 nuits à l’heure, 2 en retard, 4 sans sonner. Il dépend du réseau. **Une alarme ordinaire dans le téléphone :** 1 à l’heure, 1 en retard, 6 sans sonner. **Une alarme prévue pour la veille :** 2 à l’heure, 6 sans sonner. **La même, vérifiée à chaque ouverture et remise après un redémarrage :** 3 à l’heure, 1 sans sonner, et 4 sans sonner mais avec un avertissement à l’écran.`,
        `La dernière ne sonne qu’une nuit de plus. **Ce qui change, c’est que quatre silences sont devenus visibles.** La batterie vide reste « jamais » dans les quatre cas : aucun code n’y peut rien, un chargeur sur la table de nuit, si.`,
        `Ce que dit [la page d’Android sur la veille](${L.doze}) : quand le téléphone est immobile depuis longtemps, les alarmes ordinaires attendent la prochaine fenêtre de maintenance. Des méthodes spéciales peuvent sonner malgré la veille, mais pas plus d’une fois toutes les neuf minutes par application. Les alarmes posées comme celles d’un réveil continuent de sonner normalement.`,
        `Ce que dit [la page sur les alarmes](${L.alarmes}) : par défaut, toutes les alarmes sont annulées quand l’appareil s’éteint. L’application peut les remettre après le redémarrage, si la personne l’a déjà ouverte au moins une fois. **Essayez aussi sans déverrouiller le téléphone après le redémarrage :** à 3 heures du matin, personne ne le fera.`,
      ] },
      { heading: 'Les autorisations, une phrase avant chacune', body: [
        `Le téléphone demande l’accord de la personne. Si elle refuse sans comprendre, le rappel ne sonnera pas. Expliquez donc avant que le système pose sa question.`,
      ], list: [
        `**Les notifications.** « Sans cet accord, vous ne verrez aucun rappel. » Sur [Android 13 et au-delà](${L.permission}), les notifications d’une application nouvellement installée sont désactivées tant que la personne n’a pas accepté.`,
        `**L’alarme exacte.** « Sans cet accord, le rappel ne pourra pas sonner à l’heure. » Android réserve les alarmes exactes aux fonctions visibles qui demandent une heure précise. La personne peut retirer cet accord, et le système aussi.`,
        `**Le nouveau téléphone.** Quand les données passent sur un appareil sous Android 14 par une sauvegarde, l’accord pour l’alarme exacte y est refusé. Il faut le redemander.`,
        `**L’iPhone.** Apple propose [AlarmKit](${L.alarmkit}), un cadre pour des alarmes uniques ou répétées, avec report possible, qui gère l’autorisation de la personne.`,
        `**La caméra.** « Pour lire le code de la boîte. » Elle n’est demandée que le jour où on s’en sert.`,
      ], after: [
        `À chaque ouverture, l’application vérifie ces accords. S’il en manque un, une bande occupe le haut de l’écran : « Les rappels ne sonneront pas. Touchez ici. » Et si le patient l’a accepté, le proche lit la même phrase. Cet avertissement a une limite : il faut que quelqu’un ouvre l’application pour le lire.`,
      ] },
      { heading: 'Les 64 places d’un iPhone', body: [
        `Une application peut programmer des rappels à l’avance dans l’iPhone, qui les fera sonner même sans réseau. Mais le nombre est limité. Dans la documentation d’une ancienne classe, [UILocalNotification](${L.places64}), Apple écrit que le système garde les 64 notifications les plus proches et écarte les autres.`,
        `La division est un calcul réel. Les deux médicaments réunis à la même heure sont un exemple construit. Déplacez le curseur.`,
      ], visual: 'places', after: [
        `Avec 4 rappels par jour, 64 places font 16 jours. Avec 8, elles en font 8. Avec 16, elles en font 4. **Si personne n’ouvre l’application pendant ce temps, les rappels s’arrêtent sans prévenir.** En réunissant deux médicaments de la même heure dans un seul rappel, on passe à 32, 16 et 8 jours.`,
        `Dans notre scène, quatre médicaments tombent à trois heures différentes. Un rappel par dose donne 16 jours ; A et B réunis donnent trois rappels par jour, donc 21 jours.`,
        `**Deux précautions sur ce chiffre.** La page concerne une classe qu’Apple a remplacée : faites vérifier la limite sur la version d’iOS du jour. Et elle précise qu’un rappel répété automatiquement compte pour une seule place. Un traitement identique chaque jour peut donc en occuper moins. Nous comptons des rappels datés, un par dose, parce qu’il faut pouvoir marquer, déplacer ou annuler une seule dose sans toucher aux autres jours.`,
      ] },
      { heading: 'Remplir avant que la réserve soit vide', body: [
        `Une application prudente traite ces places comme une réserve d’eau.`,
      ], list: [
        `**Elle complète à chaque ouverture,** et à chaque réponse donnée sur un rappel.`,
        `**Elle garde la dernière place** pour un message daté du dernier jour : « Ouvrez l’application, les rappels s’arrêtent demain. » Il reste alors 63 places : avec 4 rappels par jour, 15 jours entiers au lieu de 16.`,
        `**Elle affiche la date :** « Rappels programmés jusqu’au 14 janvier. » Une date se vérifie d’un coup d’œil.`,
        `**Elle réunit les médicaments de la même heure,** en gardant une réponse pour chacun.`,
      ], after: [
        `Demandez cette date à toute entreprise qui vous montre une démonstration : « jusqu’à quel jour mon téléphone sonnera-t-il si je n’ouvre plus rien ? »`,
      ] },
      { heading: 'Ce qu’une personne fatiguée peut faire', body: [
        `L’écran sera lu sans lunettes, le matin, d’une main.`,
      ], list: [
        `**Trois boutons,** larges, éloignés les uns des autres, toujours à la même place.`,
        `**Le nom en grandes lettres, et une photo de la boîte.** La photo se reconnaît plus vite qu’un long nom.`,
        `**Une voix qui lit :** « Il est huit heures. Médicament A. L’avez-vous pris ? » En darija, en arabe, en français, ou en tamazight si vos patients le demandent.`,
        `**Le son et la vibration ensemble,** et une sonnerie choisie par la personne, différente de celle des appels.`,
        `**Aucun mot de passe pour répondre.** Le code protège l’historique, pas le bouton « Pris ».`,
        `**Aucun menu sur l’écran de l’heure.** Les réglages sont ailleurs, pour la personne qui aide.`,
      ], after: [
        `Essayez avec trois personnes de l’âge de vos patients, sur leurs propres téléphones, sans rien expliquer. Les tests à faire sont dans [notre page sur l’accessibilité](${L.acces}), et les pièges de l’arabe et du français dans [l’application en deux langues](${L.langues}).`,
      ] },
      { heading: 'Une application qui sonne trop finit éteinte', body: [
        `Chaque sonnerie demande quelque chose à la personne. Comptez-les avant de les ajouter.`,
      ], list: [
        `**Un rappel, puis un seul second rappel,** après un délai noté dans la fiche. Pas toutes les cinq minutes.`,
        `**Un seul rappel par heure,** même pour trois médicaments.`,
        `**Aucune sonnerie pour autre chose :** ni nouveautés, ni conseils, ni « vous nous manquez ».`,
        `**Un silence choisi est respecté.** « Pas de son pendant ma sieste » est un réglage, avec une heure de fin.`,
        `**Un rappel coupé se voit.** Si la personne désactive le médicament C, l’écran d’accueil l’écrit.`,
      ], after: [
        `Le choix entre sonnerie, SMS et message est traité dans [notre page sur les notifications](${L.notif}). Ici, une règle suffit : **ce qui doit sonner à l’heure est dans le téléphone ; ce qui passe par un serveur est un supplément.**`,
      ] },
      { heading: 'Au bout de combien de minutes prévenir un proche ?', body: [
        `Voici 24 réponses tardives sur un mois, construites pour l’exemple. Vingt fois, le patient a fini par répondre seul, entre 5 et 170 minutes après le rappel. Les quatre autres sont des doses réellement oubliées, que quelqu’un aurait remarquées plus tard sans l’application. Déplacez le délai.`,
      ], visual: 'famille', after: [
        `Après 15 minutes, les 4 oublis sont signalés, avec 15 messages pour rien. Après 60 minutes : 4 oublis et 5 messages pour rien. Après 120 minutes : 2 oublis, 2 messages pour rien, et 105 minutes perdues en moyenne avant que quelqu’un le sache. Après 180 minutes, aucun message inutile, mais un seul oubli signalé.`,
        `Quinze messages pour rien en un mois : la fille risque de ne plus lire le seizième.`,
      ] },
      { heading: 'Un délai par médicament, et le patient d’abord', body: [
        `Regardez les réservoirs : pour A, les réponses arrivent en quelques minutes ; pour D, le soir, elles traînent. Un seul délai ne peut pas convenir aux deux. Sur les mêmes 24 réponses, prenons 30 minutes pour A, 45 pour B, 75 pour C et 150 pour D.`,
      ], list: [
        `**Résultat :** les 4 oublis sont signalés, 1 message part pour rien, 75 minutes perdues en moyenne.`,
        `**Avec une deuxième sonnerie pour le patient, avant de prévenir :** dans l’exemple, il répond lui-même dans 3 cas sur 5. Il ne part plus que 2 messages vers la fille, tous deux utiles.`,
      ], after: [
        `**Soyons honnêtes sur cette comparaison.** Un délai unique de 60 minutes trouve aussi les 4 oublis, et plus tôt : 60 minutes perdues au lieu de 75. Il coûte 5 messages pour rien au lieu d’un. Et nous avons choisi les quatre délais en connaissant déjà les 24 réponses.`,
        `**Combien de temps un médicament peut attendre est une question médicale.** Le délai se décide avec le médecin ou le pharmacien, et l’application garde le nom de qui l’a donné. Elle ne propose pas de valeur par défaut présentée comme sûre.`,
      ] },
      { heading: 'C’est le patient qui choisit', body: [
        `Une application de rappel peut devenir un outil de surveillance sans que personne l’ait voulu. Quatre règles l’évitent.`,
      ], list: [
        `**Le patient désigne le proche,** sur son propre téléphone, et peut n’en désigner aucun.`,
        `**Il voit exactement ce que le proche reçoit,** avec la phrase entière : « Pas de réponse pour la prise de 20 h. »`,
        `**Il arrête quand il veut,** d’un bouton, sans devoir s’expliquer. Le proche lit alors « le partage est arrêté », et rien de plus.`,
        `**Il est prévenu avant l’envoi :** « Votre fille sera prévenue dans 10 minutes. Répondre maintenant ? »`,
      ], after: [
        `Le message ne dit jamais « oubli ». Il dit « pas de réponse », parce que c’est tout ce que l’application sait. Et il propose un geste : appeler. **La meilleure fin de ce message est une conversation, pas une alerte de plus.**`,
      ] },
      { heading: 'La boîte dans la main', body: [
        `Choisir un nom dans une liste demande de lire et de comparer. Montrer la boîte à la caméra demande un geste. Voici cinq boîtes construites pour l’exemple, avec des codes inventés.`,
      ], visual: 'boite', after: [
        `**Le code nomme la boîte, il ne décide de rien.** Il peut donner un produit, un lot et une date. Quand le nom est le même mais le dosage différent, l’application n’enregistre rien et renvoie au pharmacien. Quand la marque est différente, elle ne dit pas « c’est la même chose » : elle n’en sait rien.`,
        `La bibliothèque [ML Kit de Google](${L.mlkit}) lit les codes sur l’appareil, sans connexion au réseau, dont le format Data Matrix. Encore faut-il savoir à quel produit correspond le code : ce lien est fait une première fois avec un pharmacien, quand la fiche est créée.`,
        `**Et avec un pilulier ?** Une fois les comprimés rangés dans les cases, il n’y a plus de boîte à lire. L’application lit donc les boîtes le jour où on remplit le pilulier, une par une. Ensuite, elle ne demande la boîte que pour un médicament qui en sort directement. Une application pilulier qui l’oublie demanderait chaque matin une photo impossible.`,
      ] },
      { heading: 'Ce que la liste nationale donne, et ne donne pas', body: [
        `Notre page sur la [nomenclature nationale des médicaments](${L.liste}) présente 5 397 lignes enregistrées, avec la marque, la DCI, la forme, le dosage et le laboratoire. C’est un bon point de départ pour proposer un nom pendant la saisie.`,
      ], list: [
        `**Elle ne contient pas de code-barres.** Scanner une boîte et trouver sa ligne n’est donc pas possible avec ce seul fichier.`,
        `**Pour les médicaments importés,** un arrêté du 12 octobre 2025 demande un code Data Matrix sur la boîte. Il vise les médicaments remboursables et ceux soumis à prescription, deux ans après la publication de l’arrêté. Pour la fabrication locale, nous n’avons pas trouvé de règle équivalente dans le recueil du ministère. Les références sont sur notre page.`,
        `**Elle ne contient pas de notice.** L’application ne peut donc pas en tirer un conseil.`,
        `**Elle change.** Gardez la date de la version utilisée, et ne supprimez pas une fiche parce qu’un nom a disparu de la liste.`,
      ], after: [
        `Conséquence pour votre projet : prévoyez les boîtes sans code dès le premier jour.`,
      ] },
      { heading: 'Une boîte sans code', body: [
        `L’application dit qu’elle ne lit rien, puis propose trois chemins.`,
      ], preOrdered: [
        `**Taper le nom,** tel qu’il est écrit. La liste propose des lignes proches, avec la forme et le dosage en toutes lettres.`,
        `**Choisir la ligne,** puis comparer avec la boîte : même nom, même dosage, même forme. Trois cases à cocher, une par une.`,
        `**Photographier la boîte.** La photo devient l’image affichée à l’heure du rappel.`,
      ], after: [
        `Puis une deuxième personne vérifie : le pharmacien, ou le proche choisi, à distance, avec la photo. Tant qu’elle ne l’a pas fait, la fiche porte « non vérifiée ». Les rappels sonnent quand même : la mention informe, elle ne bloque pas.`,
      ] },
      { heading: 'Combien de jours reste-t-il ? Entre six et neuf', body: [
        `L’application peut prévenir avant que la boîte soit vide. Le calcul est court, à condition de ne pas cacher ce qu’on ignore. Exemple construit, pour le médicament C, une prise par jour.`,
      ], list: [
        `**Au départ :** 30 comprimés, comptés par une personne.`,
        `**Après 24 jours :** 21 prises confirmées, 3 « on ne sait pas ».`,
        `**Si les 3 ont été prises :** 30 − 24 = 6 comprimés.`,
        `**Si aucune ne l’a été :** 30 − 21 = 9 comprimés.`,
      ], after: [
        `L’écran affiche « entre 6 et 9 jours », et non « 7 ». L’alerte part du nombre le plus bas. Et un bouton permet de recompter : la personne tape le nombre de comprimés qu’elle voit, et la fourchette se referme.`,
        `Prévenez assez tôt pour obtenir une ordonnance, pas seulement pour aller à la pharmacie. Le nombre de jours se règle dans la fiche.`,
      ] },
      { heading: 'Une page pour le médecin, sans note', body: [
        `Avant le rendez-vous, l’application prépare une page. Voici celle de notre semaine construite, avec la quatrième façon de confirmer.`,
      ], list: [
        `**28 doses prévues :** 22 dites prises, 1 dite pas prise, 5 inconnues.`,
        `**Les inconnues, une par une :** le jour, l’heure, le médicament.`,
        `**Les changements :** « heure de D passée de 21 h à 20 h, le 3 décembre ».`,
        `**Les notes de la personne,** dans ses mots.`,
        `**Ses questions,** écrites pendant le mois.`,
      ], after: [
        `Pas de pourcentage, pas de note, pas de couleur. Un « 79 % » ferait croire à une mesure, alors que 5 lignes sur 28 sont inconnues. La page porte la phrase « réponses données par le patient, non vérifiées ».`,
        `Les professionnels ont déjà un mot pour cela. Dans le format d’échange [FHIR](${L.fhir}), la fiche « ce que le patient dit prendre » accepte parmi ses états « not-taken » et « unknown ». Une norme aussi garde une place pour « on ne sait pas ».`,
      ] },
      { heading: 'Qui voit quoi', body: [
        `La liste des médicaments d’une personne parle de sa santé. Traitez-la comme ce qu’elle a de plus privé.`,
      ], list: [
        `**Sur l’écran verrouillé,** « C’est l’heure », sans le nom du médicament. La personne peut choisir de l’afficher.`,
        `**Dans le téléphone,** les fiches, les réponses et les photos. L’application fonctionne sans compte pour un patient seul.`,
        `**Chez le proche,** seulement ce que le patient a choisi : par exemple « pas de réponse à 20 h », sans le nom.`,
        `**Chez vous,** clinique ou pharmacie, le strict nécessaire, avec un journal qui dit qui a ouvert quelle fiche.`,
        `**Chez personne d’autre.** Aucune publicité, aucune vente, aucun outil de mesure qui emporte le nom d’un médicament.`,
        `**À l’effacement,** tout part, y compris la copie chez le proche. Un fichier lisible peut être emporté avant.`,
      ], after: [
        `Pour les règles qui s’appliquent à votre organisation, demandez à un juriste avant de stocker quoi que ce soit.`,
      ] },
      { heading: 'Plusieurs patients, un seul téléphone', body: [
        `Un couple partage un téléphone. Une infirmière suit douze patients. Le risque est le même : répondre pour la mauvaise personne.`,
      ], list: [
        `**Le nom de la personne en haut, plus grand que celui du médicament.**`,
        `**Une couleur et une forme par personne :** un cercle bleu, un carré ocre. La couleur seule ne suffit pas.`,
        `**Une photo,** si la personne est d’accord.`,
        `**Un seul patient à l’écran.** Pour passer au suivant, il faut un geste, puis lire le nom.`,
        `**Pour l’infirmière, une tournée :** les patients dans l’ordre des visites, et non une liste de 48 médicaments mélangés.`,
        `**Chaque réponse porte le nom de qui l’a donnée :** « répondu par l’infirmière, 8 h 20 ».`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne décide pas', body: [
        `Elle lit et elle trie. Elle ne prescrit pas.`,
      ], list: [
        `**Lire une ordonnance imprimée et proposer des lignes.** Une personne les accepte une par une, l’ordonnance sous les yeux. Une ligne non validée ne crée aucun rappel.`,
        `**Lire le nom et la date sur une boîte sans code.** Même règle : proposition, puis vérification.`,
        `**Comprendre une réponse dite à voix haute,** « chrebtou », « pas encore », « j’ai oublié ». Mesurez-la avec les phrases de vos propres patients. En cas de doute, elle enregistre « on ne sait pas ».`,
        `**Regrouper les notes du mois** pour le médecin, avec les phrases d’origine à côté.`,
      ], after: [
        `**Quatre interdits.** Aucune dose. Aucune équivalence entre deux produits. Aucun avis sur deux médicaments pris ensemble. Aucun conseil après un oubli. À ces questions, elle répond : « Je ne peux pas vous répondre. Voici le numéro de votre pharmacie. »`,
        `Une [IA privée](${L.ai}) peut fonctionner sur vos serveurs, pour que les ordonnances de vos patients ne partent pas ailleurs.`,
      ] },
      { heading: 'Ce que demandent Apple et Google', body: [
        `Les deux boutiques regardent les applications de santé de plus près. Lisez leurs pages avant de dessiner les écrans.`,
      ], list: [
        `**Apple** indique dans ses [règles de validation](${L.apple}) que les applications médicales qui pourraient donner des informations inexactes peuvent être examinées avec plus d’attention, et qu’elles doivent rappeler de consulter un médecin.`,
        `**Les calculateurs de dose,** toujours chez Apple, doivent venir d’un fabricant, d’un hôpital, d’une université, d’un assureur, d’une pharmacie ou d’une autre entité approuvée. Une raison de plus de n’en mettre aucun.`,
        `**Les données de santé,** même page, ne peuvent pas servir à la publicité.`,
        `**Google** demande, dans sa [page sur les contenus de santé](${L.google}), une déclaration pour les applications de santé et une politique de confidentialité. Si l’application n’est pas un dispositif médical, sa description doit le dire clairement, et l’application doit rappeler de consulter un professionnel de santé.`,
      ], after: [
        `Ces règles changent, et une boutique peut refuser une application. Prévoyez du temps pour répondre à ses questions, et ne promettez pas de date de publication à vos patients.`,
      ] },
      { heading: 'La première version : un patient, un proche, trois réponses', body: [
        `Commencez avec ce qui sonne et ce qui dit la vérité.`,
      ], preOrdered: [
        `**Un patient par téléphone.**`,
        `**La fiche,** avec la phrase du médecin mot pour mot et une relecture.`,
        `**Des rappels dans le téléphone,** remis après un redémarrage, avec la bande d’avertissement.`,
        `**Trois réponses et trois états.**`,
        `**Un proche au plus,** choisi par le patient, avec un délai par médicament.`,
        `**La page pour le médecin,** à montrer sur l’écran.`,
        `**Deux langues,** l’arabe et le français, et une voix.`,
      ], after: [
        `Attendent la suite : la caméra, l’IA, la tournée de l’infirmière, le lien avec le logiciel de la clinique. Un essai avec dix patients volontaires apprendra plus que dix fonctions.`,
      ] },
      { heading: 'Neuf erreurs à repérer sur une démonstration', body: [
        `Demandez à voir chacun de ces cas à l’écran.`,
      ], list: [
        `**« 100 % »,** sans dire de quoi.`,
        `**Un score de santé,** une série de jours parfaits, un trophée. Un jour difficile devient un échec.`,
        `**Un écran rouge** pour une dose sans réponse.`,
        `**Un rappel toutes les cinq minutes** jusqu’à la réponse.`,
        `**« Pris » par défaut** après une heure de silence.`,
        `**Des heures calculées** à partir de « trois fois par jour », sans question.`,
        `**« Produit équivalent »** affiché après la lecture d’une boîte.`,
        `**Le nom du médicament** sur l’écran verrouillé, sans avoir demandé.`,
        `**Un proche ajouté** sans l’accord du patient.`,
      ] },
      { heading: 'Le premier mois : quatre choses à compter', body: [
        `Nous n’annonçons aucun résultat, et surtout aucun effet sur la santé. Comptez ce que l’outil fait.`,
      ], list: [
        `**Les doses « on ne sait pas »,** par heure de la journée. Si elles se concentrent à 13 h, l’heure est peut-être mal choisie.`,
        `**Les rappels désactivés,** et la raison donnée.`,
        `**Les messages au proche pour rien.** S’ils sont plus nombreux que les messages utiles, le délai est trop court.`,
        `**Les personnes qui répondent encore en quatrième semaine,** sur le nombre de départ.`,
      ], after: [
        `Demandez aussi à trois patients ce qui les agace. C’est la question la plus utile du mois.`,
      ] },
      { heading: 'Douze phrases à mettre dans votre cahier des charges', body: [
        `Chacune se vérifie devant un téléphone. Pour la structure du document, voyez [le cahier des charges](${L.cahier}).`,
      ], preOrdered: [
        `Une dose sans réponse est affichée « on ne sait pas », jamais « prise ».`,
        `Fermer un rappel n’enregistre aucune réponse.`,
        `Le rappel sonne sans réseau et après une nuit complète en veille, sur les modèles de téléphones listés en annexe.`,
        `Après un redémarrage, les rappels sont remis en place sans ouvrir l’application.`,
        `Si une autorisation manque, l’écran d’accueil l’écrit en haut, avec un bouton pour corriger.`,
        `L’écran d’accueil affiche la date du dernier rappel programmé.`,
        `La phrase de l’ordonnance est enregistrée mot pour mot et visible à côté des heures choisies.`,
        `Aucun écran ne calcule une dose, ne propose un produit de remplacement, ni ne dit quoi faire après un oubli.`,
        `Une deuxième confirmation de la même dose déclenche une question avant l’enregistrement.`,
        `Le patient choisit le proche, voit ce qu’il reçoit, et arrête le partage d’un bouton.`,
        `L’écran verrouillé n’affiche pas le nom d’un médicament, sauf si le patient l’a demandé.`,
        `Un changement de fuseau ne déplace aucune heure sans une réponse de la personne.`,
      ] },
      { heading: 'L’accepter après une vraie semaine, sur votre plus vieux téléphone', body: [
        `N’acceptez pas une application de rappel sur une démonstration de vingt minutes. Utilisez des bonbons ou des boutons à la place des comprimés, et vivez avec elle sept jours.`,
      ], list: [
        `**Lundi :** réglez quatre faux médicaments à trois heures. Notez sur papier ce que vous faites vraiment.`,
        `**Mardi soir :** redémarrez le téléphone, ne le déverrouillez pas, attendez 8 h.`,
        `**Mercredi :** mode avion toute la journée.`,
        `**Jeudi :** laissez une dose sans réponse, fermez-en une d’un geste, confirmez-en une deux fois.`,
        `**Vendredi :** retirez l’autorisation des notifications, puis regardez l’écran d’accueil.`,
        `**Samedi :** changez le fuseau horaire du téléphone.`,
        `**Dimanche soir :** comparez votre papier avec l’écran, dose par dose.`,
      ], after: [
        `Le résultat tient en une phrase : combien de lignes « pris » sont fausses ? Pour organiser l’essai et écrire les réserves, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations, et ce que lit le patient', body: [
        `Pour chaque cas : ce que fait l’application, puis la phrase affichée.`,
      ], list: [
        `**Téléphone redémarré.** Elle remet les rappels. « Rappels remis en place. Prochain : 8 h. »`,
        `**Téléphone en veille.** Elle a posé une alarme prévue pour ce cas. « Il est 8 h. Médicament A. »`,
        `**Pas de réseau.** Elle sonne, garde la réponse et l’envoie plus tard. « Réponse enregistrée. Votre fille la verra au retour du réseau. »`,
        `**Autorisation refusée.** Elle le détecte à l’ouverture. « Les rappels ne sonneront pas. Touchez ici pour les autoriser. »`,
        `**Heure du téléphone changée.** Elle garde les deux heures et demande. « 13 h à Sétif, 14 h ici. Quelle heure suivre ? Si vous ne savez pas, demandez à votre pharmacien. »`,
        `**Nouveau téléphone.** Elle reprend les fiches et redemande les accords. « Vos fiches sont là. Les rappels attendent votre accord. »`,
        `**Dose confirmée deux fois.** Elle s’arrête. « Vous avez déjà répondu “pris” à 8 h 10. Est-ce une correction ? En cas de deuxième prise, appelez votre pharmacie : voici le numéro. »`,
        `**Aucune réponse.** Elle rappelle une fois, puis écrit l’inconnu. « Pas de réponse pour 13 h. Vous pouvez la compléter. »`,
        `**Boîte non reconnue.** Elle n’enregistre rien. « Je ne reconnais pas cette boîte. Montrez-la à votre pharmacien. »`,
        `**Traitement terminé.** Elle arrête les rappels à la date écrite. « Fin prévue aujourd’hui par l’ordonnance. Une question ? Votre médecin. »`,
        `**Phrase du médecin changée.** Elle ferme l’ancienne fiche et fait relire la nouvelle. « Nouvelle fiche à partir de demain. Relue par votre pharmacien. »`,
        `**Proche retiré.** Elle arrête l’envoi et efface la copie. « Partage arrêté. Personne ne reçoit plus vos réponses. »`,
      ], after: [
        `En cas de malaise, l’application n’est pas le bon interlocuteur. L’écran d’accueil doit porter, toujours visible, le numéro d’urgence choisi avec le patient.`,
      ] },
      { heading: 'Douze mots pour parler avec l’équipe technique', body: [
        `Une phrase chacun.`,
      ], list: [
        `**Notification locale :** un rappel programmé dans le téléphone, qui n’a pas besoin du réseau.`,
        `**Alarme exacte :** une alarme demandée à une heure précise, soumise à un accord sur Android.`,
        `**Veille profonde (Doze) :** l’état d’un téléphone Android immobile, où les alarmes ordinaires sont retardées.`,
        `**Push :** un message envoyé par un serveur, qui a besoin du réseau.`,
        `**Niveau d’interruption :** l’importance donnée à une notification sur iPhone.`,
        `**Fuseau horaire :** le lieu qui donne son sens à « 8 h » ; enregistrez « Alger », pas un décalage.`,
        `**Data Matrix :** un code carré imprimé sur une boîte, qui peut contenir un produit, un lot et une date.`,
        `**DCI (INN) :** le nom commun international d’une substance, distinct de la marque.`,
        `**Dosage en texte :** le dosage recopié tel quel, jamais transformé en nombre pour un calcul.`,
        `**FHIR MedicationStatement :** un format d’échange pour ce qu’un patient déclare prendre.`,
        `**Journal d’audit :** la liste de qui a lu ou changé quoi, et quand.`,
        `**Chiffrement :** les données sont illisibles sans la clé, dans le téléphone comme pendant l’envoi.`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application médicament en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez trois noms, et posez à chacun les mêmes questions.`,
      ], list: [
        `[Entreprises de développement d’applications en Algérie](${L.topapp})`,
        `[Entreprises de logiciel sur mesure en Algérie](${L.sm})`,
        `[Applications médicales en Algérie](${L.medicales})`,
        `[Logiciels de pharmacie en Algérie](${L.pharmacies})`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises en applications de santé. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran, pas une réponse.**`,
      ], ordered: [
        `**« Que se passe-t-il si le téléphone redémarre à 3 heures du matin ? »**`,
        `**« Qu’affichez-vous quand personne ne répond ? »**`,
        `**« Jusqu’à quelle date mon iPhone sonnera-t-il si je n’ouvre plus l’application ? »**`,
        `**« Montrez-moi où la phrase du médecin est gardée mot pour mot. »**`,
        `**« Que dit l’application devant une boîte d’une autre marque ? »**`,
        `**« Comment le patient arrête-t-il le partage avec sa famille ? »**`,
      ] },
      { heading: 'Symloop, et votre fiche de traitement', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Demandez à la suivre sur votre propre téléphone, redémarré la veille.`,
        `**Le code et les comptes au nom du client.** Si vous voulez une autre règle, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Le contenu médical reste entre les mains de vos médecins et de vos pharmaciens : ils écrivent les phrases, le logiciel les garde. Venez avec une fiche remplie à la main et les langues de vos patients. Voyez [le développement logiciel](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur l’application médicament', faq: [
        { q: 'Existe-t-il une application pour les médicaments en Algérie ?', a: `Des applications médicales existent, et nous tenons une liste sourcée. Nous n’avons pas testé leurs rappels. Essayez la vôtre une semaine, avec un redémarrage, une nuit en veille et une dose laissée sans réponse.` },
        { q: 'Une application de rappel de médicament fonctionne-t-elle sans internet ?', a: `Oui, si les rappels sont programmés dans le téléphone. Seules la copie chez un proche et la sauvegarde attendent le réseau. Vérifiez-le avec une journée en mode avion.` },
        { q: 'Le rappel sonnera-t-il si le téléphone est en veille ?', a: `Cela dépend de la façon dont l’alarme est posée. Android retarde les alarmes ordinaires pendant la veille profonde, et prévoit d’autres méthodes pour sonner à l’heure. Demandez à voir l’essai d’une nuit entière.` },
        { q: 'Peut-elle prévenir ma fille ou mon fils ?', a: `Oui, si vous le choisissez. Un délai se règle pour chaque médicament, et vous êtes rappelé avant l’envoi. Le message dit « pas de réponse », pas « oubli ». Vous pouvez arrêter quand vous voulez.` },
        { q: 'Peut-elle lire la boîte avec la caméra ?', a: `Elle peut lire un code imprimé, s’il existe, et comparer avec la boîte notée dans la fiche. Sans code, on tape le nom et une personne vérifie. Elle ne décide pas qu’un produit en remplace un autre.` },
        { q: 'Remplace-t-elle le pilulier ?', a: `Non. Le pilulier montre ce qui reste, l’application rappelle l’heure et garde les réponses. Les deux ensemble permettent de voir un écart le dimanche soir.` },
        { q: 'Peut-elle dire si deux médicaments vont ensemble ?', a: `Non. C’est une question pour votre pharmacien ou votre médecin. L’application peut préparer la liste de vos médicaments à leur montrer.` },
        { q: 'Peut-elle lire une ordonnance ?', a: `Elle peut proposer des lignes à partir d’une ordonnance imprimée. Une personne les vérifie une par une avant qu’un rappel soit créé. Une écriture à la main demande encore plus de prudence.` },
        { q: 'Peut-elle parler arabe ou darija ?', a: `Oui : textes, voix et sonneries peuvent exister en arabe, en darija et en français. Faites enregistrer ou relire les phrases par des personnes de l’âge de vos patients.` },
        { q: 'D’autres personnes verront-elles mes données ?', a: `Elles ne devraient voir que ce que vous avez choisi. Demandez où sont les données, qui peut les ouvrir, ce qui s’affiche sur l’écran verrouillé et comment tout effacer.` },
        { q: 'Android ou iPhone ?', a: `Regardez les téléphones de vos patients avant de choisir. Les règles d’alarme et d’autorisation sont différentes, donc chaque système demande ses propres essais, même si une partie du code est commune.` },
        { q: 'Par où commencer ?', a: `Remplissez une fiche à la main avec un pharmacien et un patient volontaire. Suivez-la une semaine sur papier, avec trois états. Ce que le papier n’arrive pas à dire est la liste de ce que l’application doit faire.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Il comptait les rappels, pas les comprimés.' },
      { after: 11, text: 'Ce qui change, c’est que quatre silences sont devenus visibles.' },
      { after: 19, text: 'La meilleure fin de ce message est une conversation, pas une alerte de plus.' },
    ],
    cta: { eyebrow: 'Vos patients, vos langues', title: 'Que doit dire l’écran quand personne ne répond ?', body: 'Envoyez-nous une fiche de traitement vide telle que vous la remplissez aujourd’hui, et les langues de vos patients. Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.liste, kind: 'Liste sourcée', name: 'Nomenclature nationale des médicaments : recherche et fichiers' },
      { href: L.cabinet, kind: 'Médecin', name: 'Cabinet médical : agenda, dossier, ordonnance' },
      { href: L.notif, kind: 'Messages', name: 'Notifications : quel canal pour quel message' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne : garder, puis envoyer' },
      { href: L.acces, kind: 'Lisible par tous', name: 'Accessibilité : les tests à faire' },
      { href: L.medicales, kind: 'Liste sourcée', name: 'Applications médicales en Algérie' },
    ] },
  },
  en: {
    kind: 'Clinics, pharmacies, laboratories, associations, founders, families · Algeria · 2027',
    title: 'Medication reminder app in Algeria (2027): the reminder rang, but was the tablet taken?',
    dek: 'A reminder that was sent is not a dose that was taken. How to build a reminder app that rings after a night in sleep mode or a restart, recognises the box, tells a chosen relative, and can say “we do not know”.',
    publishedAt: 'December 2026', readTime: '40 min read', author: 'Symloop', about: ['Medication reminder app', 'Medicine reminder app', 'Pill reminder', 'Pill box app', 'Medication app in Algeria', 'Tell the family about a missed dose', 'Scan a medicine box', 'Reminder that rings in sleep mode'],
    intro: [
      `**Medication reminder app: it is useful when it can tell “the reminder rang” from “the person answered” and from “we do not know”, and when it still rings after a night in sleep mode or a restart.** Build your own if it must fit your patients, your pharmacies or your languages; otherwise an alarm or a ready-made app is enough.`,
      `This page is for a clinic, a group of pharmacies, a laboratory, an insurer or an association that wants to give its patients a medicine reminder app. It is also for anyone who wants to create one, for example because a parent lives alone in Algeria and the children are far away. No knowledge of code is needed.`,
      `**Are you only looking up a medicine by name? This page will not find it.** Our [searchable national list](${L.liste}) lets you search by brand, by common name (INN), by laboratory or by registration number.`,
      `**This page is about software. It gives no medical advice.** For a question about your treatment, ask your doctor or your pharmacist.`,
      `**The examples are constructed:** the family, the week of 28 doses, the eight nights, the 24 late answers and the five boxes. They show a mechanism and measure no patient. Only the division of the 64 places of an iPhone is real arithmetic. The official pages cited were read on 30 December 2026 and may change.`,
    ],
    sections: [
      { heading: 'Sunday evening: 28 reminders out of 28, and four tablets left', body: [
        `The scene is constructed for the example. A person aged 74 lives in Sétif; the daughter lives in Lyon. Four medicines, which we call A, B, C and D, each taken once a day.`,
      ], preOrdered: [
        `**Monday morning.** The pill box for the week is filled: 28 tablets. The app is installed and the times are set.`,
        `**All week.** The phone rings at 8:00 for A and B, at 13:00 for C, at 20:00 for D.`,
        `**Sunday, 21:00.** In Lyon, the daughter opens the app and reads: “100% of reminders sent”, 28 out of 28.`,
        `**Sunday, 21:05.** During the video call, the pill box is on the table. It still holds four tablets.`,
      ], after: [
        `The number was true. **It counted the reminders, not the tablets.** On Wednesday, a reminder was closed by reflex. On Friday, another box was opened by mistake. On Saturday evening, the dose was not taken, and no button allowed the person to say so. On Sunday, the answer “taken” was given just before someone rang the doorbell.`,
        `Nobody did anything wrong. The person in Sétif is an adult and makes the decisions. The tool answered a question that nobody was asking.`,
        `What should be done with those four tablets? This page does not say, and the app must not say either: it is a question for the doctor or the pharmacist.`,
      ] },
      { heading: 'The short answer, in eight decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**Three statuses instead of two:** taken, not taken, we do not know. Silence never means “taken”.`,
        `**The reminder lives in the phone,** not on a server. It is put back after a restart.`,
        `**The doctor’s sentence is kept word for word.** The times are chosen afterwards, with the patient.`,
        `**The box in the hand comes before a name picked from a list.**`,
        `**A reminder that cannot ring is shown.** The screen says so, and says how to fix it.`,
        `**Telling a relative is the patient’s choice,** with a delay for each medicine.`,
        `**The app works out no dose,** replaces no medicine and moves none on its own.`,
        `**What is unknown stays marked “unknown”,** even on the page shown to the doctor.`,
      ], after: [
        `**What this page does not cover.** The doctor’s software and the printed prescription: [running a medical practice](${L.cabinet}). The counter and the stock: [three pharmacies, one stock](${L.officines}) and our [list of pharmacy software](${L.pharmacies}). Hospital stays: [hospital and clinic](${L.clinique}). Exercises at home: [physiotherapy software](${L.kine}).`,
      ] },
      { heading: 'Do you need to build your own?', body: [
        `Three cases, and only one calls for an app of your own.`,
      ], preOrdered: [
        `**One person, one medicine, one fixed time.** The phone’s own alarm is enough, with a clear name. Build nothing and install nothing.`,
        `**One person, several medicines.** Try a ready-made app for a week, with three trials: a restart in the evening, a whole night in sleep mode, and a dose left without an answer on purpose. Look at what it shows. If it says “taken” for the dose without an answer, look for another one.`,
        `**Your patients, your pharmacies, your languages.** A clinic wants the sheet to come from its own team. Pharmacies want to check the box. Families want Darija and a photo. Here, an app of your own makes sense.`,
      ], after: [
        `To see what already exists, start from our [sourced list of medical apps in Algeria](${L.medicales}). It does not test the reminders: run the three trials yourself.`,
      ] },
      { heading: 'Ringing, answering, swallowing: three different things', body: [
        `A phone knows that it rang. It can know that a finger touched the screen. It does not know what happened in the kitchen.`,
        `Back to the week of 28 doses in our constructed example. For each one, we know the truth: 24 were taken, 4 were left. Change the way of confirming and look at what the app shows.`,
      ], visual: 'reponse', after: [
        `**Counting the reminders sent** gives 4 doses wrongly shown as taken, and no doubt expressed. **Counting the reminders closed** leaves 3, with 4 “we do not know”. **Asking for a clear answer** leaves 2, with 4 unknown and one dose honestly stated as not taken. **Adding the box read by the camera** leaves 1, with 5 unknown, and stops 2 second confirmations. (The box is read when the medicine comes out of it; the case of a pill box already filled is covered below.)`,
        `Look at the “We do not know” number: it is highest with the best way. That is not a defect. An unknown that is written down can be checked; an error shown in green will not be.`,
        `One error remains, Sunday’s: the right box, a clear answer, and a tablet left on the table. **No app can see a tablet being swallowed.** Say so in yours, at the place where the relative reads the result.`,
      ] },
      { heading: 'Three statuses, and what each one calls for', body: [
        `Here are the rules we would write for each status.`,
      ], list: [
        `**Taken.** The person answered “taken”. The time of the answer is recorded, and so is the planned time: they are two pieces of information.`,
        `**Not taken.** The person said so. The app does not insist and does not scold. It shows what the doctor or the pharmacist wrote for this case, and who to call. If nothing was written, it says so.`,
        `**We do not know.** Nobody answered, or the answer does not match the box. The question stays open and can be completed later, with the note “added in the evening”.`,
      ], after: [
        `**Closing a reminder is not an answer.** A tap to silence the ringing means “I heard it”. So the question “have you taken it?” stays on the screen.`,
        `**A second confirmation triggers a question:** “You already answered ‘taken’ at 8:10. Is this a correction?” The app records the answer. It does not say what to do if two doses were taken: it shows who to call, right away.`,
      ] },
      { heading: 'The screen at the hour, filled in', body: [
        `Here is the screen the person should see at 8:00. The example is constructed.`,
      ], list: [
        `**It is 8:00.**`,
        `**Medicine A,** in large letters, with the photo of its box.`,
        `**Written by the doctor:** “once a day, in the morning”.`,
        `**Three large answers:** “Taken”, “Later”, “Not taken”.`,
        `**One phone number:** the pharmacy noted on the sheet.`,
        `**At the bottom, in small print:** “Next reminder: 13:00.”`,
      ], after: [
        `Nothing else: no menu, no tip of the day, no advertising. “Later” asks when, with two choices, and never offers a time beyond what the sheet allows. If the sheet says nothing, the screen shows “ask your pharmacist until what time”.`,
        `At 8:00, two medicines are planned in our scene. One reminder is enough, but it asks two questions: an answer for A, an answer for B.`,
      ] },
      { heading: 'The treatment sheet, empty, to copy', body: [
        `One sheet per medicine. It is filled in with the prescription and the box in front of you, and a second person checks it.`,
      ], list: [
        `**Medicine:** [the name, written as on the box]`,
        `**Photo of the box:** [front, and code]`,
        `**Sentence of the prescription:** [word for word, in quotation marks]`,
        `**Times chosen:** [with the patient, on the day the sheet is made]`,
        `**Start:** [date]`,
        `**End:** [date, or “to be asked”]`,
        `**If a dose is missed:** [what the doctor or the pharmacist wrote, word for word, or “nothing is written”]`,
        `**Who to call:** [name, number]`,
        `**Relative told:** [no, or who, and after how long]`,
        `**Checked by:** [name, date]`,
      ], after: [
        `The line “if a dose is missed” is the one that is absent on the day it is needed. Ask the doctor or the pharmacist when you fill in the sheet. **The app has no answer to suggest for this line, and it must not invent one.**`,
      ] },
      { heading: 'The doctor’s sentence first, the times afterwards', body: [
        `“Three times a day” and “every 8 hours” do not say the same thing. Only the person who prescribed knows what was meant. An app that turns one into the other has made a medical decision without knowing it.`,
      ], preOrdered: [
        `**Copy the sentence.** Exactly as written, abbreviations included.`,
        `**Ask if it is ambiguous.** The app spots a few words, “a day”, “every”, “before”, “after”, and shows a question to ask. It does not choose.`,
        `**Choose the times with the patient.** “In the morning” means 6:00 for one person and 9:00 for another. Start from the day as it is lived: getting up, meals, bedtime.`,
        `**Have it checked.** A second person, a pharmacist, a nurse or a relative, compares the sheet, the sentence and the box.`,
      ], after: [
        `The original sentence stays visible beside the times, on every screen. If the prescription changes, the old sheet is closed with its date and a new one begins. A sheet is never overwritten: the doctor must be able to read what was planned last month.`,
      ] },
      { heading: 'Every other day, one week in two, “if needed”', body: [
        `Not every treatment is daily. Ask to see these four cases before you accept a settings screen.`,
      ], list: [
        `**Every other day.** The calendar starts from a date, and each day carries “yes” or “no”. The days of the week change from one week to the next: a “Monday, Wednesday, Friday” setting is not the same thing.`,
        `**One week in two, or a cycle.** The screen shows the whole month, so that the person can check it at a glance.`,
        `**A treatment that ends.** The last day is shown in advance, then the reminders stop. The app says “end planned by the prescription”, never “you are cured”.`,
        `**“If needed”.** No reminder. A button records each dose with its time, and the screen shows the times already recorded today. If the prescription gives a limit, it is shown word for word.`,
      ] },
      { heading: 'Ramadan, travel: the app moves no time on its own', body: [
        `Two moments upset the times. In both cases, the right answer belongs to the doctor or the pharmacist, and the app can help to ask for it early enough.`,
      ], list: [
        `**Before Ramadan.** Two weeks ahead, it shows: “Your times are 8:00, 13:00 and 20:00. Ask your doctor or your pharmacist what is planned for you.” It prepares the list of times, to be shown to them. It suggests no new schedule.`,
        `**When travelling.** The phone changes time zone. The app keeps both times on the screen, “13:00 at home, 14:00 here”, and asks which one to follow, with the question to put to the pharmacist if the sheet says nothing.`,
        `**When the answer comes,** a person enters it in the sheet, with the name of whoever gave it and the date.`,
      ], after: [
        `An app that silently shifts everything by an hour because the phone has changed country has made a decision in someone’s place.`,
      ] },
      { heading: 'A parent in Sétif, a daughter in Lyon: which time counts?', body: [
        `The parent’s. In summer, Lyon is one hour ahead of Sétif; in winter, both cities have the same time. An app built on the daughter’s time would therefore go wrong each time the clocks change in France.`,
      ], list: [
        `**Each sheet carries a place,** “Sétif time”, and not a bare “8:00”.`,
        `**The daughter’s screen shows both:** “8:00 in Sétif, 9:00 in Lyon”.`,
        `**A message to the relative respects the local time too.** If it falls in the middle of the night in Lyon, it goes to another person, if the patient has chosen one.`,
        `**The parent’s phone is the source.** The daughter’s phone shows a copy, with the time it was last received: “received at 8:12”.`,
      ], after: [
        `With no network in Sétif, the reminder still rings, and the daughter reads “no news since 13:00”. That is a sentence about the network, not about the parent. For the copy between two phones, see [the offline app](${L.horsligne}).`,
      ] },
      { heading: 'Will it ring tonight?', body: [
        `This is the least visible question and the most important one. Here are eight nights constructed for the example, based on what the Android documentation describes. Choose a way to build the reminder. The three alarms set in the phone are exact alarms here: without their permission, they do not ring.`,
      ], visual: 'nuits', after: [
        `**A message sent by a server at the hour:** 2 nights on time, 2 late, 4 with no ring. It depends on the network. **An ordinary alarm in the phone:** 1 on time, 1 late, 6 with no ring. **An alarm planned for sleep mode:** 2 on time, 6 with no ring. **The same, checked at each opening and put back after a restart:** 3 on time, 1 with no ring, and 4 with no ring but a warning on the screen.`,
        `The last one rings on only one more night. **What changes is that four silences have become visible.** The empty battery stays “never” in all four cases: no code can change that, a charger on the bedside table can.`,
        `What [the Android page on Doze](${L.doze}) says: when the phone is left unused for a long time, ordinary alarms wait for the next maintenance window. Special methods can ring in spite of sleep mode, but not more than once every nine minutes per app. Alarms set the way an alarm clock sets them continue to ring normally.`,
        `What [the page on alarms](${L.alarmes}) says: by default, all alarms are cancelled when the device shuts down. The app can set them again after the restart, if the person has already opened it at least once. **Also try without unlocking the phone after the restart:** at 3 in the morning, nobody will unlock it.`,
      ] },
      { heading: 'The permissions, one sentence before each', body: [
        `The phone asks for the person’s agreement. If the person refuses without understanding, the reminder will not ring. So explain before the system asks its question.`,
      ], list: [
        `**Notifications.** “Without this permission, you will see no reminder.” On [Android 13 and higher](${L.permission}), the notifications of a newly installed app are off until the person has agreed.`,
        `**The exact alarm.** “Without this permission, the reminder cannot ring on time.” Android reserves exact alarms for functions the user sees that need a precise time. The person can withdraw this permission, and so can the system.`,
        `**The new phone.** When the data moves to a device running Android 14 through a backup, the permission for exact alarms is denied there. It has to be requested again.`,
        `**The iPhone.** Apple offers [AlarmKit](${L.alarmkit}), a framework for one-time or repeating alarms, with snooze, which handles the person’s authorisation.`,
        `**The camera.** “To read the code on the box.” It is requested only on the day it is used.`,
      ], after: [
        `At each opening, the app checks these permissions. If one is missing, a band fills the top of the screen: “The reminders will not ring. Tap here.” And if the patient has agreed to it, the relative reads the same sentence. This warning has a limit: someone has to open the app to read it.`,
      ] },
      { heading: 'The 64 places of an iPhone', body: [
        `An app can program reminders in advance in the iPhone, which will ring them even offline. But their number is limited. In the documentation of an old class, [UILocalNotification](${L.places64}), Apple writes that the system keeps the 64 soonest notifications and discards the rest.`,
        `The division is real arithmetic. Two medicines grouped at the same hour are a constructed example. Move the slider.`,
      ], visual: 'places', after: [
        `With 4 reminders a day, 64 places make 16 days. With 8, they make 8. With 16, they make 4. **If nobody opens the app during that time, the reminders stop without a word.** By grouping two medicines of the same hour in one reminder, you get 32, 16 and 8 days.`,
        `In our scene, four medicines fall at three different times. One reminder per dose gives 16 days; with A and B grouped, there are three reminders a day, so 21 days.`,
        `**Two cautions about this number.** The page describes a class that Apple has replaced: have the limit tested on the iOS version of the day. And it specifies that an automatically repeated reminder counts as a single one. A treatment that is identical every day can therefore use fewer places. We count dated reminders, one per dose, because it must be possible to mark, move or cancel a single dose without touching the other days.`,
      ] },
      { heading: 'Refill before the tank is empty', body: [
        `A careful app treats these places as a supply of water.`,
      ], list: [
        `**It tops them up at each opening,** and at each answer given on a reminder.`,
        `**It keeps the last place** for a message dated on the last day: “Open the app, the reminders stop tomorrow.” That leaves 63 places: with 4 reminders a day, 15 whole days instead of 16.`,
        `**It shows the date:** “Reminders programmed until 14 January.” A date can be checked at a glance.`,
        `**It groups the medicines of the same hour,** while keeping one answer for each.`,
      ], after: [
        `Ask any company that shows you a demo for this date: “until what day will my phone ring if I never open anything again?”`,
      ] },
      { heading: 'What a tired person can do', body: [
        `The screen will be read without glasses, in the morning, with one hand.`,
      ], list: [
        `**Three buttons,** wide, far apart, always in the same place.`,
        `**The name in large letters, and a photo of the box.** The photo is recognised faster than a long name.`,
        `**A voice that reads:** “It is eight o’clock. Medicine A. Have you taken it?” In Darija, Arabic, French, or Tamazight if your patients ask for it.`,
        `**Sound and vibration together,** and a ringtone chosen by the person, different from the one for calls.`,
        `**No password to answer.** The code protects the history, not the “Taken” button.`,
        `**No menu on the screen at the hour.** The settings are elsewhere, for the person who helps.`,
      ], after: [
        `Test it with three people of your patients’ age, on their own phones, without explaining anything. The tests to run are in [our page on accessibility](${L.acces}), and the traps of Arabic and French in [the app in two languages](${L.langues}).`,
      ] },
      { heading: 'An app that rings too much ends up switched off', body: [
        `Every ring asks something of the person. Count the rings before you add one.`,
      ], list: [
        `**One reminder, then a single second reminder,** after a delay noted in the sheet. Not every five minutes.`,
        `**A single reminder per hour,** even for three medicines.`,
        `**No ringing for anything else:** no news, no tips, no “we miss you”.`,
        `**A chosen silence is respected.** “No sound during my nap” is a setting, with an end time.`,
        `**A reminder that is switched off is visible.** If the person turns off medicine C, the home screen says so.`,
      ], after: [
        `The choice between ringing, SMS and message is covered in [our page on notifications](${L.notif}). Here, one rule is enough: **what must ring on time is in the phone; what goes through a server is an extra.**`,
      ] },
      { heading: 'After how many minutes should a relative be told?', body: [
        `Here are 24 late answers over a month, constructed for the example. In twenty cases, the patient answered in the end without help, between 5 and 170 minutes after the reminder. The other four are doses that were really forgotten, which someone would have noticed later without the app. Move the delay.`,
      ], visual: 'famille', after: [
        `After 15 minutes, all 4 forgotten doses are signalled, with 15 messages for nothing. After 60 minutes: 4 forgotten doses and 5 messages for nothing. After 120 minutes: 2 forgotten doses, 2 messages for nothing, and 105 minutes lost on average before someone knows. After 180 minutes, no message for nothing, but only one forgotten dose signalled.`,
        `Fifteen messages for nothing in a month: the daughter may well stop reading at the sixteenth.`,
      ] },
      { heading: 'One delay per medicine, and the patient first', body: [
        `Look at the tanks: for A, the answers come within minutes; for D, in the evening, they take their time. A single delay cannot suit both. On the same 24 answers, let us take 30 minutes for A, 45 for B, 75 for C and 150 for D.`,
      ], list: [
        `**Result:** all 4 forgotten doses are signalled, 1 message goes out for nothing, 75 minutes lost on average.`,
        `**With a second ring for the patient, before anyone is told:** in the example, the patient answers in 3 cases out of 5. Only 2 messages still go to the daughter, both useful.`,
      ], after: [
        `**Let us be honest about this comparison.** A single delay of 60 minutes also finds all 4 forgotten doses, and sooner: 60 minutes lost instead of 75. It costs 5 messages for nothing instead of one. And we chose the four delays already knowing the 24 answers.`,
        `**How long a medicine can wait is a medical question.** The delay is decided with the doctor or the pharmacist, and the app keeps the name of whoever gave it. It offers no default value presented as safe.`,
      ] },
      { heading: 'The patient chooses', body: [
        `A reminder app can become a surveillance tool without anyone wanting it. Four rules prevent that.`,
      ], list: [
        `**The patient names the relative,** on the patient’s own phone, and may name nobody.`,
        `**The patient sees exactly what the relative receives,** with the full sentence: “No answer for the 20:00 dose.”`,
        `**The patient stops it at any time,** with one button, without having to explain. The relative then reads “sharing has been stopped”, and nothing more.`,
        `**The patient is warned before it is sent:** “Your daughter will be told in 10 minutes. Answer now?”`,
      ], after: [
        `The message never says “forgotten”. It says “no answer”, because that is all the app knows. And it suggests one thing to do: call. **The best ending for this message is a conversation, not one more alert.**`,
      ] },
      { heading: 'The box in the hand', body: [
        `Choosing a name in a list means reading and comparing. Showing the box to the camera takes one movement. Here are five boxes constructed for the example, with invented codes.`,
      ], visual: 'boite', after: [
        `**The code names the box; it decides nothing.** It can give a product, a batch and a date. When the name is the same but the strength is different, the app records nothing and refers to the pharmacist. When the brand is different, it does not say “it is the same thing”: it has no idea.`,
        `[Google’s ML Kit](${L.mlkit}) library reads codes on the device, without a network connection, including the Data Matrix format. You still need to know which product the code stands for: this link is made once with a pharmacist, when the sheet is created.`,
        `**And with a pill box?** Once the tablets are in the compartments, there is no box left to read. So the app reads the boxes on the day the pill box is filled, one by one. After that, it asks for the box only for a medicine taken straight out of it. A pill box app that forgets this would ask every morning for a photo that cannot be taken.`,
      ] },
      { heading: 'What the national list gives, and does not give', body: [
        `Our page on the [national list of medicines](${L.liste}) presents 5,397 registered rows, with the brand, the INN, the form, the strength and the laboratory. It is a good starting point for suggesting a name while someone types.`,
      ], list: [
        `**It contains no barcode.** Scanning a box and finding its row is therefore not possible with this file alone.`,
        `**For imported medicines,** an order of 12 October 2025 requires a Data Matrix code on the box. It covers reimbursable medicines and those that need a prescription, two years after the order was published. For local manufacture, we found no equivalent rule in the ministry’s compendium. The references are on our page.`,
        `**It contains no leaflet.** So the app cannot draw advice from it.`,
        `**It changes.** Keep the date of the version you used, and do not delete a sheet because a name has disappeared from the list.`,
      ], after: [
        `Consequence for your project: plan for boxes without a code from the first day.`,
      ] },
      { heading: 'A box without a code', body: [
        `The app says that it can read nothing, then offers three steps.`,
      ], preOrdered: [
        `**Type the name,** exactly as written. The list suggests close rows, with the form and the strength in full.`,
        `**Choose the row,** then compare it with the box: same name, same strength, same form. Three boxes to tick, one by one.`,
        `**Photograph the box.** The photo becomes the picture shown when the reminder rings.`,
      ], after: [
        `Then a second person checks: the pharmacist, or the chosen relative, remotely, with the photo. Until that is done, the sheet is marked “not checked”. The reminders ring all the same: the mark informs, it does not block.`,
      ] },
      { heading: 'How many days are left? Between six and nine', body: [
        `The app can warn before the box is empty. The calculation is short, provided it does not hide what is unknown. A constructed example, for medicine C, one dose a day.`,
      ], list: [
        `**At the start:** 30 tablets, counted by a person.`,
        `**After 24 days:** 21 doses confirmed, 3 “we do not know”.`,
        `**If all 3 were taken:** 30 − 24 = 6 tablets.`,
        `**If none was taken:** 30 − 21 = 9 tablets.`,
      ], after: [
        `The screen shows “between 6 and 9 days”, not “7”. The alert is based on the lower number. And a button allows a new count: the person enters the number of tablets in sight, and the range closes up.`,
        `Warn early enough to get a prescription, not only to go to the pharmacy. The number of days is set in the sheet.`,
      ] },
      { heading: 'One page for the doctor, with no score', body: [
        `Before the appointment, the app prepares one page. Here is the one for our constructed week, with the fourth way of confirming.`,
      ], list: [
        `**28 doses planned:** 22 stated as taken, 1 stated as not taken, 5 unknown.`,
        `**The unknown ones, one by one:** the day, the time, the medicine.`,
        `**The changes:** “time of D moved from 21:00 to 20:00, on 3 December”.`,
        `**The person’s notes,** in the person’s own words.`,
        `**The person’s questions,** written during the month.`,
      ], after: [
        `No percentage, no score, no colour. A “79%” would look like a measurement, while 5 lines out of 28 are unknown. The page carries the sentence “answers given by the patient, not verified”.`,
        `Professionals already have a word for this. In the [FHIR](${L.fhir}) exchange format, the record of what a patient states they take accepts “not-taken” and “unknown” among its statuses. A standard also keeps a place for “we do not know”.`,
      ] },
      { heading: 'Who sees what', body: [
        `A person’s list of medicines reveals that person’s health. Treat it as the most private thing they have.`,
      ], list: [
        `**On the locked screen,** “It is time”, without the name of the medicine. The person may choose to display it.`,
        `**In the phone,** the sheets, the answers and the photos. For a single patient, the app works without an account.`,
        `**At the relative’s end,** only what the patient chose: for example “no answer at 20:00”, without the name.`,
        `**At your end,** clinic or pharmacy, only what is strictly necessary, with a log of who opened which sheet.`,
        `**With nobody else.** No advertising, no sale, no analytics tool that carries away the name of a medicine.`,
        `**On deletion,** everything goes, including the relative’s copy. A readable file can be taken away first.`,
      ], after: [
        `For the rules that apply to your organisation, ask a lawyer before you store anything.`,
      ] },
      { heading: 'Several patients, a single phone', body: [
        `A couple shares a phone. A nurse looks after twelve patients. The risk is the same: answering for the wrong person.`,
      ], list: [
        `**The person’s name at the top, larger than the name of the medicine.**`,
        `**A colour and a shape for each person:** a blue circle, an ochre square. Colour is not enough by itself.`,
        `**A photo,** if the person agrees.`,
        `**One patient on the screen at a time.** Moving to the next one takes a tap, then reading the name.`,
        `**For the nurse, a round:** the patients in the order of the visits, not a mixed list of 48 medicines.`,
        `**Each answer carries the name of whoever gave it:** “answered by the nurse, 8:20”.`,
      ] },
      { heading: 'Where AI helps, and where it does not decide', body: [
        `It reads and it sorts. It does not prescribe.`,
      ], list: [
        `**Reading a printed prescription and suggesting lines.** A person accepts them one by one, with the prescription in view. A line that is not approved creates no reminder.`,
        `**Reading the name and the date on a box without a code.** Same rule: a suggestion, then a check.`,
        `**Understanding a spoken answer,** “chrebtou”, “not yet”, “I forgot”. Measure it with your own patients’ sentences. When in doubt, it records “we do not know”.`,
        `**Grouping the month’s notes** for the doctor, with the original sentences beside them.`,
      ], after: [
        `**Four things it must not do.** Give a dose. State that two products are equivalent. Give an opinion on two medicines taken together. Give advice after a missed dose. To these questions, it answers: “I cannot answer you. Here is the number of your pharmacy.”`,
        `A [private AI](${L.ai}) can run on your servers, so that your patients’ prescriptions do not go elsewhere.`,
      ] },
      { heading: 'What Apple and Google ask for', body: [
        `Both stores look at health apps more closely. Read their pages before you draw the screens.`,
      ], list: [
        `**Apple** states in its [review guidelines](${L.apple}) that medical apps that could provide inaccurate information may be reviewed with greater scrutiny, and that apps should remind users to check with a doctor.`,
        `**Dose calculators,** again according to Apple, must come from a manufacturer, a hospital, a university, an insurer, a pharmacy or another approved entity. One more reason to include none.`,
        `**Health data,** on the same page, may not be used for advertising.`,
        `**Google** asks, in its [page on health content](${L.google}), for a declaration for health apps and a privacy policy. If the app is not a medical device, its description must say so clearly, and the app must remind users to consult a healthcare professional.`,
      ], after: [
        `These rules change, and a store can refuse an app. Allow time to answer its questions, and do not promise your patients a release date.`,
      ] },
      { heading: 'The first version: one patient, one relative, three answers', body: [
        `Start with what rings and what tells the truth.`,
      ], preOrdered: [
        `**One patient per phone.**`,
        `**The sheet,** with the doctor’s sentence word for word and a second check.`,
        `**Reminders in the phone,** put back after a restart, with the warning band.`,
        `**Three answers and three statuses.**`,
        `**One relative at most,** chosen by the patient, with a delay for each medicine.`,
        `**The page for the doctor,** to be shown on the screen.`,
        `**Two languages,** Arabic and French, and a voice.`,
      ], after: [
        `These can wait: the camera, AI, the nurse’s round, the connection with the clinic’s software. A trial with ten volunteer patients will teach you more than ten features.`,
      ] },
      { heading: 'Nine mistakes to spot in a demo', body: [
        `Ask to see each of these cases on the screen.`,
      ], list: [
        `**“100%”,** without saying of what.`,
        `**A health score,** a run of perfect days, a trophy. A difficult day becomes a failure.`,
        `**A red screen** for a dose without an answer.`,
        `**A reminder every five minutes** until there is an answer.`,
        `**“Taken” by default** after an hour of silence.`,
        `**Times worked out** from “three times a day”, without a question.`,
        `**“Equivalent product”** shown after a box has been read.`,
        `**The name of the medicine** on the locked screen, without asking.`,
        `**A relative added** without the patient’s agreement.`,
      ] },
      { heading: 'The first month: four things to count', body: [
        `We announce no result, and above all no effect on health. Count what the tool does.`,
      ], list: [
        `**The “we do not know” doses,** by time of day. If they gather at 13:00, the time may be badly chosen.`,
        `**The reminders switched off,** and the reason given.`,
        `**The messages to the relative for nothing.** If they outnumber the useful ones, the delay is too short.`,
        `**The people who still answer in week four,** out of the number at the start.`,
      ], after: [
        `Also ask three patients what annoys them. It is the most useful question of the month.`,
      ] },
      { heading: 'Twelve sentences for your specification', body: [
        `Each one can be checked with a phone in hand. For the structure of the document, see [the specification](${L.cahier}).`,
      ], preOrdered: [
        `A dose without an answer is shown as “we do not know”, never as “taken”.`,
        `Closing a reminder records no answer.`,
        `The reminder rings offline and after a full night in sleep mode, on the phone models listed in the annex.`,
        `After a restart, the reminders are put back without opening the app.`,
        `If a permission is missing, the home screen says so at the top, with a button to fix it.`,
        `The home screen shows the date of the last programmed reminder.`,
        `The sentence of the prescription is recorded word for word and visible beside the chosen times.`,
        `No screen works out a dose, suggests a replacement product, or says what to do after a missed dose.`,
        `A second confirmation of the same dose triggers a question before it is recorded.`,
        `The patient chooses the relative, sees what the relative receives, and stops the sharing with one button.`,
        `The locked screen does not show the name of a medicine, unless the patient has asked for it.`,
        `A change of time zone moves no time without an answer from the person.`,
      ] },
      { heading: 'Accept it after a real week, on your oldest phone', body: [
        `Do not accept a reminder app on the strength of a twenty-minute demo. Use sweets or buttons instead of tablets, and live with it for seven days.`,
      ], list: [
        `**Monday:** set four imaginary medicines at three times. Note on paper what you really do.`,
        `**Tuesday evening:** restart the phone, do not unlock it, wait for 8:00.`,
        `**Wednesday:** airplane mode all day.`,
        `**Thursday:** leave one dose without an answer, close one with a tap, confirm one twice.`,
        `**Friday:** withdraw the permission for notifications, then look at the home screen.`,
        `**Saturday:** change the phone’s time zone.`,
        `**Sunday evening:** compare your paper with the screen, dose by dose.`,
      ], after: [
        `The result fits in one sentence: how many “taken” lines are wrong? To organise the trial and write down the issues, see [the acceptance test document](${L.recette}).`,
      ] },
      { heading: 'Twelve situations, and what the patient reads', body: [
        `For each case: what the app does, then the sentence shown.`,
      ], list: [
        `**Phone restarted.** It puts the reminders back. “Reminders are back in place. Next one: 8:00.”`,
        `**Phone in sleep mode.** It has set an alarm planned for this case. “It is 8:00. Medicine A.”`,
        `**No network.** It rings, keeps the answer and sends it later. “Answer recorded. Your daughter will see it when the network is back.”`,
        `**Permission refused.** It detects this when opened. “The reminders will not ring. Tap here to allow them.”`,
        `**Phone time changed.** It keeps both times and asks. “13:00 in Sétif, 14:00 here. Which time should be followed? If you do not know, ask your pharmacist.”`,
        `**New phone.** It takes over the sheets and requests the permissions again. “Your sheets are here. The reminders are waiting for your permission.”`,
        `**Dose confirmed twice.** It stops. “You already answered ‘taken’ at 8:10. Is this a correction? If you took a second dose, call your pharmacy: here is the number.”`,
        `**No answer.** It reminds once more, then records the unknown. “No answer for 13:00. You can complete it.”`,
        `**Box not recognised.** It records nothing. “I do not recognise this box. Show it to your pharmacist.”`,
        `**Treatment finished.** It stops the reminders on the date written. “End planned today by the prescription. A question? Your doctor.”`,
        `**Doctor’s sentence changed.** It closes the old sheet and has the new one checked. “New sheet from tomorrow. Checked by your pharmacist.”`,
        `**Relative removed.** It stops sending and deletes the copy. “Sharing stopped. Nobody receives your answers any more.”`,
      ], after: [
        `If someone feels unwell, the app is not the right place to turn. The home screen must carry, always visible, the emergency number chosen with the patient.`,
      ] },
      { heading: 'Twelve words for talking with the technical team', body: [
        `One sentence each.`,
      ], list: [
        `**Local notification:** a reminder programmed in the phone, which needs no network.`,
        `**Exact alarm:** an alarm requested at a precise time, subject to a permission on Android.`,
        `**Sleep mode (Doze):** the mode an unused Android phone enters, in which ordinary alarms are delayed.`,
        `**Push:** a message sent by a server, which needs the network.`,
        `**Interruption level:** the importance given to a notification on iPhone.`,
        `**Time zone:** the place that gives “8:00” its meaning; store “Algiers”, not an offset.`,
        `**Data Matrix:** a square code printed on a box, which can hold a product, a batch and a date.`,
        `**INN (DCI in French):** the international common name of a substance, distinct from the brand.`,
        `**Strength as text:** the strength copied as it is, never turned into a number for a calculation.`,
        `**FHIR MedicationStatement:** an exchange format for what a patient states they take.`,
        `**Audit log:** the list of who read or changed what, and when.`,
        `**Encryption:** the data cannot be read without the key, in the phone and while it is being sent.`,
      ] },
      { heading: 'The best companies to create a medication app in Algeria', body: [
        `This page ranks nobody. Start from lists that give their sources, keep three names, and ask each of them the same questions.`,
      ], list: [
        `[App development companies in Algeria](${L.topapp})`,
        `[Custom software companies in Algeria](${L.sm})`,
        `[Medical apps in Algeria](${L.medicales})`,
        `[Pharmacy software in Algeria](${L.pharmacies})`,
      ], after: [
        `These lists did not check the experience of these companies with health apps. Here are six questions to ask all of them, ours included. **Ask for a screen, not an answer.**`,
      ], ordered: [
        `**“What happens if the phone restarts at 3 in the morning?”**`,
        `**“What do you show when nobody answers?”**`,
        `**“Until what date will my iPhone ring if I never open the app again?”**`,
        `**“Show me where the doctor’s sentence is kept word for word.”**`,
        `**“What does the app say about a box of another brand?”**`,
        `**“How does the patient stop sharing with the family?”**`,
      ] },
      { heading: 'Symloop, and your treatment sheet', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Ask to follow it on your own phone, restarted the night before.`,
        `**The code and the accounts in the client’s name.** If you want another rule, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `The medical content stays in the hands of your doctors and pharmacists: they write the sentences, the software keeps them. Come with a sheet filled in by hand and the languages of your patients. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about the medication reminder app', faq: [
        { q: 'Is there an app for medicines in Algeria?', a: `Medical apps exist, and we keep a sourced list of them. We have not tested their reminders. Try the one you choose for a week, with a restart, a night in sleep mode and a dose left without an answer.` },
        { q: 'Does a medicine reminder app work without internet?', a: `Yes, if the reminders are programmed in the phone. Only the copy for a relative and the backup wait for the network. Check it with a day in airplane mode.` },
        { q: 'Will the pill reminder ring if the phone is in sleep mode?', a: `That depends on how the alarm is set. Android delays ordinary alarms during deep sleep mode, and provides other methods to ring on time. Ask to see the test of a whole night.` },
        { q: 'Can it tell my daughter or my son?', a: `Yes, if you choose so. A delay is set for each medicine, and you are reminded before anything is sent. The message says “no answer”, not “forgotten”. You can stop it at any time.` },
        { q: 'Can it read the box with the camera?', a: `It can read a printed code, if there is one, and compare it with the box noted in the sheet. Without a code, the name is typed and a person checks it. It does not decide that one product replaces another.` },
        { q: 'Does it replace the pill box?', a: `No. The pill box shows what is left, the app reminds you of the time and keeps the answers. Together, they let you see a gap on Sunday evening.` },
        { q: 'Can it say if two medicines go together?', a: `No. That is a question for your pharmacist or your doctor. The app can prepare the list of your medicines to show them.` },
        { q: 'Can it read a prescription?', a: `It can suggest lines from a printed prescription. A person checks them one by one before a reminder is created. Handwriting calls for even more caution.` },
        { q: 'Can it speak Arabic or Darija?', a: `Yes: texts, voice and ringtones can exist in Arabic, Darija and French. Have the sentences recorded or checked by people of your patients’ age.` },
        { q: 'Will other people see my data?', a: `They should see only what you have chosen. Ask where the data is, who can open it, what appears on the locked screen and how to delete everything.` },
        { q: 'Android or iPhone?', a: `Look at your patients’ phones before choosing. The rules for alarms and permissions are different, so each system needs its own tests, even if part of the code is shared.` },
        { q: 'Where should we begin?', a: `Fill in a sheet by hand with a pharmacist and a volunteer patient. Follow it for a week on paper, with three statuses. What the paper cannot express is the list of what the app must do.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'It counted the reminders, not the tablets.' },
      { after: 11, text: 'What changes is that four silences have become visible.' },
      { after: 19, text: 'The best ending for this message is a conversation, not one more alert.' },
    ],
    cta: { eyebrow: 'Your patients, your languages', title: 'What should the screen say when nobody answers?', body: 'Send us an empty treatment sheet as you fill it in today, and the languages of your patients. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.liste, kind: 'Sourced list', name: 'National list of medicines: search and files' },
      { href: L.cabinet, kind: 'Doctor', name: 'Medical practice: diary, record, prescription' },
      { href: L.notif, kind: 'Messages', name: 'Notifications: which channel for which message' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app: keep, then send' },
      { href: L.acces, kind: 'Readable by all', name: 'Accessibility: the tests to run' },
      { href: L.medicales, kind: 'Sourced list', name: 'Medical apps in Algeria' },
    ] },
  },
  ar: {
    kind: 'عيادات، صيدليات، مخابر، جمعيات، مؤسسو مشاريع، عائلات · الجزائر · 2027',
    title: 'تطبيق الأدوية في الجزائر (2027): رنّ التذكير، فهل أُخذ القرص؟',
    dek: 'التذكير المُرسل ليس جرعة مأخوذة. كيف تبني تطبيقاً يرنّ بعد ليلة في وضع السكون أو بعد إعادة التشغيل، ويتعرّف على العلبة، ويُخبر قريباً يختاره المريض، ويعرف كيف يقول «لا نعرف».',
    publishedAt: 'ديسمبر 2026', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['تطبيق الأدوية', 'تطبيق الأدوية في الجزائر', 'تطبيق التذكير بالدواء', 'منبه الدواء', 'منظّم الأدوية', 'إخبار العائلة بجرعة منسية', 'مسح علبة الدواء بالكاميرا', 'تذكير يرنّ في وضع السكون'],
    intro: [
      `**تطبيق الأدوية مفيد حين يميّز بين «رنّ التذكير» و«أجاب المريض» و«لا نعرف»، وحين يبقى يرنّ بعد ليلة في وضع السكون أو بعد إعادة تشغيل الهاتف.** ابنِ تطبيقك إذا كان عليه أن يناسب مرضاك أو صيدلياتك أو لغاتك، وإلا فيكفي منبّه الهاتف أو تطبيق جاهز.`,
      `هذه الصفحة لعيادة أو مجموعة صيدليات أو مخبر أو شركة تأمين أو جمعية تريد أن تقدّم لمرضاها تطبيق التذكير بالدواء. وهي أيضاً لمن يريد إنشاء تطبيق كهذا، مثلاً لأن أحد والديه يعيش وحده في الجزائر وأبناؤه بعيدون. ولا تحتاج إلى أي معرفة بالبرمجة.`,
      `**هل تبحث فقط عن دواء باسمه؟ لن تجده في هذه الصفحة.** تتيح لك [القائمة الوطنية القابلة للبحث](${L.liste}) البحث بالعلامة أو بالتسمية الدولية المشتركة أو بالمخبر أو برقم التسجيل.`,
      `**هذه الصفحة تتحدث عن البرمجيات، ولا تقدّم أي نصيحة طبية.** إذا كان لديك سؤال عن علاجك، فاسأل طبيبك أو الصيدلي.`,
      `**الأمثلة مركّبة:** العائلة، وأسبوع من 28 جرعة، والليالي الثماني، والأجوبة المتأخرة وعددها 24، والعلب الخمس. إنها تبيّن آلية ولا تقيس أي مريض. وحدها قسمة الأماكن الأربعة والستين في iPhone حساب حقيقي. وقد قُرئت الصفحات الرسمية المذكورة في 30 ديسمبر 2026، وقد تتغير.`,
    ],
    sections: [
      { heading: 'مساء الأحد: كل التذكيرات أُرسلت، وبقيت أربعة أقراص', body: [
        `هذا المشهد مركّب لأجل المثال. مريض عمره 74 سنة يعيش في سطيف، وابنته تعيش في ليون. أربعة أدوية نسمّيها أ وب وج ود، ولكل منها جرعة واحدة في اليوم.`,
      ], preOrdered: [
        `**صباح الاثنين.** مُلئ منظّم الأدوية للأسبوع: 28 قرصاً. ثُبّت التطبيق وضُبطت الساعات.`,
        `**طوال الأسبوع.** يرنّ الهاتف في الثامنة صباحاً للدواءين أ وب، وفي الواحدة بعد الظهر للدواء ج، وفي الثامنة مساءً للدواء د.`,
        `**الأحد، التاسعة مساءً.** تفتح الابنة التطبيق في ليون وتقرأ: «أُرسلت كل التذكيرات: 28 من 28».`,
        `**بعد خمس دقائق.** أثناء مكالمة الفيديو يظهر منظّم الأدوية على الطاولة، وما زالت فيه أربعة أقراص.`,
      ], after: [
        `كان العدد صحيحاً. **كان يعدّ التذكيرات، لا الأقراص.** يوم الأربعاء أُغلق تذكير بحركة تلقائية. ويوم الجمعة فُتحت علبة أخرى بدل المطلوبة. ومساء السبت لم تؤخذ الجرعة، ولم يكن هناك زر يسمح بقول ذلك. ويوم الأحد أُعطي الجواب «أخذته» قبل أن يدقّ شخص الباب بلحظة.`,
        `لم يخطئ أحد. المريض في سطيف راشد، وهو صاحب القرار. الأداة هي التي أجابت عن سؤال لم يطرحه أحد.`,
        `ماذا نفعل بهذه الأقراص الأربعة؟ لا تجيب هذه الصفحة، ويجب ألا يجيب التطبيق أيضاً: إنه سؤال للطبيب أو للصيدلي.`,
      ] },
      { heading: 'الجواب القصير في ثمانية قرارات', body: [
        `كل قرار مشروح في ما يلي.`,
      ], list: [
        `**ثلاث حالات بدل اثنتين:** أُخذت، لم تؤخذ، لا نعرف. والصمت لا يعني أبداً «أُخذت».`,
        `**التذكير يعيش في الهاتف،** لا على خادم. ويُعاد وضعه بعد إعادة التشغيل.`,
        `**تُحفظ جملة الطبيب كلمة بكلمة.** ثم تُختار الساعات مع المريض.`,
        `**العلبة في اليد قبل اسم يُختار من قائمة.**`,
        `**التذكير الذي لا يستطيع أن يرنّ يظهر.** تقول الشاشة ذلك وتقول كيف يُصلح.`,
        `**إخبار القريب اختيار المريض،** مع مهلة لكل دواء.`,
        `**لا يحسب التطبيق أي جرعة،** ولا يستبدل أي دواء، ولا يؤخّر أي دواء من تلقاء نفسه.`,
        `**ما لا نعرفه يبقى مكتوباً «لا نعرف»،** حتى في الصفحة التي يراها الطبيب.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** برنامج الطبيب والوصفة المطبوعة: [تسيير العيادة الطبية](${L.cabinet}). نقطة البيع والمخزون: [ثلاث صيدليات ومخزون واحد](${L.officines}) و[قائمة برامج الصيدليات](${L.pharmacies}). الإقامة في المستشفى: [برنامج المستشفى والعيادة](${L.clinique}). التمارين في البيت: [برنامج العلاج الطبيعي](${L.kine}).`,
      ] },
      { heading: 'هل تحتاج إلى بناء تطبيقك؟', body: [
        `ثلاث حالات، وواحدة فقط تتطلب تطبيقاً خاصاً بك.`,
      ], preOrdered: [
        `**شخص واحد، ودواء واحد، وساعة ثابتة.** يكفي منبّه الهاتف باسم واضح. لا تبنِ شيئاً ولا تثبّت شيئاً.`,
        `**شخص واحد وعدة أدوية.** جرّب تطبيقاً جاهزاً مدة أسبوع بثلاثة اختبارات: إعادة تشغيل في المساء، وليلة كاملة في وضع السكون، وجرعة تتركها عمداً بلا جواب. وانظر ماذا يعرض. فإذا كتب «أُخذت» للجرعة التي بقيت بلا جواب، فابحث عن غيره.`,
        `**مرضاك وصيدلياتك ولغاتك.** عيادة تريد أن تأتي البطاقة من فريقها. وصيدليات تريد التحقق من العلبة. وعائلات تريد الدارجة وصورة. هنا يصبح للتطبيق الخاص بك معنى.`,
      ], after: [
        `لترى ما هو موجود، ابدأ من [القائمة الموثقة للتطبيقات الطبية في الجزائر](${L.medicales}). وهي لا تختبر التذكيرات، فأجرِ الاختبارات الثلاثة بنفسك.`,
      ] },
      { heading: 'الرنين والجواب والابتلاع: ثلاثة أشياء مختلفة', body: [
        `يعرف الهاتف أنه رنّ. وقد يعرف أن إصبعاً لمس الشاشة. ولا يعرف ما حدث في المطبخ.`,
        `لنعد إلى أسبوع الجرعات في مثالنا المركّب، وعددها 28. نحن نعرف حقيقة كل جرعة: أُخذت 24، وبقيت أربع. غيّر طريقة التأكيد وانظر ماذا يعرض التطبيق.`,
      ], visual: 'reponse', after: [
        `**عدّ التذكيرات المُرسلة** يُظهر أربع جرعات «أُخذت» خطأً، ولا يعبّر عن أي شك. **وعدّ التذكيرات المُغلقة** يُبقي ثلاثاً، مع أربع جرعات «لا نعرف». **وطلب جواب واضح** يُبقي اثنتين، مع أربع لا نعرفها وجرعة قيل بصدق إنها لم تؤخذ. **وإضافة قراءة العلبة** تُبقي واحدة، مع خمس لا نعرفها، وتوقف تأكيدين ثانيين. (تُقرأ العلبة حين يخرج منها الدواء، أما منظّم الأدوية المملوء مسبقاً فنعود إليه في ما يلي.)`,
        `انظر إلى خانة «لا نعرف»: أفضل طريقة تعرض منها أكثر من غيرها. وهذا ليس عيباً. فما كُتب أننا لا نعرفه يمكن التحقق منه، أما الخطأ المعروض بالأخضر فلن يتحقق منه أحد.`,
        `ويبقى خطأ واحد، هو خطأ يوم الأحد: علبة صحيحة وجواب واضح وقرص بقي على الطاولة. **لا يوجد تطبيق يرى قرصاً يُبتلع.** اكتب ذلك في تطبيقك، في المكان الذي يقرأ فيه القريب النتيجة.`,
      ] },
      { heading: 'ثلاث حالات، وما تتطلبه كل حالة', body: [
        `هذه هي القواعد التي نكتبها لكل حالة.`,
      ], list: [
        `**أُخذت.** أجاب المريض «أخذته». تُسجَّل ساعة الجواب والساعة المقررة أيضاً، فهما معلومتان.`,
        `**لم تؤخذ.** قال المريض ذلك. لا يلحّ التطبيق ولا يوبّخ. يعرض ما كتبه الطبيب أو الصيدلي لهذه الحالة، وبمن يتصل المريض. وإذا لم يُكتب شيء، فإنه يقول ذلك.`,
        `**لا نعرف.** لم يجب أحد، أو أن الجواب لا يطابق العلبة. يبقى السؤال مفتوحاً ويمكن إكماله لاحقاً مع عبارة «أُضيف مساءً».`,
      ], after: [
        `**إغلاق التذكير ليس جواباً.** اللمسة التي تُسكت الرنين تعني «سمعت». لذلك يبقى سؤال «هل أخذت الدواء؟» على الشاشة.`,
        `**التأكيد الثاني يفتح سؤالاً:** «لقد أجبت من قبل بأنك أخذته، في الثامنة وعشر دقائق. هل هذا تصحيح؟» ويسجّل التطبيق الجواب. ولا يقول ماذا تفعل إذا أُخذت جرعتان، بل يعرض فوراً بمن تتصل.`,
      ] },
      { heading: 'شاشة الموعد مملوءة', body: [
        `هذه هي الشاشة التي ينبغي أن يراها المريض في الثامنة صباحاً. والمثال مركّب.`,
      ], list: [
        `**إنها الثامنة صباحاً.**`,
        `**الدواء أ،** بحروف كبيرة، مع صورة علبته.`,
        `**كتب الطبيب:** «مرة في اليوم، صباحاً».`,
        `**ثلاثة أجوبة كبيرة:** «أخذته»، «لاحقاً»، «لم آخذه».`,
        `**رقم هاتف واحد:** الصيدلية المسجّلة في البطاقة.`,
        `**في الأسفل بخط صغير:** «التذكير التالي: الواحدة بعد الظهر.»`,
      ], after: [
        `ولا شيء غير ذلك: لا قائمة، ولا نصيحة اليوم، ولا إعلان. زر «لاحقاً» يسأل متى، مع خيارين، ولا يقترح أبداً ساعة تتجاوز ما تسمح به البطاقة. وإذا لم تقل البطاقة شيئاً، تعرض الشاشة «اسأل الصيدلي إلى أي ساعة».`,
        `في الثامنة صباحاً دواءان في مشهدنا. يكفي تذكير واحد، لكنه يطرح سؤالين: جواب للدواء أ، وجواب للدواء ب.`,
      ] },
      { heading: 'بطاقة العلاج فارغة، للنسخ', body: [
        `بطاقة لكل دواء. تُملأ والوصفة والعلبة أمامك، ويراجعها شخص ثانٍ.`,
      ], list: [
        `**الدواء:** [الاسم كما هو مكتوب على العلبة]`,
        `**صورة العلبة:** [الواجهة والرمز]`,
        `**جملة الوصفة:** [كلمة بكلمة، بين مزدوجتين]`,
        `**الساعات المختارة:** [مع المريض، يوم إعداد البطاقة]`,
        `**البداية:** [التاريخ]`,
        `**النهاية:** [التاريخ، أو «نسأل عنه»]`,
        `**عند نسيان جرعة:** [ما كتبه الطبيب أو الصيدلي كلمة بكلمة، أو «لم يُكتب شيء»]`,
        `**بمن نتصل:** [الاسم والرقم]`,
        `**القريب الذي يُخبَر:** [لا أحد، أو من هو، وبعد كم من الوقت]`,
        `**راجعها:** [الاسم والتاريخ]`,
      ], after: [
        `سطر «عند نسيان جرعة» هو الذي يغيب يوم نحتاج إليه. اطرح السؤال على الطبيب أو الصيدلي حين تملأ البطاقة. **ليس لدى التطبيق جواب يقترحه لهذا السطر، ويجب ألا يخترع واحداً.**`,
      ] },
      { heading: 'جملة الطبيب أولاً، ثم الساعات', body: [
        `«ثلاث مرات في اليوم» و«كل ثماني ساعات» لا تعنيان الشيء نفسه. ولا يعرف المقصود إلا من كتب الوصفة. والتطبيق الذي يحوّل إحداهما إلى الأخرى يكون قد اتخذ قراراً طبياً دون أن يدري.`,
      ], preOrdered: [
        `**انسخ الجملة.** كما كُتبت، مع اختصاراتها.`,
        `**اسأل إذا كانت غامضة.** يلتقط التطبيق بعض الكلمات، مثل «في اليوم» و«كل» و«قبل» و«بعد»، ويعرض سؤالاً لتطرحه. ولا يختار هو.`,
        `**اختر الساعات مع المريض.** «صباحاً» تعني السادسة عند شخص والتاسعة عند آخر. انطلق من يومه: الاستيقاظ والوجبات والنوم.`,
        `**اطلب المراجعة.** يقارن شخص ثانٍ، صيدلي أو ممرض أو قريب، بين البطاقة والجملة والعلبة.`,
      ], after: [
        `تبقى الجملة الأصلية ظاهرة بجانب الساعات في كل شاشة. وإذا تغيرت الوصفة، تُغلق البطاقة القديمة بتاريخها وتبدأ بطاقة جديدة. ولا تُمحى بطاقة أبداً بالكتابة فوقها: فعلى الطبيب أن يستطيع قراءة ما كان مقرراً في الشهر الماضي.`,
      ] },
      { heading: 'يوم من كل يومين، وأسبوع من كل أسبوعين، و«عند الحاجة»', body: [
        `ليس كل علاج يومياً. اطلب رؤية هذه الحالات الأربع قبل أن تقبل شاشة الضبط.`,
      ], list: [
        `**يوم من كل يومين.** يبدأ التقويم من تاريخ، ويحمل كل يوم «نعم» أو «لا». وتتغير أيام الأسبوع من أسبوع إلى آخر، فضبط «الاثنين والأربعاء والجمعة» ليس الشيء نفسه.`,
        `**أسبوع من كل أسبوعين، أو دورة.** تعرض الشاشة الشهر كله ليتحقق المريض بنظرة.`,
        `**علاج ينتهي.** يُعلن اليوم الأخير مسبقاً، ثم تتوقف التذكيرات. يكتب التطبيق «النهاية المقررة في الوصفة»، ولا يكتب أبداً «لقد شُفيت».`,
        `**«عند الحاجة».** بلا تذكير. زر يسجّل كل مرة مع ساعتها، وتعرض الشاشة الساعات المسجّلة اليوم. وإذا ذكرت الوصفة حداً، فإنه يظهر كلمة بكلمة.`,
      ] },
      { heading: 'رمضان والسفر: لا يغيّر التطبيق أي ساعة من تلقاء نفسه', body: [
        `هناك وقتان تختلّ فيهما الساعات. وفي الحالتين الجواب عند الطبيب أو الصيدلي، ويستطيع التطبيق أن يساعد على طرح السؤال في الوقت المناسب.`,
      ], list: [
        `**قبل رمضان.** قبل أسبوعين يعرض: «ساعاتك هي الثامنة صباحاً والواحدة بعد الظهر والثامنة مساءً. اسأل طبيبك أو الصيدلي عما هو مقرر لك.» ويحضّر قائمة الساعات لتُعرض عليهما. ولا يقترح أي توقيت جديد.`,
        `**في السفر.** يغيّر الهاتف منطقته الزمنية. يُبقي التطبيق الساعتين على الشاشة، «الواحدة في بيتك، والثانية هنا»، ويسأل أيهما يتبع، مع السؤال الذي يُطرح على الصيدلي إذا لم تقل البطاقة شيئاً.`,
        `**حين يصل الجواب،** يكتبه شخص في البطاقة مع اسم من أعطاه والتاريخ.`,
      ], after: [
        `التطبيق الذي يحرّك كل شيء بساعة في صمت، لأن الهاتف غيّر البلد، يكون قد اتخذ قراراً مكان شخص آخر.`,
      ] },
      { heading: 'مريض في سطيف وابنة في ليون: أي ساعة نتبع؟', body: [
        `ساعة المريض. في الصيف تسبق ليون سطيف بساعة، وفي الشتاء تكون الساعة نفسها في المدينتين. والتطبيق المبني على ساعة الابنة يخطئ إذن كلما تغيّر التوقيت في فرنسا.`,
      ], list: [
        `**تحمل كل بطاقة مكاناً،** «ساعة سطيف»، لا مجرد «الثامنة».`,
        `**تعرض شاشة الابنة الساعتين:** «الثامنة في سطيف، والتاسعة في ليون».`,
        `**تراعي الرسالة إلى القريب ساعته أيضاً.** فإذا وقعت في منتصف الليل في ليون، ذهبت إلى شخص آخر إن كان المريض قد اختاره.`,
        `**هاتف المريض هو المصدر.** ويعرض هاتف الابنة نسخة مع ساعة آخر استلام: «وصلت في الثامنة و12 دقيقة».`,
      ], after: [
        `إذا انقطعت الشبكة في سطيف، يرنّ التذكير مع ذلك، وتقرأ الابنة «لا خبر منذ الواحدة بعد الظهر». هذه جملة عن الشبكة، لا عن المريض. أما النسخ بين هاتفين، فانظر [التطبيق الذي يعمل بلا شبكة](${L.horsligne}).`,
      ] },
      { heading: 'هل سيرنّ هذه الليلة؟', body: [
        `هذا أقل الأسئلة ظهوراً وأهمها. إليك ثماني ليالٍ مركّبة لأجل المثال، انطلاقاً مما تصفه وثائق Android. اختر طريقة لبناء التذكير. والمنبّهات الثلاثة الموضوعة في الهاتف هي هنا منبّهات دقيقة: فبدون إذنها لا ترنّ.`,
      ], visual: 'nuits', after: [
        `**رسالة يرسلها خادم في الموعد:** ليلتان في الوقت، وليلتان متأخرتان، وأربع ليالٍ بلا رنين. إنها تتوقف على الشبكة. **ومنبّه عادي في الهاتف:** ليلة واحدة في الوقت، وواحدة متأخرة، وست بلا رنين. **ومنبّه معدّ لوضع السكون:** ليلتان في الوقت، وست بلا رنين. **والمنبّه نفسه مع التحقق عند كل فتح وإعادته بعد إعادة التشغيل:** ثلاث ليالٍ في الوقت، وواحدة بلا رنين، وأربع بلا رنين مع تحذير على الشاشة.`,
        `لا ترنّ الطريقة الأخيرة إلا ليلة واحدة إضافية. **ما تغيّر هو أن أربع ليالٍ صامتة صارت ظاهرة.** والبطارية الفارغة تبقى «لا يرنّ» في الحالات الأربع: لا تنفع معها أي شيفرة، وينفع شاحن بجانب السرير.`,
        `ما تقوله [صفحة Android عن وضع السكون](${L.doze}): حين يبقى الهاتف بلا استعمال مدة طويلة، تنتظر المنبّهات العادية نافذة الصيانة التالية. وهناك طرق خاصة ترنّ رغم وضع السكون، لكن ليس أكثر من مرة كل تسع دقائق لكل تطبيق. أما المنبّهات الموضوعة مثل منبّه الساعة فتواصل الرنين كالمعتاد.`,
        `وما تقوله [صفحة المنبّهات](${L.alarmes}): تُلغى كل المنبّهات تلقائياً حين ينطفئ الجهاز. ويستطيع التطبيق أن يعيد وضعها بعد إعادة التشغيل إذا كان المريض قد فتحه مرة واحدة على الأقل. **وجرّب أيضاً دون فتح قفل الهاتف بعد إعادة التشغيل:** ففي الثالثة صباحاً لن يفتحه أحد.`,
      ] },
      { heading: 'الأذونات، وجملة قبل كل إذن', body: [
        `يطلب الهاتف موافقة المريض. وإذا رفض دون أن يفهم، فلن يرنّ التذكير. لذلك اشرح قبل أن يطرح النظام سؤاله.`,
      ], list: [
        `**الإشعارات.** «بدون هذا الإذن لن ترى أي تذكير.» في [Android 13 وما بعده](${L.permission}) تكون إشعارات التطبيق المثبّت حديثاً معطّلة ما لم يوافق المستخدم.`,
        `**المنبّه الدقيق.** «بدون هذا الإذن لن يستطيع التذكير أن يرنّ في وقته.» تخصص Android المنبّهات الدقيقة للوظائف التي يراها المستخدم وتحتاج إلى ساعة محددة. ويستطيع المستخدم سحب هذا الإذن، ويستطيع النظام ذلك أيضاً.`,
        `**الهاتف الجديد.** حين تنتقل البيانات إلى جهاز يعمل بنظام Android 14 عبر نسخة احتياطية، يكون إذن المنبّه الدقيق مرفوضاً عليه. ويجب طلبه من جديد.`,
        `**هاتف iPhone.** تقدّم Apple إطاراً اسمه [AlarmKit](${L.alarmkit}) لمنبّهات تعمل مرة واحدة أو تتكرر، مع إمكان التأجيل، ويتولى طلب إذن المستخدم.`,
        `**الكاميرا.** «لقراءة الرمز على العلبة.» ولا يُطلب إذنها إلا يوم استعمالها.`,
      ], after: [
        `عند كل فتح يتحقق التطبيق من هذه الأذونات. وإذا غاب أحدها، يظهر شريط في أعلى الشاشة: «لن ترنّ التذكيرات. المس هنا.» وإذا وافق المريض، يقرأ القريب الجملة نفسها. ولهذا التحذير حد: يجب أن يفتح شخص ما التطبيق ليقرأه.`,
      ] },
      { heading: 'الأماكن الأربعة والستون في iPhone', body: [
        `يستطيع التطبيق أن يبرمج التذكيرات مسبقاً في iPhone، فترنّ حتى بلا شبكة. لكن عددها محدود. ففي وثائق فئة برمجية قديمة اسمها [UILocalNotification](${L.places64}) تكتب Apple أن النظام يحتفظ بأقرب 64 إشعاراً ويهمل الباقي.`,
        `القسمة حساب حقيقي. أما جمع دواءين في الساعة نفسها فمثال مركّب. حرّك المؤشر.`,
      ], visual: 'places', after: [
        `مع أربعة تذكيرات في اليوم تكفي الأماكن 16 يوماً. ومع ثمانية تكفي ثمانية أيام. ومع 16 تذكيراً تكفي أربعة أيام. **وإذا لم يفتح أحد التطبيق خلال هذه المدة، توقفت التذكيرات دون أن تخبر أحداً.** وعند جمع دواءين من الساعة نفسها في تذكير واحد نصل إلى 32 يوماً، ثم 16، ثم ثمانية.`,
        `في مشهدنا تقع أربعة أدوية في ثلاث ساعات مختلفة. تذكير لكل جرعة يعطي 16 يوماً، وجمع الدواءين أ وب يعطي ثلاثة تذكيرات في اليوم، أي 21 يوماً.`,
        `**تنبيهان بشأن هذا العدد.** تتعلق الصفحة بفئة استبدلتها Apple، فاطلب اختبار الحد على إصدار iOS الحالي. وتوضح الصفحة أيضاً أن التذكير الذي يتكرر تلقائياً يُحسب واحداً. فالعلاج المتطابق كل يوم قد يشغل أماكن أقل. ونحن نعدّ تذكيرات مؤرخة، تذكيراً لكل جرعة، لأنه يجب أن نستطيع تعليم جرعة واحدة أو نقلها أو إلغاءها دون المساس بالأيام الأخرى.`,
      ] },
      { heading: 'املأ الخزان قبل أن يفرغ', body: [
        `يعامل التطبيق الحذر هذه الأماكن معاملة مخزون من الماء.`,
      ], list: [
        `**يكملها عند كل فتح،** وعند كل جواب على تذكير.`,
        `**يحتفظ بالمكان الأخير** لرسالة في اليوم الأخير: «افتح التطبيق، ستتوقف التذكيرات غداً.» ويبقى عندئذ 63 مكاناً: مع أربعة تذكيرات في اليوم يكون ذلك 15 يوماً كاملاً بدل 16.`,
        `**يعرض التاريخ:** «التذكيرات مبرمجة إلى غاية 14 جانفي.» والتاريخ يُتحقق منه بنظرة.`,
        `**يجمع أدوية الساعة نفسها،** مع الاحتفاظ بجواب لكل دواء.`,
      ], after: [
        `اسأل عن هذا التاريخ كل شركة تعرض عليك التطبيق: «إلى أي يوم سيرنّ هاتفي إذا لم أفتح شيئاً بعد اليوم؟»`,
      ] },
      { heading: 'ما يستطيع شخص متعب أن يفعله', body: [
        `ستُقرأ الشاشة بلا نظارات، في الصباح، وبيد واحدة.`,
      ], list: [
        `**ثلاثة أزرار،** عريضة ومتباعدة، وفي المكان نفسه دائماً.`,
        `**الاسم بحروف كبيرة وصورة للعلبة.** تُعرف الصورة أسرع من اسم طويل.`,
        `**صوت يقرأ:** «إنها الثامنة صباحاً. الدواء أ. هل أخذته؟» بالدارجة أو العربية أو الفرنسية، أو بالأمازيغية إذا طلبها مرضاك.`,
        `**الصوت والاهتزاز معاً،** ورنّة يختارها المريض، مختلفة عن رنّة المكالمات.`,
        `**بلا كلمة سر للإجابة.** الرمز السري يحمي السجل، لا زر «أخذته».`,
        `**بلا قائمة على شاشة الموعد.** الإعدادات في مكان آخر، للشخص الذي يساعد.`,
      ], after: [
        `جرّبها مع ثلاثة أشخاص في سن مرضاك، على هواتفهم، دون أن تشرح شيئاً. تجد الاختبارات في [صفحة سهولة الوصول](${L.acces})، وصعوبات العربية والفرنسية في [التطبيق بلغتين](${L.langues}).`,
      ] },
      { heading: 'التطبيق الذي يرنّ أكثر من اللازم ينتهي مطفأً', body: [
        `كل رنين يطلب شيئاً من المريض. فعُدّ مرات الرنين قبل أن تضيف واحدة.`,
      ], list: [
        `**تذكير، ثم تذكير ثانٍ واحد فقط،** بعد مهلة مسجّلة في البطاقة. لا كل خمس دقائق.`,
        `**تذكير واحد لكل ساعة،** حتى لثلاثة أدوية.`,
        `**لا رنين لأي شيء آخر:** لا أخبار، ولا نصائح، ولا «اشتقنا إليك».`,
        `**الصمت المختار يُحترم.** «بلا صوت أثناء القيلولة» إعداد له ساعة نهاية.`,
        `**التذكير المعطّل يظهر.** إذا أوقف المريض تذكير الدواء ج، كتبت الشاشة الرئيسية ذلك.`,
      ], after: [
        `الاختيار بين الرنين والرسالة القصيرة والرسالة عبر الإنترنت مشروح في [صفحة الإشعارات](${L.notif}). وهنا تكفي قاعدة واحدة: **ما يجب أن يرنّ في وقته مكانه الهاتف، وما يمرّ عبر خادم إضافة.**`,
      ] },
      { heading: 'بعد كم دقيقة يُخبَر القريب؟', body: [
        `إليك 24 جواباً متأخراً خلال شهر، مركّبة لأجل المثال. في عشرين حالة أجاب المريض في النهاية بنفسه، بين خمس دقائق و170 دقيقة بعد التذكير. والحالات الأربع الباقية جرعات منسية فعلاً، كان سيلاحظها أحد لاحقاً بدون التطبيق. حرّك المهلة.`,
      ], visual: 'famille', after: [
        `بعد 15 دقيقة يُبلَّغ عن الجرعات المنسية الأربع، مع 15 رسالة بلا داعٍ. وبعد 60 دقيقة: الجرعات الأربع وخمس رسائل بلا داعٍ. وبعد 120 دقيقة: جرعتان، ورسالتان بلا داعٍ، و105 دقائق ضائعة في المتوسط قبل أن يعلم أحد. وبعد 180 دقيقة: لا رسالة بلا داعٍ، لكن جرعة منسية واحدة فقط يُبلَّغ عنها.`,
        `خمس عشرة رسالة بلا داعٍ في شهر: قد لا تقرأ الابنة الرسالة السادسة عشرة.`,
      ] },
      { heading: 'مهلة لكل دواء، والمريض أولاً', body: [
        `انظر إلى الخزانات: للدواء أ تصل الأجوبة في دقائق، وللدواء د في المساء تتأخر. لا يمكن أن تناسب مهلة واحدة الاثنين. على الأجوبة نفسها وعددها 24، لنأخذ 30 دقيقة للدواء أ، و45 للدواء ب، و75 للدواء ج، و150 للدواء د.`,
      ], list: [
        `**النتيجة:** يُبلَّغ عن الجرعات المنسية الأربع، وتخرج رسالة واحدة بلا داعٍ، و75 دقيقة ضائعة في المتوسط.`,
        `**مع رنين ثانٍ للمريض قبل إخبار أي شخص:** في المثال يجيب المريض بنفسه في ثلاث حالات من خمس. فلا تذهب إلى الابنة إلا رسالتان، وكلتاهما مفيدة.`,
      ], after: [
        `**لنكن صادقين في هذه المقارنة.** مهلة واحدة من 60 دقيقة تجد أيضاً الجرعات الأربع، وأبكر: 60 دقيقة ضائعة بدل 75. لكنها تكلّف خمس رسائل بلا داعٍ بدل واحدة. وقد اخترنا المهل الأربع ونحن نعرف الأجوبة مسبقاً.`,
        `**كم يستطيع الدواء أن ينتظر سؤال طبي.** تُحدَّد المهلة مع الطبيب أو الصيدلي، ويحتفظ التطبيق باسم من حددها. ولا يقترح قيمة جاهزة يقدّمها على أنها آمنة.`,
      ] },
      { heading: 'المريض هو الذي يختار', body: [
        `قد يصبح تطبيق التذكير أداة مراقبة دون أن يريد أحد ذلك. أربع قواعد تمنع هذا.`,
      ], list: [
        `**يعيّن المريض القريب** على هاتفه هو، ويستطيع ألا يعيّن أحداً.`,
        `**يرى بالضبط ما يصل إلى القريب،** بالجملة كاملة: «لا جواب لجرعة الثامنة مساءً.»`,
        `**يوقف ذلك متى شاء،** بزر واحد، دون أن يبرّر. ويقرأ القريب عندئذ «أُوقفت المشاركة»، ولا شيء غير ذلك.`,
        `**يُنبَّه قبل الإرسال:** «ستُخبَر ابنتك بعد عشر دقائق. هل تجيب الآن؟»`,
      ], after: [
        `لا تقول الرسالة أبداً «نسي». تقول «لا جواب»، لأن هذا كل ما يعرفه التطبيق. وتقترح فعلاً واحداً: الاتصال. **أفضل نهاية لهذه الرسالة محادثة، لا تنبيه آخر.**`,
      ] },
      { heading: 'العلبة في اليد', body: [
        `اختيار اسم من قائمة يتطلب القراءة والمقارنة. أما عرض العلبة على الكاميرا فحركة واحدة. إليك خمس علب مركّبة لأجل المثال، برموز مخترعة.`,
      ], visual: 'boite', after: [
        `**الرمز يسمّي العلبة ولا يقرّر شيئاً.** قد يعطي المنتج والتشغيلة والتاريخ. وحين يكون الاسم نفسه والتركيز مختلفاً، لا يسجّل التطبيق شيئاً ويحيل إلى الصيدلي. وحين تكون العلامة مختلفة، لا يقول «إنه الشيء نفسه»، لأنه لا يعرف.`,
        `تقرأ مكتبة [ML Kit من Google](${L.mlkit}) الرموز على الجهاز بلا اتصال بالشبكة، ومنها رمز Data Matrix. لكن يجب أن نعرف أي منتج يقابل الرمز: يُنشأ هذا الربط مرة أولى مع صيدلي عند إعداد البطاقة.`,
        `**وماذا عن منظّم الأدوية؟** بعد وضع الأقراص في الخانات لا تبقى علبة نقرؤها. لذلك يقرأ التطبيق العلب يوم ملء المنظّم، واحدة واحدة. وبعد ذلك لا يطلب العلبة إلا لدواء يخرج منها مباشرة. والتطبيق الذي ينسى هذا يطلب كل صباح صورة لا يمكن التقاطها.`,
      ] },
      { heading: 'ما تعطيه القائمة الوطنية وما لا تعطيه', body: [
        `تعرض صفحتنا عن [القائمة الوطنية للأدوية](${L.liste}) عدد 5397 سطراً مسجّلاً، مع العلامة والتسمية الدولية المشتركة والشكل والتركيز والمخبر. وهي نقطة انطلاق جيدة لاقتراح اسم أثناء الكتابة.`,
      ], list: [
        `**ليس فيها رمز شريطي.** فلا يمكن مسح علبة وإيجاد سطرها بهذا الملف وحده.`,
        `**بالنسبة إلى الأدوية المستوردة،** يشترط قرار مؤرخ في 12 أكتوبر 2025 رمز Data Matrix على العلبة. ويخص الأدوية القابلة للتعويض والأدوية التي تتطلب وصفة، بعد سنتين من نشر القرار. أما الصنع المحلي فلم نجد له قاعدة مماثلة في مجموعة نصوص الوزارة. والمراجع في صفحتنا.`,
        `**ليس فيها نشرة الدواء.** فلا يستطيع التطبيق أن يستخرج منها نصيحة.`,
        `**إنها تتغير.** احتفظ بتاريخ النسخة المستعملة، ولا تحذف بطاقة لأن اسماً اختفى من القائمة.`,
      ], after: [
        `والنتيجة لمشروعك: احسب حساب العلب التي لا رمز عليها من اليوم الأول.`,
      ] },
      { heading: 'علبة بلا رمز', body: [
        `يقول التطبيق إنه لا يقرأ شيئاً، ثم يقترح ثلاث خطوات.`,
      ], preOrdered: [
        `**كتابة الاسم** كما هو مكتوب. تقترح القائمة أسطراً قريبة، مع الشكل والتركيز كاملين.`,
        `**اختيار السطر،** ثم مقارنته بالعلبة: الاسم نفسه، والتركيز نفسه، والشكل نفسه. ثلاث خانات تُؤشَّر واحدة واحدة.`,
        `**تصوير العلبة.** وتصبح الصورة هي المعروضة عند موعد التذكير.`,
      ], after: [
        `ثم يتحقق شخص ثانٍ: الصيدلي، أو القريب المختار، عن بُعد وبالصورة. وما لم يفعل ذلك، تحمل البطاقة عبارة «لم تُراجَع». وترنّ التذكيرات مع ذلك: فالعبارة تُعلم ولا تمنع.`,
      ] },
      { heading: 'كم يوماً بقي؟ بين ستة وتسعة', body: [
        `يستطيع التطبيق أن ينبّه قبل أن تفرغ العلبة. والحساب قصير، بشرط ألا نخفي ما نجهله. مثال مركّب للدواء ج، بجرعة واحدة في اليوم.`,
      ], list: [
        `**في البداية:** 30 قرصاً عدّها شخص.`,
        `**بعد 24 يوماً:** 21 جرعة مؤكدة، وثلاث جرعات «لا نعرف».`,
        `**إذا أُخذت الثلاث:** 30 ناقص 24، فتبقى ستة أقراص.`,
        `**إذا لم تؤخذ أي منها:** 30 ناقص 21، فتبقى تسعة أقراص.`,
      ], after: [
        `تعرض الشاشة «بين ستة وتسعة أيام»، لا «سبعة أيام». وينطلق التنبيه من العدد الأصغر. وهناك زر يسمح بإعادة العدّ: يكتب المريض عدد الأقراص التي يراها، فيضيق المجال.`,
        `نبّه مبكراً بما يكفي للحصول على وصفة، لا للذهاب إلى الصيدلية فقط. ويُضبط عدد الأيام في البطاقة.`,
      ] },
      { heading: 'صفحة للطبيب بلا نقاط', body: [
        `قبل الموعد يحضّر التطبيق صفحة واحدة. هذه صفحة أسبوعنا المركّب بالطريقة الرابعة للتأكيد.`,
      ], list: [
        `**28 جرعة مقررة:** 22 قيل إنها أُخذت، وواحدة قيل إنها لم تؤخذ، وخمس لا نعرفها.`,
        `**ما لا نعرفه، جرعة جرعة:** اليوم والساعة والدواء.`,
        `**التغييرات:** «انتقلت ساعة الدواء د من التاسعة إلى الثامنة مساءً، في الثالث من ديسمبر».`,
        `**ملاحظات المريض** بكلماته.`,
        `**أسئلته** التي كتبها خلال الشهر.`,
      ], after: [
        `لا نسبة مئوية ولا نقاط ولا لون. فعرض «79%» يوحي بقياس، بينما خمسة أسطر من 28 لا نعرفها. وتحمل الصفحة جملة «أجوبة قدّمها المريض، ولم يُتحقق منها».`,
        `ولدى المهنيين كلمة لهذا. ففي صيغة التبادل [FHIR](${L.fhir}) تقبل بطاقة ما يصرّح المريض بأنه يأخذه، ضمن حالاتها، الكلمتين الإنجليزيتين «not-taken» و«unknown». والمعيار أيضاً يترك مكاناً لعبارة «لا نعرف».`,
      ] },
      { heading: 'من يرى ماذا', body: [
        `قائمة أدوية شخص ما تتحدث عن صحته. تعامل معها على أنها أكثر ما لديه خصوصية.`,
      ], list: [
        `**على الشاشة المقفلة،** «حان الموعد»، دون اسم الدواء. وللمريض أن يختار إظهاره.`,
        `**في الهاتف،** البطاقات والأجوبة والصور. ويعمل التطبيق بلا حساب لمريض واحد.`,
        `**عند القريب،** ما اختاره المريض فقط: مثلاً «لا جواب في الثامنة مساءً»، دون الاسم.`,
        `**عندك،** في العيادة أو الصيدلية، الضروري وحده، مع سجل يقول من فتح أي بطاقة.`,
        `**ولا عند أي أحد آخر.** لا إعلان، ولا بيع، ولا أداة إحصاء تأخذ معها اسم دواء.`,
        `**عند الحذف،** يذهب كل شيء، حتى النسخة عند القريب. ويمكن أخذ ملف مقروء قبل ذلك.`,
      ], after: [
        `أما القواعد التي تنطبق على مؤسستك، فاسأل عنها مختصاً في القانون قبل أن تخزّن أي شيء.`,
      ] },
      { heading: 'عدة مرضى وهاتف واحد', body: [
        `زوجان يتقاسمان هاتفاً. وممرض يتابع اثني عشر مريضاً. والخطر واحد: الإجابة عن الشخص الخطأ.`,
      ], list: [
        `**اسم المريض في الأعلى، أكبر من اسم الدواء.**`,
        `**لون وشكل لكل مريض:** دائرة زرقاء، ومربع أصفر داكن. فاللون وحده لا يكفي.`,
        `**صورة،** إذا وافق المريض.`,
        `**مريض واحد على الشاشة.** وللانتقال إلى التالي تلزم لمسة، ثم قراءة الاسم.`,
        `**للممرض جولة:** المرضى بترتيب الزيارات، لا قائمة من 48 دواءً مختلطة.`,
        `**يحمل كل جواب اسم من قدّمه:** «أجاب الممرض، الثامنة والثلث صباحاً».`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يقرّر', body: [
        `يقرأ ويرتّب. ولا يصف دواءً.`,
      ], list: [
        `**قراءة وصفة مطبوعة واقتراح أسطر.** يقبلها شخص سطراً سطراً والوصفة أمامه. والسطر الذي لم يُقبل لا ينشئ أي تذكير.`,
        `**قراءة الاسم والتاريخ على علبة بلا رمز.** القاعدة نفسها: اقتراح ثم تحقق.`,
        `**فهم جواب بالصوت،** «شربتو»، «مازال»، «نسيت». قِسه بجمل مرضاك أنت. وعند الشك يسجّل «لا نعرف».`,
        `**جمع ملاحظات الشهر** للطبيب، والجمل الأصلية بجانبها.`,
      ], after: [
        `**أربعة ممنوعات.** لا جرعة. ولا حكم بأن منتجين متكافئان. ولا رأي في دواءين يؤخذان معاً. ولا نصيحة بعد جرعة منسية. عن هذه الأسئلة يجيب: «لا أستطيع أن أجيبك. هذا رقم صيدليتك.»`,
        `ويمكن أن يعمل [ذكاء اصطناعي خاص](${L.ai}) على خوادمك، حتى لا تذهب وصفات مرضاك إلى مكان آخر.`,
      ] },
      { heading: 'ما تطلبه Apple وGoogle', body: [
        `ينظر المتجران إلى تطبيقات الصحة عن قرب أكثر. اقرأ صفحاتهما قبل أن ترسم الشاشات.`,
      ], list: [
        `**تذكر Apple** في [قواعد المراجعة](${L.apple}) أن التطبيقات الطبية التي قد تقدّم معلومات غير دقيقة يمكن أن تُفحص بتدقيق أكبر، وأن على التطبيقات أن تذكّر المستخدمين بمراجعة طبيب.`,
        `**حاسبات الجرعة،** عند Apple أيضاً، يجب أن تأتي من مصنّع أو مستشفى أو جامعة أو شركة تأمين أو صيدلية أو جهة أخرى معتمدة. وهذا سبب إضافي لعدم وضع أي منها.`,
        `**البيانات الصحية،** في الصفحة نفسها، لا يجوز استعمالها للإعلان.`,
        `**تطلب Google** في [صفحة المحتوى الصحي](${L.google}) تصريحاً لتطبيقات الصحة وسياسة خصوصية. وإذا لم يكن التطبيق جهازاً طبياً، فعلى وصفه أن يقول ذلك بوضوح، وعلى التطبيق أن يذكّر باستشارة مهني صحة.`,
      ], after: [
        `هذه القواعد تتغير، وقد يرفض المتجر تطبيقاً. خصّص وقتاً للإجابة عن أسئلته، ولا تعِد مرضاك بتاريخ إصدار.`,
      ] },
      { heading: 'النسخة الأولى: مريض وقريب وثلاثة أجوبة', body: [
        `ابدأ بما يرنّ وبما يقول الحقيقة.`,
      ], preOrdered: [
        `**مريض واحد لكل هاتف.**`,
        `**البطاقة،** مع جملة الطبيب كلمة بكلمة ومراجعة.`,
        `**تذكيرات في الهاتف،** تُعاد بعد إعادة التشغيل، مع شريط التحذير.`,
        `**ثلاثة أجوبة وثلاث حالات.**`,
        `**قريب واحد على الأكثر،** يختاره المريض، مع مهلة لكل دواء.`,
        `**صفحة الطبيب،** تُعرض على الشاشة.`,
        `**لغتان،** العربية والفرنسية، وصوت.`,
      ], after: [
        `ويمكن أن ينتظر الباقي: الكاميرا، والذكاء الاصطناعي، وجولة الممرض، والربط ببرنامج العيادة. وتجربة مع عشرة مرضى متطوعين تعلّمك أكثر من عشر وظائف.`,
      ] },
      { heading: 'تسعة أخطاء تكشفها أثناء العرض', body: [
        `اطلب رؤية كل حالة من هذه الحالات على الشاشة.`,
      ], list: [
        `**«100%»** دون ذكر من ماذا.`,
        `**نقاط للصحة،** أو سلسلة أيام كاملة، أو كأس. فيصبح اليوم الصعب فشلاً.`,
        `**شاشة حمراء** لجرعة بلا جواب.`,
        `**تذكير كل خمس دقائق** إلى أن يأتي جواب.`,
        `**«أُخذت» تلقائياً** بعد ساعة من الصمت.`,
        `**ساعات محسوبة** من «ثلاث مرات في اليوم» دون سؤال.`,
        `**عبارة «منتج مكافئ»** بعد قراءة علبة.`,
        `**اسم الدواء** على الشاشة المقفلة دون استئذان.`,
        `**قريب أُضيف** دون موافقة المريض.`,
      ] },
      { heading: 'الشهر الأول: أربعة أشياء تعدّها', body: [
        `لا نعلن أي نتيجة، ولا أي أثر على الصحة خصوصاً. عُدّ ما تفعله الأداة.`,
      ], list: [
        `**جرعات «لا نعرف»،** حسب ساعة اليوم. فإذا تجمعت في الواحدة بعد الظهر، فربما كانت الساعة غير مناسبة.`,
        `**التذكيرات المعطّلة،** والسبب المذكور.`,
        `**الرسائل إلى القريب بلا داعٍ.** إذا زادت على الرسائل المفيدة، فالمهلة قصيرة جداً.`,
        `**من ما زالوا يجيبون في الأسبوع الرابع،** مقارنة بالعدد عند البداية.`,
      ], after: [
        `واسأل ثلاثة مرضى عما يزعجهم. إنه أنفع سؤال في الشهر.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `يمكن التحقق من كل جملة والهاتف في اليد. أما بنية الوثيقة، فانظر [دفتر الشروط](${L.cahier}).`,
      ], preOrdered: [
        `تظهر الجرعة التي بلا جواب «لا نعرف»، ولا تظهر أبداً «أُخذت».`,
        `إغلاق التذكير لا يسجّل أي جواب.`,
        `يرنّ التذكير بلا شبكة وبعد ليلة كاملة في وضع السكون، على طرازات الهواتف المذكورة في الملحق.`,
        `بعد إعادة التشغيل تُعاد التذكيرات دون فتح التطبيق.`,
        `إذا غاب إذن، كتبت الشاشة الرئيسية ذلك في الأعلى مع زر للإصلاح.`,
        `تعرض الشاشة الرئيسية تاريخ آخر تذكير مبرمج.`,
        `تُسجَّل جملة الوصفة كلمة بكلمة وتظهر بجانب الساعات المختارة.`,
        `لا شاشة تحسب جرعة، أو تقترح منتجاً بديلاً، أو تقول ماذا نفعل بعد جرعة منسية.`,
        `التأكيد الثاني للجرعة نفسها يفتح سؤالاً قبل التسجيل.`,
        `يختار المريض القريب، ويرى ما يصل إليه، ويوقف المشاركة بزر واحد.`,
        `لا تعرض الشاشة المقفلة اسم دواء إلا إذا طلب المريض ذلك.`,
        `تغيّر المنطقة الزمنية لا يحرّك أي ساعة دون جواب من المريض.`,
      ] },
      { heading: 'اقبله بعد أسبوع حقيقي على أقدم هاتف لديك', body: [
        `لا تقبل تطبيق تذكير بعد عرض مدته عشرون دقيقة. استعمل حلوى أو أزراراً بدل الأقراص، وعش معه سبعة أيام.`,
      ], list: [
        `**الاثنين:** اضبط أربعة أدوية وهمية في ثلاث ساعات. وسجّل على ورقة ما تفعله حقاً.`,
        `**مساء الثلاثاء:** أعد تشغيل الهاتف، ولا تفتح قفله، وانتظر الثامنة صباحاً.`,
        `**الأربعاء:** وضع الطيران طوال اليوم.`,
        `**الخميس:** اترك جرعة بلا جواب، وأغلق أخرى بلمسة، وأكّد ثالثة مرتين.`,
        `**الجمعة:** اسحب إذن الإشعارات، ثم انظر إلى الشاشة الرئيسية.`,
        `**السبت:** غيّر المنطقة الزمنية للهاتف.`,
        `**مساء الأحد:** قارن ورقتك بالشاشة، جرعة جرعة.`,
      ], after: [
        `النتيجة في جملة واحدة: كم سطر «أُخذت» كان خاطئاً؟ ولتنظيم التجربة وكتابة التحفظات، انظر [دفتر اختبار القبول](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة، وما يقرؤه المريض', body: [
        `لكل حالة: ما يفعله التطبيق، ثم الجملة المعروضة.`,
      ], list: [
        `**أُعيد تشغيل الهاتف.** يعيد التذكيرات. «عادت التذكيرات إلى مكانها. التالي: الثامنة صباحاً.»`,
        `**الهاتف في وضع السكون.** كان قد وضع منبّهاً معدّاً لهذه الحالة. «إنها الثامنة صباحاً. الدواء أ.»`,
        `**لا شبكة.** يرنّ ويحفظ الجواب ويرسله لاحقاً. «سُجّل جوابك. ستراه ابنتك حين تعود الشبكة.»`,
        `**رُفض إذن.** يكتشف ذلك عند الفتح. «لن ترنّ التذكيرات. المس هنا للسماح بها.»`,
        `**تغيّرت ساعة الهاتف.** يُبقي الساعتين ويسأل. «الواحدة في سطيف، والثانية هنا. أي ساعة نتبع؟ إذا كنت لا تعرف، فاسأل الصيدلي.»`,
        `**هاتف جديد.** يستعيد البطاقات ويطلب الأذونات من جديد. «بطاقاتك هنا. والتذكيرات تنتظر موافقتك.»`,
        `**أُكّدت الجرعة مرتين.** يتوقف. «لقد أجبت من قبل بأنك أخذته، في الثامنة وعشر دقائق. هل هذا تصحيح؟ إذا أخذت جرعة ثانية، فاتصل بصيدليتك: هذا هو الرقم.»`,
        `**لا جواب.** يذكّر مرة واحدة، ثم يكتب أننا لا نعرف. «لا جواب لجرعة الواحدة بعد الظهر. يمكنك أن تكمله.»`,
        `**علبة غير معروفة.** لا يسجّل شيئاً. «لا أعرف هذه العلبة. اعرضها على الصيدلي.»`,
        `**انتهى العلاج.** يوقف التذكيرات في التاريخ المكتوب. «النهاية المقررة في الوصفة هي اليوم. لديك سؤال؟ طبيبك.»`,
        `**تغيّرت جملة الطبيب.** يغلق البطاقة القديمة ويطلب مراجعة الجديدة. «بطاقة جديدة ابتداءً من الغد. راجعها الصيدلي.»`,
        `**أُزيل القريب.** يوقف الإرسال ويحذف النسخة. «أُوقفت المشاركة. لم يعد أحد يستلم أجوبتك.»`,
      ], after: [
        `إذا شعر المريض بوعكة، فالتطبيق ليس الجهة المناسبة. يجب أن تحمل الشاشة الرئيسية، ظاهراً دائماً، رقم الطوارئ الذي اختير مع المريض.`,
      ] },
      { heading: 'اثنتا عشرة كلمة للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**الإشعار المحلي (local notification):** تذكير مبرمج في الهاتف لا يحتاج إلى الشبكة.`,
        `**المنبّه الدقيق (exact alarm):** منبّه يُطلب في ساعة محددة، ويخضع لإذن على Android.`,
        `**وضع السكون العميق (Doze):** حالة هاتف Android غير المستعمل، وفيها تتأخر المنبّهات العادية.`,
        `**الإشعار من الخادم (push):** رسالة يرسلها خادم وتحتاج إلى الشبكة.`,
        `**مستوى المقاطعة (interruption level):** الأهمية المعطاة لإشعار على iPhone.`,
        `**المنطقة الزمنية:** المكان الذي يعطي «الثامنة» معناها، فسجّل «الجزائر» لا فارقاً بالساعات.`,
        `**رمز Data Matrix:** رمز مربع مطبوع على علبة، وقد يحمل المنتج والتشغيلة والتاريخ.`,
        `**التسمية الدولية المشتركة (DCI):** الاسم الدولي لمادة ما، وهو غير العلامة.`,
        `**التركيز نصاً:** يُنسخ التركيز كما هو، ولا يُحوَّل أبداً إلى عدد للحساب.`,
        `**صيغة FHIR MedicationStatement:** صيغة تبادل لما يصرّح المريض بأنه يأخذه.`,
        `**سجل التدقيق (audit log):** قائمة من قرأ أو غيّر ماذا، ومتى.`,
        `**التشفير:** لا تُقرأ البيانات بلا المفتاح، في الهاتف وأثناء الإرسال.`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق الأدوية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. انطلق من قوائم تذكر مصادرها، واحتفظ بثلاثة أسماء، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp})`,
        `[شركات البرامج حسب الطلب في الجزائر](${L.sm})`,
        `[التطبيقات الطبية في الجزائر](${L.medicales})`,
        `[برامج الصيدليات في الجزائر](${L.pharmacies})`,
      ], after: [
        `ولم تتحقق هذه القوائم من خبرة هذه الشركات في تطبيقات الصحة. إليك ستة أسئلة تطرحها عليها كلها، ومنها شركتنا. **اطلب شاشة لا جواباً.**`,
      ], ordered: [
        `**«ماذا يحدث إذا أُعيد تشغيل الهاتف في الثالثة صباحاً؟»**`,
        `**«ماذا تعرضون حين لا يجيب أحد؟»**`,
        `**«إلى أي تاريخ سيرنّ هاتفي إذا لم أعد أفتح التطبيق؟»**`,
        `**«أروني أين تُحفظ جملة الطبيب كلمة بكلمة.»**`,
        `**«ماذا يقول التطبيق أمام علبة من علامة أخرى؟»**`,
        `**«كيف يوقف المريض المشاركة مع عائلته؟»**`,
      ] },
      { heading: 'Symloop وبطاقة العلاج لديك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها ذكاء اصطناعي خاص على خوادم العميل أو في أوروبا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** ويمكن أن تدخله الجمل الاثنتا عشرة الواردة في هذه الصفحة كما هي.`,
        `**عرض للتقدم كل أسبوعين.** اطلب أن تتابعه على هاتفك أنت، بعد إعادة تشغيله في الليلة السابقة.`,
        `**الشيفرة والحسابات باسم العميل.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** تقرؤه في مصدره.`,
      ], after: [
        `يبقى المحتوى الطبي بين أيدي أطبائك وصيادلتك: هم يكتبون الجمل، والبرنامج يحفظها. تعالَ ببطاقة مملوءة باليد وبلغات مرضاك. انظر [تطوير البرامج](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الأدوية', faq: [
        { q: 'هل يوجد تطبيق للأدوية في الجزائر؟', a: `توجد تطبيقات طبية، ولدينا قائمة موثقة بها. ولم نختبر تذكيراتها. جرّب التطبيق الذي تختاره أسبوعاً، مع إعادة تشغيل، وليلة في وضع السكون، وجرعة تتركها بلا جواب.` },
        { q: 'هل يعمل تطبيق التذكير بالدواء بلا إنترنت؟', a: `نعم، إذا كانت التذكيرات مبرمجة في الهاتف. ولا ينتظر الشبكة إلا النسخة عند القريب والنسخة الاحتياطية. تحقق من ذلك بيوم في وضع الطيران.` },
        { q: 'هل يرنّ منبه الدواء والهاتف في وضع السكون؟', a: `يتوقف ذلك على طريقة وضع المنبّه. فنظام Android يؤخّر المنبّهات العادية في وضع السكون العميق، ويوفر طرقاً أخرى للرنين في الوقت. اطلب رؤية اختبار ليلة كاملة.` },
        { q: 'هل يستطيع إخبار ابنتي أو ابني؟', a: `نعم، إذا اخترت ذلك. تُضبط مهلة لكل دواء، ويُذكّرك التطبيق قبل الإرسال. وتقول الرسالة «لا جواب»، لا «نسي». ويمكنك إيقاف ذلك متى شئت.` },
        { q: 'هل يستطيع قراءة العلبة بالكاميرا؟', a: `يستطيع قراءة رمز مطبوع إن وُجد، ومقارنته بالعلبة المسجّلة في البطاقة. وبلا رمز يُكتب الاسم ويتحقق منه شخص. ولا يقرّر أن منتجاً يحل محل آخر.` },
        { q: 'هل يحل محل منظّم الأدوية؟', a: `لا. منظّم الأدوية يُظهر ما بقي، والتطبيق يذكّر بالساعة ويحفظ الأجوبة. ومعاً يسمحان برؤية الفرق مساء الأحد.` },
        { q: 'هل يستطيع أن يقول إن دواءين يناسب أحدهما الآخر؟', a: `لا. هذا سؤال للصيدلي أو لطبيبك. ويستطيع التطبيق أن يحضّر قائمة أدويتك لتعرضها عليهما.` },
        { q: 'هل يستطيع قراءة وصفة؟', a: `يستطيع اقتراح أسطر من وصفة مطبوعة. ويتحقق منها شخص سطراً سطراً قبل إنشاء أي تذكير. أما الكتابة باليد فتتطلب حذراً أكبر.` },
        { q: 'هل يستطيع أن يتكلم العربية أو الدارجة؟', a: `نعم: يمكن أن تكون النصوص والصوت والرنّات بالعربية والدارجة والفرنسية. اطلب من أشخاص في سن مرضاك أن يسجّلوا الجمل أو يراجعوها.` },
        { q: 'هل يرى آخرون بياناتي؟', a: `ينبغي ألا يروا إلا ما اخترته. اسأل أين توجد البيانات، ومن يستطيع فتحها، وماذا يظهر على الشاشة المقفلة، وكيف يُحذف كل شيء.` },
        { q: 'هل نختار Android أم iPhone؟', a: `انظر إلى هواتف مرضاك قبل الاختيار. فقواعد المنبّهات والأذونات مختلفة، ولذلك يحتاج كل نظام إلى اختباراته، حتى لو كان جزء من الشيفرة مشتركاً.` },
        { q: 'من أين نبدأ؟', a: `املأ بطاقة باليد مع صيدلي ومريض متطوع. وتابعها أسبوعاً على الورق بثلاث حالات. وما لا يستطيع الورق أن يقوله هو قائمة ما على التطبيق أن يفعله.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'كان يعدّ التذكيرات، لا الأقراص.' },
      { after: 11, text: 'ما تغيّر هو أن أربع ليالٍ صامتة صارت ظاهرة.' },
      { after: 19, text: 'أفضل نهاية لهذه الرسالة محادثة، لا تنبيه آخر.' },
    ],
    cta: { eyebrow: 'مرضاك ولغاتك', title: 'ماذا تقول الشاشة حين لا يجيب أحد؟', body: 'أرسل إلينا بطاقة علاج فارغة كما تملؤها اليوم، ولغات مرضاك. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للتقدم كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.liste, kind: 'قائمة موثقة', name: 'القائمة الوطنية للأدوية: بحث وملفات' },
      { href: L.cabinet, kind: 'الطبيب', name: 'العيادة الطبية: المواعيد والملف والوصفة' },
      { href: L.notif, kind: 'الرسائل', name: 'الإشعارات: أي قناة لأي رسالة' },
      { href: L.horsligne, kind: 'بلا شبكة', name: 'التطبيق بلا شبكة: احفظ ثم أرسل' },
      { href: L.acces, kind: 'مقروء للجميع', name: 'سهولة الوصول: الاختبارات المطلوبة' },
      { href: L.medicales, kind: 'قائمة موثقة', name: 'التطبيقات الطبية في الجزائر' },
    ] },
  },
};

const KEYWORDS = "application médicament, application rappel médicament, application médicaments en algérie, application pilulier, rappel de prise, rappel médicament, medication reminder app, medicine reminder app, pill reminder, pill reminder app, medication app Algeria, تطبيق الأدوية, تطبيق الأدوية في الجزائر, تطبيق التذكير بالدواء, منبه الدواء";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
