import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue.mjs';

const SLUG = 'site-multilingue-algerie-2027-site-web-en-arabe-francais-anglais-une-adresse-par-langue';
const FIGURES = ['trous', 'adresses', 'decalage'];
const DATE = '2026-12-21';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  topweb: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  topit: '/top-entreprises-informatiques-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  dz: '/nom-de-domaine-dz/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  appli: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  maintenance: '/blog/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois/',
  vitrine: '/blog/site-vitrine-algerie-2027-site-qui-ne-ramene-aucune-demande-pages-par-service-et-par-ville-poids-des-pages-contact-a-chaque-ecran-mesure/',
  appel: '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  recherche: '/blog/recherche-dans-une-application-algerie-2027-catalogue-arabe-francais-darija-fautes-synonymes-classement-zero-resultat/',
};

const CONTENT = {
  fr: {
    kind: 'Site multilingue · Arabe, français, anglais · Algérie · 2027', title: 'Site multilingue en Algérie (2027) : un site web en arabe, en français et en anglais, avec une adresse par langue',
    dek: 'Site multilingue en Algérie : comment faire un site web en français, en arabe et en anglais qui marche vraiment dans les trois langues. Une adresse par langue, ce qu’un moteur de recherche doit savoir, le bouton de langue, l’arabe de droite à gauche, tout ce qu’il faut traduire en plus du texte, la darija, la traduction automatique relue, les trois versions gardées en phase, et quelles agences et entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '17 min de lecture', author: 'Symloop', about: ['Site multilingue', 'Site web multilingue', 'Site bilingue', 'Site web en arabe', 'Site internet en arabe', 'Création site web en arabe', 'Traduction site web', 'Créer un site multilingue', 'Agence ou entreprise pour créer un site multilingue en Algérie'],
    intro: [
      `**Site multilingue : c’est un site dont chaque page existe dans plusieurs langues, chaque version à sa propre adresse, avec tout ce qui entoure le texte traduit lui aussi.** Trois drapeaux dans l’en-tête ne suffisent pas. Beaucoup de sites en ont trois, et une seule langue qui marche : Google ne montre que la page en français, la version arabe est une traduction automatique que personne n’a relue, le bouton de langue renvoie à l’accueil, et le formulaire répond en français à quelqu’un qui a écrit en arabe.`,
      `Cette page s’adresse au dirigeant ou au responsable d’une entreprise en Algérie, ou au fondateur installé à l’étranger, qui veut un site web en français, en arabe et en anglais, et qui se demande comment il doit être fait et qui peut le construire. Elle parle du site et des moteurs de recherche, pas des applications mobiles. **Elle ne donne aucun prix, ne nomme aucun outil et ne promet aucun résultat ; les chiffres des exemples sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La réponse courte : ce qu’est un site multilingue bien fait, et qui peut le construire en Algérie', body: [
        `Un site web multilingue n’est pas un site traduit. C’est un site où chaque langue est une vraie version : on peut y arriver, y rester, et y finir ce qu’on est venu faire.`,
      ], list: [
        `**Une adresse par langue.** Chaque page a une adresse en français, une en arabe et une en anglais. Le plus simple est un dossier par langue. Une seule adresse qui change de langue au clic ne laisse rien à trouver.`,
        `**Un lien déclaré entre les versions.** Chaque page annonce l’adresse de ses versions dans les autres langues. C’est ainsi qu’un moteur de recherche apprend que trois pages sont la même page en trois langues.`,
        `**Le visiteur choisit sa langue.** Aucune redirection forcée selon le pays. Le bouton de langue ouvre la même page dans l’autre langue, pas l’accueil.`,
        `**Tout est traduit, pas seulement le texte.** Le menu, les boutons, les formulaires et leurs messages d’erreur, les e-mails de confirmation, les titres lus par les moteurs de recherche, les images, les fichiers PDF.`,
        `**L’arabe se lit de droite à gauche.** La page entière se retourne, avec une police faite pour l’arabe.`,
        `**Trois versions gardées en phase.** Quand une page change, quelqu’un est chargé de la traduire, dans un délai écrit.`,
        `**Qui peut le construire en Algérie.** Pour un site vitrine en plusieurs langues, une agence web. Pour une plateforme web en plusieurs langues, avec des comptes, des paiements ou des liens avec vos logiciels, une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour une plateforme web, une application ou un logiciel sur mesure ; cette page renvoie aussi à des listes sourcées d’agences et d’entreprises, sans classement.`,
      ], after: [
        `Que vous cherchiez « site multilingue », « site web multilingue », « site bilingue », « site web en arabe », « site internet en arabe », « création site web en arabe », « traduction site web » ou « créer un site multilingue », la suite détaille chaque point.`,
      ] },
      { heading: 'Trois drapeaux dans l’en-tête, une seule langue qui marche', body: [
        `Voici une histoire construite, que beaucoup d’entreprises reconnaîtront. Une entreprise fait refaire son site. La commande dit « site en trois langues ». À la livraison, l’en-tête porte trois drapeaux. Tout le monde est content.`,
        `Un acheteur du Golfe cherche l’entreprise en arabe. Le résultat qui s’affiche porte le titre français. Il clique quand même, trouve le drapeau, et passe en arabe : le site le ramène à la page d’accueil.`,
        `Il retrouve sa page. Le texte est en arabe, mais les phrases sont étranges : c’est une traduction automatique, que personne n’a relue. Il remplit le formulaire, se trompe dans son numéro, et le message d’erreur s’affiche en français. Il corrige, envoie, et reçoit un e-mail de confirmation en français.`,
        `Aucune de ces pièces n’est difficile à traduire. Elles ont seulement été oubliées, parce que l’on a traduit le texte des pages et rien de ce qui l’entoure.`,
        `**Cochez ce qui a été traduit en arabe : le dessin montre jusqu’où va un visiteur qui lit l’arabe, sans changer de langue.**`,
      ], visual: 'trous', after: [
        `Dans cet exemple construit, le menu et le texte sont en arabe, et les quatre autres pièces sont restées en français. La visite se casse avant même de commencer : le titre affiché dans les résultats de recherche est en français.`,
        `Cochez les pièces une à une. Le chemin s’allonge, puis s’arrête à la première pièce oubliée. Une version n’est finie que lorsque les six sont cochées.`,
        `Ce dessin ne montre que six pièces, sur un site inventé. La liste complète de ce qu’il faut traduire est plus bas.`,
      ] },
      { heading: 'Une adresse par langue : un dossier, un sous-domaine ou un nom de domaine séparé', body: [
        `La première décision d’un site web multilingue ne se voit pas à l’écran. C’est l’adresse. Chaque langue doit avoir la sienne, pour une raison simple : on ne peut ni partager, ni enregistrer, ni trouver une page qui n’a pas d’adresse.`,
        `Il existe trois façons de donner une adresse à chaque langue. Les exemples utilisent un nom de domaine inventé.`,
        `**Sous la liste, choisissez une façon de ranger les langues : le dessin montre ce que reçoivent un moteur de recherche et un visiteur.**`,
      ], list: [
        `**Un dossier par langue.** Le même site, avec un dossier pour chaque langue : exemple.dz/fr/, exemple.dz/ar/, exemple.dz/en/. Un seul nom de domaine, un seul hébergement, un seul site à entretenir. C’est le choix le plus simple, et il convient à la plupart des entreprises.`,
        `**Un sous-domaine par langue.** Un mot placé devant le nom : ar.exemple.dz, en.exemple.dz. Chaque langue peut alors être un site à part, sur un autre serveur. C’est utile quand les versions sont vraiment différentes, ou tenues par des équipes différentes. Cela fait plus de choses à entretenir.`,
        `**Un nom de domaine séparé.** Un nom par langue ou par pays : exemple.dz pour l’Algérie, un autre nom pour un autre pays. Chaque site est complet et indépendant. C’est le choix d’une entreprise qui a, dans chaque pays, une vraie activité, une équipe et une offre différente.`,
        `**Et la quatrième façon, à éviter : aucune adresse par langue.** Le site garde une seule adresse, et un bouton remplace le texte sur place. Elle est courante.`,
      ], visual: 'adresses', after: [
        `**Une seule adresse.** Le bouton change le texte, pas l’adresse. Un moteur de recherche lit une adresse et y voit une langue. Le lien que l’on vous envoie depuis la page en arabe s’ouvre en français, puisque c’est la même adresse.`,
        `**Un dossier par langue.** Chaque version a son adresse, et chaque page annonce les deux autres. Le lien de la page en arabe ouvre la page en arabe.`,
        `**Une redirection forcée selon le pays.** Les trois adresses existent, mais le site décide à la place du visiteur. Celui qui ouvre le lien de la page en arabe depuis la France est envoyé vers le français.`,
        `Quel que soit le choix, il se fait avant de construire. Changer d’adresses après coup, c’est refaire une partie du travail d’une refonte : voir [refonte de site web : refaire son site sans perdre ses adresses](${L.refonte}).`,
        `Les adresses et la règle de redirection de ce dessin sont des exemples construits.`,
      ] },
      { heading: 'Comment un moteur de recherche apprend que trois pages sont la même page en trois langues', body: [
        `Un moteur de recherche lit des adresses, une par une. Devant trois adresses, rien ne lui dit que ce sont trois versions de la même page. Il a besoin qu’on le lui écrive.`,
        `Cela se fait par des annotations de langue, placées dans le code de chaque page et invisibles pour le visiteur. Les développeurs les appellent « hreflang ». Chacune dit une chose simple : « cette page existe aussi en arabe, à telle adresse ».`,
      ], list: [
        `**Chaque page annonce toutes ses versions.** La page française annonce l’arabe et l’anglais, et se cite elle-même.`,
        `**Les annonces vont dans les deux sens.** Si la page française annonce la page arabe, la page arabe annonce la page française. Une annonce à sens unique est incomplète.`,
        `**Chaque annonce pointe vers la page jumelle.** La page « Nos services » en français pointe vers « Nos services » en arabe, pas vers l’accueil arabe.`,
        `**Une version par défaut est désignée.** Celle que l’on propose au visiteur dont la langue n’est aucune des trois.`,
        `**Chaque version a son propre titre et sa propre description.** Écrits dans sa langue. Ce sont eux qu’un moteur de recherche lit pour présenter la page dans ses résultats.`,
        `**Le plan du site liste les trois versions.** Le fichier qui donne aux moteurs de recherche la liste des pages contient les adresses des trois langues.`,
      ], after: [
        `Ces annotations ne promettent aucune place dans les résultats. Elles servent à une seule chose : que le moteur sache quelle version proposer à quel lecteur. Sans elles, il doit deviner.`,
        `Elles se vérifient en ouvrant le code d’une page. Demandez à votre prestataire de vous les montrer sur trois pages prises au hasard, dans les trois langues.`,
      ] },
      { heading: 'Pas de redirection forcée, et un bouton de langue qui garde le visiteur sur la même page', body: [
        `Deux réglages décident si le visiteur garde la main sur sa langue.`,
        `**Le premier : ne pas rediriger de force.** Certains sites regardent le pays du visiteur, ou la langue de son navigateur, et l’envoient d’office vers une version. L’intention est bonne. Le résultat l’est moins, pour trois raisons.`,
      ], list: [
        `**Le pays n’est pas la langue.** Un Algérien installé en France peut vouloir lire en arabe. Un partenaire étranger de passage à Alger veut l’anglais.`,
        `**Le lien partagé ne mène plus où il devait.** On vous envoie la page en arabe, le site vous en montre une autre.`,
        `**Un robot visite depuis un seul endroit.** S’il est redirigé à chaque visite, il ne reçoit jamais les autres versions.`,
      ], after: [
        `La bonne façon : le site ouvre toujours l’adresse demandée. Il peut proposer une autre langue dans un bandeau discret (« Cette page existe en français »), et il retient le choix du visiteur pour la suite.`,
        `**Le second : un bouton de langue qui reste sur la page.** Le visiteur lit la page « Livraison » en français et clique sur « العربية ». Il doit arriver sur la page « Livraison » en arabe, pas sur l’accueil. Si la page n’existe pas encore en arabe, le site le dit, et propose l’accueil arabe.`,
        `Trois détails encore. Le nom de chaque langue s’écrit dans cette langue : « العربية », « Français », « English ». Un drapeau désigne un pays, pas une langue : le nom suffit. Et le bouton se trouve au même endroit sur toutes les pages, y compris sur un téléphone.`,
      ] },
      { heading: 'Site web en arabe : la page entière se lit de droite à gauche', body: [
        `La création d’un site web en arabe ne consiste pas à coller du texte arabe dans une page faite pour le français. L’arabe s’écrit de droite à gauche, et toute la page suit.`,
      ], list: [
        `**La mise en page en miroir.** Le logo passe à droite, le menu se lit de droite à gauche, la colonne latérale change de côté. Les flèches « suivant » et « retour » s’inversent.`,
        `**Ce qui ne s’inverse pas.** Les photos, les logos, les lecteurs vidéo, les numéros de téléphone, les graphiques dont l’axe est un temps.`,
        `**La police.** Une police dessinée pour l’arabe, lisible sur un téléphone. À la même taille, l’arabe paraît plus petit que le latin : on monte la taille et l’espace entre les lignes.`,
        `**Les chiffres.** On choisit une forme de chiffres, et on s’y tient partout : quantités, dates, numéros. Un numéro de téléphone reste dans l’ordre où on le compose.`,
        `**Les mots latins dans une phrase arabe.** Un nom de marque, une adresse e-mail, une référence de produit. Mal gérés, ils déplacent la ponctuation et coupent la phrase. Cela se règle dans le code, une fois pour toutes.`,
        `**Les formulaires.** Le texte arabe se saisit à droite. L’adresse e-mail et le numéro de téléphone se saisissent de gauche à droite, même sur la page arabe.`,
      ], after: [
        `Un bon essai tient en une minute : ouvrez la page arabe sur un téléphone, et faites-la lire à quelqu’un dont l’arabe est la langue de lecture. Il voit tout de suite ce qu’aucun outil ne voit.`,
        `Ces questions se posent aussi dans une application mobile, avec plus de détail sur les chiffres, les dates, les polices et les traductions : voir [une application en arabe et en français](${L.appli}). La page que vous lisez reste sur le site web.`,
      ] },
      { heading: 'Traduction site web : tout ce qu’il faut traduire en plus du texte', body: [
        `Quand on demande la traduction d’un site web, on pense aux paragraphes. Un visiteur, lui, lit tout ce qui s’affiche. Voici la liste à remettre à la personne qui traduit, et à celle qui construit.`,
      ], list: [
        `**Le menu, le pied de page et les boutons.** « Envoyer », « En savoir plus », « Retour ».`,
        `**Les formulaires.** Les noms des champs, les exemples écrits en gris dans les cases, les listes déroulantes.`,
        `**Les messages d’erreur et de réussite.** « Ce champ est obligatoire », « Votre message est parti ». Ils viennent souvent d’un composant que personne n’a pensé à ouvrir.`,
        `**Les e-mails et les SMS envoyés par le site.** Confirmation, accusé de réception, mot de passe oublié. Ils partent dans la langue de la page d’où le visiteur a écrit.`,
        `**Le titre et la description de chaque page.** Ceux que lisent les moteurs de recherche, et le texte qui s’affiche quand on partage la page.`,
        `**Le texte dans les images.** Une bannière avec un slogan, un schéma, une capture d’écran. Il faut refaire l’image, ou sortir le texte de l’image.`,
        `**Le texte qui décrit les images.** Celui que lisent les lecteurs d’écran et les moteurs de recherche.`,
        `**Les fichiers à télécharger.** Catalogue, fiche technique, formulaire en PDF. S’ils ne sont pas traduits, le site dit clairement dans quelle langue est le fichier.`,
        `**La page d’erreur.** Celle qui s’affiche quand une adresse n’existe pas, dite « page 404 ».`,
        `**Le bandeau des cookies.** C’est souvent la première chose que le visiteur lit.`,
        `**Les adresses des pages.** Une adresse lisible dans la langue de la page aide le lecteur. C’est un choix à faire au début, et à ne plus changer.`,
        `**Les dates, les horaires et les unités.** Écrits comme le lecteur les écrit.`,
      ], after: [
        `La réponse du site suit la langue du visiteur jusqu’au bout. Celui qui écrit en arabe reçoit une confirmation en arabe. Et l’entreprise sait dans quelle langue lui répondre : la langue de la demande s’enregistre avec la demande.`,
      ] },
      { heading: 'Traduit, ou écrit pour le lecteur : trois langues, trois publics', body: [
        `Une version traduite dit la même chose dans une autre langue. Une version écrite pour le lecteur répond aux questions de ce lecteur-là. La différence se voit dès la page d’accueil.`,
        `Avant de traduire, écrivez pour chaque langue qui vous attendez. La réponse est propre à chaque entreprise. En voici une, construite, pour donner la forme.`,
      ], list: [
        `**Le français.** Les clients professionnels et les fournisseurs qui travaillent en français, et la diaspora installée en France, qui cherche souvent avec les mots qu’elle emploie là-bas.`,
        `**L’arabe.** Les clients en Algérie qui préfèrent lire en arabe, et les acheteurs du Golfe. Pour ces derniers, un arabe standard, sans tournures locales.`,
        `**L’anglais.** Les partenaires étrangers, les investisseurs, les acheteurs qui comparent des fournisseurs de plusieurs pays.`,
      ], after: [
        `De là viennent des différences utiles. La page en anglais explique où se trouve l’entreprise et comment travailler avec elle depuis l’étranger. La page en arabe destinée au Golfe donne un numéro joignable et les horaires avec le décalage. La page en français destinée à la diaspora dit ce qui peut se faire à distance.`,
        `Les mots que l’on tape changent aussi d’une langue à l’autre. La traduction exacte de votre titre français n’est pas forcément ce qu’un lecteur écrit, en arabe ou en anglais, dans un moteur de recherche. Le titre de chaque version se choisit dans sa langue, par quelqu’un qui la parle.`,
        `Écrire pour le lecteur ne veut pas dire tout réécrire. Les pages de fond (qui nous sommes, nos services, nous contacter) méritent ce travail. Une fiche technique se traduit fidèlement.`,
      ] },
      { heading: 'La darija : quand, et seulement là où elle aide', body: [
        `La darija est la langue que l’on parle en Algérie au quotidien. Faut-il l’écrire sur un site ? Parfois, et à des endroits précis.`,
      ], list: [
        `**Où elle aide.** Une phrase d’accroche, une réponse dans une foire aux questions, un bouton de discussion, une vidéo. Là où l’on parle au lecteur comme on lui parlerait au comptoir.`,
        `**Où elle gêne.** Une fiche technique, une page de conditions, une page destinée à des lecteurs d’autres pays arabes, qui ne la lisent pas facilement.`,
        `**Comment on l’écrit.** En lettres arabes ou en lettres latines : c’est un choix, à faire une fois et à tenir. Les deux mélangés sur la même page fatiguent.`,
        `**Ce qu’elle n’est pas.** Une quatrième version du site. Elle n’a pas d’adresse à elle : elle vit à l’intérieur de la version arabe ou de la version française, à petites doses.`,
      ], after: [
        `La règle pratique : le site est écrit en arabe standard et en français, et la darija apparaît là où elle rend le ton plus proche. Faites relire ces phrases par deux personnes de régions différentes : un mot courant à l’est peut surprendre à l’ouest.`,
      ] },
      { heading: 'Traduction automatique et IA : oui, avec une relecture humaine', body: [
        `Les outils de traduction automatique et les modèles d’IA traduisent vite. Les utiliser pour un premier jet est raisonnable. Publier ce premier jet sans le relire ne l’est pas. Voici ce qu’une relecture humaine rattrape.`,
      ], list: [
        `**Les noms.** Le nom de l’entreprise, des produits, des villes, des personnes. Une machine les traduit parfois alors qu’il fallait les laisser.`,
        `**Les mots du métier.** Le même mot français a plusieurs traductions, et une seule est celle que votre client emploie.`,
        `**Le ton.** Trop familier, trop raide, ou calqué sur la phrase d’origine.`,
        `**Les boutons et les textes courts.** Un mot seul, sans contexte, est ce qu’une machine traduit le plus mal.`,
        `**Les chiffres et les unités.** Ils doivent sortir de la traduction tels qu’ils y sont entrés.`,
      ], after: [
        `La méthode qui marche commence par un lexique : la liste de vos mots, avec la traduction choisie pour chacun, une fois pour toutes. Vient ensuite le premier jet par la machine, avec ce lexique. Puis la relecture, par une personne dont c’est la langue de lecture et qui connaît votre métier.`,
        `Cette personne relit la page en place, sur un téléphone, pas dans un tableau. C’est sur la page que l’on voit qu’un bouton déborde ou qu’un titre tient sur trois lignes.`,
        `Une dernière question à se poser : où partent vos textes quand on les confie à un service de traduction en ligne ? Pour une page publique, peu importe. Pour un document interne, cela se décide avant.`,
      ] },
      { heading: 'Garder trois versions en phase quand une page change', body: [
        `Le jour de la mise en ligne, les trois versions disent la même chose. Quelques mois plus tard, c’est rarement vrai. Un horaire a changé en français. Un service a été ajouté. L’arabe et l’anglais décrivent l’entreprise d’avant.`,
        `Ce décalage ne vient pas d’une mauvaise volonté. Il vient de ce que personne n’a été chargé de traduire chaque changement, ni dans quel délai.`,
        `**Faites varier le nombre de pages modifiées par mois : le dessin compare trois façons de traduire.**`,
      ], visual: 'decalage', after: [
        `Dans cet exemple construit, avec 8 pages modifiées par mois : si personne n’est désigné, les 8 pages sont en décalage à la fin du mois ; avec un lot de traduction par mois, 4 en moyenne ; avec une traduction prévue à chaque changement, 1.`,
        `Le traducteur n’est pas en cause dans ce calcul : seul le délai change. La formule est inventée pour le dessin ; chez vous, les chiffres seront différents, la mécanique sera la même. Quatre choses s’écrivent donc avant la mise en ligne.`,
      ], ordered: [
        `**Qui traduit.** Une personne nommée pour chaque langue, dans l’entreprise ou chez un prestataire. Et qui la remplace.`,
        `**Sous quel délai.** Par exemple, trois jours pour une page courante, et le jour même pour un horaire ou un numéro. C’est un exemple construit : le délai se choisit selon ce que le site fait.`,
        `**Ce que le site montre en attendant.** Trois choix sont possibles : garder l’ancienne version, avec sa date de mise à jour ; afficher la page dans la langue d’origine, avec une ligne qui le dit ; ou ne publier le changement que lorsque les trois versions sont prêtes. Pour un horaire ou une alerte, on attend les trois.`,
        `**Comment on le sait.** Le site garde, pour chaque page, la date du dernier changement dans chaque langue. La liste des pages dont la traduction est en retard se lit alors en une minute.`,
      ] },
      { heading: 'Créer un site multilingue : constructeur de site, système de gestion de contenu avec une extension, ou site sur mesure', body: [
        `Il y a trois familles de solutions pour créer un site multilingue. Cette page ne nomme aucun produit : ce qui compte, c’est ce que chaque famille permet.`,
      ], list: [
        `**Un constructeur de site en ligne.** On assemble des pages dans un navigateur, sans code. Il convient à un petit site vitrine. À vérifier avant de s’engager : chaque langue a-t-elle sa propre adresse ? La mise en page se retourne-t-elle vraiment pour l’arabe ? Peut-on traduire les messages des formulaires et les e-mails ?`,
        `**Un système de gestion de contenu avec une extension de traduction.** C’est un cas courant. Le système gère les pages, l’extension gère les langues. À vérifier : l’extension traduit-elle aussi le menu, les adresses, les titres lus par les moteurs de recherche, et les textes des autres extensions (formulaire, boutique) ? Qui la met à jour ?`,
        `**Un site construit sur mesure.** Les langues sont prévues dans le code dès le premier jour : adresses, annotations, mise en page de droite à gauche, e-mails. C’est le choix d’une plateforme avec des comptes, des paiements ou des liens avec d’autres logiciels, où chaque écran et chaque message doit exister dans chaque langue.`,
      ], after: [
        `Pour les trois familles, les mêmes questions servent de test : une adresse par langue, des annotations entre les versions, un bouton de langue qui reste sur la page, l’arabe de droite à gauche, et les six pièces du premier dessin. Demandez à voir un site déjà en ligne qui passe ce test.`,
        `Ajouter une langue à un site qui n’a pas été prévu pour est possible, mais c’est parfois plus long que de le refaire. Si la question se pose, voir [refonte de site web](${L.refonte}). Et une extension de traduction est une pièce de plus à tenir à jour : voir [maintenance d’un site web](${L.maintenance}).`,
      ] },
      { heading: 'La recherche dans le site, dans chaque langue', body: [
        `Si votre site a un champ de recherche, il devient trois champs de recherche.`,
      ], list: [
        `**Chaque langue cherche dans ses propres pages.** Une recherche faite en arabe ne remonte pas des pages en français, sauf si le site le dit clairement.`,
        `**L’arabe s’écrit de plusieurs façons.** Avec ou sans voyelles, avec les variantes d’une même lettre. La recherche doit trouver le mot dans tous ces cas.`,
        `**Le français sans accents.** Sur un téléphone, on tape « telephone » et l’on attend « téléphone ».`,
        `**Les mots latins dans une recherche en arabe.** Un nom de marque ou une référence se tape en lettres latines, même sur la page arabe.`,
        `**La page « aucun résultat ».** Elle est traduite, et propose une suite : les pages les plus utiles, ou le contact.`,
      ], after: [
        `Ce sujet a sa propre page, écrite pour les catalogues et les applications : voir [la recherche en arabe, en français et en darija](${L.recherche}).`,
      ] },
      { heading: 'Mesurer chaque langue séparément', body: [
        `Un seul chiffre de visites pour tout le site ne dit rien d’une langue. Avec une adresse par langue, la mesure devient simple : chaque dossier se regarde seul.`,
      ], list: [
        `**Les visites par langue.** Combien de personnes ouvrent chaque version, et depuis quels pays.`,
        `**Les demandes par langue.** Combien de formulaires sont envoyés depuis chaque version. C’est le chiffre qui compte.`,
        `**Les pages d’entrée.** Par quelle page on arrive dans chaque langue. Si tout le monde entre par l’accueil français, les autres versions ne sont pas trouvées.`,
        `**Les changements de langue.** Combien de visiteurs cliquent sur le bouton de langue, et dans quel sens. Beaucoup de passages du français vers l’arabe disent que des lecteurs arabophones arrivent sur la mauvaise version.`,
        `**Les recherches sans résultat, par langue.** Elles montrent les mots que vos pages n’emploient pas.`,
      ], after: [
        `Ces chiffres servent à décider. Une langue qui amène des demandes mérite plus de pages. Une langue que personne n’ouvre après un an pose une autre question : est-elle introuvable, ou inutile ? C’est la mesure qui répond, pas l’intuition.`,
      ] },
      { heading: 'Un blog en trois langues : tous les articles, ou pas', body: [
        `Les pages fixes d’un site se traduisent une fois. Un blog, lui, grandit chaque mois. Traduire chaque article dans chaque langue triple le travail, pour toujours.`,
      ], list: [
        `**Tout traduire.** C’est possible si quelqu’un en est chargé, avec un délai. Sinon, les versions arabe et anglaise prennent du retard, et un blog arrêté depuis longtemps donne une mauvaise image.`,
        `**Traduire une sélection.** Les articles qui parlent à chaque public : un guide pour la diaspora en français, une présentation pour des partenaires étrangers en anglais.`,
        `**Écrire des articles propres à une langue.** Un article pensé en arabe pour des lecteurs arabophones vaut souvent mieux que la traduction d’un article pensé en français.`,
      ], after: [
        `Deux règles évitent les dégâts. Un article qui n’existe pas dans une langue n’y apparaît pas : pas de titre arabe qui ouvre un texte français. Et le bouton de langue, sur cet article, le dit simplement, au lieu de renvoyer à l’accueil.`,
        `Les annotations de langue suivent la même logique : un article n’annonce que les versions qui existent vraiment.`,
      ] },
      { heading: 'Neuf erreurs d’un site multilingue', body: [
        `Elles se voient toutes sans rien connaître au code.`,
      ], list: [
        `**Une seule adresse pour toutes les langues.** Rien à partager, rien à trouver.`,
        `**Une redirection forcée selon le pays.** Le visiteur ne choisit plus, et un lien partagé n’ouvre plus la bonne page.`,
        `**Un bouton de langue qui renvoie à l’accueil.** Le visiteur doit chercher sa page une seconde fois.`,
        `**Des drapeaux à la place des noms de langue.** Un drapeau désigne un pays.`,
        `**Une traduction automatique publiée sans relecture.** Elle se reconnaît à la première phrase.`,
        `**De l’arabe collé dans une page faite pour le français.** Texte aligné à gauche, ponctuation déplacée, police illisible.`,
        `**Des formulaires et des e-mails oubliés.** La page est en arabe, la réponse en français.`,
        `**Le même titre pour les trois versions.** Le résultat de recherche s’affiche dans une langue que le lecteur n’a pas demandée.`,
        `**Personne n’est chargé des mises à jour.** Après un an, les trois versions décrivent trois entreprises différentes.`,
      ] },
      { heading: 'Une fiche remplie : exemple construit pour une entreprise fictive', body: [
        `Voici une fiche d’une page, remplie pour une entreprise qui n’existe pas. **Tout y est inventé, y compris les délais et les nombres** : c’est la forme qui compte.`,
      ], list: [
        `**L’entreprise (fictive).** Un fabricant d’emballages, qui vend à des professionnels en Algérie et cherche des acheteurs à l’étranger.`,
        `**Les langues et leurs lecteurs.** Le français pour les clients professionnels et la diaspora. L’arabe pour les clients en Algérie et les acheteurs du Golfe. L’anglais pour les acheteurs et les partenaires étrangers.`,
        `**Les adresses.** Un dossier par langue, sur le même nom de domaine. Le français est la version par défaut.`,
        `**Les annotations.** Chaque page annonce ses deux autres versions ; vérifié sur trois pages avant la mise en ligne.`,
        `**Le bouton de langue.** Le nom de la langue écrit dans la langue, la même page à l’arrivée, aucune redirection selon le pays.`,
        `**L’arabe.** Mise en page de droite à gauche, police choisie pour l’arabe, relecture sur un téléphone par une personne dont c’est la langue de lecture.`,
        `**Ce qui est traduit.** Les pages, le menu, les formulaires et leurs messages, trois e-mails automatiques, les titres et les descriptions, deux bannières, le catalogue en PDF, la page d’erreur.`,
        `**La darija.** Une phrase d’accroche sur l’accueil arabe et deux réponses de la foire aux questions. Rien d’autre.`,
        `**La traduction.** Un lexique de quarante mots du métier ; un premier jet par une machine ; une relecture par une personne pour chaque langue.`,
        `**Les mises à jour.** Une personne nommée par langue ; trois jours pour une page, le jour même pour un horaire ; en attendant, l’ancienne version reste en ligne avec sa date.`,
        `**Le blog.** Tous les articles en français ; une sélection en arabe et en anglais.`,
        `**La mesure.** Les visites, les demandes et les changements de langue, regardés chaque mois, langue par langue.`,
      ], after: [
        `Cette fiche se remplit avant de consulter un prestataire. Si une ligne reste vide, c’est la première chose à décider.`,
      ] },
      { heading: 'Ce qu’il faut écrire dans le cahier des charges', body: [
        `« Site en trois langues » ne suffit pas dans un cahier des charges : chacun y met ce qu’il imagine. Dix lignes rendent la demande claire, et les réponses comparables.`,
      ], list: [
        `**Les langues, et la version par défaut.**`,
        `**La forme des adresses.** Un dossier, un sous-domaine ou un nom de domaine par langue.`,
        `**Les annotations de langue entre les versions,** et le plan du site dans chaque langue.`,
        `**Aucune redirection forcée,** et un bouton de langue qui ouvre la même page.`,
        `**L’arabe de droite à gauche,** avec une police prévue pour l’arabe, vérifié sur un téléphone.`,
        `**La liste de ce qui est traduit.** Pages, menu, formulaires, messages, e-mails, titres et descriptions, images, fichiers, page d’erreur.`,
        `**Qui fournit les traductions,** qui les relit, et sous quelle forme elles sont remises.`,
        `**Comment l’entreprise modifie elle-même une page** dans chaque langue, et comment elle voit les pages dont la traduction est en retard.`,
        `**La mesure par langue.**`,
        `**Ce qui est remis à la fin.** Les textes dans les trois langues, le lexique, et les accès.`,
      ], after: [
        `Ces lignes se copient telles quelles. Pour un organisme public qui prépare une consultation, elles vont dans la partie technique : voir [appel d’offres site web : le cahier des charges technique](${L.appel}).`,
        `Pour comparer deux réponses, demandez à chacun un site en ligne qu’il a construit en plusieurs langues, et faites-lui passer le test du premier dessin : six pièces, dans la langue que vous lisez le moins.`,
      ] },
      { heading: 'Les meilleures agences et entreprises pour créer un site multilingue en Algérie', body: [
        `Quelles sont les meilleures agences et entreprises pour créer un site multilingue en Algérie ? Cela dépend de ce qu’est le site. Nous ne classons personne ici. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les agences de création de site web en Algérie](${L.topweb}) : pour un site vitrine ou un site d’entreprise en plusieurs langues.`,
        `[Les agences web en Algérie](${L.agences}) : une liste d’agences web et digitales, avec leur ville et leurs services.`,
        `[Les entreprises informatiques en Algérie](${L.topit}) : pour une plateforme, une application ou un logiciel en plusieurs langues, relié à vos systèmes.`,
        `[Les hébergeurs web en Algérie](${L.hebergeurs}) : pour savoir où le site et ses trois versions seront hébergés.`,
        `[Le nom de domaine .dz](${L.dz}) : pour le nom de domaine qui portera les trois langues.`,
      ], after: [
        `Pour un site vitrine en plusieurs langues, une agence web de ces listes sera mieux placée qu’une société de logiciel : c’est son métier.`,
        `Pour une plateforme web, une application ou un logiciel sur mesure en plusieurs langues, consultez une société de développement logiciel : là, chaque écran, chaque message et chaque e-mail doit exister dans chaque langue. Symloop est de celles-là.`,
        `Dans les deux cas, la bonne façon de choisir est la même : demander à deux prestataires un site multilingue déjà en ligne, et l’ouvrir en arabe sur un téléphone.`,
      ] },
      { heading: 'Symloop : une société à consulter pour une plateforme web, une application ou un logiciel en plusieurs langues', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Elle construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Cette page est publiée en français, en anglais et en arabe, chacune à sa propre adresse. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Un modèle de langage privé pour les données sensibles.** Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les langues d’un site, leurs adresses et ce qui est traduit s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA. Pour un site vitrine seul, une agence web des listes ci-dessus sera mieux placée.`,
        `Pour le détail : [plateformes web et logiciels sur mesure](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : ce qu’est votre site ou votre plateforme, les langues que vous voulez, et qui doit les lire. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qui peut créer un site multilingue en Algérie ?', a: `Cela dépend du site. Pour un site vitrine en plusieurs langues, une agence web. Pour une plateforme web avec des comptes, des paiements ou des liens avec vos logiciels, une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une plateforme web, une application ou un logiciel sur mesure ; pour un site vitrine seul, une agence web sera mieux placée. Cette page renvoie à des listes sourcées d’agences web et d’entreprises informatiques en Algérie, qui ne classent personne.` },
        { q: 'Comment créer un site multilingue ?', a: `En décidant six choses avant de construire. Les langues, et pour quels lecteurs. Une adresse par langue, le plus souvent un dossier par langue. Des annotations de langue, pour que chaque page annonce ses autres versions. Un bouton de langue qui ouvre la même page, sans redirection forcée. La liste de tout ce qui est traduit, au-delà du texte : menu, formulaires, messages d’erreur, e-mails, titres, images, fichiers. Et qui traduit chaque changement, dans quel délai.` },
        { q: 'Faut-il un dossier par langue, un sous-domaine ou un nom de domaine séparé ?', a: `Un dossier par langue convient à la plupart des entreprises : un seul nom de domaine, un seul hébergement, un seul site à entretenir. Un sous-domaine par langue sert quand les versions sont vraiment différentes ou tenues par des équipes différentes. Un nom de domaine séparé sert une entreprise qui a une activité, une équipe et une offre distinctes dans chaque pays. Dans les trois cas, chaque langue a sa propre adresse ; ce qu’il faut éviter, c’est une seule adresse pour toutes les langues.` },
        { q: 'Pourquoi Google n’affiche-t-il que la version française de notre site ?', a: `Trois causes se vérifient en quelques minutes. Les trois langues partagent la même adresse, et le bouton ne fait que remplacer le texte : un moteur de recherche n’a alors qu’une page à lire. Le site redirige de force selon le pays, et le robot reçoit toujours la même version. Ou les pages n’annoncent pas leurs autres versions, et gardent le même titre dans les trois langues. Corriger ces points ne promet aucune place dans les résultats ; cela permet seulement aux trois versions d’être lues.` },
        { q: 'Comment un moteur de recherche sait-il que trois pages sont la même page en trois langues ?', a: `Parce que chaque page le lui écrit. Dans son code, une annotation de langue annonce l’adresse de la même page dans les autres langues. La page française annonce l’arabe et l’anglais, la page arabe annonce le français et l’anglais, et ainsi de suite, dans les deux sens. Une version par défaut est désignée pour les autres lecteurs. Ces annotations sont invisibles pour le visiteur, et se vérifient en ouvrant le code d’une page.` },
        { q: 'Comment faire un site web en arabe qui s’affiche correctement ?', a: `En retournant toute la page, pas seulement le texte. La mise en page passe en miroir : logo à droite, menu de droite à gauche, flèches inversées. Les photos, les logos et les numéros de téléphone ne s’inversent pas. On choisit une police dessinée pour l’arabe, un peu plus grande que pour le latin, et une seule forme de chiffres. Les mots latins dans une phrase arabe se règlent dans le code. Puis on fait lire la page, sur un téléphone, par une personne dont l’arabe est la langue de lecture.` },
        { q: 'Que faut-il traduire en plus du texte des pages ?', a: `Le menu, le pied de page et les boutons ; les formulaires, avec leurs messages d’erreur et de réussite ; les e-mails et les SMS envoyés par le site ; le titre et la description de chaque page ; le texte dans les images et le texte qui les décrit ; les fichiers à télécharger ; la page d’erreur 404 ; le bandeau des cookies ; les adresses des pages ; les dates et les horaires. Une version est finie quand un visiteur peut aller de la recherche à l’e-mail de confirmation sans changer de langue.` },
        { q: 'Peut-on utiliser la traduction automatique ou l’IA pour traduire un site web ?', a: `Oui, pour le premier jet, et avec une relecture humaine avant de publier. On commence par un lexique : vos mots du métier et leur traduction choisie. La machine traduit avec ce lexique. Une personne dont c’est la langue de lecture, et qui connaît votre métier, relit ensuite la page en place, sur un téléphone. Elle rattrape les noms traduits à tort, les mots du métier, le ton, et les boutons, que les machines traduisent le plus mal.` },
        { q: 'Faut-il écrire le site en darija ?', a: `Pas tout le site. La darija aide dans une phrase d’accroche, une réponse de foire aux questions, un bouton de discussion ou une vidéo. Elle gêne dans une fiche technique, ou sur une page destinée à des lecteurs d’autres pays arabes. Elle n’est pas une quatrième version avec sa propre adresse : elle vit à l’intérieur de la version arabe ou française, à petites doses, écrite toujours de la même façon.` },
        { q: 'Comment garder les trois versions à jour quand une page change ?', a: `En écrivant quatre choses avant la mise en ligne : qui traduit chaque langue, et qui le remplace ; sous quel délai ; ce que le site montre en attendant (l’ancienne version avec sa date, la page d’origine avec une ligne qui le dit, ou rien tant que les trois versions ne sont pas prêtes) ; et comment on voit la liste des pages dont la traduction est en retard. Dans l’exemple construit de cette page, tout tient au délai entre le changement et sa traduction.` },
        { q: 'Faut-il traduire tous les articles du blog ?', a: `Non, pas forcément. Tout traduire triple le travail pour toujours, et ne tient que si quelqu’un en est chargé. On peut traduire une sélection, ou écrire des articles propres à une langue, pensés pour ses lecteurs. Deux règles : un article qui n’existe pas dans une langue n’y apparaît pas, et il n’annonce que les versions qui existent vraiment.` },
        { q: 'Combien coûte un site multilingue ?', a: `Cette page ne donne aucun prix, parce qu’il dépend de ce qui est construit : un site vitrine de quelques pages, ou une plateforme avec des comptes et des paiements, et du nombre de langues. Il s’écrit avant de signer, à côté de la liste de ce qui est compris. Pour comparer deux propositions, comparez d’abord ce qu’elles listent : les adresses, les annotations, l’arabe de droite à gauche, ce qui est traduit, et qui traduit les changements.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Trois drapeaux dans l’en-tête ne font pas trois langues qui marchent.' },
      { after: 6, text: 'Un visiteur ne lit pas que le texte : il traverse tout le site.' },
    ],
    cta: { eyebrow: 'Un site ou une plateforme en plusieurs langues', title: 'Parlons de votre site ou de votre plateforme', body: 'Envoyez trois lignes : ce qu’est votre site ou votre plateforme, les langues que vous voulez, et qui doit les lire. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.appli, kind: 'Application', name: 'Une application en arabe et en français' },
      { href: L.refonte, kind: 'Refonte', name: 'Refaire son site sans perdre ses adresses' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Maintenance d’un site web : ce qu’il faut faire chaque mois' },
      { href: L.vitrine, kind: 'Site vitrine', name: 'Un site vitrine qui ramène des demandes' },
      { href: L.recherche, kind: 'Recherche', name: 'La recherche en arabe, en français et en darija' },
      { href: L.domaine, kind: 'Comptes', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.appel, kind: 'Appel d’offres', name: 'Site web : le cahier des charges technique d’un organisme public' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.topweb, kind: 'Liste', name: 'Agences de création de site web en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre site ou de votre plateforme' },
    ] },
  },

  en: {
    kind: 'Multilingual website · Arabic, French, English · Algeria · 2027', title: 'Multilingual website in Algeria (2027): a website in Arabic, French and English, with one address per language',
    dek: 'Multilingual website in Algeria: how to build a website in French, Arabic and English that really works in all three languages. One address per language, what a search engine has to be told, the language button, Arabic from right to left, everything that has to be translated besides the text, darija, machine translation with a human reread, keeping the three versions in step, and which agencies and companies to consult.',
    publishedAt: 'December 2026', readTime: '17 min read', author: 'Symloop', about: ['Multilingual website', 'Bilingual website', 'Website in Arabic', 'Arabic website design', 'Website translation', 'Building a multilingual website', 'Agency or company to build a multilingual website in Algeria'],
    intro: [
      `**A multilingual website is a site where every page exists in several languages, each version at its own address, with everything around the text translated as well.** Three flags in the header are not enough. Many sites have three flags and one language that works: Google only shows the French page, the Arabic version is a machine translation nobody reread, the language button sends the visitor back to the home page, and the form answers in French to someone who wrote in Arabic.`,
      `This page is for the owner or manager of a company in Algeria, or the founder living abroad, who wants a website in French, Arabic and English, and who wonders how it should be built and who can build it. It is about the website and search engines, not about mobile apps. **It gives no price, names no tool and promises no result; the figures in the examples are constructed examples.**`,
    ],
    sections: [
      { heading: 'The short answer: what a well-built multilingual website is, and who can build it in Algeria', body: [
        `A multilingual website is not a translated website. It is a site where each language is a real version: you can arrive in it, stay in it, and finish what you came to do.`,
      ], list: [
        `**One address per language.** Each page has an address in French, one in Arabic and one in English. The simplest way is one folder per language. A single address that changes language on a click leaves nothing to find.`,
        `**A declared link between the versions.** Each page announces the address of its versions in the other languages. That is how a search engine learns that three pages are the same page in three languages.`,
        `**The visitor chooses the language.** No forced redirect by country. The language button opens the same page in the other language, not the home page.`,
        `**Everything is translated, not only the text.** The menu, the buttons, the forms and their error messages, the confirmation e-mails, the titles read by search engines, the images, the PDF files.`,
        `**Arabic reads from right to left.** The whole page is mirrored, with a font made for Arabic.`,
        `**Three versions kept in step.** When a page changes, someone is in charge of translating it, within a written delay.`,
        `**Who can build it in Algeria.** For a brochure website in several languages, a web agency. For a web platform in several languages, with accounts, payments or links with your software, a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for a web platform, an application or custom software; this page also points to sourced lists of agencies and companies, with no ranking.`,
      ], after: [
        `Whether you searched for “multilingual website”, “bilingual website”, “website in Arabic”, “Arabic website design”, “website translation” or “how to build a multilingual website”, the rest of the page details each point.`,
      ] },
      { heading: 'Three flags in the header, one language that works', body: [
        `Here is a constructed story that many companies will recognise. A company has its website rebuilt. The order says “site in three languages”. On delivery, the header carries three flags. Everybody is happy.`,
        `A buyer in the Gulf searches for the company in Arabic. The result that shows up carries the French title. He clicks anyway, finds the flag, and switches to Arabic: the site takes him back to the home page.`,
        `He finds his page again. The text is in Arabic, but the sentences are odd: it is a machine translation nobody reread. He fills in the form, mistypes his number, and the error message appears in French. He corrects it, sends, and receives a confirmation e-mail in French.`,
        `None of these pieces is hard to translate. They were simply forgotten, because the text of the pages was translated and nothing around it.`,
        `**Tick what has been translated into Arabic: the drawing shows how far a visitor who reads Arabic can go without changing language.**`,
      ], visual: 'trous', after: [
        `In this constructed example, the menu and the text are in Arabic, and the four other pieces were left in French. The visit breaks before it even starts: the title shown in the search results is in French.`,
        `Tick the pieces one by one. The path gets longer, then stops at the first forgotten piece. A version is only finished when all six are ticked.`,
        `This drawing shows only six pieces, on an invented site. The full list of what has to be translated is further down.`,
      ] },
      { heading: 'One address per language: a folder, a sub-domain or a separate domain name', body: [
        `The first decision of a multilingual website cannot be seen on the screen. It is the address. Each language needs its own, for a simple reason: nobody can share, bookmark or find a page that has no address.`,
        `There are three ways of giving each language an address. The examples use an invented domain name.`,
        `**Under the list, choose a way of storing the languages: the drawing shows what a search engine and a visitor each receive.**`,
      ], list: [
        `**One folder per language.** The same site, with a folder for each language: exemple.dz/fr/, exemple.dz/ar/, exemple.dz/en/. One domain name, one hosting plan, one site to look after. It is the simplest choice, and it suits most companies.`,
        `**One sub-domain per language.** A word placed in front of the name: ar.exemple.dz, en.exemple.dz. Each language can then be a site of its own, on another server. It is useful when the versions are really different, or run by different teams. It means more things to look after.`,
        `**A separate domain name.** One name per language or per country: exemple.dz for Algeria, another name for another country. Each site is complete and independent. It is the choice of a company that has, in each country, a real activity, a team and a different offer.`,
        `**And the fourth way, to avoid: no address per language.** The site keeps one single address, and a button replaces the text in place. It is common.`,
      ], visual: 'adresses', after: [
        `**One single address.** The button changes the text, not the address. A search engine reads one address and sees one language there. The link someone sends you from the Arabic page opens in French, since it is the same address.`,
        `**One folder per language.** Each version has its address, and each page announces the other two. The link to the Arabic page opens the Arabic page.`,
        `**A forced redirect by country.** The three addresses exist, but the site decides in the visitor’s place. Someone who opens the link to the Arabic page from France is sent to the French one.`,
        `Whatever the choice, it is made before building. Changing addresses afterwards means redoing part of the work of a rebuild: see [website redesign: rebuilding your site without losing its addresses](${L.refonte}).`,
        `The addresses and the redirect rule in this drawing are constructed examples.`,
      ] },
      { heading: 'How a search engine learns that three pages are the same page in three languages', body: [
        `A search engine reads addresses, one by one. Faced with three addresses, nothing tells it that they are three versions of the same page. It needs to be told in writing.`,
        `This is done with language annotations, placed in the code of each page and invisible to the visitor. Developers call them “hreflang”. Each one says a simple thing: “this page also exists in Arabic, at this address”.`,
      ], list: [
        `**Each page announces all its versions.** The French page announces the Arabic and the English ones, and names itself.`,
        `**The announcements go both ways.** If the French page announces the Arabic page, the Arabic page announces the French page. A one-way announcement is incomplete.`,
        `**Each announcement points to the twin page.** The “Our services” page in French points to “Our services” in Arabic, not to the Arabic home page.`,
        `**A default version is named.** The one offered to a visitor whose language is none of the three.`,
        `**Each version has its own title and its own description.** Written in its language. They are what a search engine reads to present the page in its results.`,
        `**The sitemap lists the three versions.** The file that gives search engines the list of pages contains the addresses of all three languages.`,
      ], after: [
        `These annotations promise no position in the results. They serve one purpose: letting the search engine know which version to offer to which reader. Without them, it has to guess.`,
        `They are checked by opening the code of a page. Ask your provider to show them to you on three pages picked at random, in the three languages.`,
      ] },
      { heading: 'No forced redirect, and a language button that keeps the visitor on the same page', body: [
        `Two settings decide whether the visitor stays in control of the language.`,
        `**The first: do not redirect by force.** Some sites look at the visitor’s country, or the language of the browser, and send the visitor straight to one version. The intention is good. The result is less so, for three reasons.`,
      ], list: [
        `**The country is not the language.** An Algerian living in France may want to read in Arabic. A foreign partner visiting Algiers wants English.`,
        `**The shared link no longer leads where it should.** Someone sends you the Arabic page, the site shows you another one.`,
        `**A crawler visits from one single place.** If it is redirected on every visit, it never receives the other versions.`,
      ], after: [
        `The right way: the site always opens the address that was asked for. It may offer another language in a discreet banner (“This page exists in French”), and it remembers the visitor’s choice afterwards.`,
        `**The second: a language button that stays on the page.** The visitor reads the “Delivery” page in French and clicks on “العربية”. He should land on the “Delivery” page in Arabic, not on the home page. If the page does not exist in Arabic yet, the site says so, and offers the Arabic home page.`,
        `Three more details. The name of each language is written in that language: “العربية”, “Français”, “English”. A flag stands for a country, not a language: the name is enough. And the button sits in the same place on every page, including on a phone.`,
      ] },
      { heading: 'A website in Arabic: the whole page reads from right to left', body: [
        `Building a website in Arabic does not mean pasting Arabic text into a page made for French. Arabic is written from right to left, and the whole page follows.`,
      ], list: [
        `**The mirrored layout.** The logo moves to the right, the menu reads from right to left, the side column changes sides. The “next” and “back” arrows are reversed.`,
        `**What is not reversed.** Photos, logos, video players, phone numbers, charts whose axis is time.`,
        `**The font.** A font drawn for Arabic, readable on a phone. At the same size, Arabic looks smaller than Latin: the size and the space between lines go up.`,
        `**The digits.** One form of digits is chosen and kept everywhere: quantities, dates, numbers. A phone number stays in the order in which it is dialled.`,
        `**Latin words inside an Arabic sentence.** A brand name, an e-mail address, a product reference. Handled badly, they move the punctuation and cut the sentence. This is settled in the code, once and for all.`,
        `**The forms.** Arabic text is typed from the right. The e-mail address and the phone number are typed from left to right, even on the Arabic page.`,
      ], after: [
        `A good test takes one minute: open the Arabic page on a phone, and have it read by someone whose reading language is Arabic. They see at once what no tool sees.`,
        `The same questions arise in a mobile app, with more detail on digits, dates, fonts and translations: see [an application in Arabic and French](${L.appli}). The page you are reading stays with the website.`,
      ] },
      { heading: 'Website translation: everything that has to be translated besides the text', body: [
        `When a website translation is ordered, people think of the paragraphs. A visitor reads everything that appears. Here is the list to hand to the person who translates, and to the one who builds.`,
      ], list: [
        `**The menu, the footer and the buttons.** “Send”, “Learn more”, “Back”.`,
        `**The forms.** The field names, the examples written in grey inside the boxes, the drop-down lists.`,
        `**The error and success messages.** “This field is required”, “Your message has been sent”. They often come from a component nobody thought of opening.`,
        `**The e-mails and text messages sent by the site.** Confirmation, acknowledgement, forgotten password. They go out in the language of the page the visitor wrote from.`,
        `**The title and the description of each page.** The ones search engines read, and the text shown when the page is shared.`,
        `**The text inside images.** A banner with a slogan, a diagram, a screenshot. The image has to be redone, or the text taken out of the image.`,
        `**The text that describes the images.** The one read by screen readers and by search engines.`,
        `**The files to download.** Catalogue, data sheet, PDF form. If they are not translated, the site says clearly which language the file is in.`,
        `**The error page.** The one shown when an address does not exist, known as the “404 page”.`,
        `**The cookie notice.** It is often the first thing the visitor reads.`,
        `**The addresses of the pages.** An address readable in the language of the page helps the reader. It is a choice to make at the start, and not to change afterwards.`,
        `**Dates, opening hours and units.** Written the way the reader writes them.`,
      ], after: [
        `The site’s answer follows the visitor’s language to the end. Someone who writes in Arabic receives a confirmation in Arabic. And the company knows which language to answer in: the language of the request is stored with the request.`,
      ] },
      { heading: 'Translated, or written for the reader: three languages, three audiences', body: [
        `A translated version says the same thing in another language. A version written for the reader answers that reader’s questions. The difference shows from the home page on.`,
        `Before translating, write down for each language who you expect. The answer is specific to each company. Here is one, constructed, to show the form.`,
      ], list: [
        `**French.** Business customers and suppliers who work in French, and the diaspora living in France, who often search with the words used there.`,
        `**Arabic.** Customers in Algeria who prefer to read in Arabic, and buyers in the Gulf. For the latter, standard Arabic, with no local turns of phrase.`,
        `**English.** Foreign partners, investors, buyers comparing suppliers from several countries.`,
      ], after: [
        `Useful differences follow. The English page explains where the company is and how to work with it from abroad. The Arabic page meant for the Gulf gives a number that can be reached and the opening hours with the time difference. The French page meant for the diaspora says what can be done remotely.`,
        `The words people type also change from one language to another. The exact translation of your French title is not necessarily what a reader types, in Arabic or in English, into a search engine. The title of each version is chosen in its language, by someone who speaks it.`,
        `Writing for the reader does not mean rewriting everything. The core pages (who we are, our services, contact us) deserve that work. A data sheet is translated faithfully.`,
      ] },
      { heading: 'Darija: when, and only where it helps', body: [
        `Darija is the language spoken in Algeria in everyday life. Should it be written on a website? Sometimes, and in precise places.`,
      ], list: [
        `**Where it helps.** A tagline, an answer in a list of frequent questions, a chat button, a video. Wherever you speak to the reader as you would at the counter.`,
        `**Where it gets in the way.** A data sheet, a terms page, a page meant for readers from other Arab countries, who do not read it easily.`,
        `**How it is written.** In Arabic letters or in Latin letters: it is a choice, to make once and to keep. The two mixed on the same page are tiring.`,
        `**What it is not.** A fourth version of the site. It has no address of its own: it lives inside the Arabic version or the French version, in small doses.`,
      ], after: [
        `The practical rule: the site is written in standard Arabic and in French, and darija appears where it brings the tone closer. Have these sentences reread by two people from different regions: a word that is common in the east may surprise in the west.`,
      ] },
      { heading: 'Machine translation and AI: yes, with a human reread', body: [
        `Machine translation tools and AI models translate fast. Using them for a first draft is reasonable. Publishing that first draft without rereading it is not. Here is what a human reread catches.`,
      ], list: [
        `**Names.** The name of the company, of products, of towns, of people. A machine sometimes translates them when they should have been left alone.`,
        `**The words of the trade.** The same French word has several translations, and only one is the word your customer uses.`,
        `**The tone.** Too familiar, too stiff, or copied from the shape of the original sentence.`,
        `**Buttons and short texts.** A single word, with no context, is what a machine translates worst.`,
        `**Figures and units.** They must come out of the translation as they went in.`,
      ], after: [
        `The method that works starts with a glossary: the list of your words, with the translation chosen for each, once and for all. Then comes the first draft by the machine, with that glossary. Then the reread, by a person whose reading language it is and who knows your trade.`,
        `That person rereads the page in place, on a phone, not in a spreadsheet. The page is where you see that a button overflows or that a title runs over three lines.`,
        `One last question to ask: where do your texts go when they are handed to an online translation service? For a public page, it hardly matters. For an internal document, it is decided beforehand.`,
      ] },
      { heading: 'Keeping three versions in step when a page changes', body: [
        `On launch day, the three versions say the same thing. A few months later, that is rarely true. An opening hour has changed in French. A service has been added. The Arabic and the English describe the company as it used to be.`,
        `This gap does not come from ill will. It comes from the fact that nobody was put in charge of translating each change, or told within what delay.`,
        `**Change the number of pages edited per month: the drawing compares three ways of translating.**`,
      ], visual: 'decalage', after: [
        `In this constructed example, with 8 pages changed per month: if nobody is named, all 8 pages are out of step at the end of the month; with one translation batch a month, 4 on average; with a translation planned with every change, 1.`,
        `The translator is not the issue in this sum: only the delay changes. The formula is invented for the drawing; in your case the figures will differ, the mechanics will be the same. So four things are written down before launch.`,
      ], ordered: [
        `**Who translates.** A named person for each language, inside the company or at a provider. And who stands in for them.`,
        `**Within what delay.** For example, three days for an ordinary page, and the same day for an opening hour or a phone number. This is a constructed example: the delay is chosen according to what the site does.`,
        `**What the site shows in the meantime.** Three choices are possible: keep the old version, with its update date; show the page in the original language, with a line that says so; or publish the change only when the three versions are ready. For an opening hour or an alert, you wait for all three.`,
        `**How you know.** For each page, the site keeps the date of the last change in each language. The list of pages whose translation is late can then be read in a minute.`,
      ] },
      { heading: 'Building a multilingual website: a site builder, a content management system with an extension, or a site built to measure', body: [
        `There are three families of solutions for building a multilingual website. This page names no product: what matters is what each family allows.`,
      ], list: [
        `**An online site builder.** Pages are assembled in a browser, with no code. It suits a small brochure website. To check before committing: does each language have its own address? Does the layout really flip for Arabic? Can the form messages and the e-mails be translated?`,
        `**A content management system with a translation extension.** This is a common case. The system handles the pages, the extension handles the languages. To check: does the extension also translate the menu, the addresses, the titles read by search engines, and the texts of the other extensions (form, shop)? Who updates it?`,
        `**A site built to measure.** The languages are planned in the code from day one: addresses, annotations, right-to-left layout, e-mails. It is the choice of a platform with accounts, payments or links with other software, where every screen and every message must exist in every language.`,
      ], after: [
        `For all three families, the same questions work as a test: one address per language, annotations between the versions, a language button that stays on the page, Arabic from right to left, and the six pieces of the first drawing. Ask to see a site already online that passes this test.`,
        `Adding a language to a site that was not planned for it is possible, but it sometimes takes longer than rebuilding it. If the question comes up, see [website redesign](${L.refonte}). And a translation extension is one more part to keep up to date: see [website maintenance](${L.maintenance}).`,
      ] },
      { heading: 'Search inside the site, in each language', body: [
        `If your site has a search box, it becomes three search boxes.`,
      ], list: [
        `**Each language searches its own pages.** A search made in Arabic does not bring up French pages, unless the site says so clearly.`,
        `**Arabic is written in several ways.** With or without vowel marks, with the variants of the same letter. The search has to find the word in all these cases.`,
        `**French without accents.** On a phone, people type “telephone” and expect “téléphone”.`,
        `**Latin words in an Arabic search.** A brand name or a reference is typed in Latin letters, even on the Arabic page.`,
        `**The “no result” page.** It is translated, and offers a next step: the most useful pages, or the contact page.`,
      ], after: [
        `This subject has its own page, written for catalogues and applications: see [search in Arabic, French and darija](${L.recherche}).`,
      ] },
      { heading: 'Measuring each language separately', body: [
        `A single visit count for the whole site says nothing about one language. With one address per language, measuring becomes simple: each folder is looked at on its own.`,
      ], list: [
        `**Visits per language.** How many people open each version, and from which countries.`,
        `**Requests per language.** How many forms are sent from each version. This is the figure that counts.`,
        `**Entry pages.** Through which page people arrive in each language. If everybody comes in through the French home page, the other versions are not being found.`,
        `**Language switches.** How many visitors click the language button, and in which direction. Many switches from French to Arabic mean that Arabic readers are landing on the wrong version.`,
        `**Searches with no result, per language.** They show the words your pages do not use.`,
      ], after: [
        `These figures are for deciding. A language that brings requests deserves more pages. A language nobody opens after a year raises another question: can it not be found, or is it not needed? Measurement answers, not intuition.`,
      ] },
      { heading: 'A blog in three languages: every post, or not', body: [
        `The fixed pages of a site are translated once. A blog grows every month. Translating every post into every language triples the work, for good.`,
      ], list: [
        `**Translate everything.** This is possible if someone is in charge of it, with a delay. Otherwise the Arabic and English versions fall behind, and a blog that stopped long ago gives a poor image.`,
        `**Translate a selection.** The posts that speak to each audience: a guide for the diaspora in French, a presentation for foreign partners in English.`,
        `**Write posts specific to one language.** A post thought out in Arabic for Arabic readers is often worth more than the translation of a post thought out in French.`,
      ], after: [
        `Two rules prevent damage. A post that does not exist in a language does not appear there: no Arabic title that opens a French text. And the language button, on that post, simply says so, instead of sending the visitor to the home page.`,
        `The language annotations follow the same logic: a post only announces the versions that really exist.`,
      ] },
      { heading: 'Nine mistakes of a multilingual website', body: [
        `All of them can be seen without knowing anything about code.`,
      ], list: [
        `**One single address for all the languages.** Nothing to share, nothing to find.`,
        `**A forced redirect by country.** The visitor no longer chooses, and a shared link no longer opens the right page.`,
        `**A language button that sends the visitor to the home page.** The visitor has to look for the page a second time.`,
        `**Flags instead of language names.** A flag stands for a country.`,
        `**A machine translation published without a reread.** It can be recognised from the first sentence.`,
        `**Arabic pasted into a page made for French.** Text aligned to the left, punctuation out of place, an unreadable font.`,
        `**Forgotten forms and e-mails.** The page is in Arabic, the answer in French.`,
        `**The same title for the three versions.** The search result appears in a language the reader did not ask for.`,
        `**Nobody is in charge of updates.** After a year, the three versions describe three different companies.`,
      ] },
      { heading: 'A filled sheet: constructed example for a fictional company', body: [
        `Here is a one-page sheet, filled in for a company that does not exist. **Everything in it is invented, including the delays and the numbers**: the form is what counts.`,
      ], list: [
        `**The company (fictional).** A packaging manufacturer, which sells to businesses in Algeria and is looking for buyers abroad.`,
        `**The languages and their readers.** French for business customers and the diaspora. Arabic for customers in Algeria and buyers in the Gulf. English for foreign buyers and partners.`,
        `**The addresses.** One folder per language, on the same domain name. French is the default version.`,
        `**The annotations.** Each page announces its two other versions; checked on three pages before launch.`,
        `**The language button.** The name of the language written in that language, the same page on arrival, no redirect by country.`,
        `**Arabic.** Right-to-left layout, a font chosen for Arabic, a reread on a phone by a person whose reading language it is.`,
        `**What is translated.** The pages, the menu, the forms and their messages, three automatic e-mails, the titles and descriptions, two banners, the PDF catalogue, the error page.`,
        `**Darija.** One tagline on the Arabic home page and two answers in the frequent questions. Nothing else.`,
        `**The translation.** A glossary of forty trade words; a first draft by a machine; a reread by one person for each language.`,
        `**The updates.** One named person per language; three days for a page, the same day for an opening hour; in the meantime, the old version stays online with its date.`,
        `**The blog.** Every post in French; a selection in Arabic and in English.`,
        `**The measurement.** Visits, requests and language switches, looked at every month, language by language.`,
      ], after: [
        `This sheet is filled in before consulting a provider. If a line stays empty, it is the first thing to decide.`,
      ] },
      { heading: 'What to write in the specification', body: [
        `“Site in three languages” is not enough in a specification: everyone reads into it what they imagine. Ten lines make the request clear, and the answers comparable.`,
      ], list: [
        `**The languages, and the default version.**`,
        `**The form of the addresses.** A folder, a sub-domain or a domain name per language.`,
        `**The language annotations between the versions,** and the sitemap in each language.`,
        `**No forced redirect,** and a language button that opens the same page.`,
        `**Arabic from right to left,** with a font planned for Arabic, checked on a phone.`,
        `**The list of what is translated.** Pages, menu, forms, messages, e-mails, titles and descriptions, images, files, error page.`,
        `**Who supplies the translations,** who rereads them, and in what form they are handed over.`,
        `**How the company edits a page itself** in each language, and how it sees the pages whose translation is late.`,
        `**Measurement per language.**`,
        `**What is handed over at the end.** The texts in the three languages, the glossary, and the accesses.`,
      ], after: [
        `These lines can be copied as they are. For a public body preparing a tender, they go into the technical part: see [website tender: the technical specification](${L.appel}).`,
        `To compare two answers, ask each provider for a site online that they built in several languages, and put it through the test of the first drawing: six pieces, in the language you read least.`,
      ] },
      { heading: 'The best agencies and companies to build a multilingual website in Algeria', body: [
        `Which are the best agencies and companies to build a multilingual website in Algeria? It depends on what the site is. We rank nobody here. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Website design agencies in Algeria](${L.topweb}): for a brochure website or a company website in several languages.`,
        `[Web agencies in Algeria](${L.agences}): a list of web and digital agencies, with their city and their services.`,
        `[IT companies in Algeria](${L.topit}): for a platform, an application or software in several languages, linked to your systems.`,
        `[Web hosts in Algeria](${L.hebergeurs}): to know where the site and its three versions will be hosted.`,
        `[The .dz domain name](${L.dz}): for the domain name that will carry the three languages.`,
      ], after: [
        `For a brochure website in several languages, a web agency from these lists is better placed than a software company: it is its trade.`,
        `For a web platform, an application or custom software in several languages, consult a software development company: there, every screen, every message and every e-mail must exist in every language. Symloop is one of them.`,
        `In both cases, the right way to choose is the same: ask two providers for a multilingual website already online, and open it in Arabic on a phone.`,
      ] },
      { heading: 'Symloop: a company to consult for a web platform, an application or software in several languages', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. It builds custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `This page is published in French, English and Arabic, each at its own address. Here is what you get when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built, and what is not part of it.`,
        `**A demonstration every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**A private language model for sensitive data.** For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The languages of a site, their addresses and what is translated are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want custom software, a mobile app, a web platform, a SaaS or an AI system built. For a brochure website alone, a web agency from the lists above is better placed.`,
        `For the detail: [web platforms and custom software](${L.soft}), and [what you get when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: what your site or platform is, the languages you want, and who has to read them. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Who can build a multilingual website in Algeria?', a: `It depends on the site. For a brochure website in several languages, a web agency. For a web platform with accounts, payments or links with your software, a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a web platform, an application or custom software; for a brochure website alone, a web agency is better placed. This page points to sourced lists of web agencies and IT companies in Algeria, which rank nobody.` },
        { q: 'How do you build a multilingual website?', a: `By deciding six things before building. The languages, and for which readers. One address per language, most often one folder per language. Language annotations, so that each page announces its other versions. A language button that opens the same page, with no forced redirect. The list of everything that is translated beyond the text: menu, forms, error messages, e-mails, titles, images, files. And who translates each change, within what delay.` },
        { q: 'Should we use a folder per language, a sub-domain or a separate domain name?', a: `One folder per language suits most companies: one domain name, one hosting plan, one site to look after. A sub-domain per language is useful when the versions are really different or run by different teams. A separate domain name serves a company with a distinct activity, team and offer in each country. In all three cases, each language has its own address; what to avoid is one single address for all the languages.` },
        { q: 'Why does Google only show the French version of our website?', a: `Three causes can be checked in a few minutes. The three languages share the same address, and the button only replaces the text: a search engine then has one page to read. The site redirects by force according to the country, and the crawler always receives the same version. Or the pages do not announce their other versions, and keep the same title in all three languages. Fixing these points promises no position in the results; it only allows the three versions to be read.` },
        { q: 'How does a search engine know that three pages are the same page in three languages?', a: `Because each page tells it in writing. In its code, a language annotation announces the address of the same page in the other languages. The French page announces the Arabic and the English ones, the Arabic page announces the French and the English ones, and so on, both ways. A default version is named for other readers. These annotations are invisible to the visitor, and are checked by opening the code of a page.` },
        { q: 'How do you make a website in Arabic that displays correctly?', a: `By flipping the whole page, not only the text. The layout is mirrored: logo on the right, menu from right to left, arrows reversed. Photos, logos and phone numbers are not reversed. A font drawn for Arabic is chosen, a little larger than for Latin, and one single form of digits. Latin words inside an Arabic sentence are settled in the code. Then the page is read, on a phone, by a person whose reading language is Arabic.` },
        { q: 'What has to be translated besides the text of the pages?', a: `The menu, the footer and the buttons; the forms, with their error and success messages; the e-mails and text messages sent by the site; the title and the description of each page; the text inside images and the text that describes them; the files to download; the 404 error page; the cookie notice; the addresses of the pages; the dates and opening hours. A version is finished when a visitor can go from the search to the confirmation e-mail without changing language.` },
        { q: 'Can machine translation or AI be used to translate a website?', a: `Yes, for the first draft, and with a human reread before publishing. You start with a glossary: your trade words and their chosen translation. The machine translates with that glossary. A person whose reading language it is, and who knows your trade, then rereads the page in place, on a phone. They catch names translated by mistake, the words of the trade, the tone, and the buttons, which machines translate worst.` },
        { q: 'Should the site be written in darija?', a: `Not the whole site. Darija helps in a tagline, an answer to a frequent question, a chat button or a video. It gets in the way in a data sheet, or on a page meant for readers from other Arab countries. It is not a fourth version with its own address: it lives inside the Arabic or the French version, in small doses, always written the same way.` },
        { q: 'How do we keep the three versions up to date when a page changes?', a: `By writing four things down before launch: who translates each language, and who stands in for them; within what delay; what the site shows in the meantime (the old version with its date, the original page with a line that says so, or nothing until the three versions are ready); and how the list of pages whose translation is late can be seen. In the constructed example on this page, everything comes down to the delay between the change and its translation.` },
        { q: 'Do all the blog posts have to be translated?', a: `No, not necessarily. Translating everything triples the work for good, and only holds if someone is in charge of it. You can translate a selection, or write posts specific to one language, thought out for its readers. Two rules: a post that does not exist in a language does not appear there, and it only announces the versions that really exist.` },
        { q: 'How much does a multilingual website cost?', a: `This page gives no price, because it depends on what is built: a brochure website of a few pages, or a platform with accounts and payments, and on the number of languages. It is written down before signing, next to the list of what is included. To compare two proposals, first compare what they list: the addresses, the annotations, Arabic from right to left, what is translated, and who translates the changes.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Three flags in the header do not make three languages that work.' },
      { after: 6, text: 'A visitor does not only read the text: they cross the whole site.' },
    ],
    cta: { eyebrow: 'A site or a platform in several languages', title: 'Let’s talk about your site or your platform', body: 'Send three lines: what your site or platform is, the languages you want, and who has to read them. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demonstration every two weeks, the code and the accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.appli, kind: 'Application', name: 'An application in Arabic and French' },
      { href: L.refonte, kind: 'Redesign', name: 'Rebuilding your site without losing its addresses' },
      { href: L.maintenance, kind: 'Maintenance', name: 'Website maintenance: what has to be done every month' },
      { href: L.vitrine, kind: 'Brochure website', name: 'A brochure website that brings in requests' },
      { href: L.recherche, kind: 'Search', name: 'Search in Arabic, French and darija' },
      { href: L.domaine, kind: 'Accounts', name: 'Domain name and hosting: who owns what' },
      { href: L.appel, kind: 'Tender', name: 'Website: the technical specification of a public body' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you get: a written scope, demonstrations, the code in your name' },
      { href: L.topweb, kind: 'List', name: 'Website design agencies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your site or your platform' },
    ] },
  },

  ar: {
    kind: `موقع متعدد اللغات · عربية، فرنسية، إنجليزية · الجزائر · ${I(2027)}`, title: 'موقع متعدد اللغات في الجزائر (2027): موقع إلكتروني بالعربية والفرنسية والإنجليزية، برابط لكل لغة',
    dek: 'موقع متعدد اللغات في الجزائر: كيف يُبنى موقع إلكتروني بالفرنسية والعربية والإنجليزية يعمل فعلاً باللغات الثلاث. رابط لكل لغة، وما يجب أن يُقال لمحرك البحث، وزر اللغة، والعربية من اليمين إلى اليسار، وكل ما يجب ترجمته غير النص، والدارجة، والترجمة الآلية مع مراجعة بشرية، وإبقاء النسخ الثلاث متطابقة، وأي الوكالات والشركات تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(17)} دقيقة قراءة`, author: I('Symloop'), about: ['موقع متعدد اللغات', 'موقع إلكتروني متعدد اللغات', 'موقع بلغتين', 'موقع إلكتروني بالعربية', 'إنشاء موقع إلكتروني بالعربية', 'ترجمة موقع إلكتروني', 'إنشاء موقع متعدد اللغات', 'وكالة أو شركة لإنشاء موقع متعدد اللغات في الجزائر'],
    intro: [
      `**موقع متعدد اللغات: هو موقع توجد كل صفحة فيه بعدة لغات، ولكل نسخة رابطها الخاص، ويُترجَم فيه كل ما يحيط بالنص أيضاً.** ثلاثة أعلام في أعلى الصفحة لا تكفي. مواقع كثيرة فيها ثلاثة أعلام ولغة واحدة تعمل: ${I('Google')} لا يُظهر إلا الصفحة الفرنسية، والنسخة العربية ترجمة آلية لم يراجعها أحد، وزر اللغة يعيد الزائر إلى الصفحة الرئيسية، والاستمارة تجيب بالفرنسية من كتب بالعربية.`,
      `هذه الصفحة موجّهة إلى مدير أو مسؤول مؤسسة في الجزائر، أو إلى مؤسِّس مقيم في الخارج، يريد موقعاً إلكترونياً بالفرنسية والعربية والإنجليزية، ويتساءل كيف يجب أن يُبنى ومن يستطيع بناءه. وهي تتحدث عن الموقع الإلكتروني ومحركات البحث، لا عن تطبيقات الجوال. **لا تعطي أي سعر، ولا تسمّي أي أداة، ولا تعد بأي نتيجة؛ وأرقام الأمثلة أمثلة افتراضية.**`,
    ],
    sections: [
      { heading: 'الجواب المختصر: ما هو الموقع المتعدد اللغات المبني جيداً، ومن يستطيع بناءه في الجزائر', body: [
        `الموقع المتعدد اللغات ليس موقعاً مترجَماً. هو موقع تكون كل لغة فيه نسخة حقيقية: تصلون إليها، وتبقون فيها، وتُنهون فيها ما جئتم من أجله.`,
      ], list: [
        `**رابط لكل لغة.** لكل صفحة رابط بالفرنسية، ورابط بالعربية، ورابط بالإنجليزية. وأبسط طريقة هي مجلد لكل لغة. أما الرابط الواحد الذي تتغيّر لغته بنقرة، فلا يترك شيئاً يُعثر عليه.`,
        `**صلة معلَنة بين النسخ.** كل صفحة تعلن رابط نسخها باللغات الأخرى. وبهذا يعرف محرك البحث أن ثلاث صفحات هي صفحة واحدة بثلاث لغات.`,
        `**الزائر هو من يختار لغته.** لا تحويل إجباري حسب البلد. وزر اللغة يفتح الصفحة نفسها باللغة الأخرى، لا الصفحة الرئيسية.`,
        `**كل شيء مترجَم، لا النص وحده.** القائمة، والأزرار، والاستمارات ورسائل الخطأ فيها، ورسائل التأكيد بالبريد الإلكتروني، والعناوين التي تقرؤها محركات البحث، والصور، وملفات ${I('PDF')}.`,
        `**العربية تُقرأ من اليمين إلى اليسار.** الصفحة كلها تنقلب، بخط مصمَّم للعربية.`,
        `**ثلاث نسخ تبقى متطابقة.** حين تتغيّر صفحة، هناك شخص مكلَّف بترجمتها، في أجل مكتوب.`,
        `**من يستطيع بناءه في الجزائر.** لموقع تعريفي بعدة لغات، وكالة ويب. ولمنصة ويب بعدة لغات، فيها حسابات أو دفع أو ربط ببرمجياتكم، شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لمنصة ويب أو تطبيق أو برنامج على المقاس؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر لوكالات وشركات، دون ترتيب.`,
      ], after: [
        `سواء بحثتم عن «موقع متعدد اللغات» أو «موقع إلكتروني متعدد اللغات» أو «موقع بلغتين» أو «موقع إلكتروني بالعربية» أو «إنشاء موقع إلكتروني بالعربية» أو «ترجمة موقع إلكتروني» أو «إنشاء موقع متعدد اللغات»، فبقية الصفحة تفصّل كل نقطة.`,
      ] },
      { heading: 'ثلاثة أعلام في أعلى الصفحة، ولغة واحدة تعمل', body: [
        `هذه قصة افتراضية ستتعرّف عليها مؤسسات كثيرة. مؤسسة تعيد بناء موقعها. الطلبية تقول «موقع بثلاث لغات». وعند التسليم، في أعلى الصفحة ثلاثة أعلام. الجميع راضٍ.`,
        `مشترٍ من الخليج يبحث عن المؤسسة بالعربية. النتيجة التي تظهر له تحمل العنوان الفرنسي. ينقر مع ذلك، ويجد العَلَم، وينتقل إلى العربية: فيعيده الموقع إلى الصفحة الرئيسية.`,
        `يعثر على صفحته من جديد. النص بالعربية، لكن الجمل غريبة: هي ترجمة آلية لم يراجعها أحد. يملأ الاستمارة، ويخطئ في رقمه، فتظهر رسالة الخطأ بالفرنسية. يصحّح، ويرسل، ويستلم رسالة تأكيد بالفرنسية.`,
        `لا قطعة من هذه القطع صعبة الترجمة. هي نُسيت فقط، لأن نص الصفحات تُرجم ولم يُترجَم شيء مما يحيط به.`,
        `**اختاروا ما تُرجم إلى العربية: يُظهر الرسم إلى أين يصل زائر يقرأ العربية دون أن يغيّر اللغة.**`,
      ], visual: 'trous', after: [
        `في هذا المثال الافتراضي، القائمة والنص بالعربية، والقطع الأربع الأخرى بقيت بالفرنسية. تنقطع الزيارة قبل أن تبدأ: العنوان المعروض في نتائج البحث بالفرنسية.`,
        `اختاروا القطع واحدة بعد أخرى. يطول المسار، ثم يتوقف عند أول قطعة منسية. ولا تكتمل النسخة إلا حين تُختار القطع الست كلها.`,
        `هذا الرسم لا يُظهر إلا ست قطع، في موقع متخيَّل. والقائمة الكاملة لما يجب ترجمته تأتي بعد قليل.`,
      ] },
      { heading: 'رابط لكل لغة: مجلد، أو نطاق فرعي، أو اسم نطاق مستقل', body: [
        `أول قرار في موقع متعدد اللغات لا يُرى على الشاشة. هو الرابط، أي عنوان الصفحة على الإنترنت. يجب أن يكون لكل لغة رابطها، لسبب بسيط: الصفحة التي لا رابط لها لا يمكن مشاركتها، ولا حفظها، ولا العثور عليها.`,
        `هناك ثلاث طرق لإعطاء كل لغة رابطاً. والأمثلة تستعمل اسم نطاق متخيَّلاً.`,
        `**تحت القائمة، اختاروا طريقة لترتيب اللغات: يُظهر الرسم ما يستلمه محرك البحث وما يستلمه الزائر.**`,
      ], list: [
        `**مجلد لكل لغة.** الموقع نفسه، وفيه مجلد لكل لغة: ${I('exemple.dz/fr/')} و${I('exemple.dz/ar/')} و${I('exemple.dz/en/')}. اسم نطاق واحد، واستضافة واحدة، وموقع واحد تعتنون به. هو الاختيار الأبسط، ويناسب أغلب المؤسسات.`,
        `**نطاق فرعي لكل لغة.** كلمة توضع قبل الاسم: ${I('ar.exemple.dz')} و${I('en.exemple.dz')}. عندها يمكن أن تكون كل لغة موقعاً مستقلاً، على خادم آخر. يفيد ذلك حين تختلف النسخ فعلاً، أو حين تديرها فرق مختلفة. لكنه يزيد ما يجب الاعتناء به.`,
        `**اسم نطاق مستقل.** اسم لكل لغة أو لكل بلد: ${I('exemple.dz')} للجزائر، واسم آخر لبلد آخر. كل موقع كامل ومستقل. هو اختيار مؤسسة لها في كل بلد نشاط حقيقي، وفريق، وعرض مختلف.`,
        `**والطريقة الرابعة، التي يجب تجنّبها: لا رابط لكل لغة.** يحتفظ الموقع برابط واحد، وزرٌّ يبدّل النص في مكانه. وهي طريقة شائعة.`,
      ], visual: 'adresses', after: [
        `**رابط واحد.** الزر يغيّر النص ولا يغيّر الرابط. محرك البحث يقرأ رابطاً واحداً فيرى فيه لغة واحدة. والرابط الذي يُرسَل إليكم من الصفحة العربية يُفتح بالفرنسية، لأنه الرابط نفسه.`,
        `**مجلد لكل لغة.** لكل نسخة رابطها، وكل صفحة تعلن عن الصفحتين الأخريين. ورابط الصفحة العربية يفتح الصفحة العربية.`,
        `**تحويل إجباري حسب البلد.** الروابط الثلاثة موجودة، لكن الموقع يقرّر مكان الزائر. ومن يفتح رابط الصفحة العربية من فرنسا يُحوَّل إلى الفرنسية.`,
        `وأياً كان الاختيار، فهو يُتَّخذ قبل البناء. وتغيير الروابط بعد ذلك يعني إعادة جزء من عمل إعادة التصميم: انظروا [إعادة تصميم الموقع: تجديده دون ضياع روابطه](${L.refonte}).`,
        `الروابط وقاعدة التحويل في هذا الرسم أمثلة افتراضية.`,
      ] },
      { heading: 'كيف يعرف محرك البحث أن ثلاث صفحات هي صفحة واحدة بثلاث لغات', body: [
        `محرك البحث يقرأ روابط، واحداً بعد آخر. وأمام ثلاثة روابط، لا شيء يقول له إنها ثلاث نسخ من الصفحة نفسها. يحتاج إلى أن يُكتب له ذلك.`,
        `يُكتب ذلك بوسوم لغة، توضع في كود كل صفحة ولا يراها الزائر. يسمّيها المطوّرون «${I('hreflang')}». وكل وسم يقول شيئاً بسيطاً: «هذه الصفحة موجودة أيضاً بالعربية، على هذا الرابط».`,
      ], list: [
        `**كل صفحة تعلن عن كل نسخها.** الصفحة الفرنسية تعلن عن العربية والإنجليزية، وتذكر نفسها.`,
        `**الإعلان في الاتجاهين.** إن أعلنت الصفحة الفرنسية عن الصفحة العربية، أعلنت الصفحة العربية عن الصفحة الفرنسية. والإعلان في اتجاه واحد ناقص.`,
        `**كل إعلان يشير إلى الصفحة التوأم.** صفحة «خدماتنا» بالفرنسية تشير إلى «خدماتنا» بالعربية، لا إلى الصفحة الرئيسية العربية.`,
        `**تُعيَّن نسخة افتراضية.** هي التي تُعرض على الزائر الذي لغته ليست واحدة من الثلاث.`,
        `**لكل نسخة عنوانها ووصفها.** مكتوبان بلغتها. وهما ما يقرؤه محرك البحث ليقدّم الصفحة في نتائجه.`,
        `**خريطة الموقع تذكر النسخ الثلاث.** الملف الذي يعطي محركات البحث قائمة الصفحات يحتوي روابط اللغات الثلاث.`,
      ], after: [
        `هذه الوسوم لا تعد بأي مرتبة في النتائج. فائدتها واحدة: أن يعرف المحرك أي نسخة يعرض على أي قارئ. وبدونها، عليه أن يخمّن.`,
        `ويُتحقَّق منها بفتح كود صفحة. اطلبوا من مزوّدكم أن يريكم إياها في ثلاث صفحات تختارونها عشوائياً، باللغات الثلاث.`,
      ] },
      { heading: 'لا تحويل إجباري، وزر لغة يُبقي الزائر في الصفحة نفسها', body: [
        `إعدادان يحدّدان هل يبقى اختيار اللغة في يد الزائر.`,
        `**الأول: لا تحوّلوا الزائر بالقوة.** بعض المواقع تنظر إلى بلد الزائر، أو إلى لغة متصفحه، وترسله مباشرة إلى نسخة. النية حسنة. والنتيجة أقل حسناً، لثلاثة أسباب.`,
      ], list: [
        `**البلد ليس اللغة.** جزائري مقيم في فرنسا قد يريد أن يقرأ بالعربية. وشريك أجنبي في زيارة إلى الجزائر العاصمة يريد الإنجليزية.`,
        `**الرابط المشارَك لا يوصل إلى حيث يجب.** يُرسَل إليكم رابط الصفحة العربية، فيُريكم الموقع صفحة أخرى.`,
        `**الروبوت يزور من مكان واحد.** إن حُوِّل في كل زيارة، فلن يستلم النسخ الأخرى أبداً.`,
      ], after: [
        `الطريقة الصحيحة: يفتح الموقع دائماً الرابط المطلوب. وله أن يقترح لغة أخرى في شريط صغير («هذه الصفحة موجودة بالفرنسية»)، وأن يتذكر اختيار الزائر بعد ذلك.`,
        `**الثاني: زر لغة يبقى في الصفحة.** الزائر يقرأ صفحة «التوصيل» بالفرنسية وينقر على «العربية». يجب أن يصل إلى صفحة «التوصيل» بالعربية، لا إلى الصفحة الرئيسية. وإن لم تكن الصفحة موجودة بالعربية بعد، قال الموقع ذلك، واقترح الصفحة الرئيسية العربية.`,
        `وثلاثة تفاصيل أخرى. اسم كل لغة يُكتب بهذه اللغة: «العربية»، «${I('Français')}»، «${I('English')}». والعَلَم يدلّ على بلد لا على لغة: الاسم يكفي. والزر في المكان نفسه في كل الصفحات، وعلى الهاتف أيضاً.`,
      ] },
      { heading: 'موقع إلكتروني بالعربية: الصفحة كلها تُقرأ من اليمين إلى اليسار', body: [
        `إنشاء موقع إلكتروني بالعربية ليس لصق نص عربي في صفحة صُنعت للفرنسية. العربية تُكتب من اليمين إلى اليسار، والصفحة كلها تتبعها.`,
      ], list: [
        `**التخطيط المعكوس.** الشعار ينتقل إلى اليمين، والقائمة تُقرأ من اليمين إلى اليسار، والعمود الجانبي يغيّر جهته. وسهما «التالي» و«رجوع» ينعكسان.`,
        `**ما لا ينعكس.** الصور، والشعارات، ومشغّلات الفيديو، وأرقام الهاتف، والرسوم البيانية التي محورها الزمن.`,
        `**الخط.** خط مرسوم للعربية، مقروء على الهاتف. وبالحجم نفسه، تبدو العربية أصغر من اللاتينية: فيُرفَع الحجم والمسافة بين الأسطر.`,
        `**الأرقام.** يُختار شكل واحد للأرقام، ويُلتزَم به في كل مكان: الكميات، والتواريخ، والأرقام. ورقم الهاتف يبقى بالترتيب الذي يُطلَب به.`,
        `**الكلمات اللاتينية داخل جملة عربية.** اسم علامة، أو بريد إلكتروني، أو مرجع منتَج. إن أسيء التعامل معها، حرّكت علامات الترقيم وقطعت الجملة. وهذا يُضبط في الكود، مرة واحدة.`,
        `**الاستمارات.** النص العربي يُكتب من اليمين. والبريد الإلكتروني ورقم الهاتف يُكتبان من اليسار إلى اليمين، حتى في الصفحة العربية.`,
      ], after: [
        `تجربة جيدة تكفيها دقيقة: افتحوا الصفحة العربية على هاتف، واطلبوا قراءتها من شخص العربية لغة قراءته. سيرى فوراً ما لا تراه أي أداة.`,
        `وهذه المسائل تُطرح أيضاً في تطبيق الجوال، بتفصيل أكثر عن الأرقام والتواريخ والخطوط والترجمات: انظروا [تطبيق بالعربية والفرنسية](${L.appli}). أما هذه الصفحة فتبقى عند الموقع الإلكتروني.`,
      ] },
      { heading: 'ترجمة موقع إلكتروني: كل ما يجب ترجمته غير النص', body: [
        `حين تُطلب ترجمة موقع إلكتروني، يفكّر الناس في الفقرات. أما الزائر فيقرأ كل ما يظهر أمامه. وهذه القائمة تُسلَّم لمن يترجم، ولمن يبني.`,
      ], list: [
        `**القائمة، وأسفل الصفحة، والأزرار.** «إرسال»، «اعرف أكثر»، «رجوع».`,
        `**الاستمارات.** أسماء الخانات، والأمثلة المكتوبة بالرمادي داخلها، والقوائم المنسدلة.`,
        `**رسائل الخطأ والنجاح.** «هذه الخانة إلزامية»، «أُرسلت رسالتكم». وهي تأتي غالباً من مكوّن لم يفكّر أحد في فتحه.`,
        `**رسائل البريد الإلكتروني والرسائل القصيرة التي يرسلها الموقع.** التأكيد، وإشعار الاستلام، وكلمة السر المنسية. وتخرج بلغة الصفحة التي كتب منها الزائر.`,
        `**عنوان كل صفحة ووصفها.** ما تقرؤه محركات البحث، والنص الذي يظهر عند مشاركة الصفحة.`,
        `**النص داخل الصور.** لافتة فيها شعار، أو مخطط، أو لقطة شاشة. يجب إعادة الصورة، أو إخراج النص منها.`,
        `**النص الذي يصف الصور.** ما تقرؤه قارئات الشاشة ومحركات البحث.`,
        `**الملفات المعدّة للتحميل.** فهرس المنتجات، والبطاقة التقنية، والاستمارة بصيغة ${I('PDF')}. وإن لم تُترجَم، قال الموقع بوضوح بأي لغة هو الملف.`,
        `**صفحة الخطأ.** التي تظهر حين لا يوجد الرابط، وتُسمّى «صفحة ${I(404)}».`,
        `**إشعار ملفات تعريف الارتباط.** وهو غالباً أول ما يقرؤه الزائر.`,
        `**روابط الصفحات.** الرابط المقروء بلغة الصفحة يساعد القارئ. وهو اختيار يُتَّخذ في البداية، ولا يُغيَّر بعدها.`,
        `**التواريخ والأوقات والوحدات.** مكتوبة كما يكتبها القارئ.`,
      ], after: [
        `جواب الموقع يتبع لغة الزائر إلى النهاية. من يكتب بالعربية يستلم تأكيداً بالعربية. والمؤسسة تعرف بأي لغة تجيبه: لغة الطلب تُسجَّل مع الطلب.`,
      ] },
      { heading: 'مترجَم، أم مكتوب للقارئ: ثلاث لغات، وثلاثة جماهير', body: [
        `النسخة المترجَمة تقول الشيء نفسه بلغة أخرى. والنسخة المكتوبة للقارئ تجيب عن أسئلة هذا القارئ بالذات. والفرق يظهر منذ الصفحة الرئيسية.`,
        `قبل الترجمة، اكتبوا لكل لغة من تنتظرون. والجواب خاص بكل مؤسسة. وهذا جواب افتراضي، لبيان الشكل.`,
      ], list: [
        `**الفرنسية.** الزبائن المهنيون والمورّدون الذين يعملون بالفرنسية، والجالية المقيمة في فرنسا، التي تبحث غالباً بالكلمات المستعملة هناك.`,
        `**العربية.** الزبائن في الجزائر الذين يفضّلون القراءة بالعربية، والمشترون من الخليج. ولهؤلاء، عربية فصحى مبسّطة، دون تعابير محلية.`,
        `**الإنجليزية.** الشركاء الأجانب، والمستثمرون، والمشترون الذين يقارنون مورّدين من عدة بلدان.`,
      ], after: [
        `ومن هنا تأتي فروق مفيدة. الصفحة الإنجليزية تشرح أين توجد المؤسسة وكيف يُتعامل معها من الخارج. والصفحة العربية الموجّهة إلى الخليج تعطي رقماً يمكن الاتصال به، وأوقات العمل مع فارق التوقيت. والصفحة الفرنسية الموجّهة إلى الجالية تقول ما يمكن إنجازه عن بعد.`,
        `والكلمات التي يكتبها الناس تتغيّر أيضاً من لغة إلى أخرى. فالترجمة الحرفية لعنوانكم الفرنسي ليست بالضرورة ما يكتبه قارئ، بالعربية أو بالإنجليزية، في محرك بحث. وعنوان كل نسخة يُختار بلغتها، على يد من يتكلمها.`,
        `والكتابة للقارئ لا تعني إعادة كتابة كل شيء. الصفحات الأساسية (من نحن، خدماتنا، اتصل بنا) تستحق هذا العمل. أما البطاقة التقنية فتُترجَم بأمانة.`,
      ] },
      { heading: 'الدارجة: متى، وفقط حيث تفيد', body: [
        `الدارجة هي اللغة التي يتكلمها الناس في الجزائر كل يوم. فهل تُكتب في موقع؟ أحياناً، وفي مواضع محدَّدة.`,
      ], list: [
        `**أين تفيد.** جملة افتتاحية، أو جواب في الأسئلة الشائعة، أو زر محادثة، أو فيديو. حيث تكلّمون القارئ كما تكلّمونه عند المنضدة.`,
        `**أين تزعج.** بطاقة تقنية، أو صفحة شروط، أو صفحة موجّهة إلى قرّاء من بلدان عربية أخرى، لا يقرؤونها بسهولة.`,
        `**كيف تُكتب.** بالحروف العربية أو بالحروف اللاتينية: هو اختيار، يُتَّخذ مرة ويُلتزَم به. وخلط الاثنين في صفحة واحدة متعب.`,
        `**ما ليست عليه.** ليست نسخة رابعة من الموقع. لا رابط خاصاً لها: تعيش داخل النسخة العربية أو النسخة الفرنسية، بجرعات صغيرة.`,
      ], after: [
        `القاعدة العملية: يُكتب الموقع بالعربية الفصحى وبالفرنسية، وتظهر الدارجة حيث تجعل النبرة أقرب. واطلبوا مراجعة هذه الجمل من شخصين من جهتين مختلفتين: فكلمة شائعة في الشرق قد تفاجئ في الغرب.`,
      ] },
      { heading: 'الترجمة الآلية والذكاء الاصطناعي: نعم، مع مراجعة بشرية', body: [
        `أدوات الترجمة الآلية ونماذج الذكاء الاصطناعي تترجم بسرعة. واستعمالها لمسودّة أولى معقول. أما نشر هذه المسودّة دون مراجعتها فلا. وهذا ما تلتقطه المراجعة البشرية.`,
      ], list: [
        `**الأسماء.** اسم المؤسسة، والمنتجات، والمدن، والأشخاص. الآلة تترجمها أحياناً وكان يجب تركها.`,
        `**كلمات المهنة.** للكلمة الفرنسية الواحدة عدة ترجمات، وواحدة فقط هي التي يستعملها زبونكم.`,
        `**النبرة.** مألوفة أكثر مما يجب، أو جامدة، أو منسوخة عن بنية الجملة الأصلية.`,
        `**الأزرار والنصوص القصيرة.** الكلمة الوحيدة، دون سياق، هي أسوأ ما تترجمه الآلة.`,
        `**الأرقام والوحدات.** يجب أن تخرج من الترجمة كما دخلت.`,
      ], after: [
        `الطريقة الناجحة تبدأ بمسرد: قائمة كلماتكم، مع الترجمة المختارة لكل واحدة، مرة واحدة. ثم تأتي المسودّة الأولى بالآلة، مع هذا المسرد. ثم المراجعة، على يد شخص هذه لغة قراءته ويعرف مهنتكم.`,
        `وهذا الشخص يراجع الصفحة في مكانها، على هاتف، لا في جدول. ففي الصفحة يُرى أن زراً يتجاوز حدوده، أو أن عنواناً يأخذ ثلاثة أسطر.`,
        `وسؤال أخير: أين تذهب نصوصكم حين تُسلَّم إلى خدمة ترجمة على الإنترنت؟ لصفحة عمومية، لا يهمّ كثيراً. ولوثيقة داخلية، يُحسَم الأمر قبل ذلك.`,
      ] },
      { heading: 'إبقاء ثلاث نسخ متطابقة حين تتغيّر صفحة', body: [
        `يوم إطلاق الموقع، تقول النسخ الثلاث الشيء نفسه. وبعد بضعة أشهر، قلّما يبقى ذلك صحيحاً. تغيّر توقيت بالفرنسية. أُضيفت خدمة. والعربية والإنجليزية تصفان المؤسسة كما كانت.`,
        `هذا التأخر لا يأتي من سوء نية. يأتي من أن لا أحد كُلِّف بترجمة كل تغيير، ولا حُدِّد له أجل.`,
        `**غيّروا عدد الصفحات المعدَّلة في الشهر: يقارن الرسم ثلاث طرق للترجمة.**`,
      ], visual: 'decalage', after: [
        `في هذا المثال الافتراضي، مع ${I(8)} صفحات معدَّلة في الشهر: إن لم يُكلَّف أحد، فالصفحات الـ${I(8)} متأخرة في آخر الشهر؛ ومع دفعة ترجمة واحدة كل شهر، ${I(4)} في المتوسط؛ ومع ترجمة مبرمجة مع كل تغيير، ${I(1)}.`,
        `المترجم ليس موضع السؤال في هذا الحساب: الأجل وحده يتغيّر. والمعادلة مختلَقة للرسم؛ عندكم ستختلف الأرقام، والآلية هي نفسها. لذلك تُكتب أربعة أشياء قبل الإطلاق.`,
      ], ordered: [
        `**من يترجم.** شخص مسمّى لكل لغة، داخل المؤسسة أو عند مزوّد. ومن ينوب عنه.`,
        `**في أي أجل.** مثلاً، ثلاثة أيام لصفحة عادية، واليوم نفسه لتوقيت أو رقم هاتف. وهذا مثال افتراضي: الأجل يُختار حسب ما يفعله الموقع.`,
        `**ماذا يُظهر الموقع في الانتظار.** ثلاثة اختيارات ممكنة: إبقاء النسخة القديمة، مع تاريخ تحديثها؛ أو عرض الصفحة بلغتها الأصلية، مع سطر يقول ذلك؛ أو عدم نشر التغيير إلا حين تجهز النسخ الثلاث. ولتوقيت أو تنبيه، تُنتظَر النسخ الثلاث.`,
        `**كيف يُعرف ذلك.** يحتفظ الموقع، لكل صفحة، بتاريخ آخر تغيير في كل لغة. وعندها تُقرأ قائمة الصفحات المتأخرة ترجمتها في دقيقة.`,
      ] },
      { heading: 'إنشاء موقع متعدد اللغات: منشئ مواقع، أو نظام إدارة محتوى مع إضافة ترجمة، أو موقع على المقاس', body: [
        `هناك ثلاث عائلات من الحلول لإنشاء موقع متعدد اللغات. وهذه الصفحة لا تسمّي أي منتَج: المهم هو ما تسمح به كل عائلة.`,
      ], list: [
        `**منشئ مواقع على الإنترنت.** تُركَّب الصفحات في المتصفح، دون كود. يناسب موقعاً تعريفياً صغيراً. وما يجب التحقق منه قبل الالتزام: هل لكل لغة رابطها الخاص؟ هل ينقلب التخطيط فعلاً للعربية؟ هل يمكن ترجمة رسائل الاستمارات ورسائل البريد الإلكتروني؟`,
        `**نظام إدارة محتوى مع إضافة ترجمة.** هي حالة شائعة. النظام يدير الصفحات، والإضافة تدير اللغات. وما يجب التحقق منه: هل تترجم الإضافة أيضاً القائمة، والروابط، والعناوين التي تقرؤها محركات البحث، ونصوص الإضافات الأخرى (الاستمارة، المتجر)؟ ومن يحدّثها؟`,
        `**موقع مبني على المقاس.** اللغات مبرمجة في الكود منذ اليوم الأول: الروابط، والوسوم، والتخطيط من اليمين إلى اليسار، ورسائل البريد. هو اختيار منصة فيها حسابات أو دفع أو ربط ببرمجيات أخرى، حيث يجب أن توجد كل شاشة وكل رسالة بكل لغة.`,
      ], after: [
        `وللعائلات الثلاث، الأسئلة نفسها تصلح اختباراً: رابط لكل لغة، ووسوم بين النسخ، وزر لغة يبقى في الصفحة، والعربية من اليمين إلى اليسار، والقطع الست في الرسم الأول. واطلبوا رؤية موقع على الإنترنت ينجح في هذا الاختبار.`,
        `إضافة لغة إلى موقع لم يُصمَّم لذلك ممكنة، لكنها تأخذ أحياناً أطول من إعادة بنائه. وإن طُرح السؤال، انظروا [إعادة تصميم الموقع](${L.refonte}). وإضافة الترجمة قطعة أخرى يجب تحديثها: انظروا [صيانة الموقع الإلكتروني](${L.maintenance}).`,
      ] },
      { heading: 'البحث داخل الموقع، بكل لغة', body: [
        `إن كان في موقعكم خانة بحث، فهي تصير ثلاث خانات بحث.`,
      ], list: [
        `**كل لغة تبحث في صفحاتها.** البحث بالعربية لا يُخرج صفحات فرنسية، إلا إذا قال الموقع ذلك بوضوح.`,
        `**العربية تُكتب بعدة طرق.** بالتشكيل أو دونه، وبصور مختلفة للحرف نفسه. ويجب أن يجد البحث الكلمة في كل هذه الحالات.`,
        `**الفرنسية دون حركاتها.** على الهاتف، يكتب الناس «${I('telephone')}» وينتظرون «${I('téléphone')}».`,
        `**الكلمات اللاتينية في بحث بالعربية.** اسم علامة أو مرجع يُكتب بالحروف اللاتينية، حتى في الصفحة العربية.`,
        `**صفحة «لا توجد نتائج».** تُترجَم، وتقترح ما بعدها: الصفحات الأكثر فائدة، أو صفحة الاتصال.`,
      ], after: [
        `ولهذا الموضوع صفحته الخاصة، المكتوبة للفهارس والتطبيقات: انظروا [البحث بالعربية والفرنسية والدارجة](${L.recherche}).`,
      ] },
      { heading: 'قياس كل لغة على حدة', body: [
        `رقم واحد للزيارات في الموقع كله لا يقول شيئاً عن لغة بعينها. ومع رابط لكل لغة، يصير القياس بسيطاً: يُنظَر إلى كل مجلد وحده.`,
      ], list: [
        `**الزيارات حسب اللغة.** كم شخصاً يفتح كل نسخة، ومن أي بلدان.`,
        `**الطلبات حسب اللغة.** كم استمارة تُرسَل من كل نسخة. وهذا هو الرقم الأهم.`,
        `**صفحات الدخول.** من أي صفحة يدخل الناس في كل لغة. إن دخل الجميع من الصفحة الرئيسية الفرنسية، فالنسخ الأخرى لا يُعثر عليها.`,
        `**تغيير اللغة.** كم زائراً ينقر على زر اللغة، وفي أي اتجاه. والانتقال الكثير من الفرنسية إلى العربية يقول إن قرّاء العربية يصلون إلى النسخة الخطأ.`,
        `**عمليات البحث دون نتيجة، حسب اللغة.** تُظهر الكلمات التي لا تستعملها صفحاتكم.`,
      ], after: [
        `هذه الأرقام وُجدت لاتخاذ القرار. اللغة التي تجلب طلبات تستحق صفحات أكثر. واللغة التي لا يفتحها أحد بعد سنة تطرح سؤالاً آخر: هل لا يُعثر عليها، أم لا حاجة إليها؟ والقياس هو الذي يجيب، لا الحدس.`,
      ] },
      { heading: 'مدوّنة بثلاث لغات: كل المقالات، أم لا', body: [
        `الصفحات الثابتة في الموقع تُترجَم مرة واحدة. أما المدوّنة فتكبر كل شهر. وترجمة كل مقال إلى كل لغة تضاعف العمل ثلاث مرات، وإلى الأبد.`,
      ], list: [
        `**ترجمة كل شيء.** ممكنة إن كُلِّف بها أحد، بأجل. وإلا تأخرت النسختان العربية والإنجليزية، والمدوّنة المتوقفة منذ زمن تعطي صورة سيئة.`,
        `**ترجمة مختارات.** المقالات التي تخاطب كل جمهور: دليل للجالية بالفرنسية، وتقديم للشركاء الأجانب بالإنجليزية.`,
        `**كتابة مقالات خاصة بلغة.** مقال فُكّر فيه بالعربية لقرّاء العربية خير في الغالب من ترجمة مقال فُكّر فيه بالفرنسية.`,
      ], after: [
        `قاعدتان تمنعان الضرر. المقال غير الموجود بلغة لا يظهر فيها: لا عنوان عربياً يفتح نصاً فرنسياً. وزر اللغة، في هذا المقال، يقول ذلك ببساطة، بدل أن يعيد الزائر إلى الصفحة الرئيسية.`,
        `ووسوم اللغة تتبع المنطق نفسه: المقال لا يعلن إلا عن النسخ الموجودة فعلاً.`,
      ] },
      { heading: 'تسعة أخطاء في موقع متعدد اللغات', body: [
        `كلها تُرى دون أي معرفة بالكود.`,
      ], list: [
        `**رابط واحد لكل اللغات.** لا شيء يُشارَك، ولا شيء يُعثر عليه.`,
        `**تحويل إجباري حسب البلد.** الزائر لا يختار، والرابط المشارَك لا يفتح الصفحة الصحيحة.`,
        `**زر لغة يعيد إلى الصفحة الرئيسية.** على الزائر أن يبحث عن صفحته مرة ثانية.`,
        `**أعلام مكان أسماء اللغات.** العَلَم يدلّ على بلد.`,
        `**ترجمة آلية منشورة دون مراجعة.** تُعرف من الجملة الأولى.`,
        `**عربية ملصوقة في صفحة صُنعت للفرنسية.** نص محاذى إلى اليسار، وترقيم في غير مكانه، وخط لا يُقرأ.`,
        `**استمارات ورسائل بريد منسية.** الصفحة بالعربية، والجواب بالفرنسية.`,
        `**العنوان نفسه للنسخ الثلاث.** تظهر نتيجة البحث بلغة لم يطلبها القارئ.`,
        `**لا أحد مكلَّف بالتحديثات.** بعد سنة، تصف النسخ الثلاث ثلاث مؤسسات مختلفة.`,
      ] },
      { heading: 'بطاقة معبَّأة: مثال افتراضي لمؤسسة متخيَّلة', body: [
        `هذه بطاقة من صفحة واحدة، معبَّأة لمؤسسة غير موجودة. **كل ما فيها مختلَق، بما في ذلك الآجال والأعداد**: الشكل هو المهم.`,
      ], list: [
        `**المؤسسة (متخيَّلة).** مصنع مواد تغليف، يبيع لمهنيين في الجزائر ويبحث عن مشترين في الخارج.`,
        `**اللغات وقرّاؤها.** الفرنسية للزبائن المهنيين والجالية. والعربية للزبائن في الجزائر والمشترين من الخليج. والإنجليزية للمشترين والشركاء الأجانب.`,
        `**الروابط.** مجلد لكل لغة، على اسم النطاق نفسه. والفرنسية هي النسخة الافتراضية.`,
        `**الوسوم.** كل صفحة تعلن عن نسختيها الأخريين؛ وتُحقِّق من ذلك في ثلاث صفحات قبل الإطلاق.`,
        `**زر اللغة.** اسم اللغة مكتوب بها، والصفحة نفسها عند الوصول، ولا تحويل حسب البلد.`,
        `**العربية.** تخطيط من اليمين إلى اليسار، وخط مختار للعربية، ومراجعة على هاتف من شخص العربية لغة قراءته.`,
        `**ما تُرجم.** الصفحات، والقائمة، والاستمارات ورسائلها، وثلاث رسائل بريد آلية، والعناوين والأوصاف، ولافتتان، وفهرس المنتجات بصيغة ${I('PDF')}، وصفحة الخطأ.`,
        `**الدارجة.** جملة افتتاحية في الصفحة الرئيسية العربية، وجوابان في الأسئلة الشائعة. لا غير.`,
        `**الترجمة.** مسرد من أربعين كلمة من كلمات المهنة؛ ومسودّة أولى بالآلة؛ ومراجعة من شخص لكل لغة.`,
        `**التحديثات.** شخص مسمّى لكل لغة؛ ثلاثة أيام لصفحة، واليوم نفسه لتوقيت؛ وفي الانتظار، تبقى النسخة القديمة على الإنترنت مع تاريخها.`,
        `**المدوّنة.** كل المقالات بالفرنسية؛ ومختارات بالعربية والإنجليزية.`,
        `**القياس.** الزيارات، والطلبات، وتغيير اللغة، تُراجَع كل شهر، لغة بلغة.`,
      ], after: [
        `هذه البطاقة تُعبَّأ قبل استشارة مزوّد. وإن بقي سطر فارغاً، فهو أول ما يجب حسمه.`,
      ] },
      { heading: 'ما يجب كتابته في دفتر الشروط', body: [
        `«موقع بثلاث لغات» لا تكفي في دفتر الشروط: كلٌّ يفهم منها ما يتخيّله. عشرة أسطر تجعل الطلب واضحاً، والأجوبة قابلة للمقارنة.`,
      ], list: [
        `**اللغات، والنسخة الافتراضية.**`,
        `**شكل الروابط.** مجلد، أو نطاق فرعي، أو اسم نطاق لكل لغة.`,
        `**وسوم اللغة بين النسخ،** وخريطة الموقع بكل لغة.`,
        `**لا تحويل إجباري،** وزر لغة يفتح الصفحة نفسها.`,
        `**العربية من اليمين إلى اليسار،** بخط مخصَّص للعربية، مع التحقق على هاتف.`,
        `**قائمة ما يُترجَم.** الصفحات، والقائمة، والاستمارات، والرسائل، والبريد الإلكتروني، والعناوين والأوصاف، والصور، والملفات، وصفحة الخطأ.`,
        `**من يقدّم الترجمات،** ومن يراجعها، وبأي شكل تُسلَّم.`,
        `**كيف تعدّل المؤسسة صفحة بنفسها** بكل لغة، وكيف ترى الصفحات المتأخرة ترجمتها.`,
        `**القياس حسب اللغة.**`,
        `**ما يُسلَّم في النهاية.** النصوص باللغات الثلاث، والمسرد، وبيانات الدخول.`,
      ], after: [
        `هذه الأسطر تُنسخ كما هي. ولهيئة عمومية تحضّر استشارة، مكانها في الجزء التقني: انظروا [مناقصة موقع إلكتروني: دفتر الشروط التقني](${L.appel}).`,
        `ولمقارنة جوابين، اطلبوا من كل مزوّد موقعاً على الإنترنت بناه بعدة لغات، وأخضعوه لاختبار الرسم الأول: ست قطع، باللغة التي تقرؤونها أقل.`,
      ] },
      { heading: 'أفضل الوكالات والشركات لإنشاء موقع متعدد اللغات في الجزائر', body: [
        `ما هي أفضل الوكالات والشركات لإنشاء موقع متعدد اللغات في الجزائر؟ يتوقف ذلك على ما هو الموقع. نحن لا نرتّب أحداً هنا. انطلقوا من صفحات تعطي معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[وكالات إنشاء المواقع الإلكترونية في الجزائر](${L.topweb}): لموقع تعريفي أو موقع مؤسسة بعدة لغات.`,
        `[وكالات الويب في الجزائر](${L.agences}): قائمة بوكالات ويب ووكالات رقمية، مع مدينتها وخدماتها.`,
        `[شركات المعلوماتية في الجزائر](${L.topit}): لمنصة أو تطبيق أو برنامج بعدة لغات، مربوط بأنظمتكم.`,
        `[مستضيفو الويب في الجزائر](${L.hebergeurs}): لتعرفوا أين سيُستضاف الموقع ونسخه الثلاث.`,
        `[اسم النطاق ${I('.dz')}](${L.dz}): لاسم النطاق الذي سيحمل اللغات الثلاث.`,
      ], after: [
        `لموقع تعريفي بعدة لغات، وكالة ويب من هذه القوائم أنسب من شركة برمجيات: هذه مهنتها.`,
        `ولمنصة ويب أو تطبيق أو برنامج على المقاس بعدة لغات، استشيروا شركة تطوير برمجيات: هناك، يجب أن توجد كل شاشة وكل رسالة وكل بريد بكل لغة. و${I('Symloop')} واحدة منها.`,
        `وفي الحالتين، الطريقة الصحيحة للاختيار واحدة: اطلبوا من مزوّدَين موقعاً متعدد اللغات موجوداً على الإنترنت، وافتحوه بالعربية على هاتف.`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لمنصة ويب أو تطبيق أو برنامج بعدة لغات`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع. تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')} وأنظمة ذكاء اصطناعي.`,
        `هذه الصفحة منشورة بالفرنسية والإنجليزية والعربية، وكل نسخة على رابطها الخاص. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه، وما لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**نموذج لغوي خاص للبيانات الحساسة.** للبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لغات الموقع وروابطها وما يُترجَم منه تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي. أما لموقع تعريفي فقط، فوكالة ويب من القوائم أعلاه أنسب.`,
        `وللتفصيل: [منصات الويب والبرمجيات على المقاس](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: ما هو موقعكم أو منصتكم، واللغات التي تريدونها، ومن سيقرؤها. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'من يستطيع إنشاء موقع متعدد اللغات في الجزائر؟', a: `يتوقف ذلك على الموقع. لموقع تعريفي بعدة لغات، وكالة ويب. ولمنصة ويب فيها حسابات أو دفع أو ربط ببرمجياتكم، شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لمنصة ويب أو تطبيق أو برنامج على المقاس؛ أما لموقع تعريفي فقط فوكالة ويب أنسب. وهذه الصفحة تحيل إلى قوائم موثَّقة المصادر لوكالات الويب وشركات المعلوماتية في الجزائر، لا ترتّب أحداً.` },
        { q: 'كيف يُنشأ موقع متعدد اللغات؟', a: 'بحسم ستة أشياء قبل البناء. اللغات، ولأي قرّاء. ورابط لكل لغة، وغالباً مجلد لكل لغة. ووسوم لغة، كي تعلن كل صفحة عن نسخها الأخرى. وزر لغة يفتح الصفحة نفسها، دون تحويل إجباري. وقائمة كل ما يُترجَم غير النص: القائمة، والاستمارات، ورسائل الخطأ، والبريد الإلكتروني، والعناوين، والصور، والملفات. ومن يترجم كل تغيير، وفي أي أجل.' },
        { q: 'هل نختار مجلداً لكل لغة، أم نطاقاً فرعياً، أم اسم نطاق مستقلاً؟', a: 'مجلد لكل لغة يناسب أغلب المؤسسات: اسم نطاق واحد، واستضافة واحدة، وموقع واحد يُعتنى به. والنطاق الفرعي لكل لغة يفيد حين تختلف النسخ فعلاً أو تديرها فرق مختلفة. واسم النطاق المستقل يخدم مؤسسة لها في كل بلد نشاط وفريق وعرض خاص. وفي الحالات الثلاث، لكل لغة رابطها؛ وما يجب تجنّبه هو رابط واحد لكل اللغات.' },
        { q: `لماذا لا يُظهر ${I('Google')} إلا النسخة الفرنسية من موقعنا؟`, a: 'ثلاثة أسباب يُتحقَّق منها في دقائق. اللغات الثلاث تتقاسم الرابط نفسه، والزر لا يفعل إلا تبديل النص: فلا يجد محرك البحث إلا صفحة واحدة يقرؤها. أو الموقع يحوّل الزائر بالقوة حسب بلده، فيستلم الروبوت دائماً النسخة نفسها. أو الصفحات لا تعلن عن نسخها الأخرى، وتحتفظ بالعنوان نفسه باللغات الثلاث. وتصحيح هذه النقاط لا يعد بأي مرتبة في النتائج؛ هو يسمح فقط بأن تُقرأ النسخ الثلاث.' },
        { q: 'كيف يعرف محرك البحث أن ثلاث صفحات هي صفحة واحدة بثلاث لغات؟', a: 'لأن كل صفحة تكتب له ذلك. في كودها، وسم لغة يعلن رابط الصفحة نفسها باللغات الأخرى. الصفحة الفرنسية تعلن عن العربية والإنجليزية، والصفحة العربية تعلن عن الفرنسية والإنجليزية، وهكذا، في الاتجاهين. وتُعيَّن نسخة افتراضية لبقية القرّاء. وهذه الوسوم لا يراها الزائر، ويُتحقَّق منها بفتح كود صفحة.' },
        { q: 'كيف يُبنى موقع إلكتروني بالعربية يظهر بشكل صحيح؟', a: 'بقلب الصفحة كلها، لا النص وحده. التخطيط ينعكس: الشعار إلى اليمين، والقائمة من اليمين إلى اليسار، والأسهم معكوسة. أما الصور والشعارات وأرقام الهاتف فلا تنعكس. ويُختار خط مرسوم للعربية، أكبر قليلاً من اللاتينية، وشكل واحد للأرقام. والكلمات اللاتينية داخل الجملة العربية تُضبط في الكود. ثم تُقرأ الصفحة، على هاتف، من شخص العربية لغة قراءته.' },
        { q: 'ماذا يجب أن يُترجَم غير نص الصفحات؟', a: `القائمة، وأسفل الصفحة، والأزرار؛ والاستمارات، مع رسائل الخطأ والنجاح؛ ورسائل البريد الإلكتروني والرسائل القصيرة التي يرسلها الموقع؛ وعنوان كل صفحة ووصفها؛ والنص داخل الصور والنص الذي يصفها؛ والملفات المعدّة للتحميل؛ وصفحة الخطأ ${I(404)}؛ وإشعار ملفات تعريف الارتباط؛ وروابط الصفحات؛ والتواريخ والأوقات. وتكتمل النسخة حين يستطيع الزائر أن ينتقل من البحث إلى رسالة التأكيد دون أن يغيّر اللغة.` },
        { q: 'هل يمكن استعمال الترجمة الآلية أو الذكاء الاصطناعي لترجمة موقع إلكتروني؟', a: 'نعم، للمسودّة الأولى، ومع مراجعة بشرية قبل النشر. نبدأ بمسرد: كلمات مهنتكم وترجمتها المختارة. والآلة تترجم مع هذا المسرد. ثم يراجع الصفحة في مكانها، على هاتف، شخص هذه لغة قراءته ويعرف مهنتكم. فيلتقط الأسماء التي تُرجمت خطأً، وكلمات المهنة، والنبرة، والأزرار، وهي أسوأ ما تترجمه الآلات.' },
        { q: 'هل يُكتب الموقع بالدارجة؟', a: 'ليس الموقع كله. الدارجة تفيد في جملة افتتاحية، أو جواب في الأسئلة الشائعة، أو زر محادثة، أو فيديو. وتزعج في بطاقة تقنية، أو في صفحة موجّهة إلى قرّاء من بلدان عربية أخرى. وهي ليست نسخة رابعة لها رابطها الخاص: تعيش داخل النسخة العربية أو الفرنسية، بجرعات صغيرة، ومكتوبة دائماً بالطريقة نفسها.' },
        { q: 'كيف نُبقي النسخ الثلاث محدَّثة حين تتغيّر صفحة؟', a: 'بكتابة أربعة أشياء قبل الإطلاق: من يترجم كل لغة، ومن ينوب عنه؛ وفي أي أجل؛ وماذا يُظهر الموقع في الانتظار (النسخة القديمة مع تاريخها، أو الصفحة الأصلية مع سطر يقول ذلك، أو لا شيء حتى تجهز النسخ الثلاث)؛ وكيف تُرى قائمة الصفحات المتأخرة ترجمتها. وفي المثال الافتراضي في هذه الصفحة، الأمر كله في الأجل بين التغيير وترجمته.' },
        { q: 'هل يجب ترجمة كل مقالات المدوّنة؟', a: 'لا، ليس بالضرورة. ترجمة كل شيء تضاعف العمل ثلاث مرات وإلى الأبد، ولا تصمد إلا إذا كُلِّف بها أحد. يمكن ترجمة مختارات، أو كتابة مقالات خاصة بلغة، فُكّر فيها لقرّائها. وقاعدتان: المقال غير الموجود بلغة لا يظهر فيها، ولا يعلن إلا عن النسخ الموجودة فعلاً.' },
        { q: 'كم يكلّف موقع متعدد اللغات؟', a: 'هذه الصفحة لا تعطي أي سعر، لأنه يتوقف على ما يُبنى: موقع تعريفي ببضع صفحات، أو منصة فيها حسابات ودفع، وعلى عدد اللغات. ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. ولمقارنة عرضين، قارنوا أولاً ما يذكرانه: الروابط، والوسوم، والعربية من اليمين إلى اليسار، وما يُترجَم، ومن يترجم التغييرات.' },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'ثلاثة أعلام في أعلى الصفحة لا تصنع ثلاث لغات تعمل.' },
      { after: 6, text: 'الزائر لا يقرأ النص وحده: هو يعبر الموقع كله.' },
    ],
    cta: { eyebrow: 'موقع أو منصة بعدة لغات', title: 'لنتحدث عن موقعكم أو منصتكم', body: `أرسلوا ثلاثة أسطر: ما هو موقعكم أو منصتكم، واللغات التي تريدونها، ومن سيقرؤها. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.appli, kind: 'تطبيق', name: 'تطبيق بالعربية والفرنسية' },
      { href: L.refonte, kind: 'إعادة تصميم', name: 'تجديد الموقع دون ضياع روابطه' },
      { href: L.maintenance, kind: 'الصيانة', name: 'صيانة الموقع الإلكتروني: ما يجب فعله كل شهر' },
      { href: L.vitrine, kind: 'موقع تعريفي', name: 'موقع تعريفي يجلب طلبات' },
      { href: L.recherche, kind: 'البحث', name: 'البحث بالعربية والفرنسية والدارجة' },
      { href: L.domaine, kind: 'الحسابات', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.appel, kind: 'مناقصة', name: 'موقع إلكتروني: دفتر الشروط التقني لهيئة عمومية' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.topweb, kind: 'قائمة', name: 'وكالات إنشاء المواقع الإلكترونية في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن موقعكم أو منصتكم' },
    ] },
  },
};

const KEYWORDS = "site multilingue, site multilingue algérie, site web multilingue, site bilingue, site web en arabe, site internet en arabe, création site web en arabe, traduction site web, créer un site multilingue, comment créer un site multilingue, site web en arabe français anglais, une adresse par langue, agence pour créer un site multilingue en Algérie, meilleures agences site multilingue Algérie, qui peut créer un site multilingue en Algérie, multilingual website, multilingual website Algeria, bilingual website, website in Arabic, Arabic website design, website translation, how to build a multilingual website, موقع متعدد اللغات, موقع إلكتروني متعدد اللغات, موقع إلكتروني بالعربية, إنشاء موقع إلكتروني بالعربية, ترجمة موقع إلكتروني, إنشاء موقع متعدد اللغات في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
