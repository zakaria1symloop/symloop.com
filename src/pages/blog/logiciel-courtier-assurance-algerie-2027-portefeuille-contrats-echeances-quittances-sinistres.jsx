import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-courtier-assurance-algerie-2027-portefeuille-contrats-echeances-quittances-sinistres.mjs';

const SLUG = 'logiciel-courtier-assurance-algerie-2027-portefeuille-contrats-echeances-quittances-sinistres';
const FIGURES = ['portefeuille', 'echeances', 'quittance', 'bordereau', 'sinistre'];
const DATE = '2026-12-23';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  ai: '/services/ai/',
  contact: '/contact/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  listSaas: '/developpement-saas-algerie/',
  listCrm: '/logiciels-crm-algerie/',
  listMob: '/entreprises-developpement-application-mobile-algerie/',
  guide: '/blog/meilleure-societe-de-developpement-en-algerie-2027-10-verifications-certificat-iso-portfolio-avis/',
  crm: '/blog/logiciel-crm-algerie-2027-portefeuille-clients-pipeline-relances-devis-prevision-commerciaux/',
  fichier: '/blog/un-seul-client-pas-trois-fichier-client-unique-application-algerie-2027-comptoir-whatsapp-boutique-telephone-comme-cle-fusion/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  photos: '/blog/photos-qui-font-foi-application-algerie-2027-capture-compression-envoi-reprenable-stockage-objet-empreinte-horodatage-acces-signe/',
  espace: '/blog/comment-creer-un-espace-client-en-algerie-2027-suivi-de-dossier-documents-factures-demandes-connexion-par-code-chacun-ne-voit-que-le-sien/',
  ia: '/blog/mettre-de-l-ia-dans-une-application-algerie-2027-cinq-fonctions-recherche-documents-extraction-factures-classification-cout-par-requete/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel courtier assurance · Fiche client unique, contrats chez plusieurs compagnies, échéances et rappels tracés, quittances, bordereaux et rapprochement, dossiers sinistres, comparatif saisi par le cabinet · Algérie · 2027', title: 'Logiciel courtier assurance en Algérie (2027) : portefeuille, contrats, échéances, quittances et sinistres, et comment il est construit',
    dek: 'Logiciel courtier assurance en Algérie : ce que fait un logiciel de courtage d’assurance, ou un logiciel de gestion de cabinet de courtage, quand une échéance passe sans que personne n’appelle le client, qu’une quittance émise n’a ni trace d’encaissement ni trace de reversement, et que le bordereau de la compagnie ne colle pas à la liste du cabinet. Une fiche par client avec tous ses contrats chez toutes les compagnies ; le contrat comme une fiche ; le calendrier des échéances et ses rappels tracés ; les quittances et leurs états ; le rapprochement du bordereau ligne par ligne ; le dossier sinistre avec sa liste de pièces ; le comparatif des offres saisi par le cabinet ; les rôles et le journal ; le lien du client ; le téléphone en visite ; l’import du tableur existant ; l’IA pour lire une pièce ; et comment le logiciel est construit.',
    publishedAt: 'Décembre 2026', readTime: '21 min de lecture', author: 'Symloop', about: ['Logiciel courtier assurance', 'Logiciel courtage assurance', 'Logiciel gestion courtage assurance', 'CRM courtier assurance', 'Application courtier assurance', 'Logiciel cabinet de courtage', 'Logiciel agence d’assurance', 'Logiciel gestion portefeuille assurance', 'Logiciel gestion sinistres', 'Logiciel quittances assurance'],
    intro: [
      `**Logiciel courtier assurance : c’est un outil qui tient le portefeuille d’un cabinet de courtage ou d’une agence d’assurance, client par client et contrat par contrat, et qui n’oublie aucune date.** Il garde chaque client une seule fois avec tous ses contrats, chez toutes les compagnies ; il prévient avant chaque échéance et trace chaque relance ; il suit chaque quittance de son émission à son reversement ; il rapproche le bordereau de chaque compagnie avec la liste du cabinet ; et il tient le dossier de chaque sinistre, pièce par pièce.`,
      `Cette page s’adresse aux personnes qui dirigent, en Algérie, un cabinet de courtage d’assurance ou une agence d’assurance : quelques personnes, plusieurs compagnies, des centaines ou des milliers de contrats, et un portefeuille qui vit aujourd’hui dans des tableurs, des classeurs et des téléphones. Vous avez peut-être cherché « logiciel courtier assurance », « logiciel courtage assurance », « logiciel gestion courtage assurance », « CRM courtier assurance », « application courtier assurance » ou « logiciel cabinet de courtage ». Elle dit ce que fait un tel logiciel, comment il est construit, et comment le choisir ou le faire construire.`,
      `**Cette page parle de logiciel, et seulement de logiciel.** Les règles qui encadrent la profession d’intermédiaire en assurance, les relations contractuelles avec les compagnies, la fiscalité, la comptabilité du cabinet et le choix des garanties pour un client sortent de son cadre ; elles se voient avec l’autorité et les professionnels compétents. Un logiciel ne rend personne conforme : il enregistre et trace ce que le cabinet décide. Cette page ne donne aucun prix, aucun montant, aucun taux et aucun conseil sur un produit d’assurance ; tous les chiffres des exemples et des dessins sont des exemples construits.`,
    ],
    sections: [
      { heading: 'Six scènes de cabinet de courtage, construites pour l’exemple', body: [
        `Voici un cabinet construit pour l’exemple : quatre personnes, cinq compagnies partenaires, environ 1 800 contrats en cours dans plusieurs branches. Tout est inventé ; ce sont des exemples construits. Une personne qui dirige un cabinet y reconnaîtra pourtant plus d’une fin de mois.`,
      ], list: [
        `**L’échéance passée sans appel.** Le contrat auto d’un client fidèle arrivait à échéance le 14 mars. Le rappel était sur un post-it, collé sur l’écran d’un collègue en congé. Le client l’apprend par un autre intermédiaire, et renouvelle chez lui.`,
        `**La quittance dont personne ne connaît le sort.** Une quittance émise en février : a-t-elle été payée par le client ? Reversée à la compagnie ? Trois personnes au bureau donnent trois réponses, et le classeur ne tranche pas.`,
        `**Le sinistre éparpillé sur trois téléphones.** Après un accident, les photos des dégâts sont sur le téléphone du client, le constat dans la messagerie d’un collaborateur, le devis du garage dans la boîte e-mail d’un autre. La compagnie demande la carte grise ; personne ne sait si elle a été reçue.`,
        `**Un client, trois orthographes.** « BENALI Karim » dans le tableur, « Benali K. » dans le carnet, « Ben Ali Karim » dans un téléphone : le même client, quatre contrats chez quatre compagnies, et personne ne voit l’ensemble quand il appelle.`,
        `**Le chargé de clientèle qui part avec le portefeuille en tête.** Il quitte le cabinet. Ses clients, leurs habitudes, les relances en cours et les promesses faites étaient dans sa mémoire et dans son téléphone.`,
        `**Le bordereau qui ne colle pas.** Fin du mois : le bordereau d’une compagnie compte 212 lignes, la liste du cabinet 205. Retrouver les écarts prend deux jours, à la main, ligne par ligne.`,
      ], after: [
        `Aucune de ces scènes ne vient d’un manque de sérieux. Elles viennent de ce que le portefeuille existe en plusieurs morceaux (un tableur, des classeurs, des messageries, des mémoires), et de ce qu’aucune date ne déclenche rien toute seule. Un logiciel de courtier d’assurance construit autour d’une fiche client unique et de dates qui agissent change ces six scènes. La suite dit comment.`,
      ] },
      { heading: 'La réponse courte : un portefeuille, des dates qui agissent, et une trace de tout', body: [
        `Un logiciel de courtage d’assurance, ou logiciel de gestion de cabinet de courtage, est un outil partagé par le responsable du cabinet, les chargés de clientèle et, pour une petite partie, les clients. Voici ce qu’il tient.`,
      ], list: [
        `**Le client, une seule fois :** une personne ou une entreprise, avec tous ses contrats, chez toutes les compagnies.`,
        `**Le contrat comme une fiche :** branche, compagnie, numéro de police, date d’effet, échéance, état et documents joints.`,
        `**Des échéances qui agissent :** des rappels à des dates fixées par le cabinet, vers le bon destinataire, par le bon canal, chacun tracé.`,
        `**Les quittances et leurs états :** émise, encaissée, reversée, rapprochée, ou en retard.`,
        `**Le bordereau de chaque compagnie,** rapproché ligne par ligne avec la liste du cabinet.`,
        `**Le dossier sinistre :** des étapes, une liste de pièces et des photos, au même endroit.`,
      ], after: [
        `**Comment il est construit :** un tableau de bord web pour le bureau ; une application sur téléphone pour les visites, qui marche avec un réseau faible ; un lien pour le client, sans application à installer ; un compte par personne, des rôles et un journal de chaque changement ; vos branches, vos compagnies, vos délais de rappel et vos listes de pièces en réglages, pas en code ; l’arabe et le français.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché convient s’il suit votre façon de travailler sans détour. Un logiciel fait pour votre cabinet se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif, construit des logiciels sur mesure, des applications iOS et Android et des plateformes web ; cette page renvoie aussi à des listes sourcées, sans classement.`,
      ] },
      { heading: 'Le client, une seule fois : une fiche, tous ses contrats, toutes ses compagnies', body: [
        `Le cœur d’un logiciel de courtier n’est pas le contrat : c’est le client. Une famille peut avoir sa voiture chez une compagnie, sa maison chez une autre et une complémentaire santé chez une troisième ; une entreprise peut avoir sa flotte, ses locaux et ses marchandises transportées chez des compagnies différentes. Si chaque contrat vit seul, personne ne voit le client.`,
        `**Le dessin suit un client construit pour l’exemple : trois saisies du même nom deviennent une fiche, puis ses quatre contrats se rangent sous elle.**`,
      ], visual: 'portefeuille', after: [
        `Les noms, les numéros et les compagnies du dessin sont inventés. La recherche et la fusion des doublons (comment le logiciel les trouve, qui valide, ce qu’on garde) ont leur page : [un seul client, pas trois](${L.fichier}). Voici ce que la fiche client garde.`,
      ], ordered: [
        `**L’identité :** une personne (nom, date de naissance, téléphone, adresse) ou une entreprise (raison sociale, identifiants, interlocuteurs), avec un numéro de client attribué par le logiciel.`,
        `**Une clé de rapprochement :** le téléphone vérifié, ou l’identifiant de l’entreprise, pour qu’une nouvelle saisie retrouve la fiche existante au lieu d’en créer une autre.`,
        `**Les orthographes déjà vues,** gardées pour la recherche : on retrouve « Ben Ali » en tapant « Benali ».`,
        `**Les contrats,** chez toutes les compagnies, avec leur état, et les contrats passés (résiliés, non renouvelés) avec leur motif.`,
        `**Les échanges :** appels, messages et rendez-vous, notés par la personne qui les a eus.`,
        `**Le chargé de clientèle,** et l’historique de ceux qui ont suivi ce client.`,
        `**Les documents :** pièces d’identité, attestations, anciennes polices, rangés par client et par contrat.`,
      ] },
      { heading: 'Le contrat comme une fiche : branche, compagnie, police, dates, état', body: [
        `Un contrat noté dans un tableur ne prévient de rien. Dans le logiciel, c’est une fiche avec des champs, un état et des documents.`,
      ], list: [
        `**La branche :** automobile, habitation, santé, voyage, multirisque professionnelle, flotte, transport, ou toute autre branche que le cabinet utilise ; la liste est un réglage.`,
        `**La compagnie et le numéro de police,** tels qu’ils figurent sur le contrat ; un même numéro ne peut pas être saisi deux fois pour la même compagnie.`,
        `**Les dates :** date d’effet, date d’échéance, durée, et la date à laquelle le contrat a été saisi.`,
        `**L’objet assuré :** un véhicule et son immatriculation, un logement et son adresse, des personnes, une flotte ; les champs changent avec la branche.`,
        `**L’état :** en projet, en cours, à renouveler, renouvelé, résilié, échu non renouvelé ; chaque changement garde son auteur et son heure.`,
        `**Les documents joints :** la police, les conditions, les attestations et les avenants, chacun avec sa date.`,
      ], after: [
        `**Les avenants et les renouvellements ne remplacent rien :** un avenant s’ajoute au contrat avec sa date et son objet ; un renouvellement ouvre une nouvelle période, et l’ancienne reste lisible. On peut toujours retrouver ce que disaient les documents enregistrés à une date donnée.`,
        `Ce que chaque garantie couvre, et ce qu’il convient de proposer à un client, relève du métier du cabinet et des conditions de chaque compagnie ; le logiciel range les documents, il ne les interprète pas.`,
      ] },
      { heading: 'Les échéances : des rappels à date, tracés, avant que le client parte', body: [
        `L’échéance est la date qui compte le plus dans un portefeuille. Un logiciel de courtier ne doit pas seulement l’afficher : il doit la faire agir, à l’avance, et garder la trace de ce qui a été fait.`,
        `**Faites avancer les jours : le dessin montre un contrat construit pour l’exemple, ses six rappels, l’état du contrat et la dernière ligne du journal, de J-60 à J+5.**`,
      ], visual: 'echeances', after: [
        `Les délais du dessin (J-45, J-30, J-15, J-7) sont des exemples ; ce sont des réglages de votre cabinet, pas des règles. Voici comment cette partie est construite.`,
      ], ordered: [
        `**Un calendrier des échéances** pour tout le portefeuille, par jour, par semaine et par mois, filtrable par branche, par compagnie et par chargé.`,
        `**Des règles de rappel en réglage :** à quel moment avant l’échéance, pour qui (le chargé, le client, le responsable), par quel canal (tâche dans le logiciel, SMS, e-mail, messagerie), et pour quelles branches.`,
        `**Le client choisit son canal :** un client qui préfère un appel ne reçoit pas de SMS ; ce choix est noté sur sa fiche.`,
        `**Chaque envoi est tracé :** la date, l’heure, le canal, le texte et l’auteur (une personne ou « automatique ») ; un envoi qui échoue est signalé.`,
        `**Chaque appel a un résultat :** joint ou non, renouvelle, réfléchit, demande un autre devis, part ailleurs ; le résultat décide du rappel suivant.`,
        `**L’échéance passée sans renouvellement** fait passer le contrat à « échu, non renouvelé », et le place sur une liste à relancer où un motif est demandé.`,
        `**Le portefeuille d’un chargé absent** reste suivi : ses rappels vont à la personne qui le remplace.`,
      ] },
      { heading: 'Les quittances : émise, encaissée, reversée, rapprochée', body: [
        `Une quittance accompagne chaque prime à payer. Dans beaucoup de cabinets, c’est la partie la moins tenue : on sait qu’elle existe, on ne sait pas où elle en est. Selon l’organisation de votre cabinet et ce qui est convenu avec chaque compagnie, le cabinet encaisse lui-même ou non ; le logiciel suit ce qui se passe, il ne fixe pas la règle.`,
        `**Choisissez un état : le dessin place une quittance construite pour l’exemple chez le client, au cabinet ou à la compagnie, et montre la chaîne des états et ce que fait le logiciel.**`,
      ], visual: 'quittance', after: [
        `Les numéros et les dates du dessin sont inventés, et aucun montant n’y figure. Voici comment cette partie est construite.`,
      ], ordered: [
        `**La quittance est rattachée** à un contrat, donc à un client et à une compagnie, avec sa période et sa date de paiement.`,
        `**Ses états forment une liste fermée :** émise, encaissée (ou payée directement à la compagnie), reversée, rapprochée, annulée, en retard ; un état ne change qu’avec un auteur, une date et, si besoin, une pièce.`,
        `**L’encaissement est noté par la personne qui le reçoit :** la date, le moyen (espèces, chèque, virement, carte), et le reçu remis au client, numéroté par le logiciel.`,
        `**Le reversement se prépare tout seul :** les quittances encaissées et non reversées d’une compagnie forment le prochain bordereau du cabinet, à vérifier puis à envoyer.`,
        `**Le retard se voit chaque matin :** la liste des quittances dont la date de paiement est passée, par chargé, avec la relance faite ou à faire.`,
        `**Les montants viennent des documents de la compagnie,** saisis ou importés ; le logiciel ne calcule de lui-même ni une prime ni une commission : il applique ce que le cabinet a saisi.`,
      ] },
      { heading: 'Le bordereau de chaque compagnie, rapproché ligne par ligne', body: [
        `À la fin d’une période, chaque compagnie envoie son relevé, souvent appelé bordereau, et le cabinet a sa propre liste. Les comparer à la main prend des jours. Le logiciel fait la comparaison en quelques secondes, puis laisse aux personnes ce qui demande un jugement : les écarts.`,
        `**Le dessin rapproche le bordereau de mars d’une compagnie et la liste du cabinet, sept lignes de chaque côté, puis affiche les écarts et les compteurs du mois.**`,
      ], visual: 'bordereau', after: [
        `Les numéros et les nombres de lignes du dessin sont inventés. Voici comment le rapprochement est construit.`,
      ], ordered: [
        `**L’import du bordereau :** le fichier envoyé par la compagnie (tableur, CSV ou autre format convenu) est lu avec un modèle propre à cette compagnie, qui dit quelle colonne contient quoi ; un bordereau en PDF peut être lu par l’IA, puis vérifié par une personne (voir plus bas).`,
        `**La recherche par clé, pas par position :** chaque ligne est cherchée par numéro de police et numéro de quittance, quel que soit l’ordre des deux listes.`,
        `**Trois sortes d’écarts :** une ligne du bordereau inconnue au cabinet, une ligne du cabinet absente du bordereau, et une ligne présente des deux côtés avec un état ou une période différents.`,
        `**Chaque écart se règle avec une trace :** qui l’a regardé, ce qui a été décidé (corriger la fiche, demander à la compagnie, attendre le prochain bordereau), et quand.`,
        `**Le rapprochement se ferme :** quand tous les écarts sont réglés ou expliqués, le bordereau passe à « rapproché », et il ne se modifie plus sans trace.`,
        `**Une connexion directe avec une compagnie** (un échange de fichiers automatique ou une interface de programmation) n’est possible que si cette compagnie en fournit une ; elle se vérifie avec elle, projet par projet.`,
      ] },
      { heading: 'Le dossier sinistre : des étapes, une liste de pièces, des photos', body: [
        `Un sinistre est le moment où le client juge son intermédiaire. Ce qu’il attend du cabinet, c’est de savoir à tout moment où en est son dossier et ce qui manque. Le logiciel ne règle aucun sinistre ; il tient le dossier, pour que personne ne cherche dans trois téléphones.`,
        `**Cochez les pièces reçues : le dessin montre un dossier auto construit pour l’exemple, le compte des pièces, et la transmission à la compagnie, bloquée tant que le dossier n’est pas complet.**`,
      ], visual: 'sinistre', after: [
        `Les pièces, les dates et les numéros du dessin sont inventés. La liste des pièces est un réglage par type de sinistre, que le cabinet saisit selon ce que demande chaque compagnie. Voici comment cette partie est construite.`,
      ], ordered: [
        `**L’ouverture du dossier :** le contrat concerné, la date et le lieu, une description, et la personne qui a reçu la déclaration.`,
        `**La liste des pièces,** créée à l’ouverture selon le type de sinistre et la compagnie ; chaque pièce est reçue ou manquante, avec sa date et son canal.`,
        `**Les photos et les documents arrivent par lien :** le client prend en photo le constat ou les dégâts depuis son téléphone, et la photo se range dans le bon dossier. Le détail technique d’une photo qui arrive même avec un réseau faible : [photos qui font foi](${L.photos}).`,
        `**Les étapes :** déclaré, pièces complètes, transmis à la compagnie, expertise, décision de la compagnie, clos ; chaque étape a une date et un auteur.`,
        `**Le client voit où en est son dossier** depuis son lien, sans appeler.`,
        `**Un rappel interne** quand un dossier n’avance pas depuis un nombre de jours fixé par le cabinet.`,
      ] },
      { heading: 'Comparer des offres : un tableau que le cabinet remplit, pas un flux en direct', body: [
        `Un client demande : « Qu’est-ce que vous me proposez ? » Le cabinet interroge plusieurs compagnies, reçoit leurs propositions, et doit les présenter côte à côte. Le logiciel aide à ranger ce travail ; il ne remplace ni les compagnies ni le conseil du cabinet.`,
      ], list: [
        `**Une demande de devis par client,** avec l’objet à assurer et les informations que le cabinet demande.`,
        `**Une ligne par compagnie interrogée,** que le cabinet remplit à la main à partir de la proposition reçue : les garanties proposées, les franchises, les exclusions notées, la date de validité, et la proposition jointe en document.`,
        `**Un comparatif imprimable,** ou envoyé par lien au client, avec les colonnes choisies par le cabinet.`,
        `**Le choix du client est noté,** avec la date ; la proposition retenue devient un contrat en projet, sans ressaisie.`,
        `**Pas de tarifs en direct :** le logiciel ne va pas chercher de lui-même les tarifs des compagnies. Une connexion avec une compagnie n’est possible que si elle fournit une interface pour cela, et selon ses conditions.`,
      ], after: [
        `Le choix des garanties et la recommandation faite au client relèvent du cabinet ; le logiciel range les propositions, il ne conseille pas.`,
      ] },
      { heading: 'Le lien du client : envoyer une pièce, voir ses contrats, sans application à installer', body: [
        `La plupart des clients d’un cabinet n’installeront pas d’application pour leur assurance. Ils ouvrent un lien reçu par message, protégé par un code, qui ne montre que ce qui les concerne.`,
      ], list: [
        `**Ses contrats en cours,** avec la compagnie, le numéro de police et l’échéance, et les attestations que le cabinet choisit de mettre à disposition.`,
        `**Envoyer une pièce :** une photo de la carte grise, du permis ou d’un constat, prise depuis le téléphone et rangée dans le bon dossier.`,
        `**Suivre un sinistre :** l’étape, et la liste des pièces reçues et manquantes.`,
        `**Répondre à une relance :** « je renouvelle », « rappelez-moi » ; la réponse arrive dans le fil du client, au cabinet.`,
        `**Un accès limité :** connexion par un code envoyé au téléphone, durée limitée, et chacun ne voit que le sien.`,
      ], after: [
        `Pour une entreprise cliente avec une flotte ou plusieurs sites, un espace avec plusieurs utilisateurs peut avoir du sens. Le détail technique : [comment créer un espace client](${L.espace}).`,
      ] },
      { heading: 'Rôles et journal : qui voit quel portefeuille, qui a changé quoi', body: [
        `Le portefeuille est ce qui fait la valeur d’un cabinet. Qui le voit, qui l’exporte et qui le modifie se décide, s’écrit et se trace.`,
      ], list: [
        `**Des rôles :** le responsable voit tout ; un chargé de clientèle voit son portefeuille, et celui qu’on lui confie pendant une absence ; une personne à l’accueil ouvre un sinistre et reçoit une pièce, sans voir les quittances ; une personne de la comptabilité voit les quittances et les bordereaux en lecture seule.`,
        `**Un journal :** qui a créé, modifié ou résilié un contrat, qui a changé une échéance, un état de quittance ou une adresse, avec la valeur d’avant et l’heure.`,
        `**Les exports sont des droits :** exporter tout le portefeuille est réservé au responsable, et chaque export est noté.`,
        `**Plusieurs agences ou bureaux :** chaque bureau voit ses clients, le responsable voit l’ensemble.`,
        `**Un compte par personne,** jamais un mot de passe partagé, et un compte qui se ferme le jour où la personne part.`,
      ], after: [
        `Le détail technique : [rôles, droits et journal d’audit](${L.droits}).`,
      ] },
      { heading: 'Le jour où un chargé de clientèle part : le portefeuille reste au cabinet', body: [
        `C’est souvent la scène que les responsables de cabinet redoutent le plus. Avec un logiciel, elle devient une opération de quelques minutes.`,
      ], list: [
        `**La réaffectation :** les clients du chargé qui part sont confiés à une ou plusieurs personnes, en une opération, et chaque client garde l’historique de ses chargés.`,
        `**Les rappels suivent :** les échéances, les relances en cours et les dossiers sinistres passent au nouveau chargé, avec leurs dates.`,
        `**Les échanges restent :** les appels notés, les messages et les promesses faites sont sur la fiche du client, pas dans un téléphone.`,
        `**Le compte se ferme,** et l’accès du téléphone professionnel se coupe à distance.`,
      ], after: [
        `Rien de cela ne remplace la relation qu’un chargé avait avec ses clients ; cela évite seulement que le cabinet découvre ce qu’il ne savait pas, une échéance après l’autre.`,
      ] },
      { heading: 'En visite chez un client : le téléphone, même sans réseau', body: [
        `Un chargé de clientèle rend visite à une entreprise, à un garage ou à un client chez lui. Il a besoin de la fiche, des contrats et de quoi prendre une pièce, même dans un sous-sol ou une zone mal couverte.`,
      ], list: [
        `**L’application de terrain garde les fiches du jour** sur le téléphone : les clients à voir, leurs contrats, les échéances proches et les dossiers ouverts.`,
        `**Photos et notes hors ligne :** une photo de la carte grise ou des dégâts, une note de visite, un rendez-vous ; tout part quand le réseau revient, une seule fois, avec un état visible.`,
        `**Pas de données qui traînent :** un téléphone perdu se coupe à distance, et seules les fiches utiles restent sur l’appareil.`,
        `**Le même compte et les mêmes droits** que sur le tableau de bord du bureau.`,
      ], after: [
        `Le détail technique : [application hors ligne et synchronisation](${L.horsligne}). Ce que fait Symloop en [applications mobiles](${L.mobile}).`,
      ] },
      { heading: 'Reprendre le tableur existant : l’import, les doublons, la date de bascule', body: [
        `Aucun cabinet ne part de zéro : le portefeuille est déjà quelque part, souvent dans un ou plusieurs tableurs, parfois dans un ancien logiciel. Le reprendre proprement est la moitié du projet.`,
      ], preOrdered: [
        `**Inventorier les sources :** les tableurs de chaque chargé, les listes envoyées par les compagnies, les classeurs papier pour les contrats anciens.`,
        `**Faire correspondre les colonnes :** quelle colonne est le numéro de police, l’échéance, la branche ; les dates écrites de plusieurs façons sont ramenées à une seule.`,
        `**Trouver les doublons :** les clients saisis plusieurs fois sont proposés à la fusion, et une personne valide.`,
        `**Répéter l’import** sur une copie, autant de fois qu’il le faut, et compter : le nombre de clients, de contrats par compagnie et d’échéances du mois doit être le même avant et après.`,
        `**Choisir une date de bascule :** à partir de ce jour, tout nouveau contrat, toute quittance et tout sinistre entrent dans le logiciel, et plus dans le tableur.`,
      ], after: [
        `Le détail technique : [reprendre ses données Excel dans une nouvelle application](${L.reprise}).`,
      ] },
      { heading: 'L’intelligence artificielle, à sa place : lire une pièce pour préremplir un formulaire', body: [
        `L’IA a une place précise dans un logiciel de courtier : faire gagner du temps sur la saisie, à partir des documents que le cabinet reçoit déjà.`,
      ], list: [
        `**Lire une carte grise, un permis ou une ancienne police** prise en photo, et proposer les champs remplis (immatriculation, marque, date de mise en circulation, numéro de police, échéance).`,
        `**Lire un bordereau en PDF** et proposer les lignes à rapprocher, quand la compagnie n’envoie pas de tableur.`,
        `**Toujours vérifié par une personne :** les champs proposés s’affichent à côté de l’image, la personne corrige et valide, et le journal garde qui a validé.`,
        `**Jamais de décision :** l’IA ne choisit pas une garantie, ne conseille pas un client et ne décide rien sur un sinistre.`,
        `**Un modèle de langage privé** peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les pièces des clients ne partent pas vers un service d’IA public.`,
        `**Cette partie est optionnelle :** le logiciel fonctionne sans elle, et elle peut venir plus tard.`,
      ], after: [
        `Ce que fait Symloop en intelligence artificielle, dont le déploiement d’un modèle privé : [intelligence artificielle](${L.ai}). Les autres usages de l’IA dans une application, avec leurs limites : [mettre de l’IA dans une application](${L.ia}).`,
      ] },
      { heading: 'Ce que voit le responsable du cabinet chaque matin', body: [
        `Le responsable veut savoir chaque matin où en est le portefeuille, sans ouvrir chaque fiche. Les chiffres utiles se comptent en contrats, en quittances, en dossiers et en jours, pas en montants.`,
      ], list: [
        `**Les échéances des trente prochains jours,** par chargé et par compagnie, avec les rappels faits et à faire.`,
        `**Les contrats échus non renouvelés,** avec leur motif : le prix, un départ ailleurs, un véhicule vendu, sans réponse.`,
        `**Les quittances en retard,** par ancienneté et par chargé.`,
        `**Les bordereaux du mois :** reçus, rapprochés, et le nombre d’écarts encore ouverts.`,
        `**Les dossiers sinistres** incomplets, et ceux qui n’ont pas avancé depuis un nombre de jours fixé.`,
        `**Le portefeuille par compagnie et par branche,** en nombre de contrats.`,
      ], after: [
        `Chaque chiffre a une définition écrite, et l’écran dit à quelle heure il a été calculé.`,
      ] },
      { heading: 'Par où commencer : une première version en quelques démonstrations', body: [
        `Un cabinet ne change pas d’outil au moment où tombent les renouvellements de ses plus gros clients. Voici un ordre qui tient, et une première version qui se voit en quelques démonstrations.`,
      ], preOrdered: [
        `**Vos branches, vos compagnies et vos étapes d’abord,** listées avec les chargés.`,
        `**Une première version :** la fiche client unique, le contrat comme une fiche, le calendrier des échéances avec les rappels internes, et l’import du tableur existant. Elle se montre en quelques démonstrations, sur des données d’exemple, puis sur une copie de vos données.`,
        `**Ensuite :** les quittances et leurs états, puis les bordereaux et le rapprochement.`,
        `**Puis :** le dossier sinistre, le lien du client, et les rappels envoyés aux clients.`,
        `**Plus tard :** l’application de terrain, l’IA pour lire les pièces, et une connexion avec une compagnie si elle en fournit une.`,
      ], after: [
        `**Le tableur s’arrête à une date.** À partir de ce jour, tout passe par le logiciel. Sans cette règle, deux portefeuilles vivent côte à côte, et une échéance finit par tomber entre les deux.`,
      ] },
      { heading: 'Logiciel du marché ou logiciel sur mesure : quand chacun a du sens', body: [
        `La réponse honnête dépend de votre cabinet, pas d’un principe.`,
      ], list: [
        `**Un logiciel du marché suffit** si vos branches, vos compagnies et votre façon de travailler correspondent à ce qu’il prévoit, s’il gère l’arabe et le français comme vous en avez besoin, et si vous pouvez récupérer vos données le jour où vous changez.`,
        `**Un logiciel sur mesure a du sens** quand vos compagnies envoient des bordereaux dans des formats différents, quand vos règles de rappel et vos listes de pièces sont propres à votre cabinet, quand vous voulez un lien client à votre nom, ou quand le logiciel doit se brancher sur les autres outils de l’entreprise.`,
        `**Il a aussi du sens** quand votre façon de suivre les clients fait partie de ce qui vous distingue, et que vous voulez décider de ce que l’outil montre.`,
        `**Dans les deux cas,** essayez sur une vraie fin de mois : importez un vrai bordereau, cherchez un client sous deux orthographes, laissez passer une échéance de test, et regardez ce qui se passe.`,
      ], after: [
        `Un logiciel de courtier a beaucoup en commun avec un CRM : un portefeuille, des relances, des échanges tracés. Si votre besoin est surtout commercial, la page voisine est mieux placée : [logiciel CRM en Algérie](${L.crm}).`,
      ] },
      { heading: 'Les meilleurs logiciels de courtage d’assurance, et les meilleures entreprises pour le développer : où regarder', body: [
        `Quel est le meilleur logiciel de courtier d’assurance, et quelle entreprise peut en développer un en Algérie ? Nous ne classons personne et ne nommons aucun produit : la réponse dépend de vos branches, de vos compagnies et de votre façon de travailler. Le choix se fait d’abord entre deux voies : un produit prêt à l’emploi, que l’on adapte par ses réglages, ou un logiciel construit pour votre cabinet. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Développement de logiciel sur mesure en Algérie (projets décrits)](${L.listSur})`,
        `[Entreprises informatiques en Algérie](${L.listInfo})`,
        `[Développement SaaS : entreprises et SaaS algériens en service](${L.listSaas})`,
        `[Logiciels CRM en Algérie](${L.listCrm})`,
        `[Entreprises de développement d’applications mobiles](${L.listMob})`,
        `[Meilleure société de développement en Algérie : dix vérifications avant de signer](${L.guide})`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels de courtage : elles servent à situer les sociétés qui construisent des logiciels et des applications, et les outils voisins. Pour juger un produit ou un prestataire, dix questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Un client saisi sous deux orthographes est-il retrouvé ?** Essayez devant vous.`,
        `**Les rappels d’échéance sont-ils des réglages ?** Changez un délai et un canal, puis regardez le journal.`,
        `**Que se passe-t-il le jour de l’échéance sans renouvellement ?** Demandez à voir l’état du contrat et la liste à relancer.`,
        `**Une quittance a-t-elle des états, avec un auteur et une date ?** Faites-la passer d’émise à encaissée devant vous.`,
        `**Le bordereau d’une compagnie s’importe-t-il dans son format ?** Apportez-en un vrai, et comptez les écarts trouvés.`,
        `**Le dossier sinistre dit-il ce qui manque ?** Et le client peut-il envoyer une photo sans installer d’application ?`,
        `**L’application de terrain marche-t-elle sans réseau ?** Coupez le réseau, prenez une photo, puis rallumez.`,
        `**Qui peut exporter tout le portefeuille ?** Connectez-vous avec un compte de chargé, et regardez.`,
        `**L’IA est-elle vérifiée par une personne, et où partent les pièces ?** Demandez où tourne le modèle.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société pour construire le logiciel de votre cabinet de courtage', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Pour un cabinet de courtage ou une agence d’assurance, Symloop part de votre portefeuille, de vos compagnies et de vos étapes : la fiche client unique, le contrat comme une fiche, les échéances et leurs rappels tracés, les quittances et leurs états, le rapprochement des bordereaux, le dossier sinistre, le lien du client, l’application de terrain et le tableau du responsable. Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le logiciel fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le logiciel vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le tableau de bord du bureau, l’application de terrain, le lien du client et la lecture des pièces. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez vérifier.** Le profil de Symloop sur l’annuaire Clutch affiche la note de 5,0.`,
      ], after: [
        `Il n’existe pas de logiciel de courtage Symloop prêt à l’emploi : cette page décrit ce qui serait construit pour votre cabinet. Les écrans, les rôles, les règles de rappel, les formats de bordereau, l’hébergement et la mise en service s’écrivent avant de signer, projet par projet.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile pour vos chargés de clientèle ou une plateforme web pour votre cabinet de courtage ou votre agence d’assurance. Si un logiciel du marché suit déjà votre façon de travailler, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), [intelligence artificielle](${L.ai}) et [ce que vous recevez en travaillant avec Symloop](${L.avec}). Les sujets voisins : [logiciel CRM](${L.crm}), [un seul client, pas trois](${L.fichier}), [reprendre ses données Excel](${L.reprise}).`,
        `Pour en parler, trois lignes suffisent : le nombre de contrats et de compagnies, vos branches principales, et ce qui vous fait perdre le plus de temps. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel de courtier d’assurance ?', a: `C’est un outil qui tient le portefeuille d’un cabinet de courtage ou d’une agence d’assurance : chaque client une seule fois, avec tous ses contrats chez toutes les compagnies, les échéances et leurs rappels, les quittances et leurs états, le rapprochement des bordereaux et les dossiers sinistres. On le cherche aussi sous les noms de logiciel de courtage d’assurance, logiciel de gestion de courtage ou CRM courtier assurance.` },
        { q: 'Quelle différence entre un logiciel de courtage et un CRM ?', a: `Un CRM suit des clients, des opportunités et des relances commerciales. Un logiciel de courtier ajoute ce qui est propre à l’assurance : le contrat avec sa compagnie, son numéro de police et son échéance, les quittances et leurs états, les bordereaux de chaque compagnie et les dossiers sinistres. Un CRM de courtier d’assurance est donc un CRM avec un portefeuille de contrats complet. La page voisine : [logiciel CRM](${L.crm}).` },
        { q: 'Comment le logiciel évite-t-il qu’une échéance passe sans relance ?', a: `Chaque contrat a sa date d’échéance, et des règles de rappel fixées par le cabinet créent, à l’avance, des tâches pour le chargé et des messages pour le client, par le canal qu’il a choisi. Chaque envoi et chaque appel sont tracés. Le jour de l’échéance, un contrat sans renouvellement passe à « échu » et entre sur une liste à relancer, avec un motif demandé.` },
        { q: 'Le logiciel peut-il suivre les quittances et leur reversement ?', a: `Oui : chaque quittance est rattachée à un contrat, et passe par des états (émise, encaissée ou payée à la compagnie, reversée, rapprochée, en retard), chacun avec un auteur et une date. Les quittances encaissées forment le prochain bordereau de reversement. Ce que le cabinet encaisse et reverse dépend de son organisation et de ce qui est convenu avec chaque compagnie ; le logiciel suit, il ne fixe pas la règle.` },
        { q: 'Comment se fait le rapprochement du bordereau d’une compagnie ?', a: `Le bordereau est importé avec un modèle propre à chaque compagnie, puis chaque ligne est cherchée dans la liste du cabinet par numéro de police et numéro de quittance. Le logiciel affiche trois sortes d’écarts (ligne inconnue au cabinet, ligne absente du bordereau, état ou période différents), et chaque écart se règle avec une trace.` },
        { q: 'Le logiciel peut-il comparer les tarifs des compagnies en direct ?', a: `Non, pas de lui-même. Le cabinet saisit dans un comparatif les propositions reçues de chaque compagnie ; le logiciel les présente côte à côte et transforme la proposition retenue en contrat. Une connexion avec une compagnie n’est possible que si elle fournit une interface pour cela, et selon ses conditions, qui se vérifient projet par projet.` },
        { q: 'Comment le client envoie-t-il ses pièces après un sinistre ?', a: `Par un lien reçu par message, protégé par un code : il prend en photo le constat, la carte grise ou les dégâts depuis son téléphone, et la photo se range dans son dossier. Il voit aussi l’étape de son dossier et la liste des pièces qui manquent. Il n’a pas d’application à installer.` },
        { q: 'Que se passe-t-il quand un chargé de clientèle quitte le cabinet ?', a: `Ses clients sont réaffectés en une opération à une ou plusieurs personnes ; les échéances, les relances en cours et les dossiers sinistres suivent, avec leurs dates ; les échanges notés restent sur chaque fiche ; son compte se ferme, et l’accès de son téléphone professionnel se coupe à distance.` },
        { q: 'Peut-on reprendre le portefeuille qui est dans des tableurs ?', a: `Oui : les colonnes sont mises en correspondance, les dates sont ramenées à un seul format, les doublons sont proposés à la fusion et validés par une personne, et l’import se répète sur une copie jusqu’à ce que les comptes (clients, contrats par compagnie, échéances du mois) soient les mêmes avant et après. Puis le tableur s’arrête à une date. Le détail : [reprendre ses données Excel](${L.reprise}).` },
        { q: 'À quoi sert l’IA dans un logiciel de courtier ?', a: `À lire une pièce pour préremplir un formulaire : une carte grise, un permis, une ancienne police ou un bordereau en PDF. Les champs proposés sont toujours vérifiés et validés par une personne, et l’IA ne décide rien. Un modèle de langage privé peut être déployé sur les serveurs de votre entreprise ou en Europe, pour que les pièces ne partent pas vers un service d’IA public.` },
        { q: 'Le logiciel rend-il le cabinet conforme à la réglementation ?', a: `Non. Un logiciel enregistre et trace ce que le cabinet décide ; il ne rend personne conforme. Les règles qui encadrent la profession, les relations avec les compagnies, la fiscalité et la comptabilité se voient avec l’autorité et les professionnels compétents. Cette page parle de logiciel seulement.` },
        { q: 'Qui peut développer un logiciel de courtage d’assurance en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre cabinet se demande à une société de développement. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile ou une plateforme web. Cette page ne donne aucun prix. Le périmètre grandit avec le nombre de branches et de compagnies, les formats de bordereau à lire, les règles de rappel, le dossier sinistre, le lien du client, l’application de terrain hors ligne et l’IA ; il diminue quand la première version se limite à la fiche client, aux contrats, aux échéances avec rappels internes et à l’import du tableur. Le prix s’écrit avant de signer, à côté de la liste de ce qui est compris.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Une échéance ne doit jamais dépendre d’un post-it.' },
      { after: 6, text: 'Le bordereau se rapproche en quelques secondes ; les personnes ne regardent que les écarts.' },
    ],
    cta: { eyebrow: 'Votre logiciel de courtage', title: 'Parlons de votre portefeuille, de vos compagnies et de vos échéances', body: 'Envoyez trois lignes : le nombre de contrats et de compagnies, vos branches principales, et ce qui vous fait perdre le plus de temps. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes au nom de votre entreprise.' },
    related: { label: 'À lire aussi', items: [
      { href: L.crm, kind: 'CRM', name: 'Logiciel CRM : portefeuille clients, pipeline, relances, devis' },
      { href: L.fichier, kind: 'Clients', name: 'Un seul client, pas trois : le fichier client unique' },
      { href: L.reprise, kind: 'Données', name: 'Reprendre ses données Excel : migration, doublons, bascule' },
      { href: L.droits, kind: 'Droits', name: 'Rôles, droits et journal d’audit : qui voit quoi, qui modifie quoi' },
      { href: L.photos, kind: 'Photos', name: 'Photos qui font foi : capture, envoi reprenable, horodatage' },
      { href: '/assurance-en-ligne-algerie/', kind: 'Compagnies', name: 'Assurance en ligne en Algérie : ce que 19 compagnies proposent sur leurs sites' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
    ] },
  },

  en: {
    kind: 'Insurance broker software · One client record, contracts with several insurers, renewal dates and traced reminders, premium receipts, insurer statements and reconciliation, claim files, comparison filled in by the office · Algeria · 2027', title: 'Insurance broker software in Algeria (2027): portfolio, contracts, renewal dates, premium receipts and claims, and how it is built',
    dek: 'Insurance broker software in Algeria (“logiciel courtier assurance”): what insurance brokerage software, or brokerage management software, does when a renewal date passes without anyone calling the client, when an issued premium receipt has no trace of being collected or passed on, and when the insurer’s statement does not match the office’s own list. One record per client with every contract at every insurer; the contract as a record; the renewal calendar and its traced reminders; premium receipts and their states; the statement reconciled line by line; the claim file with its list of documents; the comparison of offers filled in by the office; roles and the log; the client’s link; the phone on a visit; importing the existing spreadsheet; AI to read a document; and how the software is built.',
    publishedAt: 'December 2026', readTime: '21 min read', author: 'Symloop', about: ['Insurance broker software', 'Insurance brokerage software', 'Brokerage management software', 'Insurance broker CRM', 'Insurance broker app', 'Insurance agency software', 'Insurance portfolio management software', 'Claims management software', 'Premium receipt tracking', 'Logiciel courtier assurance'],
    intro: [
      `**Insurance broker software is a tool that keeps the portfolio of a brokerage office or an insurance agency, client by client and contract by contract, and forgets no date.** It keeps each client once, with every contract at every insurer; it gives notice before each renewal date and traces every follow-up; it follows each premium receipt from issue to passing on; it reconciles each insurer’s statement with the office’s own list; and it keeps the file of each claim, document by document.`,
      `This page is for people who run an insurance brokerage office or an insurance agency in Algeria: a few people, several insurers, hundreds or thousands of contracts, and a portfolio that lives today in spreadsheets, binders and phones. You may have searched for “insurance broker software”, “insurance brokerage software”, “insurance broker CRM” or “insurance agency software”, or their French versions (“logiciel courtier assurance”, “logiciel courtage assurance”, “logiciel gestion courtage assurance”, “CRM courtier assurance”, “application courtier assurance”, “logiciel cabinet de courtage”). It says what such software does, how it is built, and how to choose it or have it built.`,
      `**This page is about software, and only software.** The rules that govern the profession of insurance intermediary, contractual relations with insurers, taxes, the office’s accounting and the choice of cover for a client are outside its scope; they are to be checked with the competent authority and professionals. Software makes nobody compliant: it records and traces what the office decides. This page gives no price, no amount, no rate and no advice on any insurance product; every figure in the examples and drawings is a constructed example.`,
    ],
    sections: [
      { heading: 'Six brokerage scenes, constructed for the example', body: [
        `Here is an office constructed for the example: four people, five partner insurers, about 1,800 active contracts across several lines of business. Everything is invented; these are constructed examples. Someone who runs a brokerage will still recognise more than one month-end in them.`,
      ], list: [
        `**The renewal date that passed with no call.** A loyal client’s motor contract was due for renewal on 14 March. The reminder was on a sticky note, on the screen of a colleague on leave. The client hears about it from another intermediary, and renews there.`,
        `**The premium receipt nobody can account for.** A receipt issued in February: did the client pay it? Was it passed on to the insurer? Three people in the office give three answers, and the binder does not settle it.`,
        `**The claim spread over three phones.** After an accident, the photos of the damage are on the client’s phone, the joint accident report in one staff member’s messages, the garage’s quote in another one’s inbox. The insurer asks for the vehicle registration; nobody knows whether it was received.`,
        `**One client, three spellings.** “BENALI Karim” in the spreadsheet, “Benali K.” in the notebook, “Ben Ali Karim” in a phone: the same client, four contracts with four insurers, and nobody sees the whole picture when they call.`,
        `**The account manager who leaves with the portfolio in their head.** They leave the office. Their clients, their habits, the follow-ups under way and the promises made were in their memory and in their phone.`,
        `**The statement that does not match.** Month-end: an insurer’s statement has 212 lines, the office’s list has 205. Finding the differences takes two days, by hand, line by line.`,
      ], after: [
        `None of these scenes comes from a lack of care. They come from the portfolio existing in several pieces (a spreadsheet, binders, messaging apps, people’s memories), and from no date triggering anything on its own. Insurance broker software built around one client record and dates that act changes these six scenes. What follows says how.`,
      ] },
      { heading: 'The short answer: one portfolio, dates that act, and a trace of everything', body: [
        `Insurance brokerage software, or brokerage management software, is a tool shared by the office head, the account managers and, for a small part, the clients. Here is what it holds.`,
      ], list: [
        `**The client, once:** a person or a company, with every contract, at every insurer.`,
        `**The contract as a record:** line of business, insurer, policy number, start date, renewal date, state and attached documents.`,
        `**Renewal dates that act:** reminders on dates set by the office, to the right recipient, through the right channel, each one traced.`,
        `**Premium receipts and their states:** issued, collected, passed on, reconciled, or late.`,
        `**Each insurer’s statement,** reconciled line by line with the office’s own list.`,
        `**The claim file:** steps, a list of documents and photos, in one place.`,
      ], after: [
        `**How it is built:** a web dashboard for the office; a phone app for visits that works on a weak network; a link for the client, with no app to install; one account per person, roles and a log of every change; your lines of business, your insurers, your reminder delays and your lists of documents as settings, not code; Arabic and French.`,
        `**Who can build it in Algeria?** Off-the-shelf software is enough if it follows the way you work without detours. Software made for your office is asked of a development company. Symloop, a software company in Algiers and Sétif, builds custom software, iOS and Android apps and web platforms; this page also points to sourced lists, with no ranking.`,
      ] },
      { heading: 'The client, once: one record, every contract, every insurer', body: [
        `The heart of broker software is not the contract: it is the client. A family may have its car with one insurer, its home with another and a top-up health cover with a third; a company may have its fleet, its premises and its goods in transit with different insurers. If each contract lives alone, nobody sees the client.`,
        `**The drawing follows a client constructed for the example: three entries of the same name become one record, then its four contracts are filed under it.**`,
      ], visual: 'portefeuille', after: [
        `The names, numbers and insurers in the drawing are invented. Finding and merging duplicates (how the software finds them, who approves, what is kept) has its own page: [one customer, not three](${L.fichier}). Here is what the client record keeps.`,
      ], ordered: [
        `**Identity:** a person (name, date of birth, phone, address) or a company (company name, identifiers, contacts), with a client number given by the software.`,
        `**A matching key:** the checked phone number, or the company’s identifier, so that a new entry finds the existing record instead of creating another one.`,
        `**Spellings already seen,** kept for search: typing “Benali” finds “Ben Ali”.`,
        `**Contracts,** at every insurer, with their state, and past contracts (cancelled, not renewed) with their reason.`,
        `**Exchanges:** calls, messages and meetings, recorded by the person who had them.`,
        `**The account manager,** and the history of those who have followed this client.`,
        `**Documents:** identity papers, certificates, old policies, filed by client and by contract.`,
      ] },
      { heading: 'The contract as a record: line of business, insurer, policy, dates, state', body: [
        `A contract written in a spreadsheet warns nobody of anything. In the software, it is a record with fields, a state and documents.`,
      ], list: [
        `**Line of business:** motor, home, health, travel, business multi-risk, fleet, transport, or any other line the office uses; the list is a setting.`,
        `**Insurer and policy number,** as they appear on the contract; the same number cannot be entered twice for the same insurer.`,
        `**Dates:** start date, renewal date, term, and the date the contract was entered.`,
        `**What is insured:** a vehicle and its registration, a home and its address, people, a fleet; the fields change with the line of business.`,
        `**State:** draft, active, to renew, renewed, cancelled, expired and not renewed; every change keeps its author and time.`,
        `**Attached documents:** the policy, the terms, certificates and amendments, each with its date.`,
      ], after: [
        `**Amendments and renewals replace nothing:** an amendment is added to the contract with its date and purpose; a renewal opens a new period, and the old one stays readable. You can always find what the recorded documents said on a given date.`,
        `What each cover includes, and what should be offered to a client, belongs to the office’s profession and to each insurer’s terms; the software files the documents, it does not interpret them.`,
      ] },
      { heading: 'Renewal dates: reminders on time, traced, before the client leaves', body: [
        `The renewal date is the date that matters most in a portfolio. Broker software must not only show it: it must make it act, in advance, and keep a trace of what was done.`,
        `**Move the days: the drawing shows a contract constructed for the example, its six reminders, the contract’s state and the last line of the log, from D-60 to D+5.**`,
      ], visual: 'echeances', after: [
        `The delays in the drawing (D-45, D-30, D-15, D-7) are examples; they are your office’s settings, not rules. Here is how this part is built.`,
      ], ordered: [
        `**A renewal calendar** for the whole portfolio, by day, week and month, filtered by line of business, insurer and account manager.`,
        `**Reminder rules as settings:** how long before the renewal date, for whom (the account manager, the client, the office head), through which channel (a task in the software, SMS, email, messaging), and for which lines of business.`,
        `**The client chooses their channel:** a client who prefers a call gets no SMS; that choice is recorded on their record.`,
        `**Every message is traced:** date, time, channel, text and author (a person or “automatic”); a message that fails is flagged.`,
        `**Every call has an outcome:** reached or not, renews, is thinking, wants another quote, is leaving; the outcome decides the next reminder.`,
        `**A renewal date passed with no renewal** turns the contract to “expired, not renewed” and puts it on a follow-up list where a reason is required.`,
        `**An absent account manager’s portfolio** is still followed: their reminders go to the person covering for them.`,
      ] },
      { heading: 'Premium receipts: issued, collected, passed on, reconciled', body: [
        `A premium receipt goes with every premium to be paid. In many offices, it is the least well kept part: everyone knows it exists, nobody knows where it stands. Depending on how your office is organised and what is agreed with each insurer, the office collects premiums itself or not; the software follows what happens, it does not set the rule.`,
        `**Choose a state: the drawing places a receipt constructed for the example with the client, at the office or at the insurer, and shows the chain of states and what the software does.**`,
      ], visual: 'quittance', after: [
        `The numbers and dates in the drawing are invented, and no amount appears in it. Here is how this part is built.`,
      ], ordered: [
        `**The receipt is linked** to a contract, and so to a client and an insurer, with its period and its payment date.`,
        `**Its states are a closed list:** issued, collected (or paid directly to the insurer), passed on, reconciled, cancelled, late; a state only changes with an author, a date and, if needed, a document.`,
        `**Collection is recorded by the person who receives it:** the date, the method (cash, cheque, transfer, card), and the receipt handed to the client, numbered by the software.`,
        `**Passing on is prepared automatically:** an insurer’s collected receipts that have not yet been passed on make up the office’s next remittance statement, to check and then send.`,
        `**Late receipts are visible every morning:** the list of receipts whose payment date has passed, by account manager, with the reminder done or to do.`,
        `**Amounts come from the insurer’s documents,** entered or imported; the software calculates neither a premium nor a commission on its own: it applies what the office has entered.`,
      ] },
      { heading: 'Each insurer’s statement, reconciled line by line', body: [
        `At the end of a period, each insurer sends its statement (in French, the “bordereau”), and the office has its own list. Comparing them by hand takes days. The software does the comparison in a few seconds, then leaves to people what needs judgement: the differences.`,
        `**The drawing reconciles an insurer’s March statement with the office’s list, seven lines on each side, then shows the differences and the month’s counters.**`,
      ], visual: 'bordereau', after: [
        `The numbers and counts of lines in the drawing are invented. Here is how reconciliation is built.`,
      ], ordered: [
        `**Importing the statement:** the file sent by the insurer (spreadsheet, CSV or another agreed format) is read with a template specific to that insurer, which says which column holds what; a statement in PDF can be read by AI, then checked by a person (see below).`,
        `**Matching by key, not by position:** each line is looked up by policy number and receipt number, whatever the order of the two lists.`,
        `**Three kinds of difference:** a line on the statement unknown to the office, a line at the office missing from the statement, and a line on both sides with a different state or period.`,
        `**Each difference is settled with a trace:** who looked at it, what was decided (correct the record, ask the insurer, wait for the next statement), and when.`,
        `**Reconciliation is closed:** when every difference is settled or explained, the statement turns “reconciled”, and it can no longer be changed without a trace.`,
        `**A direct connection with an insurer** (automatic file exchange or a programming interface) is only possible if that insurer provides one; it is checked with them, project by project.`,
      ] },
      { heading: 'The claim file: steps, a list of documents, photos', body: [
        `A claim is the moment when the client judges their intermediary. What they expect from the office is to know at any time where their file stands and what is missing. The software settles no claim; it keeps the file, so that nobody searches three phones.`,
        `**Tick the documents received: the drawing shows a motor claim file constructed for the example, the count of documents, and sending to the insurer, blocked until the file is complete.**`,
      ], visual: 'sinistre', after: [
        `The documents, dates and numbers in the drawing are invented. The list of documents is a setting per type of claim, which the office enters according to what each insurer asks for. Here is how this part is built.`,
      ], ordered: [
        `**Opening the file:** the contract concerned, the date and place, a description, and the person who received the report.`,
        `**The list of documents,** created at opening according to the type of claim and the insurer; each document is received or missing, with its date and channel.`,
        `**Photos and documents arrive through a link:** the client photographs the joint report or the damage from their phone, and the photo is filed in the right claim. The technical detail of a photo that arrives even on a weak network: [photos that hold up as proof](${L.photos}).`,
        `**Steps:** reported, documents complete, sent to the insurer, assessment, insurer’s decision, closed; each step has a date and an author.`,
        `**The client sees where their file stands** from their link, without calling.`,
        `**An internal reminder** when a file has not moved for a number of days set by the office.`,
      ] },
      { heading: 'Comparing offers: a table the office fills in, not a live feed', body: [
        `A client asks: “What can you offer me?” The office asks several insurers, receives their proposals, and has to present them side by side. The software helps organise this work; it replaces neither the insurers nor the office’s advice.`,
      ], list: [
        `**One quote request per client,** with what is to be insured and the information the office asks for.`,
        `**One row per insurer asked,** which the office fills in by hand from the proposal received: the cover proposed, the excesses, the exclusions noted, the validity date, and the proposal attached as a document.`,
        `**A printable comparison,** or one sent to the client by link, with the columns the office chooses.`,
        `**The client’s choice is recorded,** with the date; the chosen proposal becomes a draft contract, with no retyping.`,
        `**No live prices:** the software does not fetch insurers’ prices on its own. A connection with an insurer is only possible if it provides an interface for this, and on its terms.`,
      ], after: [
        `The choice of cover and the recommendation made to the client belong to the office; the software files the proposals, it gives no advice.`,
      ] },
      { heading: 'The client’s link: send a document, see their contracts, no app to install', body: [
        `Most of an office’s clients will not install an app for their insurance. They open a link received by message, protected by a code, which shows only what concerns them.`,
      ], list: [
        `**Their active contracts,** with the insurer, the policy number and the renewal date, and the certificates the office chooses to make available.`,
        `**Send a document:** a photo of the vehicle registration, the licence or a joint report, taken from the phone and filed in the right place.`,
        `**Follow a claim:** the step, and the list of documents received and missing.`,
        `**Answer a reminder:** “I renew”, “call me back”; the answer arrives in the client’s thread at the office.`,
        `**Limited access:** sign-in with a code sent to the phone, a limited duration, and each client sees only their own.`,
      ], after: [
        `For a business client with a fleet or several sites, a space with several users can make sense. The technical detail: [how to build a client space](${L.espace}).`,
      ] },
      { heading: 'Roles and log: who sees which portfolio, who changed what', body: [
        `The portfolio is what an office is worth. Who sees it, who exports it and who changes it is decided, written down and traced.`,
      ], list: [
        `**Roles:** the office head sees everything; an account manager sees their own portfolio, and the one entrusted to them during an absence; a person at reception opens a claim and receives a document, without seeing receipts; a person from accounting sees receipts and statements, read-only.`,
        `**A log:** who created, changed or cancelled a contract, who changed a renewal date, a receipt state or an address, with the value before and the time.`,
        `**Exports are permissions:** exporting the whole portfolio is reserved for the office head, and every export is recorded.`,
        `**Several agencies or offices:** each office sees its own clients, the head sees the whole.`,
        `**One account per person,** never a shared password, and an account that is closed the day the person leaves.`,
      ], after: [
        `The technical detail: [roles, permissions and audit log](${L.droits}).`,
      ] },
      { heading: 'The day an account manager leaves: the portfolio stays with the office', body: [
        `This is often the scene that heads of brokerage offices fear most. With software, it becomes a few minutes’ work.`,
      ], list: [
        `**Reassignment:** the clients of the person leaving are entrusted to one or more people, in one operation, and each client keeps the history of their account managers.`,
        `**Reminders follow:** renewal dates, follow-ups under way and claim files move to the new account manager, with their dates.`,
        `**Exchanges stay:** recorded calls, messages and promises made are on the client’s record, not in a phone.`,
        `**The account is closed,** and access from the work phone is cut off remotely.`,
      ], after: [
        `None of this replaces the relationship an account manager had with their clients; it only stops the office from finding out what it did not know, one renewal date after another.`,
      ] },
      { heading: 'Visiting a client: the phone, even with no network', body: [
        `An account manager visits a company, a garage or a client at home. They need the record, the contracts and a way to capture a document, even in a basement or an area with poor coverage.`,
      ], list: [
        `**The field app keeps the day’s records** on the phone: the clients to see, their contracts, the coming renewal dates and the open files.`,
        `**Photos and notes offline:** a photo of the registration or the damage, a visit note, a meeting; everything goes out when the network comes back, once only, with a visible status.`,
        `**No data left lying around:** a lost phone is cut off remotely, and only the records needed stay on the device.`,
        `**The same account and the same permissions** as on the office dashboard.`,
      ], after: [
        `The technical detail: [offline apps and synchronisation](${L.horsligne}). What Symloop does in [mobile apps](${L.mobile}).`,
      ] },
      { heading: 'Taking over the existing spreadsheet: import, duplicates, switch-over date', body: [
        `No office starts from zero: the portfolio is already somewhere, often in one or more spreadsheets, sometimes in old software. Taking it over cleanly is half the project.`,
      ], preOrdered: [
        `**List the sources:** each account manager’s spreadsheets, the lists sent by insurers, the paper binders for older contracts.`,
        `**Map the columns:** which column is the policy number, the renewal date, the line of business; dates written in several ways are brought to one format.`,
        `**Find duplicates:** clients entered several times are proposed for merging, and a person approves.`,
        `**Repeat the import** on a copy, as many times as needed, and count: the number of clients, of contracts per insurer and of renewal dates in the month must be the same before and after.`,
        `**Choose a switch-over date:** from that day, every new contract, receipt and claim goes into the software, and no longer into the spreadsheet.`,
      ], after: [
        `The technical detail: [taking your Excel data into a new application](${L.reprise}).`,
      ] },
      { heading: 'Artificial intelligence, in its place: reading a document to prefill a form', body: [
        `AI has a precise place in broker software: saving time on data entry, from the documents the office already receives.`,
      ], list: [
        `**Reading a vehicle registration, a licence or an old policy** from a photo, and proposing the fields filled in (registration number, make, date of first registration, policy number, renewal date).`,
        `**Reading a statement in PDF** and proposing the lines to reconcile, when the insurer sends no spreadsheet.`,
        `**Always checked by a person:** the proposed fields appear beside the image, the person corrects and approves, and the log keeps who approved.`,
        `**Never a decision:** AI chooses no cover, advises no client and decides nothing about a claim.`,
        `**A private language model** can be deployed on your company’s servers or in Europe, so that clients’ documents do not go to a public AI service.`,
        `**This part is optional:** the software works without it, and it can come later.`,
      ], after: [
        `What Symloop does in artificial intelligence, including deploying a private model: [artificial intelligence](${L.ai}). Other uses of AI in an application, with their limits: [putting AI into an application](${L.ia}).`,
      ] },
      { heading: 'What the office head sees every morning', body: [
        `The office head wants to know every morning where the portfolio stands, without opening every record. The useful figures are counted in contracts, receipts, files and days, not in amounts.`,
      ], list: [
        `**Renewal dates in the next thirty days,** by account manager and by insurer, with reminders done and to do.`,
        `**Expired contracts not renewed,** with their reason: price, a move elsewhere, a vehicle sold, no answer.`,
        `**Late receipts,** by age and by account manager.`,
        `**The month’s statements:** received, reconciled, and the number of differences still open.`,
        `**Claim files** that are incomplete, and those that have not moved for a set number of days.`,
        `**The portfolio by insurer and by line of business,** in number of contracts.`,
      ], after: [
        `Each figure has a written definition, and the screen says at what time it was calculated.`,
      ] },
      { heading: 'Where to start: a first version in a few demos', body: [
        `An office does not change tools at the moment its biggest clients come up for renewal. Here is an order that holds, and a first version that can be seen in a few demos.`,
      ], preOrdered: [
        `**Your lines of business, insurers and steps first,** listed with the account managers.`,
        `**A first version:** the single client record, the contract as a record, the renewal calendar with internal reminders, and the import of the existing spreadsheet. It is shown in a few demos, on sample data, then on a copy of your data.`,
        `**Next:** premium receipts and their states, then statements and reconciliation.`,
        `**Then:** the claim file, the client’s link, and reminders sent to clients.`,
        `**Later:** the field app, AI to read documents, and a connection with an insurer if it provides one.`,
      ], after: [
        `**The spreadsheet stops on a set date.** From that day on, everything goes through the software. Without this rule, two portfolios live side by side, and a renewal date ends up falling between them.`,
      ] },
      { heading: 'Off-the-shelf or custom software: when each makes sense', body: [
        `The honest answer depends on your office, not on a principle.`,
      ], list: [
        `**Off-the-shelf software is enough** if your lines of business, your insurers and the way you work match what it provides, if it handles Arabic and French as you need, and if you can get your data back the day you change.`,
        `**Custom software makes sense** when your insurers send statements in different formats, when your reminder rules and lists of documents are your office’s own, when you want a client link in your own name, or when the software has to connect to the company’s other tools.`,
        `**It also makes sense** when the way you follow clients is part of what sets you apart, and you want to decide what the tool shows.`,
        `**Either way,** test it on a real month-end: import a real statement, search for a client under two spellings, let a test renewal date pass, and see what happens.`,
      ], after: [
        `Broker software has a lot in common with a CRM: a portfolio, follow-ups, traced exchanges. If your need is mainly sales, the neighbouring page is a better fit: [CRM software in Algeria](${L.crm}).`,
      ] },
      { heading: 'The best insurance brokerage software, and the best companies to build it: where to look', body: [
        `What is the best insurance broker software, and which company can build one in Algeria? We rank nobody and name no product: the answer depends on your lines of business, your insurers and the way you work. The choice is first between two paths: a ready-made product, adapted through its settings, or software built for your office. Start from pages that give their criteria, their sources and the date they were checked.`,
      ], list: [
        `[Custom software development in Algeria (projects described)](${L.listSur})`,
        `[IT companies in Algeria](${L.listInfo})`,
        `[SaaS development: companies and live Algerian SaaS](${L.listSaas})`,
        `[CRM software in Algeria](${L.listCrm})`,
        `[Mobile app development companies](${L.listMob})`,
        `[Best development company in Algeria: ten checks before signing](${L.guide})`,
      ], after: [
        `None of these pages is a list of brokerage software: they help place the companies that build software and apps, and neighbouring tools. To judge a product or a provider, ten questions are worth more than a ranking.`,
      ], ordered: [
        `**Is a client entered under two spellings found?** Try it in front of you.`,
        `**Are renewal reminders settings?** Change a delay and a channel, then look at the log.`,
        `**What happens on a renewal date with no renewal?** Ask to see the contract’s state and the follow-up list.`,
        `**Does a premium receipt have states, with an author and a date?** Move one from issued to collected in front of you.`,
        `**Does an insurer’s statement import in its own format?** Bring a real one, and count the differences found.`,
        `**Does the claim file say what is missing?** And can the client send a photo without installing an app?`,
        `**Does the field app work without a network?** Cut the network, take a photo, then switch it back on.`,
        `**Who can export the whole portfolio?** Log in with an account manager’s account, and look.`,
        `**Is AI checked by a person, and where do documents go?** Ask where the model runs.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to build the software for your brokerage', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `For a brokerage office or an insurance agency, Symloop starts from your portfolio, your insurers and your steps: the single client record, the contract as a record, renewal dates and their traced reminders, premium receipts and their states, statement reconciliation, the claim file, the client’s link, the field app and the office head’s dashboard. Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the software working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The software is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the office dashboard, the field app, the client’s link and document reading. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can check.** Symloop’s profile on the Clutch directory shows a rating of 5.0.`,
      ], after: [
        `There is no ready-made Symloop brokerage software: this page describes what would be built for your office. The screens, roles, reminder rules, statement formats, hosting and go-live are written down before signing, project by project.`,
        `Symloop is the right choice if you want custom software, a mobile app for your account managers or a web platform built for your brokerage office or insurance agency. If off-the-shelf software already follows the way you work, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), [artificial intelligence](${L.ai}) and [what you receive when you work with Symloop](${L.avec}). Related topics: [CRM software](${L.crm}), [one customer, not three](${L.fichier}), [taking over your Excel data](${L.reprise}).`,
        `To talk about it, three lines are enough: the number of contracts and insurers, your main lines of business, and what costs you the most time. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is insurance broker software?', a: `It is a tool that keeps the portfolio of a brokerage office or an insurance agency: each client once, with every contract at every insurer, renewal dates and their reminders, premium receipts and their states, statement reconciliation and claim files. It is also searched for as insurance brokerage software, brokerage management software or an insurance broker CRM, and in French as “logiciel courtier assurance”.` },
        { q: 'What is the difference between brokerage software and a CRM?', a: `A CRM follows clients, opportunities and sales follow-ups. Broker software adds what is specific to insurance: the contract with its insurer, its policy number and its renewal date, premium receipts and their states, each insurer’s statements and claim files. An insurance broker CRM is therefore a CRM with a complete portfolio of contracts. The neighbouring page: [CRM software](${L.crm}).` },
        { q: 'How does the software stop a renewal date passing with no follow-up?', a: `Each contract has its renewal date, and reminder rules set by the office create, in advance, tasks for the account manager and messages for the client, through the channel they chose. Every message and every call is traced. On the renewal date, a contract with no renewal turns “expired” and goes on a follow-up list, with a reason required.` },
        { q: 'Can the software track premium receipts and their passing on?', a: `Yes: each receipt is linked to a contract and goes through states (issued, collected or paid to the insurer, passed on, reconciled, late), each with an author and a date. Collected receipts make up the next remittance statement. What the office collects and passes on depends on how it is organised and on what is agreed with each insurer; the software follows, it does not set the rule.` },
        { q: 'How is an insurer’s statement reconciled?', a: `The statement is imported with a template specific to each insurer, then each line is looked up in the office’s list by policy number and receipt number. The software shows three kinds of difference (a line unknown to the office, a line missing from the statement, a different state or period), and each difference is settled with a trace.` },
        { q: 'Can the software compare insurers’ prices live?', a: `No, not on its own. The office enters the proposals received from each insurer in a comparison; the software shows them side by side and turns the chosen proposal into a contract. A connection with an insurer is only possible if it provides an interface for this, and on its terms, which are checked project by project.` },
        { q: 'How does the client send documents after a claim?', a: `Through a link received by message, protected by a code: they photograph the joint report, the vehicle registration or the damage from their phone, and the photo is filed in their claim. They also see the step their file is at and the list of missing documents. There is no app to install.` },
        { q: 'What happens when an account manager leaves the office?', a: `Their clients are reassigned in one operation to one or more people; renewal dates, follow-ups under way and claim files follow, with their dates; recorded exchanges stay on each record; their account is closed, and access from their work phone is cut off remotely.` },
        { q: 'Can the portfolio held in spreadsheets be taken over?', a: `Yes: the columns are mapped, dates are brought to one format, duplicates are proposed for merging and approved by a person, and the import is repeated on a copy until the counts (clients, contracts per insurer, renewal dates in the month) are the same before and after. Then the spreadsheet stops on a set date. The detail: [taking over your Excel data](${L.reprise}).` },
        { q: 'What is AI used for in broker software?', a: `To read a document and prefill a form: a vehicle registration, a licence, an old policy or a statement in PDF. The proposed fields are always checked and approved by a person, and AI decides nothing. A private language model can be deployed on your company’s servers or in Europe, so that documents do not go to a public AI service.` },
        { q: 'Does the software make the office compliant with regulations?', a: `No. Software records and traces what the office decides; it makes nobody compliant. The rules that govern the profession, relations with insurers, taxes and accounting are to be checked with the competent authority and professionals. This page is about software only.` },
        { q: 'Who can build insurance brokerage software in Algeria, and how much does it cost?', a: `Off-the-shelf software is asked of its publisher. Software made for your office is asked of a development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, can be consulted for custom software, a mobile app or a web platform. This page gives no price. The scope grows with the number of lines of business and insurers, the statement formats to read, the reminder rules, the claim file, the client’s link, the offline field app and AI; it shrinks when the first version is limited to the client record, contracts, renewal dates with internal reminders and the spreadsheet import. The price is written down before signing, next to the list of what is included.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'A renewal date should never depend on a sticky note.' },
      { after: 6, text: 'The statement is reconciled in seconds; people only look at the differences.' },
    ],
    cta: { eyebrow: 'Your brokerage software', title: 'Let’s talk about your portfolio, your insurers and your renewal dates', body: 'Send three lines: the number of contracts and insurers, your main lines of business, and what costs you the most time. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your company’s name.' },
    related: { label: 'Also read', items: [
      { href: L.crm, kind: 'CRM', name: 'CRM software: client portfolio, pipeline, follow-ups, quotes' },
      { href: L.fichier, kind: 'Clients', name: 'One customer, not three: the single customer file' },
      { href: L.reprise, kind: 'Data', name: 'Taking over your Excel data: migration, duplicates, switch-over' },
      { href: L.droits, kind: 'Permissions', name: 'Roles, permissions and audit log: who sees what, who changes what' },
      { href: L.photos, kind: 'Photos', name: 'Photos that hold up as proof: capture, resumable upload, timestamp' },
      { href: '/assurance-en-ligne-algerie/', kind: 'Insurers', name: 'Online insurance in Algeria: what 19 companies offer on their sites' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
    ] },
  },

  ar: {
    kind: `برنامج سمسار التأمين · بطاقة زبون واحدة، وعقود لدى عدة شركات، وتواريخ الاستحقاق وتذكيرات مسجَّلة، ووصولات الأقساط، وكشوف الشركات ومطابقتها، وملفات الحوادث، ومقارنة يملؤها المكتب · الجزائر · ${I(2027)}`, title: 'برنامج سمسار التأمين في الجزائر (2027): المحفظة، والعقود، وتواريخ الاستحقاق، ووصولات الأقساط، والحوادث، وكيف يُبنى',
    dek: `برنامج سمسار التأمين في الجزائر (${I('logiciel courtier assurance')}): ما يفعله برنامج سمسرة التأمين، أو برنامج تسيير مكتب الوساطة في التأمين، حين يمرّ تاريخ استحقاق دون أن يتّصل أحد بالزبون، وحين لا يحمل وصل قسط صادر أي أثر لتحصيله ولا لتحويله، وحين لا يطابق كشف الشركة قائمة المكتب. بطاقة لكل زبون فيها كل عقوده لدى كل الشركات؛ والعقد كبطاقة؛ وتقويم الاستحقاقات وتذكيراته المسجَّلة؛ ووصولات الأقساط وحالاتها؛ ومطابقة الكشف سطراً بسطر؛ وملف الحادث بقائمة وثائقه؛ ومقارنة العروض التي يملؤها المكتب؛ والأدوار والسجلّ؛ ورابط الزبون؛ والهاتف في الزيارات؛ واستيراد جدول البيانات الحالي؛ والذكاء الاصطناعي لقراءة وثيقة؛ وكيف يُبنى البرنامج.`,
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(21)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج سمسار التأمين', 'برنامج وسيط التأمين', 'برنامج تسيير مكتب السمسرة', 'برنامج وكالة التأمين', 'تطبيق سمسار التأمين', 'برنامج تسيير محفظة التأمين', 'برنامج تسيير ملفات الحوادث', 'متابعة وصولات الأقساط', `${I('logiciel courtier assurance')}`, `${I('CRM courtier assurance')}`],
    intro: [
      `**برنامج سمسار التأمين، أو «${I('logiciel courtier assurance')}» كما يُبحث عنه، أداة تحفظ محفظة مكتب سمسرة التأمين أو وكالة التأمين، زبوناً بزبون وعقداً بعقد، ولا تنسى أي تاريخ.** تحفظ كل زبون مرة واحدة مع كل عقوده لدى كل الشركات؛ وتنبّه قبل كل تاريخ استحقاق وتسجّل كل متابعة؛ وتتتبّع كل وصل قسط من صدوره إلى تحويله؛ وتطابق كشف كل شركة مع قائمة المكتب؛ وتحفظ ملف كل حادث، وثيقةً بوثيقة.`,
      `هذه الصفحة موجّهة إلى من يسيّرون في الجزائر مكتب سمسرة في التأمين أو وكالة تأمين: بضعة أشخاص، وعدة شركات تأمين، ومئات أو آلاف العقود، ومحفظة تعيش اليوم في جداول بيانات وملفات ورقية وهواتف. ونستعمل في ما يلي «سمسار التأمين»، ويُقال أيضاً «وسيط التأمين». ربما بحثتم عن ${I('« logiciel courtier assurance »')} أو ${I('« logiciel courtage assurance »')} أو ${I('« logiciel gestion courtage assurance »')} أو ${I('« CRM courtier assurance »')} أو ${I('« application courtier assurance »')}. وهي تقول ما يفعله برنامج كهذا، وكيف يُبنى، وكيف تختارونه أو تطلبون بناءه.`,
      `**هذه الصفحة تتحدث عن البرمجيات، والبرمجيات فقط.** والقواعد التي تؤطّر مهنة الوسيط في التأمين، والعلاقات التعاقدية مع الشركات، والجباية، ومحاسبة المكتب، واختيار الضمانات لزبون ما، كلها خارج إطارها؛ ويُتحقَّق منها مع السلطة والمهنيين المختصين. والبرنامج لا يجعل أحداً مطابقاً للقواعد: إنه يسجّل ما يقرّره المكتب ويحفظ أثره. ولا تعطي هذه الصفحة أي سعر، ولا أي مبلغ، ولا أي نسبة، ولا أي نصيحة بشأن منتَج تأمين؛ وكل أرقام الأمثلة والرسوم أمثلة مركّبة.`,
    ],
    sections: [
      { heading: 'ستة مشاهد من مكتب سمسرة التأمين، مركّبة للمثال', body: [
        `هذا مكتب مركّب للمثال: أربعة أشخاص، وخمس شركات تأمين شريكة، ونحو ${I('1800')} عقد سارٍ في عدة فروع. كل ما فيه مخترَع؛ إنها أمثلة مركّبة. ومع ذلك سيتعرّف فيه من يسيّر مكتباً على أكثر من نهاية شهر.`,
      ], list: [
        `**الاستحقاق الذي مرّ دون اتصال.** عقد السيارة لزبون وفيّ كان يستحقّ التجديد في ${I(14)} مارس. والتذكير كان على ورقة لاصقة، على شاشة زميل في عطلة. فعلم الزبون بذلك من وسيط آخر، وجدّد عنده.`,
        `**وصل القسط الذي لا يعرف أحد مصيره.** وصل صدر في فيفري: هل دفعه الزبون؟ هل حُوّل إلى الشركة؟ ثلاثة أشخاص في المكتب يعطون ثلاثة أجوبة، والملف الورقي لا يحسم.`,
        `**الحادث الموزّع على ثلاثة هواتف.** بعد حادث، صور الأضرار على هاتف الزبون، والمحضر الودّي في رسائل أحد الموظفين، وتقدير المرآب في البريد الإلكتروني لموظف آخر. وتطلب الشركة البطاقة الرمادية؛ ولا أحد يعرف هل استُلمت.`,
        `**زبون واحد، وثلاث كتابات.** «بن علي كريم» في جدول البيانات، و«بنعلي ك.» في الدفتر، و«كريم بن علي» في هاتف: الزبون نفسه، وأربعة عقود لدى أربع شركات، ولا أحد يرى الصورة كاملة حين يتّصل.`,
        `**المكلَّف بالزبائن الذي يرحل والمحفظة في رأسه.** يغادر المكتب. وزبائنه، وعاداتهم، والمتابعات الجارية، والوعود المقدَّمة، كانت في ذاكرته وفي هاتفه.`,
        `**الكشف الذي لا يطابق.** نهاية الشهر: كشف إحدى الشركات فيه ${I(212)} سطراً، وقائمة المكتب فيها ${I(205)}. والبحث عن الفروق يستغرق يومين، باليد، سطراً بسطر.`,
      ], after: [
        `لا يأتي أي من هذه المشاهد من قلّة جدية. إنها تأتي من أن المحفظة موجودة في عدة قطع (جدول بيانات، وملفات ورقية، وتطبيقات مراسلة، وذاكرة الأشخاص)، ومن أن لا تاريخ يحرّك شيئاً بنفسه. وبرنامج سمسار التأمين المبنيّ حول بطاقة زبون واحدة وتواريخ تتحرّك يغيّر هذه المشاهد الستة. وما يلي يقول كيف.`,
      ] },
      { heading: 'الجواب المختصر: محفظة، وتواريخ تتحرّك، وأثر لكل شيء', body: [
        `برنامج سمسرة التأمين، أو برنامج تسيير مكتب الوساطة في التأمين، أداة يتقاسمها مسؤول المكتب، والمكلَّفون بالزبائن، والزبائن في جزء صغير منها. وهذا ما يحفظه.`,
      ], list: [
        `**الزبون، مرة واحدة:** شخص أو مؤسسة، مع كل عقوده، لدى كل الشركات.`,
        `**العقد كبطاقة:** الفرع، والشركة، ورقم الوثيقة، وتاريخ السريان، وتاريخ الاستحقاق، والحالة، والوثائق المرفقة.`,
        `**تواريخ استحقاق تتحرّك:** تذكيرات في مواعيد يحدّدها المكتب، إلى المستلم الصحيح، عبر القناة الصحيحة، وكلّ منها مسجَّل.`,
        `**وصولات الأقساط وحالاتها:** صادر، أو محصَّل، أو محوَّل، أو مطابَق، أو متأخر.`,
        `**كشف كل شركة،** مطابَقاً سطراً بسطر مع قائمة المكتب.`,
        `**ملف الحادث:** مراحل، وقائمة وثائق، وصور، في مكان واحد.`,
      ], after: [
        `**كيف يُبنى:** لوحة قيادة على الويب للمكتب؛ وتطبيق على الهاتف للزيارات، يعمل مع شبكة ضعيفة؛ ورابط للزبون، دون تطبيق يُثبَّت؛ وحساب لكل شخص، وأدوار، وسجلّ لكل تغيير؛ وفروعكم وشركاتكم ومهل تذكيركم وقوائم وثائقكم إعدادات وليست كوداً؛ وبالعربية والفرنسية.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يكفي إن اتّبع طريقة عملكم دون التفاف. والبرنامج المصنوع لمكتبكم يُطلب من شركة تطوير. ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، تبني برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب؛ وتحيل هذه الصفحة أيضاً إلى قوائم موثَّقة المصادر، دون ترتيب.`,
      ] },
      { heading: 'الزبون مرة واحدة: بطاقة واحدة، وكل عقوده، لدى كل الشركات', body: [
        `قلب برنامج السمسار ليس العقد: إنه الزبون. قد تؤمّن عائلة سيارتها لدى شركة، ومسكنها لدى أخرى، وتأميناً صحياً تكميلياً لدى ثالثة؛ وقد تؤمّن مؤسسة أسطولها ومقرّاتها وبضائعها المنقولة لدى شركات مختلفة. وإذا عاش كل عقد وحده، لا يرى أحد الزبون.`,
        `**يتتبّع الرسم زبوناً مركّباً للمثال: ثلاثة إدخالات للاسم نفسه تصير بطاقة واحدة، ثم تُرتَّب تحتها عقوده الأربعة.**`,
      ], visual: 'portefeuille', after: [
        `الأسماء والأرقام والشركات في الرسم مخترَعة. وللبحث عن التكرارات ودمجها (كيف يجدها البرنامج، ومن يصادق، وما الذي يُحفظ) صفحته: [زبون واحد لا ثلاثة](${L.fichier}). وهذا ما تحفظه بطاقة الزبون.`,
      ], ordered: [
        `**الهوية:** شخص (الاسم، وتاريخ الميلاد، والهاتف، والعنوان) أو مؤسسة (التسمية، والمعرّفات، والمحاورون)، مع رقم زبون يمنحه البرنامج.`,
        `**مفتاح للمطابقة:** الهاتف المتحقَّق منه، أو معرّف المؤسسة، كي يجد كل إدخال جديد البطاقة الموجودة بدل أن يُنشئ أخرى.`,
        `**الكتابات التي سبق رؤيتها،** محفوظة للبحث: من يكتب «بنعلي» يجد «بن علي».`,
        `**العقود،** لدى كل الشركات، مع حالتها، والعقود السابقة (المفسوخة، وغير المجدَّدة) مع سببها.`,
        `**المبادلات:** المكالمات، والرسائل، والمواعيد، يسجّلها الشخص الذي أجراها.`,
        `**المكلَّف بالزبون،** وسجلّ من تابعوه قبله.`,
        `**الوثائق:** وثائق الهوية، والشهادات، والوثائق القديمة، مرتّبة حسب الزبون وحسب العقد.`,
      ] },
      { heading: 'العقد كبطاقة: الفرع، والشركة، والوثيقة، والتواريخ، والحالة', body: [
        `العقد المكتوب في جدول بيانات لا ينبّه إلى شيء. وفي البرنامج، هو بطاقة لها حقول، وحالة، ووثائق.`,
      ], list: [
        `**الفرع:** السيارات، والسكن، والصحة، والسفر، والأخطار المتعددة المهنية، والأساطيل، والنقل، أو أي فرع آخر يستعمله المكتب؛ والقائمة إعداد.`,
        `**الشركة ورقم الوثيقة،** كما يظهران في العقد؛ ولا يمكن إدخال الرقم نفسه مرتين للشركة نفسها.`,
        `**التواريخ:** تاريخ السريان، وتاريخ الاستحقاق، والمدة، وتاريخ إدخال العقد.`,
        `**الشيء المؤمَّن:** مركبة ورقم تسجيلها، أو مسكن وعنوانه، أو أشخاص، أو أسطول؛ والحقول تتغيّر مع الفرع.`,
        `**الحالة:** قيد الإعداد، أو سارٍ، أو للتجديد، أو مجدَّد، أو مفسوخ، أو منتهٍ دون تجديد؛ وكل تغيير يحفظ صاحبه وساعته.`,
        `**الوثائق المرفقة:** الوثيقة، والشروط، والشهادات، والملاحق، كلّ منها بتاريخه.`,
      ], after: [
        `**الملاحق والتجديدات لا تمحو شيئاً:** يُضاف الملحق إلى العقد بتاريخه وموضوعه؛ ويفتح التجديد فترة جديدة، وتبقى الفترة السابقة مقروءة. ويمكن دائماً معرفة ما كانت تقوله الوثائق المسجَّلة في تاريخ معيّن.`,
        `أما ما يغطّيه كل ضمان، وما يُقترح على الزبون، فمن صميم مهنة المكتب ومن شروط كل شركة؛ والبرنامج يرتّب الوثائق، ولا يفسّرها.`,
      ] },
      { heading: 'تواريخ الاستحقاق: تذكيرات في موعدها، مسجَّلة، قبل أن يرحل الزبون', body: [
        `تاريخ الاستحقاق هو أهمّ تاريخ في المحفظة. ولا يكفي أن يعرضه برنامج السمسار: يجب أن يجعله يتحرّك، مسبقاً، وأن يحفظ أثر ما تمّ.`,
        `**قدّموا الأيام: يُظهر الرسم عقداً مركّباً للمثال، وتذكيراته الست، وحالة العقد، وآخر سطر في السجلّ، من ستين يوماً قبل الاستحقاق إلى خمسة أيام بعده.**`,
      ], visual: 'echeances', after: [
        `المهل في الرسم (قبل ${I(45)} و${I(30)} و${I(15)} يوماً، وقبل ${I(7)} أيام) أمثلة؛ وهي إعدادات يضبطها مكتبكم، لا قواعد. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**تقويم للاستحقاقات** في المحفظة كلها، باليوم والأسبوع والشهر، يُصفّى حسب الفرع والشركة والمكلَّف.`,
        `**قواعد التذكير إعدادات:** متى قبل تاريخ الاستحقاق، ولمن (المكلَّف، أو الزبون، أو المسؤول)، وعبر أي قناة (مهمة في البرنامج، أو ${I('SMS')}، أو بريد إلكتروني، أو مراسلة)، ولأي فروع.`,
        `**الزبون يختار قناته:** الزبون الذي يفضّل مكالمة لا يتلقّى ${I('SMS')}؛ ويُسجَّل هذا الاختيار في بطاقته.`,
        `**كل إرسال مسجَّل:** التاريخ، والساعة، والقناة، والنص، وصاحبه (شخص أو «آلياً»)؛ والإرسال الذي يفشل يُنبَّه إليه.`,
        `**لكل مكالمة نتيجة:** أُجيب أم لا، يجدّد، يفكّر، يطلب عرضاً آخر، يذهب إلى غيرنا؛ والنتيجة تحدّد التذكير التالي.`,
        `**مرور تاريخ الاستحقاق دون تجديد** ينقل العقد إلى حالة «منتهٍ، غير مجدَّد»، ويضعه في قائمة متابعة يُطلب فيها سبب.`,
        `**محفظة المكلَّف الغائب** تبقى متابَعة: تذهب تذكيراته إلى من يعوّضه.`,
      ] },
      { heading: 'وصولات الأقساط: صادر، محصَّل، محوَّل، مطابَق', body: [
        `يرافق وصل القسط كل قسط واجب الدفع. وفي كثير من المكاتب، هو الجزء الأقلّ متابعة: الكل يعرف أنه موجود، ولا أحد يعرف أين وصل. وحسب تنظيم مكتبكم وما يُتّفق عليه مع كل شركة، يحصّل المكتب الأقساط بنفسه أو لا؛ والبرنامج يتتبّع ما يحدث، ولا يحدّد القاعدة.`,
        `**اختاروا حالة: يضع الرسم وصلاً مركّباً للمثال عند الزبون، أو في المكتب، أو لدى الشركة، ويُظهر سلسلة الحالات وما يفعله البرنامج.**`,
      ], visual: 'quittance', after: [
        `الأرقام والتواريخ في الرسم مخترَعة، ولا يظهر فيه أي مبلغ. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**الوصل مربوط** بعقد، أي بزبون وبشركة، مع فترته وتاريخ دفعه.`,
        `**حالاته قائمة مغلقة:** صادر، ومحصَّل (أو مدفوع مباشرة للشركة)، ومحوَّل، ومطابَق، وملغى، ومتأخر؛ ولا تتغيّر الحالة إلا بصاحب، وتاريخ، ووثيقة عند الحاجة.`,
        `**التحصيل يسجّله الشخص الذي يقبضه:** التاريخ، والوسيلة (نقداً، أو بصكّ، أو تحويلاً، أو ببطاقة)، والإيصال المسلَّم للزبون، مرقَّماً من البرنامج.`,
        `**التحويل يُحضَّر وحده:** الوصولات المحصَّلة وغير المحوَّلة لشركة ما تشكّل كشف التحويل القادم للمكتب، يُراجَع ثم يُرسَل.`,
        `**التأخّر يُرى كل صباح:** قائمة الوصولات التي مرّ تاريخ دفعها، حسب المكلَّف، مع التذكير المنجز أو الذي يجب إنجازه.`,
        `**المبالغ تأتي من وثائق الشركة،** تُدخَل أو تُستورَد؛ والبرنامج لا يحسب من تلقاء نفسه قسطاً ولا عمولة: إنه يطبّق ما أدخله المكتب.`,
      ] },
      { heading: 'كشف كل شركة، مطابَقاً سطراً بسطر', body: [
        `في نهاية كل فترة، ترسل كل شركة كشفها (ويُسمّى بالفرنسية ${I('« bordereau »')})، وللمكتب قائمته الخاصة. ومقارنتهما باليد تستغرق أياماً. والبرنامج يجري المقارنة في ثوانٍ، ثم يترك للأشخاص ما يحتاج إلى تقدير: الفروق.`,
        `**يطابق الرسم كشف شهر مارس لإحدى الشركات مع قائمة المكتب، سبعة أسطر من كل جهة، ثم يُظهر الفروق وعدّادات الشهر.**`,
      ], visual: 'bordereau', after: [
        `الأرقام وعدد الأسطر في الرسم مخترَعة. وهكذا تُبنى المطابقة.`,
      ], ordered: [
        `**استيراد الكشف:** الملف الذي ترسله الشركة (جدول بيانات، أو ${I('CSV')}، أو صيغة أخرى متّفق عليها) يُقرأ بقالب خاص بتلك الشركة، يقول أي عمود يحوي ماذا؛ والكشف بصيغة ${I('PDF')} يمكن أن يقرأه الذكاء الاصطناعي، ثم يتحقّق منه شخص (انظر أدناه).`,
        `**البحث بالمفتاح، لا بالموضع:** يُبحث عن كل سطر برقم الوثيقة ورقم الوصل، أيّاً كان ترتيب القائمتين.`,
        `**ثلاثة أنواع من الفروق:** سطر في الكشف مجهول في المكتب، وسطر في المكتب غائب عن الكشف، وسطر موجود في الجهتين بحالة أو فترة مختلفة.`,
        `**كل فرق يُسوّى بأثر:** من نظر فيه، وما الذي تقرّر (تصحيح البطاقة، أو سؤال الشركة، أو انتظار الكشف القادم)، ومتى.`,
        `**المطابقة تُغلق:** حين تُسوّى كل الفروق أو تُفسَّر، يصير الكشف «مطابَقاً»، ولا يُعدَّل بعد ذلك دون أثر.`,
        `**الربط المباشر بشركة** (تبادل ملفات آلي أو واجهة برمجية) لا يمكن إلا إذا وفّرته تلك الشركة؛ ويُتحقَّق منه معها، مشروعاً بمشروع.`,
      ] },
      { heading: 'ملف الحادث: مراحل، وقائمة وثائق، وصور', body: [
        `الحادث هو اللحظة التي يحكم فيها الزبون على وسيطه. وما ينتظره من المكتب أن يعرف في كل لحظة أين وصل ملفه وما الذي ينقص. والبرنامج لا يسوّي أي حادث؛ إنه يحفظ الملف، كي لا يبحث أحد في ثلاثة هواتف.`,
        `**أشّروا الوثائق المستلمة: يُظهر الرسم ملف حادث سيارة مركّباً للمثال، وعدد الوثائق، والإرسال إلى الشركة الموقوف ما دام الملف ناقصاً.**`,
      ], visual: 'sinistre', after: [
        `الوثائق والتواريخ والأرقام في الرسم مخترَعة. وقائمة الوثائق إعداد لكل نوع من الحوادث، يُدخله المكتب حسب ما تطلبه كل شركة. وهكذا يُبنى هذا الجزء.`,
      ], ordered: [
        `**فتح الملف:** العقد المعني، والتاريخ والمكان، ووصف، والشخص الذي تلقّى التصريح.`,
        `**قائمة الوثائق،** تُنشأ عند الفتح حسب نوع الحادث والشركة؛ وكل وثيقة مستلمة أو ناقصة، بتاريخها وقناتها.`,
        `**الصور والوثائق تصل عبر رابط:** يصوّر الزبون المحضر الودّي أو الأضرار من هاتفه، فتُرتَّب الصورة في الملف الصحيح. والتفصيل التقني لصورة تصل حتى مع شبكة ضعيفة: [صور يُعتدّ بها](${L.photos}).`,
        `**المراحل:** صُرّح به، والوثائق كاملة، وأُرسل إلى الشركة، والخبرة، وقرار الشركة، وأُغلق؛ ولكل مرحلة تاريخ وصاحب.`,
        `**الزبون يرى أين وصل ملفه** من رابطه، دون أن يتّصل.`,
        `**تذكير داخلي** حين لا يتقدّم ملف منذ عدد من الأيام يحدّده المكتب.`,
      ] },
      { heading: 'مقارنة العروض: جدول يملؤه المكتب، لا أسعار مباشرة', body: [
        `يسأل زبون: «ماذا تقترحون عليّ؟» فيسأل المكتب عدة شركات، ويتلقّى عروضها، ويجب أن يقدّمها جنباً إلى جنب. والبرنامج يساعد على ترتيب هذا العمل؛ ولا يعوّض الشركات ولا رأي المكتب.`,
      ], list: [
        `**طلب عرض سعر لكل زبون،** مع الشيء المراد تأمينه والمعلومات التي يطلبها المكتب.`,
        `**سطر لكل شركة مسؤولة،** يملؤه المكتب باليد من العرض المستلم: الضمانات المقترحة، والإعفاءات، والاستثناءات المسجَّلة، وتاريخ الصلاحية، والعرض مرفقاً كوثيقة.`,
        `**مقارنة قابلة للطباعة،** أو مرسَلة إلى الزبون عبر رابط، بالأعمدة التي يختارها المكتب.`,
        `**اختيار الزبون يُسجَّل،** بتاريخه؛ ويصير العرض المختار عقداً قيد الإعداد، دون إعادة إدخال.`,
        `**لا أسعار مباشرة:** البرنامج لا يجلب أسعار الشركات من تلقاء نفسه. والربط بشركة لا يمكن إلا إذا وفّرت واجهة لذلك، وحسب شروطها.`,
      ], after: [
        `اختيار الضمانات والتوصية المقدَّمة للزبون من شأن المكتب؛ والبرنامج يرتّب العروض، ولا ينصح.`,
      ] },
      { heading: 'رابط الزبون: إرسال وثيقة، ورؤية عقوده، دون تطبيق يُثبَّت', body: [
        `معظم زبائن المكتب لن يثبّتوا تطبيقاً من أجل تأمينهم. إنهم يفتحون رابطاً وصلهم في رسالة، محمياً برمز، لا يُظهر إلا ما يخصّهم.`,
      ], list: [
        `**عقوده السارية،** مع الشركة، ورقم الوثيقة، وتاريخ الاستحقاق، والشهادات التي يختار المكتب إتاحتها.`,
        `**إرسال وثيقة:** صورة للبطاقة الرمادية، أو لرخصة السياقة، أو لمحضر ودّي، تُلتقط من الهاتف وتُرتَّب في الملف الصحيح.`,
        `**متابعة حادث:** المرحلة، وقائمة الوثائق المستلمة والناقصة.`,
        `**الردّ على تذكير:** «أجدّد»، «اتصلوا بي»؛ ويصل الردّ إلى سلسلة الزبون في المكتب.`,
        `**دخول محدود:** تسجيل الدخول برمز يُرسل إلى الهاتف، ومدة محدودة، ولا يرى كل زبون إلا ما يخصّه.`,
      ], after: [
        `ولزبون مؤسسة له أسطول أو عدة مواقع، قد يكون لفضاء بعدة مستخدمين معنى. والتفصيل التقني: [كيف يُنشأ فضاء الزبون](${L.espace}).`,
      ] },
      { heading: 'الأدوار والسجلّ: من يرى أي محفظة، ومن غيّر ماذا', body: [
        `المحفظة هي ما يصنع قيمة المكتب. ومن يراها، ومن يصدّرها، ومن يعدّلها، أمر يُقرَّر ويُكتب ويُسجَّل.`,
      ], list: [
        `**أدوار:** المسؤول يرى كل شيء؛ والمكلَّف بالزبائن يرى محفظته، والمحفظة التي تُسند إليه أثناء غياب زميل؛ والشخص في الاستقبال يفتح ملف حادث ويستلم وثيقة، دون أن يرى الوصولات؛ وشخص المحاسبة يرى الوصولات والكشوف للقراءة فقط.`,
        `**سجلّ:** من أنشأ عقداً أو عدّله أو فسخه، ومن غيّر تاريخ استحقاق أو حالة وصل أو عنواناً، مع القيمة السابقة والساعة.`,
        `**التصدير صلاحية:** تصدير المحفظة كلها محصور في المسؤول، وكل تصدير يُسجَّل.`,
        `**عدة وكالات أو مكاتب:** كل مكتب يرى زبائنه، والمسؤول يرى المجموع.`,
        `**حساب لكل شخص،** لا كلمة سرّ مشتركة أبداً، وحساب يُغلق يوم يغادر صاحبه.`,
      ], after: [
        `والتفصيل التقني: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}).`,
      ] },
      { heading: 'يوم يغادر المكلَّف بالزبائن: المحفظة تبقى في المكتب', body: [
        `كثيراً ما يكون هذا المشهد أكثر ما يخشاه مسؤولو المكاتب. ومع البرنامج، يصير عملية تستغرق بضع دقائق.`,
      ], list: [
        `**إعادة الإسناد:** زبائن المغادر يُسندون إلى شخص أو أكثر، في عملية واحدة، ويحفظ كل زبون سجلّ المكلَّفين به.`,
        `**التذكيرات تتبع:** تواريخ الاستحقاق، والمتابعات الجارية، وملفات الحوادث تنتقل إلى المكلَّف الجديد، بتواريخها.`,
        `**المبادلات تبقى:** المكالمات المسجَّلة، والرسائل، والوعود المقدَّمة في بطاقة الزبون، لا في هاتف.`,
        `**الحساب يُغلق،** ويُقطع دخول الهاتف المهني عن بُعد.`,
      ], after: [
        `لا يعوّض شيء من ذلك العلاقة التي كانت للمكلَّف مع زبائنه؛ لكنه يجنّب المكتب أن يكتشف ما لم يكن يعرفه، تاريخ استحقاق بعد آخر.`,
      ] },
      { heading: 'في زيارة عند زبون: الهاتف، حتى دون شبكة', body: [
        `يزور المكلَّف بالزبائن مؤسسة، أو مرآباً، أو زبوناً في بيته. ويحتاج إلى البطاقة والعقود ووسيلة لالتقاط وثيقة، حتى في طابق سفلي أو منطقة ضعيفة التغطية.`,
      ], list: [
        `**تطبيق الميدان يحفظ بطاقات اليوم** على الهاتف: الزبائن الذين ستتمّ زيارتهم، وعقودهم، والاستحقاقات القريبة، والملفات المفتوحة.`,
        `**الصور والملاحظات دون شبكة:** صورة للبطاقة الرمادية أو للأضرار، وملاحظة زيارة، وموعد؛ وكل شيء يُرسَل حين تعود الشبكة، مرة واحدة، مع حالة ظاهرة.`,
        `**لا بيانات متروكة:** الهاتف الضائع يُقطع عن بُعد، ولا يبقى على الجهاز إلا البطاقات اللازمة.`,
        `**الحساب نفسه والصلاحيات نفسها** كما في لوحة قيادة المكتب.`,
      ], after: [
        `والتفصيل التقني: [التطبيق الذي يعمل دون شبكة والمزامنة](${L.horsligne}). وما تفعله ${I('Symloop')} في [تطبيقات الجوال](${L.mobile}).`,
      ] },
      { heading: 'استرجاع جدول البيانات الحالي: الاستيراد، والتكرارات، وتاريخ التحوّل', body: [
        `لا يبدأ أي مكتب من الصفر: المحفظة موجودة في مكان ما، غالباً في جدول بيانات أو أكثر، وأحياناً في برنامج قديم. واسترجاعها بنظافة نصف المشروع.`,
      ], preOrdered: [
        `**جرد المصادر:** جداول بيانات كل مكلَّف، والقوائم التي ترسلها الشركات، والملفات الورقية للعقود القديمة.`,
        `**مطابقة الأعمدة:** أي عمود هو رقم الوثيقة، وتاريخ الاستحقاق، والفرع؛ والتواريخ المكتوبة بعدة طرق تُردّ إلى صيغة واحدة.`,
        `**إيجاد التكرارات:** الزبائن المدخَلون عدة مرات يُقترحون للدمج، ويصادق شخص.`,
        `**تكرار الاستيراد** على نسخة، كلما لزم ذلك، ثم العدّ: يجب أن يكون عدد الزبائن، والعقود حسب الشركة، واستحقاقات الشهر هو نفسه قبل الاستيراد وبعده.`,
        `**اختيار تاريخ التحوّل:** ابتداءً من ذلك اليوم، يدخل كل عقد جديد، وكل وصل، وكل حادث إلى البرنامج، لا إلى الجدول.`,
      ], after: [
        `والتفصيل التقني: [استرجاع بيانات ${I('Excel')} في تطبيق جديد](${L.reprise}).`,
      ] },
      { heading: 'الذكاء الاصطناعي في مكانه: قراءة وثيقة لملء استمارة مسبقاً', body: [
        `للذكاء الاصطناعي مكان محدّد في برنامج السمسار: ربح الوقت في الإدخال، انطلاقاً من الوثائق التي يستلمها المكتب أصلاً.`,
      ], list: [
        `**قراءة بطاقة رمادية، أو رخصة سياقة، أو وثيقة تأمين قديمة** مصوَّرة، واقتراح الحقول مملوءة (رقم التسجيل، والعلامة، وتاريخ أول سير، ورقم الوثيقة، وتاريخ الاستحقاق).`,
        `**قراءة كشف بصيغة ${I('PDF')}** واقتراح الأسطر للمطابقة، حين لا ترسل الشركة جدول بيانات.`,
        `**يتحقّق منه شخص دائماً:** تظهر الحقول المقترحة بجانب الصورة، فيصحّح الشخص ويصادق، ويحفظ السجلّ من صادق.`,
        `**لا قرار أبداً:** الذكاء الاصطناعي لا يختار ضماناً، ولا ينصح زبوناً، ولا يقرّر شيئاً بشأن حادث.`,
        `**يمكن نشر نموذج لغوي خاص** على خوادم مؤسستكم أو في أوروبا، كي لا تذهب وثائق الزبائن إلى خدمة ذكاء اصطناعي عامة.`,
        `**هذا الجزء اختياري:** البرنامج يعمل دونه، ويمكن أن يأتي لاحقاً.`,
      ], after: [
        `ما تفعله ${I('Symloop')} في الذكاء الاصطناعي، ومنه نشر نموذج خاص: [الذكاء الاصطناعي](${L.ai}). والاستعمالات الأخرى للذكاء الاصطناعي في تطبيق، مع حدودها: [إدخال الذكاء الاصطناعي في تطبيق](${L.ia}).`,
      ] },
      { heading: 'ما يراه مسؤول المكتب كل صباح', body: [
        `يريد المسؤول أن يعرف كل صباح أين وصلت المحفظة، دون فتح كل بطاقة. والأرقام المفيدة تُعدّ بالعقود والوصولات والملفات والأيام، لا بالمبالغ.`,
      ], list: [
        `**استحقاقات الأيام الثلاثين القادمة،** حسب المكلَّف وحسب الشركة، مع التذكيرات المنجزة والتي يجب إنجازها.`,
        `**العقود المنتهية غير المجدَّدة،** مع سببها: السعر، أو الذهاب إلى غيرنا، أو بيع المركبة، أو دون ردّ.`,
        `**الوصولات المتأخرة،** حسب قِدمها وحسب المكلَّف.`,
        `**كشوف الشهر:** المستلمة، والمطابَقة، وعدد الفروق التي ما زالت مفتوحة.`,
        `**ملفات الحوادث** الناقصة، وتلك التي لم تتقدّم منذ عدد محدّد من الأيام.`,
        `**المحفظة حسب الشركة وحسب الفرع،** بعدد العقود.`,
      ], after: [
        `لكل رقم تعريف مكتوب، والشاشة تقول في أي ساعة حُسب.`,
      ] },
      { heading: 'من أين تبدؤون: نسخة أولى في بضعة عروض', body: [
        `لا يغيّر المكتب أداته في الوقت الذي تحلّ فيه تجديدات أكبر زبائنه. وهذا ترتيب يصمد، ونسخة أولى تُرى في بضعة عروض.`,
      ], preOrdered: [
        `**فروعكم وشركاتكم ومراحلكم أولاً،** تُعدّ قائمتها مع المكلَّفين.`,
        `**نسخة أولى:** بطاقة الزبون الواحدة، والعقد كبطاقة، وتقويم الاستحقاقات مع التذكيرات الداخلية، واستيراد جدول البيانات الحالي. تُعرض في بضعة عروض، على بيانات مثال، ثم على نسخة من بياناتكم.`,
        `**بعد ذلك:** وصولات الأقساط وحالاتها، ثم الكشوف والمطابقة.`,
        `**ثم:** ملف الحادث، ورابط الزبون، والتذكيرات المرسَلة إلى الزبائن.`,
        `**لاحقاً:** تطبيق الميدان، والذكاء الاصطناعي لقراءة الوثائق، والربط بشركة إن وفّرت ذلك.`,
      ], after: [
        `**جدول البيانات يتوقّف في تاريخ محدّد.** ابتداءً من ذلك اليوم، يمرّ كل شيء بالبرنامج. ودون هذه القاعدة، تعيش محفظتان جنباً إلى جنب، وينتهي تاريخ استحقاق بالسقوط بينهما.`,
      ] },
      { heading: 'برنامج جاهز أم برنامج على المقاس: متى يكون لكلّ منهما معنى', body: [
        `الجواب الصادق يتوقّف على مكتبكم، لا على مبدأ.`,
      ], list: [
        `**البرنامج الجاهز يكفي** إن كانت فروعكم وشركاتكم وطريقة عملكم تطابق ما يوفّره، وإن كان يتعامل مع العربية والفرنسية كما تحتاجون، وإن كنتم تستطيعون استرجاع بياناتكم يوم تغيّرون.`,
        `**البرنامج على المقاس له معنى** حين ترسل شركاتكم كشوفاً بصيغ مختلفة، وحين تكون قواعد التذكير وقوائم الوثائق خاصة بمكتبكم، وحين تريدون رابط زبون باسمكم، أو حين يجب أن يرتبط البرنامج بالأدوات الأخرى للمؤسسة.`,
        `**وله معنى أيضاً** حين تكون طريقتكم في متابعة الزبائن جزءاً مما يميّزكم، وتريدون أن تقرّروا ما تُظهره الأداة.`,
        `**وفي الحالتين،** جرّبوا في نهاية شهر حقيقية: استوردوا كشفاً حقيقياً، وابحثوا عن زبون بكتابتين، واتركوا تاريخ استحقاق تجريبياً يمرّ، وانظروا ما يحدث.`,
      ], after: [
        `لبرنامج السمسار الكثير من القواسم المشتركة مع برنامج تسيير علاقات الزبائن (${I('CRM')}): محفظة، ومتابعات، ومبادلات مسجَّلة. وإن كانت حاجتكم تجارية في الأساس، فالصفحة المجاورة أنسب: [برنامج ${I('CRM')} في الجزائر](${L.crm}).`,
      ] },
      { heading: 'أفضل برامج سمسرة التأمين، وأفضل الشركات لتطويرها: أين تبحثون', body: [
        `ما هو أفضل برنامج لسمسار التأمين، وأي شركة تستطيع تطويره في الجزائر؟ لا نرتّب أحداً ولا نسمّي أي منتَج: الجواب يتوقّف على فروعكم، وشركاتكم، وطريقة عملكم. والاختيار يكون أولاً بين طريقين: منتَج جاهز يُكيَّف بإعداداته، أو برنامج يُبنى لمكتبكم. انطلقوا من صفحات تعطي معاييرها ومصادرها وتاريخ تحقّقها.`,
      ], list: [
        `[تطوير البرمجيات على المقاس في الجزائر (مشاريع موصوفة)](${L.listSur})`,
        `[شركات المعلوماتية في الجزائر](${L.listInfo})`,
        `[تطوير ${I('SaaS')}: الشركات ومنصات ${I('SaaS')} الجزائرية العاملة](${L.listSaas})`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm})`,
        `[شركات تطوير تطبيقات الجوال](${L.listMob})`,
        `[أفضل شركة تطوير في الجزائر: عشرة تحقّقات قبل التوقيع](${L.guide})`,
      ], after: [
        `ليست أي من هذه الصفحات قائمة لبرامج السمسرة: إنها تساعد على تحديد الشركات التي تبني البرمجيات والتطبيقات، والأدوات القريبة. ولتقييم منتَج أو مزوّد، عشرة أسئلة أنفع من أي ترتيب.`,
      ], ordered: [
        `**هل يُعثر على زبون أُدخل بكتابتين؟** جرّبوا أمامكم.`,
        `**هل تذكيرات الاستحقاق إعدادات؟** غيّروا مهلة وقناة، ثم انظروا إلى السجلّ.`,
        `**ماذا يحدث يوم الاستحقاق دون تجديد؟** اطلبوا رؤية حالة العقد وقائمة المتابعة.`,
        `**هل لوصل القسط حالات، بصاحب وتاريخ؟** انقلوه من «صادر» إلى «محصَّل» أمامكم.`,
        `**هل يُستورد كشف الشركة بصيغته؟** أحضروا كشفاً حقيقياً، وعدّوا الفروق المكتشفة.`,
        `**هل يقول ملف الحادث ما الذي ينقص؟** وهل يستطيع الزبون إرسال صورة دون تثبيت تطبيق؟`,
        `**هل يعمل تطبيق الميدان دون شبكة؟** اقطعوا الشبكة، والتقطوا صورة، ثم أعيدوا تشغيلها.`,
        `**من يستطيع تصدير المحفظة كلها؟** ادخلوا بحساب مكلَّف، وانظروا.`,
        `**هل يتحقّق شخص مما يقترحه الذكاء الاصطناعي، وإلى أين تذهب الوثائق؟** اسألوا أين يعمل النموذج.`,
        `**لمن تعود البيانات والكود والحسابات؟** وكيف تستعيدون كل شيء يوم تغيّرون المزوّد؟`,
      ] },
      { heading: `${I('Symloop')}: شركة لبناء برنامج مكتب السمسرة الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرّها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `لمكتب سمسرة في التأمين أو وكالة تأمين، تنطلق ${I('Symloop')} من محفظتكم وشركاتكم ومراحلكم: بطاقة الزبون الواحدة، والعقد كبطاقة، وتواريخ الاستحقاق وتذكيراتها المسجَّلة، ووصولات الأقساط وحالاتها، ومطابقة الكشوف، وملف الحادث، ورابط الزبون، وتطبيق الميدان، ولوحة المسؤول. وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون البرنامج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. البرنامج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني لوحة قيادة المكتب، وتطبيق الميدان، ورابط الزبون، وقراءة الوثائق. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون التحقّق منه.** ملف ${I('Symloop')} في دليل ${I('Clutch')} يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `لا يوجد برنامج سمسرة جاهز من ${I('Symloop')}: هذه الصفحة تصف ما سيُبنى لمكتبكم. والشاشات، والأدوار، وقواعد التذكير، وصيغ الكشوف، والاستضافة، والتشغيل تُكتب قبل التوقيع، مشروعاً بمشروع.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال للمكلَّفين بالزبائن، أو منصة ويب لمكتب السمسرة أو وكالة التأمين الخاصة بكم. وإذا كان برنامج جاهز يتّبع طريقة عملكم أصلاً، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[الذكاء الاصطناعي](${L.ai})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}). ومواضيع قريبة: [برنامج ${I('CRM')}](${L.crm})، و[زبون واحد لا ثلاثة](${L.fichier})، و[استرجاع بيانات ${I('Excel')}](${L.reprise}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد العقود والشركات، وفروعكم الرئيسية، وما يأخذ أكثر وقتكم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج سمسار التأمين؟', a: `هو أداة تحفظ محفظة مكتب سمسرة التأمين أو وكالة التأمين: كل زبون مرة واحدة، مع كل عقوده لدى كل الشركات، وتواريخ الاستحقاق وتذكيراتها، ووصولات الأقساط وحالاتها، ومطابقة الكشوف، وملفات الحوادث. ويُسمّى أيضاً برنامج وسيط التأمين، ويُبحث عنه بالفرنسية بكلمات ${I('« logiciel courtier assurance »')} أو ${I('« logiciel courtage assurance »')} أو ${I('« CRM courtier assurance »')}.` },
        { q: `ما الفرق بين برنامج السمسرة وبرنامج ${I('CRM')}؟`, a: `برنامج ${I('CRM')} يتابع الزبائن والفرص والمتابعات التجارية. وبرنامج السمسار يضيف ما يخصّ التأمين: العقد مع شركته ورقم وثيقته وتاريخ استحقاقه، ووصولات الأقساط وحالاتها، وكشوف كل شركة، وملفات الحوادث. فبرنامج ${I('CRM')} لسمسار التأمين هو إذن ${I('CRM')} بمحفظة عقود كاملة. والصفحة المجاورة: [برنامج ${I('CRM')}](${L.crm}).` },
        { q: 'كيف يمنع البرنامج مرور تاريخ استحقاق دون متابعة؟', a: `لكل عقد تاريخ استحقاقه، وقواعد تذكير يحدّدها المكتب تُنشئ مسبقاً مهاماً للمكلَّف ورسائل للزبون، عبر القناة التي اختارها. وكل إرسال وكل مكالمة مسجَّلان. ويوم الاستحقاق، يصير العقد غير المجدَّد «منتهياً» ويدخل في قائمة متابعة، مع طلب سبب.` },
        { q: 'هل يستطيع البرنامج متابعة وصولات الأقساط وتحويلها؟', a: `نعم: كل وصل مربوط بعقد، ويمرّ بحالات (صادر، ومحصَّل أو مدفوع للشركة، ومحوَّل، ومطابَق، ومتأخر)، كلّ منها بصاحب وتاريخ. والوصولات المحصَّلة تشكّل كشف التحويل القادم. وما يحصّله المكتب ويحوّله يتوقّف على تنظيمه وعلى ما يُتّفق عليه مع كل شركة؛ والبرنامج يتابع، ولا يحدّد القاعدة.` },
        { q: 'كيف تتمّ مطابقة كشف شركة التأمين؟', a: `يُستورد الكشف بقالب خاص بكل شركة، ثم يُبحث عن كل سطر في قائمة المكتب برقم الوثيقة ورقم الوصل. ويُظهر البرنامج ثلاثة أنواع من الفروق (سطر مجهول في المكتب، وسطر غائب عن الكشف، وحالة أو فترة مختلفة)، وكل فرق يُسوّى بأثر.` },
        { q: 'هل يستطيع البرنامج مقارنة أسعار الشركات مباشرة؟', a: `لا، ليس من تلقاء نفسه. يُدخل المكتب في جدول مقارنة العروض المستلمة من كل شركة؛ ويعرضها البرنامج جنباً إلى جنب، ويحوّل العرض المختار إلى عقد. والربط بشركة لا يمكن إلا إذا وفّرت واجهة لذلك، وحسب شروطها، ويُتحقَّق منها مشروعاً بمشروع.` },
        { q: 'كيف يرسل الزبون وثائقه بعد حادث؟', a: `عبر رابط وصله في رسالة، محمي برمز: يصوّر المحضر الودّي أو البطاقة الرمادية أو الأضرار من هاتفه، فتُرتَّب الصورة في ملفه. ويرى أيضاً مرحلة ملفه وقائمة الوثائق الناقصة. ولا تطبيق يُثبَّت.` },
        { q: 'ماذا يحدث حين يغادر المكلَّف بالزبائن المكتب؟', a: `يُسند زبائنه في عملية واحدة إلى شخص أو أكثر؛ وتتبعهم تواريخ الاستحقاق والمتابعات الجارية وملفات الحوادث، بتواريخها؛ وتبقى المبادلات المسجَّلة في كل بطاقة؛ ويُغلق حسابه، ويُقطع دخول هاتفه المهني عن بُعد.` },
        { q: 'هل يمكن استرجاع المحفظة الموجودة في جداول بيانات؟', a: `نعم: تُطابَق الأعمدة، وتُردّ التواريخ إلى صيغة واحدة، وتُقترح التكرارات للدمج ويصادق عليها شخص، ويتكرّر الاستيراد على نسخة إلى أن تتساوى الأعداد (الزبائن، والعقود حسب الشركة، واستحقاقات الشهر) قبله وبعده. ثم يتوقّف الجدول في تاريخ محدّد. والتفصيل: [استرجاع بيانات ${I('Excel')}](${L.reprise}).` },
        { q: 'ما فائدة الذكاء الاصطناعي في برنامج السمسار؟', a: `قراءة وثيقة لملء استمارة مسبقاً: بطاقة رمادية، أو رخصة سياقة، أو وثيقة تأمين قديمة، أو كشف بصيغة ${I('PDF')}. والحقول المقترحة يتحقّق منها شخص ويصادق عليها دائماً، والذكاء الاصطناعي لا يقرّر شيئاً. ويمكن نشر نموذج لغوي خاص على خوادم مؤسستكم أو في أوروبا، كي لا تذهب الوثائق إلى خدمة ذكاء اصطناعي عامة.` },
        { q: 'هل يجعل البرنامج المكتب مطابقاً للتنظيم؟', a: `لا. البرنامج يسجّل ما يقرّره المكتب ويحفظ أثره؛ ولا يجعل أحداً مطابقاً للقواعد. والقواعد التي تؤطّر المهنة، والعلاقات مع الشركات، والجباية، والمحاسبة يُتحقَّق منها مع السلطة والمهنيين المختصين. وهذه الصفحة تتحدث عن البرمجيات فقط.` },
        { q: 'من يستطيع تطوير برنامج لسمسرة التأمين في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمكتبكم يُطلب من شركة تطوير. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس، أو تطبيق جوال، أو منصة ويب. وهذه الصفحة لا تعطي أي سعر. فالنطاق يكبر مع عدد الفروع والشركات، وصيغ الكشوف التي تُقرأ، وقواعد التذكير، وملف الحادث، ورابط الزبون، وتطبيق الميدان الذي يعمل دون شبكة، والذكاء الاصطناعي؛ ويصغر حين تقتصر النسخة الأولى على بطاقة الزبون، والعقود، وتواريخ الاستحقاق مع التذكيرات الداخلية، واستيراد الجدول. والسعر يُكتب قبل التوقيع، بجانب قائمة ما يدخل فيه.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'تاريخ الاستحقاق لا يجب أن يتوقّف أبداً على ورقة لاصقة.' },
      { after: 6, text: 'يُطابَق الكشف في ثوانٍ؛ ولا ينظر الأشخاص إلا في الفروق.' },
    ],
    cta: { eyebrow: 'برنامج السمسرة الخاص بكم', title: 'لنتحدث عن محفظتكم، وشركاتكم، وتواريخ استحقاقكم', body: `أرسلوا ثلاثة أسطر: عدد العقود والشركات، وفروعكم الرئيسية، وما يأخذ أكثر وقتكم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسم مؤسستكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.crm, kind: I('CRM'), name: 'برنامج تسيير علاقات الزبائن: المحفظة، ومسار الصفقات، والمتابعات، وعروض الأسعار' },
      { href: L.fichier, kind: 'الزبائن', name: 'زبون واحد لا ثلاثة: ملف الزبون الواحد' },
      { href: L.reprise, kind: 'البيانات', name: `استرجاع بيانات ${I('Excel')}: الترحيل، والتكرارات، والتحوّل` },
      { href: L.droits, kind: 'الصلاحيات', name: 'الأدوار والصلاحيات وسجلّ التدقيق: من يرى ماذا، ومن يعدّل ماذا' },
      { href: L.photos, kind: 'الصور', name: 'صور يُعتدّ بها: الالتقاط، والإرسال القابل للاستئناف، والختم الزمني' },
      { href: '/assurance-en-ligne-algerie/', kind: 'الشركات', name: 'شركات التأمين في الجزائر: ما تقترحه 19 شركة في مواقعها' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
    ] },
  },
};

const KEYWORDS = "logiciel courtier assurance, logiciel courtier assurance algérie, logiciel courtier assurance algérie 2027, logiciel courtage assurance, logiciel gestion courtage assurance, crm courtier assurance, application courtier assurance, logiciel cabinet de courtage, logiciel agence d'assurance, logiciel gestion portefeuille assurance, logiciel gestion sinistres, échéances et rappels de renouvellement, quittances de prime, encaissement et reversement, bordereau compagnie, rapprochement bordereau, dossier sinistre, comparatif des offres, fiche client unique, meilleur logiciel courtier assurance, qui peut développer un logiciel de courtage d'assurance en Algérie, insurance broker software Algeria, insurance brokerage software, insurance broker CRM, insurance agency software, برنامج سمسار التأمين, برنامج وسيط التأمين, برنامج تسيير مكتب السمسرة, وصولات الأقساط, ملف الحادث";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
