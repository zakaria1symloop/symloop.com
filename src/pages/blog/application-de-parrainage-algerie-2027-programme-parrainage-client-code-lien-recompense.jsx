import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/application-de-parrainage-algerie-2027-programme-parrainage-client-code-lien-recompense.mjs';

const SLUG = 'application-de-parrainage-algerie-2027-programme-parrainage-client-code-lien-recompense';
const FIGURES = ['depart', 'vagues', 'chemins', 'plafond', 'tri'];
const DATE = '2027-01-01';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  entapp: '/entreprises-developpement-application-mobile-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  fidelite: '/blog/programme-de-fidelite-algerie-2027-cafe-fast-food-chaine-application-points-caisse-relance/',
  satisf: '/blog/comment-mesurer-la-satisfaction-client-en-algerie-2027-une-question-apres-chaque-prestation-score-de-recommandation-rappel-sous-48-h-causes/',
  wallet: '/blog/creer-une-application-de-paiement-algerie-2027-portefeuille-electronique-transfert-d-argent/',
  panier: '/blog/comment-augmenter-le-panier-moyen-en-magasin-algerie-2027-articles-par-ticket-produits-achetes-ensemble-suggestion-a-la-caisse-lots-mesure/',
  notif: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  landing: '/blog/landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande/',
  otp: '/blog/connexion-otp-sms-whatsapp-application-algerie-2027-numero-de-telephone-code-cout-par-envoi-fraude-passkeys/',
  secu: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  recette: '/blog/cahier-de-recette-informatique-algerie-2027-exemple-rempli-tester-une-application-avant-de-signer/',
  fdl: 'https://firebase.google.com/support/dynamic-links-faq',
  playlib: 'https://developer.android.com/google/play/installreferrer/library',
  ulinks: 'https://developer.apple.com/documentation/xcode/allowing-apps-and-websites-to-link-to-your-content',
  recall: 'https://developer.android.com/google/play/integrity/device-recall',
  devcheck: 'https://developer.apple.com/documentation/devicecheck',
  devid: 'https://developer.android.com/identity/user-data-ids',
  playratings: 'https://support.google.com/googleplay/android-developer/answer/9898684',
  asrules: 'https://developer.apple.com/app-store/review/guidelines/',
  schmitt: 'https://doi.org/10.1509/jm.75.1.46',
  garnefeld: 'https://doi.org/10.1509/jm.11.0423',
  ryu: 'https://doi.org/10.1509/jmkg.71.1.084',
};

const CONTENT = {
  fr: {
    kind: 'Livraison, commerces, écoles, salles de sport, SaaS, porteurs de projet · Algérie · 2027',
    title: 'Application de parrainage en Algérie (2027) : 412 inscrits, 97 clients, et la récompense était déjà partie',
    dek: 'Un code à partager et un compteur sont vite construits. Ce qui décide de la valeur du programme, c’est le moment où la récompense part, et si l’application sait encore qui a invité qui après l’installation.',
    publishedAt: 'Janvier 2027', readTime: '40 min de lecture', author: 'Symloop', about: ['Application de parrainage', 'Programme de parrainage client', 'Code de parrainage', 'Lien de parrainage', 'Système de parrainage', 'Récompense de parrainage', 'Fin de Firebase Dynamic Links', 'Application mobile en Algérie'],
    intro: [
      `**Application de parrainage : un code à partager et un compteur sont vite construits ; ce qui décide de la valeur du programme, c’est le moment où la récompense part.** L’autre moitié de la réponse se joue après l’installation : l’application sait-elle encore qui a invité qui ?`,
      `Cette page s’adresse à la personne qui dirige une entreprise ou son marketing, et dont les clients pourraient en amener d’autres : livraison, commerce, école, salle de sport, service de santé, SaaS. Elle s’adresse aussi au porteur de projet qui lance une application. Aucune connaissance en programmation n’est nécessaire.`,
      `**Vous cherchez un code à utiliser pour recevoir une récompense ?** Cette page n’en contient aucun, et aucune offre. Elle explique comment faire construire un programme, et ce qu’il faut y vérifier.`,
      `**Deux mots.** Le **parrain** est le client qui invite. Le **filleul** est la personne invitée. Ce sont les mots habituels des programmes de ce genre ; ils n’ont ici aucun sens familial.`,
      `**Les exemples sont construits :** l’entreprise, les trois semaines, les 412 inscriptions, les 97 clients, les 41 comptes, les 100 personnes invitées, les 61 parrains et les jours d’attente. Ils montrent un mécanisme et ne décrivent personne. Sont réels les faits tirés des pages citées, lues le 1er janvier 2027, et l’arithmétique des vagues. Ces pages peuvent changer.`,
    ],
    sections: [
      { heading: 'Trois semaines, 412 inscriptions', body: [
        `La scène est construite pour l’exemple. Une entreprise qui livre des courses ouvre un programme de parrainage dans son application, pendant trois semaines. La récompense est une livraison gratuite.`,
      ], preOrdered: [
        `**La règle tient en une ligne :** une inscription avec votre code, une récompense pour vous.`,
        `**Après trois semaines, 412 inscriptions avec un code.** L’équipe est ravie.`,
        `**Puis elle compte les commandes.** 97 de ces personnes en ont reçu une.`,
        `**315 inscrits n’ont jamais eu de commande livrée,** et 412 récompenses sont parties.`,
        `**Le meilleur parrain du mois a 41 filleuls :** 41 comptes ouverts sur le même téléphone, et 0 commande.`,
      ], after: [
        `**Personne n’a rien piraté.** La règle payait une inscription, et l’entreprise a obtenu des inscriptions.`,
        `Les 41 comptes font partie des 315, et les 315 font partie des 412. Les 97 autres sont de vrais clients, amenés par des gens qui ont invité un proche de bonne foi. C’est pour eux que le programme existe.`,
      ] },
      { heading: 'La réponse courte, en neuf décisions', body: [
        `Chacune est expliquée plus bas.`,
      ], list: [
        `**Le programme paie exactement ce que dit sa règle.** Écrivez un fait vérifiable : commande livrée et payée.`,
        `**Le parrain voit où en est son invitation,** sinon une récompense plus tardive ressemble à un refus.`,
        `**Le nom du parrain se perd au pire moment,** entre le lien touché et la première ouverture de l’application. Prévoyez plusieurs moyens de le garder.`,
        `**Deux membres d’une famille à la même adresse sont de bons clients.** Une règle maladroite les refuse en premier.`,
        `**Une personne lit les cas douteux.** Dans notre exemple, il y en a sept.`,
        `**Un seul niveau.** Vous invitez quelqu’un, et cela s’arrête là.`,
        `**L’application ne lit jamais le carnet d’adresses** et n’écrit à personne à la place du client.`,
        `**Le parrain sait que l’invitation a réussi,** jamais ce que son ami a commandé.`,
        `**Un programme n’améliore pas un service.** Si les clients sont mécontents, il fait circuler la mauvaise nouvelle plus vite.`,
      ], after: [
        `**Ce que cette page ne traite pas.** Les points et les passages en caisse : [le programme de fidélité](${L.fidelite}). Demander aux clients s’ils vous recommanderaient : [la mesure de la satisfaction](${L.satisf}). Un solde utilisable dans l’application : [le portefeuille électronique](${L.wallet}). Faire acheter davantage à chaque passage : [le panier moyen](${L.panier}).`,
      ] },
      { heading: 'Faut-il la construire ? Trois cas honnêtes', body: [
        `Un seul des trois cas demande un développement.`,
      ], preOrdered: [
        `**Une boutique avec des habitués.** Une carte en papier à donner à un ami, et une phrase à la caisse : « Qui vous a parlé de nous ? » Notez la réponse pendant un mois.`,
        `**Vous avez déjà une boutique en ligne.** Regardez d’abord l’extension de parrainage que propose votre plateforme. Vérifiez-y une chose : peut-elle attendre la livraison avant de donner la récompense ?`,
        `**Votre propre système de parrainage.** Il se justifie quand la récompense dépend d’un fait que seul votre logiciel connaît : une livraison, un cours suivi, un mois payé. Ou quand vous avez déjà une application.`,
      ], after: [
        `Le premier cas est aussi un bon essai avant le troisième. Si personne ne prend la carte en papier, demandez-vous pourquoi avant de payer un écran.`,
      ] },
      { heading: 'Vos liens d’invitation utilisent-ils un service qui s’arrête le 11 janvier 2027 ?', body: [
        `Cette vérification passe avant le reste si vous avez déjà une application. Firebase Dynamic Links, un service de Google, sert entre autres à envoyer une personne vers la bonne boutique, puis vers le bon écran. Voici ce que dit [la page de Google sur sa fin](${L.fdl}), lue le 1er janvier 2027.`,
      ], list: [
        `**Le service s’arrête le 11 janvier 2027.** Tous ses liens cessent de fonctionner, sur les adresses page.link comme sur un domaine à vous.`,
        `**Une personne qui touche un de ces liens** reçoit une erreur HTTP 404. Les erreurs commencent à cette date et augmentent graduellement, jusqu’à toucher tous les liens.`,
        `**Pour ouvrir une application déjà installée,** Google recommande App Links (Android) et Universal Links (iPhone).`,
        `**Pour suivre une personne à travers l’installation,** il faut un autre service, ou les moyens décrits plus bas.`,
      ], after: [
        `**À faire aujourd’hui.** Cherchez page.link dans vos messages, vos affiches, vos QR codes et le code de l’application. Demandez à votre équipe technique si un de vos domaines passe par ce service. Dressez la liste, exportez-la, remplacez chaque lien.`,
        `**Vous lisez cette page après le 11 janvier 2027 ?** Ouvrez une ancienne invitation sur un téléphone. Une erreur 404 vous donne la réponse.`,
        `**La leçon pour la suite :** placez vos liens de parrainage sur un domaine qui vous appartient, et que vous pouvez diriger ailleurs. Un lien imprimé sur un sac de courses vit plus longtemps qu’un service.`,
      ] },
      { heading: 'À quel moment la récompense part-elle ?', body: [
        `Reprenons les 412 inscriptions de l’exemple. Les mêmes personnes, les mêmes commandes ; seul change le moment où la récompense part. Choisissez-le.`,
      ], visual: 'depart', after: [
        `**À l’inscription :** 412 récompenses, dont 315 pour des personnes qui n’ont jamais reçu de commande. Le parrain n’attend pas.`,
        `**À la première commande passée :** 131 récompenses, dont 34 pour des commandes annulées ou refusées à la porte. Attente moyenne : 2 jours.`,
        `**À la première commande livrée et payée :** 97 récompenses, toutes pour de vrais clients. Attente moyenne : 4 jours.`,
        `**À la deuxième commande livrée :** 58 récompenses. Attente moyenne : 26 jours. Ce dernier compte a été fait deux mois après la fin des trois semaines, le temps que les deuxièmes commandes arrivent.`,
        `**Le compte tombe juste :** 281 personnes n’ont rien commandé, 34 ont commandé sans être livrées, 97 ont été livrées. 281 + 34 + 97 = 412.`,
        `**Plus le moment est tardif, plus il est sûr, et plus il décourage.** Pour cette entreprise, cette page défend le troisième. Une école choisira peut-être le premier mois payé, une salle de sport la quatrième séance. Et avec une autre règle, les gens n’auraient pas agi de la même façon : ces nombres comparent des règles, ils ne prédisent rien.`,
      ] },
      { heading: 'Trois statuts, pour que l’attente ne ressemble pas à un refus', body: [
        `Une récompense qui part plus tard doit se voir venir. L’écran « Mes invitations » du parrain tient en trois statuts.`,
      ], preOrdered: [
        `**Inscrit.** « Une personne s’est inscrite avec votre code. »`,
        `**Commande en route.** « Sa première commande est en préparation. »`,
        `**Récompense donnée.** « Sa commande est arrivée. Votre livraison gratuite est prête. »`,
      ], after: [
        `**Chaque statut porte une date.** Quand rien ne bouge, l’écran dit pourquoi : « La récompense part après la première commande livrée et payée. » Cette phrase évite un appel à votre service client.`,
        `Un seul message par invitation suffit, au moment de la récompense. Pour choisir le canal, voyez [les notifications](${L.notif}).`,
      ] },
      { heading: 'Écrire la règle en une phrase', body: [
        `Si la règle ne tient pas en une phrase, le client ne la lira pas et l’équipe technique l’interprétera. Voici un modèle avec des places vides.`,
        `**« Quand [la personne invitée] a [fait vérifiable], [qui reçoit] reçoit [récompense], au plus [nombre] fois par [période], jusqu’au [date]. »**`,
        `Le même, rempli pour notre entreprise de livraison :`,
        `**« Quand une personne invitée a reçu et payé sa première commande, le client qui l’a invitée reçoit une livraison gratuite, au plus trois fois par mois, jusqu’au 31 mars 2027. »**`,
      ], list: [
        `**Un fait, pas une intention.** « Devient client » se discute. « A reçu et payé sa première commande » se vérifie dans la base.`,
        `**Une personne invitée, une seule première commande.** Un ancien client qui ouvre un deuxième compte n’est pas une personne nouvelle.`,
        `**Un plafond et une date dès le départ.** Les ajouter plus tard ressemble à une punition.`,
      ], after: [
        `Faites lire les conditions du programme par une personne qualifiée avant de l’ouvrir ; cette page ne donne pas d’avis juridique.`,
      ] },
      { heading: 'Ce que trois études ont mesuré', body: [
        `Trois articles du Journal of Marketing. Nous n’avons lu que leurs résumés, le 1er janvier 2027. Ces travaux ne portent pas sur des entreprises d’Algérie : ils donnent des idées à essayer, pas un résultat à attendre.`,
      ], list: [
        `**Schmitt, Skiera et Van den Bulte, 2011.** Environ 10 000 clients d’une banque allemande, suivis pendant presque trois ans. [Les clients parrainés restaient davantage](${L.schmitt}) et valaient en moyenne au moins 16 % de plus que des clients comparables. L’écart variait selon le segment de clientèle.`,
        `**Garnefeld et ses collègues, 2013.** Dans une expérience de terrain chez un opérateur téléphonique, [le taux de départ des parrains eux-mêmes](${L.garnefeld}) est passé de 19 % à 7 % en un an.`,
        `**Ryu et Feick, 2007.** Dans quatre expériences, [une récompense rend la recommandation plus probable](${L.ryu}), surtout vers des connaissances éloignées et pour des marques moins fortes. Pour des proches et des marques fortes, donner au moins une partie de la récompense à la personne invitée semble plus efficace.`,
      ], after: [
        `**Ce que nous en tirons :** comparez vos clients parrainés à vos autres clients de la même période, et regardez aussi si les parrains restent. Ce sont deux mesures que votre logiciel peut fournir.`,
      ] },
      { heading: 'Qui reçoit la récompense ?', body: [
        `Trois réponses possibles. Elles ne disent pas la même chose à l’ami.`,
      ], list: [
        `**Le parrain seul.** Le calcul est court. L’ami peut se demander pourquoi on lui écrit, si personne ne lui dit que le parrain y gagne.`,
        `**L’ami seul.** Le message devient un cadeau. Le parrain n’a que le plaisir de rendre service, et cela peut suffire entre proches.`,
        `**Les deux.** « Une livraison gratuite pour toi, une pour moi. » Le message dit tout. L’entreprise donne deux récompenses par nouveau client.`,
      ], after: [
        `**Essayez deux réponses, l’une après l’autre,** un mois chacune, avec la même règle de départ. Comparez les commandes livrées, pas les inscriptions. Et dites toujours à l’ami ce que le parrain reçoit : il l’apprendra de toute façon.`,
      ] },
      { heading: 'Une récompense qui reste dans votre métier', body: [
        `La meilleure récompense est celle que vos clients utilisent déjà. Elle se donne aussi dans votre propre logiciel, sans virement ni intermédiaire.`,
      ], list: [
        `**Livraison ou commerce :** une livraison gratuite, un article offert avec la prochaine commande.`,
        `**École ou salle de sport :** un cours, une séance pour deux, un invité un jour donné.`,
        `**SaaS :** un mois, des places en plus, une fonction ouverte pendant un temps.`,
        `**Service de santé :** demandez d’abord à une personne qualifiée si une récompense a sa place dans votre activité. Un mot de remerciement est une réponse possible.`,
        `**Si vous avez déjà des points,** donnez des points : le client connaît l’écran. Leur fonctionnement est décrit dans [le programme de fidélité](${L.fidelite}).`,
      ], after: [
        `**Trois questions avant de choisir.** Le client peut-il l’utiliser cette semaine ? L’équipe sait-elle combien elle en a donné ? Que se passe-t-il si elle n’est jamais utilisée ?`,
      ] },
      { heading: 'Un programme de parrainage grandit-il tout seul ?', body: [
        `Un client en invite d’autres, qui en invitent d’autres. L’idée est séduisante, et l’arithmétique la mesure. Partons de 100 clients. Chacun invite une seule fois, et une invitation sur cinq amène un client. Le nombre de nouveaux clients par client s’appelle **k**. Changez le nombre d’invitations réellement envoyées.`,
      ], visual: 'vagues', after: [
        `**Avec 1 invitation par client,** k = 0,2 et le total s’arrête à 125 clients après cinq vagues. **Avec 2 :** 166. **Avec 3 :** 238. **Avec 4 :** 369. **Avec 5,** k = 1,0 et le total atteint 600.`,
        `**En dessous de 1, chaque vague est plus petite que la précédente.** Avec 3 invitations, elles amènent 60, 36, 22, 13 puis 8 personnes. Ces nombres sont arrondis : leur somme avec les 100 du départ donne 239, et le total exact arrondi est 238. Le programme s’éteint de lui-même. C’est une aide, pas un moteur.`,
        `**La courbe réelle est plus basse que celle-ci.** Les amis d’une même personne se connaissent : ils reçoivent la même invitation deux fois, et une seule compte.`,
        `**Mesurez votre propre k** au lieu de recopier celui d’un autre : les nouveaux clients venus d’une invitation pendant un mois, divisés par les clients qui pouvaient inviter ce mois-là. Comptez des commandes livrées, jamais des inscriptions.`,
      ] },
      { heading: 'Ce que l’ami voit en premier', body: [
        `Derrière le lien de parrainage, il y a une page. L’ami y arrive depuis une conversation, debout, avec peu d’attention. La page répond à quatre questions, dans cet ordre.`,
      ], preOrdered: [
        `**Qui m’invite ?** Un prénom ou un surnom, choisi par le parrain. Jamais son numéro.`,
        `**Qu’est-ce que je reçois ?** Une ligne, avec sa condition.`,
        `**Comment cela marche-t-il ?** Trois étapes : installer, entrer le code, commander.`,
        `**Et mon ami, que reçoit-il ?** Une ligne aussi.`,
      ], after: [
        `**Pas de formulaire de douze champs.** Un numéro de téléphone suffit pour ouvrir un compte ; l’adresse viendra avec la première commande. Le code reste affiché en grand, avec un bouton pour le copier.`,
        `Les règles d’une bonne page d’arrivée sont dans [la landing page](${L.landing}).`,
      ] },
      { heading: 'Qui a invité qui ? Le nom qui se perd', body: [
        `Un ami touche le lien. La boutique d’applications s’ouvre. Il installe, il ouvre l’application, et celle-ci ne sait plus d’où il vient. Entre le lien et la première ouverture, le nom du parrain est tombé.`,
        `Prenons 100 personnes invitées, construites pour l’exemple. Elles arrivent par cinq chemins, et il faut un moyen pour chacun. Cochez-les.`,
      ], visual: 'chemins', after: [
        `**18 ont déjà l’application.** Un lien l’ouvre directement au bon écran, avec le code. C’est le rôle d’App Links et d’Universal Links.`,
        `**44 installent depuis Google Play,** en passant par le lien. Le code voyage dans le lien, et l’application le lit à sa première ouverture.`,
        `**20 installent sur un iPhone.** La page d’invitation montre le code avant d’envoyer vers la boutique, et l’inscription a un champ « code de parrainage ».`,
        `**10 ont entendu le code,** au téléphone ou à un comptoir. Il doit être court et se dire à voix haute.`,
        `**8 se sont inscrites trop vite,** sans code. Elles peuvent l’ajouter jusqu’à leur première commande.`,
        `**Le lien direct seul garde 18 noms sur 100.** Avec Google Play, 62. Avec les cinq moyens, 100, et c’est le plafond de cet exemple construit. Dans la réalité, il en manquera encore. Prévoyez donc une demande « Quelqu’un m’a invité », à laquelle une personne répond.`,
      ] },
      { heading: 'Ce que Google et Apple décrivent pour les liens', body: [
        `Trois faits utiles à votre équipe technique, lus le 1er janvier 2027.`,
      ], list: [
        `**Google Play Install Referrer** donne à l’application [l’adresse de provenance de l’installation](${L.playlib}), l’heure du clic et l’heure où l’installation a commencé. L’information reste disponible 90 jours. Google conseille de la lire une seule fois, à la première ouverture.`,
        `**Universal Links, sur iPhone :** [si l’application n’est pas installée](${L.ulinks}), le lien s’ouvre dans le navigateur. Votre site doit donc montrer une page utile à cette adresse : celle de l’invitation.`,
        `**App Links et Universal Links** s’appuient sur une association vérifiée entre votre site et votre application. C’est une raison de plus d’avoir le domaine à votre nom.`,
      ], after: [
        `**L’essai à demander :** un téléphone Android et un iPhone, sans l’application. Touchez le lien, installez, ouvrez. Le nom du parrain est-il là ? Recommencez avec l’application déjà installée.`,
      ] },
      { heading: 'Un code de parrainage que l’on peut dire', body: [
        `Un code se lit sur un écran, mais il se dicte aussi, dans un taxi ou au comptoir.`,
      ], list: [
        `**Un mot court, puis deux chiffres :** SALAM24, pour l’exemple. Un mot se retient mieux qu’une suite de lettres.`,
        `**Ni O ni 0, ni I ni 1,** dans le mot comme dans les chiffres.`,
        `**Avec 200 mots et 64 fins possibles** (8 × 8 = 64, les chiffres de 2 à 9), vous avez 12 800 codes.`,
        `**Majuscules, minuscules et espaces :** l’application les accepte toutes. « salam 24 » vaut SALAM24.`,
        `**Une erreur de frappe reçoit une réponse,** pas un silence : « Ce code n’existe pas. Vérifiez les deux derniers chiffres. »`,
      ], after: [
        `**Le code n’est pas un secret.** Il ne donne accès à rien. L’entrée dans le compte se fait par un autre code, à usage unique, envoyé au téléphone : voyez [la connexion par numéro](${L.otp}).`,
      ] },
      { heading: 'Combien de récompenses par parrain ?', body: [
        `Dans l’exemple, 61 parrains ont amené les 97 clients : 40 en ont amené 1, 14 en ont amené 2, 5 en ont amené 3, et 2 en ont amené 7. Le compte : 40 × 1 + 14 × 2 + 5 × 3 + 2 × 7 = 97. Un plafond limite les récompenses par parrain et par mois. Déplacez-le.`,
      ], visual: 'plafond', after: [
        `**Plafond de 1 :** 61 récompenses, et 21 parrains arrêtés. **De 2 :** 82, et 7 arrêtés. **De 3 :** 89, et 2 arrêtés. **De 5 :** 93, et toujours 2. **De 10 :** 97, et personne.`,
        `**Le plafond limite aussi un faux parrain** qui aurait passé les autres contrôles : il emporte 1, 2, 3, 5 ou 10 récompenses par mois, pas davantage. Dans la scène, sans plafond, il en a emporté 41.`,
        `**Trois est un bon départ pour cette entreprise.** 59 parrains sur 61 ne rencontrent jamais le plafond.`,
        `**Et les deux personnes qui amènent 7 clients ?** Ce n’est plus un client qui invite un ami. Appelez-les, remerciez-les, et proposez autre chose : un accord d’ambassadeur, écrit, avec ses propres règles.`,
      ] },
      { heading: 'Trier les faux comptes sans refuser la famille', body: [
        `Un faux compte est un compte ouvert pour la récompense, sans personne nouvelle derrière. L’exemple en a 41. Il a aussi 97 vrais clients, dont 16 habitent à l’adresse de leur parrain. Parmi ces 16, 6 utilisent en plus un téléphone déjà utilisé par quelqu’un de la famille. Choisissez une règle.`,
      ], visual: 'tri', after: [
        `**Refuser la même adresse :** 38 faux comptes arrêtés sur 41, et 16 vrais clients refusés. Trois faux comptes avaient donné une autre adresse.`,
        `**Refuser le même téléphone :** les 41 sont arrêtés, et 6 vrais clients avec eux. Une mère et son fils partagent un téléphone : ils lisent un refus.`,
        `**Un numéro vérifié par compte :** 32 arrêtés, aucun vrai client refusé. Neuf faux comptes avaient leur propre numéro.`,
        `**Livraison d’abord, puis une personne lit :** les 41 sont arrêtés, car aucun n’a reçu de commande. Aucun vrai client n’est refusé. Il reste **7 cas à lire** : les 6 téléphones partagés, et 1 compte ouvert à la même adresse quelques minutes après l’invitation.`,
        `**Sept cas en trois semaines se lisent en peu de temps.** La personne qui lit écrit sa décision et sa raison. En cas de doute, donnez la récompense : un bon client refusé à tort ne reviendra peut-être pas.`,
        `**Les signaux se combinent.** Un numéro vérifié et une commande livrée vont bien ensemble. Une adresse partagée, à elle seule, ne prouve rien.`,
      ] },
      { heading: 'Les signaux que les plateformes permettent', body: [
        `Reconnaître un téléphone sans identifier son propriétaire : Apple et Google décrivent chacun un moyen limité. Pages lues le 1er janvier 2027.`,
      ], list: [
        `**DeviceCheck, chez Apple,** garde [deux chiffres binaires par appareil](${L.devcheck}). Apple donne justement l’exemple d’un appareil qui a déjà profité d’une offre promotionnelle.`,
        `**Device recall, chez Google Play,** permet à une application de [retrouver des données limitées sur un appareil](${L.recall}), même après une réinitialisation. Google cite l’exemple d’un essai gratuit déjà utilisé. La fonction est en bêta et réservée aux applications qui remplissent des conditions, dont l’usage de la facturation de Google Play.`,
        `**Ne collectez pas l’IMEI.** La documentation d’Android recommande [d’éviter les identifiants matériels](${L.devid}).`,
      ], after: [
        `**Aucune mesure n’élimine toute la fraude.** Apple l’écrit en substance sur sa propre page. Ces signaux servent à choisir les cas à lire, pas à condamner quelqu’un. Et le contrôle se fait sur le serveur, jamais dans l’application seule : voyez [la sécurité d’une application](${L.secu}).`,
      ] },
      { heading: 'Récompensez une commande livrée, jamais une étoile', body: [
        `L’idée revient vite en réunion : « Donnons aussi une récompense pour un avis. » Lisez d’abord les règles des boutiques, comme nous l’avons fait le 1er janvier 2027.`,
      ], list: [
        `**Google Play** interdit [les notes et les avis obtenus contre une récompense](${L.playratings}), ainsi que les applications dont la fonction principale est d’inciter à installer d’autres applications.`,
        `**Apple,** au point 3.2.2 (x) de [ses règles](${L.asrules}), dit qu’une application ne doit pas obliger les gens à la noter, à écrire un avis ou à télécharger d’autres applications pour accéder à ses fonctions.`,
      ], after: [
        `**Gardez les deux écrans séparés.** L’invitation d’un côté, la demande d’avis de l’autre, sans récompense. Aucun développeur ne peut promettre l’acceptation par une boutique ; la préparation du dépôt est décrite dans [la publication d’une application](${L.publier}).`,
      ] },
      { heading: 'Ce que le parrain voit, et ce qu’il ne voit pas', body: [
        `Inviter un ami ne donne pas le droit de suivre ses achats.`,
      ], list: [
        `**Il voit :** un prénom ou un surnom, un statut, une date.`,
        `**Il ne voit pas :** ce que l’ami a commandé, son adresse, son montant, ni pourquoi un cas est en lecture.`,
        `**L’ami lit, à l’inscription :** « La personne qui vous a invité saura que votre première commande est arrivée. Elle ne verra pas ce que vous achetez. »`,
        `**L’application n’ouvre pas le carnet d’adresses.** Elle prépare un message ; le client choisit à qui l’envoyer, depuis sa propre messagerie.`,
        `**L’application n’écrit jamais à un contact** au nom du client. Une personne qui reçoit un message qu’elle n’a pas demandé se souvient de votre nom.`,
      ], after: [
        `Conséquence : l’application compte les touches sur « Partager », pas les messages envoyés. Le tableau de bord doit le dire.`,
      ] },
      { heading: 'Le message à partager', body: [
        `Il est écrit une fois, et le parrain peut le modifier avant l’envoi. Voici des textes construits pour l’exemple.`,
      ], list: [
        `**Dans une conversation :** « Je commande mes courses avec cette application. Avec mon code SALAM24, ta première livraison est gratuite, et j’en reçois une aussi. » Le lien suit.`,
        `**Par SMS, plus court :** « Mon code pour tes courses : SALAM24. Une livraison gratuite pour toi, une pour moi. »`,
        `**En darija :** « جرّبت هاد التطبيق وعجبني. كي تسجّل، دير الكود تاعي. » (J’ai essayé cette application et elle m’a plu. Quand tu t’inscris, mets mon code.)`,
        `**À voix haute :** « Salam, vingt-quatre. »`,
      ], after: [
        `**Le message dit ce que chacun reçoit.** Ces textes supposent un programme où les deux reçoivent une récompense ; adaptez-les au vôtre. Faites relire la version en darija par deux personnes de villes différentes.`,
      ] },
      { heading: 'Un journal : des lignes que l’on ajoute', body: [
        `Derrière l’écran, le plus important est un journal. Chaque événement y est une ligne. Une ligne ne s’efface pas et ne se modifie pas.`,
      ], list: [
        `**La date et l’heure.**`,
        `**L’événement :** inscription, commande passée, commande livrée, commande retournée, récompense ajoutée, récompense annulée.`,
        `**Le parrain et le filleul,** par leur numéro de client.`,
        `**La commande,** quand il y en a une.`,
        `**La décision :** acceptée, à lire, refusée.`,
        `**Qui a décidé :** la règle, ou une personne.`,
        `**La raison,** en une phrase.`,
      ], after: [
        `**Le nombre de récompenses n’est écrit nulle part :** il se calcule en additionnant les lignes. Une commande retournée n’efface pas la récompense, elle ajoute une deuxième ligne qui l’annule. Ainsi, quand un client demande « où est passée ma livraison gratuite ? », la réponse se lit.`,
        `**Un même événement ne compte qu’une fois,** même si le réseau l’envoie deux fois. Votre équipe technique appelle cela l’idempotence ; le mécanisme est expliqué dans [l’application hors ligne](${L.horsligne}).`,
      ] },
      { heading: 'Un journal rempli, pour l’exemple', body: [
        `Deux semaines de décembre 2026, vues depuis un seul parrain, le client 0217. Tout est construit. La règle est celle de cette page : première commande livrée et payée, trois récompenses par mois au plus.`,
      ], list: [
        `**6 décembre :** inscription du filleul 0431. Aucune commande. Statut : inscrit.`,
        `**8 décembre :** le filleul 0431 passe la commande 5120. Statut : commande en route.`,
        `**9 décembre :** commande 5120 livrée et payée. Une récompense ajoutée. Décidé par : la règle.`,
        `**10 décembre :** inscription du filleul 0438, à la même adresse que le parrain, quatre minutes après l’invitation.`,
        `**12 décembre :** commande 5177 du filleul 0438, livrée et payée. Décision : à lire. Raison : même adresse, compte ouvert très vite.`,
        `**13 décembre :** cas lu. Une récompense ajoutée. Décidé par : service client. Raison : deux adultes du même foyer.`,
        `**15 décembre :** inscription du filleul 0452.`,
        `**16 décembre :** commande 5203 du filleul 0452, livrée et payée. Une récompense ajoutée. Décidé par : la règle.`,
        `**18 décembre :** commande 5203 retournée. Une récompense annulée par une deuxième ligne. Raison : retour.`,
        `**19 décembre :** inscription du filleul 0460. Aucune commande.`,
      ], after: [
        `**Le calcul :** trois récompenses ajoutées, une annulée, il en reste deux. Quatre filleuls, trois commandes livrées, dont une retournée. Une personne qui n’était pas là en décembre peut lire ces dix lignes et répondre au client 0217.`,
      ] },
      { heading: 'Le même journal, vide, à copier', body: [
        `Une feuille de calcul suffit pour le premier mois d’un essai. Une ligne par événement.`,
      ], list: [
        `**Date et heure :** …`,
        `**Événement :** …`,
        `**Parrain (numéro de client) :** …`,
        `**Filleul (numéro de client) :** …`,
        `**Commande, séance ou mois payé :** …`,
        `**Décision (acceptée, à lire, refusée) :** …`,
        `**Décidé par :** …`,
        `**Raison, en une phrase :** …`,
        `**Récompense (ajoutée, annulée, aucune) :** …`,
        `**Statut montré au parrain :** …`,
      ], after: [
        `Remplissez-la à la main pour vos vingt premières invitations. Les questions que vous vous poserez sont celles que votre logiciel devra trancher.`,
      ] },
      { heading: 'L’écran du lundi', body: [
        `Une page, lue en cinq minutes par la personne qui suit le programme. Voici celle de l’exemple, recalculée sur les trois semaines avec la règle corrigée : commande livrée et payée, trois récompenses par parrain au plus, cas douteux lus.`,
      ], list: [
        `**Touches sur « Partager » :** un nombre, avec la mention « messages non comptés ».`,
        `**Inscrits avec un code :** 412.`,
        `**Ont passé une commande :** 131.`,
        `**Ont reçu une commande :** 97.`,
        `**Récompenses données :** 89, au lieu de 412.`,
        `**Cas à lire :** 7.`,
        `**Parrains au plafond :** 2, à appeler.`,
      ], after: [
        `**Le grand chiffre en haut est celui des commandes livrées.** Si l’écran ouvre sur 412, l’équipe fêtera les inscriptions, et la scène recommencera.`,
      ] },
      { heading: 'Un seul niveau', body: [
        `Vous invitez quelqu’un, et cela s’arrête là. Rien ne part vers vous quand votre filleul invite à son tour : c’est lui, le parrain suivant, et la récompense lui revient.`,
        `Un programme à plusieurs niveaux récompense le recrutement au lieu de récompenser un client livré. Il rend aussi la règle impossible à écrire en une phrase. Si quelqu’un vous le propose, posez la question à une personne qualifiée avant d’aller plus loin.`,
      ] },
      { heading: 'Avant d’ouvrir : vos clients vous recommanderaient-ils ?', body: [
        `Un programme transporte ce que vos clients disent déjà. S’ils sont contents, il leur donne une occasion et une phrase. S’ils ne le sont pas, l’invitation leur rappelle une livraison en retard.`,
        `Posez la question à une centaine de clients avant de construire quoi que ce soit. La méthode est dans [la mesure de la satisfaction](${L.satisf}). Si les réponses parlent surtout de retards, mettez le temps et l’argent sur les retards. Le programme attendra.`,
      ] },
      { heading: 'Une première version : une ville, un mois', body: [
        `Une récompense, un fait, un plafond, une ville, un mois.`,
      ], list: [
        `**Dedans :** le code, la page d’invitation, le champ à l’inscription, l’ajout du code avant la première commande, les trois statuts, le journal, l’écran du lundi.`,
        `**Dehors, pour l’instant :** la deuxième récompense, les ambassadeurs, les badges, le classement des parrains, l’IA.`,
        `**Une personne nommée** qui lit les cas et répond aux demandes « Quelqu’un m’a invité ».`,
        `**Une date de fin,** écrite avant l’ouverture.`,
      ], after: [
        `Ces quatre lignes entrent dans [le cahier des charges](${L.cahier}), y compris ce qui reste dehors.`,
      ] },
      { heading: 'Arrêter le programme proprement', body: [
        `Un programme a une fin, et elle se prépare le premier jour.`,
      ], preOrdered: [
        `**Annoncez la date** dans l’application, deux semaines avant, sur l’écran même de l’invitation.`,
        `**Honorez ce qui est dû.** Un ami inscrit avant la date, livré après : la récompense part.`,
        `**Fixez la dernière livraison comptée,** par exemple trente jours après la fin.`,
        `**Laissez la page d’invitation en ligne.** Elle dit que le programme est terminé, et souhaite la bienvenue.`,
        `**Gardez le journal** le temps que votre conseil qualifié indiquera, puis effacez-le.`,
      ], after: [
        `Un bouton arrête les nouvelles invitations sans toucher aux récompenses déjà gagnées. Demandez à le voir.`,
      ] },
      { heading: 'Les erreurs à éviter', body: [
        `Neuf erreurs, et ce qui les évite.`,
      ], list: [
        `**Récompenser une inscription.** Récompensez un fait qui vous rapporte un client.`,
        `**Laisser le parrain sans nouvelles.** Trois statuts, avec leur date.`,
        `**Ne compter que sur le lien.** Affichez aussi un code, et un champ pour le saisir.`,
        `**Refuser toute adresse commune.** Faites lire ces cas.`,
        `**Écrire aux contacts du client.** Il envoie lui-même.`,
        `**Récompenser un avis.** Google Play l’interdit.`,
        `**Modifier un total à la main.** Ajoutez une ligne, avec une raison.`,
        `**Changer la règle en cours de route.** Fermez le programme, puis ouvrez-en un autre.`,
        `**Afficher un classement public des parrains.** Il attire ceux qui courent après la première place.`,
      ] },
      { heading: 'Que mesurer le premier mois ?', body: [
        `Ces nombres décrivent votre programme. Aucun n’est une promesse.`,
      ], list: [
        `**Commandes livrées à des personnes invitées,** et leur part dans les nouveaux clients.`,
        `**Deuxième commande :** combien de filleuls sont revenus, comparés aux autres nouveaux clients du même mois.`,
        `**Cas à lire,** et temps passé à les lire.`,
        `**Récompenses annulées,** avec leurs raisons.`,
        `**Demandes « Quelqu’un m’a invité » :** c’est la mesure des noms que l’application a perdus.`,
        `**Questions reçues par le service client** au sujet du programme. Si la même revient, la règle est mal écrite.`,
      ], after: [
        `Demandez aussi à vingt filleuls s’ils seraient venus sans l’invitation. Leur réponse ne prouve rien à elle seule, mais elle vous évite de tout attribuer au programme.`,
      ] },
      { heading: 'Douze phrases à mettre dans le cahier des charges', body: [
        `Chacune se vérifie par oui ou par non.`,
      ], preOrdered: [
        `Une récompense part après une commande livrée et payée, jamais après une inscription seule.`,
        `Le parrain voit, pour chaque invitation, un des trois statuts et sa date.`,
        `Une personne qui installe l’application depuis Google Play par le lien garde le nom de son parrain à la première ouverture.`,
        `Sur iPhone, la page d’invitation affiche le code avant le bouton de la boutique.`,
        `Un code de parrainage peut être ajouté jusqu’à la première commande, pas après.`,
        `Les liens d’invitation sont sur un domaine au nom de l’entreprise.`,
        `Un parrain ne reçoit pas plus de récompenses par mois que le plafond, et le plafond se modifie sans développeur.`,
        `Une adresse ou un téléphone partagé envoie le cas en lecture ; aucun refus automatique pour cette seule raison.`,
        `Chaque récompense est une ligne datée, avec sa raison ; une annulation est une nouvelle ligne.`,
        `Un même événement reçu deux fois ne donne qu’une récompense.`,
        `Le parrain ne voit ni les achats ni l’adresse de la personne invitée, et l’application ne lit pas le carnet d’adresses.`,
        `Le programme s’arrête à une date, et les récompenses dues avant cette date sont honorées.`,
      ] },
      { heading: 'Le recevoir en essayant de tricher', body: [
        `**Le meilleur essai de cette page :** demandez à un collègue d’ouvrir dix comptes sur un seul téléphone, devant vous, avec le même code. Combien de récompenses partent ? La bonne réponse est zéro, tant qu’aucune commande n’est livrée.`,
      ], list: [
        `**Passez une commande, puis annulez-la.** Le statut revient-il en arrière ? La récompense reste-t-elle à sa place ?`,
        `**Livrez, puis retournez la commande.** Cherchez la deuxième ligne dans le journal.`,
        `**Invitez une personne de votre foyer.** Elle ne doit pas lire un refus.`,
        `**Dictez le code au téléphone** à quelqu’un qui ne l’a jamais vu.`,
        `**Inscrivez-vous sans code,** puis ajoutez-le.`,
        `**Amenez quatre clients d’essai** avec un plafond de trois, et lisez le message affiché au quatrième.`,
        `**Fermez le programme,** puis touchez un ancien lien.`,
      ], after: [
        `Pour organiser la journée et noter les résultats, voyez [le cahier de recette](${L.recette}).`,
      ] },
      { heading: 'Douze situations : ce que fait l’application, ce que lit la personne', body: [
        `Pour chaque cas : l’action, puis la phrase affichée.`,
      ], list: [
        `**Le code est mal tapé.** Rien n’est enregistré. « Ce code n’existe pas. Vérifiez les deux derniers chiffres. »`,
        `**Le code est ajouté après la première commande.** Il est refusé, avec la règle. « Un code s’ajoute avant la première commande. »`,
        `**Deux personnes s’invitent l’une l’autre.** Seule la première invitation compte. « Vous êtes déjà client : invitez une personne nouvelle. »`,
        `**La commande est retournée.** Une deuxième ligne annule la récompense. « La commande a été retournée. La récompense est annulée. »`,
        `**Un frère à la même adresse.** Le cas part en lecture. « Nous vérifions cette invitation. Réponse affichée ici. »`,
        `**L’ami était déjà client.** L’invitation est close. « Cette personne est déjà cliente. Merci d’avoir pensé à elle. »`,
        `**Deux codes pour une personne.** Le premier code saisi est gardé. « Un code est déjà enregistré pour ce compte. »`,
        `**Le parrain a fermé son compte.** L’ami garde ce qui lui est promis. « Votre livraison gratuite reste valable. »`,
        `**Le programme a pris fin hier.** La page le dit. « Ce programme est terminé depuis hier. Bienvenue quand même. »`,
        `**Pas de réseau à l’inscription.** Le code reste sur le téléphone. « Code gardé. Il sera envoyé dès que le réseau revient. »`,
        `**Le numéro de téléphone a déjà un compte.** L’application propose d’y entrer. « Ce numéro a déjà un compte. Se connecter ? »`,
        `**Le plafond est atteint.** L’invitation est comptée, sans récompense. « Trois récompenses ce mois-ci. Merci. Le compteur repart le 1er du mois prochain. »`,
      ], after: [
        `Ces phrases se modifient sans développeur. Aucune n’accuse quelqu’un : la personne qui lit est un client.`,
      ] },
      { heading: 'Dix mots pour parler avec l’équipe technique', body: [
        `Une phrase pour chacun.`,
      ], list: [
        `**Code de parrainage (referral code) :** la suite courte qui désigne le parrain.`,
        `**Lien profond (deep link) :** un lien qui ouvre un écran précis d’une application.`,
        `**App Links :** les liens web vérifiés qui ouvrent directement une application Android.`,
        `**Universal Links :** leur équivalent chez Apple.`,
        `**Install referrer :** l’information que Google Play donne à l’application sur le lien qui a mené à l’installation.`,
        `**Attribution :** relier une inscription à l’invitation qui l’a amenée.`,
        `**Idempotence :** recevoir deux fois le même événement sans le compter deux fois.`,
        `**Journal (ledger) :** une suite de lignes que l’on ajoute et que l’on ne modifie pas.`,
        `**Facteur k (k-factor) :** le nombre de nouveaux clients amenés par client.`,
        `**Cohorte :** les clients arrivés pendant la même période, que l’on compare à une autre.`,
      ] },
      { heading: 'Ce que l’IA peut faire ici', body: [
        `Une aide limitée, et utile quand les cas deviennent nombreux.`,
      ], list: [
        `**Regrouper les comptes qui se ressemblent** et dire pourquoi, en une phrase : « huit comptes ouverts en dix minutes, avec des adresses presque identiques ».`,
        `**Classer les questions des clients** sur le programme, pour trouver la phrase mal écrite.`,
        `**Ne pas décider.** Une personne lit le groupe, décide et signe.`,
      ], after: [
        `**À mesurer avec vos propres cas :** donnez à l’assistant cinquante cas déjà jugés par votre équipe, et comptez ses erreurs, surtout les familles qu’il soupçonne. Avec sept cas en trois semaines, l’IA n’est pas nécessaire. Voyez [nos services d’IA](${L.ai}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application avec parrainage en Algérie', body: [
        `Cette page ne classe personne. Partez de listes avec leurs sources, gardez trois noms, et posez à chacun les mêmes questions.`,
      ], list: [
        `[Les entreprises de développement d’applications en Algérie, comparées](${L.topapp})`,
        `[Les entreprises de développement d’applications mobiles](${L.entapp})`,
        `[Le développement de logiciels sur mesure](${L.surmesure})`,
      ], after: [
        `Ces listes n’ont pas vérifié l’expérience de ces entreprises avec les programmes de parrainage. Six questions à poser à toutes, la nôtre comprise. **Demandez un écran ou un document, pas une promesse.**`,
      ], ordered: [
        `**« Dix comptes sur un téléphone : combien de récompenses partent ? »**`,
        `**« Sur un iPhone sans l’application, comment gardez-vous le nom du parrain ? »**`,
        `**« À qui appartient le domaine des liens d’invitation ? »**`,
        `**« Que lit une personne invitée qui habite chez son parrain ? »**`,
        `**« Montrez-nous l’annulation d’une récompense : où est la ligne ? »**`,
        `**« Pouvons-nous changer le plafond, les phrases et la date de fin sans vous ? »**`,
      ] },
      { heading: 'Symloop, et votre règle en une phrase', body: [
        `Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, y compris de l’IA privée sur les serveurs du client ou en Europe.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Les douze phrases de cette page peuvent y entrer telles quelles.`,
        `**Une démonstration toutes les deux semaines.** Venez-y avec un téléphone, et ouvrez dix comptes.`,
        `**Le code et les comptes au nom du client.** Pour toute autre règle, par exemple sur le domaine des liens, faites-la écrire dans le périmètre.`,
        `**Une note de 5.0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Apportez votre règle en une phrase, même avec des places vides. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur une application de parrainage', faq: [
        { q: 'Qu’est-ce qu’un programme de parrainage client ?', a: `Une règle qui récompense un client quand une personne qu’il a invitée devient cliente à son tour. Il faut trois choses : un moyen de savoir qui a invité qui, un fait qui déclenche la récompense, et un journal.` },
        { q: 'Quelle est la meilleure récompense ?', a: `Celle que vos clients utilisent déjà et que votre logiciel peut donner seul : une livraison, un cours, un mois, des points. Essayez-en une, mesurez les commandes livrées, puis comparez avec une autre.` },
        { q: 'Quand faut-il la donner ?', a: `Après un fait vérifiable. Pour une livraison, la première commande livrée et payée. Pour un abonnement, le premier mois payé. Montrez l’attente au parrain, avec une date.` },
        { q: 'Code de parrainage ou lien de parrainage ?', a: `Les deux. Le lien fait gagner du temps à la personne qui reçoit un message ; le code sert à celle qui l’a entendu, et quand le lien a perdu le nom du parrain.` },
        { q: 'Cela fonctionne-t-il sur iPhone ?', a: `Oui, avec une page qui montre le code avant l’installation et un champ à l’inscription. Si l’application est déjà installée, un lien universel l’ouvre directement.` },
        { q: 'Peut-on le faire sans application, sur un site ?', a: `Oui. Le lien ouvre votre site, le code est enregistré avec le compte ou la commande, et la règle est la même. C’est même plus court à construire, car il n’y a pas d’installation entre le lien et l’inscription.` },
        { q: 'Comment éviter les faux comptes ?', a: `Ne récompensez qu’après une livraison, vérifiez un numéro par compte, fixez un plafond, et faites lire les cas qui se ressemblent. N’annoncez pas à un client qu’il est suspect : dites que l’invitation est en vérification.` },
        { q: 'Est-ce la même chose que la fidélité ?', a: `Non. La fidélité récompense vos clients pour leurs propres achats ; le parrainage, pour une personne nouvelle. Les deux peuvent partager les mêmes points. Voyez [le programme de fidélité](${L.fidelite}).` },
        { q: 'Et que l’affiliation ?', a: `Non plus. Un affilié n’est pas forcément client : il fait connaître votre offre à un public et travaille avec un accord. Un parrain est un client qui parle à quelqu’un qu’il connaît.` },
        { q: 'Faut-il plusieurs niveaux ?', a: `Non. Un seul : vous invitez, votre ami est livré, et cela s’arrête là. Au-delà, demandez l’avis d’une personne qualifiée.` },
        { q: 'Peut-on l’ajouter à une application existante ?', a: `Oui, si l’application connaît l’événement qui déclenche la récompense. Vérifiez trois points : le champ à l’inscription, les liens vers la boutique, et la possibilité d’écrire dans un journal au moment de la livraison.` },
        { q: 'Par où commencer ?', a: `Par la règle en une phrase, puis par un essai avec vingt clients, une carte en papier et une feuille de calcul. Vous connaîtrez alors vos vrais cas difficiles avant de faire construire l’application de parrainage.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'La règle payait une inscription, et l’entreprise a obtenu des inscriptions.' },
      { after: 10, text: 'C’est une aide, pas un moteur.' },
      { after: 16, text: 'Une adresse partagée, à elle seule, ne prouve rien.' },
    ],
    cta: { eyebrow: 'Votre règle, vos liens, votre journal', title: 'Quel est le fait qui doit déclencher votre récompense ?', body: 'Envoyez-nous la règle en une phrase, ce que votre logiciel sait déjà d’une commande ou d’un abonnement, et l’adresse de vos liens d’invitation si vous en avez. Aucun nom de client. Symloop est une société de logiciels à Alger et à Sétif, avec plus de 100 projets livrés. Périmètre écrit avant de commencer, démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.fidelite, kind: 'Fidélité', name: 'Programme de fidélité : points, caisse, relance' },
      { href: L.satisf, kind: 'Clients', name: 'Mesurer la satisfaction client, une question à la fois' },
      { href: L.notif, kind: 'Messages', name: 'Notifications : quel canal pour quel message' },
      { href: L.landing, kind: 'Page', name: 'Landing page : du clic à la commande' },
      { href: L.publier, kind: 'Boutiques', name: 'Publier une application sur Google Play et l’App Store' },
      { href: L.topapp, kind: 'Liste sourcée', name: 'Entreprises de développement d’applications' },
    ] },
  },
  en: {
    kind: 'Delivery, shops, schools, gyms, SaaS, founders · Algeria · 2027',
    title: 'Referral program in Algeria (2027): 412 registrations, 97 customers, and the reward had already left',
    dek: 'A code to share and a counter are quick to build. What decides whether the program is worth it is the moment the reward leaves, and whether the application still knows who invited whom after the installation.',
    publishedAt: 'January 2027', readTime: '40 min read', author: 'Symloop', about: ['Referral program', 'Customer referral program', 'Referral app', 'Referral code', 'Referral link', 'Referral reward', 'End of Firebase Dynamic Links', 'Mobile app in Algeria'],
    intro: [
      `**Referral program: a code to share and a counter are quick to build; what decides whether the program is worth it is the moment the reward leaves.** The other half of the answer comes after the installation: does the application still know who invited whom?`,
      `This page is for the owner or the marketing manager of a company whose customers could bring others: delivery, shop, school, gym, health service, SaaS. It is also for the founder launching an app. No programming knowledge is needed.`,
      `**Are you looking for a code that will earn you a reward?** There is none on this page, and no offer. It explains how to have a program built, and what to check in it.`,
      `**Two words.** The **referrer** is the customer who invites. The **friend** is the person invited, even when that person is a cousin, a neighbour or a colleague.`,
      `**The examples are constructed:** the company, the three weeks, the 412 registrations, the 97 customers, the 41 accounts, the 100 people invited, the 61 referrers and the days of waiting. They show a mechanism and describe nobody. Two things are real: the facts taken from the pages cited, read on 1 January 2027, and the arithmetic of the waves. Those pages can change.`,
    ],
    sections: [
      { heading: 'Three weeks, 412 registrations', body: [
        `The scene is constructed for the example. A company that delivers groceries opens a referral program in its app, for three weeks. The reward is a free delivery.`,
      ], preOrdered: [
        `**The rule fits on one line:** one registration with your code, one reward for you.`,
        `**After three weeks, 412 registrations with a code.** The team is delighted.`,
        `**Then it counts the orders.** 97 of these people have received one.`,
        `**315 of the people registered have never had a delivered order,** and 412 rewards have left.`,
        `**The best referrer of the month has 41 friends:** 41 accounts opened on the same telephone, and 0 orders.`,
      ], after: [
        `**Nobody hacked anything.** The rule paid for a registration, and the company got registrations.`,
        `The 41 accounts are among the 315, and the 315 are among the 412. The other 97 are real customers, brought by people who invited someone close to them in good faith. The program exists for them.`,
      ] },
      { heading: 'The short answer, in nine decisions', body: [
        `Each one is explained below.`,
      ], list: [
        `**The program pays exactly what its rule says.** Write a fact that can be checked: order delivered and paid.`,
        `**The referrer sees where the invitation stands,** otherwise a later reward looks like a refusal.`,
        `**The referrer’s name is lost at the worst moment,** between the tap on the link and the first opening of the app. Plan several ways of keeping it.`,
        `**Two members of a family at the same address are good customers.** A clumsy rule refuses them first.`,
        `**A person reads the doubtful cases.** In our example, there are seven.`,
        `**One level only.** You invite someone, and it ends there.`,
        `**The app never reads the address book** and writes to nobody on the customer’s behalf.`,
        `**The referrer knows that the invitation worked,** never what the friend ordered.`,
        `**A program does not improve a service.** If customers are unhappy, it spreads the bad news faster.`,
      ], after: [
        `**What this page does not cover.** Points and visits to the till: [the loyalty program](${L.fidelite}). Asking customers whether they would recommend you: [measuring satisfaction](${L.satisf}). A balance to spend inside the app: [the electronic wallet](${L.wallet}). Selling more at each visit: [the average basket](${L.panier}).`,
      ] },
      { heading: 'Should you have one built? Three honest cases', body: [
        `Only one of the three cases calls for development.`,
      ], preOrdered: [
        `**A shop with regular customers.** A paper card to give to a friend, and one sentence at the till: “Who told you about us?” Write down the answer for a month.`,
        `**You already have an online shop.** Look first at the referral extension offered by your platform. Check one thing in it: can it wait for the delivery before giving the reward?`,
        `**Your own referral system.** It makes sense when the reward depends on a fact that only your software knows: a delivery, a lesson attended, a paid month. Or when you already have an app.`,
      ], after: [
        `The first case is also a good trial before the third. If nobody takes the paper card, ask yourself why before paying for a screen.`,
      ] },
      { heading: 'Do your invitation links use a service that stops on 11 January 2027?', body: [
        `If you already have an app, this check comes before everything else. Firebase Dynamic Links, a Google service, is used among other things to send a person to the right store, then to the right screen. Here is what [Google’s page about its end](${L.fdl}) says, read on 1 January 2027.`,
      ], list: [
        `**The service shuts down on 11 January 2027.** All its links stop working, on page.link addresses and on a domain of your own alike.`,
        `**A person who taps one of these links** gets an HTTP 404 error. The errors begin on that date and increase gradually, until every link is affected.`,
        `**To open an app that is already installed,** Google recommends App Links (Android) and Universal Links (iPhone).`,
        `**To follow a person through the installation,** you need another service, or the ways described further down.`,
      ], after: [
        `**To do today.** Search for page.link in your messages, your posters, your QR codes and the app’s code. Ask your technical team whether one of your domains goes through this service. Make the list, export it, replace each link.`,
        `**Are you reading this page after 11 January 2027?** Open an old invitation on a telephone. A 404 error gives you the answer.`,
        `**The lesson for later:** put your referral links on a domain that belongs to you, and that you can point somewhere else. A link printed on a grocery bag lives longer than a service.`,
      ] },
      { heading: 'When does the reward leave?', body: [
        `Back to the 412 registrations of the example. The same people, the same orders; only the moment the reward leaves changes. Choose it.`,
      ], visual: 'depart', after: [
        `**At registration:** 412 rewards, 315 of them for people who have never received an order. The referrer does not wait.`,
        `**When the first order is placed:** 131 rewards, 34 of them for orders cancelled, or refused at the door. Average wait: 2 days.`,
        `**When the first order is delivered and paid:** 97 rewards, all for real customers. Average wait: 4 days.`,
        `**When the second order is delivered:** 58 rewards. Average wait: 26 days. This last count was made two months after the end of the three weeks, to leave time for the second orders to arrive.`,
        `**The count is complete:** 281 people ordered nothing, 34 ordered but never received the order, 97 received it. 281 + 34 + 97 = 412.`,
        `**The later the moment, the safer it is, and the more it discourages.** For this company, this page defends the third. A school may choose the first paid month, a gym the fourth session. And under another rule, people would not have acted in the same way: these numbers compare rules, they predict nothing.`,
      ] },
      { heading: 'Three statuses, so that waiting does not look like a refusal', body: [
        `A reward that leaves later must be seen coming. The referrer’s “My invitations” screen needs three statuses.`,
      ], preOrdered: [
        `**Registered.** “Someone has registered with your code.”`,
        `**Order on its way.** “Their first order is being prepared.”`,
        `**Reward given.** “Their order has arrived. Your free delivery is ready.”`,
      ], after: [
        `**Each status has a date.** When nothing moves, the screen says why: “The reward leaves after the first order is delivered and paid.” That sentence saves a call to your customer service.`,
        `One message per invitation is enough, at the moment of the reward. To choose the channel, see [notifications](${L.notif}).`,
      ] },
      { heading: 'Write the rule in one sentence', body: [
        `If the rule does not fit in one sentence, the customer will not read it and the technical team will interpret it. Here is a template with blanks.`,
        `**“When [the person invited] has [fact that can be checked], [who receives] receives [reward], at most [number] times per [period], until [date].”**`,
        `The same one, filled in for our delivery company:`,
        `**“When a person invited has received and paid for a first order, the customer who invited them receives a free delivery, at most three times a month, until 31 March 2027.”**`,
      ], list: [
        `**A fact, not an intention.** “Becomes a customer” can be argued about. “Has received and paid for a first order” can be checked in the database.`,
        `**One person invited, one first order only.** A former customer who opens a second account is not a new person.`,
        `**A cap and a date from the start.** Added later, they look like a punishment.`,
      ], after: [
        `Have the conditions of the program read by a qualified person before you open it; this page gives no legal advice.`,
      ] },
      { heading: 'What three studies measured', body: [
        `Three articles from the Journal of Marketing. We read only their abstracts, on 1 January 2027. This research is not about companies in Algeria: it gives ideas to try, not a result to expect.`,
      ], list: [
        `**Schmitt, Skiera and Van den Bulte, 2011.** About 10,000 customers of a German bank, followed for almost three years. [Referred customers stayed more](${L.schmitt}) and were worth on average at least 16% more than comparable customers. The difference varied from one customer segment to another.`,
        `**Garnefeld and co-authors, 2013.** In a field experiment at a telephone operator, [the departure rate of the referrers themselves](${L.garnefeld}) fell from 19% to 7% within a year.`,
        `**Ryu and Feick, 2007.** In four experiments, [a reward makes recommending more likely](${L.ryu}), above all to distant acquaintances and for less strong brands. For close friends and strong brands, giving at least part of the reward to the person invited seems more effective.`,
      ], after: [
        `**What we take from them:** compare your referred customers with your other customers from the same period, and also look at whether the referrers stay. Your software can supply both measurements.`,
      ] },
      { heading: 'Who receives the reward?', body: [
        `Three possible answers. They do not tell the friend the same thing.`,
      ], list: [
        `**The referrer alone.** The arithmetic is short. The friend may wonder why the message came, if nobody says that the referrer gains from it.`,
        `**The friend alone.** The message becomes a gift. The referrer has only the pleasure of helping, and between close friends that can be enough.`,
        `**Both.** “A free delivery for you, one for me.” The message says everything. The company gives two rewards per new customer.`,
      ], after: [
        `**Try two answers, one after the other,** a month each, with the same rule for when the reward leaves. Compare delivered orders, not registrations. And always tell the friend what the referrer receives: they will find out anyway.`,
      ] },
      { heading: 'A reward that stays in your trade', body: [
        `The best reward is one your customers already use. It is also one your own software can give, with no transfer and no intermediary.`,
      ], list: [
        `**Delivery or shop:** a free delivery, an item added to the next order.`,
        `**School or gym:** a lesson, a session for two, a guest on a given day.`,
        `**SaaS:** a month, extra seats, a feature opened for a while.`,
        `**Health service:** first ask a qualified person whether a reward has a place in your activity. A word of thanks is a possible answer.`,
        `**If you already have points,** give points: the customer knows the screen. How they work is described in [the loyalty program](${L.fidelite}).`,
      ], after: [
        `**Three questions before choosing.** Can the customer use it this week? Does the team know how many it has given? What happens if it is never used?`,
      ] },
      { heading: 'Does a referral program grow by itself?', body: [
        `A customer invites others, who invite others. The idea is attractive, and arithmetic can measure it. Start with 100 customers. Each one invites only once, and one invitation in five brings a customer. The number of new customers per customer is called **k**. Change the number of invitations really sent.`,
      ], visual: 'vagues', after: [
        `**With 1 invitation per customer,** k = 0.2 and the total stops at 125 customers after five waves. **With 2:** 166. **With 3:** 238. **With 4:** 369. **With 5,** k = 1.0 and the total reaches 600.`,
        `**Below 1, each wave is smaller than the one before.** With 3 invitations, they bring 60, 36, 22, 13 and then 8 people. These numbers are rounded: added to the 100 at the start they make 239, while the exact total, rounded, is 238. The program dies down by itself. It is a help, not an engine.`,
        `**The real curve is lower than this one.** The friends of one person know each other: they receive the same invitation twice, and only one counts.`,
        `**Measure your own k** instead of copying someone else’s: the new customers who came from an invitation during a month, divided by the customers who could invite that month. Count delivered orders, never registrations.`,
      ] },
      { heading: 'What the friend sees first', body: [
        `Behind the referral link there is a page. The friend arrives there from a conversation, standing up, with little attention to spare. The page answers four questions, in this order.`,
      ], preOrdered: [
        `**Who is inviting me?** A first name or a nickname, chosen by the referrer. Never their number.`,
        `**What do I get?** One line, with its condition.`,
        `**How does it work?** Three steps: install, enter the code, order.`,
        `**And what does my friend get?** One line as well.`,
      ], after: [
        `**No form with twelve fields.** A telephone number is enough to open an account; the address will come with the first order. The code stays on the screen in large letters, with a button to copy it.`,
        `The rules of a good arrival page are in [the landing page](${L.landing}).`,
      ] },
      { heading: 'Who invited whom? The name that gets lost', body: [
        `A friend taps the link. The app store opens. They install, they open the app, and the app no longer knows where they came from. Between the link and the first opening, the referrer’s name has dropped out.`,
        `Take 100 people invited, constructed for the example. They arrive by five routes, and each route needs its own way of keeping the name. Tick them.`,
      ], visual: 'chemins', after: [
        `**18 already have the app.** A link opens it directly on the right screen, with the code. That is the role of App Links and Universal Links.`,
        `**44 install from Google Play,** through the link. The code travels in the link, and the app reads it when it is first opened.`,
        `**20 install on an iPhone.** The invitation page shows the code before sending them to the store, and the registration form has a “referral code” field.`,
        `**10 heard the code,** on the telephone or at a counter. It must be short, and one that can be said aloud.`,
        `**8 registered too fast,** without a code. They can add it until their first order.`,
        `**The direct link alone keeps 18 names out of 100.** With Google Play, 62. With the five ways, 100, and that is the ceiling of this constructed example. In real life, some will still be missing. So plan a “Someone invited me” request, answered by a person.`,
      ] },
      { heading: 'What Google and Apple describe for links', body: [
        `Three facts that are useful to your technical team, read on 1 January 2027.`,
      ], list: [
        `**Google Play Install Referrer** gives the app [the address the installation came from](${L.playlib}), the time of the click and the time the installation began. The information stays available for 90 days. Google advises reading it only once, at the first opening.`,
        `**Universal Links, on iPhone:** [if the app is not installed](${L.ulinks}), the link opens in the browser. So your site must show a useful page at that address: the invitation page.`,
        `**App Links and Universal Links** rest on a verified association between your site and your app. That is one more reason to have the domain in your name.`,
      ], after: [
        `**The test to ask for:** an Android phone and an iPhone, without the app. Tap the link, install, open. Is the referrer’s name there? Do it again with the app already installed.`,
      ] },
      { heading: 'A referral code that people can say', body: [
        `A code is read on a screen, but it is also dictated, in a taxi or at a counter.`,
      ], list: [
        `**A short word, then two digits:** SALAM24, for the example. A word stays in the memory better than a string of letters.`,
        `**No O and no 0, no I and no 1,** in the word or in the digits.`,
        `**With 200 words and 64 possible endings** (8 × 8 = 64, the digits from 2 to 9), you have 12,800 codes.`,
        `**Capitals, small letters and spaces:** the app accepts them all. “salam 24” counts as SALAM24.`,
        `**A typing mistake gets an answer,** not silence: “This code does not exist. Check the last two digits.”`,
      ], after: [
        `**The code is not a secret.** It gives access to nothing. People enter their account with another code, used once and sent to their telephone: see [sign-in by telephone number](${L.otp}).`,
      ] },
      { heading: 'How many rewards per referrer?', body: [
        `In the example, 61 referrers brought the 97 customers: 40 brought 1, 14 brought 2, 5 brought 3, and 2 brought 7. The count: 40 × 1 + 14 × 2 + 5 × 3 + 2 × 7 = 97. A cap limits the rewards per referrer and per month. Move it.`,
      ], visual: 'plafond', after: [
        `**Cap of 1:** 61 rewards, and 21 referrers stopped. **Of 2:** 82, and 7 stopped. **Of 3:** 89, and 2 stopped. **Of 5:** 93, and still 2. **Of 10:** 97, and nobody.`,
        `**The cap also limits a false referrer** who has passed the other checks: 1, 2, 3, 5 or 10 rewards a month, no more. In the scene, without a cap, one of them took 41.`,
        `**Three is a good start for this company.** 59 referrers out of 61 never meet the cap.`,
        `**And the two people who bring 7 customers?** This is no longer a customer inviting a friend. Call them, thank them, and propose something else: an ambassador agreement, in writing, with its own rules.`,
      ] },
      { heading: 'Sorting out false accounts without refusing the family', body: [
        `A false account is one opened for the reward, with no new person behind it. The example has 41 of them. It also has 97 real customers, 16 of whom live at their referrer’s address. Among these 16, 6 also use a telephone that someone in the family had already used. Choose a rule.`,
      ], visual: 'tri', after: [
        `**Refuse the same address:** 38 false accounts stopped out of 41, and 16 real customers refused. Three false accounts had given another address.`,
        `**Refuse the same telephone:** all 41 are stopped, and 6 real customers with them. A mother and son share a telephone: what they read is a refusal.`,
        `**One verified number per account:** 32 stopped, no real customer refused. Nine false accounts had a number of their own.`,
        `**Delivery first, then a person reads:** all 41 are stopped, because none of them received an order. No real customer is refused. There remain **7 cases to read**: the 6 shared telephones, and 1 account opened at the same address a few minutes after the invitation.`,
        `**Seven cases in three weeks take little time to read.** The person who reads them writes down the decision and the reason. When in doubt, give the reward: a good customer wrongly refused may not come back.`,
        `**Signals work together.** A verified number and a delivered order go well with each other. A shared address, by itself, proves nothing.`,
      ] },
      { heading: 'The signals the platforms allow', body: [
        `Recognising a telephone without identifying its owner: Apple and Google each describe a limited way of doing it. Pages read on 1 January 2027.`,
      ], list: [
        `**DeviceCheck, from Apple,** keeps [two binary digits per device](${L.devcheck}). Apple itself gives the example of a device that has already used a promotional offer.`,
        `**Device recall, from Google Play,** lets an app [recall limited data for a device](${L.recall}), even after a reset. Google cites the example of a free trial already redeemed. The feature is in beta and open only to apps that meet certain criteria, including the use of Google Play’s billing system.`,
        `**Do not collect the IMEI.** Android’s documentation recommends [avoiding hardware identifiers](${L.devid}).`,
      ], after: [
        `**No measure eliminates all fraud.** Apple says so, in substance, on its own page. These signals help to choose the cases to read, not to condemn anyone. And the check is made on the server, never in the app alone: see [the security of an application](${L.secu}).`,
      ] },
      { heading: 'Reward a delivered order, never a star', body: [
        `The idea soon comes up in a meeting: “Let’s give a reward for a review too.” First read the rules of the stores, as we did on 1 January 2027.`,
      ], list: [
        `**Google Play** prohibits [ratings and reviews obtained with an incentive](${L.playratings}), as well as apps whose main function is to encourage people to install other apps in return for a reward.`,
        `**Apple,** in point 3.2.2 (x) of [its guidelines](${L.asrules}), says that an app must not force people to rate it, review it or download other apps in order to access its functions.`,
      ], after: [
        `**Keep the two screens apart.** The invitation on one side, the request for a review on the other, with no reward. No developer can promise acceptance by a store; how to prepare the submission is described in [publishing an app](${L.publier}).`,
      ] },
      { heading: 'What the referrer sees, and does not see', body: [
        `Inviting a friend does not give anyone the right to follow their purchases.`,
      ], list: [
        `**The referrer sees:** a first name or a nickname, a status, a date.`,
        `**The referrer does not see:** what the friend ordered, their address, the amount, or why a case is being read.`,
        `**The friend reads, at registration:** “The person who invited you will know that your first order has arrived. They will not see what you buy.”`,
        `**The app does not open the address book.** It prepares a message; the customer chooses who to send it to, from their own messaging app.`,
        `**The app never writes to a contact** in the customer’s name. A person who receives a message they did not ask for remembers your name.`,
      ], after: [
        `One consequence: the app counts taps on “Share”, not messages sent. The dashboard must say so.`,
      ] },
      { heading: 'The message to share', body: [
        `It is written once, and the referrer can edit it before sending. Here are texts constructed for the example.`,
      ], list: [
        `**In a conversation:** “I order my groceries with this app. With my code SALAM24 your first delivery is free, and I get one too.” The link follows.`,
        `**By SMS, shorter:** “My code for your groceries: SALAM24. A free delivery for you, one for me.”`,
        `**In Darija:** “جرّبت هاد التطبيق وعجبني. كي تسجّل، دير الكود تاعي.” (I tried this app and I liked it. When you register, enter my code.)`,
        `**Aloud:** “Salam, twenty-four.”`,
      ], after: [
        `**The message says what each person receives.** These texts assume a program in which both receive a reward; adapt them to yours. Have the Darija version checked by two people from different towns.`,
      ] },
      { heading: 'A ledger: lines that are added', body: [
        `Behind the screen, the most important part is a ledger. Each event in it is one line. A line is never erased and never changed.`,
      ], list: [
        `**The date and time.**`,
        `**The event:** registration, order placed, order delivered, order returned, reward added, reward cancelled.`,
        `**The referrer and the friend,** by their customer number.`,
        `**The order,** when there is one.`,
        `**The decision:** accepted, to read, refused.`,
        `**Who decided:** the rule, or a person.`,
        `**The reason,** in one sentence.`,
      ], after: [
        `**The number of rewards is not stored anywhere:** it is worked out by adding up the lines. A returned order does not erase the reward, it adds a second line that cancels it. So when a customer asks “where has my free delivery gone?”, the answer can be read.`,
        `**One event counts only once,** even if the network sends it twice. Your technical team calls this idempotence; the mechanism is explained in [the offline application](${L.horsligne}).`,
      ] },
      { heading: 'A ledger filled in, for the example', body: [
        `Two weeks of December 2026, seen from a single referrer, customer 0217. Everything is constructed. The rule is the one on this page: first order delivered and paid, three rewards a month at most.`,
      ], list: [
        `**6 December:** friend 0431 registers. No order. Status: registered.`,
        `**8 December:** friend 0431 places order 5120. Status: order on its way.`,
        `**9 December:** order 5120 delivered and paid. One reward added. Decided by: the rule.`,
        `**10 December:** friend 0438 registers, at the same address as the referrer, four minutes after the invitation.`,
        `**12 December:** order 5177 from friend 0438, delivered and paid. Decision: to read. Reason: same address, account opened very quickly.`,
        `**13 December:** case read. One reward added. Decided by: customer service. Reason: two adults in the same home.`,
        `**15 December:** friend 0452 registers.`,
        `**16 December:** order 5203 from friend 0452, delivered and paid. One reward added. Decided by: the rule.`,
        `**18 December:** order 5203 returned. One reward cancelled by a second line. Reason: return.`,
        `**19 December:** friend 0460 registers. No order.`,
      ], after: [
        `**The sum:** three rewards added, one cancelled, two remain. Four friends, three delivered orders, one of them returned. Someone who was not there in December can read these ten lines and answer customer 0217.`,
      ] },
      { heading: 'The same ledger, empty, to copy', body: [
        `A spreadsheet is enough for the first month of a trial. One line per event.`,
      ], list: [
        `**Date and time:** …`,
        `**Event:** …`,
        `**Referrer (customer number):** …`,
        `**Friend (customer number):** …`,
        `**Order, session or paid month:** …`,
        `**Decision (accepted, to read, refused):** …`,
        `**Decided by:** …`,
        `**Reason, in one sentence:** …`,
        `**Reward (added, cancelled, none):** …`,
        `**Status shown to the referrer:** …`,
      ], after: [
        `Fill it in by hand for your first twenty invitations. The questions you ask yourself are the ones your software will have to settle.`,
      ] },
      { heading: 'The Monday screen', body: [
        `One page, read in five minutes by the person who follows the program. Here is the one for the example, worked out again for the three weeks with the corrected rule: order delivered and paid, three rewards per referrer at most, doubtful cases read.`,
      ], list: [
        `**Taps on “Share”:** a number, with the words “messages not counted”.`,
        `**Registered with a code:** 412.`,
        `**Placed an order:** 131.`,
        `**Received an order:** 97.`,
        `**Rewards given:** 89, instead of 412.`,
        `**Cases to read:** 7.`,
        `**Referrers at the cap:** 2, to be called.`,
      ], after: [
        `**The large number at the top is the delivered orders.** If the screen opens on 412, the team will celebrate registrations, and the scene will start again.`,
      ] },
      { heading: 'One level only', body: [
        `You invite someone, and it ends there. Nothing comes to you when your friend invites someone in turn: your friend is then the referrer, and the reward is theirs.`,
        `A program with several levels rewards recruitment instead of rewarding a customer who received an order. It also makes the rule impossible to write in one sentence. If someone suggests it to you, ask a qualified person before going any further.`,
      ] },
      { heading: 'Before you open: would your customers recommend you?', body: [
        `A program carries what your customers already say. If they are happy, it gives them an occasion and a sentence. If they are not, the invitation reminds them of a late delivery.`,
        `Put the question to a hundred or so customers before you have anything built. The method is in [measuring satisfaction](${L.satisf}). If the answers are mainly about delays, spend the time and the money on the delays. The program will wait.`,
      ] },
      { heading: 'A first version: one town, one month', body: [
        `One reward, one fact, one cap, one town, one month.`,
      ], list: [
        `**In:** the code, the invitation page, the field at registration, adding the code before the first order, the three statuses, the ledger, the Monday screen.`,
        `**Out, for now:** the second reward, ambassadors, badges, a ranking of referrers, AI.`,
        `**One named person** who reads the cases and answers the “Someone invited me” requests.`,
        `**An end date,** written down before the opening.`,
      ], after: [
        `These four lines go into [the specification](${L.cahier}), including what stays out.`,
      ] },
      { heading: 'Closing the program properly', body: [
        `A program has an end, and the end is prepared on the first day.`,
      ], preOrdered: [
        `**Give the date** in the app, two weeks ahead, on the invitation screen itself.`,
        `**Honour what is due.** A friend who registered before the date and received the first order after it: the reward leaves.`,
        `**Set the last delivery that counts,** for instance thirty days after the end.`,
        `**Leave the invitation page online.** It says that the program has ended, and welcomes the visitor.`,
        `**Keep the ledger** for as long as your qualified adviser tells you, then erase it.`,
      ], after: [
        `One button stops new invitations without touching rewards already earned. Ask to see it.`,
      ] },
      { heading: 'Mistakes to avoid', body: [
        `Nine mistakes, and what prevents them.`,
      ], list: [
        `**Rewarding a registration.** Reward a fact that brings you a customer.`,
        `**Leaving the referrer without news.** Three statuses, with their dates.`,
        `**Relying on the link only.** Show a code as well, and a field to enter it.`,
        `**Refusing every shared address.** Have those cases read.`,
        `**Writing to the customer’s contacts.** The customer does the sending.`,
        `**Rewarding a review.** Google Play prohibits it.`,
        `**Changing a total by hand.** Add a line, with a reason.`,
        `**Changing the rule halfway through.** Close the program, then open another.`,
        `**Publishing a ranking of referrers.** It attracts people who are after first place.`,
      ] },
      { heading: 'What should you measure in the first month?', body: [
        `These numbers describe your program. None of them is a promise.`,
      ], list: [
        `**Orders delivered to people who were invited,** and their share of new customers.`,
        `**Second order:** how many friends came back, compared with the other new customers of the same month.`,
        `**Cases to read,** and the time spent reading them.`,
        `**Rewards cancelled,** with their reasons.`,
        `**“Someone invited me” requests:** they measure the names the app has lost.`,
        `**Questions received by customer service** about the program. If the same one keeps coming, the rule is badly written.`,
      ], after: [
        `Also ask twenty friends whether they would have come without the invitation. Their answer proves nothing by itself, but it keeps you from crediting everything to the program.`,
      ] },
      { heading: 'Twelve sentences for the specification', body: [
        `Each one can be checked with a yes or a no.`,
      ], preOrdered: [
        `A reward leaves after an order is delivered and paid, never after a registration alone.`,
        `For each invitation, the referrer sees one of the three statuses and its date.`,
        `A person who installs the app from Google Play through the link still has their referrer’s name at the first opening.`,
        `On iPhone, the invitation page shows the code before the store button.`,
        `A referral code can be added until the first order, not after it.`,
        `The invitation links are on a domain in the company’s name.`,
        `A referrer receives no more rewards a month than the cap, and the cap can be changed without a developer.`,
        `A shared address or telephone sends the case to be read; there is no automatic refusal for that reason alone.`,
        `Each reward is a dated line, with its reason; a cancellation is a new line.`,
        `The same event received twice gives only one reward.`,
        `The referrer sees neither the purchases nor the address of the person invited, and the app does not read the address book.`,
        `The program stops on a date, and the rewards due before that date are honoured.`,
      ] },
      { heading: 'Accept it by trying to cheat', body: [
        `**The best test on this page:** ask a colleague to open ten accounts on one telephone, in front of you, with the same code. How many rewards leave? The right answer is zero, as long as no order has been delivered.`,
      ], list: [
        `**Place an order, then cancel it.** Does the status go back? Does the reward stay where it is?`,
        `**Deliver, then return the order.** Look for the second line in the ledger.`,
        `**Invite someone from your own home.** What they read must not be a refusal.`,
        `**Dictate the code over the telephone** to someone who has never seen it.`,
        `**Register without a code,** then add it.`,
        `**Bring four test customers** with a cap of three, and read the message shown for the fourth.`,
        `**Close the program,** then tap an old link.`,
      ], after: [
        `To organise the day and record the results, see [the acceptance test plan](${L.recette}).`,
      ] },
      { heading: 'Twelve situations: what the app does, what the person reads', body: [
        `For each case: the action, then the sentence shown.`,
      ], list: [
        `**The code is mistyped.** Nothing is saved. “This code does not exist. Check the last two digits.”`,
        `**The code is added after the first order.** It is refused, with the rule. “A code can be added before the first order.”`,
        `**Two people invite each other.** Only the first invitation counts. “You are already a customer: invite someone new.”`,
        `**The order is returned.** A second line cancels the reward. “The order was returned. The reward is cancelled.”`,
        `**A brother at the same address.** The case is sent to be read. “We are checking this invitation. The answer will appear here.”`,
        `**The friend was already a customer.** The invitation is closed. “This person is already a customer. Thank you for thinking of them.”`,
        `**Two codes for one person.** The first code entered is kept. “A code is already saved for this account.”`,
        `**The referrer has closed their account.** The friend keeps what was promised. “Your free delivery is still valid.”`,
        `**The program ended yesterday.** The page says so. “This program ended yesterday. You are still welcome.”`,
        `**No network at registration.** The code stays on the telephone. “Code saved. It will be sent as soon as the network is back.”`,
        `**The telephone number already has an account.** The app offers to open it. “This number already has an account. Sign in?”`,
        `**The cap is reached.** The invitation is counted, without a reward. “Three rewards this month. Thank you. The counter starts again on the 1st of next month.”`,
      ], after: [
        `These sentences can be changed without a developer. None of them accuses anyone: the person reading is a customer.`,
      ] },
      { heading: 'Ten terms for talking to the technical team', body: [
        `One sentence for each.`,
      ], list: [
        `**Referral code:** the short string that points to the referrer.`,
        `**Deep link:** a link that opens a precise screen of an app.`,
        `**App Links:** the verified web links that open an Android app directly.`,
        `**Universal Links:** their equivalent at Apple.`,
        `**Install referrer:** what Google Play tells the app about the link that led to the installation.`,
        `**Attribution:** connecting a registration to the invitation that brought it.`,
        `**Idempotence:** receiving the same event twice without counting it twice.`,
        `**Ledger:** a series of lines that are added and never changed.`,
        `**K-factor:** the number of new customers brought per customer.`,
        `**Cohort:** the customers who arrived in the same period, compared with another group.`,
      ] },
      { heading: 'What AI can do here', body: [
        `A limited help, and a useful one when the cases become numerous.`,
      ], list: [
        `**Group the accounts that look alike** and say why, in one sentence: “eight accounts opened in ten minutes, with almost identical addresses”.`,
        `**Sort the customers’ questions** about the program, to find the sentence that is badly written.`,
        `**Not decide.** A person reads the group, decides and signs.`,
      ], after: [
        `**To be measured with your own cases:** give the assistant fifty cases your team has already judged, and count its errors, above all the families it suspects. With seven cases in three weeks, AI is not needed. See [our AI services](${L.ai}).`,
      ] },
      { heading: 'The best companies to build an app with a referral program in Algeria', body: [
        `This page ranks nobody. Start from lists that show their sources, keep three names, and ask each of them the same questions.`,
      ], list: [
        `[App development companies in Algeria, compared](${L.topapp})`,
        `[Mobile app development companies](${L.entapp})`,
        `[Custom software development](${L.surmesure})`,
      ], after: [
        `These lists did not check these companies’ experience with referral programs. Six questions to ask all of them, ours included. **Ask for a screen or a document, not a promise.**`,
      ], ordered: [
        `**“Ten accounts on one telephone: how many rewards leave?”**`,
        `**“On an iPhone without the app, how do you keep the referrer’s name?”**`,
        `**“Who owns the domain of the invitation links?”**`,
        `**“What does an invited person read if they live with their referrer?”**`,
        `**“Show us a cancelled reward: where is the line?”**`,
        `**“Can we change the cap, the sentences and the end date without you?”**`,
      ] },
      { heading: 'Symloop, and your rule in one sentence', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
      ], list: [
        `**A written scope before starting.** The twelve sentences on this page can go into it as they are.`,
        `**A demo every two weeks.** Come with a telephone, and open ten accounts.`,
        `**Code and accounts in the client’s name.** For any other rule, about the domain of the links for instance, have it written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Bring your rule in one sentence, even with blanks in it. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about a referral app', faq: [
        { q: 'What is a customer referral program?', a: `A rule that rewards a customer when a person they invited becomes a customer too. It needs three things: a way of knowing who invited whom, a fact that triggers the reward, and a ledger.` },
        { q: 'What is the best reward?', a: `One your customers already use and your software can give by itself: a delivery, a lesson, a month, points. Try one, measure the delivered orders, then compare it with another.` },
        { q: 'When should it be given?', a: `After a fact that can be checked. For a delivery company, the first order delivered and paid. For a subscription, the first paid month. Show the referrer that the reward is waiting, with a date.` },
        { q: 'Referral code or referral link?', a: `Both. The link saves time for the person who receives a message; the code is for the person who heard it, and for when the link has lost the referrer’s name.` },
        { q: 'Does it work on iPhone?', a: `Yes, with a page that shows the code before the installation and a field at registration. If the app is already installed, a universal link opens it directly.` },
        { q: 'Can it be done without an app, on a website?', a: `Yes. The link opens your site, the code is saved with the account or the order, and the rule is the same. It is even shorter to build, because there is no installation between the link and the registration.` },
        { q: 'How can false accounts be avoided?', a: `Reward only after a delivery, verify one number per account, set a cap, and have the cases that look alike read. Do not tell customers that they are suspected: say that the invitation is being checked.` },
        { q: 'Is it the same as loyalty?', a: `No. Loyalty rewards your customers for their own purchases; referral rewards them for a new person. The two can share the same points. See [the loyalty program](${L.fidelite}).` },
        { q: 'And the same as affiliation?', a: `No again. An affiliate is not necessarily a customer: they present your offer to an audience and work under an agreement. A referrer is a customer talking to someone they know.` },
        { q: 'Are several levels needed?', a: `No. One: you invite, your friend’s order is delivered, and it ends there. For anything beyond that, ask a qualified person.` },
        { q: 'Can it be added to an existing app?', a: `Yes, if the app knows the event that triggers the reward. Check three points: the field at registration, the links to the store, and whether a line can be written in a ledger at the moment of delivery.` },
        { q: 'Where should we begin?', a: `With the rule in one sentence, then a trial with twenty customers, a paper card and a spreadsheet. You will then know your real difficult cases before having the referral app built.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The rule paid for a registration, and the company got registrations.' },
      { after: 10, text: 'It is a help, not an engine.' },
      { after: 16, text: 'A shared address, by itself, proves nothing.' },
    ],
    cta: { eyebrow: 'Your rule, your links, your ledger', title: 'Which fact should trigger your reward?', body: 'Send us the rule in one sentence, what your software already knows about an order or a subscription, and the address of your invitation links if you have any. No customer names. Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.fidelite, kind: 'Loyalty', name: 'Loyalty program: points, till, reminders' },
      { href: L.satisf, kind: 'Customers', name: 'Measuring customer satisfaction, one question at a time' },
      { href: L.notif, kind: 'Messages', name: 'Notifications: which channel for which message' },
      { href: L.landing, kind: 'Page', name: 'Landing page: from the click to the order' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app on Google Play and the App Store' },
      { href: L.topapp, kind: 'Sourced list', name: 'App development companies' },
    ] },
  },
  ar: {
    kind: 'التوصيل، والمتاجر، والمدارس، وقاعات الرياضة، وخدمات SaaS، وأصحاب المشاريع · الجزائر · 2027',
    title: 'برنامج الإحالة في الجزائر (2027): 412 مسجلاً، و97 زبوناً، والمكافأة خرجت قبل ذلك',
    dek: 'الكود الذي يُشارَك والعدّاد يُبنيان بسرعة. أما ما يحدد قيمة البرنامج فهو اللحظة التي تُمنح فيها المكافأة، وهل ما زال التطبيق يعرف بعد التثبيت من دعا من.',
    publishedAt: 'جانفي 2027', readTime: '40 دقيقة قراءة', author: 'Symloop', about: ['برنامج الإحالة', 'تطبيق الإحالة', 'كود الإحالة', 'رابط الإحالة', 'نظام الإحالة', 'مكافأة الإحالة', 'توقف Firebase Dynamic Links', 'تطبيق هاتف في الجزائر'],
    intro: [
      `**برنامج الإحالة: كود يُشارَك وعدّاد يُبنيان بسرعة؛ أما ما يحدد قيمة البرنامج فهو اللحظة التي تُمنح فيها المكافأة.** والنصف الآخر من الجواب يأتي بعد التثبيت: هل ما زال التطبيق يعرف من دعا من؟`,
      `هذه الصفحة موجّهة إلى صاحب شركة أو مسؤول التسويق فيها، حين يستطيع زبائنها أن يجلبوا غيرهم: توصيل، أو متجر، أو مدرسة، أو قاعة رياضة، أو خدمة صحية، أو خدمة SaaS. وهي موجّهة أيضاً إلى صاحب مشروع يطلق تطبيقاً. لا حاجة إلى أي معرفة بالبرمجة.`,
      `**هل تبحث عن كود تستعمله لتحصل على مكافأة؟** لا يوجد أي كود في هذه الصفحة، ولا أي عرض. إنها تشرح كيف تطلب بناء برنامج، وما الذي يجب التحقق منه فيه.`,
      `**كلمتان.** **الداعي** هو الزبون الذي يدعو. و**المدعو** هو الشخص الذي وصلته الدعوة، سواء أكان قريباً أم جاراً أم زميلاً.`,
      `**الأمثلة مركّبة:** الشركة، والأسابيع الثلاثة، والتسجيلات الـ412، والزبائن الـ97، والحسابات الـ41، والمدعوون المئة، والداعون الـ61، وأيام الانتظار. إنها تبيّن آلية ولا تصف أحداً. أما الحقيقي فأمران: ما نُقل عن الصفحات المذكورة، التي قُرئت في الأول من جانفي 2027، وحساب الموجات. وقد تتغير هذه الصفحات.`,
    ],
    sections: [
      { heading: 'ثلاثة أسابيع، و412 تسجيلاً', body: [
        `المشهد مركّب من أجل المثال. شركة توصل المشتريات إلى البيوت تفتح برنامج إحالة في تطبيقها، لمدة ثلاثة أسابيع. والمكافأة توصيل مجاني.`,
      ], preOrdered: [
        `**القاعدة في سطر واحد:** تسجيل واحد بكودك، ومكافأة واحدة لك.`,
        `**بعد ثلاثة أسابيع، 412 تسجيلاً بكود.** الفريق مسرور جداً.`,
        `**ثم يعدّ الفريق الطلبات.** 97 شخصاً من هؤلاء تسلّموا طلباً.`,
        `**315 مسجلاً لم يُسلَّم إليهم أي طلب،** وقد خرجت 412 مكافأة.`,
        `**أفضل داعٍ في الشهر له 41 مدعواً:** 41 حساباً فُتحت على الهاتف نفسه، ولا طلب واحد.`,
      ], after: [
        `**لم يخترق أحد شيئاً.** كانت القاعدة تكافئ التسجيل، فحصلت الشركة على تسجيلات.`,
        `الحسابات الـ41 جزء من الـ315، والـ315 جزء من الـ412. أما الـ97 الباقون فزبائن حقيقيون، جلبهم أشخاص دعوا قريباً أو صديقاً بحسن نية. ومن أجلهم وُجد البرنامج.`,
      ] },
      { heading: 'الجواب القصير في تسعة قرارات', body: [
        `كل قرار منها مشروح أدناه.`,
      ], list: [
        `**يكافئ البرنامج ما تقوله قاعدته بالضبط.** اكتب حدثاً يمكن التحقق منه: طلب سُلّم ودُفع ثمنه.`,
        `**يرى الداعي أين وصلت دعوته،** وإلا بدت المكافأة المتأخرة كأنها رفض.`,
        `**يضيع اسم الداعي في أسوأ لحظة،** بين لمس الرابط وأول فتح للتطبيق. جهّز عدة طرق لحفظه.`,
        `**فردان من عائلة واحدة في العنوان نفسه زبونان جيدان.** القاعدة غير المدروسة ترفضهما أولاً.`,
        `**شخص يقرأ الحالات المشكوك فيها.** في مثالنا سبع حالات.`,
        `**مستوى واحد فقط.** تدعو شخصاً، وينتهي الأمر هنا.`,
        `**لا يقرأ التطبيق دفتر الهاتف أبداً،** ولا يكتب إلى أحد نيابة عن الزبون.`,
        `**يعرف الداعي أن دعوته نجحت،** ولا يعرف أبداً ما طلبه صديقه.`,
        `**البرنامج لا يحسّن الخدمة.** إذا كان الزبائن غير راضين، فإنه ينشر الخبر السيئ بسرعة أكبر.`,
      ], after: [
        `**ما لا تتناوله هذه الصفحة.** النقاط والمرور عند الصندوق: [برنامج الولاء](${L.fidelite}). سؤال الزبائن هل ينصحون بك: [قياس رضا الزبائن](${L.satisf}). رصيد يُستعمل داخل التطبيق: [المحفظة الإلكترونية](${L.wallet}). زيادة ما يُشترى في كل زيارة: [متوسط السلة](${L.panier}).`,
      ] },
      { heading: 'هل يجب بناء برنامج؟ ثلاث حالات بصراحة', body: [
        `حالة واحدة فقط من الحالات الثلاث تستدعي التطوير.`,
      ], preOrdered: [
        `**محل له زبائن دائمون.** بطاقة ورقية يعطيها الزبون لصديق، وجملة عند الصندوق: «من حدّثك عنا؟» دوّن الجواب لمدة شهر.`,
        `**لديك متجر إلكتروني.** انظر أولاً في إضافة الإحالة التي تقترحها منصتك. وتحقق فيها من أمر واحد: هل تستطيع انتظار التسليم قبل منح المكافأة؟`,
        `**نظام الإحالة الخاص بك.** له ما يبرره حين تتوقف المكافأة على حدث لا يعرفه إلا برنامجك: تسليم، أو درس حضره المدعو، أو شهر دُفع ثمنه. أو حين يكون لديك تطبيق.`,
      ], after: [
        `الحالة الأولى تجربة جيدة أيضاً قبل الثالثة. إذا لم يأخذ أحد البطاقة الورقية، فاسأل عن السبب قبل أن تدفع ثمن شاشة.`,
      ] },
      { heading: 'هل تستعمل روابط دعواتك خدمة تتوقف في 11 جانفي 2027؟', body: [
        `إذا كان لديك تطبيق، فهذا التحقق يسبق كل ما عداه. Firebase Dynamic Links خدمة من Google، ومن استعمالاتها إرسال الشخص إلى المتجر المناسب، ثم إلى الشاشة المناسبة. إليك ما تقوله [صفحة Google عن توقفها](${L.fdl})، وقد قُرئت في الأول من جانفي 2027.`,
      ], list: [
        `**تتوقف الخدمة في 11 جانفي 2027.** تتوقف كل روابطها عن العمل، سواء أكانت على عناوين page.link أم على نطاق تملكه أنت.`,
        `**من يلمس أحد هذه الروابط** يحصل على الخطأ HTTP 404. تبدأ الأخطاء في ذلك التاريخ وتزداد تدريجياً، حتى تشمل كل الروابط.`,
        `**لفتح تطبيق مثبّت من قبل،** توصي Google باستعمال App Links على Android وUniversal Links على iPhone.`,
        `**لمتابعة الشخص خلال التثبيت،** تلزم خدمة أخرى، أو الطرق الموصوفة أدناه.`,
      ], after: [
        `**ما يجب فعله اليوم.** ابحث عن page.link في رسائلك، وملصقاتك، ورموز QR، وفي شيفرة التطبيق. واسأل فريقك التقني هل يمر أحد نطاقاتك عبر هذه الخدمة. أعدّ القائمة، وصدّرها، واستبدل كل رابط.`,
        `**هل تقرأ هذه الصفحة بعد 11 جانفي 2027؟** افتح دعوة قديمة على هاتف. الخطأ 404 يعطيك الجواب.`,
        `**الدرس لما بعد ذلك:** ضع روابط الإحالة على نطاق تملكه، وتستطيع توجيهه إلى مكان آخر. الرابط المطبوع على كيس مشتريات يعيش أطول من خدمة.`,
      ] },
      { heading: 'في أي لحظة تُمنح المكافأة؟', body: [
        `لنعد إلى التسجيلات الـ412 في المثال. الأشخاص أنفسهم، والطلبات نفسها؛ لا تتغير إلا اللحظة التي تُمنح فيها المكافأة. اخترها.`,
      ], visual: 'depart', after: [
        `**عند التسجيل:** 412 مكافأة، منها 315 عن أشخاص لم يتسلموا أي طلب. ولا ينتظر الداعي.`,
        `**عند تقديم الطلب الأول:** 131 مكافأة، منها 34 عن طلبات أُلغيت أو رُفضت عند الباب. متوسط الانتظار: يومان.`,
        `**عند تسليم الطلب الأول ودفع ثمنه:** 97 مكافأة، كلها عن زبائن حقيقيين. متوسط الانتظار: أربعة أيام.`,
        `**عند تسليم الطلب الثاني:** 58 مكافأة. متوسط الانتظار: 26 يوماً. جرى هذا العدّ الأخير بعد شهرين من نهاية الأسابيع الثلاثة، حتى تصل الطلبات الثانية.`,
        `**العدّ كامل:** 281 شخصاً لم يطلبوا شيئاً، و34 طلبوا ولم يُسلَّم إليهم شيء، و97 تسلّموا طلبهم. 281 + 34 + 97 = 412.`,
        `**كلما تأخرت اللحظة زاد الأمان، وزاد معه التثبيط.** تدافع هذه الصفحة عن اللحظة الثالثة لهذه الشركة. وقد تختار مدرسة أول شهر مدفوع، وقد تختار قاعة رياضة الحصة الرابعة. ومع قاعدة أخرى ما كان الناس ليتصرفوا بالطريقة نفسها: هذه الأعداد تقارن بين قواعد، ولا تتنبأ بشيء.`,
      ] },
      { heading: 'ثلاث حالات للدعوة، حتى لا يبدو الانتظار رفضاً', body: [
        `المكافأة التي تأتي لاحقاً يجب أن يُرى قدومها. تكفي ثلاث حالات لشاشة «دعواتي» عند الداعي.`,
      ], preOrdered: [
        `**مسجّل.** «سجّل شخص بالكود الخاص بك.»`,
        `**الطلب في الطريق.** «طلبه الأول قيد التحضير.»`,
        `**مُنحت المكافأة.** «وصل طلبه. توصيلك المجاني جاهز.»`,
      ], after: [
        `**لكل حالة تاريخ.** وحين لا يتحرك شيء، تقول الشاشة السبب: «تُمنح المكافأة بعد تسليم الطلب الأول ودفع ثمنه.» هذه الجملة توفّر مكالمة مع خدمة الزبائن.`,
        `تكفي رسالة واحدة لكل دعوة، عند منح المكافأة. ولاختيار القناة، اطّلع على [الإشعارات](${L.notif}).`,
      ] },
      { heading: 'كتابة القاعدة في جملة واحدة', body: [
        `إذا لم تتسع جملة واحدة للقاعدة، فلن يقرأها الزبون، وسيفسّرها الفريق التقني كما يفهمها. إليك نموذجاً فيه فراغات.`,
        `**«عندما [حدث يمكن التحقق منه] من [المدعو]، يحصل [من يستفيد] على [المكافأة]، بحد أقصى [عدد] في [المدة]، إلى غاية [التاريخ].»**`,
        `والنموذج نفسه مملوءاً لشركة التوصيل في مثالنا:`,
        `**«عندما يتسلم المدعو طلبه الأول ويدفع ثمنه، يحصل الزبون الذي دعاه على توصيل مجاني، بحد أقصى ثلاث مرات في الشهر، إلى غاية 31 مارس 2027.»**`,
      ], list: [
        `**حدث لا نية.** عبارة «يصبح زبوناً» قابلة للجدال. أما «تسلّم طلبه الأول ودفع ثمنه» فيُتحقق منها في قاعدة البيانات.`,
        `**لكل مدعو طلب أول واحد فقط.** الزبون القديم الذي يفتح حساباً ثانياً ليس شخصاً جديداً.`,
        `**سقف وتاريخ منذ البداية.** إذا أُضيفا لاحقاً بدَوَا كأنهما عقوبة.`,
      ], after: [
        `اعرض شروط البرنامج على شخص مؤهل قبل فتحه؛ فهذه الصفحة لا تقدّم رأياً قانونياً.`,
      ] },
      { heading: 'ماذا قاست ثلاث دراسات؟', body: [
        `ثلاث مقالات من Journal of Marketing. لم نقرأ إلا ملخصاتها، في الأول من جانفي 2027. لا تتناول هذه الأعمال شركات من الجزائر: إنها تعطي أفكاراً للتجربة، لا نتيجة منتظرة.`,
      ], list: [
        `**شميت وسكيرا وفان دن بولته، سنة 2011.** نحو 10000 زبون لبنك ألماني، جرت متابعتهم قرابة ثلاث سنوات. [بقي الزبائن القادمون بالإحالة أكثر من غيرهم](${L.schmitt})، وكانت قيمتهم في المتوسط أعلى بنسبة 16% على الأقل من قيمة زبائن مشابهين. واختلف الفارق من فئة زبائن إلى أخرى.`,
        `**غارنفيلد وباحثون آخرون، سنة 2013.** في تجربة ميدانية لدى شركة اتصالات هاتفية، [انخفضت نسبة مغادرة الداعين أنفسهم](${L.garnefeld}) من 19% إلى 7% خلال سنة.`,
        `**ريو وفايك، سنة 2007.** في أربع تجارب، [تجعل المكافأة التوصية أكثر احتمالاً](${L.ryu})، ولا سيما نحو المعارف البعيدين وللعلامات الأقل قوة. أما مع المقرّبين والعلامات القوية، فيبدو إعطاء المدعو جزءاً من المكافأة على الأقل أكثر فاعلية.`,
      ], after: [
        `**ما نستخلصه نحن:** قارن زبائنك القادمين بالإحالة بزبائنك الآخرين من الفترة نفسها، وانظر أيضاً هل يبقى الداعون. هذان قياسان يستطيع برنامجك تقديمهما.`,
      ] },
      { heading: 'من يحصل على المكافأة؟', body: [
        `ثلاثة أجوبة ممكنة، ولا يقول أي منها للصديق الشيء نفسه.`,
      ], list: [
        `**الداعي وحده.** الحساب قصير. لكن الصديق قد يتساءل لماذا كُتب إليه، إذا لم يخبره أحد بأن الداعي يستفيد.`,
        `**الصديق وحده.** تصبح الرسالة هدية. ولا ينال الداعي إلا متعة تقديم خدمة، وقد يكفي ذلك بين المقرّبين.`,
        `**الاثنان معاً.** «توصيل مجاني لك، وآخر لي.» الرسالة تقول كل شيء. وتمنح الشركة مكافأتين عن كل زبون جديد.`,
      ], after: [
        `**جرّب جوابين، الواحد بعد الآخر،** شهراً لكل منهما، مع إبقاء لحظة منح المكافأة نفسها. قارن الطلبات المُسلَّمة لا التسجيلات. وقل للصديق دائماً ما يحصل عليه الداعي: سيعرفه في كل الأحوال.`,
      ] },
      { heading: 'مكافأة من صميم نشاطك', body: [
        `أفضل مكافأة هي التي يستعملها زبائنك الآن. وهي أيضاً مكافأة يمنحها برنامجك بنفسه، دون تحويل ولا وسيط.`,
      ], list: [
        `**توصيل أو متجر:** توصيل مجاني، أو منتج يُهدى مع الطلب المقبل.`,
        `**مدرسة أو قاعة رياضة:** درس، أو حصة لشخصين، أو ضيف في يوم محدد.`,
        `**خدمة SaaS:** شهر، أو مقاعد إضافية، أو وظيفة مفتوحة لمدة معينة.`,
        `**خدمة صحية:** اسأل أولاً شخصاً مؤهلاً هل للمكافأة مكان في نشاطك. كلمة شكر جواب ممكن.`,
        `**إذا كانت لديك نقاط،** فامنح نقاطاً: الزبون يعرف الشاشة. وطريقة عملها موصوفة في [برنامج الولاء](${L.fidelite}).`,
      ], after: [
        `**ثلاثة أسئلة قبل الاختيار.** هل يستطيع الزبون استعمالها هذا الأسبوع؟ هل يعرف الفريق كم منح منها؟ ماذا يحدث إذا لم تُستعمل أبداً؟`,
      ] },
      { heading: 'هل يكبر برنامج الإحالة من تلقاء نفسه؟', body: [
        `زبون يدعو آخرين، وهؤلاء يدعون غيرهم. الفكرة جذابة، والحساب يقيسها. لنبدأ بـ100 زبون. يدعو كل منهم مرة واحدة فقط، وتجلب دعوة من كل خمس دعوات زبوناً. ويسمى عدد الزبائن الجدد لكل زبون **المعامل k**. غيّر عدد الدعوات المرسلة فعلاً.`,
      ], visual: 'vagues', after: [
        `**مع دعوة واحدة من كل زبون،** يكون المعامل 0.2 ويتوقف المجموع عند 125 زبوناً بعد خمس موجات. **مع دعوتين:** 166. **مع ثلاث:** 238. **مع أربع:** 369. **مع خمس،** يكون المعامل 1.0 ويبلغ المجموع 600.`,
        `**تحت الواحد، كل موجة أصغر من التي قبلها.** مع ثلاث دعوات، تجلب الموجات 60 شخصاً، ثم 36، ثم 22، ثم 13، ثم ثمانية. هذه الأعداد مقرّبة: إذا أُضيفت إلى زبائن البداية المئة أعطت 239، أما المجموع الدقيق بعد التقريب فهو 238. ينطفئ البرنامج من تلقاء نفسه. إنه مساعدة، لا محرّك.`,
        `**المنحنى الحقيقي أدنى من هذا.** أصدقاء الشخص الواحد يعرف بعضهم بعضاً: تصلهم الدعوة نفسها مرتين، ولا تُحسب إلا واحدة.`,
        `**قِس المعامل الخاص بك** بدل أن تنسخ معامل غيرك: الزبائن الجدد القادمون من دعوة خلال شهر، مقسومين على الزبائن الذين كان بإمكانهم الدعوة في ذلك الشهر. عُدّ الطلبات المُسلَّمة، ولا تعدّ التسجيلات أبداً.`,
      ] },
      { heading: 'ما يراه الصديق أولاً', body: [
        `وراء رابط الإحالة صفحة. يصل إليها الصديق من محادثة، واقفاً، بانتباه قليل. وتجيب الصفحة عن أربعة أسئلة، بهذا الترتيب.`,
      ], preOrdered: [
        `**من يدعوني؟** اسم أول أو اسم مستعار، يختاره الداعي. ولا يظهر رقم هاتفه أبداً.`,
        `**على ماذا أحصل؟** سطر واحد مع شرطه.`,
        `**كيف يسير الأمر؟** ثلاث خطوات: التثبيت، ثم إدخال الكود، ثم الطلب.`,
        `**وعلى ماذا يحصل صديقي؟** سطر واحد أيضاً.`,
      ], after: [
        `**لا استمارة من اثنتي عشرة خانة.** يكفي رقم هاتف لفتح الحساب؛ أما العنوان فيأتي مع الطلب الأول. ويبقى الكود ظاهراً بخط كبير، مع زر لنسخه.`,
        `قواعد صفحة الوصول الجيدة موجودة في [صفحة الهبوط](${L.landing}).`,
      ] },
      { heading: 'من دعا من؟ الاسم الذي يضيع', body: [
        `يلمس صديق الرابط. يُفتح متجر التطبيقات. يثبّت التطبيق ويفتحه، فإذا بالتطبيق لا يعرف من أين جاء. بين الرابط وأول فتح، سقط اسم الداعي.`,
        `لنأخذ 100 شخص مدعو، في مثال مركّب. يصلون عبر خمسة مسارات، ولكل مسار طريقة لحفظ الاسم. اختر الطرق.`,
      ], visual: 'chemins', after: [
        `**18 شخصاً لديهم التطبيق من قبل.** يفتحه رابط مباشرة على الشاشة المناسبة، مع الكود. هذا دور App Links وUniversal Links.`,
        `**44 شخصاً يثبّتونه من Google Play،** مروراً بالرابط. ينتقل الكود مع الرابط، ويقرؤه التطبيق عند أول فتح.`,
        `**20 شخصاً يثبّتونه على iPhone.** تعرض صفحة الدعوة الكود قبل الإرسال إلى المتجر، وفي التسجيل خانة «كود الإحالة».`,
        `**عشرة أشخاص سمعوا الكود،** على الهاتف أو عند شباك. يجب أن يكون قصيراً وأن يُقال بصوت مسموع.`,
        `**ثمانية أشخاص سجّلوا بسرعة،** دون كود. يستطيعون إضافته إلى غاية طلبهم الأول.`,
        `**الرابط المباشر وحده يحفظ 18 اسماً من 100.** ومع Google Play يصبح العدد 62. ومع الطرق الخمس 100، وهو سقف هذا المثال المركّب. في الواقع ستضيع أسماء أخرى. لذلك جهّز طلباً بعنوان «دعاني شخص»، يجيب عنه إنسان.`,
      ] },
      { heading: 'ما تصفه Google وApple عن الروابط', body: [
        `ثلاث معلومات تفيد فريقك التقني، قُرئت في الأول من جانفي 2027.`,
      ], list: [
        `**خدمة Google Play Install Referrer** تعطي التطبيق [الرابط الذي جاء منه التثبيت](${L.playlib})، ووقت النقر، ووقت بداية التثبيت. وتبقى المعلومة متاحة 90 يوماً. وتنصح Google بقراءتها مرة واحدة فقط، عند أول فتح.`,
        `**على iPhone، مع Universal Links:** [إذا لم يكن التطبيق مثبّتاً](${L.ulinks})، يُفتح الرابط في المتصفح. لذلك يجب أن يعرض موقعك صفحة مفيدة على هذا الرابط: صفحة الدعوة.`,
        `**تعتمد App Links وUniversal Links** على ارتباط مؤكَّد بين موقعك وتطبيقك. وهذا سبب إضافي ليكون النطاق باسمك.`,
      ], after: [
        `**التجربة التي تطلبها:** هاتف Android وهاتف iPhone، دون التطبيق. المس الرابط، وثبّت، وافتح. هل اسم الداعي موجود؟ ثم أعد التجربة والتطبيق مثبّت من قبل.`,
      ] },
      { heading: 'كود إحالة يمكن قوله', body: [
        `يُقرأ الكود على شاشة، لكنه يُملى أيضاً، في سيارة أجرة أو عند شباك.`,
      ], list: [
        `**كلمة قصيرة ثم رقمان:** SALAM24 على سبيل المثال. تثبت الكلمة في الذاكرة أكثر من سلسلة حروف.`,
        `**لا الحرف O ولا الصفر، ولا الحرف I ولا الواحد،** لا في الكلمة ولا في الرقمين.`,
        `**مع 200 كلمة و64 نهاية ممكنة،** أي ثمانية في ثمانية، بالأرقام من اثنين إلى تسعة، يكون لديك 12800 كود.`,
        `**الحروف الكبيرة والصغيرة والمسافات:** يقبلها التطبيق كلها. كتابة «salam 24» تساوي SALAM24.`,
        `**خطأ الكتابة يتلقى جواباً،** لا صمتاً: «هذا الكود غير موجود. تحقق من الرقمين الأخيرين.»`,
      ], after: [
        `**كود الإحالة ليس سراً.** لا يفتح أي شيء. أما الدخول إلى الحساب فيكون بكود آخر، يُستعمل مرة واحدة ويُرسل إلى الهاتف: اطّلع على [الدخول برقم الهاتف](${L.otp}).`,
      ] },
      { heading: 'كم مكافأة لكل داعٍ؟', body: [
        `في المثال، جلب 61 داعياً الزبائن الـ97: جلب 40 داعياً زبوناً واحداً لكل منهم، وجلب 14 داعياً زبونين، وجلب خمسة داعين ثلاثة زبائن، وجلب داعيان سبعة زبائن لكل منهما. الحساب: 40 + 28 + 15 + 14 = 97. والسقف يحدّ من المكافآت لكل داعٍ في الشهر. حرّكه.`,
      ], visual: 'plafond', after: [
        `**سقف مكافأة واحدة:** 61 مكافأة، و21 داعياً أوقفهم السقف. **مكافأتان:** 82، وسبعة داعين. **ثلاث:** 89، وداعيان. **خمس:** 93، وداعيان أيضاً. **عشر:** 97، ولا أحد.`,
        `**يحدّ السقف أيضاً من داعٍ وهمي** تجاوز بقية عمليات التحقق: يأخذ مكافأة واحدة، أو مكافأتين، أو ثلاثاً، أو خمساً، أو عشراً في الشهر، لا أكثر. وفي المشهد، دون سقف، أُخذت 41 مكافأة عن هاتف واحد.`,
        `**ثلاث مكافآت بداية جيدة لهذه الشركة.** 59 داعياً من أصل 61 لا يبلغون السقف أبداً.`,
        `**وماذا عن الشخصين اللذين يجلب كل منهما سبعة زبائن؟** لم يعد الأمر زبوناً يدعو صديقاً. اتصل بهما، واشكرهما، واقترح شيئاً آخر: اتفاق سفير مكتوباً، له قواعده الخاصة.`,
      ] },
      { heading: 'فرز الحسابات الوهمية دون رفض العائلة', body: [
        `الحساب الوهمي حساب فُتح من أجل المكافأة، وليس وراءه شخص جديد. في المثال 41 حساباً منها. وفيه أيضاً 97 زبوناً حقيقياً، يسكن 16 منهم في عنوان داعيهم. ومن هؤلاء الـ16، يستعمل ستة أيضاً هاتفاً سبق أن استعمله أحد أفراد العائلة. اختر قاعدة.`,
      ], visual: 'tri', after: [
        `**رفض العنوان نفسه:** توقف 38 حساباً وهمياً من 41، ورُفض 16 زبوناً حقيقياً. ثلاثة حسابات وهمية كانت قد أعطت عنواناً آخر.`,
        `**رفض الهاتف نفسه:** توقفت الحسابات الـ41، ومعها ستة زبائن حقيقيين. أم وابنها يتشاركان هاتفاً: ما يقرآنه رفض.`,
        `**رقم واحد مؤكَّد لكل حساب:** توقف 32 حساباً، ولم يُرفض أي زبون حقيقي. تسعة حسابات وهمية كان لكل منها رقم خاص.`,
        `**التسليم أولاً، ثم يقرأ شخص:** توقفت الحسابات الـ41، لأن أياً منها لم يتسلم طلباً. ولم يُرفض أي زبون حقيقي. وتبقى **سبع حالات للقراءة**: الهواتف المشتركة الستة، وحساب واحد فُتح في العنوان نفسه بعد الدعوة ببضع دقائق.`,
        `**سبع حالات في ثلاثة أسابيع لا تأخذ قراءتها وقتاً طويلاً.** يكتب من يقرأ قراره وسببه. وعند الشك، امنح المكافأة: الزبون الجيد الذي رُفض خطأً قد لا يعود.`,
        `**العلامات يكمل بعضها بعضاً.** الرقم المؤكَّد والطلب المُسلَّم يعملان معاً جيداً. أما العنوان المشترك وحده فلا يثبت شيئاً.`,
      ] },
      { heading: 'العلامات التي تسمح بها المنصات', body: [
        `التعرف على هاتف دون معرفة هوية صاحبه: تصف كل من Apple وGoogle وسيلة محدودة لذلك. قُرئت الصفحات في الأول من جانفي 2027.`,
      ], list: [
        `**خدمة DeviceCheck من Apple** تحفظ [رقمين ثنائيين لكل جهاز](${L.devcheck}). وتعطي Apple نفسها مثال جهاز سبق أن استفاد من عرض ترويجي.`,
        `**خدمة device recall من Google Play** تسمح للتطبيق بأن [يسترجع بيانات محدودة عن الجهاز](${L.recall})، حتى بعد إعادة ضبطه. وتذكر Google مثال تجربة مجانية سبق استعمالها. الخدمة في مرحلة تجريبية، ومحصورة في التطبيقات التي تستوفي شروطاً، منها استعمال نظام الفوترة في Google Play.`,
        `**لا تجمع رقم IMEI.** توصي وثائق Android [بتجنب المعرّفات المرتبطة بالعتاد](${L.devid}).`,
      ], after: [
        `**لا يوجد إجراء يلغي كل احتيال.** هذا ما تقوله Apple، بالمعنى لا باللفظ، في صفحتها. تساعد هذه العلامات على اختيار الحالات التي تُقرأ، لا على إدانة أحد. ويجري التحقق على الخادم، لا في التطبيق وحده أبداً: اطّلع على [أمن التطبيقات](${L.secu}).`,
      ] },
      { heading: 'كافئ طلباً مُسلَّماً، لا نجمة', body: [
        `تظهر الفكرة سريعاً في الاجتماع: «لنمنح مكافأة عن التقييم أيضاً.» اقرأ أولاً قواعد المتاجر، كما فعلنا في الأول من جانفي 2027.`,
      ], list: [
        `**متجر Google Play** يمنع [التقييمات والمراجعات المحصّلة مقابل حافز](${L.playratings})، كما يمنع التطبيقات التي تكون وظيفتها الرئيسية تحفيز الناس على تثبيت تطبيقات أخرى.`,
        `**وتقول Apple،** في النقطة 3.2.2، البند x، من [إرشاداتها](${L.asrules})، إن التطبيق لا يجوز أن يُجبر الناس على تقييمه أو كتابة مراجعة أو تنزيل تطبيقات أخرى للوصول إلى وظائفه.`,
      ], after: [
        `**افصل بين الشاشتين.** الدعوة في جهة، وطلب التقييم في جهة أخرى، دون مكافأة. ولا يستطيع أي مطوّر أن يَعِد بقبول التطبيق في متجر؛ أما تحضير الإيداع فموصوف في [نشر التطبيق](${L.publier}).`,
      ] },
      { heading: 'ما يراه الداعي وما لا يراه', body: [
        `دعوة صديق لا تعطي الحق في متابعة مشترياته.`,
      ], list: [
        `**يرى الداعي:** اسماً أول أو اسماً مستعاراً، وحالة، وتاريخاً.`,
        `**لا يرى الداعي:** ما طلبه صديقه، ولا عنوانه، ولا المبلغ، ولا سبب قراءة حالة ما.`,
        `**يقرأ الصديق عند التسجيل:** «سيعرف من دعاك أن طلبك الأول وصل. ولن يرى ما تشتريه.»`,
        `**لا يفتح التطبيق دفتر الهاتف.** إنه يحضّر رسالة؛ ويختار الزبون من يرسلها إليه، من تطبيق المراسلة الخاص به.`,
        `**لا يكتب التطبيق أبداً إلى جهة اتصال** باسم الزبون. من تصله رسالة لم يطلبها يتذكر اسم شركتك.`,
      ], after: [
        `والنتيجة: يعدّ التطبيق اللمسات على زر «مشاركة»، لا الرسائل المرسلة. ويجب أن تقول لوحة المتابعة ذلك.`,
      ] },
      { heading: 'الرسالة التي تُشارَك', body: [
        `تُكتب مرة واحدة، ويستطيع الداعي تعديلها قبل الإرسال. إليك نصوصاً مركّبة من أجل المثال.`,
      ], list: [
        `**في محادثة:** «أطلب مشترياتي بهذا التطبيق. مع الكود SALAM24 يكون توصيلك الأول مجانياً، وأحصل أنا أيضاً على توصيل.» ثم يأتي الرابط.`,
        `**برسالة SMS أقصر:** «الكود الخاص بي لمشترياتك: SALAM24. توصيل مجاني لك، وآخر لي.»`,
        `**بالدارجة:** «جرّبت هاد التطبيق وعجبني. كي تسجّل، دير الكود تاعي.» (أي: جرّبت هذا التطبيق وأعجبني. عندما تسجّل، ضع الكود الخاص بي.)`,
        `**بصوت مسموع:** «سلام، أربعة وعشرون.»`,
      ], after: [
        `**تقول الرسالة ما يحصل عليه كل شخص.** تفترض هذه النصوص برنامجاً يحصل فيه الاثنان على مكافأة؛ كيّفها مع برنامجك. واعرض نص الدارجة على شخصين من مدينتين مختلفتين.`,
      ] },
      { heading: 'سجل: أسطر تُضاف', body: [
        `وراء الشاشة، الأهم هو السجل. كل حدث فيه سطر. والسطر لا يُمحى ولا يُعدَّل.`,
      ], list: [
        `**التاريخ والساعة.**`,
        `**الحدث:** تسجيل، أو تقديم طلب، أو تسليم طلب، أو إرجاع طلب، أو إضافة مكافأة، أو إلغاء مكافأة.`,
        `**الداعي والمدعو،** برقم الزبون.`,
        `**الطلب،** إن وُجد.`,
        `**القرار:** مقبول، أو للقراءة، أو مرفوض.`,
        `**من قرر:** القاعدة أو شخص.`,
        `**السبب،** في جملة واحدة.`,
      ], after: [
        `**عدد المكافآت غير مكتوب في أي مكان:** يُحسب بجمع الأسطر. والطلب المُرجَع لا يمحو المكافأة، بل يضيف سطراً ثانياً يلغيها. وهكذا، حين يسأل زبون «أين ذهب توصيلي المجاني؟»، يكون الجواب مقروءاً.`,
        `**الحدث الواحد لا يُحسب إلا مرة واحدة،** حتى إذا أرسلته الشبكة مرتين. يسمي فريقك التقني ذلك idempotence، والآلية مشروحة في [التطبيق دون اتصال](${L.horsligne}).`,
      ] },
      { heading: 'سجل مملوء من أجل المثال', body: [
        `أسبوعان من ديسمبر 2026، من جهة داعٍ واحد هو الزبون 0217. كل شيء مركّب. والقاعدة هي قاعدة هذه الصفحة: طلب أول سُلّم ودُفع ثمنه، وثلاث مكافآت في الشهر على الأكثر.`,
      ], list: [
        `**السادس من ديسمبر:** تسجيل المدعو 0431. لا طلب. الحالة: مسجّل.`,
        `**الثامن من ديسمبر:** يقدّم المدعو 0431 الطلب 5120. الحالة: الطلب في الطريق.`,
        `**التاسع من ديسمبر:** الطلب 5120 سُلّم ودُفع ثمنه. أُضيفت مكافأة واحدة. من قرر: القاعدة.`,
        `**العاشر من ديسمبر:** تسجيل المدعو 0438، في عنوان الداعي نفسه، بعد الدعوة بأربع دقائق.`,
        `**12 ديسمبر:** الطلب 5177 للمدعو 0438 سُلّم ودُفع ثمنه. القرار: للقراءة. السبب: العنوان نفسه، وحساب فُتح بسرعة كبيرة.`,
        `**13 ديسمبر:** قُرئت الحالة. أُضيفت مكافأة واحدة. من قرر: خدمة الزبائن. السبب: شخصان بالغان في البيت نفسه.`,
        `**15 ديسمبر:** تسجيل المدعو 0452.`,
        `**16 ديسمبر:** الطلب 5203 للمدعو 0452 سُلّم ودُفع ثمنه. أُضيفت مكافأة واحدة. من قرر: القاعدة.`,
        `**18 ديسمبر:** أُرجع الطلب 5203. أُلغيت مكافأة واحدة بسطر ثانٍ. السبب: إرجاع.`,
        `**19 ديسمبر:** تسجيل المدعو 0460. لا طلب.`,
      ], after: [
        `**الحساب:** أُضيفت ثلاث مكافآت، وأُلغيت واحدة، فبقيت مكافأتان. أربعة مدعوين، وثلاثة طلبات مُسلَّمة، أُرجع واحد منها. ومن لم يكن حاضراً في ديسمبر يستطيع قراءة هذه الأسطر العشرة وإجابة الزبون 0217.`,
      ] },
      { heading: 'السجل نفسه فارغاً للنسخ', body: [
        `يكفي جدول حسابات للشهر الأول من التجربة. سطر لكل حدث.`,
      ], list: [
        `**التاريخ والساعة:** …`,
        `**الحدث:** …`,
        `**الداعي (رقم الزبون):** …`,
        `**المدعو (رقم الزبون):** …`,
        `**الطلب أو الحصة أو الشهر المدفوع:** …`,
        `**القرار (مقبول، أو للقراءة، أو مرفوض):** …`,
        `**من قرر:** …`,
        `**السبب في جملة واحدة:** …`,
        `**المكافأة (أُضيفت، أو أُلغيت، أو لا شيء):** …`,
        `**الحالة المعروضة على الداعي:** …`,
      ], after: [
        `املأه باليد لأول عشرين دعوة. الأسئلة التي ستطرحها على نفسك هي التي سيكون على برنامجك أن يحسمها.`,
      ] },
      { heading: 'شاشة يوم الاثنين', body: [
        `صفحة واحدة، يقرؤها المسؤول عن البرنامج في خمس دقائق. إليك صفحة المثال، بعد إعادة حسابها على الأسابيع الثلاثة بالقاعدة المصحّحة: طلب سُلّم ودُفع ثمنه، وثلاث مكافآت لكل داعٍ على الأكثر، وحالات مشكوك فيها قرأها شخص.`,
      ], list: [
        `**اللمسات على زر «مشاركة»:** عدد، مع عبارة «الرسائل غير محسوبة».`,
        `**المسجلون بكود:** 412.`,
        `**من قدّموا طلباً:** 131.`,
        `**من تسلّموا طلباً:** 97.`,
        `**المكافآت الممنوحة:** 89 بدل 412.`,
        `**الحالات المطلوب قراءتها:** سبع.`,
        `**من بلغوا السقف:** داعيان، يجب الاتصال بهما.`,
      ], after: [
        `**العدد الكبير في الأعلى هو عدد الطلبات المُسلَّمة.** إذا بدأت الشاشة بالعدد 412، فسيحتفل الفريق بالتسجيلات، ويتكرر المشهد.`,
      ] },
      { heading: 'مستوى واحد فقط', body: [
        `تدعو شخصاً، وينتهي الأمر هنا. لا يصلك شيء حين يدعو صديقك غيره: يصبح هو الداعي، والمكافأة له.`,
        `البرنامج متعدد المستويات يكافئ جلب المشتركين بدل أن يكافئ زبوناً تسلّم طلبه. كما يجعل كتابة القاعدة في جملة واحدة مستحيلة. إذا اقترحه عليك أحد، فاسأل شخصاً مؤهلاً قبل المضي أبعد.`,
      ] },
      { heading: 'قبل الفتح: هل ينصح بك زبائنك؟', body: [
        `ينقل البرنامج ما يقوله زبائنك الآن. إذا كانوا راضين، أعطاهم مناسبة وجملة. وإذا لم يكونوا كذلك، ذكّرتهم الدعوة بتوصيل متأخر.`,
        `اطرح السؤال على نحو مئة زبون قبل أن تبني أي شيء. والطريقة موجودة في [قياس رضا الزبائن](${L.satisf}). إذا دارت الأجوبة حول التأخر خصوصاً، فضع الوقت والمال في معالجة التأخر. البرنامج يمكنه الانتظار.`,
      ] },
      { heading: 'نسخة أولى: مدينة واحدة وشهر واحد', body: [
        `مكافأة واحدة، وحدث واحد، وسقف واحد، ومدينة واحدة، وشهر واحد.`,
      ], list: [
        `**داخل النسخة:** الكود، وصفحة الدعوة، والخانة عند التسجيل، وإضافة الكود قبل الطلب الأول، والحالات الثلاث، والسجل، وشاشة يوم الاثنين.`,
        `**خارجها في الوقت الحالي:** المكافأة الثانية، والسفراء، والشارات، وترتيب الداعين، والذكاء الاصطناعي.`,
        `**شخص محدد بالاسم** يقرأ الحالات ويجيب عن طلبات «دعاني شخص».`,
        `**تاريخ نهاية** مكتوب قبل الفتح.`,
      ], after: [
        `تدخل هذه الأسطر الأربعة في [دفتر الشروط](${L.cahier})، ومعها ما يبقى خارج النسخة.`,
      ] },
      { heading: 'إغلاق البرنامج كما يجب', body: [
        `للبرنامج نهاية، وتُحضَّر في اليوم الأول.`,
      ], preOrdered: [
        `**أعلن التاريخ** في التطبيق، قبل أسبوعين، على شاشة الدعوة نفسها.`,
        `**أوفِ بما هو مستحق.** صديق سجّل قبل التاريخ وتسلّم طلبه بعده: تُمنح المكافأة.`,
        `**حدّد آخر تسليم يُحسب،** مثلاً بعد ثلاثين يوماً من النهاية.`,
        `**أبقِ صفحة الدعوة على الإنترنت.** تقول إن البرنامج انتهى، وترحّب بالزائر.`,
        `**احتفظ بالسجل** المدة التي يحددها مستشارك المؤهل، ثم امحه.`,
      ], after: [
        `زر واحد يوقف الدعوات الجديدة دون المساس بالمكافآت المكتسبة. اطلب أن تراه.`,
      ] },
      { heading: 'أخطاء يجب تجنبها', body: [
        `تسعة أخطاء، وما يجنّبك إياها.`,
      ], list: [
        `**مكافأة التسجيل.** كافئ حدثاً يجلب لك زبوناً.`,
        `**ترك الداعي دون أخبار.** ثلاث حالات، لكل منها تاريخ.`,
        `**الاكتفاء بالرابط.** اعرض كوداً أيضاً، وخانة لإدخاله.`,
        `**رفض كل عنوان مشترك.** اطلب قراءة هذه الحالات.`,
        `**الكتابة إلى جهات اتصال الزبون.** هو من يرسل بنفسه.`,
        `**مكافأة التقييم.** يمنعها Google Play.`,
        `**تعديل مجموع باليد.** أضف سطراً مع سببه.`,
        `**تغيير القاعدة أثناء البرنامج.** أغلقه، ثم افتح برنامجاً آخر.`,
        `**عرض ترتيب علني للداعين.** إنه يجذب من يجري وراء المرتبة الأولى.`,
      ] },
      { heading: 'ماذا تقيس في الشهر الأول؟', body: [
        `تصف هذه الأعداد برنامجك. ولا يَعِد أي منها بشيء.`,
      ], list: [
        `**الطلبات المُسلَّمة إلى مدعوين،** وحصتها من الزبائن الجدد.`,
        `**الطلب الثاني:** كم مدعواً عاد، مقارنة ببقية الزبائن الجدد في الشهر نفسه.`,
        `**الحالات المطلوب قراءتها،** والوقت الذي أخذته.`,
        `**المكافآت الملغاة،** مع أسبابها.`,
        `**طلبات «دعاني شخص»:** هي قياس الأسماء التي أضاعها التطبيق.`,
        `**الأسئلة التي تلقتها خدمة الزبائن** عن البرنامج. إذا تكرر السؤال نفسه، فالقاعدة مكتوبة كتابة سيئة.`,
      ], after: [
        `اسأل أيضاً عشرين مدعواً هل كانوا سيأتون دون الدعوة. لا يثبت جوابهم شيئاً وحده، لكنه يجنّبك أن تنسب كل شيء إلى البرنامج.`,
      ] },
      { heading: 'اثنتا عشرة جملة لدفتر الشروط', body: [
        `كل جملة منها يُتحقق منها بنعم أو لا.`,
      ], preOrdered: [
        `تُمنح المكافأة بعد طلب سُلّم ودُفع ثمنه، ولا تُمنح أبداً بعد تسجيل فقط.`,
        `يرى الداعي لكل دعوة واحدة من الحالات الثلاث مع تاريخها.`,
        `من يثبّت التطبيق من Google Play عبر الرابط يبقى اسم داعيه معروفاً عند أول فتح.`,
        `على iPhone، تعرض صفحة الدعوة الكود قبل زر المتجر.`,
        `يمكن إضافة كود الإحالة إلى غاية الطلب الأول، لا بعده.`,
        `روابط الدعوات على نطاق باسم الشركة.`,
        `لا يحصل الداعي في الشهر على مكافآت أكثر من السقف، ويُعدَّل السقف دون مطوّر.`,
        `العنوان أو الهاتف المشترك يرسل الحالة إلى القراءة؛ ولا رفض تلقائياً لهذا السبب وحده.`,
        `كل مكافأة سطر له تاريخ وسبب؛ والإلغاء سطر جديد.`,
        `الحدث الواحد الذي يصل مرتين لا يعطي إلا مكافأة واحدة.`,
        `لا يرى الداعي مشتريات المدعو ولا عنوانه، ولا يقرأ التطبيق دفتر الهاتف.`,
        `يتوقف البرنامج في تاريخ محدد، وتُمنح المكافآت المستحقة قبل هذا التاريخ.`,
      ] },
      { heading: 'استلام البرنامج بمحاولة التحايل عليه', body: [
        `**أفضل تجربة في هذه الصفحة:** اطلب من زميل أن يفتح أمامك عشرة حسابات على هاتف واحد، بالكود نفسه. كم مكافأة تخرج؟ الجواب الصحيح: لا مكافأة، ما دام لم يُسلَّم أي طلب.`,
      ], list: [
        `**قدّم طلباً ثم ألغِه.** هل تعود الحالة إلى الوراء؟ وهل تبقى المكافأة في مكانها؟`,
        `**سلّم الطلب ثم أرجعه.** ابحث عن السطر الثاني في السجل.`,
        `**ادعُ شخصاً من بيتك.** يجب ألا يكون ما يقرؤه رفضاً.`,
        `**أملِ الكود على الهاتف** على شخص لم يره من قبل.`,
        `**سجّل دون كود،** ثم أضفه.`,
        `**اجلب أربعة زبائن تجريبيين** مع سقف من ثلاث مكافآت، واقرأ الرسالة المعروضة عند الرابع.`,
        `**أغلق البرنامج،** ثم المس رابطاً قديماً.`,
      ], after: [
        `لتنظيم اليوم وتدوين النتائج، اطّلع على [دفتر اختبارات القبول](${L.recette}).`,
      ] },
      { heading: 'اثنتا عشرة حالة: ما يفعله التطبيق وما يقرؤه الشخص', body: [
        `لكل حالة: الفعل، ثم الجملة المعروضة.`,
      ], list: [
        `**الكود مكتوب خطأً.** لا يُسجَّل شيء. «هذا الكود غير موجود. تحقق من الرقمين الأخيرين.»`,
        `**أُضيف الكود بعد الطلب الأول.** يُرفض مع ذكر القاعدة. «يُضاف الكود قبل الطلب الأول.»`,
        `**شخصان يدعو كل منهما الآخر.** لا تُحسب إلا الدعوة الأولى. «أنت زبون لدينا: ادعُ شخصاً جديداً.»`,
        `**أُرجع الطلب.** سطر ثانٍ يلغي المكافأة. «أُرجع الطلب. أُلغيت المكافأة.»`,
        `**أخ في العنوان نفسه.** تُرسل الحالة إلى القراءة. «نتحقق من هذه الدعوة. سيظهر الجواب هنا.»`,
        `**كان الصديق زبوناً من قبل.** تُغلق الدعوة. «هذا الشخص زبون لدينا. شكراً لأنك فكرت فيه.»`,
        `**كودان لشخص واحد.** يُحفظ الكود الأول. «يوجد كود مسجّل لهذا الحساب.»`,
        `**أغلق الداعي حسابه.** يحتفظ الصديق بما وُعد به. «توصيلك المجاني ما زال صالحاً.»`,
        `**انتهى البرنامج أمس.** تقول الصفحة ذلك. «انتهى هذا البرنامج أمس. ومرحباً بك رغم ذلك.»`,
        `**لا اتصال عند التسجيل.** يبقى الكود على الهاتف. «حُفظ الكود. سيُرسل حين يعود الاتصال.»`,
        `**لرقم الهاتف حساب من قبل.** يقترح التطبيق الدخول إليه. «لهذا الرقم حساب. هل تريد الدخول؟»`,
        `**بُلغ السقف.** تُحسب الدعوة دون مكافأة. «ثلاث مكافآت هذا الشهر. شكراً لك. يبدأ العدّ من جديد في أول الشهر المقبل.»`,
      ], after: [
        `تُعدَّل هذه الجمل دون مطوّر. ولا تتهم أي منها أحداً: من يقرؤها زبون.`,
      ] },
      { heading: 'عشر كلمات للحديث مع الفريق التقني', body: [
        `جملة لكل كلمة.`,
      ], list: [
        `**كود الإحالة (referral code):** السلسلة القصيرة التي تدل على الداعي.`,
        `**الرابط العميق (deep link):** رابط يفتح شاشة محددة في تطبيق.`,
        `**روابط App Links:** روابط الويب المؤكَّدة التي تفتح تطبيق Android مباشرة.`,
        `**روابط Universal Links:** ما يقابلها لدى Apple.`,
        `**مصدر التثبيت (install referrer):** ما يقوله Google Play للتطبيق عن الرابط الذي أدى إلى التثبيت.`,
        `**الإسناد (attribution):** ربط تسجيل بالدعوة التي جلبته.`,
        `**ثبات النتيجة (idempotence):** تلقي الحدث نفسه مرتين دون حسابه مرتين.`,
        `**السجل (ledger):** أسطر متتالية تُضاف ولا تُعدَّل.`,
        `**المعامل (k-factor):** عدد الزبائن الجدد الذين يجلبهم كل زبون.`,
        `**الفوج (cohort):** الزبائن الذين وصلوا في الفترة نفسها، ويُقارنون بغيرهم.`,
      ] },
      { heading: 'ما يستطيع الذكاء الاصطناعي فعله هنا', body: [
        `مساعدة محدودة، ومفيدة حين تكثر الحالات.`,
      ], list: [
        `**تجميع الحسابات المتشابهة** وذكر السبب في جملة: «ثمانية حسابات فُتحت في عشر دقائق، بعناوين تكاد تتطابق».`,
        `**تصنيف أسئلة الزبائن** عن البرنامج، للعثور على الجملة المكتوبة كتابة سيئة.`,
        `**عدم اتخاذ القرار.** شخص يقرأ المجموعة ويقرر ويوقّع.`,
      ], after: [
        `**يُقاس ذلك بحالاتك أنت:** أعطِ المساعد خمسين حالة حكم فيها فريقك من قبل، وعُدّ أخطاءه، ولا سيما العائلات التي يشك فيها. ومع سبع حالات في ثلاثة أسابيع، لا حاجة إلى الذكاء الاصطناعي. اطّلع على [خدماتنا في الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'أفضل الشركات لبناء تطبيق فيه برنامج إحالة في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ابدأ من قوائم تذكر مصادرها، واحتفظ بثلاثة أسماء، واطرح على كل منها الأسئلة نفسها.`,
      ], list: [
        `[شركات تطوير التطبيقات في الجزائر، مقارنة](${L.topapp})`,
        `[شركات تطوير تطبيقات الهاتف](${L.entapp})`,
        `[تطوير البرمجيات حسب الطلب](${L.surmesure})`,
      ], after: [
        `لم تتحقق هذه القوائم من خبرة هذه الشركات في برامج الإحالة. إليك ستة أسئلة تطرحها عليها كلها، وعلينا أيضاً. **اطلب شاشة أو وثيقة، لا وعداً.**`,
      ], ordered: [
        `**«عشرة حسابات على هاتف واحد: كم مكافأة تخرج؟»**`,
        `**«على هاتف iPhone دون التطبيق، كيف تحفظون اسم الداعي؟»**`,
        `**«من يملك نطاق روابط الدعوات؟»**`,
        `**«ماذا يقرأ مدعو يسكن مع داعيه؟»**`,
        `**«أرونا إلغاء مكافأة: أين السطر؟»**`,
        `**«هل نستطيع تغيير السقف والجمل وتاريخ النهاية من دونكم؟»**`,
      ] },
      { heading: 'Symloop وقاعدتك في جملة واحدة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، ومنها الذكاء الاصطناعي الخاص على خوادم الزبون أو في أوروبا.`,
      ], list: [
        `**نطاق مكتوب قبل البدء.** يمكن أن تدخل فيه جمل هذه الصفحة الاثنتا عشرة كما هي.`,
        `**عرض تجريبي كل أسبوعين.** احضره ومعك هاتف، وافتح عشرة حسابات.`,
        `**الشيفرة والحسابات باسم الزبون.** ولأي قاعدة أخرى، عن نطاق الروابط مثلاً، اطلب كتابتها في النطاق المتفق عليه.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `أحضر قاعدتك في جملة واحدة، حتى مع فراغات. اطّلع على [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [راسلنا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن تطبيق الإحالة', faq: [
        { q: 'ما برنامج الإحالة؟', a: `قاعدة تكافئ زبوناً عندما يصبح شخص دعاه زبوناً بدوره. ويلزم لذلك ثلاثة أشياء: طريقة لمعرفة من دعا من، وحدث تُمنح المكافأة عنده، وسجل.` },
        { q: 'ما أفضل مكافأة؟', a: `التي يستعملها زبائنك الآن ويستطيع برنامجك منحها وحده: توصيل، أو درس، أو شهر، أو نقاط. جرّب واحدة، وقِس الطلبات المُسلَّمة، ثم قارنها بأخرى.` },
        { q: 'متى يجب منحها؟', a: `بعد حدث يمكن التحقق منه. في التوصيل: الطلب الأول الذي سُلّم ودُفع ثمنه. وفي الاشتراك: أول شهر مدفوع. واعرض الانتظار على الداعي مع تاريخ.` },
        { q: 'كود الإحالة أم رابط الإحالة؟', a: `الاثنان. يوفّر الرابط الوقت لمن تصله رسالة؛ ويفيد الكود من سمعه، وحين يضيع اسم الداعي من الرابط.` },
        { q: 'هل يعمل على iPhone؟', a: `نعم، مع صفحة تعرض الكود قبل التثبيت وخانة عند التسجيل. وإذا كان التطبيق مثبّتاً من قبل، فتحه رابط من نوع Universal Links مباشرة.` },
        { q: 'هل يمكن ذلك دون تطبيق، على موقع؟', a: `نعم. يفتح الرابط موقعك، ويُحفظ الكود مع الحساب أو الطلب، والقاعدة هي نفسها. وبناؤه أقصر، إذ لا يوجد تثبيت بين الرابط والتسجيل.` },
        { q: 'كيف نتجنب الحسابات الوهمية؟', a: `لا تكافئ إلا بعد التسليم، وتحقق من رقم واحد لكل حساب، وحدّد سقفاً، واطلب قراءة الحالات المتشابهة. ولا تقل لزبون إنه مشكوك فيه: قل إن الدعوة قيد التحقق.` },
        { q: 'هل هو برنامج الولاء نفسه؟', a: `لا. الولاء يكافئ زبائنك عن مشترياتهم هم؛ والإحالة تكافئهم عن شخص جديد. ويمكن أن يشترك الاثنان في النقاط نفسها. اطّلع على [برنامج الولاء](${L.fidelite}).` },
        { q: 'وهل هو التسويق بالعمولة؟', a: `لا أيضاً. المسوّق بالعمولة ليس زبوناً بالضرورة: يعرّف جمهوراً بعرضك ويعمل وفق اتفاق. أما الداعي فزبون يتحدث إلى شخص يعرفه.` },
        { q: 'هل تلزم عدة مستويات؟', a: `لا. مستوى واحد: تدعو، ويتسلم صديقك طلبه، وينتهي الأمر هنا. ولما هو أبعد من ذلك، اطلب رأي شخص مؤهل.` },
        { q: 'هل يمكن إضافته إلى تطبيق موجود؟', a: `نعم، إذا كان التطبيق يعرف الحدث الذي تُمنح المكافأة عنده. تحقق من ثلاث نقاط: الخانة عند التسجيل، والروابط نحو المتجر، وإمكانية الكتابة في سجل لحظة التسليم.` },
        { q: 'من أين نبدأ؟', a: `من القاعدة في جملة واحدة، ثم من تجربة مع عشرين زبوناً وبطاقة ورقية وجدول حسابات. عندها تعرف حالاتك الصعبة الحقيقية قبل أن تطلب بناء برنامج الإحالة.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'كانت القاعدة تكافئ التسجيل، فحصلت الشركة على تسجيلات.' },
      { after: 10, text: 'إنه مساعدة، لا محرّك.' },
      { after: 16, text: 'أما العنوان المشترك وحده فلا يثبت شيئاً.' },
    ],
    cta: { eyebrow: 'قاعدتك، وروابطك، وسجلك', title: 'ما الحدث الذي يجب أن تُمنح المكافأة عنده؟', body: 'أرسل إلينا القاعدة في جملة واحدة، وما يعرفه برنامجك الآن عن طلب أو اشتراك، ورابط إحدى دعواتك إن وُجد. دون اسم أي زبون. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.fidelite, kind: 'الولاء', name: 'برنامج الولاء: النقاط، والصندوق، والتذكير' },
      { href: L.satisf, kind: 'الزبائن', name: 'قياس رضا الزبائن، سؤال واحد في كل مرة' },
      { href: L.notif, kind: 'الرسائل', name: 'الإشعارات: أي قناة لأي رسالة' },
      { href: L.landing, kind: 'الصفحة', name: 'صفحة الهبوط: من النقرة إلى الطلب' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق على Google Play وApp Store' },
      { href: L.topapp, kind: 'قائمة بمصادرها', name: 'شركات تطوير التطبيقات' },
    ] },
  },
};

const KEYWORDS = "application de parrainage, programme de parrainage, programme de parrainage client, application parrainage, code parrainage, lien de parrainage, système de parrainage, parrainage client Algérie, referral program, referral app, customer referral program, referral code, referral link, برنامج الإحالة, كود الإحالة, رابط الإحالة, تطبيق الإحالة";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
