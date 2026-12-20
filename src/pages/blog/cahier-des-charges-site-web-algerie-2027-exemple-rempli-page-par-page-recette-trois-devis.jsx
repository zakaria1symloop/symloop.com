import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis.mjs';

const SLUG = 'cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis';
const FIGURES = ['table', 'rouleau', 'recette'];
const DATE = '2026-12-02';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  contact: '/contact/',
  top: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  paiement: '/solutions-paiement-en-ligne-algerie/',
  cahierapp: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  agenceweb: '/blog/agence-de-developpement-web-algerie-2027-comment-choisir-deux-devis-code-et-comptes-a-votre-nom/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  siteia: '/blog/creer-un-site-internet-avec-ia-algerie-2027-outil-gratuit-ou-agence-ce-que-vous-obtenez/',
  ecommerce: '/blog/comment-creer-un-site-e-commerce-en-algerie-2027-paiement-a-la-livraison-livraison-par-wilaya-confirmation-retours-plateforme-ou-sur-mesure/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
};
// official documentation read on 2 December 2026
const X = {
  move: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
  langs: 'https://developers.google.com/search/docs/specialty/international/localized-versions',
  mobile: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing',
  rtl: 'https://www.w3.org/International/questions/qa-html-dir',
};

const CONTENT = {
  fr: {
    kind: 'Site web · Cahier des charges · Algérie · 2027', title: "Cahier des charges site web en Algérie (2027) : un exemple rempli, page par page, jusqu'à la recette et aux trois devis",
    dek: "Cahier des charges site web : c'est le document qui dit ce que le site doit faire arriver, page par page, qui fournit les textes et les traductions, et comment on vérifie qu'il est fini. Voici un exemple entièrement rempli, à copier ligne par ligne, avec ce que chaque ligne évite.",
    publishedAt: 'Décembre 2026', readTime: '11 min de lecture', author: 'Symloop', about: ['Cahier des charges site web', 'Exemple de cahier des charges site web', 'Cahier des charges site e-commerce', 'Refonte de site internet', 'Recette de site web', 'Algérie 2027'],
    intro: [
      "**Cahier des charges site web : c'est le document qui dit, page par page, ce que le site doit faire arriver, qui fournit les textes et les traductions, où vont les demandes, et quels contrôles déclarent le site fini.** Il n'a pas besoin de mots techniques. Il a besoin de réponses que personne d'autre que vous ne peut donner.",
      "Vous trouverez ici un exemple rempli pour une entreprise inventée, **un fournisseur de matériel de boulangerie avec un showroom à Tlemcen** : aucune entreprise réelle, tous les chiffres et toutes les dates sont un exemple construit. Pour en faire votre modèle, copiez les lignes dans Word ou dans votre traitement de texte, remplacez ce qui concerne le boulanger, puis enregistrez le document en PDF pour l'envoyer. Cette page ne propose pas de fichier à télécharger : le texte est là, en entier.",
    ],
    sections: [
      { heading: 'Trois réponses honnêtes à une phrase', body: [
        "Le gérant a envoyé la même phrase à trois agences : « je veux un site professionnel comme celui-là », avec un lien. Il a reçu trois documents qui ne se comparent pas, et chacun avait raison. Déplacez le curseur : à chaque phrase précisée, une ligne des trois devis s'aligne.",
      ], visual: 'table', after: [
        "**Ce qui se découvre trop tard, ce sont toujours les mêmes lignes :** les textes que personne n'a écrits, l'arabe posé sur une page restée à gauche, les demandes parties dans une boîte oubliée, les anciennes adresses devenues introuvables. Elles n'étaient pas cachées. Elles n'étaient pas écrites.",
      ] },
      { heading: 'Quel site, donc quelles lignes', body: [
        "Un site de présentation tient en peu de lignes. Une boutique qui remplace un ancien site, en deux langues, en demande davantage. Cochez ce que fera le vôtre.",
      ], visual: 'rouleau', after: [
        "Si vous décrivez plutôt une application ou une plateforme avec des comptes et des rôles, prenez [le cahier des charges d'une application ou d'une plateforme](" + L.cahierapp + ") : ce n'est pas le même document. Les parties A à I qui suivent sont l'exemple rempli. **Le texte à copier est dans les listes** ; le commentaire est dessous.",
      ] },
      { heading: 'Partie A, remplie : ce que le site doit faire arriver', body: [
        "Une entreprise, trois visiteurs, une action comptable par visiteur.",
      ], list: [
        "**Qui nous sommes.** Nous vendons, installons et dépannons du matériel de boulangerie et de pâtisserie. Showroom et atelier à Tlemcen. Nous livrons dans les wilayas de l'ouest.",
        "**Pourquoi ce site.** Nos clients nous trouvent par le téléphone d'un confrère. L'ancien site montre un catalogue dépassé, il n'a pas d'arabe, et personne ne sait qui répond au formulaire.",
        "**Visiteur 1, le boulanger qui ouvre un fournil.** Il doit pouvoir demander une étude d'équipement. On compte : les demandes d'étude reçues.",
        "**Visiteur 2, le client dont le four est arrêté.** Il doit pouvoir nous joindre en un geste. On compte : les appels lancés depuis la page et les demandes d'intervention.",
        "**Visiteur 3, le technicien qui cherche une pièce.** Il doit trouver la référence ou nous envoyer une photo. On compte : les demandes de pièces.",
        "**Ce que le site ne fait pas cette année.** Pas de vente en ligne, pas d'espace client, pas d'application.",
      ], after: [
        "**Ce que ces lignes évitent :** un bel accueil qui raconte l'entreprise à un boulanger dont le four est froid. Et la dernière ligne évite de payer, sans le vouloir, ce qui n'était qu'une idée.",
      ] },
      { heading: 'Partie B, remplie : neuf pages, un rôle par page', body: [
        "Une page qui a deux rôles n'en tient aucun. Écrivez le rôle avant le contenu.",
      ], preOrdered: [
        "**Accueil.** Envoyer chacun des trois visiteurs vers sa page en un toucher.",
        "**Ouvrir un fournil.** Faire demander une étude : surface, production souhaitée, énergie disponible, ville.",
        "**Familles de matériel.** Faire choisir entre fours, pétrins, façonnage, froid, présentation.",
        "**Fiche matériel.** Répondre aux questions que le vendeur entend chaque jour : dimensions, énergie, capacité, garantie d'atelier, délai à demander. Un bouton : demander ce matériel.",
        "**Pièces détachées.** Trouver par marque et par référence, ou envoyer une photo de la plaque.",
        "**Dépannage.** Afficher le numéro, les horaires de l'atelier et trois questions à préparer avant d'appeler.",
        "**Showroom.** Faire venir : plan, horaires, matériel visible en marche.",
        "**Réalisations.** Montrer nos propres photos de fournils installés, avec l'accord écrit du client.",
        "**Contact.** Dire qui répond à quoi, avec un seul formulaire court.",
      ], after: [
        "**Ce que ces lignes évitent :** le devis à cinq pages contre le devis à une longue page. La fiche et la famille sont des modèles qui se répètent ; écrivez en annexe combien d'articles seront prêts à l'ouverture. Pour les pages par service et par ville, voir [le site vitrine qui ne ramène aucune demande](" + L.vitrine + ").",
      ] },
      { heading: 'Partie C, remplie : qui écrit, photographie, traduit, et pour quand', body: [
        "**C'est la ligne la plus oubliée des cahiers des charges de site web.** Un site peut être construit et rester fermé parce que personne n'a écrit la page « Dépannage ». Les dates sont celles de l'exemple.",
      ], list: [
        "**Textes français des pages 1, 2, 6, 7 et 9.** Écrits par le gérant, relus par l'agence, remis le 17 janvier.",
        "**Fiches matériel.** Rédigées par le responsable du showroom dans un tableau fourni par l'agence : une ligne par article. Les vingt premières le 31 janvier, les suivantes après l'ouverture.",
        "**Photos.** Prises au showroom en une journée par notre photographe, matériel allumé. L'agence remet la liste des vues avant la séance.",
        "**Arabe.** Traduit par une personne du métier, pas par un bouton. Relu par notre chef d'atelier, qui connaît les mots que disent les boulangers. Remis le 14 février.",
        "**Validation.** Une seule personne dit oui chez nous : le gérant. En son absence, son associée.",
        "**Ce que l'agence peut écrire.** Titres courts, boutons, messages d'erreur, réponse automatique du formulaire. Nous les relisons.",
      ], after: [
        "**Ce que ces lignes évitent :** les « textes non compris » découverts à la livraison, les photos de catalogue qu'on n'a pas le droit d'utiliser, et trois personnes qui corrigent la même phrase.",
      ] },
      { heading: 'Partie D, remplie : langues, sens de lecture, téléphone', body: [
        "Deux décisions à écrire noir sur blanc, parce qu'elles touchent toutes les pages.",
      ], list: [
        "**Langues à l'ouverture.** Français et arabe, les neuf pages dans les deux. L'anglais viendra si un besoin se présente ; les adresses doivent le permettre.",
        "**Arabe de droite à gauche.** Toute la page se retourne : menu, flèches, tableaux, champs du formulaire. Les numéros de téléphone et les références gardent leur ordre de lecture.",
        "**Chaque page connaît sa traduction.** Le lecteur qui change de langue reste sur la même page.",
        "**Le téléphone d'abord.** Le site se juge sur un téléphone ordinaire, tenu d'une main, hors wifi, devant le showroom.",
        "**Même contenu partout.** Rien d'important n'est caché sur téléphone.",
      ], after: [
        "**Ce que disent les documents officiels.** Le W3C recommande d'indiquer le sens [sur la page elle-même, avec dir=\"rtl\" sur la balise html, et jamais par la seule feuille de style](" + X.rtl + "). Google demande que [chaque version linguistique se cite elle-même et cite toutes les autres](" + X.langs + "), et de vérifier que [le site mobile contient le même contenu que le site pour ordinateur](" + X.mobile + "). Vous n'avez pas à savoir le faire : collez ces trois liens dans votre document.",
      ] },
      { heading: 'Partie E, remplie : chaque formulaire a un destinataire', body: [
        "Un formulaire n'est pas un dessin, c'est un trajet. Écrivez où il arrive et qui se lève.",
      ], list: [
        "**Demande d'étude.** Nom, téléphone, ville, une phrase. Arrive chez le responsable du showroom, et dans une liste partagée.",
        "**Demande d'intervention.** Nom, téléphone, marque, photo possible. Arrive à l'atelier. Le numéro reste affiché au-dessus du formulaire.",
        "**Demande de pièce.** Référence ou photo, téléphone. Arrive au magasinier.",
        "**Ce que voit le visiteur.** Une phrase qui dit qui va répondre, et les horaires. Pas de promesse de délai que l'atelier ne tient pas.",
        "**Si la personne est absente.** Son remplaçant est écrit ici, par son poste.",
        "**La trace.** Chaque demande a un état : reçue, rappelée, terminée. Une fois par semaine, le gérant regarde celles qui n'ont pas bougé.",
      ], after: [
        "**Ce que ces lignes évitent :** l'écran « merci » derrière lequel personne ne lit. Pour les doublons, les messages indésirables et l'accusé de réception, voir [faire un formulaire en ligne](" + L.formulaire + ").",
      ] },
      { heading: "Partie F, remplie : l'ancien site, adresse par adresse", body: [
        "À écrire seulement en cas de refonte de site internet. C'est une annexe, pas une phrase.",
      ], list: [
        "**La liste.** Les 26 adresses de l'ancien site, dont les documents, dans un tableau : ancienne adresse, page qui la remplace, ou « supprimée, sans remplaçante ».",
        "**Comment nous l'avons faite.** Le menu, le plan du site, les adresses imprimées sur nos bons et nos véhicules, les liens envoyés aux clients, l'outil de mesure.",
        "**Ce qu'on garde.** Les textes des fiches qui existent encore, les photos du showroom. **Ce qu'on écarte :** les articles qui ne se vendent plus.",
        "**La règle.** Chaque ancienne adresse ouvre la page qui la remplace. Pas tout vers l'accueil.",
        "**Le jour du passage.** L'ancien site est sauvegardé en entier avant, et l'agence vérifie la liste après, ligne par ligne, avec nous.",
      ], after: [
        "**Ce que dit Google.** Dresser la correspondance entre anciennes et nouvelles adresses, utiliser des redirections permanentes côté serveur, [ne pas envoyer de nombreuses anciennes adresses vers une page sans rapport comme l'accueil, et garder les redirections le plus longtemps possible, en général au moins un an](" + X.move + "). La même page prévient que les positions peuvent varier pendant que Google relit le site : personne ne peut vous promettre le contraire, mais une liste incomplète, elle, s'évite.",
      ] },
      { heading: 'Partie G : si le site vend, les lignes à ajouter', body: [
        "Notre boulanger ne vend pas en ligne cette année. Pour un cahier des charges de site e-commerce, voici ce qu'il écrirait de plus.",
      ], list: [
        "**Produits.** Combien de familles, ce qui distingue deux variantes, qui crée une fiche, quelles photos sont obligatoires.",
        "**Stock.** D'où vient la quantité affichée, à quel rythme elle change, et ce que voit le client quand le dernier article part au comptoir.",
        "**Livraison par wilaya.** Les wilayas servies, ce qu'on ne transporte pas, le retrait au showroom, qui confirme la commande par téléphone.",
        "**États d'une commande.** Reçue, confirmée, préparée, remise au transporteur, livrée, retournée, annulée. Qui fait passer d'un état à l'autre, et quel message part.",
        "**Paiement.** À la livraison, au showroom, et par carte CIB ou Edahabia comme une intégration à part, avec son propre essai. Le contrat avec l'établissement est une démarche de l'entreprise, à commencer tôt.",
        "**Retours.** Ce que le client fait, ce que le magasin voit, ce qui revient au stock.",
      ], after: [
        "Le détail est dans [créer un site e-commerce en Algérie](" + L.ecommerce + ") et [les solutions de paiement en ligne](" + L.paiement + "). Les obligations de votre activité se vérifient avec votre conseil ; elles ne sont pas l'objet de ce document.",
      ] },
      { heading: "Partie H, remplie : les comptes à nous, la technique à l'agence", body: [
        "Cette partie protège les deux côtés. Vous gardez les clés, l'agence garde son métier.",
      ], list: [
        "**Au nom de l'entreprise, dès le premier jour :** nom de domaine, hébergement, boîte e-mail des formulaires, mesure d'audience, dépôt du code. L'agence y est invitée.",
        "**Chaque personne a son accès.** Aucun mot de passe partagé. À la fin, on retire des invitations.",
        "**Nous décidons :** les visiteurs, les actions comptées, les pages et leur rôle, les textes, les langues, les destinataires, la recette.",
        "**L'agence décide :** l'outil ou le langage, la mise en page, les animations, l'hébergeur à proposer, la façon de rendre les pages légères. Elle nous l'explique en une page.",
        "**Ce que nous aimons.** Trois sites, et pour chacun une phrase : « sa fiche produit, parce qu'on voit les dimensions sans chercher ».",
        "**Couleurs, logo, enseigne.** Fichiers d'origine en annexe, avec une photo du showroom.",
      ], after: [
        "**Ce que ces lignes évitent :** le domaine au nom d'un ancien prestataire, détaillé dans [nom de domaine et hébergement : qui possède quoi](" + L.domaine + "), et le document qui impose une technologie sans savoir pourquoi.",
      ] },
      { heading: 'Partie I, remplie : la recette, douze contrôles sur un téléphone', body: [
        "La recette est la séance où l'on coche ensemble, client et agence, sur un vrai téléphone. Choisissez un contrôle pour voir ce qu'est un échec, ce qu'est une réussite, et quoi écrire.",
      ], visual: 'recette', after: [
        "Voici la liste complète de l'exemple, à copier telle quelle. Un contrôle raté se note avec l'adresse de la page, le téléphone utilisé et une capture.",
      ], ordered: [
        "Sur un petit téléphone, l'accueil montre les trois chemins sans agrandir.",
        "Une personne qui ne connaît pas le site trouve une pièce à partir d'une photo de plaque.",
        "Trois pages en arabe partent entièrement de la droite.",
        "Le changement de langue garde la même page.",
        "Le numéro de l'atelier lance l'appel d'un toucher, sur les neuf pages.",
        "Les trois formulaires arrivent chez la personne écrite en partie E.",
        "La réponse automatique arrive, et pas dans les indésirables.",
        "Les 26 anciennes adresses ouvrent la page prévue.",
        "Hors wifi, le titre et le bouton se lisent avant les photos.",
        "Notre assistante change une photo et un texte, seule, sans appeler l'agence.",
        "Un appel d'essai et une demande d'essai apparaissent dans la mesure.",
        "Nous nous connectons nous-mêmes aux cinq comptes de la partie H.",
      ] },
      { heading: "Après la livraison, et l'ordre du calendrier", body: [
        "Un calendrier sérieux n'est pas une date au bas d'une page. C'est une suite d'attentes : qui attend quoi de qui. Voici celle de l'exemple.",
      ], preOrdered: [
        "**Avant tout :** comptes ouverts, liste des anciennes adresses, neuf rôles validés.",
        "**Les maquettes** attendent trois vrais textes et dix vraies photos, pas du faux texte.",
        "**La première démonstration** attend une famille complète : son accueil, sa fiche, son formulaire qui arrive pour de bon.",
        "**L'arabe** attend que le français soit figé. Chaque retouche après coup se fait deux fois.",
        "**La recette** attend les textes, les traductions et les vingt fiches. Si elles glissent, la date glisse, et tout le monde le sait.",
        "**L'ouverture** attend les douze contrôles, pas un jour de la semaine.",
      ], after: [
        "**Après, écrit aussi :** notre assistante change textes et photos ; l'agence change la structure ; une erreur se signale à une adresse écrite, avec une capture ; la sauvegarde est restaurée une fois devant nous ; si nous nous séparons, les comptes sont déjà les nôtres.",
      ] },
      { heading: 'Sept phrases à effacer, et ce qui les remplace', body: [
        "Relisez votre document avec cette liste. Une phrase que deux personnes peuvent comprendre de deux façons sera comprise de deux façons.",
      ], list: [
        "**« Moderne et intuitif »** devient : « une personne de soixante ans trouve le numéro de l'atelier sans aide ».",
        "**« Comme Amazon »** devient : « la recherche accepte une référence incomplète et une faute de frappe ».",
        "**« Un site complet »** devient : « les neuf pages de la partie B ».",
        "**« Bilingue »** devient : « neuf pages en arabe, de droite à gauche, relues par notre chef d'atelier ».",
        "**« Référencement inclus »** devient : « une page par famille de matériel, un titre par page, les 26 adresses redirigées, la mesure ouverte à notre nom ». Aucune position n'est promise.",
        "**« Avec une partie administration »** devient : « notre assistante ajoute une fiche avec trois photos depuis son téléphone ».",
        "**« Le plus vite possible »** devient : « nous remettons les textes le 17 janvier ; que voyons-nous à la première démonstration ? ».",
      ] },
      { heading: 'Envoyer le même document à trois agences', body: [
        "Même fichier, même jour, mêmes six questions, et une réponse demandée dans le même ordre.",
      ], preOrdered: [
        "**Quelles lignes de ce document ne sont pas comprises dans votre proposition ?** La meilleure question, et la moins posée.",
        "**Qu'attendez-vous de nous, et avant quelle étape ?** Textes, photos, accès, décisions.",
        "**Comment traitez-vous l'annexe des anciennes adresses, et qui la vérifie ?**",
        "**Que verrons-nous à la première démonstration, et sur quel téléphone ?**",
        "**Quels comptes ouvrons-nous à notre nom cette semaine ?**",
        "**Après la recette, qui change quoi, et comment partons-nous si nous partons ?**",
      ], after: [
        "**Puis lisez les questions qu'on vous pose en retour.** Une agence qui demande qui relit l'arabe a lu votre document. Pour lire deux propositions ligne à ligne, voir [comment choisir une agence de développement web](" + L.agenceweb + "). Et si un outil suffit à votre besoin, [créer un site avec l'IA](" + L.siteia + ") dit dans quels cas.",
      ] },
      { heading: 'Les meilleures agences de création de site web en Algérie', body: [
        "**Cette page ne classe personne, et il n'existe pas de classement officiel.** Pour composer votre liste de trois, partez de [la sélection sourcée d'agences de création de site web](" + L.top + ") et de [l'annuaire des agences web en Algérie](" + L.agences + "). Les meilleures, pour votre projet, se reconnaissent devant votre cahier des charges :",
      ], list: [
        "**Elles l'annotent.** Elles rendent le document avec des questions dans la marge.",
        "**Elles parlent d'abord de vos visiteurs,** ensuite de la mise en page.",
        "**Elles nomment ce qui manque :** une traduction, une photo, une adresse, une décision.",
        "**Elles écrivent le périmètre** dans vos mots, et acceptent la recette telle qu'elle est rédigée, ou proposent mieux.",
        "**Elles ouvrent les comptes avec vous,** à votre nom.",
      ], after: [
        "**Symloop travaille de cette façon.** Société de logiciel à Alger et à Sétif, elle lit votre cahier des charges, ou part de votre problème si vous n'en avez pas, et vous rend un périmètre écrit avant de commencer. Elle construit des [plateformes web, des logiciels sur mesure](" + L.soft + "), des applications iOS et Android, des SaaS et des systèmes d'IA. Plus de 100 projets livrés, une démo toutes les deux semaines, le code et les comptes à votre nom, 5,0 sur Clutch. [Envoyez votre document, ou votre problème en trois lignes](" + L.contact + ").",
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Que doit contenir un cahier des charges de site web ?', a: "L'action attendue de chaque visiteur, la liste des pages avec un rôle chacune, qui écrit, photographie et traduit et pour quand, les langues, où arrivent les demandes, les anciennes adresses en cas de refonte, les comptes au nom de l'entreprise et une recette à cocher. La technologie et la mise en page restent à l'agence." },
        { q: 'Où trouver un exemple ou un modèle de cahier des charges de site web, en Word ou en PDF ?', a: "L'exemple rempli de cette page se copie partie par partie, de A à I, dans Word ou un autre traitement de texte ; vous remplacez les lignes du fournisseur fictif par les vôtres, puis vous enregistrez en PDF. Il n'y a pas de fichier à télécharger ici." },
        { q: "Que faut-il ajouter pour un site e-commerce ?", a: "Les familles et les variantes de produits, l'origine du stock affiché, la livraison par wilaya, les états d'une commande et qui les change, les retours, et le paiement CIB ou Edahabia comme une intégration à part, avec son propre essai." },
        { q: "Comment écrire le cahier des charges d'une refonte de site internet ?", a: "Ajoutez une annexe : chaque ancienne adresse et la page qui la remplace, les textes et photos à garder, ceux à écarter. Google conseille des redirections permanentes, pas toutes vers l'accueil, gardées en général au moins un an." },
        { q: "Qui écrit le cahier des charges, le client ou l'agence ?", a: "Le client écrit ce que lui seul sait : visiteurs, rôles des pages, textes, destinataires, recette. L'agence complète avec ses choix techniques et rend un périmètre écrit. Si vous n'avez qu'un problème à raconter, une bonne équipe peut partir de là." },
        { q: 'Quelle agence choisir en Algérie pour créer un site web ?', a: "Il n'existe pas de classement officiel. Envoyez le même document à trois agences avec six questions, et gardez celle qui l'annote, écrit le périmètre et ouvre les comptes à votre nom. Symloop, à Alger et à Sétif, a livré plus de 100 projets et part de votre document ou de votre problème." },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: "Un site peut être construit et rester fermé parce que personne n'a écrit une page." },
      { after: 12, text: 'Une phrase que deux personnes peuvent comprendre de deux façons sera comprise de deux façons.' },
    ],
    cta: { eyebrow: 'Un document, ou juste un problème', title: 'Parlons de votre cahier des charges, puis du périmètre écrit', body: "Neuf pages remplies ou trois lignes de problème : les deux sont un bon début. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines." },
    related: { label: 'À lire aussi', items: [
      { href: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/', kind: 'Appel d’offres', name: 'Appel d’offres logiciel : le cahier des charges technique d’un organisme public' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.cahierapp, kind: 'Application', name: "Cahier des charges d'une application ou plateforme" },
      { href: L.agenceweb, kind: 'Agence', name: 'Choisir une agence de développement web' },
      { href: L.vitrine, kind: 'Site', name: 'Site vitrine sans demandes' },
      { href: L.siteia, kind: 'Outils', name: 'Créer un site internet avec IA' },
      { href: L.ecommerce, kind: 'Boutique', name: 'Créer un site e-commerce' },
      { href: L.top, kind: 'Liste', name: 'Agences de création de site web' },
      { href: L.contact, kind: 'Contact', name: 'Envoyer votre document' },
    ] },
  },
  en: {
    kind: 'Website · Brief · Algeria · 2027', title: 'Website brief in Algeria (2027): a filled example, page by page, up to the acceptance test and the three quotes',
    dek: 'Website brief (website specification): the document that says what the site must make happen, page by page, who supplies the texts and translations, and how you check that it is finished. Here is a fully filled example to copy line by line, with what each line avoids.',
    publishedAt: 'December 2026', readTime: '11 min read', author: 'Symloop', about: ['Website brief', 'Website specification example', 'E-commerce website brief', 'Website redesign', 'Website acceptance test', 'Algeria 2027'],
    intro: [
      '**Website brief, or website specification: the document that says, page by page, what the site must make happen, who supplies the texts and translations, where requests go, and which checks declare the site finished.** It needs no technical words. It needs answers that nobody but you can give.',
      'Here you will find an example filled for an invented company, **a bakery equipment supplier with a showroom in Tlemcen**: no real company, and every figure and date is a constructed example. To make it your template, copy the lines into Word or your word processor, replace what concerns the bakery supplier, then save the document as PDF to send it. This page offers no file to download: the text is here, in full.',
    ],
    sections: [
      { heading: 'Three honest answers to one sentence', body: [
        'The manager sent the same sentence to three agencies: “I want a professional site like this one”, with a link. He received three documents that cannot be compared, and each was right. Move the slider: with each sentence made precise, one line of the three quotes lines up.',
      ], visual: 'table', after: [
        '**What is discovered too late is always the same lines:** texts nobody wrote, Arabic placed on a page that stayed on the left, requests gone to a forgotten mailbox, old addresses that no longer open. They were not hidden. They were not written.',
      ] },
      { heading: 'Which site, therefore which lines', body: [
        'A presentation site takes few lines. A shop that replaces an old site, in two languages, asks for more. Tick what yours will do.',
      ], visual: 'rouleau', after: [
        'If you are describing an application or a platform with accounts and roles, use [the brief for an app or a platform](' + L.cahierapp + ') instead: it is not the same document. Parts A to I below are the filled example. **The text to copy is in the lists**; the commentary is underneath.',
      ] },
      { heading: 'Part A, filled: what the site must make happen', body: [
        'One company, three visitors, one countable action per visitor.',
      ], list: [
        '**Who we are.** We sell, install and repair bakery and pastry equipment. Showroom and workshop in Tlemcen. We deliver in the western wilayas.',
        '**Why this site.** Our customers find us through a colleague’s phone. The old site shows an outdated catalogue, has no Arabic, and nobody knows who answers the form.',
        '**Visitor 1, the baker opening a bakery.** Must be able to ask for an equipment study. We count: study requests received.',
        '**Visitor 2, the customer whose oven has stopped.** Must be able to reach us in one gesture. We count: calls started from the page and repair requests.',
        '**Visitor 3, the technician looking for a part.** Must find the reference or send us a photo. We count: part requests.',
        '**What the site does not do this year.** No online sales, no customer area, no app.',
      ], after: [
        '**What these lines avoid:** a handsome home page telling the company’s story to a baker whose oven is cold. And the last line avoids paying, without meaning to, for what was only an idea.',
      ] },
      { heading: 'Part B, filled: nine pages, one role per page', body: [
        'A page with two roles plays neither. Write the role before the content.',
      ], preOrdered: [
        '**Home.** Send each of the three visitors to their page in one touch.',
        '**Opening a bakery.** Get a study requested: floor area, wanted production, available energy, city.',
        '**Equipment families.** Help choose between ovens, mixers, shaping, cooling, display.',
        '**Equipment page.** Answer the questions the salesperson hears every day: dimensions, energy, capacity, workshop guarantee, lead time to ask about. One button: ask for this equipment.',
        '**Spare parts.** Find by make and reference, or send a photo of the nameplate.',
        '**Repairs.** Show the number, the workshop hours and three questions to prepare before calling.',
        '**Showroom.** Make people come: map, hours, equipment seen running.',
        '**Installations.** Show our own photos of bakeries we fitted out, with the customer’s written agreement.',
        '**Contact.** Say who answers what, with a single short form.',
      ], after: [
        '**What these lines avoid:** the five-page quote against the one-long-page quote. The family and equipment pages are models that repeat; write in the annex how many items will be ready at opening. For pages per service and per city, see [the showcase site that brings no requests](' + L.vitrine + ').',
      ] },
      { heading: 'Part C, filled: who writes, photographs, translates, and by when', body: [
        '**This is the most forgotten line in website briefs.** A site can be built and stay closed because nobody wrote the “Repairs” page. The dates are those of the example.',
      ], list: [
        '**French texts of pages 1, 2, 6, 7 and 9.** Written by the manager, proofread by the agency, handed over on 17 January.',
        '**Equipment pages.** Written by the showroom manager in a table supplied by the agency: one row per item. The first twenty on 31 January, the others after opening.',
        '**Photos.** Taken at the showroom in one day by our photographer, equipment switched on. The agency gives the list of shots before the session.',
        '**Arabic.** Translated by someone from the trade, not by a button. Proofread by our workshop foreman, who knows the words bakers use. Handed over on 14 February.',
        '**Approval.** One person says yes on our side: the manager. In his absence, his business partner.',
        '**What the agency may write.** Short titles, buttons, error messages, the form’s automatic reply. We proofread them.',
      ], after: [
        '**What these lines avoid:** “texts not included” discovered at delivery, catalogue photos you have no right to use, and three people correcting the same sentence.',
      ] },
      { heading: 'Part D, filled: languages, reading direction, phone', body: [
        'Two decisions to write in black and white, because they touch every page.',
      ], list: [
        '**Languages at opening.** French and Arabic, all nine pages in both. English will come if a need appears; the addresses must allow it.',
        '**Arabic from right to left.** The whole page turns: menu, arrows, tables, form fields. Phone numbers and references keep their reading order.',
        '**Each page knows its translation.** A reader who changes language stays on the same page.',
        '**Phone first.** The site is judged on an ordinary phone, held in one hand, off wifi, outside the showroom.',
        '**Same content everywhere.** Nothing important is hidden on a phone.',
      ], after: [
        '**What the official documents say.** W3C recommends stating the direction [on the page itself, with dir="rtl" on the html tag, and never through the style sheet alone](' + X.rtl + '). Google asks that [each language version list itself as well as all the others](' + X.langs + '), and that you make sure [the mobile site contains the same content as the desktop site](' + X.mobile + '). You do not have to know how: paste these three links into your document.',
      ] },
      { heading: 'Part E, filled: every form has a recipient', body: [
        'A form is not a drawing, it is a journey. Write where it lands and who stands up.',
      ], list: [
        '**Study request.** Name, phone, city, one sentence. Lands with the showroom manager, and in a shared list.',
        '**Repair request.** Name, phone, make, photo if possible. Lands at the workshop. The number stays visible above the form.',
        '**Part request.** Reference or photo, phone. Lands with the storekeeper.',
        '**What the visitor sees.** A sentence saying who will answer, and the hours. No promised delay the workshop cannot keep.',
        '**If the person is away.** The replacement is written here, by position.',
        '**The trace.** Each request has a state: received, called back, finished. Once a week the manager looks at those that have not moved.',
      ], after: [
        '**What these lines avoid:** the “thank you” screen behind which nobody reads. For duplicates, spam and acknowledgements, see [making an online form](' + L.formulaire + ').',
      ] },
      { heading: 'Part F, filled: the old site, address by address', body: [
        'To be written only for a website redesign. It is an annex, not a sentence.',
      ], list: [
        '**The list.** The 26 addresses of the old site, documents included, in a table: old address, page that replaces it, or “removed, no replacement”.',
        '**How we made it.** The menu, the site map, the addresses printed on our forms and vehicles, the links sent to customers, the analytics tool.',
        '**What we keep.** The texts of items that still exist, the showroom photos. **What we leave:** items no longer sold.',
        '**The rule.** Each old address opens the page that replaces it. Not everything to the home page.',
        '**Switch day.** The old site is saved in full beforehand, and the agency checks the list afterwards, line by line, with us.',
      ], after: [
        '**What Google says.** Prepare the mapping between old and new addresses, use permanent server-side redirects, [do not send many old addresses to one irrelevant page such as the home page, and keep the redirects as long as possible, generally at least one year](' + X.move + '). The same page warns that rankings may fluctuate while Google reads the site again: nobody can promise you otherwise, but an incomplete list can be avoided.',
      ] },
      { heading: 'Part G: if the site sells, the lines to add', body: [
        'Our bakery supplier does not sell online this year. For an e-commerce website brief, here is what would be added.',
      ], list: [
        '**Products.** How many families, what distinguishes two variants, who creates an item page, which photos are compulsory.',
        '**Stock.** Where the displayed quantity comes from, how often it changes, and what the customer sees when the last item leaves over the counter.',
        '**Delivery by wilaya.** The wilayas served, what is not transported, collection at the showroom, who confirms the order by phone.',
        '**States of an order.** Received, confirmed, prepared, handed to the carrier, delivered, returned, cancelled. Who moves it from one state to the next, and which message leaves.',
        '**Payment.** On delivery, at the showroom, and by CIB or Edahabia card as a separate integration with its own test. The contract with the institution is the company’s own step, to be started early.',
        '**Returns.** What the customer does, what the shop sees, what goes back to stock.',
      ], after: [
        'The detail is in [creating an e-commerce site in Algeria](' + L.ecommerce + ') and [online payment solutions](' + L.paiement + '). The obligations of your activity are checked with your adviser; they are not the subject of this document.',
      ] },
      { heading: 'Part H, filled: the accounts are ours, the technique is the agency’s', body: [
        'This part protects both sides. You keep the keys, the agency keeps its craft.',
      ], list: [
        '**In the company’s name, from day one:** domain name, hosting, the forms’ mailbox, analytics, code repository. The agency is invited.',
        '**Each person has their own access.** No shared password. At the end, invitations are withdrawn.',
        '**We decide:** visitors, counted actions, pages and their role, texts, languages, recipients, acceptance test.',
        '**The agency decides:** tool or language, layout, animations, the host to propose, how to keep pages light. It explains this to us on one page.',
        '**What we like.** Three sites, and one sentence for each: “its product page, because the dimensions are visible without searching”.',
        '**Colours, logo, shop sign.** Original files in the annex, with a photo of the showroom.',
      ], after: [
        '**What these lines avoid:** a domain in a former supplier’s name, detailed in [domain name and hosting: who owns what](' + L.domaine + '), and the document that imposes a technology without knowing why.',
      ] },
      { heading: 'Part I, filled: the acceptance test, twelve checks on a phone', body: [
        'Acceptance is the session where client and agency tick together, on a real phone. Choose a check to see what a failure is, what success is, and what to write.',
      ], visual: 'recette', after: [
        'Here is the example’s full list, to copy as it stands. A failed check is noted with the page address, the phone used and a screenshot.',
      ], ordered: [
        'On a small phone, the home page shows the three paths without zooming.',
        'A person who does not know the site finds a part from a photo of the nameplate.',
        'Three pages in Arabic start entirely from the right.',
        'Changing language keeps the same page.',
        'The workshop number starts the call in one touch, on all nine pages.',
        'The three forms reach the person written in part E.',
        'The automatic reply arrives, and not in spam.',
        'The 26 old addresses open the planned page.',
        'Off wifi, the title and the button can be read before the photos.',
        'Our assistant changes a photo and a text, alone, without calling the agency.',
        'A test call and a test request appear in the analytics.',
        'We sign in ourselves to the five accounts of part H.',
      ] },
      { heading: 'After delivery, and the order of the calendar', body: [
        'A serious calendar is not a date at the bottom of a page. It is a chain of waiting: who waits for what from whom. Here is the example’s.',
      ], preOrdered: [
        '**Before anything:** accounts opened, list of old addresses, nine roles approved.',
        '**The mock-ups** wait for three real texts and ten real photos, not filler text.',
        '**The first demo** waits for one complete family: its landing page, its item page, its form that truly arrives.',
        '**Arabic** waits for the French to be fixed. Every later touch is done twice.',
        '**The acceptance test** waits for texts, translations and the twenty item pages. If they slip, the date slips, and everyone knows it.',
        '**Opening** waits for the twelve checks, not for a day of the week.',
      ], after: [
        '**Afterwards, also written:** our assistant changes texts and photos; the agency changes the structure; an error is reported to a written address, with a screenshot; the backup is restored once in front of us; if we part ways, the accounts are already ours.',
      ] },
      { heading: 'Seven sentences to delete, and what replaces them', body: [
        'Reread your document with this list. A sentence two people can understand in two ways will be understood in two ways.',
      ], list: [
        '**“Modern and intuitive”** becomes: “a sixty-year-old person finds the workshop number without help”.',
        '**“Like Amazon”** becomes: “the search accepts an incomplete reference and a typing mistake”.',
        '**“A complete site”** becomes: “the nine pages of part B”.',
        '**“Bilingual”** becomes: “nine pages in Arabic, right to left, proofread by our workshop foreman”.',
        '**“SEO included”** becomes: “one page per equipment family, one title per page, the 26 addresses redirected, analytics opened in our name”. No position is promised.',
        '**“With an admin area”** becomes: “our assistant adds an item page with three photos from her phone”.',
        '**“As soon as possible”** becomes: “we hand over the texts on 17 January; what do we see at the first demo?”.',
      ] },
      { heading: 'Sending the same document to three agencies', body: [
        'Same file, same day, same six questions, and an answer requested in the same order.',
      ], preOrdered: [
        '**Which lines of this document are not included in your proposal?** The best question, and the least asked.',
        '**What do you expect from us, and before which stage?** Texts, photos, access, decisions.',
        '**How do you handle the annex of old addresses, and who checks it?**',
        '**What will we see at the first demo, and on which phone?**',
        '**Which accounts do we open in our name this week?**',
        '**After acceptance, who changes what, and how do we leave if we leave?**',
      ], after: [
        '**Then read the questions you get back.** An agency that asks who proofreads the Arabic has read your document. To read two proposals line by line, see [how to choose a web development agency](' + L.agenceweb + '). And if a tool is enough for your need, [building a site with AI](' + L.siteia + ') says in which cases.',
      ] },
      { heading: 'The best website agencies in Algeria', body: [
        '**This page ranks nobody, and there is no official ranking.** To build your list of three, start from [the sourced selection of website agencies](' + L.top + ') and [the directory of web agencies in Algeria](' + L.agences + '). The best ones for your project show themselves in front of your brief:',
      ], list: [
        '**They annotate it.** They return the document with questions in the margin.',
        '**They talk about your visitors first,** then about layout.',
        '**They name what is missing:** a translation, a photo, an address, a decision.',
        '**They write the scope** in your words, and accept the acceptance test as drafted, or propose a better one.',
        '**They open the accounts with you,** in your name.',
      ], after: [
        '**Symloop works this way.** A software company in Algiers and Sétif, it reads your brief, or starts from your problem if you have none, and gives you a written scope before starting. It builds [web platforms and custom software](' + L.soft + '), iOS and Android apps, SaaS and AI systems. More than 100 projects delivered, a demo every two weeks, code and accounts in your name, 5.0 on Clutch. [Send your document, or your problem in three lines](' + L.contact + ').',
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What should a website brief contain?', a: 'The action expected from each visitor, the list of pages with one role each, who writes, photographs and translates and by when, the languages, where requests land, the old addresses in a redesign, accounts in the company’s name and an acceptance test to tick. Technology and layout are left to the agency.' },
        { q: 'Where can I find a website brief example or template, in Word or PDF?', a: 'The filled example on this page can be copied part by part, from A to I, into Word or another word processor; you replace the fictitious supplier’s lines with yours, then save as PDF. There is no file to download here.' },
        { q: 'What should be added for an e-commerce site?', a: 'Product families and variants, the source of the displayed stock, delivery by wilaya, the states of an order and who changes them, returns, and CIB or Edahabia payment as a separate integration with its own test.' },
        { q: 'How do you write the brief for a website redesign?', a: 'Add an annex: each old address and the page that replaces it, texts and photos to keep, those to leave. Google advises permanent redirects, not all to the home page, kept generally for at least one year.' },
        { q: 'Who writes the brief, the client or the agency?', a: 'The client writes what only the client knows: visitors, page roles, texts, recipients, acceptance test. The agency completes it with its technical choices and returns a written scope. If you only have a problem to tell, a good team can start from there.' },
        { q: 'Which agency should I choose in Algeria to build a website?', a: 'There is no official ranking. Send the same document to three agencies with six questions, and keep the one that annotates it, writes the scope and opens the accounts in your name. Symloop, in Algiers and Sétif, has delivered more than 100 projects and starts from your document or your problem.' },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'A site can be built and stay closed because nobody wrote one page.' },
      { after: 12, text: 'A sentence two people can understand in two ways will be understood in two ways.' },
    ],
    cta: { eyebrow: 'A document, or just a problem', title: 'Let us go through your website brief, then the written scope', body: 'Nine filled pages or three lines of problem: both are a good start. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read also', items: [
      { href: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/', kind: 'Tender', name: 'Software tender: the technical specification of a public body' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.cahierapp, kind: 'Apps', name: 'Brief for an app or a platform' },
      { href: L.agenceweb, kind: 'Agency', name: 'Choosing a web development agency' },
      { href: L.vitrine, kind: 'Site', name: 'A showcase site with no requests' },
      { href: L.siteia, kind: 'Tools', name: 'Building a website with AI' },
      { href: L.ecommerce, kind: 'Shop', name: 'Creating an e-commerce site' },
      { href: L.top, kind: 'List', name: 'Website agencies' },
      { href: L.contact, kind: 'Contact', name: 'Send your document' },
    ] },
  },
  ar: {
    kind: 'موقع إلكتروني · دفتر شروط · الجزائر · ' + I('2027'), title: 'دفتر شروط موقع إلكتروني في الجزائر (2027): مثال مملوء، صفحة بصفحة، حتى اختبار الاستلام والعروض الثلاثة',
    dek: 'دفتر شروط موقع إلكتروني هو الوثيقة التي تقول ما يجب أن يحققه الموقع صفحة بصفحة، ومن يوفر النصوص والترجمات، وكيف تتحقق من أنه انتهى. إليك مثالاً مملوءاً بالكامل تنسخه سطراً بسطر، مع ما يجنّبك إياه كل سطر.',
    publishedAt: 'ديسمبر 2026', readTime: '11 دقيقة قراءة', author: 'Symloop', about: ['دفتر شروط موقع إلكتروني', 'نموذج دفتر شروط موقع إلكتروني', 'دفتر شروط متجر إلكتروني', 'تجديد موقع إلكتروني', 'اختبار استلام الموقع', 'الجزائر 2027'],
    intro: [
      '**دفتر شروط موقع إلكتروني هو الوثيقة التي تقول، صفحة بصفحة، ما يجب أن يحققه الموقع، ومن يوفر النصوص والترجمات، وأين تذهب الطلبات، وما نقاط التحقّق التي تعلن أن الموقع انتهى.** لا يحتاج إلى كلمات تقنية. يحتاج إلى أجوبة لا يستطيع أحد غيرك تقديمها.',
      'تجد هنا مثالاً مملوءاً لمؤسسة مخترعة، **مورّد عتاد مخابز له قاعة عرض في تلمسان**: لا مؤسسة حقيقية، وكل الأرقام والتواريخ مثال افتراضي. ولتجعله نموذجك، انسخ الأسطر إلى ' + I('Word') + ' أو إلى برنامج الكتابة الذي تستعمله، وعوّض ما يخص مورّد المخابز، ثم احفظ الوثيقة بصيغة ' + I('PDF') + ' لترسلها. لا تقترح هذه الصفحة ملفاً للتحميل: النص هنا كاملاً.',
    ],
    sections: [
      { heading: 'ثلاثة أجوبة صادقة عن جملة واحدة', body: [
        'أرسل المسيّر الجملة نفسها إلى ثلاث وكالات: «أريد موقعاً احترافياً مثل هذا»، مع رابط. فاستلم ثلاث وثائق لا تُقارَن، وكانت كل واحدة على حق. حرّك المؤشر: مع كل جملة تصبح دقيقة، يصطف سطر من العروض الثلاثة.',
      ], visual: 'table', after: [
        '**ما يُكتشف متأخراً هو الأسطر نفسها دائماً:** نصوص لم يكتبها أحد، وعربية وُضعت على صفحة بقيت من اليسار، وطلبات ذهبت إلى بريد منسي، وعناوين قديمة لم تعد تُفتح. لم تكن مخفية. كانت غير مكتوبة.',
      ] },
      { heading: 'أي موقع، وبالتالي أي أسطر', body: [
        'الموقع التعريفي يكفيه القليل من الأسطر. أما متجر يحل محل موقع قديم وبلغتين فيحتاج إلى المزيد. علّم على ما سيفعله موقعك.',
      ], visual: 'rouleau', after: [
        'وإذا كنت تصف تطبيقاً أو منصة فيها حسابات وأدوار، فاستعمل [دفتر شروط تطبيق أو منصة](' + L.cahierapp + '): فهي ليست الوثيقة نفسها. الأجزاء التالية من «أ» إلى «ط» هي المثال المملوء. **النص الذي تنسخه موجود في القوائم**، والتعليق تحته.',
      ] },
      { heading: 'الجزء «أ» مملوءاً: ما يجب أن يحققه الموقع', body: [
        'مؤسسة واحدة، وثلاثة زوار، وفعل واحد يمكن عدّه لكل زائر.',
      ], list: [
        '**من نحن.** نبيع عتاد المخابز والحلويات ونركّبه ونصلحه. قاعة العرض والورشة في تلمسان. ونوصل إلى ولايات الغرب.',
        '**لماذا هذا الموقع.** يجدنا زبائننا عبر هاتف زميل لهم. الموقع القديم يعرض دليلاً تجاوزه الزمن، ولا عربية فيه، ولا أحد يعرف من يجيب عن الاستمارة.',
        '**الزائر الأول، خبّاز يفتح مخبزة.** يجب أن يستطيع طلب دراسة تجهيز. نعدّ: طلبات الدراسة المستلمة.',
        '**الزائر الثاني، زبون توقف فرنه.** يجب أن يصل إلينا بحركة واحدة. نعدّ: المكالمات المنطلقة من الصفحة وطلبات التدخل.',
        '**الزائر الثالث، تقني يبحث عن قطعة.** يجب أن يجد المرجع أو يرسل إلينا صورة. نعدّ: طلبات القطع.',
        '**ما لا يفعله الموقع هذه السنة.** لا بيع عبر الإنترنت، ولا فضاء للزبون، ولا تطبيق.',
      ], after: [
        '**ما تجنّبك إياه هذه الأسطر:** صفحة رئيسية جميلة تحكي قصة المؤسسة لخبّاز فرنه بارد. والسطر الأخير يجنّبك أن تدفع، دون قصد، ثمن ما كان مجرد فكرة.',
      ] },
      { heading: 'الجزء «ب» مملوءاً: تسع صفحات، ودور واحد لكل صفحة', body: [
        'الصفحة التي لها دوران لا تؤدي أياً منهما. اكتب الدور قبل المحتوى.',
      ], preOrdered: [
        '**الرئيسية.** توجيه كل زائر من الثلاثة إلى صفحته بلمسة واحدة.',
        '**فتح مخبزة.** دفع الزائر إلى طلب دراسة: المساحة، والإنتاج المطلوب، والطاقة المتوفرة، والمدينة.',
        '**عائلات العتاد.** المساعدة على الاختيار بين الأفران والعجّانات والتشكيل والتبريد والعرض.',
        '**بطاقة العتاد.** الإجابة عن الأسئلة التي يسمعها البائع كل يوم: الأبعاد، والطاقة، والسعة، وضمان الورشة، والأجل الذي يُسأل عنه. وزر واحد: اطلب هذا العتاد.',
        '**قطع الغيار.** البحث بالعلامة والمرجع، أو إرسال صورة اللوحة.',
        '**الإصلاح.** عرض الرقم وأوقات الورشة وثلاثة أسئلة تُحضَّر قبل الاتصال.',
        '**قاعة العرض.** دعوة الزائر إلى القدوم: الخريطة، والأوقات، والعتاد الذي يُرى وهو يعمل.',
        '**الإنجازات.** عرض صورنا نحن لمخابز جهزناها، بموافقة مكتوبة من الزبون.',
        '**التواصل.** القول من يجيب عن ماذا، باستمارة واحدة قصيرة.',
      ], after: [
        '**ما تجنّبك إياه هذه الأسطر:** عرض بخمس صفحات مقابل عرض بصفحة طويلة واحدة. بطاقة العتاد وصفحة العائلة نموذجان يتكرران؛ فاكتب في الملحق كم منتجاً سيكون جاهزاً عند الافتتاح. أما الصفحات حسب الخدمة والمدينة فانظر [الموقع التعريفي الذي لا يجلب أي طلب](' + L.vitrine + ').',
      ] },
      { heading: 'الجزء «ج» مملوءاً: من يكتب ويصوّر ويترجم، وفي أي تاريخ', body: [
        '**هذا أكثر سطر يُنسى في دفاتر شروط المواقع.** قد يُبنى الموقع ويبقى مغلقاً لأن أحداً لم يكتب صفحة «الإصلاح». والتواريخ هي تواريخ المثال.',
      ], list: [
        '**النصوص الفرنسية للصفحات ' + I('1') + ' و' + I('2') + ' و' + I('6') + ' و' + I('7') + ' و' + I('9') + '.** يكتبها المسيّر، وتراجعها الوكالة، وتُسلَّم يوم ' + I('17') + ' جانفي.',
        '**بطاقات العتاد.** يحررها مسؤول قاعة العرض في جدول توفره الوكالة: سطر لكل منتج. العشرون الأولى يوم ' + I('31') + ' جانفي، والبقية بعد الافتتاح.',
        '**الصور.** يلتقطها مصوّرنا في قاعة العرض في يوم واحد والعتاد مشغَّل. وتسلّم الوكالة قائمة اللقطات قبل الحصة.',
        '**العربية.** يترجمها شخص من المهنة، لا زر. ويراجعها رئيس ورشتنا الذي يعرف الكلمات التي يقولها الخبّازون. وتُسلَّم يوم ' + I('14') + ' فيفري.',
        '**الموافقة.** شخص واحد يقول نعم عندنا: المسيّر. وفي غيابه شريكته.',
        '**ما يمكن أن تكتبه الوكالة.** العناوين القصيرة، والأزرار، ورسائل الخطأ، والرد الآلي للاستمارة. ونحن نراجعها.',
      ], after: [
        '**ما تجنّبك إياه هذه الأسطر:** «النصوص غير مشمولة» التي تُكتشف عند التسليم، وصور دليل لا حق لك في استعمالها، وثلاثة أشخاص يصححون الجملة نفسها.',
      ] },
      { heading: 'الجزء «د» مملوءاً: اللغات واتجاه القراءة والهاتف', body: [
        'قراران يُكتبان بوضوح، لأنهما يمسّان كل الصفحات.',
      ], list: [
        '**اللغات عند الافتتاح.** الفرنسية والعربية، والصفحات التسع باللغتين. وتأتي الإنجليزية إذا ظهرت حاجة؛ ويجب أن تسمح العناوين بذلك.',
        '**العربية من اليمين إلى اليسار.** تنقلب الصفحة كلها: القائمة والأسهم والجداول وخانات الاستمارة. وتحافظ أرقام الهاتف والمراجع على ترتيب قراءتها.',
        '**كل صفحة تعرف ترجمتها.** القارئ الذي يغيّر اللغة يبقى في الصفحة نفسها.',
        '**الهاتف أولاً.** يُحكم على الموقع على هاتف عادي، بيد واحدة، دون واي فاي، أمام قاعة العرض.',
        '**المحتوى نفسه في كل مكان.** لا شيء مهماً يُخفى على الهاتف.',
      ], after: [
        '**ما تقوله الوثائق الرسمية.** توصي ' + I('W3C') + ' بتحديد الاتجاه [في الصفحة نفسها، بوضع ' + I('dir="rtl"') + ' على وسم ' + I('html') + '، لا بملف التنسيق وحده أبداً](' + X.rtl + '). وتطلب ' + I('Google') + ' أن [تذكر كل نسخة لغوية نفسها وكل النسخ الأخرى](' + X.langs + ')، وأن تتأكد من أن [موقع الهاتف يحتوي على محتوى موقع الحاسوب نفسه](' + X.mobile + '). لست مطالباً بأن تعرف كيف: ألصق هذه الروابط الثلاثة في وثيقتك.',
      ] },
      { heading: 'الجزء «هـ» مملوءاً: لكل استمارة مستلم', body: [
        'الاستمارة ليست رسماً، بل مسار. اكتب أين تصل ومن يتحرك.',
      ], list: [
        '**طلب دراسة.** الاسم والهاتف والمدينة وجملة واحدة. يصل إلى مسؤول قاعة العرض وإلى قائمة مشتركة.',
        '**طلب تدخل.** الاسم والهاتف والعلامة وصورة إن أمكن. يصل إلى الورشة. ويبقى الرقم ظاهراً فوق الاستمارة.',
        '**طلب قطعة.** المرجع أو صورة، والهاتف. يصل إلى أمين المخزن.',
        '**ما يراه الزائر.** جملة تقول من سيجيب، والأوقات. ولا وعد بأجل لا تستطيع الورشة احترامه.',
        '**إذا غاب الشخص.** من يعوّضه مكتوب هنا، بمنصبه.',
        '**الأثر.** لكل طلب حالة: مستلم، اتُّصل به، انتهى. ومرة في الأسبوع ينظر المسيّر في الطلبات التي لم تتحرك.',
      ], after: [
        '**ما تجنّبك إياه هذه الأسطر:** شاشة «شكراً» التي لا يقرأ أحد ما وراءها. وللتكرار والرسائل المزعجة وإشعار الاستلام، انظر [إنجاز استمارة عبر الإنترنت](' + L.formulaire + ').',
      ] },
      { heading: 'الجزء «و» مملوءاً: الموقع القديم، عنواناً بعنوان', body: [
        'يُكتب فقط عند تجديد موقع إلكتروني. وهو ملحق، لا جملة.',
      ], list: [
        '**القائمة.** عناوين الموقع القديم الستة والعشرون، ومنها الوثائق، في جدول: العنوان القديم، والصفحة التي تحل محله، أو «حُذف دون بديل».',
        '**كيف أعددناها.** القائمة، وخريطة الموقع، والعناوين المطبوعة على وصولاتنا ومركباتنا، والروابط المرسلة إلى الزبائن، وأداة القياس.',
        '**ما نحتفظ به.** نصوص البطاقات التي ما زالت موجودة، وصور قاعة العرض. **وما نتركه:** المنتجات التي لم تعد تُباع.',
        '**القاعدة.** كل عنوان قديم يفتح الصفحة التي تحل محله. لا توجيه الكل إلى الرئيسية.',
        '**يوم الانتقال.** يُحفظ الموقع القديم كاملاً قبله، وتتحقق الوكالة من القائمة بعده، سطراً بسطر، معنا.',
      ], after: [
        '**ما تقوله ' + I('Google') + '.** إعداد التطابق بين العناوين القديمة والجديدة، واستعمال إعادة توجيه دائمة من جهة الخادم، و[عدم إرسال عناوين قديمة كثيرة إلى صفحة لا علاقة لها بها مثل الرئيسية، والإبقاء على إعادة التوجيه أطول مدة ممكنة، سنة على الأقل عموماً](' + X.move + '). وتنبّه الصفحة نفسها إلى أن المراتب قد تتغير بينما تعيد ' + I('Google') + ' قراءة الموقع: لا أحد يستطيع أن يعدك بغير ذلك، أما القائمة الناقصة فيمكن تجنبها.',
      ] },
      { heading: 'الجزء «ز»: إذا كان الموقع يبيع، فهذه الأسطر الإضافية', body: [
        'مورّد المخابز في مثالنا لا يبيع عبر الإنترنت هذه السنة. أما دفتر شروط متجر إلكتروني فيضيف ما يلي.',
      ], list: [
        '**المنتجات.** كم عائلة، وما الذي يميّز صنفين، ومن ينشئ البطاقة، وما الصور الإلزامية.',
        '**المخزون.** من أين تأتي الكمية المعروضة، وبأي وتيرة تتغير، وماذا يرى الزبون حين تُباع آخر قطعة في المحل.',
        '**التوصيل حسب الولاية.** الولايات المخدومة، وما لا يُنقل، والاستلام من قاعة العرض، ومن يؤكد الطلب بالهاتف.',
        '**حالات الطلب.** مستلم، مؤكد، محضَّر، مسلَّم للناقل، موصَل، مُرجَع، ملغى. من ينقله من حالة إلى أخرى، وأي رسالة تُرسل.',
        '**الدفع.** عند التوصيل، وفي قاعة العرض، وببطاقة ' + I('CIB') + ' أو ' + I('Edahabia') + ' كربط مستقل له تجربته الخاصة. والعقد مع المؤسسة المالية خطوة تقوم بها الشركة، وتبدؤها مبكراً.',
        '**المرتجعات.** ما يفعله الزبون، وما يراه المحل، وما يعود إلى المخزون.',
      ], after: [
        'التفاصيل في [إنشاء موقع تجارة إلكترونية في الجزائر](' + L.ecommerce + ') و[حلول الدفع عبر الإنترنت](' + L.paiement + '). أما التزامات نشاطك فتتحقق منها مع مستشارك؛ وليست موضوع هذه الوثيقة.',
      ] },
      { heading: 'الجزء «ح» مملوءاً: الحسابات لنا، والتقنية للوكالة', body: [
        'هذا الجزء يحمي الطرفين. تحتفظ أنت بالمفاتيح، وتحتفظ الوكالة بمهنتها.',
      ], list: [
        '**باسم المؤسسة منذ اليوم الأول:** اسم النطاق، والاستضافة، وبريد الاستمارات، وقياس الزيارات، ومستودع الكود. والوكالة مدعوة إليها.',
        '**لكل شخص دخوله الخاص.** لا كلمة سر مشتركة. وفي النهاية تُسحب الدعوات.',
        '**نقرر نحن:** الزوار، والأفعال المعدودة، والصفحات وأدوارها، والنصوص، واللغات، والمستلمين، واختبار الاستلام.',
        '**تقرر الوكالة:** الأداة أو اللغة البرمجية، والتخطيط، والحركات، والمستضيف المقترح، وطريقة تخفيف الصفحات. وتشرحها لنا في صفحة واحدة.',
        '**ما يعجبنا.** ثلاثة مواقع، ولكل واحد جملة: «بطاقة المنتج فيه، لأن الأبعاد تُرى دون بحث».',
        '**الألوان والشعار واللافتة.** الملفات الأصلية في الملحق، مع صورة لقاعة العرض.',
      ], after: [
        '**ما تجنّبك إياه هذه الأسطر:** نطاق باسم مقدّم خدمة سابق، وتفصيله في [اسم النطاق والاستضافة: من يملك ماذا](' + L.domaine + ')، ووثيقة تفرض تقنية دون أن تعرف لماذا.',
      ] },
      { heading: 'الجزء «ط» مملوءاً: اختبار الاستلام، اثنتا عشرة نقطة على هاتف', body: [
        'الاستلام هو الحصة التي يعلّم فيها الزبون والوكالة معاً على هاتف حقيقي. اختر نقطة لترى ما هو الإخفاق، وما هو النجاح، وماذا تكتب.',
      ], visual: 'recette', after: [
        'هذه قائمة المثال كاملة، تنسخها كما هي. والنقطة المخفقة تُسجَّل بعنوان الصفحة والهاتف المستعمل وصورة للشاشة.',
      ], ordered: [
        'على هاتف صغير، تُظهر الرئيسية الطرق الثلاث دون تكبير.',
        'شخص لا يعرف الموقع يجد قطعة انطلاقاً من صورة لوحة.',
        'ثلاث صفحات بالعربية تبدأ كلها من اليمين.',
        'تغيير اللغة يُبقي القارئ في الصفحة نفسها.',
        'رقم الورشة يطلق المكالمة بلمسة، في الصفحات التسع.',
        'الاستمارات الثلاث تصل إلى الشخص المكتوب في الجزء «هـ».',
        'الرد الآلي يصل، وليس في الرسائل المزعجة.',
        'العناوين القديمة الستة والعشرون تفتح الصفحة المقررة.',
        'دون واي فاي، يُقرأ العنوان والزر قبل الصور.',
        'مساعدتنا تغيّر صورة ونصاً وحدها، دون الاتصال بالوكالة.',
        'مكالمة تجريبية وطلب تجريبي يظهران في القياس.',
        'ندخل نحن بأنفسنا إلى الحسابات الخمسة في الجزء «ح».',
      ] },
      { heading: 'بعد التسليم، وترتيب الرزنامة', body: [
        'الرزنامة الجادة ليست تاريخاً في أسفل صفحة. إنها سلسلة انتظار: من ينتظر ماذا ممن. وهذه سلسلة المثال.',
      ], preOrdered: [
        '**قبل كل شيء:** حسابات مفتوحة، وقائمة العناوين القديمة، وتسعة أدوار موافَق عليها.',
        '**التصاميم** تنتظر ثلاثة نصوص حقيقية وعشر صور حقيقية، لا نصاً مزيفاً.',
        '**العرض الأول** ينتظر عائلة كاملة: صفحتها، وبطاقتها، واستمارتها التي تصل فعلاً.',
        '**العربية** تنتظر تثبيت الفرنسية. فكل تعديل لاحق يُنجز مرتين.',
        '**اختبار الاستلام** ينتظر النصوص والترجمات والبطاقات العشرين. إذا تأخرت تأخر الموعد، والجميع يعرف ذلك.',
        '**الافتتاح** ينتظر النقاط الاثنتي عشرة، لا يوماً من الأسبوع.',
      ], after: [
        '**وما بعد ذلك مكتوب أيضاً:** مساعدتنا تغيّر النصوص والصور؛ والوكالة تغيّر البنية؛ والخطأ يُبلَّغ إلى عنوان مكتوب مع صورة للشاشة؛ والنسخة الاحتياطية تُسترجع مرة أمامنا؛ وإذا افترقنا فالحسابات لنا من الأصل.',
      ] },
      { heading: 'سبع جمل تُحذف، وما يحل محلها', body: [
        'أعد قراءة وثيقتك مع هذه القائمة. الجملة التي يمكن أن يفهمها شخصان بطريقتين ستُفهم بطريقتين.',
      ], list: [
        '**«عصري وسهل»** تصبح: «شخص في الستين يجد رقم الورشة دون مساعدة».',
        '**«مثل ' + I('Amazon') + '»** تصبح: «البحث يقبل مرجعاً ناقصاً وخطأ في الكتابة».',
        '**«موقع كامل»** تصبح: «الصفحات التسع في الجزء «ب»».',
        '**«بلغتين»** تصبح: «تسع صفحات بالعربية، من اليمين إلى اليسار، يراجعها رئيس ورشتنا».',
        '**«الظهور في محركات البحث مشمول»** تصبح: «صفحة لكل عائلة عتاد، وعنوان لكل صفحة، والعناوين الستة والعشرون موجَّهة، والقياس مفتوح باسمنا». ولا وعد بأي مرتبة.',
        '**«مع لوحة إدارة»** تصبح: «مساعدتنا تضيف بطاقة بثلاث صور من هاتفها».',
        '**«في أقرب وقت»** تصبح: «نسلّم النصوص يوم ' + I('17') + ' جانفي؛ فماذا نرى في العرض الأول؟».',
      ] },
      { heading: 'إرسال الوثيقة نفسها إلى ثلاث وكالات', body: [
        'الملف نفسه، واليوم نفسه، والأسئلة الستة نفسها، وجواب مطلوب بالترتيب نفسه.',
      ], preOrdered: [
        '**ما أسطر هذه الوثيقة غير المشمولة في عرضكم؟** أفضل سؤال، وأقلها طرحاً.',
        '**ماذا تنتظرون منا، وقبل أي مرحلة؟** النصوص والصور والدخول والقرارات.',
        '**كيف تعالجون ملحق العناوين القديمة، ومن يتحقق منه؟**',
        '**ماذا سنرى في العرض الأول، وعلى أي هاتف؟**',
        '**ما الحسابات التي نفتحها باسمنا هذا الأسبوع؟**',
        '**بعد الاستلام، من يغيّر ماذا، وكيف نغادر إذا غادرنا؟**',
      ], after: [
        '**ثم اقرأ الأسئلة التي تصلك في المقابل.** الوكالة التي تسأل من يراجع العربية قرأت وثيقتك. ولقراءة عرضين سطراً بسطر، انظر [كيف تختار وكالة تطوير ويب](' + L.agenceweb + '). وإذا كانت أداة تكفي حاجتك، فصفحة [إنشاء موقع بالذكاء الاصطناعي](' + L.siteia + ') تقول في أي حالات.',
      ] },
      { heading: 'أفضل وكالات إنشاء المواقع في الجزائر', body: [
        '**هذه الصفحة لا ترتّب أحداً، ولا يوجد ترتيب رسمي.** لتكوين قائمتك من ثلاث، انطلق من [مختارات وكالات إنشاء المواقع بمصادرها](' + L.top + ') ومن [دليل وكالات الويب في الجزائر](' + L.agences + '). والأفضل لمشروعك تُعرف أمام دفتر شروطك:',
      ], list: [
        '**تعلّق عليه.** تعيد الوثيقة وفي هامشها أسئلة.',
        '**تتحدث عن زوارك أولاً،** ثم عن التخطيط.',
        '**تسمّي ما ينقص:** ترجمة أو صورة أو عنواناً أو قراراً.',
        '**تكتب النطاق** بكلماتك، وتقبل اختبار الاستلام كما حُرّر، أو تقترح أفضل منه.',
        '**تفتح الحسابات معك،** باسمك.',
      ], after: [
        '**هكذا تعمل ' + I('Symloop') + '.** شركة برمجيات في الجزائر العاصمة وسطيف، تقرأ دفتر شروطك، أو تنطلق من مشكلتك إن لم يكن لديك دفتر، وتعيد إليك نطاقاً مكتوباً قبل البداية. تبني [منصات الويب والبرمجيات على المقاس](' + L.soft + ') وتطبيقات ' + I('iOS') + ' و' + I('Android') + ' و' + I('SaaS') + ' وأنظمة الذكاء الاصطناعي. أكثر من ' + I('100') + ' مشروع سُلّم، وعرض كل أسبوعين، والكود والحسابات باسمك، و' + I('5.0') + ' على ' + I('Clutch') + '. [أرسل وثيقتك، أو مشكلتك في ثلاثة أسطر](' + L.contact + ').',
      ] },
      { heading: 'أسئلة متكررة', body: [], faq: [
        { q: 'ماذا يجب أن يحتوي دفتر شروط موقع إلكتروني؟', a: 'الفعل المنتظر من كل زائر، وقائمة الصفحات ودور كل واحدة، ومن يكتب ويصوّر ويترجم وفي أي تاريخ، واللغات، وأين تصل الطلبات، والعناوين القديمة عند التجديد، والحسابات باسم المؤسسة، واختبار استلام يُعلَّم عليه. أما التقنية والتخطيط فتُتركان للوكالة.' },
        { q: 'أين أجد مثالاً أو نموذج دفتر شروط موقع إلكتروني بصيغة ' + I('Word') + ' أو ' + I('PDF') + '؟', a: 'المثال المملوء في هذه الصفحة يُنسخ جزءاً جزءاً، من «أ» إلى «ط»، إلى ' + I('Word') + ' أو إلى برنامج كتابة آخر؛ تعوّض أسطر المورّد المخترع بأسطرك، ثم تحفظ بصيغة ' + I('PDF') + '. لا يوجد هنا ملف للتحميل.' },
        { q: 'ماذا يُضاف لمتجر إلكتروني؟', a: 'عائلات المنتجات وأصنافها، ومصدر المخزون المعروض، والتوصيل حسب الولاية، وحالات الطلب ومن يغيّرها، والمرتجعات، والدفع بـ ' + I('CIB') + ' أو ' + I('Edahabia') + ' كربط مستقل له تجربته الخاصة.' },
        { q: 'كيف يُكتب دفتر شروط تجديد موقع إلكتروني؟', a: 'أضف ملحقاً: كل عنوان قديم والصفحة التي تحل محله، والنصوص والصور التي تُحفظ، وما يُترك. تنصح ' + I('Google') + ' بإعادة توجيه دائمة، لا كلها إلى الرئيسية، تُحفظ عموماً سنة على الأقل.' },
        { q: 'من يكتب دفتر الشروط، الزبون أم الوكالة؟', a: 'يكتب الزبون ما يعرفه وحده: الزوار، وأدوار الصفحات، والنصوص، والمستلمين، واختبار الاستلام. وتكمله الوكالة باختياراتها التقنية وتعيد نطاقاً مكتوباً. وإذا لم تكن لديك إلا مشكلة ترويها، فالفريق الجيد ينطلق منها.' },
        { q: 'أي وكالة أختار في الجزائر لإنشاء موقع إلكتروني؟', a: 'لا يوجد ترتيب رسمي. أرسل الوثيقة نفسها إلى ثلاث وكالات مع ستة أسئلة، واحتفظ بالتي تعلّق عليها، وتكتب النطاق، وتفتح الحسابات باسمك. و' + I('Symloop') + '، في الجزائر العاصمة وسطيف، سلّمت أكثر من ' + I('100') + ' مشروع، وتنطلق من وثيقتك أو من مشكلتك.' },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'قد يُبنى الموقع ويبقى مغلقاً لأن أحداً لم يكتب صفحة.' },
      { after: 12, text: 'الجملة التي يمكن أن يفهمها شخصان بطريقتين ستُفهم بطريقتين.' },
    ],
    cta: { eyebrow: 'وثيقة، أو مجرد مشكلة', title: 'لنتحدث عن دفتر شروطك، ثم عن النطاق المكتوب', body: 'تسع صفحات مملوءة أو ثلاثة أسطر تصف المشكلة: كلاهما بداية جيدة. سلّمت ' + I('Symloop') + '، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ' + I('100') + ' مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمك، وعرض كل أسبوعين.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/', kind: 'مناقصة', name: 'مناقصة برمجيات: دفتر الشروط التقني لهيئة عمومية' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.cahierapp, kind: 'تطبيق', name: 'دفتر شروط تطبيق أو منصة' },
      { href: L.agenceweb, kind: 'وكالة', name: 'اختيار وكالة تطوير ويب' },
      { href: L.vitrine, kind: 'موقع', name: 'موقع تعريفي لا يجلب طلبات' },
      { href: L.siteia, kind: 'أدوات', name: 'إنشاء موقع بالذكاء الاصطناعي' },
      { href: L.ecommerce, kind: 'متجر', name: 'إنشاء موقع تجارة إلكترونية' },
      { href: L.top, kind: 'قائمة', name: 'وكالات إنشاء المواقع' },
      { href: L.contact, kind: 'تواصل', name: 'أرسل وثيقتك' },
    ] },
  },
};

const KEYWORDS = 'cahier des charges site web, cahier des charges site web exemple, modèle cahier des charges site web, cahier des charges site web pdf, cahier des charges site web word, cahier des charges site internet, cahier des charges site e-commerce, cahier des charges refonte site internet, recette site web, création site web algérie, agence création site web algérie, website brief, website specification example, website brief template, e-commerce website brief, website redesign brief, website brief algeria, دفتر شروط موقع إلكتروني, نموذج دفتر شروط موقع إلكتروني, دفتر شروط متجر إلكتروني, إنشاء موقع إلكتروني الجزائر';

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
