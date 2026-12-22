import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois.mjs';

const SLUG = 'maintenance-site-web-algerie-2027-mises-a-jour-sauvegardes-surveillance-chaque-mois';
const FIGURES = ['derive', 'travaux', 'cles'];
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
  appel: '/blog/appel-d-offres-site-web-algerie-2027-cahier-des-charges-technique-portail-organisme-public/',
  pirate: '/blog/site-web-pirate-que-faire-entreprise-algerie-2027-premiere-heure-site-redirige-avertissement-google-nettoyer-ou-reconstruire-sauvegarde-saine/',
  refonte: '/blog/refonte-site-web-algerie-2027-refaire-son-site-sans-perdre-google-redirections-contenu/',
  majmobile: '/blog/mettre-a-jour-une-application-mobile-sans-la-casser-algerie-2027-compatibilite-api-deploiement-progressif-mise-a-jour-forcee-correctif/',
  infogerance: '/blog/infogerance-maintenance-informatique-entreprise-algerie-2027-contrat-delais-inventaire-supervision-rapport-mensuel/',
  securiser: '/blog/comment-securiser-une-application-mobile-ou-web-en-algerie-2027-donnees-clients-acces-verifies-sur-le-serveur-mots-de-passe-haches-mises-a-jour/',
  panne: '/blog/site-internet-ne-fonctionne-plus-que-faire-entreprise-algerie-2027-site-inaccessible-message-d-erreur-nom-de-domaine-certificat-hebergement/',
  domaine: '/blog/nom-de-domaine-hebergement-site-web-entreprise-algerie-2027-qui-possede-quoi-domaine-expire-ancien-prestataire-reprendre-la-main/',
  sauvegardes: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
};

const CONTENT = {
  fr: {
    kind: 'Maintenance · Site et plateforme web · Algérie · 2027', title: 'Maintenance site web en Algérie (2027) : mises à jour, sauvegardes et surveillance, ce qu’il faut faire chaque mois',
    dek: 'Maintenance site web en Algérie : ce qu’est vraiment l’entretien d’un site internet ou d’une plateforme web après sa livraison. Quatre travaux séparés, ce qui expire tout seul, qui tient les clés, le calendrier de la semaine, du mois et de l’année, ce qu’un contrat de maintenance doit lister en termes techniques, et quelles agences et entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '16 min de lecture', author: 'Symloop', about: ['Maintenance site web', 'Maintenance site internet', 'Contrat de maintenance site web', 'Mise à jour site web', 'Maintenance application web', 'Maintenance logicielle', 'Sauvegarde et restauration d’un site', 'Agence ou prestataire de maintenance de site web en Algérie'],
    intro: [
      `**Maintenance site web : c’est le travail régulier qui garde un site ou une plateforme en état de marche après sa livraison, et il tient en quatre travaux séparés : les mises à jour, les sauvegardes avec un essai de restauration, la surveillance, et les petites corrections.** Un site qui marche aujourd’hui ne dit rien de ce qu’il fera dans un an si personne ne s’en occupe.`,
      `Cette page s’adresse au dirigeant ou au responsable d’une entreprise en Algérie dont le site internet, la boutique en ligne ou la plateforme web a été livré il y a quelque temps, et que personne n’a touché depuis. Elle dit ce qu’il faut faire chaque semaine, chaque mois et chaque année, ce qu’un contrat de maintenance de site web doit lister, et à qui s’adresser. **Elle ne donne aucun prix, ne nomme aucun outil et ne promet aucun résultat ; les chiffres et les rythmes des exemples sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La réponse courte : ce qu’est la maintenance d’un site web, et qui peut l’assurer en Algérie', body: [
        `La maintenance d’un site internet n’est ni une refonte, ni un dépannage. C’est une routine : peu de travail à chaque fois, fait à date fixe, et écrit quelque part.`,
      ], list: [
        `**Quatre travaux.** Mettre à jour le système et ses composants ; sauvegarder, et essayer vraiment de restaurer ; surveiller que le site répond, que les formulaires livrent leurs messages, que le certificat est valide et que le nom de domaine est renouvelé ; faire les petites corrections et les petits changements.`,
        `**Ce qui expire tout seul.** Le nom de domaine, le certificat, l’offre d’hébergement, les comptes des stores d’une application, un service de paiement ou d’envoi de SMS. Chacun a une date, et cette date doit être écrite.`,
        `**Qui tient les clés.** Les comptes sont ouverts au nom de l’entreprise, et le prestataire y travaille avec un accès délégué. L’entreprise garde la liste de ses accès.`,
        `**Qui peut l’assurer en Algérie.** Pour un site vitrine, une agence web. Pour une plateforme avec des comptes, des paiements ou des liens avec vos logiciels, une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour une plateforme, une application ou un logiciel sur mesure ; cette page renvoie aussi à des listes sourcées d’agences et d’entreprises, sans classement.`,
      ], after: [
        `Que vous cherchiez « maintenance site web », « maintenance site internet », « contrat de maintenance site web », « mise à jour site web », « maintenance application web » ou « maintenance logicielle », la suite détaille chaque point.`,
      ] },
      { heading: 'Le point de départ : le site marche, donc personne ne le regarde', body: [
        `Voici une histoire construite, que beaucoup d’entreprises reconnaîtront. Le site a été livré. Il est beau, il répond. Le projet est clos, et chacun est retourné à son travail.`,
        `Quelques mois plus tard, le formulaire de contact cesse d’envoyer ses messages. Rien ne le montre : le visiteur voit toujours « message envoyé ». L’entreprise remarque seulement que les demandes sont rares, et pense à la saison. Elle le découvre trois semaines plus tard, quand un client téléphone pour demander pourquoi personne ne lui a répondu.`,
        `Plus tard encore, le certificat expire un jeudi soir, à la veille du week-end, et le navigateur affiche un avertissement jusqu’au dimanche. Puis vient le rappel de renouvellement du nom de domaine : il part vers l’adresse e-mail de la personne qui avait construit le site, et qui ne répond plus.`,
        `Aucune de ces pannes n’est grave en soi. Ce qui est grave, c’est que personne n’était chargé de les voir.`,
        `**Faites avancer les mois depuis la livraison : le dessin montre ce qui cesse d’être en ordre, sans bruit.**`,
      ], visual: 'derive', after: [
        `Dans cet exemple construit, le site répond pendant presque deux ans. Pourtant, dès les premiers mois, des mises à jour attendent. Puis le formulaire se tait, les sauvegardes s’arrêtent, le certificat expire, la version du langage n’est plus maintenue, et le nom de domaine finit par expirer.`,
        `Le chiffre le plus important du dessin est celui qui ne bouge pas : zéro alerte reçue par l’entreprise. Un site ne tombe pas en panne d’un coup. Il dérive, et la maintenance sert à ce que quelqu’un le voie.`,
        `Les mois de cet exemple sont inventés pour le dessin. Chez vous, l’ordre et les dates seront différents ; la mécanique, elle, est la même.`,
      ] },
      { heading: 'La maintenance d’un site internet, ce sont quatre travaux séparés', body: [
        `Le mot « maintenance » cache quatre travaux qui ne se ressemblent pas. On peut en faire un très bien et oublier les trois autres. C’est pourquoi il faut les nommer un par un.`,
        `**Sous la liste, cochez les travaux assurés : le dessin montre ce qui atteint le site quand un travail manque.**`,
      ], list: [
        `**Les mises à jour.** Le système de contenu, ses extensions, le langage et le serveur reçoivent des corrections. Les poser, c’est fermer des failles déjà connues et garder le site compatible avec son hébergement.`,
        `**Les sauvegardes, avec un essai de restauration.** Une copie des fichiers et de la base de données, gardée ailleurs que sur le serveur du site. Et, à date fixe, un essai : on remet vraiment la copie en route, pour savoir qu’elle marche.`,
        `**La surveillance.** Une machine pose chaque jour quelques questions simples au site, et prévient une personne quand la réponse est mauvaise.`,
        `**Les petites corrections.** Un horaire qui change, un numéro de téléphone, une photo, un lien cassé, une page qui s’affiche mal sur un téléphone récent.`,
      ], visual: 'travaux', after: [
        `Chaque travail arrête une chose différente. Les mises à jour ne remplacent pas une sauvegarde : elles n’aident en rien le jour où une page est effacée par erreur. Une sauvegarde ne remplace pas la surveillance : elle ne dit pas que le formulaire s’est tu.`,
        `C’est la première question à poser à un prestataire : lesquels de ces quatre travaux faites-vous, et à quel rythme ? « Nous faisons la maintenance » n’est pas une réponse.`,
        `Les incidents de ce dessin sont des exemples construits.`,
      ] },
      { heading: 'Mise à jour site web : ce qui se met à jour, et pourquoi on essaie d’abord sur une copie', body: [
        `Un site est un empilement. Chaque étage a ses propres mises à jour, publiées par ceux qui le fabriquent.`,
      ], list: [
        `**Le système de contenu.** L’outil qui sert à écrire et à publier les pages.`,
        `**Les extensions et le thème.** Les pièces ajoutées autour : formulaire, galerie, langue, paiement. Ce sont elles qui vieillissent le plus vite.`,
        `**Le langage et la base de données.** L’hébergeur retire un jour les anciennes versions. Un site qui n’a pas suivi peut alors afficher une erreur.`,
        `**Le serveur.** Si l’entreprise a son propre serveur, son système se met à jour aussi.`,
      ], after: [
        `Une mise à jour peut casser une page. C’est la raison pour laquelle beaucoup de sites ne sont jamais mis à jour, et c’est une mauvaise raison. La bonne méthode tient en quatre gestes : faire une sauvegarde, poser la mise à jour sur une copie du site, regarder les pages qui comptent (l’accueil, le formulaire, le paiement), puis seulement la poser sur le vrai site.`,
        `Deux rythmes se distinguent. Une correction de sécurité se pose vite. Une grande nouvelle version se prépare, et peut attendre le temps d’un essai sérieux.`,
        `Cette page ne traite pas de la mise à jour d’une application mobile, qui passe par les stores et suit d’autres règles : voir [mettre à jour une application mobile sans la casser](${L.majmobile}).`,
      ] },
      { heading: 'Les sauvegardes : une copie jamais restaurée n’est qu’un espoir', body: [
        `Presque tous les hébergements proposent une sauvegarde. Trois questions suffisent à savoir ce qu’elle vaut.`,
      ], list: [
        `**Que contient-elle ?** Les fichiers et la base de données, ou seulement l’un des deux ? Les photos et les documents déposés par les utilisateurs y sont-ils ?`,
        `**Où est-elle ?** Une copie gardée sur le même serveur que le site disparaît avec lui. Il en faut une ailleurs.`,
        `**A-t-on déjà essayé de la remettre en route ?** C’est la seule preuve. On restaure la copie sur un espace d’essai, on ouvre le site, on vérifie une page récente.`,
      ], after: [
        `L’essai de restauration se note : la date, la personne, le temps que cela a pris, ce qui manquait. Cette ligne vaut plus que la phrase « les sauvegardes sont automatiques ».`,
        `Pour aller plus loin, perte maximale acceptable, délai de reprise, copie que l’on ne peut pas modifier : voir [si le serveur meurt demain : sauvegardes et restauration testée](${L.sauvegardes}).`,
      ] },
      { heading: 'La surveillance : quatre questions posées chaque jour par une machine', body: [
        `Personne n’ouvre son propre site tous les matins pour remplir son propre formulaire. Un outil de surveillance le fait, et écrit à une personne quand quelque chose ne va pas.`,
      ], list: [
        `**Le site répond-il ?** La page d’accueil s’ouvre, et dans un temps raisonnable.`,
        `**Les formulaires livrent-ils ?** Un message d’essai est envoyé, et l’on vérifie qu’il arrive dans la bonne boîte. C’est la panne la plus silencieuse.`,
        `**Le certificat est-il valide ?** Et pour combien de temps encore.`,
        `**Le nom de domaine est-il renouvelé ?** Et à quelle date arrive la prochaine échéance.`,
      ], after: [
        `Pour une plateforme, on ajoute les parcours qui comptent : créer un compte, se connecter, payer, recevoir le SMS ou l’e-mail de confirmation.`,
        `Une alerte n’a de valeur que si elle arrive à quelqu’un. Il faut donc écrire à qui elle va, par quel canal, et qui la reçoit quand cette personne est en congé. Une alerte envoyée à une adresse que personne ne lit n’est pas une surveillance.`,
        `Si le site est déjà en panne au moment où vous lisez ceci, voir [mon site internet ne fonctionne plus : que faire](${L.panne}), qui part du message d’erreur pour trouver la cause.`,
      ] },
      { heading: 'Ce qui expire tout seul : cinq dates à écrire', body: [
        `Certaines choses s’arrêtent sans que personne n’ait rien cassé, simplement parce qu’une date est passée. Elles ont un point commun : un rappel est envoyé, mais à l’adresse de la personne qui a ouvert le compte.`,
      ], list: [
        `**Le nom de domaine.** S’il n’est pas renouvelé, le site et les adresses e-mail de l’entreprise s’arrêtent ensemble.`,
        `**Le certificat.** C’est lui qui donne le cadenas dans le navigateur. Son renouvellement est souvent automatique, et c’est justement pour cela que personne ne remarque le jour où l’automatisme casse.`,
        `**L’offre d’hébergement.** Elle se renouvelle à échéance, et l’hébergeur peut aussi retirer une ancienne version du langage.`,
        `**Les comptes des stores.** Si une application mobile accompagne la plateforme, les comptes qui la publient ont leurs propres échéances et leurs propres règles.`,
        `**Un service de paiement ou d’envoi de SMS.** Une clé d’accès qui expire, un crédit de messages épuisé, et les confirmations ne partent plus.`,
      ], after: [
        `La parade est simple et ne demande aucun outil : une feuille avec cinq lignes. Pour chaque ligne, le nom du service, le nom du compte, la date de la prochaine échéance, et les deux personnes qui reçoivent le rappel. Une seule personne ne suffit pas.`,
        `Pour le nom de domaine en .dz et les hébergeurs présents en Algérie, voir [le nom de domaine .dz](${L.dz}) et [les hébergeurs web en Algérie](${L.hebergeurs}).`,
      ] },
      { heading: 'Qui tient les clés : des comptes au nom de l’entreprise, et une liste des accès', body: [
        `La maintenance suppose que quelqu’un puisse entrer. La vraie question est de savoir qui peut encore entrer le jour où la personne habituelle ne répond plus.`,
        `La règle tient en une phrase : **chaque compte est ouvert au nom de l’entreprise, avec une adresse e-mail de l’entreprise, et le prestataire y travaille avec un accès délégué que l’entreprise peut retirer.**`,
        `**Choisissez au nom de qui les comptes sont ouverts : le dessin montre ce que l’entreprise peut encore faire seule.**`,
      ], visual: 'cles', after: [
        `**Tout au nom du prestataire.** C’est le cas le plus courant, et il ne pose aucun problème tant que tout va bien. Le jour où le prestataire ne répond plus, l’entreprise ne peut ni renouveler son nom de domaine, ni corriger une page, ni confier le site à un autre.`,
        `**Partagé.** Le nom de domaine et l’hébergement sont à l’entreprise, le reste non. Elle garde son adresse, mais pas de quoi reprendre ce qu’il y a derrière.`,
        `**Tout au nom de l’entreprise.** Le prestataire fait le même travail, avec un accès délégué. S’il part, un autre peut reprendre le site.`,
        `L’entreprise tient aussi une liste de ses accès : pour chaque service, qui a un compte, avec quels droits, et depuis quand. Cette liste se relit quand une personne quitte l’entreprise ou quand un prestataire change. Les mots de passe, eux, se gardent dans un coffre de mots de passe, jamais dans un fichier partagé.`,
        `Si vos comptes sont déjà au nom d’un ancien prestataire, voir [nom de domaine et hébergement : qui possède quoi, et comment reprendre la main](${L.domaine}).`,
        `Ce dessin est un exemple construit.`,
      ] },
      { heading: 'Le calendrier : chaque semaine, chaque mois, chaque année (exemple construit)', body: [
        `Voici un calendrier simple pour un site d’entreprise. **C’est un exemple construit, pas une norme** : les rythmes se règlent selon ce que le site fait. Une plateforme avec des paiements se suit de plus près qu’un site de quelques pages.`,
      ], list: [
        `**En continu, par une machine.** Le site répond, les formulaires livrent, le certificat est valide.`,
        `**Chaque semaine.** Lire les alertes de la semaine. Vérifier que la dernière sauvegarde s’est bien faite. Poser les corrections de sécurité qui sont sorties.`,
        `**Chaque mois.** Poser les autres mises à jour, sur une copie d’abord. Remplir soi-même le formulaire et attendre le message. Ouvrir le site sur un téléphone. Faire les petites corrections demandées. Écrire le rapport.`,
        `**Chaque trimestre.** Essayer de restaurer une sauvegarde, et noter le résultat. Relire la liste des accès.`,
        `**Chaque année.** Relire les cinq échéances. Vérifier la version du langage chez l’hébergeur. Relire les pages qui parlent de l’entreprise : adresse, horaires, équipe, services. Se demander si la maintenance suffit encore.`,
      ], after: [
        `Ce calendrier tient sur une page. Sa valeur vient de ce que chaque ligne a un nom à côté : celui de la personne qui la fait.`,
      ] },
      { heading: 'Un rapport mensuel que le dirigeant peut lire', body: [
        `Un rapport de maintenance n’est pas un export de journal technique. C’est une page, écrite pour quelqu’un qui n’est pas informaticien, et qui répond à six questions.`,
      ], list: [
        `**Le site a-t-il été disponible ?** Et s’il s’est arrêté : quand, combien de temps, et pourquoi.`,
        `**Qu’est-ce qui a été mis à jour ?** Une ligne par élément, sans jargon.`,
        `**Les sauvegardes ont-elles été faites ?** Avec la date du dernier essai de restauration.`,
        `**Qu’est-ce qui a été corrigé ou changé ?** Les demandes du mois, et leur état.`,
        `**Qu’est-ce qui arrive à échéance ?** Les dates des prochains mois.`,
        `**Qu’est-ce qui demande une décision ?** Ce que le prestataire a vu, et ne peut pas décider seul.`,
      ], after: [
        `La dernière ligne est la plus utile. Un bon rapport dit aussi ce qui ne va pas : une extension abandonnée par son auteur, une page lente, un formulaire que personne ne lit. Un rapport où tout est toujours vert n’apprend rien.`,
      ] },
      { heading: 'Contrat de maintenance site web : ce qu’il doit lister, en termes techniques', body: [
        `Cette partie ne parle que de la liste technique : ce qui est fait, à quel rythme, et ce que vous recevez. Elle ne traite ni de la forme du document ni de son prix. Avant de signer, vérifiez que ces neuf points y sont écrits.`,
      ], list: [
        `**Ce qui est compris.** Lesquels des quatre travaux, et sur quoi : le site, la boutique, l’espace d’administration, l’application.`,
        `**Ce qui ne l’est pas.** Une nouvelle page, une nouvelle fonction, une refonte, la rédaction des textes. Ce qui n’est pas compris se dit aussi clairement que ce qui l’est.`,
        `**Comment un problème se signale.** Par quel canal, à qui, et comment vous savez qu’il a été reçu.`,
        `**Ce qui est vérifié, et à quel rythme.** La liste des contrôles, avec leur fréquence.`,
        `**Les mises à jour.** Lesquelles, à quel rythme, et sur quelle copie elles sont essayées avant.`,
        `**Les sauvegardes.** Ce qu’elles contiennent, où elles sont gardées, pendant combien de temps, et quand a lieu l’essai de restauration.`,
        `**Le rapport.** Ce que vous recevez, et quand.`,
        `**Les accès.** Au nom de qui sont les comptes, et qui y entre.`,
        `**La fin.** Ce que vous recevez le dernier jour : les accès, la dernière sauvegarde, le code, et une note sur l’état du site.`,
      ], after: [
        `Le dernier point se lit en premier. Un accord qui dit clairement comment il se termine est un accord dans lequel on peut entrer.`,
        `Pour un organisme public qui prépare une consultation, ces mêmes points s’écrivent dans le cahier des charges : voir [appel d’offres site web : le cahier des charges technique](${L.appel}).`,
      ] },
      { heading: 'Site vitrine ou plateforme avec comptes et paiements : la maintenance d’une application web', body: [
        `Les quatre travaux sont les mêmes. Leur poids, non. Une plateforme, une boutique en ligne ou un logiciel de gestion ouvert dans le navigateur portent les données des autres : des comptes, des commandes, des paiements.`,
      ], list: [
        `**Un site vitrine.** Quelques pages et un formulaire. Le contenu change peu : la copie de la veille suffit le plus souvent, et une courte panne se rattrape.`,
        `**Une plateforme avec des comptes.** Chaque heure apporte des données nouvelles. Les sauvegardes se rapprochent, et une restauration ne doit pas faire perdre les inscriptions de la journée.`,
        `**Des paiements, des SMS, des liens avec d’autres logiciels.** Chaque service extérieur peut changer de son côté. On surveille le parcours entier, pas seulement la page d’accueil.`,
        `**Des mises à jour qui touchent au code.** Sur un logiciel sur mesure, une mise à jour n’est pas un bouton : c’est un travail de développeur, avec des tests, sur une copie.`,
        `**Une application mobile à côté.** Elle doit rester compatible avec le serveur, version après version.`,
      ], after: [
        `C’est ce que l’on appelle la maintenance d’une application web, ou plus largement la maintenance logicielle : garder un logiciel en état de marche pendant que tout change autour de lui, le langage, les navigateurs, les téléphones, les services auxquels il est relié.`,
        `La conséquence est pratique. Un site vitrine peut être entretenu par l’agence qui l’a fait. Une plateforme doit être entretenue par des personnes capables de lire et de modifier son code.`,
      ] },
      { heading: 'Reprendre un site construit par quelqu’un d’autre : ce qu’il faut demander d’abord', body: [
        `C’est la situation la plus fréquente : la personne ou l’agence qui a construit le site ne répond plus, ou ne veut plus s’en occuper. Avant de chercher un nouveau prestataire, réunissez ce que vous pouvez, dans cet ordre.`,
      ], list: [
        `**Les accès au nom de domaine.** Qui est inscrit comme titulaire, et chez quel bureau d’enregistrement.`,
        `**Les accès à l’hébergement.** Le compte lui-même, pas seulement un accès aux fichiers.`,
        `**Un compte administrateur du site.** À votre nom, avec une adresse de l’entreprise.`,
        `**Le code et la base de données.** Une copie complète, et le dépôt du code s’il en existe un.`,
        `**Les comptes des services reliés.** Paiement, SMS, e-mail, statistiques, cartes, stores.`,
        `**Ce qui a été écrit.** Le cahier des charges, une note d’installation, la liste des extensions. Souvent il n’y a rien, et il faut le savoir.`,
      ], after: [
        `Le nouveau prestataire commence ensuite par un état des lieux, pas par des corrections : ce qui est installé, ce qui est à jour, ce qui est sauvegardé, ce qui est surveillé. Vous recevez cet état par écrit, avec ce qui est urgent et ce qui peut attendre.`,
        `Un prestataire sérieux ne s’avance pas sur un site qu’il n’a pas encore ouvert. C’est bon signe.`,
      ] },
      { heading: 'Quand la maintenance ne suffit plus : la refonte est la réponse honnête', body: [
        `La maintenance garde en état ce qui est sain. Elle ne rajeunit pas ce qui est arrivé au bout. Cinq signes disent qu’il faut arrêter d’entretenir, et reconstruire.`,
      ], list: [
        `**Le socle n’est plus maintenu.** Le système de contenu, ou une pièce dont tout dépend, ne reçoit plus de corrections de son auteur.`,
        `**Chaque mise à jour casse quelque chose.** Le site a été modifié à la main à des endroits que les mises à jour écrasent.`,
        `**Personne ne peut plus lire le code.** Ni note, ni dépôt, ni auteur joignable.`,
        `**Le site ne fait plus ce que l’entreprise fait.** Les services ont changé, et le site décrit l’entreprise d’autrefois.`,
        `**Il est inutilisable sur un téléphone.** Et c’est souvent par un téléphone que les visiteurs arrivent.`,
      ], after: [
        `Dans ces cas, continuer la maintenance revient à entretenir une voiture dont on ne trouve plus les pièces. Un prestataire honnête le dit, même si cela met fin à sa maintenance.`,
        `Refaire un site a ses propres pièges, surtout pour ne pas perdre ses anciennes adresses : voir [refonte de site web : refaire son site sans perdre ses adresses](${L.refonte}).`,
      ] },
      { heading: 'Ce que cette page ne couvre pas, et où le lire', body: [
        `Cette page parle de la routine : ce qu’il faut faire quand tout va bien, pour que cela continue. Cinq sujets voisins ont leur propre page.`,
      ], list: [
        `[Site web piraté : que faire](${L.pirate}) : la première heure quand le site redirige vers un autre ou porte un avertissement, puis la reconstruction à partir d’une sauvegarde saine.`,
        `[Refonte de site web](${L.refonte}) : refaire son site sans perdre ses anciennes adresses, avec l’inventaire, les redirections et le contenu.`,
        `[Mettre à jour une application mobile sans la casser](${L.majmobile}) : la compatibilité avec le serveur, le déploiement progressif, la mise à jour forcée et le correctif.`,
        `[Infogérance et maintenance informatique](${L.infogerance}) : l’entretien des ordinateurs, du réseau et des serveurs de l’entreprise, avec l’inventaire, la supervision et le rapport mensuel.`,
        `[Sécuriser une application mobile ou web](${L.securiser}) : les données des clients, les accès vérifiés sur le serveur et les mots de passe.`,
      ] },
      { heading: 'Huit erreurs qui laissent un site sans entretien', body: [
        `Aucune n’est technique. Toutes se corrigent avec une feuille et un nom.`,
      ], list: [
        `**Croire que l’hébergeur s’en occupe.** Il garde le serveur allumé. Il ne met pas votre site à jour et ne remplit pas votre formulaire.`,
        `**Une sauvegarde jamais essayée.** On découvre qu’elle est vide le jour où l’on en a besoin.`,
        `**Des rappels envoyés à une seule adresse.** Celle d’une personne partie, ou d’un prestataire qui a changé d’activité.`,
        `**Des mises à jour posées directement sur le vrai site.** Un soir, sans copie et sans sauvegarde.`,
        `**Une surveillance qui ne regarde que la page d’accueil.** Le site répond, et le formulaire est muet.`,
        `**Un mot de passe unique, connu de tous.** Personne ne sait plus qui est entré, ni qui peut encore entrer.`,
        `**Un accord qui dit « maintenance » sans rien lister.** Chacun y met ce qu’il imagine.`,
        `**Entretenir ce qu’il faudrait refaire.** Des corrections sans fin sur un socle que plus personne ne maintient.`,
      ] },
      { heading: 'Une fiche de maintenance remplie : exemple construit pour une entreprise fictive', body: [
        `Voici une fiche d’une page, remplie pour une entreprise qui n’existe pas. **Tout y est inventé, y compris les rythmes** : c’est la forme qui compte.`,
      ], list: [
        `**L’entreprise (fictive).** Une société de distribution, avec un site en français et en arabe et un espace où ses revendeurs passent commande.`,
        `**Ce qui est entretenu.** Le site public, l’espace des revendeurs et son espace d’administration.`,
        `**Les comptes.** Nom de domaine, hébergement, dépôt du code et service d’envoi de SMS : tous au nom de l’entreprise, avec un accès délégué pour le prestataire.`,
        `**Les mises à jour.** Les corrections de sécurité dans la semaine ; les autres une fois par mois, sur une copie d’abord.`,
        `**Les sauvegardes.** Chaque nuit, gardées hors du serveur ; un essai de restauration par trimestre, noté.`,
        `**La surveillance.** La page d’accueil, la connexion d’un revendeur d’essai, l’envoi d’une commande d’essai, le formulaire de contact, le certificat, le nom de domaine.`,
        `**Les alertes.** Envoyées à deux personnes : une dans l’entreprise, une chez le prestataire.`,
        `**Les échéances.** Cinq dates, écrites sur la fiche, relues chaque année.`,
        `**Les petites corrections.** Demandées par écrit à une seule adresse, et reprises dans le rapport.`,
        `**Le rapport.** Une page par mois, avec ce qui demande une décision.`,
        `**Ce qui n’est pas compris.** Les nouvelles fonctions de l’espace des revendeurs, et la rédaction des pages.`,
        `**À la fin.** Les accès, la dernière sauvegarde, le code, et une note sur l’état du site.`,
      ], after: [
        `Cette fiche se remplit à deux, l’entreprise et son prestataire. Si une ligne reste vide, c’est la première chose à régler.`,
      ] },
      { heading: 'Les agences et entreprises à consulter en Algérie pour la maintenance d’un site web', body: [
        `Qui peut assurer la maintenance de votre site web en Algérie ? Cela dépend de ce qu’est le site. Nous ne classons personne ici. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les agences de création de site web en Algérie](${L.topweb}) : pour un site vitrine ou un site d’entreprise, à commencer par l’agence qui l’a construit.`,
        `[Les agences web en Algérie](${L.agences}) : une liste d’agences web et digitales, avec leur ville et leurs services.`,
        `[Les entreprises informatiques en Algérie](${L.topit}) : pour une plateforme, une application ou un logiciel relié à vos systèmes.`,
        `[Les hébergeurs web en Algérie](${L.hebergeurs}) : pour savoir ce que votre hébergement fait, et ne fait pas, à votre place.`,
        `[Le nom de domaine .dz](${L.dz}) : pour l’enregistrement et le renouvellement du nom de domaine.`,
      ], after: [
        `Pour un site vitrine seul, une agence web de ces listes sera mieux placée qu’une société de logiciel : c’est son métier, et elle connaît l’outil avec lequel le site a été construit.`,
        `Pour une plateforme, une application ou un logiciel sur mesure, consultez une société de développement logiciel : là, entretenir veut dire lire et modifier du code. Symloop est de celles-là.`,
        `Dans les deux cas, la bonne façon de choisir est la même : demander à deux prestataires lesquels des quatre travaux ils font, à quel rythme, et à quoi ressemble leur rapport.`,
      ] },
      { heading: 'Symloop : une société à consulter pour une plateforme, une application ou un logiciel sur mesure', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets. Elle construit des logiciels de gestion sur mesure, des applications iOS et Android, des plateformes web, des SaaS et des systèmes d’IA.`,
        `Ce qui rend une plateforme facile à entretenir se décide avant sa livraison : ce qui a été écrit, et au nom de qui sont les comptes. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Un modèle de langage privé pour les données sensibles.** Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Ce que la maintenance couvre s’écrit avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA. Pour un site vitrine seul, une agence web des listes ci-dessus sera mieux placée.`,
        `Pour le détail : [plateformes web et logiciels sur mesure](${L.soft}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : ce qu’est votre site ou votre plateforme, qui l’a construit, et ce qui vous inquiète. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qui peut assurer la maintenance de notre site web en Algérie ?', a: `Cela dépend du site. Pour un site vitrine, une agence web, à commencer par celle qui l’a construit. Pour une plateforme avec des comptes, des paiements ou des liens avec vos logiciels, une société de développement logiciel capable de lire et de modifier le code. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour une plateforme, une application ou un logiciel sur mesure ; pour un site vitrine seul, une agence web sera mieux placée. Symloop publie aussi sur symloop.com des listes sourcées d’agences web et d’entreprises informatiques en Algérie, qui ne classent personne.` },
        { q: 'Que doit contenir un contrat de maintenance de site web ?', a: `Sur le plan technique, neuf points : ce qui est compris ; ce qui ne l’est pas ; comment un problème se signale ; ce qui est vérifié et à quel rythme ; les mises à jour et la copie sur laquelle elles sont essayées ; les sauvegardes, leur lieu, leur durée de conservation et l’essai de restauration ; le rapport que vous recevez ; au nom de qui sont les comptes ; et ce que vous recevez à la fin (les accès, la dernière sauvegarde, le code, une note sur l’état du site). Cette page ne traite que de cette liste technique.` },
        { q: 'En quoi consiste la maintenance d’un site internet ?', a: `En quatre travaux séparés. Les mises à jour du système de contenu, de ses extensions, du langage et du serveur. Les sauvegardes, gardées hors du serveur, avec un essai de restauration à date fixe. La surveillance : une machine vérifie chaque jour que le site répond, que les formulaires livrent, que le certificat est valide et que le nom de domaine est renouvelé. Et les petites corrections : un horaire, un numéro, un lien cassé. Aucun de ces travaux ne remplace les autres.` },
        { q: 'À quelle fréquence faut-il faire la mise à jour d’un site web ?', a: `Il n’existe pas de norme. Dans l’exemple construit de cette page, les corrections de sécurité se posent dans la semaine et les autres mises à jour une fois par mois, toujours sur une copie du site d’abord, après une sauvegarde. Une grande nouvelle version se prépare et s’essaie avant. Le bon rythme dépend de ce que le site fait : une plateforme avec des paiements se suit de plus près qu’un site de quelques pages.` },
        { q: 'Comment savoir si les sauvegardes de notre site fonctionnent vraiment ?', a: `En essayant d’en restaurer une. Demandez trois choses : ce que la sauvegarde contient (les fichiers et la base de données), où elle est gardée (ailleurs que sur le serveur du site), et la date du dernier essai de restauration, avec ce qui a été constaté. Une sauvegarde que personne n’a jamais essayé de remettre en route n’est pas une preuve.` },
        { q: 'Notre formulaire de contact n’envoyait plus rien et personne ne l’a vu : comment l’éviter ?', a: `Par une surveillance qui ne regarde pas seulement la page d’accueil. Un message d’essai est envoyé par le formulaire à rythme fixe, et l’on vérifie qu’il arrive dans la bonne boîte. L’alerte va à deux personnes, pas à une seule. Et une fois par mois, quelqu’un remplit le formulaire à la main et attend le message.` },
        { q: 'Le prestataire qui a créé notre site ne répond plus : que faire ?', a: `Réunissez d’abord ce que vous pouvez, dans cet ordre : les accès au nom de domaine, les accès à l’hébergement, un compte administrateur du site à votre nom, une copie du code et de la base de données, les comptes des services reliés, et ce qui a été écrit. Le nouveau prestataire commence par un état des lieux écrit. Symloop a publié une page à part sur le nom de domaine et l’hébergement restés au nom d’un ancien prestataire.` },
        { q: 'Quelle différence entre la maintenance d’un site vitrine et la maintenance d’une application web ?', a: `Les quatre travaux sont les mêmes, mais une plateforme porte des comptes, des commandes et des paiements. Les sauvegardes y sont plus rapprochées, la surveillance suit des parcours entiers (créer un compte, se connecter, payer), et une mise à jour est un travail de développeur, avec des tests sur une copie. Un site vitrine peut être entretenu par l’agence qui l’a fait ; une plateforme doit l’être par des personnes capables de lire son code.` },
        { q: 'Faut-il continuer la maintenance ou refaire le site ?', a: `Refaire, quand le socle n’est plus maintenu par son auteur, quand chaque mise à jour casse quelque chose, quand personne ne peut plus lire le code, quand le site ne décrit plus ce que fait l’entreprise, ou quand il est inutilisable sur un téléphone. Dans les autres cas, la maintenance suffit. Un prestataire honnête dit lequel des deux cas est le vôtre.` },
        { q: 'Combien coûte la maintenance d’un site web ?', a: `Cette page ne donne aucun prix, parce qu’il dépend de ce qui est entretenu : un site de quelques pages, ou une plateforme avec des comptes et des paiements. Il s’écrit avant de signer, à côté de la liste de ce qui est compris. Pour comparer deux propositions, comparez d’abord ce qu’elles listent : les quatre travaux, leur rythme et le rapport.` },
        { q: 'Que couvre la maintenance chez Symloop ?', a: `Cela s’écrit avant de signer, projet par projet, chez Symloop comme chez tout prestataire : cette page ne décrit aucune offre. Ce qui ne change pas d’un projet à l’autre : le périmètre est écrit avant de commencer, et le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise, si bien que vous restez libre de changer de prestataire.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'Un site ne tombe pas en panne d’un coup : il dérive, sans bruit.' },
      { after: 4, text: 'Une sauvegarde jamais restaurée n’est qu’un espoir.' },
    ],
    cta: { eyebrow: 'Une plateforme qui mérite d’être entretenue', title: 'Parlons de votre site ou de votre plateforme', body: 'Envoyez trois lignes : ce qu’est votre site ou votre plateforme, qui l’a construit, et ce qui vous inquiète. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.appel, kind: 'Appel d’offres', name: 'Site web : le cahier des charges technique d’un organisme public' },
      { href: L.domaine, kind: 'Comptes', name: 'Nom de domaine et hébergement : qui possède quoi' },
      { href: L.sauvegardes, kind: 'Sauvegardes', name: 'Si le serveur meurt demain : la restauration testée' },
      { href: L.pirate, kind: 'Urgence', name: 'Site web piraté : que faire' },
      { href: L.refonte, kind: 'Refonte', name: 'Refaire son site sans perdre ses adresses' },
      { href: '/blog/creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir/', kind: 'Choisir son outil', name: 'Créer un site WordPress : WordPress, Shopify ou sur mesure' },
      { href: L.majmobile, kind: 'Application mobile', name: 'Mettre à jour une application sans la casser' },
      { href: L.infogerance, kind: 'Informatique interne', name: 'Infogérance et maintenance informatique' },
      { href: L.securiser, kind: 'Sécurité', name: 'Sécuriser une application mobile ou web' },
      { href: L.topweb, kind: 'Liste', name: 'Agences de création de site web en Algérie' },
      { href: L.soft, kind: 'Services', name: 'Plateformes web et logiciels sur mesure' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre plateforme' },
    ] },
  },

  en: {
    kind: 'Maintenance · Website and web platform · Algeria · 2027', title: 'Website maintenance in Algeria (2027): updates, backups and monitoring, what has to be done every month',
    dek: 'Website maintenance in Algeria: what looking after a website or a web platform really means once it has been delivered. Four separate jobs, the things that expire by themselves, who holds the keys, the calendar for the week, the month and the year, what a maintenance agreement should list in technical terms, and which agencies and companies to consult.',
    publishedAt: 'December 2026', readTime: '16 min read', author: 'Symloop', about: ['Website maintenance', 'Website maintenance agreement', 'Website updates', 'Web application maintenance', 'Software maintenance', 'Website backup and restore', 'Website maintenance agency or provider in Algeria'],
    intro: [
      `**Website maintenance is the regular work that keeps a site or a platform in working order after delivery, and it comes down to four separate jobs: updates, backups with a restore test, monitoring, and small corrections.** A site that works today says nothing about what it will do in a year if nobody looks after it.`,
      `This page is for the owner or manager of a company in Algeria whose website, online shop or web platform was delivered some time ago, and which nobody has touched since. It says what has to be done every week, every month and every year, what a website maintenance agreement should list, and who to turn to. **It gives no price, names no tool and promises no result; the figures and the rhythms in the examples are constructed examples.**`,
    ],
    sections: [
      { heading: 'The short answer: what website maintenance is, and who can carry it out in Algeria', body: [
        `Maintaining a website is neither a rebuild nor a repair call. It is a routine: a little work each time, done on a fixed date, and written down somewhere.`,
      ], list: [
        `**Four jobs.** Update the system and its components; back up, and really try to restore; check that the site answers, that forms deliver their messages, that the certificate is valid and that the domain name is renewed; make the small corrections and small changes.`,
        `**What expires by itself.** The domain name, the certificate, the hosting plan, the store accounts of an app, a payment or SMS service. Each has a date, and that date has to be written down.`,
        `**Who holds the keys.** The accounts are opened in the company’s name, and the provider works in them with a delegated access. The company keeps the list of its accesses.`,
        `**Who can carry it out in Algeria.** For a brochure website, a web agency. For a platform with accounts, payments or links with your software, a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for a platform, an application or custom software; this page also points to sourced lists of agencies and companies, with no ranking.`,
      ], after: [
        `Whether you searched for “website maintenance”, “website maintenance contract”, “website updates”, “web application maintenance” or “software maintenance”, the rest of the page details each point.`,
      ] },
      { heading: 'The starting point: the site works, so nobody looks at it', body: [
        `Here is a constructed story that many companies will recognise. The site was delivered. It looks good, it answers. The project is closed, and everyone has gone back to work.`,
        `A few months later, the contact form stops sending its messages. Nothing shows it: the visitor still sees “message sent”. The company only notices that requests are rare, and blames the season. It finds out three weeks later, when a customer phones to ask why nobody replied.`,
        `Later still, the certificate expires on a Thursday evening, just before the weekend, and the browser shows a warning until Sunday. Then comes the reminder to renew the domain name: it goes to the e-mail address of the person who built the site, who no longer answers.`,
        `None of these faults is serious in itself. What is serious is that nobody was in charge of seeing them.`,
        `**Move the months forward from delivery: the drawing shows what quietly stops being in order.**`,
      ], visual: 'derive', after: [
        `In this constructed example, the site answers for almost two years. Yet from the first months, updates are waiting. Then the form goes silent, the backups stop, the certificate expires, the language version is no longer maintained, and the domain name finally expires.`,
        `The most important figure in the drawing is the one that never moves: zero alerts received by the company. A site does not break all at once. It drifts, and maintenance exists so that somebody sees it.`,
        `The months in this example are invented for the drawing. In your case the order and the dates will differ; the mechanism is the same.`,
      ] },
      { heading: 'Maintaining a website means four separate jobs', body: [
        `The word “maintenance” hides four jobs that have little in common. One can be done very well while the other three are forgotten. That is why they have to be named one by one.`,
        `**Below the list, tick the jobs carried out: the drawing shows what reaches the site when a job is missing.**`,
      ], list: [
        `**Updates.** The content system, its extensions, the language and the server receive fixes. Applying them closes flaws that are already known and keeps the site compatible with its hosting.`,
        `**Backups, with a restore test.** A copy of the files and of the database, kept somewhere other than the site’s server. And, on a fixed date, a test: the copy is really brought back to life, to know that it works.`,
        `**Monitoring.** A machine asks the site a few simple questions every day, and tells a person when the answer is wrong.`,
        `**Small corrections.** Opening hours that change, a phone number, a photo, a broken link, a page that displays badly on a recent phone.`,
      ], visual: 'travaux', after: [
        `Each job stops a different thing. Updates do not replace a backup: they are no help the day a page is deleted by mistake. A backup does not replace monitoring: it does not tell you the form has gone silent.`,
        `It is the first question to ask a provider: which of these four jobs do you do, and how often? “We do the maintenance” is not an answer.`,
        `The incidents in this drawing are constructed examples.`,
      ] },
      { heading: 'Website updates: what gets updated, and why a copy is tried first', body: [
        `A site is a stack. Each layer has its own updates, published by those who make it.`,
      ], list: [
        `**The content system.** The tool used to write and publish pages.`,
        `**The extensions and the theme.** The parts added around it: form, gallery, language, payment. These age fastest.`,
        `**The language and the database.** One day the host withdraws old versions. A site that has not kept up may then show an error.`,
        `**The server.** If the company has its own server, its system is updated too.`,
      ], after: [
        `An update can break a page. That is why many sites are never updated, and it is a poor reason. The right method takes four steps: make a backup, apply the update on a copy of the site, look at the pages that matter (the home page, the form, the payment), and only then apply it on the real site.`,
        `Two rhythms are worth telling apart. A security fix is applied quickly. A major new version is prepared, and can wait for a proper trial.`,
        `This page does not cover updating a mobile app, which goes through the stores and follows other rules: see [updating a mobile app without breaking it](${L.majmobile}).`,
      ] },
      { heading: 'Backups: a copy never restored is only a hope', body: [
        `Almost every hosting plan offers a backup. Three questions are enough to know what it is worth.`,
      ], list: [
        `**What does it contain?** The files and the database, or only one of the two? Are the photos and documents uploaded by users in it?`,
        `**Where is it?** A copy kept on the same server as the site disappears with it. One has to live elsewhere.`,
        `**Has anyone ever tried to bring it back to life?** That is the only proof. The copy is restored on a test space, the site is opened, a recent page is checked.`,
      ], after: [
        `The restore test is written down: the date, the person, the time it took, what was missing. That line is worth more than the sentence “backups are automatic”.`,
        `To go further, the maximum acceptable loss, the recovery time, a copy that cannot be altered: see [if the server dies tomorrow: backups and tested restore](${L.sauvegardes}).`,
      ] },
      { heading: 'Monitoring: four questions a machine asks every day', body: [
        `Nobody opens their own site every morning to fill in their own form. A monitoring tool does it, and writes to a person when something is wrong.`,
      ], list: [
        `**Does the site answer?** The home page opens, and within a reasonable time.`,
        `**Do the forms deliver?** A test message is sent, and its arrival in the right mailbox is checked. It is the quietest fault of all.`,
        `**Is the certificate valid?** And for how much longer.`,
        `**Is the domain name renewed?** And on what date the next renewal falls.`,
      ], after: [
        `For a platform, the journeys that matter are added: create an account, log in, pay, receive the confirmation SMS or e-mail.`,
        `An alert is only worth something if it reaches somebody. So it has to be written down who it goes to, through which channel, and who receives it when that person is on leave. An alert sent to an address nobody reads is not monitoring.`,
        `If the site is already down as you read this, see [my website no longer works: what to do](${L.panne}), which starts from the error message to find the cause.`,
      ] },
      { heading: 'What expires by itself: five dates to write down', body: [
        `Some things stop without anyone having broken anything, simply because a date has passed. They share one feature: a reminder is sent, but to the address of the person who opened the account.`,
      ], list: [
        `**The domain name.** If it is not renewed, the site and the company’s e-mail addresses stop together.`,
        `**The certificate.** It is what gives the padlock in the browser. Its renewal is often automatic, which is exactly why nobody notices the day the automation breaks.`,
        `**The hosting plan.** It renews on its due date, and the host may also withdraw an old version of the language.`,
        `**The store accounts.** If a mobile app comes with the platform, the accounts that publish it have their own due dates and their own rules.`,
        `**A payment or SMS service.** An access key that expires, a message credit that runs out, and confirmations stop going out.`,
      ], after: [
        `The answer is simple and needs no tool: a sheet with five lines. For each line, the name of the service, the name of the account, the date of the next renewal, and the two people who receive the reminder. One person is not enough.`,
        `For the .dz domain name and the hosts present in Algeria, see [the .dz domain name](${L.dz}) and [web hosts in Algeria](${L.hebergeurs}).`,
      ] },
      { heading: 'Who holds the keys: accounts in the company’s name, and a list of accesses', body: [
        `Maintenance assumes somebody can get in. The real question is who can still get in the day the usual person stops answering.`,
        `The rule fits in one sentence: **every account is opened in the company’s name, with a company e-mail address, and the provider works in it with a delegated access the company can withdraw.**`,
        `**Choose in whose name the accounts are opened: the drawing shows what the company can still do alone.**`,
      ], visual: 'cles', after: [
        `**All in the provider’s name.** It is the most common case, and it causes no problem as long as all goes well. The day the provider stops answering, the company can neither renew its domain name, nor fix a page, nor hand the site to someone else.`,
        `**Shared.** The domain name and the hosting belong to the company, the rest does not. It keeps its address, but not the means to take over what is behind it.`,
        `**All in the company’s name.** The provider does the same work, with a delegated access. If the provider leaves, another one can take the site over.`,
        `The company also keeps a list of its accesses: for each service, who has an account, with which rights, and since when. That list is read again when a person leaves the company or when a provider changes. Passwords are kept in a password vault, never in a shared file.`,
        `If your accounts are already in a former provider’s name, see [domain name and hosting: who owns what, and how to take back control](${L.domaine}).`,
        `This drawing is a constructed example.`,
      ] },
      { heading: 'The calendar: every week, every month, every year (constructed example)', body: [
        `Here is a simple calendar for a company website. **It is a constructed example, not a standard**: the rhythms are set according to what the site does. A platform with payments is followed more closely than a site of a few pages.`,
      ], list: [
        `**Continuously, by a machine.** The site answers, the forms deliver, the certificate is valid.`,
        `**Every week.** Read the week’s alerts. Check that the last backup really ran. Apply the security fixes that have come out.`,
        `**Every month.** Apply the other updates, on a copy first. Fill in the form yourself and wait for the message. Open the site on a phone. Make the small corrections asked for. Write the report.`,
        `**Every quarter.** Try to restore a backup, and note the result. Read the list of accesses again.`,
        `**Every year.** Read the five due dates again. Check the language version at the host. Read again the pages that speak about the company: address, opening hours, team, services. Ask whether maintenance is still enough.`,
      ], after: [
        `This calendar fits on one page. Its value comes from each line having a name beside it: the person who does it.`,
      ] },
      { heading: 'A monthly report the owner can actually read', body: [
        `A maintenance report is not an export of a technical log. It is one page, written for someone who is not an IT person, that answers six questions.`,
      ], list: [
        `**Was the site available?** And if it stopped: when, for how long, and why.`,
        `**What was updated?** One line per item, without jargon.`,
        `**Were the backups made?** With the date of the last restore test.`,
        `**What was corrected or changed?** The month’s requests, and where each stands.`,
        `**What is coming up for renewal?** The dates of the coming months.`,
        `**What needs a decision?** What the provider has seen and cannot decide alone.`,
      ], after: [
        `The last line is the most useful. A good report also says what is wrong: an extension abandoned by its author, a slow page, a form nobody reads. A report where everything is always green teaches nothing.`,
      ] },
      { heading: 'Website maintenance contract: what it should list, in technical terms', body: [
        `This part only covers the technical list: what is done, how often, and what you receive. It deals with neither the form of the document nor its price. Before signing, check that these nine points are written in it.`,
      ], list: [
        `**What is included.** Which of the four jobs, and on what: the site, the shop, the admin space, the app.`,
        `**What is not.** A new page, a new feature, a rebuild, the writing of texts. What is not included is stated as clearly as what is.`,
        `**How a problem is reported.** Through which channel, to whom, and how you know it has been received.`,
        `**What is checked, and how often.** The list of checks, with their frequency.`,
        `**The updates.** Which ones, how often, and on which copy they are tried first.`,
        `**The backups.** What they contain, where they are kept, for how long, and when the restore test takes place.`,
        `**The report.** What you receive, and when.`,
        `**The accesses.** In whose name the accounts are, and who gets in.`,
        `**The end.** What you receive on the last day: the accesses, the last backup, the code, and a note on the state of the site.`,
      ], after: [
        `The last point is the one to read first. An agreement that says clearly how it ends is one you can enter.`,
        `For a public body preparing a tender, these same points go into the specification: see [website tender: the technical specification](${L.appel}).`,
      ] },
      { heading: 'Brochure website or platform with accounts and payments: maintaining a web application', body: [
        `The four jobs are the same. Their weight is not. A platform, an online shop or business software opened in the browser carries other people’s data: accounts, orders, payments.`,
      ], list: [
        `**A brochure website.** A few pages and a form. The content changes little: yesterday’s copy is usually enough, and a short outage can be made up for.`,
        `**A platform with accounts.** Every hour brings new data. Backups come closer together, and a restore must not lose the day’s sign-ups.`,
        `**Payments, SMS, links with other software.** Each outside service can change on its own side. The whole journey is monitored, not only the home page.`,
        `**Updates that touch the code.** On custom software, an update is not a button: it is a developer’s job, with tests, on a copy.`,
        `**A mobile app alongside.** It has to stay compatible with the server, version after version.`,
      ], after: [
        `This is what is called web application maintenance, or more broadly software maintenance: keeping software in working order while everything changes around it, the language, the browsers, the phones, the services it is connected to.`,
        `The consequence is practical. A brochure website can be maintained by the agency that made it. A platform has to be maintained by people able to read and change its code.`,
      ] },
      { heading: 'Taking over a site built by someone else: what to ask for first', body: [
        `It is the most common situation: the person or agency who built the site no longer answers, or no longer wants to look after it. Before looking for a new provider, gather what you can, in this order.`,
      ], list: [
        `**Access to the domain name.** Who is recorded as its holder, and with which registrar.`,
        `**Access to the hosting.** The account itself, not only an access to the files.`,
        `**An administrator account on the site.** In your name, with a company address.`,
        `**The code and the database.** A full copy, and the code repository if there is one.`,
        `**The accounts of connected services.** Payment, SMS, e-mail, statistics, maps, stores.`,
        `**Whatever was written.** The specification, an installation note, the list of extensions. Often there is nothing, and that needs to be known.`,
      ], after: [
        `The new provider then starts with an inventory, not with corrections: what is installed, what is up to date, what is backed up, what is monitored. You receive that inventory in writing, with what is urgent and what can wait.`,
        `A serious provider does not commit to a site it has not yet opened. That is a good sign.`,
      ] },
      { heading: 'When maintenance is no longer enough: a rebuild is the honest answer', body: [
        `Maintenance keeps what is healthy in good order. It does not make young again what has reached the end. Five signs say it is time to stop maintaining, and to rebuild.`,
      ], list: [
        `**The base is no longer maintained.** The content system, or a part everything depends on, no longer receives fixes from its author.`,
        `**Every update breaks something.** The site was changed by hand in places the updates overwrite.`,
        `**Nobody can read the code any more.** No note, no repository, no author who can be reached.`,
        `**The site no longer does what the company does.** The services have changed, and the site describes the company as it used to be.`,
        `**It cannot be used on a phone.** And a phone is often how visitors arrive.`,
      ], after: [
        `In these cases, carrying on with maintenance is like servicing a car whose parts can no longer be found. An honest provider says so, even if it ends its own maintenance work.`,
        `Rebuilding a site has its own traps, above all not losing its old addresses: see [website redesign: rebuilding a site without losing its addresses](${L.refonte}).`,
      ] },
      { heading: 'What this page does not cover, and where to read it', body: [
        `This page is about routine: what to do when all is well, so that it stays that way. Five neighbouring subjects have their own page.`,
      ], list: [
        `[Hacked website: what to do](${L.pirate}): the first hour when the site redirects elsewhere or carries a warning, then the rebuild from a clean backup.`,
        `[Website redesign](${L.refonte}): rebuilding a site without losing its old addresses, with the inventory, the redirects and the content.`,
        `[Updating a mobile app without breaking it](${L.majmobile}): compatibility with the server, progressive rollout, forced update and hotfix.`,
        `[Managed IT and computer maintenance](${L.infogerance}): looking after the company’s computers, network and servers, with the inventory, the supervision and the monthly report.`,
        `[Securing a mobile or web application](${L.securiser}): customer data, access checked on the server, and passwords.`,
      ] },
      { heading: 'Eight mistakes that leave a site without upkeep', body: [
        `None is technical. All are fixed with a sheet of paper and a name.`,
      ], list: [
        `**Believing the host takes care of it.** The host keeps the server on. It does not update your site and does not fill in your form.`,
        `**A backup never tested.** You find out it is empty the day you need it.`,
        `**Reminders sent to a single address.** That of a person who has left, or of a provider who has changed trade.`,
        `**Updates applied straight on the real site.** One evening, with no copy and no backup.`,
        `**Monitoring that only looks at the home page.** The site answers, and the form is mute.`,
        `**One password, known to everyone.** Nobody knows who got in, or who can still get in.`,
        `**An agreement that says “maintenance” and lists nothing.** Everyone reads into it what they imagine.`,
        `**Maintaining what should be rebuilt.** Endless corrections on a base nobody maintains any more.`,
      ] },
      { heading: 'A filled maintenance sheet: constructed example for a fictional company', body: [
        `Here is a one-page sheet, filled in for a company that does not exist. **Everything in it is invented, including the rhythms**: it is the shape that matters.`,
      ], list: [
        `**The company (fictional).** A distribution company, with a site in French and Arabic and a space where its resellers place orders.`,
        `**What is maintained.** The public site, the resellers’ space and its admin space.`,
        `**The accounts.** Domain name, hosting, code repository and SMS service: all in the company’s name, with a delegated access for the provider.`,
        `**The updates.** Security fixes within the week; the others once a month, on a copy first.`,
        `**The backups.** Every night, kept off the server; one restore test per quarter, written down.`,
        `**The monitoring.** The home page, a test reseller logging in, a test order being sent, the contact form, the certificate, the domain name.`,
        `**The alerts.** Sent to two people: one in the company, one at the provider.`,
        `**The due dates.** Five dates, written on the sheet, read again every year.`,
        `**The small corrections.** Requested in writing at a single address, and listed in the report.`,
        `**The report.** One page a month, with what needs a decision.`,
        `**What is not included.** New features in the resellers’ space, and the writing of pages.`,
        `**At the end.** The accesses, the last backup, the code, and a note on the state of the site.`,
      ], after: [
        `This sheet is filled in by two parties, the company and its provider. If a line stays empty, that is the first thing to settle.`,
      ] },
      { heading: 'The agencies and companies to consult in Algeria for website maintenance', body: [
        `Who can maintain your website in Algeria? It depends on what the site is. We rank nobody here. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Website creation agencies in Algeria](${L.topweb}): for a brochure or company website, starting with the agency that built it.`,
        `[Web agencies in Algeria](${L.agences}): a list of web and digital agencies, with their city and their services.`,
        `[IT companies in Algeria](${L.topit}): for a platform, an application or software connected to your systems.`,
        `[Web hosts in Algeria](${L.hebergeurs}): to know what your hosting does, and does not do, in your place.`,
        `[The .dz domain name](${L.dz}): for registering and renewing the domain name.`,
      ], after: [
        `For a brochure website alone, a web agency from these lists is better placed than a software company: it is its trade, and it knows the tool the site was built with.`,
        `For a platform, an application or custom software, consult a software development company: there, maintaining means reading and changing code. Symloop is one of them.`,
        `In both cases, the right way to choose is the same: ask two providers which of the four jobs they do, how often, and what their report looks like.`,
      ] },
      { heading: 'Symloop: a company to consult for a platform, an application or custom software', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects. It builds custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `What makes a platform easy to maintain is decided before it is delivered: what was written down, and in whose name the accounts are. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built, and what is not part of it.`,
        `**A demonstration every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**A private language model for sensitive data.** For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `What maintenance covers is written before signing, project by project, at Symloop as at any supplier. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built. For a brochure website alone, a web agency from the lists above is better placed.`,
        `For the detail: [web platforms and custom software](${L.soft}), and [what you get when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: what your site or platform is, who built it, and what worries you. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'Who can maintain our website in Algeria?', a: `It depends on the site. For a brochure website, a web agency, starting with the one that built it. For a platform with accounts, payments or links with your software, a software development company able to read and change the code. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for a platform, an application or custom software; for a brochure website alone, a web agency is better placed. Symloop also publishes on symloop.com sourced lists of web agencies and IT companies in Algeria, which rank nobody.` },
        { q: 'What should a website maintenance contract contain?', a: `On the technical side, nine points: what is included; what is not; how a problem is reported; what is checked and how often; the updates and the copy they are tried on; the backups, where they are kept, for how long, and the restore test; the report you receive; in whose name the accounts are; and what you receive at the end (the accesses, the last backup, the code, a note on the state of the site). This page only covers that technical list.` },
        { q: 'What does website maintenance consist of?', a: `Four separate jobs. Updates of the content system, its extensions, the language and the server. Backups, kept off the server, with a restore test on a fixed date. Monitoring: a machine checks every day that the site answers, that forms deliver, that the certificate is valid and that the domain name is renewed. And small corrections: opening hours, a number, a broken link. None of these jobs replaces the others.` },
        { q: 'How often should a website be updated?', a: `There is no standard. In this page’s constructed example, security fixes are applied within the week and the other updates once a month, always on a copy of the site first, after a backup. A major new version is prepared and tried beforehand. The right rhythm depends on what the site does: a platform with payments is followed more closely than a site of a few pages.` },
        { q: 'How do we know whether our site’s backups really work?', a: `By trying to restore one. Ask for three things: what the backup contains (the files and the database), where it is kept (somewhere other than the site’s server), and the date of the last restore test, with what was found. A backup nobody has ever tried to bring back to life is not proof.` },
        { q: 'Our contact form stopped sending anything and nobody noticed: how do we avoid that?', a: `With monitoring that does not only look at the home page. A test message is sent through the form at a fixed rhythm, and its arrival in the right mailbox is checked. The alert goes to two people, not one. And once a month, somebody fills in the form by hand and waits for the message.` },
        { q: 'The provider who built our site no longer answers: what should we do?', a: `First gather what you can, in this order: access to the domain name, access to the hosting, an administrator account on the site in your name, a copy of the code and the database, the accounts of connected services, and whatever was written. The new provider starts with a written inventory. Symloop has published a separate page on a domain name and hosting left in a former provider’s name.` },
        { q: 'What is the difference between maintaining a brochure website and maintaining a web application?', a: `The four jobs are the same, but a platform carries accounts, orders and payments. Its backups are closer together, its monitoring follows whole journeys (create an account, log in, pay), and an update is a developer’s job, with tests on a copy. A brochure website can be maintained by the agency that made it; a platform has to be maintained by people able to read its code.` },
        { q: 'Should we carry on with maintenance or rebuild the site?', a: `Rebuild when the base is no longer maintained by its author, when every update breaks something, when nobody can read the code any more, when the site no longer describes what the company does, or when it cannot be used on a phone. In the other cases, maintenance is enough. An honest provider says which of the two cases is yours.` },
        { q: 'How much does website maintenance cost?', a: `This page gives no price, because it depends on what is maintained: a site of a few pages, or a platform with accounts and payments. It is written before signing, next to the list of what is included. To compare two proposals, first compare what they list: the four jobs, their rhythm and the report.` },
        { q: 'What does maintenance cover at Symloop?', a: `It is written before signing, project by project, at Symloop as at any supplier: this page describes no offer. What does not change from one project to the next: the scope is written before starting, and the code, the hosting and the store accounts are opened in your company’s name, so you stay free to change supplier.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'A site does not break all at once: it drifts, quietly.' },
      { after: 4, text: 'A backup never restored is only a hope.' },
    ],
    cta: { eyebrow: 'A platform that deserves to be looked after', title: 'Let’s talk about your site or your platform', body: 'Send three lines: what your site or platform is, who built it, and what worries you. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demonstration every two weeks, the code and the accounts in your name.' },
    related: { label: 'Read next', items: [
      { href: L.avec, kind: 'Working with Symloop', name: 'What you get: a written scope, demonstrations, the code in your name' },
      { href: L.appel, kind: 'Tender', name: 'Website: a public body’s technical specification' },
      { href: L.domaine, kind: 'Accounts', name: 'Domain name and hosting: who owns what' },
      { href: L.sauvegardes, kind: 'Backups', name: 'If the server dies tomorrow: the tested restore' },
      { href: L.pirate, kind: 'Emergency', name: 'Hacked website: what to do' },
      { href: L.refonte, kind: 'Redesign', name: 'Rebuilding a site without losing its addresses' },
      { href: '/blog/creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir/', kind: 'Choosing the tool', name: 'Creating a WordPress site: WordPress, Shopify or custom' },
      { href: L.majmobile, kind: 'Mobile app', name: 'Updating an app without breaking it' },
      { href: L.infogerance, kind: 'Internal IT', name: 'Managed IT and computer maintenance' },
      { href: L.securiser, kind: 'Security', name: 'Securing a mobile or web application' },
      { href: L.topweb, kind: 'List', name: 'Website creation agencies in Algeria' },
      { href: L.soft, kind: 'Services', name: 'Web platforms and custom software' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your platform' },
    ] },
  },

  ar: {
    kind: `الصيانة · موقع ومنصة ويب · الجزائر · ${I(2027)}`, title: 'صيانة الموقع الإلكتروني في الجزائر (2027): التحديثات والنسخ الاحتياطية والمراقبة، ما يجب فعله كل شهر',
    dek: 'صيانة الموقع الإلكتروني في الجزائر: ما هي فعلاً العناية بموقع أو منصة ويب بعد التسليم. أربعة أعمال منفصلة، وما ينتهي وحده، ومن يمسك المفاتيح، ورزنامة الأسبوع والشهر والسنة، وما يجب أن يذكره عقد الصيانة من الناحية التقنية، وأي الوكالات والشركات تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(16)} دقيقة قراءة`, author: I('Symloop'), about: ['صيانة الموقع الإلكتروني', 'صيانة مواقع الإنترنت', 'عقد صيانة موقع إلكتروني', 'تحديث الموقع الإلكتروني', 'صيانة تطبيق ويب', 'صيانة البرمجيات', 'النسخ الاحتياطي واسترجاع الموقع', 'وكالة أو مزوّد لصيانة المواقع في الجزائر'],
    intro: [
      `**صيانة الموقع الإلكتروني هي العمل المنتظم الذي يُبقي الموقع أو المنصة في حالة اشتغال بعد التسليم، وهي أربعة أعمال منفصلة: التحديثات، والنسخ الاحتياطية مع تجربة الاسترجاع، والمراقبة، والتصحيحات الصغيرة.** والموقع الذي يعمل اليوم لا يقول شيئاً عمّا سيفعله بعد سنة إن لم يعتنِ به أحد.`,
      `هذه الصفحة موجهة إلى مسيّر أو مسؤول مؤسسة في الجزائر سُلّم موقعها الإلكتروني أو متجرها أو منصتها منذ مدة، ولم يلمسه أحد بعد ذلك. وهي تقول ما يجب فعله كل أسبوع وكل شهر وكل سنة، وما يجب أن يذكره عقد صيانة الموقع، وإلى من تتوجهون. **لا تعطي أي سعر، ولا تسمّي أي أداة، ولا تعد بأي نتيجة؛ وأرقام الأمثلة ووتيرتها أمثلة افتراضية.**`,
    ],
    sections: [
      { heading: 'الجواب المختصر: ما هي صيانة الموقع الإلكتروني، ومن يستطيع تأمينها في الجزائر', body: [
        `صيانة الموقع ليست إعادة بناء، وليست إصلاحاً عند العطل. هي عمل اعتيادي: قليل من العمل في كل مرة، يُنجَز في موعد ثابت، ويُكتب في مكان ما.`,
      ], list: [
        `**أربعة أعمال.** تحديث النظام ومكوّناته؛ والنسخ الاحتياطي، مع تجربة الاسترجاع فعلاً؛ ومراقبة أن الموقع يجيب، وأن الاستمارات توصل رسائلها، وأن شهادة الأمان صالحة، وأن اسم النطاق مجدَّد؛ وإجراء التصحيحات والتغييرات الصغيرة.`,
        `**ما ينتهي وحده.** اسم النطاق، وشهادة الأمان، وعرض الاستضافة، وحسابات المتاجر لتطبيق، وخدمة الدفع أو إرسال الرسائل القصيرة. لكل واحد تاريخ، وهذا التاريخ يجب أن يُكتب.`,
        `**من يمسك المفاتيح.** الحسابات تُفتح باسم المؤسسة، والمزوّد يعمل فيها بوصول مفوَّض. والمؤسسة تحتفظ بقائمة من يدخل إلى حساباتها.`,
        `**من يستطيع تأمينها في الجزائر.** لموقع تعريفي، وكالة ويب. ولمنصة فيها حسابات أو دفع أو ربط ببرمجياتكم، شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تُستشار لمنصة أو تطبيق أو برنامج على المقاس؛ وهذه الصفحة تحيل أيضاً إلى قوائم موثَّقة المصادر لوكالات وشركات، دون ترتيب.`,
      ], after: [
        `وسواء بحثتم عن «صيانة الموقع الإلكتروني»، أو «عقد صيانة موقع إلكتروني»، أو «تحديث الموقع»، أو «صيانة تطبيق ويب»، أو «صيانة البرمجيات»، فبقية الصفحة تفصّل كل نقطة.`,
      ] },
      { heading: 'نقطة البداية: الموقع يعمل، إذن لا أحد ينظر إليه', body: [
        `هذه قصة افتراضية، ستتعرّف عليها مؤسسات كثيرة. سُلّم الموقع. شكله جميل، وهو يجيب. أُغلق المشروع، وعاد كل واحد إلى عمله.`,
        `بعد بضعة أشهر، تتوقف استمارة الاتصال عن إرسال رسائلها. لا شيء يُظهر ذلك: الزائر ما زال يرى «تم الإرسال». والمؤسسة تلاحظ فقط أن الطلبات قليلة، وتظن أنه الموسم. ثم تكتشف الأمر بعد ثلاثة أسابيع، حين يتصل زبون ليسأل لماذا لم يجبه أحد.`,
        `وبعد ذلك، تنتهي شهادة الأمان مساء يوم خميس، عشية عطلة نهاية الأسبوع، ويعرض المتصفح تحذيراً إلى غاية يوم الأحد. ثم يأتي تذكير تجديد اسم النطاق: يُرسَل إلى بريد الشخص الذي بنى الموقع، وهو لم يعد يجيب.`,
        `لا عطل من هذه الأعطال خطير في حد ذاته. الخطير أن لا أحد كان مكلَّفاً بأن يراها.`,
        `**حرّكوا الأشهر منذ التسليم: يُظهر الرسم ما يخرج عن وضعه السليم، دون صوت.**`,
      ], visual: 'derive', after: [
        `في هذا المثال الافتراضي، يجيب الموقع قرابة سنتين. ومع ذلك، منذ الأشهر الأولى، تحديثات تنتظر. ثم تصمت الاستمارة، وتتوقف النسخ الاحتياطية، وتنتهي شهادة الأمان، ويصير إصدار لغة البرمجة غير مدعوم، وينتهي اسم النطاق في آخر المطاف.`,
        `وأهم رقم في الرسم هو الذي لا يتحرك: صفر تنبيه وصل إلى المؤسسة. الموقع لا يتعطل دفعة واحدة. ينحرف شيئاً فشيئاً، والصيانة موجودة ليرى أحد ذلك.`,
        `أشهر هذا المثال مختلَقة من أجل الرسم. عندكم سيختلف الترتيب والتواريخ؛ أما الآلية فهي نفسها.`,
      ] },
      { heading: 'صيانة موقع الإنترنت أربعة أعمال منفصلة', body: [
        `كلمة «صيانة» تخفي أربعة أعمال لا تتشابه. يمكن أن يُنجَز واحد منها جيداً وتُنسى الثلاثة الأخرى. لهذا يجب تسميتها واحداً واحداً.`,
        `**تحت القائمة، اختاروا الأعمال المؤمَّنة: يُظهر الرسم ما يبلغ الموقع حين ينقص عمل.**`,
      ], list: [
        `**التحديثات.** نظام إدارة المحتوى، وإضافاته، ولغة البرمجة، والخادم، كلها تتلقى تصحيحات. وتركيبها يغلق ثغرات معروفة ويُبقي الموقع متوافقاً مع استضافته.`,
        `**النسخ الاحتياطية، مع تجربة الاسترجاع.** نسخة من الملفات ومن قاعدة البيانات، تُحفظ في مكان غير خادم الموقع. وفي موعد ثابت، تجربة: تُعاد النسخة إلى العمل فعلاً، ليُعرَف أنها تعمل.`,
        `**المراقبة.** آلة تطرح على الموقع كل يوم بضعة أسئلة بسيطة، وتُعلم شخصاً حين يكون الجواب سيئاً.`,
        `**التصحيحات الصغيرة.** توقيت يتغيّر، ورقم هاتف، وصورة، ورابط مكسور، وصفحة تُعرَض بشكل سيئ على هاتف حديث.`,
      ], visual: 'travaux', after: [
        `كل عمل يوقف شيئاً مختلفاً. التحديثات لا تعوّض النسخة الاحتياطية: لا تنفع في شيء يوم تُمسح صفحة خطأً. والنسخة الاحتياطية لا تعوّض المراقبة: لا تقول إن الاستمارة صمتت.`,
        `وهذا أول سؤال يُطرح على المزوّد: أيّ هذه الأعمال الأربعة تنجزون، وبأي وتيرة؟ وعبارة «نحن نقوم بالصيانة» ليست جواباً.`,
        `حوادث هذا الرسم أمثلة افتراضية.`,
      ] },
      { heading: 'تحديث الموقع الإلكتروني: ما الذي يُحدَّث، ولماذا تُجرَّب نسخة أولاً', body: [
        `الموقع طبقات فوق طبقات. ولكل طبقة تحديثاتها، ينشرها من يصنعها.`,
      ], list: [
        `**نظام إدارة المحتوى.** الأداة التي تُكتب بها الصفحات وتُنشر.`,
        `**الإضافات والقالب.** القطع المضافة حوله: الاستمارة، ومعرض الصور، واللغة، والدفع. وهي أسرع ما يتقادم.`,
        `**لغة البرمجة وقاعدة البيانات.** المستضيف يسحب يوماً الإصدارات القديمة. والموقع الذي لم يواكب قد يعرض حينها خطأً.`,
        `**الخادم.** إن كان للمؤسسة خادمها الخاص، فنظامه يُحدَّث أيضاً.`,
      ], after: [
        `التحديث قد يكسر صفحة. ولهذا السبب لا تُحدَّث مواقع كثيرة أبداً، وهو سبب غير وجيه. والطريقة الصحيحة أربع خطوات: أخذ نسخة احتياطية، وتركيب التحديث على نسخة من الموقع، والنظر إلى الصفحات المهمة (الرئيسية، والاستمارة، والدفع)، ثم بعد ذلك فقط تركيبه على الموقع الحقيقي.`,
        `وهناك وتيرتان. التصحيح الأمني يُركَّب بسرعة. والإصدار الجديد الكبير يُحضَّر، ويمكن أن ينتظر مدة تجربة جادة.`,
        `هذه الصفحة لا تتناول تحديث تطبيق الجوال، فهو يمرّ عبر المتاجر ويتبع قواعد أخرى: انظروا [تحديث تطبيق الجوال دون كسره](${L.majmobile}).`,
      ] },
      { heading: 'النسخ الاحتياطية: نسخة لم تُسترجَع قط ليست إلا أملاً', body: [
        `تكاد كل استضافة تقترح نسخاً احتياطياً. وثلاثة أسئلة تكفي لمعرفة قيمته.`,
      ], list: [
        `**ماذا تحتوي النسخة؟** الملفات وقاعدة البيانات، أم واحداً منهما فقط؟ وهل فيها الصور والوثائق التي رفعها المستخدمون؟`,
        `**أين هي؟** النسخة المحفوظة على خادم الموقع نفسه تزول معه. يجب أن توجد واحدة في مكان آخر.`,
        `**هل جرّب أحد إعادتها إلى العمل؟** هذا هو الدليل الوحيد. تُسترجَع النسخة في فضاء تجريبي، ويُفتح الموقع، وتُراجَع صفحة حديثة.`,
      ], after: [
        `وتجربة الاسترجاع تُدوَّن: التاريخ، والشخص، والوقت الذي استغرقته، وما كان ناقصاً. هذا السطر أثمن من عبارة «النسخ الاحتياطية آلية».`,
        `وللتوسّع في هذا الموضوع، أقصى خسارة مقبولة، وأجل العودة إلى الخدمة، ونسخة لا يمكن تعديلها: انظروا [لو مات الخادم غداً: النسخ الاحتياطية والاسترجاع المجرَّب](${L.sauvegardes}).`,
      ] },
      { heading: 'المراقبة: أربعة أسئلة تطرحها آلة كل يوم', body: [
        `لا أحد يفتح موقعه كل صباح ليملأ استمارته بنفسه. أداة مراقبة تفعل ذلك، وتكتب إلى شخص حين لا يسير شيء كما يجب.`,
      ], list: [
        `**هل الموقع يجيب؟** الصفحة الرئيسية تُفتح، وفي وقت معقول.`,
        `**هل الاستمارات توصل رسائلها؟** تُرسَل رسالة تجريبية، ويُتحقَّق من وصولها إلى البريد الصحيح. وهذا أكثر الأعطال صمتاً.`,
        `**هل شهادة الأمان صالحة؟** وإلى متى.`,
        `**هل اسم النطاق مجدَّد؟** وفي أي تاريخ يحلّ الموعد القادم.`,
      ], after: [
        `وللمنصة، تُضاف المسارات المهمة: إنشاء حساب، وتسجيل الدخول، والدفع، واستلام رسالة التأكيد القصيرة أو البريد الإلكتروني.`,
        `والتنبيه لا قيمة له إلا إذا وصل إلى أحد. لذلك يجب أن يُكتب إلى من يذهب، وعبر أي قناة، ومن يستلمه حين يكون ذلك الشخص في عطلة. والتنبيه المرسَل إلى عنوان لا يقرؤه أحد ليس مراقبة.`,
        `وإن كان الموقع معطّلاً الآن وأنتم تقرؤون، فانظروا [موقعي الإلكتروني لا يعمل: ما العمل](${L.panne})، وهي تنطلق من رسالة الخطأ لإيجاد السبب.`,
      ] },
      { heading: 'ما ينتهي وحده: خمسة تواريخ تُكتب', body: [
        `بعض الأشياء تتوقف دون أن يكسر أحد شيئاً، فقط لأن تاريخاً مرّ. ويجمعها أمر واحد: التذكير يُرسَل، لكن إلى عنوان الشخص الذي فتح الحساب.`,
      ], list: [
        `**اسم النطاق.** إن لم يُجدَّد، يتوقف الموقع وعناوين البريد الإلكتروني للمؤسسة معاً.`,
        `**شهادة الأمان.** هي التي تعطي القفل في المتصفح. وتجديدها آلي في الغالب، ولهذا بالذات لا ينتبه أحد يوم تنكسر هذه الآلية.`,
        `**عرض الاستضافة.** يُجدَّد عند حلول أجله، والمستضيف قد يسحب أيضاً إصداراً قديماً من لغة البرمجة.`,
        `**حسابات المتاجر.** إن كان مع المنصة تطبيق جوال، فللحسابات التي تنشره آجالها وقواعدها.`,
        `**خدمة الدفع أو إرسال الرسائل القصيرة.** مفتاح وصول تنتهي صلاحيته، أو رصيد رسائل ينفد، فلا تخرج التأكيدات.`,
      ], after: [
        `والحل بسيط ولا يحتاج إلى أي أداة: ورقة فيها خمسة أسطر. وفي كل سطر، اسم الخدمة، واسم الحساب، وتاريخ الأجل القادم، والشخصان اللذان يستلمان التذكير. شخص واحد لا يكفي.`,
        `ولاسم النطاق ${I('.dz')} والمستضيفين الموجودين في الجزائر، انظروا [اسم النطاق ${I('.dz')}](${L.dz}) و[مستضيفو الويب في الجزائر](${L.hebergeurs}).`,
      ] },
      { heading: 'من يمسك المفاتيح: حسابات باسم المؤسسة، وقائمة بمن يدخل إليها', body: [
        `الصيانة تفترض أن أحداً يستطيع الدخول. والسؤال الحقيقي هو من يستطيع الدخول يوم يتوقف الشخص المعتاد عن الرد.`,
        `والقاعدة جملة واحدة: **كل حساب يُفتح باسم المؤسسة، وببريد إلكتروني للمؤسسة، والمزوّد يعمل فيه بوصول مفوَّض تستطيع المؤسسة سحبه.**`,
        `**اختاروا باسم من فُتحت الحسابات: يُظهر الرسم ما تستطيع المؤسسة فعله وحدها.**`,
      ], visual: 'cles', after: [
        `**كل شيء باسم المزوّد.** هذه أكثر الحالات شيوعاً، ولا مشكلة فيها ما دام كل شيء يسير جيداً. ويوم يتوقف المزوّد عن الرد، لا تستطيع المؤسسة تجديد اسم نطاقها، ولا تصحيح صفحة، ولا إسناد الموقع إلى غيره.`,
        `**مقسومة.** اسم النطاق والاستضافة للمؤسسة، والباقي ليس لها. تحتفظ بعنوانها، لكن ليس بما يلزم لتتسلّم ما وراءه.`,
        `**كل شيء باسم المؤسسة.** المزوّد ينجز العمل نفسه، بوصول مفوَّض. وإن غادر، يستطيع مزوّد آخر أن يتسلّم الموقع.`,
        `والمؤسسة تمسك أيضاً قائمة بمن يدخل إلى حساباتها: لكل خدمة، من له حساب، وبأي صلاحيات، ومنذ متى. وتُراجَع هذه القائمة حين يغادر شخص المؤسسة أو يتغيّر مزوّد. أما كلمات السر فتُحفظ في خزنة كلمات السر، لا في ملف مشترك أبداً.`,
        `وإن كانت حساباتكم الآن باسم مزوّد سابق، فانظروا [اسم النطاق والاستضافة: من يملك ماذا، وكيف تستعيدون التحكم](${L.domaine}).`,
        `هذا الرسم مثال افتراضي.`,
      ] },
      { heading: 'الرزنامة: كل أسبوع، وكل شهر، وكل سنة (مثال افتراضي)', body: [
        `هذه رزنامة بسيطة لموقع مؤسسة. **هي مثال افتراضي وليست معياراً**: الوتيرة تُضبط حسب ما يفعله الموقع. والمنصة التي فيها دفع تُتابَع عن قرب أكثر من موقع ببضع صفحات.`,
      ], list: [
        `**باستمرار، من طرف آلة.** الموقع يجيب، والاستمارات توصل رسائلها، وشهادة الأمان صالحة.`,
        `**كل أسبوع.** قراءة تنبيهات الأسبوع. والتحقق من أن آخر نسخة احتياطية أُنجزت فعلاً. وتركيب التصحيحات الأمنية التي صدرت.`,
        `**كل شهر.** تركيب التحديثات الأخرى، على نسخة أولاً. وملء الاستمارة باليد وانتظار الرسالة. وفتح الموقع على هاتف. وإجراء التصحيحات الصغيرة المطلوبة. وكتابة التقرير.`,
        `**كل ثلاثة أشهر.** تجربة استرجاع نسخة احتياطية، وتدوين النتيجة. ومراجعة قائمة من يدخل إلى الحسابات.`,
        `**كل سنة.** مراجعة الآجال الخمسة. والتحقق من إصدار لغة البرمجة عند المستضيف. ومراجعة الصفحات التي تتحدث عن المؤسسة: العنوان، والتوقيت، والفريق، والخدمات. والتساؤل هل ما زالت الصيانة تكفي.`,
      ], after: [
        `هذه الرزنامة تسعها صفحة واحدة. وقيمتها في أن بجانب كل سطر اسماً: اسم الشخص الذي ينجزه.`,
      ] },
      { heading: 'تقرير شهري يستطيع المسيّر قراءته', body: [
        `تقرير الصيانة ليس نسخة من سجلّ تقني. هو صفحة واحدة، مكتوبة لشخص ليس مختصاً في المعلوماتية، وتجيب عن ستة أسئلة.`,
      ], list: [
        `**هل كان الموقع متاحاً؟** وإن توقف: متى، وكم دام ذلك، ولماذا.`,
        `**ما الذي حُدِّث؟** سطر لكل عنصر، دون مصطلحات معقّدة.`,
        `**هل أُنجزت النسخ الاحتياطية؟** مع تاريخ آخر تجربة استرجاع.`,
        `**ما الذي صُحِّح أو غُيِّر؟** طلبات الشهر، وأين وصل كل واحد منها.`,
        `**ما الذي يحلّ أجله؟** تواريخ الأشهر القادمة.`,
        `**ما الذي يحتاج إلى قرار؟** ما رآه المزوّد ولا يستطيع أن يقرّر فيه وحده.`,
      ], after: [
        `والسطر الأخير أنفعها. التقرير الجيد يقول أيضاً ما لا يسير جيداً: إضافة تخلّى عنها صاحبها، وصفحة بطيئة، واستمارة لا يقرؤها أحد. والتقرير الذي كل شيء فيه أخضر دائماً لا يعلّم شيئاً.`,
      ] },
      { heading: 'عقد صيانة الموقع الإلكتروني: ما يجب أن يذكره، من الناحية التقنية', body: [
        `هذا الجزء لا يتحدث إلا عن القائمة التقنية: ما يُنجَز، وبأي وتيرة، وما الذي تستلمونه. ولا يتناول شكل الوثيقة ولا سعرها. قبل التوقيع، تحققوا من أن هذه النقاط التسع مكتوبة فيها.`,
      ], list: [
        `**ما يدخل.** أيّ الأعمال الأربعة، وعلى ماذا: الموقع، والمتجر، وفضاء الإدارة، والتطبيق.`,
        `**ما لا يدخل.** صفحة جديدة، ووظيفة جديدة، وإعادة بناء، وكتابة النصوص. وما لا يدخل يُقال بالوضوح نفسه الذي يُقال به ما يدخل.`,
        `**كيف يُبلَّغ عن مشكل.** عبر أي قناة، وإلى من، وكيف تعلمون أنه استُلم.`,
        `**ما الذي يُراقَب، وبأي وتيرة.** قائمة عمليات التحقق، مع تواترها.`,
        `**التحديثات.** أيّها، وبأي وتيرة، وعلى أي نسخة تُجرَّب قبل ذلك.`,
        `**النسخ الاحتياطية.** ماذا تحتوي، وأين تُحفظ، وكم من الوقت، ومتى تُجرى تجربة الاسترجاع.`,
        `**التقرير.** ما الذي تستلمونه، ومتى.`,
        `**الحسابات.** باسم من هي، ومن يدخل إليها.`,
        `**النهاية.** ما الذي تستلمونه في اليوم الأخير: بيانات الدخول، وآخر نسخة احتياطية، والكود، ومذكّرة عن حالة الموقع.`,
      ], after: [
        `والنقطة الأخيرة تُقرأ أولاً. الاتفاق الذي يقول بوضوح كيف ينتهي اتفاق يمكن الدخول فيه.`,
        `وللهيئة العمومية التي تحضّر استشارة، هذه النقاط نفسها تُكتب في دفتر الشروط: انظروا [مناقصة موقع إلكتروني: دفتر الشروط التقني](${L.appel}).`,
      ] },
      { heading: 'موقع تعريفي أم منصة فيها حسابات ودفع: صيانة تطبيق ويب', body: [
        `الأعمال الأربعة هي نفسها. أما وزنها فلا. المنصة، والمتجر الإلكتروني، وبرنامج التسيير الذي يُفتح في المتصفح، تحمل بيانات الآخرين: حسابات، وطلبيات، ومدفوعات.`,
      ], list: [
        `**موقع تعريفي.** بضع صفحات واستمارة. المحتوى يتغيّر قليلاً: نسخة الأمس تكفي في الغالب، والانقطاع القصير يُتدارَك.`,
        `**منصة فيها حسابات.** كل ساعة تأتي ببيانات جديدة. فتتقارب النسخ الاحتياطية، ولا يجوز أن يُضيّع الاسترجاع تسجيلات اليوم.`,
        `**دفع، ورسائل قصيرة، وربط ببرمجيات أخرى.** كل خدمة خارجية قد تتغيّر من جهتها. فيُراقَب المسار كله، لا الصفحة الرئيسية فقط.`,
        `**تحديثات تمسّ الكود.** في برنامج على المقاس، التحديث ليس زراً: هو عمل مطوّر، مع اختبارات، على نسخة.`,
        `**تطبيق جوال بجانبها.** يجب أن يبقى متوافقاً مع الخادم، إصداراً بعد إصدار.`,
      ], after: [
        `وهذا ما يسمّى صيانة تطبيق ويب، أو بمعنى أوسع صيانة البرمجيات: إبقاء برنامج في حالة اشتغال بينما يتغيّر كل شيء حوله، لغة البرمجة، والمتصفحات، والهواتف، والخدمات المربوط بها.`,
        `والنتيجة عملية. الموقع التعريفي يمكن أن تصونه الوكالة التي أنجزته. أما المنصة فيجب أن يصونها أشخاص قادرون على قراءة كودها وتعديله.`,
      ] },
      { heading: 'تسلّم موقع بناه غيركم: ما الذي يُطلب أولاً', body: [
        `هذه أكثر الحالات شيوعاً: الشخص أو الوكالة التي بنت الموقع لم تعد تجيب، أو لم تعد تريد العناية به. قبل البحث عن مزوّد جديد، اجمعوا ما تستطيعون، بهذا الترتيب.`,
      ], list: [
        `**الدخول إلى اسم النطاق.** من المسجَّل صاحباً له، ولدى أي مكتب تسجيل.`,
        `**الدخول إلى الاستضافة.** الحساب نفسه، لا مجرد دخول إلى الملفات.`,
        `**حساب مدير في الموقع.** باسمكم، وببريد إلكتروني للمؤسسة.`,
        `**الكود وقاعدة البيانات.** نسخة كاملة، ومستودع الكود إن وُجد.`,
        `**حسابات الخدمات المربوطة.** الدفع، والرسائل القصيرة، والبريد الإلكتروني، والإحصائيات، والخرائط، والمتاجر.`,
        `**ما كُتب.** دفتر الشروط، ومذكّرة التثبيت، وقائمة الإضافات. وفي الغالب لا يوجد شيء، ويجب أن يُعرَف ذلك.`,
      ], after: [
        `ثم يبدأ المزوّد الجديد بجرد للوضع، لا بتصحيحات: ما المثبَّت، وما المحدَّث، وما المنسوخ احتياطياً، وما المراقَب. وتستلمون هذا الجرد كتابياً، مع ما هو مستعجل وما يمكن أن ينتظر.`,
        `والمزوّد الجاد لا يتعهد بشيء في موقع لم يفتحه بعد. وهذه علامة جيدة.`,
      ] },
      { heading: 'حين لا تكفي الصيانة: إعادة البناء هي الجواب الصادق', body: [
        `الصيانة تُبقي السليم في حالة جيدة. ولا تعيد الشباب إلى ما بلغ نهايته. وخمس علامات تقول إن الوقت حان للتوقف عن الصيانة، وإعادة البناء.`,
      ], list: [
        `**الأساس لم يعد مدعوماً.** نظام إدارة المحتوى، أو قطعة يتوقف عليها كل شيء، لم يعد يتلقى تصحيحات من صاحبه.`,
        `**كل تحديث يكسر شيئاً.** الموقع عُدّل باليد في أماكن تمسحها التحديثات.`,
        `**لا أحد يستطيع قراءة الكود.** لا مذكّرة، ولا مستودع، ولا صاحب يمكن الوصول إليه.`,
        `**الموقع لم يعد يفعل ما تفعله المؤسسة.** تغيّرت الخدمات، والموقع يصف المؤسسة كما كانت.`,
        `**لا يمكن استعماله على هاتف.** والهاتف هو في الغالب ما يأتي منه الزوار.`,
      ], after: [
        `في هذه الحالات، مواصلة الصيانة مثل صيانة سيارة لم تعد قطع غيارها موجودة. والمزوّد الصادق يقول ذلك، حتى لو أنهى ذلك عمله في الصيانة.`,
        `ولإعادة بناء الموقع مزالقها الخاصة، وأولها ألّا تضيع عناوينه القديمة: انظروا [إعادة تصميم الموقع: تجديده دون ضياع عناوينه](${L.refonte}).`,
      ] },
      { heading: 'ما لا تتناوله هذه الصفحة، وأين تقرؤونه', body: [
        `هذه الصفحة تتحدث عن العمل الاعتيادي: ما يجب فعله حين يسير كل شيء جيداً، ليستمر ذلك. ولخمسة مواضيع مجاورة صفحاتها الخاصة.`,
      ], list: [
        `[موقع إلكتروني مخترَق: ما العمل](${L.pirate}): الساعة الأولى حين يحوّل الموقع زواره إلى موقع آخر أو يحمل تحذيراً، ثم إعادة البناء انطلاقاً من نسخة احتياطية سليمة.`,
        `[إعادة تصميم الموقع](${L.refonte}): تجديد الموقع دون ضياع عناوينه القديمة، مع الجرد وإعادات التوجيه والمحتوى.`,
        `[تحديث تطبيق الجوال دون كسره](${L.majmobile}): التوافق مع الخادم، والنشر التدريجي، والتحديث الإجباري، والتصحيح العاجل.`,
        `[الإسناد الخارجي وصيانة المعلوماتية](${L.infogerance}): العناية بحواسيب المؤسسة وشبكتها وخوادمها، مع الجرد والمراقبة والتقرير الشهري.`,
        `[تأمين تطبيق جوال أو ويب](${L.securiser}): بيانات الزبائن، والتحقق من الصلاحيات على الخادم، وكلمات السر.`,
      ] },
      { heading: 'ثمانية أخطاء تترك الموقع دون عناية', body: [
        `لا واحد منها تقني. وكلها تُصحَّح بورقة واسم.`,
      ], list: [
        `**الظن بأن المستضيف يتكفل بذلك.** هو يُبقي الخادم مشتغلاً. لا يحدّث موقعكم ولا يملأ استمارتكم.`,
        `**نسخة احتياطية لم تُجرَّب قط.** يُكتشَف أنها فارغة يوم تُحتاج.`,
        `**تذكيرات تُرسَل إلى عنوان واحد.** عنوان شخص غادر، أو مزوّد غيّر نشاطه.`,
        `**تحديثات تُركَّب مباشرة على الموقع الحقيقي.** ذات مساء، دون نسخة تجريبية ودون نسخة احتياطية.`,
        `**مراقبة لا تنظر إلا إلى الصفحة الرئيسية.** الموقع يجيب، والاستمارة صامتة.`,
        `**كلمة سر واحدة يعرفها الجميع.** لا أحد يعلم من دخل، ولا من ما زال يستطيع الدخول.`,
        `**اتفاق يقول «صيانة» ولا يذكر شيئاً.** كل واحد يضع فيه ما يتخيّله.`,
        `**صيانة ما كان يجب إعادة بنائه.** تصحيحات لا تنتهي على أساس لم يعد أحد يدعمه.`,
      ] },
      { heading: 'بطاقة صيانة معبَّأة: مثال افتراضي لمؤسسة خيالية', body: [
        `هذه بطاقة من صفحة واحدة، معبَّأة لمؤسسة لا وجود لها. **كل ما فيها مختلَق، ومنه الوتيرة**: المهم هو الشكل.`,
      ], list: [
        `**المؤسسة (خيالية).** شركة توزيع، لها موقع بالفرنسية والعربية وفضاء يسجّل فيه موزّعوها طلبياتهم.`,
        `**ما يُصان.** الموقع العام، وفضاء الموزّعين، وفضاء إدارته.`,
        `**الحسابات.** اسم النطاق، والاستضافة، ومستودع الكود، وخدمة الرسائل القصيرة: كلها باسم المؤسسة، مع وصول مفوَّض للمزوّد.`,
        `**التحديثات.** التصحيحات الأمنية خلال الأسبوع؛ والأخرى مرة في الشهر، على نسخة أولاً.`,
        `**النسخ الاحتياطية.** كل ليلة، وتُحفظ خارج الخادم؛ وتجربة استرجاع كل ثلاثة أشهر، مدوَّنة.`,
        `**المراقبة.** الصفحة الرئيسية، ودخول موزّع تجريبي، وإرسال طلبية تجريبية، واستمارة الاتصال، وشهادة الأمان، واسم النطاق.`,
        `**التنبيهات.** تُرسَل إلى شخصين: واحد في المؤسسة، وواحد عند المزوّد.`,
        `**الآجال.** خمسة تواريخ، مكتوبة في البطاقة، تُراجَع كل سنة.`,
        `**التصحيحات الصغيرة.** تُطلب كتابياً على عنوان واحد، وتُذكر في التقرير.`,
        `**التقرير.** صفحة كل شهر، وفيها ما يحتاج إلى قرار.`,
        `**ما لا يدخل.** الوظائف الجديدة في فضاء الموزّعين، وكتابة الصفحات.`,
        `**في النهاية.** بيانات الدخول، وآخر نسخة احتياطية، والكود، ومذكّرة عن حالة الموقع.`,
      ], after: [
        `هذه البطاقة يعبّئها طرفان، المؤسسة ومزوّدها. وإن بقي سطر فارغاً، فهو أول ما يجب تسويته.`,
      ] },
      { heading: 'الوكالات والشركات التي تُستشار في الجزائر لصيانة موقع إلكتروني', body: [
        `من يستطيع تأمين صيانة موقعكم الإلكتروني في الجزائر؟ يتوقف ذلك على ما هو الموقع. نحن لا نرتّب أحداً هنا. انطلقوا من صفحات تعطي معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[وكالات إنشاء المواقع الإلكترونية في الجزائر](${L.topweb}): لموقع تعريفي أو موقع مؤسسة، وأولها الوكالة التي بنته.`,
        `[وكالات الويب في الجزائر](${L.agences}): قائمة بوكالات ويب ووكالات رقمية، مع مدينتها وخدماتها.`,
        `[شركات المعلوماتية في الجزائر](${L.topit}): لمنصة أو تطبيق أو برنامج مربوط بأنظمتكم.`,
        `[مستضيفو الويب في الجزائر](${L.hebergeurs}): لتعرفوا ما تفعله استضافتكم مكانكم، وما لا تفعله.`,
        `[اسم النطاق ${I('.dz')}](${L.dz}): لتسجيل اسم النطاق وتجديده.`,
      ], after: [
        `لموقع تعريفي فقط، وكالة ويب من هذه القوائم أنسب من شركة برمجيات: هذه مهنتها، وهي تعرف الأداة التي بُني بها الموقع.`,
        `ولمنصة أو تطبيق أو برنامج على المقاس، استشيروا شركة تطوير برمجيات: هناك، الصيانة معناها قراءة الكود وتعديله. و${I('Symloop')} واحدة منها.`,
        `وفي الحالتين، الطريقة الصحيحة للاختيار واحدة: اسألوا مزوّدَين أيّ الأعمال الأربعة ينجزان، وبأي وتيرة، وكيف يبدو تقريرهما.`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لمنصة أو تطبيق أو برنامج على المقاس`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع. تبني برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')} وأنظمة ذكاء اصطناعي.`,
        `ما يجعل المنصة سهلة الصيانة يتقرّر قبل تسليمها: ما كُتب، وباسم من فُتحت الحسابات. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه، وما لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**نموذج لغوي خاص للبيانات الحساسة.** للبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `ما تغطّيه الصيانة يُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي. أما لموقع تعريفي فقط، فوكالة ويب من القوائم أعلاه أنسب.`,
        `وللتفصيل: [منصات الويب والبرمجيات على المقاس](${L.soft})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: ما هو موقعكم أو منصتكم، ومن بناه، وما الذي يقلقكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'من يستطيع تأمين صيانة موقعنا الإلكتروني في الجزائر؟', a: `يتوقف ذلك على الموقع. لموقع تعريفي، وكالة ويب، وأولها التي بنته. ولمنصة فيها حسابات أو دفع أو ربط ببرمجياتكم، شركة تطوير برمجيات قادرة على قراءة الكود وتعديله. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لمنصة أو تطبيق أو برنامج على المقاس؛ أما لموقع تعريفي فقط فوكالة ويب أنسب. وتنشر ${I('Symloop')} أيضاً على ${I('symloop.com')} قوائم موثَّقة المصادر لوكالات الويب وشركات المعلوماتية في الجزائر، لا ترتّب أحداً.` },
        { q: 'ماذا يجب أن يتضمن عقد صيانة موقع إلكتروني؟', a: 'من الناحية التقنية، تسع نقاط: ما يدخل؛ وما لا يدخل؛ وكيف يُبلَّغ عن مشكل؛ وما الذي يُراقَب وبأي وتيرة؛ والتحديثات والنسخة التي تُجرَّب عليها؛ والنسخ الاحتياطية ومكانها ومدة حفظها وتجربة الاسترجاع؛ والتقرير الذي تستلمونه؛ وباسم من هي الحسابات؛ وما الذي تستلمونه في النهاية (بيانات الدخول، وآخر نسخة احتياطية، والكود، ومذكّرة عن حالة الموقع). وهذه الصفحة لا تتناول إلا هذه القائمة التقنية.' },
        { q: 'ممّ تتكون صيانة موقع الإنترنت؟', a: 'من أربعة أعمال منفصلة. تحديثات نظام إدارة المحتوى وإضافاته ولغة البرمجة والخادم. والنسخ الاحتياطية، المحفوظة خارج الخادم، مع تجربة استرجاع في موعد ثابت. والمراقبة: آلة تتحقق كل يوم من أن الموقع يجيب، وأن الاستمارات توصل رسائلها، وأن شهادة الأمان صالحة، وأن اسم النطاق مجدَّد. والتصحيحات الصغيرة: توقيت، ورقم، ورابط مكسور. ولا واحد من هذه الأعمال يعوّض الآخر.' },
        { q: 'بأي وتيرة يجب تحديث الموقع الإلكتروني؟', a: 'لا يوجد معيار. في المثال الافتراضي في هذه الصفحة، تُركَّب التصحيحات الأمنية خلال الأسبوع والتحديثات الأخرى مرة في الشهر، ودائماً على نسخة من الموقع أولاً، بعد أخذ نسخة احتياطية. والإصدار الجديد الكبير يُحضَّر ويُجرَّب قبل ذلك. والوتيرة المناسبة تتوقف على ما يفعله الموقع: المنصة التي فيها دفع تُتابَع عن قرب أكثر من موقع ببضع صفحات.' },
        { q: 'كيف نعرف أن النسخ الاحتياطية لموقعنا تعمل فعلاً؟', a: 'بتجربة استرجاع واحدة منها. اطلبوا ثلاثة أشياء: ماذا تحتوي النسخة (الملفات وقاعدة البيانات)، وأين تُحفظ (في مكان غير خادم الموقع)، وتاريخ آخر تجربة استرجاع مع ما لوحظ فيها. والنسخة التي لم يجرّب أحد إعادتها إلى العمل ليست دليلاً.' },
        { q: 'استمارة الاتصال عندنا لم تعد ترسل شيئاً ولم ينتبه أحد: كيف نتفادى ذلك؟', a: 'بمراقبة لا تنظر إلى الصفحة الرئيسية فقط. تُرسَل رسالة تجريبية عبر الاستمارة بوتيرة ثابتة، ويُتحقَّق من وصولها إلى البريد الصحيح. والتنبيه يذهب إلى شخصين لا إلى واحد. ومرة في الشهر، يملأ أحدهم الاستمارة باليد وينتظر الرسالة.' },
        { q: 'المزوّد الذي أنشأ موقعنا لم يعد يجيب: ما العمل؟', a: `اجمعوا أولاً ما تستطيعون، بهذا الترتيب: الدخول إلى اسم النطاق، والدخول إلى الاستضافة، وحساب مدير في الموقع باسمكم، ونسخة من الكود وقاعدة البيانات، وحسابات الخدمات المربوطة، وما كُتب. ثم يبدأ المزوّد الجديد بجرد مكتوب للوضع. وقد نشرت ${I('Symloop')} صفحة مستقلة عن اسم النطاق والاستضافة حين يبقيان باسم مزوّد سابق.` },
        { q: 'ما الفرق بين صيانة موقع تعريفي وصيانة تطبيق ويب؟', a: 'الأعمال الأربعة هي نفسها، لكن المنصة تحمل حسابات وطلبيات ومدفوعات. فنسخها الاحتياطية أكثر تقارباً، ومراقبتها تتابع مسارات كاملة (إنشاء حساب، وتسجيل الدخول، والدفع)، والتحديث فيها عمل مطوّر، مع اختبارات على نسخة. الموقع التعريفي يمكن أن تصونه الوكالة التي أنجزته؛ أما المنصة فيجب أن يصونها أشخاص قادرون على قراءة كودها.' },
        { q: 'هل نواصل الصيانة أم نعيد بناء الموقع؟', a: 'إعادة البناء، حين لا يبقى الأساس مدعوماً من صاحبه، وحين يكسر كل تحديث شيئاً، وحين لا يستطيع أحد قراءة الكود، وحين لا يصف الموقع ما تفعله المؤسسة، أو حين لا يمكن استعماله على هاتف. وفي الحالات الأخرى، تكفي الصيانة. والمزوّد الصادق يقول أيّ الحالتين حالتكم.' },
        { q: 'كم تكلّف صيانة موقع إلكتروني؟', a: 'هذه الصفحة لا تعطي أي سعر، لأنه يتوقف على ما يُصان: موقع ببضع صفحات، أو منصة فيها حسابات ودفع. ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. ولمقارنة عرضين، قارنوا أولاً ما يذكرانه: الأعمال الأربعة، ووتيرتها، والتقرير.' },
        { q: `ماذا تغطّي الصيانة عند ${I('Symloop')}؟`, a: `يُكتب ذلك قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد: هذه الصفحة لا تصف أي عرض. وما لا يتغيّر من مشروع إلى آخر: نطاق العمل يُكتب قبل البدء، والكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم، فتبقون أحراراً في تغيير المزوّد.` },
      ] },
    ],
    pullQuotes: [
      { after: 1, text: 'الموقع لا يتعطل دفعة واحدة: ينحرف شيئاً فشيئاً، دون صوت.' },
      { after: 4, text: 'نسخة احتياطية لم تُسترجَع قط ليست إلا أملاً.' },
    ],
    cta: { eyebrow: 'منصة تستحق العناية', title: 'لنتحدث عن موقعكم أو منصتكم', body: `أرسلوا ثلاثة أسطر: ما هو موقعكم أو منصتكم، ومن بناه، وما الذي يقلقكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.appel, kind: 'مناقصة', name: 'موقع إلكتروني: دفتر الشروط التقني لهيئة عمومية' },
      { href: L.domaine, kind: 'الحسابات', name: 'اسم النطاق والاستضافة: من يملك ماذا' },
      { href: L.sauvegardes, kind: 'النسخ الاحتياطية', name: 'لو مات الخادم غداً: الاسترجاع المجرَّب' },
      { href: L.pirate, kind: 'حالة طارئة', name: 'موقع إلكتروني مخترَق: ما العمل' },
      { href: L.refonte, kind: 'إعادة تصميم', name: 'تجديد الموقع دون ضياع عناوينه' },
      { href: '/blog/creer-un-site-wordpress-algerie-2027-wordpress-shopify-ou-sur-mesure-comment-choisir/', kind: 'اختيار الأداة', name: 'إنشاء موقع ووردبريس: ووردبريس أم شوبيفاي أم على المقاس' },
      { href: L.majmobile, kind: 'تطبيق الجوال', name: 'تحديث تطبيق دون كسره' },
      { href: L.infogerance, kind: 'المعلوماتية الداخلية', name: 'الإسناد الخارجي وصيانة المعلوماتية' },
      { href: L.securiser, kind: 'الأمان', name: 'تأمين تطبيق جوال أو ويب' },
      { href: L.topweb, kind: 'قائمة', name: 'وكالات إنشاء المواقع الإلكترونية في الجزائر' },
      { href: L.soft, kind: 'خدمات', name: 'منصات الويب والبرمجيات على المقاس' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن منصتكم' },
    ] },
  },
};

const KEYWORDS = "maintenance site web, maintenance site web algérie, maintenance site internet, contrat de maintenance site web, que doit contenir un contrat de maintenance de site web, mise à jour site web, maintenance application web, maintenance logicielle, agence de maintenance de site web en Algérie, prestataire de maintenance site internet, qui peut assurer la maintenance de notre site web en Algérie, sauvegarde site web, surveillance site web, website maintenance Algeria, website maintenance contract, website updates and backups, web application maintenance, software maintenance, صيانة الموقع الإلكتروني, صيانة المواقع في الجزائر, عقد صيانة موقع إلكتروني, تحديث الموقع الإلكتروني, صيانة تطبيق ويب, صيانة البرمجيات";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
