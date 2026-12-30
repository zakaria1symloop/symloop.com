import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres.mjs';

const SLUG = 'creer-une-application-windows-algerie-2027-logiciel-pc-hors-ligne-imprimante-balance-code-barres';
const FIGURES = ['besoin', 'donnees', 'balance', 'gestes', 'vagues'];
const DATE = '2026-12-27';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  sm: '/developpement-logiciel-sur-mesure-algerie/',
  apps: '/top-entreprises-developpement-application-algerie/',
  info: '/top-entreprises-informatiques-algerie/',
  magasin: '/logiciels-gestion-magasin-algerie/',
  commercial: '/logiciels-gestion-commerciale-algerie/',
  automatisme: '/automatisme-industriel-algerie/',
  web: '/blog/creer-une-application-web-algerie-2027-site-ou-application-comptes-roles-donnees-mise-en-ligne/',
  pwa: '/blog/pwa-ou-application-native-algerie-2027-quand-application-web-installable-suffit-quand-il-faut-les-stores/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  imprimer: '/blog/imprimer-factures-tickets-etiquettes-depuis-votre-application-algerie-2027-pdf-bilingue-imprimante-thermique-numerotation/',
  partage: '/blog/comment-partager-une-imprimante-en-reseau-en-entreprise-algerie-2027-imprimante-hors-ligne-adresse-fixe-pilotes-file-d-attente-numerisation/',
  vieux: '/blog/migrer-vieux-logiciel-de-gestion-algerie-2027-windev-access-excel-vers-plateforme-web-mobile-sans-arreter/',
  gestion: '/blog/comment-creer-un-logiciel-de-gestion-en-algerie-2027-excel-ne-suffit-plus-access-sans-code-logiciel-du-marche-ou-developpe-par-ou-commencer/',
  superette: '/blog/logiciel-superette-supermarche-algerie-2027-caisse-hors-ligne-code-barres-balance-dlc-marge-cloture/',
  boucherie: '/blog/logiciel-boucherie-algerie-2027-carcasse-rendement-de-decoupe-caisse-balance-tracabilite-commandes/',
  labo: '/blog/logiciel-laboratoire-analyses-medicales-algerie-2027-tubes-code-barres-automates-validation-compte-rendu-whatsapp/',
  api: '/blog/integrer-logiciel-existant-api-algerie-2027-comptabilite-erp-caisse-webhooks-exports-sans-api/',
  serveur: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  maj: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  roles: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  bilingue: '/blog/application-en-arabe-et-en-francais-algerie-2027-droite-a-gauche-chiffres-dates-polices-traductions-darija-ce-qu-on-construit/',
  saas: '/blog/lancer-un-saas-en-algerie-2027-abonnement-paiement-calendrier/',
  prive: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  cahier: '/blog/cahier-des-charges-application-plateforme-algerie-2027-quoi-ecrire-comparer-trois-devis/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  // public pages, read in December 2026
  win10: 'https://support.microsoft.com/en-us/windows/windows-10-support-has-ended-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281',
  smart: 'https://learn.microsoft.com/en-us/windows/apps/package-and-deploy/smartscreen-reputation',
  silence: 'https://learn.microsoft.com/en-us/deployedge/microsoft-edge-browser-policies/silentprintingenabled',
  serie: 'https://developer.mozilla.org/en-US/docs/Web/API/Serial/requestPort',
  service: 'https://learn.microsoft.com/en-us/dotnet/framework/windows-services/introduction-to-windows-service-applications',
  sqlite: 'https://www.sqlite.org/whentouse.html',
  majauto: 'https://learn.microsoft.com/en-us/windows/msix/app-installer/auto-update-and-repair--overview',
  vs: 'https://visualstudio.microsoft.com/vs/community/',
  tk: 'https://docs.python.org/3/library/tkinter.html',
  // official pages of the technologies named, no ranking
  wpf: 'https://learn.microsoft.com/en-us/dotnet/desktop/wpf/overview/',
  winui: 'https://learn.microsoft.com/en-us/windows/apps/winui/winui3/',
  webview: 'https://learn.microsoft.com/en-us/microsoft-edge/webview2/',
  electron: 'https://www.electronjs.org/docs/latest/',
  tauri: 'https://tauri.app/start/',
  qt: 'https://doc.qt.io/qt-6/index.html',
};

const CONTENT = {
  fr: {
    kind: 'Comptoirs, dépôts, ateliers, laboratoires, bureaux, éditeurs · Algérie · 2027',
    title: 'Créer une application Windows en Algérie (2027) : logiciel PC hors ligne, imprimante, balance et code-barres',
    dek: 'Une page web, on l’ouvre. Un programme, on l’installe chez quelqu’un, sur un PC que l’on n’a pas choisi. Voici comment le tailler pour cet endroit, et comment savoir si vous en avez vraiment besoin.',
    publishedAt: 'Décembre 2026', readTime: '31 min de lecture', author: 'Symloop', about: ['Créer une application Windows', 'Créer une application PC', 'Créer un logiciel PC', 'Application de bureau', 'Application desktop', 'Logiciel hors ligne', 'Logiciel sans internet', 'Créer un fichier exe', 'Application Windows en Algérie', 'Imprimante, balance et code-barres'],
    intro: [
      `**Créer une application Windows, c’est tailler une clé pour une serrure précise.** Le programme peut être très beau. Il ne vaut que s’il marche sur le PC du comptoir, avec cette imprimante, cette balance et ce réseau.`,
      `Votre magasin vend sur un PC avec une imprimante de tickets, un lecteur de codes-barres et une balance, et la connexion tombe. Ou votre atelier a un instrument relié à un ordinateur. Ou vous voulez le même programme sur trente postes, dans quatre villes. Ou votre application web marche bien, sauf avec cette imprimante-là. Ou vous voulez vendre un logiciel qui s’installe chez vos clients. Cette page est pour vous.`,
      `**Vous cherchez l’application Windows d’un service qui existe déjà,** une messagerie ou une banque ? Elle n’est pas ici. Prenez-la sur le site officiel du service ou dans le Microsoft Store, pas sur un site de téléchargement inconnu.`,
      `**Une précision, une seule fois.** Les licences de logiciels, les factures, les caisses, les données personnelles et le contrôle des balances ont leurs règles. Demandez-les à l’autorité compétente ou à une personne du métier : cette page n’en résume aucune. Le grossiste, son comptoir, la balance, les 24 PC, les secondes et tous les comptes qui suivent sont des exemples construits. Les pages citées ont été lues en décembre 2026.`,
    ],
    sections: [
      { heading: 'Il marchait très bien, sur le bureau de son auteur', body: [
        `La scène est inventée. Un programme de vente est terminé. Sur le bureau de la personne qui l’a écrit, tout va bien : les produits s’affichent, le ticket sort, le total est juste. On le copie sur une clé USB et on part l’installer chez un grossiste.`,
        `Au comptoir, le ticket sort en signes étranges. La balance ne répond rien. À l’ouverture de l’installateur, Windows affiche un avertissement, et la caissière clique sur « non ». Elle a bien raison. Dans le dépôt, le PC a neuf ans, et l’écran coupe le bouton « Valider » en deux.`,
        `**Quatre problèmes, et pas un seul dans le programme.** Ils sont tous à l’endroit où il arrive.`,
      ], after: [
        `Un serrurier connaît cela par cœur. Une clé n’est ni belle ni laide : elle est taillée pour une serrure. On l’essaie dans la porte avant de partir. Et l’on note qui garde les doubles.`,
        `D’où les quatre idées de cette page. On choisit Windows à cause de ce qui est branché au PC ou à cause du réseau, jamais par habitude. La forme la plus légère qui ouvre la porte est la bonne. Un programme posé sur vingt PC, ce sont vingt endroits à mettre à jour. **Et les données doivent survivre au PC.**`,
      ] },
      { heading: 'Ce soir, pour vous : un petit programme, puis un autre PC', body: [
        `Créer un logiciel PC pour vous, tout de suite, parce que vous apprenez ou qu’il vous manque un petit outil ? N’attendez personne. Les outils sont gratuits pour commencer.`,
      ], list: [
        `**Visual Studio Community.** Microsoft écrit qu’une personne seule peut s’en servir pour [créer ses propres applications, gratuites ou payantes](${L.vs}). Pour une entreprise, lisez les conditions sur la même page.`,
        `**Python et une petite boîte à fenêtres.** Le module [tkinter](${L.tk}) dessine des boutons et des champs. C’est simple, et cela suffit pour un calcul ou un petit fichier.`,
        `**Un assistant IA pour la première version.** Décrivez une seule fenêtre et un seul geste. Demandez-lui ensuite d’expliquer chaque partie, sinon vous aurez un programme que personne ne sait réparer.`,
        `**Créer un fichier exe.** Ces outils savent produire un fichier que l’on ouvre d’un double-clic. Demandez aussi un dossier complet : il manque parfois une pièce à côté du fichier.`,
      ], after: [
        `Et maintenant, l’essai qui compte. Copiez le résultat sur le PC d’un proche, un autre modèle, sans vos outils, et regardez sans rien dire. **S’il s’ouvre et rend service là-bas, vous avez créé un logiciel PC.** Sinon, vous venez d’apprendre la leçon de cette page, et elle n’a rien coûté.`,
        `La suite sert quand d’autres personnes en dépendent : un comptoir, une équipe, des clients.`,
      ] },
      { heading: 'Cinq endroits, cinq programmes qui ne se ressemblent pas', body: [
        `« Il nous faut une application de bureau. » D’accord. Mais où sera-t-elle posée ? Regardez ce qui est branché, ce que l’on craint, et ce qui tue le projet.`,
      ], preOrdered: [
        `**Le comptoir : magasin, grossiste, dépôt.** Branchés : l’imprimante de tickets, le tiroir, le lecteur, la balance. La crainte : une file de clients et une connexion qui tombe. Ce qui tue le projet : trois clics de trop par vente.`,
        `**L’atelier, le laboratoire, l’usine.** Branché : un instrument ou une machine qui parle par un câble, ou qui dépose des fichiers. La crainte : une mesure rangée sous le mauvais numéro. Ce qui tue le projet : personne n’a retrouvé le manuel de l’instrument.`,
        `**Les bureaux : dix à cinquante PC dans plusieurs villes.** Branché : presque rien, une imprimante partagée. La crainte : trois versions différentes en même temps. Ce qui tue le projet : une installation à la main sur chaque poste.`,
        `**L’application web qui bute sur un seul appareil.** Tout marche, sauf cette imprimante ou cet instrument. La crainte : devoir tout refaire. Ce qui tue le projet : tout refaire, justement, alors qu’un petit programme à côté suffisait.`,
        `**Le logiciel que l’on vend à d’autres.** Branché : on ne sait pas, chaque client est différent. La crainte : la copie, et le téléphone qui sonne. Ce qui tue le projet : une licence qui bloque un client honnête un jour de coupure.`,
      ], after: [
        `**Trouvez votre ligne, puis lisez le reste avec elle.** Deux métiers ont déjà leur page, avec leurs calculs : [la supérette et sa caisse](${L.superette}), et [la boucherie et sa balance](${L.boucherie}).`,
      ] },
      { heading: 'La forme la plus légère qui ouvre la porte', body: [
        `Du plus léger au plus lourd, il y a quatre formes. Un navigateur, tout simplement. Une application web installée sur le PC, qui garde des données sur place. Une page web avec un petit programme d’aide installé à côté, qui ne fait que parler à l’imprimante ou à la balance. Un programme complet, avec un service qui tourne en arrière-plan.`,
        `Chaque marche ajoute du poids : une installation, des mises à jour, des droits, un poste à surveiller. On ne monte donc que si un besoin l’oblige. **Cochez les besoins de votre comptoir, et regardez lequel décide.**`,
      ], visual: 'besoin', after: [
        `Au départ, trois besoins sont cochés, et un navigateur en couvre 2 sur 3. Le ticket sans fenêtre décide seul : il faut la forme 3, la page et son programme d’aide. Ajoutez la balance et le dossier surveillé : la forme ne change pas. Ajoutez la tâche de 3 h du matin, et il faut la forme 4.`,
        `**Un seul besoin peut décider de tout.** Avant de construire gros, demandez si ce besoin-là peut passer dans un petit programme d’aide, ou sur un serveur. Le reste de votre application peut alors rester une page web, que l’on change à un seul endroit. Quand et comment la construire, c’est [l’application web](${L.web}).`,
      ] },
      { heading: 'Pourquoi chaque dent est taillée là', body: [
        `Ce tableau est le nôtre. La limite bouge avec les navigateurs, alors voici les raisons, pour que vous puissiez nous contredire.`,
      ], preOrdered: [
        `**Imprimer une page ordinaire : navigateur.** Un bon de livraison en A4, une fenêtre d’impression, un clic. Rien à installer.`,
        `**Un lecteur qui tape comme un clavier : navigateur.** Pour le PC, c’est une personne qui tape très vite. La page n’a rien à savoir de plus.`,
        `**Continuer sans internet : application web installée.** Elle garde sur place les produits et les ventes du jour, puis les envoie. Ce que cette forme sait faire et ne sait pas faire est dans [application web installable ou native](${L.pwa}).`,
        `**Un ticket sans fenêtre : programme d’aide.** Il existe un autre chemin. Une entreprise peut régler le navigateur Edge, depuis sa version 144, pour qu’il [ferme l’aperçu et imprime sur l’imprimante par défaut, avec ses réglages par défaut](${L.silence}). Si vous n’avez qu’une imprimante et que vous gérez le PC, essayez cela d’abord. Notre grossiste en a deux, une pour les tickets et une pour les bons A4. Il veut aussi ouvrir le tiroir. D’où le programme d’aide.`,
        `**Une balance par câble : programme d’aide.** Là aussi, la limite bouge. Des navigateurs récents savent parler à un port série. Mozilla précise que [la page doit demander, que la personne choisit l’appareil, et que cela part d’un geste](${L.serie}). Tous les navigateurs ne le font pas. Si vous choisissez le navigateur de tous vos postes, essayez. Dans l’exemple, chaque comptoir garde le sien.`,
        `**Un dossier où une machine dépose ses fichiers : programme d’aide.** Une page ne voit que les fichiers qu’on lui donne, ou le dossier qu’on lui ouvre. Nous voulons que cela marche même si personne n’a pensé à l’ouvrir ce matin.`,
        `**Une tâche à 3 h, sans personne : programme complet.** Un service Windows peut [démarrer avec l’ordinateur, sans aucune fenêtre](${L.service}). Si la tâche ne touche rien dans vos murs, un serveur la fait mieux que vous, et cette ligne disparaît.`,
      ], after: [
        `Pour vos propres postes, refaites ce tableau à la main. Sept lignes, quatre colonnes, et une phrase par case.`,
      ] },
      { heading: 'La visite, avant la première ligne de code', body: [
        `Un serrurier regarde la porte avant de choisir le métal. Faites le tour des postes avec une feuille. Voici la liste à copier, une fois par PC.`,
      ], list: [
        `**Le poste :** où il est, qui s’en sert, à quelle heure on ne peut pas y toucher.`,
        `**Windows :** la version exacte, et si elle est en 32 ou en 64 bits.`,
        `**La machine :** l’année, la mémoire, la place libre sur le disque.`,
        `**L’écran :** sa taille, et l’agrandissement réglé dans Windows. Un texte à 150 % ne laisse pas la même place.`,
        `**L’imprimante :** le modèle exact, la largeur du papier, et comment elle est reliée : USB, réseau, ou vieux câble.`,
        `**L’instrument :** la marque, le modèle, le manuel, la photo de la prise derrière.`,
        `**Le mot de passe d’administrateur :** pas le mot de passe, le nom de la personne qui l’a.`,
        `**L’antivirus :** lequel, et qui peut lui dire qu’un programme est attendu.`,
        `**Le réseau :** câble ou Wi-Fi, et combien de fois il est tombé ce mois-ci.`,
        `**L’avis de la personne assise là.** « Qu’est-ce qui vous énerve ? » Écrivez sa phrase telle quelle.`,
      ], after: [
        `Prenez des photos : l’écran, l’arrière du PC, un ticket réussi, un ticket raté. **Cette feuille vaut plus qu’une longue réunion.** Elle sert aussi pour demander un devis, à qui que ce soit.`,
      ] },
      { heading: 'Le plus vieux PC de la maison est votre banc d’essai', body: [
        `Sur quelle version de Windows faut-il que cela marche ? Sur celle qui est chez vous. Et elle a peut-être un problème.`,
        `Microsoft a [arrêté le support de Windows 10 le 14 octobre 2025](${L.win10}). Les PC continuent de fonctionner. Mais ils ne reçoivent plus de mises à jour de sécurité, ni d’aide technique. Il existe un programme de mises à jour prolongées, limité dans le temps : la même page mène à ses conditions.`,
      ], list: [
        `**Notez chaque poste ancien,** et décidez : on le met à niveau, on le remplace, ou on l’isole du reste. « On verra » n’est pas une décision.`,
        `**Choisissez la limite avant de construire.** Certains outils récents refusent les vieux Windows. Écrivez dans le périmètre la version la plus ancienne que l’on promet de servir.`,
        `**Attention aux 32 bits.** Un programme fait pour 64 bits ne s’ouvre pas sur un Windows en 32 bits. Un vieux pilote peut poser le problème inverse.`,
        `**Essayez sur le pire.** Le plus lent, le plus petit écran, le disque presque plein. S’il est supportable là, il sera confortable ailleurs.`,
      ], after: [
        `Un programme rapide sur le PC neuf de la personne qui développe ne prouve rien. Prêtez-lui le vieux PC du dépôt.`,
      ] },
      { heading: 'Où dorment les données', body: [
        `Un logiciel hors ligne garde ses données quelque part. Où ? C’est la vraie question, et on la pose trop tard. Le jour où le PC brûle, le programme se réinstalle. Les ventes, non.`,
        `Quatre arrangements sont possibles. Nous leur avons fait subir six événements, un seul à la fois. Le magasin de l’exemple a deux comptoirs et aucune batterie de secours. Une copie des données part ailleurs chaque soir. Quand la réponse dépend de quelque chose, nous prenons la plus prudente. **Changez d’arrangement, et regardez quelles serrures s’ouvrent.**`,
      ], visual: 'donnees', after: [
        `Un seul PC passe 2 événements sur 6. Un PC qui sert les autres, 2 aussi, mais pas les mêmes. Le serveur sur internet, 3. Chaque PC avec une synchronisation, 4. Personne ne passe les six, et la coupure de courant arrête tout le monde : ce n’est pas une affaire de données, c’est une affaire de batterie.`,
        `Voici pourquoi, ligne par ligne.`,
      ], ordered: [
        `**Sur un seul PC.** Internet et le réseau peuvent tomber, il s’en moque. Mais s’il meurt, les ventes depuis la copie d’hier soir sont perdues. Le second comptoir ne peut pas vendre, et personne ne voit rien depuis une autre ville.`,
        `**Un PC du magasin sert les autres.** Deux comptoirs vendent ensemble, et un seul endroit décide qui a le dernier carton. Si le réseau du magasin tombe, l’autre comptoir s’arrête. Si le PC principal meurt, on perd la journée. N’y posez pas un simple fichier partagé : les auteurs de SQLite conseillent d’[éviter qu’un même fichier de base soit ouvert directement par plusieurs ordinateurs à travers un réseau](${L.sqlite}). Il faut un vrai serveur de base de données.`,
        `**Sur un serveur, sur internet.** Un PC qui meurt n’emporte rien, et vous regardez les ventes depuis Oran. Mais internet coupé, on ne vend plus. Le réseau du magasin coupé, non plus, car c’est par lui que l’on sort.`,
        `**Sur chaque PC, avec une synchronisation.** On vend dans presque tous les cas. Le prix à payer : deux comptoirs peuvent vendre le même dernier carton, et il faut avoir décidé avant qui téléphone au client. C’est aussi la forme la plus délicate à construire.`,
      ] },
      { heading: 'Choisissez l’événement que vous ne pouvez pas accepter', body: [
        `Aucun arrangement n’est le meilleur. **Demandez-vous plutôt quel jour vous ne voulez jamais vivre.** Vendre deux fois le même carton, pour une pièce rare, c’est grave. Pour des bouteilles d’eau, c’est un sourire.`,
      ], list: [
        `**La copie existe, et on l’a rouverte.** Une copie jamais essayée est un espoir. La méthode complète est dans [si le serveur meurt demain](${L.serveur}).`,
        `**Elle est ailleurs.** Pas sur le même PC, pas sur la clé USB qui reste branchée dessus.`,
        `**Une petite batterie de secours** pour le comptoir et la boîte internet. Le temps de finir la vente et de fermer proprement.`,
        `**Chaque ligne écrite tout de suite.** Au retour du courant, la vente commencée est là, entière, avec la question : « On continue ou on annule ? » Jamais une moitié de vente.`,
        `**Une date affichée.** « Données envoyées à 14 h 32. » On sait ce que l’on regarde.`,
      ], after: [
        `Et si internet tombe, que se passe-t-il ligne par ligne ? File d’attente, doublons, conflits : tout cela est expliqué dans [l’application hors ligne et la synchronisation](${L.horsligne}). Retenez une règle pour votre logiciel sans internet : on doit pouvoir travailler une journée entière coupé du monde, et le voir écrit à l’écran, sans panique.`,
      ] },
      { heading: 'Le ticket en signes étranges', body: [
        `Revenons au comptoir. Pourquoi le ticket est-il sorti illisible ? Parce qu’il y a deux façons de parler à une imprimante, et que l’on a mélangé les deux.`,
      ], list: [
        `**Par le pilote.** Le programme dessine une page, le pilote traduit. C’est bien pour l’A4, les logos et les polices. Pour un ticket, il faut vérifier la largeur du papier et les marges.`,
        `**Par commandes directes.** On envoie des ordres courts : écris, avance, coupe, ouvre le tiroir. C’est rapide. Mais chaque imprimante comprend sa liste. Vérifiez dans son manuel.`,
        `**La page de codes.** L’imprimante lit des numéros et choisit un signe dans une table. Si le programme pense à une table et l’imprimante à une autre, « é » devient un dessin. Il faut choisir la table, et l’écrire dans les réglages.`,
        `**Les étiquettes.** Autre papier, autre langage, autre calibrage. Une étiquette décalée de deux millimètres devient illisible pour le lecteur.`,
        `**Le tiroir.** Dans notre exemple, il est branché sur l’imprimante : c’est elle qui l’ouvre. Pas d’imprimante, pas de tiroir. Prévoyez l’ouverture à la main, et une ligne dans le journal.`,
        `**Plus de papier.** Le programme doit le voir, ou au moins offrir « réimprimer ». Sinon, on refait la vente, et le stock est faux.`,
      ], after: [
        `Le contenu des documents, leur numérotation et les modèles bilingues ont leur page : [imprimer factures, tickets et étiquettes](${L.imprimer}). Une imprimante partagée qui disparaît le dimanche matin, aussi : [partager une imprimante en réseau](${L.partage}).`,
      ] },
      { heading: 'Des lettres arabes qui se tiennent la main', body: [
        `En arabe, une lettre change de forme selon sa place, et elle s’attache à ses voisines. À l’écran, Windows s’en charge. Une petite imprimante, avec des commandes directes, ne le fait pas forcément. On obtient alors des lettres isolées, ou écrites à l’envers.`,
      ], list: [
        `**Lisez le manuel de l’imprimante.** Cherchez l’arabe, la table de caractères, et le réglage qui attache les lettres, s’il existe.`,
        `**Imprimez trois lignes avant tout le reste.** Un nom de produit en arabe, le même avec un nombre au milieu, puis une ligne en deux langues.`,
        `**L’issue de secours : l’image.** Le PC dessine le ticket avec une belle police, et envoie le dessin. L’imprimante n’a plus rien à comprendre. C’est plus lourd à envoyer, alors chronométrez.`,
        `**Une police que l’on lit en petit.** Sur un papier étroit, une police élégante devient une ligne de points.`,
      ], after: [
        `Faites lire le ticket par une personne qui ne connaît pas le produit. Si elle hésite, le client hésitera aussi.`,
      ] },
      { heading: 'Un instrument se lit d’abord dans son manuel', body: [
        `Une balance ou un appareil de mesure n’envoie pas « 12,48 kg » par magie. Il envoie une phrase, dans son propre format, à son propre rythme. Avant d’écrire quoi que ce soit, il faut cinq réponses.`,
      ], list: [
        `**Le câble.** Celui qui est vendu avec, ou celui que quelqu’un a bricolé il y a six ans ? Deux câbles de même forme peuvent être croisés différemment.`,
        `**Le port.** Windows lui donne un nom, et ce nom peut changer si on le branche ailleurs. Le programme doit retrouver l’appareil, ou demander.`,
        `**La vitesse et le réglage.** Les deux côtés doivent avoir le même. Sinon, silence, ou charabia.`,
        `**La phrase.** Où commence-t-elle, où finit-elle, où est l’unité, où est le signe moins ? Gardez dix vraies phrases dans un fichier : elles serviront à tous les essais, sans l’appareil.`,
        `**Qui parle le premier.** L’appareil envoie-t-il sans arrêt, ou attend-il une question ?`,
      ], after: [
        `Dans un laboratoire, la mesure doit en plus arriver sur le bon tube : voyez [les automates d’un laboratoire](${L.labo}). Et si la machine n’a qu’un logiciel fermé et des fichiers, regardez [relier un logiciel existant](${L.api}).`,
        `**Pas de manuel, pas de promesse.** Demandez-le au vendeur ou au fabricant avant de signer un devis.`,
      ] },
      { heading: 'La balance n’a pas fini de bouger', body: [
        `On pose une caisse sur le plateau. Pendant trois secondes, le poids monte, dépasse, revient, tremble. Notre balance d’exemple envoie 5 lectures par seconde. À quel moment le programme doit-il dire « c’est bon » ?`,
        `Le vrai poids est de 12,48 kg. La règle à essayer : accepter le poids quand plusieurs lectures de suite sont d’accord, à 0,05 kg près. Avec une seule, il prend la première au-dessus de zéro. **Changez le nombre de lectures, et regardez l’erreur.**`,
      ], visual: 'balance', after: [
        `Avec 1 lecture, il accepte 4,20 kg : 8 280 g de moins, la caisse n’était pas encore posée. Avec 2, il accepte 13,06 kg au sommet du rebond, soit 580 g de trop, et le client les paie. Avec 3, il manque 70 g. Avec 4, il y a 20 g de trop. Avec 5, le poids est juste, après 3 s.`,
        `Ne copiez pas le chiffre 5 : notre liste est inventée, la vôtre sera différente. Enregistrez dix vraies pesées et essayez dessus.`,
        `**L’erreur n’est ni dans la balance ni dans le PC. Elle est dans la phrase que personne n’a écrite : « à partir de quand est-ce stable ? »** Certains instruments l’envoient eux-mêmes, avec un signe « stable ». S’il est dans le manuel, lisez-le, et ne devinez plus rien. Montrez aussi à l’écran que l’on attend, et refusez une seconde pesée tant que le plateau n’est pas revenu à zéro.`,
      ] },
      { heading: 'Le lecteur de codes-barres tape sur le mauvais clavier', body: [
        `C’est l’appareil le plus simple du comptoir. Un lecteur réglé en mode clavier « tape » les chiffres, puis la touche Entrée. Et c’est de là que vient le piège.`,
        `Il tape comme si le clavier était anglais, par exemple. Votre PC est réglé en français. Sur ce clavier-là, les chiffres de la rangée du haut demandent la touche Majuscule. Résultat : « 613 » peut devenir « -&" ». Le code est bon, le lecteur est bon, et le produit est « introuvable ».`,
      ], list: [
        `**Réglez la langue du lecteur,** en scannant le code prévu dans son manuel. Collez cette page dans le tiroir : un lecteur remplacé un samedi revient à son réglage d’usine.`,
        `**Testez avec des lettres.** Un code interne « AZ-12 » montre l’erreur que les chiffres cachent.`,
        `**Mettez le curseur au bon endroit.** Si l’on scanne pendant que le curseur est dans le champ « remise », on offre une remise de treize chiffres. L’écran doit reconnaître une lecture et l’envoyer au bon champ.`,
        `**Un son pour « trouvé », un autre pour « inconnu ».** La personne regarde le client, pas l’écran.`,
        `**Une réponse au code inconnu.** Pas un message rouge : « Créer ce produit, ou chercher par le nom ? »`,
      ], after: [
        `Trente secondes d’essai avec le vrai lecteur, le vrai clavier et le vrai PC. Voilà ce que l’on appelle essayer la clé dans la porte.`,
      ] },
      { heading: 'Cinq secondes, cent vingt fois par jour', body: [
        `La fenêtre s’ouvre : « Imprimer ? » On prend la souris, on vise, on clique. Ce n’est rien. Et c’est vrai, une fois.`,
        `Supposons que cela prenne 5 secondes. **Ces 5 secondes sont notre hypothèse, pas une mesure. Chronométrez les vôtres avec une montre.** Puis réglez le nombre de tickets de votre comptoir.`,
      ], visual: 'gestes', after: [
        `Pour 120 tickets, cela fait 10 minutes par jour, et 4 h 20 sur 26 jours de travail. Pour 20 tickets, 43 minutes en tout. Pour 300, 10 h 50.`,
        `**Voilà comment on décide si le petit programme d’aide vaut la peine.** À 20 tickets, gardez la fenêtre et passez à autre chose. À 300, vous savez déjà. Faites le même calcul pour le reste : chercher un client, saisir une quantité, ouvrir le tiroir. Le geste le plus cher n’est peut-être pas celui dont tout le monde se plaint.`,
      ] },
      { heading: 'Un écran que l’on conduit sans souris', body: [
        `Au comptoir, une main tient le produit. L’autre tape. La souris est sous un papier.`,
      ], list: [
        `**Une touche par geste fréquent,** écrite sur le bouton. « F2 Client », « F8 Payer ». On l’apprend en travaillant, sans cours.`,
        `**Le curseur déjà à sa place.** Après chaque vente, il attend le prochain scan. On ne clique jamais « dans la case » pour commencer.`,
        `**Entrée pour avancer, Échap pour revenir.** Partout pareil, sans exception.`,
        `**Pas de fenêtre pour rien.** « Êtes-vous sûr ? » dix fois par heure, et l’on répond oui sans lire. Gardez-la pour ce que l’on ne peut pas défaire. Pour le reste, un bouton « annuler la dernière ligne ».`,
        `**Des chiffres que l’on lit debout,** à un mètre. Le total est l’élément le plus gros de l’écran.`,
        `**Deux écrans,** si le client a le sien. Et rien qui le gêne : ni la marge, ni la note « mauvais payeur ».`,
        `**Aucun geste réservé à la souris.** C’est utile au comptoir, et indispensable à la personne qui ne peut pas s’en servir.`,
      ], after: [
        `L’épreuve est simple : débranchez la souris et faites trois ventes. Le mot « impossible » vous dira quoi corriger.`,
      ] },
      { heading: 'L’avertissement bleu, et la caissière qui a raison', body: [
        `Windows regarde la réputation des fichiers téléchargés. Un programme sans signature déclenche un message, « Windows a protégé votre ordinateur », et il faut choisir d’exécuter quand même. **N’apprenez jamais à votre équipe à passer outre.** Le jour où un vrai piège arrivera, elle passera outre aussi.`,
        `La solution commence par la signature : un certificat dit qui a publié le fichier, et que personne ne l’a modifié depuis. Mais soyons exacts. Microsoft écrit qu’[un fichier signé peut encore afficher l’avertissement tant que sa réputation n’est pas faite, avec cette fois le nom de l’éditeur, et que les applications du Microsoft Store n’ont pas ce message](${L.smart}).`,
      ], list: [
        `**Signez chaque version,** avec la même identité. La réputation gagnée par une version sert à la suivante quand l’éditeur reste le même.`,
        `**Un certificat au nom de votre entreprise,** si le programme est à vous. Demandez-le par écrit, avec l’endroit où il est gardé.`,
        `**Le nom à vérifier, imprimé sur une feuille.** « Éditeur : untel. Si vous lisez autre chose, fermez et appelez. »`,
        `**Des droits ordinaires tous les jours.** L’administrateur installe, l’équipe travaille sans ses droits. Un programme qui réclame le mot de passe d’administrateur chaque matin est mal rangé : il écrit ses données au mauvais endroit.`,
        `**Un antivirus prévenu.** La personne qui le gère autorise l’éditeur. On ne coupe pas l’antivirus « juste pour installer ».`,
        `**Une désinstallation propre,** qui demande quoi faire des données. Et qui, par défaut, les garde.`,
      ] },
      { heading: 'Vingt PC sans vingt déplacements', body: [
        `Pour un seul poste, un fichier et deux clics suffisent. À partir de cinq, l’installation à la main devient un métier, et l’on oublie toujours un PC.`,
      ], list: [
        `**Un seul fichier d’installation,** qui contient tout ce dont le programme a besoin. Sinon, le PC sans internet s’arrête au milieu.`,
        `**Le Store, ou votre propre adresse ?** Le Store évite l’avertissement et apporte les mises à jour, avec ses règles de publication. Votre adresse vous laisse libre, et vous vous occupez du reste.`,
        `**Une installation silencieuse.** Un fichier préparé, aucune question à l’écran. La personne qui gère vos PC la lance sur tout le parc avec son outil habituel.`,
        `**Les réglages à part.** Le nom du poste, son imprimante, sa balance : dans une fiche par PC, que l’on peut recopier sur la machine de remplacement.`,
        `**Une liste des postes,** tenue par le programme lui-même : nom, ville, version, dernière connexion.`,
      ], after: [
        `**Le vrai essai : remplacer un PC mort.** On sort une machine neuve du carton, on installe, on reprend la fiche, on vend. Si une partie du savoir est dans la tête d’une seule personne, vous venez de la trouver.`,
      ] },
      { heading: 'La nouvelle version arrive par vagues', body: [
        `Une page web se corrige à un endroit. Un programme, chez chacun. Et si la nouvelle version a un défaut, elle le porte chez chacun aussi.`,
        `L’exemple a 24 PC. On met à jour une première vague, on regarde pendant un jour ouvré, puis on double la vague suivante, jusqu’au bout. **Choisissez la taille de la première, et lisez les deux nombres : le jour où tout le monde est servi, et les postes arrêtés si cette version est mauvaise.**`,
      ], visual: 'vagues', after: [
        `Avec 4 postes, tout le monde est à jour le jour 3, et un défaut en arrête 4, pas 24. Avec 1 seul, il faut attendre le jour 5. Avec 12, le jour 2 suffit, mais la moitié des comptoirs peut se taire en même temps.`,
      ], ordered: [
        `**Commencez par un poste ordinaire et un poste difficile :** le vieux PC, ou celui de la balance. Pas par le vôtre.`,
        `**Gardez l’ancienne version prête,** et essayez le retour. La nouvelle n’a pas le droit de rendre les données illisibles pour l’ancienne.`,
        `**Sachez qui a quoi.** « 21 postes en 3.2, 3 en 3.1 » : cela se lit en un coup d’œil. Et le serveur doit accepter les deux pendant ce temps. Le même sujet sur téléphone est dans [mettre à jour une application mobile sans la casser](${L.maj}).`,
        `**Jamais pendant la vente.** On télécharge en silence, on installe à la fermeture ou à l’ouverture, et l’on prévient avec une phrase.`,
        `**N’inventez pas la mécanique.** Windows sait [vérifier et installer les mises à jour d’une application distribuée hors du Store](${L.majauto}), si elle est empaquetée pour cela. D’autres outils existent. L’important est de le décider le premier jour.`,
      ] },
      { heading: 'Quand cela casse à quatre cents kilomètres', body: [
        `« Ça ne marche pas. » C’est tout ce que l’on vous dira au téléphone, et c’est normal. Le programme doit savoir en dire plus.`,
      ], list: [
        `**Un numéro de version à l’écran,** dans un coin, avec le nom du poste. Première question, première réponse.`,
        `**Un journal lisible par un humain.** « 10 h 42, l’imprimante du comptoir 2 n’a pas répondu. » Pas « erreur 0x80004005 » toute seule.`,
        `**Un bouton « envoyer le journal ».** La personne voit ce qui part, puis clique. Sans mots de passe, sans fiche client.`,
        `**Des messages qui proposent un geste.** « Vérifiez que l’imprimante est allumée, puis appuyez sur F9. »`,
        `**Une aide à distance qui se voit.** Quelqu’un l’accepte, elle s’affiche à l’écran, elle se termine. Jamais d’accès caché, même avec de bonnes intentions.`,
        `**Une façon de vendre quand même.** Un carnet, dix lignes, une feuille prévue. Et un écran pour tout ressaisir ensuite.`,
      ], after: [
        `Demandez à voir cet écran avant les beaux graphiques. **C’est lui qui décidera si votre équipe aime le programme.**`,
      ] },
      { heading: 'Le PC volé, et le mot de passe caché dans le programme', body: [
        `Un programme installé chez quelqu’un est entre ses mains. Il peut l’ouvrir, le copier, regarder dedans. Construisez avec cette idée, sans drame.`,
      ], list: [
        `**Aucun mot de passe maître dans le programme.** Si la clé de la base est écrite dedans, tout le monde l’a. Chacun a son compte, et le serveur donne le strict nécessaire.`,
        `**C’est le serveur qui décide des droits.** Un bouton grisé n’est pas une protection. Qui voit la marge, qui annule une vente : voyez [les rôles et le journal](${L.roles}).`,
        `**Un fichier de données chiffré,** si le PC peut être volé. Et un disque chiffré, si votre Windows le permet. Notez où est gardée la clé de secours, sinon c’est vous qui serez dehors.`,
        `**Moins de données sur place.** Le comptoir a besoin des produits et des ventes du jour, pas de cinq ans d’historique.`,
        `**Un poste que l’on coupe à distance.** PC perdu ce matin, compte de ce poste fermé ce matin.`,
        `**La sortie d’un employé.** Son compte s’arrête, le programme reste.`,
      ], after: [
        `Et qui garde les doubles ? La liste des personnes qui ont un accès d’administrateur tient sur une carte. Relisez-la chaque trimestre.`,
      ] },
      { heading: 'Vendre un logiciel : une licence qui ne prend personne en otage', body: [
        `Vous voulez vendre votre programme à d’autres. La copie fait peur, alors on serre la vis. **Et le premier bloqué est un client qui a payé, un jour sans internet.**`,
      ], list: [
        `**Une activation qui supporte la coupure.** Elle se fait une fois, puis se vérifie de temps en temps. Si le serveur ne répond pas, on continue, avec un délai long et un message clair.`,
        `**Une activation sans internet du tout.** Un code affiché, un code en retour, par téléphone. Certains ateliers n’ont jamais été connectés.`,
        `**Changer de PC en deux minutes.** Le client libère l’ancien poste lui-même. S’il a brûlé, une personne peut le faire pour lui.`,
        `**La fin de l’abonnement.** On arrête d’ajouter, on peut encore lire, imprimer et exporter. Ses données sont à lui. Écrivez-le sur la page de vente.`,
        `**Une version d’essai honnête :** complète, limitée dans le temps ou en nombre de lignes, avec une vraie sortie.`,
        `**Et la copie ?** Un service vivant, des mises à jour et quelqu’un qui répond protègent mieux qu’un verrou compliqué.`,
      ], after: [
        `Installer chez chaque client, ou proposer un abonnement en ligne ? Ce sont deux métiers. Le second est dans [lancer un SaaS en Algérie](${L.saas}). Pour le contrat de licence, voyez une personne du métier.`,
      ] },
      { heading: 'Arabe et français dans la même fenêtre', body: [
        `Un client s’appelle « سمير », son produit « Tube PVC 40 », et la note de livraison mélange les deux. Une application Windows en Algérie rencontre cela dès la première heure.`,
      ], list: [
        `**La fenêtre entière se retourne** en arabe : le menu, les colonnes, les flèches. Pas seulement le texte aligné à droite.`,
        `**Les nombres et les références gardent leur sens.** « 40-B » ne doit pas devenir « B-40 » au milieu d’une phrase arabe.`,
        `**Le clavier change tout seul,** ou se voit. Un petit « ع » ou « FR » près du champ évite dix lignes tapées dans le mauvais alphabet.`,
        `**La recherche pardonne.** « أحمد » et « احمد », « é » et « e » : la même personne, la même pièce.`,
        `**Le tri se décide.** Dans une liste mélangée, qui vient en premier ? Choisissez, et gardez la règle.`,
        `**Essayez sur un Windows réglé dans l’autre langue.** La virgule des nombres et l’ordre des dates changent avec ce réglage. Un prix lu cent fois trop grand vient de là.`,
      ], after: [
        `Le reste, polices, chiffres, traductions, est dans [une application en arabe et en français](${L.bilingue}).`,
      ] },
      { heading: 'Web, Windows, ou un cœur et deux portes', body: [
        `Faut-il choisir son camp ? Pas forcément. On peut garder un seul cœur, les règles et les données, et lui ouvrir deux portes : une page web pour la direction et les agences, une application desktop pour le comptoir.`,
        `Pour la porte Windows, il y a deux familles. Nous citons des outils pour vous aider à lire un devis. Aucun classement.`,
      ], list: [
        `**Un programme qui enveloppe des écrans web.** Vous réutilisez les écrans de votre application, et la partie Windows parle aux appareils. [Electron](${L.electron}) emploie JavaScript, HTML et CSS. [Tauri](${L.tauri}) s’appuie sur l’afficheur web déjà présent dans le système. [WebView2](${L.webview}) glisse une page dans un programme Windows. Ce que cela donne : un seul jeu d’écrans. Ce que cela coûte : un navigateur de plus à nourrir, à vérifier sur le vieux PC.`,
        `**Un programme natif.** [WPF](${L.wpf}), avec .NET, ne tourne que sur Windows. [WinUI](${L.winui}) est ce que Microsoft recommande pour les nouvelles applications Windows ; sa page indique les versions acceptées. [Qt](${L.qt}) vise plusieurs systèmes. Ce que cela donne : des écrans denses, un accès direct aux appareils. Ce que cela coûte : des écrans à refaire si l’on veut aussi le web.`,
        `**Le programme d’aide.** Il peut être écrit avec l’un ou l’autre. Il doit surtout rester minuscule : recevoir un ticket, l’imprimer, répondre « fait ». Et n’accepter que votre page, pas n’importe quel site ouvert à côté.`,
      ], after: [
        `**La bonne question n’est pas « quelle technologie ? », c’est « qui saura la réparer dans cinq ans, ici ? »** Demandez deux noms de personnes, pas un nom d’outil. Et si vous avez déjà un vieux programme sous WinDev ou Access, commencez plutôt par [le migrer sans s’arrêter](${L.vieux}).`,
      ] },
      { heading: 'Une petite IA dans le PC, une personne devant', body: [
        `De petits modèles peuvent tourner sur certaines machines, sans internet. Le vieux PC du dépôt n’en fait pas partie. Avant tout, mesurez la mémoire et le temps de réponse sur la vraie machine.`,
      ], list: [
        `**Lire un bon de livraison.** La photo entre, les lignes sont proposées. Une personne compare avec les cartons, corrige, valide.`,
        `**Trouver un client dans une phrase.** « Le monsieur de Batna qui prend des tubes de 40 » donne trois noms, pas un choix fait à votre place.`,
        `**Résumer le journal d’erreurs** pour la personne qui dépanne.`,
        `**Jamais une quantité ni un prix inventés.** Une case illisible reste vide, avec un signe. Le prix vient de votre fichier, pas du modèle.`,
        `**Tout marche sans elle.** Si le modèle est absent ou lent, on tape à la main, et la vente passe.`,
      ], after: [
        `Un modèle peut aussi vivre sur un serveur à vous, et servir tous les postes : [déployer un modèle d’IA sur ses serveurs](${L.prive}). Ce que Symloop construit dans ce domaine est sur [la page IA](${L.ai}).`,
      ] },
      { heading: 'Débranchez le câble au milieu de la vente', body: [
        `Une clé s’essaie dans la porte, pas sur le comptoir du serrurier. Voici huit essais à faire vous-même, devant la personne qui a construit. Ils ne demandent aucun savoir technique.`,
      ], preOrdered: [
        `**Sur le PC le plus ancien.** Ouvrir, vendre, fermer. Sans soupirer.`,
        `**Le câble réseau arraché** au milieu d’une vente. Puis rebranché. Une seule vente à l’arrivée, pas deux.`,
        `**Plus de papier.** On en remet. Le ticket sort, une fois.`,
        `**La balance éteinte.** Le message dit quoi faire, et l’on peut saisir le poids à la main, avec une trace.`,
        `**La mauvaise date sur le PC.** Une vieille machine se croit en 2015. Le programme le remarque avant de vendre.`,
        `**Le disque plein.** Il prévient avant, il ne perd rien après.`,
        `**Deux écrans, puis un seul.** La fenêtre ne reste pas ouverte dans le vide.`,
        `**L’interrupteur.** On coupe le courant, on rallume. La dernière vente est là, entière.`,
      ], after: [
        `Notez le résultat à côté de chaque ligne et gardez la feuille. Refaites-la à chaque nouvelle version : le défaut d’hier aime revenir.`,
      ] },
      { heading: 'Quand il ne faut pas construire un programme Windows', body: [
        `Nous préférons vous le dire maintenant. Dans ces six cas, prenez un autre chemin.`,
      ], list: [
        `**On travaille à plusieurs endroits et sur des téléphones.** Une application web ou mobile sert tout le monde.`,
        `**Tout change chaque semaine.** Un seul endroit à corriger vaut mieux que quarante.`,
        `**Personne ne s’occupe des PC.** Pas de nom, pas de liste, pas de mises à jour. Réglez cela d’abord.`,
        `**Il y a des Mac et des tablettes.** Un programme Windows les laisse dehors.`,
        `**Un logiciel du marché fait déjà le travail.** Essayez-le une semaine avec vos vrais produits. S’il convient, gardez-le.`,
        `**La raison est « on a toujours eu un logiciel installé ».** C’est une habitude, pas un besoin. Reprenez les sept questions de la figure 1.`,
      ], after: [
        `Vous hésitez encore entre un tableur, un logiciel du marché et un outil à vous ? Commencez par [créer un logiciel de gestion](${L.gestion}), puis [logiciel existant ou sur mesure](${L.choisir}).`,
      ] },
      { heading: 'Les mots du devis, en clair', body: [
        `Pour la personne qui s’occupe de l’informatique, et pour vous, le jour où l’on vous en parle.`,
      ], list: [
        `**Exécutable, .exe.** Le fichier que Windows lance. Conseil : n’ouvrez que ceux dont vous connaissez l’éditeur.`,
        `**Installateur.** Le fichier qui range le programme, crée le raccourci et sait le retirer. Conseil : demandez à voir la désinstallation.`,
        `**MSI, MSIX.** Deux formats d’installation pour Windows. Le second est plus récent, et doit être signé. Conseil : demandez lequel votre parc sait déployer.`,
        `**Signature du code.** La preuve de qui a publié le fichier. Conseil : à votre nom.`,
        `**Pilote.** Le traducteur entre Windows et un appareil. Conseil : gardez une copie de celui qui marche.`,
        `**Port série.** Une prise où les données passent l’une derrière l’autre, vraie ou imitée par l’USB. Conseil : notez son nom et sa vitesse.`,
        `**ESC/POS.** Une famille de commandes pour imprimantes de tickets. Conseil : « compatible » ne veut pas dire « identique ». Essayez.`,
        `**Service.** Un programme sans fenêtre, qui tourne même si personne n’a ouvert de session. Conseil : il lui faut un journal, puisqu’on ne le voit pas.`,
        `**Base de données locale.** Les données rangées sur le PC. SQLite en est une, dans un seul fichier. Conseil : un poste, un fichier.`,
        `**WebView.** Une page web affichée dans un programme. Conseil : vérifiez-la sur le plus vieux Windows.`,
        `**Runtime.** Ce qu’il faut avoir sur le PC pour que le programme tourne. Conseil : qu’il soit dans l’installateur.`,
        `**32 ou 64 bits.** La taille des bouchées que la machine avale. Conseil : regardez avant, pas le jour de l’installation.`,
      ] },
      { heading: 'Huit étapes, et la preuve que chacune est finie', body: [
        `Aucune date ici. Une preuve à chaque pas, que vous voyez de vos yeux.`,
      ], preOrdered: [
        `**Un ticket et un poids.** Preuve : sur le vrai comptoir, la personne qui y travaille imprime un ticket lisible et lit un poids juste. Rien d’autre n’existe encore.`,
        `**La fiche des postes.** Preuve : chaque PC a sa ligne, et le plus vieux est sur la table de la personne qui construit.`,
        `**Une vente complète.** Preuve : du scan au tiroir, sans souris, avec une personne de l’équipe dans le rôle du client.`,
        `**La coupure.** Preuve : une demi-journée sans réseau, puis le compte est bon.`,
        `**L’installation.** Preuve : quelqu’un qui n’a jamais vu le programme l’installe seul, avec une feuille.`,
        `**La mise à jour, et le retour.** Preuve : deux postes passent à la nouvelle version, puis reviennent à l’ancienne, sans rien perdre.`,
        `**Le PC mort.** Preuve : une machine neuve reprend la place de l’ancienne à partir de la copie.`,
        `**La panne racontée.** Preuve : à distance, avec le seul journal, on trouve l’imprimante éteinte.`,
      ], after: [
        `La première étape est petite, et c’est elle qui dit tout. **Si le ticket sort mal ce jour-là, vous l’apprenez avant d’avoir payé le reste.**`,
      ] },
      { heading: 'Une page à envoyer, la même à toutes les sociétés', body: [
        `Une feuille recto, les mêmes mots pour tout le monde. Les réponses deviennent comparables.`,
      ], preOrdered: [
        `**L’endroit,** parmi les cinq, et le nombre de postes par ville.`,
        `**Le geste principal,** raconté par la personne qui le fait, et combien de fois par jour.`,
        `**Les besoins de la figure 1** que vous cochez, et celui qui décide.`,
        `**La fiche des PC,** avec le plus ancien souligné.`,
        `**Les appareils,** avec les manuels en pièce jointe.`,
        `**L’événement** que vous ne pouvez pas accepter.`,
        `**Combien de temps** il faut pouvoir travailler sans internet.`,
        `**Les langues,** à l’écran et sur le papier.`,
        `**Ce qu’il faut relier :** comptabilité, stock, site, machine.`,
        `**Qui installe, qui met à jour,** et qui a le mot de passe d’administrateur.`,
        `**À quel nom** sont le code, le certificat de signature, les comptes.`,
        `**Ce que vous refusez.** « Pas d’accès caché, pas de souris obligatoire », par exemple.`,
      ], after: [
        `Pour écrire la suite et comparer trois réponses : [le cahier des charges d’une application](${L.cahier}).`,
      ] },
      { heading: 'Les meilleures entreprises pour créer une application Windows en Algérie', body: [
        `Cette page ne classe personne. Disons-le clairement : **nous n’avons pas vérifié lesquelles de ces sociétés ont déjà construit un programme Windows.** Demandez-le-leur. Voici des listes avec leurs sources, selon ce que vous cherchez.`,
      ], list: [
        `**Un programme taillé pour votre comptoir ou votre atelier :** le [développement de logiciel sur mesure](${L.sm}).`,
        `**Une application web ou mobile, plus légère :** les [entreprises de développement d’application](${L.apps}).`,
        `**Quelqu’un pour les PC, le réseau et les installations :** les [entreprises informatiques](${L.info}).`,
        `**Un instrument ou une machine :** les [sociétés d’automatisme et d’informatique industrielle](${L.automatisme}).`,
        `**Un logiciel de caisse ou de vente déjà prêt :** les [logiciels de gestion de magasin](${L.magasin}) et les [logiciels de gestion commerciale](${L.commercial}).`,
      ], after: [
        `Puis posez ces sept questions, à toutes, la nôtre comprise.`,
      ], ordered: [
        `**« Voici notre besoin le plus lourd. Existe-t-il une forme plus légère ? »**`,
        `**« Quand venez-vous imprimer un ticket et lire un poids sur notre vrai comptoir ? »** Ou comment le ferez-vous sans venir ?`,
        `**« Quelle est la version de Windows la plus ancienne que vous acceptez, et pourquoi ? »**`,
        `**« Le PC du comptoir meurt. Que perd-on, exactement ? »**`,
        `**« Montrez-nous une mise à jour, puis le retour en arrière. »**`,
        `**« À quel nom sera le certificat de signature ? »**`,
        `**« Une autre équipe reprend le programme. Que lui donnez-vous ? »**`,
      ] },
      { heading: 'Symloop : apportez un ticket raté', body: [
        `Symloop est une société de logiciel à Alger et à Sétif, avec plus de 100 projets livrés. Elle construit des logiciels sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA, dont des IA privées, sur les serveurs du client ou en Europe. **Avant d’écrire, on cherche la forme la plus légère. Si une page web suffit, c’est une page web.**`,
        `Quatre choses décrivent sa façon de travailler.`,
      ], list: [
        `**Un périmètre écrit avant de commencer :** quels postes, quels appareils, quelle forme, où vivent les données, ce qui se passe pendant une coupure. Si un point vous tient à cœur, un modèle de balance par exemple, faites-le écrire là.`,
        `**Une démonstration toutes les deux semaines.** Venez avec la personne qui tient le comptoir.`,
        `**Le code et les comptes au nom du client.** Pour une autre règle, sur le certificat par exemple, demandez qu’elle soit écrite dans le périmètre.`,
        `**Une note de 5,0 sur Clutch,** à lire à la source.`,
      ], after: [
        `Regardez [le développement de logiciels](${L.soft}) et [les applications iOS et Android](${L.mobile}), puis [écrivez-nous](${L.contact}) avec trois choses : la photo d’un ticket raté, la fiche de votre plus vieux PC, et l’événement que vous ne pouvez pas accepter.`,
      ] },
      { heading: 'Douze questions sur l’application Windows', faq: [
        { q: 'Peut-on créer une application Windows gratuitement, ce soir ?', a: `Oui, une petite. Visual Studio Community, ou Python avec tkinter, et un assistant IA pour la première version. Une fenêtre, un geste. Essayez-la ensuite sur un autre PC que le vôtre, sans vos outils. Pour un programme dont dépend une équipe, il faut penser en plus aux données, à l’installation, aux mises à jour et aux pannes. Pour une entreprise, lisez les conditions d’utilisation de chaque outil.` },
        { q: 'Comment créer un fichier exe, et qu’est-ce que c’est ?', a: `Un .exe est un fichier que Windows sait lancer. On écrit le programme dans un langage, puis un outil le transforme en exécutable. Il peut avoir besoin de fichiers à côté de lui, d’où l’intérêt d’un installateur. Signez-le si vous le donnez à d’autres, et n’ouvrez jamais un .exe dont vous ne connaissez pas l’éditeur.` },
        { q: 'Application web ou logiciel Windows ?', a: `Web par défaut : un seul endroit à corriger, et tous les appareils. Windows quand quelque chose est branché au PC, quand il faut une tâche sans personne, ou quand le réseau manque trop longtemps. Entre les deux, il y a l’application web installée, et la page avec un petit programme d’aide. Prenez la plus légère qui couvre vos besoins.` },
        { q: 'Un logiciel peut-il marcher sans internet ?', a: `Oui, si les données dont on a besoin sont sur place : sur le PC, ou sur un PC du magasin. Il envoie le reste au retour du réseau. Décidez avant combien de temps il faut tenir, et ce qui se passe si deux comptoirs vendent le même dernier carton. Une copie des données doit quand même partir ailleurs, régulièrement.` },
        { q: 'Pour quelle version de Windows faut-il construire ?', a: `Pour celles que vous avez, avec une limite écrite. Windows 11 est pris en charge. Le support de Windows 10 s’est arrêté le 14 octobre 2025 : les PC marchent encore, sans les mises à jour de sécurité habituelles. Listez vos postes, décidez du sort des plus anciens, puis faites écrire la version minimale dans le périmètre.` },
        { q: 'Nos PC sont anciens. Est-ce possible ?', a: `Créer une application PC pour une vieille machine, c’est possible, selon son Windows, sa mémoire et l’outil choisi. Prêtez le plus vieux poste à la personne qui construit, dès le premier jour. Un écran simple et une petite base locale demandent peu. Une IA sur le PC demande beaucoup. Et si une machine ne reçoit plus de mises à jour, comptez aussi ce risque dans la décision.` },
        { q: 'Et sur Mac ?', a: `Un programme fait pour Windows ne s’ouvre pas tel quel sur un Mac. Certains outils visent plusieurs systèmes, mais chacun se teste, s’installe et se signe à part. Si une partie de l’équipe a des Mac ou des tablettes, une application web sert tout le monde, et seul le comptoir garde un programme pour ses appareils.` },
        { q: 'Peut-on imprimer un ticket en arabe ?', a: `Oui, à condition d’essayer sur votre imprimante. Une petite imprimante n’attache pas forcément les lettres arabes toute seule, ou demande un réglage. L’autre solution est de dessiner le ticket sur le PC et de l’envoyer comme une image. Imprimez trois lignes, dont une avec un nombre au milieu, et faites-les lire avant de construire la suite.` },
        { q: 'Comment le programme se met-il à jour ?', a: `Il vérifie s’il existe une nouvelle version, la télécharge en silence, et l’installe quand personne ne vend. On commence par quelques postes, on regarde un jour, puis on élargit. Dans notre exemple de 24 PC, une première vague de 4 suffit pour finir le jour 3. Gardez toujours l’ancienne version prête.` },
        { q: 'À qui sont le code et le certificat de signature ?', a: `Cela s’écrit avant de commencer. Demandez le code, les comptes et le certificat au nom de votre entreprise, avec l’endroit où ils sont gardés et la façon de fabriquer l’installateur. Chez Symloop, le code et les comptes sont au nom du client. Pour le certificat, faites écrire la règle dans le périmètre.` },
        { q: 'Mon application web peut-elle imprimer toute seule ?', a: `Une page ouvre d’habitude une fenêtre d’impression. Une entreprise peut régler Edge pour s’en passer, vers l’imprimante par défaut. Si vous avez deux imprimantes ou un tiroir à ouvrir, un petit programme d’aide installé à côté reçoit le ticket et l’imprime. Votre application reste en ligne, vous n’avez pas à tout refaire.` },
        { q: 'De quoi dépend le budget ?', a: `De la forme choisie, du nombre d’appareils à relier et de leurs manuels, de l’endroit où vivent les données, du temps à tenir sans réseau, du nombre de postes et de versions de Windows, des langues, de l’installation et des mises à jour. Personne ne peut répondre sérieusement sans un périmètre écrit. Demandez-le, avec un ticket et un poids comme première étape.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'Un seul besoin peut décider de tout.' },
      { after: 12, text: 'À partir de quand est-ce stable ? Personne ne l’avait écrit.' },
      { after: 18, text: 'Commencez par un poste ordinaire et un poste difficile.' },
    ],
    cta: { eyebrow: 'Un comptoir, un ticket, un poids', title: 'Qu’est-ce qui est branché à votre PC ?', body: 'Faites la liste, prenez une photo du ticket raté, et dites-nous quel événement vous ne pouvez pas accepter. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.web, kind: 'Web', name: 'Créer une application web' },
      { href: L.pwa, kind: 'Forme', name: 'Application web installable ou native' },
      { href: L.horsligne, kind: 'Sans réseau', name: 'Application hors ligne et synchronisation' },
      { href: L.imprimer, kind: 'Papier', name: 'Imprimer factures, tickets et étiquettes' },
      { href: L.superette, kind: 'Comptoir', name: 'Logiciel de supérette : caisse et balance' },
      { href: L.vieux, kind: 'Migration', name: 'Remplacer un vieux logiciel sans s’arrêter' },
    ] },
  },
  en: {
    kind: 'Counters, depots, workshops, laboratories, offices, software sellers · Algeria · 2027',
    title: 'Create a Windows app in Algeria (2027): offline PC software, printer, scale and barcodes',
    dek: 'A web page is opened. A program is installed at somebody’s place, on a PC that nobody chose for it. Here is how to cut it for that place, and how to know whether you really need one.',
    publishedAt: 'December 2026', readTime: '31 min read', author: 'Symloop', about: ['Create a Windows app', 'Create a PC application', 'Create PC software', 'Create a desktop application', 'Desktop application development', 'Offline software', 'Software without internet', 'Create an exe file', 'Windows app in Algeria', 'Printer, scale and barcodes'],
    intro: [
      `**Create a Windows app the way a key is cut: for one precise lock.** The program may be beautiful. It is worth something only if it works on the PC at the counter, with that printer, that scale and that network.`,
      `Your shop sells on a PC with a ticket printer, a barcode reader and a scale, and the connection drops. Or your workshop has an instrument wired to a computer. Or you want the same program on thirty PCs, in four towns. Or your web application works well, except with that one printer. Or you want to sell software that installs at your customers’. This page is for you.`,
      `**Are you looking for the Windows app of a service that already exists,** a messaging service or a bank? It is not here. Get it from the official site of the service or from the Microsoft Store, not from an unknown download site.`,
      `**One clarification, once only.** Software licences, invoices, tills, personal data and the control of scales have their rules. Ask the competent authority or a professional about them: this page summarises none of them. The wholesaler, their counter, the scale, the 24 PCs, the seconds and all the counts that follow are constructed examples. The pages cited were read in December 2026.`,
    ],
    sections: [
      { heading: 'It worked very well, on its author’s desk', body: [
        `The scene is invented. A sales program is finished. On the desk of the person who wrote it, all is well: the products appear, the ticket comes out, the total is right. It is copied to a USB stick and taken to a wholesaler’s.`,
        `At the counter, the ticket comes out in strange signs. The scale answers nothing. When the installer opens, Windows shows a warning, and the person at the till clicks “no”. Quite rightly. In the depot, the PC is nine years old, and the screen cuts the “Confirm” button in half.`,
        `**Four problems, and not one of them is in the program.** They are all in the place where it arrives.`,
      ], after: [
        `A locksmith knows this by heart. A key is neither beautiful nor ugly: it is cut for one lock. It is tried in the door before leaving. And somebody writes down who holds the copies.`,
        `Hence the four ideas of this page. You choose Windows because of what is plugged into the PC or because of the network, never by habit. The lightest form that opens the door is the right one. A program placed on twenty PCs is twenty places to update. **And the data must outlive the PC.**`,
      ] },
      { heading: 'Tonight, for yourself: a small program, then another PC', body: [
        `You are learning, or you need a small tool for yourself, right now? Wait for nobody. The tools are free to start with.`,
      ], list: [
        `**Visual Studio Community.** Microsoft writes that an individual can use it to [create their own applications, free or paid](${L.vs}). For a company, read the conditions on the same page.`,
        `**Python and a small window toolkit.** The [tkinter](${L.tk}) module draws buttons and fields. It is simple, and it is enough for a calculation or a small file.`,
        `**An AI assistant for the first version.** Describe one window and one gesture. Then ask it to explain each part, or you will own a program that nobody can repair.`,
        `**Create an exe file.** These tools can produce a file that opens with a double click. Ask for a complete folder too: sometimes a piece is missing beside the file.`,
      ], after: [
        `And now, the test that counts. Copy the result to the PC of somebody close to you, a different model, without your tools, and watch in silence. **If it opens and is useful over there, you have created PC software.** If not, you have just learned the lesson of this page, and it cost nothing.`,
        `The rest is for when other people depend on it: a counter, a team, customers.`,
      ] },
      { heading: 'Five places, five programs that do not look alike', body: [
        `“We need a desktop application.” Fine. But where will it be placed? Look at what is plugged in, what people fear, and what kills the project.`,
      ], preOrdered: [
        `**The counter: shop, wholesaler, depot.** Plugged in: the ticket printer, the drawer, the reader, the scale. The fear: a queue of customers and a connection that drops. What kills the project: three clicks too many per sale.`,
        `**The workshop, the laboratory, the plant.** Plugged in: an instrument or a machine that speaks through a cable, or that drops files. The fear: a measurement filed under the wrong number. What kills the project: nobody has found the manual of the instrument.`,
        `**The offices: ten to fifty PCs in several towns.** Plugged in: almost nothing, a shared printer. The fear: three different versions at the same time. What kills the project: an installation by hand on every PC.`,
        `**The web application that stumbles over a single device.** Everything works, except that printer or that instrument. The fear: having to redo everything. What kills the project: redoing everything, precisely, when a small program beside it was enough.`,
        `**The software you sell to others.** Plugged in: nobody knows, every customer is different. The fear: copying, and the phone that rings. What kills the project: a licence that blocks an honest customer on the day of an internet cut.`,
      ], after: [
        `**Find your line, then read the rest with it in mind.** Two trades already have their own page, with their calculations: [the superette and its till](${L.superette}), and [the butcher’s shop and its scale](${L.boucherie}).`,
      ] },
      { heading: 'The lightest form that opens the door', body: [
        `From the lightest to the heaviest, there are four forms. A browser, quite simply. A web app installed on the PC, which keeps data on the spot. A web page with a small helper program installed beside it, which does nothing but speak to the printer or the scale. A full program, with a service that runs in the background.`,
        `Each step adds weight: an installation, updates, rights, a PC to watch over. So you climb only if a need forces you to. **Tick the needs of your counter, and see which one decides.**`,
      ], visual: 'besoin', after: [
        `At the start, three needs are ticked, and a browser covers 2 of the 3. The ticket with no window decides alone: it takes form 3, the page and its helper program. Add the scale and the watched folder: the form does not change. Add the 3 a.m. task, and it takes form 4.`,
        `**A single need can decide everything.** Before building something big, ask whether that one need can move to a small helper program, or to a server. The rest of your application can then remain a web page, changed in a single place. When and how to build that page is [the web application](${L.web}).`,
      ] },
      { heading: 'Why each tooth is cut there', body: [
        `This table is ours. The line moves with the browsers, so here are the reasons, so that you can contradict us.`,
      ], preOrdered: [
        `**Print an ordinary page: browser.** A delivery note in A4, a print window, one click. Nothing to install.`,
        `**A reader that types like a keyboard: browser.** For the PC, it is somebody typing very fast. The page needs to know nothing more.`,
        `**Go on without internet: installed web app.** It keeps the products and the sales of the day on the spot, then sends them. What this form can and cannot do is in [installable web app or native app](${L.pwa}).`,
        `**A ticket with no window: helper program.** There is another way. A company can set the Edge browser, from version 144, so that it [closes the preview and prints to the default printer, with its default settings](${L.silence}). If you have only one printer and you manage the PC, try that first. Our wholesaler has two, one for tickets and one for A4 notes. They also want to open the drawer. Hence the helper program.`,
        `**A scale by cable: helper program.** Here too, the line moves. Some recent browsers can speak to a serial port. Mozilla specifies that [the page has to ask, that the person chooses the device, and that it starts from a gesture](${L.serie}). Not all browsers do it. If you choose the browser of all your PCs, try it. In the example, each counter keeps its own.`,
        `**A folder where a machine drops its files: helper program.** A page sees only the files it is given, or the folder it is opened. We want this to work even if nobody remembered to open it this morning.`,
        `**A task at 3 a.m., with nobody there: full program.** A Windows service can [start with the computer, without any window](${L.service}). If the task touches nothing inside your walls, a server does it better than you, and this line disappears.`,
      ], after: [
        `For your own PCs, redo this table by hand. Seven rows, four columns, and one sentence per cell.`,
      ] },
      { heading: 'The visit, before the first line of code', body: [
        `A locksmith looks at the door before choosing the metal. Walk round the PCs with a sheet of paper. Here is the list to copy, once per PC.`,
      ], list: [
        `**The post:** where it is, who uses it, at what time nobody may touch it.`,
        `**Windows:** the exact version, and whether it is 32 or 64 bits.`,
        `**The machine:** the year, the memory, the free space on the disk.`,
        `**The screen:** its size, and the enlargement set in Windows. Text at 150% does not leave the same room.`,
        `**The printer:** the exact model, the width of the paper, and how it is connected: USB, network, or an old cable.`,
        `**The instrument:** the make, the model, the manual, a photo of the socket at the back.`,
        `**The administrator password:** not the password, the name of the person who has it.`,
        `**The antivirus:** which one, and who can tell it that a program is expected.`,
        `**The network:** cable or Wi-Fi, and how many times it went down this month.`,
        `**The opinion of the person sitting there.** “What gets on your nerves?” Write their sentence down as it is.`,
      ], after: [
        `Take photos: the screen, the back of the PC, a good ticket, a bad ticket. **This sheet is worth more than a long meeting.** It also serves to ask for a quote, from anyone.`,
      ] },
      { heading: 'The oldest PC in the house is your test bench', body: [
        `On which version of Windows must it work? On the one you have. And that one may have a problem.`,
        `Microsoft [ended support for Windows 10 on 14 October 2025](${L.win10}). The PCs go on working. But they no longer receive security updates, nor technical help. There is a programme of extended updates, limited in time: the same page leads to its conditions.`,
      ], list: [
        `**Write down every old PC,** and decide: upgrade it, replace it, or isolate it from the rest. “We will see” is not a decision.`,
        `**Choose the limit before building.** Some recent tools refuse old versions of Windows. Write in the scope the oldest version that the program promises to serve.`,
        `**Beware of 32 bits.** A program made for 64 bits does not open on a 32-bit Windows. An old driver can cause the opposite problem.`,
        `**Test on the worst one.** The slowest, the smallest screen, the disk almost full. If it is bearable there, it will be comfortable elsewhere.`,
      ], after: [
        `A program that is fast on the developer’s new PC proves nothing. Lend them the old PC from the depot.`,
      ] },
      { heading: 'Where the data sleep', body: [
        `Offline software keeps its data somewhere. Where? That is the real question, and it is asked too late. On the day the PC burns, the program can be installed again. The sales cannot.`,
        `Four arrangements are possible. We put them through six events, one at a time. The shop in the example has two counters and no backup battery. A copy of the data leaves for elsewhere every evening. When the answer depends on something, we take the most cautious one. **Change the arrangement, and see which locks open.**`,
      ], visual: 'donnees', after: [
        `A single PC passes 2 events out of 6. One PC that serves the others, 2 as well, but not the same ones. The server on the internet, 3. Each PC with synchronisation, 4. None passes all six, and the power cut stops everybody: that is not a matter of data, it is a matter of battery.`,
        `Here is why, line by line.`,
      ], ordered: [
        `**On one PC only.** The internet and the network may go down, it does not care. But if it dies, the sales made since last night’s copy are lost. The second counter cannot sell, and nobody sees anything from another town.`,
        `**One PC of the shop serves the others.** Two counters sell together, and a single place decides who gets the last box. If the shop’s network goes down, the other counter stops. If the main PC dies, the day is lost. Do not put a simple shared file on it: the authors of SQLite advise [avoiding a database file opened directly by several computers over a network](${L.sqlite}). It takes a real database server.`,
        `**On a server, on the internet.** A PC that dies takes nothing with it, and you look at the sales from Oran. But with the internet cut, nobody sells. With the shop’s network cut, neither, because that is the way out.`,
        `**On each PC, with synchronisation.** You sell in almost every case. The price to pay: two counters can sell the same last box, and you must have decided beforehand who phones the customer. It is also the most delicate form to build.`,
      ] },
      { heading: 'Choose the event you cannot accept', body: [
        `No arrangement is the best. **Ask yourself instead which day you never want to live through.** Selling the same box twice, for a rare part, is serious. For bottles of water, it is a smile.`,
      ], list: [
        `**The copy exists, and somebody has reopened it.** A copy never tried is a hope. The full method is in [if the server dies tomorrow](${L.serveur}).`,
        `**It is elsewhere.** Not on the same PC, not on the USB stick that stays plugged into it.`,
        `**A small backup battery** for the counter and the internet box. Long enough to finish the sale and close properly.`,
        `**Each line written at once.** When the power returns, the sale in progress is there, whole, with the question: “Continue or cancel?” Never half a sale.`,
        `**A date on display.** “Data sent at 14:32.” People know what they are looking at.`,
      ], after: [
        `And if the internet goes down, what happens line by line? Queue, duplicates, conflicts: all that is explained in [the offline application and synchronisation](${L.horsligne}). Keep one rule for your software without internet: it must be possible to work a whole day cut off from the world, and to see it written on the screen, without panic.`,
      ] },
      { heading: 'The ticket in strange signs', body: [
        `Back to the counter. Why did the ticket come out unreadable? Because there are two ways of speaking to a printer, and somebody mixed them up.`,
      ], list: [
        `**Through the driver.** The program draws a page, the driver translates. It is good for A4, logos and fonts. For a ticket, the paper width and the margins have to be checked.`,
        `**Through direct commands.** Short orders are sent: write, feed, cut, open the drawer. It is quick. But each printer understands its own list. Check in its manual.`,
        `**The code page.** The printer reads numbers and picks a sign in a table. If the program thinks of one table and the printer of another, “é” becomes a drawing. The table has to be chosen, and written in the settings.`,
        `**The labels.** Another paper, another language, another calibration. A label shifted by two millimetres becomes unreadable for the reader.`,
        `**The drawer.** In our example, it is plugged into the printer: that is what opens it. No printer, no drawer. Plan for opening it by hand, and a line in the journal.`,
        `**Out of paper.** The program must see it, or at least offer “print again”. Otherwise the sale is done twice, and the stock is wrong.`,
      ], after: [
        `The content of the documents, their numbering and the bilingual templates have their own page: [printing invoices, tickets and labels](${L.imprimer}). So does a shared printer that disappears on Sunday morning: [sharing a network printer](${L.partage}).`,
      ] },
      { heading: 'Arabic letters that hold hands', body: [
        `In Arabic, a letter changes shape according to its place, and it joins its neighbours. On the screen, Windows takes care of that. A small printer, with direct commands, does not necessarily do so. The result is separate letters, or letters written backwards.`,
      ], list: [
        `**Read the printer’s manual.** Look for Arabic, the character table, and the setting that joins the letters, if it exists.`,
        `**Print three lines before anything else.** A product name in Arabic, the same with a number in the middle, then a line in two languages.`,
        `**The way out: the image.** The PC draws the ticket with a good font, and sends the drawing. The printer has nothing left to understand. It is heavier to send, so time it.`,
        `**A font that can be read small.** On narrow paper, an elegant font becomes a row of dots.`,
      ], after: [
        `Have the ticket read by somebody who does not know the product. If they hesitate, the customer will hesitate too.`,
      ] },
      { heading: 'An instrument is first read in its manual', body: [
        `A scale or a measuring device does not send “12.48 kg” by magic. It sends a sentence, in its own format, at its own pace. Before writing anything, five answers are needed.`,
      ], list: [
        `**The cable.** The one sold with it, or the one somebody put together six years ago? Two cables of the same shape can be crossed differently.`,
        `**The port.** Windows gives it a name, and that name can change if it is plugged in elsewhere. The program must find the device again, or ask.`,
        `**The speed and the settings.** Both sides must have the same. Otherwise, silence, or gibberish.`,
        `**The sentence.** Where does it begin, where does it end, where is the unit, where is the minus sign? Keep ten real sentences in a file: they will serve for every test, without the device.`,
        `**Who speaks first.** Does the device send without stopping, or does it wait for a question?`,
      ], after: [
        `In a laboratory, the measurement must also reach the right tube: see [the analysers of a laboratory](${L.labo}). And if the machine has only closed software and files, look at [connecting existing software](${L.api}).`,
        `**No manual, no promise.** Ask the seller or the manufacturer for it before signing a quote.`,
      ] },
      { heading: 'The scale has not finished moving', body: [
        `Somebody puts a crate on the plate. For three seconds, the weight climbs, overshoots, comes back, trembles. Our example scale sends 5 readings a second. At what moment must the program say “that is it”?`,
        `The true weight is 12.48 kg. The rule to try: accept the weight when several readings in a row agree, within 0.05 kg. With a single one, it takes the first above zero. **Change the number of readings, and watch the error.**`,
      ], visual: 'balance', after: [
        `With 1 reading, it accepts 4.20 kg: 8,280 g short, the crate was not down yet. With 2, it accepts 13.06 kg at the top of the bounce, which is 580 g too much, and the customer pays for them. With 3, 70 g are missing. With 4, there are 20 g too many. With 5, the weight is right, after 3 s.`,
        `Do not copy the number 5: our list is invented, yours will be different. Record ten real weighings and test on them.`,
        `**The error is neither in the scale nor in the PC. It is in the sentence nobody wrote: “from when is it stable?”** Some instruments send it themselves, with a “stable” sign. If it is in the manual, read it, and stop guessing. Show on the screen too that the program is waiting, and refuse a second weighing until the plate is back to zero.`,
      ] },
      { heading: 'The barcode reader types on the wrong keyboard', body: [
        `It is the simplest device at the counter. A reader set to keyboard mode “types” the digits, then the Enter key. And that is where the trap comes from.`,
        `It types as if the keyboard were English, for example. Your PC is set to French. On that keyboard, the digits of the top row need the Shift key. Result: “613” can become “-&"”. The code is good, the reader is good, and the product is “not found”.`,
      ], list: [
        `**Set the language of the reader,** by scanning the code provided in its manual. Stick that page inside the drawer: a reader replaced on a Saturday goes back to its factory setting.`,
        `**Test with letters.** An internal code “AZ-12” shows the error that digits hide.`,
        `**Put the cursor in the right place.** If somebody scans while the cursor is in the “discount” field, they grant a thirteen-digit discount. The screen must recognise a scan and send it to the right field.`,
        `**One sound for “found”, another for “unknown”.** The person is looking at the customer, not at the screen.`,
        `**An answer to the unknown code.** Not a red message: “Create this product, or search by name?”`,
      ], after: [
        `Thirty seconds of testing with the real reader, the real keyboard and the real PC. That is what trying the key in the door means.`,
      ] },
      { heading: 'Five seconds, a hundred and twenty times a day', body: [
        `The window opens: “Print?” You take the mouse, you aim, you click. It is nothing. And that is true, once.`,
        `Let us suppose it takes 5 seconds. **Those 5 seconds are our assumption, not a measurement. Time yours with a watch.** Then set the number of tickets of your counter.`,
      ], visual: 'gestes', after: [
        `For 120 tickets, that makes 10 minutes a day, and 4 h 20 min over 26 working days. For 20 tickets, 43 minutes in all. For 300, 10 h 50 min.`,
        `**That is how to decide whether the small helper program is worth it.** At 20 tickets, keep the window and move on. At 300, you already know. Do the same calculation for the rest: finding a customer, typing a quantity, opening the drawer. The costliest gesture may not be the one everybody complains about.`,
      ] },
      { heading: 'A screen that can be driven without a mouse', body: [
        `At the counter, one hand holds the product. The other types. The mouse is under a sheet of paper.`,
      ], list: [
        `**One key per frequent gesture,** written on the button. “F2 Customer”, “F8 Pay”. People learn it while working, without a course.`,
        `**The cursor already in its place.** After each sale, it waits for the next scan. Nobody ever clicks “in the box” to begin.`,
        `**Enter to go forward, Escape to go back.** The same everywhere, without exception.`,
        `**No window for nothing.** “Are you sure?” ten times an hour, and people answer yes without reading. Keep it for what cannot be undone. For the rest, a button “cancel the last line”.`,
        `**Figures that can be read standing up,** one metre away. The total is the largest thing on the screen.`,
        `**Two screens,** if the customer has their own. And nothing on it that causes embarrassment: neither the margin, nor the note “pays late”.`,
        `**No gesture reserved for the mouse.** It is useful at the counter, and indispensable to the person who cannot use one.`,
      ], after: [
        `The test is simple: unplug the mouse and make three sales. The word “impossible” will tell you what to correct.`,
      ] },
      { heading: 'The blue warning, and the person at the till who is right', body: [
        `Windows looks at the reputation of downloaded files. A program without a signature triggers a message, “Windows protected your PC”, and somebody has to choose to run it anyway. **Never teach your team to click past it.** On the day a real trap arrives, they will click past that too.`,
        `The solution begins with the signature: a certificate says who published the file, and that nobody has altered it since. But let us be exact. Microsoft writes that [a signed file may still show the warning until its reputation is built, this time with the publisher’s name, and that applications from the Microsoft Store do not get this message](${L.smart}).`,
      ], list: [
        `**Sign every version,** with the same identity. The reputation earned by one version serves the next when the publisher stays the same.`,
        `**A certificate in your company’s name,** if the program is yours. Ask for it in writing, with the place where it is kept.`,
        `**The name to check, printed on a sheet.** “Publisher: so-and-so. If you read anything else, close and call.”`,
        `**Ordinary rights every day.** The administrator installs, the team works without those rights. A program that asks for the administrator password every morning is badly arranged: it writes its data in the wrong place.`,
        `**An antivirus that has been told.** The person who manages it authorises the publisher. Nobody switches the antivirus off “just to install”.`,
        `**A clean removal,** which asks what to do with the data. And which, by default, keeps them.`,
      ] },
      { heading: 'Twenty PCs without twenty trips', body: [
        `For a single PC, one file and two clicks are enough. From five onwards, installing by hand becomes a job, and there is always a PC that gets forgotten.`,
      ], list: [
        `**A single installation file,** which contains everything the program needs. Otherwise, the PC without internet stops halfway.`,
        `**The Store, or your own address?** The Store avoids the warning and brings the updates, with its publishing rules. Your own address leaves you free, and you take care of the rest.`,
        `**A silent installation.** A prepared file, no question on the screen. The person who manages your PCs launches it across all of them with their usual tool.`,
        `**The settings kept apart.** The name of the post, its printer, its scale: in one card per PC, which can be copied to the replacement machine.`,
        `**A list of the PCs,** kept by the program itself: name, town, version, last connection.`,
      ], after: [
        `**The real test: replace a dead PC.** Take a new machine out of its box, install, load the card, sell. If part of the knowledge is in the head of a single person, you have just found it.`,
      ] },
      { heading: 'The new version arrives in waves', body: [
        `A web page is corrected in one place. A program, at everybody’s. And if the new version has a fault, it carries that to everybody too.`,
        `The example has 24 PCs. A first wave is updated, people watch for one working day, then the next wave is twice as large, until the end. **Choose the size of the first one, and read the two numbers: the day on which everybody is served, and the PCs stopped if this version is bad.**`,
      ], visual: 'vagues', after: [
        `With 4 PCs, everybody is up to date on day 3, and a fault stops 4 of them, not 24. With only 1, it takes until day 5. With 12, day 2 is enough, but half of the counters may fall silent at the same time.`,
      ], ordered: [
        `**Start with one ordinary post and one difficult post:** the old PC, or the one with the scale. Not with yours.`,
        `**Keep the previous version ready,** and try going back. The new one has no right to make the data unreadable for the old one.`,
        `**Know who has what.** “21 PCs on 3.2, 3 on 3.1”: that is read at a glance. And the server must accept both in the meantime. The same subject on phones is in [updating a mobile app without breaking it](${L.maj}).`,
        `**Never during a sale.** Download in silence, install at closing or at opening time, and give notice in one sentence.`,
        `**Do not invent the mechanics.** Windows can [check for and install the updates of an application distributed outside the Store](${L.majauto}), if it is packaged for that. Other tools exist. What matters is deciding it on the first day.`,
      ] },
      { heading: 'When it breaks four hundred kilometres away', body: [
        `“It does not work.” That is all you will be told on the phone, and that is normal. The program must be able to say more.`,
      ], list: [
        `**A version number on the screen,** in a corner, with the name of the post. First question, first answer.`,
        `**A journal that a human can read.** “10:42, the printer of counter 2 did not answer.” Not “error 0x80004005” on its own.`,
        `**A “send the journal” button.** The person sees what is leaving, then clicks. Without passwords, without customer records.`,
        `**Messages that suggest a gesture.** “Check that the printer is on, then press F9.”`,
        `**Remote help that can be seen.** Somebody accepts it, it shows on the screen, it ends. Never a hidden access, even with good intentions.`,
        `**A way to sell all the same.** A notebook, ten lines, a sheet prepared for it. And a screen to type everything in afterwards.`,
      ], after: [
        `Ask to see this screen before the beautiful charts. **It is the one that will decide whether your team likes the program.**`,
      ] },
      { heading: 'The stolen PC, and the password hidden in the program', body: [
        `A program installed at somebody’s place is in their hands. They can open it, copy it, look inside. Build with that idea, without drama.`,
      ], list: [
        `**No master password inside the program.** If the key to the database is written in it, everybody has it. Each person has an account, and the server gives what is strictly necessary.`,
        `**The server decides the rights.** A greyed-out button is not a protection. Who sees the margin, who cancels a sale: see [roles and the audit journal](${L.roles}).`,
        `**An encrypted data file,** if the PC can be stolen. And an encrypted disk, if your Windows allows it. Write down where the recovery key is kept, or you are the one who will be locked out.`,
        `**Less data on the spot.** The counter needs the products and the sales of the day, not five years of history.`,
        `**A PC that can be cut off remotely.** PC lost this morning, account of that PC closed this morning.`,
        `**When an employee leaves.** Their account stops, the program stays.`,
      ], after: [
        `And who holds the copies? The list of people with administrator access fits on a card. Read it again every quarter.`,
      ] },
      { heading: 'Selling software: a licence that takes nobody hostage', body: [
        `You want to sell your program to others. Copying is frightening, so the screw is tightened. **And the first one blocked is a customer who has paid, on a day without internet.**`,
      ], list: [
        `**An activation that survives the cut.** It is done once, then checked from time to time. If the server does not answer, the work goes on, with a long delay and a clear message.`,
        `**An activation with no internet at all.** A code shown, a code in return, by phone. Some workshops have never been connected.`,
        `**Changing PC in two minutes.** The customer releases the old one themselves. If it has burned, a person can do it for them.`,
        `**The end of the subscription.** Adding stops, but reading, printing and exporting remain possible. The data are theirs. Write that on the sales page.`,
        `**An honest trial version:** complete, limited in time or in number of lines, with a real way out.`,
        `**And copying?** A living service, updates and somebody who answers protect better than a complicated lock.`,
      ], after: [
        `Install at each customer’s, or offer an online subscription? These are two different trades. The second is in [launching a SaaS in Algeria](${L.saas}). For the licence agreement, see a professional.`,
      ] },
      { heading: 'Arabic and French in the same window', body: [
        `A customer is called “سمير”, their product “Tube PVC 40”, and the delivery note mixes the two. A Windows app in Algeria meets this within the first hour.`,
      ], list: [
        `**The whole window turns round** in Arabic: the menu, the columns, the arrows. Not just the text aligned to the right.`,
        `**Numbers and references keep their direction.** “40-B” must not become “B-40” in the middle of an Arabic sentence.`,
        `**The keyboard changes by itself,** or shows itself. A small “ع” or “FR” near the field avoids ten lines typed in the wrong alphabet.`,
        `**The search forgives.** “أحمد” and “احمد”, “é” and “e”: the same person, the same part.`,
        `**Sorting is a decision.** In a mixed list, who comes first? Choose, and keep the rule.`,
        `**Test on a Windows set to the other language.** The decimal sign and the order of dates change with that setting. A price read a hundred times too large comes from there.`,
      ], after: [
        `The rest, fonts, numerals, translations, is in [an application in Arabic and French](${L.bilingue}).`,
      ] },
      { heading: 'Web, Windows, or one core and two doors', body: [
        `Do you have to choose a side? Not necessarily. You can keep a single core, the rules and the data, and open two doors to it: a web page for the management and the branches, a desktop application for the counter.`,
        `For the Windows door, there are two families in desktop application development. We name tools to help you read a quote. No ranking.`,
      ], list: [
        `**A program that wraps web screens.** You reuse the screens of your application, and the Windows part speaks to the devices. [Electron](${L.electron}) uses JavaScript, HTML and CSS. [Tauri](${L.tauri}) relies on the web viewer already present in the system. [WebView2](${L.webview}) slips a page into a Windows program. What it gives: a single set of screens. What it costs: one more browser to feed, to be checked on the old PC.`,
        `**A native program.** [WPF](${L.wpf}), with .NET, runs only on Windows. [WinUI](${L.winui}) is what Microsoft recommends for new Windows applications; its page gives the versions accepted. [Qt](${L.qt}) aims at several systems. What it gives: dense screens, direct access to the devices. What it costs: screens to redo if you also want the web.`,
        `**The helper program.** It can be written with either. Above all it must stay tiny: receive a ticket, print it, answer “done”. And accept only your page, not any site open beside it.`,
      ], after: [
        `**The right question is not “which technology?”, it is “who will be able to repair it in five years, here?”** Ask for two names of people, not one name of a tool. And if you already have an old program in WinDev or Access, start instead with [migrating it without stopping](${L.vieux}).`,
      ] },
      { heading: 'A small AI in the PC, a person in front of it', body: [
        `Small models can run on some machines, without internet. The old PC in the depot is not one of them. Before anything else, measure the memory and the response time on the real machine.`,
      ], list: [
        `**Read a delivery note.** The photo goes in, the lines are suggested. A person compares them with the boxes, corrects, confirms.`,
        `**Find a customer in a sentence.** “The customer from Batna who takes 40 tubes” gives three names, not a choice made in your place.`,
        `**Summarise the error journal** for the person who repairs.`,
        `**Never an invented quantity or price.** An unreadable box stays empty, with a sign. The price comes from your file, not from the model.`,
        `**Everything works without it.** If the model is missing or slow, people type by hand, and the sale goes through.`,
      ], after: [
        `A model can also live on a server of yours, and serve every PC: [deploying an AI model on your own servers](${L.prive}). What Symloop builds in this field is on [the AI page](${L.ai}).`,
      ] },
      { heading: 'Pull out the cable in the middle of a sale', body: [
        `A key is tried in the door, not on the locksmith’s bench. Here are eight tests to do yourself, in front of the person who built it. They require no technical knowledge.`,
      ], preOrdered: [
        `**On the oldest PC.** Open, sell, close. Without a sigh.`,
        `**The network cable pulled out** in the middle of a sale. Then plugged back in. One sale at the other end, not two.`,
        `**Out of paper.** Put some in. The ticket comes out, once.`,
        `**The scale switched off.** The message says what to do, and the weight can be typed by hand, with a trace.`,
        `**The wrong date on the PC.** An old machine thinks it is 2015. The program notices before selling.`,
        `**The full disk.** It gives notice before, it loses nothing after.`,
        `**Two screens, then only one.** The window does not stay open in the void.`,
        `**The switch.** Cut the power, turn it back on. The last sale is there, whole.`,
      ], after: [
        `Write the result beside each line and keep the sheet. Do it again with each new version: yesterday’s fault likes to come back.`,
      ] },
      { heading: 'When not to build a Windows program', body: [
        `We would rather tell you now. In these six cases, take another road.`,
      ], list: [
        `**People work in several places and on phones.** A web or mobile application serves everybody.`,
        `**Everything changes every week.** One place to correct is better than forty.`,
        `**Nobody looks after the PCs.** No name, no list, no updates. Settle that first.`,
        `**There are Macs and tablets.** A Windows program leaves them outside.`,
        `**Software on the market already does the job.** Try it for a week with your real products. If it suits you, keep it.`,
        `**The reason is “we have always had installed software”.** That is a habit, not a need. Go back to the seven questions of figure 1.`,
      ], after: [
        `Still hesitating between a spreadsheet, software on the market and a tool of your own? Start with [creating management software](${L.gestion}), then [existing or custom software](${L.choisir}).`,
      ] },
      { heading: 'The words of the quote, in plain language', body: [
        `For the person who looks after the computers, and for you, on the day somebody mentions them.`,
      ], list: [
        `**Executable, .exe.** The file that Windows launches. Advice: open only those whose publisher you know.`,
        `**Installer.** The file that puts the program away, creates the shortcut and knows how to remove it. Advice: ask to see the removal.`,
        `**MSI, MSIX.** Two installation formats for Windows. The second is more recent, and has to be signed. Advice: ask which one your PCs can be given.`,
        `**Code signing.** The proof of who published the file. Advice: in your name.`,
        `**Driver.** The translator between Windows and a device. Advice: keep a copy of the one that works.`,
        `**Serial port.** A socket where data pass one behind the other, real or imitated through USB. Advice: write down its name and its speed.`,
        `**ESC/POS.** A family of commands for ticket printers. Advice: “compatible” does not mean “identical”. Test it.`,
        `**Service.** A program without a window, which runs even if nobody has logged in. Advice: it needs a journal, since nobody sees it.`,
        `**Local database.** The data stored on the PC. SQLite is one, in a single file. Advice: one PC, one file.`,
        `**WebView.** A web page displayed inside a program. Advice: check it on the oldest Windows.`,
        `**Runtime.** What the PC must have for the program to run. Advice: have it inside the installer.`,
        `**32 or 64 bits.** The size of the mouthfuls the machine swallows. Advice: look beforehand, not on installation day.`,
      ] },
      { heading: 'Eight steps, and the proof that each one is finished', body: [
        `No date here. A proof at each step, which you see with your own eyes.`,
      ], preOrdered: [
        `**One ticket and one weight.** Proof: on the real counter, the person who works there prints a readable ticket and reads a correct weight. Nothing else exists yet.`,
        `**The card of the PCs.** Proof: each PC has its line, and the oldest is on the table of the person who builds.`,
        `**A complete sale.** Proof: from the scan to the drawer, without a mouse, with somebody from the team playing the customer.`,
        `**The cut.** Proof: half a day without a network, then the count is right.`,
        `**The installation.** Proof: somebody who has never seen the program installs it alone, with one sheet.`,
        `**The update, and the way back.** Proof: two PCs move to the new version, then return to the old one, losing nothing.`,
        `**The dead PC.** Proof: a new machine takes the place of the old one from the copy.`,
        `**The breakdown, told.** Proof: from a distance, with the journal alone, somebody finds the printer that was switched off.`,
      ], after: [
        `The first step is small, and it says everything. **If the ticket comes out badly that day, you learn it before paying for the rest.**`,
      ] },
      { heading: 'One page to send, the same to every company', body: [
        `One sheet, one side, the same words for everybody. The answers become comparable.`,
      ], preOrdered: [
        `**The place,** among the five, and the number of PCs per town.`,
        `**The main gesture,** told by the person who does it, and how many times a day.`,
        `**The needs of figure 1** that you tick, and the one that decides.`,
        `**The card of the PCs,** with the oldest underlined.`,
        `**The devices,** with their manuals attached.`,
        `**The event** you cannot accept.`,
        `**How long** it must be possible to work without internet.`,
        `**The languages,** on the screen and on paper.`,
        `**What has to be connected:** accounting, stock, website, machine.`,
        `**Who installs, who updates,** and who has the administrator password.`,
        `**In whose name** the code, the signing certificate and the accounts are.`,
        `**What you refuse.** “No hidden access, no compulsory mouse”, for example.`,
      ], after: [
        `To write the rest and compare three answers: [the specification of an application](${L.cahier}).`,
      ] },
      { heading: 'The best companies to create a Windows app in Algeria', body: [
        `This page ranks nobody. Let us say it clearly: **we have not checked which of these companies have already built a Windows program.** Ask them. Here are lists with their sources, according to what you are looking for.`,
      ], list: [
        `**A program cut for your counter or your workshop:** [custom software development](${L.sm}).`,
        `**A web or mobile application, lighter:** the [application development companies](${L.apps}).`,
        `**Somebody for the PCs, the network and the installations:** the [IT companies](${L.info}).`,
        `**An instrument or a machine:** the [automation and industrial computing companies](${L.automatisme}).`,
        `**Till or sales software that is already made:** [shop management software](${L.magasin}) and [sales management software](${L.commercial}).`,
      ], after: [
        `Then ask these seven questions, of all of them, ours included.`,
      ], ordered: [
        `**“Here is our heaviest need. Is there a lighter form?”**`,
        `**“When will you print a ticket and read a weight on our real counter?”** Or how will you do it without coming?`,
        `**“What is the oldest version of Windows you accept, and why?”**`,
        `**“The PC at the counter dies. What is lost, exactly?”**`,
        `**“Show us an update, then the way back.”**`,
        `**“In whose name will the signing certificate be?”**`,
        `**“Another team takes over the program. What do you give them?”**`,
      ] },
      { heading: 'Symloop: bring a ticket that went wrong', body: [
        `Symloop is a software company in Algiers and Sétif, with more than 100 projects delivered. It builds custom software, iOS and Android apps, web platforms, SaaS and AI systems, including private AI, on the client’s servers or in Europe. **Before writing, it looks for the lightest form. If a web page is enough, it is a web page.**`,
        `Four things describe the way it works.`,
      ], list: [
        `**A written scope before starting:** which PCs, which devices, which form, where the data live, what happens during a cut. If a point matters to you, a model of scale for example, have it written there.`,
        `**A demo every two weeks.** Come with the person who runs the counter.`,
        `**The code and the accounts in the client’s name.** For another rule, on the certificate for example, ask for it to be written in the scope.`,
        `**A rating of 5.0 on Clutch,** to be read at the source.`,
      ], after: [
        `Look at [software development](${L.soft}) and [iOS and Android apps](${L.mobile}), then [write to us](${L.contact}) with three things: the photo of a ticket that went wrong, the card of your oldest PC, and the event you cannot accept.`,
      ] },
      { heading: 'Twelve questions about the Windows app', faq: [
        { q: 'Can I create a Windows app for free, tonight?', a: `Yes, a small one. Visual Studio Community, or Python with tkinter, and an AI assistant for the first version. One window, one gesture. Then try it on another PC than yours, without your tools. For a program that a team depends on, you must also think about the data, the installation, the updates and the breakdowns. For a company, read the terms of use of each tool.` },
        { q: 'How do I create an exe file, and what is it?', a: `An .exe is a file that Windows knows how to launch. The program is written in a language, then a tool turns it into an executable. It may need files beside it, which is why an installer is useful. Sign it if you give it to others, and never open an .exe whose publisher you do not know.` },
        { q: 'Web application or Windows software?', a: `Web by default: one place to correct, and every device. Windows when something is plugged into the PC, when a task has to run with nobody there, or when the network is missing for too long. In between, there is the installed web app, and the page with a small helper program. Take the lightest one that covers your needs.` },
        { q: 'Can software work without internet?', a: `Yes, if the data it needs are on the spot: on the PC, or on a PC of the shop. It sends the rest when the network returns. Decide beforehand how long it has to hold, and what happens if two counters sell the same last box. A copy of the data must still leave for elsewhere, regularly.` },
        { q: 'Which version of Windows should it be built for?', a: `For the ones you have, with a written limit. Windows 11 is supported. Support for Windows 10 ended on 14 October 2025: the PCs still work, without the usual security updates. List your PCs, decide what becomes of the oldest, then have the minimum version written in the scope.` },
        { q: 'Our PCs are old. Is it possible?', a: `It depends on their Windows, their memory and the tool chosen. Lend the oldest one to the person who builds, from the first day. A simple screen and a small local database ask for little. An AI on the PC asks for a lot. And if a machine no longer receives updates, count that risk in the decision too.` },
        { q: 'What about Mac?', a: `A program made for Windows does not open as it is on a Mac. Some tools aim at several systems, but each one is tested, installed and signed separately. If part of the team has Macs or tablets, a web application serves everybody, and only the counter keeps a program for its devices.` },
        { q: 'Can a ticket be printed in Arabic?', a: `Yes, provided you test on your printer. A small printer does not necessarily join Arabic letters by itself, or it needs a setting. The other solution is to draw the ticket on the PC and send it as an image. Print three lines, one of them with a number in the middle, and have them read before building the rest.` },
        { q: 'How does the program update itself?', a: `It checks whether there is a new version, downloads it in silence, and installs it when nobody is selling. You start with a few PCs, you watch for a day, then you widen. In our example of 24 PCs, a first wave of 4 is enough to finish on day 3. Always keep the previous version ready.` },
        { q: 'Who owns the code and the signing certificate?', a: `That is written before starting. Ask for the code, the accounts and the certificate in your company’s name, with the place where they are kept and the way to make the installer. At Symloop, the code and the accounts are in the client’s name. For the certificate, have the rule written in the scope.` },
        { q: 'Can my web application print by itself?', a: `A page normally opens a print window. A company can set Edge to do without it, towards the default printer. If you have two printers or a drawer to open, a small helper program installed beside it receives the ticket and prints it. Your application stays online, and you do not have to redo everything.` },
        { q: 'What does the budget depend on?', a: `On the form chosen, the number of devices to connect and their manuals, the place where the data live, the time to hold without a network, the number of PCs and versions of Windows, the languages, the installation and the updates. Nobody can answer seriously without a written scope. Ask for it, with one ticket and one weight as the first step.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'A single need can decide everything.' },
      { after: 12, text: 'From when is it stable? Nobody had written it down.' },
      { after: 18, text: 'Start with one ordinary post and one difficult post.' },
    ],
    cta: { eyebrow: 'One counter, one ticket, one weight', title: 'What is plugged into your PC?', body: 'Make the list, take a photo of the ticket that went wrong, and tell us which event you cannot accept. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. Written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.web, kind: 'Web', name: 'Create a web application' },
      { href: L.pwa, kind: 'Form', name: 'Installable web app or native app' },
      { href: L.horsligne, kind: 'No network', name: 'Offline application and synchronisation' },
      { href: L.imprimer, kind: 'Paper', name: 'Print invoices, tickets and labels' },
      { href: L.superette, kind: 'Counter', name: 'Superette software: till and scale' },
      { href: L.vieux, kind: 'Migration', name: 'Replace old software without stopping' },
    ] },
  },
  ar: {
    kind: 'محلات ومستودعات وورشات ومخابر ومكاتب وبائعو برامج · الجزائر · 2027',
    title: 'إنشاء برنامج للكمبيوتر في الجزائر (2027): برنامج ويندوز يعمل دون إنترنت، مع الطابعة والميزان والباركود',
    dek: 'صفحة الويب نفتحها. أما البرنامج فنثبّته عند شخص آخر، على حاسوب لم نختره. إليك كيف تنحته على مقاس ذلك المكان، وكيف تعرف هل تحتاج إليه فعلاً.',
    publishedAt: 'ديسمبر 2026', readTime: '31 دقيقة قراءة', author: 'Symloop', about: ['إنشاء برنامج للكمبيوتر', 'تصميم برنامج للكمبيوتر', 'برمجة برنامج ويندوز', 'تطبيقات سطح المكتب', 'برنامج يعمل دون إنترنت', 'إنشاء ملف exe', 'برنامج نقطة بيع', 'برنامج ويندوز في الجزائر', 'طباعة التذاكر بالعربية', 'الطابعة والميزان والباركود'],
    intro: [
      `**إنشاء برنامج للكمبيوتر يشبه نحت مفتاح لقفل واحد بعينه.** قد يكون البرنامج جميلاً جداً. لكن قيمته في أن يعمل على حاسوب منضدة البيع، مع تلك الطابعة وذلك الميزان وتلك الشبكة.`,
      `محلك يبيع على حاسوب معه طابعة تذاكر وقارئ باركود وميزان، والاتصال ينقطع. أو في ورشتك جهاز قياس موصول بحاسوب. أو تريد البرنامج نفسه على ثلاثين حاسوباً في أربع مدن. أو تطبيقك على الويب يعمل جيداً، إلا مع تلك الطابعة. أو تريد أن تبيع برنامجاً يُثبَّت عند زبائنك. هذه الصفحة لك.`,
      `**هل تبحث عن برنامج ويندوز لخدمة موجودة أصلاً،** كتطبيق مراسلة أو بنك؟ ليس هنا. خذه من الموقع الرسمي للخدمة أو من متجر مايكروسوفت، لا من موقع تنزيل مجهول.`,
      `**توضيح واحد، لمرة واحدة.** لرخص البرامج والفواتير وصناديق البيع والبيانات الشخصية ومراقبة الموازين قواعدها. اسأل عنها الجهة المختصة أو أحد أهل المهنة: هذه الصفحة لا تلخّص أي قاعدة منها. تاجر الجملة ومنضدته والميزان والحواسيب الـ24 والثواني وكل الأعداد الآتية أمثلة مركّبة. والصفحات المذكورة قُرئت في ديسمبر 2026.`,
    ],
    sections: [
      { heading: 'كان يعمل جيداً جداً، على مكتب من كتبه', body: [
        `المشهد من خيالنا. برنامج بيع اكتمل. على مكتب من كتبه، كل شيء على ما يرام: تظهر السلع، وتخرج التذكرة، والمجموع صحيح. ننسخه على مفتاح USB ونذهب لتثبيته عند تاجر جملة.`,
        `عند منضدة البيع، تخرج التذكرة برموز غريبة. والميزان لا يجيب بشيء. وعند فتح ملف التثبيت، يعرض ويندوز تحذيراً، فتضغط العاملة على الصندوق على «لا». وهي محقّة تماماً. وفي المستودع حاسوب عمره تسع سنوات، وشاشته تقطع زر «تأكيد» نصفين.`,
        `**أربع مشكلات، ولا واحدة منها في البرنامج.** كلها في المكان الذي وصل إليه.`,
      ], after: [
        `صانع المفاتيح يعرف هذا عن ظهر قلب. ليس المفتاح جميلاً ولا قبيحاً: إنه منحوت لقفل واحد. نجرّبه في الباب قبل أن ننصرف. ونسجّل عند من توجد النسخ.`,
        `ومن هنا أفكار هذه الصفحة الأربع. نختار ويندوز بسبب ما هو موصول بالحاسوب أو بسبب الشبكة، لا بحكم العادة. وأخف شكل يفتح الباب هو الشكل المناسب. والبرنامج الموضوع على عشرين حاسوباً يعني عشرين مكاناً نحدّثه. **ويجب أن تبقى البيانات بعد موت الحاسوب.**`,
      ] },
      { heading: 'هذا المساء، لنفسك: برنامج صغير، ثم حاسوب آخر', body: [
        `تتعلّم، أو تحتاج إلى أداة صغيرة لنفسك الآن؟ لا تنتظر أحداً. الأدوات مجانية للبداية.`,
      ], list: [
        `**Visual Studio Community.** تكتب مايكروسوفت أن الفرد يستطيع أن يستعمله [لإنشاء تطبيقاته الخاصة، مجانية كانت أو مدفوعة](${L.vs}). وإن كنت شركة، فاقرأ الشروط في الصفحة نفسها.`,
        `**لغة Python مع مكتبة نوافذ صغيرة.** وحدة [tkinter](${L.tk}) ترسم الأزرار والحقول. هي بسيطة، وتكفي لعملية حساب أو لملف صغير.`,
        `**مساعد ذكاء اصطناعي للنسخة الأولى.** صف له نافذة واحدة وحركة واحدة. ثم اطلب منه أن يشرح كل جزء، وإلا صار عندك برنامج لا يعرف أحد كيف يصلحه.`,
        `**إنشاء ملف exe.** تستطيع هذه الأدوات أن تُخرج ملفاً يُفتح بنقرتين. واطلب أيضاً مجلداً كاملاً: قد تنقص قطعة بجانب الملف.`,
      ], after: [
        `والآن الاختبار الذي يُحسب. انسخ النتيجة إلى حاسوب شخص قريب منك، من طراز آخر، وبلا أدواتك، وراقب من غير أن تقول شيئاً. **إن فُتح البرنامج وأفاد هناك، فقد نجحت في تصميم برنامج للكمبيوتر.** وإلا فقد تعلّمت للتو درس هذه الصفحة، ولم يكلّفك شيئاً.`,
        `وبقية الصفحة لليوم الذي يعتمد فيه آخرون على البرنامج: منضدة بيع، أو فريق، أو زبائن.`,
      ] },
      { heading: 'خمسة أماكن، وخمسة برامج لا يشبه بعضها بعضاً', body: [
        `«نحتاج إلى تطبيق سطح مكتب». حسناً. لكن أين سيوضع؟ تطبيقات سطح المكتب تختلف بما هو موصول بها، وبما نخافه، وبما يقتل المشروع.`,
      ], preOrdered: [
        `**منضدة البيع: محل أو تاجر جملة أو مستودع.** الموصول: طابعة التذاكر والدرج والقارئ والميزان. والخوف: طابور من الزبائن واتصال ينقطع. وما يقتل المشروع: ثلاث نقرات زائدة في كل عملية بيع.`,
        `**الورشة أو المخبر أو المصنع.** الموصول: جهاز قياس أو آلة تتكلم عبر كابل، أو تضع ملفات في مجلد. والخوف: قياس مسجَّل تحت الرقم الخطأ. وما يقتل المشروع: لم يعثر أحد على دليل الجهاز.`,
        `**المكاتب: من عشرة حواسيب إلى خمسين في عدة مدن.** الموصول: لا شيء تقريباً، طابعة مشتركة. والخوف: ثلاث نسخ مختلفة في الوقت نفسه. وما يقتل المشروع: تثبيت باليد على كل حاسوب.`,
        `**تطبيق الويب الذي يتعثّر أمام جهاز واحد.** كل شيء يعمل، إلا تلك الطابعة أو ذلك الجهاز. والخوف: أن نعيد كل شيء. وما يقتل المشروع: أن نعيد كل شيء فعلاً، وقد كان برنامج صغير بجانبه يكفي.`,
        `**البرنامج الذي نبيعه للآخرين.** الموصول: لا ندري، فكل زبون يختلف عن غيره. والخوف: النسخ، والهاتف الذي يرن. وما يقتل المشروع: رخصة تمنع زبوناً نزيهاً من العمل يوم انقطاع الإنترنت.`,
      ], after: [
        `**ابحث عن سطرك، ثم اقرأ الباقي وهو في ذهنك.** ولمهنتين صفحتان جاهزتان بحساباتهما: [السوبيرات وصندوقها](${L.superette})، و[القصابة وميزانها](${L.boucherie}).`,
      ] },
      { heading: 'أخف شكل يفتح الباب', body: [
        `من الأخف إلى الأثقل، عندنا أربعة أشكال. متصفح فقط. أو تطبيق ويب مثبّت على الحاسوب يحتفظ ببيانات في مكانه. أو صفحة ويب معها برنامج مساعد صغير مثبّت بجانبها، لا يفعل إلا أن يكلّم الطابعة أو الميزان. أو برنامج كامل معه خدمة تعمل في الخلفية.`,
        `كل درجة تزيد وزناً: تثبيت وتحديثات وصلاحيات وحاسوب نراقبه. فلا نصعد إلا إن فرضت حاجةٌ ذلك. **علّم على حاجات منضدتك، وانظر أيّها يحسم.**`,
      ], visual: 'besoin', after: [
        `في البداية ثلاث حاجات مختارة، والمتصفح يكفي 2 من 3. والتذكرة التي تخرج بلا نافذة تحسم وحدها: يلزم الشكل 3، أي الصفحة وبرنامجها المساعد. أضف الميزان والمجلد المراقَب: لا يتغيّر الشكل. وأضف مهمة الثالثة ليلاً، فيلزم الشكل 4.`,
        `**حاجة واحدة قد تحسم كل شيء.** قبل أن تبني شيئاً كبيراً، اسأل: هل يمكن أن تنتقل تلك الحاجة وحدها إلى برنامج مساعد صغير، أو إلى خادم؟ عندها يبقى باقي تطبيقك صفحة ويب نغيّرها في مكان واحد. ومتى نبني تلك الصفحة وكيف، تجده في [تطبيق الويب](${L.web}).`,
      ] },
      { heading: 'لماذا نُحتت كل سنّ في مكانها', body: [
        `هذا الجدول من عندنا. والحد يتحرّك مع المتصفحات، فهذه هي الأسباب، حتى تستطيع أن تخالفنا.`,
      ], preOrdered: [
        `**طباعة صفحة عادية: متصفح.** وصل تسليم بحجم A4، ونافذة طباعة، ونقرة. لا شيء نثبّته.`,
        `**قارئ يكتب كلوحة المفاتيح: متصفح.** هو في نظر الحاسوب شخص يكتب بسرعة كبيرة. ولا تحتاج الصفحة إلى أن تعرف أكثر من ذلك.`,
        `**المواصلة دون إنترنت: تطبيق ويب مثبّت.** يحتفظ في مكانه بالسلع ومبيعات اليوم، ثم يرسلها. وما يقدر عليه هذا الشكل وما لا يقدر عليه تجده في [تطبيق ويب قابل للتثبيت أو تطبيق أصلي](${L.pwa}).`,
        `**تذكرة بلا نافذة: برنامج مساعد.** هناك طريق آخر. تستطيع الشركة أن تضبط متصفح Edge، ابتداءً من نسخته 144، بحيث [يغلق المعاينة ويطبع على الطابعة الافتراضية بإعداداتها الافتراضية](${L.silence}). فإن كانت عندك طابعة واحدة وكنت تدير الحاسوب بنفسك، فجرّب هذا أولاً. وتاجر الجملة في مثالنا عنده طابعتان، واحدة للتذاكر وواحدة لوصولات A4. ويريد أيضاً أن يفتح الدرج. ولهذا يلزم البرنامج المساعد.`,
        `**ميزان بكابل: برنامج مساعد.** وهنا أيضاً يتحرّك الحد. فبعض المتصفحات الحديثة تستطيع أن تكلّم منفذاً تسلسلياً. وتوضّح موزيلا أن [الصفحة تطلب الإذن، وأن الشخص هو من يختار الجهاز، وأن ذلك يبدأ بحركة منه](${L.serie}). وليست كل المتصفحات قادرة على ذلك. فإن كنت تختار متصفح كل حواسيبك، فجرّب. وفي المثال، تحتفظ كل منضدة بمتصفحها.`,
        `**مجلد تضع فيه الآلة ملفاتها: برنامج مساعد.** لا ترى الصفحة إلا الملفات التي نعطيها إياها، أو المجلد الذي نفتحه لها. ونحن نريد أن يعمل هذا حتى إن لم يتذكّر أحد فتحها هذا الصباح.`,
        `**مهمة في الثالثة ليلاً، ولا أحد هناك: برنامج كامل.** تستطيع خدمة ويندوز أن [تبدأ مع الحاسوب، من غير أي نافذة](${L.service}). وإن كانت المهمة لا تلمس شيئاً داخل جدرانك، فالخادم أقدر عليها منك، ويختفي هذا السطر.`,
      ], after: [
        `ولحواسيبك أنت، أعد هذا الجدول باليد. سبعة أسطر، وأربعة أعمدة، وجملة لكل خانة.`,
      ] },
      { heading: 'الزيارة، قبل أول سطر من الشيفرة', body: [
        `ينظر صانع المفاتيح إلى الباب قبل أن يختار المعدن. قم بجولة على الحواسيب ومعك ورقة. وهذه هي القائمة التي تنسخها، مرة لكل حاسوب.`,
      ], list: [
        `**المكان:** أين يوجد، ومن يستعمله، وفي أي ساعة لا يجوز أن نلمسه.`,
        `**ويندوز:** النسخة بالضبط، وهل هي 32 بت أم 64 بت.`,
        `**الجهاز:** السنة، والذاكرة، والمساحة الخالية على القرص.`,
        `**الشاشة:** حجمها، ونسبة التكبير المضبوطة في ويندوز. فالنص المكبَّر إلى 150% لا يترك المساحة نفسها.`,
        `**الطابعة:** الطراز بالضبط، وعرض الورق، وكيف وُصلت: USB أو شبكة أو كابل قديم.`,
        `**جهاز القياس:** العلامة والطراز والدليل وصورة المقبس في الخلف.`,
        `**كلمة مرور المسؤول:** لا نكتب الكلمة، بل اسم الشخص الذي يملكها.`,
        `**مضاد الفيروسات:** أيّها هو، ومن يستطيع أن يخبره بأن برنامجاً سيصل.`,
        `**الشبكة:** كابل أم واي فاي، وكم مرة انقطعت هذا الشهر.`,
        `**رأي الشخص الجالس هناك.** «ما الذي يزعجك؟» اكتب جملته كما هي.`,
      ], after: [
        `التقط صوراً: الشاشة، وخلف الحاسوب، وتذكرة ناجحة، وتذكرة فاشلة. **هذه الورقة تساوي أكثر من اجتماع طويل.** وتنفعك أيضاً حين تطلب عرض سعر، من أي جهة كانت.`,
      ] },
      { heading: 'أقدم حاسوب في الدار هو منصة التجربة', body: [
        `على أي نسخة من ويندوز يجب أن يعمل البرنامج؟ على النسخة الموجودة عندك. وقد تكون فيها مشكلة.`,
        `أوقفت مايكروسوفت [دعم ويندوز 10 يوم 14 أكتوبر 2025](${L.win10}). ما زالت الحواسيب تعمل. لكنها لم تعد تستقبل تحديثات الأمان ولا المساعدة التقنية. ويوجد برنامج تحديثات ممدَّدة لمدة محدودة: والصفحة نفسها تقودك إلى شروطه.`,
      ], list: [
        `**سجّل كل حاسوب قديم،** وقرّر: نرقّيه، أو نستبدله، أو نعزله عن الباقي. «سنرى» ليست قراراً.`,
        `**اختر الحد قبل أن تبني.** بعض الأدوات الحديثة ترفض نسخ ويندوز القديمة. اكتب في نطاق العمل أقدم نسخة يلتزم البرنامج بخدمتها.`,
        `**انتبه إلى 32 بت.** البرنامج المصنوع لـ64 بت لا يُفتح على ويندوز 32 بت. وقد يسبّب برنامج تشغيل قديم المشكلة المعاكسة.`,
        `**جرّب على الأسوأ.** الأبطأ، والأصغر شاشة، والقرص شبه الممتلئ. إن كان البرنامج محتملاً هناك، فسيكون مريحاً في غيره.`,
      ], after: [
        `سرعة البرنامج على الحاسوب الجديد عند من يبرمجه لا تثبت شيئاً. أعره حاسوب المستودع القديم.`,
      ] },
      { heading: 'أين تنام البيانات', body: [
        `كل برنامج يعمل دون إنترنت يحفظ بياناته في مكان ما. أين؟ هذا هو السؤال الحقيقي، ونطرحه بعد فوات الأوان. يوم يحترق الحاسوب، نعيد تثبيت البرنامج. أما المبيعات فلا.`,
        `هناك أربعة ترتيبات ممكنة. عرّضناها لستة أحداث، حدثاً واحداً في كل مرة. للمحل في المثال منضدتان، وليست عنده بطارية احتياطية. وتخرج نسخة من البيانات إلى مكان آخر كل مساء. وحين يتوقف الجواب على شيء ما، نأخذ الجواب الأكثر حذراً. **غيّر الترتيب، وانظر أي الأقفال تُفتح.**`,
      ], visual: 'donnees', after: [
        `الحاسوب الواحد يجتاز حدثين 2 من 6. والحاسوب الذي يخدم الآخرين 2 أيضاً، لكنهما ليسا الحدثين نفسيهما. والخادم على الإنترنت 3. وكل حاسوب مع المزامنة 4. لا أحد يجتاز الستة، وانقطاع الكهرباء يوقف الجميع: ليست هذه مسألة بيانات، بل مسألة بطارية.`,
        `وهذا هو السبب، سطراً بعد سطر.`,
      ], ordered: [
        `**على حاسوب واحد فقط.** قد ينقطع الإنترنت وتنقطع الشبكة ولا يهمّه ذلك. لكن إن مات، ضاعت المبيعات المسجّلة منذ نسخة مساء أمس. والمنضدة الثانية لا تستطيع البيع، ولا أحد يرى شيئاً من مدينة أخرى.`,
        `**حاسوب من المحل يخدم الآخرين.** تبيع منضدتان معاً، ومكان واحد يقرّر لمن الكرتون الأخير. وإن انقطعت شبكة المحل، توقفت المنضدة الأخرى. وإن مات الحاسوب الرئيسي، ضاع اليوم. ولا تضع عليه مجرد ملف مشترك: ينصح أصحاب SQLite [بتجنّب أن تفتح عدة حواسيب ملف قاعدة البيانات نفسه مباشرة عبر الشبكة](${L.sqlite}). يلزم خادم قاعدة بيانات حقيقي.`,
        `**على خادم، على الإنترنت.** الحاسوب الذي يموت لا يأخذ معه شيئاً، وترى المبيعات من وهران. لكن إن انقطع الإنترنت، توقف البيع. وإن انقطعت شبكة المحل توقف أيضاً، لأنها الطريق إلى الخارج.`,
        `**على كل حاسوب، مع مزامنة.** نبيع في كل الحالات تقريباً. والثمن: قد تبيع منضدتان الكرتون الأخير نفسه، ويجب أن نكون قد قرّرنا من قبل من يتصل بالزبون. وهو أيضاً أدقّ الأشكال بناءً.`,
      ] },
      { heading: 'اختر الحدث الذي لا تستطيع أن تقبله', body: [
        `ليس بين هذه الترتيبات ترتيب هو الأفضل. **اسأل نفسك بدلاً من ذلك: أي يوم لا أريد أن أعيشه أبداً؟** بيع الكرتون نفسه مرتين أمر خطير إن كان فيه قطعة نادرة. وإن كان فيه قوارير ماء، فهو ابتسامة.`,
      ], list: [
        `**النسخة موجودة، وقد أعدنا فتحها.** النسخة التي لم تُجرَّب أمل لا أكثر. والطريقة الكاملة في [إن مات الخادم غداً](${L.serveur}).`,
        `**وهي في مكان آخر.** ليست على الحاسوب نفسه، ولا على مفتاح USB الذي يبقى موصولاً به.`,
        `**بطارية احتياطية صغيرة** للمنضدة ولجهاز الإنترنت. تكفي لإنهاء البيع والإغلاق كما ينبغي.`,
        `**كل سطر يُكتب فوراً.** حين تعود الكهرباء، نجد البيع الذي بدأناه كاملاً، ومعه السؤال: «نواصل أم نلغي؟» ولا نجد أبداً نصف عملية بيع.`,
        `**تاريخ ظاهر.** «أُرسلت البيانات في 14:32». فنعرف إلى ماذا ننظر.`,
      ], after: [
        `وإن انقطع الإنترنت، فماذا يحدث سطراً بعد سطر؟ طابور الانتظار والتكرار والتعارض: كل ذلك مشروح في [التطبيق الذي يعمل دون اتصال والمزامنة](${L.horsligne}). واحتفظ بقاعدة واحدة لكل برنامج يعمل دون إنترنت: يجب أن نقدر على العمل يوماً كاملاً مقطوعين عن العالم، وأن نرى ذلك مكتوباً على الشاشة، بلا ذعر.`,
      ] },
      { heading: 'التذكرة ذات الرموز الغريبة', body: [
        `نعود إلى منضدة البيع. لماذا خرجت التذكرة غير مقروءة؟ لأن للكلام مع الطابعة طريقتين، وقد خلطنا بينهما.`,
      ], list: [
        `**عبر برنامج التشغيل.** يرسم البرنامج صفحة، ويترجمها برنامج التشغيل. هذا جيد لحجم A4 وللشعارات والخطوط. أما التذكرة فيجب أن نتحقّق فيها من عرض الورق والهوامش.`,
        `**عبر أوامر مباشرة.** نرسل أوامر قصيرة: اكتب، تقدّم، اقطع، افتح الدرج. هذا سريع. لكن كل طابعة تفهم قائمتها. تحقّق من ذلك في دليلها.`,
        `**صفحة الرموز.** تقرأ الطابعة أرقاماً وتختار الرمز من جدول. فإن كان البرنامج يفكّر في جدول والطابعة في جدول آخر، صار الحرف رسماً. يجب أن نختار الجدول، وأن نكتبه في الإعدادات.`,
        `**الملصقات.** ورق آخر، ولغة أخرى، ومعايرة أخرى. والملصق المنزاح بمليمترين لا يستطيع القارئ أن يقرأه.`,
        `**الدرج.** في مثالنا هو موصول بالطابعة، وهي التي تفتحه. لا طابعة، لا درج. فحضّر طريقة لفتحه باليد، مع سطر في السجل.`,
        `**انتهى الورق.** يجب أن يلاحظ البرنامج ذلك، أو أن يقترح على الأقل «أعد الطباعة». وإلا أعدنا البيع، وصار المخزون خاطئاً.`,
      ], after: [
        `ومضمون الوثائق وترقيمها ونماذجها باللغتين لها صفحتها: [طباعة الفواتير والتذاكر والملصقات](${L.imprimer}). وكذلك الطابعة المشتركة التي تختفي صباح الأحد: [مشاركة طابعة على الشبكة](${L.partage}).`,
      ] },
      { heading: 'حروف عربية يمسك بعضها بيد بعض', body: [
        `في العربية يتغيّر شكل الحرف حسب موضعه، ويتصل بجيرانه. وعلى الشاشة يتكفّل ويندوز بذلك. أما الطابعة الصغيرة التي تصلها أوامر مباشرة، فقد لا تفعل. فتخرج الحروف متقطّعة، أو مقلوبة الترتيب.`,
      ], list: [
        `**اقرأ دليل الطابعة.** ابحث عن العربية، وعن جدول الحروف، وعن الإعداد الذي يصل الحروف إن وُجد.`,
        `**اطبع ثلاثة أسطر قبل أي شيء آخر.** اسم سلعة بالعربية، ثم الاسم نفسه وفي وسطه رقم، ثم سطر بلغتين.`,
        `**المخرج: الصورة.** يرسم الحاسوب التذكرة بخط جميل، ثم يرسل الرسم. ولا يبقى للطابعة شيء تفهمه. الصورة أثقل في الإرسال، فقِس الوقت.`,
        `**خط يُقرأ صغيراً.** على ورق ضيّق، يصير الخط الأنيق سطراً من النقاط.`,
      ], after: [
        `اطلب من شخص لا يعرف السلعة أن يقرأ التذكرة. إن تردّد، فسيتردّد الزبون أيضاً.`,
      ] },
      { heading: 'جهاز القياس نقرؤه أولاً في دليله', body: [
        `لا يرسل الميزان ولا جهاز القياس «12.48 كغ» بالسحر. بل يرسل جملة، بصيغته هو، وبإيقاعه هو. وقبل أن نكتب أي شيء، تلزمنا خمسة أجوبة.`,
      ], list: [
        `**الكابل.** هل هو الذي بيع مع الجهاز، أم الذي ركّبه أحدهم قبل ست سنوات؟ قد يتشابه كابلان في الشكل وتختلف أسلاكهما في الداخل.`,
        `**المنفذ.** يعطيه ويندوز اسماً، وقد يتغيّر هذا الاسم إن وصلنا الجهاز في مكان آخر. فيجب أن يعثر البرنامج على الجهاز من جديد، أو أن يسأل.`,
        `**السرعة والإعداد.** يجب أن يتطابقا عند الطرفين. وإلا فصمت، أو كلام غير مفهوم.`,
        `**الجملة.** أين تبدأ، وأين تنتهي، وأين الوحدة، وأين علامة الناقص؟ احتفظ بعشر جمل حقيقية في ملف: ستنفع في كل الاختبارات، من غير الجهاز.`,
        `**من يتكلم أولاً.** هل يرسل الجهاز بلا توقف، أم ينتظر سؤالاً؟`,
      ], after: [
        `وفي المخبر، يجب أيضاً أن يصل القياس إلى الأنبوب الصحيح: انظر [أجهزة التحليل في المخبر](${L.labo}). وإن لم يكن للآلة إلا برنامج مغلق وملفات، فانظر [ربط برنامج موجود](${L.api}).`,
        `**لا دليل، لا وعد.** اطلبه من البائع أو من الصانع قبل أن توقّع عرض سعر.`,
      ] },
      { heading: 'الميزان لم ينته من الحركة', body: [
        `نضع صندوقاً على كفة الميزان. وخلال ثلاث ثوانٍ يصعد الوزن، ويتجاوز، ويرجع، ويرتجف. يرسل ميزان المثال 5 قراءات في الثانية. فمتى يجب أن يقول البرنامج «هذا هو الوزن»؟`,
        `الوزن الحقيقي 12.48 كغ. والقاعدة التي نجرّبها: نقبل الوزن حين تتفق عدة قراءات متتالية في حدود 0.05 كغ. وبقراءة واحدة، يأخذ البرنامج أول قراءة فوق الصفر. **غيّر عدد القراءات، وراقب الخطأ.**`,
      ], visual: 'balance', after: [
        `بقراءة واحدة، يقبل 4.20 كغ: ينقص 8,280 غ، لأن الصندوق لم يستقر بعد. وبقراءتين، يقبل 13.06 كغ في قمة الارتداد، أي بزيادة 580 غ يدفع الزبون ثمنها. وبـ3 قراءات، ينقص 70 غ. وبـ4 قراءات، يزيد 20 غ. وبـ5 قراءات يكون الوزن صحيحاً، بعد 3 ثوانٍ.`,
        `لا تنقل الرقم 5: قائمتنا مخترعة، وقائمتك ستكون مختلفة. سجّل عشر عمليات وزن حقيقية وجرّب عليها.`,
        `**ليس الخطأ في الميزان ولا في الحاسوب. إنه في الجملة التي لم يكتبها أحد: «متى نعتبر الوزن مستقراً؟»** بعض الأجهزة ترسلها بنفسها، مع علامة «مستقر». فإن وجدتها في الدليل فاقرأها، ولا تخمّن بعد ذلك. وأظهر أيضاً على الشاشة أن البرنامج ينتظر، وارفض وزناً ثانياً ما دام الميزان لم يعد إلى الصفر.`,
      ] },
      { heading: 'قارئ الباركود يكتب على لوحة المفاتيح الخطأ', body: [
        `هو أبسط جهاز على المنضدة. القارئ المضبوط على وضع لوحة المفاتيح «يكتب» الأرقام، ثم يضغط على مفتاح الإدخال. ومن هنا يأتي الفخ.`,
        `فهو يكتب وكأن اللوحة إنجليزية مثلاً. وحاسوبك مضبوط على الفرنسية. وفي تلك اللوحة تحتاج أرقام الصف العلوي إلى مفتاح Shift. والنتيجة: قد يصير الرقم 613 ثلاثة رموز لا معنى لها، هي الناقص وعلامة & وعلامة اقتباس. الرمز سليم، والقارئ سليم، والسلعة «غير موجودة».`,
      ], list: [
        `**اضبط لغة القارئ،** بمسح الرمز المخصّص لذلك في دليله. وألصق تلك الصفحة داخل الدرج: فالقارئ الذي نستبدله يوم سبت يعود إلى إعداد المصنع.`,
        `**جرّب بالحروف.** رمز داخلي مثل «AZ-12» يُظهر الخطأ الذي تخفيه الأرقام.`,
        `**ضع المؤشر في المكان الصحيح.** إن مسحنا الرمز والمؤشر في خانة «التخفيض»، منحنا تخفيضاً من ثلاثة عشر رقماً. فيجب أن تتعرّف الشاشة على القراءة وترسلها إلى الخانة الصحيحة.`,
        `**صوت لـ«موجود»، وصوت آخر لـ«مجهول».** فالعامل ينظر إلى الزبون، لا إلى الشاشة.`,
        `**جواب للرمز المجهول.** لا رسالة حمراء، بل: «ننشئ هذه السلعة، أم نبحث بالاسم؟»`,
      ], after: [
        `ثلاثون ثانية من التجربة بالقارئ الحقيقي واللوحة الحقيقية والحاسوب الحقيقي. هذا هو معنى أن نجرّب المفتاح في الباب.`,
      ] },
      { heading: 'خمس ثوانٍ، مئة وعشرون مرة في اليوم', body: [
        `تُفتح النافذة: «هل نطبع؟» نمسك الفأرة، ونصوّب، وننقر. هذا لا شيء. وهو صحيح، مرة واحدة.`,
        `لنفترض أن ذلك يأخذ 5 ثوانٍ. **هذه الثواني الـ5 افتراض منا، وليست قياساً. قِس ثوانيك بالساعة.** ثم اضبط عدد تذاكر منضدتك.`,
      ], visual: 'gestes', after: [
        `مع 120 تذكرة، يكون ذلك 10 دقائق في اليوم، و4 ساعات و20 دقيقة في 26 يوم عمل. ومع 20 تذكرة، 43 دقيقة في المجموع. ومع 300 تذكرة، 10 ساعات و50 دقيقة.`,
        `**هكذا نقرّر هل يستحق البرنامج المساعد الصغير أن يُبنى.** مع 20 تذكرة، احتفظ بالنافذة وانتقل إلى شيء آخر. ومع 300، أنت تعرف الجواب. وقم بالحساب نفسه للباقي: البحث عن زبون، وكتابة كمية، وفتح الدرج. وقد لا تكون أغلى حركة هي التي يشتكي منها الجميع.`,
      ] },
      { heading: 'شاشة نقودها بلا فأرة', body: [
        `عند منضدة البيع، يد تمسك السلعة، والأخرى تكتب. والفأرة تحت ورقة.`,
      ], list: [
        `**مفتاح لكل حركة متكرّرة،** مكتوب على الزر. «F2 الزبون»، «F8 الدفع». نتعلّمه ونحن نعمل، بلا دروس.`,
        `**المؤشر في مكانه مسبقاً.** بعد كل بيع، ينتظر المسح التالي. ولا ننقر أبداً «داخل الخانة» لنبدأ.`,
        `**مفتاح الإدخال للتقدّم، ومفتاح Esc للرجوع.** في كل مكان، بلا استثناء.`,
        `**لا نافذة بلا سبب.** «هل أنت متأكد؟» عشر مرات في الساعة، فنجيب بنعم من غير قراءة. احتفظ بها لما لا يمكن التراجع عنه. وللباقي زر «ألغِ السطر الأخير».`,
        `**أرقام نقرؤها واقفين،** من مسافة متر. والمجموع أكبر شيء على الشاشة.`,
        `**شاشتان،** إن كانت للزبون شاشته. ولا شيء فيها يحرج: لا هامش الربح، ولا ملاحظة «يتأخّر في الدفع».`,
        `**لا حركة خاصة بالفأرة وحدها.** هذا مفيد عند المنضدة، وضروري لمن لا يستطيع استعمالها.`,
      ], after: [
        `الاختبار بسيط: افصل الفأرة وقم بثلاث عمليات بيع. وكلمة «مستحيل» ستدلّك على ما يجب تصحيحه.`,
      ] },
      { heading: 'التحذير الأزرق، والعاملة على الصندوق محقّة', body: [
        `ينظر ويندوز إلى سمعة الملفات التي ننزّلها. والبرنامج الذي لا يحمل توقيعاً يُظهر رسالة تقول إن ويندوز قام بحماية الحاسوب، فيجب أن نختار تشغيله رغم ذلك. **لا تعلّم فريقك أبداً أن يتجاوز هذه الرسالة.** فيوم يأتي فخ حقيقي، سيتجاوزه أيضاً.`,
        `يبدأ الحل بالتوقيع: شهادة تقول من نشر الملف، وإن أحداً لم يغيّره منذ ذلك. ولنكن دقيقين. تكتب مايكروسوفت أن [الملف الموقَّع قد يُظهر التحذير ما دامت سمعته لم تتكوّن، ومعه هذه المرة اسم الناشر، وأن تطبيقات متجر مايكروسوفت لا تظهر معها هذه الرسالة](${L.smart}).`,
      ], list: [
        `**وقّع كل نسخة،** وبالهوية نفسها. فالسمعة التي كسبتها نسخة تنفع النسخة التالية حين يبقى الناشر نفسه.`,
        `**شهادة باسم شركتك،** إن كان البرنامج لك. اطلب ذلك كتابةً، مع المكان الذي تُحفظ فيه.`,
        `**الاسم الذي نتحقّق منه، مطبوعاً على ورقة.** «الناشر: فلان. إن قرأت غير ذلك، فأغلق واتصل».`,
        `**صلاحيات عادية كل يوم.** المسؤول يثبّت، والفريق يعمل بلا صلاحياته. والبرنامج الذي يطلب كلمة مرور المسؤول كل صباح سيّئ الترتيب: إنه يكتب بياناته في المكان الخطأ.`,
        `**مضاد فيروسات على علم.** من يديره يسمح للناشر. ولا نوقف مضاد الفيروسات «من أجل التثبيت فقط».`,
        `**إزالة نظيفة،** تسأل ماذا نفعل بالبيانات. وإن لم نختر شيئاً، احتفظت بها.`,
      ] },
      { heading: 'عشرون حاسوباً من غير عشرين رحلة', body: [
        `لحاسوب واحد، يكفي ملف ونقرتان. وابتداءً من خمسة، يصير التثبيت باليد مهنة، ويوجد دائماً حاسوب ننساه.`,
      ], list: [
        `**ملف تثبيت واحد،** فيه كل ما يحتاج إليه البرنامج. وإلا توقف الحاسوب الذي لا إنترنت فيه في منتصف الطريق.`,
        `**المتجر أم عنوانك أنت؟** المتجر يجنّبك التحذير ويأتي بالتحديثات، وله قواعد نشره. وعنوانك يتركك حراً، وعليك أن تتكفّل بالباقي.`,
        `**تثبيت صامت.** ملف محضَّر، ولا سؤال على الشاشة. يطلقه من يدير حواسيبك عليها كلها بأداته المعتادة.`,
        `**الإعدادات على حدة.** اسم الحاسوب وطابعته وميزانه: في بطاقة لكل حاسوب، ننسخها على الجهاز البديل.`,
        `**قائمة بالحواسيب،** يمسكها البرنامج نفسه: الاسم والمدينة والنسخة وآخر اتصال.`,
      ], after: [
        `**الاختبار الحقيقي: استبدال حاسوب ميت.** نُخرج جهازاً جديداً من علبته، ونثبّت، ونستعيد البطاقة، ونبيع. وإن كان جزء من المعرفة في رأس شخص واحد، فقد عثرت عليه للتو.`,
      ] },
      { heading: 'النسخة الجديدة تصل دفعة بعد دفعة', body: [
        `صفحة الويب نصحّحها في مكان واحد. والبرنامج نصحّحه عند كل واحد. وإن كان في النسخة الجديدة عيب، حملته أيضاً إلى كل واحد.`,
        `في المثال 24 حاسوباً. نحدّث دفعة أولى، ونراقب يوم عمل واحداً، ثم نضاعف الدفعة التالية، حتى النهاية. **اختر حجم الدفعة الأولى، واقرأ الرقمين: اليوم الذي يكتمل فيه التحديث، والحواسيب التي تتوقف إن كانت هذه النسخة سيئة.**`,
      ], visual: 'vagues', after: [
        `بـ4 حواسيب، يكتمل التحديث في اليوم 3، والعيب يوقف 4 منها، لا 24. وبحاسوب واحد، يجب أن ننتظر اليوم 5. وبـ12 حاسوباً، يكفي اليوم 2، لكن نصف المناضد قد يسكت في الوقت نفسه.`,
      ], ordered: [
        `**ابدأ بحاسوب عادي وحاسوب صعب:** الحاسوب القديم، أو الموصول بالميزان. لا بحاسوبك أنت.`,
        `**احتفظ بالنسخة السابقة جاهزة،** وجرّب الرجوع إليها. ولا يحق للنسخة الجديدة أن تجعل البيانات غير مقروءة للنسخة القديمة.`,
        `**اعرف عند من توجد كل نسخة.** «21 حاسوباً على 3.2، و3 على 3.1»: نقرأ ذلك بنظرة واحدة. ويجب أن يقبل الخادم النسختين في تلك الأثناء. والموضوع نفسه على الهاتف في [تحديث تطبيق جوال من غير أن تكسره](${L.maj}).`,
        `**أبداً أثناء البيع.** ننزّل في صمت، ونثبّت عند الإغلاق أو عند الفتح، ونُعلم الناس بجملة.`,
        `**لا تخترع الآلية.** يستطيع ويندوز أن [يتحقّق من تحديثات تطبيق موزَّع خارج المتجر وأن يثبّتها](${L.majauto})، إن كان التطبيق معلَّباً لذلك. وتوجد أدوات أخرى. والمهم أن نقرّر هذا في اليوم الأول.`,
      ] },
      { heading: 'حين يتعطّل على بعد أربعمئة كيلومتر', body: [
        `«لا يعمل». هذا كل ما سيقال لك في الهاتف، وهو أمر عادي. وعلى البرنامج أن يقول أكثر من ذلك.`,
      ], list: [
        `**رقم النسخة على الشاشة،** في زاوية، مع اسم الحاسوب. أول سؤال، وأول جواب.`,
        `**سجل يقرؤه الإنسان.** «10:42، لم تجب طابعة المنضدة 2». لا «خطأ 0x80004005» وحده.`,
        `**زر «أرسل السجل».** يرى الشخص ما سيخرج، ثم ينقر. بلا كلمات مرور، وبلا بطاقات زبائن.`,
        `**رسائل تقترح حركة.** «تحقّق من أن الطابعة مشغّلة، ثم اضغط على F9».`,
        `**مساعدة عن بعد نراها.** يقبلها شخص، وتظهر على الشاشة، وتنتهي. ولا دخول خفي أبداً، حتى بحسن نية.`,
        `**طريقة لنبيع رغم ذلك.** دفتر، وعشرة أسطر، وورقة محضَّرة. ثم شاشة لإدخال كل شيء بعد ذلك.`,
      ], after: [
        `اطلب أن ترى هذه الشاشة قبل الرسوم البيانية الجميلة. **فهي التي ستقرّر هل يحب فريقك البرنامج.**`,
      ] },
      { heading: 'الحاسوب المسروق، وكلمة المرور المخبّأة في البرنامج', body: [
        `البرنامج المثبّت عند شخص هو بين يديه. يستطيع أن يفتحه، وأن ينسخه، وأن ينظر داخله. ابنِ وهذه الفكرة في ذهنك، بلا تهويل.`,
      ], list: [
        `**لا كلمة مرور رئيسية داخل البرنامج.** إن كان مفتاح القاعدة مكتوباً فيه، فهو عند الجميع. لكل شخص حسابه، والخادم يعطي ما يلزم فقط.`,
        `**الخادم هو من يقرّر الصلاحيات.** الزر الرمادي ليس حماية. من يرى هامش الربح، ومن يلغي بيعاً: انظر [الأدوار وسجل التدقيق](${L.roles}).`,
        `**ملف بيانات مشفَّر،** إن كان الحاسوب معرّضاً للسرقة. وقرص مشفَّر، إن كانت نسخة ويندوز عندك تسمح بذلك. وسجّل أين يُحفظ مفتاح الاسترجاع، وإلا كنت أنت من يبقى خارجاً.`,
        `**بيانات أقل في المكان.** تحتاج المنضدة إلى السلع ومبيعات اليوم، لا إلى تاريخ خمس سنوات.`,
        `**حاسوب نقطعه عن بعد.** ضاع الحاسوب هذا الصباح، فأُغلق حسابه هذا الصباح.`,
        `**خروج موظف.** يتوقف حسابه، ويبقى البرنامج.`,
      ], after: [
        `وعند من توجد النسخ؟ قائمة الأشخاص الذين يملكون دخول المسؤول تسعها بطاقة. أعد قراءتها كل ثلاثة أشهر.`,
      ] },
      { heading: 'بيع برنامج: رخصة لا تأخذ أحداً رهينة', body: [
        `تريد أن تبيع برنامجك للآخرين. والنسخ يخيف، فنشدّد القيود. **وأول من يُمنع زبون دفع حقه، في يوم بلا إنترنت.**`,
      ], list: [
        `**تفعيل يتحمّل الانقطاع.** يتم مرة واحدة، ثم يُراجَع من حين إلى آخر. وإن لم يجب الخادم واصلنا، مع مهلة طويلة ورسالة واضحة.`,
        `**تفعيل بلا إنترنت إطلاقاً.** رمز يظهر، ورمز يعود، بالهاتف. فبعض الورشات لم تتصل يوماً.`,
        `**تغيير الحاسوب في دقيقتين.** يحرّر الزبون الحاسوب القديم بنفسه. وإن احترق، يستطيع شخص أن يفعل ذلك بدلاً منه.`,
        `**نهاية الاشتراك.** تتوقف الإضافة، وتبقى القراءة والطباعة والتصدير ممكنة. فالبيانات بياناته. اكتب هذا في صفحة البيع.`,
        `**نسخة تجريبية نزيهة:** كاملة، ومحدودة بالزمن أو بعدد الأسطر، ولها مخرج حقيقي.`,
        `**والنسخ؟** خدمة حية وتحديثات وشخص يجيب تحمي أكثر من قفل معقّد.`,
      ], after: [
        `هل نثبّت عند كل زبون، أم نقترح اشتراكاً على الإنترنت؟ هما مهنتان مختلفتان. والثانية في [إطلاق خدمة SaaS في الجزائر](${L.saas}). أما عقد الرخصة فاسأل عنه أحد أهل المهنة.`,
      ] },
      { heading: 'العربية والفرنسية في نافذة واحدة', body: [
        `زبون اسمه «سمير»، وسلعته «Tube PVC 40»، ووصل التسليم يخلط بينهما. كل برنامج ويندوز في الجزائر يلتقي بهذا منذ الساعة الأولى.`,
      ], list: [
        `**النافذة كلها تنقلب** في العربية: القائمة والأعمدة والأسهم. لا النص المحاذى إلى اليمين وحده.`,
        `**الأرقام والمراجع تحافظ على اتجاهها.** المرجع «40-B» يجب ألا يصير «B-40» وسط جملة عربية.`,
        `**لوحة المفاتيح تتغيّر وحدها،** أو تُرى. حرف «ع» صغير أو «FR» قرب الخانة يجنّبنا عشرة أسطر مكتوبة بالحروف الخطأ.`,
        `**البحث متسامح.** «أحمد» و«احمد»، وحرف é وحرف e: الشخص نفسه، والقطعة نفسها.`,
        `**الترتيب قرار.** في قائمة مختلطة، من يأتي أولاً؟ اختر، وحافظ على القاعدة.`,
        `**جرّب على ويندوز مضبوط على اللغة الأخرى.** فاصلة الأعداد وترتيب التاريخ يتغيّران مع هذا الإعداد. ومن هنا يأتي سعر نقرؤه أكبر بمئة مرة.`,
      ], after: [
        `والباقي، من خطوط وأرقام وترجمات، في [تطبيق بالعربية والفرنسية](${L.bilingue}).`,
      ] },
      { heading: 'ويب أم ويندوز، أم قلب واحد وبابان', body: [
        `هل يجب أن تختار معسكراً؟ ليس بالضرورة. نستطيع أن نحتفظ بقلب واحد، هو القواعد والبيانات، وأن نفتح له بابين: صفحة ويب للإدارة والفروع، وتطبيق سطح مكتب لمنضدة البيع.`,
        `ولباب ويندوز عائلتان من الأدوات في برمجة برنامج ويندوز. نذكر أسماءها لتستطيع قراءة عرض السعر. بلا ترتيب ولا تفضيل.`,
      ], list: [
        `**برنامج يغلّف شاشات ويب.** تعيد استعمال شاشات تطبيقك، وجزء ويندوز يكلّم الأجهزة. تستعمل [Electron](${L.electron}) لغات JavaScript وHTML وCSS. وتعتمد [Tauri](${L.tauri}) على عارض الويب الموجود أصلاً في النظام. وتضع [WebView2](${L.webview}) صفحة داخل برنامج ويندوز. ما الذي تعطيه: مجموعة شاشات واحدة. وما الذي تكلّفه: متصفح إضافي نغذّيه، ونتحقّق منه على الحاسوب القديم.`,
        `**برنامج أصلي.** تعمل [WPF](${L.wpf}) مع .NET على ويندوز فقط. و[WinUI](${L.winui}) هي ما توصي به مايكروسوفت لتطبيقات ويندوز الجديدة، وتذكر صفحتها النسخ المقبولة. وتستهدف [Qt](${L.qt}) عدة أنظمة. ما الذي تعطيه: شاشات كثيفة ووصول مباشر إلى الأجهزة. وما الذي تكلّفه: شاشات نعيدها إن أردنا الويب أيضاً.`,
        `**البرنامج المساعد.** يمكن أن يُكتب بهذه أو بتلك. والمهم أن يبقى صغيراً جداً: يستقبل تذكرة، ويطبعها، ويجيب «تم». وألا يقبل إلا صفحتك أنت، لا أي موقع مفتوح بجانبها.`,
      ], after: [
        `**ليس السؤال المناسب «أي تقنية؟»، بل «من سيعرف كيف يصلحه بعد خمس سنوات، هنا؟»** اطلب اسمَي شخصين، لا اسم أداة. وإن كان عندك برنامج قديم بـWinDev أو Access، فابدأ بـ[نقله من غير توقف](${L.vieux}).`,
      ] },
      { heading: 'ذكاء اصطناعي صغير في الحاسوب، وإنسان أمامه', body: [
        `تستطيع نماذج صغيرة أن تعمل على بعض الأجهزة، دون إنترنت. وحاسوب المستودع القديم ليس منها. قبل كل شيء، قِس الذاكرة وزمن الجواب على الجهاز الحقيقي.`,
      ], list: [
        `**قراءة وصل تسليم.** تدخل الصورة، وتُقترح الأسطر. ويقارنها شخص بالكراتين، ويصحّح، ويؤكّد.`,
        `**العثور على زبون في جملة.** «الزبون من باتنة الذي يأخذ أنابيب 40» تعطي ثلاثة أسماء، لا اختياراً بدلاً منك.`,
        `**تلخيص سجل الأخطاء** لمن يصلح العطل.`,
        `**لا كمية ولا سعر من اختراعه أبداً.** الخانة غير المقروءة تبقى فارغة، وعليها علامة. والسعر يأتي من ملفك، لا من النموذج.`,
        `**كل شيء يعمل من دونه.** إن غاب النموذج أو أبطأ، كتبنا باليد، ومرّ البيع.`,
      ], after: [
        `ويمكن أن يعيش النموذج على خادم لك، وأن يخدم كل الحواسيب: [نشر نموذج ذكاء اصطناعي على خوادمك](${L.prive}). وما تبنيه Symloop في هذا المجال في [صفحة الذكاء الاصطناعي](${L.ai}).`,
      ] },
      { heading: 'انزع الكابل في منتصف البيع', body: [
        `المفتاح يُجرَّب في الباب، لا على طاولة صانعه. هذه ثمانية اختبارات تقوم بها بنفسك، أمام من بنى البرنامج. ولا تحتاج إلى أي معرفة تقنية.`,
      ], preOrdered: [
        `**على أقدم حاسوب.** نفتح، ونبيع، ونغلق. بلا تنهّد.`,
        `**كابل الشبكة منزوع** في منتصف البيع. ثم موصول من جديد. ويصل بيع واحد، لا اثنان.`,
        `**انتهى الورق.** نضع غيره. فتخرج التذكرة، مرة واحدة.`,
        `**الميزان مطفأ.** تقول الرسالة ما العمل، ونستطيع كتابة الوزن باليد، مع أثر في السجل.`,
        `**تاريخ خاطئ على الحاسوب.** جهاز قديم يظن أننا في 2015. ويلاحظ البرنامج ذلك قبل البيع.`,
        `**القرص ممتلئ.** ينبّه قبل ذلك، ولا يفقد شيئاً بعده.`,
        `**شاشتان، ثم شاشة واحدة.** ولا تبقى النافذة مفتوحة في الفراغ.`,
        `**قاطع الكهرباء.** نقطع التيار، ثم نعيده. فنجد آخر بيع كاملاً.`,
      ], after: [
        `سجّل النتيجة بجانب كل سطر واحتفظ بالورقة. وأعدها مع كل نسخة جديدة: فعيب الأمس يحب أن يعود.`,
      ] },
      { heading: 'متى لا يجب أن نبني برنامج ويندوز', body: [
        `نفضّل أن نقولها لك الآن. في هذه الحالات الست، خذ طريقاً آخر.`,
      ], list: [
        `**العمل في عدة أماكن وعلى الهواتف.** تطبيق ويب أو جوال يخدم الجميع.`,
        `**كل شيء يتغيّر كل أسبوع.** مكان واحد نصحّحه خير من أربعين.`,
        `**لا أحد يعتني بالحواسيب.** لا اسم، ولا قائمة، ولا تحديثات. عالج هذا أولاً.`,
        `**عندكم أجهزة ماك ولوحيات.** برنامج ويندوز يتركها خارج الباب.`,
        `**برنامج في السوق يقوم بالعمل أصلاً.** جرّبه أسبوعاً بسلعك الحقيقية. إن ناسبك، فاحتفظ به.`,
        `**السبب هو «كان عندنا دائماً برنامج مثبّت».** هذه عادة، لا حاجة. ارجع إلى الأسئلة السبعة في الشكل 1.`,
      ], after: [
        `ما زلت متردّداً بين جدول حسابات وبرنامج من السوق وأداة خاصة بك؟ ابدأ بـ[إنشاء برنامج تسيير](${L.gestion})، ثم [برنامج موجود أم على المقاس](${L.choisir}).`,
      ] },
      { heading: 'كلمات عرض السعر، بلغة واضحة', body: [
        `لمن يعتني بالحواسيب، ولك أنت، يوم يكلّمك أحد عنها.`,
      ], list: [
        `**الملف التنفيذي، .exe.** الملف الذي يشغّله ويندوز. نصيحة: لا تفتح إلا ما تعرف ناشره.`,
        `**ملف التثبيت.** الملف الذي يضع البرنامج في مكانه، وينشئ الاختصار، ويعرف كيف يزيله. نصيحة: اطلب أن ترى الإزالة.`,
        `**MSI وMSIX.** صيغتان للتثبيت على ويندوز. الثانية أحدث، ويجب أن تكون موقَّعة. نصيحة: اسأل أيّهما تستطيع حواسيبك أن تستقبل.`,
        `**توقيع الشيفرة.** الدليل على من نشر الملف. نصيحة: باسمك.`,
        `**برنامج التشغيل.** المترجم بين ويندوز والجهاز. نصيحة: احتفظ بنسخة من الذي يعمل.`,
        `**المنفذ التسلسلي.** مقبس تمرّ فيه البيانات واحدة خلف الأخرى، حقيقياً كان أو مقلَّداً عبر USB. نصيحة: سجّل اسمه وسرعته.`,
        `**ESC/POS.** عائلة أوامر لطابعات التذاكر. نصيحة: «متوافق» لا تعني «مطابق». جرّب.`,
        `**الخدمة.** برنامج بلا نافذة، يعمل حتى إن لم يسجّل أحد دخوله. نصيحة: يلزمه سجل، فلا أحد يراه.`,
        `**قاعدة بيانات محلية.** البيانات المحفوظة على الحاسوب. وSQLite واحدة منها، في ملف واحد. نصيحة: حاسوب واحد، ملف واحد.`,
        `**WebView.** صفحة ويب معروضة داخل برنامج. نصيحة: تحقّق منها على أقدم ويندوز.`,
        `**بيئة التشغيل.** ما يجب أن يوجد على الحاسوب ليعمل البرنامج. نصيحة: أن تكون داخل ملف التثبيت.`,
        `**32 أو 64 بت.** حجم اللقمة التي يبتلعها الجهاز. نصيحة: انظر قبل ذلك، لا يوم التثبيت.`,
      ] },
      { heading: 'ثماني خطوات، والدليل على أن كل واحدة انتهت', body: [
        `لا تواريخ هنا. بل دليل في كل خطوة، تراه بعينيك.`,
      ], preOrdered: [
        `**تذكرة واحدة ووزن واحد.** الدليل: على المنضدة الحقيقية، يطبع من يعمل هناك تذكرة مقروءة ويقرأ وزناً صحيحاً. ولا شيء آخر موجود بعد.`,
        `**بطاقة الحواسيب.** الدليل: لكل حاسوب سطره، والأقدم على طاولة من يبني البرنامج.`,
        `**بيع كامل.** الدليل: من المسح إلى الدرج، بلا فأرة، وأحد أفراد الفريق يلعب دور الزبون.`,
        `**الانقطاع.** الدليل: نصف يوم بلا شبكة، ثم يكون الحساب صحيحاً.`,
        `**التثبيت.** الدليل: شخص لم ير البرنامج قط يثبّته وحده، ومعه ورقة.`,
        `**التحديث، ثم الرجوع.** الدليل: ينتقل حاسوبان إلى النسخة الجديدة، ثم يعودان إلى القديمة، من غير أن يضيع شيء.`,
        `**الحاسوب الميت.** الدليل: جهاز جديد يأخذ مكان القديم انطلاقاً من النسخة.`,
        `**العطل المحكي.** الدليل: عن بعد، وبالسجل وحده، نعثر على الطابعة المطفأة.`,
      ], after: [
        `الخطوة الأولى صغيرة، وهي التي تقول كل شيء. **إن خرجت التذكرة سيئة في ذلك اليوم، علمت ذلك قبل أن تدفع ثمن الباقي.**`,
      ] },
      { heading: 'صفحة واحدة ترسلها، نفسها إلى كل الشركات', body: [
        `ورقة واحدة، وجه واحد، والكلمات نفسها للجميع. فتصير الأجوبة قابلة للمقارنة.`,
      ], preOrdered: [
        `**المكان،** من بين الخمسة، وعدد الحواسيب في كل مدينة.`,
        `**الحركة الأساسية،** يرويها من يقوم بها، وكم مرة في اليوم.`,
        `**حاجات الشكل 1** التي تختارها، والحاجة التي تحسم.`,
        `**بطاقة الحواسيب،** وتحت أقدمها خط.`,
        `**الأجهزة،** ومعها أدلتها.`,
        `**الحدث** الذي لا تستطيع أن تقبله.`,
        `**كم من الوقت** يجب أن نستطيع العمل دون إنترنت.`,
        `**اللغات،** على الشاشة وعلى الورق.`,
        `**ما يجب ربطه:** محاسبة أو مخزون أو موقع أو آلة.`,
        `**من يثبّت ومن يحدّث،** وعند من كلمة مرور المسؤول.`,
        `**باسم من** تكون الشيفرة وشهادة التوقيع والحسابات.`,
        `**ما ترفضه.** «لا دخول خفي، ولا فأرة إجبارية»، مثلاً.`,
      ], after: [
        `ولكتابة البقية ومقارنة ثلاثة أجوبة: [دفتر شروط التطبيق](${L.cahier}).`,
      ] },
      { heading: 'أفضل الشركات لإنشاء برنامج ويندوز في الجزائر', body: [
        `هذه الصفحة لا ترتّب أحداً. ولنقلها بوضوح: **لم نتحقّق أيّ هذه الشركات سبق لها أن بنت برنامج ويندوز.** اسألها. وهذه قوائم بمصادرها، حسب ما تبحث عنه.`,
      ], list: [
        `**برنامج على مقاس منضدتك أو ورشتك:** [تطوير البرمجيات حسب الطلب](${L.sm}).`,
        `**تطبيق ويب أو جوال، أخف وزناً:** [شركات تطوير التطبيقات](${L.apps}).`,
        `**من يتكفّل بالحواسيب والشبكة والتثبيت:** [شركات الإعلام الآلي](${L.info}).`,
        `**جهاز قياس أو آلة:** [شركات الأتمتة والمعلوماتية الصناعية](${L.automatisme}).`,
        `**برنامج صندوق أو بيع جاهز:** [برامج تسيير المحلات](${L.magasin}) و[برامج التسيير التجاري](${L.commercial}).`,
      ], after: [
        `ثم اطرح هذه الأسئلة السبعة، على الجميع، ونحن منهم.`,
      ], ordered: [
        `**«هذه أثقل حاجة عندنا. هل يوجد شكل أخف؟»**`,
        `**«متى تأتون لطباعة تذكرة وقراءة وزن على منضدتنا الحقيقية؟»** أو كيف تفعلون ذلك من غير أن تأتوا؟`,
        `**«ما أقدم نسخة ويندوز تقبلونها، ولماذا؟»**`,
        `**«مات حاسوب المنضدة. ماذا نخسر بالضبط؟»**`,
        `**«أرونا تحديثاً، ثم الرجوع إلى الوراء».**`,
        `**«باسم من ستكون شهادة التوقيع؟»**`,
        `**«فريق آخر يستلم البرنامج. ماذا تعطونه؟»**`,
      ] },
      { heading: 'Symloop: أحضر تذكرة فاشلة', body: [
        `Symloop شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. تبني برمجيات حسب الطلب، وتطبيقات iOS وأندرويد، ومنصات ويب، وخدمات SaaS، وأنظمة ذكاء اصطناعي، منها الخاصة على خوادم الزبون أو في أوروبا. **قبل الكتابة، نبحث عن أخف شكل. وإن كانت صفحة ويب تكفي، فهي صفحة ويب.**`,
        `أربعة أشياء تصف طريقة عملها.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء:** أي حواسيب، وأي أجهزة، وأي شكل، وأين تعيش البيانات، وماذا يحدث أثناء الانقطاع. وإن كان أمر يهمّك، كطراز ميزان مثلاً، فاطلب أن يُكتب هناك.`,
        `**عرض تجريبي كل أسبوعين.** احضر مع من يعمل على المنضدة.`,
        `**الشيفرة والحسابات باسم الزبون.** وإن أردت قاعدة أخرى، في الشهادة مثلاً، فاطلب أن تُكتب في نطاق العمل.`,
        `**تقييم 5.0 على Clutch،** اقرأه في مصدره.`,
      ], after: [
        `انظر [تطوير البرمجيات](${L.soft}) و[تطبيقات iOS وأندرويد](${L.mobile})، ثم [اكتب إلينا](${L.contact}) ومعك ثلاثة أشياء: صورة تذكرة فاشلة، وبطاقة أقدم حاسوب عندك، والحدث الذي لا تستطيع أن تقبله.`,
      ] },
      { heading: 'اثنا عشر سؤالاً عن برنامج ويندوز', faq: [
        { q: 'هل يمكن إنشاء برنامج للكمبيوتر مجاناً هذا المساء؟', a: `نعم، برنامج صغير. Visual Studio Community، أو Python مع tkinter، ومساعد ذكاء اصطناعي للنسخة الأولى. نافذة واحدة، وحركة واحدة. ثم جرّبه على حاسوب غير حاسوبك، بلا أدواتك. أما البرنامج الذي يعتمد عليه فريق، فيجب أن تفكّر فيه أيضاً في البيانات والتثبيت والتحديثات والأعطال. وإن كنت شركة، فاقرأ شروط استعمال كل أداة.` },
        { q: 'كيف أنشئ ملف exe، وما هو؟', a: `ملف exe ملف يعرف ويندوز كيف يشغّله. نكتب البرنامج بلغة برمجة، ثم تحوّله أداة إلى ملف تنفيذي. وقد يحتاج إلى ملفات بجانبه، ومن هنا فائدة ملف التثبيت. وقّعه إن أعطيته لغيرك، ولا تفتح أبداً ملف exe لا تعرف ناشره.` },
        { q: 'تطبيق ويب أم برنامج ويندوز؟', a: `الويب هو الأصل: مكان واحد نصحّحه، وكل الأجهزة. وويندوز حين يكون شيء موصولاً بالحاسوب، أو حين تلزم مهمة لا أحد أمامها، أو حين تغيب الشبكة مدة أطول مما نحتمل. وبينهما تطبيق الويب المثبّت، والصفحة التي معها برنامج مساعد صغير. خذ أخف شكل يغطّي حاجاتك.` },
        { q: 'هل يمكن أن يعمل برنامج دون إنترنت؟', a: `نعم، إن كانت البيانات التي يحتاج إليها في المكان: على الحاسوب، أو على حاسوب في المحل. ويرسل الباقي حين تعود الشبكة. قرّر من قبل كم من الوقت يجب أن يصمد، وماذا يحدث إن باعت منضدتان الكرتون الأخير نفسه. ويجب مع ذلك أن تخرج نسخة من البيانات إلى مكان آخر بانتظام.` },
        { q: 'لأي نسخة من ويندوز يجب أن نبني؟', a: `للنسخ الموجودة عندك، مع حد مكتوب. ويندوز 11 مدعوم. ودعم ويندوز 10 توقف يوم 14 أكتوبر 2025: ما زالت الحواسيب تعمل، من غير تحديثات الأمان المعتادة. ضع قائمة بحواسيبك، وقرّر مصير أقدمها، ثم اطلب كتابة أدنى نسخة في نطاق العمل.` },
        { q: 'حواسيبنا قديمة. هل هذا ممكن؟', a: `يتوقف ذلك على نسخة ويندوز وعلى الذاكرة وعلى الأداة المختارة. أعر أقدمها لمن يبني البرنامج، منذ اليوم الأول. الشاشة البسيطة والقاعدة المحلية الصغيرة تطلبان القليل. والذكاء الاصطناعي على الحاسوب يطلب الكثير. وإن كان جهاز لا يستقبل تحديثات، فاحسب هذا الخطر أيضاً في قرارك.` },
        { q: 'وماذا عن ماك؟', a: `البرنامج المصنوع لويندوز لا يُفتح كما هو على ماك. وبعض الأدوات تستهدف عدة أنظمة، لكن كل نظام يُختبر ويُثبَّت ويُوقَّع على حدة. وإن كان عند جزء من الفريق أجهزة ماك أو لوحيات، فتطبيق الويب يخدم الجميع، وتحتفظ المنضدة وحدها ببرنامج لأجهزتها.` },
        { q: 'هل يمكن طباعة تذكرة بالعربية؟', a: `نعم، بشرط أن تجرّب على طابعتك. فقد لا تصل الطابعة الصغيرة الحروف العربية وحدها، أو قد تحتاج إلى إعداد. والحل الآخر أن نرسم التذكرة على الحاسوب ونرسلها صورة. اطبع ثلاثة أسطر، في وسط أحدها رقم، واطلب من أحد أن يقرأها قبل أن تبني الباقي.` },
        { q: 'كيف يُحدَّث البرنامج؟', a: `يتحقّق من وجود نسخة جديدة، وينزّلها في صمت، ويثبّتها حين لا يبيع أحد. نبدأ ببضعة حواسيب، ونراقب يوماً، ثم نوسّع. وفي مثالنا، من بين 24 حاسوباً، تكفي دفعة أولى من 4 حواسيب لننتهي في اليوم 3. واحتفظ دائماً بالنسخة السابقة جاهزة.` },
        { q: 'لمن الشيفرة وشهادة التوقيع؟', a: `هذا يُكتب قبل البدء. اطلب الشيفرة والحسابات والشهادة باسم شركتك، مع المكان الذي تُحفظ فيه وطريقة صنع ملف التثبيت. وعند Symloop، الشيفرة والحسابات باسم الزبون. أما الشهادة، فاطلب كتابة قاعدتها في نطاق العمل.` },
        { q: 'هل يستطيع تطبيقي على الويب أن يطبع وحده؟', a: `الأصل أن تفتح الصفحة نافذة طباعة. وتستطيع الشركة أن تضبط Edge ليستغني عنها، نحو الطابعة الافتراضية. وإن كانت عندك طابعتان أو درج تفتحه، فبرنامج مساعد صغير مثبّت بجانب الصفحة يستقبل التذكرة ويطبعها. ويبقى تطبيقك على الإنترنت، ولا تعيد كل شيء.` },
        { q: 'على ماذا تتوقف الميزانية؟', a: `على الشكل المختار، وعدد الأجهزة التي نربطها وأدلتها، ومكان البيانات، ومدة الصمود بلا شبكة، وعدد الحواسيب ونسخ ويندوز، واللغات، والتثبيت والتحديثات. ولا أحد يستطيع أن يجيب بجدّ من غير نطاق عمل مكتوب. فاطلبه، واجعل تذكرة واحدة ووزناً واحداً أول خطوة فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 3, text: 'حاجة واحدة قد تحسم كل شيء.' },
      { after: 12, text: 'متى نعتبر الوزن مستقراً؟ لم يكتب ذلك أحد.' },
      { after: 18, text: 'ابدأ بحاسوب عادي وحاسوب صعب.' },
    ],
    cta: { eyebrow: 'منضدة واحدة، تذكرة واحدة، وزن واحد', title: 'ما الموصول بحاسوبك؟', body: 'ضع القائمة، والتقط صورة للتذكرة الفاشلة، وقل لنا أي حدث لا تستطيع أن تقبله. Symloop، شركة برمجيات في الجزائر العاصمة وسطيف، سلّمت أكثر من 100 مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والشيفرة والحسابات باسمك.' },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.web, kind: 'ويب', name: 'إنشاء تطبيق ويب' },
      { href: L.pwa, kind: 'الشكل', name: 'تطبيق ويب قابل للتثبيت أم تطبيق أصلي' },
      { href: L.horsligne, kind: 'بلا شبكة', name: 'تطبيق يعمل دون اتصال والمزامنة' },
      { href: L.imprimer, kind: 'الورق', name: 'طباعة الفواتير والتذاكر والملصقات' },
      { href: L.superette, kind: 'منضدة البيع', name: 'برنامج السوبيرات: الصندوق والميزان' },
      { href: L.vieux, kind: 'النقل', name: 'استبدال برنامج قديم من غير توقف' },
    ] },
  },
};

const KEYWORDS = "créer une application Windows, créer une application PC, créer un logiciel PC, application de bureau, application desktop, logiciel hors ligne, logiciel sans internet, créer un fichier exe, application Windows en Algérie, logiciel PC Algérie, create a Windows app, create a desktop application, desktop application development, offline software, Windows app Algeria, إنشاء برنامج للكمبيوتر, تصميم برنامج للكمبيوتر, برمجة برنامج ويندوز, تطبيقات سطح المكتب, برنامج يعمل دون إنترنت, برنامج ويندوز في الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}

export async function getStaticProps({ locale }) {
  return { props: { ...(await serverSideTranslations(locale, ['common'])) } };
}
