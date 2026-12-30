import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/comment-proteger-une-idee-d-application-algerie-2027-qui-voit-quoi-preuves-datees-comptes-code.mjs';

const SLUG = 'comment-proteger-une-idee-d-application-algerie-2027-qui-voit-quoi-preuves-datees-comptes-code';
const FIGURES = ['gens', 'pertes', 'lieu', 'silence', 'mois'];
const DATE = '2026-12-28';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  apps: '/top-entreprises-developpement-application-algerie/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  freelance: '/freelance-algerie/',
  incub: '/incubateurs-algerie/',
  startups: '/startups-algeriennes/',
  finance: '/financement-startup-algerie/',
  idee: '/blog/idee-d-application-mobile-algerie-2027-seize-problemes-a-resoudre-tester-avant-de-developper/',
  saas: '/blog/idee-de-saas-algerie-2027-micro-saas-ia-quinze-idees-par-metier-tester-avant-de-construire/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  bloque: '/blog/mon-application-bloquee-chez-un-developpeur-disparu-reprendre-projet-algerie-2027/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  securiser: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  publier: '/blog/comment-publier-une-application-algerie-2027-google-play-app-store-compte-au-nom-de-l-entreprise-tests-revue-refus-huit-semaines/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  choisir: '/blog/societe-developpement-application-mobile-algerie-2027-comment-choisir-comptes-stores-tests-90-jours/',
  label: '/blog/label-startup-algerie-2026-conditions-dossier-avantages/',
  creeria: '/blog/creer-une-application-avec-ia-algerie-2027-mobile-claude-prototype-a-application-en-service/',
  livrer: '/blog/livrer-une-application-sans-la-casser-algerie-2027-demonstration-deux-semaines-recette-a-distance-tests-mise-en-production-retour-arriere/',
  wipo: 'https://www.wipo.int/en/web/copyright',
  wipots: 'https://www.wipo.int/en/web/trade-secrets',
  inapi: 'https://inapi.dz/',
  onda: 'https://www.onda.dz/',
  apple: 'https://developer.apple.com/app-store/review/guidelines/',
  google: 'https://support.google.com/googleplay/android-developer/answer/9888374?hl=en',
  masvs: 'https://mas.owasp.org/MASVS/11-MASVS-RESILIENCE/',
  rfc: 'https://www.rfc-editor.org/rfc/rfc3161',
  github: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/repository-access-and-collaboration/permission-levels-for-a-personal-account-repository',
};

const CONTENT = {
  fr: {
    kind: 'Porteurs d’idée, fondateurs, entreprises · Qui voit quoi, preuves datées, comptes, code · Algérie · 2027',
    title: 'Comment protéger une idée d’application en Algérie (2027) : qui voit quoi, preuves datées, comptes et code',
    dek: 'Deux ans avec une idée, quatre personnes au courant, et aucun client. Voici quoi dire, à qui, et quoi garder entre vos mains, avant, pendant et après la construction.',
    publishedAt: 'Décembre 2026', readTime: '36 min de lecture', author: 'Symloop', about: ['Protéger une idée d’application', 'Protéger une idée de projet', 'Protéger un logiciel', 'Protéger une application mobile', 'Accord de confidentialité', 'Secret d’affaires', 'Comptes et code au nom du client', 'Preuve datée'],
    intro: [
      `**Comment protéger une idée d’application ? Dites le problème à tout le monde, la recette à qui en a besoin, et les clés à personne.** Toute cette page explique cette phrase, avec les mots à dire et les choses à garder.`,
      `**Une idée seule est difficile à protéger.** Ce qui se protège, c’est ce que vous en faites et ce que vous tenez : la description écrite et datée, le nom, les comptes, le code, les données, et la règle qui reste sur le serveur. L’Organisation mondiale de la propriété intellectuelle (OMPI) l’écrit sur [sa page consacrée au droit d’auteur](${L.wipo}) : cette protection « s’étend uniquement aux expressions, et non aux idées » (notre traduction).`,
      `Cette page est écrite pour trois personnes. Celle qui a une idée et n’a rien dit, ou qui hésite à écrire à une entreprise de peur qu’on la lui prenne. Celle qui va montrer un dossier à un investisseur, à un partenaire ou à un développeur. Et l’entreprise qui veut mettre un savoir-faire, un calcul ou une liste de fournisseurs, dans une application.`,
      `**Deux précisions, une seule fois.** Cette page ne donne aucun conseil juridique : elle indique la bonne porte et la question à y poser. Et la personne, son idée, les trente incidents, les vingt-quatre clients, les mois et tous les comptes sont des exemples construits, pas des mesures. Les pages officielles citées ont été lues le 28 décembre 2026.`,
    ],
    sections: [
      { heading: 'Deux ans à voix basse', body: [
        `La scène est construite pour l’exemple. Une personne a une idée d’application depuis deux ans : trouver un artisan qui vient vraiment, le jour promis. Elle en a parlé à quatre personnes, chaque fois à voix basse. Aucune n’était un client.`,
        `Un soir, elle écrit à une entreprise : « J’ai une idée, mais je ne peux pas vous la dire. » L’entreprise ne sait pas quoi répondre. Pendant ce temps, la seule copie des notes est dans un téléphone.`,
      ], after: [
        `**Personne n’a rien pris. L’idée est seulement immobile.** La peur est raisonnable : ce projet compte, et l’on ne connaît pas la personne en face. C’est le remède qui n’est pas au bon endroit.`,
        `À Constantine, on distille la rose et la fleur d’oranger. Tout le monde peut sentir la fiole. Ce qui fait la maison, c’est la cueillette, l’alambic, la main, et les clients qui reviennent. **Le parfum, c’est le problème que vous racontez. La fiole, c’est la part que vous donnez à une personne. L’alambic reste chez vous.**`,
        `Six idées tiennent toute la page. On dit le problème à tous, la recette à quelques-uns, les clés à personne. Ce que l’on risque de perdre, à notre avis, c’est moins l’idée que le compte, le code, les données et le nom. Une date se fabrique en travaillant. Ce qui est installé sur un téléphone peut être ouvert. Le silence a un coût. Et après l’ouverture, ce qui protège est ce que l’on ne voit pas de dehors.`,
      ] },
      { heading: 'Six choses que l’on appelle « mon idée »', body: [
        `Protéger une idée de projet commence par la découper. Pour chaque morceau : ce que c’est, ce qui le tient, et où demander.`,
      ], list: [
        `**L’idée.** « Un artisan qui vient le jour promis. » Ce qui la tient : peu de chose, sauf ce que vous en faites. Où demander : à vos futurs clients.`,
        `**La recette.** La règle qui choisit quel artisan envoyer, et pourquoi. Ce qui la tient : le petit nombre de personnes qui la connaissent, et le serveur. Où demander : à un avocat, pour l’accord écrit.`,
        `**L’expression.** Le document, les dessins, les textes, le code. Ce qui la tient : un fichier, un auteur, une date. Où demander : à l’[ONDA](${L.onda}), l’Office national des droits d’auteur et des droits voisins.`,
        `**Le nom et le logo.** Ce qui les tient : une recherche, puis une demande. Où demander : à l’[INAPI](${L.inapi}), dont le site présente les marques, les brevets, les dessins et modèles, et une demande de rendez-vous.`,
        `**L’accès.** Les comptes, le domaine, les clés. Ce qui le tient : votre nom, votre adresse, votre téléphone. Où demander : à chaque service, dès l’ouverture du compte.`,
        `**Les données.** Les clients, les artisans, l’historique. Ce qui les tient : des droits d’accès, un journal, des copies. Où demander : à la personne qui construit, et à un avocat pour vos obligations.`,
      ], after: [
        `**Posez vos questions à ces portes avant de rendre la chose publique.** La réponse peut en dépendre. Une page de magasin, un concours ou un article peuvent déjà la rendre publique.`,
        `Si vous cherchez encore votre idée, ou si vous voulez l’essayer, deux autres pages sont faites pour cela : [seize problèmes à résoudre](${L.idee}) et [quinze idées de SaaS par métier](${L.saas}). Ici, l’idée existe déjà.`,
      ] },
      { heading: 'Sept personnes, sept partages', body: [
        `Prenons le projet d’exemple et découpons-le en douze éléments : le problème, pour qui, la promesse, les écrans, la règle détaillée, la liste des partenaires, les chiffres, le nom, les comptes, les clés, les données des clients, la prochaine étape.`,
        `**Choisissez à qui vous parlez.** Une fiole ouverte est montrée. Une fiole avec une étiquette est donnée sur demande écrite. Un tiroir fermé reste fermé.`,
      ], visual: 'gens', after: [
        `Un ami entend 3 éléments sur 12. Une entreprise, au premier échange, en entend 4, et 2 autres après un accord écrit. L’entreprise qui construit en voit 7, et un investisseur aussi, mais pas les mêmes. La page publique du magasin en montre 5, à tout le monde.`,
        `**Deux tiroirs restent fermés pour les sept : les clés et les données des clients.** Une personne qui construit reçoit un accès à son nom, pas la clé. Et elle travaille avec des clients inventés.`,
        `Ce partage est le nôtre, pour cet exemple. Le vôtre peut être différent. Ce qui compte est de l’avoir écrit avant la conversation, pas pendant.`,
      ] },
      { heading: 'Sept phrases que l’on peut vraiment dire', body: [
        `« Je ne peux rien dire » ferme la porte. Voici, pour l’exemple de l’artisan, une phrase par personne. Changez le métier, gardez la forme.`,
      ], list: [
        `**À un ami :** « Je cherche à faire venir un artisan chez les gens le jour promis. Connaissez-vous quelqu’un qui a attendu pour rien ? »`,
        `**À un futur client :** « La dernière fois qu’un artisan n’est pas venu, qu’avez-vous fait ensuite ? »`,
        `**À une entreprise, au premier échange :** « Voici le problème, pour qui, et la promesse. Les écrans et la règle viendront après un accord écrit. Que vous manque-t-il pour répondre ? »`,
        `**À l’entreprise qui construit :** « Voici les écrans et la règle détaillée. Les comptes sont à mon nom, chaque accès porte un nom, et les essais se font avec des personnes inventées. »`,
        `**À un investisseur ou à une banque :** « Voici le problème, ce que j’ai vérifié et ce que je demande. La règle et la liste existent : je les montre sur demande écrite. »`,
        `**À un partenaire du réseau :** « Voici ce que vous verrez, ce que vous ferez, et la règle qui vous concerne. Le reste du réseau n’est pas dans ce document. »`,
        `**Sur la page publique :** « Un artisan vérifié vient le jour promis. Voici les écrans et ce que vous pouvez faire. »`,
      ], after: [
        `**Aucune de ces phrases ne donne la recette, et chacune fait avancer le projet.** Dites aussi ce que vous ne montrez pas, simplement : « cette partie viendra plus tard ». Une limite annoncée calmement se comprend.`,
      ] },
      { heading: 'Votre premier message à une entreprise, en dix lignes', body: [
        `Pour répondre, une entreprise a besoin de la taille du travail, pas de votre règle secrète. Ce modèle dit assez, et garde le reste. Copiez-le et remplacez les mots.`,
      ], preOrdered: [
        `« Bonjour. Je prépare une application pour **des familles qui attendent un artisan**. »`,
        `« Le problème : **l’artisan promet un jour et ne vient pas**. »`,
        `« La promesse, en une phrase : **un artisan vérifié, le jour promis**. »`,
        `« Trois sortes de personnes l’utiliseront : **les familles, les artisans, et une personne au bureau**. »`,
        `« Pour commencer, il faut **demander, accepter, confirmer l’arrivée, et laisser un avis**. »`,
        `« Téléphones **Android et iPhone**, en **arabe et en français**, et le réseau est parfois faible. »`,
        `« Ce qui existe déjà : **un document de deux pages et la liste des premiers quartiers**. »`,
        `« Ce que je garde pour plus tard : **la règle qui choisit l’artisan**. Je la montrerai après un accord écrit. »`,
        `« Je veux que **le code et tous les comptes soient à mon nom** dès le premier jour. »`,
        `« De quoi avez-vous besoin pour me répondre, et **à qui montrez-vous mon message chez vous** ? »`,
      ], after: [
        `**La ligne 8 est la plus utile.** Elle dit qu’il existe une règle, qu’elle est importante, et à quelle condition elle sera montrée. Personne n’a besoin de la deviner, et personne ne se vexe.`,
        `Quand la conversation avance, le document suivant est plus complet : c’est [le cahier des charges](${L.cahier}). Pour choisir l’entreprise elle-même, voyez [comment choisir une société de développement](${L.choisir}).`,
      ] },
      { heading: 'L’accord de confidentialité : quand, et quelles questions', body: [
        `Un accord de confidentialité est un écrit où une personne s’engage à ne pas divulguer certaines informations et à ne pas s’en servir pour autre chose. **Demandez-le avant le dossier détaillé, pas avant de dire bonjour.**`,
        `Un modèle trouvé en ligne ne connaît ni votre projet ni votre pays. Apportez ces questions à un avocat, et demandez que chaque réponse soit dans le texte.`,
      ], preOrdered: [
        `**Qu’est-ce qui est confidentiel ?** Une liste précise : la règle, la liste des partenaires, les chiffres. « Tout » est difficile à respecter.`,
        `**Pendant combien de temps ?** Et que se passe-t-il ensuite ?`,
        `**Qui d’autre lira les fichiers ?** Salariés, sous-traitants, freelances : sous quel engagement ?`,
        `**Où seront-ils gardés, et que deviennent-ils à la fin ?** Rendus, effacés, avec quelle confirmation ?`,
        `**Qu’est-ce qui n’est pas couvert ?** Ce qui est déjà public, ce que l’autre savait déjà.`,
        `**Que faire en cas de désaccord ?** Quel tribunal, quelle langue, quelle preuve : c’est la question de l’avocat, pas la nôtre.`,
      ], after: [
        `**Lisez aussi l’accord que l’on vous propose.** Il peut protéger surtout l’autre côté. Faites-le relire avant de signer, comme n’importe quel contrat.`,
        `Un premier échange de dix lignes, sans la recette, peut se faire sans accord. Un dossier de trente pages avec la règle et la liste mérite d’attendre une signature.`,
      ] },
      { heading: 'Ce qu’un accord ne fait pas', body: [
        `Un accord écrit est utile. Il ne remplace pas les autres habitudes.`,
      ], list: [
        `**Il ne trouve pas la personne qui a parlé.** Il donne un texte à un avocat. Il ne donne pas la preuve.`,
        `**Il ne crée pas l’application,** ni le premier client, ni la confiance des artisans.`,
        `**Il ne rend pas un compte.** Si le domaine est au nom d’une autre personne, il reste à son nom ce soir.`,
        `**Il n’empêche pas deux idées voisines.** Une entreprise peut recevoir plusieurs projets qui se ressemblent. Demandez-lui de le dire avant de lire le vôtre, et de dire comment elle sépare les dossiers.`,
      ], after: [
        `**Une entreprise peut aussi refuser de signer avant d’avoir compris le sujet.** Ce n’est pas forcément mauvais signe. Donnez alors les dix lignes, et gardez la règle.`,
      ] },
      { heading: 'Une date se fabrique en travaillant', body: [
        `Le jour d’un désaccord, il est trop tard pour écrire ce que l’on pensait il y a un an. **La trace se construit pendant le travail, par petites quantités, sans y penser.**`,
        `Voici une habitude simple, un vendredi sur deux.`,
      ], preOrdered: [
        `**Écrivez une page.** Le problème, la règle du moment, ce qui a changé, et votre nom.`,
        `**Exportez-la en fichier,** avec les dessins, sous un nom clair : « projet artisan, version 7, 28 décembre 2026 ».`,
        `**Envoyez-la-vous,** et envoyez-la à deux personnes qui participent au projet et en qui vous avez confiance.`,
        `**Ne remplacez jamais une ancienne version.** Ajoutez la nouvelle à côté.`,
        `**Gardez deux copies dans deux endroits,** dont un que vous n’emportez pas avec vous.`,
      ], after: [
        `Pour la personne technique, deux moyens de plus. **L’historique du code** garde qui a écrit quoi, et quand. **Un service d’horodatage** suit un texte public, la RFC 3161, qui dit qu’un tel service [« permet d’affirmer, preuve à l’appui, qu’une donnée existait avant un moment donné »](${L.rfc}) (notre traduction).`,
        `**Ce que vaut cette trace dans un litige, c’est une question pour un avocat.** Posez-la tôt : « Quelle forme de date vous serait utile, si un jour je devais m’en servir ? »`,
        `Même sans litige, la trace sert chaque semaine. Une personne qui rejoint le projet lit les versions, et comprend pourquoi la règle a changé.`,
      ] },
      { heading: 'Trente façons de perdre un projet', body: [
        `Une idée prise par quelqu’un est une histoire facile à raconter. Mais il y a beaucoup d’autres façons de perdre un projet, plus ordinaires. Nous en avons écrit trente, pour l’exemple. La liste est inventée : elle ne dit rien de leur fréquence.`,
        `**Sept habitudes, à mettre ou à enlever.** « Fermé » veut dire que l’incident peut arriver, mais qu’il n’emporte plus le projet.`,
      ], visual: 'pertes', after: [
        `Avec le seul accord écrit, 2 incidents sur 30 sont fermés, et 28 restent ouverts. Avec les comptes et le code, sans rien d’autre, 8 sont fermés. Ajoutez un accès nominatif par personne : 13. Avec les sept habitudes : 27.`,
        `**Aucune habitude ne suffit seule.** Chacune, mise seule, ferme entre 2 et 4 incidents. Cinq incidents en demandent deux à la fois : par exemple, un mot de passe changé par une personne qui est partie demande un compte à votre nom et des accès nominatifs.`,
        `**Et trois incidents restent ouverts, quoi que vous fassiez.** Quelqu’un a la même idée au même moment. Quelqu’un regarde l’application publiée, et fait mieux. Un concurrent lit la page publique et reprend la promesse. Une page honnête doit le dire.`,
        `Contre ces trois-là, il reste le service rendu et ce que vous ajoutez chaque mois. Nous y revenons plus bas.`,
      ] },
      { heading: 'La liste, incident par incident', body: [
        `Cochez ceux qui pourraient vous arriver cette semaine. Tous sont inventés pour cette page.`,
      ], list: [
        `**Les comptes (4).** L’ancien prestataire garde le compte du magasin. Le domaine est au nom d’un cousin. Le compte de carte est lié au téléphone d’une personne partie. Les messages partent du compte d’un freelance.`,
        `**Le code (4).** L’ordinateur qui portait la seule copie est perdu. Le développeur freelance ne répond plus. Une ancienne version, meilleure, est introuvable. L’entreprise qui construisait s’arrête.`,
        `**Les accès (3).** Un mot de passe commun circule dans un groupe. Une personne partie lit encore le dossier. Une liste a été exportée, et personne ne sait par qui.`,
        `**Les essais (3).** Un fichier d’essai avec de vrais clients est transféré. Une capture d’écran montre de vrais numéros. Une démonstration affiche l’adresse d’une vraie famille.`,
        `**La trace (3).** Un désaccord sur qui a écrit quoi. La seule copie des notes est dans un téléphone tombé à l’eau. Deux versions de la règle, et personne ne sait laquelle est la dernière.`,
        `**L’accord (2).** À la fin, personne ne sait ce que deviennent les fichiers. Un sous-traitant a lu le dossier sans que personne ne l’ait annoncé.`,
        `**Le nom (3).** Le nom est déjà utilisé. Le logo est imprimé, puis il faut changer. Le jour de la publication, le nom est pris dans le magasin.`,
        `**Deux habitudes à la fois (5).** Un mot de passe d’hébergement changé par une personne partie. Du code effacé par erreur par quelqu’un qui avait tous les droits. Un téléphone d’essai perdu avec le fichier des clients. Un associé qui part, avec un autre souvenir de l’accord. Un dossier transmis plus loin, sans que l’on sache ce qui était confidentiel.`,
      ], after: [
        `Si vous vivez déjà l’un des premiers, une autre page raconte la suite : [reprendre une application quand le développeur a disparu](${L.bloque}).`,
      ] },
      { heading: 'Les comptes : ouvert par, au nom de, récupéré par', body: [
        `Prenez une feuille, trois colonnes, une ligne par compte. **La question n’est pas « qui a le mot de passe ? », mais « qui peut le récupérer s’il est changé ce soir ? »** L’adresse et le téléphone de récupération doivent être les vôtres.`,
      ], list: [
        `**Le nom de domaine.** Au nom de votre entreprise, ou au vôtre. Voyez [qui possède quoi, domaine et hébergement](${L.domaine}).`,
        `**Les deux magasins d’applications.** Le compte est à vous, et les autres y sont invités. La marche à suivre est dans [publier une application](${L.publier}).`,
        `**L’hébergement et la base de données.** Votre compte, votre facture, et des accès nominatifs.`,
        `**Le dépôt du code.** Un espace qui vous appartient, dès la première semaine.`,
        `**Les messages.** SMS, courriel, notifications : l’expéditeur porte votre nom.`,
        `**Le paiement.** Le contrat est entre vous et le service, jamais au nom de la personne qui construit.`,
        `**La carte et les autres services payants.** Une clé par service, avec une limite de dépense si le service en propose une.`,
        `**La mesure et les rapports d’erreur.** Faciles à oublier dans la liste, alors qu’ils voient passer des données.`,
      ], after: [
        `**Essayez une récupération, une seule fois.** Choisissez un compte, cliquez sur « mot de passe oublié », et regardez où arrive le message. S’il arrive chez une autre personne, vous savez quoi faire avant demain.`,
      ] },
      { heading: 'Le code, chez vous dès la première semaine', body: [
        `Un logiciel se protège d’abord en l’ayant. **Le code est déposé dans un espace qui vous appartient, dès les premières lignes,** et non « à la fin », sur une clé USB.`,
        `Vous n’avez pas besoin de le lire. Vous avez besoin de voir qu’il arrive.`,
      ], list: [
        `**Un dépôt à votre nom,** où l’entreprise est invitée. Quand elle part, vous retirez l’invitation, et le code reste.`,
        `**Un dépôt chaque semaine,** visible par sa date, même quand rien ne se voit à l’écran.`,
        `**Un fichier qui explique comment le lancer.** Demandez un essai : une autre personne suit le fichier, et l’application démarre.`,
        `**La liste de ce qui n’est pas de vous :** bibliothèques, modèles, images. Demandez sous quelles conditions vous pouvez les utiliser.`,
      ], after: [
        `**Retirer un accès n’efface pas ce qui a déjà été copié.** GitHub l’écrit dans [sa documentation](${L.github}) : quand on retire un collaborateur, ses copies en ligne (forks) d’un dépôt privé sont supprimées, mais la personne conserve les copies présentes sur son ordinateur. C’est normal : il a fallu copier le code pour travailler dessus.`,
        `Donc deux règles. L’accord écrit dit ce que devient cette copie à la fin. Et rien de secret, ni clé ni vrai client, ne se trouve jamais dans le code.`,
      ] },
      { heading: 'Dans le téléphone, ou sur le serveur ?', body: [
        `Protéger une application mobile demande une décision que l’on peut comprendre sans être technicien. **Une application installée est un objet remis à la personne.** Ce qu’elle contient peut être lu par quelqu’un de patient. Ce qui reste sur le serveur ne sort que réponse par réponse.`,
        `Huit ingrédients, deux places. Cochez ce qui va dans le téléphone, et regardez quatre comptes : ce qui peut être lu, ce qui aurait dû rester chez vous, les gestes possibles sans réseau, et les demandes au serveur pour une recherche.`,
      ], visual: 'lieu', after: [
        `Le réglage de départ est mal fait, exprès. Quatre ingrédients peuvent être lus, dont 3 à garder : l’ordre des résultats, la liste des partenaires, et la clé d’un service payant. Déplacez-les. Mettez à leur place les vérifications des formulaires et la dernière liste consultée : 3 ingrédients lisibles, aucun à garder, toujours 3 gestes sur 6 sans réseau, et 2 demandes au lieu de 4.`,
        `**Ni tout, ni rien.** Tout dans le téléphone : aucune attente, et les cinq secrets sont dehors. Rien dans le téléphone : aucun secret dehors, mais aucun geste sans réseau, et 7 demandes pour une recherche. La recette et les clés vont au serveur. Le confort va dans la poche.`,
        `**Les écrans, eux, se voient de toute façon.** Celui qui utilise l’application voit ses textes et ses images. N’essayez pas de les cacher : soignez-les.`,
        `On vous parlera de brouillage du code (obfuscation). L’OWASP, qui publie des repères de sécurité pour les applications mobiles, range [cette mesure parmi les défenses supplémentaires](${L.masvs}) : elle peut rendre l’extraction d’informations plus difficile, et l’application doit quand même remplir les autres exigences. C’est une couche de plus. Pour les autres, voyez [comment sécuriser une application](${L.securiser}).`,
      ] },
      { heading: 'Les clés : à personne, et changées quand quelqu’un part', body: [
        `Une clé est un long mot de passe qu’un programme utilise pour parler à un autre : la carte, les SMS, le paiement. Qui la tient peut agir en votre nom, et sur votre compte.`,
      ], list: [
        `**Jamais dans le code, jamais dans un message, jamais dans une capture.** Un coffre à secrets est fait pour cela, avec la liste des personnes qui l’ouvrent.`,
        `**Une clé par usage.** Celle des essais n’ouvre pas le réel.`,
        `**Une personne part, les clés changent.** Le jour même, même si elle part en bons termes. Ce n’est pas un reproche : c’est une règle, annoncée à l’arrivée.`,
        `**On s’est entraîné.** Une clé a déjà été changée une fois sans arrêter le service, un matin calme.`,
      ], after: [
        `Pour savoir qui a ouvert quoi, et quand, il faut des droits et un journal : c’est le sujet de [rôles, droits et journal des actions](${L.roles}).`,
      ] },
      { heading: 'Des essais avec des personnes inventées', body: [
        `Un fichier de vrais clients envoyé « pour tester » est une fuite que l’on organise soi-même. Il n’a jamais besoin de partir.`,
      ], list: [
        `**Inventez cinquante familles et vingt artisans.** Des noms imaginés, des adresses qui n’existent pas, des numéros qui ne sonnent chez personne.`,
        `**Inventez aussi les cas difficiles :** un nom très long, un nom en arabe, une adresse sans numéro, deux personnes du même nom.`,
        `**Remplacez aussi la recette.** Pour construire l’écran, une règle simple suffit. La vraie est posée sur le serveur, par peu de personnes.`,
        `**Marquez l’écran d’essai d’une autre couleur,** pour que personne ne le confonde avec le réel.`,
      ], after: [
        `Demandez le fichier de personnes inventées par écrit, dans la liste de ce qui est livré. Il servira à chaque nouvelle version.`,
      ] },
      { heading: 'Freelance, salarié, associé, agence : quoi écrire', body: [
        `Quatre situations, quatre feuilles différentes. Voici ce qui doit y figurer. **La forme exacte, et ce qui s’applique à chaque statut, se demande à un avocat.**`,
      ], list: [
        `**Un développeur freelance.** Ce qui est livré, à quelle date, dans quel dépôt. À qui appartient le travail, et à partir de quand. Ce que deviennent ses copies. Qui le remplace s’il est indisponible.`,
        `**Une personne salariée.** Ce qu’elle crée pour l’entreprise, et ce qu’elle garde de ses projets personnels. Les accès donnés à l’arrivée, et rendus au départ, avec une liste.`,
        `**Un associé.** Son apport : argent, temps, contacts, code. Ce qui se passe s’il part. La partie suivante est faite pour cela.`,
        `**Une agence ou une société.** Les noms des personnes qui auront accès, sous-traitants compris. Les comptes et le code au nom du client. Ce qui est remis à la fin, et comment on le vérifie.`,
      ], after: [
        `**Un même écrit pour tous est un écrit pour personne.** Et un message amical du premier jour ne remplace pas un écrit relu par un avocat. Si vous cherchez une personne indépendante, voyez [les plateformes de freelances en Algérie](${L.freelance}).`,
      ] },
      { heading: 'L’associé : la conversation du début', body: [
        `Il est facile de remettre cette conversation à plus tard, parce qu’on s’entend bien. C’est justement le bon moment. Répondez à deux, par écrit, puis portez la feuille à un avocat.`,
      ], preOrdered: [
        `**Qui fait quoi, chaque semaine ?** Pas « on verra ». Des tâches et un nom.`,
        `**Qu’est-ce que chacun apporte,** et qu’est-ce qui appartient au projet plutôt qu’à la personne ?`,
        `**Si l’un de nous part dans trois mois, que garde-t-il ?** Et dans trois ans ?`,
        `**Qui décide quand nous ne sommes pas d’accord ?**`,
        `**Au nom de qui sont les comptes aujourd’hui ?** Si la société n’existe pas encore, à qui, et comment passeront-ils ensuite ?`,
      ], after: [
        `**Une réponse gênante aujourd’hui coûte une soirée.** Datez la feuille, gardez-la avec les versions du projet, et relisez-la quand quelque chose change.`,
      ] },
      { heading: 'Investisseur, banque, concours : deux documents', body: [
        `Un dossier de concours est lu par des personnes que vous ne connaissez pas. Un investisseur peut regarder plusieurs projets voisins. C’est leur travail. Préparez donc deux documents, et non un seul que l’on découpe dans l’urgence.`,
      ], list: [
        `**Le court, deux pages, que l’on peut laisser sur une table.** Le problème, pour qui, la promesse, ce que vous avez vérifié auprès de personnes réelles, ce que vous demandez, et comment vous joindre.`,
        `**Le long, remis à une personne nommée.** La règle, la liste des partenaires, les chiffres détaillés. Son nom et la date sont sur chaque page. Il part après une demande écrite, et après un accord si votre avocat le conseille.`,
      ], after: [
        `**Avant un concours, lisez le règlement.** Qui lit le dossier ? Est-il publié ? Que devient-il ? Si votre projet contient une invention, posez d’abord la question à l’INAPI.`,
        `Pour le label, voyez [le label startup, dossier et conditions](${L.label}). Pour les lieux qui accompagnent les projets, la [liste des incubateurs](${L.incub}), et pour l’argent, la liste [financement et soutien des startups](${L.finance}).`,
      ] },
      { heading: 'Ce que coûte le silence', body: [
        `La personne de notre scène n’a questionné aucun futur client, pour ne prendre aucun risque. Mettons les deux risques l’un à côté de l’autre.`,
        `Voici vingt-quatre futurs clients d’exemple. Chacun apprend une chose à qui l’interroge. Deux sur vingt-quatre sauraient, et voudraient, construire la même application. **Ils entendent le problème. Aucun n’entend la recette.** Faites glisser le curseur.`,
      ], visual: 'silence', after: [
        `Après 12 personnes : 4 confirment le besoin, 1 a un besoin ailleurs, 2 utilisent déjà autre chose. Sur 12 fonctions prévues, 2 sont abandonnées avant d’être construites, et 2 autres, qui manquaient, sont découvertes. En face : 1 personne capable de construire la même chose a entendu le problème.`,
        `Après les 24 : 5 fonctions abandonnées, 3 découvertes, et 2 personnes capables d’en faire autant ont entendu le problème.`,
        `À zéro, le risque est nul, et le savoir aussi. **Nous ne vous disons pas où placer le curseur. Nous disons qu’il y a deux colonnes, et que le silence n’en montre qu’une.**`,
        `Notre avis, qui n’est qu’un avis : 24 personnes qui ont entendu le problème valent mieux que 12 fonctions construites sans avoir interrogé personne.`,
      ] },
      { heading: 'Questionner sans donner la recette', body: [
        `Une bonne conversation parle de la vie de l’autre personne, pas de votre application. Vous apprenez plus, et vous dites moins.`,
      ], preOrdered: [
        `**Commencez par la dernière fois.** « Racontez-moi la dernière fois que cela vous est arrivé. »`,
        `**Demandez ce qu’elle a fait ensuite,** et ce que cela lui a coûté en temps.`,
        `**Demandez ce qu’elle utilise aujourd’hui.** Un cahier, un voisin, un groupe de messages : ce sont vos vrais concurrents.`,
        `**Donnez la promesse, en une phrase, et taisez-vous.** Notez les mots exacts.`,
        `**Terminez par une petite action.** « Voulez-vous être prévenu quand cela ouvre ? » Un numéro laissé en dit plus qu’un compliment.`,
      ], after: [
        `Si l’on vous demande « et comment allez-vous choisir l’artisan ? », répondez simplement : « C’est la partie sur laquelle je travaille. Qu’est-ce qui serait juste, pour vous ? » Vous avez gardé la recette, et reçu une idée.`,
      ] },
      { heading: 'Le nom, avant le logo', body: [
        `Le nom est la partie du projet que tout le monde verra, et il est facile de le vérifier trop tard. Faites-le dans cet ordre, avant d’imprimer quoi que ce soit.`,
      ], preOrdered: [
        `**Cherchez-le partout.** Moteur de recherche, réseaux sociaux, en arabe et en français, avec deux ou trois orthographes.`,
        `**Cherchez-le dans les deux magasins d’applications.** Un nom très proche suffit pour que vos clients se trompent.`,
        `**Regardez le domaine.** S’il est libre, réservez-le à votre nom.`,
        `**Posez la question à l’INAPI.** Son site propose une recherche d’antériorité pour les marques, le dépôt de marques et une demande de rendez-vous. Demandez : « Ce nom est-il disponible pour mon activité, que faut-il déposer, et dans quel ordre ? »`,
        `**Ensuite seulement, le logo, les cartes et les façades.** Gardez le fichier d’origine du logo, et un écrit de la personne qui l’a dessiné.`,
      ], after: [
        `**Gardez deux noms de réserve jusqu’au bout.** On accepte mieux de changer un nom quand le suivant est prêt.`,
      ] },
      { heading: 'Ce que disent les magasins d’applications', body: [
        `Les deux magasins ont des règles sur les copies et sur l’usurpation. Elles s’appliquent aux applications des autres, et à la vôtre.`,
      ], list: [
        `**L’App Store d’Apple.** Le point 4.1 de [ses règles](${L.apple}) commence par « Trouvez vos propres idées » (notre traduction). Il demande de ne pas simplement copier une application connue, et interdit d’utiliser l’icône, la marque ou le nom de produit d’un autre développeur sans son accord. Apple publie aussi un formulaire de litige sur les contenus de l’App Store.`,
        `**Google Play.** [La règle sur l’usurpation d’identité](${L.google}) n’autorise pas les applications qui trompent en se faisant passer pour quelqu’un d’autre ou pour une autre application. L’icône, le titre et la description sont concernés. Pour une marque, une autre page de Google, sur la propriété intellectuelle, encourage à contacter d’abord le développeur, puis propose un formulaire.`,
      ], after: [
        `**On peut donc signaler un nom, une icône, des textes ou des images repris.** Ces règles ne parlent pas de réserver une idée. Le magasin décide, et cette page ne promet aucun résultat. Avant de remplir un formulaire, demandez à un avocat ce que vous pouvez affirmer.`,
      ] },
      { heading: 'Quelqu’un publie une application qui ressemble à la vôtre', body: [
        `Le premier soir est désagréable. Ne publiez rien ce soir-là. Cinq gestes, dans l’ordre.`,
      ], preOrdered: [
        `**Datez.** Captures de la page, des écrans, de la date de mise à jour et du nom du développeur. Rangez-les avec votre propre trace.`,
        `**Comparez l’expression, pas l’idée.** Vos phrases, vos images, votre icône, votre nom ? Ou seulement le même problème, résolu autrement ?`,
        `**Parlez à un avocat,** avec les deux dossiers côte à côte. Demandez ce qui est possible, et ce qui ne vaut pas la peine.`,
        `**Utilisez les formulaires des magasins,** si l’avocat le conseille, avec des faits et sans adjectifs.`,
        `**Retournez voir vos clients.** Demandez-leur ce qui leur manque encore. C’est le travail que l’autre application ne peut pas faire à votre place.`,
      ], after: [
        `**Évitez l’accusation publique.** La ressemblance peut être une coïncidence, et votre message, lui, restera.`,
      ] },
      { heading: 'Vu de l’extérieur, mois après mois', body: [
        `Une fois l’application ouverte, tout le monde voit les écrans, le nom et les prix. Voici dix-huit mois d’une application d’exemple. Une ligne plate : ce que l’on voit de dehors. Un liquide qui monte : ce qu’une personne qui arrive n’a pas. **C’est un exemple, pas une prévision.**`,
      ], visual: 'mois', after: [
        `Au neuvième mois, on voit toujours 16 éléments de l’extérieur : 14 écrans, le nom, la grille de prix. Ce qui ne se voit pas : 166 éléments, dont 37 partenaires vérifiés un par un (ici, des artisans), 16 règles corrigées, 57 réclamations traitées et 56 clients revenus.`,
        `**La ligne pointillée montre un arrêt au mois 6.** Elle reste à 96. Au mois 18, l’écart est de 332. Une application que l’on cesse d’améliorer laisse aux autres le temps d’arriver.`,
        `La somme mélange des choses différentes, et ne prédit rien. Elle rappelle seulement où regarder. Copier un écran est une chose. Avoir vérifié 37 partenaires, un par un, en est une autre.`,
      ] },
      { heading: 'Votre idée existe déjà ? Regardez de plus près', body: [
        `Vous cherchez votre idée dans un magasin d’applications, et elle est là. La première réaction est de tout abandonner. Attendez une heure. Cela montre au moins que quelqu’un d’autre a vu le problème.`,
      ], list: [
        `**Lisez les avis, surtout les moyens.** Ils disent ce qui manque, avec les mots des clients.`,
        `**Regardez où elle fonctionne vraiment :** dans votre ville, dans votre langue, avec vos moyens de paiement ?`,
        `**Regardez la date de la dernière mise à jour.** Une page de magasin peut rester en ligne longtemps après que l’équipe est partie.`,
        `**Cherchez ce qui se passe après le premier usage.** L’artisan vient-il ? Qui répond quand il ne vient pas ?`,
        `**Interrogez cinq personnes qui l’ont essayée.** Pourquoi ont-elles continué, ou arrêté ?`,
      ], after: [
        `**Et si c’est vous qui vous inspirez d’une autre application ?** Regardez le problème, pas les écrans. Fermez l’application, parlez à des clients, puis dessinez. Aucun texte, aucune image, aucune icône, aucun nom repris. Vous demandez ce respect pour votre travail : il commence par le vôtre.`,
        `Pour voir qui existe déjà près de vous, la liste des [startups algériennes](${L.startups}) est un bon point de départ.`,
      ] },
      { heading: 'Votre idée et les assistants d’IA', body: [
        `Un assistant aide à écrire le document, à préparer les questions, à trouver des cas oubliés. Avant d’y coller votre recette, prenez deux minutes.`,
      ], list: [
        `**Lisez les réglages et les conditions du compte que vous utilisez.** Ce que vous écrivez est-il gardé ? Peut-il servir à améliorer le service ? Qui peut le relire ? La réponse dépend du service et du type de compte.`,
        `**Préférez le compte de l’entreprise** à un compte personnel ouvert un soir.`,
        `**Décrivez le problème, gardez la règle.** « Une règle choisit l’artisan » suffit pour faire écrire un écran.`,
        `**Jamais de clés, jamais de vrais clients,** même « juste pour corriger une erreur ».`,
        `**Une IA privée est possible,** sur vos serveurs ou en Europe, quand les documents ne doivent pas sortir. C’est l’un des sujets de [nos systèmes d’IA](${L.ai}).`,
      ], after: [
        `**Notre avis : refaire des écrans devient plus rapide avec ces outils.** Si c’est vrai, la valeur se déplace vers ce qui ne se refait pas en regardant : les données, le réseau de partenaires, le service. Pour l’usage de ces outils dans un vrai projet, voyez [créer une application avec l’IA](${L.creeria}).`,
      ] },
      { heading: 'Le savoir-faire d’une entreprise qui existe déjà', body: [
        `Votre entreprise a un calcul de prix, un dosage, une liste de fournisseurs construite en vingt ans. Vous voulez les mettre dans une application, et vous craignez de les voir partir par un export.`,
        `L’OMPI décrit [le secret d’affaires](${L.wipots}) par trois éléments : l’information a une valeur commerciale parce qu’elle est secrète, elle n’est connue que d’un groupe limité de personnes, et son détenteur prend des mesures raisonnables pour la garder secrète. C’est une description générale, pas un exposé du droit algérien. Mais ces trois éléments font une bonne liste de travail.`,
      ], preOrdered: [
        `**Nommez ce qui est secret.** Une page : ce calcul, cette liste, ce réglage. Le reste ne l’est pas.`,
        `**Écrivez qui le connaît aujourd’hui.** Des noms. Si la liste est plus longue que prévu, vous venez d’apprendre quelque chose.`,
        `**L’application donne le résultat, pas la formule.** L’écran affiche le prix. Le calcul reste sur le serveur.`,
        `**L’export est un droit à part.** Peu de personnes peuvent télécharger la liste entière. Les autres voient une fiche à la fois.`,
        `**Le journal est lu.** Une personne regarde, chaque semaine, qui a exporté quoi. Un journal que personne n’ouvre ne protège rien.`,
      ], after: [
        `**L’OMPI ajoute une limite :** le détenteur d’un tel secret ne peut pas empêcher une autre personne de se servir de la même information si elle l’a trouvée par elle-même. Le secret se garde donc par des gestes, pas seulement par des mots.`,
        `Demandez à un avocat ce qui s’applique à votre entreprise, à vos salariés et à vos partenaires. Pour l’outil qui portera ces règles, voyez [le développement de logiciel sur mesure](${L.sm}).`,
      ] },
      { heading: 'Breveter une application, protéger un logiciel : à qui poser la question', body: [
        `Vous cherchez comment « breveter une idée d’application » ? Cette page ne dit pas si votre projet peut être breveté : elle n’en sait rien, et la réponse dépend de ce que vous avez fait exactement. Voici les portes, et les questions à y poser.`,
      ], list: [
        `**À l’INAPI** ([inapi.dz](${L.inapi})) : « Voici ce que fait mon invention, et ce qui est nouveau. Est-ce du domaine du brevet ? Que dois-je préparer ? Que se passe-t-il si je la montre avant de déposer ? Et pour le nom et le logo ? »`,
        `**À l’ONDA** ([onda.dz](${L.onda})) : « J’ai écrit un document, des dessins, un logiciel. Puis-je les déclarer, sous quelle forme, et que prouve cette déclaration ? » Son site propose une adhésion et une déclaration en ligne.`,
        `**À un avocat :** « Qui est l’auteur du code, si une société l’écrit pour moi ? Que doit dire le contrat ? Quelle trace garder ? Et si je veux travailler dans d’autres pays ? »`,
      ], after: [
        `**Posez ces questions avant une page publique, un concours, une vidéo ou un article.** Le fait d’avoir déjà montré la chose peut changer la réponse.`,
        `Méfiez-vous des réponses trop rapides, dans les deux sens : « tout se brevette » et « rien ne se protège ». Demandez la réponse par écrit, pour votre cas.`,
      ] },
      { heading: 'Douze mots pour la personne technique', body: [
        `Pour préparer la réunion, une phrase par mot.`,
      ], list: [
        `**Repository, ou dépôt.** L’endroit où vit le code, avec toute son histoire.`,
        `**Commit.** Une modification enregistrée, avec un auteur, une date et un message.`,
        `**Hash, ou empreinte.** Une courte suite de caractères calculée à partir d’un fichier : changez une lettre, et elle change.`,
        `**Time-stamp, ou horodatage.** Une date apposée par un service sur une empreinte, sans lui montrer le fichier.`,
        `**Secret manager, ou coffre à secrets.** Le service qui garde les clés, et note qui les demande.`,
        `**Key rotation.** Le remplacement d’une clé par une nouvelle, sans arrêter le service.`,
        `**Least privilege.** Chaque personne reçoit les droits de son travail, et pas un de plus.`,
        `**Obfuscation.** Le code installé est rendu difficile à lire : une couche de plus, pas un coffre.`,
        `**Server-side logic.** La règle s’exécute sur le serveur, et le téléphone reçoit seulement le résultat.`,
        `**App signing.** La signature qui relie chaque version à son éditeur : demandez qui en détient la clé.`,
        `**App transfer.** Le passage d’une application d’un compte de développeur à un autre.`,
        `**Escrow, ou séquestre.** Un tiers garde le code, et le remet dans les cas écrits au contrat.`,
      ] },
      { heading: 'Construire en gardant la main, étape par étape', body: [
        `Aucune durée ici. À chaque étape, une preuve que vous pouvez regarder vous-même.`,
      ], preOrdered: [
        `**Le document daté.** Preuve : deux versions, trois destinataires.`,
        `**Dix futurs clients questionnés.** Preuve : dix pages de notes, avec leurs mots.`,
        `**Le nom cherché, le domaine réservé, la question posée à l’INAPI.** Preuve : une réponse écrite, ou un rendez-vous.`,
        `**Les dix lignes envoyées à trois entreprises.** Preuve : trois réponses que vous pouvez comparer.`,
        `**L’accord et le contrat relus par un avocat.** Preuve : une version annotée. Ensuite seulement, la règle détaillée est montrée.`,
        `**Les comptes ouverts à votre nom.** Preuve : une récupération de mot de passe arrive chez vous.`,
        `**Le premier code dans votre dépôt.** Preuve : vous voyez la date et l’auteur.`,
        `**La recette placée sur le serveur.** Preuve : la liste des huit ingrédients, avec leur place, signée par la personne technique.`,
        `**Une répétition de la séparation.** Preuve : une autre personne lance l’application avec votre dépôt et votre documentation, sans aide.`,
      ], after: [
        `**La neuvième étape est la plus facile à oublier.** Faites-la pendant que tout va bien. Les essais, les démonstrations et la mise en ligne ont leur page : [livrer une application sans la casser](${L.livrer}).`,
      ] },
      { heading: 'La feuille d’une page à préparer ce soir', body: [
        `Une feuille, huit lignes, aucune connaissance technique.`,
      ], preOrdered: [
        `**Le problème,** en une phrase qu’un enfant comprend.`,
        `**La promesse,** en une phrase aussi.`,
        `**La recette,** en trois phrases, sur une autre feuille. Écrivez dessus : « à montrer après accord ».`,
        `**Qui sait quoi aujourd’hui.** Tous les noms, même celui du cousin.`,
        `**Les comptes déjà ouverts,** avec l’adresse de récupération de chacun.`,
        `**Trois noms possibles,** et la date à laquelle vous les avez cherchés.`,
        `**Trois futurs clients à appeler,** avec leur numéro.`,
        `**Deux questions pour l’INAPI ou l’ONDA, et deux pour un avocat.**`,
      ], after: [
        `**Photographiez-la, envoyez-la-vous, et envoyez-la à une personne de confiance.** Vous venez de créer la première date de votre projet.`,
      ] },
      { heading: 'Quand s’inquiéter moins, et quand s’arrêter d’abord', body: [
        `La même prudence ne convient pas à tous les projets.`,
      ], list: [
        `**Vous pouvez parler plus librement** si votre force est un service rendu dans une ville, avec des personnes que vous connaissez. Le raconter ne le donne pas.`,
        `**Vous pouvez aussi** si l’idée est déjà connue, et que votre différence est de bien la faire.`,
        `**Arrêtez-vous et consultez d’abord** si vous avez une invention : un appareil, un procédé, une façon technique nouvelle de résoudre un problème.`,
        `**Arrêtez-vous aussi** si le projet repose sur une formule, sur les données d’un partenaire, ou sur un secret qui n’est pas le vôtre.`,
        `**Et avant un marché public** ou un appel d’offres : demandez ce qui sera lu, par qui, et ce que vous pouvez signaler comme confidentiel.`,
      ], after: [
        `**Une chose à faire dès demain, sans aucun logiciel :** appelez une personne qui a le problème, et posez-lui la question de la dernière fois. Vous n’aurez rien donné, et l’idée aura bougé.`,
      ] },
      { heading: 'Les meilleures entreprises pour développer votre idée d’application en Algérie', body: [
        `Cette page ne classe personne. Nos listes rapportent ce que chaque entreprise publie sur ses propres pages, avec la date de lecture. **Nous n’avons pas vérifié leurs contrats, leur façon de garder un secret, ni au nom de qui elles ouvrent les comptes.** Voici où regarder.`,
      ], list: [
        `**Construire une application :** les [entreprises de développement d’application](${L.apps}).`,
        `**Construire un outil interne autour d’un savoir-faire :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Travailler avec une personne indépendante :** les [plateformes de freelances](${L.freelance}).`,
        `**Être accompagné pendant le projet :** les [incubateurs et accélérateurs](${L.incub}).`,
        `**Voir ce qui existe déjà :** les [startups algériennes](${L.startups}).`,
        `**Chercher un soutien :** le [financement des startups](${L.finance}).`,
      ], after: [
        `Puis sept questions, à toutes, la nôtre comprise. **Écoutez surtout si la réponse est précise.**`,
      ], ordered: [
        `**« Qui, chez vous, lira mon message, et où sera-t-il rangé ? »**`,
        `**« Travaillez-vous déjà sur un projet voisin ? Pouvez-vous me le dire sans le décrire ? »**`,
        `**« Au nom de qui ouvrez-vous le domaine, les magasins et l’hébergement ? »**`,
        `**« Montrez-moi où le code sera déposé la première semaine, et comment je le verrai. »**`,
        `**« Quelles parties de ma règle seraient dans le téléphone, et lesquelles sur le serveur ? »**`,
        `**« Avec quelles données faites-vous les essais ? »** La bonne réponse contient le mot « inventées ».`,
        `**« Nous nous séparons dans six mois. Que me remettez-vous, et que gardez-vous ? »**`,
      ] },
      { heading: 'Symloop, et votre première ligne', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe.`,
        `Quatre points à connaître avant de nous écrire.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Demandez que la place de la règle, la liste des comptes et la remise finale y figurent, comme tout point qui compte pour vous.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, faites-la écrire dans le périmètre.`,
        `**Une démonstration toutes les deux semaines.** Venez avec votre feuille, et demandez à voir le dépôt.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `**Si vous voulez un accord écrit, demandez-le dans le premier message, à nous comme aux autres.** Et n’envoyez pas la recette dans ce message : les dix lignes suffisent. Voyez [le développement de logiciels](${L.soft}) et [les applications mobiles](${L.mobile}), puis [écrivez-nous](${L.contact}).`,
      ] },
      { heading: 'Douze questions sur la protection d’une idée', faq: [
        { q: 'Comment protéger une idée d’application ?', a: `Écrivez-la, datez-la, et gardez chaque version. Dites le problème à tous, la règle détaillée à quelques personnes après un accord écrit, et les clés à personne. Ouvrez les comptes à votre nom, recevez le code chaque semaine, et laissez la règle sur le serveur. Pour le nom, un brevet ou un contrat, demandez à l’INAPI, à l’ONDA et à un avocat.` },
        { q: 'Peut-on breveter une application ?', a: `Cette page ne peut pas répondre à votre place. Posez la question à l’INAPI, en décrivant ce qui est nouveau dans votre façon de résoudre un problème, et posez-la avant de rendre l’application publique : le fait de l’avoir montrée peut changer la réponse. Un avocat peut préparer le dossier avec vous.` },
        { q: 'Peut-on me voler mon idée d’application ?', a: `Quelqu’un peut entendre une idée et en faire quelque chose de son côté, et quelqu’un d’autre peut l’avoir sans vous. C’est pourquoi on garde la recette, les comptes, le code et les données. Dans notre exemple de trente incidents, trois restent ouverts malgré toutes les habitudes : contre ceux-là, il reste le service que vous rendez.` },
        { q: 'Faut-il signer un accord de confidentialité avant de parler à un développeur ?', a: `Pas pour un premier message qui dit le problème, pour qui et la promesse. Oui, à notre avis, avant de montrer la règle détaillée, les chiffres ou la liste des partenaires. Faites relire le texte par un avocat, et vérifiez qu’il dit ce qui est confidentiel, qui lira, et ce que deviennent les fichiers.` },
        { q: 'Que puis-je dire dans le premier message ?', a: `Dix lignes : le problème, les personnes concernées, la promesse, ce que chacun fait dans l’application, les téléphones et les langues, ce qui existe déjà, ce que vous gardez pour plus tard, vos conditions sur le code et les comptes, et une question. Le modèle complet est plus haut, prêt à copier.` },
        { q: 'Comment prouver la date de mon idée ?', a: `Gardez des versions datées, envoyées à vous-même et à deux personnes, et l’historique du code. Un service d’horodatage peut dater l’empreinte d’un fichier sans le lire. L’ONDA peut vous dire si une déclaration est possible. Ce que vaut chaque preuve dans un litige est une question pour un avocat.` },
        { q: 'À qui appartient le code de mon application ?', a: `C’est une question pour un avocat, contrat en main : ne supposez rien. Demandez que le texte nomme l’auteur, le propriétaire et le moment où le code passe de l’un à l’autre. Et dans la pratique, faites déposer le code chaque semaine dans un espace qui vous appartient.` },
        { q: 'Que faire si le développeur garde les comptes ?', a: `Demandez calmement, par écrit, le transfert de chaque compte, avec une liste. Commencez par le domaine et les magasins. La marche complète est dans [reprendre une application bloquée](${L.bloque}). Et pour le prochain projet, ouvrez vous-même les comptes et invitez les autres.` },
        { q: 'Et si une application comme la mienne existe déjà ?', a: `C’est une information, pas une condamnation. Lisez les avis, interrogez cinq personnes qui l’ont essayée, et regardez si elle fonctionne dans votre ville, votre langue et votre métier. Travaillez sur ce qui manque. Ne reprenez ni écrans, ni textes, ni nom.` },
        { q: 'Comment protéger le nom d’une application ?', a: `Cherchez-le en ligne, dans les deux magasins et parmi les domaines, en arabe et en français. Puis demandez à l’INAPI, dont le site propose une recherche d’antériorité et le dépôt de marques, ce qu’il faut faire pour votre activité. Faites-le avant d’imprimer un logo.` },
        { q: 'Peut-on lire le code d’une application publiée ?', a: `Partez du principe que ce qui est installé sur un téléphone peut être lu par une personne patiente. Le brouillage du code rend cela plus difficile, sans remplacer le reste. Laissez donc sur le serveur la règle, les listes et les clés, et n’envoyez au téléphone que des réponses.` },
        { q: 'Qui peut développer mon idée d’application en Algérie ?', a: `Des sociétés de logiciel, des agences et des personnes indépendantes. Cette page renvoie vers des listes avec leurs sources, sans classer personne. Symloop, à Alger et à Sétif, construit des applications et des logiciels sur mesure, code et comptes au nom du client. Posez les sept questions à chacune.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Dites le problème à tous, la recette à quelques-uns, les clés à personne.' },
      { after: 12, text: 'Ce qui doit rester secret ne voyage pas dans un téléphone.' },
      { after: 18, text: 'Le silence ne montre qu’une colonne : celle du risque.' },
    ],
    cta: { eyebrow: 'Votre première ligne', title: 'Quel problème, et pour qui ?', body: 'Écrivez les dix lignes, sans la recette. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.idee, kind: 'Idées', name: 'Seize problèmes à résoudre, et comment les tester' },
      { href: L.cahier, kind: 'Préparer', name: 'Le cahier des charges d’une application' },
      { href: L.choisir, kind: 'Choisir', name: 'Choisir une société de développement mobile' },
      { href: L.domaine, kind: 'Domaine', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.roles, kind: 'Droits', name: 'Rôles, droits et journal des actions' },
      { href: L.bloque, kind: 'Reprendre', name: 'Quand le développeur a disparu avec le projet' },
    ] },
  },
  en: {
    kind: 'People with an idea, founders, companies · Who sees what, dated records, accounts, code · Algeria · 2027',
    title: 'How to protect an app idea in Algeria (2027): who sees what, dated records, accounts and code',
    dek: 'Two years with an idea, four people in the know, and not one customer. Here is what to say, to whom, and what to keep in your own hands, before, during and after the build.',
    publishedAt: 'December 2026', readTime: '36 min read', author: 'Symloop', about: ['How to protect an app idea', 'Protect a software idea', 'Can someone steal my app idea', 'NDA for app development', 'Trade secret', 'Accounts and code in the client’s name', 'Dated record'],
    intro: [
      `**How to protect an app idea? Tell the problem to everybody, the recipe to those who need it, and the keys to nobody.** This whole page explains that sentence, with the words to say and the things to keep.`,
      `**An idea on its own is hard to protect.** What can be protected is what you make of it and what you control: the written and dated description, the name, the accounts, the code, the data, and the rule that stays on the server. The World Intellectual Property Organization (WIPO) says so on [its copyright page](${L.wipo}): this protection “extends only to expressions, and not to ideas”.`,
      `This page is written for three readers. The person who has an idea and has told nobody, or who hesitates to write to a company for fear of losing it. The person about to show a file to an investor, a partner or a developer. And the company that wants to put its know-how, a calculation or a list of suppliers, into an application.`,
      `**Two clarifications, once only.** This page gives no legal advice: it points to the right door and to the question to ask there. And the person, their idea, the thirty incidents, the twenty-four customers, the months and every count are constructed examples, not measurements. The official pages quoted were read on 28 December 2026.`,
    ],
    sections: [
      { heading: 'Two years in a low voice', body: [
        `The scene is constructed for the example. A person has had an app idea for two years: finding a craftsperson who really comes, on the day promised. They have told four people, each time in a low voice. None of them was a customer.`,
        `One evening, they write to a company: “I have an idea, but I cannot tell you what it is.” The company does not know what to answer. Meanwhile, the only copy of the notes is in a phone.`,
      ], after: [
        `**Nobody took anything. The idea is simply standing still.** The fear is reasonable: this project matters, and the person on the other side is a stranger. It is the remedy that is in the wrong place.`,
        `In Constantine, roses and orange blossom are distilled. Everybody can smell the rose water. What makes the maker’s name is the picking, the still, the hand, and the customers who come back. **The scent is the problem you talk about. The flask is the share you give to one person. The still stays with you.**`,
        `Six ideas hold the whole page together. Tell the problem to all, the recipe to a few, the keys to nobody. What you risk losing, in our opinion, is less the idea than the account, the code, the data and the name. A date is made while you work. What is installed on a phone can be opened. Silence has a cost. And once the app is open, what protects you is what cannot be seen from outside.`,
      ] },
      { heading: 'Six things that people call “my idea”', body: [
        `Protecting a project idea starts by cutting it into pieces. For each one: what it is, what holds it, and where to ask.`,
      ], list: [
        `**The idea.** “A craftsperson who comes on the day promised.” What holds it: very little, except what you make of it. Where to ask: your future customers.`,
        `**The recipe.** The rule that chooses which craftsperson to send, and why. What holds it: the small number of people who know it, and the server. Where to ask: a lawyer, for the written agreement.`,
        `**The expression.** The document, the drawings, the texts, the code. What holds it: a file, an author, a date. Where to ask: [ONDA](${L.onda}), the Algerian national office for copyright and related rights.`,
        `**The name and the logo.** What holds them: a search, then an application. Where to ask: [INAPI](${L.inapi}), the Algerian industrial property institute, whose site presents trademarks, patents, designs, and an appointment request.`,
        `**Access.** The accounts, the domain, the keys. What holds it: your name, your address, your phone. Where to ask: each service, on the day the account is opened.`,
        `**The data.** The customers, the craftspeople, the history. What holds it: access rights, a log, copies. Where to ask: the person who builds, and a lawyer for your obligations.`,
      ], after: [
        `**Ask at these doors before you make the thing public.** The answer may depend on it. A store page, a competition or an article may already make it public.`,
        `If you are still looking for your idea, or want to test it, two other pages are made for that: [sixteen problems worth solving](${L.idee}) and [fifteen SaaS ideas by trade](${L.saas}). Here, the idea already exists.`,
      ] },
      { heading: 'Seven people, seven shares', body: [
        `Let us take the example project and cut it into twelve pieces: the problem, who it is for, the promise, the screens, the detailed rule, the list of partners, the figures, the name, the accounts, the keys, the customers’ data, the next step.`,
        `**Choose who you are speaking to.** An open flask is shown. A flask with a tag is given on written request. A closed drawer stays closed.`,
      ], visual: 'gens', after: [
        `A friend hears 3 pieces out of 12. A company, at the first exchange, hears 4, and 2 more after a written agreement. The company that builds sees 7, and so does an investor, but not the same ones. The public page on the store shows 5, to everybody.`,
        `**Two drawers stay closed for all seven: the keys and the customers’ data.** A person who builds gets an access in their own name, not the key. And they work with invented customers.`,
        `This share is ours, for this example. Yours may be different. What matters is to have written it before the conversation, not during it.`,
      ] },
      { heading: 'Seven sentences you can really say', body: [
        `“I cannot tell you anything” closes the door. Here, for the craftsperson example, is one sentence per person. Change the trade, keep the shape.`,
      ], list: [
        `**To a friend:** “I am trying to get a craftsperson to people’s homes on the day promised. Do you know somebody who waited for nothing?”`,
        `**To a future customer:** “The last time a craftsperson did not come, what did you do next?”`,
        `**To a company, at the first exchange:** “Here is the problem, who it is for, and the promise. The screens and the rule will follow a written agreement. What do you still need to answer me?”`,
        `**To the company that builds:** “Here are the screens and the detailed rule. The accounts are in my name, each access carries a name, and the tests use invented people.”`,
        `**To an investor or a bank:** “Here is the problem, what I have checked and what I am asking for. The rule and the list exist: I show them on written request.”`,
        `**To a partner in the network:** “Here is what you will see, what you will do, and the rule that concerns you. The rest of the network is not in this document.”`,
        `**On the public page:** “A verified craftsperson comes on the day promised. Here are the screens and what you can do.”`,
      ], after: [
        `**None of these sentences gives the recipe, and each one moves the project forward.** Say what you are not showing too, simply: “that part will come later”. A limit announced calmly is easy to understand.`,
      ] },
      { heading: 'Your first message to a company, in ten lines', body: [
        `To answer you, a company needs the size of the work, not your secret rule. This model says enough and keeps the rest. Copy it and replace the words.`,
      ], preOrdered: [
        `“Hello. I am preparing an app for **families who are waiting for a craftsperson**.”`,
        `“The problem: **the craftsperson promises a day and does not come**.”`,
        `“The promise, in one sentence: **a verified craftsperson, on the day promised**.”`,
        `“Three kinds of people will use it: **families, craftspeople, and one person in the office**.”`,
        `“To begin with, people must be able to **ask, accept, confirm the arrival, and leave a review**.”`,
        `“Phones: **Android and iPhone**, in **Arabic and French**, and the network is sometimes weak.”`,
        `“What already exists: **a two-page document and the list of the first neighbourhoods**.”`,
        `“What I am keeping for later: **the rule that chooses the craftsperson**. I will show it after a written agreement.”`,
        `“I want **the code and all the accounts to be in my name** from the first day.”`,
        `“What do you need in order to answer me, and **who in your company will see this message**?”`,
      ], after: [
        `**Line 8 is the most useful one.** It says that a rule exists, that it matters, and on what condition it will be shown. Nobody has to guess, and nobody is offended.`,
        `As the conversation goes on, the next document is more complete: it is [the scope of work](${L.cahier}). To choose the company itself, see [how to choose a development company](${L.choisir}).`,
      ] },
      { heading: 'NDA for app development: when, and which questions', body: [
        `A confidentiality agreement, or NDA, is a document in which a person undertakes not to disclose certain information and not to use it for anything else. **Ask for it before the detailed file, not before saying hello.**`,
        `A template found online knows neither your project nor your country. Take these questions to a lawyer, and ask for each answer to be in the text.`,
      ], preOrdered: [
        `**What is confidential?** A precise list: the rule, the list of partners, the figures. “Everything” is hard to respect.`,
        `**For how long?** And what happens after that?`,
        `**Who else will read the files?** Employees, subcontractors, freelancers: under what commitment?`,
        `**Where will they be kept, and what becomes of them at the end?** Returned, deleted, with what confirmation?`,
        `**What is not covered?** What is already public, what the other side already knew.`,
        `**What happens if you disagree?** Which court, which language, which evidence: that is a question for the lawyer, not for us.`,
      ], after: [
        `**Read the agreement you are offered, too.** It may mainly protect the other side. Have it reviewed before signing, like any contract.`,
        `A first exchange of ten lines, without the recipe, can take place without an agreement. A thirty-page file with the rule and the list is worth waiting for a signature.`,
      ] },
      { heading: 'What an agreement does not do', body: [
        `A written agreement is useful. It does not replace the other habits.`,
      ], list: [
        `**It does not find the person who talked.** It gives a lawyer a text. It does not give them the evidence.`,
        `**It does not create the app,** or the first customer, or the trust of the craftspeople.`,
        `**It does not give an account back.** If the domain is in somebody else’s name, it is still in their name tonight.`,
        `**It does not prevent two similar ideas.** A company may receive several projects that look alike. Ask it to say so before it reads yours, and to say how it keeps the files apart.`,
      ], after: [
        `**A company may also refuse to sign before it has understood the subject.** That is not necessarily a bad sign. Give the ten lines, and keep the rule.`,
      ] },
      { heading: 'A date is made while you work', body: [
        `On the day of a disagreement, it is too late to write down what you were thinking a year ago. **The record is built during the work, in small amounts, almost without noticing.**`,
        `Here is a simple habit, every other Friday.`,
      ], preOrdered: [
        `**Write one page.** The problem, the rule as it stands, what has changed, and your name.`,
        `**Export it as a file,** with the drawings, under a clear name: “craftsperson project, version 7, 28 December 2026”.`,
        `**Send it to yourself,** and to two people who take part in the project and whom you trust.`,
        `**Never replace an old version.** Add the new one beside it.`,
        `**Keep two copies in two places,** one of which you do not carry with you.`,
      ], after: [
        `For the technical reader, two more means. **The history of the code** keeps who wrote what, and when. **A time-stamping service** follows a public text, RFC 3161, which says that such a service [“supports assertions of proof that a datum existed before a particular time”](${L.rfc}).`,
        `**What such a record is worth in a dispute is a question for a lawyer.** Ask it early: “What form of date would be useful to you, if I had to use it one day?”`,
        `Even without a dispute, the record is useful every week. A person who joins the project reads the versions and understands why the rule changed.`,
      ] },
      { heading: 'Thirty ways to lose a project', body: [
        `An idea taken by somebody makes a good story. But there are many other, more ordinary ways to lose a project. We wrote down thirty of them, for the example. The list is invented: it says nothing about how frequent they are.`,
        `**Seven habits, to add or remove.** “Closed” means that the incident may still happen, but that it no longer takes the project away.`,
      ], visual: 'pertes', after: [
        `With the written agreement and nothing else, 2 incidents out of 30 are closed, and 28 stay open. With the accounts and the code, and nothing else, 8 are closed. Add one named access per person: 13. With all seven habits: 27.`,
        `**No single habit is enough.** Each one, used without the others, closes between 2 and 4 incidents. Five incidents need two habits at once: for example, a password changed by a person who has left calls for an account in your name and for named accesses.`,
        `**And three incidents stay open, whatever you do.** Somebody has the same idea at the same time. Somebody looks at the published app, and does better. A competitor reads the public page and takes up the promise. An honest page has to say so.`,
        `Against those three, what remains is the service you give and what you add each month. We come back to this below.`,
      ] },
      { heading: 'The list, incident by incident', body: [
        `Tick the ones that could happen to you this week. All of them are invented for this page.`,
      ], list: [
        `**Accounts (4).** The former provider keeps the store account. The domain is in a cousin’s name. The map account is tied to the phone of a person who left. The messages go out from a freelancer’s account.`,
        `**Code (4).** The computer that held the only copy is lost. The freelance developer no longer answers. An older, better version cannot be found. The company that was building shuts down.`,
        `**Access (3).** A shared password circulates in a group. A person who left still reads the file. A list has been exported, and nobody knows by whom.`,
        `**Tests (3).** A test file with real customers is forwarded. A screenshot shows real phone numbers. A demonstration displays the address of a real family.`,
        `**Record (3).** A disagreement about who wrote what. The only copy of the notes is in a phone that fell into water. Two versions of the rule, and nobody knows which is the latest.`,
        `**Agreement (2).** At the end, nobody knows what becomes of the files. A subcontractor read the file, and nobody had mentioned it.`,
        `**Name (3).** The name is already in use. The logo is printed, then it has to change. On publication day, the name is taken in the store.`,
        `**Two habits at once (5).** A hosting password changed by a person who left. Code deleted by mistake by somebody who had every right. A test phone lost with the customers’ file. A co-founder who leaves with a different memory of the arrangement. A file passed on, with nobody knowing what was confidential.`,
      ], after: [
        `If you are already living through one of the first, another page tells what comes next: [taking back an app when the developer has disappeared](${L.bloque}).`,
      ] },
      { heading: 'The accounts: opened by, in the name of, recovered by', body: [
        `Take a sheet of paper, three columns, one line per account. **The question is not “who has the password?” but “who can recover it if it is changed tonight?”** The recovery address and phone must be yours.`,
      ], list: [
        `**The domain name.** In your company’s name, or in yours. See [who owns what, domain and hosting](${L.domaine}).`,
        `**The two app stores.** The account is yours, and the others are invited into it. The steps are in [publishing an app](${L.publier}).`,
        `**Hosting and the database.** Your account, your invoice, and named accesses.`,
        `**The code repository.** A space that belongs to you, from the first week.`,
        `**Messages.** SMS, email, notifications: the sender carries your name.`,
        `**Payment.** The contract is between you and the service, never in the name of the person who builds.`,
        `**The map and other paid services.** One key per service, with a spending limit if the service offers one.`,
        `**Analytics and error reports.** Easy to forget in the list, although data passes through them.`,
      ], after: [
        `**Try one recovery, just once.** Choose an account, press “forgotten password”, and see where the message arrives. If it reaches somebody else, you know what to do before tomorrow.`,
      ] },
      { heading: 'The code, in your hands from the first week', body: [
        `The first way to protect software is to have it. **The code is stored in a space that belongs to you, from the very first lines,** and not “at the end”, on a USB stick.`,
        `You do not need to read it. You need to see that it arrives.`,
      ], list: [
        `**A repository in your name,** into which the company is invited. When it leaves, you withdraw the invitation, and the code stays.`,
        `**A delivery every week,** visible by its date, even when nothing shows on the screen.`,
        `**A file that explains how to start it.** Ask for a trial: another person follows the file, and the app starts.`,
        `**The list of what is not yours:** libraries, templates, images. Ask on what conditions you may use them.`,
      ], after: [
        `**Withdrawing an access does not erase what has already been copied.** GitHub says so in [its documentation](${L.github}): when a collaborator is removed, their online copies (forks) of a private repository are deleted, but the person keeps the copies on their own computer. That is normal: the code had to be copied in order to work on it.`,
        `So, two rules. The written agreement says what becomes of that copy at the end. And nothing secret, neither a key nor a real customer, is ever in the code.`,
      ] },
      { heading: 'In the phone, or on the server?', body: [
        `Protecting a mobile app calls for one decision that can be understood without being technical. **An installed app is an object handed to the person.** What it contains can be read by somebody patient. What stays on the server only comes out one answer at a time.`,
        `Eight ingredients, two places. Tick what goes in the phone, and watch four counts: what can be read, what should have stayed with you, what can be done without a network, and the requests to the server for one search.`,
      ], visual: 'lieu', after: [
        `The starting position is wrong on purpose. Four ingredients can be read, 3 of which should be kept: the order of the results, the list of partners, and the key of a paid service. Move them. Put the checks on the forms and the last list viewed in their place: 3 readable ingredients, none to keep, still 3 things out of 6 without a network, and 2 requests instead of 4.`,
        `**Neither all nor nothing.** Everything in the phone: no waiting, and all five secrets are out. Nothing in the phone: no secret is out, but nothing can be done without a network, and one search takes 7 requests. The recipe and the keys go on the server. The comfort goes in the pocket.`,
        `**The screens can be seen in any case.** Whoever uses the app sees its texts and pictures. Do not try to hide them: make them good.`,
        `Somebody will mention code obfuscation. OWASP, which publishes security references for mobile apps, places [this measure among the additional defences](${L.masvs}): it can make it more difficult to extract information, and the app must still meet the other requirements. It is one more layer. For the others, see [how to secure an app](${L.securiser}).`,
      ] },
      { heading: 'The keys: for nobody, and changed when somebody leaves', body: [
        `A key is a long password that one program uses to talk to another: the map, the text messages, the payment. Whoever holds it can act in your name, and on your account.`,
      ], list: [
        `**Never in the code, never in a message, never in a screenshot.** A secret manager is made for this, with the list of the people who can open it.`,
        `**One key per use.** The test key does not open the real system.`,
        `**A person leaves, the keys change.** The same day, even if they leave on good terms. It is not a reproach: it is a rule, announced on arrival.`,
        `**It has been rehearsed.** A key has already been changed once without stopping the service, on a quiet morning.`,
      ], after: [
        `To know who opened what, and when, you need rights and a log: that is the subject of [roles, rights and the activity log](${L.roles}).`,
      ] },
      { heading: 'Tests with invented people', body: [
        `A file of real customers sent “for testing” is a leak that you organise yourself. It never needs to leave.`,
      ], list: [
        `**Invent fifty families and twenty craftspeople.** Imagined names, addresses that do not exist, numbers that ring at nobody’s home.`,
        `**Invent the difficult cases too:** a very long name, a name in Arabic, an address without a number, two people with the same name.`,
        `**Replace the recipe as well.** To build the screen, a simple rule is enough. The real one is placed on the server, by few people.`,
        `**Give the test screen another colour,** so that nobody mistakes it for the real one.`,
      ], after: [
        `Ask for the file of invented people in writing, in the list of what is delivered. It will be used for every new version.`,
      ] },
      { heading: 'Freelancer, employee, co-founder, agency: what to write down', body: [
        `Four situations, four different sheets. Here is what each should contain. **The exact form, and what applies to each status, is a question for a lawyer.**`,
      ], list: [
        `**A freelance developer.** What is delivered, on what date, in which repository. Who owns the work, and from what moment. What becomes of their copies. Who replaces them if they are unavailable.`,
        `**An employee.** What they create for the company, and what they keep of their personal projects. The accesses given on arrival and returned on departure, with a list.`,
        `**A co-founder.** What they bring: money, time, contacts, code. What happens if they leave. The next part is about this.`,
        `**An agency or a company.** The names of the people who will have access, subcontractors included. Accounts and code in the client’s name. What is handed over at the end, and how it is checked.`,
      ], after: [
        `**The same document for everybody suits nobody.** And a friendly message on the first day does not replace a document reviewed by a lawyer. If you are looking for an independent person, see [the freelance platforms in Algeria](${L.freelance}).`,
      ] },
      { heading: 'The co-founder: the conversation to have at the start', body: [
        `It is easy to put this conversation off because you get on well. That is exactly the right time to have it. Answer together, in writing, then take the sheet to a lawyer.`,
      ], preOrdered: [
        `**Who does what, each week?** Not “we will see”. Tasks and a name.`,
        `**What does each of us bring,** and what belongs to the project rather than to the person?`,
        `**If one of us leaves in three months, what do they keep?** And in three years?`,
        `**Who decides when we disagree?**`,
        `**In whose name are the accounts today?** If the company does not exist yet, whose, and how will they be moved later?`,
      ], after: [
        `**An awkward answer today costs one evening.** Date the sheet, keep it with the versions of the project, and read it again when something changes.`,
      ] },
      { heading: 'Investor, bank, competition: two documents', body: [
        `A competition file is read by people you do not know. An investor may look at several similar projects. That is their job. So prepare two documents, not a single one that you cut up in a hurry.`,
      ], list: [
        `**The short one, two pages, that can be left on a table.** The problem, who it is for, the promise, what you have checked with real people, what you are asking for, and how to reach you.`,
        `**The long one, handed to a named person.** The rule, the list of partners, the detailed figures. Their name and the date are on every page. It leaves after a written request, and after an agreement if your lawyer advises it.`,
      ], after: [
        `**Before a competition, read its rules.** Who reads the file? Is it published? What becomes of it? If your project contains an invention, put the question to INAPI first.`,
        `For the label, see [the startup label, file and conditions](${L.label}). For places that support projects, the [list of incubators](${L.incub}), and for money, the list of [startup funding and support](${L.finance}).`,
      ] },
      { heading: 'What silence costs', body: [
        `The person in our scene has not questioned a single future customer, so as to take no risk. Let us put the two risks side by side.`,
        `Here are twenty-four example customers. Each one teaches something to the person who asks. Two out of twenty-four would be able, and willing, to build the same app. **They hear the problem. None of them hears the recipe.** Move the slider.`,
      ], visual: 'silence', after: [
        `After 12 people: 4 confirm the need, 1 has a need elsewhere, 2 already use something else. Out of 12 planned functions, 2 are dropped before being built, and 2 others that were missing are discovered. On the other side: 1 person able to build the same thing has heard the problem.`,
        `After all 24: 5 functions dropped, 3 discovered, and 2 people able to do the same have heard the problem.`,
        `At zero, the risk is nil, and so is the knowledge. **We are not telling you where to put the slider. We are saying that there are two sides, and that silence shows only one.**`,
        `Our opinion, and it is only an opinion: 24 people who have heard the problem are worth more than 12 functions built without asking anybody.`,
      ] },
      { heading: 'Asking questions without giving the recipe', body: [
        `A good conversation is about the other person’s life, not about your app. You learn more, and you say less.`,
      ], preOrdered: [
        `**Start with the last time.** “Tell me about the last time this happened to you.”`,
        `**Ask what they did next,** and how much time it cost them.`,
        `**Ask what they use today.** A notebook, a neighbour, a message group: those are your real competitors.`,
        `**Give the promise, in one sentence, and stop talking.** Write down their exact words.`,
        `**End with a small action.** “Would you like to be told when it opens?” A phone number left with you says more than a compliment.`,
      ], after: [
        `If somebody asks “and how will you choose the craftsperson?”, answer simply: “That is the part I am working on. What would be fair, for you?” You have kept the recipe, and been given an idea.`,
      ] },
      { heading: 'The name, before the logo', body: [
        `The name is the part of the project that everybody will see, and one that is easy to check too late. Do it in this order, before printing anything.`,
      ], preOrdered: [
        `**Look for it everywhere.** Search engine, social networks, in Arabic and in French, with two or three spellings.`,
        `**Look for it in the two app stores.** A very close name is enough for your customers to make a mistake.`,
        `**Check the domain.** If it is free, reserve it in your name.`,
        `**Put the question to INAPI.** Its site offers a prior search for trademarks, trademark filing and an appointment request. Ask: “Is this name available for my activity, what should I file, and in what order?”`,
        `**Only then, the logo, the cards and the shop fronts.** Keep the original file of the logo, and a written note from the person who drew it.`,
      ], after: [
        `**Keep two names in reserve until the end.** It is easier to give up a name when the next one is ready.`,
      ] },
      { heading: 'What the app stores say', body: [
        `Both stores have rules on copies and on impersonation. They apply to other people’s apps, and to yours.`,
      ], list: [
        `**Apple’s App Store.** Point 4.1 of [its guidelines](${L.apple}) starts with “Come up with your own ideas.” It asks developers not to simply copy a popular app, and forbids using another developer’s icon, brand or product name without their approval. Apple also publishes a dispute form for App Store content.`,
        `**Google Play.** [The impersonation policy](${L.google}) does not allow apps that mislead people by passing for somebody else or for another app. The icon, the title and the description are concerned. For a trademark, another Google page, on intellectual property, encourages owners to contact the developer first, then offers a form.`,
      ], after: [
        `**So a name, an icon, texts or pictures that were taken can be reported.** These rules say nothing about reserving an idea. The store decides, and this page promises no result. Before filling in a form, ask a lawyer what you can state.`,
      ] },
      { heading: 'Somebody publishes an app that looks like yours', body: [
        `The first evening is unpleasant. Do not publish anything that evening. Five steps, in order.`,
      ], preOrdered: [
        `**Date it.** Captures of the page, the screens, the date of the update and the developer’s name. File them with your own record.`,
        `**Compare the expression, not the idea.** Your sentences, your pictures, your icon, your name? Or only the same problem, solved in another way?`,
        `**Talk to a lawyer,** with both files side by side. Ask what is possible, and what is not worth the effort.`,
        `**Use the stores’ forms,** if the lawyer advises it, with facts and without adjectives.`,
        `**Go back to your customers.** Ask them what they still lack. That is the work the other app cannot do for you.`,
      ], after: [
        `**Avoid public accusations.** The likeness may be a coincidence, and your message will remain.`,
      ] },
      { heading: 'Seen from outside, month after month', body: [
        `Once the app is open, everybody sees the screens, the name and the prices. Here are eighteen months of an example app. A flat line: what can be seen from outside. A liquid that rises: what a newcomer does not have. **It is an example, not a forecast.**`,
      ], visual: 'mois', after: [
        `In the ninth month, 16 things can still be seen from outside: 14 screens, the name, the price list. What cannot be seen: 166 things, including 37 partners verified one by one (here, craftspeople), 16 corrected rules, 57 complaints dealt with and 56 customers who came back.`,
        `**The dotted line shows a stop at month 6.** It stays at 96. At month 18, the gap is 332. An app that you stop improving gives others time to arrive.`,
        `The total mixes different things, and predicts nothing. It is only a reminder of where to look. Copying a screen is one thing. Having verified 37 partners, one by one, is another.`,
      ] },
      { heading: 'Your idea already exists? Look more closely', body: [
        `You look for your idea in an app store, and there it is. The first reaction is to give everything up. Wait an hour. At the very least, it shows that somebody else has seen the problem.`,
      ], list: [
        `**Read the reviews, above all the average ones.** They say what is missing, in the customers’ own words.`,
        `**See where it really works:** in your town, in your language, with your means of payment?`,
        `**Look at the date of the last update.** A store page can stay online long after the team has gone.`,
        `**Find out what happens after the first use.** Does the craftsperson come? Who answers when they do not?`,
        `**Question five people who have tried it.** Why did they carry on, or stop?`,
      ], after: [
        `**And if you are the one taking inspiration from another app?** Look at the problem, not at the screens. Close the app, talk to customers, then draw. No text, no picture, no icon, no name taken from it. You ask for that respect for your own work: it starts with yours.`,
        `To see who already exists near you, the list of [Algerian startups](${L.startups}) is a good place to start.`,
      ] },
      { heading: 'Your idea and AI assistants', body: [
        `An assistant helps to write the document, to prepare the questions, to find forgotten cases. Before you paste your recipe into it, take two minutes.`,
      ], list: [
        `**Read the settings and the terms of the account you use.** Is what you write kept? Can it be used to improve the service? Who can read it? The answer depends on the service and on the type of account.`,
        `**Prefer the company’s account** to a personal account opened one evening.`,
        `**Describe the problem, keep the rule.** “A rule chooses the craftsperson” is enough to have a screen written.`,
        `**Never keys, never real customers,** even “just to fix a bug”.`,
        `**A private AI is possible,** on your own servers or in Europe, when documents must not go out. It is one of the subjects of [our AI systems](${L.ai}).`,
      ], after: [
        `**Our opinion: remaking screens is becoming faster with these tools.** If that is so, the value moves to what cannot be remade by looking: the data, the network of partners, the service. For the use of these tools in a real project, see [creating an app with AI](${L.creeria}).`,
      ] },
      { heading: 'The know-how of a company that already exists', body: [
        `Your company has a price calculation, a mixture, a list of suppliers built up over twenty years. You want to put them in an application, and you are afraid of seeing them leave through an export.`,
        `WIPO describes [a trade secret](${L.wipots}) through three elements: the information is commercially valuable because it is secret, it is known only to a limited group of people, and its holder takes reasonable steps to keep it secret. This is a general description, not a statement of Algerian law. But these three elements make a good working list.`,
      ], preOrdered: [
        `**Name what is secret.** One page: this calculation, this list, this setting. The rest is not.`,
        `**Write down who knows it today.** Names. If the list is longer than expected, you have just learned something.`,
        `**The application gives the result, not the formula.** The screen shows the price. The calculation stays on the server.`,
        `**Export is a separate right.** Few people can download the whole list. The others see one record at a time.`,
        `**The log is read.** One person looks, every week, at who exported what. A log that nobody opens protects nothing.`,
      ], after: [
        `**WIPO adds a limit:** the owner of such a secret cannot stop another person from using the same information if they found it by themselves. So a secret is kept by what you do, not only by what you sign.`,
        `Ask a lawyer what applies to your company, your employees and your partners. For the tool that will carry these rules, see [custom software development](${L.sm}).`,
      ] },
      { heading: 'Patent an app, protect a software idea: whom to ask', body: [
        `Are you looking for how to “patent an app idea”? This page does not say whether your project can be patented: it does not know, and the answer depends on what exactly you have made. Here are the doors, and the questions to ask there.`,
      ], list: [
        `**At INAPI** ([inapi.dz](${L.inapi})): “Here is what my invention does, and what is new. Is it a matter for a patent? What must I prepare? What happens if I show it before filing? And for the name and the logo?”`,
        `**At ONDA** ([onda.dz](${L.onda})): “I have written a document, drawings, a program. Can I declare them, in what form, and what does that declaration prove?” Its site offers online membership and online declaration.`,
        `**To a lawyer:** “Who is the author of the code, if a company writes it for me? What must the contract say? What record should I keep? And if I want to work in other countries?”`,
      ], after: [
        `**Ask these questions before a public page, a competition, a video or an article.** Having already shown the thing may change the answer.`,
        `Be careful with answers that come too fast, in both directions: “everything can be patented” and “nothing can be protected”. Ask for the answer in writing, for your own case.`,
      ] },
      { heading: 'Twelve words for the technical reader', body: [
        `To prepare the meeting, one sentence per word.`,
      ], list: [
        `**Repository.** The place where the code lives, with its whole history.`,
        `**Commit.** A recorded change, with an author, a date and a message.`,
        `**Hash.** A short string of characters calculated from a file: change one letter, and it changes.`,
        `**Time-stamp.** A date put by a service on a hash, without showing it the file.`,
        `**Secret manager.** The service that keeps the keys, and records who asks for them.`,
        `**Key rotation.** The replacement of a key by a new one, without stopping the service.`,
        `**Least privilege.** Each person gets the rights their work needs, and not one more.`,
        `**Obfuscation.** The installed code is made hard to read: one more layer, not a safe.`,
        `**Server-side logic.** The rule runs on the server, and the phone receives only the result.`,
        `**App signing.** The signature that ties each version to its publisher: ask who holds the key.`,
        `**App transfer.** Moving an app from one developer account to another.`,
        `**Escrow.** A third party keeps the code, and hands it over in the cases written in the contract.`,
      ] },
      { heading: 'Building while keeping control, step by step', body: [
        `No durations here. At each step, a proof that you can look at yourself.`,
      ], preOrdered: [
        `**The dated document.** Proof: two versions, three recipients.`,
        `**Ten future customers questioned.** Proof: ten pages of notes, in their words.`,
        `**The name searched, the domain reserved, the question put to INAPI.** Proof: a written answer, or an appointment.`,
        `**The ten lines sent to three companies.** Proof: three answers that you can compare.`,
        `**The agreement and the contract reviewed by a lawyer.** Proof: an annotated version. Only then is the detailed rule shown.`,
        `**The accounts opened in your name.** Proof: a password recovery message arrives with you.`,
        `**The first code in your repository.** Proof: you see the date and the author.`,
        `**The recipe placed on the server.** Proof: the list of the eight ingredients, with their place, signed by the technical person.`,
        `**A rehearsal of the separation.** Proof: another person starts the app with your repository and your documentation, without help.`,
      ], after: [
        `**The ninth step is the easiest to forget.** Do it while everything is going well. Tests, demonstrations and going live have their own page: [releasing an app without breaking it](${L.livrer}).`,
      ] },
      { heading: 'The one-page sheet to prepare tonight', body: [
        `One sheet, eight lines, no technical knowledge.`,
      ], preOrdered: [
        `**The problem,** in one sentence that a child understands.`,
        `**The promise,** in one sentence too.`,
        `**The recipe,** in three sentences, on another sheet. Write on it: “to be shown after an agreement”.`,
        `**Who knows what today.** All the names, even the cousin’s.`,
        `**The accounts already opened,** with the recovery address of each.`,
        `**Three possible names,** and the date on which you searched for them.`,
        `**Three future customers to call,** with their numbers.`,
        `**Two questions for INAPI or ONDA, and two for a lawyer.**`,
      ], after: [
        `**Take a picture of it, send it to yourself, and send it to a person you trust.** You have just created the first date of your project.`,
      ] },
      { heading: 'When to worry less, and when to stop first', body: [
        `The same caution does not suit every project.`,
      ], list: [
        `**You can speak more freely** if your strength is a service given in one town, with people you know. Describing it does not give it away.`,
        `**You can also** if the idea is already known, and your difference is doing it well.`,
        `**Stop and take advice first** if you have an invention: a device, a process, a new technical way of solving a problem.`,
        `**Stop too** if the project rests on a formula, on a partner’s data, or on a secret that is not yours.`,
        `**And before a public contract** or a call for tenders: ask what will be read, by whom, and what you can mark as confidential.`,
      ], after: [
        `**One thing to do tomorrow, without any software:** call a person who has the problem, and ask them about the last time. You will have given nothing away, and the idea will have moved.`,
      ] },
      { heading: 'The best companies to develop your app idea in Algeria', body: [
        `This page ranks nobody. Our lists report what each company publishes on its own pages, with the date on which we read it. **We have not checked their contracts, the way they keep a secret, or in whose name they open accounts.** Here is where to look.`,
      ], list: [
        `**To build an app:** the [app development companies](${L.apps}).`,
        `**To build an internal tool around know-how:** [custom software development](${L.sm}).`,
        `**To work with an independent person:** the [freelance platforms](${L.freelance}).`,
        `**To be supported during the project:** the [incubators and accelerators](${L.incub}).`,
        `**To see what already exists:** the [Algerian startups](${L.startups}).`,
        `**To look for support:** [startup funding](${L.finance}).`,
      ], after: [
        `Then seven questions, to all of them, ours included. **Listen above all for a precise answer.**`,
      ], ordered: [
        `**“Who in your company will read my message, and where will it be kept?”**`,
        `**“Are you already working on a similar project? Can you tell me so without describing it?”**`,
        `**“In whose name do you open the domain, the stores and the hosting?”**`,
        `**“Show me where the code will be stored in the first week, and how I will see it.”**`,
        `**“Which parts of my rule would be in the phone, and which on the server?”**`,
        `**“What data do you use for the tests?”** The right answer contains the word “invented”.`,
        `**“We part ways in six months. What do you hand over, and what do you keep?”**`,
      ] },
      { heading: 'Symloop, and your first line', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI on the client’s servers or in Europe.`,
        `Four things to know before writing to us.`,
      ], list: [
        `**A written scope before starting.** Ask for the place of the rule, the list of accounts and the final handover to be in it, like any point that matters to you.`,
        `**Code and accounts in the client’s name.** For another rule, have it written in the scope.`,
        `**A demo every two weeks.** Come with your sheet, and ask to see the repository.`,
        `**Rated 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `**If you want a written agreement, ask for it in the first message, from us as from anybody else.** And do not send the recipe in that message: the ten lines are enough. See [software development](${L.soft}) and [mobile apps](${L.mobile}), then [write to us](${L.contact}).`,
      ] },
      { heading: 'Twelve questions about protecting an idea', faq: [
        { q: 'How do I protect an app idea?', a: `Write it down, date it, and keep every version. Tell everybody the problem, show the detailed rule to a few people after a written agreement, and give the keys to nobody. Open the accounts in your name, receive the code every week, and leave the rule on the server. For the name, a patent or a contract, ask INAPI, ONDA and a lawyer.` },
        { q: 'Can I patent an app?', a: `This page cannot answer in your place. Put the question to INAPI, describing what is new in your way of solving a problem, and do it before making the app public: having shown it may change the answer. A lawyer can prepare the file with you.` },
        { q: 'Can someone steal my app idea?', a: `Somebody may hear an idea and do something with it, and somebody else may have it without you. That is why you keep the recipe, the accounts, the code and the data. In our example of thirty incidents, three stay open in spite of every habit: against those, what remains is the service you give.` },
        { q: 'Do I need an NDA before talking to an app developer?', a: `Not for a first message that gives the problem, who it is for and the promise. Yes, in our opinion, before showing the detailed rule, the figures or the list of partners. Have the text reviewed by a lawyer, and check that it says what is confidential, who will read it, and what becomes of the files.` },
        { q: 'What can I say in the first message?', a: `Ten lines: the problem, the people concerned, the promise, what each person does in the app, the phones and languages, what already exists, what you are keeping for later, your conditions on code and accounts, and a question. The full model is above, ready to copy.` },
        { q: 'How do I prove the date of my idea?', a: `Keep dated versions, sent to yourself and to two people, and the history of the code. A time-stamping service can date the hash of a file without reading it. ONDA can tell you whether a declaration is possible. What each piece of evidence is worth in a dispute is a question for a lawyer.` },
        { q: 'Who owns the code of my app?', a: `That is a question for a lawyer, with the contract in hand: assume nothing. Ask for the text to name the author, the owner and the moment when the code passes from one to the other. And in practice, have the code stored every week in a space that belongs to you.` },
        { q: 'What if the developer keeps the accounts?', a: `Ask calmly, in writing, for the transfer of each account, with a list. Start with the domain and the stores. The full procedure is in [taking back a blocked app](${L.bloque}). And for the next project, open the accounts yourself and invite the others.` },
        { q: 'What if an app like mine already exists?', a: `It is information, not a verdict. Read the reviews, question five people who have tried it, and see whether it works in your town, your language and your trade. Work on what is missing. Take no screens, no texts and no name from it.` },
        { q: 'How do I protect the name of an app?', a: `Search for it online, in both stores and among domain names, in Arabic and in French. Then ask INAPI, whose site offers a prior search and trademark filing, what has to be done for your activity. Do it before printing a logo.` },
        { q: 'Can the code of a published app be read?', a: `Work on the assumption that what is installed on a phone can be read by a patient person. Obfuscation makes this more difficult, without replacing the rest. So leave the rule, the lists and the keys on the server, and send the phone nothing but answers.` },
        { q: 'Who can develop my app idea in Algeria?', a: `Software companies, agencies and independent people. This page points to lists with their sources, and ranks nobody. Symloop, in Algiers and Sétif, builds apps and custom software, with code and accounts in the client’s name. Put the seven questions to each of them.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'Tell the problem to everybody, the recipe to a few, the keys to nobody.' },
      { after: 12, text: 'What must stay secret does not travel in a phone.' },
      { after: 18, text: 'Silence shows only one side: the risk.' },
    ],
    cta: { eyebrow: 'Your first line', title: 'Which problem, and for whom?', body: 'Write the ten lines, without the recipe. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.idee, kind: 'Ideas', name: 'Sixteen problems worth solving, and how to test them' },
      { href: L.cahier, kind: 'Prepare', name: 'The scope of work for an app' },
      { href: L.choisir, kind: 'Choose', name: 'Choosing a mobile development company' },
      { href: L.domaine, kind: 'Domain', name: 'Domain name and hosting: who owns what' },
      { href: L.roles, kind: 'Rights', name: 'Roles, rights and the activity log' },
      { href: L.bloque, kind: 'Take back', name: 'When the developer has disappeared with the project' },
    ] },
  },
  ar: {
    kind: 'أصحاب أفكار، مؤسسون، شركات · من يرى ماذا، آثار مؤرَّخة، حسابات، شيفرة · الجزائر · 2027',
    title: 'كيف تحمي فكرة تطبيق في الجزائر (2027): من يرى ماذا، وآثار مؤرَّخة، وحسابات وشيفرة باسمك',
    dek: 'فكرة عمرها سنتان، وأربعة أشخاص يعرفونها، ولا زبون واحد. إليك ما تقوله، ولمن تقوله، وما تحتفظ به بين يديك، قبل البناء وأثناءه وبعده.',
    publishedAt: 'ديسمبر 2026', readTime: '36 دقيقة قراءة', author: 'Symloop', about: ['كيف تحمي فكرة تطبيق', 'حماية فكرة مشروع في الجزائر', 'تسجيل فكرة تطبيق', 'حماية برنامج', 'اتفاقية عدم إفشاء', 'السر التجاري', 'الحسابات والشيفرة باسم الزبون', 'أثر مؤرَّخ'],
    intro: [
      `**كيف تحمي فكرة تطبيق؟ قل المشكلة للجميع، والوصفة لمن يحتاج إليها، ولا تعطِ المفاتيح لأحد.** هذه الصفحة كلها تشرح هذه الجملة، مع الكلمات التي تقولها والأشياء التي تحتفظ بها.`,
      `**الفكرة وحدها صعبة الحماية.** وما يمكن حمايته هو ما تصنعه منها وما تمسكه بيدك: الوصف المكتوب والمؤرَّخ، والاسم، والحسابات، والشيفرة، والبيانات، والقاعدة التي تبقى على الخادم. تقول المنظمة العالمية للملكية الفكرية (الويبو) ذلك في [صفحتها عن حق المؤلف](${L.wipo}): هذه الحماية «تشمل أوجه التعبير فقط، ولا تشمل الأفكار» (الترجمة من عندنا).`,
      `كُتبت هذه الصفحة لثلاثة قرّاء. من لديه فكرة ولم يخبر بها أحداً، أو يتردد في مراسلة شركة خوفاً من أن تُؤخذ منه. ومن يستعد لعرض ملف على مستثمر أو شريك أو مطوّر. والشركة التي تريد أن تضع خبرتها، من حساب أو قائمة مورّدين، داخل تطبيق.`,
      `**توضيحان، مرة واحدة فقط.** لا تقدم هذه الصفحة أي استشارة قانونية: هي تدلّ على الباب المناسب وعلى السؤال الذي يُطرح عنده. والشخص، وفكرته، والحوادث الثلاثون، والزبائن الأربعة والعشرون، والأشهر، وكل الأعداد أمثلة مركّبة وليست قياسات. وقد قُرئت الصفحات الرسمية المذكورة يوم 28 ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'سنتان من الكلام بصوت منخفض', body: [
        `المشهد مركّب للمثال. شخص لديه فكرة تطبيق منذ سنتين: إيجاد حرفي يأتي فعلاً، في اليوم الموعود. تحدث عنها إلى أربعة أشخاص، بصوت منخفض في كل مرة. ولم يكن أي منهم زبوناً.`,
        `وذات مساء كتب إلى شركة: «لديّ فكرة، لكنني لا أستطيع أن أخبركم بها.» فلم تعرف الشركة بماذا تجيب. وفي أثناء ذلك، النسخة الوحيدة من الملاحظات موجودة في هاتف.`,
      ], after: [
        `**لم يأخذ أحد شيئاً. الفكرة واقفة في مكانها فقط.** والخوف معقول: فهذا المشروع مهم، والطرف المقابل شخص لا تعرفه. لكن العلاج موضوع في غير مكانه.`,
        `في قسنطينة يُقطَّر الورد وزهر البرتقال. وكل الناس يستطيعون أن يشمّوا القارورة. أما ما يصنع اسم البيت فهو القطف، والإنبيق، واليد، والزبائن الذين يعودون. **العطر هو المشكلة التي تحكيها. والقارورة هي النصيب الذي تعطيه لشخص. أما الإنبيق فيبقى عندك.**`,
        `ست أفكار تحمل الصفحة كلها. تُقال المشكلة للجميع، والوصفة للقليل، ولا تُعطى المفاتيح لأحد. وما قد تفقده، في رأينا، ليس الفكرة بقدر ما هو الحساب والشيفرة والبيانات والاسم. والتاريخ يُصنع أثناء العمل. وما هو مثبَّت على هاتف يمكن فتحه. وللصمت ثمن. وبعد افتتاح التطبيق، ما يحميك هو ما لا يُرى من الخارج.`,
      ] },
      { heading: 'ستة أشياء نسميها كلها «فكرتي»', body: [
        `تبدأ حماية فكرة مشروع في الجزائر بتقسيمها. ولكل جزء ثلاثة أسئلة: ما هو، وما الذي يحفظه، وأين نسأل عنه.`,
      ], list: [
        `**الفكرة.** «حرفي يأتي في اليوم الموعود.» ما يحفظها: القليل، ما عدا ما تصنعه منها. أين تسأل: عند زبائنك المحتملين.`,
        `**الوصفة.** القاعدة التي تختار أي حرفي نرسل، ولماذا. ما يحفظها: قلة من يعرفها، والخادم. أين تسأل: عند محامٍ، من أجل الاتفاق المكتوب.`,
        `**التعبير.** الوثيقة والرسوم والنصوص والشيفرة. ما يحفظه: ملف، ومؤلف، وتاريخ. أين تسأل: عند [الديوان الوطني لحقوق المؤلف والحقوق المجاورة ONDA](${L.onda}).`,
        `**الاسم والشعار.** ما يحفظهما: بحث، ثم طلب. أين تسأل: عند [المعهد الوطني الجزائري للملكية الصناعية INAPI](${L.inapi})، ويعرض موقعه العلامات وبراءات الاختراع والرسوم والنماذج، وطلب موعد.`,
        `**الدخول.** الحسابات والنطاق والمفاتيح. ما يحفظه: اسمك وعنوانك وهاتفك. أين تسأل: عند كل خدمة، يوم فتح الحساب.`,
        `**البيانات.** الزبائن والحرفيون والسجل السابق. ما يحفظها: صلاحيات، وسجل عمليات، ونسخ. أين تسأل: عند من يبني، وعند محامٍ بشأن التزاماتك.`,
      ], after: [
        `**اطرح أسئلتك عند هذه الأبواب قبل أن تجعل الشيء علنياً.** فقد يتوقف الجواب على ذلك. وقد تجعله صفحة في متجر، أو مسابقة، أو مقال، علنياً من قبل.`,
        `إذا كنت ما زلت تبحث عن فكرتك، أو تريد أن تختبرها، فهناك صفحتان لذلك: [ست عشرة مشكلة تستحق الحل](${L.idee}) و[خمس عشرة فكرة SaaS حسب المهنة](${L.saas}). أما هنا، فالفكرة موجودة.`,
      ] },
      { heading: 'سبعة أطراف، وسبعة أنصبة', body: [
        `لنأخذ مشروع المثال ونقسمه إلى اثني عشر عنصراً: المشكلة، ولمن هو التطبيق، والوعد، والشاشات، والقاعدة المفصّلة، وقائمة الشركاء، والأرقام، والاسم، والحسابات، والمفاتيح، وبيانات الزبائن، والخطوة التالية.`,
        `**اختر الطرف الذي تتحدث إليه.** القارورة المفتوحة تُعرض. والقارورة التي عليها بطاقة تُعطى بطلب مكتوب. والدرج المغلق يبقى مغلقاً.`,
      ], visual: 'gens', after: [
        `يسمع الصديق ثلاثة عناصر من أصل 12. وتسمع الشركة في أول تواصل أربعة، ثم عنصرين بعد اتفاق مكتوب. وترى الشركة التي تبني سبعة، ويرى المستثمر سبعة أيضاً، لكنها ليست نفسها. وتعرض الصفحة العامة في المتجر خمسة، للجميع.`,
        `**ويبقى درجان مغلقين أمام الأطراف السبعة: المفاتيح وبيانات الزبائن.** فمن يبني يحصل على دخول باسمه، لا على المفتاح. ويعمل بزبائن مختلَقين.`,
        `هذا التقسيم من عندنا، لهذا المثال. وقد يكون تقسيمك مختلفاً. المهم أن تكتبه قبل الحديث، لا أثناءه.`,
      ] },
      { heading: 'سبع جمل يمكن أن تقولها فعلاً', body: [
        `جملة «لا أستطيع أن أقول شيئاً» تغلق الباب. وهذه، لمثال الحرفي، جملة لكل طرف. غيّر المهنة، واحتفظ بالشكل.`,
      ], list: [
        `**لصديق:** «أحاول أن يصل الحرفي إلى بيوت الناس في اليوم الموعود. هل تعرف أحداً انتظر بلا فائدة؟»`,
        `**لزبون محتمل:** «في آخر مرة لم يأتِ فيها الحرفي، ماذا فعلت بعد ذلك؟»`,
        `**لشركة، في أول تواصل:** «هذه هي المشكلة، ولمن الحل، والوعد. أما الشاشات والقاعدة فتأتي بعد اتفاق مكتوب. ماذا ينقصكم لتجيبوني؟»`,
        `**للشركة التي تبني:** «هذه هي الشاشات والقاعدة المفصّلة. الحسابات باسمي، وكل دخول يحمل اسم صاحبه، والاختبارات تُجرى بأشخاص مختلَقين.»`,
        `**لمستثمر أو بنك:** «هذه هي المشكلة، وما تحققت منه، وما أطلبه. القاعدة والقائمة موجودتان: أعرضهما بطلب مكتوب.»`,
        `**لشريك في الشبكة:** «هذا ما ستراه، وما ستفعله، والقاعدة التي تخصك. أما باقي الشبكة فليس في هذه الوثيقة.»`,
        `**في الصفحة العامة:** «حرفي متحقَّق منه يأتي في اليوم الموعود. هذه هي الشاشات، وهذا ما يمكنك فعله.»`,
      ], after: [
        `**لا تعطي أي من هذه الجمل الوصفة، وكل واحدة منها تدفع المشروع إلى الأمام.** وقل أيضاً ما لا تعرضه، ببساطة: «هذا الجزء سيأتي لاحقاً». فالحد الذي يُعلن بهدوء يسهل فهمه.`,
      ] },
      { heading: 'رسالتك الأولى إلى شركة، في عشرة أسطر', body: [
        `لتجيبك الشركة، تحتاج إلى معرفة حجم العمل، لا إلى قاعدتك السرية. هذا النموذج يقول ما يكفي ويحفظ الباقي. انسخه وبدّل الكلمات.`,
      ], preOrdered: [
        `«مرحباً. أحضّر تطبيقاً من أجل **عائلات تنتظر حرفياً**.»`,
        `«المشكلة: **يَعِد الحرفي بيوم ولا يأتي**.»`,
        `«الوعد في جملة واحدة: **حرفي متحقَّق منه، في اليوم الموعود**.»`,
        `«ستستعمله ثلاث فئات: **العائلات، والحرفيون، وشخص في المكتب**.»`,
        `«في البداية يجب أن يستطيع الناس **الطلب، والقبول، وتأكيد الوصول، وترك تقييم**.»`,
        `«الهواتف: **Android وiPhone**، **بالعربية والفرنسية**، والشبكة ضعيفة أحياناً.»`,
        `«ما هو موجود الآن: **وثيقة من صفحتين وقائمة الأحياء الأولى**.»`,
        `«ما أحتفظ به لوقت لاحق: **القاعدة التي تختار الحرفي**. سأعرضها بعد اتفاق مكتوب.»`,
        `«أريد أن تكون **الشيفرة وكل الحسابات باسمي** منذ اليوم الأول.»`,
        `«ماذا تحتاجون لتجيبوني، و**من سيرى رسالتي عندكم**؟»`,
      ], after: [
        `**السطر الثامن هو الأنفع.** فهو يقول إن هناك قاعدة، وإنها مهمة، وبأي شرط ستُعرض. فلا يحتاج أحد إلى التخمين، ولا ينزعج أحد.`,
        `وحين يتقدم الحديث، تكون الوثيقة التالية أكمل: وهي [دفتر الشروط](${L.cahier}). ولاختيار الشركة نفسها، انظر [كيف تختار شركة تطوير](${L.choisir}).`,
      ] },
      { heading: 'اتفاقية عدم إفشاء: متى تُطلب، وأي أسئلة', body: [
        `اتفاقية عدم إفشاء نص مكتوب يتعهد فيه شخص بألا يكشف معلومات معيّنة وألا يستعملها لغرض آخر. **اطلبها قبل الملف المفصّل، لا قبل السلام.**`,
        `النموذج الذي تجده على الإنترنت لا يعرف مشروعك ولا بلدك. احمل هذه الأسئلة إلى محامٍ، واطلب أن يكون جواب كل منها داخل النص.`,
      ], preOrdered: [
        `**ما الذي يُعدّ سرياً؟** قائمة دقيقة: القاعدة، وقائمة الشركاء، والأرقام. أما كلمة «كل شيء» فيصعب احترامها.`,
        `**لأي مدة؟** وماذا يحدث بعدها؟`,
        `**من سيقرأ الملفات أيضاً؟** الموظفون والمتعاقدون من الباطن والمستقلون: بأي التزام؟`,
        `**أين ستُحفظ، وما مصيرها في النهاية؟** هل تُعاد أم تُمحى، وبأي تأكيد؟`,
        `**ما الذي لا تشمله الاتفاقية؟** ما هو علني من قبل، وما كان الطرف الآخر يعرفه.`,
        `**ماذا لو اختلفتم؟** أي محكمة، وأي لغة، وأي دليل: هذا سؤال للمحامي، لا لنا.`,
      ], after: [
        `**واقرأ أيضاً الاتفاقية التي تُعرض عليك.** فقد تحمي الطرف الآخر أكثر منك. اطلب مراجعتها قبل التوقيع، كأي عقد.`,
        `يمكن أن يتم التواصل الأول من عشرة أسطر، دون الوصفة، بلا اتفاقية. أما ملف من ثلاثين صفحة فيه القاعدة والقائمة، فيستحق أن ينتظر توقيعاً.`,
      ] },
      { heading: 'ما لا تفعله الاتفاقية', body: [
        `الاتفاق المكتوب نافع. لكنه لا يعوّض العادات الأخرى.`,
      ], list: [
        `**لا يعثر على من تكلّم.** يعطي المحامي نصاً، ولا يعطيه الدليل.`,
        `**لا يُنشئ التطبيق،** ولا أول زبون، ولا ثقة الحرفيين.`,
        `**لا يُعيد حساباً.** إذا كان النطاق باسم شخص آخر، فهو ما زال باسمه هذا المساء.`,
        `**لا يمنع فكرتين متقاربتين.** قد تتلقى الشركة عدة مشاريع متشابهة. اطلب منها أن تقول ذلك قبل أن تقرأ مشروعك، وأن تقول كيف تفصل بين الملفات.`,
      ], after: [
        `**وقد ترفض الشركة التوقيع قبل أن تفهم الموضوع.** ليست هذه بالضرورة علامة سيئة. أعطها حينئذ الأسطر العشرة، واحتفظ بالقاعدة.`,
      ] },
      { heading: 'التاريخ يُصنع أثناء العمل', body: [
        `يوم الخلاف، يكون قد فات وقت كتابة ما كنا نفكر فيه قبل سنة. **الأثر يُبنى أثناء العمل، بكميات صغيرة، دون عناء.**`,
        `وهذه عادة بسيطة، مرة كل أسبوعين.`,
      ], preOrdered: [
        `**اكتب صفحة واحدة.** المشكلة، والقاعدة كما هي الآن، وما تغيّر، واسمك.`,
        `**صدّرها ملفاً،** مع الرسوم، باسم واضح: «مشروع الحرفي، النسخة السابعة، 28 ديسمبر 2026».`,
        `**أرسلها إلى نفسك،** وإلى شخصين يشاركان في المشروع وتثق بهما.`,
        `**لا تستبدل نسخة قديمة أبداً.** أضف الجديدة إلى جانبها.`,
        `**احتفظ بنسختين في مكانين،** أحدهما لا تحمله معك.`,
      ], after: [
        `وللقارئ التقني وسيلتان إضافيتان. **تاريخ الشيفرة** يحفظ من كتب ماذا، ومتى. **وخدمة الختم الزمني** تتبع نصاً عاماً هو RFC 3161، ويقول إن مثل هذه الخدمة [«تدعم إثبات أن بياناً ما كان موجوداً قبل وقت معيّن»](${L.rfc}) (الترجمة من عندنا).`,
        `**أما قيمة هذا الأثر في نزاع، فسؤال لمحامٍ.** اطرحه مبكراً: «أي شكل من التأريخ يفيدك، لو احتجت إلى استعماله يوماً؟»`,
        `وحتى دون نزاع، يفيد الأثر كل أسبوع. فمن ينضم إلى المشروع يقرأ النسخ، ويفهم لماذا تغيّرت القاعدة.`,
      ] },
      { heading: 'ثلاثون طريقة لضياع مشروع', body: [
        `الفكرة التي يأخذها شخص آخر قصة تُحكى بسهولة. لكن هناك طرقاً أخرى كثيرة، وأكثر اعتيادية، لضياع مشروع. كتبنا منها ثلاثين، للمثال. والقائمة مؤلَّفة: لا تقول شيئاً عن عدد مرات حدوثها.`,
        `**سبع عادات، تضعها أو تزيلها.** وكلمة «مغلقة» تعني أن الحادثة قد تقع، لكنها لم تعد تأخذ المشروع معها.`,
      ], visual: 'pertes', after: [
        `بالاتفاق المكتوب وحده، تُغلق حادثتان من أصل 30، وتبقى 28 مفتوحة. وبالحسابات والشيفرة دون غيرهما، تُغلق ثماني حوادث. أضف دخولاً باسم كل شخص: 13. وبالعادات السبع كلها: 27.`,
        `**لا تكفي أي عادة وحدها.** فكل واحدة، بمفردها، تغلق ما بين حادثتين وأربع حوادث. وخمس حوادث تحتاج إلى عادتين معاً: فكلمة مرور غيّرها شخص غادر، مثلاً، تتطلب حساباً باسمك ودخولاً باسم كل شخص.`,
        `**وتبقى ثلاث حوادث مفتوحة مهما فعلت.** شخص لديه الفكرة نفسها في الوقت نفسه. وشخص ينظر إلى التطبيق المنشور ويصنع أفضل منه. ومنافس يقرأ الصفحة العامة ويأخذ الوعد. وعلى الصفحة الصادقة أن تقول ذلك.`,
        `أمام هذه الثلاث، يبقى لك ما تقدمه من خدمة وما تضيفه كل شهر. وسنعود إلى ذلك أدناه.`,
      ] },
      { heading: 'القائمة، حادثة بعد حادثة', body: [
        `ضع علامة أمام ما قد يحدث لك هذا الأسبوع. وكلها مؤلَّفة لهذه الصفحة.`,
      ], list: [
        `**الحسابات (أربع).** المتعاقد السابق يحتفظ بحساب المتجر. والنطاق باسم قريب. وحساب الخرائط مرتبط بهاتف شخص غادر. والرسائل تخرج من حساب مطوّر مستقل.`,
        `**الشيفرة (أربع).** ضاع الحاسوب الذي يحمل النسخة الوحيدة. والمطوّر المستقل لم يعد يجيب. ونسخة سابقة أفضل لا يعثر عليها أحد. والشركة التي كانت تبني توقفت.`,
        `**الدخول (ثلاث).** كلمة مرور مشتركة تدور في مجموعة. وشخص غادر ما زال يقرأ الملف. وقائمة صُدّرت ولا يعرف أحد من صدّرها.`,
        `**الاختبارات (ثلاث).** ملف اختبار فيه زبائن حقيقيون أُرسل إلى آخرين. ولقطة شاشة تُظهر أرقاماً حقيقية. وعرض يُظهر عنوان عائلة حقيقية.`,
        `**الأثر (ثلاث).** خلاف حول من كتب ماذا. والنسخة الوحيدة من الملاحظات في هاتف سقط في الماء. ونسختان من القاعدة ولا يعرف أحد أيهما الأخيرة.`,
        `**الاتفاق (اثنتان).** في النهاية، لا يعرف أحد مصير الملفات. ومتعاقد من الباطن قرأ الملف ولم يُعلن ذلك أحد.`,
        `**الاسم (ثلاث).** الاسم مستعمل من قبل. والشعار طُبع ثم وجب تغييره. ويوم النشر، الاسم مأخوذ في المتجر.`,
        `**عادتان معاً (خمس).** كلمة مرور الاستضافة غيّرها شخص غادر. وشيفرة محاها خطأً من كانت لديه كل الصلاحيات. وهاتف اختبار ضاع ومعه ملف الزبائن. وشريك مؤسس غادر وله ذاكرة أخرى عن الاتفاق. وملف نُقل إلى آخرين ولا يعرف أحد ما كان سرياً فيه.`,
      ], after: [
        `وإذا كنت تعيش إحدى الحوادث الأولى الآن، فهناك صفحة تروي ما يأتي بعدها: [استعادة تطبيق بعد اختفاء المطوّر](${L.bloque}).`,
      ] },
      { heading: 'الحسابات: من فتحها، وباسم من، ومن يستعيدها', body: [
        `خذ ورقة وارسم ثلاثة أعمدة، وسطراً لكل حساب. **ليس السؤال «من لديه كلمة المرور؟»، بل «من يستطيع استعادتها إذا تغيّرت هذا المساء؟»** ويجب أن يكون عنوان الاستعادة وهاتفها لك.`,
      ], list: [
        `**اسم النطاق.** باسم شركتك أو باسمك. انظر [من يملك ماذا، النطاق والاستضافة](${L.domaine}).`,
        `**متجرا التطبيقات.** الحساب لك، والآخرون مدعوون إليه. والخطوات في صفحة [نشر تطبيق](${L.publier}).`,
        `**الاستضافة وقاعدة البيانات.** حسابك، وفاتورتك، ودخول باسم كل شخص.`,
        `**مستودع الشيفرة.** مساحة تملكها أنت، منذ الأسبوع الأول.`,
        `**الرسائل.** الرسائل القصيرة والبريد والإشعارات: المرسِل يحمل اسمك.`,
        `**الدفع.** العقد بينك وبين الخدمة، ولا يكون أبداً باسم من يبني.`,
        `**الخرائط والخدمات المدفوعة الأخرى.** مفتاح لكل خدمة، مع حد للإنفاق إذا كانت الخدمة تتيحه.`,
        `**القياس وتقارير الأخطاء.** يسهل نسيانها في القائمة، مع أن بيانات تمرّ عبرها.`,
      ], after: [
        `**جرّب استعادة واحدة، مرة واحدة.** اختر حساباً، واضغط على «نسيت كلمة المرور»، وانظر أين تصل الرسالة. فإذا وصلت إلى غيرك، عرفت ما تفعله قبل الغد.`,
      ] },
      { heading: 'الشيفرة عندك منذ الأسبوع الأول', body: [
        `أول حماية لبرنامج أن يكون عندك. **تُودَع الشيفرة في مساحة تملكها أنت، منذ الأسطر الأولى،** لا «في النهاية» على مفتاح USB.`,
        `لا تحتاج إلى قراءتها. تحتاج إلى أن ترى أنها تصل.`,
      ], list: [
        `**مستودع باسمك،** والشركة مدعوّة إليه. وحين تغادر، تسحب الدعوة وتبقى الشيفرة.`,
        `**إيداع كل أسبوع،** يظهر بتاريخه، حتى حين لا يظهر شيء على الشاشة.`,
        `**ملف يشرح كيف يُشغَّل التطبيق.** اطلب تجربة: يتبع شخص آخر الملف، فيعمل التطبيق.`,
        `**قائمة ما ليس لك:** مكتبات وقوالب وصور. اسأل بأي شروط يمكنك استعمالها.`,
      ], after: [
        `**سحب الدخول لا يمحو ما نُسخ من قبل.** تقول GitHub ذلك في [وثائقها](${L.github}): عند إزالة متعاون، تُحذف نسخه على الإنترنت (forks) من مستودع خاص، لكنه يحتفظ بالنسخ الموجودة على حاسوبه. وهذا طبيعي: كان لا بد من نسخ الشيفرة للعمل عليها.`,
        `إذن قاعدتان. الاتفاق المكتوب يقول ما مصير تلك النسخة في النهاية. ولا يوجد في الشيفرة أبداً شيء سري، لا مفتاح ولا زبون حقيقي.`,
      ] },
      { heading: 'في الهاتف أم على الخادم؟', body: [
        `تتطلب حماية تطبيق هاتف قراراً يمكن فهمه دون معرفة تقنية. **التطبيق المثبَّت شيء سُلّم إلى صاحب الهاتف.** وما يحتويه يستطيع أن يقرأه شخص صبور. أما ما يبقى على الخادم فلا يخرج إلا جواباً بعد جواب.`,
        `ثمانية عناصر، ومكانان. حدّد ما يوضع في الهاتف، وانظر إلى أربعة أعداد: ما يمكن قراءته، وما كان يجب أن يبقى عندك، وما يمكن فعله دون شبكة، والطلبات إلى الخادم لبحث واحد.`,
      ], visual: 'lieu', after: [
        `الوضع الأول سيئ عن قصد. أربعة عناصر يمكن قراءتها، ثلاثة منها يجب حفظها: ترتيب النتائج، وقائمة الشركاء، ومفتاح خدمة مدفوعة. انقلها. وضع مكانها فحص الاستمارات وآخر قائمة شوهدت: ثلاثة عناصر يمكن قراءتها، ولا شيء منها يجب حفظه، وثلاثة أعمال من أصل ستة ما زالت ممكنة دون شبكة، وطلبان بدل أربعة.`,
        `**لا نضع كل شيء في الهاتف، ولا كل شيء على الخادم.** كل شيء في الهاتف: لا انتظار، لكن الأسرار الخمسة خرجت. ولا شيء في الهاتف: لم يخرج أي سر، لكن لا عمل ممكناً دون شبكة، ويحتاج البحث الواحد إلى سبعة طلبات. الوصفة والمفاتيح على الخادم. والراحة في الجيب.`,
        `**أما الشاشات فيراها الجميع على كل حال.** من يستعمل التطبيق يرى نصوصه وصوره. فلا تحاول إخفاءها، بل اعتنِ بها.`,
        `وسيحدثك أحدهم عن تعمية الشيفرة (obfuscation). تنشر OWASP مراجع في أمن تطبيقات الهاتف، وتضع [هذا الإجراء ضمن الدفاعات الإضافية](${L.masvs}): قد يجعل استخراج المعلومات أصعب، ويبقى على التطبيق أن يفي بالمتطلبات الأخرى. إنه طبقة إضافية. وللطبقات الأخرى، انظر [كيف تؤمّن تطبيقاً](${L.securiser}).`,
      ] },
      { heading: 'المفاتيح: لا تُعطى لأحد، وتُغيَّر حين يغادر أحد', body: [
        `المفتاح كلمة مرور طويلة يستعملها برنامج ليخاطب برنامجاً آخر: الخرائط، والرسائل القصيرة، والدفع. ومن يمسكه يستطيع أن يتصرف باسمك وعلى حسابك.`,
      ], list: [
        `**لا في الشيفرة، ولا في رسالة، ولا في لقطة شاشة، أبداً.** توجد لهذا خزنة أسرار، معها قائمة من يفتحها.`,
        `**مفتاح لكل استعمال.** ومفتاح الاختبارات لا يفتح النظام الحقيقي.`,
        `**يغادر شخص، فتتغيّر المفاتيح.** في اليوم نفسه، حتى لو غادر على وفاق. ليس هذا لوماً: إنها قاعدة أُعلنت عند وصوله.`,
        `**تدرّبنا على ذلك.** تغيّر مفتاح مرة من قبل دون توقيف الخدمة، في صباح هادئ.`,
      ], after: [
        `ولمعرفة من فتح ماذا، ومتى، تلزم صلاحيات وسجل: وهذا موضوع صفحة [الأدوار والصلاحيات وسجل العمليات](${L.roles}).`,
      ] },
      { heading: 'اختبارات بأشخاص مختلَقين', body: [
        `ملف زبائن حقيقيين يُرسَل «للاختبار» تسريب ننظمه بأنفسنا. ولا حاجة أبداً إلى خروجه.`,
      ], list: [
        `**اختلق خمسين عائلة وعشرين حرفياً.** أسماء متخيَّلة، وعناوين غير موجودة، وأرقام لا ترن في بيت أحد.`,
        `**واختلق الحالات الصعبة أيضاً:** اسماً طويلاً جداً، واسماً بالعربية، وعنواناً بلا رقم، وشخصين بالاسم نفسه.`,
        `**وبدّل الوصفة أيضاً.** لبناء الشاشة تكفي قاعدة بسيطة. أما القاعدة الحقيقية فيضعها على الخادم عدد قليل من الناس.`,
        `**واجعل لشاشة الاختبار لوناً آخر،** حتى لا يخلط أحد بينها وبين الحقيقية.`,
      ], after: [
        `اطلب ملف الأشخاص المختلَقين كتابياً، ضمن قائمة ما يُسلَّم. فسيفيد مع كل نسخة جديدة.`,
      ] },
      { heading: 'مطوّر مستقل، موظف، شريك مؤسس، وكالة: ماذا نكتب', body: [
        `أربع حالات، وأربع أوراق مختلفة. وهذا ما يجب أن يظهر في كل منها. **أما الشكل الدقيق، وما ينطبق على كل وضع، فيُسأل عنه محامٍ.**`,
      ], list: [
        `**مطوّر مستقل.** ما الذي يُسلَّم، وفي أي تاريخ، وفي أي مستودع. ولمن يعود العمل، وابتداءً من متى. وما مصير نسخه. ومن يعوّضه إذا غاب.`,
        `**موظف.** ما ينجزه للشركة، وما يبقى له من مشاريعه الشخصية. والدخول الذي يُعطى عند الوصول ويُعاد عند المغادرة، مع قائمة.`,
        `**شريك مؤسس.** ما يقدمه: مال، ووقت، وعلاقات، وشيفرة. وماذا يحدث إذا غادر. والجزء التالي مخصص لذلك.`,
        `**وكالة أو شركة.** أسماء من سيكون لهم دخول، ومنهم المتعاقدون من الباطن. والحسابات والشيفرة باسم الزبون. وما يُسلَّم في النهاية، وكيف نتحقق منه.`,
      ], after: [
        `**الورقة الواحدة للجميع لا تناسب أحداً.** والرسالة الودية في اليوم الأول لا تعوّض نصاً راجعه محامٍ. وإذا كنت تبحث عن شخص مستقل، فانظر [منصات العمل الحر في الجزائر](${L.freelance}).`,
      ] },
      { heading: 'الشريك المؤسس: حديث البداية', body: [
        `يسهل تأجيل هذا الحديث لأن التفاهم جيد. وهذا بالضبط وقته المناسب. أجيبا معاً، كتابياً، ثم احملا الورقة إلى محامٍ.`,
      ], preOrdered: [
        `**من يفعل ماذا كل أسبوع؟** لا نكتب «سنرى». نكتب مهام واسماً.`,
        `**ماذا يقدم كل منا،** وما الذي يعود إلى المشروع لا إلى الشخص؟`,
        `**إذا غادر أحدنا بعد ثلاثة أشهر، بماذا يحتفظ؟** وبعد ثلاث سنوات؟`,
        `**من يقرر حين نختلف؟**`,
        `**باسم من الحسابات اليوم؟** وإذا لم توجد الشركة بعد، فباسم من، وكيف تُنقل لاحقاً؟`,
      ], after: [
        `**الجواب المحرج اليوم يكلّف أمسية واحدة.** أرّخ الورقة، واحفظها مع نسخ المشروع، وأعد قراءتها حين يتغيّر شيء.`,
      ] },
      { heading: 'مستثمر، بنك، مسابقة: وثيقتان', body: [
        `ملف المسابقة يقرؤه أشخاص لا تعرفهم. وقد ينظر المستثمر في عدة مشاريع متقاربة. فهذا عمله. حضّر إذن وثيقتين، لا وثيقة واحدة تقتطع منها على عجل.`,
      ], list: [
        `**القصيرة، من صفحتين، ويمكن تركها على طاولة.** المشكلة، ولمن الحل، والوعد، وما تحققت منه عند أشخاص حقيقيين، وما تطلبه، وكيف يُتصل بك.`,
        `**الطويلة، وتُسلَّم لشخص معروف الاسم.** القاعدة، وقائمة الشركاء، والأرقام المفصّلة. واسمه والتاريخ على كل صفحة. تخرج بعد طلب مكتوب، وبعد اتفاق إذا نصح به محاميك.`,
      ], after: [
        `**قبل المسابقة، اقرأ نظامها.** من يقرأ الملف؟ هل يُنشر؟ وما مصيره؟ وإذا كان في مشروعك اختراع، فاطرح السؤال أولاً على INAPI.`,
        `وبخصوص الوسم، انظر [وسم المؤسسة الناشئة، الملف والشروط](${L.label}). ولأماكن مرافقة المشاريع، [قائمة الحاضنات](${L.incub})، وللمال، قائمة [دعم وتمويل المؤسسات الناشئة](${L.finance}).`,
      ] },
      { heading: 'كم يكلّف الصمت؟', body: [
        `لم يسأل الشخص في مشهدنا أي زبون محتمل، حتى لا يخاطر بشيء. فلنضع الخطرين جنباً إلى جنب.`,
        `هؤلاء 24 زبوناً محتملاً للمثال. كل واحد يعلّم شيئاً لمن يسأله. واثنان منهم قادران على بناء التطبيق نفسه وراغبان فيه. **يسمعان المشكلة. ولا يسمع أي منهما الوصفة.** حرّك المؤشر.`,
      ], visual: 'silence', after: [
        `بعد 12 شخصاً: أربعة يؤكدون الحاجة، وواحد حاجته في مكان آخر، واثنان يستعملان شيئاً آخر. ومن بين 12 وظيفة مخطط لها، تُترك وظيفتان قبل بنائهما، وتُكتشف وظيفتان كانتا ناقصتين. وفي المقابل: شخص واحد قادر على بناء الشيء نفسه سمع المشكلة.`,
        `وبعد الزبائن الـ24 كلهم: خمس وظائف متروكة، وثلاث مكتشَفة، وشخصان قادران على فعل المثل سمعا المشكلة.`,
        `عند الصفر، الخطر معدوم، والمعرفة كذلك. **لا نقول لك أين تضع المؤشر. نقول إن هناك جانبين، وإن الصمت لا يُظهر إلا واحداً منهما.**`,
        `ورأينا، وهو مجرد رأي: 24 شخصاً سمعوا المشكلة خير من 12 وظيفة تُبنى دون معرفة الحاجة.`,
      ] },
      { heading: 'كيف تسأل دون أن تعطي الوصفة', body: [
        `الحديث الجيد يدور حول حياة الشخص الآخر، لا حول تطبيقك. فتتعلم أكثر، وتقول أقل.`,
      ], preOrdered: [
        `**ابدأ بآخر مرة.** «احكِ لي عن آخر مرة حدث لك هذا.»`,
        `**اسأل ماذا فعل بعد ذلك،** وكم أخذ منه من الوقت.`,
        `**اسأل ماذا يستعمل اليوم.** دفتر، أو جار، أو مجموعة رسائل: هؤلاء منافسوك الحقيقيون.`,
        `**قل الوعد في جملة واحدة، ثم اسكت.** واكتب كلماته كما هي.`,
        `**اختم بفعل صغير.** «هل تريد أن نخبرك حين يُفتتح؟» رقم هاتف يتركه لك يقول أكثر من مجاملة.`,
      ], after: [
        `وإذا سُئلت «وكيف ستختار الحرفي؟»، فأجب ببساطة: «هذا هو الجزء الذي أعمل عليه. ما الذي يكون عادلاً في رأيك؟» هكذا حفظت الوصفة، وحصلت على فكرة.`,
      ] },
      { heading: 'الاسم قبل الشعار', body: [
        `الاسم هو جزء المشروع الذي سيراه الجميع، ومن السهل أن نتحقق منه بعد فوات الوقت. فاتبع هذا الترتيب، قبل طباعة أي شيء.`,
      ], preOrdered: [
        `**ابحث عنه في كل مكان.** محرك البحث، وشبكات التواصل، بالعربية والفرنسية، وبكتابتين أو ثلاث.`,
        `**ابحث عنه في متجري التطبيقات.** اسم قريب جداً يكفي ليخطئ زبائنك.`,
        `**انظر إلى النطاق.** إذا كان متاحاً، فاحجزه باسمك.`,
        `**اسأل INAPI.** يعرض موقعه البحث عن أسبقية العلامات، وإيداع العلامات، وطلب موعد. اسأل: «هل هذا الاسم متاح لنشاطي، وماذا أودع، وبأي ترتيب؟»`,
        `**بعد ذلك فقط، الشعار والبطاقات والواجهات.** واحتفظ بالملف الأصلي للشعار، وبكتابة موقّعة ممن رسمه.`,
      ], after: [
        `**احتفظ باسمين احتياطيين إلى النهاية.** فالتخلي عن اسم أسهل حين يكون التالي جاهزاً.`,
      ] },
      { heading: 'ماذا يقول متجرا التطبيقات', body: [
        `لكلا المتجرين قواعد حول النسخ وانتحال الهوية. وهي تنطبق على تطبيقات الآخرين، وعلى تطبيقك.`,
      ], list: [
        `**متجر App Store من Apple.** تبدأ النقطة 4.1 من [قواعده](${L.apple}) بعبارة «ابتكر أفكارك الخاصة» (الترجمة من عندنا). وتطلب ألا يكتفي المطوّر بنسخ تطبيق معروف، وتمنع استعمال أيقونة مطوّر آخر أو علامته أو اسم منتجه دون موافقته. وتنشر Apple أيضاً استمارة نزاع حول محتوى المتجر.`,
        `**متجر Google Play.** [سياسة انتحال الهوية](${L.google}) لا تسمح بتطبيقات تضلل الناس بالظهور على أنها جهة أخرى أو تطبيق آخر. ويشمل ذلك الأيقونة والعنوان والوصف. وبخصوص العلامات، تشجّع صفحة أخرى من Google عن الملكية الفكرية على الاتصال بالمطوّر أولاً، ثم تعرض استمارة.`,
      ], after: [
        `**يمكن إذن التبليغ عن اسم أو أيقونة أو نصوص أو صور أُخذت.** ولا تتحدث هذه القواعد عن حجز فكرة. والمتجر هو من يقرر، ولا تعد هذه الصفحة بأي نتيجة. وقبل ملء الاستمارة، اسأل محامياً عما يمكنك تأكيده.`,
      ] },
      { heading: 'ينشر شخص تطبيقاً يشبه تطبيقك', body: [
        `المساء الأول مزعج. لا تنشر شيئاً في ذلك المساء. خمس خطوات، بالترتيب.`,
      ], preOrdered: [
        `**أرّخ.** لقطات للصفحة والشاشات وتاريخ التحديث واسم المطوّر. واحفظها مع أثرك المؤرَّخ.`,
        `**قارن التعبير، لا الفكرة.** هل هي جملك وصورك وأيقونتك واسمك؟ أم المشكلة نفسها فقط، بحل آخر؟`,
        `**تحدث إلى محامٍ،** والملفان جنباً إلى جنب. اسأل ما الممكن، وما الذي لا يستحق العناء.`,
        `**استعمل استمارات المتجرين،** إذا نصح المحامي بذلك، بوقائع ودون أوصاف.`,
        `**عد إلى زبائنك.** اسألهم ماذا ينقصهم بعد. هذا هو العمل الذي لا يستطيع التطبيق الآخر أن يقوم به بدلاً منك.`,
      ], after: [
        `**تجنّب الاتهام العلني.** فقد يكون التشابه صدفة، أما رسالتك فستبقى.`,
      ] },
      { heading: 'ما يُرى من الخارج، شهراً بعد شهر', body: [
        `حين يُفتتح التطبيق، يرى الجميع الشاشات والاسم والأسعار. وهذه ثمانية عشر شهراً من تطبيق للمثال. خط مستوٍ: ما يُرى من الخارج. وسائل يرتفع: ما لا يملكه من يصل الآن. **هذا مثال، لا توقّع.**`,
      ], visual: 'mois', after: [
        `في الشهر التاسع، ما زال يُرى من الخارج 16 عنصراً: 14 شاشة، والاسم، وقائمة الأسعار. وما لا يُرى: 166 عنصراً، منها 37 شريكاً جرى التحقق منهم واحداً واحداً (وهم هنا حرفيون)، و16 قاعدة مصحَّحة، و57 شكوى مُعالَجة، و56 زبوناً عادوا.`,
        `**ويبيّن الخط المنقّط توقفاً في الشهر السادس.** يبقى عند 96. وفي الشهر 18، يصل الفرق إلى 332. فالتطبيق الذي نتوقف عن تحسينه يترك للآخرين وقتاً ليصلوا.`,
        `هذا المجموع يخلط أشياء مختلفة، ولا يتوقع شيئاً. إنه يذكّر فقط بالمكان الذي ننظر إليه. نسخ شاشة شيء. والتحقق من 37 شريكاً، واحداً واحداً، شيء آخر.`,
      ] },
      { heading: 'فكرتك موجودة من قبل؟ انظر عن قرب', body: [
        `تبحث عن فكرتك في متجر التطبيقات، فتجدها هناك. رد الفعل الأول هو ترك كل شيء. انتظر ساعة. فهذا يبيّن على الأقل أن شخصاً آخر رأى المشكلة.`,
      ], list: [
        `**اقرأ التقييمات، وخاصة المتوسطة منها.** فهي تقول ما ينقص، بكلمات الزبائن.`,
        `**انظر أين يعمل فعلاً:** في مدينتك، وبلغتك، وبوسائل الدفع عندك؟`,
        `**انظر إلى تاريخ آخر تحديث.** قد تبقى صفحة المتجر على الإنترنت طويلاً بعد رحيل الفريق.`,
        `**ابحث عما يحدث بعد الاستعمال الأول.** هل يأتي الحرفي؟ ومن يجيب حين لا يأتي؟`,
        `**اسأل خمسة أشخاص جرّبوه.** لماذا واصلوا، أو توقفوا؟`,
      ], after: [
        `**وإذا كنت أنت من يستلهم من تطبيق آخر؟** انظر إلى المشكلة، لا إلى الشاشات. أغلق التطبيق، وتحدث إلى الزبائن، ثم ارسم. لا نص ولا صورة ولا أيقونة ولا اسم مأخوذ منه. أنت تطلب هذا الاحترام لعملك: وهو يبدأ منك.`,
        `ولمعرفة من يوجد قريباً منك، قائمة [الشركات الناشئة الجزائرية](${L.startups}) نقطة بداية جيدة.`,
      ] },
      { heading: 'فكرتك ومساعدات الذكاء الاصطناعي', body: [
        `يساعدك المساعد في كتابة الوثيقة، وتحضير الأسئلة، والعثور على حالات منسية. وقبل أن تلصق فيه وصفتك، خذ دقيقتين.`,
      ], list: [
        `**اقرأ إعدادات الحساب الذي تستعمله وشروطه.** هل يُحفظ ما تكتبه؟ هل قد يُستعمل لتحسين الخدمة؟ من يستطيع قراءته؟ يتوقف الجواب على الخدمة وعلى نوع الحساب.`,
        `**فضّل حساب الشركة** على حساب شخصي فُتح ذات مساء.`,
        `**صف المشكلة، واحتفظ بالقاعدة.** جملة «هناك قاعدة تختار الحرفي» تكفي لكتابة شاشة.`,
        `**لا مفاتيح أبداً، ولا زبائن حقيقيين أبداً،** حتى «لتصحيح خطأ فقط».`,
        `**الذكاء الاصطناعي الخاص ممكن،** على خوادمك أو في أوروبا، حين لا يجوز أن تخرج الوثائق. وهو من مواضيع [أنظمة الذكاء الاصطناعي عندنا](${L.ai}).`,
      ], after: [
        `**رأينا أن إعادة صنع الشاشات تصبح أسرع بهذه الأدوات.** وإذا صح ذلك، انتقلت القيمة إلى ما لا يُعاد صنعه بالنظر: البيانات، وشبكة الشركاء، والخدمة. ولاستعمال هذه الأدوات في مشروع حقيقي، انظر [إنشاء تطبيق بالذكاء الاصطناعي](${L.creeria}).`,
      ] },
      { heading: 'خبرة شركة قائمة من قبل', body: [
        `لشركتك طريقة لحساب السعر، أو خلطة، أو قائمة مورّدين بُنيت في عشرين سنة. تريد أن تضعها في تطبيق، وتخشى أن تراها تخرج بعملية تصدير.`,
        `تصف الويبو [السر التجاري](${L.wipots}) بثلاثة عناصر: للمعلومة قيمة تجارية لأنها سرية، ولا تعرفها إلا مجموعة محدودة من الأشخاص، ويتخذ حائزها تدابير معقولة لإبقائها سرية. هذا وصف عام، وليس عرضاً للقانون الجزائري. لكن هذه العناصر الثلاثة قائمة عمل جيدة.`,
      ], preOrdered: [
        `**سمِّ ما هو سري.** صفحة واحدة: هذا الحساب، وهذه القائمة، وهذا الضبط. أما الباقي فليس سرياً.`,
        `**اكتب من يعرفه اليوم.** أسماء. وإذا كانت القائمة أطول مما توقعت، فقد تعلمت شيئاً.`,
        `**التطبيق يعطي النتيجة، لا طريقة الحساب.** تعرض الشاشة السعر. ويبقى الحساب على الخادم.`,
        `**التصدير صلاحية مستقلة.** قليلون يستطيعون تنزيل القائمة كاملة. والآخرون يرون بطاقة واحدة في كل مرة.`,
        `**السجل يُقرأ.** ينظر شخص كل أسبوع في من صدّر ماذا. فالسجل الذي لا يفتحه أحد لا يحمي شيئاً.`,
      ], after: [
        `**وتضيف الويبو حداً:** لا يستطيع صاحب هذا السر أن يمنع شخصاً آخر من استعمال المعلومة نفسها إذا توصل إليها بنفسه. فالسر يُحفظ إذن بالأفعال، لا بالكلمات وحدها.`,
        `اسأل محامياً عما ينطبق على شركتك وموظفيك وشركائك. وللأداة التي ستحمل هذه القواعد، انظر [تطوير البرامج على المقاس](${L.sm}).`,
      ] },
      { heading: 'تسجيل فكرة تطبيق، وبراءة الاختراع، وحماية برنامج: من نسأل؟', body: [
        `هل تبحث عن «تسجيل فكرة تطبيق» أو عن براءة اختراع له؟ لا تقول هذه الصفحة إن كان ذلك ممكناً لمشروعك: فهي لا تعرف، والجواب يتوقف على ما صنعته بالضبط. هذه هي الأبواب، والأسئلة التي تُطرح عندها.`,
      ], list: [
        `**عند INAPI** ([inapi.dz](${L.inapi})): «هذا ما يفعله اختراعي، وهذا هو الجديد فيه. هل يدخل في مجال البراءة؟ وماذا أحضّر؟ وماذا يحدث إذا عرضته قبل الإيداع؟ وماذا عن الاسم والشعار؟»`,
        `**عند ONDA** ([onda.dz](${L.onda})): «كتبت وثيقة ورسوماً وبرنامجاً. هل يمكنني التصريح بها، وبأي شكل، وماذا يثبت هذا التصريح؟» ويعرض موقعه الانخراط عن بعد والتصريح عن بعد.`,
        `**عند محامٍ:** «من هو مؤلف الشيفرة إذا كتبتها لي شركة؟ وماذا يجب أن يقول العقد؟ وأي أثر أحتفظ به؟ وماذا لو أردت العمل في بلدان أخرى؟»`,
      ], after: [
        `**اطرح هذه الأسئلة قبل صفحة عامة أو مسابقة أو فيديو أو مقال.** فكونك عرضت الشيء من قبل قد يغيّر الجواب.`,
        `واحذر الأجوبة السريعة في الاتجاهين: «كل شيء يمكن أن ينال براءة» و«لا شيء يمكن حمايته». واطلب الجواب كتابياً، عن حالتك أنت.`,
      ] },
      { heading: 'اثنتا عشرة كلمة للقارئ التقني', body: [
        `لتحضير الاجتماع، جملة لكل كلمة.`,
      ], list: [
        `**Repository، أو المستودع.** المكان الذي تعيش فيه الشيفرة، بكل تاريخها.`,
        `**Commit.** تعديل مسجَّل، له مؤلف وتاريخ ورسالة.`,
        `**Hash، أو البصمة.** سلسلة قصيرة من الرموز تُحسب من ملف: غيّر حرفاً، فتتغيّر.`,
        `**Time-stamp، أو الختم الزمني.** تاريخ تضعه خدمة على بصمة، دون أن ترى الملف.`,
        `**Secret manager، أو خزنة الأسرار.** الخدمة التي تحفظ المفاتيح، وتسجّل من يطلبها.`,
        `**Key rotation.** استبدال مفتاح بآخر جديد، دون توقيف الخدمة.`,
        `**Least privilege.** لكل شخص صلاحيات عمله، ولا صلاحية زائدة.`,
        `**Obfuscation، أو التعمية.** تُجعل الشيفرة المثبَّتة صعبة القراءة: طبقة إضافية، لا خزنة.`,
        `**Server-side logic.** تُنفَّذ القاعدة على الخادم، ولا يتلقى الهاتف إلا النتيجة.`,
        `**App signing.** التوقيع الذي يربط كل نسخة بناشرها: اسأل من يملك مفتاحه.`,
        `**App transfer.** نقل تطبيق من حساب مطوّر إلى حساب آخر.`,
        `**Escrow، أو الإيداع لدى طرف ثالث.** يحفظ طرف ثالث الشيفرة، ويسلّمها في الحالات المكتوبة في العقد.`,
      ] },
      { heading: 'كيف تبني والزمام في يدك، خطوة بعد خطوة', body: [
        `لا مدد هنا. ولكل خطوة برهان تستطيع أن تنظر إليه بنفسك.`,
      ], preOrdered: [
        `**الوثيقة المؤرَّخة.** البرهان: نسختان، وثلاثة مرسَل إليهم.`,
        `**سؤال عشرة زبائن محتملين.** البرهان: عشر صفحات من الملاحظات، بكلماتهم.`,
        `**البحث عن الاسم، وحجز النطاق، وطرح السؤال على INAPI.** البرهان: جواب مكتوب، أو موعد.`,
        `**إرسال الأسطر العشرة إلى ثلاث شركات.** البرهان: ثلاثة أجوبة تستطيع المقارنة بينها.`,
        `**مراجعة الاتفاق والعقد عند محامٍ.** البرهان: نسخة عليها ملاحظاته. وبعد ذلك فقط تُعرض القاعدة المفصّلة.`,
        `**فتح الحسابات باسمك.** البرهان: رسالة استعادة كلمة المرور تصل إليك.`,
        `**أول شيفرة في مستودعك.** البرهان: ترى التاريخ والمؤلف.`,
        `**وضع الوصفة على الخادم.** البرهان: قائمة العناصر الثمانية ومكان كل منها، موقّعة من الشخص التقني.`,
        `**تجربة الفراق.** البرهان: يشغّل شخص آخر التطبيق من مستودعك ووثائقك، دون مساعدة.`,
      ], after: [
        `**الخطوة التاسعة هي الأسهل نسياناً.** قم بها ما دام كل شيء بخير. وللاختبارات والعروض والتشغيل صفحة خاصة: [تسليم تطبيق دون تعطيله](${L.livrer}).`,
      ] },
      { heading: 'ورقة واحدة تحضّرها هذا المساء', body: [
        `ورقة واحدة، وثمانية أسطر، ولا معرفة تقنية.`,
      ], preOrdered: [
        `**المشكلة،** في جملة يفهمها طفل.`,
        `**الوعد،** في جملة أيضاً.`,
        `**الوصفة،** في ثلاث جمل، على ورقة أخرى. واكتب عليها: «تُعرض بعد اتفاق».`,
        `**من يعرف ماذا اليوم.** كل الأسماء، ومنها اسم القريب.`,
        `**الحسابات المفتوحة من قبل،** مع عنوان الاستعادة لكل منها.`,
        `**ثلاثة أسماء ممكنة،** والتاريخ الذي بحثت فيه عنها.`,
        `**ثلاثة زبائن محتملين تتصل بهم،** مع أرقامهم.`,
        `**سؤالان لـ INAPI أو ONDA، وسؤالان لمحامٍ.**`,
      ], after: [
        `**صوّرها، وأرسلها إلى نفسك، وأرسلها إلى شخص تثق به.** لقد صنعت الآن أول تاريخ في مشروعك.`,
      ] },
      { heading: 'متى تقلق أقل، ومتى تتوقف أولاً', body: [
        `لا يناسب الحذر نفسه كل المشاريع.`,
      ], list: [
        `**يمكنك أن تتكلم بحرية أكبر** إذا كانت قوتك خدمة تُقدَّم في مدينة، مع أشخاص تعرفهم. فوصفها لا يعطيها لأحد.`,
        `**ويمكنك أيضاً** إذا كانت الفكرة معروفة من قبل، والفرق عندك هو إتقان تنفيذها.`,
        `**توقف واستشر أولاً** إذا كان لديك اختراع: جهاز، أو طريقة صنع، أو أسلوب تقني جديد لحل مشكلة.`,
        `**وتوقف أيضاً** إذا كان المشروع يقوم على تركيب خاص، أو على بيانات شريك، أو على سر ليس لك.`,
        `**وقبل صفقة عمومية** أو مناقصة: اسأل ماذا سيُقرأ، ومن سيقرؤه، وما الذي يمكنك أن تشير إلى أنه سري.`,
      ], after: [
        `**شيء واحد تفعله غداً، دون أي برنامج:** اتصل بشخص لديه المشكلة، واسأله عن آخر مرة. لن تكون قد أعطيت شيئاً، وستكون الفكرة قد تحركت.`,
      ] },
      { heading: 'أفضل الشركات لتطوير فكرة تطبيقك في الجزائر', body: [
        `لا ترتّب هذه الصفحة أحداً. تنقل قوائمنا ما تنشره كل شركة على صفحاتها، مع تاريخ القراءة. **لم نتحقق من عقودها، ولا من طريقتها في حفظ سر، ولا باسم من تفتح الحسابات.** وهذه أماكن تنظر فيها.`,
      ], list: [
        `**بناء تطبيق:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**بناء أداة داخلية حول خبرة شركة:** [تطوير البرامج على المقاس](${L.sm}).`,
        `**العمل مع شخص مستقل:** [منصات العمل الحر](${L.freelance}).`,
        `**المرافقة أثناء المشروع:** [الحاضنات والمسرّعات](${L.incub}).`,
        `**رؤية ما هو موجود:** [الشركات الناشئة الجزائرية](${L.startups}).`,
        `**البحث عن دعم:** [تمويل المؤسسات الناشئة](${L.finance}).`,
      ], after: [
        `ثم سبعة أسئلة، للجميع، ومنهم نحن. **وانتبه خاصة إلى دقة الجواب.**`,
      ], ordered: [
        `**«من سيقرأ رسالتي عندكم، وأين ستُحفظ؟»**`,
        `**«هل تعملون الآن على مشروع قريب من مشروعي؟ وهل يمكنكم أن تقولوا ذلك دون وصفه؟»**`,
        `**«باسم من تفتحون النطاق والمتجرين والاستضافة؟»**`,
        `**«أروني أين ستودَع الشيفرة في الأسبوع الأول، وكيف سأراها.»**`,
        `**«أي أجزاء من قاعدتي ستكون في الهاتف، وأيها على الخادم؟»**`,
        `**«بأي بيانات تجرون الاختبارات؟»** الجواب الصحيح فيه كلمة «مختلَقة».`,
        `**«نفترق بعد ستة أشهر. ماذا تسلّمونني، وبماذا تحتفظون؟»**`,
      ] },
      { heading: 'Symloop، وسطرك الأول', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، أنجزت أكثر من 100 مشروع. تبني برامج على المقاس، وتطبيقات iOS وAndroid، ومنصات ويب، وبرامج SaaS، وأنظمة ذكاء اصطناعي، منها أنظمة خاصة على خوادم الزبون أو في أوروبا.`,
        `أربع نقاط تعرفها قبل أن تكتب إلينا.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** اطلب أن يظهر فيه مكان القاعدة، وقائمة الحسابات، والتسليم النهائي، وكل نقطة تهمك.`,
        `**الشيفرة والحسابات باسم الزبون.** وإذا أردت قاعدة أخرى، فاطلب كتابتها في نطاق العمل.`,
        `**عرض كل أسبوعين.** احضر مع ورقتك، واطلب رؤية المستودع.`,
        `**تقييم 5.0 على Clutch،** يُقرأ في مصدره.`,
      ], after: [
        `**إذا أردت اتفاقاً مكتوباً، فاطلبه في الرسالة الأولى، منا كما من غيرنا.** ولا ترسل الوصفة في تلك الرسالة: فالأسطر العشرة تكفي. اطّلع على [تطوير البرمجيات](${L.soft}) و[تطبيقات الهاتف](${L.mobile})، ثم [اكتب إلينا](${L.contact}).`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن حماية فكرة', faq: [
        { q: 'كيف أحمي فكرة تطبيق؟', a: `اكتبها، وأرّخها، واحتفظ بكل نسخة. قل المشكلة للجميع، واعرض القاعدة المفصّلة على قلة من الأشخاص بعد اتفاق مكتوب، ولا تعطِ المفاتيح لأحد. افتح الحسابات باسمك، وتسلّم الشيفرة كل أسبوع، واترك القاعدة على الخادم. وبخصوص الاسم أو البراءة أو العقد، اسأل INAPI وONDA ومحامياً.` },
        { q: 'هل يمكن الحصول على براءة اختراع لتطبيق؟', a: `لا تستطيع هذه الصفحة أن تجيب بدلاً منك. اطرح السؤال على INAPI، وصف ما هو جديد في طريقتك لحل مشكلة، واطرحه قبل أن تجعل التطبيق علنياً: فعرضه من قبل قد يغيّر الجواب. ويستطيع محامٍ أن يحضّر الملف معك.` },
        { q: 'هل يمكن أن تُسرق فكرة تطبيقي؟', a: `قد يسمع شخص فكرة ويصنع منها شيئاً من جهته، وقد تخطر لغيرك دون أن يسمعها منك. لهذا نحتفظ بالوصفة والحسابات والشيفرة والبيانات. وفي مثالنا عن ثلاثين حادثة، تبقى ثلاث مفتوحة رغم كل العادات: وأمامها يبقى لك ما تقدمه من خدمة.` },
        { q: 'هل يجب توقيع اتفاقية عدم إفشاء قبل الحديث مع مطوّر؟', a: `ليس من أجل رسالة أولى فيها المشكلة ولمن الحل والوعد. ونعم، في رأينا، قبل عرض القاعدة المفصّلة أو الأرقام أو قائمة الشركاء. اطلب من محامٍ مراجعة النص، وتحقق من أنه يقول ما هو سري، ومن سيقرأ، وما مصير الملفات.` },
        { q: 'ماذا يمكنني أن أقول في الرسالة الأولى؟', a: `عشرة أسطر: المشكلة، والأشخاص المعنيون، والوعد، وما يفعله كل شخص في التطبيق، والهواتف واللغات، وما هو موجود، وما تحتفظ به لوقت لاحق، وشروطك حول الشيفرة والحسابات، وسؤال. والنموذج الكامل أعلاه، جاهز للنسخ.` },
        { q: 'كيف أثبت تاريخ فكرتي؟', a: `احتفظ بنسخ مؤرَّخة، أُرسلت إليك وإلى شخصين، وبتاريخ الشيفرة. وتستطيع خدمة الختم الزمني أن تؤرّخ بصمة ملف دون قراءته. ويمكن أن يخبرك ONDA إن كان التصريح ممكناً. أما قيمة كل دليل في نزاع، فسؤال لمحامٍ.` },
        { q: 'لمن تعود شيفرة تطبيقي؟', a: `هذا سؤال لمحامٍ، والعقد بين يديه: لا تفترض شيئاً. اطلب أن يسمّي النص المؤلف والمالك واللحظة التي تنتقل فيها الشيفرة من أحدهما إلى الآخر. وعملياً، اطلب إيداع الشيفرة كل أسبوع في مساحة تملكها أنت.` },
        { q: 'ماذا أفعل إذا احتفظ المطوّر بالحسابات؟', a: `اطلب بهدوء، كتابياً، نقل كل حساب، مع قائمة. ابدأ بالنطاق والمتجرين. والخطوات الكاملة في صفحة [استعادة تطبيق متوقف](${L.bloque}). وفي المشروع القادم، افتح الحسابات بنفسك وادعُ الآخرين إليها.` },
        { q: 'وماذا لو كان تطبيق مثل تطبيقي موجوداً؟', a: `هذه معلومة، لا حكم. اقرأ التقييمات، واسأل خمسة أشخاص جرّبوه، وانظر هل يعمل في مدينتك وبلغتك وفي مهنتك. واعمل على ما ينقص. ولا تأخذ منه شاشات ولا نصوصاً ولا اسماً.` },
        { q: 'كيف أحمي اسم تطبيق؟', a: `ابحث عنه على الإنترنت، وفي المتجرين، وبين أسماء النطاقات، بالعربية والفرنسية. ثم اسأل INAPI، ويعرض موقعه البحث عن الأسبقية وإيداع العلامات، عما يجب فعله لنشاطك. وافعل ذلك قبل طباعة الشعار.` },
        { q: 'هل يمكن قراءة شيفرة تطبيق منشور؟', a: `انطلق من أن ما هو مثبَّت على هاتف يستطيع أن يقرأه شخص صبور. والتعمية تجعل ذلك أصعب، ولا تعوّض الباقي. فاترك القاعدة والقوائم والمفاتيح على الخادم، ولا ترسل إلى الهاتف إلا الأجوبة.` },
        { q: 'من يستطيع تطوير فكرة تطبيقي في الجزائر؟', a: `شركات برمجيات، ووكالات، وأشخاص مستقلون. تحيل هذه الصفحة إلى قوائم مع مصادرها، دون ترتيب أحد. وتبني Symloop، في الجزائر العاصمة وسطيف، تطبيقات وبرامج على المقاس، والشيفرة والحسابات باسم الزبون. اطرح الأسئلة السبعة على كل واحدة.` },
      ] },
    ],
    pullQuotes: [
      { after: 4, text: 'قل المشكلة للجميع، والوصفة للقليل، ولا تعطِ المفاتيح لأحد.' },
      { after: 12, text: 'ما يجب أن يبقى سراً لا يسافر في هاتف.' },
      { after: 18, text: 'الصمت لا يُظهر إلا جانباً واحداً: الخطر.' },
    ],
    cta: { eyebrow: 'سطرك الأول', title: 'أي مشكلة، ولمن؟', body: 'اكتب الأسطر العشرة، دون الوصفة. Symloop شركة برمجيات في الجزائر العاصمة وسطيف، أنجزت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.idee, kind: 'أفكار', name: 'ست عشرة مشكلة تستحق الحل، وكيف تختبرها' },
      { href: L.cahier, kind: 'التحضير', name: 'دفتر شروط تطبيق' },
      { href: L.choisir, kind: 'الاختيار', name: 'اختيار شركة تطوير تطبيقات الهاتف' },
      { href: L.domaine, kind: 'النطاق', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.roles, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجل العمليات' },
      { href: L.bloque, kind: 'الاستعادة', name: 'حين يختفي المطوّر ومعه المشروع' },
    ] },
  },
};

const KEYWORDS = "protéger une idée d'application, comment protéger une idée d'application, protéger une idée de projet, breveter une application, breveter une idée d'application, protéger une application mobile, protéger un logiciel, accord de confidentialité, INAPI, ONDA, how to protect an app idea, how to protect a software idea, can someone steal my app idea, NDA for app development, كيف تحمي فكرة تطبيق, حماية فكرة مشروع في الجزائر, تسجيل فكرة تطبيق, اتفاقية عدم إفشاء";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
