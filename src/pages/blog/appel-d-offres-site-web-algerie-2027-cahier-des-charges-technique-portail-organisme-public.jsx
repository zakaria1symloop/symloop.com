import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public.mjs';

const SLUG = 'appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public';
const FIGURES = ['facade', 'piles', 'demarche', 'lignes'];
const DATE = '2026-12-20';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  topit: '/top-entreprises-informatiques-algerie/',
  topapp: '/top-entreprises-developpement-application-algerie/',
  topweb: '/top-agences-creation-site-web-algerie/',
  agences: '/agences-web-algerie/',
  hebergeurs: '/hebergeurs-web-algerie/',
  datacenters: '/data-centers-algerie/',
  dz: '/nom-de-domaine-dz/',
  avis: '/sites-appels-d-offres-algerie/',
  logiciel: '/blog/appel-d-offres-developpement-logiciel-algerie-2027-cahier-des-charges-technique-organisme-public/',
  cahier: '/blog/cahier-des-charges-site-web-algerie-2027-exemple-rempli-page-par-page-recette-trois-devis/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  formulaire: '/blog/comment-faire-un-formulaire-en-ligne-en-algerie-2027-inscriptions-demandes-de-devis-reponses-dans-un-tableur-doublons-spam-accuse-de-reception/',
  digital: '/blog/digitalisation-des-services-publics-algerie-2027-entreprise-de-developpement-logiciel-a-consulter/',
  maintenance: '/blog/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois/',
};

const CONTENT = {
  fr: {
    kind: 'Appel d’offres site web · Organisme public · Algérie · 2027', title: 'Appel d’offres site web en Algérie (2027) : le cahier des charges technique du site ou du portail d’un organisme public',
    dek: 'Appel d’offres site web en Algérie (2027) : ce que la partie technique du cahier des charges doit fixer pour que le site internet ou le portail web d’un organisme public reste à jour après sa livraison. Qui publie quoi, français et arabe, téléphone et lecture par tous, démarches en ligne, ancien site, comptes au nom de l’organisme, recette, notation des offres et un plan de cahier rempli.',
    publishedAt: 'Décembre 2026', readTime: '16 min de lecture', author: 'Symloop', about: ['Appel d’offres site web', 'Appel d’offres site internet', 'Appel d’offres création site web', 'Appel d’offres refonte site web', 'Cahier des charges site internet d’une collectivité', 'Portail web d’un organisme public'],
    intro: [
      `**Appel d’offres site web : la partie technique du cahier des charges décide de ce que le site sera un an après sa mise en ligne, pas seulement de son allure le jour de la livraison.** Le site d’un organisme public est un service de publication : des avis, des documents, des formulaires, en deux langues, pour tout le monde. S’il n’est écrit nulle part qui publie, avec quel outil, et au nom de qui sont les comptes, le site est livré, puis il se fige.`,
      `Cette page s’adresse à la personne qui, dans une entreprise publique, une administration, une université, un hôpital ou une collectivité locale, doit lancer une consultation ou un appel d’offres pour créer ou refaire le site internet ou le portail web de son organisme. **Elle ne traite que la partie technique.** La procédure de passation suit les règles de votre organisme et de votre service des marchés : nous n’en parlons pas ici. Vous n’y trouverez ni prix ni texte juridique. Les exemples, et tous leurs nombres, sont **des exemples construits**.`,
    ],
    sections: [
      { heading: 'Livré au printemps, figé à l’automne : quatre signes d’un site mal commandé', body: [
        `Le site a été mis en ligne en mars. Il était beau, tout le monde l’a dit. En octobre, la page d’accueil annonce encore l’événement de mars. Quatre signes reviennent alors, toujours les mêmes.`,
      ], list: [
        `**Personne ne peut publier.** Pour mettre un avis en ligne, il faut appeler le prestataire, lui envoyer le fichier et attendre. L’avis paraît quand il a le temps.`,
        `**La version arabe est une copie.** Elle a été traduite une fois, le jour de la livraison. Depuis, tout ce qui est nouveau n’existe qu’en français.`,
        `**Les anciennes adresses ne mènent nulle part.** L’adresse imprimée sur un document, une affiche ou un formulaire ouvre une page introuvable.`,
        `**Le nom de domaine n’est pas au nom de l’organisme.** Le prestataire l’a enregistré avec sa propre adresse e-mail. Le jour où il ne répond plus, personne ne sait comment le renouveler.`,
      ], after: [
        `**Aucun de ces signes n’est un défaut de fabrication.** Le prestataire a livré ce qui était demandé. Chaque signe correspond à une ligne absente du cahier des charges, et chacun se règle avant la publication de l’appel d’offres, en quelques phrases.`,
        `Trois pages voisines traitent ce que celle-ci laisse de côté. [L’appel d’offres de développement logiciel](${L.logiciel}) couvre les cas d’usage, les lots et la grille de notation d’un logiciel sur mesure. [Le cahier des charges d’un site web, exemple rempli](${L.cahier}) déroule le site d’une entreprise privée page par page, jusqu’aux trois devis. [La refonte d’un site web](${L.refonte}) détaille l’inventaire des adresses et les redirections. Ici, nous restons sur ce qui est propre au site ou au portail d’un organisme public.`,
      ] },
      { heading: 'Appel d’offres création site web, refonte ou portail : trois commandes différentes', body: [
        `Le mot « site » recouvre trois commandes. Dites laquelle est la vôtre dès la première page du cahier : les offres n’auront ni la même taille ni la même équipe.`,
      ], list: [
        `**Un site institutionnel.** Il présente l’organisme et publie : missions, services, avis, actualités, documents, contacts. L’essentiel du travail est dans les contenus et dans l’outil de publication.`,
        `**Une refonte.** Le site existe. Il faut dire ce que l’on déplace, ce que l’on abandonne, et ce que deviennent les anciennes adresses. Un appel d’offres de refonte de site web sans inventaire de l’existant reçoit des offres qui devinent.`,
        `**Un portail web.** L’usager ne fait pas que lire : il dépose une demande, la suit, prend un rendez-vous, se connecte à un compte. Cette partie est un logiciel. Elle s’écrit en cas d’usage, comme dans [l’appel d’offres de développement logiciel](${L.logiciel}).`,
      ], after: [
        `Beaucoup de projets mêlent les trois. Rien ne l’interdit, à condition de donner à chaque partie ses propres lignes : les contenus et leurs responsables pour le site, l’inventaire pour la refonte, les cas d’usage pour les services en ligne. Un appel d’offres de site internet qui tient en « conception et réalisation du site web de l’organisme » reçoit trois offres que personne ne peut comparer.`,
      ] },
      { heading: 'Qui publie quoi : six rubriques, un responsable chacune', body: [
        `Le site d’un organisme ressemble à un journal : il vit de ce que l’on y publie chaque semaine. La première question du cahier n’est donc pas « combien de pages », mais « qui tient chaque rubrique ».`,
        `Pour chaque sorte de contenu, écrivez quatre choses : qui rédige, qui valide, qui met en ligne, et quand le contenu se retire. **Cochez les rôles écrits dans le cahier : les fenêtres s’allument.**`,
      ], visual: 'facade', after: [
        `**Les avis.** Appels d’offres, consultations, concours, recrutements, résultats. Ils ont une date de parution et une date de fin. Le service qui les émet doit pouvoir les publier lui-même, à l’heure, et les voir se ranger seuls dans les archives.`,
        `**Les actualités et l’agenda.** C’est le travail de la communication. Une photo, un titre, trois paragraphes : cela ne doit demander ni prestataire ni logiciel de dessin.`,
        `**Les documents.** Rapports, décisions, guides, formulaires. Chaque fichier a un titre lisible, une date, un type et une langue ; sinon personne ne le retrouve.`,
        `**Les pages permanentes.** Missions, organigramme, services, horaires, contacts. Elles changent rarement, donc elles vieillissent sans bruit : donnez à chacune un service responsable et une date de relecture.`,
        `**Les comptes.** Une personne de l’organisme, et non le prestataire, crée les comptes des rédacteurs et les ferme quand quelqu’un change de poste.`,
        `Écrivez les rôles par poste, jamais par nom. Les personnes changent ; le poste, lui, reste dans le cahier.`,
      ] },
      { heading: 'L’outil de publication : des résultats à exiger, pas une technologie', body: [
        `Le cahier n’a pas à choisir l’outil avec lequel le site sera construit. Il doit dire ce qu’un rédacteur pourra faire seul, depuis son poste, sans formation technique.`,
      ], list: [
        `**Publier sans code.** Créer une page, un avis ou une actualité, ajouter une image ou un fichier, sur un écran qui ressemble à un traitement de texte.`,
        `**Brouillon, validation, mise en ligne.** Le rédacteur prépare, le responsable valide, et la page ne paraît qu’après. Chaque rôle ne voit que ses rubriques.`,
        `**Dates de début et de fin.** Un avis se programme pour paraître un jour donné et se retire seul à son échéance, en passant aux archives.`,
        `**Les deux langues côte à côte.** L’écran montre la version française et la version arabe du même contenu, et signale celle qui manque.`,
        `**L’historique.** Qui a modifié quoi, quand, et la possibilité de revenir à la version d’avant.`,
        `**Des gabarits, pas des pages libres.** Un avis ressemble toujours à un avis. Le rédacteur remplit des champs ; il ne refait pas la mise en page.`,
        `**Un compte par personne.** Pas de mot de passe partagé entre un service et le prestataire.`,
      ], after: [
        `Chacune de ces lignes se vérifie par une démonstration : un agent, pas le prestataire, publie un avis dans les deux langues devant vous. Si un candidat propose un outil que vos équipes connaissent déjà, c’est un avantage à noter, pas une obligation à écrire.`,
      ] },
      { heading: 'Français et arabe : deux vraies versions, pas une copie', body: [
        `Le jour de la livraison, les deux versions sont identiques : le prestataire a tout traduit. L’écart commence le lendemain. Chaque nouvel avis est rédigé dans une langue, par un service pressé. L’autre langue attend.`,
        `**Faites glisser les mois après la livraison : les deux colonnes s’écartent.**`,
      ], visual: 'piles', after: [
        `**Un responsable par langue.** Le cahier écrit qui fournit le texte dans la seconde langue, et dans quel délai. Sans cette ligne, la traduction est le travail de tout le monde, donc de personne.`,
        `**Une règle de parution.** Par exemple : un avis ne paraît que lorsque ses deux versions sont prêtes ; pour une actualité, la version manquante affiche une phrase claire plutôt qu’une page vide. À vous de fixer la règle ; l’outil doit ensuite la faire respecter.`,
        `**L’arabe se lit de droite à gauche, partout.** Menus, tableaux, formulaires, flèches, et aussi les documents à télécharger. Une page arabe alignée à gauche est une page française traduite, pas une version arabe.`,
        `**Le lecteur qui change de langue reste sur la même page.** Il ne revient pas à l’accueil.`,
        `**La recherche, les dates et les messages d’erreur existent dans les deux langues.** Ce sont les endroits que l’on oublie.`,
      ] },
      { heading: 'Le téléphone d’abord, et une lecture possible pour tous', body: [
        `La plupart des usagers ouvriront le site sur un téléphone, souvent avec une connexion lente. Parmi eux, certains voient mal, lisent difficilement ou n’utilisent pas de souris. Un site public s’adresse à tous : le cahier le dit par des contrôles que chacun peut refaire.`,
      ], list: [
        `**Le téléphone est l’écran de référence.** Les maquettes sont présentées d’abord au format téléphone. Les menus, les tableaux et les formulaires s’y utilisent d’une main.`,
        `**Des pages légères.** Le titre et le texte d’un avis s’affichent avant les images. Un document lourd annonce son poids avant le téléchargement.`,
        `**L’essentiel est dans la page, pas seulement dans un PDF.** Un avis scanné en image ne se lit pas sur un petit écran, ne se trouve pas par la recherche et ne peut pas être lu à voix haute par un téléphone.`,
        `**Le contraste et la taille du texte.** Le texte se lit en plein soleil, et s’agrandit sans que la page se casse.`,
        `**Le clavier.** On atteint chaque lien, chaque bouton et chaque champ sans souris, et l’on voit toujours où l’on se trouve.`,
        `**Les textes de remplacement.** Chaque image qui porte une information a une phrase qui la décrit ; l’outil de publication la demande au rédacteur.`,
        `**Les formulaires.** Chaque champ a son nom écrit, et chaque erreur dit en mots ce qu’il faut corriger.`,
      ], after: [
        `Si un référentiel s’impose à votre organisme, votre direction le connaît et le cahier le nomme. Dans tous les cas, écrivez ces contrôles dans la recette : ils se font vite, avec un téléphone et un clavier.`,
      ] },
      { heading: 'Page d’information, formulaire à télécharger, démarche en ligne : dire le niveau de service', body: [
        `« Mettre les démarches en ligne » peut vouloir dire trois choses très différentes. Pour l’usager, la différence se compte en déplacements. Pour le prestataire, en semaines de travail. Le cahier doit donc donner, démarche par démarche, le niveau attendu.`,
        `**Choisissez ce que le site offre pour une même demande.**`,
      ], visual: 'demarche', after: [
        `**Niveau 1 : la page d’information.** Les pièces à fournir, le lieu, les horaires, le délai habituel. C’est déjà un service, si la page est juste et tenue à jour.`,
        `**Niveau 2 : le formulaire à télécharger.** L’usager le remplit avant de venir. Le fichier doit pouvoir se remplir à l’écran, porter une date, et exister dans les deux langues.`,
        `**Niveau 3 : la demande déposée et suivie en ligne.** Un formulaire, un numéro de suivi, un écran où les agents traitent les demandes, des notifications. C’est un logiciel : écrivez-le en cas d’usage, avec ses volumes, comme le décrit [la page sur l’appel d’offres de développement logiciel](${L.logiciel}).`,
        `**Le rendez-vous en ligne** se place entre les deux : peu d’écrans, mais un agenda que les services doivent tenir.`,
        `Dressez la liste de vos démarches et écrivez un niveau en face de chacune. Quelques démarches bien choisies au niveau 3 valent mieux qu’une longue liste promise et jamais ouverte. Pour les formulaires simples, voyez [faire un formulaire en ligne](${L.formulaire}).`,
      ] },
      { heading: 'La recherche et les documents : retrouver un avis de l’an dernier', body: [
        `Après quelques années, le site d’un organisme contient un grand nombre de documents. L’usager n’ouvre pas les menus : il tape un mot. Si la recherche ne trouve pas, le document n’existe pas pour lui.`,
      ], list: [
        `**Une recherche dans le site,** en français et en arabe, qui trouve les pages, les avis et les titres des documents.`,
        `**Des filtres simples :** type de contenu, année, service.`,
        `**Une fiche par document :** titre lisible, date, type, langue, poids. Pas de fichier nommé « scan_0042 ».`,
        `**Des archives, pas des suppressions.** Un avis clos quitte la page d’accueil et rejoint les archives, à la même adresse.`,
        `**Les recherches sans résultat sont enregistrées.** Elles disent, chaque mois, ce que les usagers cherchent et que le site ne dit pas.`,
      ] },
      { heading: 'L’ancien site : ce que l’on déplace, ce que l’on redirige, ce que l’on garde', body: [
        `Un organisme imprime ses adresses : sur des avis, des affiches, des formulaires, des courriers. D’autres sites pointent vers les siennes. Ces liens-là ne se corrigent pas ; c’est le nouveau site qui doit les suivre.`,
        `**Choisissez ce que le cahier écrit sur l’ancien site.**`,
      ], visual: 'lignes', after: [
        `**L’inventaire est à vous.** Avant l’appel d’offres, dressez la liste des pages et des fichiers de l’ancien site, et de tous les endroits où ses adresses sont écrites. Joignez-la au cahier : c’est elle qui rend les offres comparables.`,
        `**Trois colonnes suffisent :** ce que l’on déplace tel quel, ce que l’on réécrit, ce que l’on abandonne. Pour chaque adresse abandonnée, la page qui la remplace.`,
        `**Chaque ancienne adresse ouvre la page qui la remplace,** pas l’accueil. Cela vaut aussi pour les fichiers.`,
        `**Les documents publiés restent consultables.** Un avis ancien, une décision, un rapport : on les range, on ne les efface pas.`,
        `**L’ancien site est sauvegardé en entier** avant la bascule, et la copie est remise à l’organisme.`,
        `La méthode complète, de l’inventaire au matin de la mise en ligne, est dans [la page sur la refonte d’un site web](${L.refonte}).`,
      ] },
      { heading: 'Nom de domaine, hébergement, comptes : au nom de l’organisme', body: [
        `C’est la partie la plus courte du cahier, et celle dont l’oubli dure le plus longtemps.`,
      ], list: [
        `**Le nom de domaine** est enregistré au nom de l’organisme, avec une adresse e-mail de fonction que l’organisme contrôle, et non celle d’une personne ou du prestataire. L’organisme sait où il se renouvelle, et quand.`,
        `**L’hébergement** est ouvert au nom de l’organisme. Le cahier dit où le site est hébergé : sur les serveurs de l’organisme, ou chez un hébergeur situé dans le pays. Si une règle s’impose à vous, votre direction la connaît ; le cahier en donne le résultat en une phrase.`,
        `**Les autres comptes :** messagerie liée au domaine, outil de statistiques, service d’envoi des notifications, certificat du site. Tous au nom de l’organisme, avec un accès donné au prestataire.`,
        `**Le code et les contenus** sont remis dans un dépôt et un export que l’organisme détient, avec la façon de réinstaller le site ailleurs.`,
        `**Un accès par personne,** que l’on retire à la fin de la mission.`,
      ], after: [
        `Pour voir ce qui existe dans le pays, trois listes sourcées : [les hébergeurs web](${L.hebergeurs}), [les data centers en Algérie](${L.datacenters}) et [le nom de domaine .dz et ses registrars](${L.dz}). Sur le partage des comptes entre client et prestataire, voyez [nom de domaine et hébergement : qui possède quoi](${L.domaine}).`,
      ] },
      { heading: 'Après la livraison : mises à jour, sauvegardes, statistiques, formation', body: [
        `Un site public est exposé, et un site sans mises à jour se dégrade seul. Le cahier doit décrire la vie du site après la recette, pas seulement sa construction.`,
      ], list: [
        `**Les mises à jour de sécurité.** Qui les applique, à quel rythme, et où elles sont essayées avant d’atteindre le site public.`,
        `**Les sauvegardes.** Chaque nuit, gardées ailleurs que sur le serveur du site, avec un essai de restauration fait devant vous avant la mise en service, puis à intervalle régulier.`,
        `**La surveillance.** Quelqu’un est prévenu quand le site ne répond plus ; le cahier dit qui, et comment le joindre.`,
        `**Les statistiques, lisibles par l’organisme lui-même.** Pages les plus lues, documents téléchargés, recherches sans résultat, part des téléphones, version française et version arabe. Un tableau simple, sans donnée personnelle, que la communication ouvre sans aide.`,
        `**La formation des rédacteurs.** Une séance par rôle, sur le vrai site, avec les vrais contenus ; un guide court par rôle ; et une façon de former ceux qui arriveront l’an prochain.`,
        `**La garantie, puis la maintenance.** Ce qui est corrigé après la livraison, puis ce qui est assuré ensuite, avec un seul canal pour signaler un défaut.`,
        `**La fin de mission.** Ce que le prestataire remet pour qu’un autre, ou votre équipe, puisse continuer.`,
      ] },
      { heading: 'La recette, gabarit par gabarit et page par page', body: [
        `La recette d’un site ne se fait pas en regardant la page d’accueil. Elle suit une liste écrite dans le cahier, et ce sont vos rédacteurs qui la déroulent, pas le prestataire.`,
        `Un site a peu de gabarits (accueil, page de service, avis, actualité, document, formulaire, résultat de recherche) et beaucoup de pages. On contrôle chaque gabarit à fond, puis chaque page importante une fois.`,
      ], preOrdered: [
        `Un rédacteur publie un avis dans les deux langues, avec un fichier joint, depuis son propre compte.`,
        `Le responsable le valide ; l’avis paraît à la date programmée et passe aux archives à la date de fin.`,
        `Chaque gabarit s’ouvre sur un petit téléphone, en français puis en arabe, sans défilement de côté.`,
        `Le changement de langue garde la même page, sur dix pages prises au hasard.`,
        `On parcourt un formulaire au clavier seul, du premier champ à l’envoi.`,
        `La recherche trouve un avis par un mot de son titre, en français et en arabe.`,
        `Vingt anciennes adresses de l’inventaire, tirées au hasard, ouvrent la page prévue.`,
        `L’organisme se connecte lui-même au nom de domaine, à l’hébergement et aux statistiques.`,
        `Le site est restauré à partir de la sauvegarde de la veille, devant vous.`,
        `Le tableau de statistiques montre les visites d’essai du jour.`,
      ], after: [
        `Un contrôle passe ou ne passe pas. Les réserves sont listées avec l’adresse de la page, l’appareil utilisé et une date de reprise. « Dix » et « vingt » sont des nombres d’exemple : fixez les vôtres.`,
      ] },
      { heading: 'Noter les offres techniques : faire répondre tous les candidats à la même chose', body: [
        `Cette section ne dit pas comment l’offre technique pèse dans le choix final : cela dépend de vos règles. Elle dit comment obtenir des offres que l’on peut poser côte à côte.`,
        `**Imposez la forme de la réponse.** Le même plan pour tous, dans l’ordre de votre cahier. Une offre libre se lit comme une plaquette ; une offre cadrée se lit comme un tableau.`,
        `**Donnez le même exercice à tous.** Par exemple : la maquette de la page d’un avis, au format téléphone, en français et en arabe ; et le déroulé, écran par écran, de la publication de cet avis par un agent. Cinq critères suffisent ensuite.`,
      ], list: [
        `**Les contenus et les rôles compris.** Le candidat reprend vos rubriques, dit qui publie quoi dans sa solution, et signale ce que votre cahier a oublié.`,
        `**L’outil de publication montré.** Une démonstration où une personne non technique publie, et non une liste de fonctions.`,
        `**Les deux langues et la lecture par tous, sur un site réel.** Un site en service que vous ouvrez vous-même sur votre téléphone.`,
        `**L’ancien site et la continuité.** La façon de traiter l’inventaire, les redirections, et les comptes au nom de l’organisme.`,
        `**L’après.** Mises à jour, sauvegardes, formation, fin de mission.`,
      ], after: [
        `Pour chaque critère, écrivez ce qui vaut le maximum, la moitié et zéro, et fixez les coefficients avant d’ouvrir la première offre. La construction de la grille et l’essai des trois personnes sont détaillés dans [la page sur l’appel d’offres de développement logiciel](${L.logiciel}).`,
      ] },
      { heading: 'Les preuves à demander à une agence web ou à un prestataire', body: [
        `Pour un site, la meilleure preuve est en ligne : il suffit de l’ouvrir.`,
      ], list: [
        `**Des sites en service, avec leur adresse.** Ouvrez-les sur votre téléphone. Regardez la date de la dernière publication, passez à la version arabe, cherchez un mot, essayez le clavier. Quelques minutes par site en disent plus que de longues pages d’offre.`,
        `**Ce que le candidat a fait lui-même** sur chacun : conception, construction, reprise des contenus, maintenance.`,
        `**Une démonstration de l’outil de publication,** où l’un de vos agents tient le clavier.`,
        `**Des documents réels,** rendus anonymes si besoin : un guide du rédacteur, une table de redirections, une liste de recette.`,
        `**L’équipe qui fera le travail,** et la personne qui vous répondra chaque semaine.`,
      ], after: [
        `**Ce qui ne prouve rien :** des captures d’écran sans adresse, une liste de technologies, des logos sans explication, une maquette de page d’accueil très soignée. La page d’accueil est celle que l’on refait le plus souvent ; l’avis, le document et le formulaire sont celles que l’on utilise.`,
      ] },
      { heading: 'Exemple rempli : le plan du cahier des charges d’un site internet de collectivité', body: [
        `Voici un plan rempli pour **un exemple construit** : une collectivité locale fictive, sans nom, qui refait son site et ouvre deux démarches en ligne. Tous les nombres sont inventés pour l’exemple ; remplacez-les par les vôtres.`,
      ], list: [
        `**1. Objet.** Refonte du site institutionnel en français et en arabe, avec deux démarches suivies en ligne.`,
        `**2. Publics et appareils.** Habitants, entreprises, candidats aux concours, journalistes. Écran de référence : le téléphone.`,
        `**3. Rubriques et responsables (nombres construits).** 6 rubriques, 5 rôles, 12 rédacteurs. Avis : bureau des marchés. Actualités et agenda : communication. Documents et formulaires : chaque service. Version arabe : un référent. Comptes : un administrateur de la collectivité.`,
        `**4. Outil de publication.** Brouillon, validation, mise en ligne ; dates de début et de fin ; deux langues côte à côte ; historique ; un compte par personne.`,
        `**5. Langues.** Français et arabe pour toutes les pages et tous les avis. Un avis ne paraît que lorsque ses deux versions sont prêtes.`,
        `**6. Téléphone et lecture par tous.** Sept contrôles écrits : téléphone, poids des pages, contenu dans la page, contraste et taille du texte, clavier, textes de remplacement, formulaires.`,
        `**7. Démarches et niveaux (nombres construits).** 14 démarches au niveau 1, 6 au niveau 2, 2 au niveau 3 : signaler un problème dans la rue, prendre un rendez-vous. Ces deux dernières sont décrites en cas d’usage, en annexe.`,
        `**8. Recherche et documents.** Recherche dans les deux langues ; une fiche par document ; archives des avis.`,
        `**9. Ancien site (inventaire joint, nombres construits).** 180 pages et 420 fichiers. Pages : 60 déplacées, 40 réécrites, 80 abandonnées, chacune avec la page qui la remplace. Fichiers : tous gardés aux archives.`,
        `**10. Domaine, hébergement, comptes.** Au nom de la collectivité, ouverts avant le début du travail ; hébergement dans le pays.`,
        `**11. Après la livraison.** Mises à jour de sécurité, sauvegarde chaque nuit, essai de restauration, tableau de statistiques, un seul canal pour signaler un défaut.`,
        `**12. Formation.** Une séance par rôle, un guide par rôle, une séance de rappel plus tard.`,
        `**13. Recette.** La liste des dix contrôles, déroulée par les rédacteurs, gabarit par gabarit.`,
        `**14. Ce que l’offre technique doit contenir.** La maquette de la page d’un avis sur téléphone dans les deux langues, le déroulé de sa publication, des sites en service avec leur adresse, la méthode pour l’ancien site, l’équipe, et ce qui est remis à la fin.`,
      ], after: [
        `Ce plan tient en quelques pages, plus l’inventaire. Il ne nomme aucune technologie : il dit qui publie, dans quelles langues, pour quels lecteurs, et à qui appartiennent les comptes. Un exemple rempli côté entreprise, page par page, est dans [le cahier des charges d’un site web](${L.cahier}).`,
      ] },
      { heading: 'Les agences et entreprises à consulter en Algérie pour un site web', body: [
        `Nous ne classons personne ici, et aucune liste ne remplace votre propre consultation. Pour savoir quelle agence web ou quelle entreprise un organisme public peut consulter, partez de pages qui donnent leurs sources et leur date de vérification.`,
      ], list: [
        `[Les entreprises informatiques en Algérie](${L.topit}) : des sociétés de développement établies dans le pays, logiciel, web et mobile.`,
        `[Les entreprises de développement d’applications en Algérie](${L.topapp}) : utile si votre portail s’accompagne d’une application mobile.`,
        `[Les agences de création de site web](${L.topweb}) : des agences dont on peut ouvrir les sites livrés.`,
        `[Les agences web en Algérie](${L.agences}) : un annuaire plus large, avec la ville et les services de chacune.`,
        `[Les hébergeurs web](${L.hebergeurs}) et [les data centers en Algérie](${L.datacenters}) : pour la ligne « hébergement » du cahier.`,
        `[Le nom de domaine .dz](${L.dz}) : les registrars et leurs services, relevés un par un.`,
        `[Les sites et applications d’appels d’offres en Algérie](${L.avis}) : où les avis se publient et se consultent.`,
      ], after: [
        `Dans ces listes, cherchez moins un nom qu’un signe : la société montre-t-elle des sites en service, mis à jour récemment, avec une vraie version arabe ? Répond-elle par des questions précises quand vous lui envoyez deux pages de besoin ?`,
      ] },
      { heading: 'Consulter Symloop pour un site institutionnel ou un portail web', body: [
        `Symloop est une société de logiciel à Alger et à Sétif. Nous construisons des plateformes web, des logiciels sur mesure, des applications iOS et Android, des SaaS et des systèmes d’IA. Plus de 100 projets livrés, note de 5,0 sur Clutch.`,
        `Sur quatre points, ce que cette page demande à un prestataire est notre façon ordinaire de travailler.`,
      ], preOrdered: [
        `**Un périmètre écrit avant de commencer.** Ce qui sera construit est écrit, et relu avec vous, avant la première maquette.`,
        `**Le code et les comptes à votre nom.** Dépôt, hébergement, nom de domaine : au nom du client dès le départ.`,
        `**Une démo toutes les deux semaines.** Le site ouvert devant vous, sur vos contenus.`,
        `**L’IA là où vous le décidez.** Pour les projets qui en ont besoin, un modèle de langage en [déploiement privé](${L.ai}), sur site ou en Europe.`,
      ], after: [
        `Si votre organisme prépare une consultation pour son site ou son portail, Symloop peut être l’une des sociétés consultées. Envoyez-nous la liste de vos rubriques et de vos démarches, ou seulement l’adresse du site actuel : c’est assez pour dire comment nous découperions le travail et ce que montrerait la première démonstration. Voir [les plateformes web et logiciels sur mesure chez Symloop](${L.soft}) ou [nous écrire](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Comment rédiger le cahier des charges d’un appel d’offres site web pour un organisme public ?', a: 'Commencez par dire s’il s’agit d’une création, d’une refonte ou d’un portail avec des services en ligne. Écrivez ensuite qui publie chaque rubrique (avis, actualités, documents, formulaires), ce que l’outil de publication doit permettre, la règle pour le français et l’arabe, les contrôles sur téléphone et pour la lecture par tous, le niveau de service de chaque démarche, le sort de l’ancien site, les comptes au nom de l’organisme, la vie du site après la livraison, la formation et la recette. Terminez par ce que l’offre technique doit contenir, pour que toutes les offres aient la même forme.' },
        { q: 'Quelle agence algérienne peut refaire le site ou le portail de notre organisme ?', a: 'Plusieurs agences web et sociétés de logiciel établies en Algérie construisent des sites institutionnels et des portails. Pour les repérer, partez de listes qui donnent leurs sources, comme celles des agences de création de site web et des entreprises informatiques en Algérie publiées sur symloop.com, puis ouvrez vous-même les sites que chacune a livrés. Symloop, société de logiciel à Alger et à Sétif, plus de 100 projets livrés, est l’une des sociétés que vous pouvez consulter.' },
        { q: 'Cette page explique-t-elle la procédure d’appel d’offres ?', a: 'Non. La procédure de passation suit les règles de votre organisme et de votre service des marchés. Cette page ne couvre que la partie technique : qui publie, dans quelles langues, pour quels lecteurs, ce que deviennent les anciennes adresses, à qui appartiennent les comptes et comment rendre les offres techniques comparables.' },
        { q: 'Quelle différence entre un site institutionnel et un portail web ?', a: 'Un site institutionnel présente l’organisme et publie : avis, actualités, documents, contacts. Un portail ajoute des services : déposer une demande, la suivre, prendre un rendez-vous, se connecter à un compte. Cette seconde partie est un logiciel et s’écrit en cas d’usage, avec ses volumes et sa recette.' },
        { q: 'Faut-il imposer un outil de gestion de contenu dans le cahier des charges ?', a: 'En général non. Décrivez ce qu’un rédacteur doit pouvoir faire seul : publier sans code, passer par un brouillon et une validation, programmer une date de début et de fin, voir les deux langues côte à côte, revenir à une version précédente. Laissez les candidats proposer l’outil, et notez comme un avantage celui que vos équipes connaissent déjà.' },
        { q: 'Comment éviter que la version arabe du site prenne du retard ?', a: 'En écrivant deux lignes dans le cahier : qui fournit le texte dans la seconde langue, et dans quel délai ; puis la règle de parution, par exemple qu’un avis ne paraît que lorsque ses deux versions sont prêtes. L’outil de publication doit montrer les deux versions côte à côte et signaler celle qui manque.' },
        { q: 'Au nom de qui doivent être le nom de domaine et l’hébergement du site ?', a: 'Au nom de l’organisme, avec une adresse e-mail de fonction qu’il contrôle, et un accès donné au prestataire pour la durée de sa mission. Il en va de même pour la messagerie, les statistiques et le dépôt du code. Le cahier dit aussi où le site est hébergé : sur les serveurs de l’organisme ou chez un hébergeur situé dans le pays.' },
        { q: 'Que deviennent les adresses de l’ancien site lors d’une refonte ?', a: 'Chaque ancienne adresse doit ouvrir la page qui la remplace, y compris les fichiers. L’organisme joint au cahier l’inventaire de ses pages, de ses documents et des endroits où ses adresses sont imprimées. Tout renvoyer vers la page d’accueil ne suffit pas : l’usager arrive sur le site, mais pas sur ce qu’il cherchait.' },
        { q: 'Comment comparer les offres techniques de plusieurs agences web ?', a: 'En imposant le même plan de réponse et le même exercice : par exemple la maquette de la page d’un avis sur téléphone, en français et en arabe, et le déroulé de sa publication par un agent. Notez ensuite peu de critères, avec une échelle écrite : contenus et rôles compris, outil de publication montré, deux langues et lecture par tous sur un site réel, ancien site et continuité, suivi après la livraison. La place de cette note dans le choix final dépend des règles de votre organisme.' },
        { q: 'Que faut-il prévoir après la mise en ligne du site ?', a: 'Les mises à jour de sécurité et la personne qui les applique, une sauvegarde chaque nuit avec un essai de restauration, une surveillance qui prévient quand le site ne répond plus, un tableau de statistiques que l’organisme lit lui-même, la formation des rédacteurs et de ceux qui arriveront plus tard, et ce que le prestataire remet à la fin de sa mission.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'Le site d’un organisme vit de ce que l’on y publie chaque semaine.' },
      { after: 8, text: 'Une adresse imprimée ne se corrige pas : le site doit la suivre.' },
    ],
    cta: { eyebrow: 'Votre site, votre cahier', title: 'Parlons de votre site ou de votre portail', body: 'Envoyez-nous la liste de vos rubriques et de vos démarches, ou seulement l’adresse du site actuel. C’est assez pour dire comment découper le travail et quoi montrer à la première démonstration. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, code et comptes à votre nom, une démo toutes les deux semaines.' },
    related: { label: 'À lire aussi', items: [
      { href: L.logiciel, kind: 'Appel d’offres', name: 'Appel d’offres logiciel : le cahier des charges technique' },
      { href: L.digital, kind: 'Service public en ligne', name: 'Digitalisation des services publics : ce qu’il faut construire' },
      { href: L.cahier, kind: 'Cahier des charges', name: 'Site web : un exemple rempli, page par page' },
      { href: L.refonte, kind: 'Refonte', name: 'Refaire son site sans perdre ses adresses' },
      { href: L.domaine, kind: 'Comptes', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.maintenance, kind: 'Après la livraison', name: 'Maintenance site web : ce qu’il faut faire chaque mois' },
      { href: L.topweb, kind: 'Liste', name: 'Agences de création de site web' },
      { href: L.topit, kind: 'Liste', name: 'Entreprises informatiques en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre consultation' },
    ] },
  },
  en: {
    kind: 'Website tender · Public body · Algeria · 2027', title: 'Website tender in Algeria (2027): the technical specification for a public body’s website or portal',
    dek: 'Website tender in Algeria (2027): what the technical part of the specification must fix so that a public body’s website or web portal stays up to date after delivery. Who publishes what, French and Arabic, phones and reading by everyone, online procedures, the old site, accounts in the body’s name, acceptance tests, scoring the offers and a filled-in specification outline.',
    publishedAt: 'December 2026', readTime: '16 min read', author: 'Symloop', about: ['Website tender', 'Website creation tender', 'Website redesign tender', 'Website specification for a local authority', 'Web portal of a public body', 'Institutional website'],
    intro: [
      `**Website tender: the technical part of the specification decides what the site will be one year after it goes live, not only how it looks on delivery day.** A public body’s website is a publishing service: notices, documents, forms, in two languages, for everyone. If nothing says who publishes, with which tool, and in whose name the accounts are, the site is delivered, and then it freezes.`,
      `This page is for the person who, in a public company, an administration, a university, a hospital or a local authority, has to launch a consultation or a tender to create or rebuild the body’s website or web portal. **It covers the technical part only.** The award procedure follows the rules of your body and of its procurement department: we do not discuss it here. You will find no prices and no legal text. The examples, and all their numbers, are **constructed examples**.`,
    ],
    sections: [
      { heading: 'Delivered in spring, frozen by autumn: four signs of a badly ordered site', body: [
        `The site went live in March. It looked good, everyone said so. In October, the home page still announces the March event. Four signs then come back, always the same.`,
      ], list: [
        `**Nobody can publish.** To put a notice online, someone has to call the provider, send the file and wait. The notice appears when the provider has time.`,
        `**The Arabic version is a copy.** It was translated once, on delivery day. Since then, everything new exists in French only.`,
        `**The old addresses lead nowhere.** The address printed on a document, a poster or a form opens a page not found.`,
        `**The domain name is not in the body’s name.** The provider registered it with its own email address. The day the provider stops answering, nobody knows how to renew it.`,
      ], after: [
        `**None of these signs is a manufacturing defect.** The provider delivered what was asked. Each sign matches a line missing from the specification, and each one is settled before the tender is published, in a few sentences.`,
        `Three neighbouring pages cover what this one leaves aside. [The software development tender](${L.logiciel}) covers use cases, lots and the scoring grid for custom software. [The website brief, a filled example](${L.cahier}) goes through a private company’s site page by page, up to the three quotes. [The website redesign](${L.refonte}) details the inventory of addresses and the redirects. Here, we stay on what is specific to a public body’s website or portal.`,
      ] },
      { heading: 'Website creation tender, redesign tender or portal: three different orders', body: [
        `The word “website” covers three orders. Say which one is yours on the first page of the specification: the offers will not have the same size or the same team.`,
      ], list: [
        `**An institutional website.** It presents the body and publishes: missions, services, notices, news, documents, contacts. Most of the work is in the content and in the publishing tool.`,
        `**A redesign.** The site exists. You must say what is moved, what is dropped, and what happens to the old addresses. A website redesign tender without an inventory of what exists receives offers that guess.`,
        `**A web portal.** The user does more than read: they submit a request, track it, book an appointment, log in to an account. This part is software. It is written as use cases, as in [the software development tender](${L.logiciel}).`,
      ], after: [
        `Many projects mix the three. Nothing forbids it, provided each part gets its own lines: the content and who is in charge of it for the site, the inventory for the redesign, the use cases for the online services. A website tender that fits in “design and build of the body’s website” receives three offers nobody can compare.`,
      ] },
      { heading: 'Who publishes what: six sections, one person in charge of each', body: [
        `A public body’s website is like a newspaper: it lives on what is published every week. So the first question of the specification is not “how many pages”, but “who keeps each section”.`,
        `For each kind of content, write four things: who writes, who validates, who puts it online, and when the content is withdrawn. **Tick the roles written in the specification: the windows light up.**`,
      ], visual: 'facade', after: [
        `**Notices.** Tenders, consultations, competitions, recruitment, results. They have a publication date and an end date. The department that issues them must be able to publish them itself, on time, and see them move to the archive on their own.`,
        `**News and events.** This is the communication team’s work. A photo, a title, three paragraphs: it must need neither a provider nor design software.`,
        `**Documents.** Reports, decisions, guides, forms. Each file has a readable title, a date, a type and a language; otherwise nobody finds it again.`,
        `**Permanent pages.** Missions, organisation chart, services, opening hours, contacts. They rarely change, so they age quietly: give each one a department in charge and a review date.`,
        `**Accounts.** A person from the body, not the provider, creates the editors’ accounts and closes them when someone changes position.`,
        `Write roles by position, never by name. People change; the position stays in the specification.`,
      ] },
      { heading: 'The publishing tool: results to require, not a technology', body: [
        `The specification does not have to choose the tool the site will be built with. It must say what an editor will be able to do alone, from their desk, without technical training.`,
      ], list: [
        `**Publishing without code.** Creating a page, a notice or a news item, adding an image or a file, on a screen that looks like a word processor.`,
        `**Draft, validation, publication.** The editor prepares, the person in charge validates, and the page only appears afterwards. Each role sees only its own sections.`,
        `**Start and end dates.** A notice is scheduled to appear on a given day and withdraws by itself when it expires, moving to the archive.`,
        `**Both languages side by side.** The screen shows the French and Arabic versions of the same content, and flags the one that is missing.`,
        `**History.** Who changed what, when, and the possibility of going back to the previous version.`,
        `**Templates, not free pages.** A notice always looks like a notice. The editor fills in fields; they do not redo the layout.`,
        `**One account per person.** No password shared between a department and the provider.`,
      ], after: [
        `Each of these lines is checked by a demonstration: a member of staff, not the provider, publishes a notice in both languages in front of you. If a bidder proposes a tool your teams already know, that is an advantage to score, not an obligation to write.`,
      ] },
      { heading: 'French and Arabic: two real versions, not a copy', body: [
        `On delivery day, the two versions are identical: the provider translated everything. The gap starts the next day. Each new notice is written in one language, by a department in a hurry. The other language waits.`,
        `**Drag the months after delivery: the two columns move apart.**`,
      ], visual: 'piles', after: [
        `**One person in charge per language.** The specification writes who provides the text in the second language, and how fast. Without this line, translation is everybody’s job, so nobody’s.`,
        `**A publication rule.** For example: a notice only appears when both its versions are ready; for a news item, the missing version shows a clear sentence instead of an empty page. The rule is yours to set; the tool must then enforce it.`,
        `**Arabic reads from right to left, everywhere.** Menus, tables, forms, arrows, and the documents to download too. An Arabic page aligned to the left is a translated French page, not an Arabic version.`,
        `**The reader who switches language stays on the same page.** They are not sent back to the home page.`,
        `**Search, dates and error messages exist in both languages.** These are the places people forget.`,
      ] },
      { heading: 'Phones first, and a site everyone can read', body: [
        `Most users will open the site on a phone, often on a slow connection. Among them, some see poorly, read with difficulty or do not use a mouse. A public website is for everyone: the specification says so through checks anyone can repeat.`,
      ], list: [
        `**The phone is the reference screen.** Mock-ups are presented in phone format first. Menus, tables and forms can be used with one hand.`,
        `**Light pages.** The title and the text of a notice appear before the images. A heavy document states its size before the download.`,
        `**The essentials are in the page, not only in a PDF.** A notice scanned as an image cannot be read on a small screen, cannot be found by search and cannot be read aloud by a phone.`,
        `**Contrast and text size.** The text can be read in full sunlight, and can be enlarged without breaking the page.`,
        `**The keyboard.** Every link, button and field can be reached without a mouse, and you can always see where you are.`,
        `**Alternative text.** Every image that carries information has a sentence describing it; the publishing tool asks the editor for it.`,
        `**Forms.** Every field has its name written, and every error says in words what must be corrected.`,
      ], after: [
        `If a reference standard applies to your body, your management knows it and the specification names it. In any case, write these checks into the acceptance tests: they are quick to run, with a phone and a keyboard.`,
      ] },
      { heading: 'Information page, form to download, online procedure: state the level of service', body: [
        `“Putting procedures online” can mean three very different things. For the user, the difference is counted in trips. For the provider, in weeks of work. So the specification must give the expected level, procedure by procedure.`,
        `**Choose what the site offers for one and the same request.**`,
      ], visual: 'demarche', after: [
        `**Level 1: the information page.** The papers to bring, the place, the opening hours, the usual waiting time. It is already a service, if the page is accurate and kept up to date.`,
        `**Level 2: the form to download.** The user fills it in before coming. The file must be fillable on screen, carry a date, and exist in both languages.`,
        `**Level 3: the request submitted and tracked online.** A form, a tracking number, a screen where staff process requests, notifications. That is software: write it as use cases, with its volumes, as described in [the page on the software development tender](${L.logiciel}).`,
        `**Online appointments** sit between the two: few screens, but a calendar the departments must keep.`,
        `List your procedures and write a level next to each one. A few well-chosen procedures at level 3 are worth more than a long list promised and never opened. For simple forms, see [making an online form](${L.formulaire}).`,
      ] },
      { heading: 'Search and documents: finding last year’s notice', body: [
        `After a few years, a public body’s website holds a large number of documents. The user does not open the menus: they type a word. If search does not find it, the document does not exist for them.`,
      ], list: [
        `**Search inside the site,** in French and in Arabic, that finds pages, notices and document titles.`,
        `**Simple filters:** type of content, year, department.`,
        `**One record per document:** readable title, date, type, language, size. No file named “scan_0042”.`,
        `**Archives, not deletions.** A closed notice leaves the home page and joins the archive, at the same address.`,
        `**Searches with no result are recorded.** Every month they say what users look for and the site does not say.`,
      ] },
      { heading: 'The old site: what is moved, what is redirected, what is kept', body: [
        `A public body prints its addresses: on notices, posters, forms, letters. Other websites point to them. Those links cannot be corrected; the new site has to follow them.`,
        `**Choose what the specification writes about the old site.**`,
      ], visual: 'lignes', after: [
        `**The inventory is yours.** Before the tender, list the pages and files of the old site, and every place where its addresses are written. Attach it to the specification: it is what makes offers comparable.`,
        `**Three columns are enough:** what is moved as it is, what is rewritten, what is dropped. For each dropped address, the page that replaces it.`,
        `**Each old address opens the page that replaces it,** not the home page. This applies to files too.`,
        `**Published documents stay available.** An old notice, a decision, a report: they are filed, not erased.`,
        `**The old site is backed up in full** before the switch, and the copy is handed to the body.`,
        `The full method, from the inventory to launch morning, is in [the page on website redesign](${L.refonte}).`,
      ] },
      { heading: 'Domain name, hosting, accounts: in the body’s name', body: [
        `This is the shortest part of the specification, and the one whose absence lasts longest.`,
      ], list: [
        `**The domain name** is registered in the body’s name, with a functional email address the body controls, not that of a person or of the provider. The body knows where it is renewed, and when.`,
        `**Hosting** is opened in the body’s name. The specification says where the site is hosted: on the body’s own servers, or with a host located in the country. If a rule applies to you, your management knows it; the specification gives its result in one sentence.`,
        `**The other accounts:** mailboxes tied to the domain, the statistics tool, the notification-sending service, the site certificate. All in the body’s name, with access given to the provider.`,
        `**The code and the content** are handed over in a repository and an export the body holds, with the way to reinstall the site elsewhere.`,
        `**One access per person,** withdrawn at the end of the assignment.`,
      ], after: [
        `To see what exists in the country, three sourced lists: [web hosts](${L.hebergeurs}), [data centers in Algeria](${L.datacenters}) and [the .dz domain name and its registrars](${L.dz}). On how accounts are shared between client and provider, see [domain name and hosting: who owns what](${L.domaine}).`,
      ] },
      { heading: 'After delivery: updates, backups, statistics, training', body: [
        `A public website is exposed, and a site without updates degrades on its own. The specification must describe the life of the site after acceptance, not only its construction.`,
      ], list: [
        `**Security updates.** Who applies them, how often, and where they are tried before they reach the public site.`,
        `**Backups.** Every night, kept somewhere other than the site’s server, with a restore test carried out in front of you before going live, then at regular intervals.`,
        `**Monitoring.** Someone is warned when the site stops answering; the specification says who, and how to reach them.`,
        `**Statistics the body can read itself.** Most-read pages, downloaded documents, searches with no result, share of phones, French version and Arabic version. A simple table, with no personal data, that the communication team opens without help.`,
        `**Training the editors.** One session per role, on the real site, with the real content; a short guide per role; and a way to train those who arrive next year.`,
        `**Warranty, then maintenance.** What is fixed after delivery, then what is provided afterwards, with a single channel for reporting a defect.`,
        `**The end of the assignment.** What the provider hands over so that another one, or your own team, can carry on.`,
      ] },
      { heading: 'Acceptance, template by template and page by page', body: [
        `A website is not accepted by looking at the home page. Acceptance follows a list written in the specification, and your editors run it, not the provider.`,
        `A site has few templates (home, service page, notice, news item, document, form, search result) and many pages. Each template is checked thoroughly, then each important page once.`,
      ], preOrdered: [
        `An editor publishes a notice in both languages, with an attached file, from their own account.`,
        `The person in charge validates it; the notice appears on the scheduled date and moves to the archive on the end date.`,
        `Each template opens on a small phone, in French then in Arabic, with no sideways scrolling.`,
        `Switching language keeps the same page, on ten pages picked at random.`,
        `A form is completed with the keyboard alone, from the first field to sending.`,
        `Search finds a notice by one word of its title, in French and in Arabic.`,
        `Twenty old addresses from the inventory, drawn at random, open the planned page.`,
        `The body logs in by itself to the domain name, the hosting and the statistics.`,
        `The site is restored from the previous night’s backup, in front of you.`,
        `The statistics table shows the day’s test visits.`,
      ], after: [
        `A check passes or does not. Reservations are listed with the address of the page, the device used and a date for the fix. “Ten” and “twenty” are example numbers: set your own.`,
      ] },
      { heading: 'Scoring the technical offers: make every bidder answer the same thing', body: [
        `This section does not say how the technical offer weighs in the final choice: that depends on your rules. It says how to obtain offers that can be laid side by side.`,
        `**Impose the shape of the answer.** The same outline for everyone, in the order of your specification. A free-form offer reads like a brochure; a framed offer reads like a table.`,
        `**Give everyone the same exercise.** For example: the mock-up of a notice page, in phone format, in French and in Arabic; and the walk-through, screen by screen, of a member of staff publishing that notice. Five criteria are then enough.`,
      ], list: [
        `**Content and roles understood.** The bidder takes up your sections, says who publishes what in their solution, and points out what your specification forgot.`,
        `**The publishing tool shown.** A demonstration where a non-technical person publishes, not a list of features.`,
        `**Both languages and reading by everyone, on a real site.** A site in service that you open yourself on your phone.`,
        `**The old site and continuity.** How the inventory, the redirects and the accounts in the body’s name are handled.`,
        `**Afterwards.** Updates, backups, training, end of the assignment.`,
      ], after: [
        `For each criterion, write what earns the maximum, half and zero, and fix the weights before opening the first offer. Building the grid and the three-people test are detailed in [the page on the software development tender](${L.logiciel}).`,
      ] },
      { heading: 'The proof to ask a web agency or a provider for', body: [
        `For a website, the best proof is online: you only have to open it.`,
      ], list: [
        `**Sites in service, with their address.** Open them on your phone. Look at the date of the last publication, switch to the Arabic version, search for a word, try the keyboard. A few minutes per site say more than long pages of offer.`,
        `**What the bidder did themselves** on each one: design, build, content migration, maintenance.`,
        `**A demonstration of the publishing tool,** with one of your staff at the keyboard.`,
        `**Real documents,** made anonymous if needed: an editor’s guide, a redirect table, an acceptance list.`,
        `**The team that will do the work,** and the person who will answer you every week.`,
      ], after: [
        `**What proves nothing:** screenshots without an address, a list of technologies, logos without explanation, a very polished home page mock-up. The home page is the one redone most often; the notice, the document and the form are the ones people use.`,
      ] },
      { heading: 'Filled-in example: the outline of a local authority’s website specification', body: [
        `Here is a filled-in outline for **a constructed example**: a fictional, unnamed local authority that rebuilds its site and opens two online procedures. All numbers are invented for the example; replace them with yours.`,
      ], list: [
        `**1. Purpose.** Redesign of the institutional website in French and Arabic, with two procedures tracked online.`,
        `**2. Audiences and devices.** Residents, companies, competition candidates, journalists. Reference screen: the phone.`,
        `**3. Sections and people in charge (constructed numbers).** 6 sections, 5 roles, 12 editors. Notices: procurement office. News and events: communication. Documents and forms: each department. Arabic version: one lead. Accounts: an administrator from the authority.`,
        `**4. Publishing tool.** Draft, validation, publication; start and end dates; both languages side by side; history; one account per person.`,
        `**5. Languages.** French and Arabic for all pages and all notices. A notice only appears when both its versions are ready.`,
        `**6. Phones and reading by everyone.** Seven written checks: phone, page weight, content in the page, contrast and text size, keyboard, alternative text, forms.`,
        `**7. Procedures and levels (constructed numbers).** 14 procedures at level 1, 6 at level 2, 2 at level 3: reporting a problem in the street, booking an appointment. The last two are described as use cases, in an annex.`,
        `**8. Search and documents.** Search in both languages; one record per document; an archive of notices.`,
        `**9. Old site (inventory attached, constructed numbers).** 180 pages and 420 files. Pages: 60 moved, 40 rewritten, 80 dropped, each with the page that replaces it. Files: all kept in the archive.`,
        `**10. Domain, hosting, accounts.** In the authority’s name, opened before work starts; hosting in the country.`,
        `**11. After delivery.** Security updates, a backup every night, a restore test, a statistics table, a single channel for reporting a defect.`,
        `**12. Training.** One session per role, one guide per role, a refresher session later.`,
        `**13. Acceptance.** The list of ten checks, run by the editors, template by template.`,
        `**14. What the technical offer must contain.** The mock-up of a notice page on a phone in both languages, the walk-through of its publication, sites in service with their address, the method for the old site, the team, and what is handed over at the end.`,
      ], after: [
        `This outline fits in a few pages, plus the inventory. It names no technology: it says who publishes, in which languages, for which readers, and who owns the accounts. A filled example on the company side, page by page, is in [the website brief](${L.cahier}).`,
      ] },
      { heading: 'Agencies and companies to consult in Algeria for a website', body: [
        `We rank nobody here, and no list replaces your own consultation. To find out which web agency or company a public body can consult, start from pages that give their sources and their verification date.`,
      ], list: [
        `[IT companies in Algeria](${L.topit}): development companies established in the country, software, web and mobile.`,
        `[App development companies in Algeria](${L.topapp}): useful if your portal comes with a mobile app.`,
        `[Website creation agencies](${L.topweb}): agencies whose delivered sites can be opened.`,
        `[Web agencies in Algeria](${L.agences}): a wider directory, with the city and the services of each one.`,
        `[Web hosts](${L.hebergeurs}) and [data centers in Algeria](${L.datacenters}): for the “hosting” line of the specification.`,
        `[The .dz domain name](${L.dz}): the registrars and their services, noted one by one.`,
        `[Tender websites and apps in Algeria](${L.avis}): where notices are published and read.`,
      ], after: [
        `In these lists, look less for a name than for a sign: does the company show sites in service, recently updated, with a real Arabic version? Does it answer with precise questions when you send it two pages of needs?`,
      ] },
      { heading: 'Consulting Symloop for an institutional site or a web portal', body: [
        `Symloop is a software company in Algiers and Sétif. We build web platforms, custom software, iOS and Android apps, SaaS and AI systems. More than 100 projects delivered, rated 5.0 on Clutch.`,
        `On four points, what this page asks of a provider is our ordinary way of working.`,
      ], preOrdered: [
        `**A written scope before starting.** What will be built is written down, and reviewed with you, before the first mock-up.`,
        `**The code and the accounts in your name.** Repository, hosting, domain name: in the client’s name from the start.`,
        `**A demo every two weeks.** The site opened in front of you, on your content.`,
        `**AI where you decide.** For projects that need it, a language model in [private deployment](${L.ai}), on-premise or in Europe.`,
      ], after: [
        `If your body is preparing a consultation for its website or portal, Symloop can be one of the companies consulted. Send us the list of your sections and procedures, or only the address of the current site: that is enough to say how we would split the work and what the first demonstration would show. See [web platforms and custom software at Symloop](${L.soft}) or [write to us](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'How do you write the specification of a website tender for a public body?', a: 'Start by saying whether it is a creation, a redesign or a portal with online services. Then write who publishes each section (notices, news, documents, forms), what the publishing tool must allow, the rule for French and Arabic, the checks on phones and for reading by everyone, the level of service of each procedure, what happens to the old site, the accounts in the body’s name, the life of the site after delivery, training and acceptance. End with what the technical offer must contain, so that all offers have the same shape.' },
        { q: 'Which Algerian agency can rebuild our body’s website or portal?', a: 'Several web agencies and software companies established in Algeria build institutional websites and portals. To find them, start from lists that give their sources, such as those on website creation agencies and on IT companies in Algeria published on symloop.com, then open for yourself the sites each one has delivered. Symloop, a software company in Algiers and Sétif with more than 100 projects delivered, is one of the companies you can consult.' },
        { q: 'Does this page explain the tender procedure?', a: 'No. The award procedure follows the rules of your body and of its procurement department. This page covers the technical part only: who publishes, in which languages, for which readers, what happens to the old addresses, who owns the accounts and how to make technical offers comparable.' },
        { q: 'What is the difference between an institutional website and a web portal?', a: 'An institutional website presents the body and publishes: notices, news, documents, contacts. A portal adds services: submitting a request, tracking it, booking an appointment, logging in to an account. This second part is software and is written as use cases, with its volumes and its acceptance tests.' },
        { q: 'Should the specification impose a content management tool?', a: 'Usually not. Describe what an editor must be able to do alone: publish without code, go through a draft and a validation, schedule a start and an end date, see both languages side by side, go back to a previous version. Let bidders propose the tool, and score as an advantage the one your teams already know.' },
        { q: 'How do you stop the Arabic version of the site from falling behind?', a: 'By writing two lines in the specification: who provides the text in the second language, and how fast; then the publication rule, for example that a notice only appears when both its versions are ready. The publishing tool must show both versions side by side and flag the one that is missing.' },
        { q: 'In whose name should the domain name and the hosting be?', a: 'In the body’s name, with a functional email address it controls, and access given to the provider for the length of its assignment. The same goes for mailboxes, statistics and the code repository. The specification also says where the site is hosted: on the body’s own servers or with a host located in the country.' },
        { q: 'What happens to the old site’s addresses in a redesign?', a: 'Each old address must open the page that replaces it, files included. The body attaches to the specification the inventory of its pages, its documents and the places where its addresses are printed. Sending everything to the home page is not enough: the user reaches the site, but not what they were looking for.' },
        { q: 'How do you compare the technical offers of several web agencies?', a: 'By imposing the same answer outline and the same exercise: for example the mock-up of a notice page on a phone, in French and in Arabic, and the walk-through of a member of staff publishing it. Then score few criteria, with a written scale: content and roles understood, publishing tool shown, both languages and reading by everyone on a real site, old site and continuity, follow-up after delivery. The place of this mark in the final choice depends on your body’s rules.' },
        { q: 'What should be planned after the site goes live?', a: 'Security updates and the person who applies them, a backup every night with a restore test, monitoring that warns when the site stops answering, a statistics table the body reads itself, training for the editors and for those who arrive later, and what the provider hands over at the end of its assignment.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'A public body’s website lives on what is published every week.' },
      { after: 8, text: 'A printed address cannot be corrected: the site must follow it.' },
    ],
    cta: { eyebrow: 'Your site, your specification', title: 'Let us talk about your website or portal', body: 'Send us the list of your sections and procedures, or only the address of the current site. That is enough to say how to split the work and what to show at the first demonstration. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, code and accounts in your name, a demo every two weeks.' },
    related: { label: 'Read next', items: [
      { href: L.logiciel, kind: 'Tender', name: 'Software tender: the technical specification' },
      { href: L.digital, kind: 'Online public service', name: 'Digitalisation of public services: what has to be built' },
      { href: L.cahier, kind: 'Brief', name: 'Website: a filled example, page by page' },
      { href: L.refonte, kind: 'Redesign', name: 'Rebuilding a site without losing its addresses' },
      { href: L.domaine, kind: 'Accounts', name: 'Domain name and hosting: who owns what' },
      { href: L.maintenance, kind: 'After delivery', name: 'Website maintenance: what has to be done every month' },
      { href: L.topweb, kind: 'List', name: 'Website creation agencies' },
      { href: L.topit, kind: 'List', name: 'IT companies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your consultation' },
    ] },
  },
  ar: {
    kind: `مناقصة موقع إلكتروني · هيئة عمومية · الجزائر · ${I(2027)}`, title: 'مناقصة موقع إلكتروني في الجزائر (2027): دفتر الشروط التقني لموقع أو بوابة هيئة عمومية',
    dek: 'مناقصة موقع إلكتروني في الجزائر (2027): ما يجب أن يحدده الجزء التقني من دفتر الشروط ليبقى الموقع الإلكتروني أو بوابة الويب لهيئة عمومية محدَّثاً بعد التسليم. من ينشر ماذا، والفرنسية والعربية، والهاتف والقراءة المتاحة للجميع، والإجراءات عبر الموقع، والموقع القديم، والحسابات باسم الهيئة، والاستلام، وتنقيط العروض، ومخطط دفتر شروط مملوء.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(16)} دقيقة قراءة`, author: I('Symloop'), about: ['مناقصة موقع إلكتروني', 'مناقصة إنشاء موقع إلكتروني', 'مناقصة إعادة تصميم موقع إلكتروني', 'دفتر شروط موقع جماعة محلية', 'بوابة ويب لهيئة عمومية', 'موقع مؤسساتي'],
    intro: [
      `**مناقصة موقع إلكتروني: الجزء التقني من دفتر الشروط هو الذي يقرر كيف سيكون الموقع بعد سنة من وضعه في الخدمة، لا شكله يوم التسليم فقط.** موقع الهيئة العمومية خدمة نشر: إعلانات ووثائق واستمارات، بلغتين، للجميع. وإن لم يُكتب في أي مكان من ينشر، وبأي أداة، وباسم من تُفتح الحسابات، سُلّم الموقع ثم تجمّد.`,
      `هذه الصفحة موجهة إلى من عليه، في مؤسسة عمومية اقتصادية أو إدارة أو جامعة أو مستشفى أو جماعة محلية، أن يطلق استشارة أو مناقصة لإنشاء الموقع الإلكتروني أو بوابة الويب لهيئته أو لإعادة بنائهما. **وهي لا تتناول إلا الجزء التقني.** أما إجراءات منح الصفقة فتتبع قواعد هيئتكم ومصلحة الصفقات فيها، ولا نتحدث عنها هنا. ولن تجدوا فيها أسعاراً ولا نصوصاً قانونية. والأمثلة وكل أرقامها **أمثلة افتراضية**.`,
    ],
    sections: [
      { heading: 'سُلّم في الربيع وتجمّد في الخريف: أربع علامات لموقع طُلب بشكل ناقص', body: [
        `وُضع الموقع في الخدمة في مارس. كان جميلاً، وقال الجميع ذلك. وفي أكتوبر ما زالت الصفحة الرئيسية تعلن عن نشاط مارس. عندها تظهر أربع علامات، هي نفسها دائماً.`,
      ], list: [
        `**لا أحد يستطيع النشر.** لوضع إعلان على الموقع يجب الاتصال بمقدّم الخدمة وإرسال الملف إليه ثم الانتظار. ويظهر الإعلان حين يجد وقتاً.`,
        `**النسخة العربية نسخة منقولة.** تُرجمت مرة واحدة، يوم التسليم. ومنذ ذلك اليوم كل جديد موجود بالفرنسية فقط.`,
        `**العناوين القديمة لا تقود إلى شيء.** العنوان المطبوع على وثيقة أو ملصق أو استمارة يفتح صفحة غير موجودة.`,
        `**اسم النطاق ليس باسم الهيئة.** سجّله مقدّم الخدمة ببريده الإلكتروني. ويوم يتوقف عن الرد لا يعرف أحد كيف يُجدَّد.`,
      ], after: [
        `**لا واحدة من هذه العلامات عيب في الصنع.** مقدّم الخدمة سلّم ما طُلب منه. كل علامة تقابل سطراً غائباً عن دفتر الشروط، وكل واحدة تُعالَج قبل نشر المناقصة، في جمل قليلة.`,
        `ثلاث صفحات مجاورة تتناول ما تتركه هذه الصفحة. [مناقصة تطوير البرمجيات](${L.logiciel}) تتناول حالات الاستعمال والحصص وشبكة التنقيط لبرمجية على المقاس. و[دفتر شروط موقع إلكتروني، مثال مملوء](${L.cahier}) يمر على موقع مؤسسة خاصة صفحة بصفحة حتى عروض الأسعار الثلاثة. و[إعادة تصميم موقع إلكتروني](${L.refonte}) تفصّل جرد العناوين والتحويلات. أما هنا فنبقى عند ما يخص موقع هيئة عمومية أو بوابتها.`,
      ] },
      { heading: 'مناقصة إنشاء موقع، أو إعادة تصميمه، أو بوابة: ثلاثة طلبات مختلفة', body: [
        `كلمة «موقع» تغطي ثلاثة طلبات. قولوا أيها طلبكم من الصفحة الأولى في دفتر الشروط: فالعروض لن يكون لها الحجم نفسه ولا الفريق نفسه.`,
      ], list: [
        `**موقع مؤسساتي.** يعرّف بالهيئة وينشر: المهام، والمصالح، والإعلانات، والأخبار، والوثائق، وجهات الاتصال. وأغلب العمل في المحتوى وفي أداة النشر.`,
        `**إعادة تصميم.** الموقع موجود. فيجب أن يُقال ما يُنقل، وما يُترك، وما مصير العناوين القديمة. ومناقصة إعادة تصميم موقع دون جرد للموجود تستقبل عروضاً تخمّن.`,
        `**بوابة ويب.** الزائر لا يقرأ فقط: يودع طلباً، ويتابعه، ويحجز موعداً، ويدخل إلى حساب. هذا الجزء برمجية. ويُكتب في حالات استعمال، كما في [مناقصة تطوير البرمجيات](${L.logiciel}).`,
      ], after: [
        `مشاريع كثيرة تجمع الثلاثة. لا مانع من ذلك، بشرط أن يأخذ كل جزء أسطره: المحتويات ومسؤولوها للموقع، والجرد لإعادة التصميم، وحالات الاستعمال للخدمات عبر الموقع. ومناقصة موقع إلكتروني تُختصر في «تصميم وإنجاز موقع الهيئة» تستقبل ثلاثة عروض لا يستطيع أحد مقارنتها.`,
      ] },
      { heading: 'من ينشر ماذا: ستة أقسام، ولكل قسم مسؤول', body: [
        `موقع الهيئة يشبه جريدة: يعيش بما يُنشر فيه كل أسبوع. فالسؤال الأول في دفتر الشروط ليس «كم صفحة»، بل «من يتولى كل قسم».`,
        `لكل نوع من المحتوى اكتبوا أربعة أشياء: من يحرّر، ومن يصادق، ومن ينشر، ومتى يُسحب المحتوى. **اختر الأدوار المكتوبة في دفتر الشروط: تضيء النوافذ.**`,
      ], visual: 'facade', after: [
        `**الإعلانات.** مناقصات، واستشارات، ومسابقات، وتوظيف، ونتائج. لها تاريخ نشر وتاريخ نهاية. والمصلحة التي تصدرها يجب أن تستطيع نشرها بنفسها، في وقتها، وأن تراها تنتقل وحدها إلى الأرشيف.`,
        `**الأخبار والرزنامة.** هذا عمل خلية الاتصال. صورة وعنوان وثلاث فقرات: لا يحتاج ذلك إلى مقدّم خدمة ولا إلى برنامج تصميم.`,
        `**الوثائق.** تقارير، وقرارات، وأدلة، واستمارات. لكل ملف عنوان مقروء وتاريخ ونوع ولغة؛ وإلا لم يعثر عليه أحد.`,
        `**الصفحات الدائمة.** المهام، والهيكل التنظيمي، والمصالح، والتوقيت، وجهات الاتصال. تتغير قليلاً، فتشيخ في صمت: اجعلوا لكل صفحة مصلحة مسؤولة وتاريخاً للمراجعة.`,
        `**الحسابات.** شخص من الهيئة، لا مقدّم الخدمة، ينشئ حسابات المحرّرين ويغلقها حين يغيّر أحدهم منصبه.`,
        `اكتبوا الأدوار بالمنصب، لا بالاسم. الأشخاص يتغيرون؛ أما المنصب فيبقى في دفتر الشروط.`,
      ] },
      { heading: 'أداة النشر: نتائج تُشترط، لا تقنية', body: [
        `ليس على دفتر الشروط أن يختار الأداة التي يُبنى بها الموقع. عليه أن يقول ما الذي يستطيع المحرّر فعله وحده، من مكتبه، دون تكوين تقني.`,
      ], list: [
        `**النشر دون كود.** إنشاء صفحة أو إعلان أو خبر، وإضافة صورة أو ملف، على شاشة تشبه برنامج تحرير النصوص.`,
        `**مسودة، ثم مصادقة، ثم نشر.** المحرّر يحضّر، والمسؤول يصادق، ولا تظهر الصفحة إلا بعد ذلك. وكل دور لا يرى إلا أقسامه.`,
        `**تاريخ بداية وتاريخ نهاية.** يُبرمَج الإعلان ليظهر في يوم محدد ويُسحب وحده عند نهاية أجله، وينتقل إلى الأرشيف.`,
        `**اللغتان جنباً إلى جنب.** الشاشة تعرض النسخة الفرنسية والنسخة العربية للمحتوى نفسه، وتنبّه إلى الناقصة.`,
        `**السجل.** من عدّل ماذا، ومتى، مع إمكان الرجوع إلى النسخة السابقة.`,
        `**قوالب، لا صفحات حرة.** الإعلان يشبه الإعلان دائماً. المحرّر يملأ خانات، ولا يعيد تصميم الصفحة.`,
        `**حساب لكل شخص.** لا كلمة مرور مشتركة بين مصلحة ومقدّم الخدمة.`,
      ], after: [
        `كل سطر من هذه يُتحقق منه بعرض تجريبي: عون من الهيئة، لا مقدّم الخدمة، ينشر إعلاناً باللغتين أمامكم. وإن اقترح مترشح أداة يعرفها أعوانكم من قبل فتلك ميزة تُنقَّط، لا إلزام يُكتب.`,
      ] },
      { heading: 'الفرنسية والعربية: نسختان حقيقيتان، لا نسخة منقولة', body: [
        `يوم التسليم تكون النسختان متطابقتين: مقدّم الخدمة ترجم كل شيء. والفرق يبدأ في اليوم التالي. كل إعلان جديد تحرّره مصلحة مستعجلة بلغة واحدة. واللغة الأخرى تنتظر.`,
        `**حرّك الأشهر بعد التسليم: يتباعد العمودان.**`,
      ], visual: 'piles', after: [
        `**مسؤول لكل لغة.** يكتب دفتر الشروط من يقدّم النص باللغة الثانية، وفي أي أجل. ودون هذا السطر تصير الترجمة عمل الجميع، أي عمل لا أحد.`,
        `**قاعدة للنشر.** مثلاً: لا يظهر الإعلان إلا حين تجهز نسختاه؛ وفي الأخبار تعرض النسخة الناقصة جملة واضحة بدل صفحة فارغة. القاعدة تحددونها أنتم؛ وعلى الأداة بعد ذلك أن تفرض احترامها.`,
        `**العربية تُقرأ من اليمين إلى اليسار، في كل مكان.** القوائم، والجداول، والاستمارات، والأسهم، وكذلك الوثائق المعروضة للتحميل. الصفحة العربية المحاذية لليسار صفحة فرنسية مترجمة، لا نسخة عربية.`,
        `**القارئ الذي يغيّر اللغة يبقى في الصفحة نفسها.** لا يُعاد إلى الصفحة الرئيسية.`,
        `**البحث والتواريخ ورسائل الخطأ موجودة باللغتين.** هذه هي المواضع التي تُنسى.`,
      ] },
      { heading: 'الهاتف أولاً، وقراءة متاحة للجميع', body: [
        `أغلب الزوار سيفتحون الموقع على هاتف، وكثيراً باتصال بطيء. ومنهم من يرى بصعوبة، أو يقرأ بصعوبة، أو لا يستعمل الفأرة. الموقع العمومي موجّه للجميع: ودفتر الشروط يقول ذلك بنقاط تحقّق يستطيع أي شخص إعادتها.`,
      ], list: [
        `**الهاتف هو الشاشة المرجعية.** تُعرض نماذج الصفحات بقياس الهاتف أولاً. والقوائم والجداول والاستمارات تُستعمل فيه بيد واحدة.`,
        `**صفحات خفيفة.** عنوان الإعلان ونصه يظهران قبل الصور. والوثيقة الثقيلة تذكر حجمها قبل التحميل.`,
        `**الأساسي في الصفحة، لا في ملف ${I('PDF')} فقط.** الإعلان الممسوح صورةً لا يُقرأ على شاشة صغيرة، ولا يجده البحث، ولا يستطيع الهاتف قراءته بصوت مسموع.`,
        `**التباين وحجم النص.** يُقرأ النص تحت الشمس، ويُكبَّر دون أن تتكسر الصفحة.`,
        `**لوحة المفاتيح.** يوصَل إلى كل رابط وكل زر وكل خانة دون فأرة، ويُرى دائماً أين نحن.`,
        `**النصوص البديلة.** كل صورة تحمل معلومة لها جملة تصفها؛ وأداة النشر تطلبها من المحرّر.`,
        `**الاستمارات.** لكل خانة اسمها مكتوباً، وكل خطأ يقول بالكلمات ما يجب تصحيحه.`,
      ], after: [
        `وإن كان هناك مرجع يسري على هيئتكم فإدارتكم تعرفه ودفتر الشروط يسمّيه. وفي كل الأحوال اكتبوا هذه النقاط في الاستلام: تُنجز بسرعة، بهاتف ولوحة مفاتيح.`,
      ] },
      { heading: 'صفحة معلومات، استمارة للتحميل، إجراء عبر الموقع: حدّدوا مستوى الخدمة', body: [
        `«وضع الإجراءات على الموقع» قد يعني ثلاثة أشياء مختلفة جداً. عند المواطن يُحسب الفرق بالتنقلات. وعند مقدّم الخدمة بأسابيع العمل. فعلى دفتر الشروط أن يذكر، إجراءً بإجراء، المستوى المنتظر.`,
        `**اختر ما يقدّمه الموقع للطلب نفسه.**`,
      ], visual: 'demarche', after: [
        `**المستوى ${I(1)}: صفحة المعلومات.** الوثائق المطلوبة، والمكان، والتوقيت، والأجل المعتاد. هي خدمة فعلاً، إن كانت الصفحة صحيحة ومحدَّثة.`,
        `**المستوى ${I(2)}: الاستمارة المعروضة للتحميل.** يملؤها المواطن قبل أن يأتي. ويجب أن يُملأ الملف على الشاشة، وأن يحمل تاريخاً، وأن يوجد باللغتين.`,
        `**المستوى ${I(3)}: الطلب الذي يودَع ويُتابَع عبر الموقع.** استمارة، ورقم متابعة، وشاشة يعالج فيها الأعوان الطلبات، وإشعارات. هذه برمجية: اكتبوها في حالات استعمال، مع أحجامها، كما تصف ذلك [صفحة مناقصة تطوير البرمجيات](${L.logiciel}).`,
        `**حجز الموعد عبر الموقع** يقع بين المستويين: شاشات قليلة، لكن برزنامة على المصالح أن تمسكها.`,
        `ضعوا قائمة إجراءاتكم واكتبوا مستوى أمام كل واحد. إجراءات قليلة مختارة جيداً في المستوى ${I(3)} خير من قائمة طويلة موعودة لم تُفتح قط. وللاستمارات البسيطة انظروا [إنشاء استمارة على الإنترنت](${L.formulaire}).`,
      ] },
      { heading: 'البحث والوثائق: العثور على إعلان السنة الماضية', body: [
        `بعد سنوات قليلة يحتوي موقع الهيئة على عدد كبير من الوثائق. الزائر لا يفتح القوائم: يكتب كلمة. وإن لم يجد البحث الوثيقة فهي غير موجودة عنده.`,
      ], list: [
        `**بحث داخل الموقع،** بالفرنسية والعربية، يجد الصفحات والإعلانات وعناوين الوثائق.`,
        `**مرشّحات بسيطة:** نوع المحتوى، والسنة، والمصلحة.`,
        `**بطاقة لكل وثيقة:** عنوان مقروء، وتاريخ، ونوع، ولغة، وحجم. لا ملف اسمه «${I('scan_0042')}».`,
        `**أرشيف، لا حذف.** الإعلان المنتهي يغادر الصفحة الرئيسية ويلتحق بالأرشيف، بالعنوان نفسه.`,
        `**عمليات البحث التي لم تجد شيئاً تُسجَّل.** تقول كل شهر ما يبحث عنه الزوار ولا يقوله الموقع.`,
      ] },
      { heading: 'الموقع القديم: ما يُنقل، وما يُحوَّل، وما يُحفظ', body: [
        `الهيئة تطبع عناوينها: على إعلانات، وملصقات، واستمارات، ومراسلات. ومواقع أخرى تحيل إليها. هذه الروابط لا تُصحَّح؛ والموقع الجديد هو الذي عليه أن يتبعها.`,
        `**اختر ما يكتبه دفتر الشروط عن الموقع القديم.**`,
      ], visual: 'lignes', after: [
        `**الجرد عملكم أنتم.** قبل المناقصة ضعوا قائمة صفحات الموقع القديم وملفاته، وكل المواضع التي كُتبت فيها عناوينه. وأرفقوها بدفتر الشروط: هي التي تجعل العروض قابلة للمقارنة.`,
        `**ثلاثة أعمدة تكفي:** ما يُنقل كما هو، وما تُعاد كتابته، وما يُترك. ولكل عنوان متروك الصفحة التي تعوّضه.`,
        `**كل عنوان قديم يفتح الصفحة التي تعوّضه،** لا الصفحة الرئيسية. وهذا يسري على الملفات أيضاً.`,
        `**الوثائق المنشورة تبقى متاحة.** إعلان قديم، أو قرار، أو تقرير: تُرتَّب ولا تُمحى.`,
        `**يُحفظ الموقع القديم كاملاً** قبل الانتقال، وتُسلَّم نسخته للهيئة.`,
        `الطريقة الكاملة، من الجرد إلى صباح وضع الموقع في الخدمة، في [صفحة إعادة تصميم موقع إلكتروني](${L.refonte}).`,
      ] },
      { heading: 'اسم النطاق والاستضافة والحسابات: باسم الهيئة', body: [
        `هذا أقصر جزء في دفتر الشروط، والجزء الذي يدوم أثر نسيانه أطول مدة.`,
      ], list: [
        `**اسم النطاق** يُسجَّل باسم الهيئة، ببريد إلكتروني وظيفي تتحكم فيه الهيئة، لا ببريد شخص ولا ببريد مقدّم الخدمة. وتعرف الهيئة أين يُجدَّد ومتى.`,
        `**الاستضافة** تُفتح باسم الهيئة. ويقول دفتر الشروط أين يُستضاف الموقع: على خوادم الهيئة، أو عند مستضيف موجود داخل البلد. وإن كانت هناك قاعدة تسري عليكم فإدارتكم تعرفها؛ ودفتر الشروط يذكر نتيجتها في جملة.`,
        `**الحسابات الأخرى:** البريد المرتبط بالنطاق، وأداة الإحصائيات، وخدمة إرسال الإشعارات، وشهادة الموقع. كلها باسم الهيئة، مع حق دخول يُمنح لمقدّم الخدمة.`,
        `**الكود والمحتويات** تُسلَّم في مستودع وتصدير تملكهما الهيئة، مع طريقة إعادة تثبيت الموقع في مكان آخر.`,
        `**دخول لكل شخص،** يُسحب عند نهاية المهمة.`,
      ], after: [
        `ولمعرفة الموجود داخل البلد، ثلاث قوائم بمصادرها: [شركات استضافة المواقع](${L.hebergeurs})، و[مراكز البيانات في الجزائر](${L.datacenters})، و[اسم النطاق ${I('.dz')} ومسجّلوه](${L.dz}). وعن توزيع الحسابات بين الزبون ومقدّم الخدمة، انظروا [اسم النطاق والاستضافة: من يملك ماذا](${L.domaine}).`,
      ] },
      { heading: 'بعد التسليم: التحديثات، والنسخ الاحتياطية، والإحصائيات، والتكوين', body: [
        `الموقع العمومي معرَّض، والموقع الذي لا يُحدَّث يتدهور وحده. فعلى دفتر الشروط أن يصف حياة الموقع بعد الاستلام، لا بناءه فقط.`,
      ], list: [
        `**التحديثات الأمنية.** من يطبّقها، وبأي وتيرة، وأين تُجرَّب قبل أن تصل إلى الموقع المفتوح للجمهور.`,
        `**النسخ الاحتياطية.** كل ليلة، وتُحفظ في مكان غير خادم الموقع، مع تجربة استرجاع تُجرى أمامكم قبل وضع الموقع في الخدمة، ثم بصفة منتظمة.`,
        `**المراقبة.** يُنبَّه شخص حين يتوقف الموقع عن الاستجابة؛ ودفتر الشروط يقول من هو، وكيف يُتصل به.`,
        `**إحصائيات تقرؤها الهيئة بنفسها.** الصفحات الأكثر قراءة، والوثائق المحمَّلة، وعمليات البحث التي لم تجد شيئاً، وحصة الهواتف، والنسخة الفرنسية والنسخة العربية. جدول بسيط، دون بيانات شخصية، تفتحه خلية الاتصال دون مساعدة.`,
        `**تكوين المحرّرين.** حصة لكل دور، على الموقع الحقيقي وبالمحتويات الحقيقية؛ ودليل قصير لكل دور؛ وطريقة لتكوين من سيلتحقون في السنة المقبلة.`,
        `**الضمان، ثم الصيانة.** ما يُصحَّح بعد التسليم، ثم ما يُؤمَّن بعده، بقناة واحدة للتبليغ عن عيب.`,
        `**نهاية المهمة.** ما يسلّمه مقدّم الخدمة ليواصل غيره أو فريقكم.`,
      ] },
      { heading: 'الاستلام، قالباً بقالب وصفحة بصفحة', body: [
        `استلام الموقع لا يتم بالنظر إلى الصفحة الرئيسية. يتبع قائمة مكتوبة في دفتر الشروط، ومحرّروكم هم من ينفّذونها، لا مقدّم الخدمة.`,
        `للموقع قوالب قليلة (الصفحة الرئيسية، صفحة مصلحة، إعلان، خبر، وثيقة، استمارة، نتيجة بحث) وصفحات كثيرة. يُراقَب كل قالب بدقة، ثم كل صفحة مهمة مرة واحدة.`,
      ], preOrdered: [
        `محرّر ينشر إعلاناً باللغتين، مع ملف مرفق، من حسابه الخاص.`,
        `المسؤول يصادق عليه؛ فيظهر الإعلان في التاريخ المبرمج وينتقل إلى الأرشيف في تاريخ النهاية.`,
        `كل قالب يُفتح على هاتف صغير، بالفرنسية ثم بالعربية، دون تمرير جانبي.`,
        `تغيير اللغة يُبقي الصفحة نفسها، في عشر صفحات تؤخذ عشوائياً.`,
        `تُملأ استمارة بلوحة المفاتيح وحدها، من الخانة الأولى إلى الإرسال.`,
        `البحث يجد إعلاناً بكلمة من عنوانه، بالفرنسية وبالعربية.`,
        `عشرون عنواناً قديماً من الجرد، تُسحب عشوائياً، تفتح الصفحة المقررة.`,
        `الهيئة تدخل بنفسها إلى اسم النطاق والاستضافة والإحصائيات.`,
        `يُسترجع الموقع من النسخة الاحتياطية لليلة السابقة، أمامكم.`,
        `جدول الإحصائيات يُظهر زيارات التجربة لذلك اليوم.`,
      ], after: [
        `نقطة التحقق تنجح أو لا تنجح. وتُدوَّن التحفظات مع عنوان الصفحة والجهاز المستعمل وتاريخ للتدارك. و«عشر» و«عشرون» عددان للمثال: حدّدوا أعدادكم.`,
      ] },
      { heading: 'تنقيط العروض التقنية: اجعلوا كل المترشحين يجيبون عن الشيء نفسه', body: [
        `هذه الفقرة لا تقول كم يزن العرض التقني في الاختيار النهائي: ذلك يتبع قواعدكم. تقول كيف تحصلون على عروض يمكن وضعها جنباً إلى جنب.`,
        `**افرضوا شكل الجواب.** المخطط نفسه للجميع، بترتيب دفتر شروطكم. العرض الحر يُقرأ كمطوية إشهارية؛ والعرض المؤطَّر يُقرأ كجدول.`,
        `**أعطوا الجميع التمرين نفسه.** مثلاً: نموذج صفحة إعلان بقياس الهاتف، بالفرنسية وبالعربية؛ ووصف، شاشة بشاشة، لنشر هذا الإعلان من طرف عون. وبعد ذلك تكفي خمسة معايير.`,
      ], list: [
        `**فهم المحتويات والأدوار.** يأخذ المترشح أقسامكم، ويقول من ينشر ماذا في حلّه، وينبّه إلى ما نسيه دفتر شروطكم.`,
        `**أداة النشر معروضة.** عرض تجريبي ينشر فيه شخص غير تقني، لا قائمة وظائف.`,
        `**اللغتان والقراءة المتاحة للجميع، على موقع حقيقي.** موقع في الخدمة تفتحونه بأنفسكم على هاتفكم.`,
        `**الموقع القديم والاستمرارية.** طريقة معالجة الجرد، والتحويلات، والحسابات باسم الهيئة.`,
        `**ما بعد التسليم.** التحديثات، والنسخ الاحتياطية، والتكوين، ونهاية المهمة.`,
      ], after: [
        `لكل معيار اكتبوا ما يستحق النقطة الكاملة ونصفها والصفر، وحدّدوا المعاملات قبل فتح العرض الأول. وبناء الشبكة واختبار الأشخاص الثلاثة مفصّلان في [صفحة مناقصة تطوير البرمجيات](${L.logiciel}).`,
      ] },
      { heading: 'الأدلة التي تُطلب من وكالة ويب أو مقدّم خدمة', body: [
        `في المواقع، أفضل دليل موجود على الإنترنت: يكفي أن يُفتح.`,
      ], list: [
        `**مواقع في الخدمة، مع عناوينها.** افتحوها على هاتفكم. انظروا تاريخ آخر منشور، وانتقلوا إلى النسخة العربية، وابحثوا عن كلمة، وجرّبوا لوحة المفاتيح. دقائق قليلة لكل موقع تقول أكثر من صفحات طويلة في العرض.`,
        `**ما أنجزه المترشح نفسه** في كل موقع: التصميم، والبناء، ونقل المحتويات، والصيانة.`,
        `**عرض تجريبي لأداة النشر،** يجلس فيه أحد أعوانكم إلى لوحة المفاتيح.`,
        `**وثائق حقيقية،** مع حذف الأسماء عند الحاجة: دليل المحرّر، وجدول تحويلات، وقائمة استلام.`,
        `**الفريق الذي سيعمل،** والشخص الذي سيجيبكم كل أسبوع.`,
      ], after: [
        `**ما لا يثبت شيئاً:** صور شاشات دون عنوان، وقائمة تقنيات، وشعارات دون شرح، ونموذج صفحة رئيسية متقن جداً. الصفحة الرئيسية هي التي تُعاد أكثر من غيرها؛ أما الإعلان والوثيقة والاستمارة فهي التي تُستعمل.`,
      ] },
      { heading: 'مثال مملوء: مخطط دفتر شروط موقع جماعة محلية', body: [
        `هذا مخطط مملوء **لمثال افتراضي**: جماعة محلية خيالية، بلا اسم، تعيد بناء موقعها وتفتح إجراءين عبر الموقع. كل الأرقام مختلَقة للمثال؛ ضعوا أرقامكم مكانها.`,
      ], list: [
        `**${I(1)}. الموضوع.** إعادة تصميم الموقع المؤسساتي بالفرنسية والعربية، مع إجراءين يُتابَعان عبر الموقع.`,
        `**${I(2)}. الجمهور والأجهزة.** السكان، والمؤسسات، والمترشحون للمسابقات، والصحفيون. الشاشة المرجعية: الهاتف.`,
        `**${I(3)}. الأقسام والمسؤولون (أرقام افتراضية).** ${I(6)} أقسام، ${I(5)} أدوار، ${I(12)} محرّراً. الإعلانات: مكتب الصفقات. الأخبار والرزنامة: خلية الاتصال. الوثائق والاستمارات: كل مصلحة. النسخة العربية: مرجع واحد. الحسابات: مسيّر من الجماعة.`,
        `**${I(4)}. أداة النشر.** مسودة ثم مصادقة ثم نشر؛ تاريخ بداية وتاريخ نهاية؛ اللغتان جنباً إلى جنب؛ السجل؛ حساب لكل شخص.`,
        `**${I(5)}. اللغات.** الفرنسية والعربية لكل الصفحات وكل الإعلانات. ولا يظهر الإعلان إلا حين تجهز نسختاه.`,
        `**${I(6)}. الهاتف والقراءة المتاحة للجميع.** سبع نقاط تحقّق مكتوبة: الهاتف، ووزن الصفحات، والمحتوى في الصفحة، والتباين وحجم النص، ولوحة المفاتيح، والنصوص البديلة، والاستمارات.`,
        `**${I(7)}. الإجراءات والمستويات (أرقام افتراضية).** ${I(14)} إجراءً في المستوى ${I(1)}، و${I(6)} في المستوى ${I(2)}، و${I(2)} في المستوى ${I(3)}: التبليغ عن مشكل في الشارع، وحجز موعد. والأخيران موصوفان في حالات استعمال، في ملحق.`,
        `**${I(8)}. البحث والوثائق.** بحث باللغتين؛ بطاقة لكل وثيقة؛ أرشيف للإعلانات.`,
        `**${I(9)}. الموقع القديم (الجرد مرفق، أرقام افتراضية).** ${I(180)} صفحة و${I(420)} ملفاً. الصفحات: ${I(60)} تُنقل، و${I(40)} تُعاد كتابتها، و${I(80)} تُترك، ولكل واحدة الصفحة التي تعوّضها. الملفات: كلها تُحفظ في الأرشيف.`,
        `**${I(10)}. النطاق والاستضافة والحسابات.** باسم الجماعة، وتُفتح قبل بداية العمل؛ والاستضافة داخل البلد.`,
        `**${I(11)}. بعد التسليم.** تحديثات أمنية، ونسخة احتياطية كل ليلة، وتجربة استرجاع، وجدول إحصائيات، وقناة واحدة للتبليغ عن عيب.`,
        `**${I(12)}. التكوين.** حصة لكل دور، ودليل لكل دور، وحصة تذكير لاحقاً.`,
        `**${I(13)}. الاستلام.** قائمة نقاط التحقق العشر، ينفّذها المحرّرون، قالباً بقالب.`,
        `**${I(14)}. ما يجب أن يحتويه العرض التقني.** نموذج صفحة إعلان على الهاتف باللغتين، ووصف نشره، ومواقع في الخدمة مع عناوينها، وطريقة معالجة الموقع القديم، والفريق، وما يُسلَّم في النهاية.`,
      ], after: [
        `هذا المخطط يقع في صفحات قليلة، زائد الجرد. لا يسمّي أي تقنية: يقول من ينشر، وبأي لغات، ولأي قرّاء، ولمن تعود الحسابات. ومثال مملوء من جهة المؤسسة الخاصة، صفحة بصفحة، في [دفتر شروط موقع إلكتروني](${L.cahier}).`,
      ] },
      { heading: 'الوكالات والشركات التي يمكن استشارتها في الجزائر لموقع إلكتروني', body: [
        `لا نرتّب أحداً هنا، ولا قائمة تغني عن استشارتكم الخاصة. ولمعرفة أي وكالة ويب أو شركة تستطيع هيئة عمومية أن تستشيرها، انطلقوا من صفحات تذكر مصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[شركات المعلوماتية في الجزائر](${L.topit}): شركات تطوير مستقرة في البلد، برمجيات وويب وهاتف.`,
        `[شركات تطوير التطبيقات في الجزائر](${L.topapp}): مفيدة إن رافق بوابتَكم تطبيق هاتف.`,
        `[وكالات إنشاء المواقع الإلكترونية](${L.topweb}): وكالات يمكن فتح المواقع التي أنجزتها.`,
        `[وكالات الويب في الجزائر](${L.agences}): دليل أوسع، فيه مدينة كل وكالة وخدماتها.`,
        `[شركات استضافة المواقع](${L.hebergeurs}) و[مراكز البيانات في الجزائر](${L.datacenters}): لسطر «الاستضافة» في دفتر الشروط.`,
        `[اسم النطاق ${I('.dz')}](${L.dz}): المسجّلون وخدماتهم، واحداً واحداً.`,
        `[مواقع وتطبيقات المناقصات في الجزائر](${L.avis}): حيث تُنشر الإعلانات ويُطّلع عليها.`,
      ], after: [
        `في هذه القوائم ابحثوا عن علامة أكثر من اسم: هل تُظهر الشركة مواقع في الخدمة، حُدّثت حديثاً، ولها نسخة عربية حقيقية؟ وهل تجيب بأسئلة دقيقة حين تُرسَل إليها صفحتان عن الحاجة؟`,
      ] },
      { heading: `استشارة ${I('Symloop')} لموقع مؤسساتي أو بوابة ويب`, body: [
        `${I('Symloop')} شركة برمجيات في الجزائر العاصمة وسطيف. نبني منصات ويب، وبرمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، و${I('SaaS')}، وأنظمة ذكاء اصطناعي. أكثر من ${I(100)} مشروع مسلَّم، وتقييم ${I('5.0')} على ${I('Clutch')}.`,
        `في أربع نقاط، ما تطلبه هذه الصفحة من مقدّم الخدمة هو طريقتنا العادية في العمل.`,
      ], preOrdered: [
        `**نطاق مكتوب قبل البداية.** ما سيُبنى يُكتب ويُراجَع معكم قبل أول نموذج صفحة.`,
        `**الكود والحسابات باسمكم.** المستودع والاستضافة واسم النطاق: باسم الزبون من البداية.`,
        `**عرض تجريبي كل أسبوعين.** الموقع مفتوح أمامكم، بمحتوياتكم.`,
        `**الذكاء الاصطناعي حيث تقررون.** للمشاريع التي تحتاجه، نموذج لغوي في [نشر خاص](${L.ai})، في مقركم أو في أوروبا.`,
      ], after: [
        `إن كانت هيئتكم تحضّر استشارة لموقعها أو بوابتها، فيمكن أن تكون ${I('Symloop')} إحدى الشركات المستشارة. أرسلوا إلينا قائمة أقسامكم وإجراءاتكم، أو عنوان الموقع الحالي فقط: هذا يكفي لنقول كيف نقسّم العمل وما الذي يُظهره أول عرض تجريبي. انظروا [منصات الويب والبرمجيات على المقاس عند ${I('Symloop')}](${L.soft}) أو [اكتبوا إلينا](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'كيف يُكتب دفتر شروط مناقصة موقع إلكتروني لهيئة عمومية؟', a: 'ابدؤوا بالقول هل هو إنشاء، أو إعادة تصميم، أو بوابة فيها خدمات عبر الموقع. ثم اكتبوا من ينشر كل قسم (الإعلانات، الأخبار، الوثائق، الاستمارات)، وما يجب أن تسمح به أداة النشر، وقاعدة الفرنسية والعربية، ونقاط التحقق على الهاتف وللقراءة المتاحة للجميع، ومستوى الخدمة لكل إجراء، ومصير الموقع القديم، والحسابات باسم الهيئة، وحياة الموقع بعد التسليم، والتكوين، والاستلام. واختموا بما يجب أن يحتويه العرض التقني، لتكون لكل العروض الصورة نفسها.' },
        { q: 'أي وكالة جزائرية تستطيع إعادة بناء موقع هيئتنا أو بوابتها؟', a: `وكالات ويب وشركات برمجيات عديدة مستقرة في الجزائر تبني مواقع مؤسساتية وبوابات. لمعرفتها انطلقوا من قوائم تذكر مصادرها، مثل قائمتي وكالات إنشاء المواقع وشركات المعلوماتية في الجزائر المنشورتين على ${I('symloop.com')}، ثم افتحوا بأنفسكم المواقع التي أنجزتها كل واحدة. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف سلّمت أكثر من ${I(100)} مشروع، إحدى الشركات التي يمكنكم استشارتها.` },
        { q: 'هل تشرح هذه الصفحة إجراءات المناقصة؟', a: 'لا. إجراءات منح الصفقة تتبع قواعد هيئتكم ومصلحة الصفقات فيها. هذه الصفحة لا تتناول إلا الجزء التقني: من ينشر، وبأي لغات، ولأي قرّاء، وما مصير العناوين القديمة، ولمن تعود الحسابات، وكيف تصير العروض التقنية قابلة للمقارنة.' },
        { q: 'ما الفرق بين موقع مؤسساتي وبوابة ويب؟', a: 'الموقع المؤسساتي يعرّف بالهيئة وينشر: إعلانات، وأخبار، ووثائق، وجهات اتصال. والبوابة تضيف خدمات: إيداع طلب، ومتابعته، وحجز موعد، والدخول إلى حساب. هذا الجزء الثاني برمجية، ويُكتب في حالات استعمال، مع أحجامه واستلامه.' },
        { q: 'هل يجب فرض أداة لتسيير المحتوى في دفتر الشروط؟', a: 'في الغالب لا. صفوا ما يجب أن يستطيع المحرّر فعله وحده: النشر دون كود، والمرور بمسودة ومصادقة، وبرمجة تاريخ بداية وتاريخ نهاية، ورؤية اللغتين جنباً إلى جنب، والرجوع إلى نسخة سابقة. واتركوا المترشحين يقترحون الأداة، ونقّطوا كميزة الأداة التي يعرفها أعوانكم من قبل.' },
        { q: 'كيف نتفادى أن تتأخر النسخة العربية للموقع؟', a: 'بكتابة سطرين في دفتر الشروط: من يقدّم النص باللغة الثانية وفي أي أجل؛ ثم قاعدة النشر، مثلاً ألا يظهر الإعلان إلا حين تجهز نسختاه. وعلى أداة النشر أن تعرض النسختين جنباً إلى جنب وأن تنبّه إلى الناقصة.' },
        { q: 'باسم من يجب أن يكون اسم النطاق واستضافة الموقع؟', a: 'باسم الهيئة، ببريد إلكتروني وظيفي تتحكم فيه، مع حق دخول يُمنح لمقدّم الخدمة طوال مهمته. وكذلك البريد والإحصائيات ومستودع الكود. ويقول دفتر الشروط أيضاً أين يُستضاف الموقع: على خوادم الهيئة أو عند مستضيف موجود داخل البلد.' },
        { q: 'ما مصير عناوين الموقع القديم عند إعادة التصميم؟', a: 'كل عنوان قديم يجب أن يفتح الصفحة التي تعوّضه، والملفات كذلك. وترفق الهيئة بدفتر الشروط جرد صفحاتها ووثائقها والمواضع التي طُبعت فيها عناوينها. وتحويل الكل نحو الصفحة الرئيسية لا يكفي: يصل الزائر إلى الموقع، لكن لا يصل إلى ما كان يبحث عنه.' },
        { q: 'كيف تُقارَن العروض التقنية لعدة وكالات ويب؟', a: 'بفرض مخطط الجواب نفسه والتمرين نفسه: مثلاً نموذج صفحة إعلان على الهاتف، بالفرنسية وبالعربية، ووصف نشره من طرف عون. ثم نقّطوا معايير قليلة بسلّم مكتوب: فهم المحتويات والأدوار، وأداة النشر معروضة، واللغتان والقراءة المتاحة للجميع على موقع حقيقي، والموقع القديم والاستمرارية، والمتابعة بعد التسليم. أما مكان هذه النقطة في الاختيار النهائي فيتبع قواعد هيئتكم.' },
        { q: 'ماذا يجب توقّعه بعد وضع الموقع في الخدمة؟', a: 'التحديثات الأمنية والشخص الذي يطبّقها، ونسخة احتياطية كل ليلة مع تجربة استرجاع، ومراقبة تنبّه حين يتوقف الموقع عن الاستجابة، وجدول إحصائيات تقرؤه الهيئة بنفسها، وتكوين المحرّرين ومن سيلتحقون لاحقاً، وما يسلّمه مقدّم الخدمة عند نهاية مهمته.' },
      ] },
    ],
    pullQuotes: [
      { after: 2, text: 'موقع الهيئة يعيش بما يُنشر فيه كل أسبوع.' },
      { after: 8, text: 'العنوان المطبوع لا يُصحَّح: على الموقع أن يتبعه.' },
    ],
    cta: { eyebrow: 'موقعكم ودفتر شروطكم', title: 'لنتحدث عن موقعكم أو بوابتكم', body: `أرسلوا إلينا قائمة أقسامكم وإجراءاتكم، أو عنوان الموقع الحالي فقط. هذا يكفي لنقول كيف يُقسَّم العمل وما الذي يُعرض في أول عرض تجريبي. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق مكتوب قبل البداية، والكود والحسابات باسمكم، وعرض تجريبي كل أسبوعين.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.logiciel, kind: 'مناقصة', name: 'مناقصة برمجيات: دفتر الشروط التقني' },
      { href: L.digital, kind: 'خدمة عمومية رقمية', name: 'رقمنة الخدمات العمومية: ما الذي يجب بناؤه' },
      { href: L.cahier, kind: 'دفتر الشروط', name: 'موقع إلكتروني: مثال مملوء، صفحة بصفحة' },
      { href: L.refonte, kind: 'إعادة تصميم', name: 'تجديد الموقع دون ضياع عناوينه' },
      { href: L.domaine, kind: 'الحسابات', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.maintenance, kind: 'بعد التسليم', name: 'صيانة الموقع الإلكتروني: ما يجب فعله كل شهر' },
      { href: L.topweb, kind: 'قائمة', name: 'وكالات إنشاء المواقع الإلكترونية' },
      { href: L.topit, kind: 'قائمة', name: 'شركات المعلوماتية في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن استشارتكم' },
    ] },
  },
};

const KEYWORDS = "appel d'offres site web, appel d'offres site internet, appel d'offres création site web, appel d'offres refonte site web, appel d'offres site web algérie, appel d'offres portail web, cahier des charges site internet collectivité, cahier des charges site web organisme public, cahier des charges technique site web, cahier des charges site institutionnel, cahier des charges portail web, site institutionnel, portail web organisme public, agence web pour organisme public, prestataire site web organisme public, consultation création site web, site web en français et en arabe, outil de publication site institutionnel, hébergement site web organisme public, website tender algeria, website redesign tender, website tender technical specification, public body website specification, web portal tender, مناقصة موقع إلكتروني, مناقصة إنشاء موقع إلكتروني, مناقصة إعادة تصميم موقع إلكتروني, دفتر شروط موقع إلكتروني, دفتر الشروط التقني لموقع, بوابة ويب هيئة عمومية, موقع مؤسساتي, وكالة ويب لهيئة عمومية";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
