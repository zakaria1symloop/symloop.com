import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/carte-de-visite-numerique-algerie-2027-carte-nfc-qr-code-application-equipe-commerciale.mjs';

const SLUG = 'carte-de-visite-numerique-algerie-2027-carte-nfc-qr-code-application-equipe-commerciale';
const FIGURES = ['album', 'tri', 'loupe', 'retour', 'bande'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  saas: '/developpement-saas-algerie/',
  web: '/top-agences-creation-site-web-algerie/',
  crmlist: '/logiciels-crm-algerie/',
  free: '/freelance-algerie/',
  crm: '/blog/logiciel-crm-algerie-2027-portefeuille-clients-pipeline-relances-devis-prevision-commerciaux/',
  event: '/blog/logiciel-gestion-evenement-algerie-2027-inscriptions-badges-check-in-salon-congres-conference/',
  fidelite: '/blog/programme-de-fidelite-algerie-2027-cafe-fast-food-chaine-application-points-caisse-relance/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  prevente: '/blog/prevente-commerciaux-terrain-distributeur-algerie-2027-application-tournee-commande-recouvrement/',
  saasblog: '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/',
  unique: '/blog/un-seul-client-pas-trois-fichier-client-unique-application-algerie-2027-comptoir-whatsapp-boutique-telephone-comme-cle-fusion/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  lire: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  offline: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  forum: 'https://nfc-forum.org/learn/nfc-technology/',
  apple: 'https://developer.apple.com/documentation/corenfc/adding-support-for-background-tag-reading',
  android: 'https://developer.android.com/develop/connectivity/nfc/nfc',
  qr: 'https://www.qrcode.com/en/about/version.html',
  nxp: 'https://www.nxp.com/docs/en/data-sheet/NTAG213_215_216.pdf',
  ncsc: 'https://www.bacs.admin.ch/en/25super-2-en',
  awallet: 'https://developer.apple.com/wallet/',
  gwallet: 'https://developers.google.com/wallet/generic',
};

const CONTENT = {
  fr: {
    kind: 'Cartes de visite, puce et QR code · Équipes commerciales, imprimeurs, fondateurs · Algérie · 2027',
    title: 'Carte de visite numérique en Algérie (2027) : carte NFC, QR code et application pour l’équipe commerciale',
    dek: 'Une lettre sans adresse au dos ne reçoit pas de réponse. Voici comment construire une carte de visite numérique pour toute une équipe : la puce, le code, l’adresse à vous, la page, et surtout le contact qui revient.',
    publishedAt: 'Décembre 2026', readTime: '32 min de lecture', author: 'Symloop', about: ['Carte de visite numérique', 'Carte de visite NFC', 'Carte de visite digitale', 'Carte de visite QR code', 'Carte de visite NFC Algérie', 'Carte de visite professionnelle', 'Application carte de visite', 'NDEF', 'Suivi commercial après un salon'],
    intro: [
      `**Une carte de visite numérique, c’est une petite adresse que l’on donne d’un geste, et qui ouvre une page toujours à jour.** Avec une puce, avec un QR code, ou en toutes lettres.`,
      `Vous dirigez une équipe qui distribue des cartes. Ou vous rentrez d’un salon avec des poches pleines et aucun suivi. Ou vous voulez vendre une application de carte de visite à d’autres entreprises. Ou vous imprimez déjà des cartes à puce, et il vous manque le logiciel derrière. Ou l’on vous demande, à l’informatique : « On peut le faire nous-mêmes ? » Cette page est pour vous.`,
      `**Une précision, une seule fois.** L’entreprise, le salon, les changements, les rencontres et tous les comptes qui suivent sont des exemples construits. Une seule figure est un vrai calcul, celle du QR code, et elle le dit. Les pages officielles citées ont été lues le 28 décembre 2026. Les coordonnées d’une personne ont leurs règles : pour elles, demandez à un professionnel, cette page n’en résume aucune.`,
    ],
    sections: [
      { heading: 'Un lundi à Alger, après trois jours de salon', body: [
        `La scène est inventée. Une entreprise de 30 personnes rentre d’un salon. Deux boîtes de cartes ont été distribuées. À qui ? Personne ne sait le dire.`,
        `Au bureau, quelqu’un vide sa veste : une poignée de cartes reçues, et quatre conversations en mémoire. Une autre personne de l’équipe a changé de numéro depuis l’impression. À Oran, un acheteur compose ce numéro. Il n’est plus en service. Alors on commande des cartes à puce, plus belles. Au salon suivant, même résultat.`,
      ], after: [
        `Ouvrez plutôt l’album d’un collectionneur de timbres. Un timbre est minuscule. Il emmène une lettre très loin. Mais si l’adresse au dos est fausse, la réponse ne revient jamais.`,
        `D’où quatre idées. La carte, la puce ou le code n’est que le timbre : la lettre, c’est la page. Le code contient une adresse que vous contrôlez, pas les détails, parce que les détails changent et que la carte est déjà dans la poche de quelqu’un. On donne plusieurs chemins, car aucun ne marche avec tout le monde. **Et la note écrite dans la minute vaut plus que la carte.**`,
      ] },
      { heading: 'Avez-vous besoin d’une application ? Peut-être pas', body: [
        `Selon votre place, commencez ici.`,
      ], list: [
        `**Vous gérez les cartes d’une équipe :** lisez « Trente cartes et vingt-quatre mois », puis « Côté bureau ».`,
        `**Vous rentrez d’un salon sans suivi :** allez droit à « Le chemin du retour », puis à la note.`,
        `**Vous voulez en faire un service :** la partie des fondateurs est plus bas, après les portefeuilles du téléphone.`,
        `**Vous vendez des cartes à puce :** les parties sur la puce, l’adresse et les départs vous concernent d’abord.`,
        `**Vous êtes à l’informatique :** le vocabulaire et les étapes sont vers la fin.`,
      ], after: [
        `**Vous êtes une seule personne, et vous voulez une carte sans rien payer ?** Vous n’avez besoin ni de nous, ni d’une application. Ouvrez votre propre fiche dans les contacts du téléphone, et partagez-la : l’autre l’enregistre. Ou faites une page simple avec votre nom, votre métier et un numéro, puis un QR code qui l’ouvre. Essayez-le sur deux téléphones. C’est suffisant.`,
        `**Vous cherchez des cartes imprimées ?** Voyez un imprimeur. Un seul conseil : n’imprimez que ce qui change peu, le nom, l’entreprise, une adresse courte et le numéro du standard. Votre carte de visite professionnelle restera juste plus longtemps.`,
      ] },
      { heading: 'Quatre pièces, et l’on en oublie une', body: [
        `« Carte de visite digitale », « carte de visite NFC », « carte de visite QR code », « application carte de visite » : les mots changent, les pièces sont les mêmes.`,
      ], preOrdered: [
        `**L’objet.** Une carte en papier ou en plastique, avec ou sans puce, avec un code imprimé. Ou simplement l’écran du téléphone.`,
        `**L’adresse.** Quelques lettres, dans la puce et dans le code. Elle ne change jamais.`,
        `**La page.** Le nom, la fonction, le bouton pour appeler, le document. Elle change quand il le faut.`,
        `**Le retour.** Le nom de la personne rencontrée, ce qu’elle cherche, et ce que vous avez promis. C’est la pièce oubliée.`,
      ], after: [
        `Les trois premières donnent votre contact à quelqu’un. La quatrième vous donne le sien. **Une carte sans retour, même avec une puce, reste une carte donnée sans suite.**`,
      ] },
      { heading: 'Six équipes, six gestes différents', body: [
        `Le même outil ne sert pas de la même façon. Trouvez votre ligne : le geste qui compte, ce que l’on craint, ce qui tue le projet.`,
      ], preOrdered: [
        `**L’équipe commerciale sur les salons.** Le geste : donner, puis noter une phrase avant la personne suivante. La crainte : perdre le bon contact au milieu des autres. Ce qui tue le projet : un formulaire de dix champs, debout, dans le bruit.`,
        `**Les représentants, dans l’immobilier ou auprès des cabinets médicaux.** Le geste : laisser une carte à quelqu’un d’occupé. La crainte : être oublié avant le soir. Ce qui tue le projet : une page qui parle de l’entreprise et pas de la visite.`,
        `**L’entreprise à plusieurs agences.** Le geste : envoyer vers la bonne agence. La crainte : une adresse périmée sur cent cartes. Ce qui tue le projet : chaque agence qui fait ses cartes de son côté.`,
        `**Les artisans qui travaillent chez le client.** Le geste : laisser une carte sur le tableau électrique ou la chaudière, et être rappelé un an après. La crainte : le numéro qui a changé entre-temps. Ce qui tue le projet : une page lourde dans une cave sans réseau.`,
        `**Le groupe avec plusieurs marques.** Le geste : une personne, deux casquettes, deux pages. La crainte : mélanger les images. Ce qui tue le projet : un seul modèle imposé à toutes les marques.`,
        `**La fondatrice ou le fondateur d’un service.** Le geste : ouvrir un compte à une entreprise et la laisser faire. La crainte : dépendre d’une seule grosse cliente. Ce qui tue le projet : vendre des cartes et oublier le retour.`,
      ], after: [
        `Pour des commerciaux qui passent des commandes en tournée, il faut un autre outil : voyez [la prévente sur le terrain](${L.prevente}). **Ici, on parle du premier contact, pas de la commande.**`,
      ] },
      { heading: 'Trente cartes et vingt-quatre mois', body: [
        `Prenons une équipe d’exemple : 30 personnes, 30 jeux de cartes imprimés le même jour. Puis la vie passe. Nous avons écrit une liste fixe de 26 changements sur 24 mois : 8 numéros, 6 fonctions, 1 adresse e-mail, 4 départs, 4 arrivées, une agence de 6 personnes qui déménage le dixième mois, le site qui change d’adresse le dix-huitième, et le siège qui déménage à la fin.`,
        `Un timbre par personne. Une carte est fausse dès qu’une ligne ne l’est plus vraie. **Avancez les mois.**`,
      ], visual: 'album', after: [
        `Après 6 mois, 6 cartes sont fausses et 24 sont justes. Après 12 mois, 16 sont fausses. Au dix-huitième mois, le site change d’adresse, et les 30 sont fausses le même jour. À la fin, quatre personnes arrivées depuis l’impression n’ont toujours pas de carte.`,
        `Sur la page, les mêmes changements demandent 7 corrections en 6 mois, et 26 en 24 mois. Chacune se fait une fois, au même endroit, et vaut pour les cartes déjà données. Votre liste sera différente. Écrivez-la : elle prend une demi-page, et elle décide du projet mieux qu’une démonstration.`,
      ] },
      { heading: 'Cinq façons de la donner, huit rencontres', body: [
        `Voici huit rencontres d’exemple. Notre règle est stricte : on compte un contact si l’autre personne a sous les yeux un nom et un moyen de répondre avant de quitter les lieux. **Cochez, décochez.**`,
      ], list: [
        `**La puce à toucher** sert au téléphone récent, et aussi quand votre téléphone est éteint : la puce est dans la carte. Elle ne sert ni sans lecteur NFC, ni en visio, ni, dans notre exemple, avec une finition en métal.`,
        `**Le QR code,** sur la carte ou à l’écran, sert à tous ceux qui ont un appareil photo et du réseau. Il passe même à travers un appel en visio.`,
        `**L’adresse courte imprimée** se tape, et se dicte en visio. Sans réseau, elle n’ouvre rien sur le moment.`,
        `**La fiche contact envoyée** part de votre téléphone par message. Il lui faut donc du réseau, et de la batterie chez vous.`,
        `**Le nom et le numéro à l’encre** marchent sans réseau, et avec une personne qui n’ouvre aucun lien d’un inconnu. En visio, la carte reste de votre côté de l’écran.`,
        `**La huitième personne ne souhaite rien échanger.** Aucune façon ne la « gagne ». On dit merci, et l’on range sa carte.`,
      ], visual: 'tri', after: [
        `La puce seule sert 2 rencontres sur 8. La puce et le code, 5. Le code et l’encre, 7. Et les cinq façons ensemble, toujours 7.`,
        `Lisez bien : dans cet exemple, la puce n’ajoute personne quand le code est là. Elle ajoute de l’aisance, un geste joli et rapide. C’est une bonne raison de la vouloir, à condition de ne pas compter sur elle seule. **Le duo solide, c’est un code et un peu d’encre.**`,
      ] },
      { heading: 'La puce NFC, avec des mots simples', body: [
        `Une carte de visite NFC contient une puce et une antenne fine, cachées dans l’épaisseur. Voici ce qu’il faut en savoir avant de commander.`,
      ], list: [
        `**Elle n’a pas de pile.** Le téléphone lui prête un peu d’énergie le temps de lire. Le NFC Forum parle d’une portée typique [allant jusqu’à 2 cm](${L.forum}) : on touche, on ne survole pas.`,
        `**Côté iPhone,** Apple indique que [la lecture sans application existe à partir de l’iPhone XS, quand l’iPhone est en cours d’utilisation](${L.apple}). Une notification s’affiche, il faut la toucher. La page cite aussi des cas où cela ne marche pas : l’appareil photo ouvert, le mode avion, Wallet en cours d’utilisation.`,
        `**Côté Android,** la documentation dit qu’en règle générale le téléphone cherche les puces [quand l’écran est déverrouillé, sauf si le NFC est coupé dans les réglages](${L.android}). Et certains téléphones n’ont pas de lecteur du tout.`,
        `**Le métal peut gêner.** Dans notre exemple, la carte à finition métal ne se lit pas. La vôtre se lira peut-être : essayez un exemplaire dans votre finition, puis posé sur une table en métal, avant d’en commander deux cents.`,
        `**L’antenne a une place.** Rien ne la montre de l’extérieur. Imprimez un petit repère, « touchez ici », et essayez avec l’autre personne : elle ne sait peut-être pas où est le lecteur de son propre téléphone.`,
      ], after: [
        `Et si rien ne se passe ? On ne recommence pas cinq fois devant un client. On retourne la carte, et on montre le code. **Une carte de visite NFC sans QR code au dos, en Algérie ou ailleurs, met votre équipe dans l’embarras au premier téléphone ancien.**`,
      ] },
      { heading: 'Le QR code : court, contrasté, assez grand', body: [
        `Voici le vrai calcul de cette page. Un QR code grandit par paliers, appelés versions. Plus on y met de caractères, plus il a de carrés. Imprimé à la même taille, chaque carré devient plus petit.`,
        `Nous prenons [la table officielle des capacités](${L.qr}), correction M, mode octet, et un code de 20 mm de large, sans compter la marge blanche. **Ajoutez des caractères.** On suppose des lettres simples : une lettre arabe ou accentuée prend plus d’un octet.`,
      ], visual: 'loupe', after: [
        `Avec 30 caractères, une adresse courte, le code a 29 carrés de côté, et chacun mesure 0,69 mm. Avec 250 caractères, une fiche contact entière, il en a 61, et chacun mesure 0,33 mm. Avec 300 caractères, on descend à 0,29 mm. Une adresse courte donne de gros carrés. Une fiche entière donne de la poussière.`,
        `Pour la puce, prenons un modèle dont la fiche technique annonce [144 octets pour l’utilisateur](${L.nxp}). Nous comptons 13 octets d’emballage : 5 déjà écrits par le fabricant, 8 autour du texte. Il reste 131 places. Un texte de 130 caractères tient. Un texte de 140 ne tient plus.`,
      ], ordered: [
        `**Du foncé sur du clair,** jamais l’inverse, jamais sur une photo.`,
        `**Une marge blanche tout autour,** même si elle dérange la maquette.`,
        `**Pas de logo au milieu avant d’avoir essayé** sur dix téléphones.`,
        `**Une ligne en toutes lettres à côté du code :** l’adresse courte, pour ceux qui préfèrent la lire avant d’ouvrir.`,
      ] },
      { heading: 'Ce qui entre dans la puce, et ce qui n’y entre pas', body: [
        `La tentation est de tout y mettre : nom, fonction, trois numéros, adresse. La carte marcherait alors sans réseau. C’est vrai. Mais elle ne se corrigerait plus.`,
      ], list: [
        `**On y met une seule chose :** l’adresse courte, en https.`,
        `**On n’y met pas** le numéro personnel, la fonction, un mot de passe, ni le nom du salon.`,
        `**Un code par carte, pas seulement par personne.** Si une carte se perd, on coupe celle-là, et les autres continuent.`,
        `**La même adresse dans la puce et dans le QR code,** avec un petit signe qui dit d’où vient la visite. Rien sur la personne.`,
        `**Puis on verrouille la puce.** Sinon, n’importe quel téléphone équipé pourrait y écrire une autre adresse. La fiche technique du fabricant décrit un [verrouillage en lecture seule, irréversible](${L.nxp}). Vérifiez donc l’adresse avant, pas après.`,
      ], after: [
        `**Et le cas où il faut quand même les détails ?** Une équipe qui travaille toujours sans réseau peut imprimer un second code, avec un nom et un numéro de standard, et rien d’autre. Ce qui change peu peut vivre dans le code.`,
      ] },
      { heading: 'Une adresse à vous, courte, qui survit aux départs', body: [
        `Si l’adresse gravée dans vos cartes appartient à quelqu’un d’autre, vos cartes aussi. Le jour où ce service change ses conditions ou ferme, vous ne pouvez rien corriger.`,
      ], list: [
        `**Sur votre domaine.** Par exemple « societe.example/c/7k2p ». Avec https:// devant, cela fait 30 caractères.`,
        `**Sans le nom de la personne.** Quand Karim s’en va, « /c/7k2p » peut mener à la personne qui reprend son secteur. « /karim » raconte une histoire finie.`,
        `**Facile à dicter.** Pas de « l » et de « 1 » qui se ressemblent, pas de majuscules obligatoires.`,
        `**Impossible à deviner à la suite.** Si 7k2p existe, 7k2q ne doit pas ouvrir la fiche suivante. Sinon, quelqu’un copie toute votre équipe en une soirée.`,
        `**Une adresse n’est jamais réutilisée** pour une autre affaire. Une carte de 2027 peut sortir d’un tiroir en 2031.`,
      ], after: [
        `Tout repose alors sur un domaine renouvelé. Qui le paie ? À quel nom ? Qui reçoit le rappel si cette personne est partie ? La réponse est dans [nom de domaine et hébergement](${L.domaine}). **Écrivez deux noms dans l’agenda, pas un.**`,
      ] },
      { heading: 'Le jour où quelque chose change', body: [
        `Deux cartes d’exemple, à la même personne. La carte A porte les détails dans sa puce et dans son code. La carte B porte une adresse à vous. Sur les deux, l’encre ne dit que le nom de la personne et celui de l’entreprise. **Choisissez ce qui arrive.**`,
      ], visual: 'retour', after: [
        `Le numéro change : A mène à une ligne où personne ne décroche, et personne ne peut la corriger. B se corrige au bureau, et rien n’est à réimprimer. La personne s’en va : A continue de donner son numéro, B donne le nom de celle qui prend la suite. La carte est perdue : A reste lisible par qui la trouve, B affiche « carte désactivée ».`,
        `B n’est pas parfaite, et il faut le savoir avant. Si l’entreprise change de nom, l’encre est fausse des deux côtés, et les 30 jeux de cartes sont à refaire. Si l’abonnement au service s’arrête, A ne remarque rien, et B attend que le domaine soit dirigé vers une autre page. Si le domaine n’est pas renouvelé, toutes les cartes B se taisent le même jour, alors que A parle encore. Si personne ne peut le récupérer, 30 jeux de cartes sont à refaire. Enfin, sans réseau, la page de B ne s’ouvre pas.`,
        `**On choisit donc B, avec trois précautions :** le domaine au nom de l’entreprise, un renouvellement surveillé par deux personnes, et un nom avec un numéro de standard imprimés à l’encre.`,
      ] },
      { heading: 'La page : ce que l’on voit sans faire défiler', body: [
        `Quelqu’un est debout, le téléphone dans une main, un café dans l’autre. Votre page a quelques secondes.`,
      ], preOrdered: [
        `**Un visage ou un logo, un nom, une fonction claire.** « Responsable des ventes, région Est » aide plus qu’un titre en anglais.`,
        `**Un seul grand bouton.** Celui qui sert votre métier : « Enregistrer le contact », ou « Laisser mes coordonnées ».`,
        `**Trois petits ensuite :** appeler, écrire sur WhatsApp, itinéraire.`,
        `**Un document, un seul :** le catalogue, la fiche technique, les horaires. Avec son poids écrit à côté.`,
        `**Une phrase qui rappelle la rencontre :** « Nous nous sommes vus au salon. Voici ce dont nous avons parlé. »`,
      ], after: [
        `« Enregistrer le contact » ouvre la fiche dans le carnet du téléphone, avec le bon nom et le bon numéro. Vérifiez-la sur plusieurs appareils : un champ peut s’afficher autrement d’un carnet à l’autre.`,
        `**Et une page légère, très légère.** Dans une salle pleine, le réseau est partagé par tout le monde. Une petite photo, pas de vidéo, pas de police à télécharger, et le texte d’abord. Pour le site de l’entreprise lui-même, voyez [le site vitrine](${L.vitrine}) : la carte y mène, elle ne le remplace pas.`,
      ] },
      { heading: 'Trois langues, et un nom à deux orthographes', body: [
        `Au même salon, on vous parle français, arabe et anglais dans la même heure.`,
      ], list: [
        `**La page suit la langue du téléphone,** et laisse changer d’un geste, sans chercher.`,
        `**Le nom s’écrit deux fois :** Yacine Benali, ياسين بن علي. Dans la fiche enregistrée aussi, pour que l’on vous retrouve en cherchant dans l’une ou l’autre écriture.`,
        `**La fonction se traduit avec soin.** « Chargé d’affaires » n’a pas d’équivalent mot à mot. Demandez à la personne concernée.`,
        `**Le numéro commence par +213,** dans toutes les langues. Un contact étranger doit pouvoir appeler sans réfléchir.`,
        `**L’adresse aussi a deux formes :** celle que l’on écrit, et celle que l’on dit à un chauffeur.`,
      ], after: [
        `Le sens de lecture, les chiffres et les dates ont leur page : [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'Ce que l’on ne publie pas', body: [
        `Une carte en papier va dans une poche. Une page peut être copiée mille fois. La liste n’est donc pas la même.`,
      ], list: [
        `**Le numéro personnel.** Le numéro professionnel, ou le standard, suffit.`,
        `**L’adresse du domicile,** même « juste pour l’itinéraire ».`,
        `**Une photo sans l’accord de la personne.** Et si elle change d’avis, la photo part le jour même.`,
        `**Les horaires de présence.** « Absente jusqu’au 15 » apprend trop de choses à trop de monde.`,
        `**L’organigramme.** Une page par personne, sans liste publique de toute l’équipe.`,
        `**Les données des visiteurs.** Leurs coordonnées ne s’affichent jamais sur une page ouverte.`,
      ], after: [
        `Chaque membre de l’équipe devrait voir sa page telle qu’un inconnu la voit, avant qu’elle ne soit ouverte. **Demandez l’accord de la personne, pas seulement celui de son responsable.** Pour les règles qui s’appliquent aux données, un professionnel vous dira ce qu’il faut faire.`,
      ] },
      { heading: 'Le chemin du retour', body: [
        `Voici l’adresse au dos de l’enveloppe. La personne vient d’ouvrir votre page. Elle peut, dans le même geste, vous laisser la sienne.`,
      ], preOrdered: [
        `**Deux ou trois champs.** Un nom, un numéro ou un e-mail, et si elle le veut, ce qu’elle cherche. Rien d’autre.`,
        `**Une phrase claire au-dessus du bouton.** « Samia vous écrira cette semaine, au sujet du devis. Rien d’autre. » On sait qui, quand, et pourquoi.`,
        `**Une réponse tout de suite :** le document promis, et le nom de la personne qui va écrire.`,
        `**Une sortie.** « Effacer mes coordonnées », dans ce message même.`,
        `**Et le cas sans réseau :** votre équipe note à la main dans son téléphone, et l’envoi se fait plus tard. Voyez [travailler hors ligne](${L.offline}).`,
      ], after: [
        `Ne forcez jamais. La page s’ouvre en entier sans que l’on ait laissé quoi que ce soit. **Une personne qui donne son numéro parce qu’elle attend quelque chose de vous n’a pas besoin d’être poursuivie. Il suffit de tenir la promesse.**`,
      ] },
      { heading: 'La note écrite dans la minute', body: [
        `Une journée d’exemple : 24 rencontres. Notre hypothèse est simple. À chaque pause, on se rappelle bien les trois dernières conversations. Les précédentes sont devenues un nom sur une carte. Et l’on écrit une dernière fois en fin de journée. **Combien de rencontres laissez-vous passer entre deux notes ?**`,
      ], visual: 'bande', after: [
        `Une note toutes les 6 rencontres : 12 suites écrites, 12 noms seuls, 4 pauses. Une note toutes les 3 : 24 suites, aucun nom seul, 8 pauses. Écrire après chaque rencontre donne aussi 24 suites, mais avec 24 pauses. Une note toutes les 12 : 6 suites seulement.`,
        `Ce petit calcul laisse beaucoup de choses de côté. Une conversation marquante reste en tête. Une autre s’efface en trois minutes. La fatigue de l’après-midi n’y est pas, ni la qualité de la phrase. Il dit une seule chose : trouvez votre rythme, puis tenez-le.`,
      ], ordered: [
        `**Une phrase, pas un rapport.** « Veut un devis pour deux sites, à rappeler mardi, parle arabe. »`,
        `**À la voix si l’on préfère.** Dix secondes en marchant, transcrites ensuite, puis relues.`,
        `**Toujours une suite et une date.** « Intéressé » n’est pas une suite.`,
        `**Une minute protégée.** La personne à côté prend le visiteur suivant. Cela s’organise avant le salon.`,
      ] },
      { heading: 'De la carte au suivi', body: [
        `La rencontre est notée. Où va-t-elle ? Dans une seule ligne, au même endroit que vos autres clients. Ce n’est pas le sujet de cette page, mais le raccord doit être propre.`,
      ], list: [
        `**La source, toujours :** quel salon, quel jour, quelle carte, quelle personne de l’équipe.`,
        `**Pas de doublon.** Le même acheteur a parlé à deux collègues. Une ligne, deux notes. Le sujet entier est dans [le fichier client unique](${L.unique}).`,
        `**Un rappel avec un nom.** « Mardi, Samia rappelle. » Un rappel pour « l’équipe » n’est lu par personne.`,
        `**Un état simple :** à rappeler, fait, rendez-vous pris, pas maintenant.`,
        `**Un tri le lendemain matin,** vingt minutes, tous ensemble. Qui prend qui ? Qui remercie-t-on simplement ?`,
      ], after: [
        `Le reste, les devis, les relances, la prévision, c’est le travail du CRM : voyez [le logiciel CRM](${L.crm}). S’il existe déjà chez vous, la carte y écrit. Elle n’en crée pas un second. Et pour les inscriptions et les badges d’un événement que vous organisez, c’est encore autre chose : [la gestion d’un événement](${L.event}).`,
      ] },
      { heading: 'Les cartes en papier que vous recevez', body: [
        `Vous donnerez du numérique, et vous recevrez encore du papier. Très bien. Une photo, et l’IA propose les champs.`,
      ], list: [
        `**Ce qu’elle sait faire :** lire un nom, un numéro, un e-mail imprimés, et les ranger dans les bonnes cases. Avec quelle précision, sur des cartes en deux langues ? Mesurez-le avec cinquante de vos propres cartes.`,
        `**Ce qu’elle peut rater :** un chiffre sous un reflet, une écriture décorative, deux numéros dont un seul est le bon.`,
        `**Ce qu’on lui interdit :** compléter un chiffre qui manque, deviner une fonction, choisir une civilité, chercher la personne ailleurs. Une case vide reste vide.`,
        `**Ce que fait une personne :** comparer la photo et les champs, côte à côte, puis valider.`,
        `**Ce que l’on garde :** la fiche. La photo de la carte peut s’effacer après la vérification.`,
      ], after: [
        `Le principe est le même que pour une facture ou un bon de commande : [lire une pièce par IA, avec contrôle](${L.lire}). Et si vous préférez que rien ne sorte de chez vous, un modèle privé peut tourner sur vos serveurs : c’est une des façons de [construire avec l’IA](${L.ai}).`,
      ] },
      { heading: 'Côté bureau : arrivées, départs, cartes perdues', body: [
        `Pour une équipe, la carte est un petit outil d’administration. La personne qui la gère n’est pas développeuse, et ne doit pas en avoir besoin.`,
      ], list: [
        `**Une arrivée.** On remplit une fiche, on choisit l’agence, la page existe. Sans développeur. La personne a un code à montrer sur son téléphone dès le premier jour, en attendant l’imprimeur.`,
        `**Un modèle unique,** et des champs libres bien choisis. La charte tient, sans que quelqu’un refasse trente maquettes.`,
        `**Un départ.** La page dit simplement qui prend la suite, avec un numéro qui répond. Elle ne commente pas le départ.`,
        `**Une carte perdue.** On la désactive, et on en associe une neuve à la même personne.`,
        `**Un changement pour tous :** une adresse d’agence, un numéro de standard. On corrige une ligne, toutes les pages suivent.`,
        `**Les droits.** Chacun modifie sa photo et ses langues. Le bureau modifie la fonction et l’agence. Le journal garde qui a changé quoi : voyez [les rôles et les droits](${L.roles}).`,
      ], after: [
        `Dans une entreprise qui a déjà un annuaire du personnel, la carte doit le lire, pas le recopier. **Une personne désactivée dans l’annuaire ne devrait plus pouvoir modifier sa page le soir même.**`,
      ] },
      { heading: 'Mesurer sans surveiller', body: [
        `« 340 visites ! » Et alors ? Une visite n’est pas une personne. Le même acheteur ouvre la page trois fois, et un robot l’ouvre aussi.`,
      ], list: [
        `**Contacts revenus :** des personnes qui ont laissé leur nom, ou que l’équipe a notées.`,
        `**Suites écrites,** avec une date.`,
        `**Suites faites à temps.** C’est ici que l’on gagne ou que l’on perd.`,
        `**Rendez-vous obtenus,** par salon et par source.`,
        `**Pages jamais ouvertes.** Une carte que personne ne touche est peut-être mal placée, ou jamais donnée.`,
        `**Erreurs :** adresse introuvable, page trop lente, carte désactivée encore en circulation.`,
      ], after: [
        `Ne cherchez pas à savoir où marche la personne, ni à la reconnaître sur un autre site. Rien de caché : ce que vous comptez, vous devriez pouvoir l’écrire en bas de la page. **Et méfiez-vous des phrases du genre « tant de cartes finissent à la poubelle ». Nous n’avons pas trouvé de source solide, nous n’en citons donc aucune.**`,
      ] },
      { heading: 'Toucher, scanner, sans se faire avoir', body: [
        `Une carte ouvre un lien. C’est donc une question de confiance, dans les deux sens.`,
      ], list: [
        `**La puce est verrouillée** avant d’être distribuée. On l’essaie : une tentative d’écriture doit échouer.`,
        `**Le code peut être recouvert.** L’office suisse de la cybersécurité décrit des codes frauduleux [collés sur ceux des parcmètres, et conseille de passer le doigt pour sentir un autocollant](${L.ncsc}). Sur votre stand, regardez vos propres affiches chaque matin.`,
        `**L’adresse se lit.** Votre domaine, en https, et rien d’autre. Le même office recommande de vérifier l’adresse affichée avant d’ouvrir. Une adresse étrangère à votre nom fait hésiter, à raison.`,
        `**Ni mot de passe, ni paiement, ni pièce d’identité** sur cette page. Jamais. Et dites-le dessus.`,
        `**L’accès du bureau est protégé** par une double vérification. Celui qui modifie vos cartes peut envoyer tous vos clients ailleurs.`,
        `**Les formulaires reçoivent du bruit.** Une limite de nombre et un contrôle discret suffisent. Pas d’images à déchiffrer, debout, dans un couloir.`,
      ], after: [
        `Un dernier point, plus humain. **Si votre équipe entend « je ne scanne rien », elle répond « bien sûr », et tend la carte avec le numéro écrit dessus.**`,
      ] },
      { heading: 'Dans le portefeuille du téléphone', body: [
        `Apple Wallet et Google Wallet gardent des billets et des cartes de fidélité. Peuvent-ils garder votre carte de visite ?`,
      ], list: [
        `**Apple Wallet** accepte, en plus des billets et des cartes de magasin, [tout autre type de laissez-passer](${L.awallet}), comme une carte de membre ou un reçu de retrait.`,
        `**Google Wallet** propose un [laissez-passer générique, pour les usages qui n’entrent dans aucune autre catégorie](${L.gwallet}), avec des champs que vous nommez. Pour des informations personnelles sensibles, la page renvoie à un type privé, réservé à des usages approuvés d’avance. Posez la question avant de construire.`,
        `**À quoi cela sert :** la personne de votre équipe retrouve son QR code en un geste, même sans chercher l’application.`,
        `**À quoi cela ne sert pas :** l’autre personne, elle, ouvre toujours une page. Et le retour passe toujours par vous.`,
      ], after: [
        `Il faut un compte chez Google, et un chez Apple, au nom de votre entreprise. **C’est un joli plus pour la deuxième version, pas un point de départ.** Si vous pensiez à des points et à des récompenses, c’est [le programme de fidélité](${L.fidelite}).`,
      ] },
      { heading: 'Service tout prêt, petite page, ou application', body: [
        `Trois réponses honnêtes. La bonne dépend de votre équipe, pas de notre métier.`,
      ], preOrdered: [
        `**Un service tout prêt suffit** pour quelques personnes, peu de changements, et aucun lien avec vos outils. Avant de signer, posez deux questions : l’adresse gravée dans la carte est-elle sur votre domaine ? Et comment récupérez-vous vos contacts le jour où vous partez ?`,
        `**Une petite section de votre site suffit** pour une équipe stable. Une page par personne, un modèle, un formulaire de retour qui arrive au bon endroit. La personne qui tient votre site peut la faire.`,
        `**Une application sur mesure se discute** quand il y a des agences, des marques, des départs fréquents, un CRM à alimenter, un travail sans réseau, ou des cartes à vendre à d’autres.`,
      ], after: [
        `Faut-il que l’équipe installe quelque chose ? Pour montrer un code et noter une rencontre, [une application web installable](${L.pwa}) peut suffire. Une application pour les stores prend son sens quand on lit des puces, que l’on note sans réseau toute la journée, ou que l’on photographie des cartes en série. Ce que nous construisons sur téléphone est sur [cette page](${L.mobile}). **Et les visiteurs, eux, n’installent rien. Jamais.**`,
      ] },
      { heading: 'Vous voulez le vendre à d’autres entreprises', body: [
        `Une application de carte de visite en ligne, en abonnement, pour des entreprises algériennes : l’idée tient, si vous vendez le suivi et pas le plastique.`,
      ], list: [
        `**Chaque entreprise est séparée des autres.** Ses fiches, ses contacts, ses droits. L’essai : se connecter chez l’une et tenter d’ouvrir une fiche de l’autre.`,
        `**Chaque entreprise a son domaine.** « carte.sonnom.example », avec un certificat qui se renouvelle seul. C’est plus long à construire que cela en a l’air, et c’est ce qui rassure vos clients.`,
        `**L’export est là dès le premier jour.** Les contacts, les pages, les codes, dans un fichier lisible.`,
        `**L’arrêt est écrit d’avance.** Que deviennent les cartes déjà distribuées quand un client cesse de payer ? Une redirection vers une page de son choix, pendant une durée annoncée. Bloquer des cartes déjà données ferait votre réputation, et pas la bonne.`,
        `**L’imprimeur est un partenaire.** Il vend l’objet, vous tenez la page. Il lui faut un écran pour associer cent cartes à cent personnes sans se tromper.`,
        `**Un métier d’abord.** Les agences immobilières, ou les laboratoires, ou les installateurs. Pas tout le monde.`,
      ], after: [
        `L’abonnement, les échéances et l’encaissement ont leur page : [lancer un SaaS en Algérie](${L.saasblog}).`,
      ] },
      { heading: 'L’essai : dix téléphones et une table en métal', body: [
        `Cinq personnes de l’équipe, une salle, une matinée. On cherche ce qui casse.`,
      ], preOrdered: [
        `**Dix téléphones différents.** Des anciens, des récents, un écran fissuré, un avec une coque épaisse. Pour chacun : la puce, le code, l’adresse tapée.`,
        `**Une salle sans réseau,** ou le mode avion. Que reste-t-il ? Le nom et le numéro à l’encre doivent suffire.`,
        `**Une table en métal.** Carte posée dessus, puis tenue en l’air.`,
        `**Une personne gauchère,** et une personne qui voit mal de près. Le bouton tombe-t-il sous le pouce ? Le texte se lit-il ?`,
        `**Un départ simulé.** On retire quelqu’un à 10 h. À 10 h 05, que montre sa carte ? Et peut-il encore se connecter ?`,
        `**Une carte perdue.** Désactivée, puis touchée par quelqu’un qui ne sait rien.`,
        `**Le même visiteur, deux fois,** avec deux collègues. Une ligne ou deux dans le CRM ?`,
        `**Une tentative d’écriture sur la puce.** Elle doit échouer.`,
      ], after: [
        `Puis un vrai petit événement, avant le grand salon. **Le lundi suivant, posez une seule question : « À qui écrit-on aujourd’hui ? » Si la réponse vient en une minute, l’outil est bon.**`,
      ] },
      { heading: 'Quand il vaut mieux ne rien construire', body: [
        `Franchement, voici les cas où nous vous conseillerions d’attendre.`,
      ], list: [
        `**Vous êtes trois.** Une fiche contact partagée et un carnet font le travail.`,
        `**Personne ne rappelle après les salons.** Le problème n’est pas la carte. Commencez par vingt minutes de tri le lundi matin.`,
        `**Vos coordonnées ne changent presque jamais,** et vos clients aiment le papier. Imprimez, et gardez votre budget.`,
        `**Vous voulez surtout un bel objet.** C’est une envie légitime. Voyez un bon imprimeur.`,
        `**Personne ne tiendra les fiches à jour.** Une page fausse trompe autant qu’une carte fausse.`,
        `**Un service tout prêt accepte votre domaine et rend vos contacts.** Alors essayez-le d’abord.`,
      ], after: [
        `**Et le papier ? Gardez-le.** Il marche sans batterie, sans réseau, et il se glisse dans un livre. La carte numérique ne le remplace pas : elle lui donne une adresse qui reste vraie.`,
      ] },
      { heading: 'Douze mots pour l’informatique', body: [
        `Pour la personne qui lira les devis, et pour vous, le jour de la réunion.`,
      ], list: [
        `**NDEF.** Le format des messages dans une puce NFC. Conseil : un seul enregistrement, le plus simple.`,
        `**URI record.** L’enregistrement qui contient un lien. Conseil : c’est celui que les téléphones ouvrent sans application.`,
        `**vCard.** Le format d’une fiche contact. Conseil : testez les accents, l’arabe et la photo sur plusieurs carnets.`,
        `**UID.** Le numéro de série de la puce, écrit par le fabricant. Conseil : il identifie, il ne prouve rien.`,
        `**Redirection 302 ou 301.** Temporaire ou permanente. Conseil : 302 pour une carte. Un navigateur peut retenir une 301, et ne plus voir vos corrections.`,
        `**Deep link.** Un lien qui ouvre un endroit précis d’une application. Conseil : pour l’équipe, pas pour les visiteurs.`,
        `**PWA.** Un site qui s’installe comme une application. Conseil : bien pour montrer un code et noter.`,
        `**SSO, annuaire d’entreprise.** La connexion avec le compte de travail. Conseil : un départ coupe tout d’un coup.`,
        `**Webhook.** Un message envoyé à votre CRM dès qu’un contact arrive. Conseil : prévoyez l’échec et le nouvel essai.`,
        `**Custom domain.** Le domaine du client, servi par votre outil. Conseil : demandez qui renouvelle le certificat.`,
        `**Tenant.** Une entreprise cliente, dans un service partagé. Conseil : demandez l’essai de séparation, pas une promesse.`,
        `**Slug.** La fin de l’adresse, « 7k2p ». Conseil : tiré au hasard, jamais réutilisé.`,
      ] },
      { heading: 'La construction, une preuve par étape', body: [
        `Aucune durée ici. À chaque étape, quelque chose que vous pouvez toucher.`,
      ], preOrdered: [
        `**La liste des changements** des deux dernières années, et celle des personnes. Preuve : vous savez combien de vos cartes actuelles sont fausses.`,
        `**L’adresse et le domaine.** Preuve : une adresse courte s’ouvre en https, à votre nom.`,
        `**La page et son modèle.** Preuve : elle s’ouvre dans une salle au réseau faible, dans les trois langues.`,
        `**Le retour.** Preuve : un inconnu laisse deux champs, et la bonne personne est prévenue.`,
        `**L’écran du bureau.** Preuve : quelqu’un qui n’est pas développeur crée une fiche, puis simule un départ.`,
        `**La note et le raccord au CRM.** Preuve : une rencontre, une ligne, une date, pas de doublon.`,
        `**Dix cartes d’essai,** puce verrouillée. Preuve : les dix téléphones et la table en métal.`,
        `**Un petit événement, puis toute l’équipe.** Preuve : la liste du lundi, avec un nom devant chaque suite.`,
      ], after: [
        `Remarquez que l’on imprime en septième. **L’objet vient après l’adresse, la page et le retour. Commander deux mille cartes en premier, c’est coller les timbres avant d’écrire l’adresse.**`,
      ] },
      { heading: 'Votre demande en une page', body: [
        `La même feuille pour chaque société, et les réponses deviennent comparables.`,
      ], preOrdered: [
        `**Combien de personnes,** combien d’agences, combien de marques.`,
        `**Ce qui a changé en deux ans :** numéros, fonctions, départs.`,
        `**Où vous donnez vos cartes :** salons, visites, chantiers, visio.`,
        `**Les façons retenues :** puce, code, adresse, fiche, encre.`,
        `**Le domaine,** et qui en est propriétaire.`,
        `**Le bouton principal** de la page, un seul.`,
        `**Les champs du retour,** et la phrase qui dit qui écrira.`,
        `**Les langues,** et qui relit les fonctions.`,
        `**Le CRM ou le tableur** qui reçoit les contacts.`,
        `**Le travail sans réseau :** oui, non, où.`,
        `**Qui modifie quoi,** et qui gère les départs.`,
        `**L’export,** et ce que deviennent les cartes si l’on arrête.`,
        `**À quel nom** sont le code, les comptes et le domaine.`,
      ], after: [
        `Pour écrire la version longue : [le cahier des charges](${L.cahier}). Pour choisir entre un outil existant et le sur-mesure : [comment décider](${L.choisir}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application de carte de visite numérique en Algérie', body: [
        `Cette page ne classe personne. Et disons-le simplement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un tel outil.** Posez-leur la question. Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Une application pour l’équipe :** les [entreprises de développement d’application](${L.apps}).`,
        `**Un service à vendre par abonnement :** le [développement SaaS](${L.saas}).`,
        `**Une section de votre site :** les [agences de création de site web](${L.web}).`,
        `**Un outil relié à vos logiciels :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Le suivi des clients d’abord :** les [logiciels CRM](${L.crmlist}).`,
        `**Une maquette, une seule personne :** les [plateformes de freelance](${L.free}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Une bonne réponse se montre, téléphone en main.**`,
      ], ordered: [
        `**« Sur quel domaine est l’adresse gravée dans la carte ? »**`,
        `**« Une personne s’en va. Montrez-nous ce que sa carte affiche ensuite. »**`,
        `**« Coupez le réseau. Que reste-t-il ? »**`,
        `**« Voici un téléphone sans NFC et une table en métal. Essayons. »**`,
        `**« Où arrive un contact laissé sur la page, et qui est prévenu ? »**`,
        `**« Nous arrêtons dans un an. Comment partons-nous, et avec quoi ? »**`,
        `**« Qu’est-ce que votre outil mesure sur les visiteurs, exactement ? »**`,
      ] },
      { heading: 'Symloop : par où nous pouvons vous aider', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Pour les cartes elles-mêmes, voyez un imprimeur : ici, on parle du logiciel derrière.**`,
        `Quatre choses à savoir avant de lui écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** les façons de donner la carte, la page, le retour, les départs, le raccord au CRM. Si un point compte pour vous, le nombre de langues par exemple, faites-le écrire là.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui tient le stand.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, demandez qu’elle soit écrite dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}), puis [écrivez-nous](${L.contact}) avec trois nombres : combien de personnes donnent des cartes, combien de coordonnées ont changé en deux ans, et combien de contacts du dernier salon ont été rappelés. **Le troisième est le plus intéressant.**`,
      ] },
      { heading: 'Douze questions sur la carte de visite numérique', faq: [
        { q: 'Qu’est-ce qu’une carte de visite numérique ?', a: `Une adresse courte, donnée par une puce, un QR code ou en toutes lettres, qui ouvre une page à jour avec votre nom, votre fonction et un bouton pour vous joindre. Une bonne carte prévoit aussi le retour : la personne peut vous laisser ses coordonnées, et vous savez qui doit lui écrire.` },
        { q: 'NFC ou QR code ?', a: `Les deux, avec le nom et un numéro à l’encre. Dans notre exemple de huit rencontres, la puce seule en sert 2, la puce et le code 5, le code et l’encre 7. La puce est rapide et élégante, le code marche avec un simple appareil photo, l’encre marche sans rien.` },
        { q: 'Est-ce que cela marche avec tous les téléphones ?', a: `La puce, non. Apple indique la lecture sans application à partir de l’iPhone XS, et certains téléphones Android n’ont pas de lecteur NFC. Le QR code demande un appareil photo et du réseau. C’est pour cela que l’on garde plusieurs façons sur la même carte.` },
        { q: 'Faut-il une batterie ou internet ?', a: `La carte n’a pas de pile : le téléphone qui la touche lui prête l’énergie. En revanche, la page a besoin du réseau. Dans une salle sans réseau, seul ce qui est imprimé à l’encre reste utile sur le moment.` },
        { q: 'Peut-on changer ses coordonnées après l’impression ?', a: `Oui, si le code contient une adresse que vous contrôlez. On corrige la page, et les cartes déjà données suivent. Non, si le code contient les détails eux-mêmes : ils sont figés. Dans notre exemple de 30 cartes, 16 sont fausses après un an.` },
        { q: 'Que se passe-t-il quand un employé s’en va ?', a: `Sa page dit qui prend la suite, avec un numéro qui répond, et son accès est coupé. Les cartes déjà données continuent de mener à l’entreprise. Pour cela, l’adresse doit être sur votre domaine, et ne pas contenir son nom.` },
        { q: 'Peut-on la mettre dans le portefeuille du téléphone ?', a: `C’est possible : Apple Wallet et Google Wallet ont un type générique. Cela aide surtout votre équipe à retrouver son code. Pour des informations personnelles, Google renvoie à un type privé, pour des usages approuvés d’avance. Posez la question avant de construire.` },
        { q: 'Est-ce dangereux de toucher une carte ou de scanner un code ?', a: `Le geste ouvre un lien. Lisez donc l’adresse avant de l’ouvrir, et ne donnez jamais un mot de passe ou un paiement sur une telle page. De votre côté, verrouillez les puces, utilisez votre propre domaine, et vérifiez que personne n’a collé un autre code sur vos affiches.` },
        { q: 'Peut-elle remplir le CRM ?', a: `Oui. Un contact laissé sur la page, ou noté par l’équipe, devient une ligne avec sa source, sa note et une date de rappel. Il faut prévoir les doublons, et le cas où le CRM ne répond pas. Si vous n’avez pas de CRM, un tableur bien tenu peut suffire au début.` },
        { q: 'Peut-on le faire nous-mêmes ?', a: `Pour quelques personnes, oui : une page par personne sur votre site, un QR code vers une adresse courte, un formulaire. Des puces vierges s’écrivent avec un téléphone. Cela devient un projet avec plusieurs agences, des départs fréquents, un travail sans réseau ou un CRM à alimenter.` },
        { q: 'Papier ou numérique ?', a: `Les deux. Le papier marche sans batterie et sans réseau, et rassure ceux qui n’ouvrent aucun lien. Le numérique reste juste quand un numéro change, et permet le retour. Imprimez ce qui change peu, et laissez la page porter le reste.` },
        { q: 'De quoi dépend le budget ?', a: `Du nombre d’agences et de marques, des langues, du retour, du travail sans réseau, du raccord au CRM, de l’annuaire, de la lecture des cartes reçues et des essais. Les cartes elles-mêmes se demandent à l’imprimeur. Demandez d’abord un périmètre écrit : sans lui, un chiffre ne se compare à rien.` },
      ] },
    ],
    pullQuotes: [
      { after: 6, text: 'Le duo solide, c’est un code et un peu d’encre.' },
      { after: 10, text: 'Écrivez deux noms dans l’agenda du domaine, pas un.' },
      { after: 15, text: 'Une phrase, une suite, une date.' },
    ],
    cta: { eyebrow: 'Une adresse, une page, un retour', title: 'Combien de vos cartes sont encore vraies ?', body: 'Comptez vos cartes devenues fausses, choisissez le bouton principal de votre page, et dites-nous où doivent arriver les contacts. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.crm, kind: 'Suivi', name: 'Logiciel CRM : clients, relances et devis' },
      { href: L.unique, kind: 'Doublons', name: 'Un seul client, pas trois : le fichier client unique' },
      { href: L.event, kind: 'Salons', name: 'Gestion d’événement : inscriptions, badges et check-in' },
      { href: L.vitrine, kind: 'Site', name: 'Un site vitrine qui ramène des demandes' },
      { href: L.domaine, kind: 'Domaine', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.lire, kind: 'IA', name: 'Lire des pièces par IA, avec contrôle' },
    ] },
  },
  en: {
    kind: 'Business cards, chip and QR code · Sales teams, printers, founders · Algeria · 2027',
    title: 'Digital business card in Algeria (2027): NFC card, QR code and an app for the sales team',
    dek: 'A letter with no address on the back gets no answer. Here is how to build a digital business card for a whole team: the chip, the code, the address you own, the page, and above all the contact that comes back.',
    publishedAt: 'December 2026', readTime: '32 min read', author: 'Symloop', about: ['Digital business card', 'NFC business card', 'QR code business card', 'Digital business card app', 'Digital business cards for teams', 'Business card app development', 'Business cards in Algeria', 'NDEF', 'Trade show follow-up'],
    intro: [
      `**A digital business card is a short address that you give in one gesture, and that opens a page which is always up to date.** With a chip, with a QR code, or written out in full.`,
      `You lead a team that hands out cards. Or you come home from a trade show with full pockets and no follow-up. Or you want to sell a digital business card app to other companies. Or you already print cards with a chip, and you lack the software behind them. Or somebody asks you, in IT: “Can we do it ourselves?” This page is for you.`,
      `**One clarification, once.** The company, the trade show, the changes, the meetings and all the counts below are constructed examples. Only one figure is a real computation, the one about the QR code, and it says so. The official pages cited were read on 28 December 2026. A person’s contact details have their own rules: ask a professional about them, this page summarises none.`,
    ],
    sections: [
      { heading: 'A Monday in Algiers, after three days of trade show', body: [
        `The scene is invented. A company of 30 people comes back from a trade show. Two boxes of cards were given out. To whom? Nobody can say.`,
        `At the office, somebody empties their jacket: a handful of cards received, and four conversations in mind. Another member of the team has changed number since the printing. In Oran, a buyer dials that number. It is no longer in service. So the company orders cards with a chip, more beautiful ones. At the next show, the same result.`,
      ], after: [
        `Open a stamp collector’s album instead. A stamp is tiny. It carries a letter very far. But if the address on the back is wrong, the answer never returns.`,
        `Hence four ideas. The card, the chip or the code is only the stamp: the letter is the page. The code holds an address you control, not the details, because details change and the card is already in somebody’s pocket. You give several ways in, because none of them works with everybody. **And the note written within the minute is worth more than the card.**`,
      ] },
      { heading: 'Do you need an app? Perhaps not', body: [
        `Depending on where you stand, start here.`,
      ], list: [
        `**You manage a team’s cards:** read “Thirty cards and twenty-four months”, then “On the office side”.`,
        `**You are back from a show with no follow-up:** go straight to “The way back”, then to the note.`,
        `**You want to turn it into a service:** the part for founders is further down, after the phone wallets.`,
        `**You sell cards with a chip:** the parts on the chip, the address and departures concern you first.`,
        `**You work in IT:** the vocabulary and the steps are near the end.`,
      ], after: [
        `**You are one person, and you want a card without paying anything?** You need neither us nor an app. Open your own entry in the phone’s contacts and share it: the other person saves it. Or make a simple page with your name, your trade and a number, then a QR code that opens it. Try it on two phones. That is enough.`,
        `**You are looking for printed cards?** See a printer. One piece of advice: print only what changes little, the name, the company, a short address and the main number. Your cards will stay true for longer.`,
      ] },
      { heading: 'Four pieces, and one gets forgotten', body: [
        `“Digital business card”, “NFC business card”, “QR code business card”, “smart card”: the words change, the pieces are the same.`,
      ], preOrdered: [
        `**The object.** A paper or plastic card, with or without a chip, with a printed code. Or simply the phone’s screen.`,
        `**The address.** A few letters, in the chip and in the code. It never changes.`,
        `**The page.** The name, the job title, the button to call, the document. It changes when it has to.`,
        `**The return.** The name of the person you met, what they are looking for, and what you promised. This is the forgotten piece.`,
      ], after: [
        `The first three give your contact to somebody. The fourth gives you theirs. **A card with no return, even with a chip, is still a card given with no follow-up.**`,
      ] },
      { heading: 'Six teams, six different gestures', body: [
        `The same tool does not serve everyone in the same way. Find your line: the gesture that matters, what is feared, what kills the project.`,
      ], preOrdered: [
        `**The sales team at trade shows.** The gesture: give, then note one sentence before the next person. The fear: losing the right contact among the others. What kills the project: a form with ten fields, standing up, in the noise.`,
        `**Representatives in the field, for property or for medical practices.** The gesture: leave a card with somebody busy. The fear: being forgotten before the evening. What kills the project: a page that talks about the company and not about the visit.`,
        `**The company with several branches.** The gesture: send people to the right branch. The fear: an outdated address on a hundred cards. What kills the project: each branch making its own cards.`,
        `**Craftspeople who work at the client’s home.** The gesture: leave a card on the fuse box or the boiler, and be called back a year later. The fear: a number that has changed in the meantime. What kills the project: a heavy page in a basement with no network.`,
        `**The group with several brands.** The gesture: one person, two roles, two pages. The fear: mixing the images. What kills the project: a single template forced on every brand.`,
        `**The founder of a service.** The gesture: open an account for a company and let it work alone. The fear: depending on a single large customer. What kills the project: selling cards and forgetting the return.`,
      ], after: [
        `For salespeople who take orders on their rounds, another tool is needed: see [presales in the field](${L.prevente}). **Here we talk about the first contact, not the order.**`,
      ] },
      { heading: 'Thirty cards and twenty-four months', body: [
        `Take an example team: 30 people, 30 sets of cards printed on the same day. Then life goes on. We wrote a fixed list of 26 changes over 24 months: 8 phone numbers, 6 job titles, 1 e-mail address, 4 departures, 4 arrivals, a branch of 6 people that moves in the tenth month, the site that changes address in the eighteenth, and the head office that moves at the end.`,
        `One stamp per person. A card is wrong as soon as one line of it is no longer true. **Move the months forward.**`,
      ], visual: 'album', after: [
        `After 6 months, 6 cards are wrong and 24 are right. After 12 months, 16 are wrong. In the eighteenth month, the site changes address, and all 30 are wrong on the same day. At the end, four people who arrived after the printing still have no card.`,
        `On the page, the same changes call for 7 corrections in 6 months, and 26 in 24 months. Each one is made once, in one place, and applies to the cards already given out. Your list will be different. Write it: it takes half a page, and it decides the project better than a demonstration.`,
      ] },
      { heading: 'Five ways to give it, eight meetings', body: [
        `Here are eight example meetings. Our rule is strict: a contact counts if the other person has a name and a way to answer in front of them before leaving the place. **Tick and untick.**`,
      ], list: [
        `**The chip to tap** serves the recent phone, and also the moment when your own phone is flat: the chip is in the card. It is no use without an NFC reader, on a video call, or, in our example, with a metal finish.`,
        `**The QR code,** on the card or on the screen, serves everybody who has a camera and a network. It even passes through a video call.`,
        `**The short printed address** can be typed, and dictated on a video call. Without a network, it opens nothing at that moment.`,
        `**The contact file you send** leaves your phone in a message. So it needs a network, and a charged phone on your side.`,
        `**The name and number in ink** work without a network, and with a person who opens no link from a stranger. On a video call, the card stays on your side of the screen.`,
        `**The eighth person does not wish to exchange anything.** None of the ways “wins” them. You say thank you, and you put your card away.`,
      ], visual: 'tri', after: [
        `The chip alone serves 2 meetings out of 8. The chip and the code, 5. The code and the ink, 7. And all five ways together, still 7.`,
        `Read that carefully: in this example, the chip adds nobody when the code is there. It adds ease, a quick and pleasant gesture. That is a good reason to want it, as long as you do not rely on it alone. **The solid pair is a code and a little ink.**`,
      ] },
      { heading: 'The NFC chip, in plain words', body: [
        `An NFC business card contains a chip and a thin antenna, hidden in its thickness. Here is what to know before ordering.`,
      ], list: [
        `**It has no battery.** The phone lends it a little energy while it reads. The NFC Forum speaks of a typical range [of up to 2 cm](${L.forum}): you touch, you do not hover.`,
        `**On the iPhone side,** Apple states that [reading without an app exists from the iPhone XS onwards, when the iPhone is in use](${L.apple}). A notification appears, and it has to be tapped. The page also lists cases where it does not work: camera in use, airplane mode, Wallet in use.`,
        `**On the Android side,** the documentation says that, as a rule, phones look for tags [when the screen is unlocked, unless NFC is disabled in the settings](${L.android}). And some phones have no reader at all.`,
        `**Metal can get in the way.** In our example, the card with a metal finish cannot be read. Yours may be: try one copy in your finish, then laid on a metal table, before ordering two hundred.`,
        `**The antenna has a place.** Nothing shows it from the outside. Print a small mark, “tap here”, and try together with the other person: they may not know where the reader of their own phone is.`,
      ], after: [
        `And if nothing happens? You do not try five times in front of a client. You turn the card over and show the code. **An NFC business card without a QR code on the back, in Algeria or elsewhere, embarrasses your team at the first older phone.**`,
      ] },
      { heading: 'The QR code: short, contrasted, large enough', body: [
        `Here is the real computation of this page. A QR code grows in steps, called versions. The more characters you put in, the more squares it has. Printed at the same size, each square becomes smaller.`,
        `We take [the official capacity table](${L.qr}), correction level M, byte mode, and a code 20 mm wide, not counting the white margin. **Add characters.** Plain letters are assumed: an Arabic or accented letter takes more than one byte.`,
      ], visual: 'loupe', after: [
        `With 30 characters, a short address, the code has 29 squares per side, and each one measures 0.69 mm. With 250 characters, a whole contact sheet, it has 61, and each one measures 0.33 mm. With 300 characters, it goes down to 0.29 mm. A short address gives large squares. A whole sheet gives dust.`,
        `For the chip, take a model whose datasheet announces [144 bytes for the user](${L.nxp}). We count 13 bytes of wrapping: 5 already written by the maker, 8 around the text. That leaves 131 places. A text of 130 characters fits. A text of 140 no longer does.`,
      ], ordered: [
        `**Dark on light,** never the reverse, never on a photo.`,
        `**A white margin all around,** even if it bothers the layout.`,
        `**No logo in the middle before you have tried it** on ten phones.`,
        `**One line written out next to the code:** the short address, for those who prefer to read it before opening.`,
      ] },
      { heading: 'What goes into the chip, and what does not', body: [
        `The temptation is to put everything in: name, job title, three numbers, address. The card would then work without a network. That is true. But it could no longer be corrected.`,
      ], list: [
        `**Put in one thing only:** the short address, in https.`,
        `**Leave out** the personal number, the job title, any password, and the name of the show.`,
        `**One code per card, not only per person.** If a card is lost, you cut that one, and the others go on working.`,
        `**The same address in the chip and in the QR code,** with a small sign that says where the visit comes from. Nothing about the person.`,
        `**Then lock the chip.** Otherwise, any phone with a reader could write another address into it. The maker’s datasheet describes a [read-only locking that is irreversible](${L.nxp}). So check the address before, not after.`,
      ], after: [
        `**And the case where the details are needed all the same?** A team that always works without a network can print a second code, with a name and a main number, and nothing else. What changes little can live inside the code.`,
      ] },
      { heading: 'An address of your own, short, that survives departures', body: [
        `If the address written in your cards belongs to somebody else, so do your cards. The day that service changes its terms or closes, you can correct nothing.`,
      ], list: [
        `**On your domain.** For example “societe.example/c/7k2p”. With https:// in front, that makes 30 characters.`,
        `**Without the person’s name.** When Karim leaves, “/c/7k2p” can lead to the person who takes over the area. “/karim” tells a story that is over.`,
        `**Easy to dictate.** No “l” and “1” that look alike, no compulsory capitals.`,
        `**Impossible to guess in sequence.** If 7k2p exists, 7k2q must not open the next profile. Otherwise somebody copies your whole team in one evening.`,
        `**An address is never reused** for another purpose. A card from 2027 may come out of a drawer in 2031.`,
      ], after: [
        `Everything then rests on a renewed domain. Who pays for it? In whose name? Who receives the reminder if that person has left? The answer is in [domain name and hosting](${L.domaine}). **Write two names in the diary, not one.**`,
      ] },
      { heading: 'The day something changes', body: [
        `Two example cards, for the same person. Card A carries the details in its chip and in its code. Card B carries an address of your own. On both, the ink says only the person’s name and the company’s name. **Choose what happens.**`,
      ], visual: 'retour', after: [
        `The number changes: A leads to a line that nobody answers, and nobody can correct it. B is corrected at the office, and nothing has to be reprinted. The person leaves: A goes on giving their number, B gives the name of whoever takes over. The card is lost: A stays readable by whoever finds it, B shows “card deactivated”.`,
        `B is not perfect, and it is better to know that beforehand. If the company changes name, the ink is wrong on both sides, and the 30 sets of cards have to be made again. If the subscription to the service stops, A notices nothing, and B waits until the domain is pointed to another page. If the domain is not renewed, every B card goes silent on the same day, while A still speaks. And if nobody can recover it, 30 sets of cards have to be made again. Finally, without a network, B’s page does not open.`,
        `**So choose B, with three precautions:** the domain in the company’s name, a renewal watched by two people, and a name with a main number printed in ink.`,
      ] },
      { heading: 'The page: what is seen without scrolling', body: [
        `Somebody is standing, phone in one hand, coffee in the other. Your page has a few seconds.`,
      ], preOrdered: [
        `**A face or a logo, a name, a clear job title.** “Head of sales, eastern region” helps more than an obscure title.`,
        `**One large button.** The one that serves your trade: “Save the contact”, or “Leave my details”.`,
        `**Three small ones next:** call, write on WhatsApp, directions.`,
        `**One document, only one:** the catalogue, the technical sheet, the opening hours. With its weight written beside it.`,
        `**One sentence that recalls the meeting:** “We met at the show. Here is what we talked about.”`,
      ], after: [
        `“Save the contact” opens the entry in the phone’s address book, with the right name and the right number. Check it on several devices: a field may be displayed differently from one address book to the next.`,
        `**And a light page, very light.** In a full hall, everybody shares the network. A small photo, no video, no font to download, and the text first. For the company’s site itself, see [the brochure site](${L.vitrine}): the card leads to it, it does not replace it.`,
      ] },
      { heading: 'Three languages, and a name with two spellings', body: [
        `At the same show, people speak to you in French, Arabic and English within the same hour.`,
      ], list: [
        `**The page follows the phone’s language,** and lets the reader change it in one gesture, without searching.`,
        `**The name is written twice:** Yacine Benali, ياسين بن علي. In the saved entry too, so that people find you when they search in either script.`,
        `**The job title is translated with care.** “Chargé d’affaires” has no word-for-word equivalent. Ask the person concerned.`,
        `**The number starts with +213,** in every language. A contact abroad must be able to call without thinking.`,
        `**The address also has two forms:** the one you write, and the one you say to a driver.`,
      ], after: [
        `Reading direction, digits and dates have their own page: [an application in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'What is not published', body: [
        `A paper card goes into one pocket. A page can be copied a thousand times. So the list is not the same.`,
      ], list: [
        `**The personal number.** The work number, or the main number, is enough.`,
        `**The home address,** even “just for the directions”.`,
        `**A photo without the person’s agreement.** And if they change their mind, the photo goes the same day.`,
        `**Times of presence.** “Away until the 15th” teaches too much to too many people.`,
        `**The organisation chart.** One page per person, with no public list of the whole team.`,
        `**Visitors’ data.** Their details are never shown on an open page.`,
      ], after: [
        `Each member of the team should see their page as a stranger sees it, before it opens. **Ask for the agreement of the person, not only of their manager.** For the rules that apply to the data, a professional will say what has to be done.`,
      ] },
      { heading: 'The way back', body: [
        `Here is the address on the back of the envelope. The person has just opened your page. They can, in the same gesture, leave you theirs.`,
      ], preOrdered: [
        `**Two or three fields.** A name, a number or an e-mail address, and if they wish, what they are looking for. Nothing else.`,
        `**One clear sentence above the button.** “Samia will write to you this week, about the quotation. Nothing else.” The reader knows who, when, and why.`,
        `**An answer at once:** the promised document, and the name of the person who is going to write.`,
        `**A way out.** “Delete my details”, in that same message.`,
        `**And the case with no network:** your team notes it by hand on their phone, and it is sent later. See [working offline](${L.offline}).`,
      ], after: [
        `Never force it. The whole page opens without the visitor leaving anything. **A person who gives their number because they expect something from you does not need to be chased. Keeping the promise is enough.**`,
      ] },
      { heading: 'The note written within the minute', body: [
        `An example day: 24 meetings. Our assumption is simple. At each pause, the salesperson clearly recalls the last three conversations. The earlier ones have become a name on a card. And they write one last time at the end of the day. **How many meetings do you let pass between two notes?**`,
      ], visual: 'bande', after: [
        `One note every 6 meetings: 12 next steps written, 12 bare names, 4 pauses. One note every 3: 24 next steps, no bare name, 8 pauses. Writing after each meeting also gives 24 next steps, but with 24 pauses. One note every 12: only 6 next steps.`,
        `This small computation leaves many things out. A striking conversation stays in mind. Another fades in three minutes. The tiredness of the afternoon is not in it, nor the quality of the sentence. It says one thing: find your rhythm, then keep to it.`,
      ], ordered: [
        `**One sentence, not a report.** “Wants a quotation for two sites, call back on Tuesday, speaks Arabic.”`,
        `**By voice if you prefer.** Ten seconds while walking, transcribed afterwards, then read again.`,
        `**Always a next step and a date.** “Interested” is not a next step.`,
        `**A protected minute.** The colleague beside you takes the next visitor. This is arranged before the show.`,
      ] },
      { heading: 'From the card to the follow-up', body: [
        `The meeting is noted. Where does it go? Into a single line, in the same place as your other clients. That is not the subject of this page, but the connection must be clean.`,
      ], list: [
        `**The source, always:** which show, which day, which card, which member of the team.`,
        `**No duplicate.** The same buyer spoke to two colleagues. One line, two notes. The whole subject is in [the single client file](${L.unique}).`,
        `**A reminder with a name.** “On Tuesday, Samia calls back.” A reminder for “the team” is read by nobody.`,
        `**A simple status:** to call back, done, meeting booked, not now.`,
        `**A sorting session the next morning,** twenty minutes, all together. Who takes whom? Whom do we simply thank?`,
      ], after: [
        `The rest, quotations, reminders, forecasts, is the work of the CRM: see [CRM software](${L.crm}). If you already have one, the card writes into it. It does not create a second one. And registrations and badges for an event you organise are another matter: [event management](${L.event}).`,
      ] },
      { heading: 'The paper cards you receive', body: [
        `You will give digital, and you will still receive paper. Very well. One photo, and the AI proposes the fields.`,
      ], list: [
        `**What it can do:** read a printed name, number and e-mail address, and put them in the right boxes. How accurately, on cards in two languages? Measure it with fifty of your own cards.`,
        `**What it can miss:** a digit under a reflection, decorative lettering, two numbers of which only one is right.`,
        `**What it is forbidden to do:** complete a missing digit, guess a job title, choose a form of address, look the person up elsewhere. An empty box stays empty.`,
        `**What a person does:** compare the photo and the fields, side by side, then confirm.`,
        `**What is kept:** the entry. The photo of the card can be deleted after the check.`,
      ], after: [
        `The principle is the same as for an invoice or a purchase order: [reading a document with AI, with checks](${L.lire}). And if you prefer that nothing leaves your premises, a private model can run on your servers: it is one of the ways of [building with AI](${L.ai}).`,
      ] },
      { heading: 'On the office side: arrivals, departures, lost cards', body: [
        `Digital business cards for teams are a small administration tool. The person who manages them is not a developer, and should not need to be one.`,
      ], list: [
        `**An arrival.** You fill in a form, you choose the branch, the page exists. Without a developer. The person has a code to show on their phone from the first day, while the printer works.`,
        `**A single template,** with a few well-chosen free fields. The visual identity holds, without anybody redoing thirty layouts.`,
        `**A departure.** The page simply says who takes over, with a number that answers. It does not comment on the departure.`,
        `**A lost card.** You deactivate it, and you attach a new one to the same person.`,
        `**A change for everybody:** a branch address, a main number. You correct one line, every page follows.`,
        `**Rights.** Each person edits their photo and their languages. The office edits the job title and the branch. The log keeps who changed what: see [roles and rights](${L.roles}).`,
      ], after: [
        `In a company that already has a staff directory, the card must read it, not copy it. **A person deactivated in the directory should no longer be able to edit their page that same evening.**`,
      ] },
      { heading: 'Measuring without watching people', body: [
        `“340 visits!” So what? A visit is not a person. The same buyer opens the page three times, and a robot opens it too.`,
      ], list: [
        `**Contacts returned:** people who left their name, or whom the team noted.`,
        `**Next steps written,** with a date.`,
        `**Next steps done on time.** This is where you win or lose.`,
        `**Meetings obtained,** by show and by source.`,
        `**Pages never opened.** A card nobody taps may be badly placed, or never given.`,
        `**Errors:** address not found, page too slow, deactivated card still in circulation.`,
      ], after: [
        `Do not try to know where the person walks, nor to recognise them on another site. Nothing hidden: whatever you count, you should be able to write it at the bottom of the page. **And be wary of sentences such as “so many cards end up in the bin”. We found no solid source, so we quote none.**`,
      ] },
      { heading: 'Tapping and scanning without being deceived', body: [
        `A card opens a link. So it is a question of trust, in both directions.`,
      ], list: [
        `**The chip is locked** before it is handed out. You test it: an attempt to write must fail.`,
        `**The code can be covered.** Switzerland’s national cyber security centre describes fraudulent codes [stuck over those on parking meters, and advises feeling for a sticker with your finger](${L.ncsc}). On your stand, look at your own posters every morning.`,
        `**The address can be read.** Your domain, in https, and nothing else. The same centre recommends checking the address shown before opening it. An address that has nothing to do with your name makes people hesitate, and rightly so.`,
        `**No password, no payment, no identity document** on this page. Ever. And say so on it.`,
        `**Office access is protected** by two-step verification. Whoever edits your cards can send all your clients elsewhere.`,
        `**Forms receive noise.** A limit on the number and a discreet check are enough. No pictures to decipher, standing in a corridor.`,
      ], after: [
        `One last point, a more human one. **If your team hears “I never scan anything”, they answer “of course”, and hand over the card with the number written on it.**`,
      ] },
      { heading: 'In the phone’s wallet', body: [
        `Apple Wallet and Google Wallet keep tickets and loyalty cards. Can they keep your business card?`,
      ], list: [
        `**Apple Wallet** accepts, besides tickets and store cards, [any other type of pass](${L.awallet}), such as a membership card or a pickup receipt.`,
        `**Google Wallet** offers a [generic pass, for uses that fit no other category](${L.gwallet}), with fields you name yourself. For sensitive personal information, the page points to a private type, reserved for uses approved beforehand. Ask the question before building.`,
        `**What it is good for:** the member of your team finds their QR code in one gesture, without even looking for the app.`,
        `**What it is not good for:** the other person still opens a page. And the return still goes through you.`,
      ], after: [
        `An account with Google is needed, and one with Apple, in your company’s name. **It is a pleasant extra for the second version, not a starting point.** If you were thinking of points and rewards, that is [the loyalty programme](${L.fidelite}).`,
      ] },
      { heading: 'Ready-made service, small page, or application', body: [
        `Three honest answers. The right one depends on your team, not on our trade.`,
      ], preOrdered: [
        `**A ready-made service is enough** for a few people, few changes, and no link with your tools. Before signing, ask two questions: is the address written in the card on your own domain? And how do you get your contacts back the day you leave?`,
        `**A small section of your site is enough** for a stable team. One page per person, one template, one return form that arrives in the right place. The person who looks after your site can make it.`,
        `**A custom application is worth discussing** when there are branches, brands, frequent departures, a CRM to feed, work without a network, or cards to sell to others.`,
      ], after: [
        `Does the team have to install something? To show a code and note a meeting, [an installable web app](${L.pwa}) can be enough. Business card app development for the stores makes sense when you read chips, take notes without a network all day, or photograph cards in series. What we build on phones is on [this page](${L.mobile}). **And visitors install nothing. Ever.**`,
      ] },
      { heading: 'You want to sell it to other companies', body: [
        `An online digital business card app, by subscription, for Algerian companies: the idea holds, if you sell the follow-up and not the plastic.`,
      ], list: [
        `**Each company is separated from the others.** Its profiles, its contacts, its rights. The test: sign in at one and try to open a profile of the other.`,
        `**Each company has its domain.** “card.theirname.example”, with a certificate that renews itself. It takes more work than it seems, and it is what reassures your customers.`,
        `**Export is there from the first day.** Contacts, pages, codes, in a readable file.`,
        `**The end is written in advance.** What becomes of the cards already handed out when a customer stops paying? A redirection to a page of their choice, for a period announced beforehand. Blocking cards already given out would make your reputation, and not a good one.`,
        `**The printer is a partner.** They sell the object, you hold the page. They need a screen to attach a hundred cards to a hundred people without a mistake.`,
        `**One trade first.** Estate agencies, or laboratories, or installers. Not everybody.`,
      ], after: [
        `Subscriptions, due dates and collection have their own page: [launching a SaaS in Algeria](${L.saasblog}).`,
      ] },
      { heading: 'The test: ten phones and a metal table', body: [
        `Five members of the team, one room, one morning. You are looking for what breaks.`,
      ], preOrdered: [
        `**Ten different phones.** Old ones, recent ones, a cracked screen, one with a thick case. For each: the chip, the code, the typed address.`,
        `**A room without a network,** or airplane mode. What is left? The name and number in ink must be enough.`,
        `**A metal table.** Card laid on it, then held in the air.`,
        `**A left-handed person,** and a person who sees poorly up close. Does the button fall under the thumb? Can the text be read?`,
        `**A simulated departure.** You remove somebody at 10:00. At 10:05, what does their card show? And can they still sign in?`,
        `**A lost card.** Deactivated, then tapped by somebody who knows nothing.`,
        `**The same visitor, twice,** with two colleagues. One line or two in the CRM?`,
        `**An attempt to write to the chip.** It must fail.`,
      ], after: [
        `Then a real small event, before the big show. **The following Monday, ask a single question: “Whom do we write to today?” If the answer comes within a minute, the tool is good.**`,
      ] },
      { heading: 'When it is better to build nothing', body: [
        `Frankly, here are the cases where our advice would be to wait.`,
      ], list: [
        `**There are three of you.** A shared contact file and a notebook do the job.`,
        `**Nobody calls back after the shows.** The problem is not the card. Start with twenty minutes of sorting on Monday morning.`,
        `**Your details almost never change,** and your clients like paper. Print, and keep your budget.`,
        `**What you want most is a beautiful object.** That is a legitimate wish. See a good printer.`,
        `**Nobody will keep the profiles up to date.** A wrong page misleads as much as a wrong card.`,
        `**A ready-made service accepts your domain and gives your contacts back.** Then try it first.`,
      ], after: [
        `**And paper? Keep it.** It works without a battery, without a network, and it slips into a book. The digital card does not replace it: it gives it an address that stays true.`,
      ] },
      { heading: 'Twelve words for IT', body: [
        `For the person who will read the quotations, and for you, on the day of the meeting.`,
      ], list: [
        `**NDEF.** The format of messages in an NFC chip. Advice: a single record, the simplest one.`,
        `**URI record.** The record that holds a link. Advice: it is the one phones open without an app.`,
        `**vCard.** The format of a contact file. Advice: test accents, Arabic and the photo on several address books.`,
        `**UID.** The chip’s serial number, written by the maker. Advice: it identifies, it proves nothing.`,
        `**302 or 301 redirect.** Temporary or permanent. Advice: 302 for a card. A browser may remember a 301, and no longer see your corrections.`,
        `**Deep link.** A link that opens a precise place in an app. Advice: for the team, not for visitors.`,
        `**PWA.** A site that installs like an app. Advice: good for showing a code and taking notes.`,
        `**SSO, company directory.** Signing in with the work account. Advice: one departure then cuts everything at once.`,
        `**Webhook.** A message sent to your CRM as soon as a contact arrives. Advice: plan for failure and for the new attempt.`,
        `**Custom domain.** The customer’s domain, served by your tool. Advice: ask who renews the certificate.`,
        `**Tenant.** A customer company, inside a shared service. Advice: ask for the separation test, not for a promise.`,
        `**Slug.** The end of the address, “7k2p”. Advice: drawn at random, never reused.`,
      ] },
      { heading: 'Building it, one proof per step', body: [
        `No duration here. At each step, something you can touch.`,
      ], preOrdered: [
        `**The list of changes** of the last two years, and the list of people. Proof: you know how many of your present cards are wrong.`,
        `**The address and the domain.** Proof: a short address opens in https, in your name.`,
        `**The page and its template.** Proof: it opens in a hall with a weak network, in all three languages.`,
        `**The return.** Proof: a stranger leaves two fields, and the right person is told.`,
        `**The office screen.** Proof: somebody who is not a developer creates a profile, then simulates a departure.`,
        `**The note and the link to the CRM.** Proof: one meeting, one line, one date, no duplicate.`,
        `**Ten test cards,** chip locked. Proof: the ten phones and the metal table.`,
        `**A small event, then the whole team.** Proof: Monday’s list, with a name beside each next step.`,
      ], after: [
        `Notice that printing comes seventh. **The object comes after the address, the page and the return. Ordering two thousand cards first is sticking the stamps before writing the address.**`,
      ] },
      { heading: 'Your request on one page', body: [
        `The same sheet for every company, and the answers become comparable.`,
      ], preOrdered: [
        `**How many people,** how many branches, how many brands.`,
        `**What changed in two years:** numbers, job titles, departures.`,
        `**Where you give your cards:** shows, visits, building sites, video calls.`,
        `**The ways chosen:** chip, code, address, contact file, ink.`,
        `**The domain,** and who owns it.`,
        `**The main button** of the page, only one.`,
        `**The fields of the return,** and the sentence that says who will write.`,
        `**The languages,** and who checks the job titles.`,
        `**The CRM or the spreadsheet** that receives the contacts.`,
        `**Work without a network:** yes, no, where.`,
        `**Who edits what,** and who handles departures.`,
        `**Export,** and what becomes of the cards if you stop.`,
        `**In whose name** the code, the accounts and the domain are.`,
      ], after: [
        `To write the long version: [the specification](${L.cahier}). To choose between an existing tool and a custom one: [how to decide](${L.choisir}).`,
      ] },
      { heading: 'The best companies to create a digital business card app in Algeria', body: [
        `This page ranks nobody. And let us say it simply: **we have not checked which of these companies have already built such a tool.** Ask them. Here are lists with their sources, depending on what you are looking for.`,
      ], list: [
        `**An app for the team:** the [application development companies](${L.apps}).`,
        `**A service to sell by subscription:** [SaaS development](${L.saas}).`,
        `**A section of your site:** the [website creation agencies](${L.web}).`,
        `**A tool connected to your software:** [custom software development](${L.sm}).`,
        `**Client follow-up first:** [CRM software](${L.crmlist}).`,
        `**A mock-up, a single person:** the [freelance platforms](${L.free}).`,
      ], after: [
        `Then seven questions, for all of them, ours included. **A good answer is shown, phone in hand.**`,
      ], ordered: [
        `**“On which domain is the address written in the card?”**`,
        `**“Somebody leaves. Show us what their card displays afterwards.”**`,
        `**“Cut the network. What is left?”**`,
        `**“Here is a phone without NFC and a metal table. Let us try.”**`,
        `**“Where does a contact left on the page arrive, and who is told?”**`,
        `**“We stop in a year. How do we leave, and with what?”**`,
        `**“What exactly does your tool measure about visitors?”**`,
      ] },
      { heading: 'Symloop: where we can help you', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android applications, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **For the cards themselves, see a printer: here we talk about the software behind them.**`,
        `Four things to know before writing to it.`,
      ], list: [
        `**A written scope before starting:** the ways of giving the card, the page, the return, departures, the link to the CRM. If a point matters to you, the number of languages for example, have it written there.`,
        `**A demonstration every two weeks.** Come with the person who runs the stand.`,
        `**The code and the accounts in the client’s name.** For another rule, ask for it to be written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}), then [write to us](${L.contact}) with three numbers: how many people hand out cards, how many contact details changed in two years, and how many contacts from the last show were called back. **The third is the most interesting.**`,
      ] },
      { heading: 'Twelve questions about the digital business card', faq: [
        { q: 'What is a digital business card?', a: `A short address, given by a chip, a QR code or written out, that opens an up-to-date page with your name, your job title and a button to reach you. A good card also provides for the return: the person can leave you their details, and you know who has to write to them.` },
        { q: 'NFC or QR code?', a: `Both, with the name and a number in ink. In our example of eight meetings, the chip alone serves 2, the chip and the code 5, the code and the ink 7. The chip is quick and elegant, the code works with a simple camera, the ink works with nothing at all.` },
        { q: 'Does it work with every phone?', a: `The chip, no. Apple states reading without an app from the iPhone XS onwards, and some Android phones have no NFC reader. The QR code needs a camera and a network. That is why several ways are kept on the same card.` },
        { q: 'Does it need a battery or the internet?', a: `The card has no battery: the phone that touches it lends it the energy. The page, however, needs a network. In a hall without one, only what is printed in ink is useful at that moment.` },
        { q: 'Can the details change after printing?', a: `Yes, if the code holds an address you control. You correct the page, and the cards already given out follow. No, if the code holds the details themselves: they are fixed. In our example of 30 cards, 16 are wrong after a year.` },
        { q: 'What happens when an employee leaves?', a: `Their page says who takes over, with a number that answers, and their access is cut. The cards they gave out still lead to the company. For that, the address must be on your domain, and must not contain their name.` },
        { q: 'Can it be put in the phone’s wallet?', a: `It is possible: Apple Wallet and Google Wallet have a generic type. It mainly helps your team find their code. For personal information, Google points to a private type, for uses approved beforehand. Ask the question before building.` },
        { q: 'Is it dangerous to tap a card or scan a code?', a: `The gesture opens a link. So read the address before opening it, and never give a password or a payment on such a page. On your side, lock the chips, use your own domain, and check that nobody has stuck another code on your posters.` },
        { q: 'Can it fill the CRM?', a: `Yes. A contact left on the page, or noted by the team, becomes a line with its source, its note and a date to call back. Plan for duplicates, and for the moment when the CRM does not answer. If you have no CRM, a well-kept spreadsheet can be enough at first.` },
        { q: 'Can we do it ourselves?', a: `For a few people, yes: one page per person on your site, a QR code to a short address, a form. Blank chips can be written with a phone. It becomes a project with several branches, frequent departures, work without a network or a CRM to feed.` },
        { q: 'Paper or digital?', a: `Both. Paper works without a battery and without a network, and reassures those who open no link. Digital stays right when a number changes, and allows the return. Print what changes little, and let the page carry the rest.` },
        { q: 'What does the budget depend on?', a: `On the number of branches and brands, the languages, the return, work without a network, the link to the CRM, the directory, the reading of cards received and the tests. The cards themselves are a matter for the printer. Ask for a written scope first: without it, a figure compares with nothing.` },
      ] },
    ],
    pullQuotes: [
      { after: 6, text: 'The solid pair is a code and a little ink.' },
      { after: 10, text: 'Write two names in the domain’s diary, not one.' },
      { after: 15, text: 'One sentence, one next step, one date.' },
    ],
    cta: { eyebrow: 'One address, one page, one return', title: 'How many of your cards are still true?', body: 'Count your cards that have become wrong, choose the main button of your page, and tell us where the contacts must arrive. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demonstration every two weeks, code and accounts in your name.' },
    related: { label: 'Also read', items: [
      { href: L.crm, kind: 'Follow-up', name: 'CRM software: clients, reminders and quotations' },
      { href: L.unique, kind: 'Duplicates', name: 'One client, not three: the single client file' },
      { href: L.event, kind: 'Shows', name: 'Event management: registrations, badges and check-in' },
      { href: L.vitrine, kind: 'Site', name: 'A brochure site that brings requests' },
      { href: L.domaine, kind: 'Domain', name: 'Domain name and hosting: who owns what' },
      { href: L.lire, kind: 'AI', name: 'Reading documents with AI, with checks' },
    ] },
  },
  ar: {
    kind: 'بطاقات الأعمال والشريحة ورمز QR · فرق المبيعات والمطابع والمؤسسون · الجزائر · 2027',
    title: 'بطاقة أعمال رقمية في الجزائر (2027): بطاقة NFC ورمز QR وتطبيق لفريق المبيعات',
    dek: 'الرسالة التي لا عنوان على ظهرها لا يأتيها جواب. إليك كيف تُبنى بطاقة أعمال رقمية لفريق كامل: الشريحة، والرمز، والعنوان الذي تملكه أنت، والصفحة، وقبل كل شيء جهة الاتصال التي تعود إليك.',
    publishedAt: 'ديسمبر 2026', readTime: '32 دقيقة قراءة', author: 'Symloop', about: ['بطاقة أعمال رقمية', 'بطاقة عمل رقمية', 'بطاقة أعمال NFC', 'بطاقة أعمال برمز QR', 'تطبيق بطاقات أعمال', 'بطاقات الأعمال في الجزائر', 'NDEF', 'المتابعة التجارية بعد المعرض'],
    intro: [
      `**بطاقة أعمال رقمية تعني عنواناً قصيراً تعطيه بحركة واحدة، فيفتح صفحة محدَّثة دائماً.** بشريحة، أو برمز QR، أو مكتوباً بالأحرف كاملاً.`,
      `أنت تدير فريقاً يوزّع البطاقات. أو عدت من معرض بجيوب ممتلئة ومن دون أي متابعة. أو تريد أن تبيع تطبيق بطاقات أعمال لشركات أخرى. أو تطبع أصلاً بطاقات فيها شريحة، وينقصك البرنامج الذي وراءها. أو تعمل في قسم المعلوماتية، ويسألونك: «هل نستطيع أن نبنيه بأنفسنا؟». هذه الصفحة لك.`,
      `**توضيح نقوله مرة واحدة.** الشركة والمعرض والتغييرات واللقاءات وكل الأعداد التالية أمثلة مركّبة. شكل واحد فقط حساب حقيقي، وهو شكل رمز QR، وهذا مكتوب عليه. الصفحات الرسمية المذكورة قُرئت يوم 28 ديسمبر 2026. ولبيانات الأشخاص قواعدها: اسأل عنها مختصاً، فهذه الصفحة لا تلخّص أي قاعدة منها.`,
    ],
    sections: [
      { heading: 'يوم إثنين في الجزائر العاصمة، بعد ثلاثة أيام من المعرض', body: [
        `المشهد متخيَّل. شركة فيها 30 شخصاً تعود من معرض. وُزّعت علبتان من البطاقات. على من؟ لا أحد يستطيع أن يجيب.`,
        `في المكتب يُفرغ أحدهم جيوب سترته: حفنة من البطاقات التي استلمها، وأربع محادثات يتذكّرها. وشخص آخر من الفريق غيّر رقمه بعد الطباعة. في وهران، يطلب مشترٍ ذلك الرقم، فيجده خارج الخدمة. فتطلب الشركة بطاقات فيها شريحة، أجمل من سابقاتها. وفي المعرض التالي تتكرر النتيجة نفسها.`,
      ], after: [
        `افتح بدلاً من ذلك ألبوم هاوي طوابع. الطابع صغير جداً، ومع ذلك يحمل الرسالة بعيداً. لكن إذا كان العنوان المكتوب على ظهرها خاطئاً، فلن يعود الجواب أبداً.`,
        `من هنا أربع أفكار. البطاقة أو الشريحة أو الرمز ليست سوى الطابع، أما الرسالة فهي الصفحة. والرمز يحمل عنواناً تتحكم فيه أنت، لا البيانات نفسها، لأن البيانات تتغيّر والبطاقة صارت في جيب شخص آخر. وتُعطى البطاقة بأكثر من طريقة، إذ لا توجد طريقة تصلح مع الجميع. **والملاحظة التي تُكتب في الدقيقة نفسها أثمن من البطاقة.**`,
      ] },
      { heading: 'هل تحتاج إلى تطبيق؟ ربما لا', body: [
        `ابدأ من هنا، بحسب موقعك.`,
      ], list: [
        `**تدير بطاقات فريق:** اقرأ «ثلاثون بطاقة وأربعة وعشرون شهراً»، ثم «من جهة المكتب».`,
        `**عدت من معرض بلا متابعة:** اذهب مباشرة إلى «طريق العودة»، ثم إلى الملاحظة.`,
        `**تريد أن تجعل منه خدمة:** الجزء الموجّه إلى المؤسسين يأتي لاحقاً، بعد محافظ الهاتف.`,
        `**تبيع بطاقات فيها شريحة:** الأجزاء الخاصة بالشريحة والعنوان والمغادرة تعنيك أولاً.`,
        `**تعمل في المعلوماتية:** المصطلحات والمراحل قرب النهاية.`,
      ], after: [
        `**أنت شخص واحد، وتريد بطاقة من دون أن تدفع شيئاً؟** لا تحتاج إلينا ولا إلى تطبيق. افتح بطاقتك أنت في جهات اتصال الهاتف وشاركها، فيحفظها الطرف الآخر. أو أنشئ صفحة بسيطة فيها اسمك ومهنتك ورقم، ثم رمز QR يفتحها. جرّبها على هاتفين. هذا يكفي.`,
        `**تبحث عن بطاقات مطبوعة؟** اقصد مطبعة. نصيحة واحدة: لا تطبع إلا ما يتغيّر قليلاً، أي الاسم والشركة وعنواناً قصيراً ورقم الاستقبال. هكذا تبقى بطاقاتك صحيحة مدة أطول.`,
      ] },
      { heading: 'أربع قطع، تُنسى واحدة منها', body: [
        `«بطاقة عمل رقمية» أو «بطاقة أعمال NFC» أو «بطاقة أعمال برمز QR» أو «بطاقة ذكية»: تتغيّر الكلمات، والقطع هي نفسها.`,
      ], preOrdered: [
        `**الشيء الملموس.** بطاقة من ورق أو بلاستيك، بشريحة أو من دونها، وعليها رمز مطبوع. أو شاشة الهاتف وحدها.`,
        `**العنوان.** بضعة أحرف، في الشريحة وفي الرمز. لا يتغيّر أبداً.`,
        `**الصفحة.** الاسم والوظيفة وزر الاتصال والوثيقة. تتغيّر عند الحاجة.`,
        `**العودة.** اسم الشخص الذي قابلته، وما يبحث عنه، وما وعدته به. هذه هي القطعة المنسية.`,
      ], after: [
        `القطع الثلاث الأولى توصل بياناتك إلى شخص ما. والرابعة توصل إليك بياناته. **البطاقة التي لا عودة منها، ولو كانت فيها شريحة، تبقى بطاقة أُعطيت بلا متابعة.**`,
      ] },
      { heading: 'ستة فرق وست حركات مختلفة', body: [
        `الأداة نفسها لا تخدم الجميع بالطريقة نفسها. ابحث عن السطر الذي يخصّك: الحركة التي تهمّ، وما يُخشى منه، وما يقضي على المشروع.`,
      ], preOrdered: [
        `**فريق المبيعات في المعارض.** الحركة: أن تعطي البطاقة ثم تكتب جملة واحدة قبل الشخص التالي. الخوف: أن تضيع جهة الاتصال المهمة بين غيرها. ما يقضي على المشروع: استمارة من عشر خانات، وقوفاً ووسط الضجيج.`,
        `**المندوبون في الميدان، في العقار أو لدى العيادات الطبية.** الحركة: ترك بطاقة لدى شخص مشغول. الخوف: أن يُنسى المندوب قبل المساء. ما يقضي على المشروع: صفحة تتحدث عن الشركة لا عن الزيارة.`,
        `**الشركة ذات الفروع المتعددة.** الحركة: التوجيه إلى الفرع المناسب. الخوف: عنوان قديم على مئة بطاقة. ما يقضي على المشروع: أن يصنع كل فرع بطاقاته وحده.`,
        `**الحرفيون الذين يعملون في بيت الزبون.** الحركة: ترك بطاقة على لوحة الكهرباء أو على سخّان الماء، ثم تلقّي مكالمة بعد سنة. الخوف: رقم تغيّر في هذه الأثناء. ما يقضي على المشروع: صفحة ثقيلة في قبو بلا شبكة.`,
        `**المجموعة ذات العلامات المتعددة.** الحركة: شخص واحد بصفتين وصفحتين. الخوف: اختلاط صور العلامات. ما يقضي على المشروع: قالب واحد مفروض على كل العلامات.`,
        `**من يؤسس خدمة.** الحركة: فتح حساب لشركة وتركها تعمل وحدها. الخوف: الاعتماد على زبون كبير واحد. ما يقضي على المشروع: بيع البطاقات ونسيان العودة.`,
      ], after: [
        `أما المندوبون الذين يسجّلون الطلبات في جولاتهم فيحتاجون إلى أداة أخرى: اقرأ عن [البيع المسبق في الميدان](${L.prevente}). **نحن نتحدث هنا عن الاتصال الأول، لا عن الطلب.**`,
      ] },
      { heading: 'ثلاثون بطاقة وأربعة وعشرون شهراً', body: [
        `لنأخذ فريقاً على سبيل المثال: 30 شخصاً، و30 مجموعة من البطاقات طُبعت في اليوم نفسه. ثم تمضي الأيام. كتبنا قائمة ثابتة من 26 تغييراً على مدى 24 شهراً: ثمانية أرقام هاتف، وست وظائف، وبريد إلكتروني واحد، وأربع مغادرات، وأربعة وافدين جدد، وفرع من ستة أشخاص ينتقل في الشهر العاشر، وعنوان الموقع الذي يتغيّر في الشهر الثامن عشر، والمقر الذي ينتقل في النهاية.`,
        `طابع لكل شخص. وتصير البطاقة خاطئة ما إن يصبح سطر واحد منها غير صحيح. **حرّك الأشهر إلى الأمام.**`,
      ], visual: 'album', after: [
        `بعد ستة أشهر تصبح ست بطاقات خاطئة وتبقى 24 صحيحة. وبعد 12 شهراً تصبح 16 خاطئة. وفي الشهر الثامن عشر يتغيّر عنوان الموقع، فتصير البطاقات الثلاثون كلها خاطئة في اليوم نفسه. وفي النهاية، يبقى أربعة أشخاص وصلوا بعد الطباعة بلا بطاقة.`,
        `أما على الصفحة، فالتغييرات نفسها تتطلب سبعة تصحيحات في ستة أشهر، و26 تصحيحاً في 24 شهراً. كل تصحيح يتم مرة واحدة، في مكان واحد، ويسري على البطاقات التي أُعطيت من قبل. قائمتك ستكون مختلفة. اكتبها: تأخذ نصف صفحة، وتحسم أمر المشروع أفضل من عرض تجريبي.`,
      ] },
      { heading: 'خمس طرق لإعطائها وثمانية لقاءات', body: [
        `هذه ثمانية لقاءات على سبيل المثال. قاعدتنا صارمة: نحسب جهة الاتصال إذا كان أمام الطرف الآخر اسم ووسيلة للجواب قبل أن يغادر المكان. **ضع العلامات وأزلها.**`,
      ], list: [
        `**الشريحة التي تُلمس** تخدم الهاتف الحديث، وتخدمك أيضاً حين ينطفئ هاتفك أنت، لأن الشريحة في البطاقة. ولا تنفع مع هاتف بلا قارئ NFC، ولا في مكالمة بالفيديو، ولا مع غلاف معدني في مثالنا.`,
        `**رمز QR،** على البطاقة أو على الشاشة، يخدم كل من لديه كاميرا وشبكة. بل يمرّ حتى عبر مكالمة بالفيديو.`,
        `**العنوان القصير المطبوع** يُكتب على الهاتف، ويُملى في مكالمة بالفيديو. ومن دون شبكة لا يفتح شيئاً في تلك اللحظة.`,
        `**ملف جهة الاتصال المرسل** يخرج من هاتفك في رسالة. فهو يحتاج إلى شبكة، وإلى هاتف مشحون من جهتك.`,
        `**الاسم والرقم بالحبر** ينفعان بلا شبكة، ومع شخص لا يفتح أي رابط من غريب. وفي مكالمة بالفيديو تبقى البطاقة من جهتك أنت من الشاشة.`,
        `**الشخص الثامن لا يرغب في تبادل شيء.** لا طريقة «تكسبه». نشكره، ونعيد البطاقة إلى مكانها.`,
      ], visual: 'tri', after: [
        `الشريحة وحدها تخدم لقاءين من ثمانية. والشريحة مع الرمز تخدمان خمسة. والرمز مع الحبر يخدمان سبعة. والطرق الخمس معاً تخدم سبعة أيضاً.`,
        `اقرأ هذا جيداً: في هذا المثال لا تضيف الشريحة أي شخص ما دام الرمز موجوداً. إنها تضيف سهولة وحركة جميلة وسريعة. هذا سبب وجيه للرغبة فيها، بشرط ألا تعتمد عليها وحدها. **الثنائي المتين هو رمز وقليل من الحبر.**`,
      ] },
      { heading: 'شريحة NFC بكلمات بسيطة', body: [
        `تحتوي بطاقة أعمال NFC على شريحة وهوائي رفيع مخفيين في سُمكها. إليك ما يجب أن تعرفه قبل أن تطلبها.`,
      ], list: [
        `**لا بطارية فيها.** يمنحها الهاتف قليلاً من الطاقة أثناء القراءة. ويتحدث منتدى NFC Forum عن مدى نموذجي [يصل إلى سنتيمترين](${L.forum}): فالمطلوب أن تلمس، لا أن تمرّ من فوقها.`,
        `**من جهة iPhone،** تذكر Apple أن [القراءة من دون تطبيق متاحة ابتداءً من iPhone XS، حين يكون الهاتف قيد الاستعمال](${L.apple}). يظهر إشعار، ويجب الضغط عليه. وتذكر الصفحة أيضاً حالات لا تعمل فيها القراءة: الكاميرا قيد الاستعمال، ووضع الطيران، ومحفظة Wallet قيد الاستعمال.`,
        `**من جهة Android،** تقول الوثائق إن الهاتف يبحث في العموم عن الشرائح [حين تكون الشاشة مفتوحة، إلا إذا كانت NFC معطّلة في الإعدادات](${L.android}). وبعض الهواتف لا قارئ فيها أصلاً.`,
        `**المعدن قد يعيق القراءة.** في مثالنا لا تُقرأ البطاقة ذات الغلاف المعدني. وقد تُقرأ بطاقتك: جرّب نسخة واحدة بالغلاف الذي اخترته، ثم ضعها على طاولة معدنية، قبل أن تطلب مئتين.`,
        `**للهوائي مكان محدد.** ولا شيء يدل عليه من الخارج. اطبع علامة صغيرة، «المس هنا»، وجرّب مع الطرف الآخر، فقد لا يعرف أين يوجد القارئ في هاتفه.`,
      ], after: [
        `وإذا لم يحدث شيء؟ لا نعيد المحاولة خمس مرات أمام زبون. نقلب البطاقة ونُري الرمز. **بطاقة NFC بلا رمز QR على ظهرها، في الجزائر أو في غيرها، تُحرج فريقك أمام أول هاتف قديم.**`,
      ] },
      { heading: 'رمز QR: قصير وواضح التباين وكبير بما يكفي', body: [
        `هذا هو الحساب الحقيقي في هذه الصفحة. يكبر رمز QR على درجات تسمى إصدارات. وكلما وضعت فيه أحرفاً أكثر، زاد عدد مربعاته. وإذا طُبع بالحجم نفسه، صار كل مربع أصغر.`,
        `نأخذ [الجدول الرسمي للسعات](${L.qr})، بمستوى التصحيح M ونمط البايت، ورمزاً عرضه 20 مم من دون حساب الهامش الأبيض. **أضف أحرفاً.** نفترض أحرفاً لاتينية بسيطة: فالحرف العربي أو الحرف ذو العلامة يأخذ أكثر من بايت واحد.`,
      ], visual: 'loupe', after: [
        `مع 30 حرفاً، أي عنوان قصير، يكون في كل ضلع 29 مربعاً، وضلع المربع الواحد 0.69 مم. ومع 250 حرفاً، أي بطاقة اتصال كاملة، يصير في كل ضلع 61 مربعاً، وضلع المربع الواحد 0.33 مم. ومع 300 حرف ننزل إلى 0.29 مم. العنوان القصير يعطي مربعات كبيرة. والبطاقة الكاملة تعطي غباراً.`,
        `أما الشريحة، فلنأخذ طرازاً تعلن بطاقته التقنية عن [144 بايت للمستخدم](${L.nxp}). نحسب 13 بايت للتغليف: خمسة كتبها الصانع من قبل، وثمانية حول النص. فيبقى 131 مكاناً. نص من 130 حرفاً يتسع له المكان. ونص من 140 حرفاً لا يتسع له.`,
      ], ordered: [
        `**لون غامق على خلفية فاتحة،** لا العكس أبداً، ولا فوق صورة.`,
        `**هامش أبيض من كل الجهات،** ولو أزعج التصميم.`,
        `**لا شعار في الوسط قبل التجربة** على عشرة هواتف.`,
        `**سطر مكتوب بالأحرف بجانب الرمز:** العنوان القصير، لمن يفضّل أن يقرأه قبل أن يفتحه.`,
      ] },
      { heading: 'ما يدخل في الشريحة وما لا يدخل', body: [
        `الإغراء أن تضع فيها كل شيء: الاسم والوظيفة وثلاثة أرقام والعنوان. عندها تعمل البطاقة من دون شبكة. هذا صحيح. لكن لن يمكن تصحيحها بعد ذلك.`,
      ], list: [
        `**نضع فيها شيئاً واحداً:** العنوان القصير، بصيغة https.`,
        `**ولا نضع فيها** الرقم الشخصي، ولا الوظيفة، ولا كلمة سر، ولا اسم المعرض.`,
        `**رمز لكل بطاقة، لا لكل شخص فقط.** إذا ضاعت بطاقة أوقفناها وحدها، واستمرت البطاقات الأخرى.`,
        `**العنوان نفسه في الشريحة وفي رمز QR،** مع علامة صغيرة تقول من أين جاءت الزيارة. ولا شيء عن الشخص.`,
        `**ثم نقفل الشريحة.** وإلا استطاع أي هاتف فيه قارئ أن يكتب فيها عنواناً آخر. تصف البطاقة التقنية للصانع [قفلاً يجعلها للقراءة فقط ولا رجعة فيه](${L.nxp}). فتحقّق من العنوان قبل القفل، لا بعده.`,
      ], after: [
        `**وماذا عن الحالة التي تلزم فيها البيانات نفسها؟** فريق يعمل دائماً بلا شبكة يستطيع أن يطبع رمزاً ثانياً فيه اسم ورقم الاستقبال، ولا شيء غيرهما. فما يتغيّر قليلاً يمكن أن يعيش داخل الرمز.`,
      ] },
      { heading: 'عنوان تملكه أنت، قصير، ويبقى بعد المغادرة', body: [
        `إذا كان العنوان المكتوب في بطاقاتك ملكاً لغيرك، فبطاقاتك كذلك. ويوم تغيّر تلك الخدمة شروطها أو تُغلق، لن تستطيع تصحيح شيء.`,
      ], list: [
        `**على نطاقك أنت.** مثلاً «societe.example/c/7k2p». ومع https:// في البداية يصبح طوله 30 حرفاً.`,
        `**من دون اسم الشخص.** حين يغادر كريم، يمكن أن يقود «/c/7k2p» إلى من يتولى منطقته. أما «/karim» فيروي قصة انتهت.`,
        `**سهل الإملاء.** لا حرف «l» ورقم «1» يتشابهان، ولا أحرف كبيرة إلزامية.`,
        `**لا يمكن تخمين ما يليه.** إذا وُجد 7k2p فلا يجوز أن يفتح 7k2q بطاقة الشخص التالي. وإلا نسخ أحدهم بيانات فريقك كله في أمسية واحدة.`,
        `**لا يُعاد استعمال عنوان أبداً** لغرض آخر. فقد تخرج بطاقة من سنة 2027 من دُرج في سنة 2031.`,
      ], after: [
        `كل شيء يعتمد عندئذ على نطاق يُجدَّد. من يدفع ثمنه؟ وباسم من؟ ومن يستلم التذكير إذا غادر ذلك الشخص؟ الجواب في صفحة [اسم النطاق والاستضافة](${L.domaine}). **اكتب اسمين في المفكرة، لا اسماً واحداً.**`,
      ] },
      { heading: 'يوم يتغيّر شيء ما', body: [
        `بطاقتان على سبيل المثال، للشخص نفسه. البطاقة أ تحمل البيانات داخل شريحتها ورمزها. والبطاقة ب تحمل عنواناً تملكه أنت. وعلى كلتيهما لا يقول الحبر سوى اسم الشخص واسم الشركة. **اختر ما يحدث.**`,
      ], visual: 'retour', after: [
        `الرقم يتغيّر: البطاقة أ تقود إلى خط لا يجيب عليه أحد، ولا أحد يستطيع تصحيحها. والبطاقة ب تُصحَّح في المكتب، ولا يُعاد طبع شيء. الشخص يغادر: البطاقة أ تستمر في إعطاء رقمه، والبطاقة ب تعطي اسم من يتولى الأمر بعده. البطاقة تضيع: تبقى البطاقة أ مقروءة لمن يجدها، وتعرض البطاقة ب عبارة «بطاقة معطّلة».`,
        `البطاقة ب ليست كاملة، ومن الأفضل أن تعرف ذلك من قبل. إذا غيّرت الشركة اسمها صار الحبر خاطئاً على البطاقتين، ووجب إعادة طبع 30 مجموعة. وإذا توقف الاشتراك في الخدمة لم تتأثر البطاقة أ، وانتظرت البطاقة ب أن يُوجَّه النطاق إلى صفحة أخرى. وإذا لم يُجدَّد النطاق صمتت كل البطاقات من نوع ب في اليوم نفسه، بينما تستمر البطاقة أ. وإذا لم يستطع أحد استرجاعه، وجب إعادة طبع 30 مجموعة. وأخيراً، من دون شبكة لا تُفتح صفحة البطاقة ب.`,
        `**نختار إذن البطاقة ب مع ثلاثة احتياطات:** نطاق باسم الشركة، وتجديد يراقبه شخصان، واسم مع رقم الاستقبال مطبوعان بالحبر.`,
      ] },
      { heading: 'الصفحة: ما يُرى من دون تمرير', body: [
        `شخص واقف، الهاتف في يد وفنجان القهوة في الأخرى. أمام صفحتك بضع ثوانٍ.`,
      ], preOrdered: [
        `**وجه أو شعار، واسم، ووظيفة واضحة.** «مسؤول المبيعات، منطقة الشرق» أنفع من لقب غامض.`,
        `**زر كبير واحد.** الزر الذي يخدم عملك: «احفظ جهة الاتصال» أو «اترك بياناتي».`,
        `**ثم ثلاثة أزرار صغيرة:** الاتصال، والكتابة على WhatsApp، والطريق إلى المكان.`,
        `**وثيقة واحدة لا غير:** الكتالوج أو البطاقة التقنية أو أوقات العمل. مع كتابة حجم الملف بجانبها.`,
        `**جملة تذكّر باللقاء:** «التقينا في المعرض. وهذا ما تحدثنا عنه.»`,
      ], after: [
        `زر «احفظ جهة الاتصال» يفتح البطاقة في دفتر الهاتف، بالاسم الصحيح والرقم الصحيح. تحقّق منها على عدة أجهزة: فقد تظهر الخانة بشكل مختلف من دفتر إلى آخر.`,
        `**وصفحة خفيفة، خفيفة جداً.** في قاعة ممتلئة يتقاسم الجميع الشبكة. صورة صغيرة، بلا فيديو، وبلا خطوط تُحمَّل، والنص أولاً. أما موقع الشركة نفسه فاقرأ عنه في صفحة [الموقع التعريفي](${L.vitrine}): البطاقة تقود إليه ولا تحل محله.`,
      ] },
      { heading: 'ثلاث لغات، واسم يُكتب بطريقتين', body: [
        `في المعرض نفسه يحدّثك الناس بالفرنسية والعربية والإنجليزية خلال ساعة واحدة.`,
      ], list: [
        `**الصفحة تتبع لغة الهاتف،** وتسمح بتغييرها بحركة واحدة، من دون بحث.`,
        `**الاسم يُكتب مرتين:** ياسين بن علي، Yacine Benali. وفي البطاقة المحفوظة أيضاً، حتى يجدك من يبحث بأي من الكتابتين.`,
        `**الوظيفة تُترجم بعناية.** فعبارة «Chargé d’affaires» لا مقابل حرفياً لها. اسأل الشخص المعني.`,
        `**الرقم يبدأ برمز البلد (213)،** في كل اللغات. يجب أن يستطيع من هو خارج البلد أن يتصل من دون تفكير.`,
        `**وللعنوان أيضاً صيغتان:** التي نكتبها، والتي نقولها لسائق السيارة.`,
      ], after: [
        `لاتجاه القراءة والأرقام والتواريخ صفحة خاصة: [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'ما لا يُنشر', body: [
        `البطاقة الورقية تدخل جيباً واحداً. والصفحة يمكن نسخها ألف مرة. فالقائمة إذن ليست نفسها.`,
      ], list: [
        `**الرقم الشخصي.** رقم العمل أو رقم الاستقبال يكفي.`,
        `**عنوان البيت،** ولو كان «للطريق فقط».`,
        `**صورة من دون موافقة صاحبها.** وإذا غيّر رأيه، أُزيلت الصورة في اليوم نفسه.`,
        `**أوقات الحضور.** عبارة «غائب حتى يوم 15» تخبر أشخاصاً كثيرين بأكثر مما ينبغي.`,
        `**الهيكل التنظيمي.** صفحة لكل شخص، بلا قائمة علنية للفريق كله.`,
        `**بيانات الزوار.** لا تظهر بياناتهم أبداً على صفحة مفتوحة.`,
      ], after: [
        `ينبغي لكل فرد من الفريق أن يرى صفحته كما يراها شخص غريب، قبل أن تُفتح. **اطلب موافقة الشخص نفسه، لا موافقة مسؤوله فقط.** أما القواعد التي تنطبق على البيانات، فاسأل عنها مختصاً.`,
      ] },
      { heading: 'طريق العودة', body: [
        `هذا هو العنوان المكتوب على ظهر الظرف. فتح الشخص صفحتك قبل لحظة. ويستطيع بالحركة نفسها أن يترك لك بياناته.`,
      ], preOrdered: [
        `**خانتان أو ثلاث.** اسم، ورقم أو بريد إلكتروني، وما يبحث عنه إن شاء. ولا شيء غير ذلك.`,
        `**جملة واضحة فوق الزر.** «ستكتب لك سامية هذا الأسبوع بشأن عرض السعر. لا شيء غير ذلك.» هكذا يعرف من سيكتب، ومتى، ولماذا.`,
        `**جواب فوري:** الوثيقة الموعودة، واسم الشخص الذي سيكتب.`,
        `**باب للخروج.** «احذف بياناتي»، في الرسالة نفسها.`,
        `**وحالة غياب الشبكة:** يكتب فريقك الملاحظة باليد على الهاتف، وتُرسل فيما بعد. اقرأ عن [العمل بلا شبكة](${L.offline}).`,
      ], after: [
        `لا تُجبر أحداً أبداً. تُفتح الصفحة كاملة من دون أن يترك الزائر شيئاً. **من يعطي رقمه لأنه ينتظر منك شيئاً لا يحتاج إلى ملاحقة. يكفي أن تفي بالوعد.**`,
      ] },
      { heading: 'الملاحظة التي تُكتب في الدقيقة نفسها', body: [
        `يوم على سبيل المثال: 24 لقاءً. وفرضيتنا بسيطة. عند كل وقفة يتذكر البائع بوضوح آخر ثلاث محادثات. أما التي قبلها فصارت اسماً على بطاقة. ثم يكتب مرة أخيرة في نهاية اليوم. **كم لقاءً تترك بين ملاحظتين؟**`,
      ], visual: 'bande', after: [
        `ملاحظة كل ستة لقاءات: 12 خطوة مكتوبة، و12 اسماً مجرّداً، وأربع وقفات. ملاحظة كل ثلاثة لقاءات: 24 خطوة مكتوبة، ولا اسم مجرّداً، وثماني وقفات. والكتابة بعد كل لقاء تعطي أيضاً 24 خطوة، لكن مع 24 وقفة. وملاحظة كل 12 لقاءً: ست خطوات فقط.`,
        `هذا الحساب الصغير يترك أشياء كثيرة جانباً. فقد تبقى محادثة لافتة في الذاكرة، وتُمحى أخرى في ثلاث دقائق. ولا يحسب تعب ما بعد الظهر، ولا جودة الجملة. إنه يقول شيئاً واحداً: اعثر على إيقاعك، ثم حافظ عليه.`,
      ], ordered: [
        `**جملة، لا تقرير.** «يريد عرض سعر لموقعين، نتصل به يوم الثلاثاء، يتحدث العربية.»`,
        `**بالصوت لمن يفضّل ذلك.** عشر ثوانٍ أثناء المشي، تُحوَّل بعدها إلى نص، ثم تُراجَع.`,
        `**خطوة تالية وتاريخ دائماً.** كلمة «مهتم» ليست خطوة تالية.`,
        `**دقيقة محمية.** يستقبل الزميل المجاور الزائر التالي. وهذا يُرتَّب قبل المعرض.`,
      ] },
      { heading: 'من البطاقة إلى المتابعة', body: [
        `كُتب اللقاء. إلى أين يذهب؟ إلى سطر واحد، في المكان نفسه الذي فيه بقية زبائنك. ليس هذا موضوع الصفحة، لكن الوصلة يجب أن تكون نظيفة.`,
      ], list: [
        `**المصدر دائماً:** أي معرض، وأي يوم، وأي بطاقة، ومن من الفريق.`,
        `**لا تكرار.** المشتري نفسه تحدث مع زميلين. سطر واحد وملاحظتان. والموضوع كله في صفحة [ملف الزبون الواحد](${L.unique}).`,
        `**تذكير باسم.** «يوم الثلاثاء تتصل سامية.» التذكير الموجّه إلى «الفريق» لا يقرؤه أحد.`,
        `**حالة بسيطة:** للاتصال، تمّ، موعد محدد، ليس الآن.`,
        `**فرز في الصباح التالي،** عشرون دقيقة، والجميع معاً. من يتولى من؟ ومن نكتفي بشكره؟`,
      ], after: [
        `أما الباقي، أي عروض الأسعار والتذكيرات والتوقعات، فهو عمل برنامج إدارة علاقات الزبائن: اقرأ عن [برنامج CRM](${L.crm}). إذا كان لديك واحد، فالبطاقة تكتب فيه ولا تنشئ واحداً ثانياً. وأما التسجيل والشارات في فعالية تنظمها أنت، فموضوع آخر: [إدارة فعالية](${L.event}).`,
      ] },
      { heading: 'البطاقات الورقية التي تستلمها', body: [
        `ستعطي بطاقة رقمية، وستستلم ورقاً أيضاً. لا بأس. صورة واحدة، والذكاء الاصطناعي يقترح الخانات.`,
      ], list: [
        `**ما يستطيع فعله:** قراءة اسم ورقم وبريد إلكتروني مطبوعة، ووضعها في خاناتها. بأي دقة، على بطاقات بلغتين؟ قِس ذلك بخمسين بطاقة من بطاقاتك أنت.`,
        `**ما قد يخطئ فيه:** رقم تحت لمعة ضوء، أو خط زخرفي، أو رقمان أحدهما فقط هو الصحيح.`,
        `**ما يُمنع عليه:** إكمال رقم ناقص، أو تخمين وظيفة، أو اختيار صيغة مخاطبة، أو البحث عن الشخص في مكان آخر. الخانة الفارغة تبقى فارغة.`,
        `**ما يفعله الإنسان:** يقارن الصورة بالخانات جنباً إلى جنب، ثم يؤكد.`,
        `**ما نحتفظ به:** البطاقة المكتوبة. أما صورتها فيمكن حذفها بعد التحقق.`,
      ], after: [
        `المبدأ هو نفسه في الفاتورة أو أمر الشراء: [قراءة وثيقة بالذكاء الاصطناعي مع التحقق](${L.lire}). وإذا كنت تفضّل ألا يخرج شيء من عندك، يمكن أن يعمل نموذج خاص على خوادمك: وهذه إحدى طرق [البناء بالذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'من جهة المكتب: وافدون ومغادرون وبطاقات ضائعة', body: [
        `البطاقة بالنسبة إلى الفريق أداة إدارية صغيرة. ومن يديرها ليس مبرمجاً، ولا ينبغي أن يحتاج إلى ذلك.`,
      ], list: [
        `**وافد جديد.** نملأ استمارة ونختار الفرع، فتوجد الصفحة. من دون مبرمج. ولدى الشخص رمز يعرضه على هاتفه منذ اليوم الأول، في انتظار المطبعة.`,
        `**قالب واحد،** مع خانات حرة مختارة بعناية. تبقى الهوية البصرية ثابتة، من دون أن يعيد أحد ثلاثين تصميماً.`,
        `**مغادرة.** تقول الصفحة ببساطة من يتولى الأمر، مع رقم يجيب. ولا تعلّق على المغادرة.`,
        `**بطاقة ضائعة.** نعطّلها، ونربط بطاقة جديدة بالشخص نفسه.`,
        `**تغيير يخص الجميع:** عنوان فرع أو رقم الاستقبال. نصحح سطراً واحداً، فتتبعه كل الصفحات.`,
        `**الصلاحيات.** يعدّل كل شخص صورته ولغاته. ويعدّل المكتب الوظيفة والفرع. ويحفظ السجل من غيّر ماذا: اقرأ عن [الأدوار والصلاحيات](${L.roles}).`,
      ], after: [
        `في شركة لديها دليل للموظفين، يجب أن تقرأ البطاقة منه، لا أن تنسخه. **ومن عُطّل حسابه في الدليل لا ينبغي أن يستطيع تعديل صفحته في مساء اليوم نفسه.**`,
      ] },
      { heading: 'القياس من دون مراقبة', body: [
        `«340 زيارة!» وماذا بعد؟ الزيارة ليست شخصاً. المشتري نفسه يفتح الصفحة ثلاث مرات، ويفتحها برنامج آلي أيضاً.`,
      ], list: [
        `**جهات الاتصال العائدة:** أشخاص تركوا أسماءهم، أو كتبها الفريق.`,
        `**الخطوات التالية المكتوبة،** مع تاريخ.`,
        `**الخطوات المنجزة في وقتها.** هنا نربح أو نخسر.`,
        `**المواعيد المحصَّلة،** بحسب المعرض والمصدر.`,
        `**صفحات لم تُفتح قط.** بطاقة لا يلمسها أحد ربما وُضعت في مكان غير مناسب، أو لم تُعطَ أبداً.`,
        `**الأخطاء:** عنوان غير موجود، أو صفحة بطيئة جداً، أو بطاقة معطّلة ما زالت متداولة.`,
      ], after: [
        `لا تحاول أن تعرف أين يمشي الشخص، ولا أن تتعرّف إليه على موقع آخر. لا شيء مخفياً: ما تحسبه يجب أن تستطيع كتابته في أسفل الصفحة. **واحذر من جمل مثل «عدد كذا من البطاقات ينتهي في سلة المهملات». لم نجد لها مصدراً متيناً، ولذلك لا نذكر أي رقم منها.**`,
      ] },
      { heading: 'اللمس والمسح من دون الوقوع في خدعة', body: [
        `البطاقة تفتح رابطاً. فالمسألة إذن مسألة ثقة، في الاتجاهين.`,
      ], list: [
        `**الشريحة مقفلة** قبل أن تُوزَّع. ونجرّبها: يجب أن تفشل محاولة الكتابة.`,
        `**يمكن تغطية الرمز.** يصف المركز الوطني السويسري للأمن السيبراني رموزاً احتيالية [تُلصق فوق رموز عدّادات مواقف السيارات، وينصح بلمس الرمز بالإصبع لكشف أي ملصق](${L.ncsc}). في جناحك، انظر إلى ملصقاتك أنت كل صباح.`,
        `**العنوان يُقرأ.** نطاقك، بصيغة https، ولا شيء غيره. وينصح المركز نفسه بالتحقق من العنوان المعروض قبل فتحه. فالعنوان الذي لا صلة له باسمك يجعل الناس يترددون، وهم على حق.`,
        `**لا كلمة سر ولا دفع ولا وثيقة هوية** على هذه الصفحة. أبداً. واكتب ذلك عليها.`,
        `**دخول المكتب محمي** بتحقق من خطوتين. فمن يعدّل بطاقاتك يستطيع أن يرسل كل زبائنك إلى مكان آخر.`,
        `**الاستمارات تستقبل رسائل مزعجة.** يكفي حد لعددها وفحص لا يلاحظه الزائر. بلا صور يُطلب فك رموزها وقوفاً في ممر.`,
      ], after: [
        `ونقطة أخيرة أكثر إنسانية. **إذا سمع فريقك «أنا لا أمسح أي رمز»، أجاب «بالتأكيد»، وقدّم البطاقة التي كُتب عليها الرقم.**`,
      ] },
      { heading: 'في محفظة الهاتف', body: [
        `تحفظ Apple Wallet وGoogle Wallet التذاكر وبطاقات الولاء. فهل تحفظان بطاقة أعمالك؟`,
      ], list: [
        `**Apple Wallet** تقبل، إضافة إلى التذاكر وبطاقات المتاجر، [أي نوع آخر من البطاقات](${L.awallet})، مثل بطاقة عضوية أو وصل استلام.`,
        `**Google Wallet** تعرض [بطاقة عامة للاستعمالات التي لا تدخل في أي فئة أخرى](${L.gwallet})، مع خانات تسميها أنت. أما المعلومات الشخصية الحساسة، فتحيل الصفحة إلى نوع خاص مخصّص لاستعمالات موافَق عليها مسبقاً. اطرح السؤال قبل البناء.`,
        `**ما تنفع فيه:** يجد عضو فريقك رمز QR بحركة واحدة، من دون أن يبحث عن التطبيق.`,
        `**ما لا تنفع فيه:** الطرف الآخر يفتح صفحة على أي حال. والعودة تمرّ بك دائماً.`,
      ], after: [
        `يلزم حساب لدى Google وحساب لدى Apple، باسم شركتك. **هي إضافة جميلة للإصدار الثاني، وليست نقطة بداية.** وإذا كنت تفكر في النقاط والمكافآت، فذلك [برنامج الولاء](${L.fidelite}).`,
      ] },
      { heading: 'خدمة جاهزة أم صفحة صغيرة أم تطبيق', body: [
        `ثلاثة أجوبة صادقة. والجواب المناسب يتوقف على فريقك، لا على مهنتنا.`,
      ], preOrdered: [
        `**تكفي خدمة جاهزة** لبضعة أشخاص، مع تغييرات قليلة ومن دون ربط بأدواتك. وقبل التوقيع اطرح سؤالين: هل العنوان المكتوب في البطاقة على نطاقك أنت؟ وكيف تسترجع جهات اتصالك يوم تغادر؟`,
        `**يكفي قسم صغير في موقعك** لفريق مستقر. صفحة لكل شخص، وقالب واحد، واستمارة عودة تصل إلى المكان الصحيح. ويستطيع من يعتني بموقعك أن ينجزه.`,
        `**يستحق التطبيق المخصص النقاش** حين توجد فروع وعلامات ومغادرات متكررة، أو برنامج CRM يجب تغذيته، أو عمل بلا شبكة، أو بطاقات تُباع لآخرين.`,
      ], after: [
        `هل يجب أن يثبّت الفريق شيئاً؟ لعرض رمز وكتابة ملاحظة، قد يكفي [تطبيق ويب قابل للتثبيت](${L.pwa}). أما تطبيق المتاجر فيصبح له معنى حين نقرأ الشرائح، أو نكتب الملاحظات بلا شبكة طوال اليوم، أو نصوّر البطاقات بالجملة. وما نبنيه على الهاتف موجود في [هذه الصفحة](${L.mobile}). **أما الزوار فلا يثبّتون شيئاً. أبداً.**`,
      ] },
      { heading: 'تريد أن تبيعه لشركات أخرى', body: [
        `تطبيق بطاقات أعمال على الإنترنت، بالاشتراك، لشركات جزائرية: الفكرة قائمة إذا كنت تبيع المتابعة لا البلاستيك.`,
      ], list: [
        `**كل شركة مفصولة عن الأخرى.** بطاقاتها وجهات اتصالها وصلاحياتها. والتجربة: ادخل بحساب إحداهما وحاول أن تفتح بطاقة من الأخرى.`,
        `**لكل شركة نطاقها.** «carte.sonnom.example»، مع شهادة تتجدد وحدها. بناء ذلك أصعب مما يبدو، وهو ما يطمئن زبائنك.`,
        `**التصدير موجود منذ اليوم الأول.** جهات الاتصال والصفحات والرموز، في ملف مقروء.`,
        `**النهاية مكتوبة مسبقاً.** ماذا يحدث للبطاقات الموزَّعة حين يتوقف الزبون عن الدفع؟ تحويل إلى صفحة يختارها، خلال مدة معلنة. أما تعطيل بطاقات أُعطيت من قبل فسيصنع لك سمعة، وليست السمعة الطيبة.`,
        `**المطبعة شريك.** هي تبيع البطاقة الملموسة، وأنت تتولى الصفحة. وتحتاج إلى شاشة تربط مئة بطاقة بمئة شخص من دون خطأ.`,
        `**مهنة واحدة أولاً.** الوكالات العقارية، أو المخابر، أو فرق التركيب. لا الجميع.`,
      ], after: [
        `للاشتراك ومواعيد الدفع والتحصيل صفحة خاصة: [إطلاق SaaS في الجزائر](${L.saasblog}).`,
      ] },
      { heading: 'التجربة: عشرة هواتف وطاولة معدنية', body: [
        `خمسة أشخاص من الفريق، وقاعة، وصباح واحد. نبحث عمّا يتعطل.`,
      ], preOrdered: [
        `**عشرة هواتف مختلفة.** قديمة وحديثة، وواحد شاشته مشقوقة، وواحد بغلاف سميك. ولكل منها: الشريحة، والرمز، والعنوان المكتوب باليد.`,
        `**قاعة بلا شبكة،** أو وضع الطيران. ماذا يبقى؟ يجب أن يكفي الاسم والرقم بالحبر.`,
        `**طاولة معدنية.** البطاقة موضوعة عليها، ثم مرفوعة في الهواء.`,
        `**شخص أعسر،** وشخص لا يرى جيداً من قريب. هل يقع الزر تحت الإبهام؟ وهل يُقرأ النص؟`,
        `**مغادرة مُحاكاة.** نزيل شخصاً في الساعة العاشرة. بعد خمس دقائق، ماذا تعرض بطاقته؟ وهل ما زال يستطيع الدخول؟`,
        `**بطاقة ضائعة.** نعطّلها، ثم يلمسها شخص لا يعرف شيئاً.`,
        `**الزائر نفسه مرتين،** مع زميلين. سطر واحد أم سطران في برنامج CRM؟`,
        `**محاولة كتابة على الشريحة.** يجب أن تفشل.`,
      ], after: [
        `ثم فعالية صغيرة حقيقية قبل المعرض الكبير. **وفي يوم الإثنين التالي، اطرح سؤالاً واحداً: «لمن نكتب اليوم؟» إذا جاء الجواب خلال دقيقة، فالأداة جيدة.**`,
      ] },
      { heading: 'متى يكون من الأفضل ألا تبني شيئاً', body: [
        `بصراحة، هذه هي الحالات التي ننصحك فيها بالانتظار.`,
      ], list: [
        `**أنتم ثلاثة.** يكفي ملف جهة اتصال مشترك ودفتر.`,
        `**لا أحد يتصل بعد المعارض.** المشكلة ليست في البطاقة. ابدأ بعشرين دقيقة من الفرز صباح الإثنين.`,
        `**بياناتكم تكاد لا تتغيّر أبداً،** وزبائنكم يحبون الورق. اطبعوا، واحتفظوا بميزانيتكم.`,
        `**تريد قبل كل شيء قطعة جميلة.** هذه رغبة مشروعة. اقصد مطبعة جيدة.`,
        `**لن يحدّث أحد البطاقات.** الصفحة الخاطئة تضلّل مثل البطاقة الخاطئة.`,
        `**خدمة جاهزة تقبل نطاقك وتعيد إليك جهات اتصالك.** جرّبها أولاً.`,
      ], after: [
        `**والورق؟ احتفظ به.** يعمل بلا بطارية وبلا شبكة، ويوضع داخل كتاب. البطاقة الرقمية لا تحل محله، بل تعطيه عنواناً يبقى صحيحاً.`,
      ] },
      { heading: 'اثنتا عشرة كلمة لقسم المعلوماتية', body: [
        `لمن سيقرأ عروض الأسعار، ولك أنت يوم الاجتماع.`,
      ], list: [
        `**NDEF.** صيغة الرسائل داخل شريحة NFC. نصيحة: سجل واحد، أبسط سجل ممكن.`,
        `**URI record.** السجل الذي يحتوي على رابط. نصيحة: هو الذي تفتحه الهواتف من دون تطبيق.`,
        `**vCard.** صيغة ملف جهة الاتصال. نصيحة: جرّب العلامات والعربية والصورة على عدة دفاتر.`,
        `**UID.** الرقم التسلسلي للشريحة، يكتبه الصانع. نصيحة: يعرّف الشريحة ولا يثبت شيئاً.`,
        `**تحويل 302 أو 301.** مؤقت أو دائم. نصيحة: 302 للبطاقة. فقد يحفظ المتصفح التحويل 301 ولا يرى تصحيحاتك بعده.`,
        `**Deep link.** رابط يفتح مكاناً محدداً داخل تطبيق. نصيحة: للفريق، لا للزوار.`,
        `**PWA.** موقع يُثبَّت مثل تطبيق. نصيحة: مناسب لعرض رمز وكتابة الملاحظات.`,
        `**SSO ودليل الشركة.** الدخول بحساب العمل. نصيحة: المغادرة تقطع كل شيء دفعة واحدة.`,
        `**Webhook.** رسالة تُرسل إلى برنامج CRM فور وصول جهة اتصال. نصيحة: احسب حساب الفشل والمحاولة الجديدة.`,
        `**Custom domain.** نطاق الزبون، تخدمه أداتك. نصيحة: اسأل من يجدد الشهادة.`,
        `**Tenant.** شركة زبونة داخل خدمة مشتركة. نصيحة: اطلب تجربة الفصل، لا وعداً.`,
        `**Slug.** نهاية العنوان، «7k2p». نصيحة: يُختار عشوائياً، ولا يُعاد استعماله أبداً.`,
      ] },
      { heading: 'البناء: دليل لكل مرحلة', body: [
        `لا مدة هنا. بل شيء تستطيع أن تلمسه في كل مرحلة.`,
      ], preOrdered: [
        `**قائمة التغييرات** في السنتين الأخيرتين، وقائمة الأشخاص. الدليل: تعرف كم من بطاقاتك الحالية خاطئ.`,
        `**العنوان والنطاق.** الدليل: عنوان قصير يُفتح بصيغة https وباسمك.`,
        `**الصفحة وقالبها.** الدليل: تُفتح في قاعة شبكتها ضعيفة، وباللغات الثلاث.`,
        `**العودة.** الدليل: يملأ شخص غريب خانتين، فيُبلَّغ الشخص المناسب.`,
        `**شاشة المكتب.** الدليل: شخص غير مبرمج ينشئ بطاقة، ثم يحاكي مغادرة.`,
        `**الملاحظة والوصل ببرنامج CRM.** الدليل: لقاء واحد، وسطر واحد، وتاريخ، بلا تكرار.`,
        `**عشر بطاقات للتجربة،** شريحتها مقفلة. الدليل: الهواتف العشرة والطاولة المعدنية.`,
        `**فعالية صغيرة، ثم الفريق كله.** الدليل: قائمة يوم الإثنين، وأمام كل خطوة اسم.`,
      ], after: [
        `لاحظ أن الطباعة تأتي في المرتبة السابعة. **البطاقة الملموسة تأتي بعد العنوان والصفحة والعودة. ومن يطلب ألفي بطاقة أولاً يشبه من يلصق الطوابع قبل أن يكتب العنوان.**`,
      ] },
      { heading: 'طلبك في صفحة واحدة', body: [
        `الورقة نفسها لكل شركة، فتصبح الأجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**كم شخصاً،** وكم فرعاً، وكم علامة.`,
        `**ما تغيّر خلال سنتين:** الأرقام والوظائف والمغادرات.`,
        `**أين تعطون بطاقاتكم:** المعارض والزيارات والورشات ومكالمات الفيديو.`,
        `**الطرق المختارة:** الشريحة، والرمز، والعنوان، وملف جهة الاتصال، والحبر.`,
        `**النطاق،** ومن يملكه.`,
        `**الزر الرئيسي** في الصفحة، زر واحد.`,
        `**خانات العودة،** والجملة التي تقول من سيكتب.`,
        `**اللغات،** ومن يراجع الوظائف.`,
        `**برنامج CRM أو الجدول** الذي يستقبل جهات الاتصال.`,
        `**العمل بلا شبكة:** نعم، لا، أين.`,
        `**من يعدّل ماذا،** ومن يتولى المغادرات.`,
        `**التصدير،** ومصير البطاقات إذا توقفتم.`,
        `**باسم من** الشيفرة والحسابات والنطاق.`,
      ], after: [
        `لكتابة النسخة الطويلة: [دفتر الشروط](${L.cahier}). وللاختيار بين أداة موجودة وأخرى مخصصة: [كيف تقرر](${L.choisir}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء تطبيق بطاقات أعمال رقمية في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ونقولها ببساطة: **لم نتحقّق أيّ هذه الشركات سبق أن بنت أداة كهذه.** اطرح عليها السؤال. هذه قوائم مع مصادرها، بحسب ما تبحث عنه.`,
      ], list: [
        `**تطبيق للفريق:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**خدمة تُباع بالاشتراك:** [تطوير SaaS](${L.saas}).`,
        `**قسم في موقعك:** [وكالات إنشاء المواقع](${L.web}).`,
        `**أداة موصولة ببرامجك:** [تطوير البرامج حسب الطلب](${L.sm}).`,
        `**متابعة الزبائن أولاً:** [برامج CRM](${L.crmlist}).`,
        `**نموذج أولي، وشخص واحد:** [منصات العمل الحر](${L.free}).`,
      ], after: [
        `ثم سبعة أسئلة للجميع، ونحن منهم. **الجواب الجيد يُعرض والهاتف في اليد.**`,
      ], ordered: [
        `**«على أي نطاق يوجد العنوان المكتوب في البطاقة؟»**`,
        `**«شخص يغادر. أرونا ما تعرضه بطاقته بعد ذلك.»**`,
        `**«اقطعوا الشبكة. ماذا يبقى؟»**`,
        `**«هذا هاتف بلا NFC، وهذه طاولة معدنية. لنجرّب.»**`,
        `**«أين تصل جهة اتصال تُركت على الصفحة، ومن يُبلَّغ؟»**`,
        `**«سنتوقف بعد سنة. كيف نغادر، وماذا نأخذ معنا؟»**`,
        `**«ماذا تقيس أداتكم عن الزوار بالضبط؟»**`,
      ] },
      { heading: 'Symloop: أين نستطيع أن نساعدك', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برامج حسب الطلب، وتطبيقات iOS وAndroid، ومنصات ويب، وSaaS، وأنظمة ذكاء اصطناعي، منها الذكاء الاصطناعي الخاص، على خوادم الزبون أو في أوروبا. **أما البطاقات نفسها فاقصد لها مطبعة: نحن نتحدث هنا عن البرنامج الذي وراءها.**`,
        `أربعة أشياء تعرفها قبل أن تكتب إليها.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء:** طرق إعطاء البطاقة، والصفحة، والعودة، والمغادرات، والوصل ببرنامج CRM. وإذا كانت نقطة ما تهمّك، مثل عدد اللغات، فاطلب كتابتها فيه.`,
        `**عرض للعمل كل أسبوعين.** احضر مع الشخص الذي يشرف على الجناح.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** يُقرأ من مصدره.`,
      ], after: [
        `اطّلع على [تطوير البرمجيات](${L.soft})، ثم [اكتب إلينا](${L.contact}) بثلاثة أعداد: كم شخصاً يعطي البطاقات، وكم من البيانات تغيّر خلال سنتين، وكم جهة اتصال من المعرض الأخير تلقّت مكالمة بعده. **العدد الثالث هو الأكثر فائدة.**`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن بطاقة الأعمال الرقمية', faq: [
        { q: 'ما هي بطاقة الأعمال الرقمية؟', a: `عنوان قصير يُعطى بشريحة أو برمز QR أو مكتوباً بالأحرف، ويفتح صفحة محدَّثة فيها اسمك ووظيفتك وزر للوصول إليك. والبطاقة الجيدة تحسب أيضاً حساب العودة: يستطيع الشخص أن يترك لك بياناته، وتعرف من يجب أن يكتب إليه.` },
        { q: 'شريحة NFC أم رمز QR؟', a: `كلاهما، مع الاسم ورقم بالحبر. في مثالنا المكوَّن من ثمانية لقاءات، تخدم الشريحة وحدها لقاءين، وتخدم الشريحة مع الرمز خمسة، ويخدم الرمز مع الحبر سبعة. الشريحة سريعة وأنيقة، والرمز يعمل بكاميرا عادية، والحبر يعمل بلا شيء.` },
        { q: 'هل تعمل مع كل الهواتف؟', a: `الشريحة، لا. تذكر Apple القراءة من دون تطبيق ابتداءً من iPhone XS، وبعض هواتف Android لا قارئ NFC فيها. ورمز QR يحتاج إلى كاميرا وشبكة. لهذا نحتفظ بأكثر من طريقة على البطاقة نفسها.` },
        { q: 'هل تحتاج إلى بطارية أو إنترنت؟', a: `لا بطارية في البطاقة: الهاتف الذي يلمسها يمنحها الطاقة. أما الصفحة فتحتاج إلى الشبكة. وفي قاعة بلا شبكة لا ينفع في تلك اللحظة سوى ما طُبع بالحبر.` },
        { q: 'هل يمكن تغيير البيانات بعد الطباعة؟', a: `نعم، إذا كان الرمز يحمل عنواناً تتحكم فيه. نصحح الصفحة، فتتبعها البطاقات التي أُعطيت من قبل. ولا، إذا كان الرمز يحمل البيانات نفسها، فهي ثابتة. في مثالنا المكوَّن من 30 بطاقة، تصبح 16 خاطئة بعد سنة.` },
        { q: 'ماذا يحدث حين يغادر موظف؟', a: `تقول صفحته من يتولى الأمر بعده، مع رقم يجيب، ويُقطع دخوله. والبطاقات التي أعطاها تبقى تقود إلى الشركة. ولهذا يجب أن يكون العنوان على نطاقك، وألا يحتوي على اسمه.` },
        { q: 'هل يمكن وضعها في محفظة الهاتف؟', a: `هذا ممكن: لدى Apple Wallet وGoogle Wallet نوع عام. وهو يساعد فريقك قبل غيره على إيجاد رمزه. أما المعلومات الشخصية فتحيل Google فيها إلى نوع خاص لاستعمالات موافَق عليها مسبقاً. اطرح السؤال قبل البناء.` },
        { q: 'هل لمس بطاقة أو مسح رمز أمر خطير؟', a: `هذه الحركة تفتح رابطاً. فاقرأ العنوان قبل أن تفتحه، ولا تعطِ أبداً كلمة سر أو دفعاً على صفحة كهذه. ومن جهتك، اقفل الشرائح، واستعمل نطاقك أنت، وتأكد من أن أحداً لم يلصق رمزاً آخر على ملصقاتك.` },
        { q: 'هل تستطيع أن تملأ برنامج CRM؟', a: `نعم. جهة الاتصال التي تُركت على الصفحة، أو كتبها الفريق، تصبح سطراً فيه المصدر والملاحظة وتاريخ الاتصال. ويجب أن تحسب حساب التكرار، ولحظة لا يجيب فيها البرنامج. وإذا لم يكن لديك برنامج، فقد يكفي في البداية جدول معتنى به.` },
        { q: 'هل نستطيع أن نبنيها بأنفسنا؟', a: `لبضعة أشخاص، نعم: صفحة لكل شخص على موقعك، ورمز QR يقود إلى عنوان قصير، واستمارة. والشرائح الفارغة يمكن الكتابة عليها بهاتف. وتصبح مشروعاً مع فروع متعددة، أو مغادرات متكررة، أو عمل بلا شبكة، أو برنامج CRM يجب تغذيته.` },
        { q: 'ورقية أم رقمية؟', a: `كلتاهما. الورق يعمل بلا بطارية وبلا شبكة، ويطمئن من لا يفتح أي رابط. والرقمية تبقى صحيحة حين يتغيّر رقم، وتسمح بالعودة. اطبع ما يتغيّر قليلاً، واترك الباقي للصفحة.` },
        { q: 'علامَ تتوقف الميزانية؟', a: `على عدد الفروع والعلامات، واللغات، والعودة، والعمل بلا شبكة، والوصل ببرنامج CRM، ودليل الموظفين، وقراءة البطاقات المستلمة، والتجارب. أما البطاقات نفسها فاسأل عنها المطبعة. اطلب أولاً نطاق عمل مكتوباً: فمن دونه لا يُقارن الرقم بشيء.` },
      ] },
    ],
    pullQuotes: [
      { after: 6, text: 'الثنائي المتين هو رمز وقليل من الحبر.' },
      { after: 10, text: 'اكتب اسمين في مفكرة تجديد النطاق، لا اسماً واحداً.' },
      { after: 15, text: 'جملة واحدة، وخطوة تالية، وتاريخ.' },
    ],
    cta: { eyebrow: 'عنوان وصفحة وعودة', title: 'كم من بطاقاتك ما زال صحيحاً؟', body: 'احسب بطاقاتك التي أصبحت خاطئة، واختر الزر الرئيسي في صفحتك، وقل لنا أين يجب أن تصل جهات الاتصال. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض للعمل كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.crm, kind: 'المتابعة', name: 'برنامج CRM: الزبائن والتذكيرات وعروض الأسعار' },
      { href: L.unique, kind: 'التكرار', name: 'زبون واحد لا ثلاثة: ملف الزبون الواحد' },
      { href: L.event, kind: 'المعارض', name: 'إدارة فعالية: التسجيل والشارات والاستقبال' },
      { href: L.vitrine, kind: 'الموقع', name: 'موقع تعريفي يجلب الطلبات' },
      { href: L.domaine, kind: 'النطاق', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.lire, kind: 'الذكاء الاصطناعي', name: 'قراءة الوثائق بالذكاء الاصطناعي مع التحقق' },
    ] },
  },
};

const KEYWORDS = "carte de visite numérique, carte de visite NFC, carte de visite digitale, carte de visite QR code, carte de visite NFC Algérie, carte de visite professionnelle, application carte de visite, digital business card, digital business card app, NFC business card, QR code business card, digital business cards for teams, business card app development, بطاقة أعمال رقمية, بطاقة عمل رقمية, بطاقة أعمال NFC, بطاقة أعمال برمز QR, تطبيق بطاقات أعمال";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
