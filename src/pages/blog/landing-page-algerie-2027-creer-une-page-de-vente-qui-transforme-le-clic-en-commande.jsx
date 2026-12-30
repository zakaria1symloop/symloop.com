import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande.mjs';

const SLUG = 'landing-page-algerie-2027-creer-une-page-de-vente-qui-transforme-le-clic-en-commande';
const FIGURES = ['fuite', 'compte', 'phrase', 'champs', 'miroir', 'essai'];
const DATE = '2026-12-03';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  top: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  marketing: '/agences-marketing-digital-algerie/',
  colis: '/societes-livraison-colis-algerie/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  ecommerce: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  catalogue: '/blog/comment-creer-un-catalogue-en-ligne-en-algerie-2027-catalogue-pdf-jamais-a-jour-fiches-produits-prix-par-client-demande-de-devis-sans-boutique/',
  livrer: '/blog/livrer-sans-adresse-algerie-2027-point-gps-repere-zones-de-livraison-geocodage-confirmation-whatsapp-ce-qu-on-construit/',
  client: '/blog/un-seul-client-pas-trois-fichier-client-unique-application-algerie-2027-comptoir-whatsapp-boutique-telephone-comme-cle-fusion/',
  saas: '/blog/idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  annulees: '/blog/commandes-annulees-a-la-livraison-ecommerce-algerie-2026/',
  siteia: '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/',
};
// official documentation read on 3 December 2026
const X = {
  def: 'https://support.google.com/google-ads/answer/14086',
  offers: 'https://support.google.com/adspolicy/answer/6020955',
  dest: 'https://support.google.com/adspolicy/answer/6368661',
  offline: 'https://support.google.com/google-ads/answer/2998031',
  order: 'https://support.google.com/google-ads/answer/6386790',
  ga: 'https://support.google.com/analytics/answer/12313109',
  meta: 'https://developers.facebook.com/documentation/ads-commerce/conversions-api/deduplicate-pixel-and-server-events',
  vitals: 'https://web.dev/articles/vitals',
  lcp: 'https://web.dev/articles/optimize-lcp',
  form: 'https://web.dev/articles/payment-and-address-form-best-practices',
  tel: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/tel',
  mode: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode',
  dir: 'https://www.w3.org/International/questions/qa-html-dir',
  bidi: 'https://www.w3.org/International/articles/inline-bidi-markup/',
};

const CONTENT = {
  fr: {
    kind: 'Page de vente · Publicité · Algérie · 2027', title: 'Landing page en Algérie (2027) : créer une page de vente qui transforme le clic en commande',
    dek: 'Landing page en Algérie (2027) : une promesse, une action, un bon de commande court, en arabe ou en français, et un compte qui ne s’arrête qu’au colis livré ou au rendez-vous tenu. Avec une fuite à réparer, un brief rempli, un exemple de landing page et la liste du jour de lancement.',
    publishedAt: 'Décembre 2026', readTime: '18 min de lecture', author: 'Symloop', about: ['Landing page Algérie', 'Créer une landing page', 'Page de vente', 'Page de capture', 'Landing page en arabe', 'Exemple de landing page'],
    intro: [
      `**Landing page en Algérie (2027), en une phrase : c’est la seconde moitié de ce que votre annonce a commencé à dire.** L’annonce promet, la page termine. Une seule promesse, une seule action, et l’on ne compte pas ceux qui ont rempli le formulaire : on compte les colis livrés et les rendez-vous tenus.`,
      `Cette page s’adresse à l’entreprise qui paie des publicités, voit des clics arriver, reçoit peu de commandes, et ne sait pas à quel endroit les gens s’en vont. L’exemple qui revient, une marque de housses de canapé que nous appelons Maison Tissée, est **un exemple construit**, comme tous ses nombres. Les règles attribuées à Google, à Meta, à web.dev, à MDN et au W3C ont été relues le 3 décembre 2026 sur leurs pages officielles, liées à chaque fois.`,
    ],
    sections: [
      { heading: 'Vingt-deux heures, l’annonce tourne : où sont passés les clics ?', body: [
        `À vingt-deux heures, la gérante ouvre son téléphone. L’annonce marche : les clics montent. Le carnet, lui, a pris trois lignes. Elle change la photo, puis le texte, puis le public. Le lendemain, quatre lignes. Personne n’a regardé entre les deux.`,
        `Entre le clic payé et le colis livré, il y a cinq raccords. À chacun, des gens partent, et chaque raccord a sa propre panne. **Cochez ce qui est cassé chez vous : le tuyau répond.**`,
      ], visual: 'fuite', after: [
        `**Ce que le dessin change dans la conversation.** « La publicité ne marche pas » devient une question à laquelle on peut répondre : à quel raccord perdons-nous le plus ? Deux pannes sur cinq ne sont pas dans la page du tout, mais dans le rappel et dans l’adresse. Aucune photo plus belle ne les réparera.`,
        `**Le geste de ce soir, sans aucun outil.** Prenez un téléphone ordinaire, coupez le Wi-Fi, ouvrez votre propre annonce depuis l’application où elle passe, et commandez. Chronométrez l’attente, comptez les champs, notez la phrase où vous hésitez, puis attendez que quelqu’un vous rappelle. Bien des fuites se voient en dix minutes.`,
        `**Puis six nombres, une fois par semaine :** clics payés, pages ouvertes, bons commencés, bons envoyés, commandes confirmées, colis livrés et payés. Le premier vient de la régie, les trois suivants de la page, les deux derniers de votre table de commandes. Si l’un manque, la fuite est peut-être là, et vous ne la voyez pas.`,
      ] },
      { heading: 'Landing page, page de vente, page de capture : les mots, clairement', body: [
        `On mélange ces mots, et l’on commande la mauvaise chose. Voici des réponses courtes.`,
      ], list: [
        `**Landing page.** Google la définit comme [la page où l’on arrive après avoir cliqué sur une annonce](${X.def}). C’est une place dans un parcours, pas un style de dessin : n’importe quelle page peut en être une, souvent une mauvaise.`,
        `**Page de vente.** Une landing page dont l’action est d’acheter ou de commander : le prix, la livraison et le bon sont dessus.`,
        `**Page de capture.** Une landing page qui demande seulement un contact : devis, catalogue, liste d’attente. Elle promet une réponse, donc quelqu’un doit répondre.`,
        `**Site vitrine.** Il dit qui vous êtes à quelqu’un qui vous cherche. On y entre par Google, on y circule. Voir [le site vitrine qui ne ramène aucune demande](${L.vitrine}).`,
        `**Boutique en ligne.** Des dizaines de produits, un panier, des comptes, un stock. Voir [créer un site e-commerce](${L.ecommerce}).`,
        `**Fiche produit.** Elle sert à comparer dans une boutique. Elle devient une landing page correcte le jour où l’on y enlève ce qui mène ailleurs.`,
      ], after: [
        `**Quand vous n’en avez pas besoin.** Vous ne faites pas d’annonce et n’envoyez de lien à personne : une page de plus ne fera venir personne. Votre client achète après trois visites et un appel d’offres : il lui faut un site et des références. Vous vendez deux cents références au même prix moyen : c’est une boutique. Et si personne ne peut rappeler dans la journée, réglez d’abord cela.`,
      ] },
      { heading: 'Quatre sortes de landing page, quatre terminus', body: [
        `Avant d’écrire un mot, une question : **à quel moment dirons-nous que c’est gagné ?** La réponse dépend du métier, et elle décide du bouton, des champs et de ce que l’on mesure. **Choisissez le vôtre : la ligne change, le terminus aussi.**`,
      ], visual: 'compte', after: [
        `**Le produit payé à la livraison.** C’est le cas le plus trompeur : l’outil de publicité annonce une vente dès l’envoi du bon, alors que rien n’est vendu. Le terminus est « livré et payé ».`,
        `**La demande de devis.** Un portail, une cuisine, un logiciel. La page promet une réponse dans un délai ; elle perd quand le délai n’est pas tenu. Le terminus est « devis accepté ».`,
        `**Le rendez-vous ou la démonstration.** Une clinique, une école, un éditeur. Le créneau se choisit sur la page, le rappel de la veille fait partie de la page. Le terminus est la personne assise en face de vous.`,
        `**La liste d’attente d’une application ou d’un SaaS.** Elle sert à apprendre, pas à se rassurer. Le terminus est celui qui revient une deuxième fois. Pour tester l’idée elle-même, voir [quinze idées de SaaS et comment les essayer](${L.saas}).`,
      ] },
      { heading: 'L’annonce promet, le premier écran répond', body: [
        `Le visiteur arrive avec une phrase en tête, celle de l’annonce, coupée au milieu. Si le premier écran la termine, il reste. S’il commence une autre phrase, il repart, et vous avez payé pour cela. **Choisissez où mène l’annonce.**`,
      ], visual: 'phrase', after: [
        `**Ce n’est pas qu’une affaire de style.** Google écrit que l’expérience de la page dépend, entre autres, de [l’utilité et de la pertinence de ce qu’on y lit, de la facilité à s’y déplacer, du nombre de liens, et de ce que l’annonce a fait attendre](${X.def}). Ses règles interdisent aussi une annonce qui promet un produit ou une offre [indisponible, ou difficile à trouver à l’arrivée](${X.offers}), et demandent une page qui [fonctionne sur les navigateurs et les appareils courants](${X.dest}).`,
        `**Cinq choses dans le premier écran, et rien d’autre :**`,
      ], ordered: [
        `La même photo que l’annonce, du même produit, dans la même couleur.`,
        `La même phrase, presque au mot près. Le titre de la page est le texte de l’annonce, rangé.`,
        `La réponse à « combien, quand, comment je paie » : le prix, le délai, le paiement à la réception.`,
        `Un bouton qui dit l’action : « Commander la mienne », pas « En savoir plus ».`,
        `Un signe que quelqu’un existe : un nom, une ville, un numéro que l’on peut appeler.`,
      ] },
      { heading: 'La suite de la page : six questions, dans l’ordre où elles viennent', body: [
        `Sous le premier écran, la page de vente n’est pas une brochure. C’est une conversation où l’autre ne parle pas, alors on répond avant qu’il demande. Les questions viennent presque toujours dans cet ordre.`,
      ], preOrdered: [
        `**« C’est bien pour moi ? »** Les tailles, les modèles, les cas où cela ne convient pas. Dire « ne va pas sur un canapé en cuir lisse » évite un retour.`,
        `**« À quoi ça ressemble en vrai ? »** Trois photos prises chez vous, dont une avec une main ou un meuble pour l’échelle. Une courte vidéo si elle s’ouvre vite.`,
        `**« Combien, tout compris ? »** Le prix et les frais de livraison avant le bon, pas après. Le montant que le livreur demandera doit être celui que l’on a lu. Les règles de Google Ads interdisent d’ailleurs de [ne pas montrer clairement toute la dépense](${X.offers}) que l’acheteur supportera.`,
        `**« Et si ça ne va pas ? »** L’échange, en une phrase que votre équipe applique vraiment.`,
        `**« Qui êtes-vous ? »** Une adresse, une photo de l’atelier, un numéro qui répond. Trois lignes suffisent.`,
        `**« Comment je commande ? »** Le bon, au bout de la page, et un bouton qui y ramène à chaque écran.`,
      ], after: [
        `**Ce qu’on enlève :** le menu, le lien vers l’accueil, les réseaux sociaux, les autres produits. Chacun est une porte de sortie. On garde les liens que l’on doit garder : les conditions, les données personnelles, le contact.`,
        `**Une page, une offre.** Deux produits font deux pages, avec le même squelette. Cela semble plus de travail ; c’est la seule manière de savoir laquelle vend.`,
      ] },
      { heading: 'Le bon de commande : ce que l’on garde, ce que l’on retire', body: [
        `Le bon de commande est l’endroit où le visiteur travaille pour vous. Chaque champ est une question posée à quelqu’un debout dans un bus. Le conseil de web.dev est net : [ne demandez pas les données dont vous n’avez pas besoin](${X.form}). **Faites glisser : les champs rouges partent, le bouton remonte.**`,
      ], visual: 'champs', after: [
        `**Cinq champs suffisent à livrer :** nom complet, téléphone, wilaya, commune, adresse ou repère. La quantité et la couleur se choisissent au-dessus, par des boutons, pas dans une liste.`,
        `**Le nom dans une seule case.** C’est [le conseil de web.dev](${X.form}) : un seul champ, qui accepte toutes les écritures. Un contrôle qui ne tolère que les lettres latines refuse un client qui écrit son nom en arabe.`,
        `**Un libellé au-dessus de chaque case,** pas seulement un texte gris à l’intérieur, qui disparaît dès qu’on tape.`,
        `**Un bouton jamais grisé en attendant que tout soit juste.** La même page le déconseille : on tape dessus, rien ne se passe, on croit la page en panne. Laissez envoyer, puis montrez la case à corriger, avec une phrase. Le tri général des champs d’un formulaire est dans [faire un formulaire en ligne](${L.formulaire}).`,
      ] },
      { heading: 'Téléphone, wilaya, commune : les trois cases qui décident de la livraison', body: [
        `Une commande avec un mauvais numéro n’est pas une commande. Une commande avec une commune fausse est un colis qui revient. Voici comment ces trois cases se construisent.`,
      ], list: [
        `**Le téléphone.** Le bon type de champ est « tel » : il ouvre le clavier des numéros. Mais MDN rappelle que [le navigateur n’en vérifie pas le format](${X.tel}), parce que les formats varient trop, et que le clavier demandé avec inputmode [n’impose aucune règle](${X.mode}). La vérification est donc votre travail, dans la page et une deuxième fois sur le serveur.`,
        `**Ce que la vérification accepte :** les espaces, les points, le zéro de tête ou l’indicatif. Elle range le tout sous une seule forme, celle qui sert de clé au client, comme dans [un seul client, pas trois](${L.client}). Elle refuse un chiffre manquant, et le dit tout de suite, sous la case.`,
        `**La wilaya.** Une liste, avec son numéro et son nom, dans la langue de la page, et une recherche à la frappe. La liste vient de votre société de livraison, car c’est elle qui livre, et se met à jour sans toucher à la page.`,
        `**La commune.** Une deuxième liste, filtrée par la première. C’est elle qui donne le tarif, le délai et le bureau le plus proche. Jamais de texte libre ici : « Hussein Dey », « H. Dey » et « حسين داي » feraient trois communes.`,
        `**L’adresse ou le repère.** Une case libre, avec un exemple : « près de l’école, portail vert ». Pour aller plus loin, avec un point sur une carte, voir [livrer sans adresse](${L.livrer}).`,
        `**Les frais de livraison** apparaissent dès que la commune est choisie, avant le bouton.`,
      ], after: [
        `**Le double envoi.** Sur un réseau lent, on appuie deux fois. web.dev conseille de [désactiver le bouton après l’appui](${X.form}) quand on passe commande. Ce n’est pas assez : la page joint à chaque bon un numéro créé à l’ouverture, et le serveur refuse d’enregistrer deux fois le même. Même numéro de téléphone, même produit, dans les minutes qui suivent : on marque la commande « doublon possible » pour l’équipe qui confirme.`,
        `**La page de merci.** Un numéro de commande, ce qui va se passer, qui appellera et quand. C’est aussi le seul endroit où la mesure a le droit de compter une commande envoyée.`,
      ] },
      { heading: 'Formulaire, WhatsApp ou appel : lequel pour quoi ?', body: [
        `Les trois marchent. Ils ne laissent pas la même trace, et c’est cela qui compte quand on paie des clics.`,
      ], list: [
        `**Le formulaire** pour un produit simple, connu, au prix affiché. La commande arrive rangée, à toute heure, et se compte seule.`,
        `**WhatsApp** quand il faut conseiller : une taille, une photo du salon, un cas particulier. Le message prérempli porte le nom du produit et un code de l’annonce, sinon vous ne saurez jamais d’où il vient. Quelqu’un doit transformer la conversation en ligne dans la table des commandes.`,
        `**L’appel** pour ce qui est cher, urgent ou compliqué. Le numéro est cliquable, et l’on note à la fin de l’appel d’où venait la personne.`,
      ], after: [
        `**Un bouton principal, un seul.** Si le bon est l’action, WhatsApp reste une petite ligne dessous : « une question avant de commander ? ». Deux gros boutons côte à côte font hésiter.`,
        `**La confirmation reste un appel ou un message, dans l’heure quand c’est possible.** Elle vérifie trois choses : la personne a bien commandé, la commune est la bonne, quelqu’un sera là. Le détail du processus est dans [les commandes annulées à la livraison](${L.annulees}).`,
      ] },
      { heading: 'Landing page en arabe ou en français : une langue par annonce', body: [
        `Ne demandez pas « arabe ou français ? » pour l’entreprise. Demandez-le pour chaque annonce. La page parle la langue de l’annonce, parce qu’elle en est la suite. Deux langues font deux annonces, deux pages, deux comptes.`,
      ], visual: 'miroir', after: [
        `**Commencez par la langue dans laquelle vos clients vous écrivent.** Ouvrez vos cent derniers messages et comptez. C’est le seul sondage qui vous concerne.`,
        `**La direction se met dans le document, pas dans le dessin.** Le W3C demande de poser dir="rtl" [sur la balise html](${X.dir}), avec la langue, et de ne pas utiliser le CSS pour la direction. Marges et alignements s’écrivent en « début » et « fin », et la page se retourne seule.`,
        `**Les mots latins dans une phrase arabe** se dérangent facilement : une marque, une taille, un numéro de téléphone. Le W3C recommande de [les entourer d’une balise qui les isole](${X.bidi}), avec dir ou bdi. Sinon le « + » d’un numéro change de côté.`,
        `**Les chiffres.** Choisissez 0 1 2 3, ceux que vos clients tapent et que le livreur lit, et gardez les mêmes partout : prix, tailles, téléphone.`,
        `**Écrivez l’arabe, ne le traduisez pas.** Faites relire la page par quelqu’un qui vend en arabe au comptoir. Un mot juste en darija dans l’annonce peut rester un mot juste dans le titre, si le reste de la page demeure lisible par tous. Et vérifiez la police : des lettres détachées annoncent une page faite à la hâte.`,
      ] },
      { heading: 'Le poids de la page, et le navigateur caché dans l’application', body: [
        `La page la mieux écrite ne vend rien si elle s’ouvre après que le doigt est reparti. Les repères publiés sur [web.dev](${X.vitals}) sont : l’élément principal affiché en 2,5 secondes au plus (LCP), une réponse au toucher en 200 millisecondes au plus (INP), un décalage de mise en page de 0,1 au plus (CLS), pour les trois quarts des ouvertures, téléphone et ordinateur comptés à part.`,
      ], list: [
        `**La photo principale d’abord.** web.dev le dit sans détour : [ne chargez jamais en différé l’image principale](${X.lcp}). Les autres, plus bas, peuvent attendre.`,
        `**Une image à la taille de l’écran,** dans un format léger, avec ses dimensions écrites pour que le texte ne saute pas.`,
        `**Pas de carrousel, pas de vidéo qui démarre seule,** pas de fenêtre qui s’ouvre avant la première phrase.`,
        `**Peu de scripts.** Chaque outil de mesure, de discussion ou de carte de chaleur ajoute de l’attente. Deux suffisent souvent.`,
        `**Le bon fonctionne même si un script tombe.** Le formulaire envoie, avec ou sans l’outil de mesure.`,
      ], after: [
        `**Le navigateur de l’application.** Un lien d’annonce peut s’ouvrir dans le navigateur intégré de l’application, pas dans celui où vous testez. Essayez donc depuis l’annonce elle-même, sur Android et sur iPhone : le remplissage automatique, le bouton retour, le lien WhatsApp, l’appel, le clavier qui recouvre le bouton, la page de merci.`,
        `**Le jour où le réseau est mauvais,** la page doit dire « votre commande n’est pas encore partie, réessayez », et garder ce qui a été tapé.`,
      ] },
      { heading: 'Des preuves vraies, et rien d’autre', body: [
        `Le visiteur a déjà vu un compte à rebours qui recommence quand on recharge la page. Il reconnaît aussi l’avis parfait, sans faute et sans nom. Ces astuces abîment la seule chose que votre page vend avant le produit : la confiance.`,
      ], list: [
        `**Pas de faux compte à rebours.** Si l’offre finit dimanche, écrivez « jusqu’à dimanche », et dimanche elle finit.`,
        `**Pas de faux avis.** Trois vrais, avec le prénom, la ville et l’accord de la personne, valent mieux que trente. Aucun avis encore ? Écrivez que le produit est nouveau.`,
        `**Pas de faux stock.** « Plus que 3 » s’affiche si la table du stock dit trois.`,
        `**Pas de faux prix barré.** Montrez un ancien prix seulement s’il a été pratiqué.`,
      ], after: [
        `**Ce qui prouve mieux :** la photo prise dans votre atelier, la vidéo du produit essayé, la facture d’un échange accepté, votre adresse, votre numéro, le nom de la personne qui appelle pour confirmer. Et le colis qu’on peut ouvrir devant le livreur, si votre transporteur l’accepte.`,
      ] },
      { heading: 'Mesurer jusqu’au colis, pas jusqu’au clic', body: [
        `Une étiquette par annonce, un événement par étape, un numéro par commande. C’est tout, et c’est souvent ce qui manque.`,
      ], list: [
        `**L’étiquette.** Chaque annonce porte dans son lien sa régie, sa campagne et son visuel. La page les enregistre avec le bon. Sans cela, la table des commandes ne saura jamais quelle annonce a vendu.`,
        `**L’événement au bon moment.** On ne déclenche « commande envoyée » qu’après la réponse du serveur, sur la page de merci, jamais à l’appui sur le bouton. Un bon refusé n’est pas une commande.`,
        `**Un seul compte pour deux chemins.** Si le navigateur et le serveur préviennent tous deux Meta, ils doivent envoyer [le même nom d’événement et le même identifiant](${X.meta}) ; le second est écarté s’il arrive dans les 48 heures. Sans cet identifiant commun, une commande peut compter deux fois.`,
        `**Le numéro de commande partout.** Google Ads s’en sert pour [ne pas compter deux fois la même conversion](${X.order}) ; Google Analytics aussi, en précisant qu’il [doit être unique, et qu’il ne faut pas envoyer un numéro vide](${X.ga}). Votre numéro de commande convient, s’il ne contient ni nom ni téléphone.`,
        `**Ce qui se passe hors ligne.** Google Ads permet d’[importer ce qui arrive après l’annonce, au bureau ou au téléphone](${X.offline}). Une commande confirmée, un devis signé : c’est là que l’on apprend à la régie ce qu’est un vrai client.`,
      ], after: [
        `**Le tableau à regarder chaque dimanche :** une ligne par annonce, et les colonnes envoyées, confirmées, remises, livrées, refusées. La meilleure annonce par les envois est souvent une autre que la meilleure annonce par les livrées.`,
        `**Les données du client :** demandez l’accord que votre activité exige, ne mettez jamais un nom ou un numéro dans une adresse de page, et écrivez qui y a accès.`,
      ] },
      { heading: 'Que changer d’abord, et comment savoir avec peu de commandes', body: [
        `On lit partout : « testez deux versions ». Avec dix commandes par semaine, un test compare surtout deux hasards. **Faites glisser : voyez à partir de combien de clics le brouillard se lève.** Les taux sont construits, les intervalles sont calculés.`,
      ], visual: 'essai', after: [
        `**La règle honnête.** Peu de commandes : on répare ce qui est visiblement cassé, dans l’ordre du tuyau. Beaucoup de commandes : on compare. Entre les deux, on regarde des gens : asseyez trois clients devant la page et taisez-vous.`,
        `**L’ordre des réparations :** la promesse du premier écran, puis le temps d’affichage, puis les frais de livraison visibles, puis les champs, puis le délai de rappel, et seulement ensuite les couleurs.`,
        `**Une seule chose à la fois, notée dans un cahier :** la date, ce qui a changé, ce que l’on attend, ce qui s’est passé deux semaines après. La semaine d’une fête ou d’un salaire versé ne se compare pas à une semaine ordinaire.`,
        `**Et comptez au même endroit.** Une version qui envoie plus de bons et livre moins de colis a perdu.`,
      ] },
      { heading: 'Créer une landing page avec l’IA, Canva, WordPress, un builder, Shopify ou sur mesure', body: [
        `Il y a une réponse honnête pour chaque cas, et ce n’est pas toujours la nôtre. Il existe aussi des offres gratuites chez plusieurs de ces outils : lisez ce qu’elles gardent pour elles, l’adresse, la marque affichée, les formulaires, l’export.`,
      ], list: [
        `**Avec l’IA.** Très bien pour un premier jet de textes, trois titres à comparer, une maquette dans la matinée, une traduction à faire relire. Elle invente volontiers un avis, un chiffre ou une garantie : relisez chaque phrase comme si vous deviez la tenir. Voir [créer un site avec l’IA](${L.siteia}).`,
        `**Avec Canva** et les outils de mise en page. Suffisant pour une annonce d’événement ou une page de présentation. À vérifier : le bon de commande, l’arabe, la mesure, votre nom de domaine.`,
        `**Avec WordPress et un builder.** Bon choix si votre site y est déjà et que quelqu’un l’entretient. Le piège est le poids : un thème, un constructeur et vingt extensions pour une seule page. Demandez une page sans le menu du site.`,
        `**Avec un builder de landing pages.** Rapide, pratique pour essayer trois promesses en une semaine. À vérifier : les listes de communes, l’arabe de droite à gauche, la sortie des données, la langue du support.`,
        `**Avec Shopify** ou une boutique hébergée. Logique si vous y vendez déjà : le produit, le stock et les commandes y sont. La fiche devient une page de vente quand on lui retire ses portes de sortie.`,
        `**Sur mesure.** Se justifie quand la page doit parler à votre stock, à votre transporteur et à votre équipe de confirmation, quand vous en faites dix par mois avec le même squelette, ou quand la vitesse et l’arabe doivent être irréprochables. Pour une seule page et un seul produit à essayer, commencez plus simplement.`,
      ], after: [
        `**Les modèles tout prêts, en un mot.** Un template, une « page d’atterrissage prête » ou un fichier HTML donnent un squelette. Ils ne donnent ni la promesse, ni les photos, ni le bon qui connaît vos communes. C’est là que se gagnent les commandes.`,
        `**La question qui tranche :** combien de fois recopierez-vous à la main une commande de cette page vers un autre endroit ? Zéro ou dix par semaine, un outil suffit. Au-delà, c’est la recopie qui vous coûte.`,
      ] },
      { heading: 'Derrière la page : ce qui doit être branché', body: [
        `La partie que le visiteur ne voit pas décide d’une bonne part des colis livrés. Une landing page sans rien derrière est une boîte aux lettres que l’on vide quand on y pense.`,
      ], list: [
        `**La table des commandes.** Une ligne par commande, un état et un seul : reçue, à rappeler, confirmée, préparée, remise, livrée, refusée, annulée. Chaque changement porte une date et un prénom.`,
        `**L’équipe de confirmation.** Une file, la plus ancienne en haut, trois essais à des heures différentes, une raison à choisir quand c’est non.`,
        `**Le stock.** Réservé à la confirmation, sorti à la remise, remis en place au refus. Quand il n’y en a plus, la page le dit et l’annonce s’arrête.`,
        `**La société de livraison.** Le bordereau se crée depuis la commande, le suivi revient dans l’état. Pour choisir, voir [les sociétés de livraison de colis](${L.colis}).`,
        `**La fiche client.** Le même numéro de téléphone retrouve la même personne, avec ses colis pris et refusés.`,
        `**Le message.** Un accusé de réception tout de suite, un avis au départ du colis, et rien de plus sans accord.`,
      ], after: [
        `**Et une personne responsable du tuyau entier.** Celui qui achète la publicité et celui qui appelle les clients doivent voir le même tableau, sinon chacun aura raison chez lui.`,
      ] },
      { heading: 'Quand une landing page ne suffit plus', body: [
        `Cinq signes, et ce qu’ils annoncent.`,
      ], list: [
        `**Vous avez plus de dix pages** et vous copiez les mêmes corrections dans chacune : il vous faut un [catalogue](${L.catalogue}) et un squelette commun.`,
        `**Les clients demandent « vous avez autre chose ? »** C’est une [boutique](${L.ecommerce}).`,
        `**Les clients reviennent** et veulent suivre, échanger, recommander : il faut des comptes, puis peut-être une [application mobile](${L.mobile}).`,
        `**Deux pages vendent le même article** et l’une promet ce que l’autre vient de vendre : il faut un vrai stock, donc un [logiciel](${L.soft}).`,
        `**On vous cherche par votre nom** et l’on ne trouve que des pages d’annonces : il faut un site. Si vous en avez un ancien, voyez [comment le refaire sans disparaître de Google](${L.refonte}).`,
      ] },
      { heading: 'Le brief d’une landing page, rempli', body: [
        `Une page, dix lignes. Recopiez-la et changez les mots. L’entreprise est inventée.`,
      ], list: [
        `**L’annonce.** « Housse 3 places, lavable, livrée à Oran, payée à la réception. » En arabe et en français, deux annonces.`,
        `**La promesse, en une phrase.** Votre canapé redevient propre sans en acheter un autre.`,
        `**L’action.** Commander. Une question : WhatsApp, en petit.`,
        `**Le terminus.** Livré et payé. On compte aussi les refus, avec la raison.`,
        `**Les champs.** Nom complet, téléphone, wilaya, commune, adresse ou repère. Couleur et quantité par boutons.`,
        `**Ce que nous avons.** Onze photos prises dans l’atelier, une vidéo de vingt secondes, trois avis avec accord.`,
        `**Ce que nous n’écrirons pas.** Aucun compte à rebours, aucun stock inventé, aucune promesse de délai que le transporteur ne tient pas.`,
        `**Ce qui est branché.** La table des commandes, le stock, le transporteur, le tableau du dimanche.`,
        `**Qui répond.** Amina confirme de 9 h à 20 h ; Yacine le soir ; trois essais.`,
        `**Ce qui est à nous.** Le nom de domaine, la page, le code, les comptes de mesure et de publicité.`,
      ] },
      { heading: 'Exemple de landing page, écran par écran', body: [
        `**Exemple construit** : la page française de Maison Tissée, telle qu’un téléphone la montre. Le prix est laissé entre crochets, c’est le vôtre.`,
      ], preOrdered: [
        `**Écran 1.** La photo de l’annonce. « Housse 3 places, lavable, livrée à Oran. » « [prix], payée à la réception, en 3 jours. » Bouton : « Commander la mienne ».`,
        `**Écran 2.** « Va-t-elle sur le vôtre ? » Un dessin avec deux mesures, de 170 à 230 cm. « Ne convient pas au cuir lisse. »`,
        `**Écran 3.** Trois photos : posée, pliée, tirée à la main. Une phrase sous chacune.`,
        `**Écran 4.** « Ce que vous paierez » : le prix, la livraison selon la commune, le total au livreur.`,
        `**Écran 5.** « Si la taille ne va pas » : on échange une fois, vous nous appelez dans les sept jours. (délai construit)`,
        `**Écran 6.** Trois avis courts, prénom et ville, avec accord. Une photo de l’atelier, l’adresse, le numéro.`,
        `**Écran 7.** Le bon : couleur, quantité, nom, téléphone, wilaya, commune, repère. Total affiché. « Commander ».`,
        `**La page de merci.** « Commande 0418. Amina vous appelle avant 20 h pour confirmer. Si vous ne décrochez pas, elle rappelle demain à 10 h. »`,
      ], after: [
        `Sept écrans, un bouton répété, aucun menu. La page arabe a les mêmes sept écrans, écrits par quelqu’un d’autre.`,
      ] },
      { heading: 'Le jour du lancement : la liste à cocher', body: [
        `À faire la veille, à deux, avec deux téléphones.`,
      ], list: [
        `La page s’ouvre depuis l’annonce, sur Android et sur iPhone, réseau mobile, Wi-Fi coupé.`,
        `La photo, le titre, la langue et le prix sont ceux de l’annonce.`,
        `Une commande d’essai arrive dans la table, une seule fois, avec l’étiquette de l’annonce.`,
        `Un appui double n’en crée pas deux ; un numéro incomplet est refusé avec une phrase claire.`,
        `Les frais changent avec la commune ; une commune non livrée est dite avant le bouton.`,
        `L’événement part après la confirmation du serveur, et n’est compté qu’une fois.`,
        `Amina a reçu l’alerte, a appelé, a changé l’état ; le stock a bougé.`,
        `Le bordereau d’essai est sorti, puis a été annulé.`,
        `La page de merci donne un numéro et une heure de rappel.`,
        `Quelqu’un sait arrêter l’annonce quand le stock tombe à zéro.`,
      ], after: [
        `**Puis posez ces huit questions à l’agence ou au développeur.**`,
      ], ordered: [
        `À quel moment comptez-vous une commande, et où le lit-on ?`,
        `Que se passe-t-il si le client appuie deux fois, ou si le réseau tombe ?`,
        `D’où vient la liste des communes, et qui la met à jour ?`,
        `Montrez-nous une page arabe que vous avez faite, sur un téléphone.`,
        `Combien de temps met la page à s’afficher depuis l’annonce ?`,
        `Comment la commande rejoint-elle notre stock et notre transporteur ?`,
        `À quel nom sont le domaine, le code, les comptes de mesure et de publicité ?`,
        `Que ferez-vous la deuxième semaine si les bons montent et que les livrés ne suivent pas ?`,
      ] },
      { heading: 'Les meilleures agences pour créer une landing page en Algérie', body: [
        `**Cette page ne classe personne, et il n’existe pas de classement officiel.** Une landing page touche deux métiers : celui qui achète la publicité et celui qui construit la page avec ce qu’il y a derrière. Pour le premier, voyez [les agences de marketing digital en Algérie](${L.marketing}). Pour le second, [la sélection sourcée d’agences de création de site web](${L.top}) et [l’annuaire des agences web](${L.agences}). Une bonne équipe se reconnaît à ce qu’elle demande.`,
      ], list: [
        `**Elle demande à voir l’annonce** avant de parler de la page.`,
        `**Elle demande combien de colis reviennent,** pas seulement combien de clics arrivent.`,
        `**Elle ne promet pas un taux.** Elle promet un tuyau mesuré à chaque raccord.`,
        `**Elle montre une page arabe** écrite, pas traduite.`,
        `**Elle refuse le faux compte à rebours,** et propose une vraie date.`,
        `**Elle vous dit quand un simple builder suffit.**`,
      ] },
      { heading: 'Comment Symloop construit une landing page', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des plateformes web, des [logiciels sur mesure](${L.soft}), des [applications iOS et Android](${L.mobile}), des SaaS et des systèmes d’IA. Nous construisons la page et ce qui se branche derrière : le bon, la table des commandes, le stock, le transporteur, l’écran de confirmation et le tableau qui va jusqu’au colis livré. L’achat de publicité reste le métier de votre équipe ou de votre agence ; nous travaillons avec elle.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** la promesse, l’action, le terminus, les champs, les branchements.`,
        `**Une démo toutes les deux semaines,** ouverte sur votre téléphone, depuis un lien d’annonce.`,
        `**Le code et les comptes à votre nom,** y compris le domaine et la mesure.`,
        `**Une note de 5,0 sur Clutch,** et une réponse franche quand un outil tout prêt vous suffit.`,
      ], after: [
        `Envoyez une annonce et l’adresse où elle mène : [nous vous disons à quel raccord cela fuit](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’une landing page ?', a: 'C’est la page où l’on arrive après avoir cliqué sur une annonce ou un lien. Elle porte une seule promesse et une seule action : commander, demander un devis, prendre rendez-vous ou s’inscrire. Google Ads la définit ainsi dans son glossaire, relu le 3 décembre 2026.' },
        { q: 'Quelle différence entre une landing page et un site web ?', a: 'Un site présente l’entreprise et l’on y circule ; une landing page continue une annonce et ne propose qu’une action. Un site attire par Google, une landing page reçoit des visiteurs envoyés par une publicité, un message ou un QR code.' },
        { q: 'Comment créer une landing page avec l’IA ?', a: 'Donnez à l’outil l’annonce, le produit, les questions des clients et la liste des champs, puis demandez trois titres et un plan. Vérifiez chaque avis, chiffre et garantie, faites relire l’arabe, et branchez un vrai bon de commande. L’IA écrit un premier jet, elle ne sait pas ce que votre équipe peut tenir.' },
        { q: 'Peut-on créer une landing page avec WordPress ?', a: 'Oui, surtout si votre site y est déjà et que quelqu’un l’entretient. Prenez un modèle sans menu, limitez les extensions, surveillez le poids sur téléphone, et vérifiez que la commande rejoint une table suivie et pas seulement une boîte mail.' },
        { q: 'Une landing page gratuite suffit-elle pour vendre ?', a: 'Pour essayer une promesse, souvent oui. Regardez ce que l’offre gratuite conserve : l’adresse, la marque affichée, le nombre de formulaires, l’export des données. Dès que les commandes se recopient à la main ou que l’arabe s’affiche mal, il est temps de changer.' },
        { q: 'Faut-il une landing page en arabe ou en français ?', a: 'Dans la langue de l’annonce, une langue par annonce. Comptez la langue de vos cent derniers messages pour choisir par où commencer. La page arabe se met en dir="rtl" sur la balise html, garde les chiffres 0 1 2 3 et s’écrit, plutôt qu’elle ne se traduit.' },
        { q: 'Combien de champs dans un bon de commande payé à la livraison ?', a: 'Cinq suffisent en général : nom complet, téléphone, wilaya, commune, adresse ou repère, plus la quantité et la couleur par boutons. Le reste se demande au téléphone ou ne se demande pas.' },
        { q: 'Formulaire ou WhatsApp pour prendre les commandes ?', a: 'Le formulaire pour un produit simple au prix affiché, car la commande arrive rangée. WhatsApp quand il faut conseiller, avec un message prérempli qui porte le produit et le code de l’annonce. Gardez un seul bouton principal.' },
        { q: 'Comment savoir si ma landing page marche ?', a: 'Comptez à chaque étape : clics, pages ouvertes, bons commencés, bons envoyés, commandes confirmées, colis livrés et payés. Le chiffre qui décide est le dernier. Avec peu de commandes, réparez ce qui est cassé plutôt que de comparer deux versions.' },
        { q: 'Quelle agence choisir pour créer une landing page en Algérie ?', a: 'Il n’existe pas de classement officiel. Choisissez l’équipe qui demande l’annonce, les retours de colis et ce qu’il faut brancher. Symloop, à Alger et à Sétif, a livré plus de 100 projets, écrit le périmètre avant de commencer, montre une démo toutes les deux semaines et laisse le code et les comptes au nom du client.' },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'L’annonce commence la phrase. La page doit la finir.' },
      { after: 11, text: 'Une version qui envoie plus de bons et livre moins de colis a perdu.' },
    ],
    cta: { eyebrow: 'Votre annonce, votre page, votre colis', title: 'Trouvons le raccord qui fuit', body: 'Envoyez-nous une annonce, l’adresse où elle mène et ce que vous comptez aujourd’hui. C’est assez pour dire s’il faut réparer la page, le bon, le rappel ou ce qui est derrière. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: '/agences-communication-constantine-setif-annaba-tizi-ouzou/', kind: 'Liste', name: 'Agences de communication à Constantine, Sétif, Annaba, Tizi Ouzou : la liste vérifiée' },
      { href: '/agences-communication-oran/', kind: 'Liste', name: 'Agences de communication à Oran : la liste vérifiée' },
      { href: L.ecommerce, kind: 'Boutique', name: 'Créer un site e-commerce en Algérie' },
      { href: L.annulees, kind: 'Confirmation', name: 'Commandes annulées à la livraison' },
      { href: L.livrer, kind: 'Livraison', name: 'Livrer sans adresse' },
      { href: L.vitrine, kind: 'Comprendre', name: 'Un site qui ne ramène aucune demande' },
      { href: L.saas, kind: 'Lancement', name: 'Tester une idée de SaaS' },
      { href: L.marketing, kind: 'Annuaire', name: 'Agences de marketing digital en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Regarder votre page ensemble' },
    ] },
  },
  en: {
    kind: 'Sales page · Advertising · Algeria · 2027', title: 'Landing page in Algeria (2027): building a sales page that turns the click into an order',
    dek: 'Landing page in Algeria (2027): one promise, one action, a short order form, in Arabic or in French, and a count that ends only at the delivered parcel or the kept appointment. With a leak to repair, a filled-in brief, a landing page example and the launch-day list.',
    publishedAt: 'December 2026', readTime: '18 min read', author: 'Symloop', about: ['Landing page Algeria', 'Create a landing page', 'Sales page', 'Lead capture page', 'Arabic landing page', 'Landing page example'],
    intro: [
      `**Landing page in Algeria (2027), in one sentence: it is the second half of what your ad started to say.** The ad promises, the page finishes. One promise, one action, and you do not count those who filled in the form: you count parcels delivered and appointments kept.`,
      `This page is for the company that pays for ads, sees clicks arrive, receives few orders, and does not know where people leave. The example that comes back, a sofa-cover brand we call Maison Tissée, is **a constructed example**, like all its numbers. The rules attributed to Google, Meta, web.dev, MDN and the W3C were read again on 3 December 2026 on their official pages, linked each time.`,
    ],
    sections: [
      { heading: 'Ten at night, the ad is running: where did the clicks go?', body: [
        `At ten at night, the manager opens her phone. The ad works: clicks are climbing. The order book took three lines. She changes the photo, then the text, then the audience. Next day, four lines. Nobody looked in between.`,
        `Between the paid click and the delivered parcel there are five joints. At each one people leave, and each joint has its own fault. **Tick what is broken in your case: the pipe answers.**`,
      ], visual: 'fuite', after: [
        `**What the drawing changes in the conversation.** “Advertising does not work” becomes a question with an answer: at which joint do we lose the most? Two faults out of five are not in the page at all, but in the call back and in the address. No better photo will repair them.`,
        `**Tonight’s gesture, with no tool.** Take an ordinary phone, switch off the Wi-Fi, open your own ad from the app where it runs, and order. Time the wait, count the fields, note the sentence where you hesitate, then wait for someone to call you back. Many leaks show within ten minutes.`,
        `**Then six numbers, once a week:** paid clicks, pages opened, forms started, forms sent, orders confirmed, parcels delivered and paid. The first comes from the ad platform, the next three from the page, the last two from your order table. If one is missing, the leak may be there, and you cannot see it.`,
      ] },
      { heading: 'Landing page, sales page, capture page: the words, clearly', body: [
        `People mix these words up, and order the wrong thing. Here are short answers.`,
      ], list: [
        `**Landing page.** Google defines it as [the page where people end up after clicking an ad](${X.def}). It is a place in a journey, not a style of design: any page can be one, often a poor one.`,
        `**Sales page.** A landing page whose action is to buy or to order: the price, the delivery and the form are on it.`,
        `**Capture page.** A landing page that asks only for a contact: quote, catalogue, waiting list. It promises an answer, so somebody must answer.`,
        `**Showcase site.** It says who you are to somebody looking for you. People come in through Google and move around. See [the website that brings no request](${L.vitrine}).`,
        `**Online shop.** Dozens of products, a basket, accounts, stock. See [building an e-commerce site](${L.ecommerce}).`,
        `**Product sheet.** It serves to compare inside a shop. It becomes a decent landing page the day you remove what leads elsewhere.`,
      ], after: [
        `**When you do not need one.** You run no ads and send no link to anybody: one more page will bring nobody. Your customer buys after three visits and a tender: you need a site and references. You sell two hundred items of similar value: it is a shop. And if nobody can call back within the day, fix that first.`,
      ] },
      { heading: 'Four kinds of landing page, four termini', body: [
        `Before writing a word, one question: **at what moment will we say we have won?** The answer depends on the business, and it decides the button, the fields and what you measure. **Choose yours: the line changes, so does the terminus.**`,
      ], visual: 'compte', after: [
        `**The product paid on delivery.** The most misleading case: the ad tool announces a sale as soon as the form is sent, while nothing has been sold. The terminus is “delivered and paid”.`,
        `**The quote request.** A gate, a kitchen, a piece of software. The page promises an answer within a delay; it loses when the delay is not kept. The terminus is “quote accepted”.`,
        `**The appointment or demo.** A clinic, a school, a software publisher. The slot is chosen on the page, and the reminder the day before is part of the page. The terminus is the person sitting in front of you.`,
        `**The waiting list of an app or a SaaS.** It serves to learn, not to feel reassured. The terminus is the person who comes back a second time. To test the idea itself, see [fifteen SaaS ideas and how to try them](${L.saas}).`,
      ] },
      { heading: 'The ad promises, the first screen answers', body: [
        `Visitors arrive with a sentence in mind, that of the ad, cut in the middle. If the first screen finishes it, they stay. If it starts another sentence, they leave, and you have paid for that. **Choose where the ad leads.**`,
      ], visual: 'phrase', after: [
        `**It is not only a matter of style.** Google writes that the experience of the page depends, among other things, on [the usefulness and relevance of what is there, ease of navigation, the number of links, and the expectations the ad created](${X.def}). Its rules also forbid an ad promising a product or an offer that is [unavailable, or not easily found at the destination](${X.offers}), and require a page that [works on common browsers and devices](${X.dest}).`,
        `**Five things on the first screen, and nothing else:**`,
      ], ordered: [
        `The same photo as the ad, of the same product, in the same colour.`,
        `The same sentence, almost word for word. The page title is the text of the ad, tidied up.`,
        `The answer to “how much, when, how do I pay”: the price, the delay, payment on receipt.`,
        `A button that says the action: “Order mine”, not “Find out more”.`,
        `A sign that somebody exists: a name, a city, a number you can call.`,
      ] },
      { heading: 'The rest of the page: six questions, in the order they come', body: [
        `Below the first screen, a sales page is not a brochure. It is a conversation where the other person cannot speak, so you answer before they ask. The questions nearly always come in this order.`,
      ], preOrdered: [
        `**“Is it right for me?”** Sizes, models, the cases where it does not suit. Saying “not for smooth leather” avoids a return.`,
        `**“What does it really look like?”** Three photos taken at your place, one of them with a hand or a piece of furniture for scale. A short video if it opens fast.`,
        `**“How much, all included?”** The price and the delivery fee before the form, not after. The amount the courier will ask must be the one that was read. Google Ads rules also forbid [failing to show clearly the full expense](${X.offers}) the buyer will bear.`,
        `**“And if it does not fit?”** The exchange, in one sentence your team really applies.`,
        `**“Who are you?”** An address, a photo of the workshop, a number that answers. Three lines are enough.`,
        `**“How do I order?”** The form, at the end of the page, and a button leading to it on every screen.`,
      ], after: [
        `**What you remove:** the menu, the link to the home page, social networks, the other products. Each one is an exit. Keep the links you must keep: terms, personal data, contact.`,
        `**One page, one offer.** Two products make two pages, with the same skeleton. It looks like more work; it is the only way to know which one sells.`,
      ] },
      { heading: 'The order form: what to keep, what to remove', body: [
        `The order form is where the visitor works for you. Each field is a question asked of somebody standing in a bus. The advice of web.dev is plain: [do not ask for data you do not need](${X.form}). **Drag: the red fields leave, the button climbs.**`,
      ], visual: 'champs', after: [
        `**Five fields are enough to deliver:** full name, phone, wilaya, commune, address or landmark. Quantity and colour are chosen above, with buttons, not in a list.`,
        `**The name in a single box.** This is [web.dev’s advice](${X.form}): one field, accepting every script. A check that tolerates only Latin letters refuses a customer who writes their name in Arabic.`,
        `**A label above each box,** not only grey text inside it, which vanishes as soon as you type.`,
        `**Never a button greyed out until everything is right.** The same page advises against it: people tap, nothing happens, they believe the page is broken. Let them send, then show the box to correct, with a sentence. The general sorting of form fields is in [making an online form](${L.formulaire}).`,
      ] },
      { heading: 'Phone, wilaya, commune: the three boxes that decide delivery', body: [
        `An order with a wrong number is not an order. An order with a wrong commune is a parcel that comes back. Here is how these three boxes are built.`,
      ], list: [
        `**The phone.** The right field type is “tel”: it opens the number keypad. But MDN points out that [the browser does not check its format](${X.tel}), because formats vary too much, and that the keyboard asked for with inputmode [enforces no rule](${X.mode}). Checking is therefore your job, in the page and a second time on the server.`,
        `**What the check accepts:** spaces, dots, the leading zero or the country code. It stores everything in one form, the one that serves as the customer’s key, as in [one customer, not three](${L.client}). It refuses a missing digit, and says so at once, under the box.`,
        `**The wilaya.** A list, with number and name, in the language of the page, searchable as you type. The list comes from your delivery company, since it is the one that delivers, and is updated without touching the page.`,
        `**The commune.** A second list, filtered by the first. It gives the rate, the delay and the nearest office. Never free text here: “Hussein Dey”, “H. Dey” and “حسين داي” would make three communes.`,
        `**The address or landmark.** A free box, with an example: “near the school, green gate”. To go further, with a point on a map, see [delivering without an address](${L.livrer}).`,
        `**The delivery fee** appears as soon as the commune is chosen, before the button.`,
      ], after: [
        `**Double submission.** On a slow network people tap twice. web.dev advises [disabling the button after the tap](${X.form}) when placing an order. That is not enough: the page attaches to each form a number created on opening, and the server refuses to record the same one twice. Same phone, same product, within minutes: the order is marked “possible duplicate” for the team that confirms.`,
        `**The thank-you page.** An order number, what happens next, who will call and when. It is also the only place where measurement may count an order sent.`,
      ] },
      { heading: 'Form, WhatsApp or call: which one for what?', body: [
        `All three work. They do not leave the same trace, and that is what matters when you pay for clicks.`,
      ], list: [
        `**The form** for a simple, known product with its price shown. The order arrives tidy, at any hour, and counts itself.`,
        `**WhatsApp** when advice is needed: a size, a photo of the living room, a special case. The prefilled message carries the product name and a code for the ad, otherwise you will never know where it comes from. Somebody must turn the conversation into a line in the order table.`,
        `**The call** for what is high-value, urgent or complicated. The number is clickable, and at the end of the call you note where the person came from.`,
      ], after: [
        `**One main button, only one.** If the form is the action, WhatsApp stays a small line below: “a question before ordering?”. Two large buttons side by side make people hesitate.`,
        `**Confirmation remains a call or a message, within the hour when possible.** It checks three things: the person did order, the commune is right, somebody will be there. The detail of the process is in [orders cancelled at delivery](${L.annulees}).`,
      ] },
      { heading: 'Landing page in Arabic or in French: one language per ad', body: [
        `Do not ask “Arabic or French?” for the company. Ask it for each ad. The page speaks the language of the ad, because it is its continuation. Two languages make two ads, two pages, two counts.`,
      ], visual: 'miroir', after: [
        `**Start with the language your customers write to you in.** Open your last hundred messages and count. It is the only survey that concerns you.`,
        `**Direction goes in the document, not in the design.** The W3C asks for dir="rtl" [on the html tag](${X.dir}), with the language, and not to use CSS for direction. Margins and alignments are written as “start” and “end”, and the page flips by itself.`,
        `**Latin words inside an Arabic sentence** are easily disturbed: a brand, a size, a phone number. The W3C recommends [wrapping them in markup that isolates them](${X.bidi}), with dir or bdi. Otherwise the “+” of a number changes side.`,
        `**Digits.** Choose 0 1 2 3, the ones your customers type and the courier reads, and keep the same everywhere: price, sizes, phone.`,
        `**Write the Arabic, do not translate it.** Have the page read by somebody who sells in Arabic at the counter. A fitting word of darija in the ad can remain a fitting word in the title, if the rest of the page stays readable by all. And check the font: detached letters announce a page made in a hurry.`,
      ] },
      { heading: 'The weight of the page, and the browser hidden in the app', body: [
        `The best-written page sells nothing if it opens after the finger has gone. The marks published on [web.dev](${X.vitals}) are: main element shown in 2.5 seconds at most (LCP), a response to touch in 200 milliseconds at most (INP), a layout shift of 0.1 at most (CLS), for three quarters of page loads, phone and desktop counted separately.`,
      ], list: [
        `**The main photo first.** web.dev says it bluntly: [never lazy-load the main image](${X.lcp}). The others, further down, can wait.`,
        `**An image the size of the screen,** in a light format, with its dimensions written so the text does not jump.`,
        `**No carousel, no video that starts by itself,** no window opening before the first sentence.`,
        `**Few scripts.** Each measurement, chat or heat-map tool adds waiting. Two are often enough.`,
        `**The form works even if a script fails.** It sends, with or without the measurement tool.`,
      ], after: [
        `**The browser of the app.** An ad link can open in the app’s built-in browser, not in the one where you test. So try from the ad itself, on Android and on iPhone: autofill, the back button, the WhatsApp link, the call, the keyboard covering the button, the thank-you page.`,
        `**The day the network is bad,** the page must say “your order has not left yet, try again”, and keep what was typed.`,
      ] },
      { heading: 'True proof, and nothing else', body: [
        `The visitor has already seen a countdown that starts again when the page is reloaded. They also recognise the perfect review, without a mistake or a name. These tricks damage the one thing your page sells before the product: trust.`,
      ], list: [
        `**No fake countdown.** If the offer ends on Sunday, write “until Sunday”, and on Sunday it ends.`,
        `**No fake reviews.** Three real ones, with first name, city and the person’s consent, beat thirty. None yet? Write that the product is new.`,
        `**No fake stock.** “Only 3 left” is shown if the stock table says three.`,
        `**No fake struck-through price.** Show an old price only if it was really charged.`,
      ], after: [
        `**What proves better:** the photo taken in your workshop, the video of the product being tried, the note of an accepted exchange, your address, your number, the name of the person who calls to confirm. And the parcel that can be opened in front of the courier, if your carrier accepts it.`,
      ] },
      { heading: 'Measure up to the parcel, not up to the click', body: [
        `One label per ad, one event per step, one number per order. That is all, and it is often what is missing.`,
      ], list: [
        `**The label.** Each ad carries in its link its platform, its campaign and its visual. The page records them with the form. Without this, the order table will never know which ad sold.`,
        `**The event at the right moment.** You fire “order sent” only after the server’s answer, on the thank-you page, never on the tap. A refused form is not an order.`,
        `**One count for two paths.** If the browser and the server both tell Meta, they must send [the same event name and the same identifier](${X.meta}); the second is dropped if it arrives within 48 hours. Without that shared identifier, one order may count twice.`,
        `**The order number everywhere.** Google Ads uses it to [avoid counting the same conversion twice](${X.order}); so does Google Analytics, adding that it [must be unique, and that you must not send an empty number](${X.ga}). Your order number will do, if it contains neither name nor phone.`,
        `**What happens offline.** Google Ads lets you [import what happens after the ad, at the office or by phone](${X.offline}). An order confirmed, a quote signed: that is how the platform learns what a real customer is.`,
      ], after: [
        `**The table to look at every Sunday:** one line per ad, and the columns sent, confirmed, handed over, delivered, refused. The best ad by forms sent is often not the best ad by parcels delivered.`,
        `**Customer data:** ask for the consent your activity requires, never put a name or a number in a page address, and write down who has access.`,
      ] },
      { heading: 'What to change first, and how to know with few orders', body: [
        `You read it everywhere: “test two versions”. With ten orders a week, a test mostly compares two accidents. **Drag: see from how many clicks the fog lifts.** The rates are constructed, the intervals are computed.`,
      ], visual: 'essai', after: [
        `**The honest rule.** Few orders: repair what is visibly broken, in the order of the pipe. Many orders: compare. In between, watch people: sit three customers in front of the page and stay silent.`,
        `**The order of repairs:** the promise of the first screen, then the display time, then the delivery fee in sight, then the fields, then the call-back delay, and only then the colours.`,
        `**One thing at a time, noted in a book:** the date, what changed, what you expect, what happened two weeks later. The week of a holiday or of payday is not compared with an ordinary week.`,
        `**And count in the same place.** A version that sends more forms and delivers fewer parcels has lost.`,
      ] },
      { heading: 'Create a landing page with AI, Canva, WordPress, a builder, Shopify or custom', body: [
        `There is an honest answer for each case, and it is not always ours. Several of these tools also have free plans: read what they keep for themselves, the address, the brand shown, the forms, the export.`,
      ], list: [
        `**With AI.** Very good for a first draft of texts, three titles to compare, a mock-up within the morning, a translation to have read. It readily invents a review, a figure or a guarantee: read each sentence as if you had to keep it. See [building a site with AI](${L.siteia}).`,
        `**With Canva** and layout tools. Enough for an event announcement or a presentation page. To check: the order form, Arabic, measurement, your domain name.`,
        `**With WordPress and a builder.** A good choice if your site is already there and somebody maintains it. The trap is weight: a theme, a builder and twenty plugins for a single page. Ask for a page without the site’s menu.`,
        `**With a landing page builder.** Quick, handy for trying three promises in a week. To check: lists of communes, right-to-left Arabic, data export, the language of support.`,
        `**With Shopify** or a hosted shop. Logical if you already sell there: the product, the stock and the orders are in place. The product sheet becomes a sales page when its exits are removed.`,
        `**Custom.** Justified when the page must talk to your stock, your carrier and your confirmation team, when you make ten a month on the same skeleton, or when speed and Arabic must be flawless. For one page and one product to try, start more simply.`,
      ], after: [
        `**Ready-made templates, in a word.** A template or an HTML file gives a skeleton. It gives neither the promise, nor the photos, nor the form that knows your communes. That is where orders are won.`,
        `**The question that settles it:** how many times will you copy an order by hand from this page to another place? None or ten a week, a tool is enough. Beyond that, the copying is what costs you.`,
      ] },
      { heading: 'Behind the page: what must be connected', body: [
        `The part the visitor does not see decides a good share of delivered parcels. A landing page with nothing behind it is a letterbox emptied when somebody thinks of it.`,
      ], list: [
        `**The order table.** One line per order, one state and only one: received, to call back, confirmed, packed, handed over, delivered, refused, cancelled. Each change carries a date and a first name.`,
        `**The confirmation team.** A queue, the oldest on top, three tries at different hours, a reason to choose when it is no.`,
        `**The stock.** Reserved on confirmation, out on handover, back on refusal. When none is left, the page says so and the ad stops.`,
        `**The delivery company.** The slip is created from the order, the tracking comes back into the state. To choose, see [parcel delivery companies](${L.colis}).`,
        `**The customer record.** The same phone number finds the same person, with parcels taken and refused.`,
        `**The message.** An acknowledgement at once, a notice when the parcel leaves, and nothing more without consent.`,
      ], after: [
        `**And one person responsible for the whole pipe.** Whoever buys the ads and whoever calls the customers must see the same table, otherwise each will be right on their own side.`,
      ] },
      { heading: 'When a landing page is no longer enough', body: [
        `Five signs, and what they announce.`,
      ], list: [
        `**You have more than ten pages** and copy the same corrections into each: you need a [catalogue](${L.catalogue}) and a shared skeleton.`,
        `**Customers ask “do you have anything else?”** That is a [shop](${L.ecommerce}).`,
        `**Customers come back** and want to track, exchange, reorder: you need accounts, then perhaps a [mobile app](${L.mobile}).`,
        `**Two pages sell the same item** and one promises what the other has just sold: you need real stock, hence [software](${L.soft}).`,
        `**People search for your name** and find only ad pages: you need a site. If you have an old one, see [how to rebuild it without vanishing from Google](${L.refonte}).`,
      ] },
      { heading: 'A landing page brief, filled in', body: [
        `One page, ten lines. Copy it and change the words. The company is invented.`,
      ], list: [
        `**The ad.** “3-seat cover, washable, delivered to Oran, paid on receipt.” In Arabic and in French, two ads.`,
        `**The promise, in one sentence.** Your sofa looks clean again without buying another.`,
        `**The action.** Order. A question: WhatsApp, in small.`,
        `**The terminus.** Delivered and paid. Refusals are counted too, with the reason.`,
        `**The fields.** Full name, phone, wilaya, commune, address or landmark. Colour and quantity as buttons.`,
        `**What we have.** Eleven photos taken in the workshop, a twenty-second video, three reviews with consent.`,
        `**What we will not write.** No countdown, no invented stock, no delay the carrier does not keep.`,
        `**What is connected.** The order table, the stock, the carrier, the Sunday table.`,
        `**Who answers.** Amina confirms from 9 am to 8 pm; Yacine in the evening; three tries.`,
        `**What is ours.** The domain name, the page, the code, the measurement and ad accounts.`,
      ] },
      { heading: 'Landing page example, screen by screen', body: [
        `**Constructed example**: the Maison Tissée page, as a phone shows it. The price is left in brackets, it is yours.`,
      ], preOrdered: [
        `**Screen 1.** The photo from the ad. “3-seat cover, washable, delivered to Oran.” “[price], paid on receipt, in 3 days.” Button: “Order mine”.`,
        `**Screen 2.** “Will it fit yours?” A drawing with two measurements, 170 to 230 cm. “Not for smooth leather.”`,
        `**Screen 3.** Three photos: fitted, folded, pulled by hand. A sentence under each.`,
        `**Screen 4.** “What you will pay”: the price, delivery depending on the commune, the total for the courier.`,
        `**Screen 5.** “If the size is wrong”: one exchange, you call us within seven days. (constructed delay)`,
        `**Screen 6.** Three short reviews, first name and city, with consent. A photo of the workshop, the address, the number.`,
        `**Screen 7.** The form: colour, quantity, name, phone, wilaya, commune, landmark. Total shown. “Order”.`,
        `**The thank-you page.** “Order 0418. Amina will call you before 8 pm to confirm. If you miss it, she calls again tomorrow at 10.”`,
      ], after: [
        `Seven screens, one repeated button, no menu. The Arabic page has the same seven screens, written by somebody else.`,
      ] },
      { heading: 'Launch day: the list to tick', body: [
        `To do the day before, two people, two phones.`,
      ], list: [
        `The page opens from the ad, on Android and on iPhone, mobile network, Wi-Fi off.`,
        `The photo, the title, the language and the price are those of the ad.`,
        `A test order arrives in the table, once only, with the label of the ad.`,
        `A double tap does not create two; an incomplete number is refused with a clear sentence.`,
        `The fee changes with the commune; a commune you do not serve is announced before the button.`,
        `The event leaves after the server’s confirmation, and is counted once.`,
        `Amina got the alert, called, changed the state; the stock moved.`,
        `The test slip came out, then was cancelled.`,
        `The thank-you page gives a number and a call-back time.`,
        `Somebody knows how to stop the ad when stock reaches zero.`,
      ], after: [
        `**Then put these eight questions to the agency or the developer.**`,
      ], ordered: [
        `At what moment do you count an order, and where can we read it?`,
        `What happens if the customer taps twice, or if the network drops?`,
        `Where does the list of communes come from, and who updates it?`,
        `Show us an Arabic page you made, on a phone.`,
        `How long does the page take to show from the ad?`,
        `How does the order reach our stock and our carrier?`,
        `In whose name are the domain, the code, the measurement and ad accounts?`,
        `What will you do in week two if forms rise and deliveries do not follow?`,
      ] },
      { heading: 'The best agencies to create a landing page in Algeria', body: [
        `**This page ranks nobody, and there is no official ranking.** A landing page touches two trades: the one that buys the advertising and the one that builds the page with what is behind it. For the first, see [digital marketing agencies in Algeria](${L.marketing}). For the second, [the sourced selection of website agencies](${L.top}) and [the directory of web agencies](${L.agences}). You recognise a good team by what it asks.`,
      ], list: [
        `**It asks to see the ad** before talking about the page.`,
        `**It asks how many parcels come back,** not only how many clicks arrive.`,
        `**It does not promise a rate.** It promises a pipe measured at every joint.`,
        `**It shows an Arabic page** that was written, not translated.`,
        `**It refuses the fake countdown,** and proposes a real date.`,
        `**It tells you when a simple builder is enough.**`,
      ] },
      { heading: 'How Symloop builds a landing page', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds web platforms, [custom software](${L.soft}), [iOS and Android apps](${L.mobile}), SaaS and AI systems. We build the page and what connects behind it: the form, the order table, the stock, the carrier, the confirmation screen and the table that goes up to the delivered parcel. Buying the ads remains the trade of your team or your agency; we work with them.`,
      ], list: [
        `**A written scope before starting:** the promise, the action, the terminus, the fields, the connections.`,
        `**A demo every two weeks,** opened on your phone, from an ad link.`,
        `**Code and accounts in your name,** including the domain and the measurement.`,
        `**Rated 5.0 on Clutch,** and a frank answer when a ready-made tool is enough for you.`,
      ], after: [
        `Send an ad and the address it leads to: [we tell you at which joint it leaks](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is a landing page?', a: 'It is the page where people end up after clicking an ad or a link. It carries one promise and one action: order, ask for a quote, book an appointment or sign up. Google Ads defines it this way in its glossary, read again on 3 December 2026.' },
        { q: 'What is the difference between a landing page and a website?', a: 'A website presents the company and people move around it; a landing page continues an ad and offers one action only. A site attracts through Google, a landing page receives visitors sent by an ad, a message or a QR code.' },
        { q: 'How do I create a landing page with AI?', a: 'Give the tool the ad, the product, the customers’ questions and the list of fields, then ask for three titles and an outline. Check every review, figure and guarantee, have the Arabic read, and connect a real order form. AI writes a first draft; it does not know what your team can keep.' },
        { q: 'Can I create a landing page with WordPress?', a: 'Yes, especially if your site is already there and somebody maintains it. Take a template without a menu, limit plugins, watch the weight on a phone, and check that the order reaches a followed table and not only a mailbox.' },
        { q: 'Is a free landing page enough to sell?', a: 'To try a promise, often yes. Look at what the free plan keeps: the address, the brand shown, the number of forms, the export of data. As soon as orders are copied by hand or Arabic displays badly, it is time to change.' },
        { q: 'Should my landing page be in Arabic or in French?', a: 'In the language of the ad, one language per ad. Count the language of your last hundred messages to choose where to start. The Arabic page has dir="rtl" on the html tag, keeps the digits 0 1 2 3 and is written rather than translated.' },
        { q: 'How many fields in an order form paid on delivery?', a: 'Five are generally enough: full name, phone, wilaya, commune, address or landmark, plus quantity and colour as buttons. The rest is asked on the phone or not at all.' },
        { q: 'Form or WhatsApp to take orders?', a: 'The form for a simple product with its price shown, because the order arrives tidy. WhatsApp when advice is needed, with a prefilled message carrying the product and the ad code. Keep one main button.' },
        { q: 'How do I know whether my landing page works?', a: 'Count at each step: clicks, pages opened, forms started, forms sent, orders confirmed, parcels delivered and paid. The last figure decides. With few orders, repair what is broken rather than compare two versions.' },
        { q: 'Which agency should I choose for a landing page in Algeria?', a: 'There is no official ranking. Choose the team that asks for the ad, the returned parcels and what must be connected. Symloop, in Algiers and Sétif, has delivered more than 100 projects, writes the scope before starting, shows a demo every two weeks and leaves code and accounts in the client’s name.' },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'The ad starts the sentence. The page must finish it.' },
      { after: 11, text: 'A version that sends more forms and delivers fewer parcels has lost.' },
    ],
    cta: { eyebrow: 'Your ad, your page, your parcel', title: 'Let us find the joint that leaks', body: 'Send us an ad, the address it leads to and what you count today. It is enough to say whether the page, the form, the call back or what is behind needs repair. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: '/agences-communication-constantine-setif-annaba-tizi-ouzou/', kind: 'List', name: 'Communication agencies in Constantine, Sétif, Annaba, Tizi Ouzou: the verified list' },
      { href: '/agences-communication-oran/', kind: 'List', name: 'Communication agencies in Oran: the verified list' },
      { href: L.ecommerce, kind: 'Shop', name: 'Building an e-commerce site in Algeria' },
      { href: L.annulees, kind: 'Confirmation', name: 'Orders cancelled at delivery' },
      { href: L.livrer, kind: 'Delivery', name: 'Delivering without an address' },
      { href: L.vitrine, kind: 'Understand', name: 'A website that brings no request' },
      { href: L.saas, kind: 'Launch', name: 'Testing a SaaS idea' },
      { href: L.marketing, kind: 'Directory', name: 'Digital marketing agencies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Look at your page together' },
    ] },
  },
  ar: {
    kind: 'صفحة بيع · إعلان · الجزائر · 2027', title: 'صفحة هبوط في الجزائر (2027): تصميم صفحة بيع تحوّل النقرة إلى طلبية',
    dek: 'صفحة هبوط في الجزائر (2027): وعد واحد وفعل واحد واستمارة طلب قصيرة، بالعربية أو بالفرنسية، وعدّ لا يتوقف إلا عند الطرد المسلَّم أو الموعد المحترم. مع تسرّب يُصلَح، وموجز مملوء، ومثال لصفحة هبوط، وقائمة يوم الإطلاق.',
    publishedAt: 'ديسمبر 2026', readTime: '18 دقيقة قراءة', author: 'Symloop', about: ['صفحة هبوط الجزائر', 'تصميم صفحة هبوط', 'صفحة بيع', 'صفحة هبوط بالعربية', 'صفحة هبوط منتج', 'مثال صفحة هبوط'],
    intro: [
      `**صفحة هبوط في الجزائر (${I(2027)}) في جملة واحدة: هي النصف الثاني مما بدأ إعلانك يقوله.** الإعلان يَعِد والصفحة تُكمل. وعد واحد وفعل واحد، ولا نَعُدّ من ملأ الاستمارة، بل نَعُدّ الطرود المسلّمة والمواعيد المحترمة.`,
      `هذه الصفحة موجّهة إلى المؤسسة التي تدفع ثمن الإعلانات، وترى النقرات تصل والطلبيات قليلة، ولا تعرف في أي مرحلة يغادر الناس. والمثال الذي يتكرر، علامة لأغطية الأرائك نسميها ${I('Maison Tissée')}، **مثال افتراضي** بكل أرقامه. أما القواعد المنسوبة إلى ${I('Google')} و${I('Meta')} و${I('web.dev')} و${I('MDN')} و${I('W3C')} فقد أُعيدت قراءتها يوم ${I(3)} ديسمبر ${I(2026)} في صفحاتها الرسمية، والرابط موجود في كل مرة.`,
    ],
    sections: [
      { heading: 'العاشرة ليلاً والإعلان يدور: أين ذهبت النقرات؟', body: [
        `في العاشرة ليلاً تفتح المسيّرة هاتفها. الإعلان يعمل: النقرات ترتفع. أما دفتر الطلبيات فأخذ ثلاثة أسطر. تغيّر الصورة ثم النص ثم الجمهور. وفي الغد أربعة أسطر. ولم ينظر أحد إلى ما بينهما.`,
        `بين النقرة المدفوعة والطرد المسلَّم خمس وصلات. عند كل واحدة يغادر أناس، ولكل وصلة عطلها. **اختر ما هو معطّل عندك: الأنبوب يجيب.**`,
      ], visual: 'fuite', after: [
        `**ما يغيّره الرسم في الحديث.** عبارة «الإشهار لا ينفع» تصير سؤالاً له جواب: عند أي وصلة نخسر أكثر؟ عطلان من خمسة ليسا في الصفحة أصلاً، بل في الاتصال وفي العنوان. ولن تصلحهما صورة أجمل.`,
        `**خطوة هذه الليلة، دون أي أداة.** خذ هاتفاً عادياً، أطفئ ${I('Wi-Fi')}، افتح إعلانك من التطبيق الذي يظهر فيه، واطلب. احسب مدة الانتظار، وعُدّ الخانات، ودوّن الجملة التي ترددت عندها، ثم انتظر أن يتصل بك أحد. كثير من التسربات يظهر في عشر دقائق.`,
        `**ثم ستة أرقام مرة في الأسبوع:** النقرات المدفوعة، والصفحات المفتوحة، والاستمارات المبدوءة، والمرسلة، والطلبيات المؤكدة، والطرود المسلّمة المدفوعة. الأول من منصة الإعلان، والثلاثة الموالية من الصفحة، والأخيران من جدول طلبياتك. وإن غاب واحد فقد يكون التسرب هناك وأنت لا تراه.`,
      ] },
      { heading: 'صفحة هبوط، صفحة بيع، صفحة جمع العناوين: الكلمات بوضوح', body: [
        `تختلط هذه الكلمات فيُطلب الشيء الخطأ. هذه أجوبة قصيرة.`,
      ], list: [
        `**صفحة الهبوط.** تعرّفها ${I('Google')} بأنها [الصفحة التي يصل إليها الناس بعد النقر على إعلان](${X.def}). هي مكان في مسار وليست أسلوباً في الرسم: أي صفحة يمكن أن تكون كذلك، وكثيراً ما تكون سيئة.`,
        `**صفحة البيع.** صفحة هبوط فعلها الشراء أو الطلب: السعر والتوصيل والاستمارة كلها فيها.`,
        `**صفحة جمع العناوين.** صفحة هبوط تطلب وسيلة اتصال فقط: عرض سعر أو كتالوج أو قائمة انتظار. هي تَعِد بجواب، فيجب أن يجيب أحد.`,
        `**الموقع التعريفي.** يقول من أنت لمن يبحث عنك. يُدخل إليه من ${I('Google')} ويُتجوّل فيه. انظر [الموقع الذي لا يجلب أي طلب](${L.vitrine}).`,
        `**المتجر الإلكتروني.** عشرات المنتجات وسلة وحسابات ومخزون. انظر [إنشاء موقع تجارة إلكترونية](${L.ecommerce}).`,
        `**بطاقة المنتج.** تصلح للمقارنة داخل متجر. وتصير صفحة هبوط مقبولة يوم تنزع منها ما يقود إلى مكان آخر.`,
      ], after: [
        `**متى لا تحتاج إليها.** لا تنشر إعلانات ولا ترسل رابطاً لأحد: صفحة إضافية لن تجلب أحداً. زبونك يشتري بعد ثلاث زيارات ومناقصة: يلزمك موقع ومراجع. تبيع مئتي منتج متقارب القيمة: هذا متجر. وإن لم يكن أحد قادراً على الاتصال خلال اليوم فابدأ بهذا.`,
      ] },
      { heading: 'أربعة أنواع من صفحات الهبوط وأربع محطات أخيرة', body: [
        `قبل كتابة أي كلمة، سؤال واحد: **في أي لحظة سنقول إننا نجحنا؟** الجواب مرتبط بالنشاط، وهو الذي يقرر الزر والخانات وما يُقاس. **اختر نشاطك: يتغير الخط وتتغير المحطة الأخيرة.**`,
      ], visual: 'compte', after: [
        `**المنتج المدفوع عند الاستلام.** هذه أكثر الحالات خداعاً: أداة الإعلان تعلن بيعاً بمجرد إرسال الاستمارة، ولم يُبع شيء بعد. المحطة الأخيرة هي «سُلّم ودُفع».`,
        `**طلب عرض السعر.** باب حديدي أو مطبخ أو برنامج. الصفحة تَعِد بجواب خلال مهلة، وتخسر حين لا تُحترم المهلة. المحطة الأخيرة هي «عرض سعر مقبول».`,
        `**الموعد أو العرض الحي.** عيادة أو مدرسة أو ناشر برمجيات. يُختار الوقت في الصفحة، والتذكير قبل يوم جزء منها. المحطة الأخيرة هي الشخص الجالس أمامك.`,
        `**قائمة انتظار تطبيق أو ${I('SaaS')}.** هدفها التعلّم لا الطمأنينة. المحطة الأخيرة هي من يعود مرة ثانية. ولتجربة الفكرة نفسها انظر [خمس عشرة فكرة وكيف تُجرَّب](${L.saas}).`,
      ] },
      { heading: 'الإعلان يَعِد والشاشة الأولى تجيب', body: [
        `يصل الزائر وفي ذهنه جملة، جملة الإعلان، مقطوعة في وسطها. إن أكملتها الشاشة الأولى بقي. وإن بدأت جملة أخرى غادر، وقد دفعت ثمن ذلك. **اختر إلى أين يقود الإعلان.**`,
      ], visual: 'phrase', after: [
        `**الأمر ليس مسألة أسلوب فقط.** تكتب ${I('Google')} أن تجربة الصفحة مرتبطة، من بين أمور أخرى، بـ[فائدة ما فيها وصلته، وسهولة التنقل، وعدد الروابط، وما جعل الإعلان الناس ينتظرونه](${X.def}). وتمنع قواعدها إعلاناً يَعِد بمنتج أو عرض [غير متوفر أو يصعب إيجاده عند الوصول](${X.offers})، وتطلب صفحة [تعمل على المتصفحات والأجهزة الشائعة](${X.dest}).`,
        `**خمسة أشياء في الشاشة الأولى ولا شيء غيرها:**`,
      ], ordered: [
        `صورة الإعلان نفسها، للمنتج نفسه، باللون نفسه.`,
        `الجملة نفسها تقريباً كلمة بكلمة. عنوان الصفحة هو نص الإعلان مرتَّباً.`,
        `جواب «بكم ومتى وكيف أدفع»: السعر والمهلة والدفع عند الاستلام.`,
        `زر يقول الفعل: «اطلب غطاءك»، لا «اعرف المزيد».`,
        `علامة على أن أحداً موجود: اسم ومدينة ورقم يمكن الاتصال به.`,
      ] },
      { heading: 'بقية الصفحة: ستة أسئلة بالترتيب الذي تأتي به', body: [
        `تحت الشاشة الأولى، صفحة البيع ليست كتيّباً. إنها حديث لا يستطيع الطرف الآخر الكلام فيه، فنجيب قبل أن يسأل. والأسئلة تأتي غالباً بهذا الترتيب.`,
      ], preOrdered: [
        `**«هل يناسبني؟»** المقاسات والنماذج والحالات التي لا يصلح فيها. قول «لا يصلح للجلد الأملس» يجنّبك إرجاعاً.`,
        `**«كيف يبدو في الحقيقة؟»** ثلاث صور التُقطت عندك، إحداها مع يد أو قطعة أثاث لمعرفة الحجم. وفيديو قصير إن كان يفتح بسرعة.`,
        `**«بكم، مع كل شيء؟»** السعر وثمن التوصيل قبل الاستمارة لا بعدها. والمبلغ الذي سيطلبه الموزّع هو المبلغ الذي قُرئ. وتمنع قواعد ${I('Google Ads')} أيضاً [عدم إظهار كل ما سيتحمله المشتري بوضوح](${X.offers}).`,
        `**«وإن لم يناسبني؟»** الاستبدال في جملة واحدة يطبقها فريقك فعلاً.`,
        `**«من أنتم؟»** عنوان وصورة للورشة ورقم يجيب. ثلاثة أسطر تكفي.`,
        `**«كيف أطلب؟»** الاستمارة في آخر الصفحة، وزر يقود إليها في كل شاشة.`,
      ], after: [
        `**ما ننزعه:** القائمة، ورابط الصفحة الرئيسية، وشبكات التواصل، والمنتجات الأخرى. كل واحد منها باب خروج. ونُبقي الروابط الواجبة: الشروط والبيانات الشخصية والاتصال.`,
        `**صفحة واحدة لعرض واحد.** منتجان يعنيان صفحتين بالهيكل نفسه. يبدو العمل أكثر، لكنها الطريقة الوحيدة لمعرفة أيهما تبيع.`,
      ] },
      { heading: 'استمارة الطلب: ما نُبقيه وما نحذفه', body: [
        `استمارة الطلب هي المكان الذي يعمل فيه الزائر من أجلك. كل خانة سؤال يُطرح على شخص واقف في حافلة. ونصيحة ${I('web.dev')} واضحة: [لا تطلب بيانات لا تحتاجها](${X.form}). **حرّك المؤشر: الخانات الحمراء تغادر والزر يصعد.**`,
      ], visual: 'champs', after: [
        `**خمس خانات تكفي للتسليم:** الاسم الكامل، والهاتف، والولاية، والبلدية، والعنوان أو المَعلم القريب. أما الكمية واللون فيُختاران فوقها بأزرار لا بقائمة.`,
        `**الاسم في خانة واحدة.** هذه [نصيحة ${I('web.dev')}](${X.form}): خانة واحدة تقبل كل الكتابات. والفحص الذي لا يقبل إلا الحروف اللاتينية يرفض زبوناً يكتب اسمه بالعربية.`,
        `**تسمية فوق كل خانة،** لا نص رمادي داخلها فقط يختفي عند أول حرف.`,
        `**لا زر رمادياً ينتظر أن يصح كل شيء.** الصفحة نفسها تنصح بتجنّبه: يضغط الزائر ولا يحدث شيء فيظن أن الصفحة معطّلة. دعه يرسل ثم أظهر الخانة التي تُصحَّح مع جملة. أما فرز خانات الاستمارات عموماً فتجده في [إنشاء استمارة إلكترونية](${L.formulaire}).`,
      ] },
      { heading: 'الهاتف والولاية والبلدية: ثلاث خانات تقرر التسليم', body: [
        `طلبية برقم خاطئ ليست طلبية. وطلبية ببلدية خاطئة طرد يعود. هكذا تُبنى هذه الخانات الثلاث.`,
      ], list: [
        `**الهاتف.** النوع الصحيح للخانة هو ${I('tel')}: يفتح لوحة الأرقام. لكن ${I('MDN')} تذكّر بأن [المتصفح لا يتحقق من الصيغة](${X.tel}) لأن الصيغ كثيرة، وبأن لوحة المفاتيح المطلوبة عبر ${I('inputmode')} [لا تفرض أي قاعدة](${X.mode}). التحقق إذن عملك أنت، في الصفحة ثم مرة ثانية على الخادم.`,
        `**ما يقبله التحقق:** الفراغات والنقاط والصفر الأول أو رمز البلد. ثم يحفظ كل ذلك بصيغة واحدة هي مفتاح الزبون، كما في [زبون واحد لا ثلاثة](${L.client}). ويرفض رقماً ناقصاً ويقول ذلك فوراً تحت الخانة.`,
        `**الولاية.** قائمة بالرقم والاسم، بلغة الصفحة، مع بحث أثناء الكتابة. مصدر القائمة شركة التوصيل لأنها هي التي تسلّم، وتُحدَّث دون لمس الصفحة.`,
        `**البلدية.** قائمة ثانية تصفّيها الأولى. منها يأتي السعر والمهلة وأقرب مكتب. ولا نص حر هنا أبداً: «حسين داي» و«${I('Hussein Dey')}» و«${I('H. Dey')}» ستصير ثلاث بلديات.`,
        `**العنوان أو المَعلم.** خانة حرة مع مثال: «قرب المدرسة، باب أخضر». وللذهاب أبعد، بنقطة على الخريطة، انظر [التسليم دون عنوان](${L.livrer}).`,
        `**ثمن التوصيل** يظهر بمجرد اختيار البلدية وقبل الزر.`,
      ], after: [
        `**الإرسال المزدوج.** على شبكة بطيئة يضغط الناس مرتين. تنصح ${I('web.dev')} بـ[تعطيل الزر بعد الضغط](${X.form}) عند تقديم طلبية. وهذا لا يكفي: ترفق الصفحة بكل استمارة رقماً يُنشأ عند فتحها، ويرفض الخادم تسجيل الرقم نفسه مرتين. وإن جاء الهاتف نفسه والمنتج نفسه خلال دقائق، وُسمت الطلبية «تكرار محتمل» لفريق التأكيد.`,
        `**صفحة الشكر.** رقم الطلبية، وما سيحدث، ومن سيتصل ومتى. وهي أيضاً المكان الوحيد الذي يحق فيه للقياس أن يعدّ طلبية مرسلة.`,
      ] },
      { heading: 'استمارة أم واتساب أم مكالمة: أيها لماذا؟', body: [
        `الثلاثة تعمل. لكنها لا تترك الأثر نفسه، وهذا هو المهم حين تدفع ثمن النقرات.`,
      ], list: [
        `**الاستمارة** لمنتج بسيط معروف سعره ظاهر. تصل الطلبية مرتبة في أي ساعة وتُعَدّ وحدها.`,
        `**واتساب** حين يلزم النصح: مقاس أو صورة للصالون أو حالة خاصة. الرسالة المعبأة مسبقاً تحمل اسم المنتج ورمز الإعلان، وإلا فلن تعرف أبداً من أين جاءت. ويجب أن يحوّل أحدهم المحادثة إلى سطر في جدول الطلبيات.`,
        `**المكالمة** لما هو ثمين أو مستعجل أو معقّد. الرقم قابل للضغط، وفي آخر المكالمة يُدوَّن من أين جاء الشخص.`,
      ], after: [
        `**زر رئيسي واحد لا غير.** إن كانت الاستمارة هي الفعل، بقي واتساب سطراً صغيراً تحتها: «سؤال قبل الطلب؟». زران كبيران متجاوران يجعلان الزائر يتردد.`,
        `**التأكيد يبقى مكالمة أو رسالة، خلال الساعة إن أمكن.** وهو يتحقق من ثلاثة أمور: أن الشخص طلب فعلاً، وأن البلدية صحيحة، وأن أحداً سيكون هناك. تفاصيل العملية في [الطلبيات الملغاة عند التسليم](${L.annulees}).`,
      ] },
      { heading: 'صفحة هبوط بالعربية أم بالفرنسية: لغة واحدة لكل إعلان', body: [
        `لا تسأل «عربية أم فرنسية؟» عن المؤسسة، بل عن كل إعلان. الصفحة تتكلم لغة الإعلان لأنها تتمته. لغتان تعنيان إعلانين وصفحتين وعدّين.`,
      ], visual: 'miroir', after: [
        `**ابدأ باللغة التي يكتب لك بها زبائنك.** افتح آخر مئة رسالة وعُدّ. هذا هو الاستطلاع الوحيد الذي يعنيك.`,
        `**الاتجاه يوضع في الوثيقة لا في الرسم.** تطلب ${I('W3C')} وضع ${I('dir="rtl"')} [على وسم ${I('html')}](${X.dir}) مع اللغة، وعدم استعمال ${I('CSS')} للاتجاه. تُكتب الهوامش والمحاذاة بصيغة «بداية» و«نهاية»، فتنعكس الصفحة وحدها.`,
        `**الكلمات اللاتينية داخل جملة عربية** تضطرب بسهولة: علامة أو مقاس أو رقم هاتف. توصي ${I('W3C')} بـ[إحاطتها بوسم يعزلها](${X.bidi})، بواسطة ${I('dir')} أو ${I('bdi')}. وإلا انتقلت علامة «+» في الرقم إلى الجهة الأخرى.`,
        `**الأرقام.** اختر ${I('0 1 2 3')}، وهي التي يكتبها زبائنك ويقرؤها الموزّع، واحتفظ بها في كل مكان: السعر والمقاسات والهاتف.`,
        `**اكتب العربية ولا تترجمها.** دع شخصاً يبيع بالعربية في المحل يقرأ الصفحة. والكلمة الدارجة المناسبة في الإعلان يمكن أن تبقى مناسبة في العنوان، إذا ظلت بقية الصفحة مفهومة للجميع. وتفقّد الخط: الحروف المقطّعة تعلن عن صفحة أُنجزت على عجل.`,
      ] },
      { heading: 'وزن الصفحة والمتصفح المخفي داخل التطبيق', body: [
        `أحسن صفحة كتابةً لا تبيع شيئاً إن فُتحت بعد أن غادر الإصبع. المعالم المنشورة على [${I('web.dev')}](${X.vitals}) هي: ظهور العنصر الرئيسي في ${I('2,5')} ثانية على الأكثر (${I('LCP')})، واستجابة للمس في ${I(200)} ميلي ثانية على الأكثر (${I('INP')})، وانزياح في التخطيط لا يتجاوز ${I('0,1')} (${I('CLS')})، في ثلاثة أرباع مرات الفتح، مع حساب الهاتف والحاسوب كل على حدة.`,
      ], list: [
        `**الصورة الرئيسية أولاً.** تقولها ${I('web.dev')} بصراحة: [لا تؤجل تحميل الصورة الرئيسية أبداً](${X.lcp}). أما الأخرى في الأسفل فتنتظر.`,
        `**صورة بمقاس الشاشة،** بصيغة خفيفة، مع كتابة أبعادها حتى لا يقفز النص.`,
        `**لا شريط صور متحرك ولا فيديو يبدأ وحده،** ولا نافذة تفتح قبل الجملة الأولى.`,
        `**سكربتات قليلة.** كل أداة قياس أو دردشة أو خريطة حرارية تضيف انتظاراً. اثنتان تكفيان غالباً.`,
        `**الاستمارة تعمل ولو تعطّل سكربت.** ترسل مع أداة القياس أو دونها.`,
      ], after: [
        `**متصفح التطبيق.** قد يُفتح رابط الإعلان في المتصفح المدمج في التطبيق، لا في المتصفح الذي تجرّب فيه. جرّب إذن من الإعلان نفسه، على ${I('Android')} وعلى ${I('iPhone')}: التعبئة التلقائية، وزر الرجوع، ورابط واتساب، والمكالمة، ولوحة المفاتيح التي تغطي الزر، وصفحة الشكر.`,
        `**يوم تضعف الشبكة** يجب أن تقول الصفحة «طلبيتك لم تُرسل بعد، أعد المحاولة»، وأن تحتفظ بما كُتب.`,
      ] },
      { heading: 'أدلة صادقة ولا شيء غيرها', body: [
        `سبق للزائر أن رأى عدّاً تنازلياً يبدأ من جديد عند إعادة تحميل الصفحة. وهو يعرف أيضاً التعليق المثالي بلا خطأ ولا اسم. هذه الحيل تفسد الشيء الوحيد الذي تبيعه صفحتك قبل المنتج: الثقة.`,
      ], list: [
        `**لا عدّ تنازلياً مزيفاً.** إن كان العرض ينتهي الأحد فاكتب «إلى غاية الأحد»، ويوم الأحد ينتهي.`,
        `**لا تعليقات مزيفة.** ثلاثة حقيقية، بالاسم والمدينة وموافقة صاحبها، أفضل من ثلاثين. لا تعليق بعد؟ اكتب أن المنتج جديد.`,
        `**لا مخزون مزيفاً.** «بقيت ${I(3)} فقط» تظهر إن قال جدول المخزون ثلاثة.`,
        `**لا سعر مشطوباً مزيفاً.** أظهر سعراً قديماً فقط إن كان قد طُبّق فعلاً.`,
      ], after: [
        `**ما يثبت أفضل:** صورة التُقطت في ورشتك، وفيديو لتجربة المنتج، ووصل استبدال قُبل، وعنوانك ورقمك، واسم من يتصل للتأكيد. والطرد الذي يُفتح أمام الموزّع، إن قبلت شركة التوصيل ذلك.`,
      ] },
      { heading: 'القياس حتى الطرد لا حتى النقرة', body: [
        `علامة لكل إعلان، وحدث لكل مرحلة، ورقم لكل طلبية. هذا كل شيء، وهو غالباً ما ينقص.`,
      ], list: [
        `**العلامة.** يحمل رابط كل إعلان منصته وحملته وصورته. وتسجّلها الصفحة مع الاستمارة. ودون ذلك لن يعرف جدول الطلبيات أبداً أي إعلان باع.`,
        `**الحدث في وقته.** لا يُطلق «طلبية مرسلة» إلا بعد جواب الخادم، في صفحة الشكر، لا عند الضغط على الزر. الاستمارة المرفوضة ليست طلبية.`,
        `**عدّ واحد لطريقين.** إن كان المتصفح والخادم يخبران ${I('Meta')} معاً، فعليهما إرسال [اسم الحدث نفسه والمعرّف نفسه](${X.meta})؛ ويُستبعد الثاني إن وصل خلال ${I(48)} ساعة. ودون هذا المعرّف المشترك قد تُحسب الطلبية مرتين.`,
        `**رقم الطلبية في كل مكان.** يستعمله ${I('Google Ads')} حتى [لا يعدّ التحويل نفسه مرتين](${X.order})، وكذلك ${I('Google Analytics')} الذي يوضح أنه [يجب أن يكون فريداً وألا يُرسل رقم فارغ](${X.ga}). ورقم طلبيتك يصلح إن لم يحمل اسماً ولا هاتفاً.`,
        `**ما يحدث خارج الإنترنت.** يسمح ${I('Google Ads')} بـ[استيراد ما يقع بعد الإعلان، في المكتب أو بالهاتف](${X.offline}). طلبية مؤكدة أو عرض سعر ممضى: هكذا تتعلم المنصة ما هو الزبون الحقيقي.`,
      ], after: [
        `**الجدول الذي يُنظر إليه كل أحد:** سطر لكل إعلان، وأعمدة المرسلة والمؤكدة والمسلّمة للموزّع والواصلة والمرفوضة. وأحسن إعلان بالإرسال ليس غالباً أحسن إعلان بالتسليم.`,
        `**بيانات الزبون:** اطلب الموافقة التي يقتضيها نشاطك، ولا تضع أبداً اسماً أو رقماً في عنوان صفحة، واكتب من يصل إليها.`,
      ] },
      { heading: 'ماذا تغيّر أولاً، وكيف تعرف والطلبيات قليلة', body: [
        `نقرأ في كل مكان: «اختبر نسختين». ومع عشر طلبيات في الأسبوع يقارن الاختبار صدفتين قبل كل شيء. **حرّك المؤشر: انظر ابتداءً من كم نقرة ينقشع الضباب.** النسب افتراضية والمجالات محسوبة.`,
      ], visual: 'essai', after: [
        `**القاعدة الصادقة.** طلبيات قليلة: نُصلح ما هو معطّل بوضوح بترتيب الأنبوب. طلبيات كثيرة: نقارن. وبينهما نراقب الناس: أجلس ثلاثة زبائن أمام الصفحة واصمت.`,
        `**ترتيب الإصلاحات:** وعد الشاشة الأولى، ثم زمن الظهور، ثم ثمن التوصيل الظاهر، ثم الخانات، ثم مهلة الاتصال، وبعدها فقط الألوان.`,
        `**شيء واحد في كل مرة، مدوّن في دفتر:** التاريخ، وما تغيّر، وما ننتظره، وما حدث بعد أسبوعين. وأسبوع العيد أو صرف الرواتب لا يقارن بأسبوع عادي.`,
        `**وعُدّ في المكان نفسه.** نسخة ترسل استمارات أكثر وتسلّم طروداً أقل نسخة خاسرة.`,
      ] },
      { heading: `إنشاء صفحة هبوط بالذكاء الاصطناعي أو ${I('Canva')} أو ${I('WordPress')} أو أداة بناء أو ${I('Shopify')} أو على المقاس`, body: [
        `لكل حالة جواب صادق، وليس جوابنا دائماً. ولدى عدد من هذه الأدوات عروض مجانية: اقرأ ما تحتفظ به لنفسها، من العنوان والعلامة الظاهرة والاستمارات وتصدير البيانات.`,
      ], list: [
        `**بالذكاء الاصطناعي.** ممتاز لمسودة أولى من النصوص، ولثلاثة عناوين تُقارن، ولنموذج في صباح واحد، ولترجمة تُراجَع. لكنه يخترع بسهولة تعليقاً أو رقماً أو ضماناً: اقرأ كل جملة كأنك ستلتزم بها. انظر [إنشاء موقع بالذكاء الاصطناعي](${L.siteia}).`,
        `**بـ${I('Canva')}** وأدوات التصميم. يكفي لإعلان مناسبة أو صفحة تعريف. تحقق من: استمارة الطلب، والعربية، والقياس، واسم نطاقك.`,
        `**بـ${I('WordPress')} مع أداة بناء.** اختيار جيد إن كان موقعك هناك ومعه من يصونه. والفخ هو الوزن: قالب وأداة بناء وعشرون إضافة من أجل صفحة واحدة. اطلب صفحة دون قائمة الموقع.`,
        `**بأداة بناء صفحات هبوط.** سريعة، ومفيدة لتجربة ثلاثة وعود في أسبوع. تحقق من: قوائم البلديات، والعربية من اليمين إلى اليسار، وإخراج البيانات، ولغة الدعم.`,
        `**بـ${I('Shopify')}** أو متجر مستضاف. منطقي إن كنت تبيع فيه أصلاً: المنتج والمخزون والطلبيات موجودة هناك. وتصير بطاقة المنتج صفحة بيع حين تُنزع منها أبواب الخروج.`,
        `**على المقاس.** يُبرَّر حين يجب أن تتحدث الصفحة مع مخزونك وشركة التوصيل وفريق التأكيد، أو حين تنجز عشر صفحات في الشهر بالهيكل نفسه، أو حين يجب أن تكون السرعة والعربية بلا عيب. ولصفحة واحدة ومنتج واحد تجرّبه، ابدأ بما هو أبسط.`,
      ], after: [
        `**القوالب الجاهزة في كلمة.** صفحة هبوط جاهزة أو ملف ${I('HTML')} يعطيان هيكلاً. ولا يعطيان الوعد ولا الصور ولا الاستمارة التي تعرف بلدياتك. وهناك تُكسب الطلبيات، وهناك تصير صفحة هبوط احترافية.`,
        `**السؤال الحاسم:** كم مرة ستنسخ بيدك طلبية من هذه الصفحة إلى مكان آخر؟ لا مرة أو عشر مرات في الأسبوع، تكفي أداة. وما فوق ذلك، فالنسخ هو ما يكلفك.`,
      ] },
      { heading: 'خلف الصفحة: ما يجب أن يكون موصولاً', body: [
        `الجزء الذي لا يراه الزائر يقرر قسماً كبيراً من الطرود المسلّمة. وصفحة هبوط لا شيء خلفها صندوق بريد يُفرَّغ حين يتذكره أحد.`,
      ], list: [
        `**جدول الطلبيات.** سطر لكل طلبية وحالة واحدة فقط: واردة، للاتصال، مؤكدة، محضّرة، مع الموزّع، سُلّمت، مرفوضة، ملغاة. وكل تغيير يحمل تاريخاً واسماً.`,
        `**فريق التأكيد.** طابور أقدمه في الأعلى، وثلاث محاولات في ساعات مختلفة، وسبب يُختار حين يكون الجواب لا.`,
        `**المخزون.** يُحجز عند التأكيد، ويخرج عند التسليم للموزّع، ويعود عند الرفض. وحين ينفد تقول الصفحة ذلك ويتوقف الإعلان.`,
        `**شركة التوصيل.** تُنشأ الوثيقة من الطلبية ويعود التتبع إلى الحالة. وللاختيار انظر [شركات توصيل الطرود](${L.colis}).`,
        `**بطاقة الزبون.** رقم الهاتف نفسه يعيد الشخص نفسه، مع ما استلمه وما رفضه.`,
        `**الرسالة.** إشعار بالاستلام فوراً، وإشعار عند خروج الطرد، ولا شيء أكثر دون موافقة.`,
      ], after: [
        `**وشخص واحد مسؤول عن الأنبوب كله.** من يشتري الإعلان ومن يتصل بالزبائن يجب أن يريا الجدول نفسه، وإلا كان كل واحد محقاً من جهته.`,
      ] },
      { heading: 'متى لا تكفي صفحة الهبوط', body: [
        `خمس علامات وما تعلنه.`,
      ], list: [
        `**لديك أكثر من عشر صفحات** وتنسخ التصحيحات نفسها في كل واحدة: يلزمك [كتالوج](${L.catalogue}) وهيكل مشترك.`,
        `**الزبائن يسألون «هل عندكم شيء آخر؟»** هذا [متجر](${L.ecommerce}).`,
        `**الزبائن يعودون** ويريدون التتبع والاستبدال وإعادة الطلب: تلزم حسابات، ثم ربما [تطبيق هاتف](${L.mobile}).`,
        `**صفحتان تبيعان المنتج نفسه** وواحدة تَعِد بما باعته الأخرى للتو: يلزم مخزون حقيقي، أي [برنامج](${L.soft}).`,
        `**يبحث الناس عن اسمك** فلا يجدون إلا صفحات إعلانات: يلزم موقع. وإن كان لك موقع قديم فانظر [كيف تجدّده دون أن تختفي من ${I('Google')}](${L.refonte}).`,
      ] },
      { heading: 'موجز صفحة هبوط مملوء', body: [
        `صفحة واحدة وعشرة أسطر. انسخها وغيّر الكلمات. المؤسسة مخترعة.`,
      ], list: [
        `**الإعلان.** «غطاء بثلاثة مقاعد، قابل للغسل، يصلك إلى وهران، الدفع عند الاستلام.» بالعربية وبالفرنسية، إعلانان.`,
        `**الوعد في جملة.** أريكتك تعود نظيفة دون أن تشتري غيرها.`,
        `**الفعل.** اطلب. وللسؤال: واتساب بخط صغير.`,
        `**المحطة الأخيرة.** سُلّم ودُفع. ونَعُدّ المرفوض أيضاً مع سببه.`,
        `**الخانات.** الاسم الكامل، الهاتف، الولاية، البلدية، العنوان أو المَعلم. واللون والكمية بأزرار.`,
        `**ما لدينا.** إحدى عشرة صورة من الورشة، وفيديو من عشرين ثانية، وثلاثة تعليقات بموافقة أصحابها.`,
        `**ما لن نكتبه.** لا عدّ تنازلياً، ولا مخزون مخترعاً، ولا مهلة لا تحترمها شركة التوصيل.`,
        `**ما هو موصول.** جدول الطلبيات، والمخزون، وشركة التوصيل، وجدول الأحد.`,
        `**من يجيب.** أمينة تؤكد من ${I(9)} إلى ${I(20)}؛ وياسين مساءً؛ ثلاث محاولات.`,
        `**ما هو لنا.** اسم النطاق والصفحة والكود وحسابات القياس والإعلان.`,
      ] },
      { heading: 'مثال صفحة هبوط، شاشة بعد شاشة', body: [
        `**مثال افتراضي**: صفحة ${I('Maison Tissée')} كما يعرضها الهاتف. السعر بين قوسين لأنه سعرك أنت.`,
      ], preOrdered: [
        `**الشاشة ${I(1)}.** صورة الإعلان. «غطاء بثلاثة مقاعد، قابل للغسل، يصلك إلى وهران.» «[السعر]، الدفع عند الاستلام، في ثلاثة أيام.» الزر: «اطلب غطاءك».`,
        `**الشاشة ${I(2)}.** «هل يناسب أريكتك؟» رسم بمقاسين، من ${I(170)} إلى ${I(230)} سم. «لا يصلح للجلد الأملس.»`,
        `**الشاشة ${I(3)}.** ثلاث صور: مركّب، ومطوي، ومشدود باليد. وجملة تحت كل واحدة.`,
        `**الشاشة ${I(4)}.** «ما ستدفعه»: السعر، والتوصيل حسب البلدية، والمجموع للموزّع.`,
        `**الشاشة ${I(5)}.** «إن لم يناسب المقاس»: استبدال واحد، تتصل بنا خلال سبعة أيام. (مهلة افتراضية)`,
        `**الشاشة ${I(6)}.** ثلاثة تعليقات قصيرة بالاسم والمدينة وبالموافقة. صورة الورشة والعنوان والرقم.`,
        `**الشاشة ${I(7)}.** الاستمارة: اللون، الكمية، الاسم، الهاتف، الولاية، البلدية، المَعلم. المجموع ظاهر. «اطلب».`,
        `**صفحة الشكر.** «الطلبية ${I('0418')}. تتصل بك أمينة قبل الثامنة مساءً للتأكيد. وإن لم ترد تعيد الاتصال غداً على العاشرة.»`,
      ], after: [
        `سبع شاشات وزر واحد يتكرر ولا قائمة. وللصفحة الفرنسية الشاشات السبع نفسها، كتبها شخص آخر.`,
      ] },
      { heading: 'يوم الإطلاق: القائمة', body: [
        `تُنجز قبل يوم، بشخصين وهاتفين.`,
      ], list: [
        `الصفحة تُفتح من الإعلان، على ${I('Android')} و${I('iPhone')}، بشبكة الهاتف ودون ${I('Wi-Fi')}.`,
        `الصورة والعنوان واللغة والسعر هي نفسها التي في الإعلان.`,
        `طلبية تجريبية تصل إلى الجدول مرة واحدة ومعها علامة الإعلان.`,
        `ضغطتان لا تنشئان طلبيتين؛ والرقم الناقص يُرفض بجملة واضحة.`,
        `ثمن التوصيل يتغير مع البلدية؛ والبلدية غير المخدومة تُذكر قبل الزر.`,
        `الحدث ينطلق بعد تأكيد الخادم ولا يُعَدّ إلا مرة.`,
        `أمينة تلقّت التنبيه واتصلت وغيّرت الحالة؛ والمخزون تحرّك.`,
        `وثيقة التوصيل التجريبية خرجت ثم أُلغيت.`,
        `صفحة الشكر تعطي رقماً وساعة اتصال.`,
        `هناك من يعرف كيف يوقف الإعلان حين يصل المخزون إلى الصفر.`,
      ], after: [
        `**ثم اطرح هذه الأسئلة الثمانية على الوكالة أو المطوّر.**`,
      ], ordered: [
        `في أي لحظة تعدّون طلبية، وأين نقرأ ذلك؟`,
        `ماذا يحدث إن ضغط الزبون مرتين أو انقطعت الشبكة؟`,
        `من أين تأتي قائمة البلديات ومن يحدّثها؟`,
        `أرونا صفحة عربية أنجزتموها على هاتف.`,
        `كم تستغرق الصفحة لتظهر انطلاقاً من الإعلان؟`,
        `كيف تصل الطلبية إلى مخزوننا وشركة التوصيل؟`,
        `باسم من النطاق والكود وحسابات القياس والإعلان؟`,
        `ماذا ستفعلون في الأسبوع الثاني إن ارتفعت الاستمارات ولم يتبعها التسليم؟`,
      ] },
      { heading: 'أفضل الوكالات لإنشاء صفحة هبوط في الجزائر', body: [
        `**هذه الصفحة لا ترتّب أحداً، ولا يوجد ترتيب رسمي.** صفحة الهبوط تمس مهنتين: من يشتري الإعلان، ومن يبني الصفحة وما خلفها. للأولى انظر [وكالات التسويق الرقمي في الجزائر](${L.marketing}). وللثانية [مختارات موثّقة من وكالات إنشاء المواقع](${L.top}) و[دليل وكالات الويب](${L.agences}). ويُعرف الفريق الجيد بما يسأل عنه.`,
      ], list: [
        `**يطلب رؤية الإعلان** قبل الحديث عن الصفحة.`,
        `**يسأل كم طرداً يعود،** لا كم نقرة تصل فقط.`,
        `**لا يَعِد بنسبة.** يَعِد بأنبوب مقيس عند كل وصلة.`,
        `**يعرض صفحة عربية** مكتوبة لا مترجمة.`,
        `**يرفض العدّ التنازلي المزيف،** ويقترح تاريخاً حقيقياً.`,
        `**يقول لك متى تكفي أداة بناء بسيطة.**`,
      ] },
      { heading: `كيف تبني ${I('Symloop')} صفحة هبوط`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من ${I(100)} مشروع. تبني منصات الويب و[البرمجيات على المقاس](${L.soft}) و[تطبيقات ${I('iOS')} و${I('Android')}](${L.mobile}) وحلول ${I('SaaS')} وأنظمة الذكاء الاصطناعي. نبني الصفحة وما يوصل خلفها: الاستمارة، وجدول الطلبيات، والمخزون، وشركة التوصيل، وشاشة التأكيد، والجدول الذي يصل حتى الطرد المسلَّم. أما شراء الإعلانات فيبقى مهنة فريقك أو وكالتك، ونحن نعمل معها.`,
      ], list: [
        `**نطاق مكتوب قبل البداية:** الوعد، والفعل، والمحطة الأخيرة، والخانات، والتوصيلات.`,
        `**عرض كل أسبوعين،** تفتحه على هاتفك من رابط إعلان.`,
        `**الكود والحسابات باسمك،** بما فيها النطاق والقياس.`,
        `**تقييم ${I('5,0')} على ${I('Clutch')}،** وجواب صريح حين تكفيك أداة جاهزة.`,
      ], after: [
        `أرسل إعلاناً والعنوان الذي يقود إليه: [نقول لك عند أي وصلة يتسرب](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هي صفحة الهبوط؟', a: `هي الصفحة التي يصل إليها الناس بعد النقر على إعلان أو رابط. تحمل وعداً واحداً وفعلاً واحداً: الطلب أو طلب عرض سعر أو حجز موعد أو التسجيل. وهكذا يعرّفها ${I('Google Ads')} في معجمه، وقد أُعيدت قراءته يوم ${I(3)} ديسمبر ${I(2026)}.` },
        { q: 'ما الفرق بين صفحة الهبوط والموقع الإلكتروني؟', a: `الموقع يعرّف بالمؤسسة ويُتجوّل فيه؛ وصفحة الهبوط تتمة إعلان ولا تقترح إلا فعلاً واحداً. الموقع يجلب الزوار من ${I('Google')}، وصفحة الهبوط تستقبل من أرسلهم إعلان أو رسالة أو رمز ${I('QR')}.` },
        { q: 'كيف أصمّم صفحة هبوط بالذكاء الاصطناعي؟', a: 'أعطِ الأداة الإعلان والمنتج وأسئلة الزبائن وقائمة الخانات، ثم اطلب ثلاثة عناوين ومخططاً. تحقق من كل تعليق ورقم وضمان، وراجع العربية، واربط استمارة طلب حقيقية. الذكاء الاصطناعي يكتب مسودة أولى، ولا يعرف ما يستطيع فريقك الالتزام به.' },
        { q: `هل يمكن إنشاء صفحة هبوط بـ${I('WordPress')}؟`, a: 'نعم، خاصة إن كان موقعك هناك ومعه من يصونه. خذ قالباً دون قائمة، وقلّل الإضافات، وراقب الوزن على الهاتف، وتأكد أن الطلبية تصل إلى جدول متابَع لا إلى بريد فقط.' },
        { q: 'هل تكفي صفحة هبوط مجانية للبيع؟', a: 'لتجربة وعد، نعم في أحيان كثيرة. انظر ما يحتفظ به العرض المجاني: العنوان، والعلامة الظاهرة، وعدد الاستمارات، وتصدير البيانات. وحين تُنسخ الطلبيات باليد أو تظهر العربية معطوبة، فقد حان وقت التغيير.' },
        { q: 'صفحة هبوط بالعربية أم بالفرنسية؟', a: `بلغة الإعلان، ولغة واحدة لكل إعلان. عُدّ لغة آخر مئة رسالة وصلتك لتعرف من أين تبدأ. الصفحة العربية تحمل ${I('dir="rtl"')} على وسم ${I('html')}، وتحتفظ بالأرقام ${I('0 1 2 3')}، وتُكتب ولا تُترجم.` },
        { q: 'كم خانة في استمارة طلب يُدفع عند الاستلام؟', a: 'خمس تكفي عموماً: الاسم الكامل، والهاتف، والولاية، والبلدية، والعنوان أو المَعلم، مع الكمية واللون بأزرار. والباقي يُسأل بالهاتف أو لا يُسأل.' },
        { q: 'استمارة أم واتساب لاستقبال الطلبيات؟', a: 'الاستمارة لمنتج بسيط سعره ظاهر، لأن الطلبية تصل مرتبة. وواتساب حين يلزم النصح، برسالة معبأة تحمل المنتج ورمز الإعلان. واحتفظ بزر رئيسي واحد.' },
        { q: 'كيف أعرف أن صفحة الهبوط تنجح؟', a: 'عُدّ عند كل مرحلة: النقرات، والصفحات المفتوحة، والاستمارات المبدوءة، والمرسلة، والطلبيات المؤكدة، والطرود المسلّمة المدفوعة. الرقم الأخير هو الحاسم. ومع طلبيات قليلة أصلح ما هو معطّل بدل مقارنة نسختين.' },
        { q: 'أي وكالة أختار لإنشاء صفحة هبوط في الجزائر؟', a: `لا يوجد ترتيب رسمي. اختر الفريق الذي يسأل عن الإعلان والطرود العائدة وما يجب توصيله. و${I('Symloop')}، في الجزائر العاصمة وسطيف، سلّمت أكثر من ${I(100)} مشروع، وتكتب النطاق قبل البداية، وتقدم عرضاً كل أسبوعين، وتترك الكود والحسابات باسم الزبون.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'الإعلان يبدأ الجملة، وعلى الصفحة أن تُكملها.' },
      { after: 11, text: 'نسخة ترسل استمارات أكثر وتسلّم طروداً أقل نسخة خاسرة.' },
    ],
    cta: { eyebrow: 'إعلانك وصفحتك وطردك', title: 'لنجد الوصلة التي تتسرب', body: `أرسل إلينا إعلاناً والعنوان الذي يقود إليه وما تعدّه اليوم. هذا يكفي لنقول هل تُصلَح الصفحة أم الاستمارة أم الاتصال أم ما خلفها. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/agences-communication-constantine-setif-annaba-tizi-ouzou/', kind: 'قائمة', name: 'وكالات الاتصال في قسنطينة وسطيف وعنابة وتيزي وزو: القائمة الموثقة' },
      { href: '/agences-communication-oran/', kind: 'قائمة', name: 'وكالات الاتصال في وهران: القائمة الموثقة' },
      { href: L.ecommerce, kind: 'متجر', name: 'إنشاء موقع تجارة إلكترونية في الجزائر' },
      { href: L.annulees, kind: 'تأكيد', name: 'الطلبيات الملغاة عند التسليم' },
      { href: L.livrer, kind: 'توصيل', name: 'التسليم دون عنوان' },
      { href: L.vitrine, kind: 'فهم', name: 'موقع لا يجلب أي طلب' },
      { href: L.saas, kind: 'إطلاق', name: `تجربة فكرة ${I('SaaS')}` },
      { href: L.marketing, kind: 'دليل', name: 'وكالات التسويق الرقمي في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لننظر إلى صفحتك معاً' },
    ] },
  },
};

const KEYWORDS = "landing page, landing page algérie, créer une landing page, créer une landing page gratuite, landing page exemple, landing page template, landing page en arabe, landing page builder, landing page ai, landing page avec l'ia, landing page wordpress, landing page canva, landing page shopify, page de vente, page de capture, page d'atterrissage, page de vente paiement à la livraison, bon de commande en ligne, landing page algeria, create a landing page, landing page agency algeria, cash on delivery landing page, sales page algeria, صفحة هبوط, تصميم صفحة هبوط, صفحة هبوط احترافية, صفحة هبوط بالذكاء الاصطناعي, صفحة هبوط منتج, صفحة هبوط جاهزة, صفحة هبوط html, صفحة هبوط الجزائر, صفحة بيع, agence landing page algérie, Symloop, Alger, Sétif";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
