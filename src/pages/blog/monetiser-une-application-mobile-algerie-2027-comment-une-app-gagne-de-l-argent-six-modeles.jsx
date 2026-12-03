import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles.mjs';

const SLUG = 'monetiser-une-application-mobile-algerie-2027-comment-une-app-gagne-de-l-argent-six-modeles';
const FIGURES = ['caisse', 'tiroirs', 'douane', 'bocal', 'echelle', 'cadran'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  soft: '/services/software-engineering/',
  contact: '/contact/',
  top: '/top-entreprises-developpement-application-algerie/',
  entreprises: '/entreprises-developpement-application-mobile-algerie/',
  saasdev: '/developpement-saas-algerie/',
  paiement: '/solutions-paiement-en-ligne-algerie/',
  numeriques: '/plateformes-produits-numeriques-algerie/',
  apps: '/applications-algeriennes/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  idee: '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/',
  ideesaas: '/blog/idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire/',
  saas: '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/',
  marketplace: '/blog/creer-une-marketplace-en-algerie-2027-commission-tva-paiement-modele/',
  fidelite: '/blog/programme-de-fidelite-algerie-2027-cafe-fast-food-chaine-application-points-caisse-relance/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
};
// official pages read on 3 December 2026
const X = {
  play: 'https://support.google.com/googleplay/android-developer/answer/9858738',
  playfaq: 'https://support.google.com/googleplay/android-developer/answer/10281818',
  pays: 'https://support.google.com/googleplay/android-developer/answer/9306917',
  virement: 'https://support.google.com/paymentscenter/answer/7161440',
  profil: 'https://support.google.com/googleplay/android-developer/answer/7161426',
  payant: 'https://support.google.com/googleplay/answer/143779',
  moyens: 'https://support.google.com/googleplay/answer/2651410',
  applemoyens: 'https://support.apple.com/en-us/111741',
  review: 'https://developer.apple.com/app-store/review/guidelines/',
  accords: 'https://developer.apple.com/help/app-store-connect/manage-agreements/sign-and-update-agreements/',
  banque: 'https://developer.apple.com/help/app-store-connect/manage-banking-information/enter-banking-information/',
  vitrines: 'https://developer.apple.com/help/app-store-connect/reference/pricing-and-availability/app-store-pricing-and-availability-start-times-by-country-or-region',
  securite: 'https://developer.android.com/google/play/billing/security',
  integrer: 'https://developer.android.com/google/play/billing/integrate',
  cycle: 'https://developer.android.com/google/play/billing/lifecycle/subscriptions',
  abo: 'https://support.google.com/googleplay/android-developer/answer/9900533',
  rembourse: 'https://support.google.com/googleplay/android-developer/answer/2741495',
  pub: 'https://support.google.com/googleplay/android-developer/answer/9857753',
  donnees: 'https://support.google.com/googleplay/android-developer/answer/10144311',
  admob: 'https://support.google.com/admob/answer/2772229',
  adsense: 'https://support.google.com/adsense/answer/1714397',
  restaurer: 'https://developer.apple.com/documentation/storekit/restoring-purchased-products',
  famille: 'https://developer.apple.com/help/app-store-connect/configure-in-app-purchase-settings/turn-on-family-sharing-for-in-app-purchases/',
  grace: 'https://developer.apple.com/help/app-store-connect/manage-subscriptions/enable-billing-grace-period-for-auto-renewable-subscriptions/',
  transfert: 'https://support.google.com/googleplay/android-developer/answer/6230247',
  transfertapple: 'https://developer.apple.com/help/app-store-connect/transfer-an-app/overview-of-app-transfer/',
  waze: 'https://support.google.com/wazeads/answer/14260169',
};

const CONTENT = {
  fr: {
    kind: 'Modèle de revenu · Application mobile · Algérie · 2027', title: 'Monétiser une application mobile en Algérie (2027) : comment une app gagne de l’argent, six modèles',
    dek: 'Monétiser une application mobile en Algérie (2027) : qui paie, à quel moment, et ce qu’il faut construire pour que ce soit possible. Six modèles, les règles de Google Play et de l’App Store relues à la source, la commission en espèces, l’abonnement, la publicité, et une fiche de modèle de revenu remplie.',
    publishedAt: 'Décembre 2026', readTime: '19 min de lecture', author: 'Symloop', about: ['Monétiser une application', 'Comment une application gagne de l’argent', 'Modèle économique d’une application', 'Achat intégré', 'Commission', 'Publicité dans une application'],
    intro: [
      `**Monétiser une application mobile en Algérie (2027), c’est choisir un moment avant de choisir un prix.** Une application ne gagne pas d’argent. Un moment, dedans, en gagne : celui où quelqu’un est content de payer. Ce quelqu’un est l’utilisateur, un professionnel, un annonceur, ou votre propre entreprise, qui cesse de perdre du travail.`,
      `Cette page s’adresse à qui possède une application ou veut en faire construire une ; elle ne parle pas des applications qui promettent de payer leurs utilisateurs. L’exemple qui revient, une application de couture appelée « Ghorza », est **un exemple construit**, comme tous ses nombres. Les règles de Google et d’Apple ont été relues le 3 décembre 2026 sur leurs pages officielles, liées à chaque fois. Pas de taux ni de prix ici : ils changent, et ce n’est pas par eux qu’on commence.`,
    ],
    sections: [
      { heading: 'Elle est installée, elle plaît, elle ne rapporte rien', body: [
        `L’application est sortie. Les amis l’ont téléchargée, puis les amis des amis. On la félicite. Six mois plus tard, le fondateur demande : « Et maintenant, comment on gagne de l’argent ? » La réponse arrive vite, et elle fait mal : il faut des comptes, qui n’existent pas ; un espace pour les professionnels, qui n’existe pas ; un chemin de paiement, des reçus, un tableau pour l’équipe. On refait la maison pour y poser une caisse.`,
        `Le modèle de revenu n’est pas une affiche que l’on colle à la fin. Il décide ce qui sera construit. **Choisissez un modèle : la caisse se déplace dans la journée de la même application.**`,
      ], visual: 'caisse', after: [
        `**Une application, six moments, six clients différents.** À huit heures, à l’installation, personne ne paie : il ne s’est encore rien passé. À huit heures vingt, une amatrice ouvre un patron à sa taille. À dix heures quinze, elle cherche du tissu, et c’est la mercerie qui aimerait être vue. À dix-huit heures quarante, une robe est essayée et gardée : la couturière vient de gagner une cliente. Ce sont les mêmes écrans, et ce ne sont pas les mêmes logiciels.`,
        `**Ce que cela change dans la première réunion.** On ne demande plus « quel abonnement ? » mais « à quelle heure, qui, et pourquoi avec le sourire ? ». Si l’on ne sait pas répondre, aucun écran de paiement ne répondra à votre place.`,
      ] },
      { heading: 'Comment une application gagne de l’argent : les questions que l’on tape, répondues', body: [
        `Ces questions arrivent chaque jour dans Google. En voici des réponses courtes ; le détail est plus bas.`,
      ], list: [
        `**Créer une application pour gagner de l’argent, par où commencer ?** Par un problème que quelqu’un paie déjà pour résoudre, en temps, en essence ou en commandes perdues. [Seize problèmes à tester avant de développer](${L.idee}) vous épargneront peut-être une application de trop.`,
        `**Comment une application gratuite gagne-t-elle de l’argent ?** Gratuite pour l’un, payée par l’autre : le professionnel, l’annonceur, la part prise sur une vente, ou l’entreprise qui vend ses propres produits. Gratuit est un côté de la table, jamais toute la table.`,
        `**Comment l’application Waze gagne-t-elle de l’argent ?** Le conducteur ne paie pas. Longtemps, des annonceurs ont payé pour apparaître sur la carte ; la page d’aide de Waze Ads annonçait [la fin de ce programme propre après le 31 août 2023](${X.waze}) et son passage vers la technologie Google Ads. La leçon utile : elle monétise une attention très précise, quelqu’un en route, près d’un lieu.`,
        `**Qu’est-ce qu’un achat intégré dans une application ?** Un paiement qui passe par le store du téléphone pour débloquer quelque chose dans l’application. Il se crée dans la console du store, et votre serveur doit le vérifier.`,
        `**Freemium ?** Une partie gratuite pour toujours, une partie payante. Utile si la partie gratuite rend service sans épuiser le besoin.`,
        `**Rentabiliser une application ?** Faire que ce qu’elle rapporte ou fait économiser dépasse ce qu’elle demande chaque mois : serveur, messages, assistance, mises à jour. Une application interne peut être rentable sans un seul client payant.`,
        `**Vendre une application, la financer ?** Deux questions différentes du revenu, traitées plus loin.`,
      ], after: [
        `Pour voir ce qui existe déjà ici, et sur quel côté de la table l’argent arrive, ouvrez [les applications algériennes](${L.apps}) et faites l’exercice : pour chacune, qui paie, et quand ?`,
      ] },
      { heading: 'L’épreuve du moment : cinq questions avant le premier écran', body: [
        `Prenez une feuille. Écrivez la journée de la personne qui se servira de l’application, heure par heure. Puis posez ces cinq questions sur chaque ligne, dans cet ordre.`,
      ], ordered: [
        `**Qu’est-ce qui vient de s’arranger ?** Un moment qui paie est presque toujours la fin d’un ennui : une pièce trouvée, un rendez-vous sûr, un doute levé. Si rien ne s’arrange, il n’y a rien à payer.`,
        `**Pour qui ?** Pas toujours la personne qui tient le téléphone. La robe gardée arrange la cliente un peu, la couturière beaucoup.`,
        `**Que ferait cette personne sans l’application ?** Téléphoner, se déplacer, attendre, payer quelqu’un. C’est votre vrai concurrent, et souvent votre seul repère honnête de valeur.`,
        `**A-t-elle de quoi payer, là, dans sa main ?** Une carte acceptée par le store, une carte CIB ou Edahabia, des espèces, un agent au coin de la rue, un virement de société. Sans moyen de payer, un bon moment reste un bon souvenir.`,
        `**Reviendra-t-il ?** Une robe de mariage, une fois. Un agenda, chaque matin. Un moment unique supporte une commission ou un achat ; un moment qui revient supporte un abonnement.`,
      ], after: [
        `Puis faites la seule étude qui compte : montrez le moment à dix personnes de ce métier, avec une maquette, et demandez-leur de **réserver** quelque chose de réel, un créneau, une première place, un mois d’essai avec leurs vraies données. Les compliments ne sont pas des réponses.`,
      ] },
      { heading: 'Les six modèles, avec ce qui casse en Algérie', body: [
        `Pour chaque modèle : qui paie, quand, ce qu’il faut construire, et l’endroit où il se brise ici.`,
      ], list: [
        `**1. L’utilisateur paie pour s’en servir.** Abonnement, achat unique, contenu débloqué. Quand : après le premier service rendu. À construire : comptes, droits d’accès, essai, achat du store, reçus vérifiés, restauration, annulation. Ce qui casse : beaucoup d’utilisateurs n’ont pas, dans leur téléphone, de carte acceptée par le store. Comptez-les avant, dans votre propre public.`,
        `**2. La commission sur une transaction.** Place de marché, livraison, course, réservation. Quand : à la transaction tenue, pas promise. À construire : commande et ses états, calcul de la part, relevé, litige, remboursement, solde. Ce qui casse : le client paie en espèces au professionnel, donc votre part est dans une poche qui n’est pas la vôtre.`,
        `**3. Le professionnel paie.** Une fiche mise en avant, une boutique, un agenda, un outil de travail. Quand : chaque mois, ou après un premier mois utile. À construire : un espace professionnel, souvent sur le web, des rôles, des rappels, des reçus, un tableau qui prouve ce qu’il a gagné. Ce qui casse : on lui vend « de la visibilité », un mot qu’il a déjà payé ailleurs. Vendez-lui des rendez-vous tenus.`,
        `**4. La publicité et le sponsor.** Quand : à chaque passage, ou au mois pour un sponsor local. À construire : emplacements marqués, comptage sans doublons, rapport à l’annonceur, respect des règles du store. Ce qui casse : trop peu de monde au début. Un seul sponsor du métier, choisi à la main, se défend mieux que dix bandeaux.`,
        `**5. L’application vend ce que l’entreprise vend déjà.** Commandes, rendez-vous, pièces, repas, points de fidélité. Quand : à la commande. À construire : catalogue lié au stock réel, commande, livraison, confirmation, fidélité. Ce qui casse : le colis refusé et le stock faux. L’application ne fera pas oublier l’un ni l’autre.`,
        `**6. L’application interne.** Personne ne paie. Quand : à chaque erreur évitée, chaque heure rendue. À construire : rôles, travail sans réseau, mesure avant et après. Ce qui casse : on n’a rien mesuré avant, donc personne ne croit le gain après.`,
      ], after: [
        `Les modèles 5 et 6 sont souvent oubliés parce qu’ils ne ressemblent pas à des histoires de fondateurs. Pour une entreprise qui existe déjà, ce sont pourtant les premiers à regarder : le client est là, la marchandise est là, l’ennui est connu.`,
      ] },
      { heading: 'Ce que chaque modèle vous fait commander', body: [
        `Deux devis pour « la même application » peuvent être très éloignés sans que personne ne mente : l’un suppose un paiement, l’autre non. **Cochez un ou plusieurs modèles : les tiroirs s’ouvrent.**`,
      ], visual: 'tiroirs', after: [
        `**Les hybrides qui se tiennent rouvrent les mêmes tiroirs.** Sur les sept tiroirs de l’espace professionnel, cinq sont déjà ouverts quand vous avez la commission : le même relevé, le même paiement, les mêmes rôles. Publicité et abonnement ne partagent presque rien, et l’un gêne l’autre : celui qui paie ne veut plus voir d’annonces, donc il faut construire aussi leur disparition.`,
        `**La règle que nous proposons :** un modèle principal dès la première version, un second seulement si la moitié de ses tiroirs au moins sont déjà ouverts, et jamais un troisième avant que le premier ait payé deux fois.`,
        `**L’administration compte parmi les tiroirs.** Suspendre un compte, corriger un reçu, rendre une somme, retrouver qui a fait quoi : sans ces écrans, c’est le développeur qui devient votre service clients. Notre équipe [logiciel sur mesure](${L.soft}) les met dans le périmètre dès la première page.`,
      ] },
      { heading: 'Ce qui n’est pas un modèle de revenu', body: [
        `Quatre phrases entendues souvent, et ce qu’elles cachent.`,
      ], list: [
        `**« On verra plus tard. »** Plus tard, il faudra ajouter des comptes à des gens qui n’en ont pas, et demander de l’argent pour ce qui était offert. C’est une décision, prise par oubli.`,
        `**« On vendra les données. »** Non. Le règlement de Google Play sur les données dit de [ne pas vendre les données personnelles et sensibles des utilisateurs](${X.donnees}), celui d’Apple encadre leur partage (5.1.2 des [App Review Guidelines](${X.review})). Et un utilisateur trahi ne revient pas.`,
        `**« Il suffit d’avoir beaucoup de monde. »** Beaucoup de monde sans moment, c’est une facture de serveur.`,
        `**« On mettra un bouton Premium. »** Premium, c’est-à-dire quoi ? Si la phrase qui suit ne décrit pas un ennui qui s’arrête, le bouton décorera l’écran.`,
      ], after: [
        `Il y a aussi un faux ami : la subvention déguisée. Une application qui ne vit que parce que le fondateur paie le serveur a bien un modèle, il s’appelle votre compte. Donnez-lui une date de fin.`,
      ] },
      { heading: 'La porte des stores : contenu numérique, objets, services', body: [
        `Avant de dessiner l’écran de paiement, une question décide du chemin : **ce qui est payé se consomme-t-il dans l’application, ou dans la vraie vie ?** Cochez ce que vous vendez.`,
      ], visual: 'douane', after: [
        `**Google Play.** Le règlement sur les paiements, relu le 3 décembre 2026, dit que les applications distribuées par Play qui demandent un paiement pour l’accès à des fonctions ou contenus numériques [doivent utiliser le système de facturation de Google Play, sauf si les sections 3, 8 ou 9 s’appliquent](${X.play}). La même page dit que ce système ne doit pas être utilisé lorsque le paiement porte principalement sur des biens physiques, comme l’épicerie ou les vêtements, ou des services physiques, comme le transport, le ménage, la livraison de repas.`,
        `**Apple.** Les [App Review Guidelines](${X.review}) (dernière mise à jour affichée : 16 octobre 2026) disent en 3.1.1 que pour débloquer des fonctions ou du contenu dans l’application il faut l’achat intégré, et que l’application ne peut pas employer ses propres mécanismes, comme des clés de licence ou des codes QR. En 3.1.3(e), pour des biens physiques ou des services consommés hors de l’application, il faut au contraire un autre moyen que l’achat intégré.`,
        `**Trois cas du milieu.** Le cours en direct entre deux personnes : Apple (3.1.3(d)) autorise un autre paiement, et [la foire aux questions de Google](${X.playfaq}) ne l’exige pas pour un service en ligne entre deux individus qui n’est pas rejouable. Le cours d’un seul vers plusieurs : achat intégré chez Apple. L’accès vendu directement à une organisation pour ses employés ou ses élèves : Apple l’admet hors achat intégré (3.1.3(c)), mais la vente à un particulier ou à une famille doit y passer.`,
        `**Le cas « lecture seule ».** Google écrit que [toute application peut être de consommation seulement](${X.playfaq}) : l’utilisateur s’y connecte et retrouve ce qu’il a payé ailleurs. Apple (3.1.3(b)) laisse accéder à ce qui a été acheté sur votre site, à condition que ces éléments soient aussi proposés en achat intégré dans l’application. Les deux stores ne disent donc pas la même chose : votre logiciel doit pouvoir se comporter différemment sur les deux.`,
        `Des programmes régionaux prévoient des exceptions, et ces textes changent plusieurs fois par an. Relisez-les au moment de signer, et faites écrire dans le périmètre qui les relit ensuite. Le parcours de compte, de tests et de revue est dans [publier une application en Algérie](${L.publier}).`,
      ] },
      { heading: 'Vendre depuis l’Algérie sur Google Play et l’App Store : ce que disent les pages officielles', body: [
        `Voici ce que nous avons lu le 3 décembre 2026, et rien d’autre.`,
      ], list: [
        `**Google Play, inscription.** La page des [pays pris en charge pour l’inscription des développeurs et des marchands](${X.pays}) porte une ligne Algérie, cochée pour les deux, avec le dollar américain comme devise par défaut du développeur.`,
        `**Google Play, versement.** La page d’aide sur le compte bancaire écrit que [les marchands en Algérie reçoivent leurs paiements par virement depuis les États-Unis, en dollars](${X.virement}), et conseille de travailler avec sa banque pour les bonnes coordonnées. Elle demande un compte dans le pays où le profil marchand est enregistré.`,
        `**Google Play, profil.** [On ne peut pas changer ensuite le pays du profil de paiement](${X.profil}). Choisissez donc le nom et le pays de l’entreprise avant de cliquer.`,
        `**Google Play, acheteurs.** L’Algérie figure dans la liste des pays où [les applications payantes sont accessibles](${X.payant}). Côté moyens de paiement, elle n’a pas de ligne propre dans [la page des moyens acceptés](${X.moyens}) ; la rubrique « autres pays » nomme les cartes American Express, Discover, Mastercard et Visa. Cette page ne nomme ni CIB ni Edahabia.`,
        `**App Store, vitrine.** L’Algérie figure parmi [les vitrines de l’App Store](${X.vitrines}). Pour les acheteurs, Apple indique pour l’Algérie [« la plupart des cartes de crédit et de débit »](${X.applemoyens}), sans nommer CIB ni Edahabia.`,
        `**App Store, versement.** Pour vendre, [le titulaire du compte doit signer l’accord des applications payantes](${X.accords}), puis [renseigner ses coordonnées bancaires, en choisissant le pays de la banque](${X.banque}). Nous n’avons trouvé aucune liste publique des pays de banque acceptés : vérifiez dans App Store Connect, avec votre compte et votre banque, avant de bâtir sur ce modèle.`,
      ], after: [
        `**Ce que cela signifie pour le logiciel.** Un modèle fondé sur l’achat du store dépend de deux vérifications qu’aucun développeur ne peut faire à votre place : votre banque reçoit-elle ce virement, et vos utilisateurs ont-ils une carte acceptée ? Faites les deux en premier ; elles ne demandent pas une ligne de code. Pour un fichier, un cours ou un modèle vendu hors application, regardez aussi [les plateformes de produits numériques en Algérie](${L.numeriques}).`,
      ] },
      { heading: 'Payer en Algérie : carte, espèces, agent, code', body: [
        `Pour les biens physiques et les services, le chemin de paiement est à vous. Voici les choix, vus par celui qui construit. Les solutions existantes sont réunies dans [le paiement en ligne en Algérie](${L.paiement}).`,
      ], list: [
        `**Carte CIB ou Edahabia.** Paiement en ligne immédiat. À construire : l’aller-retour avec la page de paiement, le cas où le client ferme trop tôt, et une seule commande même si la réponse arrive deux fois. Une commande est payée quand **votre serveur** l’apprend, pas quand l’écran le dit.`,
        `**Virement par téléphone, comme BaridiMob.** Simple pour le client, muet pour votre logiciel s’il n’y a pas de lien automatique. À construire : une référence unique à recopier, un écran de rapprochement pour l’équipe, un délai annoncé, et le refus d’une même preuve envoyée deux fois.`,
        `**Espèces à la livraison.** À construire : les états de la course, le montant remis, la remise de caisse du livreur le soir, l’écart expliqué.`,
        `**Agent ou point de vente.** Un commerçant encaisse pour vous. À construire : un compte agent, un plafond, un reçu avec numéro, un relevé. Utile là où la carte manque mais où la boutique est proche.`,
        `**Code ou carte de recharge.** Pratique, et piégé : pour du contenu numérique débloqué **dans** une application iPhone, Apple écarte les mécanismes maison comme les clés ou les codes (3.1.1). Un code reste imaginable pour un service rendu dans la vraie vie. Décidez avec la règle ouverte devant vous.`,
        `**Virement de société.** Pour les professionnels et les organisations. À construire : devis, référence, accès ouvert à réception, rappel avant l’échéance, et non après.`,
      ], after: [
        `Deux moyens bien finis valent mieux que six à moitié. Choisissez celui de la majorité, et celui de ceux qui n’ont pas le premier.`,
      ] },
      { heading: 'La commission quand l’argent passe de main à main', body: [
        `La cliente règle la robe à la couturière, en billets. La plateforme a fait son travail et n’a rien touché. Trois constructions sont possibles.`,
        `**Encaisser pour tous**, puis reverser : propre à l’écran, plus lourd derrière, car tenir l’argent des autres amène des obligations à étudier avec un conseil ; [notre page sur la marketplace](${L.marketplace}) explique le circuit. **Facturer après** : on additionne le mois et on envoie un relevé, en acceptant que certains ne paient pas. **Le solde prépayé** : le professionnel achète des jetons d’avance, et chaque commande tenue en retire un. **Faites glisser les commandes : le bocal se vide.**`,
      ], visual: 'bocal', after: [
        `**Ce que le bocal impose de construire.** Un relevé ligne par ligne que la couturière comprend sans appeler. Un rappel bien avant zéro. Une pause qui ne touche pas aux commandes en cours : la cliente qui attend sa robe n’a rien fait. Un jeton rendu quand la commande est annulée, avec la raison. Une recharge par carte, agent ou virement. Et une règle écrite pour le jeton non utilisé le jour du départ.`,
        `**Et le moment d’abord.** Un jeton se retire quand la robe est gardée, pas quand la demande arrive. Si vous faites payer la promesse, le professionnel discutera chaque ligne, et il aura raison.`,
        `**La fuite, dite calmement.** Après la première robe, les deux se connaissent et peuvent se passer de vous. On ne l’empêche pas en cachant les numéros. On donne une raison de rester : agenda, mesures gardées, rappel, avis vérifié, litige tranché. Le modèle 3 vient ici au secours du modèle 2.`,
        `**La recharge et les stores.** Ici, le jeton paie la part de la plateforme sur un service rendu dans la vraie vie, par un professionnel. Le plus sûr est de placer la recharge sur l’espace web du professionnel, et de faire relire ce point avant l’envoi en revue.`,
      ] },
      { heading: 'Gratuit, essai, mur : où arrêter la main', body: [
        `Le mur payant est une ligne dans un parcours. Trop tôt, on demande de l’argent à quelqu’un qui n’a rien vu. Trop tard, il a déjà fini. **Déplacez le mur : les cinq nombres changent.**`,
      ], visual: 'echelle', after: [
        `**L’essai se compte en service rendu, pas seulement en jours.** Sept jours d’essai pour une application ouverte deux fois par mois, c’est un essai de rien. Offrez trois patrons, dix rendez-vous, un premier mois tenu, selon ce qui fait sentir le moment.`,
        `**Dire avant ce qui se passera après.** Le règlement de Google sur les abonnements demande de [dire clairement les termes de l’offre, son coût, la fréquence de facturation, et si l’abonnement est nécessaire](${X.abo}) ; pour un essai, d’indiquer quand il devient payant, et comment l’annuler. C’est aussi la meilleure façon de ne pas passer ses soirées à répondre à des gens en colère.`,
        `**Ne pas reprendre ce qui était acquis.** Apple écrit en 3.1.2 que si une application existante passe à l’abonnement, [elle ne doit pas retirer la fonction principale que les utilisateurs ont déjà payée](${X.review}). Gardez les anciens à part, dans le code aussi : une date d’arrivée, un droit, une exception lisible.`,
        `**Le gratuit qui a un rôle.** Il sert à montrer, à remplir un côté de la table, ou à faire revenir. S’il n’a aucun de ces trois rôles, c’est une habitude.`,
      ] },
      { heading: 'Le calcul jusqu’au bout : un exemple construit', body: [
        `Reprenons l’échelle, mur placé au moment. Tous ces nombres sont inventés pour montrer la méthode : ce ne sont ni des résultats, ni des repères.`,
      ], ordered: [
        `**Mille installations.** Une fierté, pas un revenu.`,
        `**610 ouvrent un compte.** Les 390 autres ont regardé et sont partis : l’application a-t-elle demandé un numéro avant d’avoir servi ?`,
        `**312 arrivent au moment.** Elles ouvrent le patron complet, à leur taille. C’est le chiffre à soigner.`,
        `**64 paient une fois.** Environ une sur cinq parmi celles qui ont connu le moment, et une sur seize parmi les installations. Ce sont deux façons de dire la même chose, et une seule aide à décider.`,
        `**38 paient une deuxième fois.** Les 26 qui manquent n’ont pas toutes refusé : certaines cartes ont expiré, certaines ont changé de téléphone et n’ont pas retrouvé leur achat.`,
      ], after: [
        `**Où pousser ?** Cent installations de plus, aux mêmes proportions, donneraient à peu près six payeuses. Cent comptes existants de plus amenés jusqu’au moment en donneraient une vingtaine. Dans cet exemple, réparer le chemin vaut trois fois plus que remplir l’entrée. Et retrouver dix des vingt-six absentes ne demande qu’un bouton et un rappel.`,
        `Votre feuille aura d’autres nombres. Ce qui se garde, c’est l’ordre : moment, deuxième paiement, puis seulement installations.`,
      ] },
      { heading: 'La vie d’un abonnement : sept événements à construire', body: [
        `Le premier paiement est un écran. Les sept événements autour sont le vrai logiciel. **Choisissez un événement : le cadenas, l’écran et le serveur répondent.**`,
      ], visual: 'cadran', after: [
        `**Vérifier sur le serveur.** Google demande d’[envoyer le jeton d’achat à votre serveur](${X.securite}), de n’accorder le droit que si l’achat est à l’état payé, et précise que ce jeton est unique, donc utilisable comme clé. Sans confirmation de l’achat dans les trois jours, il est remboursé automatiquement. Une application qui croit son propre téléphone se fait tromper ; une application qui oublie de confirmer rembourse ses clients sans le savoir.`,
        `**L’achat en attente.** Certains paiements se terminent plus tard, et une personne de la famille peut devoir approuver. Google le dit sans détour : [n’ouvrir le droit que lorsque l’achat passe d’« en attente » à « acheté »](${X.integrer}).`,
        `**Le paiement refusé.** Pendant le délai de grâce, [l’utilisateur garde son accès ; en suspension de compte, on le ferme](${X.cycle}). Chez Apple, [le délai de grâce s’active dans la console](${X.grace}). Un refus est souvent une carte expirée, pas un adieu : écrivez le message en conséquence.`,
        `**Restaurer.** Apple demande [un mécanisme de restauration, par exemple un bouton « Restaurer les achats »](${X.restaurer}), et de ne pas restaurer automatiquement, surtout au lancement. Testez-le avec un vrai téléphone neuf : personne n’y pense avant qu’un client appelle.`,
        `**Annuler.** Google demande, dans l’application, [un accès à un moyen simple d’annuler en ligne](${X.abo}) ; la personne garde ce qu’elle a payé jusqu’à la fin de la période. Une annulation facile coûte moins qu’une colère publique.`,
        `**Rembourser.** Play vous rend [responsable de votre propre politique de remboursement](${X.rembourse}). Écrivez-la en cinq lignes, et construisez ce qui la suit : le droit fermé, la trace gardée.`,
        `La question du rythme, mois ou année, et celle du calendrier d’un logiciel par abonnement sont traitées dans [lancer un SaaS en Algérie](${L.saas}).`,
      ] },
      { heading: 'Famille, équipe, téléphone partagé', body: [
        `Un téléphone pour deux sœurs, un compte pour quatre vendeuses, un abonnement offert par un frère à l’étranger : ce sont des cas ordinaires ici, et ils arrivent la première semaine.`,
      ], list: [
        `**Le partage familial des stores.** Chez Apple, il se décide par produit, pour [six membres de la famille au plus](${X.famille}) ; une fois activé, il ne se désactive plus. Choisissez avant.`,
        `**Le payeur n’est pas l’usager.** Séparez dans la base la personne qui paie, la personne qui se sert, et l’entreprise qui possède. Trois champs au début, un chantier plus tard.`,
        `**L’équipe.** Pour un professionnel, des places nommées, qu’un responsable ouvre et ferme. Un mot de passe partagé finit toujours par partir avec quelqu’un.`,
        `**Le téléphone perdu.** Droit rattaché au compte, pas à l’appareil ; retour possible avec un numéro vérifié.`,
        `**Sans compte, quand c’est possible.** Apple demande de laisser servir sans connexion une application qui n’a pas de fonctions de compte importantes, et de permettre [la suppression du compte dans l’application](${X.review}) (5.1.1(v)).`,
      ] },
      { heading: 'La fraude ordinaire, et ce qu’on construit contre elle', body: [
        `Pas besoin d’un génie : la plupart des tricheries sont banales. On les prévoit, sans traiter chaque client en suspect.`,
      ], list: [
        `**Le faux écran de paiement.** Une capture retouchée. Réponse : une référence, un rapprochement, jamais une ouverture sur image seule.`,
        `**La double recharge.** Le même reçu présenté deux fois. Réponse : numéro unique, refus poli.`,
        `**Les comptes en série pour l’essai.** Réponse : un essai par numéro vérifié, et un essai qui donne assez pour juger, pas assez pour en vivre.`,
        `**La fausse commande entre complices**, pour des points ou une prime. Réponse : récompenser le service tenu, plafonner, regarder les paires qui reviennent trop.`,
        `**Le clic qui n’en est pas un.** Réponse : dédoublonner, montrer à l’annonceur le nombre que vous avez retiré. Cela le rassure plus qu’un grand chiffre.`,
        `**L’employé qui s’arrange.** Réponse : des rôles, un journal, une seconde personne pour les remboursements.`,
      ], after: [
        `Chaque contrôle coûte un geste aux clients honnêtes. Commencez par les trois premiers, mesurez, puis ajoutez.`,
      ] },
      { heading: 'La publicité : quand elle aide, quand elle chasse', body: [
        `La publicité est le modèle que l’on cite en premier, et souvent celui que l’on devrait regarder en dernier. Elle demande beaucoup de passages, et elle vend l’attention que vous avez mis des mois à gagner.`,
        `**Le sponsor local, d’abord.** Une mercerie paie pour apparaître à celle qui cherche du tissu, dans sa commune. Un accord, un emplacement écrit « sponsorisé », un rapport chaque mois. Un sponsor se trouve par un appel ; il n’a besoin ni d’une régie ni d’une foule.`,
        `**La régie, ensuite.** Pour le versement, la page d’AdMob liste des formes de paiement [selon l’adresse : chèque, virement électronique, virement bancaire](${X.admob}) ; nous n’y avons pas trouvé de tableau nommant l’Algérie. Celle d’AdSense a une ligne Algérie, pour AdSense et YouTube : [chèque et virement bancaire oui, virement électronique non](${X.adsense}). Ouvrez votre compte et lisez ce qu’il propose réellement avant d’en dépendre.`,
        `**Les règles.** Google considère les annonces [comme une partie de votre application](${X.pub}) : pas de plein écran qui surgit sans prévenir, pas d’annonce impossible à fermer après quinze secondes, pas d’obligation de cliquer pour se servir de l’application. Apple interdit de forcer à noter ou à télécharger autre chose (3.2.2(x)).`,
      ], after: [
        `**À ne pas faire :** une annonce entre la personne et son moment. Elle était sur le point d’être contente ; c’est la pire seconde.`,
      ] },
      { heading: 'Vos propres ventes, et l’application que personne ne paie', body: [
        `**Vendre ce que vous vendez déjà.** Un magasin, une clinique, une chaîne de cafés n’ont pas besoin d’inventer un revenu : ils ont un comptoir. L’application le prolonge. Le moment est la commande sans appel, le vrai stock, le rendez-vous gardé. Pour des repas, du tissu ou un service sur place, le chemin de paiement est le vôtre. La fidélité fait revenir si elle tient à la caisse ; [notre page sur les programmes de fidélité](${L.fidelite}) montre comment. Google précise que des points gagnés peuvent être donnés sans sa facturation, mais que [des points vendus dans l’application pour du contenu numérique doivent y passer](${X.playfaq}).`,
        `**Économiser.** Dans l’atelier de l’exemple, une pièce égarée est recoupée. L’application scanne, montre où elle est, et personne ne recoupe. Son revenu, c’est le tissu non gâché et l’heure rendue.`,
      ], list: [
        `**Avant de construire :** comptez deux semaines, à la main. Pièces recoupées, heures de recherche, commandes oubliées.`,
        `**Après :** recomptez les mêmes lignes, de la même façon, par la même personne.`,
        `**La phrase du responsable :** « Nous recoupions onze pièces par quinzaine, nous en recoupons trois » (nombres construits). Elle vaut mieux qu’un tableau plein de couleurs.`,
        `**Le second usage :** un outil interne qui tient six mois chez vous peut intéresser les confrères. C’est alors un logiciel par abonnement, donc [un autre projet, à tester comme tel](${L.ideesaas}).`,
      ] },
      { heading: 'La diaspora : deux stores, deux façons de payer', body: [
        `Un frère à Lyon paie la robe de sa sœur à Sétif. Il a une carte acceptée partout ; elle paie en billets. L’application est la même, le pays du store ne l’est pas. C’est une difficulté de construction, et elle se résout bien si on la pose au début.`,
      ], list: [
        `**Deux pays, deux vitrines.** Les produits du store se règlent par pays. Un achat disponible chez l’un peut ne pas l’être chez l’autre : prévoyez l’écran « pas disponible ici ».`,
        `**Offrir n’est pas transférer.** Pour un service dans la vraie vie, le frère paie une commande dont la sœur est la bénéficiaire : deux numéros, deux langues de message, un reçu pour lui, un suivi pour elle.`,
        `**Pour du contenu numérique**, passez par le store de celui qui achète, et rattachez le droit à un compte, pas à un pays. Les bons et cartes cadeaux numériques utilisables dans l’application passent chez Apple par l’achat intégré (3.1.1).`,
        `**Deux devises à l’écran** : affichez celle du payeur, gardez dans la base celle de la transaction, n’additionnez jamais les deux.`,
        `**Deux numéros de téléphone** : un compte doit accepter plus d’un pays, et retrouver la personne qui change de puce.`,
        `**Une société à l’étranger ?** C’est une question de structure, à voir avec un conseil. Côté logiciel, retenez que le pays du profil de paiement ne se change pas après coup.`,
      ] },
      { heading: 'Mesurer avec de petits nombres, honnêtement', body: [
        `Au début, vous avez douze payeurs. On ne fait pas de courbe avec douze payeurs. On les appelle.`,
      ], list: [
        `**Activation :** la part des nouveaux comptes qui atteignent le moment dans la première semaine. C’est le chiffre du dimanche matin.`,
        `**Moment payé :** parmi ceux qui y arrivent, combien paient. Suivez-le par groupe d’arrivée, pas en total depuis le début.`,
        `**Retour :** combien paient une deuxième fois, ou reviennent au moment le mois suivant.`,
        `**Raison de départ :** une question, trois réponses possibles, une ligne libre.`,
        `**Argent réellement reçu :** celui de la banque, moins les remboursements, pas celui de l’écran. Un écart entre les deux est votre première enquête.`,
        `**Travail par client :** les minutes d’assistance. Un modèle qui rapporte peu et fait téléphoner beaucoup n’est pas un modèle.`,
      ], after: [
        `**Ce que l’on ne conclut pas :** passer de douze à quinze payeurs n’est pas une tendance. Changez une seule chose, attendez un cycle complet, écrivez avant ce que vous ferez du résultat. Et notez les semaines de Ramadan, de rentrée, de fêtes : elles expliquent plus de hausses que vos idées.`,
      ] },
      { heading: 'Quand ne pas faire payer encore, et changer de modèle plus tard', body: [
        `**Attendez** si personne n’est encore revenu sans rappel ; si un côté de la table est vide, car une place de marché sans couturières n’a rien à vendre ; si vous ne savez pas rembourser ; si l’application plante au moment précis où l’on paierait. Mettez une date, écrite, à laquelle vous déciderez.`,
        `**En attendant, posez les fondations** que tous les modèles réclament : un compte, une identité du payeur, un journal des événements, un rôle d’administration. C’est peu de travail au début.`,
        `**Changer ensuite** ne se paie pas pareil selon la direction.`,
      ], list: [
        `**De gratuit à abonnement :** droits, mur, reçus, et le traitement des anciens. Moyen, délicat à annoncer.`,
        `**De commission à abonnement du professionnel :** cinq tiroirs sur sept sont déjà ouverts. Le plus doux des changements.`,
        `**D’abonnement à commission :** il faut maintenant connaître chaque transaction, donc refaire les commandes. Lourd.`,
        `**De publicité à payant :** emplacements à retirer, promesses aux annonceurs à finir, public venu pour du gratuit. Lourd, et lent.`,
        `**D’interne à produit vendu :** séparer les données de chaque entreprise, les comptes, les droits. Presque une deuxième application.`,
        `**D’un montage sans code au code :** possible, si les données sortent proprement. Voir [l’application no-code et son mur](${L.nocode}) avant d’y mettre l’argent des gens.`,
      ] },
      { heading: 'Vendre son application, la financer', body: [
        `**Vendre l’application elle-même** est possible : Google et Apple prévoient le transfert. Chez Google, il [emporte les utilisateurs, les statistiques, les notes et la fiche](${X.transfert}), mais pas les rapports de versement. Apple décrit [ses conditions de transfert](${X.transfertapple}). L’acheteur regarde trois choses que l’on prépare dès le premier jour : à qui sont les comptes, à qui est le code, et des revenus que la banque confirme. Une application publiée au nom d’un prestataire se vend mal, et parfois pas du tout.`,
        `**Financer une application mobile** : quatre voies ordinaires. Vos moyens, avec une première version étroite. Un premier client qui paie pour son propre besoin. Des associés. Les dispositifs publics pour les startups, à vérifier auprès d’eux. Dans tous les cas, la même page ouvre la porte : un moment, un payeur, une preuve, ce qu’il faut construire. C’est celle qui suit.`,
      ] },
      { heading: 'La fiche « modèle de revenu », remplie', body: [
        `Une page, pour l’application construite « Ghorza ». Recopiez les titres, remplacez le reste. Elle tient sur une feuille, et elle se joint à une demande de devis.`,
      ], list: [
        `**L’application :** mettre en relation des clientes et des couturières, à Alger, Blida et Sétif.`,
        `**Le moment :** la robe est essayée et gardée.`,
        `**Qui est contente :** la couturière, qui vient de gagner une cliente ; la cliente, qui n’a pas couru.`,
        `**Qui paie :** la couturière. **Modèle principal :** commission par jeton prépayé. **Second :** espace professionnel avec agenda et mesures. **Écarté pour l’instant :** publicité, abonnement des clientes.`,
        `**Ce que l’on ferait sans nous :** demander à une tante, appeler trois ateliers, passer deux fois.`,
        `**Comment elle paie :** recharge par carte CIB ou Edahabia, ou chez un agent ; virement pour les ateliers. Sur le web, dans son espace.`,
        `**Porte du store :** service rendu dans la vraie vie, donc paiement propre ; règles relues le 3 décembre 2026, à relire avant l’envoi.`,
        `**À construire d’abord :** compte, commande et cinq états, photo de mesure, jeton et relevé, rappel à quatre jetons, pause à zéro, litige, remboursement, écran d’administration, deux langues.`,
        `**Ce qui peut casser :** la cliente et la couturière se passent de nous à la deuxième robe. **Notre réponse :** mesures gardées, rappel de retouche, avis vérifié.`,
        `**Ce que l’on mesure :** demandes, robes gardées, deuxième recharge, minutes d’assistance.`,
        `**Pour dire oui (seuil construit) :** sur vingt couturières, dix rechargent une deuxième fois sans appel de notre part. **Pour dire non :** moins de cinq ; alors on essaie l’espace professionnel seul.`,
        `**Qui décide, quand :** la fondatrice, huit semaines après l’ouverture, à une date déjà écrite.`,
      ] },
      { heading: 'Avant de demander un devis : la liste', body: [
        `Cochez ce que vous savez. Les trous sont votre travail de la semaine.`,
      ], list: [
        `Le moment, en une phrase qui ne contient ni « plateforme » ni « solution ».`,
        `Le payeur, nommé par son métier ou sa situation, et dix personnes réelles qui lui ressemblent.`,
        `Ce que dix conversations ont appris, y compris ce qui vous a déplu.`,
        `Numérique, objet, service sur place, organisation : la porte, règles ouvertes sous les yeux.`,
        `Les deux moyens de paiement retenus, et ce que votre banque a répondu.`,
        `Qui tient l’argent, à chaque étape, et qui le rend.`,
        `Remboursement, annulation, litige : cinq lignes chacun.`,
        `Ce qui est gratuit, pour qui, et à quoi cela sert.`,
        `Comptes des stores et profil de paiement au nom de l’entreprise.`,
        `Les trois chiffres du dimanche, et la personne qui les regarde.`,
        `Arabe, français, ou les deux, jusque dans les reçus et les messages.`,
        `La date à laquelle vous direz oui, non, ou autrement.`,
      ] },
      { heading: 'Les questions à poser à une agence', body: [
        `Posez-les à Symloop aussi. Une réponse claire est courte.`,
      ], ordered: [
        `Quel est notre moment, d’après vous, et qu’est-ce qui vous ferait changer d’avis ?`,
        `Quelle porte du store, quelle règle exacte, relue quand ?`,
        `Montrez-nous la liste des écrans d’administration. Où rembourse-t-on ?`,
        `Que se passe-t-il quand le paiement réussit et que l’application se ferme ?`,
        `Comment testez-vous la restauration, l’achat en attente, la carte refusée ?`,
        `Si nous changeons de modèle dans un an, que garde-t-on ?`,
        `À quel nom sont les comptes des stores, le profil de paiement, le code, le serveur ?`,
        `Que voit-on à la première démonstration, et peut-on y voir un vrai paiement d’essai ?`,
        `Qui relit les règles des stores après la sortie, et comment nous prévient-on ?`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application en Algérie', body: [
        `Nous ne classons personne ici. Pour un projet qui doit encaisser, la bonne entreprise est celle qui parle de remboursement avant de parler de couleurs, qui vous montre une application en service avec un vrai chemin de paiement, et qui met les comptes à votre nom.`,
        `Pour comparer, partez de ces listes : [les entreprises de développement d’applications en Algérie](${L.top}), [le développement d’applications mobiles](${L.entreprises}), et, si votre modèle est un abonnement professionnel, [le développement SaaS en Algérie](${L.saasdev}). Appelez-en trois, envoyez la même fiche, comparez les questions qu’on vous pose en retour.`,
      ] },
      { heading: 'Comment Symloop construit une application qui encaisse', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Nous construisons des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA. Plus de 100 projets livrés, note de 5,0 sur Clutch.`,
      ], ordered: [
        `**La fiche d’abord.** Une séance sur le moment, le payeur, la porte. Si le modèle 5 ou 6 suffit, nous le disons.`,
        `**Un périmètre écrit.** Écrans du client, du professionnel et de l’équipe ; états de la commande ; reçus, remboursements, rappels.`,
        `**Le chemin de l’argent en premier.** La première version traverse tout, d’une commande à une ligne de relevé, même si peu de choses sont jolies.`,
        `**Une démo toutes les deux semaines**, avec les cas qui fâchent : carte refusée, réseau coupé, reçu présenté deux fois.`,
        `**Code et comptes à votre nom**, stores et paiement compris, dès l’ouverture.`,
      ], after: [
        `Nous ne promettons pas de revenu : personne ne le peut honnêtement. Nous promettons que le jour où quelqu’un veut payer, tout est prêt derrière. Voir [nos applications mobiles](${L.mobile}) ou [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment monétiser une application mobile en Algérie ?', a: 'Trouvez le moment où quelqu’un est content de payer, puis choisissez un des six modèles : l’utilisateur paie, commission, professionnel qui paie, publicité ou sponsor, ventes de votre entreprise, usage interne qui économise du travail. Vérifiez ensuite le moyen de paiement réel de votre public et la règle du store, et construisez le chemin de l’argent dès la première version.' },
        { q: 'Comment une application gratuite gagne-t-elle de l’argent ?', a: 'Elle est gratuite pour un côté et payée par un autre : le professionnel, l’annonceur, une part sur la transaction, ou l’entreprise qui vend ses propres produits. Elle peut aussi être gratuite au début et payante pour une partie utile. Une application interne est gratuite pour tous et rapporte par le travail qui n’est plus perdu.' },
        { q: 'Peut-on vendre un abonnement sur Google Play depuis l’Algérie ?', a: 'Au 3 décembre 2026, la page officielle de Google sur les pays pris en charge coche l’Algérie pour l’inscription des développeurs et pour celle des marchands, et la page d’aide sur le versement indique que les marchands en Algérie reçoivent un virement depuis les États-Unis, en dollars. Vérifiez avec votre banque qu’elle reçoit ce virement, et que vos utilisateurs ont une carte acceptée par Google Play.' },
        { q: 'Et sur l’App Store depuis l’Algérie ?', a: 'L’Algérie figure parmi les vitrines de l’App Store. Pour vendre, Apple demande de signer l’accord des applications payantes et de saisir des coordonnées bancaires en choisissant le pays de la banque. Nous n’avons pas trouvé de liste publique des pays de banque acceptés : vérifiez dans App Store Connect avant de bâtir votre modèle dessus.' },
        { q: 'Peut-on faire payer par carte CIB ou Edahabia dans l’application ?', a: 'Pour des objets livrés ou des services rendus dans la vraie vie, les règles des deux stores prévoient un autre paiement que le leur, donc le vôtre : carte, espèces, agent, virement. Pour du contenu ou une fonction numérique débloqués dans l’application, la règle générale est le paiement du store, avec des exceptions à relire au moment du projet.' },
        { q: 'Faut-il mettre de la publicité ?', a: 'Rarement au début. Elle demande beaucoup de passages et peut gâcher le moment qui fait revenir. Un sponsor local, choisi dans votre métier et clairement marqué, est souvent une meilleure première étape. Si vous passez par une régie, vérifiez dans votre compte les formes de versement proposées et respectez les règles d’annonces des stores.' },
        { q: 'Qu’est-ce qu’un achat intégré, et que faut-il construire autour ?', a: 'C’est un achat qui passe par le store pour débloquer quelque chose dans l’application. Autour, il faut des produits créés dans les consoles, une vérification par votre serveur, les cas d’achat en attente, de paiement refusé, d’annulation et de remboursement, et un bouton pour restaurer les achats.' },
        { q: 'Comment prendre une commission si les clients paient en espèces ?', a: 'Trois constructions : encaisser pour tous puis reverser, envoyer un relevé à la fin du mois, ou faire prépayer un solde dont chaque commande tenue retire une part. Le solde prépayé évite de courir après l’argent, à condition d’avoir un relevé clair, un rappel avant zéro et une pause qui ne touche pas aux commandes en cours.' },
        { q: 'Combien d’utilisateurs faut-il avant de monétiser ?', a: 'Il n’y a pas de nombre magique. Regardez plutôt si des personnes reviennent sans rappel et atteignent le moment. Dix professionnels qui paient deux fois apprennent davantage que dix mille installations. Fixez la date de la décision dès le départ.' },
        { q: 'Peut-on changer de modèle de revenu après la sortie ?', a: 'Oui, mais le coût dépend de la direction. Passer d’une commission à un abonnement du professionnel reprend la plupart des pièces. Passer d’un abonnement à une commission oblige à connaître chaque transaction. Posez dès le début un compte, un payeur séparé de l’usager, un journal et des rôles : ils servent à tous les modèles.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Une application ne gagne pas d’argent. Un moment, dedans, en gagne.' },
      { after: 11, text: 'Le deuxième paiement en dit plus que le premier.' },
    ],
    cta: { eyebrow: 'Votre application, votre moment', title: 'Trouvons qui est content de payer', body: 'Envoyez-nous la fiche, même à moitié remplie, ou racontez la journée de la personne qui se sert de votre application. C’est assez pour dire quel modèle essayer et quoi construire en premier. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.idee, kind: 'Idée', name: 'Seize problèmes pour une application' },
      { href: L.publier, kind: 'Stores', name: 'Publier une application en Algérie' },
      { href: L.marketplace, kind: 'Commission', name: 'Créer une marketplace en Algérie' },
      { href: L.saas, kind: 'Abonnement', name: 'Lancer un SaaS en Algérie' },
      { href: L.paiement, kind: 'Paiement', name: 'Solutions de paiement en ligne' },
      { href: L.numeriques, kind: 'Annuaire', name: 'Plateformes de produits numériques' },
      { href: L.mobile, kind: 'Services', name: 'Applications iOS et Android' },
      { href: L.contact, kind: 'Contact', name: 'Remplir la fiche ensemble' },
    ] },
  },
  en: {
    kind: 'Revenue model · Mobile app · Algeria · 2027', title: 'Monetising a mobile app in Algeria (2027): how an app earns money, six models',
    dek: 'Monetising a mobile app in Algeria (2027): who pays, at what moment, and what must be built to make it possible. Six models, the Google Play and App Store rules read at the source, commission in cash, subscriptions, advertising, and a filled-in revenue model sheet.',
    publishedAt: 'December 2026', readTime: '19 min read', author: 'Symloop', about: ['Monetising an app', 'How an app earns money', 'App business model', 'In-app purchase', 'Commission', 'Advertising in an app'],
    intro: [
      `**Monetising a mobile app in Algeria (2027) means choosing a moment before choosing a price.** An app does not earn money. A moment in it does: the one when someone is glad to pay. That someone is the user, a professional, an advertiser, or your own company, which stops losing work.`,
      `This page is for whoever owns an app or wants to have one built; it is not about apps that promise to pay their users. The example that comes back, a sewing app called “Ghorza”, is **a constructed example**, like all its numbers. The rules of Google and Apple were read on 3 December 2026 on their official pages, linked each time. No rates or prices here: they change, and they are not where you start.`,
    ],
    sections: [
      { heading: 'It is installed, people like it, it brings in nothing', body: [
        `The app is out. Friends downloaded it, then friends of friends. Everyone says well done. Six months later the founder asks: “And now, how do we earn money?” The answer comes quickly, and it hurts: you need accounts, which do not exist; a space for professionals, which does not exist; a payment path, receipts, a dashboard for the team. You rebuild the house in order to put a till in it.`,
        `The revenue model is not a poster you stick on at the end. It decides what will be built. **Choose a model: the till moves along the day of the same app.**`,
      ], visual: 'caisse', after: [
        `**One app, six moments, six different customers.** At eight, at install, nobody pays: nothing has happened yet. At eight twenty, someone who sews opens a pattern in her size. At ten fifteen she looks for fabric, and it is the haberdasher who would like to be seen. At six forty in the evening a dress is tried and kept: the seamstress has just gained a customer. The screens are the same; the software is not.`,
        `**What this changes in the first meeting.** You no longer ask “which subscription?” but “at what time, who, and why with a smile?”. If you cannot answer, no payment screen will answer for you.`,
      ] },
      { heading: 'How an app earns money: the questions people type, answered', body: [
        `These questions reach Google every day. Here are short answers; the detail is further down.`,
      ], list: [
        `**Creating an app to earn money, where do you start?** With a problem someone already pays to solve, in time, in fuel or in lost orders. [Sixteen problems to test before developing](${L.idee}) may save you one app too many.`,
        `**How does a free app earn money?** Free for one, paid by the other: the professional, the advertiser, the share taken on a sale, or the company selling its own products. Free is one side of the table, never the whole table.`,
        `**How does the Waze app earn money?** The driver does not pay. For a long time advertisers paid to appear on the map; the Waze Ads help page announced [the end of that own programme after 31 August 2023](${X.waze}) and its move to Google Ads technology. The useful lesson: it monetises a very precise attention, someone on the road, near a place.`,
        `**What is an in-app purchase?** A payment that goes through the phone’s store to unlock something in the app. It is created in the store’s console, and your server must check it.`,
        `**Freemium?** One part free for ever, one part paid. Useful if the free part helps without using up the need.`,
        `**Making an app profitable?** Making what it brings in or saves exceed what it asks for each month: server, messages, support, updates. An internal app can be profitable without a single paying customer.`,
        `**Selling an app, financing one?** Two questions different from revenue, dealt with below.`,
      ], after: [
        `To see what already exists here, and on which side of the table the money arrives, open [Algerian apps](${L.apps}) and do the exercise: for each one, who pays, and when?`,
      ] },
      { heading: 'The moment test: five questions before the first screen', body: [
        `Take a sheet of paper. Write the day of the person who will use the app, hour by hour. Then ask these five questions of each line, in this order.`,
      ], ordered: [
        `**What has just been sorted out?** A moment that pays is almost always the end of a nuisance: a piece found, an appointment made certain, a doubt lifted. If nothing is sorted out, there is nothing to pay for.`,
        `**For whom?** Not always the person holding the phone. The dress that is kept helps the customer a little and the seamstress a lot.`,
        `**What would this person do without the app?** Call, travel, wait, pay someone. That is your real competitor, and often your only honest measure of value.`,
        `**Does she have a way to pay, there, in her hand?** A card the store accepts, a CIB or Edahabia card, cash, an agent on the corner, a company transfer. Without a way to pay, a good moment remains a good memory.`,
        `**Will it come back?** A wedding dress, once. A diary, every morning. A one-time moment bears a commission or a purchase; a moment that returns bears a subscription.`,
      ], after: [
        `Then do the only study that counts: show the moment to ten people of that trade, with a mock-up, and ask them to **book** something real, a slot, a first place, a trial month with their real data. Compliments are not answers.`,
      ] },
      { heading: 'The six models, with what breaks in Algeria', body: [
        `For each model: who pays, when, what must be built, and the place where it breaks here.`,
      ], list: [
        `**1. The user pays to use it.** Subscription, one-off purchase, content unlocked. When: after the first service rendered. To build: accounts, access rights, trial, store purchase, checked receipts, restoring, cancelling. What breaks: many users have no card accepted by the store in their phone. Count them first, among your own audience.`,
        `**2. Commission on a transaction.** Marketplace, delivery, ride, booking. When: at the transaction kept, not promised. To build: the order and its states, the calculation of the share, statement, dispute, refund, balance. What breaks: the customer pays the professional in cash, so your share is in a pocket that is not yours.`,
        `**3. The professional pays.** A highlighted listing, a shop, a diary, a working tool. When: every month, or after a useful first month. To build: a professional space, often on the web, roles, reminders, receipts, a dashboard that proves what he gained. What breaks: he is sold “visibility”, a word he already paid for elsewhere. Sell him appointments that were kept.`,
        `**4. Advertising and sponsorship.** When: at each view, or monthly for a local sponsor. To build: marked slots, counting without duplicates, a report to the advertiser, compliance with store rules. What breaks: too few people at first. One sponsor from the trade, chosen by hand, makes more sense than ten banners.`,
        `**5. The app sells what the company already sells.** Orders, appointments, parts, meals, loyalty points. When: at the order. To build: a catalogue tied to real stock, ordering, delivery, confirmation, loyalty. What breaks: the refused parcel and the wrong stock. The app will not make people forget either.`,
        `**6. The internal app.** Nobody pays. When: at each error avoided, each hour given back. To build: roles, work without a network, measurement before and after. What breaks: nothing was measured before, so nobody believes the gain afterwards.`,
      ], after: [
        `Models 5 and 6 are often forgotten because they do not look like founder stories. For a company that already exists, they are still the first to look at: the customer is there, the goods are there, the nuisance is known.`,
      ] },
      { heading: 'What each model makes you order', body: [
        `Two quotes for “the same app” can be far apart without anyone lying: one assumes a payment, the other does not. **Tick one or several models: the drawers open.**`,
      ], visual: 'tiroirs', after: [
        `**Hybrids that hold reopen the same drawers.** Out of the seven drawers of the professional space, five are already open when you have commission: the same statement, the same payment, the same roles. Advertising and subscription share almost nothing, and one gets in the way of the other: whoever pays no longer wants to see ads, so you must also build their disappearance.`,
        `**The rule we suggest:** one main model from the first version, a second one only if at least half of its drawers are already open, and never a third before the first has paid twice.`,
        `**Administration counts among the drawers.** Suspending an account, correcting a receipt, giving money back, finding who did what: without these screens, the developer becomes your customer service. Our [custom software](${L.soft}) team puts them in the scope from page one.`,
      ] },
      { heading: 'What is not a revenue model', body: [
        `Four sentences often heard, and what they hide.`,
      ], list: [
        `**“We will see later.”** Later, you will have to add accounts for people who have none, and ask money for what was given. It is a decision, taken by forgetting.`,
        `**“We will sell the data.”** No. Google Play’s user data policy says [not to sell personal and sensitive user data](${X.donnees}), and Apple’s frames how it may be shared (5.1.2 of the [App Review Guidelines](${X.review})). And a betrayed user does not come back.`,
        `**“We only need a lot of people.”** A lot of people without a moment is a server bill.`,
        `**“We will put a Premium button.”** Premium meaning what? If the next sentence does not describe a nuisance that stops, the button will decorate the screen.`,
      ], after: [
        `There is a false friend too: the disguised subsidy. An app that lives only because the founder pays the server does have a model, it is called your account. Give it an end date.`,
      ] },
      { heading: 'The stores’ gate: digital content, objects, services', body: [
        `Before drawing the payment screen, one question decides the path: **is what is paid for consumed in the app, or in real life?** Tick what you sell.`,
      ], visual: 'douane', after: [
        `**Google Play.** The payments policy, read on 3 December 2026, says that Play-distributed apps requiring payment for access to digital features or content [must use Google Play’s billing system unless sections 3, 8 or 9 apply](${X.play}). The same page says that system must not be used when the payment is primarily for physical goods, such as groceries or clothing, or physical services, such as transport, cleaning or food delivery.`,
        `**Apple.** The [App Review Guidelines](${X.review}) (last update displayed: 16 October 2026) say in 3.1.1 that unlocking features or content within the app requires in-app purchase, and that the app may not use its own mechanisms, such as licence keys or QR codes. In 3.1.3(e), for physical goods or services consumed outside the app, a method other than in-app purchase must on the contrary be used.`,
        `**Three cases in the middle.** The live lesson between two people: Apple (3.1.3(d)) allows another payment, and [Google’s questions and answers](${X.playfaq}) do not require it for an online service between two individuals that cannot be replayed. The lesson from one to many: in-app purchase at Apple. Access sold directly to an organisation for its employees or students: Apple accepts it outside in-app purchase (3.1.3(c)), but a sale to an individual or a family must go through it.`,
        `**The “reading only” case.** Google writes that [any app may be consumption-only](${X.playfaq}): the user logs in and finds what was paid for elsewhere. Apple (3.1.3(b)) lets users access what was bought on your site, provided those items are also offered as in-app purchases in the app. So the two stores do not say the same thing: your software must be able to behave differently on each.`,
        `Regional programmes provide exceptions, and these texts change several times a year. Read them again when signing, and have the scope state who reads them afterwards. The path of accounts, tests and review is in [publishing an app in Algeria](${L.publier}).`,
      ] },
      { heading: 'Selling from Algeria on Google Play and the App Store: what the official pages say', body: [
        `Here is what we read on 3 December 2026, and nothing else.`,
      ], list: [
        `**Google Play, registration.** The page of [supported locations for developer and merchant registration](${X.pays}) has an Algeria row, ticked for both, with the US dollar as the developer’s default currency.`,
        `**Google Play, payout.** The bank account help page writes that [merchants in Algeria receive payments via wire transfer from the United States, in US dollars](${X.virement}), and advises working with your bank for the right details. It asks for an account in the country where the merchant profile is registered.`,
        `**Google Play, profile.** [The country of the payments profile cannot be changed afterwards](${X.profil}). So choose the company’s name and country before clicking.`,
        `**Google Play, buyers.** Algeria is in the list of countries where [paid apps are available](${X.payant}). As for payment methods, it has no row of its own in [the page of accepted methods](${X.moyens}); the “other countries” heading names American Express, Discover, Mastercard and Visa cards. That page names neither CIB nor Edahabia.`,
        `**App Store, storefront.** Algeria is among [the App Store storefronts](${X.vitrines}). For buyers, Apple states for Algeria [“Most credit and debit cards”](${X.applemoyens}), without naming CIB or Edahabia.`,
        `**App Store, payout.** To sell, [the account holder must sign the Paid Apps Agreement](${X.accords}), then [enter banking information, choosing the bank’s country](${X.banque}). We found no public list of accepted bank countries: check in App Store Connect, with your account and your bank, before building on this model.`,
      ], after: [
        `**What it means for the software.** A model based on store purchases depends on two checks no developer can make for you: does your bank receive this transfer, and do your users have an accepted card? Do both first; they require not one line of code. For a file, a course or a template sold outside an app, see also [platforms for digital products in Algeria](${L.numeriques}).`,
      ] },
      { heading: 'Paying in Algeria: card, cash, agent, code', body: [
        `For physical goods and services, the payment path is yours. Here are the choices, seen by the builder. Existing solutions are gathered in [online payment in Algeria](${L.paiement}).`,
      ], list: [
        `**CIB or Edahabia card.** Immediate online payment. To build: the round trip to the payment page, the case where the customer closes too early, and a single order even if the answer arrives twice. An order is paid when **your server** learns it, not when the screen says so.`,
        `**Transfer by phone, such as BaridiMob.** Simple for the customer, silent for your software if there is no automatic link. To build: a unique reference to copy, a matching screen for the team, an announced delay, and the refusal of the same proof sent twice.`,
        `**Cash on delivery.** To build: the states of the trip, the amount handed over, the courier’s evening settlement, the explained difference.`,
        `**Agent or point of sale.** A shopkeeper collects for you. To build: an agent account, a ceiling, a numbered receipt, a statement. Useful where cards are missing but the shop is near.`,
        `**Code or top-up card.** Handy, and a trap: for digital content unlocked **inside** an iPhone app, Apple rules out home-made mechanisms such as keys or codes (3.1.1). A code remains conceivable for a service rendered in real life. Decide with the rule open in front of you.`,
        `**Company transfer.** For professionals and organisations. To build: quote, reference, access opened on receipt, a reminder before the due date, not after.`,
      ], after: [
        `Two methods well finished are worth more than six half done. Choose the one of the majority, and the one of those who do not have the first.`,
      ] },
      { heading: 'Commission when the money passes hand to hand', body: [
        `The customer pays the seamstress for the dress, in notes. The platform did its work and received nothing. Three constructions are possible.`,
        `**Collect for everyone**, then pay out: clean on screen, heavier behind, since holding other people’s money brings obligations to study with an adviser; [our page on marketplaces](${L.marketplace}) explains the circuit. **Invoice afterwards**: you add up the month and send a statement, accepting that some will not pay. **The prepaid balance**: the professional buys tokens in advance, and each order kept takes one out. **Drag the orders: the jar empties.**`,
      ], visual: 'bocal', after: [
        `**What the jar forces you to build.** A line-by-line statement the seamstress understands without calling. A reminder well before zero. A pause that does not touch current orders: the customer waiting for her dress has done nothing wrong. A token given back when the order is cancelled, with the reason. A top-up by card, agent or transfer. And a written rule for the unused token on the day someone leaves.`,
        `**And the moment first.** A token leaves when the dress is kept, not when the request arrives. If you charge for the promise, the professional will argue over every line, and she will be right.`,
        `**The leak, said calmly.** After the first dress, the two know each other and can do without you. You do not prevent that by hiding numbers. You give a reason to stay: diary, measurements kept, reminder, verified review, dispute settled. Here model 3 comes to the rescue of model 2.`,
        `**Top-up and the stores.** Here the token pays the platform’s share of a service rendered in real life, by a professional. The safest is to place the top-up in the professional’s web space, and to have this point reviewed before submitting.`,
      ] },
      { heading: 'Free, trial, wall: where to stop the hand', body: [
        `The paywall is a line in a journey. Too early, you ask money from someone who has seen nothing. Too late, she has already finished. **Move the wall: the five numbers change.**`,
      ], visual: 'echelle', after: [
        `**A trial is counted in service rendered, not only in days.** Seven days’ trial for an app opened twice a month is a trial of nothing. Offer three patterns, ten appointments, one month carried through, according to what makes the moment felt.`,
        `**Say before what will happen after.** Google’s subscriptions policy asks you to [state clearly the offer terms, its cost, the billing frequency, and whether the subscription is needed](${X.abo}); for a trial, to say when it becomes paid and how to cancel. It is also the best way not to spend your evenings answering angry people.`,
        `**Do not take back what was acquired.** Apple writes in 3.1.2 that if an existing app moves to subscription, [it should not take away the primary functionality existing users have already paid for](${X.review}). Keep the early ones apart, in the code as well: an arrival date, a right, a readable exception.`,
        `**Free with a role.** It serves to show, to fill one side of the table, or to bring people back. If it has none of these three roles, it is a habit.`,
      ] },
      { heading: 'The calculation to the end: a constructed example', body: [
        `Let us take the ladder again, with the wall at the moment. All these numbers are invented to show the method: they are neither results nor benchmarks.`,
      ], ordered: [
        `**A thousand installs.** Something to be proud of, not a revenue.`,
        `**610 open an account.** The other 390 looked and left: did the app ask for a number before being of use?`,
        `**312 reach the moment.** They open the complete pattern, in their size. This is the figure to look after.`,
        `**64 pay once.** About one in five of those who knew the moment, and one in sixteen of the installs. Two ways of saying the same thing, and only one helps you decide.`,
        `**38 pay a second time.** The 26 missing did not all refuse: some cards expired, some changed phone and could not find their purchase.`,
      ], after: [
        `**Where do you push?** A hundred more installs, at the same proportions, would give about six paying users. A hundred more existing accounts brought to the moment would give about twenty. In this example, repairing the path is worth three times as much as filling the entrance. And finding ten of the twenty-six missing takes only a button and a reminder.`,
        `Your sheet will hold other numbers. What stays is the order: moment, second payment, and only then installs.`,
      ] },
      { heading: 'The life of a subscription: seven events to build', body: [
        `The first payment is one screen. The seven events around it are the real software. **Choose an event: the padlock, the screen and the server answer.**`,
      ], visual: 'cadran', after: [
        `**Checking on the server.** Google asks you to [send the purchase token to your server](${X.securite}), to grant the right only if the purchase is in the purchased state, and notes that this token is unique, so usable as a key. Without acknowledgement of the purchase within three days, it is refunded automatically. An app that believes its own phone gets fooled; an app that forgets to acknowledge refunds its customers without knowing it.`,
        `**The pending purchase.** Some payments are completed later, and a family member may have to approve. Google says it plainly: [grant the right only when the purchase moves from pending to purchased](${X.integrer}).`,
        `**The declined payment.** During the grace period, [the user keeps access; in account hold, you block it](${X.cycle}). At Apple, [the grace period is enabled in the console](${X.grace}). A refusal is often an expired card, not a goodbye: write the message accordingly.`,
        `**Restoring.** Apple asks for [a restore mechanism, such as a “Restore Purchases” button](${X.restaurer}), and not to restore automatically, especially at launch. Test it with a really new phone: nobody thinks of it until a customer calls.`,
        `**Cancelling.** Google asks, in the app, for [access to an easy online way to cancel](${X.abo}); the person keeps what she paid for until the end of the period. An easy cancellation costs less than public anger.`,
        `**Refunding.** Play makes you [responsible for your own refund policy](${X.rembourse}). Write it in five lines, and build what follows it: the right closed, the trace kept.`,
        `The question of rhythm, month or year, and that of the calendar of subscription software are covered in [launching a SaaS in Algeria](${L.saas}).`,
      ] },
      { heading: 'Family, team, shared phone', body: [
        `One phone for two sisters, one account for four sales assistants, a subscription offered by a brother abroad: these are ordinary cases here, and they arrive in the first week.`,
      ], list: [
        `**The stores’ family sharing.** At Apple it is decided per product, for [six family members at most](${X.famille}); once turned on, it cannot be turned off. Choose beforehand.`,
        `**The payer is not the user.** In the database, separate the person who pays, the person who uses, and the company that owns. Three fields at the start, a building site later.`,
        `**The team.** For a professional, named seats that a manager opens and closes. A shared password always ends up leaving with someone.`,
        `**The lost phone.** Rights attached to the account, not to the device; a return possible with a verified number.`,
        `**Without an account, when possible.** Apple asks that an app with no significant account features be usable without logging in, and that [the account can be deleted in the app](${X.review}) (5.1.1(v)).`,
      ] },
      { heading: 'Ordinary fraud, and what you build against it', body: [
        `No genius needed: most cheating is banal. You plan for it without treating every customer as a suspect.`,
      ], list: [
        `**The fake payment screen.** A retouched capture. Answer: a reference, a matching step, never an opening on an image alone.`,
        `**The double top-up.** The same receipt shown twice. Answer: a unique number, a polite refusal.`,
        `**Serial accounts for the trial.** Answer: one trial per verified number, and a trial that gives enough to judge, not enough to live on.`,
        `**The fake order between accomplices**, for points or a bonus. Answer: reward the service kept, set a ceiling, look at pairs that come back too often.`,
        `**The click that is not one.** Answer: remove duplicates, show the advertiser the number you removed. That reassures him more than a large figure.`,
        `**The employee who arranges things.** Answer: roles, a log, a second person for refunds.`,
      ], after: [
        `Each check costs honest customers a gesture. Start with the first three, measure, then add.`,
      ] },
      { heading: 'Advertising: when it helps, when it drives people away', body: [
        `Advertising is the model quoted first, and often the one to look at last. It needs many views, and it sells the attention you spent months winning.`,
        `**The local sponsor, first.** A haberdasher pays to appear to the woman looking for fabric, in her commune. An agreement, a slot marked “sponsored”, a report every month. A sponsor is found with a phone call; he needs neither an ad network nor a crowd.`,
        `**The ad network, next.** For payouts, AdMob’s page lists forms of payment [depending on the address: check, electronic transfer, wire transfer](${X.admob}); we found no table there naming Algeria. AdSense’s page has an Algeria row, for AdSense and YouTube: [check and wire transfer yes, electronic funds transfer no](${X.adsense}). Open your account and read what it really offers before depending on it.`,
        `**The rules.** Google considers ads [part of your app](${X.pub}): no full screen that appears unexpectedly, no ad that cannot be closed after fifteen seconds, no obligation to click in order to use the app. Apple forbids forcing people to rate or to download something else (3.2.2(x)).`,
      ], after: [
        `**What not to do:** an ad between the person and her moment. She was about to be glad; it is the worst possible second.`,
      ] },
      { heading: 'Your own sales, and the app nobody pays for', body: [
        `**Selling what you already sell.** A shop, a clinic, a chain of cafés does not need to invent a revenue: it has a counter. The app extends it. The moment is the order without a call, the true stock, the appointment kept. For meals, fabric or an on-site service, the payment path is yours. Loyalty brings people back if it is tied to the till; [our page on loyalty programmes](${L.fidelite}) shows how. Google specifies that earned points may be given without its billing, but that [points sold in the app for digital content must go through it](${X.playfaq}).`,
        `**Saving.** In the example’s workshop, a mislaid piece is cut again. The app scans, shows where it is, and nobody cuts again. Its revenue is the fabric not wasted and the hour given back.`,
      ], list: [
        `**Before building:** count for two weeks, by hand. Pieces cut again, hours of searching, forgotten orders.`,
        `**After:** count the same lines again, in the same way, by the same person.`,
        `**The manager’s sentence:** “We used to cut eleven pieces again every fortnight, now it is three” (constructed numbers). It is worth more than a board full of colours.`,
        `**The second use:** an internal tool that holds six months with you may interest others in your trade. It is then subscription software, so [another project, to be tested as such](${L.ideesaas}).`,
      ] },
      { heading: 'The diaspora: two stores, two ways to pay', body: [
        `A brother in Lyon pays for his sister’s dress in Sétif. He has a card accepted everywhere; she pays in notes. The app is the same, the store’s country is not. It is a construction problem, and it is solved well if raised at the start.`,
      ], list: [
        `**Two countries, two storefronts.** Store products are set by country. A purchase available to one may not be available to the other: plan the “not available here” screen.`,
        `**Offering is not transferring.** For a service in real life, the brother pays an order whose beneficiary is his sister: two numbers, two message languages, a receipt for him, tracking for her.`,
        `**For digital content**, go through the store of the buyer, and attach the right to an account, not to a country. Digital vouchers and gift cards usable in the app go through in-app purchase at Apple (3.1.1).`,
        `**Two currencies on screen**: display the payer’s, keep the transaction’s in the database, never add the two together.`,
        `**Two phone numbers**: an account must accept more than one country, and find the person who changes SIM.`,
        `**A company abroad?** That is a question of structure, to see with an adviser. On the software side, remember that the country of the payments profile cannot be changed afterwards.`,
      ] },
      { heading: 'Measuring with small numbers, honestly', body: [
        `At first you have twelve paying users. You do not draw a curve with twelve paying users. You call them.`,
      ], list: [
        `**Activation:** the share of new accounts that reach the moment in the first week. That is Sunday morning’s figure.`,
        `**Paid moment:** of those who reach it, how many pay. Follow it by arrival group, not as a total since the beginning.`,
        `**Return:** how many pay a second time, or come back to the moment the following month.`,
        `**Reason for leaving:** one question, three possible answers, one free line.`,
        `**Money really received:** the bank’s, minus refunds, not the screen’s. A gap between the two is your first investigation.`,
        `**Work per customer:** the minutes of support. A model that brings in little and makes the phone ring a lot is not a model.`,
      ], after: [
        `**What you do not conclude:** going from twelve to fifteen paying users is not a trend. Change one thing only, wait a full cycle, write beforehand what you will do with the result. And note the weeks of Ramadan, of the return to school, of holidays: they explain more rises than your ideas do.`,
      ] },
      { heading: 'When not to charge yet, and changing model later', body: [
        `**Wait** if nobody has yet come back without a reminder; if one side of the table is empty, since a marketplace without seamstresses has nothing to sell; if you do not know how to refund; if the app crashes at the very moment people would pay. Set a date, in writing, on which you will decide.`,
        `**Meanwhile, lay the foundations** that all models require: an account, an identity for the payer, a log of events, an administration role. It is little work at the start.`,
        `**Changing afterwards** does not cost the same in every direction.`,
      ], list: [
        `**From free to subscription:** rights, wall, receipts, and the treatment of early users. Medium, delicate to announce.`,
        `**From commission to professional subscription:** five drawers out of seven are already open. The gentlest of the changes.`,
        `**From subscription to commission:** you must now know each transaction, so rebuild orders. Heavy.`,
        `**From advertising to paid:** slots to remove, promises to advertisers to complete, an audience that came for something free. Heavy, and slow.`,
        `**From internal to a product sold:** separate each company’s data, accounts, rights. Almost a second app.`,
        `**From a no-code set-up to code:** possible, if the data comes out cleanly. See [the no-code app and its wall](${L.nocode}) before putting people’s money in it.`,
      ] },
      { heading: 'Selling your app, financing it', body: [
        `**Selling the app itself** is possible: Google and Apple provide for transfer. At Google, it [carries the users, the statistics, the ratings and the listing](${X.transfert}), but not the payout reports. Apple describes [its transfer conditions](${X.transfertapple}). The buyer looks at three things you prepare from day one: whose accounts they are, whose code it is, and revenue the bank confirms. An app published in a supplier’s name sells badly, and sometimes not at all.`,
        `**Financing a mobile app**: four ordinary roads. Your own means, with a narrow first version. A first customer who pays for his own need. Partners. Public schemes for startups, to be checked with them. In every case, the same page opens the door: a moment, a payer, a proof, what must be built. It is the one that follows.`,
      ] },
      { heading: 'The “revenue model” sheet, filled in', body: [
        `One page, for the constructed app “Ghorza”. Copy the headings, replace the rest. It fits on one sheet, and it goes with a request for a quote.`,
      ], list: [
        `**The app:** bring together customers and seamstresses, in Algiers, Blida and Sétif.`,
        `**The moment:** the dress is tried and kept.`,
        `**Who is glad:** the seamstress, who has just gained a customer; the customer, who did not run around.`,
        `**Who pays:** the seamstress. **Main model:** commission by prepaid token. **Second:** professional space with diary and measurements. **Set aside for now:** advertising, customer subscription.`,
        `**What people would do without us:** ask an aunt, call three workshops, go there twice.`,
        `**How she pays:** top-up by CIB or Edahabia card, or at an agent; transfer for workshops. On the web, in her space.`,
        `**Store gate:** a service rendered in real life, so our own payment; rules read on 3 December 2026, to be read again before submitting.`,
        `**To build first:** account, order and five states, measurement photo, token and statement, reminder at four tokens, pause at zero, dispute, refund, administration screen, two languages.`,
        `**What may break:** the customer and the seamstress do without us at the second dress. **Our answer:** measurements kept, alteration reminder, verified review.`,
        `**What we measure:** requests, dresses kept, second top-up, support minutes.`,
        `**To say yes (constructed threshold):** out of twenty seamstresses, ten top up a second time without a call from us. **To say no:** fewer than five; then we try the professional space alone.`,
        `**Who decides, when:** the founder, eight weeks after opening, on a date already written down.`,
      ] },
      { heading: 'Before asking for a quote: the list', body: [
        `Tick what you know. The gaps are your work for the week.`,
      ], list: [
        `The moment, in one sentence containing neither “platform” nor “solution”.`,
        `The payer, named by trade or situation, and ten real people who resemble her.`,
        `What ten conversations taught you, including what you did not like.`,
        `Digital, object, on-site service, organisation: the gate, with the rules open before your eyes.`,
        `The two payment methods chosen, and what your bank answered.`,
        `Who holds the money, at each step, and who gives it back.`,
        `Refund, cancellation, dispute: five lines each.`,
        `What is free, for whom, and what for.`,
        `Store accounts and payments profile in the company’s name.`,
        `Sunday’s three figures, and the person who looks at them.`,
        `Arabic, French, or both, right down to receipts and messages.`,
        `The date on which you will say yes, no, or differently.`,
      ] },
      { heading: 'Questions to ask an agency', body: [
        `Ask Symloop too. A clear answer is short.`,
      ], ordered: [
        `What is our moment, in your view, and what would change your mind?`,
        `Which store gate, which exact rule, read when?`,
        `Show us the list of administration screens. Where do refunds happen?`,
        `What happens when the payment succeeds and the app closes?`,
        `How do you test restoring, the pending purchase, the declined card?`,
        `If we change model in a year, what is kept?`,
        `In whose name are the store accounts, the payments profile, the code, the server?`,
        `What do we see at the first demo, and can we see a real test payment in it?`,
        `Who reads the store rules after release, and how are we told?`,
      ] },
      { heading: 'The best companies to develop an app in Algeria', body: [
        `We rank nobody here. For a project that must take payments, the right company is the one that talks about refunds before talking about colours, shows you an app in service with a real payment path, and puts the accounts in your name.`,
        `To compare, start from these lists: [app development companies in Algeria](${L.top}), [mobile app development](${L.entreprises}), and, if your model is a professional subscription, [SaaS development in Algeria](${L.saasdev}). Call three of them, send the same sheet, compare the questions they ask you in return.`,
      ] },
      { heading: 'How Symloop builds an app that takes payments', body: [
        `Symloop is a software company in Algiers and Sétif. We build custom software, iOS and Android apps, web platforms, SaaS and AI systems. More than 100 projects delivered, rated 5.0 on Clutch.`,
      ], ordered: [
        `**The sheet first.** One session on the moment, the payer, the gate. If model 5 or 6 is enough, we say so.`,
        `**A written scope.** Screens for the customer, the professional and the team; order states; receipts, refunds, reminders.`,
        `**The money’s path first.** The first version goes all the way through, from an order to a line on a statement, even if few things are pretty.`,
        `**A demo every two weeks**, with the cases that annoy: declined card, lost network, receipt shown twice.`,
        `**Code and accounts in your name**, stores and payment included, from the opening.`,
      ], after: [
        `We do not promise revenue: nobody honestly can. We promise that the day someone wants to pay, everything is ready behind. See [our mobile apps](${L.mobile}) or [write to us](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you monetise a mobile app in Algeria?', a: 'Find the moment when someone is glad to pay, then choose one of the six models: the user pays, commission, the professional pays, advertising or sponsorship, your company’s own sales, internal use that saves work. Then check the real payment method of your audience and the store’s rule, and build the money’s path from the first version.' },
        { q: 'How does a free app earn money?', a: 'It is free for one side and paid for by another: the professional, the advertiser, a share of the transaction, or the company selling its own products. It can also be free at first and paid for one useful part. An internal app is free for everyone and pays through the work that is no longer lost.' },
        { q: 'Can you sell a subscription on Google Play from Algeria?', a: 'As of 3 December 2026, Google’s official page of supported locations ticks Algeria for developer registration and for merchant registration, and the payout help page states that merchants in Algeria receive a wire transfer from the United States, in US dollars. Check with your bank that it receives this transfer, and that your users have a card accepted by Google Play.' },
        { q: 'And on the App Store from Algeria?', a: 'Algeria is among the App Store storefronts. To sell, Apple asks you to sign the Paid Apps Agreement and to enter banking information, choosing the bank’s country. We found no public list of accepted bank countries: check in App Store Connect before building your model on it.' },
        { q: 'Can people pay by CIB or Edahabia card in the app?', a: 'For delivered objects or services rendered in real life, the rules of both stores provide for a payment other than theirs, so yours: card, cash, agent, transfer. For digital content or a feature unlocked in the app, the general rule is the store’s payment, with exceptions to be read at the time of the project.' },
        { q: 'Should you put advertising in it?', a: 'Rarely at first. It needs many views and can spoil the moment that brings people back. A local sponsor, chosen in your trade and clearly marked, is often a better first step. If you use an ad network, check in your account which payout forms are offered, and follow the stores’ ad rules.' },
        { q: 'What is an in-app purchase, and what must be built around it?', a: 'It is a purchase that goes through the store to unlock something in the app. Around it you need products created in the consoles, a check by your server, the cases of pending purchase, declined payment, cancellation and refund, and a button to restore purchases.' },
        { q: 'How do you take a commission if customers pay in cash?', a: 'Three constructions: collect for everyone then pay out, send a statement at the end of the month, or have a balance prepaid from which each order kept takes a share. The prepaid balance avoids chasing money, provided there is a clear statement, a reminder before zero and a pause that does not touch current orders.' },
        { q: 'How many users do you need before monetising?', a: 'There is no magic number. Look instead at whether people come back without a reminder and reach the moment. Ten professionals who pay twice teach more than ten thousand installs. Set the date of the decision from the start.' },
        { q: 'Can you change the revenue model after release?', a: 'Yes, but the cost depends on the direction. Moving from commission to a professional subscription reuses most of the parts. Moving from subscription to commission means knowing each transaction. From the start, lay down an account, a payer separate from the user, a log and roles: they serve every model.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'An app does not earn money. A moment in it does.' },
      { after: 11, text: 'The second payment says more than the first.' },
    ],
    cta: { eyebrow: 'Your app, your moment', title: 'Let us find who is glad to pay', body: 'Send us the sheet, even half filled, or tell us the day of the person who uses your app. That is enough to say which model to try and what to build first. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: L.idee, kind: 'Idea', name: 'Sixteen problems for an app' },
      { href: L.publier, kind: 'Stores', name: 'Publishing an app in Algeria' },
      { href: L.marketplace, kind: 'Commission', name: 'Creating a marketplace in Algeria' },
      { href: L.saas, kind: 'Subscription', name: 'Launching a SaaS in Algeria' },
      { href: L.paiement, kind: 'Payment', name: 'Online payment solutions' },
      { href: L.numeriques, kind: 'Directory', name: 'Platforms for digital products' },
      { href: L.mobile, kind: 'Services', name: 'iOS and Android apps' },
      { href: L.contact, kind: 'Contact', name: 'Fill in the sheet together' },
    ] },
  },
  ar: {
    kind: `نموذج الإيراد · تطبيق الهاتف · الجزائر · ${I(2027)}`, title: 'الربح من التطبيقات في الجزائر (2027): كيف يربح صاحب التطبيق المال، ستة نماذج',
    dek: 'الربح من التطبيقات في الجزائر (2027): من يدفع، وفي أي لحظة، وما الذي يجب بناؤه ليصبح ذلك ممكناً. ستة نماذج، وقواعد متجر غوغل ومتجر آبل مقروءة من مصدرها، والعمولة نقداً، والاشتراك، والإشهار، وورقة نموذج إيراد مملوءة.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(19)} دقيقة قراءة`, author: I('Symloop'), about: ['الربح من التطبيقات', 'كيف يربح صاحب التطبيق', 'نموذج إيراد تطبيق', 'الشراء داخل التطبيق', 'العمولة', 'الإشهار في التطبيق'],
    intro: [
      `**الربح من التطبيقات في الجزائر (2027) هو اختيار لحظة قبل اختيار سعر.** التطبيق لا يربح المال. تربحه لحظة في داخله: تلك التي يدفع فيها شخص وهو راضٍ. وهذا الشخص هو المستخدم، أو مهني، أو معلن، أو شركتك أنت حين تكفّ عن إضاعة العمل.`,
      `هذه الصفحة لمن يملك تطبيقاً أو يريد بناء تطبيق؛ وليست عن التطبيقات التي تعد مستخدميها بالدفع لهم. والمثال الذي يتكرر، تطبيق خياطة نسميه «غرزة»، **مثال افتراضي** مثل كل أرقامه. أما قواعد غوغل وآبل فقد قُرئت يوم ${I(3)} ديسمبر ${I(2026)} على صفحاتها الرسمية، والرابط موجود في كل مرة. ولا نسب هنا ولا أسعار: فهي تتغير، وليست نقطة البداية.`,
    ],
    sections: [
      { heading: 'مثبَّت ومحبوب، ولا يأتي بشيء', body: [
        `خرج التطبيق. نزّله الأصدقاء ثم أصدقاء الأصدقاء، والكل يهنئ. بعد ستة أشهر يسأل المؤسس: «والآن، كيف نربح المال؟» يأتي الجواب سريعاً ومؤلماً: يلزم حسابات غير موجودة، وفضاء للمهنيين غير موجود، وطريق دفع، ووصولات، ولوحة للفريق. فيُعاد بناء البيت كي يوضع فيه صندوق.`,
        `نموذج الإيراد ليس ملصقاً يوضع في النهاية. هو الذي يقرر ما سيُبنى. **اختر نموذجاً: ينتقل الصندوق على يوم التطبيق نفسه.**`,
      ], visual: 'caisse', after: [
        `**تطبيق واحد وست لحظات وستة زبائن مختلفين.** في الثامنة، عند التثبيت، لا أحد يدفع: لم يحدث شيء بعد. في الثامنة وعشرين دقيقة تفتح هاوية خياطة باتروناً بمقاسها. في العاشرة والربع تبحث عن قماش، ومن يودّ أن يُرى هو محل القماش. وفي السابعة إلا عشرين دقيقة مساءً جُرّب فستان وقُبل: ربحت الخياطة زبونة. الشاشات واحدة، والبرامج ليست واحدة.`,
        `**ما الذي يغيّره هذا في أول اجتماع.** لا يعود السؤال «أي اشتراك؟» بل «في أي ساعة، ومن، ولماذا وهو مبتسم؟». وإن لم تعرف الجواب فلن تجيب مكانك أي شاشة دفع.`,
      ] },
      { heading: 'كيف يربح صاحب التطبيق: أسئلة الناس وأجوبتها', body: [
        `تصل هذه الأسئلة إلى غوغل كل يوم. إليك أجوبة قصيرة، والتفصيل أسفل الصفحة.`,
      ], list: [
        `**إنشاء تطبيق لربح المال، من أين نبدأ؟** من مشكلة يدفع أحدهم أصلاً لحلها، وقتاً أو وقوداً أو طلبيات ضائعة. [ستة عشر مشكلاً تُختبر قبل التطوير](${L.idee}) قد توفّر عليك تطبيقاً زائداً.`,
        `**كيف يكون الربح من التطبيقات المجانية؟** مجاني لطرف ومدفوع من طرف آخر: المهني، أو المعلن، أو حصة من بيع، أو الشركة التي تبيع منتجاتها. المجانية جانب واحد من الطاولة، وليست الطاولة كلها.`,
        `**كيف يربح تطبيق ${I('Waze')}؟** السائق لا يدفع. لمدة طويلة دفع معلنون للظهور على الخريطة؛ وقد أعلنت صفحة المساعدة الخاصة بإعلاناته [نهاية ذلك البرنامج المستقل بعد ${I(31)} أوت ${I(2023)}](${X.waze}) وانتقاله إلى تقنية ${I('Google Ads')}. والدرس المفيد: يربح من انتباه دقيق جداً، شخص في الطريق وقرب مكان.`,
        `**ما الشراء داخل التطبيق؟** دفع يمر عبر متجر الهاتف لفتح شيء في التطبيق. يُنشأ في لوحة المتجر، ويجب أن يفحصه خادمك.`,
        `**النموذج المجاني جزئياً؟** جزء مجاني دائماً وجزء مدفوع. ينفع حين يخدم الجزء المجاني دون أن يستنفد الحاجة.`,
        `**كيف يصبح التطبيق مربحاً؟** حين يتجاوز ما يأتي به أو يوفره ما يطلبه كل شهر: خادم ورسائل ومساعدة وتحديثات. وقد يكون تطبيق داخلي مربحاً دون زبون واحد يدفع.`,
        `**بيع تطبيق، وتمويل تطبيق؟** سؤالان مختلفان عن الإيراد، وجوابهما أسفل الصفحة.`,
      ], after: [
        `لترى ما هو موجود هنا، ومن أي جانب من الطاولة يأتي المال، افتح [التطبيقات الجزائرية](${L.apps}) وقم بالتمرين: لكل واحد منها، من يدفع ومتى؟`,
      ] },
      { heading: 'اختبار اللحظة: خمسة أسئلة قبل أول شاشة', body: [
        `خذ ورقة. اكتب يوم الشخص الذي سيستعمل التطبيق، ساعة بساعة. ثم اطرح هذه الأسئلة الخمسة على كل سطر، بهذا الترتيب.`,
      ], ordered: [
        `**ما الذي انحلّ الآن؟** اللحظة التي تدفع هي دائماً تقريباً نهاية إزعاج: قطعة وُجدت، موعد تأكد، شك زال. وإن لم ينحلّ شيء فلا شيء يُدفع من أجله.`,
        `**لصالح من؟** ليس دائماً من يمسك الهاتف. الفستان المقبول يفيد الزبونة قليلاً والخياطة كثيراً.`,
        `**ماذا كان سيفعل هذا الشخص دون التطبيق؟** يتصل، يتنقل، ينتظر، يدفع لأحد. ذلك منافسك الحقيقي، وكثيراً ما يكون مقياس القيمة الصادق الوحيد عندك.`,
        `**هل لديه ما يدفع به، هناك، في يده؟** بطاقة يقبلها المتجر، بطاقة ${I('CIB')} أو الذهبية، نقد، وكيل في زاوية الشارع، تحويل شركة. ودون وسيلة دفع تبقى اللحظة الجميلة ذكرى جميلة.`,
        `**هل ستعود؟** فستان عرس، مرة. مفكرة، كل صباح. اللحظة الوحيدة تحتمل عمولة أو شراء، واللحظة التي تعود تحتمل اشتراكاً.`,
      ], after: [
        `ثم قم بالدراسة الوحيدة المهمة: أرِ اللحظة لعشرة أشخاص من تلك المهنة، على نموذج مرسوم، واطلب منهم أن **يحجزوا** شيئاً حقيقياً: موعداً، أو مكاناً أول، أو شهراً تجريبياً ببياناتهم الفعلية. المجاملات ليست أجوبة.`,
      ] },
      { heading: 'النماذج الستة، وما يتعطل منها في الجزائر', body: [
        `لكل نموذج: من يدفع، ومتى، وما الذي يُبنى، والموضع الذي ينكسر فيه هنا.`,
      ], list: [
        `**${I(1)}. المستخدم يدفع ليستعمله.** اشتراك، أو شراء لمرة واحدة، أو محتوى يُفتح. متى: بعد أول خدمة قُدّمت. ما يُبنى: حسابات، وحقوق وصول، وتجربة، وشراء المتجر، ووصولات مفحوصة، واستعادة، وإلغاء. ما يتعطل: كثير من المستخدمين ليس في هواتفهم بطاقة يقبلها المتجر. عدّهم قبل ذلك، داخل جمهورك أنت.`,
        `**${I(2)}. عمولة على معاملة.** منصة بيع، توصيل، نقل، حجز. متى: عند المعاملة المنجزة لا الموعودة. ما يُبنى: الطلبية وحالاتها، وحساب الحصة، والكشف، والنزاع، والاسترجاع، والرصيد. ما يتعطل: الزبون يدفع للمهني نقداً، فحصتك في جيب ليس جيبك.`,
        `**${I(3)}. المهني يدفع.** صفحة مميزة، أو متجر، أو مفكرة، أو أداة عمل. متى: كل شهر، أو بعد شهر أول مفيد. ما يُبنى: فضاء للمهني، غالباً على الويب، وصلاحيات، وتذكيرات، ووصولات، ولوحة تثبت ما ربحه. ما يتعطل: تُباع له «الشهرة»، وهي كلمة دفع ثمنها في مكان آخر. بع له مواعيد تمت.`,
        `**${I(4)}. الإشهار والرعاية.** متى: مع كل ظهور، أو شهرياً لراعٍ محلي. ما يُبنى: أماكن معلَّمة، وعدّ دون تكرار، وتقرير للمعلن، واحترام قواعد المتجر. ما يتعطل: الناس قليلون في البداية. راعٍ واحد من المهنة، مختار باليد، أنفع من عشرة شرائط إعلانية.`,
        `**${I(5)}. التطبيق يبيع ما تبيعه الشركة أصلاً.** طلبيات، مواعيد، قطع، وجبات، نقاط وفاء. متى: عند الطلبية. ما يُبنى: كتالوج مربوط بالمخزون الحقيقي، والطلب، والتوصيل، والتأكيد، والوفاء. ما يتعطل: الطرد المرفوض والمخزون الخاطئ. لن يُنسي التطبيق الناسَ أياً منهما.`,
        `**${I(6)}. التطبيق الداخلي.** لا أحد يدفع. متى: مع كل خطأ تُجنّب وكل ساعة عادت. ما يُبنى: صلاحيات، وعمل دون شبكة، وقياس قبل وبعد. ما يتعطل: لم يُقس شيء قبلُ، فلا أحد يصدق الربح بعدُ.`,
      ], after: [
        `كثيراً ما يُنسى النموذجان ${I(5)} و${I(6)} لأنهما لا يشبهان قصص المؤسسين. لكنهما أول ما تنظر إليه شركة قائمة: الزبون موجود، والسلعة موجودة، والإزعاج معروف.`,
      ] },
      { heading: 'ما الذي يجعلك كل نموذج تطلب بناءه', body: [
        `قد يبتعد عرضا سعر لـ«التطبيق نفسه» كثيراً دون أن يكذب أحد: أحدهما يفترض دفعاً والآخر لا. **اختر نموذجاً أو أكثر: تُفتح الأدراج.**`,
      ], visual: 'tiroirs', after: [
        `**النماذج المختلطة المتماسكة تعيد فتح الأدراج نفسها.** من سبعة أدراج لفضاء المهني، خمسة مفتوحة أصلاً حين تكون لديك العمولة: الكشف نفسه، والدفع نفسه، والصلاحيات نفسها. أما الإشهار والاشتراك فلا يتقاسمان شيئاً تقريباً، وأحدهما يزعج الآخر: من يدفع لا يريد رؤية الإعلانات، فيجب بناء اختفائها أيضاً.`,
        `**القاعدة التي نقترحها:** نموذج رئيسي واحد من النسخة الأولى، وثانٍ فقط إن كان نصف أدراجه على الأقل مفتوحاً، ولا ثالث أبداً قبل أن يكون الأول قد دفع مرتين.`,
        `**الإدارة من بين الأدراج.** إيقاف حساب، تصحيح وصل، ردّ مبلغ، معرفة من فعل ماذا: دون هذه الشاشات يصبح المطور خدمة زبائنك. فريقنا في [البرمجيات على المقاس](${L.soft}) يضعها في النطاق من الصفحة الأولى.`,
      ] },
      { heading: 'ما ليس نموذج إيراد', body: [
        `أربع جمل تُسمع كثيراً، وما تخفيه.`,
      ], list: [
        `**«سنرى لاحقاً.»** لاحقاً ستضيف حسابات لأناس لا حساب لهم، وتطلب مالاً مقابل ما كان هدية. هذا قرار، اتُّخذ بالنسيان.`,
        `**«سنبيع البيانات.»** لا. تقول سياسة بيانات المستخدم في متجر غوغل [ألا تُباع بيانات المستخدمين الشخصية والحساسة](${X.donnees})، وتؤطر سياسة آبل مشاركتها (${I('5.1.2')} من [إرشادات مراجعة التطبيقات](${X.review})). والمستخدم الذي خُذل لا يعود.`,
        `**«يكفي أن يكون الناس كثيرين.»** ناس كثيرون دون لحظة يعني فاتورة خادم.`,
        `**«سنضع زر ${I('Premium')}.»** وماذا يعني؟ إن لم تصف الجملة التالية إزعاجاً يتوقف، فسيزيّن الزر الشاشة.`,
      ], after: [
        `وهناك صديق زائف أيضاً: الإعانة المتنكرة. التطبيق الذي يعيش فقط لأن المؤسس يدفع ثمن الخادم له نموذج فعلاً، واسمه حسابك أنت. ضع له تاريخ نهاية.`,
      ] },
      { heading: 'باب المتاجر: محتوى رقمي وأشياء وخدمات', body: [
        `قبل رسم شاشة الدفع، سؤال واحد يقرر الطريق: **هل ما يُدفع ثمنه يُستهلك داخل التطبيق أم في الحياة الواقعية؟** اختر ما تبيعه.`,
      ], visual: 'douane', after: [
        `**متجر غوغل.** تقول سياسة المدفوعات، كما قُرئت يوم ${I(3)} ديسمبر ${I(2026)}، إن التطبيقات الموزعة عبر ${I('Play')} التي تطلب دفعاً للوصول إلى وظائف أو محتوى رقمي [يجب أن تستعمل نظام الفوترة الخاص بمتجر غوغل إلا إذا انطبقت الأقسام ${I(3)} أو ${I(8)} أو ${I(9)}](${X.play}). وتقول الصفحة نفسها إن ذلك النظام يجب ألا يُستعمل حين يكون الدفع أساساً مقابل سلع مادية كالمواد الغذائية أو الملابس، أو خدمات مادية كالنقل والتنظيف وتوصيل الوجبات.`,
        `**آبل.** تقول [إرشادات مراجعة التطبيقات](${X.review}) (آخر تحديث معروض: ${I(16)} أكتوبر ${I(2026)}) في ${I('3.1.1')} إن فتح وظائف أو محتوى داخل التطبيق يتطلب الشراء داخل التطبيق، وإن التطبيق لا يجوز له استعمال آليات خاصة به مثل مفاتيح الترخيص أو رموز ${I('QR')}. وفي ${I('3.1.3(e)')}، للسلع المادية أو الخدمات التي تُستهلك خارج التطبيق، يجب على العكس استعمال وسيلة غير الشراء داخل التطبيق.`,
        `**ثلاث حالات في الوسط.** الدرس المباشر بين شخصين: تسمح آبل (${I('3.1.3(d)')}) بدفع آخر، ولا تفرض [أسئلة غوغل وأجوبتها](${X.playfaq}) نظامها على خدمة عبر الإنترنت بين فردين لا يمكن إعادة مشاهدتها. الدرس من واحد إلى كثيرين: الشراء داخل التطبيق عند آبل. والوصول الذي يُباع مباشرة لمؤسسة من أجل موظفيها أو تلاميذها: تقبله آبل خارج الشراء داخل التطبيق (${I('3.1.3(c)')})، أما البيع لفرد أو لعائلة فيجب أن يمر به.`,
        `**حالة «القراءة فقط».** تكتب غوغل أن [أي تطبيق يمكن أن يكون للاستهلاك فقط](${X.playfaq}): يدخل المستخدم ويجد ما دفع ثمنه في مكان آخر. وتسمح آبل (${I('3.1.3(b)')}) بالوصول إلى ما اشتُري على موقعك، بشرط أن تكون تلك العناصر متاحة أيضاً بالشراء داخل التطبيق. فالمتجران لا يقولان الشيء نفسه: يجب أن يتصرف برنامجك بشكل مختلف على كل منهما.`,
        `هناك برامج إقليمية فيها استثناءات، وهذه النصوص تتغير عدة مرات في السنة. أعد قراءتها عند التوقيع، واكتب في النطاق من يقرؤها بعد ذلك. أما مسار الحساب والاختبارات والمراجعة فهو في [نشر تطبيق في الجزائر](${L.publier}).`,
      ] },
      { heading: 'البيع من الجزائر على متجر غوغل ومتجر آبل: ما تقوله الصفحات الرسمية', body: [
        `هذا ما قرأناه يوم ${I(3)} ديسمبر ${I(2026)}، ولا شيء غيره.`,
      ], list: [
        `**متجر غوغل، التسجيل.** في صفحة [البلدان المدعومة لتسجيل المطورين والتجار](${X.pays}) سطر للجزائر، مؤشَّر في الخانتين، والدولار الأمريكي هو العملة الافتراضية للمطور.`,
        `**متجر غوغل، تحويل المال.** تكتب صفحة المساعدة الخاصة بالحساب البنكي أن [التجار في الجزائر يستلمون أموالهم بحوالة بنكية من الولايات المتحدة، بالدولار](${X.virement})، وتنصح بالعمل مع البنك للحصول على البيانات الصحيحة. وتطلب حساباً في البلد الذي سُجّل فيه ملف التاجر.`,
        `**متجر غوغل، الملف.** [لا يمكن تغيير بلد ملف الدفع بعد ذلك](${X.profil}). فاختر اسم الشركة وبلدها قبل النقر.`,
        `**متجر غوغل، المشترون.** الجزائر ضمن قائمة البلدان التي [تتوفر فيها التطبيقات المدفوعة](${X.payant}). أما وسائل الدفع فليس لها سطر خاص في [صفحة الوسائل المقبولة](${X.moyens})؛ وتذكر فقرة «بلدان أخرى» بطاقات ${I('American Express')} و${I('Discover')} و${I('Mastercard')} و${I('Visa')}. ولا تذكر الصفحة ${I('CIB')} ولا الذهبية.`,
        `**متجر آبل، الواجهة.** الجزائر ضمن [واجهات متجر آبل](${X.vitrines}). وللمشترين تذكر آبل عن الجزائر [«معظم بطاقات الائتمان والخصم»](${X.applemoyens})، دون ذكر ${I('CIB')} أو الذهبية.`,
        `**متجر آبل، تحويل المال.** للبيع [يجب أن يوقّع صاحب الحساب اتفاق التطبيقات المدفوعة](${X.accords})، ثم [يُدخل البيانات البنكية ويختار بلد البنك](${X.banque}). ولم نجد قائمة عامة ببلدان البنوك المقبولة: تحقق في ${I('App Store Connect')}، بحسابك ومع بنكك، قبل البناء على هذا النموذج.`,
      ], after: [
        `**ما يعنيه هذا للبرنامج.** النموذج المبني على شراء المتجر يتوقف على تحققين لا يقوم بهما أي مطور مكانك: هل يستقبل بنكك هذه الحوالة، وهل لدى مستخدميك بطاقة مقبولة؟ قم بهما أولاً، فهما لا يتطلبان سطراً واحداً من الكود. ولملف أو درس أو نموذج يُباع خارج التطبيق، انظر أيضاً [منصات المنتجات الرقمية في الجزائر](${L.numeriques}).`,
      ] },
      { heading: 'الدفع في الجزائر: بطاقة ونقد ووكيل ورمز', body: [
        `للسلع المادية والخدمات، طريق الدفع لك أنت. هذه هي الخيارات كما يراها من يبني. والحلول الموجودة مجموعة في [الدفع الإلكتروني في الجزائر](${L.paiement}).`,
      ], list: [
        `**بطاقة ${I('CIB')} أو الذهبية.** دفع فوري عبر الإنترنت. ما يُبنى: الذهاب إلى صفحة الدفع والعودة منها، وحالة الزبون الذي يغلق مبكراً، وطلبية واحدة ولو وصل الجواب مرتين. الطلبية مدفوعة حين يعلم **خادمك** بذلك، لا حين تقوله الشاشة.`,
        `**تحويل بالهاتف مثل ${I('BaridiMob')}.** بسيط للزبون، وصامت بالنسبة إلى برنامجك إن لم يوجد ربط آلي. ما يُبنى: مرجع فريد يُنسخ، وشاشة مطابقة للفريق، وأجل معلن، ورفض الدليل نفسه إن أُرسل مرتين.`,
        `**النقد عند التسليم.** ما يُبنى: حالات الرحلة، والمبلغ المسلَّم، وتسليم الصندوق مساءً من الموزّع، والفارق المفسَّر.`,
        `**وكيل أو نقطة بيع.** تاجر يقبض عنك. ما يُبنى: حساب وكيل، وسقف، ووصل برقم، وكشف. مفيد حيث تغيب البطاقة ويكون المحل قريباً.`,
        `**رمز أو بطاقة شحن.** عملي وفيه فخ: للمحتوى الرقمي الذي يُفتح **داخل** تطبيق على آيفون، تستبعد آبل الآليات الخاصة كالمفاتيح والرموز (${I('3.1.1')}). ويبقى الرمز ممكناً لخدمة تُقدَّم في الواقع. قرّر والقاعدة مفتوحة أمامك.`,
        `**تحويل شركة.** للمهنيين والمؤسسات. ما يُبنى: عرض، ومرجع، ووصول يُفتح عند الاستلام، وتذكير قبل الأجل لا بعده.`,
      ], after: [
        `وسيلتان مكتملتان خير من ست ناقصة. اختر وسيلة الأغلبية، ووسيلة من لا يملك الأولى.`,
      ] },
      { heading: 'العمولة حين يمر المال من يد إلى يد', body: [
        `تدفع الزبونة ثمن الفستان للخياطة نقداً. قامت المنصة بعملها ولم تقبض شيئاً. ثلاثة أبنية ممكنة.`,
        `**القبض عن الجميع** ثم التحويل إليهم: نظيف على الشاشة وأثقل في الخلف، لأن مسك أموال الآخرين يجلب التزامات تُدرس مع مستشار؛ و[صفحتنا عن منصات البيع](${L.marketplace}) تشرح الدورة. **الفوترة لاحقاً**: يُجمع الشهر ويُرسل كشف، مع قبول أن بعضهم لن يدفع. **الرصيد المسبق**: يشتري المهني قطعاً مسبقاً، وكل طلبية منجزة تُخرج قطعة. **حرّك الطلبيات: يفرغ البرطمان.**`,
      ], visual: 'bocal', after: [
        `**ما يفرض البرطمان بناءه.** كشف سطراً بسطر تفهمه الخياطة دون اتصال. وتذكير قبل الصفر بكثير. وتوقف مؤقت لا يمس الطلبيات الجارية: الزبونة التي تنتظر فستانها لم تفعل شيئاً. وقطعة تُردّ حين تُلغى الطلبية مع ذكر السبب. وشحن ببطاقة أو عند وكيل أو بتحويل. وقاعدة مكتوبة للقطع غير المستعملة يوم المغادرة.`,
        `**واللحظة أولاً.** تخرج القطعة حين يُقبل الفستان، لا حين يصل الطلب. وإن جعلت الوعد مدفوعاً فستناقش المهنية كل سطر، وهي على حق.`,
        `**التسرب، بهدوء.** بعد الفستان الأول تتعارف الاثنتان ويمكنهما الاستغناء عنك. لا يُمنع ذلك بإخفاء الأرقام. بل تُعطى حجة للبقاء: مفكرة، ومقاسات محفوظة، وتذكير، ورأي متحقق منه، ونزاع محسوم. هنا يأتي النموذج ${I(3)} لنجدة النموذج ${I(2)}.`,
        `**الشحن والمتاجر.** هنا تدفع القطعة حصة المنصة من خدمة تُقدَّم في الواقع، ويدفعها مهني. والأسلم أن يكون الشحن في فضاء المهني على الويب، وأن تُراجع هذه النقطة قبل الإرسال.`,
      ] },
      { heading: 'مجاني وتجربة وجدار: أين تتوقف اليد', body: [
        `جدار الدفع خط في مسار. إن جاء مبكراً طلبت مالاً ممن لم يرَ شيئاً. وإن جاء متأخراً فقد انتهى الأمر. **حرّك الجدار: تتغير الأرقام الخمسة.**`,
      ], visual: 'echelle', after: [
        `**تُعدّ التجربة بالخدمة المقدَّمة لا بالأيام وحدها.** سبعة أيام تجربة لتطبيق يُفتح مرتين في الشهر تجربة لا شيء. قدّم ثلاثة باترونات، أو عشرة مواعيد، أو شهراً أول كاملاً، حسب ما يجعل اللحظة محسوسة.`,
        `**قل قبلُ ما سيحدث بعدُ.** تطلب سياسة الاشتراكات عند غوغل [التصريح بوضوح بشروط العرض وكلفته ووتيرة الفوترة وهل الاشتراك ضروري](${X.abo})؛ وللتجربة، ذكر متى تصبح مدفوعة وكيف تُلغى. وهي أيضاً أفضل طريقة كي لا تقضي أمسياتك في الرد على الغاضبين.`,
        `**لا تسترجع ما أصبح حقاً.** تكتب آبل في ${I('3.1.2')} أنه إذا انتقل تطبيق قائم إلى الاشتراك [فلا ينبغي أن ينزع الوظيفة الأساسية التي دفع المستخدمون ثمنها](${X.review}). ضع القدماء على حدة، في الكود أيضاً: تاريخ وصول، وحق، واستثناء مقروء.`,
        `**المجاني الذي له دور.** يخدم ليُري، أو ليملأ جانباً من الطاولة، أو ليعيد الناس. وإن لم يكن له أحد هذه الأدوار الثلاثة فهو عادة.`,
      ] },
      { heading: 'الحساب إلى آخره: مثال افتراضي', body: [
        `لنأخذ السلّم من جديد والجدار عند اللحظة. كل هذه الأرقام مخترعة لإظهار الطريقة: ليست نتائج ولا معايير.`,
      ], ordered: [
        `**ألف تثبيت.** فخر وليس إيراداً.`,
        `**${I(610)} يفتحون حساباً.** أما الـ${I(390)} الباقون فنظروا وذهبوا: هل طلب التطبيق رقماً قبل أن يخدم؟`,
        `**${I(312)} يصلون إلى اللحظة.** يفتحون الباترون كاملاً بمقاسهم. هذا هو الرقم الذي يُعتنى به.`,
        `**${I(64)} يدفعون مرة.** نحو واحد من خمسة ممن عرفوا اللحظة، وواحد من ستة عشر من التثبيتات. طريقتان لقول الشيء نفسه، وواحدة فقط تساعد على القرار.`,
        `**${I(38)} يدفعون مرة ثانية.** الـ${I(26)} الغائبون لم يرفضوا كلهم: بطاقات انتهت، وأناس غيّروا الهاتف ولم يجدوا شراءهم.`,
      ], after: [
        `**أين تدفع الجهد؟** مئة تثبيت إضافي بالنسب نفسها تعطي نحو ستة يدفعون. ومئة حساب موجود إضافي تصل إلى اللحظة تعطي نحو عشرين. في هذا المثال، إصلاح الطريق يساوي ثلاثة أضعاف ملء المدخل. واستعادة عشرة من الستة والعشرين الغائبين لا تتطلب إلا زراً وتذكيراً.`,
        `ورقتك ستحمل أرقاماً أخرى. ما يبقى هو الترتيب: اللحظة، ثم الدفعة الثانية، وبعدهما فقط التثبيتات.`,
      ] },
      { heading: 'حياة اشتراك: سبعة أحداث تُبنى', body: [
        `الدفعة الأولى شاشة واحدة. والأحداث السبعة حولها هي البرنامج الحقيقي. **اختر حدثاً: يجيب القفل والشاشة والخادم.**`,
      ], visual: 'cadran', after: [
        `**التحقق على الخادم.** تطلب غوغل [إرسال رمز الشراء إلى خادمك](${X.securite})، وعدم منح الحق إلا إذا كان الشراء في حالة مدفوع، وتوضح أن هذا الرمز فريد فيصلح مفتاحاً. ودون تأكيد الشراء خلال ثلاثة أيام يُسترجع المبلغ آلياً. التطبيق الذي يصدّق هاتفه يُخدع، والتطبيق الذي ينسى التأكيد يردّ المال لزبائنه دون أن يدري.`,
        `**الشراء المعلّق.** بعض المدفوعات تكتمل لاحقاً، وقد يلزم أن يوافق فرد من العائلة. تقولها غوغل بوضوح: [لا يُمنح الحق إلا حين ينتقل الشراء من «معلّق» إلى «مشترى»](${X.integrer}).`,
        `**الدفع المرفوض.** خلال مهلة السماح [يحتفظ المستخدم بوصوله، وعند تعليق الحساب يُغلق](${X.cycle}). وعند آبل [تُفعَّل مهلة السماح في اللوحة](${X.grace}). والرفض كثيراً ما يكون بطاقة منتهية لا وداعاً: اكتب الرسالة على هذا الأساس.`,
        `**الاستعادة.** تطلب آبل [آلية استعادة، مثل زر «استعادة المشتريات»](${X.restaurer})، وعدم الاستعادة آلياً خاصة عند فتح التطبيق. جرّبه بهاتف جديد فعلاً: لا أحد يفكر فيه حتى يتصل زبون.`,
        `**الإلغاء.** تطلب غوغل داخل التطبيق [وصولاً إلى طريقة سهلة للإلغاء عبر الإنترنت](${X.abo})؛ ويحتفظ الشخص بما دفع ثمنه حتى نهاية المدة. الإلغاء السهل أخف من غضب علني.`,
        `**الاسترجاع.** يجعلك ${I('Play')} [مسؤولاً عن سياسة الاسترجاع الخاصة بك](${X.rembourse}). اكتبها في خمسة أسطر، وابنِ ما يتبعها: الحق المغلق، والأثر المحفوظ.`,
        `أما مسألة الوتيرة، شهر أو سنة، ورزنامة برنامج بالاشتراك، فهي في [إطلاق ${I('SaaS')} في الجزائر](${L.saas}).`,
      ] },
      { heading: 'عائلة وفريق وهاتف مشترك', body: [
        `هاتف لأختين، وحساب لأربع بائعات، واشتراك يهديه أخ في الخارج: حالات عادية هنا، وتصل في الأسبوع الأول.`,
      ], list: [
        `**المشاركة العائلية في المتاجر.** عند آبل تُقرَّر لكل منتج، [لستة أفراد من العائلة على الأكثر](${X.famille})؛ وبعد تفعيلها لا يمكن تعطيلها. اختر قبل ذلك.`,
        `**الدافع ليس المستعمل.** افصل في قاعدة البيانات بين من يدفع ومن يستعمل والشركة التي تملك. ثلاث خانات في البداية، وورشة كاملة لاحقاً.`,
        `**الفريق.** للمهني، أماكن بأسماء يفتحها مسؤول ويغلقها. وكلمة السر المشتركة ترحل دائماً مع أحدهم.`,
        `**الهاتف الضائع.** حق مرتبط بالحساب لا بالجهاز، وعودة ممكنة برقم متحقق منه.`,
        `**دون حساب حين يمكن.** تطلب آبل أن يُستعمل دون تسجيل دخول تطبيق ليست فيه وظائف حساب مهمة، وأن يمكن [حذف الحساب من داخل التطبيق](${X.review}) (${I('5.1.1(v)')}).`,
      ] },
      { heading: 'الغش العادي، وما يُبنى ضده', body: [
        `لا حاجة إلى عبقري: أغلب التحايل بسيط. يُحسب حسابه دون معاملة كل زبون كمشتبه فيه.`,
      ], list: [
        `**شاشة دفع مزورة.** صورة معدّلة. الجواب: مرجع، ومطابقة، ولا فتح أبداً على صورة وحدها.`,
        `**شحن مضاعف.** الوصل نفسه يُقدَّم مرتين. الجواب: رقم فريد ورفض مهذب.`,
        `**حسابات متتالية من أجل التجربة.** الجواب: تجربة واحدة لكل رقم متحقق منه، وتجربة تكفي للحكم ولا تكفي للعيش عليها.`,
        `**طلبية وهمية بين شريكين**، من أجل نقاط أو مكافأة. الجواب: كافئ الخدمة المنجزة، وضع سقفاً، وانظر إلى الأزواج التي تتكرر كثيراً.`,
        `**نقرة ليست نقرة.** الجواب: احذف التكرار، وأرِ المعلن العدد الذي حذفته. ذلك يطمئنه أكثر من رقم كبير.`,
        `**موظف يتدبر أمره.** الجواب: صلاحيات، وسجل، وشخص ثانٍ للاسترجاعات.`,
      ], after: [
        `كل مراقبة تكلف الزبائن الصادقين حركة. ابدأ بالثلاث الأولى، وقس، ثم أضف.`,
      ] },
      { heading: 'الإشهار: متى يساعد ومتى ينفّر', body: [
        `الإشهار أول نموذج يُذكر، وكثيراً ما ينبغي أن يكون آخر ما يُنظر فيه. يتطلب ظهوراً كثيراً، ويبيع انتباهاً قضيت أشهراً في كسبه.`,
        `**الراعي المحلي أولاً.** محل قماش يدفع ليظهر لمن تبحث عن القماش في بلديتها. اتفاق، ومكان مكتوب عليه «برعاية»، وتقرير كل شهر. الراعي يُعثر عليه بمكالمة، ولا يحتاج إلى شبكة إعلانات ولا إلى حشد.`,
        `**شبكة الإعلانات بعد ذلك.** في تحويل المال، تعدد صفحة ${I('AdMob')} أشكال الدفع [حسب العنوان: شيك، تحويل إلكتروني، حوالة بنكية](${X.admob})؛ ولم نجد فيها جدولاً يذكر الجزائر. أما صفحة ${I('AdSense')} ففيها سطر للجزائر، يخص ${I('AdSense')} و${I('YouTube')}: [الشيك والحوالة البنكية نعم، والتحويل الإلكتروني لا](${X.adsense}). افتح حسابك واقرأ ما يعرضه فعلاً قبل الاعتماد عليه.`,
        `**القواعد.** تعتبر غوغل الإعلانات [جزءاً من تطبيقك](${X.pub}): لا شاشة كاملة تظهر فجأة، ولا إعلان لا يُغلق بعد خمس عشرة ثانية، ولا إجبار على النقر لاستعمال التطبيق. وتمنع آبل إجبار الناس على التقييم أو تنزيل شيء آخر (${I('3.2.2(x)')}).`,
      ], after: [
        `**ما لا يُفعل:** إعلان بين الشخص ولحظته. كان على وشك أن يرضى، وتلك أسوأ ثانية.`,
      ] },
      { heading: 'مبيعاتك أنت، والتطبيق الذي لا يدفع ثمنه أحد', body: [
        `**بيع ما تبيعه أصلاً.** محل أو عيادة أو سلسلة مقاهٍ لا تحتاج إلى اختراع إيراد: لديها مكتب بيع. والتطبيق يمدّه. اللحظة هي الطلب دون مكالمة، والمخزون الحقيقي، والموعد المحفوظ. وللوجبات أو القماش أو خدمة في المكان، طريق الدفع لك. والوفاء يعيد الناس إن ارتبط بالصندوق؛ و[صفحتنا عن برامج الوفاء](${L.fidelite}) تشرح كيف. وتوضح غوغل أن النقاط المكتسبة يمكن منحها دون نظام فوترتها، أما [النقاط التي تُباع داخل التطبيق مقابل محتوى رقمي فيجب أن تمر به](${X.playfaq}).`,
        `**التوفير.** في ورشة المثال، قطعة ضائعة تُقصّ من جديد. يمسح التطبيق ويُري مكانها، فلا أحد يعيد القص. إيراده هو القماش الذي لم يضع والساعة التي عادت.`,
      ], list: [
        `**قبل البناء:** عُدّ أسبوعين باليد. قطع أُعيد قصها، وساعات بحث، وطلبيات منسية.`,
        `**بعده:** أعد عدّ السطور نفسها، بالطريقة نفسها، ومن الشخص نفسه.`,
        `**جملة المسؤول:** «كنا نعيد قص إحدى عشرة قطعة كل أسبوعين، واليوم ثلاث» (أرقام افتراضية). وهي خير من لوحة مليئة بالألوان.`,
        `**الاستعمال الثاني:** أداة داخلية صمدت ستة أشهر عندك قد تهم زملاء المهنة. تصبح حينها برنامجاً بالاشتراك، أي [مشروعاً آخر يُختبر بهذه الصفة](${L.ideesaas}).`,
      ] },
      { heading: 'الجالية: متجران وطريقتان للدفع', body: [
        `أخ في ليون يدفع ثمن فستان أخته في سطيف. لديه بطاقة مقبولة في كل مكان، وهي تدفع نقداً. التطبيق واحد، وبلد المتجر ليس واحداً. هي صعوبة بناء، وتُحلّ جيداً إن طُرحت في البداية.`,
      ], list: [
        `**بلدان وواجهتان.** تُضبط منتجات المتجر حسب البلد. وقد يتوفر شراء لأحدهما ولا يتوفر للآخر: حضّر شاشة «غير متوفر هنا».`,
        `**الإهداء ليس تحويلاً.** لخدمة في الواقع، يدفع الأخ طلبية المستفيدة منها أخته: رقمان، ولغتان للرسائل، ووصل له، وتتبع لها.`,
        `**للمحتوى الرقمي**، مرّ عبر متجر المشتري، واربط الحق بحساب لا ببلد. والقسائم وبطاقات الهدايا الرقمية المستعملة في التطبيق تمر عند آبل بالشراء داخل التطبيق (${I('3.1.1')}).`,
        `**عملتان على الشاشة**: اعرض عملة الدافع، واحفظ في القاعدة عملة المعاملة، ولا تجمع الاثنتين أبداً.`,
        `**رقما هاتف**: يجب أن يقبل الحساب أكثر من بلد، وأن يجد من غيّر شريحته.`,
        `**شركة في الخارج؟** سؤال هيكلة يُدرس مع مستشار. ومن جهة البرنامج، تذكّر أن بلد ملف الدفع لا يتغير بعد ذلك.`,
      ] },
      { heading: 'القياس بأعداد صغيرة، بصدق', body: [
        `في البداية لديك اثنا عشر شخصاً يدفعون. لا يُرسم منحنى باثني عشر شخصاً. يُتصل بهم.`,
      ], list: [
        `**التفعيل:** حصة الحسابات الجديدة التي تصل إلى اللحظة في الأسبوع الأول. هذا رقم صباح الأحد.`,
        `**اللحظة المدفوعة:** من بين من يصلون إليها، كم يدفع. تابعها حسب مجموعة الوصول لا كمجموع منذ البداية.`,
        `**العودة:** كم يدفع مرة ثانية، أو يعود إلى اللحظة في الشهر التالي.`,
        `**سبب المغادرة:** سؤال واحد، وثلاثة أجوبة ممكنة، وسطر حر.`,
        `**المال المستلَم فعلاً:** مال البنك بعد طرح الاسترجاعات، لا مال الشاشة. والفارق بينهما أول تحقيق لك.`,
        `**العمل لكل زبون:** دقائق المساعدة. نموذج يأتي بالقليل ويجعل الهاتف يرن كثيراً ليس نموذجاً.`,
      ], after: [
        `**ما لا يُستنتج:** الانتقال من اثني عشر إلى خمسة عشر دافعاً ليس اتجاهاً. غيّر شيئاً واحداً، وانتظر دورة كاملة، واكتب قبلها ماذا ستفعل بالنتيجة. وسجّل أسابيع رمضان والدخول المدرسي والأعياد: فهي تفسر من الارتفاعات أكثر مما تفسره أفكارك.`,
      ] },
      { heading: 'متى لا تطلب الدفع بعد، وتغيير النموذج لاحقاً', body: [
        `**انتظر** إن لم يعد أحد بعدُ دون تذكير؛ وإن كان جانب من الطاولة فارغاً، فمنصة دون خياطات ليس لها ما تبيعه؛ وإن كنت لا تعرف كيف تردّ المال؛ وإن كان التطبيق يتعطل في اللحظة التي يُدفع فيها بالضبط. ضع تاريخاً مكتوباً تقرر فيه.`,
        `**وفي الانتظار ضع الأسس** التي تطلبها كل النماذج: حساب، وهوية للدافع، وسجل أحداث، ودور إدارة. عمل قليل في البداية.`,
        `**والتغيير بعد ذلك** لا يكلف الشيء نفسه في كل اتجاه.`,
      ], list: [
        `**من مجاني إلى اشتراك:** حقوق وجدار ووصولات ومعاملة القدماء. متوسط، وإعلانه حساس.`,
        `**من عمولة إلى اشتراك المهني:** خمسة أدراج من سبعة مفتوحة. ألطف التغييرات.`,
        `**من اشتراك إلى عمولة:** يجب الآن معرفة كل معاملة، أي إعادة بناء الطلبيات. ثقيل.`,
        `**من إشهار إلى مدفوع:** أماكن تُنزع، ووعود لمعلنين تُكمل، وجمهور جاء من أجل المجاني. ثقيل وبطيء.`,
        `**من داخلي إلى منتج يُباع:** فصل بيانات كل شركة وحساباتها وحقوقها. تطبيق ثانٍ تقريباً.`,
        `**من تركيب دون كود إلى كود:** ممكن إن خرجت البيانات نظيفة. انظر [التطبيق دون كود وجداره](${L.nocode}) قبل أن تضع فيه مال الناس.`,
      ] },
      { heading: 'بيع تطبيقك وتمويله', body: [
        `**بيع التطبيق نفسه** ممكن: غوغل وآبل تنصان على النقل. عند غوغل [ينتقل المستخدمون والإحصاءات والتقييمات وصفحة المتجر](${X.transfert})، ولا تنتقل تقارير الدفعات. وتصف آبل [شروط النقل عندها](${X.transfertapple}). وينظر المشتري إلى ثلاثة أشياء تُحضَّر من اليوم الأول: لمن الحسابات، ولمن الكود، وإيراد يؤكده البنك. والتطبيق المنشور باسم مزوّد يُباع بصعوبة، وأحياناً لا يُباع.`,
        `**تمويل تطبيق هاتف**: أربع طرق عادية. إمكاناتك مع نسخة أولى ضيقة. زبون أول يدفع لحاجته هو. شركاء. والآليات العمومية للمؤسسات الناشئة، وتُراجع لديها. وفي كل الحالات تفتح الباب الصفحةُ نفسها: لحظة، ودافع، ودليل، وما يُبنى. وهي التالية.`,
      ] },
      { heading: 'ورقة «نموذج الإيراد» مملوءة', body: [
        `صفحة واحدة للتطبيق الافتراضي «غرزة». انقل العناوين وغيّر الباقي. تكفيها ورقة واحدة، وتُرفق بطلب عرض السعر.`,
      ], list: [
        `**التطبيق:** الجمع بين زبونات وخياطات في الجزائر العاصمة والبليدة وسطيف.`,
        `**اللحظة:** الفستان جُرّب وقُبل.`,
        `**من الراضي:** الخياطة التي ربحت زبونة، والزبونة التي لم تتنقل كثيراً.`,
        `**من يدفع:** الخياطة. **النموذج الرئيسي:** عمولة بقطع مسبقة الدفع. **الثاني:** فضاء مهني فيه مفكرة ومقاسات. **مستبعد الآن:** الإشهار واشتراك الزبونات.`,
        `**ماذا كانوا سيفعلون دوننا:** سؤال خالة، والاتصال بثلاث ورشات، والذهاب مرتين.`,
        `**كيف تدفع:** شحن ببطاقة ${I('CIB')} أو الذهبية أو عند وكيل، وتحويل للورشات. على الويب، في فضائها.`,
        `**باب المتجر:** خدمة تُقدَّم في الواقع، إذن دفع خاص بنا؛ القواعد قُرئت يوم ${I(3)} ديسمبر ${I(2026)} وتُقرأ من جديد قبل الإرسال.`,
        `**ما يُبنى أولاً:** حساب، وطلبية بخمس حالات، وصورة المقاس، وقطعة وكشف، وتذكير عند أربع قطع، وتوقف عند الصفر، ونزاع، واسترجاع، وشاشة إدارة، ولغتان.`,
        `**ما قد يتعطل:** تستغني عنا الزبونة والخياطة في الفستان الثاني. **جوابنا:** مقاسات محفوظة، وتذكير بالتعديل، ورأي متحقق منه.`,
        `**ما نقيسه:** الطلبات، والفساتين المقبولة، والشحن الثاني، ودقائق المساعدة.`,
        `**لنقول نعم (عتبة افتراضية):** من عشرين خياطة، عشر يشحنّ مرة ثانية دون اتصال منا. **لنقول لا:** أقل من خمس؛ ونجرب حينها الفضاء المهني وحده.`,
        `**من يقرر ومتى:** المؤسِّسة، بعد ثمانية أسابيع من الفتح، في تاريخ مكتوب من الآن.`,
      ] },
      { heading: 'قبل طلب عرض سعر: القائمة', body: [
        `أشّر على ما تعرفه. والفراغات هي عملك هذا الأسبوع.`,
      ], list: [
        `اللحظة في جملة لا تحتوي كلمة «منصة» ولا كلمة «حل».`,
        `الدافع، مسمّى بمهنته أو وضعه، وعشرة أشخاص حقيقيين يشبهونه.`,
        `ما علّمتك عشر محادثات، بما فيه ما لم يعجبك.`,
        `رقمي، شيء مادي، خدمة في المكان، مؤسسة: الباب، والقواعد مفتوحة أمامك.`,
        `وسيلتا الدفع المختارتان، وما أجاب به بنكك.`,
        `من يمسك المال في كل مرحلة، ومن يردّه.`,
        `الاسترجاع والإلغاء والنزاع: خمسة أسطر لكل منها.`,
        `ما هو مجاني، ولمن، ولماذا.`,
        `حسابات المتاجر وملف الدفع باسم الشركة.`,
        `أرقام الأحد الثلاثة، والشخص الذي ينظر إليها.`,
        `العربية أو الفرنسية أو كلتاهما، حتى في الوصولات والرسائل.`,
        `التاريخ الذي ستقول فيه نعم أو لا أو بشكل آخر.`,
      ] },
      { heading: 'أسئلة تطرحها على الوكالة', body: [
        `اطرحها على ${I('Symloop')} أيضاً. الجواب الواضح قصير.`,
      ], ordered: [
        `ما لحظتنا في رأيكم، وما الذي يجعلكم تغيّرون رأيكم؟`,
        `أي باب في المتجر، وأي قاعدة بالضبط، ومتى قُرئت؟`,
        `أرونا قائمة شاشات الإدارة. أين يُردّ المال؟`,
        `ماذا يحدث حين ينجح الدفع ويُغلق التطبيق؟`,
        `كيف تختبرون الاستعادة والشراء المعلّق والبطاقة المرفوضة؟`,
        `إن غيّرنا النموذج بعد سنة، ما الذي يبقى؟`,
        `باسم من حسابات المتاجر وملف الدفع والكود والخادم؟`,
        `ماذا نرى في أول عرض، وهل نرى فيه دفعاً تجريبياً حقيقياً؟`,
        `من يقرأ قواعد المتاجر بعد الصدور، وكيف يُخبرنا؟`,
      ] },
      { heading: 'أفضل الشركات لتطوير تطبيق في الجزائر', body: [
        `لا نرتّب أحداً هنا. لمشروع يجب أن يقبض، الشركة المناسبة هي التي تتحدث عن الاسترجاع قبل الألوان، وتُريك تطبيقاً في الخدمة بطريق دفع حقيقي، وتضع الحسابات باسمك.`,
        `للمقارنة انطلق من هذه القوائم: [شركات تطوير التطبيقات في الجزائر](${L.top})، و[تطوير تطبيقات الهاتف](${L.entreprises})، وإن كان نموذجك اشتراكاً مهنياً، [تطوير ${I('SaaS')} في الجزائر](${L.saasdev}). اتصل بثلاث منها، وأرسل الورقة نفسها، وقارن الأسئلة التي تُطرح عليك.`,
      ] },
      { heading: `كيف تبني ${I('Symloop')} تطبيقاً يقبض المال`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف. نبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي. أكثر من ${I(100)} مشروع مسلَّم، وتقييم ${I('5.0')} على ${I('Clutch')}.`,
      ], ordered: [
        `**الورقة أولاً.** جلسة عن اللحظة والدافع والباب. وإن كان النموذج ${I(5)} أو ${I(6)} يكفي قلنا ذلك.`,
        `**نطاق مكتوب.** شاشات الزبون والمهني والفريق، وحالات الطلبية، والوصولات والاسترجاعات والتذكيرات.`,
        `**طريق المال أولاً.** النسخة الأولى تعبر المسار كله، من طلبية إلى سطر في كشف، ولو كان الجميل فيها قليلاً.`,
        `**عرض كل أسبوعين**، مع الحالات المزعجة: بطاقة مرفوضة، وشبكة مقطوعة، ووصل يُقدَّم مرتين.`,
        `**الكود والحسابات باسمك**، ومنها المتاجر والدفع، من يوم الفتح.`,
      ], after: [
        `لا نعد بإيراد: لا أحد يستطيع ذلك بصدق. نعد بأن يكون كل شيء جاهزاً في الخلف يوم يريد أحدهم أن يدفع. انظر [تطبيقات الهاتف عندنا](${L.mobile}) أو [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'كيف يتم الربح من التطبيقات في الجزائر؟', a: `ابحث عن اللحظة التي يدفع فيها شخص وهو راضٍ، ثم اختر أحد النماذج الستة: المستخدم يدفع، عمولة، المهني يدفع، إشهار أو رعاية، مبيعات شركتك، استعمال داخلي يوفر العمل. ثم تحقق من وسيلة الدفع الفعلية لجمهورك ومن قاعدة المتجر، وابنِ طريق المال من النسخة الأولى.` },
        { q: 'كيف يربح صاحب التطبيق المجاني؟', a: `هو مجاني لطرف ومدفوع من طرف آخر: المهني، أو المعلن، أو حصة من المعاملة، أو الشركة التي تبيع منتجاتها. وقد يكون مجانياً في البداية ومدفوعاً في جزء مفيد. والتطبيق الداخلي مجاني للجميع ويربح بالعمل الذي لم يعد يضيع.` },
        { q: 'هل يمكن بيع اشتراك على متجر غوغل من الجزائر؟', a: `إلى غاية ${I(3)} ديسمبر ${I(2026)}، تؤشّر صفحة غوغل الرسمية للبلدان المدعومة على الجزائر لتسجيل المطورين ولتسجيل التجار، وتذكر صفحة المساعدة الخاصة بتحويل المال أن التجار في الجزائر يستلمون حوالة من الولايات المتحدة بالدولار. تحقق مع بنكك أنه يستقبل هذه الحوالة، ومن أن لدى مستخدميك بطاقة يقبلها متجر غوغل.` },
        { q: 'وعلى متجر آبل من الجزائر؟', a: `الجزائر ضمن واجهات متجر آبل. وللبيع تطلب آبل توقيع اتفاق التطبيقات المدفوعة وإدخال بيانات بنكية مع اختيار بلد البنك. ولم نجد قائمة عامة ببلدان البنوك المقبولة: تحقق في ${I('App Store Connect')} قبل بناء نموذجك عليه.` },
        { q: 'هل يمكن الدفع ببطاقة CIB أو الذهبية داخل التطبيق؟', a: `للأشياء المسلَّمة أو الخدمات المقدَّمة في الواقع، تنص قواعد المتجرين على دفع غير دفعهما، أي دفعك أنت: بطاقة أو نقد أو وكيل أو تحويل. أما المحتوى أو الوظيفة الرقمية التي تُفتح داخل التطبيق فالقاعدة العامة هي دفع المتجر، مع استثناءات تُقرأ وقت المشروع.` },
        { q: 'هل يجب وضع الإشهار؟', a: `نادراً في البداية. يتطلب ظهوراً كثيراً وقد يفسد اللحظة التي تعيد الناس. وراعٍ محلي من مهنتك، معلَّم بوضوح، خطوة أولى أفضل في الغالب. وإن مررت بشبكة إعلانات فتحقق في حسابك من أشكال تحويل المال المتاحة، واحترم قواعد الإعلانات في المتاجر.` },
        { q: 'ما الشراء داخل التطبيق، وماذا يُبنى حوله؟', a: `شراء يمر عبر المتجر لفتح شيء في التطبيق. وحوله تلزم منتجات تُنشأ في اللوحات، وتحقق من خادمك، وحالات الشراء المعلّق والدفع المرفوض والإلغاء والاسترجاع، وزر لاستعادة المشتريات.` },
        { q: 'كيف تؤخذ عمولة إن كان الزبائن يدفعون نقداً؟', a: `ثلاثة أبنية: القبض عن الجميع ثم التحويل إليهم، أو إرسال كشف في نهاية الشهر، أو رصيد مسبق الدفع تُخرج منه كل طلبية منجزة حصة. الرصيد المسبق يجنّبك الجري وراء المال، بشرط كشف واضح وتذكير قبل الصفر وتوقف لا يمس الطلبيات الجارية.` },
        { q: 'كم مستخدماً يلزم قبل طلب الدفع؟', a: `لا رقم سحرياً. انظر بدل ذلك هل يعود الناس دون تذكير ويصلون إلى اللحظة. عشرة مهنيين يدفعون مرتين يعلّمونك أكثر من عشرة آلاف تثبيت. وحدّد تاريخ القرار من البداية.` },
        { q: 'هل يمكن تغيير نموذج الإيراد بعد الصدور؟', a: `نعم، لكن الكلفة حسب الاتجاه. الانتقال من العمولة إلى اشتراك المهني يعيد استعمال أغلب القطع. والانتقال من الاشتراك إلى العمولة يفرض معرفة كل معاملة. ضع من البداية حساباً، ودافعاً منفصلاً عن المستعمل، وسجلاً، وصلاحيات: فهي تخدم كل النماذج.` },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'التطبيق لا يربح المال. تربحه لحظة في داخله.' },
      { after: 11, text: 'الدفعة الثانية تقول أكثر من الأولى.' },
    ],
    cta: { eyebrow: 'تطبيقك ولحظتك', title: 'لنجد من يدفع راضياً', body: `أرسل إلينا الورقة ولو نصف مملوءة، أو احكِ لنا يوم من يستعمل تطبيقك. هذا يكفي لنقول أي نموذج يُجرَّب وما الذي يُبنى أولاً. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.idee, kind: 'فكرة', name: 'ستة عشر مشكلاً لتطبيق' },
      { href: L.publier, kind: 'المتاجر', name: 'نشر تطبيق في الجزائر' },
      { href: L.marketplace, kind: 'عمولة', name: 'إنشاء منصة بيع في الجزائر' },
      { href: L.saas, kind: 'اشتراك', name: `إطلاق ${I('SaaS')} في الجزائر` },
      { href: L.paiement, kind: 'دفع', name: 'حلول الدفع الإلكتروني' },
      { href: L.numeriques, kind: 'دليل', name: 'منصات المنتجات الرقمية' },
      { href: L.mobile, kind: 'خدمات', name: `تطبيقات ${I('iOS')} و${I('Android')}` },
      { href: L.contact, kind: 'تواصل', name: 'لنملأ الورقة معاً' },
    ] },
  },
};

const KEYWORDS = "monétiser une application mobile, comment monétiser une application mobile, monétiser une application, monétiser une application gratuite, comment une application gagne de l'argent, comment une application gratuite gagne de l'argent, gagner de l'argent avec une application, créer une application pour gagner de l'argent, rentabiliser une application, vendre une application, financer une application mobile, modèle économique application mobile, achat intégré application, abonnement application, commission marketplace, publicité dans une application, vendre sur google play depuis l'algérie, monétiser une application algérie, monetise a mobile app algeria, how do apps make money, app revenue model, in-app purchase algeria, الربح من التطبيقات, الربح من التطبيقات المجانية, كيف يربح صاحب التطبيق, الربح من التطبيقات في الجزائر, الشراء داخل التطبيق";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
