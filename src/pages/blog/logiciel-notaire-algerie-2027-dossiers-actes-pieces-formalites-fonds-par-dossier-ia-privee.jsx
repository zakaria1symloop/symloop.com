import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee.mjs';

const SLUG = 'logiciel-notaire-algerie-2027-dossiers-actes-pieces-formalites-fonds-par-dossier-ia-privee';
const FIGURES = ['parcours', 'etagere', 'projet'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  ai: '/services/ai/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listIt: '/entreprises-informatiques-algerie/',
  listIa: '/entreprises-ia-algerie/',
  listTopIa: '/top-entreprises-ia-algerie/',
  listHeb: '/hebergeurs-web-algerie/',
  listDc: '/data-centers-algerie/',
  avocat: '/blog/logiciel-avocat-algerie-2027-dossiers-audiences-echeances-documents-honoraires-ia-privee/',
  contrats: '/blog/logiciel-gestion-des-contrats-algerie-2027-contratheque-echeances-preavis-reconduction-tacite-avenants-versions-alertes-obligations-responsable/',
  chatbot: '/blog/chatbot-entreprise-algerie-2027-assistant-ia-qui-repond-avec-vos-documents-cite-la-page-droits-d-acces-je-ne-sais-pas-jeu-de-questions/',
  llm: '/blog/deployer-un-modele-ia-sur-ses-serveurs-algerie-2027-llm-prive-quel-modele-quelle-machine-cout-par-requete-quand-rester-sur-une-api/',
  archiver: '/blog/comment-archiver-des-documents-en-entreprise-en-algerie-2027-papier-et-numerique-plan-de-classement-nom-des-fichiers-numerisation-recherche/',
  locative: '/blog/logiciel-gestion-locative-algerie-2027-loyers-quittances-relances-etat-des-lieux-espace-locataire/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  sauvegarde: '/blog/si-le-serveur-meurt-demain-algerie-2027-sauvegardes-restauration-testee-perte-maximale-delai-de-reprise-copie-inalterable/',
  heberger: '/blog/heberger-application-algerie-ou-europe-2027-ou-mettre-serveurs-et-donnees-latence-paiement-sauvegardes-reprise-montage-mixte/',
  extraction: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  notifications: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel notaire · Étude notariale · Dossiers, actes, pièces, sommes, IA privée · Algérie · 2027', title: 'Logiciel notaire en Algérie (2027) : pour l’étude notariale, dossiers, actes, pièces, étapes après signature, sommes par dossier et IA privée, et comment il est construit',
    dek: 'Logiciel notaire en Algérie : ce que fait un logiciel de gestion d’étude notariale quand chaque dossier est une chemise qui passe de bureau en bureau, que la liste des pièces est dans la tête d’un clerc, qu’un acte se rédige en copiant celui du mois dernier et que les sommes sont notées dans un cahier. Le dossier ; les parties ; la liste des pièces ; la rédaction depuis les modèles de l’étude ; le rendez-vous de signature, le numéro et le registre ; les étapes après la signature ; les sommes par dossier ; les honoraires ; les archives et la recherche ; le suivi du client ; les accès ; la confidentialité ; l’IA sur un modèle privé ; la reprise de l’existant ; logiciel du marché, gratuit ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel notaire', 'Logiciel notariat', 'Logiciel de rédaction d’actes notariés', 'Logiciel de gestion d’étude notariale', 'Logiciel notaire gratuit', 'Logiciel pour étude notariale', 'Suivi des pièces et des étapes après signature', 'IA privée pour étude notariale'],
    intro: [
      `**Logiciel notaire : c’est l’outil qui tient, pour chaque dossier de l’étude notariale, les parties, le bien ou la société concernés, les pièces reçues et celles qui manquent, l’acte et ses versions, le rendez-vous de signature, les étapes qui suivent, et les sommes reçues et versées.** Chaque donnée y est saisie une fois. Le notaire, les clercs, la secrétaire et le comptable voient le même dossier, au même moment.`,
      `Cette page s’adresse au notaire qui dirige une étude en Algérie, avec ses clercs, une secrétaire et parfois un comptable. Vous avez peut-être cherché « logiciel notaire », « logiciel notariat », « logiciel de rédaction d’actes notariés », « logiciel de gestion d’étude notariale » ou « logiciel notaire gratuit ». Elle dit ce que fait un tel logiciel, comment il est construit, où un produit du marché suffit, et comment décider.`,
      `**Elle ne donne aucune information juridique. Elle n’énonce aucune règle de la pratique notariale, aucune formalité, aucun délai, aucune règle sur les fonds des clients, sur les registres, sur les archives, sur le secret professionnel ou sur la protection des données, et ne cite aucun texte. L’étude saisit dans le logiciel ses propres étapes, ses dates, sa numérotation et ses règles ; les questions juridiques, fiscales et réglementaires sortent du cadre de cette page. Elle ne nomme aucun produit et ne donne aucun prix ; tous les chiffres des exemples et des dessins sont des exemples construits.**`,
    ],
    sections: [
      { heading: 'La chemise qui passe de bureau en bureau : sept scènes d’une étude', body: [
        `Voici une étude construite pour l’exemple : un notaire, deux clercs, une secrétaire, et un comptable qui passe certains jours. Tout y est inventé : c’est un exemple construit. Un notaire y reconnaîtra pourtant sa semaine.`,
      ], list: [
        `**La chemise qui voyage.** Chaque dossier est une chemise cartonnée qui passe d’un bureau à l’autre. Quand le client appelle, personne ne peut dire tout de suite où en est son dossier : il faut d’abord retrouver la chemise.`,
        `**La liste dans une tête.** Les pièces qui manquent encore sont dans la tête du clerc qui suit le dossier. Le client est appelé trois fois pour le même papier, par deux personnes différentes.`,
        `**L’acte du mois dernier.** Un acte se rédige en copiant celui du mois dernier et en remplaçant les noms. Un nom de l’ancien acte reste dans le nouveau ; on le voit à la relecture, ou on ne le voit pas.`,
        `**Le rendez-vous et la pièce expirée.** Le rendez-vous de signature est fixé. Le jour venu, la pièce d’identité d’une des parties n’est plus valable, et le rendez-vous est à refaire.`,
        `**La feuille des suites.** Après la signature, les étapes qui suivent sont notées sur une feuille glissée dans la chemise. Une étape est oubliée, et on s’en aperçoit tard.`,
        `**Le cahier des sommes.** L’argent reçu pour un dossier est noté dans un cahier. Dire ce qui a été reçu, ce qui a été versé et ce qui reste prend un après-midi.`,
        `**L’acte d’il y a des années.** Un client demande la copie d’un acte signé il y a longtemps. La recherche dans les armoires prend une matinée.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une négligence. Une étude travaille sur papier depuis toujours, et le papier tient tant que les mêmes personnes suivent les mêmes dossiers. Quand les dossiers se multiplient, il faut un endroit où chaque dossier a sa fiche, ses pièces, son acte, ses étapes et ses sommes, et où chacun voit la même chose au même moment. Cette page décrit cet endroit, et comment il se construit.`,
      ] },
      { heading: 'La réponse courte : ce que fait un logiciel notaire, en douze lignes', body: [
        `Un logiciel notaire, appelé aussi logiciel de gestion d’étude notariale, est un seul système partagé par toute l’étude. Voici ce qu’il tient.`,
      ], list: [
        `**Le dossier, au centre :** son type, les parties et leur rôle, le bien ou la société concernés, le clerc en charge, son étape.`,
        `**Les parties,** saisies une fois et reprises partout, avec leurs pièces d’identité scannées et leurs dates d’expiration surveillées.`,
        `**La liste des pièces** par type de dossier, fixée par l’étude : ce qui est reçu, ce qui manque, et un message au client pour ce qui manque.`,
        `**La rédaction** à partir des modèles de l’étude, avec les données du dossier insérées, des versions gardées et une relecture avant la signature.`,
        `**L’agenda des signatures,** avec une vérification avant chaque rendez-vous.`,
        `**La numérotation et le registre des actes** de l’étude, tels qu’elle les tient, remplis depuis le dossier.`,
        `**Les étapes après la signature,** en liste, avec des dates que l’étude saisit, une personne en charge et des rappels.`,
        `**Les sommes par dossier :** ce qui est entré, pour quoi, ce qui est sorti, ce qui reste, avec un relevé par dossier et par client.`,
        `**Les honoraires** et la note remise au client.`,
        `**Les archives scannées,** avec une recherche dans le texte des actes.`,
        `**Le suivi du client,** par message ou dans un petit espace, et des accès par rôle avec un journal.`,
        `**Une IA sur un modèle privé,** qui cherche, lit et prépare ; le notaire relit et décide.`,
      ], after: [
        `**Qui peut le construire en Algérie ?** Un logiciel notaire du marché convient quand votre étude travaille comme il le prévoit. Un logiciel écrit pour votre étude se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une plateforme web ou un système d’IA ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Le logiciel d’un cabinet d’avocats est un sujet voisin, traité ici : [logiciel avocat](${L.avocat}). Dans une étude, il n’y a pas d’audiences : le sujet est l’acte, les pièces à réunir, les étapes après la signature et les sommes par dossier. La suite détaille chaque point, en commençant par le dossier.`,
      ] },
      { heading: 'Le dossier au centre : son type, les parties, le bien, le clerc en charge, son étape', body: [
        `Tout part du dossier. C’est l’objet que tout le monde ouvre, et auquel tout le reste s’attache : les pièces, l’acte, le rendez-vous, les étapes, les sommes.`,
        `**Choisissez une étape du dossier : la chemise se pose sur le bureau de l’étape, les listes se cochent, et le dessin dit ce que l’on peut répondre au client à ce moment-là.**`,
      ], visual: 'parcours', after: [
        `Dans cet exemple construit, le dossier a cinq pièces sur la liste de l’étude et trois étapes après la signature, numérotées et non nommées. Ces nombres sont choisis pour le dessin : chaque étude fixe sa propre liste et ses propres étapes, type de dossier par type de dossier.`,
        `Ce que le dessin montre : à chaque étape, la secrétaire qui décroche peut dire au client où en est son dossier, sans chercher la chemise. Voici ce que porte un dossier.`,
      ], ordered: [
        `**Le type de dossier.** La liste des types est celle de l’étude. Chaque type a sa liste de pièces, son modèle d’acte et ses étapes après la signature, réglés par l’étude.`,
        `**Les parties et leur rôle.** Chaque partie est reliée à sa fiche, avec le rôle qu’elle tient dans ce dossier. Une même personne peut avoir un rôle ici et un autre ailleurs.`,
        `**Le bien ou la société concernés.** Leur description est saisie une fois, avec les pièces qui s’y rapportent, et le projet d’acte la reprend.`,
        `**Le clerc en charge,** et le notaire qui suit le dossier. Un dossier sans responsable se voit tout de suite.`,
        `**L’étape.** Ouvert, pièces réunies, projet relu, signé, suites faites, archivé : les noms des étapes sont ceux que l’étude choisit.`,
        `**Le numéro de dossier,** selon la règle de l’étude, et la date d’ouverture.`,
        `**L’historique.** Qui a fait quoi, et quand : une pièce reçue, un appel, une version du projet, une étape cochée.`,
      ] },
      { heading: 'Les parties : saisies une fois, reprises partout, avec leurs pièces d’identité et des dates d’expiration surveillées', body: [
        `Une partie revient souvent : une personne qui signe un deuxième acte, une société qui en signe plusieurs. Sa fiche est saisie une fois, puis reprise dans chaque dossier où elle apparaît.`,
      ], list: [
        `**La fiche de la partie.** Une personne ou une société, avec ce que l’étude a choisi de noter : le nom, les coordonnées, et les autres champs que l’étude définit.`,
        `**Les pièces d’identité scannées,** jointes à la fiche, avec leur date d’expiration saisie une fois, et le nom de la personne qui les a contrôlées.`,
        `**Les dates d’expiration surveillées.** Quand une pièce expire avant un rendez-vous prévu, le logiciel le signale au clerc, au moment que l’étude a choisi, et pas le jour de la signature.`,
        `**Une seule fiche par personne.** Avant d’en créer une, le logiciel cherche si elle existe déjà, pour éviter les doublons et les fautes de frappe.`,
        `**Les rôles par dossier.** La même fiche peut être « la partie A » ici et « la partie B » ailleurs, sans être recopiée.`,
        `**Les représentants,** quand une partie est représentée : la fiche du représentant, reliée à celle de la partie, avec la pièce que l’étude demande.`,
      ], after: [
        `Ce qu’une pièce d’identité doit être, et ce qu’il faut vérifier, relève du notaire et des règles qui s’appliquent à lui ; cette page n’en dit rien. Le logiciel garde la pièce, sa date, et la personne qui l’a contrôlée.`,
      ] },
      { heading: 'La liste des pièces par type de dossier : ce qui est reçu, ce qui manque, et le message au client', body: [
        `C’est le cœur du travail du clerc, et souvent ce qui manque le plus : une liste écrite, la même pour tous, de ce qu’il faut réunir pour un dossier.`,
        `**Faites varier le nombre de dossiers ouverts : les étagères se remplissent, chaque chemise qui attend une pièce porte une étiquette, chaque chemise dont une étape a passé sa date porte une bande, et le dessin dit ce que la mémoire d’une personne tient encore à cette taille.**`,
      ], visual: 'etagere', after: [
        `Dans cet exemple construit, chaque bloc de 20 dossiers compte 3 dossiers qui attendent une pièce et 1 dossier dont une étape après la signature a passé la date que l’étude avait posée. Cette répartition est inventée pour le dessin, comme la limite de 40 dossiers au-delà de laquelle une mémoire déborde : ce ne sont ni des mesures, ni des valeurs normales, ni des objectifs. Avec 60 dossiers, toujours dans cet exemple construit, cela fait 9 dossiers qui attendent une pièce et 3 dates passées.`,
        `Ce que le dessin montre n’est pas ce partage. C’est qu’avec une liste par dossier, « qu’est-ce qui manque, et chez qui ? » se lit sur un écran, quelle que soit la taille de l’étude. Voici comment la liste est construite.`,
      ], ordered: [
        `**Une liste par type de dossier,** écrite une fois par l’étude. Le logiciel la recopie dans chaque nouveau dossier de ce type.`,
        `**Chaque pièce a un état :** demandée, reçue, contrôlée, ou refusée avec la raison. Qui l’a reçue, et quand, reste noté.`,
        `**La pièce scannée est jointe** à sa ligne. On ne la cherche plus dans un tiroir ni dans une boîte mail.`,
        `**Un message au client pour ce qui manque,** préparé à partir de la liste, en arabe ou en français, par SMS, par e-mail ou par WhatsApp selon ce que le client a accepté. Le clerc le relit avant de l’envoyer.`,
        `**Une relance au moment choisi par l’étude,** et la trace de qui a été relancé, quand, et pour quelle pièce. Le client n’est plus appelé trois fois pour le même papier.`,
        `**Une liste qui évolue.** Quand l’étude change une liste, les nouveaux dossiers prennent la nouvelle version ; les dossiers en cours gardent la leur, sauf si l’étude décide de les mettre à jour.`,
      ] },
      { heading: 'La rédaction de l’acte : les modèles de l’étude, les données du dossier insérées, des versions, une relecture', body: [
        `C’est ce que cherchent ceux qui tapent « logiciel de rédaction d’actes notariés ». La règle est simple : ce qui est dans le dossier ne se retape pas dans l’acte.`,
        `**Choisissez ce que le projet d’acte reprend du dossier : chaque élément repris remplit son bloc ; chaque élément retapé est surligné comme le risque d’un reste de l’acte du mois dernier.**`,
      ], visual: 'projet', after: [
        `Au départ du dessin, trois éléments sont repris du dossier (les parties, le bien, les dates) et trois sont retapés (les montants, les clauses, les annexes). Les six éléments sont choisis pour le dessin, et les montants y sont écrits en unités. Ce que le dessin montre : chaque élément retapé est un endroit où un nom, un chiffre ou une date de l’ancien acte peut rester.`,
        `Voici comment la rédaction est construite.`,
      ], ordered: [
        `**Les modèles de l’étude.** Les modèles d’actes sont ceux de l’étude, écrits et tenus à jour par elle, dans Word ou dans l’éditeur du logiciel. Le logiciel ne fournit aucun texte d’acte.`,
        `**Des champs à la place des noms.** Dans le modèle, « la partie A », « le bien », un montant ou une date sont des champs. Le logiciel les remplit depuis le dossier ; il n’y a plus de nom à remplacer à la main.`,
        `**Les montants en chiffres et en lettres,** quand le modèle le prévoit, écrits à partir de la même valeur, pour qu’ils ne puissent pas se contredire.`,
        `**Des blocs au choix.** Une clause qui ne vaut que pour certains dossiers est un bloc que le clerc coche ou non, parmi les choix que l’étude a prévus dans son modèle.`,
        `**Les champs vides se voient.** Un champ que le dossier ne remplit pas reste surligné dans le projet, et un projet qui en contient ne passe pas à l’étape suivante.`,
        `**Des versions.** Chaque modification crée une version, avec son auteur et sa date. On compare deux versions, et on sait laquelle a été lue.`,
        `**Une relecture avant la signature.** Le notaire relit le projet et le marque comme relu. Une modification faite après le renvoie en relecture.`,
        `**Le modèle a une version, lui aussi.** Quand l’étude corrige un modèle, les nouveaux projets prennent la nouvelle version, et l’on sait avec quelle version chaque acte a été rédigé.`,
      ] },
      { heading: 'Le rendez-vous de signature : l’agenda, la vérification qui le précède, le numéro et le registre', body: [
        `Le rendez-vous de signature réunit des personnes qui viennent parfois de loin. Le logiciel aide à ce qu’il ne soit pas à refaire.`,
      ], list: [
        `**L’agenda des signatures,** par notaire et par salle, avec le dossier ouvert depuis le rendez-vous.`,
        `**La vérification avant chaque rendez-vous.** Au moment que l’étude a choisi, le logiciel relit le dossier : les pièces sont-elles toutes reçues, une pièce d’identité expire-t-elle avant la date, le projet est-il relu, les sommes attendues sont-elles notées comme reçues. Ce qui ne va pas s’affiche, avec le nom de la personne en charge.`,
        `**Un message aux parties** pour confirmer le rendez-vous, si elles l’ont accepté.`,
        `**Après la signature,** le dossier passe à l’étape suivante, et l’acte signé, scanné, rejoint le dossier.`,
        `**La numérotation de l’étude.** Le numéro de l’acte suit la règle que l’étude a saisie ; il est donné une fois, et ne se réutilise pas.`,
        `**Le registre des actes de l’étude,** tel que l’étude le tient, se remplit depuis le dossier : la date, le numéro, le type, les parties. L’étude choisit les colonnes et garde la forme qui est la sienne.`,
      ], after: [
        `Ce que la numérotation et le registre doivent contenir relève de l’étude et des règles qui s’appliquent à elle ; cette page ne le décrit pas. Le logiciel est configuré avec la règle et les colonnes que l’étude fournit.`,
      ] },
      { heading: 'Après la signature : les étapes de l’étude, avec des dates, une personne en charge et des rappels', body: [
        `Après la signature, le travail continue. Beaucoup d’études appellent ces étapes les formalités. Cette page n’en nomme aucune : c’est l’étude qui les inscrit, type de dossier par type de dossier.`,
      ], list: [
        `**Une liste d’étapes par type de dossier,** écrite par l’étude et recopiée dans chaque dossier au moment de la signature.`,
        `**Une date pour chaque étape,** que l’étude saisit, ou calcule selon sa propre règle. Le logiciel ne propose aucune date de lui-même.`,
        `**Une personne en charge** par étape, et une seule.`,
        `**Des rappels** à la personne en charge, au moment que l’étude a choisi, puis, sans réponse, à une autre personne désignée à l’avance.`,
        `**Une étape se coche avec sa preuve :** le document reçu en retour, scanné et joint, et la date où elle a été faite.`,
        `**Une vue de toute l’étude :** les étapes à faire, par personne, et celles dont la date posée est passée.`,
      ], after: [
        `Le dossier n’est complet que lorsque sa dernière étape est cochée ; il peut alors partir aux archives. Le choix du canal pour un rappel, SMS, message ou notification, est détaillé ici : [les notifications, quel canal pour quel message](${L.notifications}).`,
      ] },
      { heading: 'Les sommes par dossier : ce qui est entré, pour quoi, ce qui est sorti, ce qui reste', body: [
        `Le cahier des sommes est souvent le dernier à quitter le papier. Le logiciel le remplace par un relevé par dossier, tenu au jour le jour.`,
      ], list: [
        `**Chaque entrée est rattachée à un dossier :** la date, qui a payé, le mode de paiement, et pour quoi.`,
        `**Chaque sortie aussi :** la date, à qui, pour quoi, et la pièce qui la justifie, scannée et jointe.`,
        `**Ce qui reste,** par dossier, calculé à partir des entrées et des sorties, et jamais saisi à la main.`,
        `**Un relevé par dossier et par client,** que l’on peut remettre ou envoyer.`,
        `**Les règles de l’étude.** Les catégories, les validations, qui peut saisir et qui peut valider : l’étude les règle selon ses propres règles et avec son comptable.`,
        `**Une écriture ne s’efface pas.** Une erreur se corrige par une nouvelle écriture, avec la raison et le nom de qui l’a faite.`,
        `**Le lien avec la comptabilité de l’étude,** par un export ou une liaison avec le logiciel du comptable, selon ce qu’il utilise.`,
      ], after: [
        `Les questions juridiques, comptables et fiscales sur les sommes reçues des clients sortent du cadre de cette page : le logiciel tient les sommes comme l’étude et son comptable le décident.`,
        `Le suivi des loyers d’un bien mis en location est un autre sujet, avec son propre outil : [logiciel de gestion locative](${L.locative}).`,
      ] },
      { heading: 'Les honoraires et la note remise au client', body: [
        `La note d’honoraires se prépare à partir du dossier, sans tout reprendre à la main.`,
      ], list: [
        `**Les éléments de la note** viennent du dossier : les parties, l’acte, et ce que l’étude a choisi d’y faire figurer.`,
        `**Le calcul suit la règle que l’étude saisit.** Le logiciel ne propose aucun montant et ne fixe aucun barème.`,
        `**Le notaire relit et valide** la note avant qu’elle soit remise.`,
        `**La note est numérotée** selon la règle de l’étude, et rangée dans le dossier.`,
        `**Le règlement est rattaché à la note,** et le relevé du dossier le montre.`,
        `**En arabe ou en français,** selon le modèle choisi.`,
      ], after: [
        `Les règles sur les honoraires et les questions fiscales sortent du cadre de cette page : le logiciel applique ce que l’étude a saisi.`,
      ] },
      { heading: 'Les archives scannées et la recherche dans le texte : un acte d’il y a des années, retrouvé en une minute', body: [
        `Les armoires d’une étude gardent des années d’actes. Le logiciel ne les remplace pas ; il permet d’y retrouver un acte sans y passer la matinée.`,
      ], list: [
        `**Les actes signés sont scannés** et rangés dans leur dossier, avec le numéro et la date.`,
        `**La reconnaissance de caractères lit le scan :** le texte devient cherchable, en français comme en arabe. La qualité se vérifie sur quelques pages avant de lancer le reste.`,
        `**La recherche** fouille le texte, le nom d’une partie, le bien, le numéro ou une période ; le résultat s’ouvre à la bonne page.`,
        `**L’accès respecte les droits :** une recherche ne montre que ce que la personne a le droit d’ouvrir.`,
        `**Le papier reste où l’étude le garde.** Le logiciel note où se trouve l’original : l’armoire, la boîte, l’étagère.`,
        `**Une demande de copie se suit** comme un petit dossier : qui l’a demandée, quand, et ce qui a été remis.`,
      ], after: [
        `Numériser des années d’archives est un projet à part, qui se fait par ordre d’utilité : d’abord ce que l’étude ouvre souvent. La méthode est décrite ici : [archiver ses documents, plan de classement et recherche](${L.archiver}). Ce que l’étude doit conserver, et comment, relève de règles que cette page ne décrit pas.`,
      ] },
      { heading: 'Le suivi du client : où en est mon dossier, ce qui manque, le rendez-vous, et ce qui reste invisible', body: [
        `Le client veut trois réponses : où en est mon dossier, qu’est-ce qui manque encore, quand est le rendez-vous. Il peut les recevoir sans appeler.`,
      ], list: [
        `**Par message,** aux étapes que l’étude a choisies : dossier ouvert, pièce reçue, pièce qui manque, rendez-vous fixé, acte signé.`,
        `**Ou dans un petit espace** sur son téléphone : l’étape du dossier, la liste de ce qui manque, la date du rendez-vous, et les documents que l’étude décide de partager.`,
        `**Déposer une pièce** depuis cet espace : elle arrive sur sa ligne de la liste, en attente du contrôle du clerc.`,
        `**Une connexion simple,** par un code reçu sur le téléphone ; chacun ne voit que ses dossiers.`,
        `**Ce qui reste invisible :** les notes internes, les projets en cours, ce qui concerne les autres parties quand l’étude le décide, les autres dossiers, et tout ce que l’étude n’a pas ouvert.`,
      ], after: [
        `La construction d’un espace client a sa page : [comment créer un espace client](${L.espace}).`,
      ] },
      { heading: 'Qui voit quoi : notaire, clercs, secrétaire, comptable, l’accès dossier par dossier, et le journal', body: [
        `Dans une étude, tout le monde ne voit pas tout. Le logiciel le règle par des rôles, et l’écrit dans un journal.`,
      ], list: [
        `**Chaque personne a son compte,** même sur un ordinateur partagé.`,
        `**Le notaire** voit tout, valide les projets, les notes et les étapes qu’il s’est réservées, et règle les droits.`,
        `**Le clerc** travaille sur ses dossiers : les pièces, le projet, le rendez-vous, les étapes.`,
        `**La secrétaire** ouvre les dossiers, tient l’agenda, reçoit les pièces et répond au client avec ce que l’étude lui ouvre.`,
        `**Le comptable** voit les sommes et les notes, sans forcément voir le contenu des actes.`,
        `**L’accès dossier par dossier.** Un dossier peut être fermé à tous, sauf aux personnes que le notaire désigne.`,
        `**Un journal** de qui a ouvert, modifié, imprimé ou envoyé quoi, et quand. Une correction ne cache pas la valeur d’avant.`,
      ], after: [
        `Ces sujets ont leur page : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'La confidentialité en pratique : où sont les données, qui les administre, les sauvegardes, ce qui sort de l’étude', body: [
        `La confidentialité ne se lit pas dans une brochure. Elle se lit dans des réponses précises, à obtenir par écrit avant de choisir un outil.`,
      ], list: [
        `**Où sont les données.** Sur un serveur dans l’étude, chez un hébergeur en Algérie, ou en Europe. Chaque montage a ses contraintes : une pièce fermée et quelqu’un pour s’en occuper dans le premier cas, un lien internet fiable dans les autres.`,
        `**Qui les administre.** Une personne a forcément les clés du serveur. L’étude doit connaître son nom et ce qu’elle peut voir, et savoir que ses accès sont tracés eux aussi.`,
        `**Les sauvegardes.** Où elles sont, si elles sont chiffrées, et quand la restauration a été essayée pour la dernière fois.`,
        `**Ce qui sort de l’étude.** Les messages aux clients et l’espace client : la liste de ce qui quitte le serveur est écrite, et courte. Un message peut dire « une pièce manque à votre dossier » sans en dire plus.`,
        `**Ce qui ne sort pas.** Le contenu des actes, les pièces, les sommes, le journal. Si l’étude utilise l’IA, elle tourne sur un modèle privé : c’est le sujet de la partie suivante.`,
      ], after: [
        `Ce que les règles de la profession ou la loi demandent pour ces données n’est pas décrit ici : c’est une question à part, que l’étude connaît mieux que nous. Cette page décrit seulement ce que le logiciel sait faire.`,
        `Pour le côté technique : [héberger en Algérie ou en Europe](${L.heberger}), et [si le serveur meurt demain : sauvegardes et restauration testée](${L.sauvegarde}).`,
      ] },
      { heading: 'Logiciel notaire et IA : un modèle privé qui cherche, lit et prépare, relu par le notaire', body: [
        `L’IA peut faire gagner du temps sur trois tâches d’une étude : retrouver ce que l’étude a déjà écrit, lire un document scanné, et ne pas partir d’une page blanche. À une condition : elle travaille sur les fichiers de l’étude, et le notaire relit tout.`,
        `**Où tourne le modèle.** Un assistant public en ligne, comme ChatGPT, reçoit le texte qu’on lui colle : ce texte quitte l’étude. L’autre voie est un modèle de langage privé, installé sur les serveurs de l’étude ou en Europe, sur un serveur réservé à l’étude. Les dossiers ne passent par aucun assistant public, et le modèle ne répond qu’à partir de ce que la personne a le droit d’ouvrir.`,
      ], list: [
        `**Retrouver une clause ou un acte passé** dans les archives de l’étude, avec le document et la page d’où vient le passage.`,
        `**Lire un document scanné** et en tirer des champs (un nom, une date, un numéro) que le clerc confirme un par un avant qu’ils entrent dans le dossier.`,
        `**Préparer un premier projet** à partir du modèle de l’étude et des données du dossier, en laissant en blanc ce qu’il ne sait pas. Le notaire le lit et le corrige, toujours.`,
        `**Préparer un message au client** pour une pièce qui manque, que le clerc relit avant de l’envoyer.`,
      ], after: [
        `Un assistant qui répond avec vos documents, cite la page et sait dire « je ne sais pas » est décrit dans [le chatbot d’entreprise qui répond avec vos documents](${L.chatbot}). Lire des documents et en tirer des champs : [mettre de l’IA dans une application](${L.extraction}). Le choix du modèle et de la machine : [déployer un modèle d’IA sur ses serveurs](${L.llm}).`,
      ] },
      { heading: 'Ce que l’IA ne doit pas faire dans une étude', body: [
        `Un modèle de langage écrit des phrases plausibles. Plausible ne veut pas dire exact. Le logiciel est donc construit pour que quatre choses n’arrivent pas.`,
      ], list: [
        `**Décider.** L’IA ne choisit ni une clause, ni une date, ni ce qu’il faut répondre à un client. Elle prépare ; le notaire décide.`,
        `**Inventer une référence.** Un modèle peut produire une référence qui a l’air vraie et qui n’existe pas. L’assistant de l’étude ne cite donc que des passages trouvés dans les fichiers de l’étude, avec le document et la page. Ce qu’il ne trouve pas, il le dit.`,
        `**Envoyer quoi que ce soit de lui-même.** Aucun message, aucun projet, aucun document ne part sans qu’une personne l’ait relu et envoyé. Un texte produit par l’IA reste marqué comme brouillon jusqu’à la validation.`,
        `**Lire ce qui est fermé.** L’assistant respecte les accès : il ne répond pas à une personne avec un dossier qu’elle n’a pas le droit d’ouvrir.`,
      ], after: [
        `Avant la mise en service, l’étude prépare une liste de questions dont elle connaît la réponse, et vérifie ce que l’assistant répond. Cette liste se rejoue à chaque changement de modèle. L’IA ne donne pas de conseil juridique, et cette page non plus.`,
      ] },
      { heading: 'Reprendre les chemises, le registre et les anciens dossiers', body: [
        `Une étude ne part jamais de zéro. Elle a des chemises, un registre, des modèles dans Word, parfois un tableau Excel des dossiers. Voici un ordre qui tient.`,
      ], preOrdered: [
        `**Les dossiers ouverts d’abord.** Leur liste, les parties, le bien, l’étape, le clerc en charge, et pour chacun les pièces déjà reçues et celles qui manquent.`,
        `**Les étapes après la signature en cours,** avec leurs dates, relues par la personne qui les suit. C’est l’étape qui ne se délègue pas.`,
        `**Les sommes des dossiers ouverts,** reprises dossier par dossier et vérifiées avec le comptable avant la bascule.`,
        `**Les modèles de l’étude,** transformés en modèles à champs, et relus par le notaire.`,
        `**Le registre et la numérotation,** repris pour que le premier acte saisi dans le logiciel suive le dernier acte du papier, selon la règle de l’étude.`,
        `**Les anciens dossiers et le papier utile,** numérisés par ordre d’utilité. Numériser toutes les armoires d’un coup est un projet à part.`,
      ], after: [
        `**Le papier s’arrête à une date.** À partir de ce jour, une pièce, une étape ou une somme qui n’est pas dans le logiciel n’existe pas pour l’étude. Sans cette règle, deux registres vivent côte à côte, et l’un des deux a tort.`,
        `Nettoyer un fichier Excel, repérer les doublons et répéter la bascule avant le jour J : [reprendre ses données d’Excel ou d’un ancien logiciel](${L.reprise}).`,
      ] },
      { heading: 'Logiciel notaire du marché, gratuit ou sur mesure : comment décider', body: [
        `Il existe des logiciels pour notaires tout faits, et il est possible d’en faire construire un. Cette page n’en nomme aucun : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un logiciel du marché convient** quand votre étude travaille comme il le prévoit : ses types de dossiers, ses listes de pièces, ses modèles, sa façon de tenir les sommes. Il est disponible tout de suite, et d’autres études l’utilisent déjà.`,
        `**Il convient moins** quand il faut le contourner chaque jour : des écrans pensés pour un autre pays, l’arabe mal géré dans les actes et dans la recherche, des données hébergées là où vous ne le voulez pas, une IA qui envoie vos textes à l’extérieur.`,
        `**Un logiciel notaire gratuit, ou un ensemble Word, Excel et dossiers partagés,** peut suffire à une petite étude pour commencer. Demandez alors où sont les données, qui fait les sauvegardes, qui corrige quand quelque chose casse, et comment on récupère tout le jour où l’on change.`,
        `**Le sur-mesure se justifie pour ce qui vous est propre :** vos modèles à champs, vos listes de pièces et vos étapes, un espace client à votre image, un assistant sur un modèle privé, un lien avec les outils de votre comptable.`,
        `**Un mélange est fréquent :** un produit pour le cœur, et du sur-mesure autour, par exemple l’espace client ou l’assistant.`,
      ], after: [
        `Avant de choisir, faites dérouler devant vous un dossier complet, avec vos vraies habitudes : l’ouverture, une pièce qui manque et le message au client, un projet rempli depuis le dossier et relu, un rendez-vous avec sa vérification, une étape après la signature avec son rappel, une somme reçue et une somme versée, un acte ancien retrouvé. Ce que le produit ne sait pas faire est la liste de vos besoins particuliers.`,
        `La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}). Suivre des contrats dans la durée, leurs échéances et leurs avenants, relève d’un autre outil : [logiciel de gestion des contrats](${L.contrats}).`,
      ] },
      { heading: 'Ce qui tourne mal : trois erreurs', body: [
        `Les projets de logiciel d’étude qui échouent se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Des modèles qui gardent des noms.** Les modèles ont été faits en copiant d’anciens actes, et un nom, un bien ou une date y est resté. Le logiciel le reproduit dans chaque nouveau projet. Le remède : des modèles à champs, relus une fois par le notaire, sans aucun texte réel à l’intérieur.`,
        `**Une liste de pièces que personne ne met à jour.** La liste a été écrite le premier jour, puis les habitudes ont changé. Les clercs ajoutent les pièces de tête, et la liste ne veut plus rien dire. Le remède : une personne responsable de chaque liste, et une liste corrigée dès qu’un clerc a dû la contourner.`,
        `**Des sommes tenues hors du logiciel.** Le cahier continue « par sécurité », ou le comptable garde son propre tableau. Les deux ne disent plus la même chose. Le remède : une date d’arrêt du cahier, et chaque somme saisie dans le dossier le jour où elle entre ou sort.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se règlent par des décisions de l’étude, prises avant la mise en service.`,
      ] },
      { heading: 'Les meilleurs logiciels pour notaires et les meilleures entreprises pour en développer un : comment juger', body: [
        `Quel est le meilleur logiciel notaire, le meilleur logiciel de gestion d’étude notariale, et quelle est la meilleure entreprise pour en développer un en Algérie ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend de la taille de votre étude, de vos habitudes et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Développement de logiciel sur mesure (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listIt})`,
        `[Entreprises d’IA en Algérie](${L.listIa})`,
        `[Top entreprises d’intelligence artificielle (critères publiés)](${L.listTopIa})`,
        `[Hébergeurs web et cloud](${L.listHeb})`,
        `[Data centers en Algérie](${L.listDc})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels pour notaires : elles servent à situer les sociétés qui construisent, qui hébergent ou qui font de l’IA. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Le projet se remplit-il depuis le dossier ?** Demandez un projet rédigé devant vous avec un de vos modèles, et cherchez un champ resté vide.`,
        `**Qui écrit la liste des pièces, et que se passe-t-il quand elle change ?** Demandez à modifier une liste, puis à voir un dossier en cours.`,
        `**Le logiciel signale-t-il une pièce d’identité qui expire avant un rendez-vous ?** Faites-en saisir une devant vous.`,
        `**Qui saisit les étapes après la signature, et leurs dates ?** Le logiciel doit les recevoir de l’étude, pas les inventer.`,
        `**Le relevé d’un dossier se lit-il en une page ?** Demandez celui d’un dossier avec plusieurs entrées et sorties.`,
        `**La recherche lit-elle un acte scanné, en arabe comme en français ?** Essayez avec un de vos documents.`,
        `**Que voit exactement le client ?** Demandez à vous connecter comme un client.`,
        `**Où tourne l’IA, et que cite-t-elle ?** Demandez sur quelle machine tourne le modèle, et une réponse avec sa source.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire le logiciel de votre étude', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, l’hébergement, la reprise des dossiers et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel notaire du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [intelligence artificielle](${L.ai}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de personnes à l’étude et de dossiers ouverts, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel notaire ?', a: `C’est un seul système, partagé par toute l’étude notariale, qui tient au même endroit ce qui fait un dossier : son type, les parties et leur rôle, le bien ou la société concernés, les pièces reçues et celles qui manquent, le projet d’acte et ses versions, le rendez-vous de signature, les étapes après la signature, les sommes reçues et versées, et les honoraires. On l’appelle aussi logiciel de gestion d’étude notariale. Chaque donnée y est saisie une fois, et toute l’étude la retrouve.` },
        { q: 'Quelle différence avec des chemises, Word et un tableau Excel ?', a: `Les chemises gardent le papier, Word garde les actes, Excel garde une liste ; aucun des trois ne relie une pièce, un acte, une étape et une somme au même dossier. Dans un logiciel notaire, tout est attaché au dossier : on sait où il en est sans chercher la chemise, on sait ce qui manque, et le projet reprend les données sans qu’on les retape.` },
        { q: 'Un logiciel de rédaction d’actes notariés : comment l’acte est-il rempli ?', a: `À partir des modèles de l’étude, où les noms, le bien, les montants et les dates sont des champs. Le logiciel les remplit depuis le dossier, et un champ vide reste surligné. Chaque modification crée une version, et le notaire relit le projet avant la signature. Le logiciel ne fournit aucun texte d’acte : les modèles sont ceux de l’étude.` },
        { q: 'Le logiciel connaît-il les règles du notariat, les formalités ou les délais ?', a: `Non. L’étude saisit ses propres types de dossiers, ses listes de pièces, ses étapes après la signature, ses dates, sa numérotation et ses règles ; le logiciel les applique et rappelle ce qui est à faire. Cette page ne donne aucune règle, aucune formalité et aucun délai ; les questions juridiques, fiscales et réglementaires sortent de son cadre.` },
        { q: 'Comment suivre les pièces manquantes d’un dossier ?', a: `Chaque type de dossier a sa liste de pièces, écrite par l’étude. Dans chaque dossier, chaque pièce a un état (demandée, reçue, contrôlée) et son scan joint. Pour ce qui manque, le logiciel prépare un message au client, que le clerc relit et envoie, et il garde la trace de chaque relance. Le client n’est plus appelé trois fois pour la même pièce.` },
        { q: 'Comment le logiciel tient-il les sommes reçues et versées pour un dossier ?', a: `Chaque entrée et chaque sortie est rattachée à un dossier, avec la date, la personne, le motif et la pièce qui la justifie. Ce qui reste est calculé, jamais saisi à la main, et un relevé se tire par dossier et par client. Les catégories, les validations et les droits suivent les règles de l’étude et de son comptable. Cette page ne décrit aucune règle juridique, comptable ou fiscale sur ces sommes.` },
        { q: 'Comment retrouver un acte signé il y a des années ?', a: `Les actes signés sont scannés et lus par reconnaissance de caractères : leur texte devient cherchable, en français comme en arabe. On cherche par nom, par bien, par numéro ou par période, et le résultat s’ouvre à la bonne page, dans les dossiers que la personne a le droit d’ouvrir. Le logiciel note aussi où se trouve l’original papier.` },
        { q: 'Que voit le client, et que ne voit-il pas ?', a: `Ce que l’étude décide d’ouvrir : l’étape de son dossier, les pièces qui manquent, la date du rendez-vous et les documents partagés. Les notes internes, les projets en cours et les autres dossiers restent invisibles. Le client se connecte par un code reçu sur son téléphone, ou reçoit simplement des messages aux étapes que l’étude a choisies.` },
        { q: 'Une étude peut-elle utiliser l’IA sans confier ses dossiers à un assistant public ?', a: `Oui, avec un modèle de langage privé, installé sur les serveurs de l’étude ou en Europe, sur un serveur réservé à l’étude. L’assistant retrouve une clause ou un acte passé dans les archives de l’étude, lit un document scanné en champs que le clerc confirme, et prépare un premier projet depuis le modèle de l’étude. Le notaire relit et corrige toujours ; l’IA ne décide rien, n’invente aucune référence et n’envoie rien d’elle-même.` },
        { q: 'Existe-t-il un logiciel notaire gratuit ?', a: `Il existe des outils gratuits pour écrire des documents, tenir un tableau ou partager des fichiers, et une petite étude peut commencer avec eux. Ils ne relient pas les pièces, l’acte, les étapes et les sommes à un même dossier. Avant de choisir un outil gratuit, demandez où sont les données, qui fait les sauvegardes, qui corrige quand quelque chose casse, et comment on récupère tout le jour où l’on change.` },
        { q: 'Logiciel notaire du marché ou sur mesure : comment choisir ?', a: `Un logiciel du marché convient quand l’étude travaille comme il le prévoit. Le sur-mesure se justifie pour ce qui vous est propre : vos modèles à champs, vos listes de pièces et vos étapes, un espace client, un assistant sur un modèle privé, un lien avec les outils de votre comptable. Un mélange est fréquent. Avant de choisir, faites dérouler un dossier complet avec vos vraies habitudes : ce que le produit ne sait pas faire est la liste de vos besoins particuliers.` },
        { q: 'Qui peut développer un logiciel de gestion d’étude notariale en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre étude se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA. Cette page ne donne aucun prix : il dépend du nombre d’utilisateurs, de ce qui est construit et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Sept scènes, un seul manque : personne ne voit le dossier entier au même moment.' },
      { after: 5, text: 'Ce qui est dans le dossier ne se retape pas dans l’acte.' },
    ],
    cta: { eyebrow: 'Le logiciel de votre étude', title: 'Parlons de vos dossiers, de vos actes et de vos sommes', body: 'Envoyez trois lignes : le nombre de personnes à l’étude et de dossiers ouverts, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: '/logiciels-avocats-notaires-algerie/', kind: 'Liste', name: 'Logiciels pour avocats et notaires en Algérie : la liste vérifiée' },
      { href: L.avocat, kind: 'Cabinet d’avocats', name: 'Logiciel avocat : dossiers, audiences, échéances, honoraires, IA privée' },
      { href: L.contrats, kind: 'Contrats', name: 'Logiciel de gestion des contrats : contrathèque, échéances, versions, alertes' },
      { href: L.archiver, kind: 'Documents', name: 'Archiver ses documents : plan de classement, noms des fichiers, recherche' },
      { href: L.chatbot, kind: 'Assistant IA', name: 'Un assistant qui répond avec vos documents et cite la page' },
      { href: L.llm, kind: 'IA privée', name: 'Déployer un modèle d’IA sur ses serveurs' },
      { href: L.extraction, kind: 'Lire les documents', name: 'Mettre de l’IA dans une application : recherche, extraction, classement' },
      { href: L.droits, kind: 'Accès', name: 'Rôles, droits et journal d’audit : qui voit quoi' },
      { href: L.espace, kind: 'Espace client', name: 'Créer un espace client : suivi de dossier, documents, connexion par code' },
      { href: L.reprise, kind: 'Reprise', name: 'Reprendre ses données Excel dans une nouvelle application' },
      { href: L.locative, kind: 'Immobilier', name: 'Logiciel de gestion locative : loyers, quittances, relances, espace locataire' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Notary software · Notarial office · Files, deeds, documents, sums, private AI · Algeria · 2027', title: 'Notary software in Algeria (2027): for the notarial office, files, deeds, documents, steps after signing, sums per file and private AI, and how it is built',
    dek: 'Notary software in Algeria (“logiciel notaire”): what management software for a notarial office does when each file is a cardboard folder travelling from desk to desk, the list of documents still missing is in a clerk’s head, a deed is drafted by copying last month’s deed and the sums are noted in a notebook. The file; the parties; the list of documents; drafting from the office’s own templates; the signing appointment, the number and the register; the steps after signing; the sums per file; fees; archives and search; the client’s follow-up; access; confidentiality; AI on a private model; taking over what exists; off-the-shelf, free or custom software, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Notary software', 'Software for notaries', 'Notarial deed drafting software', 'Notarial office management software', 'Free notary software', 'Software for a notarial office', 'Tracking documents and steps after signing', 'Private AI for a notarial office'],
    intro: [
      `**Notary software (“logiciel notaire” in French) is the tool that keeps, for each file of the notarial office, the parties, the property or company concerned, the documents received and those still missing, the deed and its versions, the signing appointment, the steps that follow, and the sums received and paid out.** Each piece of data is typed once. The notary, the clerks, the secretary and the accountant see the same file at the same moment.`,
      `This page is for the notary who runs an office in Algeria, with clerks, a secretary and sometimes an accountant. You may have searched for “logiciel notaire”, “logiciel notariat”, “logiciel de rédaction d’actes notariés”, “logiciel de gestion d’étude notariale” or “logiciel notaire gratuit”. It says what such software does, how it is built, where an off-the-shelf product is enough, and how to decide.`,
      `**It gives no legal information. It states no rule of notarial practice, no formality, no deadline, no rule on clients’ money, on registers, on archives, on professional secrecy or on data protection, and cites no text. The office enters its own steps, dates, numbering and rules in the software; legal, tax and regulatory questions are outside this page. It names no product and gives no price; every figure in the examples and in the drawings is a constructed example.**`,
    ],
    sections: [
      { heading: 'The folder that travels from desk to desk: seven scenes from an office', body: [
        `Here is an office built for the example: one notary, two clerks, a secretary, and an accountant who comes in on some days. Everything in it is invented: it is a constructed example. A notary will still recognise their own week.`,
      ], list: [
        `**The travelling folder.** Each file is a cardboard folder that moves from one desk to the next. When the client calls, nobody can say at once where their file stands: the folder has to be found first.`,
        `**The list in someone’s head.** The documents still missing are in the head of the clerk who follows the file. The client is called three times for the same paper, by two different people.`,
        `**Last month’s deed.** A deed is drafted by copying last month’s deed and replacing the names. A name from the old deed stays in the new one; it is caught at the read-through, or it is not.`,
        `**The appointment and the expired document.** The signing appointment is set. On the day, one party’s identity document is no longer valid, and the appointment has to be made again.`,
        `**The sheet of next steps.** After signing, the steps that follow are noted on a sheet slipped into the folder. One step is forgotten, and it is noticed late.`,
        `**The notebook of sums.** The money received for a file is noted in a notebook. Saying what was received, what was paid out and what remains takes an afternoon.`,
        `**The deed from years ago.** A client asks for a copy of a deed signed long ago. The search through the cupboards takes a morning.`,
      ], after: [
        `None of these scenes comes from carelessness. An office has always worked on paper, and paper holds as long as the same people follow the same files. When files multiply, it takes a place where each file has its record, its documents, its deed, its steps and its sums, and where everyone sees the same thing at the same moment. This page describes that place, and how it is built.`,
      ] },
      { heading: 'The short answer: what notary software does, in twelve lines', body: [
        `Notary software, also called notarial office management software, is one system shared by the whole office. Here is what it keeps.`,
      ], list: [
        `**The file, at the centre:** its type, the parties and their roles, the property or company concerned, the clerk in charge, its stage.`,
        `**The parties,** typed once and reused everywhere, with their scanned identity documents and their expiry dates watched.`,
        `**The list of documents** per type of file, set by the office: what is received, what is missing, and a message to the client for what is missing.`,
        `**Drafting** from the office’s own templates, with the file’s data inserted, versions kept and a read-through before signing.`,
        `**The diary of signings,** with a check before each appointment.`,
        `**The office’s numbering and register of deeds,** as the office keeps them, filled from the file.`,
        `**The steps after signing,** as a list, with dates the office enters, a person in charge and reminders.`,
        `**The sums per file:** what came in, for what, what went out, what remains, with a statement per file and per client.`,
        `**Fees** and the note given to the client.`,
        `**Scanned archives,** with search through the text of the deeds.`,
        `**The client’s follow-up,** by message or in a small space, and access by role with a log.`,
        `**AI on a private model,** which searches, reads and prepares; the notary reads it through and decides.`,
      ], after: [
        `**Who can build it in Algeria?** Off-the-shelf notary software fits when your office works the way it expects. Software written for your office is asked of a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a web platform or an AI system; this page also points to sourced lists of companies, with no ranking.`,
        `Software for a law firm is a neighbouring subject, covered here: [law firm software](${L.avocat}). In a notarial office there are no hearings: the subject is the deed, the documents to gather, the steps after signing and the sums per file. What follows details each point, starting with the file.`,
      ] },
      { heading: 'The file at the centre: its type, the parties, the property, the clerk in charge, its stage', body: [
        `Everything starts from the file. It is the thing everyone opens, and everything else attaches to it: the documents, the deed, the appointment, the steps, the sums.`,
        `**Choose a stage of the file: the folder lands on the desk of that stage, the lists tick themselves, and the drawing says what the client can be told at that moment.**`,
      ], visual: 'parcours', after: [
        `In this constructed example, the file has five documents on the office’s list and three steps after signing, numbered and not named. These numbers are chosen for the drawing: each office sets its own list and its own steps, type of file by type of file.`,
        `What the drawing shows: at each stage, the secretary who picks up the phone can tell the client where their file stands, without looking for the folder. Here is what a file carries.`,
      ], ordered: [
        `**The type of file.** The list of types is the office’s own. Each type has its list of documents, its deed template and its steps after signing, set by the office.`,
        `**The parties and their roles.** Each party is linked to its record, with the role it holds in this file. The same person can hold one role here and another elsewhere.`,
        `**The property or company concerned.** Its description is typed once, with the documents that relate to it, and the draft deed takes it from there.`,
        `**The clerk in charge,** and the notary who follows the file. A file with nobody in charge shows at once.`,
        `**The stage.** Opened, documents gathered, draft read, signed, steps done, archived: the names of the stages are the ones the office chooses.`,
        `**The file number,** following the office’s rule, and the date it was opened.`,
        `**The history.** Who did what, and when: a document received, a call, a version of the draft, a step ticked.`,
      ] },
      { heading: 'The parties: typed once, reused everywhere, with their identity documents and expiry dates watched', body: [
        `A party often comes back: a person who signs a second deed, a company that signs several. Its record is typed once, then reused in every file where it appears.`,
      ], list: [
        `**The party’s record.** A person or a company, with what the office chose to note: the name, the contact details, and the other fields the office defines.`,
        `**Scanned identity documents,** attached to the record, with their expiry date typed once, and the name of the person who checked them.`,
        `**Expiry dates watched.** When a document expires before a planned appointment, the software tells the clerk, at the moment the office chose, and not on the day of signing.`,
        `**One record per person.** Before creating one, the software looks for an existing record, to avoid duplicates and typing mistakes.`,
        `**Roles per file.** The same record can be “party A” here and “party B” elsewhere, without being copied.`,
        `**Representatives,** when a party is represented: the representative’s record, linked to the party’s, with the document the office asks for.`,
      ], after: [
        `What an identity document must be, and what has to be checked, is for the notary and the rules that apply to them; this page says nothing about it. The software keeps the document, its date, and the person who checked it.`,
      ] },
      { heading: 'The list of documents per type of file: what is in, what is missing, and the message to the client', body: [
        `This is the heart of the clerk’s work, and often what is most missing: a written list, the same for everyone, of what has to be gathered for a file.`,
        `**Change the number of open files: the shelves fill up, each folder waiting for a document carries a tag, each folder with a step past its date carries a band, and the drawing says what one person’s memory still holds at that size.**`,
      ], visual: 'etagere', after: [
        `In this constructed example, each block of 20 files has 3 files waiting for a document and 1 file with a step after signing that has passed the date the office had set. That split is invented for the drawing, like the limit of 40 files beyond which one memory overflows: these are neither measurements, nor normal values, nor targets. With 60 files, still in this constructed example, that makes 9 files waiting for a document and 3 passed dates.`,
        `What the drawing shows is not that split. It is that with one list per file, “what is missing, and from whom?” reads on one screen, whatever the size of the office. Here is how the list is built.`,
      ], ordered: [
        `**One list per type of file,** written once by the office. The software copies it into each new file of that type.`,
        `**Each document has a state:** requested, received, checked, or refused with the reason. Who received it, and when, stays on record.`,
        `**The scanned document is attached** to its line. Nobody looks for it in a drawer or a mailbox any more.`,
        `**A message to the client for what is missing,** prepared from the list, in Arabic or French, by SMS, email or WhatsApp depending on what the client agreed to. The clerk reads it before sending it.`,
        `**A follow-up at the moment the office chose,** and a record of who was chased, when, and for which document. The client is no longer called three times for the same paper.`,
        `**A list that changes.** When the office changes a list, new files take the new version; files in progress keep theirs, unless the office decides to update them.`,
      ] },
      { heading: 'Drafting the deed: the office’s templates, the file’s data inserted, versions, a read-through', body: [
        `This is what people look for when they type “logiciel de rédaction d’actes notariés”. The rule is simple: what is in the file is not retyped in the deed.`,
        `**Choose what the draft deed takes from the file: each item taken fills its block; each retyped item is highlighted as the risk of something left over from last month’s deed.**`,
      ], visual: 'projet', after: [
        `At the start of the drawing, three items come from the file (the parties, the property, the dates) and three are retyped (the amounts, the clauses, the annexes). The six items are chosen for the drawing, and the amounts are written in units. What the drawing shows: each retyped item is a place where a name, a figure or a date from the old deed can stay.`,
        `Here is how drafting is built.`,
      ], ordered: [
        `**The office’s templates.** The deed templates are the office’s own, written and kept up to date by it, in Word or in the software’s editor. The software supplies no deed text.`,
        `**Fields instead of names.** In the template, “party A”, “the property”, an amount or a date are fields. The software fills them from the file; there is no name left to replace by hand.`,
        `**Amounts in figures and in words,** when the template calls for it, written from the same value, so that they cannot contradict each other.`,
        `**Optional blocks.** A clause that applies only to some files is a block the clerk ticks or not, among the choices the office built into its template.`,
        `**Empty fields show.** A field the file does not fill stays highlighted in the draft, and a draft that has one does not move to the next stage.`,
        `**Versions.** Each change creates a version, with its author and its date. Two versions can be compared, and you know which one was read.`,
        `**A read-through before signing.** The notary reads the draft and marks it as read. A change made afterwards sends it back for reading.`,
        `**The template has a version too.** When the office corrects a template, new drafts take the new version, and you know which version each deed was drafted with.`,
      ] },
      { heading: 'The signing appointment: the diary, the check before it, the number and the register', body: [
        `A signing appointment brings together people who sometimes come from far away. The software helps make sure it does not have to be made again.`,
      ], list: [
        `**The diary of signings,** per notary and per room, with the file opened from the appointment.`,
        `**The check before each appointment.** At the moment the office chose, the software reads the file again: are all the documents in, does an identity document expire before the date, has the draft been read, are the expected sums noted as received. Whatever is wrong shows up, with the name of the person in charge.`,
        `**A message to the parties** to confirm the appointment, if they agreed to it.`,
        `**After signing,** the file moves to the next stage, and the signed deed, scanned, joins the file.`,
        `**The office’s numbering.** The deed’s number follows the rule the office entered; it is given once, and never reused.`,
        `**The office’s register of deeds,** as the office keeps it, fills in from the file: the date, the number, the type, the parties. The office chooses the columns and keeps its own form.`,
      ], after: [
        `What the numbering and the register must contain is for the office and the rules that apply to it; this page does not describe it. The software is set up with the rule and the columns the office provides.`,
      ] },
      { heading: 'After signing: the office’s steps, with dates, a person in charge and reminders', body: [
        `After signing, the work goes on. Many offices call these steps the formalities. This page names none of them: the office enters them itself, type of file by type of file.`,
      ], list: [
        `**A list of steps per type of file,** written by the office and copied into each file at the moment of signing.`,
        `**A date for each step,** which the office enters, or computes with its own rule. The software proposes no date of its own.`,
        `**One person in charge** per step, and only one.`,
        `**Reminders** to the person in charge, at the moment the office chose, then, with no answer, to another person named in advance.`,
        `**A step is ticked with its proof:** the document received back, scanned and attached, and the date it was done.`,
        `**A view of the whole office:** the steps to do, per person, and those whose set date has passed.`,
      ], after: [
        `The file is complete only when its last step is ticked; it can then go to the archives. Choosing the channel for a reminder, SMS, message or notification, is covered here: [notifications, which channel for which message](${L.notifications}).`,
      ] },
      { heading: 'The sums per file: what came in, for what, what went out, what remains', body: [
        `The notebook of sums is often the last thing to leave paper. The software replaces it with a statement per file, kept day by day.`,
      ], list: [
        `**Each sum in is linked to a file:** the date, who paid, the means of payment, and what for.`,
        `**Each sum out too:** the date, to whom, what for, and the document that supports it, scanned and attached.`,
        `**What remains,** per file, computed from the sums in and out, and never typed by hand.`,
        `**A statement per file and per client,** which can be handed over or sent.`,
        `**The office’s rules.** The categories, the approvals, who may enter and who may approve: the office sets them by its own rules and with its accountant.`,
        `**An entry is never erased.** A mistake is corrected by a new entry, with the reason and the name of who made it.`,
        `**The link with the office’s accounts,** by an export or a connection to the accountant’s software, depending on what they use.`,
      ], after: [
        `Legal, accounting and tax questions about sums received from clients are outside this page: the software keeps the sums the way the office and its accountant decide.`,
        `Tracking the rent of a property that is let is another subject, with its own tool: [rental management software](${L.locative}).`,
      ] },
      { heading: 'Fees and the note given to the client', body: [
        `The fee note is prepared from the file, without retyping everything by hand.`,
      ], list: [
        `**The items of the note** come from the file: the parties, the deed, and what the office chose to show on it.`,
        `**The calculation follows the rule the office enters.** The software proposes no amount and sets no scale.`,
        `**The notary reads and approves** the note before it is handed over.`,
        `**The note is numbered** following the office’s rule, and filed in the file.`,
        `**The payment is linked to the note,** and the file’s statement shows it.`,
        `**In Arabic or French,** depending on the template chosen.`,
      ], after: [
        `Rules on fees and tax questions are outside this page: the software applies what the office has entered.`,
      ] },
      { heading: 'Scanned archives and search through the text: a deed from years ago, found in a minute', body: [
        `An office’s cupboards hold years of deeds. The software does not replace them; it lets you find a deed in them without spending the morning there.`,
      ], list: [
        `**Signed deeds are scanned** and filed in their file, with the number and the date.`,
        `**Character recognition reads the scan:** the text becomes searchable, in French and in Arabic. The quality is checked on a few pages before running the rest.`,
        `**Search** goes through the text, a party’s name, the property, the number or a period; the result opens at the right page.`,
        `**Access follows the rights:** a search shows only what the person is allowed to open.`,
        `**The paper stays where the office keeps it.** The software notes where the original is: the cupboard, the box, the shelf.`,
        `**A request for a copy is followed** like a small file: who asked, when, and what was handed over.`,
      ], after: [
        `Scanning years of archives is a project of its own, done in order of use: first what the office opens often. The method is described here: [archiving documents, filing plan and search](${L.archiver}). What the office must keep, and how, falls under rules this page does not describe.`,
      ] },
      { heading: 'The client’s follow-up: where my file stands, what is missing, the appointment, and what stays hidden', body: [
        `The client wants three answers: where does my file stand, what is still missing, when is the appointment. They can get them without calling.`,
      ], list: [
        `**By message,** at the stages the office chose: file opened, document received, document missing, appointment set, deed signed.`,
        `**Or in a small space** on their phone: the stage of the file, the list of what is missing, the date of the appointment, and the documents the office decides to share.`,
        `**Uploading a document** from that space: it lands on its line of the list, waiting for the clerk’s check.`,
        `**A simple sign-in,** with a code received on the phone; each person sees only their own files.`,
        `**What stays hidden:** internal notes, drafts in progress, what concerns the other parties when the office decides so, other files, and anything the office has not opened.`,
      ], after: [
        `Building a client space has its own page: [how to create a client space](${L.espace}).`,
      ] },
      { heading: 'Who sees what: notary, clerks, secretary, accountant, access file by file, and the log', body: [
        `In an office, not everyone sees everything. The software sets this with roles, and writes it in a log.`,
      ], list: [
        `**Each person has their own account,** even on a shared computer.`,
        `**The notary** sees everything, approves the drafts, the notes and the steps they kept for themselves, and sets the rights.`,
        `**The clerk** works on their files: the documents, the draft, the appointment, the steps.`,
        `**The secretary** opens files, keeps the diary, receives documents and answers the client with what the office opens to them.`,
        `**The accountant** sees the sums and the notes, without necessarily seeing the content of the deeds.`,
        `**Access file by file.** A file can be closed to everyone except the people the notary names.`,
        `**A log** of who opened, changed, printed or sent what, and when. A correction does not hide the value before it.`,
      ], after: [
        `These subjects have their own page: [roles, rights and the audit log](${L.droits}).`,
      ] },
      { heading: 'Confidentiality in practice: where the data sits, who administers it, backups, what leaves the office', body: [
        `Confidentiality is not read in a brochure. It is read in precise answers, to be obtained in writing before choosing a tool.`,
      ], list: [
        `**Where the data sits.** On a server in the office, with a host in Algeria, or in Europe. Each setup has its constraints: a locked room and someone to look after it in the first case, a reliable internet link in the others.`,
        `**Who administers it.** Someone necessarily holds the keys to the server. The office must know their name and what they can see, and know that their access is logged too.`,
        `**Backups.** Where they are, whether they are encrypted, and when restoring was last tried.`,
        `**What leaves the office.** Messages to clients and the client space: the list of what leaves the server is written down, and short. A message can say “a document is missing from your file” and nothing more.`,
        `**What does not leave.** The content of the deeds, the documents, the sums, the log. If the office uses AI, it runs on a private model: that is the subject of the next part.`,
      ], after: [
        `What the rules of the profession or the law ask for this data is not described here: it is a separate question, which the office knows better than we do. This page only describes what the software can do.`,
        `For the technical side: [hosting in Algeria or in Europe](${L.heberger}), and [if the server dies tomorrow: backups and tested restore](${L.sauvegarde}).`,
      ] },
      { heading: 'Notary software and AI: a private model that searches, reads and prepares, read through by the notary', body: [
        `AI can save time on three tasks in an office: finding what the office has already written, reading a scanned document, and not starting from a blank page. On one condition: it works on the office’s files, and the notary reads everything.`,
        `**Where the model runs.** A public online assistant, such as ChatGPT, receives the text you paste into it: that text leaves the office. The other way is a private language model, installed on the office’s servers or in Europe, on a server reserved for the office. The files go through no public assistant, and the model answers only from what the person is allowed to open.`,
      ], list: [
        `**Finding a clause or a past deed** in the office’s archives, with the document and the page the passage comes from.`,
        `**Reading a scanned document** and turning it into fields (a name, a date, a number) that the clerk confirms one by one before they enter the file.`,
        `**Preparing a first draft** from the office’s template and the file’s data, leaving blank what it does not know. The notary reads and corrects it, always.`,
        `**Preparing a message to the client** about a missing document, which the clerk reads before sending.`,
      ], after: [
        `An assistant that answers with your documents, cites the page and can say “I don’t know” is described in [the company chatbot that answers with your documents](${L.chatbot}). Reading documents and turning them into fields: [putting AI into an application](${L.extraction}). Choosing the model and the machine: [deploying an AI model on your own servers](${L.llm}).`,
      ] },
      { heading: 'What AI must not do in a notarial office', body: [
        `A language model writes plausible sentences. Plausible does not mean exact. So the software is built so that four things do not happen.`,
      ], list: [
        `**Deciding.** AI chooses no clause, no date, and not what to answer a client. It prepares; the notary decides.`,
        `**Inventing a reference.** A model can produce a reference that looks real and does not exist. So the office’s assistant only cites passages found in the office’s files, with the document and the page. What it does not find, it says.`,
        `**Sending anything by itself.** No message, no draft, no document leaves unless a person has read it and sent it. A text produced by AI stays marked as a draft until it is approved.`,
        `**Reading what is closed.** The assistant follows access rights: it does not answer a person with a file they are not allowed to open.`,
      ], after: [
        `Before going live, the office prepares a list of questions whose answers it knows, and checks what the assistant answers. The list is replayed at each change of model. AI gives no legal advice, and neither does this page.`,
      ] },
      { heading: 'Taking over the folders, the register and the old files', body: [
        `An office never starts from zero. It has folders, a register, templates in Word, sometimes an Excel sheet of files. Here is an order that holds.`,
      ], preOrdered: [
        `**Open files first.** Their list, the parties, the property, the stage, the clerk in charge, and for each one the documents already received and those still missing.`,
        `**The steps after signing in progress,** with their dates, read through by the person who follows them. This is the stage that cannot be delegated.`,
        `**The sums of the open files,** taken over file by file and checked with the accountant before the switch.`,
        `**The office’s templates,** turned into templates with fields, and read through by the notary.`,
        `**The register and the numbering,** taken over so that the first deed entered in the software follows the last paper deed, by the office’s rule.`,
        `**Old files and useful paper,** scanned in order of use. Scanning every cupboard at once is a project of its own.`,
      ], after: [
        `**Paper stops on a date.** From that day, a document, a step or a sum that is not in the software does not exist for the office. Without that rule, two registers live side by side, and one of them is wrong.`,
        `Cleaning an Excel file, spotting duplicates and rehearsing the switch before the day: [taking your data over from Excel or old software](${L.reprise}).`,
      ] },
      { heading: 'Off-the-shelf, free or custom notary software: how to decide', body: [
        `Ready-made software for notaries exists, and it is possible to have one built. This page names none: we cannot check them for you. Here is how to decide.`,
      ], list: [
        `**Off-the-shelf software fits** when your office works the way it expects: its types of files, its lists of documents, its templates, its way of keeping the sums. It is available at once, and other offices already use it.`,
        `**It fits less** when it has to be worked around every day: screens designed for another country, Arabic poorly handled in deeds and in search, data hosted where you do not want it, an AI that sends your texts outside.`,
        `**Free notary software, or a set of Word, Excel and shared folders,** can be enough for a small office to start. Then ask where the data sits, who makes the backups, who fixes things when something breaks, and how you get everything back the day you change.`,
        `**A custom build is justified for what is yours:** your templates with fields, your lists of documents and your steps, a client space in your image, an assistant on a private model, a link with your accountant’s tools.`,
        `**A mix is common:** a product for the core, and custom work around it, such as the client space or the assistant.`,
      ], after: [
        `Before choosing, have a complete file run in front of you, with your real habits: the opening, a missing document and the message to the client, a draft filled from the file and read through, an appointment with its check, a step after signing with its reminder, a sum received and a sum paid out, an old deed found again. What the product cannot do is the list of your particular needs.`,
        `The question is covered in full here: [custom or existing software, how to choose](${L.choisir}). Following contracts over time, their deadlines and amendments, belongs to another tool: [contract management software](${L.contrats}).`,
      ] },
      { heading: 'What goes wrong: three mistakes', body: [
        `Office software projects that fail look alike. Here is what comes back.`,
      ], list: [
        `**Templates that keep names.** The templates were made by copying old deeds, and a name, a property or a date stayed in. The software repeats it in each new draft. The remedy: templates with fields, read through once by the notary, with no real text inside.`,
        `**A list of documents nobody updates.** The list was written on the first day, then habits changed. Clerks add documents from memory, and the list no longer means anything. The remedy: one person responsible for each list, and a list corrected as soon as a clerk has had to work around it.`,
        `**Sums kept outside the software.** The notebook carries on “to be safe”, or the accountant keeps their own sheet. The two no longer say the same thing. The remedy: a date when the notebook stops, and each sum typed into the file on the day it comes in or goes out.`,
      ], after: [
        `None of these mistakes is technical. They are settled by decisions of the office, taken before going live.`,
      ] },
      { heading: 'The best software for notaries and the best companies to build one: how to judge', body: [
        `Which is the best notary software, the best notarial office management software, and which is the best company to build one in Algeria? We rank nobody here, and we name no product: the answer depends on the size of your office, your habits and what you already have. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Custom software development (described projects)](${L.listSur})`,
        `[IT companies in Algeria](${L.listIt})`,
        `[AI companies in Algeria](${L.listIa})`,
        `[Top artificial intelligence companies (published criteria)](${L.listTopIa})`,
        `[Web hosting and cloud](${L.listHeb})`,
        `[Data centers in Algeria](${L.listDc})`,
      ], after: [
        `None of these pages is a list of software for notaries: they help you place the companies that build, host or work on AI. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Does the draft fill in from the file?** Ask for a draft made in front of you with one of your templates, and look for a field left empty.`,
        `**Who writes the list of documents, and what happens when it changes?** Ask to change a list, then to see a file in progress.`,
        `**Does the software flag an identity document that expires before an appointment?** Have one entered in front of you.`,
        `**Who enters the steps after signing, and their dates?** The software must receive them from the office, not invent them.`,
        `**Does a file’s statement read on one page?** Ask for one for a file with several sums in and out.`,
        `**Does search read a scanned deed, in Arabic and in French?** Try it with one of your own documents.`,
        `**What exactly does the client see?** Ask to sign in as a client.`,
        `**Where does the AI run, and what does it cite?** Ask which machine the model runs on, and for an answer with its source.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your office’s software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The screens, the roles, the hosting, the takeover of existing files and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If off-the-shelf notary software already covers your need, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [artificial intelligence](${L.ai}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of people at the office and of open files, the tools already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is notary software?', a: `It is one system, shared by the whole notarial office, that keeps in one place what makes a file: its type, the parties and their roles, the property or company concerned, the documents received and those still missing, the draft deed and its versions, the signing appointment, the steps after signing, the sums received and paid out, and the fees. It is also called notarial office management software. Each piece of data is typed once, and the whole office finds it again.` },
        { q: 'How is it different from folders, Word and an Excel sheet?', a: `Folders keep paper, Word keeps deeds, Excel keeps a list; none of the three links a document, a deed, a step and a sum to the same file. In notary software, everything is attached to the file: you know where it stands without looking for the folder, you know what is missing, and the draft takes the data without it being retyped.` },
        { q: 'Deed drafting software: how is the deed filled in?', a: `From the office’s own templates, where the names, the property, the amounts and the dates are fields. The software fills them from the file, and an empty field stays highlighted. Each change creates a version, and the notary reads the draft before signing. The software supplies no deed text: the templates are the office’s own.` },
        { q: 'Does the software know the rules of notarial practice, the formalities or the deadlines?', a: `No. The office enters its own types of files, lists of documents, steps after signing, dates, numbering and rules; the software applies them and reminds people of what is to be done. This page gives no rule, no formality and no deadline; legal, tax and regulatory questions are outside it.` },
        { q: 'How do you follow the missing documents of a file?', a: `Each type of file has its list of documents, written by the office. In each file, each document has a state (requested, received, checked) and its scan attached. For what is missing, the software prepares a message to the client, which the clerk reads and sends, and it keeps a record of each follow-up. The client is no longer called three times for the same document.` },
        { q: 'How does the software keep the sums received and paid out for a file?', a: `Each sum in and each sum out is linked to a file, with the date, the person, the reason and the document that supports it. What remains is computed, never typed by hand, and a statement can be printed per file and per client. Categories, approvals and rights follow the rules of the office and its accountant. This page describes no legal, accounting or tax rule on these sums.` },
        { q: 'How do you find a deed signed years ago?', a: `Signed deeds are scanned and read by character recognition: their text becomes searchable, in French and in Arabic. You search by name, property, number or period, and the result opens at the right page, in the files the person is allowed to open. The software also notes where the paper original is.` },
        { q: 'What does the client see, and what do they not see?', a: `What the office decides to open: the stage of their file, the missing documents, the date of the appointment and the shared documents. Internal notes, drafts in progress and other files stay hidden. The client signs in with a code received on their phone, or simply receives messages at the stages the office chose.` },
        { q: 'Can an office use AI without handing its files to a public assistant?', a: `Yes, with a private language model, installed on the office’s servers or in Europe, on a server reserved for the office. The assistant finds a clause or a past deed in the office’s archives, reads a scanned document into fields the clerk confirms, and prepares a first draft from the office’s template. The notary always reads and corrects; the AI decides nothing, invents no reference and sends nothing by itself.` },
        { q: 'Is there free notary software?', a: `There are free tools to write documents, keep a sheet or share files, and a small office can start with them. They do not link the documents, the deed, the steps and the sums to one file. Before choosing a free tool, ask where the data sits, who makes the backups, who fixes things when something breaks, and how you get everything back the day you change.` },
        { q: 'Off-the-shelf or custom notary software: how to choose?', a: `Off-the-shelf software fits when the office works the way it expects. A custom build is justified for what is yours: your templates with fields, your lists of documents and your steps, a client space, an assistant on a private model, a link with your accountant’s tools. A mix is common. Before choosing, have a complete file run with your real habits: what the product cannot do is the list of your particular needs.` },
        { q: 'Who can build notarial office management software in Algeria, and what does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your office is asked of a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app, a web platform or an AI system. This page gives no price: it depends on the number of users, what is built and the hosting, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Seven scenes, one gap: nobody sees the whole file at the same moment.' },
      { after: 5, text: 'What is in the file is not retyped in the deed.' },
    ],
    cta: { eyebrow: 'Your office’s software', title: 'Let’s talk about your files, your deeds and your sums', body: 'Send three lines: the number of people at the office and of open files, the tools already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: '/logiciels-avocats-notaires-algerie/', kind: 'List', name: 'Software for lawyers and notaries in Algeria: the verified list' },
      { href: L.avocat, kind: 'Law firm', name: 'Law firm software: case files, hearings, deadlines, fees, private AI' },
      { href: L.contrats, kind: 'Contracts', name: 'Contract management software: register, deadlines, versions, alerts' },
      { href: L.archiver, kind: 'Documents', name: 'Archiving documents: filing plan, file names, search' },
      { href: L.chatbot, kind: 'AI assistant', name: 'An assistant that answers with your documents and cites the page' },
      { href: L.llm, kind: 'Private AI', name: 'Deploying an AI model on your own servers' },
      { href: L.extraction, kind: 'Reading documents', name: 'Putting AI into an application: search, extraction, classification' },
      { href: L.droits, kind: 'Access', name: 'Roles, rights and the audit log: who sees what' },
      { href: L.espace, kind: 'Client space', name: 'Creating a client space: case follow-up, documents, sign-in by code' },
      { href: L.reprise, kind: 'Takeover', name: 'Taking your Excel data into a new application' },
      { href: L.locative, kind: 'Property', name: 'Rental management software: rents, receipts, reminders, tenant space' },
      { href: L.choisir, kind: 'Custom software', name: 'Custom or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج الموثّق · مكتب التوثيق · الملفات، العقود، الوثائق، المبالغ، ذكاء اصطناعي خاص · الجزائر · ${I(2027)}`, title: 'برنامج الموثّق في الجزائر (2027): لمكتب التوثيق، الملفات، العقود، الوثائق، المراحل بعد التوقيع، المبالغ حسب الملف والذكاء الاصطناعي الخاص، وكيف يُبنى',
    dek: `برنامج الموثّق في الجزائر (${I('logiciel notaire')}): ما يفعله برنامج تسيير مكتب التوثيق حين يكون كل ملف حافظة كرتونية تنتقل من مكتب إلى مكتب، وتكون قائمة الوثائق الناقصة في رأس مساعد واحد، ويُحرَّر العقد بنسخ عقد الشهر الماضي، وتُسجَّل المبالغ في دفتر. الملف؛ والأطراف؛ وقائمة الوثائق؛ والتحرير انطلاقاً من نماذج المكتب؛ وموعد التوقيع والترقيم والسجلّ؛ والمراحل بعد التوقيع؛ والمبالغ حسب الملف؛ والأتعاب؛ والأرشيف والبحث؛ ومتابعة الزبون؛ والصلاحيات؛ والسرّية؛ والذكاء الاصطناعي على نموذج خاص؛ واستعادة الموجود؛ برنامج جاهز أم مجاني أم على المقاس، والشركات التي تُستشار.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج الموثّق', 'برنامج التوثيق', 'برنامج تحرير العقود التوثيقية', 'برنامج تسيير مكتب التوثيق', 'برنامج موثّق مجاني', 'برنامج لمكتب التوثيق', 'متابعة الوثائق والمراحل بعد التوقيع', 'ذكاء اصطناعي خاص لمكتب التوثيق'],
    intro: [
      `**برنامج الموثّق هو الأداة التي تمسك، لكل ملف في مكتب التوثيق، الأطراف، والعقار أو الشركة المعنية، والوثائق التي وصلت والتي تنقص، والعقد ونسخه، وموعد التوقيع، والمراحل التي تليه، والمبالغ المستلَمة والمدفوعة.** كل معلومة تُدخَل فيه مرة واحدة. ويرى الموثّق والمساعدون والسكرتارية والمحاسب الملف نفسه، في اللحظة نفسها.`,
      `هذه الصفحة موجّهة إلى الموثّق الذي يسيّر مكتباً في الجزائر، مع مساعديه وسكرتارية وأحياناً محاسب. ربما بحثتم عن ${I('« logiciel notaire »')} أو ${I('« logiciel notariat »')} أو ${I('« logiciel de rédaction d’actes notariés »')} أو ${I('« logiciel de gestion d’étude notariale »')} أو ${I('« logiciel notaire gratuit »')}. تقول الصفحة ما يفعله هذا البرنامج، وكيف يُبنى، وأين يكفي منتَج جاهز، وكيف تقرّرون.`,
      `**لا تعطي هذه الصفحة أي معلومة قانونية. لا تذكر أي قاعدة من قواعد العمل التوثيقي، ولا أي إجراء، ولا أي أجل، ولا أي قاعدة تخصّ أموال الزبائن أو السجلّات أو الأرشيف أو السرّ المهني أو حماية البيانات، ولا تستشهد بأي نص. المكتب يُدخل في البرنامج مراحله وتواريخه وترقيمه وقواعده؛ والأسئلة القانونية والجبائية والتنظيمية خارج إطار هذه الصفحة. ولا تسمّي أي منتَج، ولا تعطي أي سعر؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.**`,
    ],
    sections: [
      { heading: 'الحافظة التي تنتقل من مكتب إلى مكتب: سبعة مشاهد من مكتب توثيق', body: [
        `هذا مكتب مركَّب للمثال: موثّق، ومساعدان، وسكرتارية، ومحاسب يأتي في بعض الأيام. كل ما فيه مخترَع: إنه مثال مركّب. ومع ذلك سيتعرّف فيه الموثّق على أسبوعه.`,
      ], list: [
        `**الحافظة المسافرة.** كل ملف حافظة كرتونية تنتقل من مكتب إلى آخر. وحين يتصل الزبون، لا أحد يستطيع أن يقول فوراً أين وصل ملفه: يجب أولاً العثور على الحافظة.`,
        `**القائمة في رأس واحد.** الوثائق التي ما زالت ناقصة موجودة في رأس المساعد الذي يتابع الملف. ويُتصل بالزبون ثلاث مرات من أجل الورقة نفسها، من شخصين مختلفين.`,
        `**عقد الشهر الماضي.** يُحرَّر العقد بنسخ عقد الشهر الماضي وتغيير الأسماء. ويبقى اسم من العقد القديم في الجديد؛ فيُرى عند المراجعة، أو لا يُرى.`,
        `**الموعد والوثيقة المنتهية.** موعد التوقيع محدَّد. وفي اليوم نفسه، لم تعد وثيقة هوية أحد الأطراف صالحة، ويجب إعادة الموعد.`,
        `**ورقة ما بعد التوقيع.** بعد التوقيع، تُكتب المراحل التالية على ورقة توضع في الحافظة. وتُنسى مرحلة، ولا يُنتبه لذلك إلا متأخراً.`,
        `**دفتر المبالغ.** المال المستلَم لملف ما يُسجَّل في دفتر. ومعرفة ما استُلم وما دُفع وما بقي تأخذ مساءً كاملاً.`,
        `**عقد منذ سنوات.** يطلب زبون نسخة من عقد وُقّع منذ زمن طويل. والبحث في الخزائن يأخذ صباحاً كاملاً.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه إهمال. مكتب التوثيق يعمل بالورق منذ الأزل، والورق يصمد ما دام الأشخاص أنفسهم يتابعون الملفات نفسها. وحين تكثر الملفات، يلزم مكان يكون فيه لكل ملف بطاقته ووثائقه وعقده ومراحله ومبالغه، ويرى فيه الجميع الشيء نفسه في اللحظة نفسها. وهذه الصفحة تصف هذا المكان، وكيف يُبنى.`,
      ] },
      { heading: 'الجواب المختصر: ما يفعله برنامج الموثّق، في اثني عشر سطراً', body: [
        `برنامج الموثّق، ويُسمّى أيضاً برنامج تسيير مكتب التوثيق، نظام واحد يتقاسمه المكتب كله. وهذا ما يمسكه.`,
      ], list: [
        `**الملف، في المركز:** نوعه، والأطراف وأدوارهم، والعقار أو الشركة المعنية، والمساعد المسؤول، ومرحلته.`,
        `**الأطراف،** تُدخَل مرة واحدة وتُستعمل في كل مكان، مع وثائق هويتهم الممسوحة ضوئياً وتواريخ انتهائها تحت المراقبة.`,
        `**قائمة الوثائق** حسب نوع الملف، يضعها المكتب: ما وصل، وما ينقص، ورسالة إلى الزبون بما ينقص.`,
        `**التحرير** انطلاقاً من نماذج المكتب، مع إدراج معطيات الملف، وحفظ النسخ، ومراجعة قبل التوقيع.`,
        `**أجندة التوقيعات،** مع تحقّق قبل كل موعد.`,
        `**ترقيم المكتب وسجلّ عقوده،** كما يمسكهما المكتب، يُملآن من الملف.`,
        `**المراحل بعد التوقيع،** في قائمة، بتواريخ يُدخلها المكتب، وشخص مسؤول، وتذكيرات.`,
        `**المبالغ حسب الملف:** ما دخل، ولأجل ماذا، وما خرج، وما بقي، مع كشف لكل ملف ولكل زبون.`,
        `**الأتعاب** والمذكرة التي تُسلَّم للزبون.`,
        `**الأرشيف الممسوح ضوئياً،** مع بحث في نص العقود.`,
        `**متابعة الزبون،** برسالة أو في فضاء صغير، وصلاحيات حسب الدور مع سجلّ.`,
        `**ذكاء اصطناعي على نموذج خاص،** يبحث ويقرأ ويحضّر؛ والموثّق يراجع ويقرّر.`,
      ], after: [
        `**من يستطيع بناءه في الجزائر؟** برنامج الموثّق الجاهز يناسب حين يعمل مكتبكم كما يتوقّع. والبرنامج المكتوب لمكتبكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس، أو منصة ويب، أو نظام ذكاء اصطناعي؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر للشركات، دون ترتيب.`,
        `برنامج مكتب المحاماة موضوع مجاور، يُعالَج هنا: [برنامج المحامي](${L.avocat}). وفي مكتب التوثيق لا توجد جلسات: الموضوع هو العقد، والوثائق التي تُجمَع، والمراحل بعد التوقيع، والمبالغ حسب الملف. وما يلي يفصّل كل نقطة، بدءاً بالملف.`,
      ] },
      { heading: 'الملف في المركز: نوعه، والأطراف، والعقار، والمساعد المسؤول، ومرحلته', body: [
        `كل شيء ينطلق من الملف. هو الشيء الذي يفتحه الجميع، ويتعلّق به كل الباقي: الوثائق، والعقد، والموعد، والمراحل، والمبالغ.`,
        `**اختاروا مرحلة من مراحل الملف: توضع الحافظة على مكتب تلك المرحلة، وتُؤشَّر القوائم، ويقول الرسم ما يمكن الرد به على الزبون في تلك اللحظة.**`,
      ], visual: 'parcours', after: [
        `في هذا المثال المركّب، للملف خمس وثائق في قائمة المكتب، وثلاث مراحل بعد التوقيع، مرقَّمة وغير مسمّاة. هذه الأعداد اختيرت للرسم: كل مكتب يضع قائمته ومراحله، نوعاً بنوع.`,
        `ما يُظهره الرسم: في كل مرحلة، تستطيع السكرتارية التي تردّ على الهاتف أن تقول للزبون أين وصل ملفه، دون البحث عن الحافظة. وهذا ما يحمله الملف.`,
      ], ordered: [
        `**نوع الملف.** قائمة الأنواع هي قائمة المكتب. ولكل نوع قائمة وثائقه، ونموذج عقده، ومراحله بعد التوقيع، يضبطها المكتب.`,
        `**الأطراف وأدوارهم.** كل طرف مربوط ببطاقته، مع الدور الذي يشغله في هذا الملف. وقد يكون للشخص نفسه دور هنا ودور آخر في ملف غيره.`,
        `**العقار أو الشركة المعنية.** وصفهما يُدخَل مرة واحدة، مع الوثائق المتعلقة بهما، ويأخذه مشروع العقد منه.`,
        `**المساعد المسؤول،** والموثّق الذي يتابع الملف. والملف الذي لا مسؤول عنه يظهر فوراً.`,
        `**المرحلة.** مفتوح، الوثائق مكتملة، المشروع مراجَع، موقَّع، المراحل اللاحقة منجَزة، مؤرشَف: أسماء المراحل هي التي يختارها المكتب.`,
        `**رقم الملف،** حسب قاعدة المكتب، وتاريخ فتحه.`,
        `**السجلّ.** من فعل ماذا، ومتى: وثيقة وصلت، أو مكالمة، أو نسخة من المشروع، أو مرحلة أُشّر عليها.`,
      ] },
      { heading: 'الأطراف: تُدخَل مرة واحدة، وتُستعمل في كل مكان، مع وثائق الهوية وتواريخ انتهائها تحت المراقبة', body: [
        `الطرف يعود كثيراً: شخص يوقّع عقداً ثانياً، أو شركة توقّع عدة عقود. بطاقته تُدخَل مرة واحدة، ثم تُستعمل في كل ملف يظهر فيه.`,
      ], list: [
        `**بطاقة الطرف.** شخص أو شركة، مع ما اختار المكتب تسجيله: الاسم، ووسائل الاتصال، والحقول الأخرى التي يحدّدها المكتب.`,
        `**وثائق الهوية الممسوحة ضوئياً،** مرفقة بالبطاقة، مع تاريخ انتهائها يُدخَل مرة واحدة، واسم الشخص الذي راجعها.`,
        `**تواريخ الانتهاء تحت المراقبة.** حين تنتهي صلاحية وثيقة قبل موعد مقرَّر، ينبّه البرنامج المساعد، في اللحظة التي اختارها المكتب، لا يوم التوقيع.`,
        `**بطاقة واحدة لكل شخص.** قبل إنشاء بطاقة، يبحث البرنامج إن كانت موجودة، لتجنّب التكرار وأخطاء الكتابة.`,
        `**الأدوار حسب الملف.** البطاقة نفسها قد تكون «الطرف أ» هنا و«الطرف ب» في ملف آخر، دون أن تُنسخ.`,
        `**الممثّلون،** حين يكون الطرف ممثَّلاً: بطاقة الممثّل، مربوطة ببطاقة الطرف، مع الوثيقة التي يطلبها المكتب.`,
      ], after: [
        `ما يجب أن تكون عليه وثيقة الهوية، وما يجب التحقق منه، يعود إلى الموثّق والقواعد التي تنطبق عليه؛ ولا تقول هذه الصفحة شيئاً عن ذلك. والبرنامج يحفظ الوثيقة، وتاريخها، والشخص الذي راجعها.`,
      ] },
      { heading: 'قائمة الوثائق حسب نوع الملف: ما وصل، وما ينقص، والرسالة إلى الزبون', body: [
        `هذا قلب عمل المساعد، وغالباً أكثر ما ينقص: قائمة مكتوبة، واحدة للجميع، بما يجب جمعه لملف ما.`,
        `**غيّروا عدد الملفات المفتوحة: تمتلئ الرفوف، وكل حافظة تنتظر وثيقة تحمل بطاقة، وكل حافظة فات تاريخ إحدى مراحلها تحمل شريطاً، ويقول الرسم ما تمسكه ذاكرة شخص واحد بعدُ عند هذا الحجم.**`,
      ], visual: 'etagere', after: [
        `في هذا المثال المركّب، في كل كتلة من ${I(20)} ملفاً: ${I(3)} ملفات تنتظر وثيقة، وملف ${I(1)} فيه مرحلة بعد التوقيع فات التاريخ الذي وضعه المكتب لها. هذا التوزيع مخترَع للرسم، مثل حدّ ${I(40)} ملفاً الذي لا تعود ذاكرة شخص واحد تكفي بعده: ليست قياسات، ولا قيماً عادية، ولا أهدافاً. ومع ${I(60)} ملفاً، دائماً في هذا المثال المركّب، يصبح العدد ${I(9)} ملفات تنتظر وثيقة و${I(3)} تواريخ فائتة.`,
        `ما يُظهره الرسم ليس هذا التوزيع. بل أنه مع قائمة لكل ملف، يُقرأ سؤال «ما الذي ينقص، وعند من؟» على شاشة، مهما كان حجم المكتب. وهكذا تُبنى القائمة.`,
      ], ordered: [
        `**قائمة لكل نوع ملف،** يكتبها المكتب مرة واحدة. والبرنامج ينسخها في كل ملف جديد من هذا النوع.`,
        `**لكل وثيقة حالة:** مطلوبة، أو وصلت، أو روجعت، أو رُفضت مع ذكر السبب. ويبقى مسجَّلاً من استلمها، ومتى.`,
        `**الوثيقة الممسوحة ضوئياً مرفقة** بسطرها. ولم يعد أحد يبحث عنها في درج أو في بريد إلكتروني.`,
        `**رسالة إلى الزبون بما ينقص،** تُحضَّر من القائمة، بالعربية أو بالفرنسية، عبر ${I('SMS')} أو البريد الإلكتروني أو ${I('WhatsApp')} حسب ما وافق عليه الزبون. ويقرؤها المساعد قبل إرسالها.`,
        `**تذكير في اللحظة التي اختارها المكتب،** مع أثر لمن ذُكِّر، ومتى، ولأي وثيقة. ولم يعد الزبون يُتصل به ثلاث مرات من أجل الورقة نفسها.`,
        `**قائمة تتغيّر.** حين يغيّر المكتب قائمة، تأخذ الملفات الجديدة النسخة الجديدة؛ وتحتفظ الملفات الجارية بنسختها، إلا إذا قرّر المكتب تحديثها.`,
      ] },
      { heading: 'تحرير العقد: نماذج المكتب، ومعطيات الملف مُدرَجة، ونسخ، ومراجعة', body: [
        `هذا ما يبحث عنه من يكتب ${I('« logiciel de rédaction d’actes notariés »')}. والقاعدة بسيطة: ما هو في الملف لا يُعاد كتابته في العقد.`,
        `**اختاروا ما يأخذه مشروع العقد من الملف: كل عنصر مأخوذ يملأ جزءه؛ وكل عنصر يُعاد كتابته يُظلَّل كخطر بقاء شيء من عقد الشهر الماضي.**`,
      ], visual: 'projet', after: [
        `في بداية الرسم، ثلاثة عناصر مأخوذة من الملف (الأطراف، والعقار، والتواريخ) وثلاثة يُعاد كتابتها (المبالغ، والبنود، والملاحق). العناصر الستة اختيرت للرسم، والمبالغ مكتوبة فيه بالوحدات. ما يُظهره الرسم: كل عنصر يُعاد كتابته مكان قد يبقى فيه اسم أو رقم أو تاريخ من العقد القديم.`,
        `وهكذا يُبنى التحرير.`,
      ], ordered: [
        `**نماذج المكتب.** نماذج العقود هي نماذج المكتب، يكتبها ويحدّثها بنفسه، في ${I('Word')} أو في محرّر البرنامج. والبرنامج لا يقدّم أي نص عقد.`,
        `**حقول مكان الأسماء.** في النموذج، «الطرف أ» و«العقار» والمبلغ والتاريخ حقول. والبرنامج يملؤها من الملف؛ فلا يبقى اسم يُستبدل باليد.`,
        `**المبالغ بالأرقام وبالحروف،** حين ينصّ النموذج على ذلك، تُكتب من القيمة نفسها، كي لا يتناقضا.`,
        `**أجزاء اختيارية.** البند الذي لا يخصّ إلا بعض الملفات جزء يؤشّر عليه المساعد أو لا، من بين الخيارات التي وضعها المكتب في نموذجه.`,
        `**الحقول الفارغة تظهر.** الحقل الذي لا يملؤه الملف يبقى مظلَّلاً في المشروع، والمشروع الذي فيه حقل فارغ لا ينتقل إلى المرحلة التالية.`,
        `**نسخ.** كل تعديل ينشئ نسخة، مع كاتبها وتاريخها. وتُقارن نسختان، ويُعرف أيّهما قُرئت.`,
        `**مراجعة قبل التوقيع.** يقرأ الموثّق المشروع ويؤشّر عليه بأنه مراجَع. وأي تعديل بعد ذلك يعيده إلى المراجعة.`,
        `**للنموذج نسخة هو أيضاً.** حين يصحّح المكتب نموذجاً، تأخذ المشاريع الجديدة النسخة الجديدة، ويُعرف بأي نسخة حُرّر كل عقد.`,
      ] },
      { heading: 'موعد التوقيع: الأجندة، والتحقق الذي يسبقه، والرقم، والسجلّ', body: [
        `موعد التوقيع يجمع أشخاصاً يأتون أحياناً من بعيد. والبرنامج يساعد على ألّا يُعاد.`,
      ], list: [
        `**أجندة التوقيعات،** لكل موثّق ولكل قاعة، مع فتح الملف من الموعد مباشرة.`,
        `**التحقق قبل كل موعد.** في اللحظة التي اختارها المكتب، يعيد البرنامج قراءة الملف: هل وصلت كل الوثائق، هل تنتهي صلاحية وثيقة هوية قبل التاريخ، هل رُوجع المشروع، هل سُجّلت المبالغ المنتظَرة على أنها مستلَمة. وما لا يسير كما يجب يظهر، مع اسم الشخص المسؤول.`,
        `**رسالة إلى الأطراف** لتأكيد الموعد، إن وافقوا على ذلك.`,
        `**بعد التوقيع،** ينتقل الملف إلى المرحلة التالية، وينضمّ العقد الموقَّع، ممسوحاً ضوئياً، إلى الملف.`,
        `**ترقيم المكتب.** رقم العقد يتبع القاعدة التي أدخلها المكتب؛ ويُعطى مرة واحدة، ولا يُعاد استعماله.`,
        `**سجلّ عقود المكتب،** كما يمسكه المكتب، يمتلئ من الملف: التاريخ، والرقم، والنوع، والأطراف. والمكتب يختار الأعمدة ويحافظ على الشكل الذي هو شكله.`,
      ], after: [
        `ما يجب أن يتضمنه الترقيم والسجلّ يعود إلى المكتب والقواعد التي تنطبق عليه؛ ولا تصفه هذه الصفحة. والبرنامج يُضبط بالقاعدة والأعمدة التي يقدّمها المكتب.`,
      ] },
      { heading: 'بعد التوقيع: مراحل المكتب، بتواريخ، وشخص مسؤول، وتذكيرات', body: [
        `بعد التوقيع، يستمر العمل. وكثير من المكاتب تسمّي هذه المراحل الإجراءات. ولا تسمّي هذه الصفحة أيّاً منها: المكتب هو من يُدخلها، نوعاً بنوع.`,
      ], list: [
        `**قائمة مراحل لكل نوع ملف،** يكتبها المكتب وتُنسخ في كل ملف لحظة التوقيع.`,
        `**تاريخ لكل مرحلة،** يُدخله المكتب، أو يحسبه بقاعدته الخاصة. والبرنامج لا يقترح أي تاريخ من عنده.`,
        `**شخص مسؤول** عن كل مرحلة، وواحد فقط.`,
        `**تذكيرات** للشخص المسؤول، في اللحظة التي اختارها المكتب، ثم، إن لم يأتِ رد، لشخص آخر معيَّن مسبقاً.`,
        `**المرحلة يُؤشَّر عليها مع دليلها:** الوثيقة التي عادت، ممسوحة ضوئياً ومرفقة، وتاريخ إنجازها.`,
        `**نظرة على المكتب كله:** المراحل التي يجب إنجازها، لكل شخص، والتي فات تاريخها المضبوط.`,
      ], after: [
        `لا يكتمل الملف إلا حين يُؤشَّر على آخر مرحلة فيه؛ وعندها يمكن أن ينتقل إلى الأرشيف. واختيار قناة التذكير، ${I('SMS')} أو رسالة أو إشعار، مفصَّل هنا: [الإشعارات، أي قناة لأي رسالة](${L.notifications}).`,
      ] },
      { heading: 'المبالغ حسب الملف: ما دخل، ولأجل ماذا، وما خرج، وما بقي', body: [
        `دفتر المبالغ غالباً آخر ما يغادر الورق. والبرنامج يعوّضه بكشف لكل ملف، يُمسك يوماً بيوم.`,
      ], list: [
        `**كل مبلغ داخل مربوط بملف:** التاريخ، ومن دفع، ووسيلة الدفع، ولأجل ماذا.`,
        `**وكل مبلغ خارج كذلك:** التاريخ، ولمن، ولأجل ماذا، والوثيقة التي تبرّره، ممسوحة ضوئياً ومرفقة.`,
        `**ما بقي،** لكل ملف، يُحسب من المبالغ الداخلة والخارجة، ولا يُدخَل باليد أبداً.`,
        `**كشف لكل ملف ولكل زبون،** يمكن تسليمه أو إرساله.`,
        `**قواعد المكتب.** الأصناف، والمصادقات، ومن يحق له الإدخال ومن يحق له المصادقة: يضبطها المكتب حسب قواعده ومع محاسبه.`,
        `**القيد لا يُمحى.** الخطأ يُصحَّح بقيد جديد، مع السبب واسم من قام به.`,
        `**الربط مع محاسبة المكتب،** بتصدير أو بربط مع برنامج المحاسب، حسب ما يستعمله.`,
      ], after: [
        `الأسئلة القانونية والمحاسبية والجبائية حول المبالغ المستلَمة من الزبائن خارج إطار هذه الصفحة: البرنامج يمسك المبالغ كما يقرّر المكتب ومحاسبه.`,
        `ومتابعة إيجارات عقار مؤجَّر موضوع آخر، له أداته الخاصة: [برنامج تسيير الإيجارات](${L.locative}).`,
      ] },
      { heading: 'الأتعاب والمذكرة التي تُسلَّم للزبون', body: [
        `مذكرة الأتعاب تُحضَّر من الملف، دون إعادة كتابة كل شيء باليد.`,
      ], list: [
        `**عناصر المذكرة** تأتي من الملف: الأطراف، والعقد، وما اختار المكتب أن يظهر فيها.`,
        `**الحساب يتبع القاعدة التي يُدخلها المكتب.** والبرنامج لا يقترح أي مبلغ، ولا يضع أي جدول.`,
        `**الموثّق يقرأ المذكرة ويصادق عليها** قبل تسليمها.`,
        `**المذكرة مرقَّمة** حسب قاعدة المكتب، ومحفوظة في الملف.`,
        `**الدفع مربوط بالمذكرة،** وكشف الملف يُظهره.`,
        `**بالعربية أو بالفرنسية،** حسب النموذج المختار.`,
      ], after: [
        `القواعد الخاصة بالأتعاب والأسئلة الجبائية خارج إطار هذه الصفحة: البرنامج يطبّق ما أدخله المكتب.`,
      ] },
      { heading: 'الأرشيف الممسوح ضوئياً والبحث في النص: عقد منذ سنوات، يُعثر عليه في دقيقة', body: [
        `خزائن مكتب التوثيق تحفظ سنوات من العقود. والبرنامج لا يعوّضها؛ بل يسمح بالعثور فيها على عقد دون قضاء الصباح كله.`,
      ], list: [
        `**العقود الموقَّعة تُمسح ضوئياً** وتُرتَّب في ملفاتها، مع الرقم والتاريخ.`,
        `**التعرّف الضوئي على الحروف يقرأ الصورة:** يصبح النص قابلاً للبحث، بالفرنسية كما بالعربية. وتُفحص الجودة على بضع صفحات قبل إطلاق الباقي.`,
        `**البحث** يفتّش في النص، واسم طرف، والعقار، والرقم، أو فترة زمنية؛ وتُفتح النتيجة في الصفحة الصحيحة.`,
        `**الوصول يحترم الصلاحيات:** البحث لا يُظهر إلا ما يحق للشخص فتحه.`,
        `**الورق يبقى حيث يحفظه المكتب.** والبرنامج يسجّل أين يوجد الأصل: الخزانة، أو العلبة، أو الرف.`,
        `**طلب النسخة يُتابَع** كملف صغير: من طلبها، ومتى، وما الذي سُلّم.`,
      ], after: [
        `رقمنة سنوات من الأرشيف مشروع قائم بذاته، يُنجَز حسب الأهمية: أولاً ما يفتحه المكتب كثيراً. والطريقة موصوفة هنا: [أرشفة الوثائق، مخطط الترتيب والبحث](${L.archiver}). وما يجب على المكتب حفظه، وكيف، يخضع لقواعد لا تصفها هذه الصفحة.`,
      ] },
      { heading: 'متابعة الزبون: أين وصل ملفي، وما الذي ينقص، والموعد، وما يبقى غير مرئي', body: [
        `الزبون يريد ثلاثة أجوبة: أين وصل ملفي، وما الذي ما زال ينقص، ومتى الموعد. ويمكنه أن يتلقّاها دون أن يتصل.`,
      ], list: [
        `**برسالة،** في المراحل التي اختارها المكتب: فُتح الملف، وصلت وثيقة، تنقص وثيقة، حُدّد الموعد، وُقّع العقد.`,
        `**أو في فضاء صغير** على هاتفه: مرحلة الملف، وقائمة ما ينقص، وتاريخ الموعد، والوثائق التي يقرّر المكتب مشاركتها.`,
        `**إيداع وثيقة** من هذا الفضاء: تصل إلى سطرها في القائمة، في انتظار مراجعة المساعد.`,
        `**دخول بسيط،** برمز يصل إلى الهاتف؛ وكل واحد لا يرى إلا ملفاته.`,
        `**ما يبقى غير مرئي:** الملاحظات الداخلية، والمشاريع الجارية، وما يخصّ الأطراف الأخرى حين يقرّر المكتب ذلك، والملفات الأخرى، وكل ما لم يفتحه المكتب.`,
      ], after: [
        `لبناء فضاء الزبون صفحته الخاصة: [كيف تنشئون فضاءً للزبون](${L.espace}).`,
      ] },
      { heading: 'من يرى ماذا: الموثّق، والمساعدون، والسكرتارية، والمحاسب، والصلاحية ملفاً بملف، والسجلّ', body: [
        `في مكتب التوثيق، لا يرى الجميع كل شيء. والبرنامج يضبط ذلك بأدوار، ويكتبه في سجلّ.`,
      ], list: [
        `**لكل شخص حسابه،** حتى على حاسوب مشترك.`,
        `**الموثّق** يرى كل شيء، ويصادق على المشاريع والمذكرات والمراحل التي احتفظ بها لنفسه، ويضبط الصلاحيات.`,
        `**المساعد** يعمل على ملفاته: الوثائق، والمشروع، والموعد، والمراحل.`,
        `**السكرتارية** تفتح الملفات، وتمسك الأجندة، وتستلم الوثائق، وتجيب الزبون بما يفتحه المكتب لها.`,
        `**المحاسب** يرى المبالغ والمذكرات، دون أن يرى بالضرورة محتوى العقود.`,
        `**الصلاحية ملفاً بملف.** يمكن غلق ملف أمام الجميع، إلا الأشخاص الذين يعيّنهم الموثّق.`,
        `**سجلّ** لمن فتح أو عدّل أو طبع أو أرسل ماذا، ومتى. والتصحيح لا يُخفي القيمة السابقة.`,
      ], after: [
        `لهذه المواضيع صفحتها: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'السرّية عملياً: أين توجد البيانات، ومن يديرها، والنسخ الاحتياطية، وما يخرج من المكتب', body: [
        `السرّية لا تُقرأ في كتيّب. بل تُقرأ في أجوبة دقيقة، تُطلب كتابياً قبل اختيار أي أداة.`,
      ], list: [
        `**أين توجد البيانات.** على خادم في المكتب، أو عند مستضيف في الجزائر، أو في أوروبا. ولكل ترتيب قيوده: غرفة مغلقة وشخص يعتني بها في الحالة الأولى، واتصال إنترنت موثوق في الحالات الأخرى.`,
        `**من يديرها.** شخص ما يملك بالضرورة مفاتيح الخادم. ويجب أن يعرف المكتب اسمه وما يستطيع رؤيته، وأن يعرف أن دخوله مسجَّل هو أيضاً.`,
        `**النسخ الاحتياطية.** أين هي، وهل هي مشفّرة، ومتى جُرّبت الاستعادة آخر مرة.`,
        `**ما يخرج من المكتب.** الرسائل إلى الزبائن وفضاء الزبون: قائمة ما يغادر الخادم مكتوبة، وقصيرة. ويمكن لرسالة أن تقول «تنقص وثيقة في ملفكم» دون زيادة.`,
        `**ما لا يخرج.** محتوى العقود، والوثائق، والمبالغ، والسجلّ. وإن استعمل المكتب الذكاء الاصطناعي، فهو يعمل على نموذج خاص: وهذا موضوع الجزء التالي.`,
      ], after: [
        `ما تطلبه قواعد المهنة أو القانون لهذه البيانات غير موصوف هنا: إنه سؤال مستقل، يعرفه المكتب أفضل منا. وهذه الصفحة تصف فقط ما يستطيع البرنامج فعله.`,
        `وللجانب التقني: [الاستضافة في الجزائر أم في أوروبا](${L.heberger})، و[إذا تعطّل الخادم غداً: النسخ الاحتياطية والاستعادة المجرَّبة](${L.sauvegarde}).`,
      ] },
      { heading: 'برنامج الموثّق والذكاء الاصطناعي: نموذج خاص يبحث ويقرأ ويحضّر، ويراجعه الموثّق', body: [
        `يمكن للذكاء الاصطناعي أن يوفّر الوقت في ثلاث مهام في المكتب: العثور على ما كتبه المكتب من قبل، وقراءة وثيقة ممسوحة ضوئياً، وعدم الانطلاق من صفحة بيضاء. بشرط واحد: أن يعمل على ملفات المكتب، وأن يراجع الموثّق كل شيء.`,
        `**أين يعمل النموذج.** المساعد العمومي على الإنترنت، مثل ${I('ChatGPT')}، يستقبل النص الذي يُلصق فيه: وهذا النص يغادر المكتب. والطريق الآخر نموذج لغوي خاص، مثبَّت على خوادم المكتب أو في أوروبا، على خادم مخصّص للمكتب. لا تمرّ الملفات عبر أي مساعد عمومي، ولا يجيب النموذج إلا انطلاقاً مما يحق للشخص فتحه.`,
      ], list: [
        `**العثور على بند أو عقد سابق** في أرشيف المكتب، مع الوثيقة والصفحة التي جاء منها المقطع.`,
        `**قراءة وثيقة ممسوحة ضوئياً** واستخراج حقول منها (اسم، تاريخ، رقم) يؤكّدها المساعد واحداً واحداً قبل أن تدخل الملف.`,
        `**تحضير مشروع أول** انطلاقاً من نموذج المكتب ومعطيات الملف، مع ترك ما لا يعرفه فارغاً. ويقرؤه الموثّق ويصحّحه، دائماً.`,
        `**تحضير رسالة إلى الزبون** بشأن وثيقة ناقصة، يقرؤها المساعد قبل إرسالها.`,
      ], after: [
        `المساعد الذي يجيب بوثائقكم، ويذكر الصفحة، ويعرف أن يقول «لا أعرف» موصوف في [مساعد المؤسسة الذي يجيب بوثائقكم](${L.chatbot}). وقراءة الوثائق واستخراج الحقول منها: [إدخال الذكاء الاصطناعي في تطبيق](${L.extraction}). واختيار النموذج والجهاز: [نشر نموذج ذكاء اصطناعي على خوادمكم](${L.llm}).`,
      ] },
      { heading: 'ما لا يجب أن يفعله الذكاء الاصطناعي في مكتب التوثيق', body: [
        `النموذج اللغوي يكتب جملاً معقولة. والمعقول لا يعني الصحيح. لذلك يُبنى البرنامج كي لا تحدث أربعة أشياء.`,
      ], list: [
        `**أن يقرّر.** الذكاء الاصطناعي لا يختار بنداً، ولا تاريخاً، ولا ما يجب الرد به على زبون. هو يحضّر؛ والموثّق يقرّر.`,
        `**أن يخترع مرجعاً.** قد يُنتج النموذج مرجعاً يبدو حقيقياً وهو غير موجود. لذلك لا يستشهد مساعد المكتب إلا بمقاطع وجدها في ملفات المكتب، مع الوثيقة والصفحة. وما لا يجده، يقول ذلك.`,
        `**أن يرسل أي شيء من تلقاء نفسه.** لا رسالة، ولا مشروع، ولا وثيقة تخرج دون أن يقرأها شخص ويرسلها. والنص الذي ينتجه الذكاء الاصطناعي يبقى معلَّماً كمسودّة حتى المصادقة.`,
        `**أن يقرأ ما هو مغلق.** المساعد يحترم الصلاحيات: لا يجيب شخصاً بملف لا يحق له فتحه.`,
      ], after: [
        `قبل التشغيل، يحضّر المكتب قائمة أسئلة يعرف أجوبتها، ويتحقق مما يجيب به المساعد. وتُعاد هذه القائمة عند كل تغيير للنموذج. والذكاء الاصطناعي لا يعطي استشارة قانونية، وهذه الصفحة كذلك.`,
      ] },
      { heading: 'استعادة الحوافظ والسجلّ والملفات القديمة', body: [
        `المكتب لا ينطلق أبداً من الصفر. لديه حوافظ، وسجلّ، ونماذج في ${I('Word')}، وأحياناً جدول ${I('Excel')} للملفات. وهذا ترتيب يصمد.`,
      ], preOrdered: [
        `**الملفات المفتوحة أولاً.** قائمتها، والأطراف، والعقار، والمرحلة، والمساعد المسؤول، ولكل ملف الوثائق التي وصلت والتي تنقص.`,
        `**المراحل الجارية بعد التوقيع،** بتواريخها، يراجعها الشخص الذي يتابعها. وهذه المرحلة لا تُفوَّض.`,
        `**مبالغ الملفات المفتوحة،** تُستعاد ملفاً بملف وتُراجَع مع المحاسب قبل الانتقال.`,
        `**نماذج المكتب،** تُحوَّل إلى نماذج بحقول، ويراجعها الموثّق.`,
        `**السجلّ والترقيم،** يُستعادان كي يأتي أول عقد يُدخَل في البرنامج بعد آخر عقد ورقي، حسب قاعدة المكتب.`,
        `**الملفات القديمة والورق المفيد،** تُرقمَن حسب الأهمية. ورقمنة كل الخزائن دفعة واحدة مشروع قائم بذاته.`,
      ], after: [
        `**الورق يتوقف في تاريخ محدَّد.** ابتداءً من ذلك اليوم، الوثيقة أو المرحلة أو المبلغ الذي ليس في البرنامج غير موجود بالنسبة للمكتب. ودون هذه القاعدة، يعيش سجلّان جنباً إلى جنب، وأحدهما مخطئ.`,
        `تنظيف ملف ${I('Excel')}، واكتشاف التكرار، والتدرّب على الانتقال قبل اليوم الموعود: [استعادة بياناتكم من ${I('Excel')} أو من برنامج قديم](${L.reprise}).`,
      ] },
      { heading: 'برنامج موثّق جاهز أم مجاني أم على المقاس: كيف تقرّرون', body: [
        `توجد برامج جاهزة للموثّقين، ويمكن أيضاً طلب بناء برنامج. ولا تسمّي هذه الصفحة أيّاً منها: لا نستطيع التحقق منها نيابة عنكم. وهكذا تحسمون.`,
      ], list: [
        `**البرنامج الجاهز يناسب** حين يعمل مكتبكم كما يتوقّع: أنواع ملفاته، وقوائم وثائقه، ونماذجه، وطريقته في مسك المبالغ. وهو متاح فوراً، ومكاتب أخرى تستعمله من قبل.`,
        `**ويناسب أقل** حين يجب الالتفاف عليه كل يوم: شاشات مصمَّمة لبلد آخر، أو عربية سيئة المعالجة في العقود وفي البحث، أو بيانات مستضافة حيث لا تريدون، أو ذكاء اصطناعي يرسل نصوصكم إلى الخارج.`,
        `**برنامج موثّق مجاني، أو مجموعة من ${I('Word')} و${I('Excel')} ومجلّدات مشتركة،** قد تكفي مكتباً صغيراً للبداية. فاسألوا عندها أين توجد البيانات، ومن يقوم بالنسخ الاحتياطية، ومن يُصلح حين يتعطّل شيء، وكيف يُسترجَع كل شيء يوم تغيّرون.`,
        `**البرنامج على المقاس مبرَّر لما يخصّكم:** نماذجكم بحقولها، وقوائم وثائقكم ومراحلكم، وفضاء زبون على صورتكم، ومساعد على نموذج خاص، وربط مع أدوات محاسبكم.`,
        `**المزج شائع:** منتَج للقلب، وعمل على المقاس حوله، كفضاء الزبون أو المساعد.`,
      ], after: [
        `قبل الاختيار، اطلبوا أن يُعرض أمامكم ملف كامل، بعاداتكم الحقيقية: الفتح، ووثيقة ناقصة والرسالة إلى الزبون، ومشروع يمتلئ من الملف ويُراجَع، وموعد مع التحقق الذي يسبقه، ومرحلة بعد التوقيع مع تذكيرها، ومبلغ مستلَم ومبلغ مدفوع، وعقد قديم يُعثر عليه. وما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.`,
        `والسؤال معالَج بالكامل هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}). ومتابعة العقود في الزمن، بآجالها وملاحقها، تعود إلى أداة أخرى: [برنامج تسيير العقود](${L.contrats}).`,
      ] },
      { heading: 'ما الذي يفسد: ثلاثة أخطاء', body: [
        `مشاريع برامج المكاتب التي تفشل تتشابه. وهذا ما يتكرر.`,
      ], list: [
        `**نماذج تحتفظ بأسماء.** صُنعت النماذج بنسخ عقود قديمة، وبقي فيها اسم أو عقار أو تاريخ. والبرنامج يكرّره في كل مشروع جديد. العلاج: نماذج بحقول، يراجعها الموثّق مرة واحدة، دون أي نص حقيقي داخلها.`,
        `**قائمة وثائق لا يحدّثها أحد.** كُتبت القائمة في اليوم الأول، ثم تغيّرت العادات. يضيف المساعدون الوثائق من الذاكرة، ولم تعد القائمة تعني شيئاً. العلاج: شخص مسؤول عن كل قائمة، وقائمة تُصحَّح بمجرد أن يضطرّ مساعد إلى الالتفاف عليها.`,
        `**مبالغ تُمسك خارج البرنامج.** يستمر الدفتر «احتياطاً»، أو يحتفظ المحاسب بجدوله الخاص. ولا يعود الاثنان يقولان الشيء نفسه. العلاج: تاريخ يتوقف فيه الدفتر، وكل مبلغ يُدخَل في الملف يوم دخوله أو خروجه.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. كلها تُحلّ بقرارات يتخذها المكتب قبل التشغيل.`,
      ] },
      { heading: 'أفضل برامج الموثّقين وأفضل الشركات لتطوير برنامج: كيف تحكمون', body: [
        `ما أفضل برنامج للموثّق، وما أفضل برنامج لتسيير مكتب التوثيق، وما أفضل شركة لتطوير واحد في الجزائر؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على حجم مكتبكم وعاداتكم وما هو موجود عندكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[تطوير البرمجيات على المقاس (مشاريع موصوفة)](${L.listSur})`,
        `[شركات المعلوماتية في الجزائر](${L.listIt})`,
        `[شركات الذكاء الاصطناعي في الجزائر](${L.listIa})`,
        `[أفضل شركات الذكاء الاصطناعي (معايير منشورة)](${L.listTopIa})`,
        `[استضافة المواقع والسحابة](${L.listHeb})`,
        `[مراكز البيانات في الجزائر](${L.listDc})`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج الموثّقين: هي تنفع لمعرفة الشركات التي تبني أو تستضيف أو تعمل في الذكاء الاصطناعي. وللحكم على منتَج أو مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل يمتلئ المشروع من الملف؟** اطلبوا مشروعاً يُحرَّر أمامكم بأحد نماذجكم، وابحثوا عن حقل بقي فارغاً.`,
        `**من يكتب قائمة الوثائق، وماذا يحدث حين تتغيّر؟** اطلبوا تعديل قائمة، ثم رؤية ملف جارٍ.`,
        `**هل ينبّه البرنامج إلى وثيقة هوية تنتهي صلاحيتها قبل موعد؟** اطلبوا إدخال واحدة أمامكم.`,
        `**من يُدخل المراحل بعد التوقيع، وتواريخها؟** يجب أن يتلقّاها البرنامج من المكتب، لا أن يخترعها.`,
        `**هل يُقرأ كشف الملف في صفحة واحدة؟** اطلبوا كشف ملف فيه عدة مبالغ داخلة وخارجة.`,
        `**هل يقرأ البحث عقداً ممسوحاً ضوئياً، بالعربية كما بالفرنسية؟** جرّبوا بوثيقة من عندكم.`,
        `**ماذا يرى الزبون بالضبط؟** اطلبوا الدخول كزبون.`,
        `**أين يعمل الذكاء الاصطناعي، وبماذا يستشهد؟** اسألوا على أي جهاز يعمل النموذج، واطلبوا جواباً مع مصدره.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج مكتبكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والاستضافة، واستعادة الملفات، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج موثّق جاهز يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد العاملين في المكتب والملفات المفتوحة، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج الموثّق؟', a: `هو نظام واحد، يتقاسمه مكتب التوثيق كله، يمسك في مكان واحد ما يصنع الملف: نوعه، والأطراف وأدوارهم، والعقار أو الشركة المعنية، والوثائق التي وصلت والتي تنقص، ومشروع العقد ونسخه، وموعد التوقيع، والمراحل بعد التوقيع، والمبالغ المستلَمة والمدفوعة، والأتعاب. ويُسمّى أيضاً برنامج تسيير مكتب التوثيق. كل معلومة تُدخَل فيه مرة واحدة، ويجدها المكتب كله. ويُبحث عنه كثيراً بكلمات ${I('« logiciel notaire »')}.` },
        { q: `ما الفرق بينه وبين الحوافظ و${I('Word')} وجدول ${I('Excel')}؟`, a: `الحوافظ تحفظ الورق، و${I('Word')} يحفظ العقود، و${I('Excel')} يحفظ قائمة؛ ولا واحد منها يربط وثيقة وعقداً ومرحلة ومبلغاً بالملف نفسه. وفي برنامج الموثّق، كل شيء متعلّق بالملف: تعرفون أين وصل دون البحث عن الحافظة، وتعرفون ما ينقص، ويأخذ المشروع المعطيات دون أن يُعاد كتابتها.` },
        { q: 'برنامج تحرير العقود التوثيقية: كيف يمتلئ العقد؟', a: `انطلاقاً من نماذج المكتب، حيث الأسماء والعقار والمبالغ والتواريخ حقول. والبرنامج يملؤها من الملف، والحقل الفارغ يبقى مظلَّلاً. وكل تعديل ينشئ نسخة، ويراجع الموثّق المشروع قبل التوقيع. والبرنامج لا يقدّم أي نص عقد: النماذج هي نماذج المكتب.` },
        { q: 'هل يعرف البرنامج قواعد التوثيق، أو الإجراءات، أو الآجال؟', a: `لا. المكتب يُدخل أنواع ملفاته، وقوائم وثائقه، ومراحله بعد التوقيع، وتواريخه، وترقيمه، وقواعده؛ والبرنامج يطبّقها ويذكّر بما يجب إنجازه. ولا تعطي هذه الصفحة أي قاعدة، ولا أي إجراء، ولا أي أجل؛ والأسئلة القانونية والجبائية والتنظيمية خارج إطارها.` },
        { q: 'كيف تُتابَع الوثائق الناقصة في ملف؟', a: `لكل نوع ملف قائمة وثائقه، يكتبها المكتب. وفي كل ملف، لكل وثيقة حالة (مطلوبة، وصلت، روجعت) وصورتها مرفقة. ولما ينقص، يحضّر البرنامج رسالة إلى الزبون، يقرؤها المساعد ويرسلها، ويحتفظ بأثر كل تذكير. ولم يعد الزبون يُتصل به ثلاث مرات من أجل الوثيقة نفسها.` },
        { q: 'كيف يمسك البرنامج المبالغ المستلَمة والمدفوعة لملف ما؟', a: `كل مبلغ داخل وكل مبلغ خارج مربوط بملف، مع التاريخ، والشخص، والسبب، والوثيقة التي تبرّره. وما بقي يُحسب، ولا يُدخَل باليد أبداً، ويُستخرج كشف لكل ملف ولكل زبون. والأصناف والمصادقات والصلاحيات تتبع قواعد المكتب ومحاسبه. ولا تصف هذه الصفحة أي قاعدة قانونية أو محاسبية أو جبائية تخصّ هذه المبالغ.` },
        { q: 'كيف يُعثر على عقد وُقّع منذ سنوات؟', a: `العقود الموقَّعة تُمسح ضوئياً وتُقرأ بالتعرّف الضوئي على الحروف: يصبح نصها قابلاً للبحث، بالفرنسية كما بالعربية. ويُبحث بالاسم أو العقار أو الرقم أو الفترة، وتُفتح النتيجة في الصفحة الصحيحة، في الملفات التي يحق للشخص فتحها. ويسجّل البرنامج أيضاً أين يوجد الأصل الورقي.` },
        { q: 'ماذا يرى الزبون، وماذا لا يرى؟', a: `ما يقرّر المكتب فتحه: مرحلة ملفه، والوثائق الناقصة، وتاريخ الموعد، والوثائق المشتركة. والملاحظات الداخلية والمشاريع الجارية والملفات الأخرى تبقى غير مرئية. ويدخل الزبون برمز يصله على هاتفه، أو يتلقّى ببساطة رسائل في المراحل التي اختارها المكتب.` },
        { q: 'هل يستطيع المكتب استعمال الذكاء الاصطناعي دون تسليم ملفاته لمساعد عمومي؟', a: `نعم، بنموذج لغوي خاص، مثبَّت على خوادم المكتب أو في أوروبا، على خادم مخصّص للمكتب. يعثر المساعد على بند أو عقد سابق في أرشيف المكتب، ويقرأ وثيقة ممسوحة ضوئياً إلى حقول يؤكّدها المساعد، ويحضّر مشروعاً أول من نموذج المكتب. والموثّق يراجع ويصحّح دائماً؛ والذكاء الاصطناعي لا يقرّر شيئاً، ولا يخترع أي مرجع، ولا يرسل شيئاً من تلقاء نفسه.` },
        { q: 'هل يوجد برنامج موثّق مجاني؟', a: `توجد أدوات مجانية لكتابة الوثائق، أو مسك جدول، أو مشاركة الملفات، ويمكن لمكتب صغير أن يبدأ بها. لكنها لا تربط الوثائق والعقد والمراحل والمبالغ بملف واحد. وقبل اختيار أداة مجانية، اسألوا أين توجد البيانات، ومن يقوم بالنسخ الاحتياطية، ومن يُصلح حين يتعطّل شيء، وكيف يُسترجَع كل شيء يوم تغيّرون.` },
        { q: 'برنامج موثّق جاهز أم على المقاس: كيف تختارون؟', a: `البرنامج الجاهز يناسب حين يعمل المكتب كما يتوقّع. والبرنامج على المقاس مبرَّر لما يخصّكم: نماذجكم بحقولها، وقوائم وثائقكم ومراحلكم، وفضاء الزبون، ومساعد على نموذج خاص، وربط مع أدوات محاسبكم. والمزج شائع. وقبل الاختيار، اطلبوا عرض ملف كامل بعاداتكم الحقيقية: ما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.` },
        { q: 'من يستطيع تطوير برنامج تسيير مكتب التوثيق في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمكتبكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو نظام ذكاء اصطناعي. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على عدد المستعملين، وعلى ما يُبنى، وعلى الاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'سبعة مشاهد، ونقص واحد: لا أحد يرى الملف كاملاً في اللحظة نفسها.' },
      { after: 5, text: 'ما هو في الملف لا يُعاد كتابته في العقد.' },
    ],
    cta: { eyebrow: 'برنامج مكتبكم', title: 'لنتحدث عن ملفاتكم وعقودكم ومبالغكم', body: `أرسلوا ثلاثة أسطر: عدد العاملين في المكتب والملفات المفتوحة، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: '/logiciels-avocats-notaires-algerie/', kind: 'قائمة', name: 'برامج المحامين والموثقين في الجزائر: القائمة الموثقة' },
      { href: L.avocat, kind: 'مكتب المحاماة', name: 'برنامج المحامي: الملفات، والجلسات، والآجال، والأتعاب، وذكاء اصطناعي خاص' },
      { href: L.contrats, kind: 'العقود', name: 'برنامج تسيير العقود: سجلّ العقود، والآجال، والإصدارات، والتنبيهات' },
      { href: L.archiver, kind: 'الوثائق', name: 'أرشفة الوثائق: مخطط الترتيب، وأسماء الملفات، والبحث' },
      { href: L.chatbot, kind: 'مساعد ذكي', name: 'مساعد يجيب بوثائقكم ويذكر الصفحة' },
      { href: L.llm, kind: 'ذكاء اصطناعي خاص', name: 'نشر نموذج ذكاء اصطناعي على خوادمكم' },
      { href: L.extraction, kind: 'قراءة الوثائق', name: 'إدخال الذكاء الاصطناعي في تطبيق: البحث، والاستخراج، والتصنيف' },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا' },
      { href: L.espace, kind: 'فضاء الزبون', name: 'إنشاء فضاء للزبون: متابعة الملف، والوثائق، والدخول برمز' },
      { href: L.reprise, kind: 'استعادة البيانات', name: 'استعادة بيانات الجداول في تطبيق جديد' },
      { href: L.locative, kind: 'العقار', name: 'برنامج تسيير الإيجارات: الإيجارات، والوصولات، والتذكيرات، وفضاء المستأجر' },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel notaire, logiciel notaire algérie, logiciel notaire algérie 2027, logiciel notariat, logiciel de rédaction d'actes notariés, logiciel rédaction acte notarié, logiciel de gestion d'étude notariale, logiciel gestion étude notariale, logiciel notaire gratuit, logiciel pour notaire, logiciel étude notariale, meilleur logiciel notaire, suivi des pièces dossier notaire, liste des pièces par type de dossier, modèles d'actes à champs, étapes après signature, sommes par dossier, relevé par dossier, archives notariales numérisées, recherche plein texte actes, espace client notaire, ia privée étude notariale, logiciel notaire sur mesure, qui peut développer un logiciel pour étude notariale en Algérie, notary software Algeria, notarial office software, notary practice management software, deed drafting software, notarial deed software, free notary software, private AI for notaries, برنامج الموثق, برنامج الموثّق, برنامج مكتب التوثيق, برنامج تسيير مكتب التوثيق, برنامج تحرير العقود التوثيقية, برنامج موثق مجاني";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
