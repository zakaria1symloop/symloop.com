import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire.mjs';

const SLUG = 'creer-une-application-comme-uber-yango-vinted-whatsapp-algerie-2027-les-briques-a-construire';
const FIGURES = ['rosace', 'metier', 'quartiers'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  mobile: '/services/mobile/',
  contact: '/contact/',
  top: '/top-entreprises-developpement-application-algerie/',
  apps: '/applications-algeriennes/',
  taxi: '/applications-taxi-vtc-algerie/',
  livr: '/applications-livraison-algerie/',
  resa: '/sites-reservation-en-ligne-algerie/',
  vente: '/sites-vente-en-ligne-algerie/',
  surmesure: '/developpement-logiciel-sur-mesure-algerie/',
  uber: '/blog/creer-equivalent-uber-blablacar-algerie-2026/',
  eats: '/blog/creer-equivalent-uber-eats-algerie-2026/',
  vinted: '/blog/creer-equivalent-leboncoin-vinted-algerie-2026/',
  airbnb: '/blog/creer-equivalent-airbnb-algerie-2026/',
  docto: '/blog/creer-equivalent-doctolib-algerie-2026/',
  planity: '/blog/creer-equivalent-planity-algerie-2027-reservation-salon-beaute-acompte-mariees/',
  plateforme: '/blog/creer-une-plateforme-en-ligne-algerie-2027-marketplace-reservation-formation-saas-par-ou-commencer/',
  idee: '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  adresse: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  nocode: '/blog/application-no-code-algerie-2027-creer-sans-coder-ce-qui-tient-ou-est-le-mur-sortir-vers-le-code/',
  cadre: '/blog/flutter-ou-react-native-algerie-2027-natif-ou-multiplateforme-choisir-sans-etre-developpeur/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
};
// official pages read on 3 December 2026
const X = {
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  gimp: 'https://support.google.com/googleplay/android-developer/answer/9888374?hl=en',
  gugc: 'https://support.google.com/googleplay/android-developer/answer/9876937?hl=en',
  gloc: 'https://support.google.com/googleplay/android-developer/answer/9799150?hl=en',
};

const CONTENT = {
  fr: {
    kind: 'Application « comme X » · Douze briques · Algérie · 2027', title: 'Créer une application comme Uber, Yango, Vinted ou WhatsApp en Algérie (2027) : les briques à construire',
    dek: 'Créer une application comme Uber, c’est construire plusieurs produits à la fois. Voici comment traduire « comme X » en douze briques, trouver celle qui décide dans votre ville, choisir ce que l’on construit, ce que l’on prend tout fait et ce qui attend, puis comparer trois devis.',
    publishedAt: 'Décembre 2026', readTime: '17 min de lecture', author: 'Symloop', about: ['Créer une application comme Uber', 'Créer une application comme Yango', 'Application comme WhatsApp', 'Site comme Leboncoin', 'Plateforme à deux côtés', 'Algérie 2027'],
    intro: [
      `**Créer une application comme Uber, c’est construire plusieurs produits à la fois :** l’écran du client, celui du chauffeur, la salle de contrôle, la règle qui les met en relation, la caisse, les alertes, et quelqu’un qui répond quand cela se passe mal. Voilà pourquoi trois devis pour « la même application » n’ont parfois rien en commun.`,
      `Que votre modèle soit Yango, Vinted, Doctolib ou WhatsApp, la méthode ne change pas : traduire « comme X » en briques, trouver **la seule brique qui fait marcher le modèle dans votre ville**, la construire en premier, prendre le reste tout fait, et laisser attendre le surplus. Les nombres de cette page sont des exemples construits. Les noms cités appartiennent à leurs propriétaires, et Symloop n’a aucun lien avec eux.`,
    ],
    sections: [
      { heading: '« Comme Uber » : une phrase, trois devis sans rapport', body: [
        `Vous avez envoyé la même phrase à trois prestataires. Le premier a compté l’écran du client. Le deuxième a ajouté celui du chauffeur. Le troisième a vu la salle de contrôle, la caisse et le support. Les trois sont sincères : **c’est la phrase qui était trop courte.** Une application que l’on prend pour modèle est une devanture. Derrière, sept métiers travaillent.`,
      ], list: [
        `**L’application du client.** La partie que tout le monde a en tête, et souvent la plus petite.`,
        `**L’application d’en face.** Chauffeur, livreur, vendeur, praticien : une personne qui travaille, pressée, parfois debout, avec une batterie à ménager.`,
        `**La salle de contrôle,** le back-office : voir ce qui se passe, corriger une demande, suspendre un compte, faire un geste pour un client.`,
        `**La mise en relation.** La règle qui décide qui reçoit quoi, et ce qui arrive quand personne ne répond.`,
        `**La caisse.** Qui a reçu l’argent, qui en doit à qui, comment on clôture la journée.`,
        `**Les alertes.** Le bon message, à la bonne personne, au bon moment, y compris application fermée.`,
        `**Les règles et le support.** Retard, annulation, litige, compte douteux : une réponse écrite et une personne pour l’appliquer.`,
      ], after: [
        `**Le geste à faire aujourd’hui.** Reprenez vos devis et cochez ces sept lignes dans chacun. Les lignes absentes expliquent l’écart mieux que n’importe quelle négociation. Renvoyez ensuite la même liste aux trois, en demandant une réponse par ligne.`,
      ] },
      { heading: 'Douze briques, sept modèles, une aiguille', body: [
        `On peut lire presque toutes les applications connues avec douze briques : comptes, catalogue, recherche et fil, agenda, carte et position, attribution, messages, paiement et caisse, statuts et alertes, photos et vidéos, modération, back-office. Pour chacune, une seule réponse : elle décide, on la construit, on la prend toute faite, on la repousse, ou l’on s’en passe. **Choisissez un modèle, l’aiguille tourne.**`,
      ], visual: 'rosace', after: [
        `**Ce que montre la rosace.** Sept modèles, sept aiguilles différentes. « Une application » n’est donc pas un format : copier la rosace d’un trajet pour une messagerie, c’est garder trois carreaux inutiles, carte, attribution et caisse, et rater celui qui compte.`,
        `**« Toute faite » ne veut pas dire sans travail.** Il reste un compte à ouvrir au nom de votre entreprise, des conditions à lire, une panne à prévoir et un remplaçant à connaître.`,
        `**La brique qui décide doit être vraie dès le premier jour,** même à petite échelle. Les autres peuvent être modestes. Celle-là, non : si elle est fausse, les onze autres ne servent à rien.`,
      ] },
      { heading: 'Créer une application comme Uber, Yango ou inDrive : une voiture proche, vite', body: [
        `Le client demande un trajet, un chauffeur accepte, on suit l’arrivée, on paie. Le concept tient en une ligne. L’attribution, beaucoup moins.`,
      ], list: [
        `**Ce qui fait marcher : l’attribution.** Proposer la demande aux bons chauffeurs, dans le bon ordre, avec un délai, puis recommencer sans que le client s’en aperçoive.`,
        `**Ce que personne ne voit.** Le chauffeur qui accepte puis appelle pour faire annuler, deux acceptations à la même seconde, le téléphone qui s’éteint pendant la course, le client introuvable à l’angle de deux rues.`,
        `**Ce qui se prend tout fait.** Le fond de carte, la connexion par numéro de téléphone, l’appel et le message entre les deux personnes.`,
        `**La première version.** Un quartier ou une ligne régulière, un tarif affiché avant d’accepter, le paiement en espèces, et un répartiteur humain qui peut attribuer à la main.`,
        `**Quand ne pas la construire.** Vous n’avez pas encore dix chauffeurs qui ont dit oui, ou vous voulez ouvrir partout le premier mois. Dans ces deux cas, l’application ne manque pas encore.`,
      ], after: [
        `Pour ce modèle seul, voir [l’équivalent d’Uber ou de BlaBlaCar](${L.uber}). Pour savoir ce qui existe, partez de [la liste sourcée des applications de taxi et de VTC](${L.taxi}).`,
      ] },
      { heading: 'Comme Uber Eats, Talabat ou Glovo : un seul statut pour trois personnes', body: [
        `Un trajet met deux personnes d’accord. Une livraison en met trois : celle qui prépare, celle qui porte, celle qui attend. Elles ne se voient pas, et chacune croit que le retard vient de l’autre.`,
      ], list: [
        `**Ce qui fait marcher : le statut partagé.** Reçue, acceptée, prête, partie, remise. Cinq mots, une heure à côté de chacun, les mêmes pour les trois.`,
        `**Ce que personne ne voit.** Un plat épuisé encore affiché, le livreur arrivé trop tôt, la commande remise au mauvais étage, l’heure de pointe où tout arrive ensemble.`,
        `**Ce qui se prend tout fait.** La carte, l’envoi des alertes, la compression des photos, l’appel entre livreur et client.`,
        `**La première version.** Quelques cuisines ou commerces proches, une tablette de préparation au comptoir, des livreurs que vous connaissez, des espèces, une caisse par livreur.`,
        `**Quand ne pas la construire.** Un seul commerce qui livre ses propres clients n’a pas besoin d’une place de marché : un catalogue, une commande et une tournée suffisent.`,
      ], after: [
        `La page dédiée est [l’équivalent d’Uber Eats](${L.eats}), et la liste des services se trouve dans [les applications de livraison](${L.livr}). Pour l’adresse, lisez [livrer sans adresse](${L.adresse}) avant de dessiner le moindre écran.`,
      ] },
      { heading: 'Créer un site comme Leboncoin, Vinted ou Haraj : des annonces vraies et fraîches', body: [
        `Publier une annonce est facile à programmer. Garder mille annonces vraies, sans doublon, sans objet déjà vendu et sans faux vendeur, est le vrai produit.`,
      ], list: [
        `**Ce qui fait marcher : la modération.** Relire avant parution, retirer ce qui est périmé, répondre à un signalement. C’est elle qui fait revenir l’acheteur.`,
        `**Ce que personne ne voit.** La photo prise ailleurs, le même objet publié sous quatre noms, le vendeur qui sort la conversation dès le premier message, la catégorie devenue un débarras.`,
        `**Ce qui se prend tout fait.** La réduction des photos, l’envoi de messages, la recherche de base, la connexion par téléphone.`,
        `**La première version.** Une seule catégorie, une seule ville, des annonces qui expirent, une relecture humaine, la remise en main propre.`,
        `**Quand ne pas la construire.** Vous visez « tout, partout ». Une catégorie que vous connaissez de l’intérieur a de meilleures chances : pièces, matériel de chantier, robes de fête.`,
      ], after: [
        `Un modèle comme Vinted ajoute le paiement et l’envoi entre inconnus : c’est une deuxième étape, à part entière. Le détail est dans [l’équivalent de Leboncoin ou de Vinted](${L.vinted}).`,
      ] },
      { heading: 'Comme Doctolib, Planity ou Airbnb : un agenda qui ne ment jamais', body: [
        `Réserver paraît simple : un calendrier, un bouton. Le modèle marche le jour où l’agenda de l’application est le seul agenda du lieu, et il s’écroule au premier double rendez-vous.`,
      ], list: [
        `**Ce qui fait marcher : l’agenda.** Une place n’est prise qu’une fois, qu’elle vienne de l’application, du téléphone ou du comptoir.`,
        `**Ce que personne ne voit.** Le carnet papier qui continue à côté, les durées différentes selon la prestation, l’absence du praticien, le client qui ne vient pas.`,
        `**Ce qui se prend tout fait.** Le rappel par message, la carte, l’ajout au calendrier du téléphone, les photos.`,
        `**La première version.** Un métier, quelques lieux, un écran de comptoir plus rapide que le carnet, une confirmation et un rappel. L’acompte vient ensuite.`,
        `**Quand ne pas la construire.** Le comptoir refuse de quitter son carnet. Commencez par lui rendre service, sans ouvrir la réservation au public.`,
      ], after: [
        `Trois pages vont plus loin : [l’équivalent de Doctolib](${L.docto}), [celui de Planity](${L.planity}) et [celui d’Airbnb](${L.airbnb}). Pour les services déjà en ligne, voir [les sites de réservation](${L.resa}).`,
      ] },
      { heading: 'Comme WhatsApp, Discord, TikTok ou Facebook : rarement le bon projet, souvent une bonne brique', body: [
        `**Parlons franchement.** Refaire WhatsApp ou TikTok pour le grand public est rarement le bon projet : les gens ont déjà leurs proches ou leurs vidéos ailleurs, et une messagerie vide ne rend service à personne. En revanche, une messagerie privée ou un fil vidéo **à l’intérieur d’une application métier** a souvent du sens.`,
      ], list: [
        `**Messagerie, ce qui fait marcher : les messages.** Envoyé, reçu, lu, dans l’ordre, une seule fois, même après une coupure de réseau.`,
        `**Fil vidéo, ce qui fait marcher : le fil.** Ce que l’on voit en ouvrant, puis juste après. Sans une règle claire, c’est une pile de vidéos.`,
        `**Ce que personne ne voit.** Le téléphone changé, le groupe dont l’administrateur est parti, les signalements du soir, le poids d’une vidéo sur un réseau faible.`,
        `**Ce qui se prend tout fait.** Un moteur de discussion existant, un service de conversion vidéo, l’envoi des alertes.`,
        `**Les versions raisonnables.** La discussion attachée à une commande, à un dossier patient, à un chantier. Le canal privé d’une école. Le fil de démonstrations d’une marque, pour un public qu’elle a déjà.`,
        `**Quand ne pas la construire.** Votre phrase est « les gens quitteront leur messagerie pour venir chez nous ». Cherchez d’abord la conversation qui n’a pas encore de place.`,
      ], after: [
        `Dès que vos utilisateurs publient, texte, photo ou vidéo, la modération entre dans la première version : les stores l’exigent, comme on le verra plus bas.`,
      ] },
      { heading: 'Créer un site comme Amazon ou une application comme Netflix : un catalogue toujours exact', body: [
        `Une boutique et un service de vidéos se ressemblent plus qu’on ne croit : un grand rayon, une recherche, une promesse. La promesse tient si le rayon dit vrai.`,
      ], list: [
        `**Ce qui fait marcher : le catalogue.** L’article affiché existe, au prix affiché. La vidéo affichée démarre, et vous avez l’accord pour la montrer.`,
        `**Ce que personne ne voit.** Les fiches à écrire une par une, le stock partagé avec un magasin, le colis retourné, les sous-titres, la version arabe du rayon.`,
        `**Ce qui se prend tout fait.** Les pages de boutique, la diffusion vidéo, la compression des images, le suivi d’expédition.`,
        `**La première version.** Un rayon court et juste, une commande, un suivi, un retour. Côté vidéo : vos propres contenus, une formation ou un fonds que vous possédez.`,
        `**Quand ne pas la construire.** Vous n’avez ni produits, ni contenus, ni accord pour les montrer. Le logiciel n’en créera pas.`,
      ], after: [
        `Pour situer votre idée, voir [les sites de vente en ligne](${L.vente}) et, si plusieurs vendeurs partagent le rayon, [créer une plateforme en ligne](${L.plateforme}).`,
      ] },
      { heading: 'Ce qui doit changer en Algérie, brique par brique', body: [
        `Un modèle copié tel quel emporte des habitudes invisibles : chacun paie par carte, une rue et un numéro suffisent, le réseau est toujours là. **Cochez ce qui est vrai chez vous :** la première version se tisse autrement, et plusieurs briques peuvent attendre.`,
      ], visual: 'metier', after: [
        `**L’argent en main propre.** Le livreur ou le chauffeur devient une caisse. Il faut savoir à tout moment ce qu’il a sur lui, et fermer chaque soir avec deux signatures.`,
        `**L’adresse.** Un point posé sur la carte, une phrase de repère, un numéro que l’on peut appeler, et la mémoire du point pour la prochaine fois.`,
        `**Le réseau.** Une demande envoyée sans réseau doit attendre, partir seule, et ne partir qu’une fois. La personne doit voir laquelle attend.`,
        `**Les langues.** Arabe et français dans les deux sens de lecture, et la note vocale pour ceux qui n’aiment pas écrire. La darija se teste à l’oral, avec de vraies personnes.`,
        `**Le téléphone et l’appel.** Côté chauffeur, l’appareil est souvent ancien. Côté client, on appelle, on écrit sur WhatsApp. Mettez cet échange dans la commande, il laissera une trace.`,
      ] },
      { heading: 'Deux côtés à faire venir, et pourquoi un seul quartier', body: [
        `Sans chauffeurs, pas de clients. Sans clients, pas de chauffeurs. La tentation est d’ouvrir grand pour avoir l’air de quelque chose. Or ce que le client achète, c’est la proximité. **Déplacez le curseur : les mêmes soixante chauffeurs, de plus en plus dispersés.**`,
      ], visual: 'quartiers', after: [
        `**La leçon du dessin.** Au-delà d’un certain nombre de quartiers, on sert moins de monde avec la même équipe. Les nombres sont inventés, le phénomène ne l’est pas : il se mesure chez vous avec un carnet.`,
      ], ordered: [
        `**Remplissez d’abord le côté qui travaille.** Chauffeurs, vendeurs, salons : allez les voir, un par un, dans un périmètre que l’on traverse à pied.`,
        `**Donnez-leur une raison seuls.** Un agenda utile, une caisse claire, un catalogue propre : quelque chose qui sert avant le premier client.`,
        `**Ouvrez à heures fixes.** Deux soirées par semaine bien servies valent mieux qu’une semaine vide.`,
        `**Dites où vous n’êtes pas.** « Bientôt dans votre quartier » et une liste d’attente déçoivent moins qu’une carte sans voiture.`,
        `**Fixez la porte du deuxième quartier.** Par exemple : dix-neuf demandes servies sur vingt, trois semaines de suite. Exemple construit, à remplacer par le vôtre.`,
      ] },
      { heading: '« Comme Glovo » réécrit en une page', body: [
        `**Exemple construit.** Un fondateur veut livrer les cuisines d’un quartier, de 18 h à 23 h. Sa phrase de départ : « je veux une application comme Glovo ». Voici la page qui la remplace. Elle tient sur une feuille, et trois prestataires peuvent y répondre ligne par ligne.`,
      ], preOrdered: [
        `**La promesse.** « Un habitant du quartier commande un plat chaud et sait à chaque instant qui l’a entre les mains. »`,
        `**Les deux côtés.** Douze cuisines qui ont dit oui, quinze livreurs connus, les habitants de six rues.`,
        `**La brique qui décide.** Le statut partagé : reçue, acceptée, prête, partie, remise, avec l’heure.`,
        `**La zone et l’horaire.** Un contour dessiné à la main, deux créneaux, une règle quand il pleut.`,
        `**L’argent.** Des espèces remises au livreur, une caisse par livreur, une clôture le soir, un écart expliqué.`,
        `**L’adresse.** Un point, un repère, un appel ; le point est gardé.`,
        `**Quand cela casse.** Cuisine fermée, livreur en panne, client absent : qui décide, par quel écran, avec quel message.`,
        `**Tout fait.** La carte, la connexion par téléphone, l’envoi des alertes, les photos réduites.`,
        `**Plus tard.** Paiement en ligne, avis, fidélité, deuxième quartier, publicité.`,
        `**La mesure.** Commandes remises sur commandes passées, et délai entre « prête » et « remise ».`,
      ], after: [
        `**Ce que la page change.** Le prestataire qui n’avait compté que l’écran du client voit la caisse. Celui qui avait compté le paiement en ligne voit qu’il attend. Les trois parlent enfin du même produit. Le modèle complet est dans [le cahier des charges et les trois devis](${L.cahier}).`,
      ] },
      { heading: 'Essayer le modèle sans aucune application', body: [
        `Un modèle à deux côtés s’essaie avec un téléphone, une conversation WhatsApp et un tableau. Trois semaines suffisent souvent à apprendre ce que des mois de développement ne diront pas (durée construite, à adapter).`,
      ], preOrdered: [
        `**Un numéro, un horaire, un quartier.** Écrits sur une affiche et dans un message.`,
        `**Une personne qui répartit.** Elle reçoit, choisit, rappelle. Elle est votre futur algorithme : notez comment elle décide.`,
        `**Un tableau de huit colonnes.** Heure de la demande, lieu, qui a accepté, au bout de combien de temps, heure de fin, montant reçu, problème, revenu ou non.`,
        `**Les refus, surtout.** Chaque « non » porte une raison : trop loin, trop tard, introuvable, pas de monnaie. Ce sont vos briques.`,
        `**Un point chaque soir.** Les trois phrases entendues, l’argent compté, la règle que l’on change demain.`,
        `**Une décision écrite avant de commencer.** Ce qui fera continuer, ce qui fera changer de quartier, ce qui fera arrêter.`,
      ], after: [
        `**Le résultat attendu** est une page de règles et une brique qui décide, prouvée à la main. Pour choisir l’idée elle-même, voir [seize problèmes à résoudre](${L.idee}). Pour une étape entre le tableau et le code, voir [ce qui tient en no code](${L.nocode}).`,
      ] },
      { heading: 'Le « script clone » : ce qu’il donne, ce qu’il laisse de côté', body: [
        `On trouve des paquets de code qui imitent un modèle connu. Ils existent pour presque toutes les familles. Voici ce qu’il faut regarder, sans nommer personne.`,
      ], list: [
        `**Ce qu’il donne.** Des écrans tout de suite, un vocabulaire, une démonstration à montrer à un associé, parfois une base à étudier.`,
        `**La propriété.** Que dit la licence ? Pouvez-vous modifier, revendre, confier le code à une autre équipe ?`,
        `**Les mises à jour.** Qui suit les nouvelles versions d’Android et d’iOS, et pendant combien de temps ?`,
        `**La sécurité.** Le même code est entre plusieurs mains. Qui corrige une faille, et comment le savez-vous ?`,
        `**Le store.** Une application presque identique à une autre se heurte aux règles contre les copies, détaillées plus bas.`,
        `**Votre ville.** Espèces, repères, coupures de réseau, arabe : ce sont souvent les pièces absentes, et ce sont les vôtres.`,
      ], after: [
        `**Le bon usage :** s’en servir pour préparer vos questions, puis décider avec quelqu’un qui a lu le code. La question qui départage : « la brique qui décide est-elle dedans, et peut-on la changer ? »`,
      ] },
      { heading: 'Dans quel ordre construire : sept sorties', body: [
        `Chaque sortie tient une promesse en une phrase. Si vous ne pouvez pas écrire la phrase, la sortie est trop grosse.`,
      ], preOrdered: [
        `**À la main.** Le numéro, le répartiteur, le tableau. Promesse : « quelqu’un vous répond ».`,
        `**Le socle et la brique qui décide.** Comptes, demande, statut, back-office, un quartier. Promesse : « cela marche ici, à ces heures ».`,
        `**La caisse et l’adresse.** Ce que les premiers jours ont révélé. Promesse : « l’argent tombe juste chaque soir ».`,
        `**Le confort de celui qui travaille.** Moins de gestes, plus gros boutons, réseau coupé, batterie. Promesse : « le chauffeur préfère l’application au téléphone ».`,
        `**Le deuxième quartier.** La même règle, recopiée, avec les mêmes mesures. Promesse : « cela marche aussi là-bas ».`,
        `**Le paiement en ligne, les avis, la fidélité.** Quand il y a de quoi payer, noter et fidéliser.`,
        `**L’ouverture.** Une autre ville, des partenaires, une connexion avec leurs logiciels.`,
      ], after: [
        `**Application ou site ?** Le côté qui travaille a souvent besoin d’une application. Le côté client peut commencer par une page. Pour le choix technique, voir [Flutter ou React Native](${L.cadre}), et pour la mise en ligne, [publier une application](${L.publier}).`,
      ] },
      { heading: 'Ce que les stores demandent à une application « comme X »', body: [
        `Quatre pages officielles, lues le 3 décembre 2026. C’est la page du jour de votre dépôt qui fait foi.`,
      ], list: [
        `**Vos propres idées.** La règle 4.1 d’Apple demande de [venir avec ses propres idées](${X.apple}), sans copier l’application à la mode ni se contenter de petites modifications de celle d’un autre.`,
        `**Le nom et l’icône.** Son point 4.1(c) écarte [l’icône, la marque ou le nom de produit d’un autre développeur](${X.apple}) dans votre icône ou votre nom, sans son accord.`,
        `**Aucun lien suggéré.** Google Play refuse que l’on [trompe en se faisant passer pour quelqu’un d’autre ou pour une autre application](${X.gimp}) : icône, titre, description et éléments de l’application ne doivent pas laisser croire à une relation.`,
        `**Les utilisateurs publient, côté Apple.** La règle 1.2 demande [un filtre, un moyen de signaler avec une réponse rapide, le blocage des personnes abusives et un contact publié](${X.apple}).`,
        `**Les utilisateurs publient, côté Google.** [Conditions acceptées avant de publier, contenus répréhensibles définis et interdits, modération](${X.gugc}), avec un moyen de signaler et de bloquer, dans l’application, les contenus et les personnes.`,
        `**Le compte se supprime.** Si l’application permet de créer un compte, Apple demande de [proposer sa suppression dans l’application](${X.apple}).`,
        `**La position en arrière-plan.** Google Play ne l’admet que si elle apporte [un bénéfice important aux utilisateurs et touche à la fonction centrale](${X.gloc}). Une application de course l’expliquera facilement, une boutique beaucoup moins.`,
      ], after: [
        `**Ce qu’il ne faut pas copier :** le nom, le logo, les icônes, les textes. Pour savoir où s’arrête l’inspiration, demandez à un avocat. L’avantage est réel : un nom à vous se défend, se retient et se dit en arabe comme en français.`,
      ] },
      { heading: 'Douze questions à poser avant de signer', body: [
        `Elles se posent dans l’ordre, en une heure. La réponse « nous ne savons pas encore » est acceptable. L’absence de réponse ne l’est pas.`,
      ], preOrdered: [
        `Quelle est, selon vous, la brique qui décide dans notre modèle ?`,
        `Combien d’applications et d’écrans comptez-vous, et pour quelles personnes ?`,
        `Que se passe-t-il quand personne n’accepte la demande ?`,
        `Et quand deux personnes acceptent à la même seconde ?`,
        `Comment la caisse d’un livreur se ferme-t-elle le soir, avec un écart ?`,
        `Comment retrouve-t-on un client sans numéro de rue ?`,
        `Que voit l’utilisateur quand le réseau tombe au milieu d’une action ?`,
        `Quelles briques prenez-vous toutes faites, et au nom de qui sont les comptes ?`,
        `Que peut corriger notre équipe depuis le back-office, sans vous appeler ?`,
        `Qui traite un signalement, et en combien de temps ?`,
        `Qu’est-ce que vous nous conseillez de ne pas construire ?`,
        `Que recevons-nous pour continuer sans vous : code, clés, accès, guide ?`,
      ], after: [
        `La onzième est la plus parlante. Une équipe qui a déjà construit ce genre de service enlève des lignes avant d’en ajouter.`,
      ] },
      { heading: 'Huit signes d’un devis faible pour une application « comme X »', body: [
        `Aucun ne condamne une équipe. Chacun appelle une question de plus.`,
      ], list: [
        `Le nom du modèle revient à chaque page, votre ville jamais.`,
        `Un seul type d’utilisateur apparaît.`,
        `Le back-office tient en un mot.`,
        `Le paiement en ligne est détaillé, les espèces sont oubliées.`,
        `« Algorithme intelligent » remplace la règle d’attribution.`,
        `Tous les modules arrivent en même temps, sans première sortie.`,
        `La modération est absente alors que des gens publient.`,
        `Le code, les comptes de stores et les clés n’ont pas de propriétaire nommé.`,
      ], after: [
        `Si vous en cochez trois, renvoyez la page « comme X » réécrite et demandez un second devis. C’est souvent la phrase de départ qui avait produit le premier.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer une application en Algérie', body: [
        `**Cette page ne classe personne, et il n’existe pas de classement officiel.** Pour composer votre liste, partez de [la sélection sourcée d’entreprises de développement d’application](${L.top}) et de [la liste des applications algériennes](${L.apps}) : installez, essayez, cherchez qui a construit. Les bonnes équipes se reconnaissent à six signes.`,
      ], list: [
        `**Elles reformulent « comme X »** en une promesse et une brique, dès le premier échange.`,
        `**Elles demandent le quartier** avant de parler d’écrans.`,
        `**Elles dessinent le côté qui travaille** avant le côté client.`,
        `**Elles parlent de la caisse** sans qu’on le demande.`,
        `**Elles proposent de moins construire** au début.`,
        `**Elles écrivent à qui appartiennent** le code, les comptes et les données.`,
      ], after: [
        `**Symloop construit ces applications, des deux côtés et jusqu’à la salle de contrôle.** Société de logiciel à Alger et à Sétif, elle développe des [applications iOS et Android](${L.mobile}), des plateformes web, des SaaS, des systèmes d’IA et des [logiciels sur mesure](${L.surmesure}). Quand un modèle demande d’interroger des documents ou d’assister un répartiteur, elle sait déployer une IA privée sur vos serveurs ou en Europe. Plus de 100 projets livrés, un périmètre écrit avant de commencer, une démo toutes les deux semaines, le code et les comptes à votre nom, 5,0 sur Clutch. Apportez votre « comme X » : [on le traduit ensemble](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment créer une application comme Uber ?', a: `Écrivez d’abord la promesse, les deux côtés et la zone. La brique qui décide est l’attribution : qui reçoit la demande, dans quel ordre, et que se passe-t-il sans réponse. Construisez-la avec la caisse, les statuts et le back-office, prenez la carte et l’appel tout faits, et ouvrez un seul quartier.` },
        { q: 'Comment créer une application comme Yango en Algérie ?', a: `La méthode est celle de tout service de trajet : des chauffeurs qui ont dit oui, un quartier, des horaires, un tarif affiché, des espèces et une caisse par chauffeur. Essayez trois semaines avec un téléphone et un tableau (durée construite), puis développez. Choisissez un nom, une icône et des textes à vous.` },
        { q: 'Peut-on créer une application comme WhatsApp ?', a: `Techniquement oui, mais une messagerie grand public est rarement le bon projet : une messagerie vide ne sert à personne. Une messagerie privée dans une application métier, attachée à une commande, un dossier ou un chantier, répond souvent à un vrai besoin.` },
        { q: 'Créer une application comme TikTok ou Facebook, est-ce réaliste ?', a: `Pour le grand public, rarement. Pour un public que vous avez déjà, élèves, clients d’une marque ou membres d’un réseau, un fil fermé est réaliste. La modération, le signalement et le blocage entrent alors dès la première version.` },
        { q: 'Comment créer un site comme Leboncoin ou Amazon ?', a: `Pour des annonces, la brique qui décide est la modération : une catégorie, une ville, des annonces relues qui expirent. Pour une boutique, c’est le catalogue : un rayon court et exact, une commande, un suivi, un retour. Le reste s’ajoute ensuite.` },
        { q: 'Faut-il commencer par une application ou par un site ?', a: `Le côté qui travaille, chauffeur ou livreur, a souvent besoin d’une application. Le client peut commencer par une page et un numéro. Avant les deux, quelques semaines à la main disent quelle brique construire en premier.` },
        { q: 'Un script clone suffit-il pour lancer une application comme Uber Eats ?', a: `Il donne des écrans et un vocabulaire. Vérifiez la licence, les mises à jour, la sécurité, la ressemblance au regard des règles des stores, et les conditions locales : espèces, repères, réseau, arabe. La question qui départage : la brique qui décide est-elle dedans et peut-on la changer ?` },
        { q: 'Peut-on utiliser un nom ou une icône proches d’une application connue ?', a: `Les règles d’Apple lues le 3 décembre 2026 écartent l’icône, la marque ou le nom de produit d’un autre développeur sans son accord, et Google Play refuse ce qui laisse croire à un lien. Prenez un nom à vous, et demandez à un avocat pour le reste.` },
        { q: 'Quelle entreprise choisir en Algérie pour créer une application comme Uber ?', a: `Il n’existe pas de classement officiel. Choisissez celle qui traduit « comme X » en briques, demande le quartier et propose de moins construire au début. Symloop, à Alger et à Sétif, a livré plus de 100 projets, écrit le périmètre avant de commencer et laisse le code et les comptes au nom du client.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'C’est la phrase qui était trop courte.' },
      { after: 9, text: 'Ce que le client achète, c’est la proximité.' },
    ],
    cta: { eyebrow: 'Votre « comme X », en douze briques', title: 'Dites-nous le modèle, et le quartier', body: 'Une application que vous aimez, une ville, et ce que vous avez déjà : c’est assez pour commencer à parler, y compris pour conclure qu’un numéro et un tableau suffisent ce mois-ci. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes/', kind: 'Transport', name: 'Application covoiturage : le retour du soir d’abord' },
      { href: L.mobile, kind: 'Services', name: 'Applications iOS et Android' },
      { href: L.uber, kind: 'Modèle', name: 'Équivalent d’Uber ou de BlaBlaCar' },
      { href: L.eats, kind: 'Modèle', name: 'Équivalent d’Uber Eats' },
      { href: L.vinted, kind: 'Modèle', name: 'Équivalent de Leboncoin ou de Vinted' },
      { href: L.plateforme, kind: 'Guide', name: 'Créer une plateforme en ligne' },
      { href: '/blog/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement/', kind: 'Guide', name: 'Créer un réseau social : communauté, fil, modération, lancement' },
      { href: L.cahier, kind: 'Document', name: 'Cahier des charges et trois devis' },
      { href: L.top, kind: 'Liste', name: 'Entreprises de développement d’application' },
      { href: L.contact, kind: 'Contact', name: 'Traduire votre « comme X »' },
    ] },
  },
  en: {
    kind: 'An app “like X” · Twelve bricks · Algeria · 2027', title: 'Create an app like Uber, Yango, Vinted or WhatsApp in Algeria (2027): the bricks to build',
    dek: 'Create an app like Uber and you build several products at once. Here is how to translate “like X” into twelve bricks, find the one that decides in your city, choose what is built, what is taken ready-made and what waits, then compare three quotes.',
    publishedAt: 'December 2026', readTime: '17 min read', author: 'Symloop', about: ['Create an app like Uber', 'Build an app like Uber', 'Create an app like WhatsApp', 'Create an app like Vinted', 'Two-sided platform', 'Algeria 2027'],
    intro: [
      `**Create an app like Uber and you build several products at once:** the customer’s screen, the driver’s screen, the control room, the rule that brings them together, the cash book, the alerts, and someone who answers when things go wrong. That is why three quotes for “the same app” sometimes have nothing in common.`,
      `Whether your model is Yango, Vinted, Doctolib or WhatsApp, the method stays the same: translate “like X” into bricks, find **the one brick that makes the model work in your city**, build it first, take the rest ready-made, and let the surplus wait. The numbers on this page are constructed examples. The names quoted belong to their owners, and Symloop has no link with them.`,
    ],
    sections: [
      { heading: '“Like Uber”: one sentence, three unrelated quotes', body: [
        `You sent the same sentence to three providers. The first counted the customer’s screen. The second added the driver’s. The third saw the control room, the cash and the support. All three are sincere: **the sentence was too short.** An app taken as a model is a shop window. Behind it, seven trades are at work.`,
      ], list: [
        `**The customer app.** The part everyone has in mind, and often the smallest.`,
        `**The app on the other side.** Driver, courier, seller, practitioner: someone at work, in a hurry, sometimes standing, with a battery to spare.`,
        `**The control room,** the back office: see what is going on, correct a request, suspend an account, make a gesture to a customer.`,
        `**Matching.** The rule that decides who receives what, and what happens when nobody answers.`,
        `**The cash book.** Who received the money, who owes whom, how the day is closed.`,
        `**The alerts.** The right message, to the right person, at the right time, even with the app closed.`,
        `**Rules and support.** Lateness, cancellation, dispute, doubtful account: a written answer and a person to apply it.`,
      ], after: [
        `**The thing to do today.** Take your quotes and tick these seven lines in each. The missing lines explain the gap better than any negotiation. Then send the same list to all three, asking for one answer per line.`,
      ] },
      { heading: 'Twelve bricks, seven models, one needle', body: [
        `Almost every well-known app can be read with twelve bricks: accounts, catalogue, search and feed, calendar, map and location, matching, messages, payment and cash, status and alerts, photos and video, moderation, back office. Each one gets a single answer: it decides, we build it, we take it ready-made, we put it off, or we do without. **Choose a model and the needle turns.**`,
      ], visual: 'rosace', after: [
        `**What the rosette shows.** Seven models, seven different needles. “An app” is therefore no format: copying the rosette of a ride for a messaging service means keeping three useless tiles, map, matching and cash, and missing the one that counts.`,
        `**“Ready-made” does not mean no work.** There is still an account to open in your company’s name, terms to read, an outage to plan for and a replacement to know.`,
        `**The brick that decides must be true from day one,** even at a small scale. The others may be modest. This one may not: if it is false, the other eleven serve nobody.`,
      ] },
      { heading: 'Create an app like Uber, Yango or inDrive: a car close by, quickly', body: [
        `The customer asks for a trip, a driver accepts, you follow the arrival, you pay. The concept fits on one line. Matching does not.`,
      ], list: [
        `**What makes it work: matching.** Offering the request to the right drivers, in the right order, with a time limit, then starting again without the customer noticing.`,
        `**What nobody sees.** The driver who accepts then calls to have it cancelled, two acceptances in the same second, the phone that dies during the trip, the customer nowhere to be found at the corner of two streets.`,
        `**What is taken ready-made.** The map background, sign-in by phone number, the call and the message between the two people.`,
        `**The first version.** One district or one regular line, a fare shown before accepting, payment in cash, and a human dispatcher who can assign by hand.`,
        `**When not to build it.** You do not yet have ten drivers who said yes, or you want to open everywhere in the first month. In both cases, the app is not yet what is missing.`,
      ], after: [
        `For this model alone, see [the equivalent of Uber or BlaBlaCar](${L.uber}). To know what exists, start from [the sourced list of taxi and ride apps](${L.taxi}).`,
      ] },
      { heading: 'Like Uber Eats, Talabat or Glovo: one status for three people', body: [
        `A trip brings two people into agreement. A delivery brings three: the one who prepares, the one who carries, the one who waits. They do not see one another, and each believes the delay comes from the other.`,
      ], list: [
        `**What makes it work: the shared status.** Received, accepted, ready, left, handed over. Five words, a time next to each, the same for all three.`,
        `**What nobody sees.** A dish sold out and still on show, the courier who came too early, the order left on the wrong floor, the rush hour when everything lands together.`,
        `**What is taken ready-made.** The map, sending alerts, compressing photos, the call between courier and customer.`,
        `**The first version.** A few kitchens or shops close together, a preparation tablet on the counter, couriers you know, cash, one cash book per courier.`,
        `**When not to build it.** A single shop delivering to its own customers needs no marketplace: a catalogue, an order and a round are enough.`,
      ], after: [
        `The dedicated page is [the equivalent of Uber Eats](${L.eats}), and the list of services is in [delivery apps](${L.livr}). For the address, read [delivering without an address](${L.adresse}) before drawing a single screen.`,
      ] },
      { heading: 'Create a site like Leboncoin, Vinted or Haraj: true and fresh listings', body: [
        `Publishing a listing is easy to program. Keeping a thousand listings true, without duplicates, without items already sold and without fake sellers, is the real product.`,
      ], list: [
        `**What makes it work: moderation.** Reading before publication, removing what has expired, answering a report. This is what brings the buyer back.`,
        `**What nobody sees.** The photo taken from elsewhere, the same item published under four names, the seller who moves the conversation away at the first message, the category turned into a lumber room.`,
        `**What is taken ready-made.** Shrinking photos, sending messages, basic search, sign-in by phone.`,
        `**The first version.** One category, one city, listings that expire, a human reader, handover in person.`,
        `**When not to build it.** You aim for “everything, everywhere”. A category you know from the inside has better chances: spare parts, building-site equipment, party dresses.`,
      ], after: [
        `A model like Vinted adds payment and shipping between strangers: that is a second stage in its own right. The detail is in [the equivalent of Leboncoin or Vinted](${L.vinted}).`,
      ] },
      { heading: 'Like Doctolib, Planity or Airbnb: a calendar that never lies', body: [
        `Booking looks simple: a calendar, a button. The model works on the day the app’s calendar becomes the only calendar of the place, and it collapses at the first double appointment.`,
      ], list: [
        `**What makes it work: the calendar.** A place is taken once only, whether it comes from the app, the phone or the counter.`,
        `**What nobody sees.** The paper book that carries on next to it, durations that differ with the service, the practitioner’s absence, the client who does not come.`,
        `**What is taken ready-made.** The reminder message, the map, adding to the phone’s calendar, photos.`,
        `**The first version.** One trade, a few places, a counter screen faster than the paper book, a confirmation and a reminder. The deposit comes next.`,
        `**When not to build it.** The counter refuses to leave its paper book. Start by being useful to it, without opening booking to the public.`,
      ], after: [
        `Three pages go further: [the equivalent of Doctolib](${L.docto}), [of Planity](${L.planity}) and [of Airbnb](${L.airbnb}). For services already online, see [booking sites](${L.resa}).`,
      ] },
      { heading: 'Like WhatsApp, Discord, TikTok or Facebook: seldom the right project, often a good brick', body: [
        `**Let us be frank.** Rebuilding WhatsApp or TikTok for the general public is seldom the right project: people already have their friends or their videos elsewhere, and an empty messaging service helps nobody. On the other hand, private messaging or a video feed **inside a business app** often makes sense.`,
      ], list: [
        `**Messaging, what makes it work: messages.** Sent, received, read, in order, once only, even after a network cut.`,
        `**Video feed, what makes it work: the feed.** What you see on opening, and right after. Without a clear rule, it is a pile of videos.`,
        `**What nobody sees.** The phone that was changed, the group whose administrator has left, the reports that come in the evening, the weight of a video on a weak network.`,
        `**What is taken ready-made.** An existing chat engine, a video conversion service, sending alerts.`,
        `**Reasonable versions.** The conversation attached to an order, a patient file, a building site. A school’s private channel. A brand’s feed of demonstrations, for an audience it already has.`,
        `**When not to build it.** Your sentence is “people will leave their messaging app and come to us”. First look for the conversation that has no place yet.`,
      ], after: [
        `As soon as your users publish text, photos or video, moderation enters the first version: the stores require it, as we will see below.`,
      ] },
      { heading: 'Create a site like Amazon or an app like Netflix: a catalogue that is always right', body: [
        `A shop and a video service are closer than they seem: a large shelf, a search, a promise. The promise holds if the shelf tells the truth.`,
      ], list: [
        `**What makes it work: the catalogue.** The item on show exists, at the price on show. The video on show starts, and you have the agreement to show it.`,
        `**What nobody sees.** Product sheets written one by one, stock shared with a shop, the parcel sent back, subtitles, the Arabic version of the shelf.`,
        `**What is taken ready-made.** Shop pages, video streaming, image compression, shipment tracking.`,
        `**The first version.** A short and accurate shelf, an order, its tracking, a return. For video: your own content, a course or a collection you own.`,
        `**When not to build it.** You have no products, no content and no agreement to show any. Software will not create them.`,
      ], after: [
        `To place your idea, see [online shops](${L.vente}) and, if several sellers share the shelf, [creating an online platform](${L.plateforme}).`,
      ] },
      { heading: 'What must change in Algeria, brick by brick', body: [
        `A model copied as it stands carries invisible habits: everyone pays by card, a street and a number are enough, the network is always there. **Tick what is true where you are:** the first version is woven differently, and several bricks can wait.`,
      ], visual: 'metier', after: [
        `**Cash in hand.** The courier or the driver becomes a till. At any moment you must know what they carry, and close every evening with two signatures.`,
        `**The address.** A pin placed on the map, a landmark in one sentence, a number that can be called, and the pin remembered for next time.`,
        `**The network.** A request sent without network must wait, leave on its own, and leave once only. The person must see which one is waiting.`,
        `**Languages.** Arabic and French in both reading directions, and the voice note for those who do not like to write. Darija is tested aloud, with real people.`,
        `**The phone and the call.** On the driver’s side, the device is often old. On the customer’s side, people call and write on WhatsApp. Put that exchange inside the order and it will leave a trace.`,
      ] },
      { heading: 'Two sides to bring in, and why a single district', body: [
        `Without drivers, no customers. Without customers, no drivers. The temptation is to open wide in order to look like something. Yet what the customer buys is closeness. **Move the slider: the same sixty drivers, more and more spread out.**`,
      ], visual: 'quartiers', after: [
        `**The lesson of the drawing.** Beyond a certain number of districts, the same team serves fewer people. The numbers are invented, the effect is not: you can measure it where you are with a notebook.`,
      ], ordered: [
        `**Fill the working side first.** Drivers, sellers, salons: go and see them, one by one, in an area you can cross on foot.`,
        `**Give them a reason on their own.** A useful calendar, a clear cash book, a clean catalogue: something that serves before the first customer.`,
        `**Open at fixed hours.** Two evenings a week served well are better than an empty week.`,
        `**Say where you are not.** “Coming to your district” and a waiting list disappoint less than a map with no car.`,
        `**Set the gate to the second district.** For instance: nineteen requests served out of twenty, three weeks in a row. Constructed example, to replace with your own.`,
      ] },
      { heading: '“Like Glovo” rewritten on one page', body: [
        `**Constructed example.** A founder wants to deliver for the kitchens of one district, from 6 pm to 11 pm. The starting sentence: “I want an app like Glovo”. Here is the page that replaces it. It fits on one sheet, and three providers can answer it line by line.`,
      ], preOrdered: [
        `**The promise.** “A resident of the district orders a hot dish and knows at every moment whose hands it is in.”`,
        `**The two sides.** Twelve kitchens that said yes, fifteen known couriers, the residents of six streets.`,
        `**The brick that decides.** The shared status: received, accepted, ready, left, handed over, with the time.`,
        `**Area and hours.** An outline drawn by hand, two time slots, a rule for when it rains.`,
        `**Money.** Cash handed to the courier, one cash book per courier, closing in the evening, every gap explained.`,
        `**The address.** A pin, a landmark, a call; the pin is kept.`,
        `**When it breaks.** Kitchen closed, courier broken down, customer away: who decides, on which screen, with which message.`,
        `**Ready-made.** The map, sign-in by phone, sending alerts, smaller photos.`,
        `**Later.** Online payment, reviews, loyalty, second district, advertising.`,
        `**The measure.** Orders handed over out of orders placed, and the time between “ready” and “handed over”.`,
      ], after: [
        `**What the page changes.** The provider who had counted only the customer’s screen sees the cash book. The one who had counted online payment sees that it waits. All three finally talk about the same product. The full template is in [the specification and the three quotes](${L.cahier}).`,
      ] },
      { heading: 'Trying the model with no app at all', body: [
        `A two-sided model can be tried with a phone, a WhatsApp conversation and a spreadsheet. Three weeks are often enough to learn what months of development will not tell you (constructed duration, to adapt).`,
      ], preOrdered: [
        `**One number, fixed hours, one district.** Written on a poster and in a message.`,
        `**One person who dispatches.** They receive, choose, call back. They are your future algorithm: note how they decide.`,
        `**A spreadsheet with eight columns.** Time of the request, place, who accepted, after how long, time finished, amount received, problem, came back or not.`,
        `**The refusals, above all.** Each “no” carries a reason: too far, too late, could not be found, no change. These are your bricks.`,
        `**A review every evening.** The three sentences heard, the cash counted, the rule that changes tomorrow.`,
        `**A decision written before starting.** What will make you continue, what will make you change district, what will make you stop.`,
      ], after: [
        `**The expected result** is one page of rules and a deciding brick, proved by hand. To choose the idea itself, see [sixteen problems to solve](${L.idee}). For a step between the spreadsheet and the code, see [what holds in no code](${L.nocode}).`,
      ] },
      { heading: 'The “clone script”: what it gives, what it leaves out', body: [
        `There are packages of code that imitate a well-known model, for almost every family. Here is what to look at, naming nobody.`,
      ], list: [
        `**What it gives.** Screens right away, a vocabulary, a demonstration to show a partner, sometimes a base to study.`,
        `**Ownership.** What does the licence say? Can you modify it, resell it, hand the code to another team?`,
        `**Updates.** Who follows new versions of Android and iOS, and for how long?`,
        `**Security.** The same code is in many hands. Who fixes a flaw, and how do you hear about it?`,
        `**The store.** An app almost identical to another runs into the rules against copies, detailed below.`,
        `**Your city.** Cash, landmarks, network cuts, Arabic: these are often the missing parts, and they are yours.`,
      ], after: [
        `**The right use:** let it prepare your questions, then decide with someone who has read the code. The question that settles it: “is the deciding brick inside, and can it be changed?”`,
      ] },
      { heading: 'In which order to build: seven releases', body: [
        `Each release keeps a promise that fits in one sentence. If you cannot write the sentence, the release is too big.`,
      ], preOrdered: [
        `**By hand.** The number, the dispatcher, the spreadsheet. Promise: “someone answers you”.`,
        `**The base and the deciding brick.** Accounts, request, status, back office, one district. Promise: “it works here, at these hours”.`,
        `**Cash and address.** What the first days revealed. Promise: “the money adds up every evening”.`,
        `**Comfort for whoever works.** Fewer gestures, bigger buttons, network cut, battery. Promise: “the driver prefers the app to the phone”.`,
        `**The second district.** The same rule, copied, with the same measures. Promise: “it works there too”.`,
        `**Online payment, reviews, loyalty.** Once there is something to pay, rate and come back for.`,
        `**Opening up.** Another city, partners, a connection with their software.`,
      ], after: [
        `**App or website?** The working side often needs an app. The customer side can start with a page. For the technical choice, see [Flutter or React Native](${L.cadre}), and for going live, [publishing an app](${L.publier}).`,
      ] },
      { heading: 'What the stores ask of an app “like X”', body: [
        `Four official pages, read on 3 December 2026. The page on the day you submit is the one that counts.`,
      ], list: [
        `**Your own ideas.** Apple’s guideline 4.1 asks you to [come up with your own ideas](${X.apple}), without copying the app of the moment or settling for small changes to someone else’s.`,
        `**Name and icon.** Its point 4.1(c) rules out [another developer’s icon, brand or product name](${X.apple}) in your icon or name without their approval.`,
        `**No implied link.** Google Play does not accept [misleading people by posing as someone else or as another app](${X.gimp}): icon, title, description and in-app elements must not suggest a relationship.`,
        `**Users publish, on Apple’s side.** Guideline 1.2 asks for [a filter, a way to report with a timely answer, blocking of abusive people and published contact information](${X.apple}).`,
        `**Users publish, on Google’s side.** [Terms accepted before publishing, objectionable content defined and prohibited, moderation](${X.gugc}), with an in-app way to report and block content and people.`,
        `**Accounts can be deleted.** If the app lets people create an account, Apple asks that it [offer account deletion inside the app](${X.apple}).`,
        `**Location in the background.** Google Play accepts it only if it brings [a significant benefit to users and is relevant to the core functionality](${X.gloc}). A ride app will explain it easily, a shop far less so.`,
      ], after: [
        `**What must not be copied:** the name, the logo, the icons, the texts. To know where inspiration stops, ask a lawyer. The gain is real: a name of your own can be defended, remembered, and said in Arabic as well as in French.`,
      ] },
      { heading: 'Twelve questions to ask before signing', body: [
        `Ask them in order, in one hour. “We do not know yet” is an acceptable answer. No answer is not.`,
      ], preOrdered: [
        `Which brick, in your view, decides in our model?`,
        `How many apps and screens are you counting, and for which people?`,
        `What happens when nobody accepts the request?`,
        `And when two people accept in the same second?`,
        `How is a courier’s cash book closed in the evening, with a gap?`,
        `How is a customer with no street number found?`,
        `What does the user see when the network drops in the middle of an action?`,
        `Which bricks do you take ready-made, and in whose name are the accounts?`,
        `What can our team correct from the back office, without calling you?`,
        `Who handles a report, and how quickly?`,
        `What do you advise us not to build?`,
        `What do we receive in order to carry on without you: code, keys, access, guide?`,
      ], after: [
        `The eleventh says the most. A team that has already built this kind of service removes lines before adding any.`,
      ] },
      { heading: 'Eight signs of a weak quote for an app “like X”', body: [
        `None of them condemns a team. Each calls for one more question.`,
      ], list: [
        `The name of the model comes back on every page, your city never does.`,
        `Only one type of user appears.`,
        `The back office fits in one word.`,
        `Online payment is detailed, cash is forgotten.`,
        `“Smart algorithm” stands in for the matching rule.`,
        `Every module arrives at the same time, with no first release.`,
        `Moderation is absent although people publish.`,
        `The code, the store accounts and the keys have no named owner.`,
      ], after: [
        `If you tick three, send the rewritten “like X” page and ask for a second quote. It is often the starting sentence that had produced the first.`,
      ] },
      { heading: 'The best companies to develop an app in Algeria', body: [
        `**This page ranks nobody, and there is no official ranking.** To build your list, start from [the sourced selection of app development companies](${L.top}) and [the list of Algerian apps](${L.apps}): install, try, find out who built them. Good teams show six signs.`,
      ], list: [
        `**They rephrase “like X”** into a promise and a brick, from the first conversation.`,
        `**They ask for the district** before talking about screens.`,
        `**They draw the working side** before the customer side.`,
        `**They talk about cash** without being asked.`,
        `**They offer to build less** at the start.`,
        `**They write down who owns** the code, the accounts and the data.`,
      ], after: [
        `**Symloop builds these apps, both sides and all the way to the control room.** A software company in Algiers and Sétif, it develops [iOS and Android apps](${L.mobile}), web platforms, SaaS, AI systems and [custom software](${L.surmesure}). When a model calls for querying documents or assisting a dispatcher, it can deploy private AI on your own servers or in Europe. More than 100 projects delivered, a written scope before starting, a demo every two weeks, code and accounts in your name, rated 5.0 on Clutch. Bring your “like X”: [we translate it together](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you create an app like Uber?', a: `Write the promise, the two sides and the area first. The deciding brick is matching: who receives the request, in which order, and what happens with no answer. Build it with the cash book, the status and the back office, take the map and the call ready-made, and open a single district.` },
        { q: 'How do you create an app like Yango in Algeria?', a: `The method is that of any ride service: drivers who said yes, one district, hours, a fare on show, cash and one cash book per driver. Try it for three weeks with a phone and a spreadsheet (constructed duration), then develop. Choose a name, an icon and texts of your own.` },
        { q: 'Can you create an app like WhatsApp?', a: `Technically yes, but messaging for the general public is seldom the right project: an empty messaging service helps nobody. Private messaging inside a business app, attached to an order, a file or a building site, often meets a real need.` },
        { q: 'Is creating an app like TikTok, Discord or Facebook realistic?', a: `For the general public, seldom. For an audience you already have, students, a brand’s customers or members of a network, a closed feed is realistic. Moderation, reporting and blocking then belong in the first version.` },
        { q: 'How do you create a site like Leboncoin, or an app like Vinted or Netflix?', a: `For listings, the deciding brick is moderation: one category, one city, listings that are read and that expire. For a shop or a video service, it is the catalogue: a short and accurate shelf that you own or have agreed. The rest is added afterwards.` },
        { q: 'Should you start with an app or a website?', a: `The working side, driver or courier, often needs an app. The customer can start with a page and a number. Before both, a few weeks by hand tell you which brick to build first.` },
        { q: 'Is a clone script enough to launch an app like Uber Eats?', a: `It gives screens and a vocabulary. Check the licence, updates, security, how similar it is in the light of the store rules, and local conditions: cash, landmarks, network, Arabic. The question that settles it: is the deciding brick inside, and can it be changed?` },
        { q: 'Can you use a name or icon close to a well-known app?', a: `Apple’s guidelines, read on 3 December 2026, rule out another developer’s icon, brand or product name without approval, and Google Play does not accept anything that implies a relationship. Take a name of your own, and ask a lawyer about the rest.` },
        { q: 'Which company should you choose in Algeria to build an app like Uber?', a: `There is no official ranking. Choose the one that translates “like X” into bricks, asks for the district and offers to build less at the start. Symloop, in Algiers and Sétif, has delivered more than 100 projects, writes the scope before starting and leaves the code and accounts in the client’s name.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'The sentence was too short.' },
      { after: 9, text: 'What the customer buys is closeness.' },
    ],
    cta: { eyebrow: 'Your “like X”, in twelve bricks', title: 'Tell us the model, and the district', body: 'An app you like, a city, and what you already have: that is enough to start talking, even to conclude that a number and a spreadsheet will do this month. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: '/blog/application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes/', kind: 'Transport', name: 'Carpooling app: the way home comes first' },
      { href: L.mobile, kind: 'Services', name: 'iOS and Android apps' },
      { href: L.uber, kind: 'Model', name: 'Equivalent of Uber or BlaBlaCar' },
      { href: L.eats, kind: 'Model', name: 'Equivalent of Uber Eats' },
      { href: L.vinted, kind: 'Model', name: 'Equivalent of Leboncoin or Vinted' },
      { href: L.plateforme, kind: 'Guide', name: 'Create an online platform' },
      { href: '/blog/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement/', kind: 'Guide', name: 'Create a social network app: community, feed, moderation, launch' },
      { href: L.cahier, kind: 'Document', name: 'Specification and three quotes' },
      { href: L.top, kind: 'List', name: 'App development companies' },
      { href: L.contact, kind: 'Contact', name: 'Translate your “like X”' },
    ] },
  },
  ar: {
    kind: `تطبيق «مثل كذا» · اثنتا عشرة لبنة · الجزائر · ${I(2027)}`, title: 'إنشاء تطبيق مثل أوبر أو يانغو أو فينتد أو واتساب في الجزائر (2027): اللبنات التي تُبنى',
    dek: 'إنشاء تطبيق مثل أوبر هو بناء عدة منتجات في وقت واحد. إليك كيف تترجم «مثل كذا» إلى اثنتي عشرة لبنة، وتجد اللبنة الحاسمة في مدينتك، وتختار ما يُبنى وما يُؤخذ جاهزاً وما ينتظر، ثم تقارن ثلاثة عروض.',
    publishedAt: 'ديسمبر 2026', readTime: 'قراءة 17 دقيقة', author: 'Symloop', about: ['إنشاء تطبيق مثل أوبر', 'عمل تطبيق مثل أوبر', 'إنشاء تطبيق مثل طلبات', 'إنشاء تطبيق مثل واتساب', 'إنشاء موقع مثل حراج', 'الجزائر 2027'],
    intro: [
      `**إنشاء تطبيق مثل أوبر هو بناء عدة منتجات في وقت واحد:** شاشة الزبون، وشاشة السائق، وغرفة المتابعة، والقاعدة التي تجمع بينهما، والصندوق، والتنبيهات، وشخص يجيب حين تسوء الأمور. ولهذا قد لا يجمع شيء بين ثلاثة عروض لـ«التطبيق نفسه».`,
      `سواء كان نموذجك يانغو أو فينتد أو ${I('Doctolib')} أو واتساب، فالطريقة واحدة: تترجم «مثل كذا» إلى لبنات، وتجد **اللبنة الوحيدة التي تجعل النموذج يعمل في مدينتك**، فتبنيها أولاً، وتأخذ الباقي جاهزاً، وتترك الزائد ينتظر. أرقام هذه الصفحة أمثلة افتراضية. والأسماء المذكورة ملك لأصحابها، ولا علاقة لـ${I('Symloop')} بهم.`,
    ],
    sections: [
      { heading: '«مثل أوبر»: جملة واحدة وثلاثة عروض لا يجمعها شيء', body: [
        `أرسلت الجملة نفسها إلى ثلاث شركات. حسبت الأولى شاشة الزبون. وأضافت الثانية شاشة السائق. ورأت الثالثة غرفة المتابعة والصندوق والدعم. الثلاث صادقات: **الجملة هي التي كانت قصيرة.** التطبيق الذي نتخذه نموذجاً واجهة محل، وخلفها تعمل سبع مهن.`,
      ], list: [
        `**تطبيق الزبون.** الجزء الذي يتصوره الجميع، وكثيراً ما يكون الأصغر.`,
        `**تطبيق الطرف المقابل.** سائق أو عامل توصيل أو بائع أو طبيب: شخص يعمل، مستعجل، واقف أحياناً، وعليه أن يقتصد في البطارية.`,
        `**غرفة المتابعة،** أي لوحة الإدارة: ترى ما يجري، وتصحح طلباً، وتوقف حساباً، وترضي زبوناً.`,
        `**الإسناد.** القاعدة التي تقرر من يتلقى ماذا، وما يحدث حين لا يجيب أحد.`,
        `**الصندوق.** من قبض المال، ومن يدين لمن، وكيف يُغلق اليوم.`,
        `**التنبيهات.** الرسالة الصحيحة للشخص الصحيح في الوقت الصحيح، ولو كان التطبيق مغلقاً.`,
        `**القواعد والدعم.** تأخر أو إلغاء أو خلاف أو حساب مشبوه: جواب مكتوب وشخص يطبقه.`,
      ], after: [
        `**ما تفعله اليوم.** خذ عروضك وضع علامة على هذه الأسطر السبعة في كل عرض. الأسطر الغائبة تفسر الفارق أحسن من أي تفاوض. ثم أرسل القائمة نفسها إلى الثلاثة واطلب جواباً عن كل سطر.`,
      ] },
      { heading: 'اثنتا عشرة لبنة وسبعة نماذج وإبرة واحدة', body: [
        `يمكن قراءة معظم التطبيقات المعروفة باثنتي عشرة لبنة: الحسابات، والفهرس، والبحث والموجز، والمواعيد، والخريطة والموقع، والإسناد، والرسائل، والدفع والصندوق، والحالات والتنبيهات، والصور والفيديو، والإشراف، ولوحة الإدارة. لكل لبنة جواب واحد: تحسم، أو نبنيها، أو نأخذها جاهزة، أو نؤجلها، أو نستغني عنها. **اختر نموذجاً فتدور الإبرة.**`,
      ], visual: 'rosace', after: [
        `**ما تُظهره الزخرفة.** سبعة نماذج وسبع إبر مختلفة. فكلمة «تطبيق» ليست قالباً: من ينسخ زخرفة النقل لتطبيق مراسلة يحتفظ بثلاث قطع بلا فائدة، الخريطة والإسناد والصندوق، ويفوّت القطعة المهمة.`,
        `**«جاهزة» لا تعني بلا عمل.** يبقى حساب يُفتح باسم مؤسستك، وشروط تُقرأ، وعطل يُحتاط له، وبديل يُعرف.`,
        `**يجب أن تصح اللبنة الحاسمة من اليوم الأول،** ولو على نطاق صغير. قد تكون الأخرى متواضعة. أما هذه فلا: إن كانت خاطئة فلن تنفع الإحدى عشرة الباقية أحداً.`,
      ] },
      { heading: 'إنشاء تطبيق مثل أوبر أو يانغو أو إن درايف: سيارة قريبة بسرعة', body: [
        `يطلب الزبون رحلة، ويقبل سائق، ونتابع الوصول، وندفع. الفكرة في سطر. أما الإسناد فلا.`,
      ], list: [
        `**ما يجعله يعمل: الإسناد.** عرض الطلب على السائقين المناسبين، بالترتيب المناسب، مع مهلة، ثم إعادة المحاولة دون أن يشعر الزبون.`,
        `**ما لا يراه أحد.** سائق يقبل ثم يتصل ليطلب الإلغاء، وقبولان في الثانية نفسها، وهاتف ينطفئ أثناء الرحلة، وزبون لا يُعثر عليه عند ملتقى شارعين.`,
        `**ما يُؤخذ جاهزاً.** خلفية الخريطة، والدخول برقم الهاتف، والاتصال والرسالة بين الشخصين.`,
        `**النسخة الأولى.** حي واحد أو خط منتظم، وسعر يظهر قبل القبول، ودفع نقدي، وموزّع بشري يستطيع الإسناد بيده.`,
        `**متى لا تبنيه.** ليس عندك بعد عشرة سائقين قالوا نعم، أو تريد فتح كل مكان في الشهر الأول. في الحالتين ليس التطبيق هو الناقص بعد.`,
      ], after: [
        `لهذا النموذج وحده انظر [ما يعادل أوبر أو ${I('BlaBlaCar')}](${L.uber}). ولمعرفة الموجود ابدأ من [القائمة الموثقة لتطبيقات الطاكسي والنقل](${L.taxi}).`,
      ] },
      { heading: 'إنشاء تطبيق مثل طلبات أو أوبر إيتس أو غلوفو: حالة واحدة لثلاثة أشخاص', body: [
        `الرحلة تجمع شخصين على اتفاق. والتوصيل يجمع ثلاثة: من يحضّر، ومن يحمل، ومن ينتظر. لا يرى بعضهم بعضاً، وكل واحد يظن أن التأخر من غيره.`,
      ], list: [
        `**ما يجعله يعمل: الحالة المشتركة.** وصل الطلب، قُبل، جاهز، انطلق، سُلّم. خمس كلمات بجانب كل منها ساعة، وهي نفسها للثلاثة.`,
        `**ما لا يراه أحد.** طبق نفد وما زال معروضاً، وعامل توصيل جاء مبكراً، وطلب سُلّم في طابق خاطئ، وساعة الذروة حين يصل كل شيء معاً.`,
        `**ما يُؤخذ جاهزاً.** الخريطة، وإرسال التنبيهات، وضغط الصور، والاتصال بين عامل التوصيل والزبون.`,
        `**النسخة الأولى.** مطابخ أو محلات قليلة متقاربة، ولوح تحضير على المنضدة، وعمال توصيل تعرفهم، ونقد، وصندوق لكل عامل.`,
        `**متى لا تبنيه.** محل واحد يوصل لزبائنه لا يحتاج إلى سوق إلكترونية: يكفيه فهرس وطلب وجولة.`,
      ], after: [
        `الصفحة المخصصة هي [ما يعادل أوبر إيتس](${L.eats})، وقائمة الخدمات في [تطبيقات التوصيل](${L.livr}). وللعنوان اقرأ [التوصيل دون عنوان](${L.adresse}) قبل رسم أي شاشة.`,
      ] },
      { heading: 'إنشاء موقع مثل حراج أو فينتد أو Leboncoin: إعلانات صادقة وجديدة', body: [
        `نشر إعلان سهل البرمجة. أما إبقاء ألف إعلان صادقاً، بلا تكرار، وبلا غرض بيع من قبل، وبلا بائع مزيف، فهو المنتج الحقيقي.`,
      ], list: [
        `**ما يجعله يعمل: الإشراف.** القراءة قبل النشر، وسحب ما انتهى، والرد على البلاغ. هو الذي يعيد المشتري.`,
        `**ما لا يراه أحد.** صورة مأخوذة من مكان آخر، وغرض واحد منشور بأربعة أسماء، وبائع يُخرج المحادثة من أول رسالة، وصنف صار مخزن أشياء.`,
        `**ما يُؤخذ جاهزاً.** تصغير الصور، وإرسال الرسائل، والبحث الأساسي، والدخول بالهاتف.`,
        `**النسخة الأولى.** صنف واحد، ومدينة واحدة، وإعلانات تنتهي مدتها، وقارئ بشري، وتسليم باليد.`,
        `**متى لا تبنيه.** تريد «كل شيء في كل مكان». الصنف الذي تعرفه من الداخل حظه أكبر: قطع غيار، أو عتاد ورشات، أو فساتين أعراس.`,
      ], after: [
        `النموذج الذي يشبه فينتد يضيف الدفع والإرسال بين غرباء: تلك مرحلة ثانية قائمة بذاتها. والتفصيل في [ما يعادل ${I('Leboncoin')} أو فينتد](${L.vinted}).`,
      ] },
      { heading: 'مثل Doctolib أو Planity أو Airbnb: رزنامة لا تكذب أبداً', body: [
        `يبدو الحجز بسيطاً: رزنامة وزر. يعمل النموذج يوم تصير رزنامة التطبيق هي الرزنامة الوحيدة للمكان، وينهار عند أول موعد مزدوج.`,
      ], list: [
        `**ما يجعله يعمل: المواعيد.** المكان يُحجز مرة واحدة، سواء جاء من التطبيق أو الهاتف أو المكتب.`,
        `**ما لا يراه أحد.** دفتر ورقي يستمر بجانبه، ومدد تختلف حسب الخدمة، وغياب المختص، وزبون لا يأتي.`,
        `**ما يُؤخذ جاهزاً.** رسالة التذكير، والخريطة، والإضافة إلى رزنامة الهاتف، والصور.`,
        `**النسخة الأولى.** مهنة واحدة، وأماكن قليلة، وشاشة مكتب أسرع من الدفتر، وتأكيد وتذكير. والعربون يأتي بعدها.`,
        `**متى لا تبنيه.** يرفض المكتب ترك دفتره. ابدأ بخدمته دون فتح الحجز للجمهور.`,
      ], after: [
        `ثلاث صفحات تذهب أبعد: [ما يعادل ${I('Doctolib')}](${L.docto})، و[ما يعادل ${I('Planity')}](${L.planity})، و[ما يعادل ${I('Airbnb')}](${L.airbnb}). وللخدمات الموجودة انظر [مواقع الحجز](${L.resa}).`,
      ] },
      { heading: 'إنشاء تطبيق مثل واتساب أو تيك توك أو ديسكورد أو فيسبوك: نادراً ما يكون المشروع الصحيح، وكثيراً ما يكون لبنة جيدة', body: [
        `**لنتكلم بصراحة.** إعادة بناء واتساب أو تيك توك للجمهور العام نادراً ما تكون المشروع الصحيح: للناس أقاربهم أو فيديوهاتهم في مكان آخر، وتطبيق مراسلة فارغ لا ينفع أحداً. أما المراسلة الخاصة أو موجز الفيديو **داخل تطبيق مهني** فكثيراً ما يكون لهما معنى.`,
      ], list: [
        `**المراسلة، ما يجعلها تعمل: الرسائل.** أُرسلت ووصلت وقُرئت، بالترتيب، مرة واحدة، ولو بعد انقطاع الشبكة.`,
        `**موجز الفيديو، ما يجعله يعمل: الموجز.** ما تراه عند الفتح ثم بعده مباشرة. وبلا قاعدة واضحة هو كومة فيديوهات.`,
        `**ما لا يراه أحد.** هاتف تغيّر، ومجموعة غادر مسيّرها، وبلاغات المساء، وثقل الفيديو على شبكة ضعيفة.`,
        `**ما يُؤخذ جاهزاً.** محرك محادثة موجود، وخدمة تحويل الفيديو، وإرسال التنبيهات.`,
        `**نسخ معقولة.** محادثة مرتبطة بطلب أو ملف مريض أو ورشة. وقناة خاصة لمدرسة. وموجز عروض لعلامة عندها جمهورها.`,
        `**متى لا تبنيه.** جملتك هي «سيترك الناس تطبيق مراسلتهم ويأتون إلينا». ابحث أولاً عن المحادثة التي لا مكان لها بعد.`,
      ], after: [
        `متى نشر مستعملوك نصاً أو صورة أو فيديو، دخل الإشراف في النسخة الأولى: المتاجر تطلبه كما سنرى أدناه.`,
      ] },
      { heading: 'إنشاء موقع مثل أمازون أو تطبيق مثل نتفليكس: فهرس صحيح دائماً', body: [
        `المتجر وخدمة الفيديو أقرب مما يُظن: رف كبير، وبحث، ووعد. ويصدق الوعد إذا صدق الرف.`,
      ], list: [
        `**ما يجعله يعمل: الفهرس.** السلعة المعروضة موجودة بالسعر المعروض. والفيديو المعروض يشتغل، وعندك موافقة على عرضه.`,
        `**ما لا يراه أحد.** بطاقات تُكتب واحدة واحدة، ومخزون مشترك مع محل، وطرد مُعاد، وترجمة مكتوبة، ونسخة عربية من الرف.`,
        `**ما يُؤخذ جاهزاً.** صفحات المتجر، وبث الفيديو، وضغط الصور، وتتبع الإرسال.`,
        `**النسخة الأولى.** رف قصير ودقيق، وطلب، وتتبع، وإرجاع. وفي الفيديو: محتواك أنت، تكوين أو رصيد تملكه.`,
        `**متى لا تبنيه.** ليس عندك منتجات ولا محتوى ولا موافقة على عرضها. والبرنامج لن يخلقها.`,
      ], after: [
        `لتحديد موقع فكرتك انظر [مواقع البيع عبر الإنترنت](${L.vente})، وإذا تقاسم عدة بائعين الرف فانظر [إنشاء منصة على الإنترنت](${L.plateforme}).`,
      ] },
      { heading: 'ما يجب أن يتغير في الجزائر، لبنةً لبنة', body: [
        `النموذج المنسوخ كما هو يحمل عادات خفية: الجميع يدفع بالبطاقة، والشارع والرقم يكفيان، والشبكة موجودة دائماً. **حدد ما هو صحيح عندك:** تُنسج النسخة الأولى بشكل آخر، وتنتظر لبنات عدة.`,
      ], visual: 'metier', after: [
        `**النقد باليد.** يصير عامل التوصيل أو السائق صندوقاً. يجب أن تعرف في كل لحظة ما يحمله، وأن تغلق كل مساء بتوقيعين.`,
        `**العنوان.** نقطة على الخريطة، وجملة فيها مَعلَم، ورقم يمكن الاتصال به، وحفظ النقطة للمرة القادمة.`,
        `**الشبكة.** الطلب المرسل دون شبكة ينتظر، وينطلق وحده، ومرة واحدة فقط. وعلى الشخص أن يرى أيها ينتظر.`,
        `**اللغات.** العربية والفرنسية في اتجاهي القراءة، والرسالة الصوتية لمن لا يحب الكتابة. والدارجة تُجرَّب بالصوت مع أشخاص حقيقيين.`,
        `**الهاتف والاتصال.** عند السائق، الجهاز قديم في كثير من الأحيان. وعند الزبون، الناس يتصلون ويكتبون على واتساب. ضع هذا التبادل داخل الطلب فيترك أثراً.`,
      ] },
      { heading: 'طرفان تجلبهما معاً، ولماذا حي واحد', body: [
        `بلا سائقين لا زبائن. وبلا زبائن لا سائقين. والإغراء أن تفتح واسعاً لتبدو كبيراً. غير أن ما يشتريه الزبون هو القرب. **حرّك المؤشر: السائقون الستون أنفسهم يتفرقون أكثر فأكثر.**`,
      ], visual: 'quartiers', after: [
        `**درس الرسم.** بعد عدد معين من الأحياء يخدم الفريق نفسه ناساً أقل. الأرقام مخترعة، أما الظاهرة فلا: تقيسها عندك بدفتر.`,
      ], ordered: [
        `**املأ أولاً الطرف الذي يعمل.** سائقون أو بائعون أو صالونات: اذهب إليهم واحداً واحداً في نطاق تقطعه مشياً.`,
        `**أعطهم سبباً وحدهم.** رزنامة نافعة، أو صندوق واضح، أو فهرس نظيف: شيء ينفع قبل أول زبون.`,
        `**افتح في ساعات ثابتة.** أمسيتان في الأسبوع بخدمة جيدة خير من أسبوع فارغ.`,
        `**قل أين لست موجوداً.** «قريباً في حيّك» وقائمة انتظار تخيّبان أقل من خريطة بلا سيارة.`,
        `**حدد باب الحي الثاني.** مثلاً: ${I(19)} طلباً مخدوماً من ${I(20)}، ثلاثة أسابيع متتالية. مثال افتراضي تستبدله بمثالك.`,
      ] },
      { heading: '«مثل غلوفو» مكتوبة في صفحة واحدة', body: [
        `**مثال افتراضي.** مؤسس يريد التوصيل لمطابخ حي واحد من ${I('18:00')} إلى ${I('23:00')}. جملته الأولى: «أريد تطبيقاً مثل غلوفو». هذه هي الصفحة التي تحل محلها. تسعها ورقة واحدة، ويجيب عنها ثلاثة مزودين سطراً سطراً.`,
      ], preOrdered: [
        `**الوعد.** «ساكن الحي يطلب طبقاً ساخناً ويعرف في كل لحظة بيد من هو.»`,
        `**الطرفان.** ${I(12)} مطبخاً قالت نعم، و${I(15)} عامل توصيل معروفاً، وسكان ستة شوارع.`,
        `**اللبنة الحاسمة.** الحالة المشتركة: وصل، قُبل، جاهز، انطلق، سُلّم، مع الساعة.`,
        `**المنطقة والوقت.** حدود مرسومة باليد، وفترتان، وقاعدة حين ينزل المطر.`,
        `**المال.** نقد يُسلَّم لعامل التوصيل، وصندوق لكل عامل، وإغلاق في المساء، وكل فارق مشروح.`,
        `**العنوان.** نقطة، ومَعلَم، واتصال؛ والنقطة تُحفظ.`,
        `**حين يتعطل الأمر.** مطبخ مغلق، وعامل متعطل، وزبون غائب: من يقرر، وبأي شاشة، وبأي رسالة.`,
        `**جاهز.** الخريطة، والدخول بالهاتف، وإرسال التنبيهات، والصور المصغرة.`,
        `**لاحقاً.** الدفع عبر الإنترنت، والتقييمات، والوفاء، والحي الثاني، والإشهار.`,
        `**القياس.** الطلبات المسلَّمة من الطلبات المسجلة، والمدة بين «جاهز» و«سُلّم».`,
      ], after: [
        `**ما تغيّره الصفحة.** من حسب شاشة الزبون وحدها يرى الصندوق. ومن حسب الدفع عبر الإنترنت يرى أنه ينتظر. فيتكلم الثلاثة أخيراً عن المنتج نفسه. والنموذج الكامل في [دفتر الشروط والعروض الثلاثة](${L.cahier}).`,
      ] },
      { heading: 'تجربة النموذج دون أي تطبيق', body: [
        `نموذج بطرفين يُجرَّب بهاتف ومحادثة واتساب وجدول. ثلاثة أسابيع تكفي غالباً لتعلّم ما لا تقوله أشهر من التطوير (مدة افتراضية تُكيَّف).`,
      ], preOrdered: [
        `**رقم ووقت وحي واحد.** مكتوبة على ملصق وفي رسالة.`,
        `**شخص يوزّع.** يستقبل ويختار ويعاود الاتصال. هو خوارزميتك المقبلة: دوّن كيف يقرر.`,
        `**جدول من ثمانية أعمدة.** ساعة الطلب، والمكان، ومن قبل، وبعد كم، وساعة النهاية، والمبلغ المقبوض، والمشكلة، وهل عاد أم لا.`,
        `**الرفض خصوصاً.** كل «لا» تحمل سبباً: بعيد، متأخر، لم يُعثر عليه، لا فكّة. هذه لبناتك.`,
        `**مراجعة كل مساء.** ثلاث جمل سُمعت، والنقد معدوداً، والقاعدة التي تتغير غداً.`,
        `**قرار مكتوب قبل البداية.** ما يجعلك تواصل، وما يجعلك تغيّر الحي، وما يجعلك تتوقف.`,
      ], after: [
        `**النتيجة المنتظرة** صفحة قواعد ولبنة حاسمة مثبتة باليد. ولاختيار الفكرة نفسها انظر [ست عشرة مشكلة تُحل](${L.idee}). ولمرحلة بين الجدول والكود انظر [ما يصمد بدون برمجة](${L.nocode}).`,
      ] },
      { heading: '«السكريبت المستنسخ»: ما يعطيه وما يتركه', body: [
        `توجد حزم كود تقلد نموذجاً معروفاً، لكل العائلات تقريباً. هذا ما يجب النظر إليه، دون تسمية أحد.`,
      ], list: [
        `**ما يعطيه.** شاشات في الحال، ومفردات، وعرض تريه لشريك، وأحياناً قاعدة للدراسة.`,
        `**الملكية.** ماذا تقول الرخصة؟ هل لك أن تعدّل وتعيد البيع وتسلّم الكود لفريق آخر؟`,
        `**التحديثات.** من يتابع نسخ ${I('Android')} و${I('iOS')} الجديدة، وإلى متى؟`,
        `**الأمان.** الكود نفسه في أيدٍ كثيرة. من يصلح الثغرة، وكيف تعلم بها؟`,
        `**المتجر.** التطبيق شبه المطابق لغيره يصطدم بقواعد منع النسخ المفصلة أدناه.`,
        `**مدينتك.** النقد والمعالم وانقطاع الشبكة والعربية: كثيراً ما تكون هي القطع الغائبة، وهي قطعك أنت.`,
      ], after: [
        `**الاستعمال الصحيح:** أن يحضّر أسئلتك، ثم تقرر مع من قرأ الكود. والسؤال الفاصل: «هل اللبنة الحاسمة فيه، وهل يمكن تغييرها؟»`,
      ] },
      { heading: 'بأي ترتيب تبني: سبعة إصدارات', body: [
        `كل إصدار يفي بوعد في جملة. وإذا لم تستطع كتابة الجملة فالإصدار أكبر من اللازم.`,
      ], preOrdered: [
        `**باليد.** الرقم والموزّع والجدول. الوعد: «هناك من يجيبك».`,
        `**القاعدة واللبنة الحاسمة.** الحسابات والطلب والحالة ولوحة الإدارة، وحي واحد. الوعد: «يعمل هنا في هذه الساعات».`,
        `**الصندوق والعنوان.** ما كشفته الأيام الأولى. الوعد: «الحساب مضبوط كل مساء».`,
        `**راحة من يعمل.** حركات أقل، وأزرار أكبر، وشبكة مقطوعة، وبطارية. الوعد: «السائق يفضّل التطبيق على الهاتف».`,
        `**الحي الثاني.** القاعدة نفسها منقولة، بالقياسات نفسها. الوعد: «يعمل هناك أيضاً».`,
        `**الدفع عبر الإنترنت والتقييمات والوفاء.** حين يوجد ما يُدفع ويُقيَّم ويُعاد إليه.`,
        `**الانفتاح.** مدينة أخرى، وشركاء، وربط مع برامجهم.`,
      ], after: [
        `**تطبيق أم موقع؟** الطرف الذي يعمل يحتاج غالباً إلى تطبيق. وطرف الزبون يمكن أن يبدأ بصفحة. وللاختيار التقني انظر [${I('Flutter')} أم ${I('React Native')}](${L.cadre})، وللنشر [نشر تطبيق](${L.publier}).`,
      ] },
      { heading: 'ما تطلبه المتاجر من تطبيق «مثل كذا»', body: [
        `أربع صفحات رسمية قُرئت يوم ${I(3)} ديسمبر ${I(2026)}. والمرجع هو الصفحة يوم الإيداع.`,
      ], list: [
        `**أفكارك أنت.** تطلب قاعدة ${I('Apple')} رقم ${I('4.1')} أن [تأتي بأفكارك الخاصة](${X.apple})، دون نسخ التطبيق الرائج أو الاكتفاء بتعديلات صغيرة على تطبيق غيرك.`,
        `**الاسم والأيقونة.** تستبعد النقطة ${I('4.1(c)')} [أيقونة مطوّر آخر أو علامته أو اسم منتجه](${X.apple}) في أيقونتك أو اسمك دون موافقته.`,
        `**لا علاقة موهومة.** لا يقبل ${I('Google Play')} [تضليل الناس بانتحال صفة غيرك أو صفة تطبيق آخر](${X.gimp}): يجب ألا توحي الأيقونة والعنوان والوصف وعناصر التطبيق بوجود علاقة.`,
        `**المستعملون ينشرون، عند ${I('Apple')}.** تطلب القاعدة ${I('1.2')} [تصفية، ووسيلة تبليغ مع رد سريع، وحظر المسيئين، ومعلومات تواصل منشورة](${X.apple}).`,
        `**المستعملون ينشرون، عند ${I('Google')}.** [شروط تُقبل قبل النشر، ومحتوى مرفوض معرَّف وممنوع، وإشراف](${X.gugc})، مع وسيلة داخل التطبيق للتبليغ عن المحتوى والأشخاص وحظرهم.`,
        `**الحساب يُحذف.** إذا سمح التطبيق بإنشاء حساب، تطلب ${I('Apple')} أن [يتيح حذف الحساب داخل التطبيق](${X.apple}).`,
        `**الموقع في الخلفية.** لا يقبله ${I('Google Play')} إلا إذا جلب [فائدة كبيرة للمستعملين وارتبط بالوظيفة الأساسية](${X.gloc}). تطبيق الرحلات يشرح ذلك بسهولة، والمتجر أقل بكثير.`,
      ], after: [
        `**ما لا يُنسخ:** الاسم والشعار والأيقونات والنصوص. ولمعرفة أين يقف الاستلهام اسأل محامياً. والمكسب حقيقي: اسم لك تدافع عنه، ويُحفظ، ويُقال بالعربية كما بالفرنسية.`,
      ] },
      { heading: 'اثنا عشر سؤالاً قبل التوقيع', body: [
        `تُطرح بالترتيب في ساعة. جواب «لا نعرف بعد» مقبول. أما غياب الجواب فلا.`,
      ], preOrdered: [
        `ما اللبنة الحاسمة في نموذجنا حسب رأيكم؟`,
        `كم تطبيقاً وكم شاشة تحسبون، ولأي أشخاص؟`,
        `ماذا يحدث حين لا يقبل أحد الطلب؟`,
        `وحين يقبل اثنان في الثانية نفسها؟`,
        `كيف يُغلق صندوق عامل التوصيل مساءً إذا وُجد فارق؟`,
        `كيف نجد زبوناً بلا رقم شارع؟`,
        `ماذا يرى المستعمل حين تنقطع الشبكة وسط عملية؟`,
        `أي لبنات تأخذونها جاهزة، وباسم من الحسابات؟`,
        `ماذا يستطيع فريقنا تصحيحه من لوحة الإدارة دون الاتصال بكم؟`,
        `من يعالج البلاغ، وفي كم من الوقت؟`,
        `بماذا تنصحوننا ألا نبني؟`,
        `ماذا نتسلم لنواصل من دونكم: كود، ومفاتيح، وصلاحيات، ودليل؟`,
      ], after: [
        `الحادي عشر هو الأبلغ. الفريق الذي بنى مثل هذه الخدمة يحذف أسطراً قبل أن يضيف.`,
      ] },
      { heading: 'ثماني علامات لعرض ضعيف لتطبيق «مثل كذا»', body: [
        `لا علامة منها تدين فريقاً. وكل واحدة تستدعي سؤالاً إضافياً.`,
      ], list: [
        `اسم النموذج يعود في كل صفحة، ومدينتك لا تُذكر أبداً.`,
        `لا يظهر إلا نوع واحد من المستعملين.`,
        `لوحة الإدارة في كلمة واحدة.`,
        `الدفع عبر الإنترنت مفصل، والنقد منسي.`,
        `«خوارزمية ذكية» تحل محل قاعدة الإسناد.`,
        `كل الوحدات تصل في وقت واحد بلا إصدار أول.`,
        `الإشراف غائب مع أن الناس ينشرون.`,
        `الكود وحسابات المتاجر والمفاتيح بلا مالك مسمّى.`,
      ], after: [
        `إذا وجدت ثلاثاً فأرسل صفحة «مثل كذا» بعد إعادة كتابتها واطلب عرضاً ثانياً. فكثيراً ما تكون الجملة الأولى هي التي أنتجت العرض الأول.`,
      ] },
      { heading: 'أفضل شركات تطوير التطبيقات في الجزائر', body: [
        `**هذه الصفحة لا ترتب أحداً، ولا يوجد ترتيب رسمي.** لتكوين قائمتك ابدأ من [الاختيار الموثق لشركات تطوير التطبيقات](${L.top}) و[قائمة التطبيقات الجزائرية](${L.apps}): ثبّت وجرّب وابحث عمن بنى. وتُعرف الفرق الجيدة بست علامات.`,
      ], list: [
        `**تعيد صياغة «مثل كذا»** في وعد ولبنة من أول حديث.`,
        `**تسأل عن الحي** قبل الحديث عن الشاشات.`,
        `**ترسم الطرف الذي يعمل** قبل طرف الزبون.`,
        `**تتكلم عن الصندوق** دون أن يُطلب منها.`,
        `**تقترح بناء أقل** في البداية.`,
        `**تكتب لمن يعود** الكود والحسابات والبيانات.`,
      ], after: [
        `**تبني ${I('Symloop')} هذه التطبيقات من الطرفين وحتى غرفة المتابعة.** شركة برمجيات في الجزائر العاصمة وسطيف، تطوّر [تطبيقات ${I('iOS')} و${I('Android')}](${L.mobile})، ومنصات الويب، و${I('SaaS')}، وأنظمة الذكاء الاصطناعي، و[البرمجيات على المقاس](${L.surmesure}). وحين يحتاج النموذج إلى سؤال الوثائق أو مساعدة موزّع، تنشر ذكاءً اصطناعياً خاصاً على خوادمك أو في أوروبا. أكثر من ${I(100)} مشروع سُلّم، ونطاق مكتوب قبل البداية، وعرض كل أسبوعين، والكود والحسابات باسمك، و${I('5.0')} على ${I('Clutch')}. هات «مثل كذا» الخاصة بك: [نترجمها معاً](${L.contact}).`,
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'كيف يتم إنشاء تطبيق مثل أوبر؟', a: `اكتب أولاً الوعد والطرفين والمنطقة. اللبنة الحاسمة هي الإسناد: من يتلقى الطلب، وبأي ترتيب، وماذا يحدث بلا جواب. ابنها مع الصندوق والحالات ولوحة الإدارة، وخذ الخريطة والاتصال جاهزين، وافتح حياً واحداً.` },
        { q: 'كيف أعمل تطبيقاً مثل يانغو في الجزائر؟', a: `الطريقة هي طريقة أي خدمة نقل: سائقون قالوا نعم، وحي واحد، وساعات، وسعر معروض، ونقد، وصندوق لكل سائق. جرّب ثلاثة أسابيع بهاتف وجدول (مدة افتراضية) ثم طوّر. واختر اسماً وأيقونة ونصوصاً لك.` },
        { q: 'هل يمكن إنشاء تطبيق مثل واتساب؟', a: `تقنياً نعم، لكن المراسلة للجمهور العام نادراً ما تكون المشروع الصحيح: تطبيق مراسلة فارغ لا ينفع أحداً. أما المراسلة الخاصة داخل تطبيق مهني، مرتبطة بطلب أو ملف أو ورشة، فكثيراً ما تلبي حاجة حقيقية.` },
        { q: 'هل إنشاء تطبيق مثل تيك توك أو فيسبوك واقعي؟', a: `للجمهور العام نادراً. ولجمهور عندك من قبل، تلاميذ أو زبائن علامة أو أعضاء شبكة، الموجز المغلق واقعي. وعندها يدخل الإشراف والتبليغ والحظر من النسخة الأولى.` },
        { q: 'كيف يتم إنشاء موقع مثل حراج أو أمازون؟', a: `للإعلانات، اللبنة الحاسمة هي الإشراف: صنف واحد ومدينة واحدة وإعلانات تُقرأ وتنتهي مدتها. وللمتجر هي الفهرس: رف قصير ودقيق وطلب وتتبع وإرجاع. والباقي يضاف بعدها.` },
        { q: 'هل أبدأ بتطبيق أم بموقع؟', a: `الطرف الذي يعمل، سائقاً أو عامل توصيل، يحتاج غالباً إلى تطبيق. والزبون يمكن أن يبدأ بصفحة ورقم. وقبل الاثنين، بضعة أسابيع باليد تقول أي لبنة تُبنى أولاً.` },
        { q: 'هل يكفي سكريبت مستنسخ لإطلاق تطبيق مثل طلبات؟', a: `يعطي شاشات ومفردات. تحقق من الرخصة والتحديثات والأمان ومدى الشبه في ضوء قواعد المتاجر، ومن الظروف المحلية: نقد ومعالم وشبكة وعربية. والسؤال الفاصل: هل اللبنة الحاسمة فيه، وهل يمكن تغييرها؟` },
        { q: 'هل يمكن استعمال اسم أو أيقونة قريبة من تطبيق معروف؟', a: `قواعد ${I('Apple')} المقروءة يوم ${I(3)} ديسمبر ${I(2026)} تستبعد أيقونة مطوّر آخر أو علامته أو اسم منتجه دون موافقته، ولا يقبل ${I('Google Play')} ما يوحي بوجود علاقة. خذ اسماً لك، واسأل محامياً عن الباقي.` },
        { q: 'أي شركة أختار في الجزائر لإنشاء تطبيق مثل أوبر؟', a: `لا يوجد ترتيب رسمي. اختر التي تترجم «مثل كذا» إلى لبنات، وتسأل عن الحي، وتقترح بناء أقل في البداية. و${I('Symloop')}، في الجزائر العاصمة وسطيف، سلّمت أكثر من ${I(100)} مشروع، وتكتب النطاق قبل البداية، وتترك الكود والحسابات باسم الزبون.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'الجملة هي التي كانت قصيرة.' },
      { after: 9, text: 'ما يشتريه الزبون هو القرب.' },
    ],
    cta: { eyebrow: '«مثل كذا» في اثنتي عشرة لبنة', title: 'قل لنا النموذج والحي', body: `تطبيق يعجبك، ومدينة، وما عندك من قبل: هذا يكفي لبداية الحديث، ولو انتهى إلى أن رقماً وجدولاً يكفيان هذا الشهر. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/application-covoiturage-algerie-2027-creer-application-covoiturage-entreprise-entre-villes/', kind: 'النقل', name: 'تطبيق مشاركة السيارات: العودة مساءً أولاً' },
      { href: L.mobile, kind: 'خدمات', name: `تطبيقات ${I('iOS')} و${I('Android')}` },
      { href: L.uber, kind: 'نموذج', name: `ما يعادل أوبر أو ${I('BlaBlaCar')}` },
      { href: L.eats, kind: 'نموذج', name: 'ما يعادل أوبر إيتس' },
      { href: L.vinted, kind: 'نموذج', name: `ما يعادل ${I('Leboncoin')} أو فينتد` },
      { href: L.plateforme, kind: 'دليل', name: 'إنشاء منصة على الإنترنت' },
      { href: '/blog/creer-un-reseau-social-algerie-2027-application-communautaire-fil-messages-moderation-lancement/', kind: 'دليل', name: 'إنشاء تطبيق تواصل اجتماعي: المجتمع والخلاصة والإشراف والإطلاق' },
      { href: L.cahier, kind: 'وثيقة', name: 'دفتر الشروط وثلاثة عروض' },
      { href: L.top, kind: 'قائمة', name: 'شركات تطوير التطبيقات' },
      { href: L.contact, kind: 'تواصل', name: 'ترجمة «مثل كذا» معنا' },
    ] },
  },
};

const KEYWORDS = "créer une application comme uber, créer une application comme yango, comment créer une application comme yango, application comme uber, créer une application comme uber eats, créer une application comme whatsapp, créer une application comme tiktok, créer une application comme facebook, créer un site comme leboncoin, créer un site comme amazon, créer une application comme vinted, application mobile algérie, create an app like uber, build an app like uber, create an app like whatsapp, create an app like vinted, create an app like discord, create an app like netflix, app development algeria, انشاء تطبيق مثل اوبر, عمل تطبيق مثل اوبر, انشاء تطبيق مثل طلبات, انشاء تطبيق مثل واتساب, انشاء تطبيق مثل تيك توك, انشاء موقع مثل حراج, تطوير تطبيقات الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
