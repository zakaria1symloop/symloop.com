import { useRouter } from 'next/router';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import ArticleLayout from '../../components/blog/ArticleLayout';
import { visuals } from '../../content/visuals/logiciel-opticien-algerie-2027-ordonnances-montures-verres-commandes-atelier-relances.mjs';

const SLUG = 'logiciel-opticien-algerie-2027-ordonnances-montures-verres-commandes-atelier-relances';
const FIGURES = ['saisie', 'etabli', 'presentoir'];
const DATE = '2026-12-22';
const I = (x) => '⁦' + x + '⁩';

const L = {
  soft: '/services/software-engineering/',
  mobile: '/services/mobile/',
  contact: '/contact/',
  clutch: 'https://clutch.co/profile/symloop-technology',
  listStock: '/logiciels-gestion-de-stock-algerie/',
  listFact: '/logiciels-facturation-algerie/',
  listMed: '/logiciels-cabinet-medical-algerie/',
  listCrm: '/logiciels-crm-algerie/',
  listSur: '/developpement-logiciel-sur-mesure-algerie/',
  listInfo: '/entreprises-informatiques-algerie/',
  cabinet: '/blog/logiciel-de-gestion-cabinet-medical-algerie-2027-agenda-salle-d-attente-dossier-patient-ordonnances-imprimees-recettes-du-jour-qui-voit-quoi/',
  superette: '/blog/logiciel-superette-supermarche-algerie-2027-caisse-hors-ligne-code-barres-balance-dlc-marge-cloture/',
  crm: '/blog/logiciel-crm-algerie-2027-portefeuille-clients-pipeline-relances-devis-prevision-commerciaux/',
  labo: '/blog/logiciel-laboratoire-analyses-medicales-algerie-2027-tubes-code-barres-automates-validation-compte-rendu-whatsapp/',
  avec: '/blog/travailler-avec-symloop-ce-que-vous-recevez-perimetre-ecrit-demos-code-a-votre-nom-2027/',
  choisir: '/blog/entreprise-developpement-logiciel-algerie-2027-sur-mesure-ou-logiciel-existant-comment-choisir/',
  stock: '/blog/stock-faux-dans-l-application-algerie-2027-journal-de-mouvements-reservations-inventaire-tournant-multi-depots-hors-ligne-ce-qu-on-construit/',
  lots: '/blog/le-lot-qui-expire-en-premier-est-au-fond-tracabilite-par-lot-application-algerie-2027-reception-fefo-quarantaine-rappel-ce-qu-on-construit/',
  caisse: '/blog/la-caisse-ne-tombe-jamais-juste-sessions-de-caisse-application-algerie-2027-fond-de-caisse-comptage-a-l-aveugle-ecart-depot-en-banque/',
  notifs: '/blog/notifications-application-algerie-2027-push-sms-whatsapp-boite-in-app-quel-canal-pour-quel-message-pourquoi-elles-n-arrivent-pas-cout-par-envoi/',
  sav: '/blog/le-client-a-appele-trois-fois-reclamations-sav-application-algerie-2027-ticket-unique-priorite-delais-escalade-retours-avoirs-espace-client/',
  tableau: '/blog/tableau-de-bord-temps-reel-gerant-algerie-2027-evenements-agregats-fraicheur-une-definition-par-chiffre-alertes-whatsapp/',
  droits: '/blog/roles-droits-journal-d-audit-application-algerie-2027-qui-voit-quoi-qui-modifie-quoi-qui-a-change-ce-prix-acces-par-agence-approbations/',
  horsligne: '/blog/application-hors-ligne-synchronisation-algerie-2027-base-locale-file-d-attente-idempotence-conflits/',
  lire: '/blog/lire-factures-bons-de-commande-pieces-par-ia-algerie-2027-photo-en-champs-verifies-schema-controles-validation-humaine-erp/',
  reprise: '/blog/reprendre-ses-donnees-excel-ancien-logiciel-nouvelle-application-algerie-2027-migration-nettoyage-doublons-repetition-bascule-sans-perte/',
};

const CONTENT = {
  fr: {
    kind: 'Logiciel opticien · Magasin d’optique · Ordonnances, montures, verres, atelier · Algérie · 2027', title: 'Logiciel opticien en Algérie (2027) : ordonnances, montures, verres, commandes, atelier et relances pour le magasin d’optique, et comment il est construit',
    dek: 'Logiciel opticien en Algérie : ce que fait un logiciel de gestion de magasin d’optique quand l’ordonnance est une photocopie dans un tiroir, que ses valeurs sont recopiées à la main sur la commande au fournisseur de verres, que personne ne sait quelles montures sont vraiment en stock et que les lunettes promises pour jeudi attendent des verres dont personne ne sait s’ils sont arrivés. La fiche client et ses ordonnances ; la commande, du devis à la livraison ; la commande au fournisseur sans ressaisie ; la file de l’atelier ; les montures pièce par pièce ; les lentilles par lot ; la caisse, l’acompte et le solde ; les tiers payeurs ; les messages au client ; le service après-vente ; plusieurs magasins ; le tableau de bord ; les accès ; l’IA ; logiciel du marché ou sur mesure, et quelles entreprises consulter.',
    publishedAt: 'Décembre 2026', readTime: '20 min de lecture', author: 'Symloop', about: ['Logiciel opticien', 'Logiciel optique', 'Logiciel gestion opticien', 'Logiciel gestion optique', 'Logiciel gestion magasin optique', 'Logiciel métier opticien', 'Meilleur logiciel opticien', 'Logiciel magasin d’optique'],
    intro: [
      `**Logiciel opticien : un logiciel pour opticien, appelé aussi logiciel de gestion de magasin d’optique, tient au même endroit tout ce qui fait une paire de lunettes, de l’ordonnance au retrait : la fiche du client et ses ordonnances, la commande, la monture, les verres commandés au fournisseur, l’atelier, la caisse et les rappels.** Chaque information y est saisie une fois, et tout le magasin la retrouve.`,
      `Cette page s’adresse au gérant d’un magasin d’optique en Algérie : un seul magasin, ou une petite chaîne de plusieurs magasins avec un atelier. Elle répond à ceux qui cherchent « logiciel opticien », « logiciel optique », « logiciel gestion opticien », « logiciel gestion magasin optique » ou « logiciel métier opticien », et qui veulent savoir ce que fait un tel logiciel et comment il est construit.`,
      `**Elle ne donne aucun conseil médical ni optique : le logiciel enregistre ce que le prescripteur a écrit et ce que le magasin a mesuré, il n’interprète rien. Elle ne dit pas ce que la loi ou une autorité demande à un opticien, et ne décrit aucun organisme de prise en charge : le logiciel se règle avec les conventions et les règles de votre magasin, et les questions réglementaires et juridiques sont en dehors de cette page. Elle ne nomme aucun produit, ne donne aucun prix et ne promet aucun résultat ; tous les chiffres des exemples et des dessins sont des exemples construits, sans devise.**`,
    ],
    sections: [
      { heading: 'L’ordonnance dans un tiroir, les lunettes promises pour jeudi : sept scènes', body: [
        `Voici un magasin d’optique construit pour l’exemple : un gérant, deux vendeurs, un monteur à l’atelier. Tout y est inventé : c’est un exemple construit. Un opticien y reconnaîtra pourtant sa semaine.`,
      ], list: [
        `**L’ordonnance.** Une photocopie dans un tiroir. Ses valeurs sont recopiées à la main sur la commande au fournisseur de verres, et parfois un chiffre change en route.`,
        `**Les montures.** Personne ne sait lesquelles sont vraiment en stock, lesquelles sont exposées, lesquelles ont été mises de côté pour un client.`,
        `**La promesse.** Les lunettes sont promises pour jeudi. Jeudi, personne ne sait dire si les verres sont arrivés.`,
        `**L’acompte.** Il est noté sur un ticket papier. Le jour du retrait, on cherche le ticket.`,
        `**Le retrait.** Les lunettes sont prêtes, rangées dans un tiroir. Personne n’a prévenu le client.`,
        `**Le renouvellement.** Longtemps après, personne ne recontacte le client dont les lunettes arrivent à l’âge d’être changées.`,
        `**Le deuxième magasin.** La monture demandée est dans l’autre magasin. Ici, elle est invisible.`,
      ], after: [
        `Aucune de ces scènes ne vient d’une mauvaise volonté. Elles viennent toutes du même défaut : l’information existe, mais sur un papier, dans une tête ou dans un autre magasin. Un logiciel pour opticien la met à un seul endroit, visible par tous.`,
      ] },
      { heading: 'Ce que fait un logiciel opticien : un logiciel de gestion de magasin d’optique en douze lignes', body: [
        `Logiciel opticien, logiciel optique, logiciel de gestion d’optique, logiciel métier opticien : ces noms désignent la même chose. Un écran au comptoir, un écran à l’atelier, un téléphone pour l’inventaire, et un seul jeu de données derrière.`,
      ], list: [
        `**La fiche client.** Ses coordonnées, ses ordonnances, ses achats, et les messages qu’il a accepté de recevoir.`,
        `**L’ordonnance.** Les valeurs telles que le prescripteur les a écrites, saisies une fois, vérifiées, avec le scan joint.`,
        `**La commande.** L’objet central : la monture, les verres, les traitements, les mesures prises en magasin, l’acompte, le solde.`,
        `**La commande au fournisseur de verres.** Générée à partir de la commande client, sans ressaisie, puis suivie.`,
        `**L’atelier.** Verres reçus, taille et montage, contrôle, prêtes : un statut que tout le magasin voit.`,
        `**Les montures.** Pièce par pièce : marque, modèle, couleur, taille, code-barres, exposée, en réserve ou mise de côté.`,
        `**Les lentilles et les produits d’entretien.** Avec le lot et la date de péremption.`,
        `**La caisse.** Espèces, carte, acompte, solde, un devis qui devient une facture, et la clôture du jour.`,
        `**Les tiers payeurs et les conventions.** Ceux de votre magasin, réglés comme des paramètres.`,
        `**Les messages.** « Vos lunettes sont prêtes », puis le rappel de renouvellement, avec l’accord du client.`,
        `**Le service après-vente.** Ajustage, réparation, reprise, rattachés à la commande d’origine.`,
        `**Le tableau de bord.** Commandes en cours et en retard, acomptes détenus, montures qui ne se vendent pas.`,
      ], after: [
        `S’y ajoutent les rôles et le journal, le travail quand la connexion tombe, et, pour une chaîne, le stock par magasin et l’atelier commun.`,
        `**Qui peut le construire en Algérie ?** Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre magasin se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA ; cette page renvoie aussi à des listes sourcées d’entreprises, sans classement.`,
        `Que vous ayez cherché « logiciel gestion opticien », « logiciel gestion optique » ou « meilleur logiciel opticien », la suite détaille chaque partie. Elle commence par la fiche du client.`,
      ] },
      { heading: 'La fiche client et l’historique des ordonnances : saisies une fois, vérifiées, avec le scan', body: [
        `Tout part du client. Sa fiche se retrouve par son nom ou par son numéro de téléphone, en quelques lettres, au comptoir comme au téléphone.`,
      ], list: [
        `**Qui.** Le nom, le téléphone, et les membres de la famille rattachés à la même fiche quand c’est utile.`,
        `**Les ordonnances.** Une ligne par ordonnance : sa date, le prescripteur, et les valeurs telles qu’il les a écrites.`,
        `**Une saisie, une vérification.** Les valeurs sont tapées une fois, puis relues face à l’original, si possible par une deuxième personne. Le logiciel note qui a saisi et qui a vérifié.`,
        `**Le scan joint.** La photo ou le scan de l’ordonnance reste attaché à la ligne. En cas de doute, on rouvre l’original, pas une copie de copie.`,
        `**L’historique.** Les ordonnances précédentes restent lisibles, avec les commandes qui en sont sorties.`,
        `**Les achats.** Montures, verres, lentilles, réparations : ce que le client a déjà pris, et quand.`,
      ], after: [
        `**Ce que le logiciel ne fait pas.** Il n’interprète pas une ordonnance et ne propose aucune correction. Il enregistre ce que le prescripteur a écrit et ce que le magasin a mesuré. Il affiche la date de l’ordonnance ; ce qu’il faut en conclure relève des règles qui s’appliquent à votre magasin, et ces règles sont en dehors de cette page.`,
        `Une ordonnance parle de la santé d’une personne. Qui peut l’ouvrir se décide donc dans les rôles, plus bas. Le dossier d’un patient chez le médecin est un autre sujet, traité ici : [le logiciel de gestion de cabinet médical](${L.cabinet}).`,
      ] },
      { heading: 'La commande, objet central : du devis à la livraison', body: [
        `Dans un magasin d’optique, tout tourne autour d’une chose : la commande d’une paire de lunettes. Le logiciel en fait son objet central. Tout le reste s’y rattache.`,
      ], list: [
        `**Le devis.** La monture, les verres, les traitements et le total. Le client peut repartir avec, et revenir.`,
        `**La monture.** Choisie dans le stock, d’un coup de lecteur de code-barres. Elle est aussitôt mise de côté au nom du client.`,
        `**Les verres et les traitements.** Choisis dans le catalogue que le magasin a saisi, avec ses propres libellés.`,
        `**Les mesures prises en magasin.** Saisies une fois, par la personne qui les a prises, avec son nom.`,
        `**L’ordonnance.** La commande pointe vers une ordonnance de la fiche. Les valeurs ne sont pas retapées.`,
        `**L’acompte et le solde.** L’acompte est encaissé à la commande ; le solde est calculé, et il s’affiche jusqu’au retrait.`,
        `**La date promise.** Une date de retrait prévue, que le logiciel compare à l’avancement réel.`,
        `**La livraison.** Le client retire ses lunettes, paie le solde, et la commande se ferme.`,
      ], after: [
        `Un devis accepté devient une commande, puis une facture, sans rien retaper. Chaque étape garde sa date et le nom de la personne.`,
        `Une commande porte un numéro et une étiquette à code-barres. L’étiquette suit la barquette de la monture, du comptoir à l’atelier. La même idée, appliquée à des tubes : [le logiciel de laboratoire d’analyses médicales](${L.labo}).`,
      ] },
      { heading: 'La commande au fournisseur de verres : générée sans ressaisie, puis suivie', body: [
        `C’est ici que naît une erreur que tout magasin connaît : des valeurs recopiées à la main sur un bon, dans un message ou sur le site du fournisseur. Un chiffre change, les verres arrivent faux, et tout recommence.`,
        `**Activez ce qui est saisi une fois : la commande au fournisseur, la fiche d’atelier et le bon de retrait se remplissent. Ce qui est éteint se retape à la main.**`,
      ], visual: 'saisie', after: [
        `Dans cet exemple construit, six informations sont saisies dans la commande client, et trois documents en ont besoin, pour huit cases en tout. Au départ, trois informations sont reprises : quatre cases se remplissent seules, et quatre sont retapées à la main. Activez les six : il ne reste qu’à relire.`,
        `Le dessin ne montre aucune valeur d’ordonnance. Ce qu’il montre est simple : une valeur tapée une seule fois ne peut pas changer en route. Voici ce que le logiciel fait ensuite de cette commande.`,
      ], ordered: [
        `**Elle est générée.** À partir de la commande client : les valeurs, les mesures, le type de verre, les traitements. Une personne la relit avant l’envoi.`,
        `**Elle part.** Par le moyen que votre fournisseur accepte : un fichier, un message, son site, ou une liaison directe quand il en offre une.`,
        `**Elle est suivie.** Envoyée, confirmée, expédiée, reçue. Une date attendue est notée.`,
        `**Elle est rapprochée à la réception.** Les verres reçus sont comparés à la commande avant d’aller à l’atelier. Un écart se voit tout de suite.`,
        `**Un retard remonte.** Une commande dont la date attendue est passée apparaît en tête de liste, avec le client concerné.`,
      ] },
      { heading: 'La file de l’atelier : verres reçus, taille et montage, contrôle, prêtes', body: [
        `L’atelier travaille dans un ordre. Le logiciel lui donne une file : les commandes dont les verres sont arrivés, classées par date promise. Chaque paire avance d’une étape à l’autre, et chaque étape se valide d’un geste, à l’écran ou au lecteur de code-barres.`,
        `**Choisissez où en est la paire : le dessin montre ce que voient le client, l’atelier et la caisse.**`,
      ], visual: 'etabli', after: [
        `Dans cet exemple construit, la commande vaut 100 unités, sans devise. Le client a payé un acompte de 40 unités à la commande ; il reste 60 unités à payer au retrait. Ces nombres sont inventés pour le dessin.`,
        `Le point important est le statut. Il n’y en a qu’un par commande, et tout le magasin le voit. Le vendeur qui décroche le téléphone répond sans descendre à l’atelier. Voici les étapes que l’atelier valide.`,
      ], ordered: [
        `**Verres reçus.** Rapprochés de la commande. La paire entre dans la file.`,
        `**Taille et montage.** La fiche d’atelier donne la monture, les mesures et les verres. Rien n’est recopié.`,
        `**Contrôle.** Une personne compare la paire finie à la commande, et valide. Son nom et la date restent.`,
        `**Prêtes.** La paire va dans la case des retraits. Le message au client peut partir.`,
        `**Un souci.** Un verre rayé, une monture cassée au montage : la commande passe en « à reprendre », avec le motif. Rien ne disparaît.`,
      ] },
      { heading: 'Les montures en stock, pièce par pièce, et l’inventaire au téléphone', body: [
        `Une monture n’est pas un article comme un autre. Deux pièces du même modèle, dans deux couleurs ou deux tailles, ne sont pas la même monture pour le client. Le logiciel les suit donc pièce par pièce.`,
        `**Faites varier le nombre de montures : les présentoirs se remplissent, et le comptage sur papier dit ce qu’il sait encore.**`,
      ], visual: 'presentoir', after: [
        `Dans cet exemple construit, sur dix montures, six sont exposées, deux sont en réserve, une est mise de côté et une n’a pas été vendue depuis longtemps. Avec 150 montures, cela fait 90 exposées, 30 en réserve, 15 mises de côté et 15 sans vente depuis longtemps. Avec 300 montures, toujours dans cet exemple construit : 180, 60, 30 et 30.`,
        `Cette répartition est inventée pour le dessin : elle ne dit rien de votre magasin. Ce que le dessin montre est simple. Un comptage sur papier, fait une fois par an, donne un total. Il ne dit ni où est une monture, ni laquelle est promise à un client, ni laquelle dort. Voici ce que le logiciel tient à la place.`,
      ], ordered: [
        `**Ce qui décrit une monture.** La marque, le modèle, la couleur, la taille, et un code-barres collé sur la pièce ou sur son étiquette.`,
        `**Où elle est.** Exposée sur un présentoir, en réserve dans un tiroir, ou mise de côté pour un client.`,
        `**Mise de côté.** Dès qu’elle entre dans une commande, elle sort du stock vendable. Personne ne la vend deux fois.`,
        `**Ce qui ne se vend pas.** Le logiciel sait depuis quand chaque monture est là. La liste de celles qui n’ont pas bougé depuis longtemps se lit d’un coup d’œil.`,
        `**La réception.** À l’arrivée d’un colis, chaque monture est lue et entre en stock, avec son fournisseur.`,
        `**L’inventaire au téléphone.** On lit les codes-barres présentoir par présentoir, magasin ouvert. Le logiciel montre l’écart : ce qui manque, ce qui est en trop. La mécanique d’un stock juste est décrite ici : [stock faux dans l’application](${L.stock}).`,
      ] },
      { heading: 'Lentilles et produits d’entretien : le lot et la date de péremption', body: [
        `Les lentilles de contact et les produits d’entretien ne se suivent pas comme les montures. Ils se suivent par lot, avec une date de péremption.`,
      ], list: [
        `**À la réception.** Le lot et la date sont lus sur la boîte, ou saisis, et entrent en stock avec elle.`,
        `**À la vente.** Le logiciel propose d’abord la boîte dont la date est la plus proche.`,
        `**Avant la date.** Une liste montre ce qui approche de sa date, selon un délai d’alerte que le magasin règle.`,
        `**Après la date.** Une boîte périmée ne passe plus à la caisse : elle est bloquée, puis sortie du stock avec un motif.`,
        `**Qui a reçu quel lot.** La vente garde le numéro de lot. Si un fournisseur rappelle un lot, la liste des clients concernés sort en une recherche.`,
        `**Le réassort du client.** Un client qui achète ses lentilles régulièrement peut recevoir un rappel, s’il l’a accepté.`,
      ], after: [
        `La même mécanique, en détail : [la traçabilité par lot, de la réception au rappel](${L.lots}).`,
      ] },
      { heading: 'La caisse : espèces, carte, acompte, solde, et la clôture du jour', body: [
        `La caisse d’un opticien a une particularité : une paire de lunettes se paie souvent en deux fois. Un acompte à la commande, un solde au retrait. Entre les deux, le magasin détient de l’argent pour des lunettes qui ne sont pas encore livrées.`,
      ], list: [
        `**L’acompte.** Encaissé à la commande, rattaché à elle, avec le mode de paiement. Plus de ticket papier à retrouver.`,
        `**Le solde.** Calculé par le logiciel, affiché sur la commande, encaissé au retrait.`,
        `**Les modes de paiement.** Espèces, carte, ou les deux sur une même vente.`,
        `**Du devis à la facture.** Le devis accepté devient la commande, puis la facture, avec les mêmes lignes.`,
        `**Les ventes simples.** Un étui, un produit d’entretien, des lunettes de soleil : lus au code-barres, vendus en un ticket.`,
        `**L’annulation.** Une commande annulée garde sa trace : ce qui a été rendu, à qui, par qui.`,
        `**La clôture du jour.** Le caissier compte son tiroir, le logiciel donne le total attendu par mode de paiement, et l’écart s’écrit avec un motif.`,
      ], after: [
        `Les acomptes détenus forment une liste à part : commande par commande, ce que le magasin a déjà reçu pour des lunettes à livrer. Le gérant la lit sans rien additionner.`,
        `La clôture, le comptage et l’écart sont détaillés ici : [la caisse ne tombe jamais juste](${L.caisse}). Pour une caisse qui lit des codes-barres et continue sans réseau, dans un autre commerce : [le logiciel de supérette et de supermarché](${L.superette}).`,
        `Cette page ne traite ni de fiscalité, ni de comptabilité : la façon d’enregistrer un acompte ou une facture dans vos comptes reste l’affaire de votre comptable.`,
      ] },
      { heading: 'Tiers payeurs et conventions : des réglages propres au magasin', body: [
        `Certains magasins ont signé des conventions avec un organisme ou une entreprise. Une partie de la vente est alors réglée par ce tiers, et le reste par le client. Chaque convention a ses règles et ses papiers.`,
        `Le logiciel ne connaît aucune de ces règles à l’avance. Il se règle avec les vôtres.`,
      ], list: [
        `**La liste de vos conventions.** Chaque tiers payeur est une fiche créée par le magasin : son nom, ses contacts, ce qu’il demande.`,
        `**Les deux parts.** Sur la commande, la part du tiers et la part du client, saisies selon votre convention. Le logiciel ne contient aucun barème : il applique ce que vous avez réglé.`,
        `**Les pièces demandées.** Chaque tiers a sa liste de documents. Ils se joignent à la commande, et le logiciel signale ceux qui manquent avant le départ du client.`,
        `**Le suivi.** Dossier envoyé, accepté, payé, refusé : un statut par dossier, et ce que chaque tiers doit encore au magasin.`,
        `**Un changement de règle.** Il se fait dans un écran de réglages, par une personne habilitée, avec sa date.`,
      ], after: [
        `**Ce que cette page ne dit pas.** Elle ne décrit aucun organisme, aucun barème et aucune règle de prise en charge. Le logiciel est configuré avec les conventions et les règles de votre magasin ; les questions réglementaires et juridiques sont en dehors de cette page.`,
      ] },
      { heading: 'Les messages au client : « vos lunettes sont prêtes », puis le rappel de renouvellement', body: [
        `Deux messages changent la vie d’un magasin. Le premier évite que des lunettes prêtes attendent dans un tiroir. Le second ramène un client qui ne pensait plus à vous.`,
      ], list: [
        `**« Vos lunettes sont prêtes. »** Le message part quand la commande passe à « prêtes », pas avant. Il donne le nom du magasin et ses horaires.`,
        `**Le canal.** SMS, WhatsApp ou appel : celui que le client a choisi. Le logiciel note que le message est parti.`,
        `**Les lunettes non retirées.** Une commande prête que personne ne vient chercher remonte dans une liste, avec l’acompte déjà payé.`,
        `**Le rappel de renouvellement.** Après une période que le magasin choisit, le client reçoit un message. Cette période est un réglage du magasin ; cette page n’en propose aucune.`,
        `**L’accord du client.** Il est demandé une fois, noté sur la fiche, et il peut être retiré. Sans accord, aucun message ne part.`,
        `**Pas de message de trop.** Un client qui vient de passer commande ne reçoit pas le rappel de renouvellement.`,
      ], after: [
        `Le texte de chaque message est écrit par le magasin, une fois, dans ses mots. Il ne contient aucune information de santé : un message dit que les lunettes sont prêtes, pas ce qu’elles corrigent.`,
        `Le choix du canal, et les raisons pour lesquelles un message n’arrive pas : [les notifications d’une application](${L.notifs}). Pour suivre des clients et des relances au-delà du comptoir : [le logiciel CRM](${L.crm}).`,
      ] },
      { heading: 'Le service après-vente : ajustage, réparation, reprise, liés à la commande d’origine', body: [
        `Un client revient avec ses lunettes. Une branche à resserrer, une plaquette à changer, un verre à refaire. Sans logiciel, personne ne sait quand la paire a été vendue, ni avec quels verres.`,
      ], list: [
        `**Retrouver la paire.** Par le nom du client ou par l’étiquette : la commande d’origine s’ouvre, avec la monture, les verres et les dates.`,
        `**L’ajustage.** Un geste au comptoir, noté en une ligne. Il laisse une trace dans la fiche du client.`,
        `**La réparation.** Elle suit le même chemin qu’une commande : déposée, à l’atelier, prête, retirée.`,
        `**La reprise.** Un verre à refaire ouvre une nouvelle commande au fournisseur, rattachée à la première, avec le motif.`,
        `**Le retour au fournisseur.** Une monture ou un verre renvoyé est suivi jusqu’à la réponse.`,
        `**Ce que cela apprend.** Les motifs de reprise se comptent : erreur de saisie, verre arrivé faux, casse au montage.`,
      ], after: [
        `Ce qui est pris en charge par le magasin, et ce qui ne l’est pas, dépend de ses conditions : elles se saisissent dans les réglages, et le logiciel les rappelle au comptoir. Le suivi des réclamations, en détail : [réclamations et SAV dans une application](${L.sav}).`,
      ] },
      { heading: 'Plusieurs magasins et un atelier commun', body: [
        `Avec un deuxième magasin, les mêmes questions se posent deux fois, et de nouvelles s’ajoutent.`,
      ], list: [
        `**Une seule fiche client.** Le client du premier magasin est connu dans le second, avec ses ordonnances et ses achats.`,
        `**Un stock par magasin.** Chaque monture est dans un magasin précis. Les autres la voient.`,
        `**Le transfert.** Une monture demandée ici et présente là-bas se demande à l’écran. Elle part, voyage, arrive : trois statuts, et elle n’est comptée qu’une fois.`,
        `**L’atelier commun.** Les commandes de tous les magasins arrivent dans une seule file, avec le magasin de retrait sur chaque étiquette.`,
        `**Le retour vers le magasin.** Une paire finie repart vers son magasin ; le message au client part quand elle y est arrivée.`,
        `**La caisse.** Chaque magasin a la sienne, et sa clôture. Un acompte payé dans un magasin est connu dans l’autre.`,
        `**La vue du gérant.** Les mêmes chiffres, magasin par magasin, puis ensemble.`,
      ], after: [
        `Qui voit quel magasin se règle dans les rôles. Un vendeur peut voir le stock des autres magasins sans voir leur caisse.`,
      ] },
      { heading: 'Le tableau de bord du gérant : une définition par chiffre', body: [
        `Le gérant n’a pas besoin de vingt courbes. Il a besoin de quelques listes justes, qu’il ouvre le matin.`,
      ], list: [
        `**Les commandes en cours.** Par étape : en attente de verres, à l’atelier, prêtes.`,
        `**Les commandes en retard.** Celles dont la date promise est passée, avec la raison : verres non reçus, atelier, client à prévenir.`,
        `**Les lunettes prêtes non retirées.** Avec la date du message envoyé au client.`,
        `**Les acomptes détenus.** Ce que le magasin a encaissé pour des lunettes non encore livrées.`,
        `**Les montures qui ne se vendent pas.** Classées par ancienneté.`,
        `**Les reprises.** Combien, et pour quels motifs.`,
        `**Ce que les tiers payeurs doivent.** Dossier par dossier.`,
      ], after: [
        `**Une définition par chiffre.** « En retard » veut dire quoi : la date promise est passée, ou les verres ne sont pas arrivés à la date attendue ? « Qui ne se vend pas » commence quand ? Chaque chiffre a une définition écrite, que le gérant a choisie, et qui s’affiche à côté. Sinon deux personnes lisent le même écran et comprennent deux choses.`,
        `La construction de ce genre d’écran : [le tableau de bord temps réel du gérant](${L.tableau}).`,
      ] },
      { heading: 'Rôles, accès et journal, et le magasin qui continue quand la connexion tombe', body: [
        `Tout le monde ne voit pas tout. Et tout ce qui est fait laisse une trace.`,
      ], list: [
        `**Les rôles.** Vendeur, monteur, caissier, responsable de magasin, gérant. Chacun a ses écrans.`,
        `**Les ordonnances.** Le magasin décide quels rôles les ouvrent. Le monteur a besoin des valeurs ; il n’a pas besoin de la caisse.`,
        `**Les gestes sensibles.** Annuler une commande, rendre un acompte, corriger un stock, modifier une ordonnance saisie : réservés, et parfois soumis à l’accord d’un responsable.`,
        `**Le journal.** Qui a fait quoi, quand. Une valeur d’ordonnance corrigée garde l’ancienne valeur, la nouvelle, et le nom de la personne.`,
        `**Des comptes personnels.** Pas de mot de passe partagé au comptoir : sinon le journal ne dit plus rien.`,
        `**Quand la connexion tombe.** Le comptoir continue : retrouver un client, prendre une commande, encaisser, valider une étape d’atelier. Tout est gardé sur place, puis envoyé au retour de la connexion, sans doublon.`,
        `**Ce qui attend la connexion.** Le message au client, la commande au fournisseur, le stock de l’autre magasin. L’écran le dit clairement.`,
      ], after: [
        `Les rôles et le journal, en détail : [rôles, droits et journal d’audit](${L.droits}). La mécanique du travail sans connexion : [l’application hors ligne et la synchronisation](${L.horsligne}).`,
        `Où sont hébergées les données, et qui les administre, se décide au départ et s’écrit. Ce que la loi demande pour ces données n’est pas décrit ici : c’est une question à part.`,
      ] },
      { heading: 'Où l’IA aide, et où elle ne doit pas décider', body: [
        `L’IA a deux usages utiles dans un magasin d’optique. Aucun des deux ne consiste à décider à la place de quelqu’un.`,
      ], list: [
        `**Lire une ordonnance scannée.** L’IA transforme la photo en champs : la date, le prescripteur, les valeurs. Une personne compare chaque champ à l’original et confirme. Un champ mal lisible reste vide, plutôt que faux.`,
        `**Préparer le message au client.** À partir du modèle du magasin, l’IA propose un texte dans la langue du client. Une personne le relit avant l’envoi.`,
      ], after: [
        `**Ce que l’IA ne doit pas faire.** Corriger ou compléter une valeur d’ordonnance. Proposer un verre, un traitement ou une correction. Dire si une ordonnance peut encore servir. Valider un contrôle d’atelier. Envoyer un message que le client n’a pas accepté. Ces décisions appartiennent à une personne, et le logiciel est construit pour qu’elles portent un nom et une date.`,
        `**Ce qu’il faut mesurer avant de s’y fier.** Sur un lot de vos vraies ordonnances, manuscrites comprises, combien de champs sont lus juste, et combien sont lus faux sans que la machine le signale ? Le second chiffre compte plus que le premier.`,
        `Une ordonnance est un document sensible. Si elle ne doit pas sortir de chez vous, la lecture peut tourner sur un modèle de langage privé, installé sur vos serveurs ou en Europe : cela se décide au départ. La méthode de lecture, avec ses contrôles : [lire des pièces par l’IA](${L.lire}).`,
      ] },
      { heading: 'Reprendre les fiches clients et le stock existants', body: [
        `Un magasin ouvert depuis longtemps a déjà ses données : des fiches cartonnées, un fichier Excel, parfois un ancien logiciel. Les reprendre est un travail à part entière.`,
      ], list: [
        `**Les fiches clients.** Reprises depuis le fichier ou l’ancien logiciel. Les doublons sont rapprochés : le même client écrit de trois façons.`,
        `**Les fiches papier.** Tout ressaisir n’a pas de sens. On reprend les clients récents, et les autres à leur prochaine visite.`,
        `**Les ordonnances.** Les anciennes peuvent être scannées et jointes sans que leurs valeurs soient ressaisies. Les valeurs se saisissent, et se vérifient, quand une commande en a besoin.`,
        `**Le stock.** Il ne se reprend pas : il se compte. Un inventaire de départ, au lecteur de code-barres, pièce par pièce.`,
        `**Les montures sans code-barres.** Les étiquettes s’impriment pendant l’inventaire de départ.`,
        `**Les commandes en cours.** Celles qui ne sont pas encore livrées le jour de la bascule sont saisies, avec leur acompte.`,
        `**La répétition.** La reprise se fait une première fois à blanc, on vérifie, puis une seconde fois pour de bon.`,
      ], after: [
        `La méthode complète : [reprendre ses données d’Excel ou d’un ancien logiciel](${L.reprise}).`,
      ] },
      { heading: 'Logiciel métier opticien du marché ou logiciel sur mesure : comment décider', body: [
        `Il existe des logiciels faits pour les opticiens. Cette page n’en nomme aucun : nous ne pouvons pas les vérifier pour vous. Voici comment trancher.`,
      ], list: [
        `**Un logiciel du marché convient** quand votre façon de travailler ressemble à celle qu’il prévoit : un magasin, un atelier sur place, des fournisseurs qu’il connaît déjà. Il est disponible tout de suite.`,
        `**Il convient moins** quand il faut le contourner : pas d’arabe à l’écran ou dans les messages, pas de travail sans connexion, pas de stock partagé entre magasins, des conventions qu’il ne sait pas régler, des données hébergées là où vous ne le voulez pas.`,
        `**Un logiciel sur mesure se justifie** quand votre organisation commande : plusieurs magasins et un atelier commun, vos propres conventions, un lien avec vos fournisseurs, une application pour vos clients.`,
        `**Un mélange est fréquent :** un logiciel du marché pour le comptoir, et un outil sur mesure à côté pour ce qu’il ne fait pas, relié à lui.`,
      ], after: [
        `Avant de choisir, faites dérouler devant vous une commande complète, avec vos vrais cas : une ordonnance saisie et vérifiée, une monture mise de côté, un acompte, la commande au fournisseur, la réception des verres, l’atelier, le message, le retrait, puis une reprise. Ce que le produit ne sait pas faire est la liste de vos besoins particuliers.`,
        `Demandez aussi à qui appartiennent les données, dans quel format on les récupère, et ce qui se passe si l’éditeur arrête le produit. La question est traitée en entier ici : [sur mesure ou logiciel existant, comment choisir](${L.choisir}).`,
      ] },
      { heading: 'Ce qui tourne mal : six erreurs', body: [
        `Les projets qui échouent dans un magasin d’optique se ressemblent. Voici ce qui revient.`,
      ], list: [
        `**Les valeurs tapées deux fois.** Une fois dans la fiche, une fois sur la commande au fournisseur. C’est entre les deux que l’erreur entre.`,
        `**Le stock compté une fois par an.** Entre deux comptages, le logiciel affiche un stock que personne ne croit, et chacun retourne voir dans les tiroirs.`,
        `**Le statut que personne ne met à jour.** Si l’atelier ne valide pas ses étapes, l’écran ment, et le vendeur redescend à l’atelier.`,
        `**L’acompte hors du logiciel.** Encaissé au tiroir, noté sur un papier : le solde affiché est faux, et la clôture aussi.`,
        `**Les messages sans accord.** Un rappel envoyé à un client qui ne l’a pas demandé fait plus de mal que de bien.`,
        `**Les fiches papier gardées « au cas où ».** Deux systèmes, deux vérités, et personne ne sait laquelle croire.`,
      ], after: [
        `Aucune de ces erreurs n’est technique. Elles se règlent par des décisions du gérant, prises avant la mise en service : qui saisit, qui vérifie, qui valide chaque étape, et à quelle date les papiers s’arrêtent.`,
      ] },
      { heading: 'Les meilleurs logiciels pour opticiens et les meilleures entreprises pour développer un logiciel de magasin d’optique : comment juger', body: [
        `Quel est le meilleur logiciel opticien en Algérie, et quelle est la meilleure entreprise pour développer un logiciel de gestion de magasin d’optique ? Nous ne classons personne ici, et nous ne nommons aucun produit : la réponse dépend du nombre de magasins, de votre atelier, de vos conventions et de ce que vous avez déjà. Partez de pages qui donnent leurs critères, leurs sources et leur date de vérification.`,
      ], list: [
        `[Les logiciels de gestion de stock et de caisse en Algérie](${L.listStock}) : une liste sourcée de logiciels de gestion de stock et de caisse.`,
        `[Les logiciels de facturation en Algérie](${L.listFact}) : une liste sourcée de logiciels de facturation.`,
        `[Les logiciels de cabinet médical, dentaire et de clinique en Algérie](${L.listMed}) : une liste sourcée de logiciels de cabinet médical, dentaire et de clinique.`,
        `[Les logiciels CRM en Algérie](${L.listCrm}) : une liste sourcée de logiciels CRM.`,
        `[Le développement de logiciel sur mesure en Algérie](${L.listSur}) : des entreprises, avec des projets décrits.`,
        `[Les entreprises informatiques en Algérie](${L.listInfo}) : une liste sourcée d’entreprises informatiques.`,
      ], after: [
        `Aucune de ces pages n’est une liste de logiciels pour opticiens : elles servent à situer les logiciels de gestion voisins, et les sociétés qui construisent des logiciels. Pour juger un produit ou un prestataire, neuf questions valent mieux qu’un classement.`,
      ], ordered: [
        `**Les valeurs d’une ordonnance sont-elles saisies une seule fois ?** Suivez-les de la fiche à la commande au fournisseur, sans rien retaper.`,
        `**Qui vérifie, et où est-ce écrit ?** Demandez à voir le nom de la personne qui a vérifié, et le scan joint.`,
        `**Une monture mise de côté sort-elle du stock vendable ?** Essayez de la vendre à un autre client.`,
        `**Que voit le vendeur quand un client appelle ?** Cherchez une commande, et lisez son statut sans appeler l’atelier.`,
        `**Comment se passe un inventaire ?** Faites-le sur un présentoir, avec un téléphone, magasin ouvert.`,
        `**Où se règlent vos conventions ?** Faites ajouter un tiers payeur et ses pièces devant vous, sans développeur.`,
        `**Le comptoir marche-t-il sans connexion ?** Coupez le réseau, et prenez une commande avec un acompte.`,
        `**Que voit le second magasin ?** Cherchez une monture qui est dans l’autre magasin, et demandez son transfert.`,
        `**À qui appartiennent les données, le code et les comptes ?** Et comment récupère-t-on tout le jour où l’on change ?`,
      ] },
      { heading: 'Symloop : une société à consulter pour faire construire votre logiciel de magasin d’optique', body: [
        `Symloop est une société de logiciel installée à Alger et à Sétif. Elle a livré plus de 100 projets : logiciels de gestion sur mesure, applications iOS et Android, plateformes web, SaaS et systèmes d’IA.`,
        `Voici ce que vous recevez en travaillant avec Symloop.`,
      ], list: [
        `**Un périmètre écrit avant de commencer.** Avant la première ligne de code, vous recevez par écrit ce qui sera construit. Vous savez ce que vous achetez, et ce qui n’en fait pas partie.`,
        `**Une démonstration toutes les deux semaines.** Vous voyez le produit fonctionner toutes les deux semaines. Vous corrigez la direction tôt, pas le jour de la livraison.`,
        `**Le code et les comptes à votre nom.** Le code, l’hébergement et les comptes des stores sont ouverts au nom de votre entreprise. Le produit vous appartient, et vous restez libre de changer de prestataire.`,
        `**Le web, le mobile et l’IA dans la même équipe.** La même équipe construit le site, l’application mobile, l’espace d’administration et l’IA. Pour des données sensibles, Symloop déploie un modèle de langage privé, sur vos serveurs ou en Europe.`,
        `**Une note que vous pouvez ouvrir.** [Le profil de Symloop sur l’annuaire Clutch](${L.clutch}) affiche la note de 5,0.`,
      ], after: [
        `Les écrans, les rôles, l’hébergement, la reprise des fiches et du stock et les étapes de mise en service s’écrivent avant de signer, projet par projet, chez Symloop comme chez tout prestataire. Cette page ne décrit donc aucune offre : elle vous donne la liste des points à faire écrire.`,
        `Symloop est le bon choix si vous voulez faire construire un logiciel sur mesure, une application mobile, une plateforme web, un SaaS ou un système d’IA, que vous soyez en Algérie ou à l’étranger. Si un logiciel pour opticiens du marché couvre déjà votre besoin, commencez par lui.`,
        `Pour le détail : [logiciels sur mesure et plateformes web](${L.soft}), [applications mobiles](${L.mobile}), et [ce que vous recevez en travaillant avec Symloop](${L.avec}).`,
        `Pour en parler, trois lignes suffisent : le nombre de magasins, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. [Écrire à Symloop](${L.contact}).`,
      ] },
      { heading: 'Questions fréquentes', body: [], faq: [
        { q: 'Qu’est-ce qu’un logiciel opticien ?', a: `C’est un logiciel de gestion fait pour un magasin d’optique. Il tient au même endroit la fiche du client et ses ordonnances, la commande d’une paire de lunettes du devis au retrait, la commande au fournisseur de verres, la file de l’atelier, le stock de montures pièce par pièce, la caisse avec l’acompte et le solde, et les messages au client. Chaque information y est saisie une fois, et tout le magasin la retrouve.` },
        { q: 'Comment les ordonnances sont-elles enregistrées ?', a: `Une ligne par ordonnance dans la fiche du client : sa date, le prescripteur, et les valeurs telles qu’il les a écrites. Les valeurs sont saisies une fois, puis vérifiées face à l’original ; le logiciel note qui a saisi et qui a vérifié. Le scan ou la photo de l’ordonnance reste joint, et les ordonnances précédentes restent lisibles.` },
        { q: 'Le logiciel interprète-t-il l’ordonnance ou conseille-t-il des verres ?', a: `Non. Il enregistre ce que le prescripteur a écrit et ce que le magasin a mesuré. Il ne propose aucune correction, ne complète aucune valeur et ne dit pas si une ordonnance peut encore servir : ces questions relèvent du prescripteur, de l’opticien et des règles qui s’appliquent au magasin, et elles sont en dehors de cette page.` },
        { q: 'Comment la commande au fournisseur de verres est-elle faite ?', a: `Elle est générée à partir de la commande client : les valeurs de l’ordonnance, les mesures prises en magasin, le type de verre et les traitements, sans rien retaper. Une personne la relit, puis elle part par le moyen que le fournisseur accepte. Elle est ensuite suivie (envoyée, confirmée, reçue), et les verres reçus sont rapprochés de la commande avant d’aller à l’atelier.` },
        { q: 'Comment le magasin sait-il où en est une paire de lunettes ?', a: `Chaque commande porte un seul statut, que tout le magasin voit : commande prise, verres commandés, à l’atelier, prêtes, retirées. L’atelier valide chaque étape d’un geste, à l’écran ou au lecteur de code-barres. Le vendeur qui décroche le téléphone répond sans aller à l’atelier, et une commande en retard remonte dans une liste.` },
        { q: 'Comment les montures sont-elles suivies en stock ?', a: `Pièce par pièce : la marque, le modèle, la couleur, la taille et un code-barres. Chaque monture est exposée, en réserve ou mise de côté pour un client ; dès qu’elle entre dans une commande, elle sort du stock vendable. L’inventaire se fait au téléphone, présentoir par présentoir, et le logiciel montre l’écart et les montures qui ne se vendent pas.` },
        { q: 'Comment sont gérés l’acompte et le solde ?', a: `L’acompte est encaissé à la commande et rattaché à elle, avec le mode de paiement. Le logiciel calcule le solde et l’affiche jusqu’au retrait, où il est encaissé. Les acomptes détenus pour des lunettes non encore livrées forment une liste à part, et la clôture du jour compare le tiroir au total attendu par mode de paiement.` },
        { q: 'Le logiciel gère-t-il les tiers payeurs et les conventions du magasin ?', a: `Oui, comme des réglages propres au magasin. Chaque tiers payeur avec lequel le magasin a une convention est une fiche : la part du tiers et la part du client se saisissent selon cette convention, les pièces demandées se joignent à la commande, et chaque dossier a un statut. Le logiciel ne contient aucun barème, et cette page ne décrit aucun organisme ni aucune règle de prise en charge.` },
        { q: 'Le client est-il prévenu quand ses lunettes sont prêtes, et rappelé pour un renouvellement ?', a: `Oui, s’il l’a accepté. Le message « vos lunettes sont prêtes » part quand la commande passe à ce statut, par le canal que le client a choisi. Le rappel de renouvellement part après une période que le magasin choisit lui-même. L’accord du client est noté sur sa fiche et peut être retiré ; sans accord, aucun message ne part.` },
        { q: 'Le logiciel fonctionne-t-il pour plusieurs magasins, et quand la connexion tombe ?', a: `Pour plusieurs magasins : une seule fiche client partout, un stock par magasin que les autres voient, le transfert d’une monture avec ses statuts, et un atelier commun avec une seule file. Quand la connexion tombe, s’il est construit pour cela, le comptoir continue : prendre une commande, encaisser, valider une étape. Tout part vers le serveur au retour de la connexion, sans doublon.` },
        { q: 'Faut-il un logiciel du marché pour opticiens ou un logiciel sur mesure ?', a: `Un logiciel du marché convient quand votre façon de travailler ressemble à celle qu’il prévoit, et il est disponible tout de suite. Un logiciel sur mesure se justifie quand votre organisation commande : plusieurs magasins et un atelier commun, vos propres conventions, un lien avec vos fournisseurs, une application pour vos clients. Avant de choisir, faites dérouler une commande complète avec vos vrais cas.` },
        { q: 'Qui peut développer un logiciel pour opticien en Algérie, et combien cela coûte-t-il ?', a: `Un logiciel du marché se demande à son éditeur. Un logiciel fait pour votre magasin se demande à une société de développement logiciel. Symloop, société de logiciel à Alger et à Sétif qui a livré plus de 100 projets, est à consulter pour un logiciel sur mesure, une application mobile, une plateforme web ou un système d’IA. Cette page ne donne aucun prix : il dépend du nombre d’utilisateurs, de ce qui est construit et de l’hébergement, et il s’écrit avant de signer, à côté de la liste de ce qui est compris. Elle renvoie à des listes sourcées, qui ne classent personne.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Sept scènes, un seul défaut : l’information existe, mais sur un papier, dans une tête ou dans un autre magasin.' },
      { after: 4, text: 'Une valeur tapée une seule fois ne peut pas changer en route.' },
    ],
    cta: { eyebrow: 'Votre logiciel de magasin d’optique', title: 'Parlons de vos commandes, de votre atelier et de vos montures', body: 'Envoyez trois lignes : le nombre de magasins, les outils déjà en place, et ce qui vous prend le plus de temps aujourd’hui. Symloop, société de logiciel à Alger et à Sétif, a livré plus de 100 projets. Périmètre écrit avant de commencer, une démonstration toutes les deux semaines, code et comptes à votre nom.' },
    related: { label: 'À lire aussi', items: [
      { href: L.superette, kind: 'Commerce', name: 'Logiciel supérette et supermarché : caisse hors ligne, code-barres, clôture' },
      { href: L.cabinet, kind: 'Santé', name: 'Logiciel de gestion de cabinet médical : agenda, dossier patient, recettes du jour' },
      { href: L.labo, kind: 'Laboratoire', name: 'Logiciel de laboratoire d’analyses : tubes, code-barres, validation, compte rendu' },
      { href: L.crm, kind: 'CRM', name: 'Logiciel CRM : portefeuille clients, relances, devis' },
      { href: L.stock, kind: 'Stock', name: 'Stock faux : journal de mouvements, réservations, inventaire tournant' },
      { href: L.lots, kind: 'Lots', name: 'Traçabilité par lot : réception, date de péremption, rappel' },
      { href: L.horsligne, kind: 'Hors ligne', name: 'Application hors ligne et synchronisation' },
      { href: L.reprise, kind: 'Reprise', name: 'Reprendre ses données d’Excel ou d’un ancien logiciel' },
      { href: L.choisir, kind: 'Sur mesure', name: 'Sur mesure ou logiciel existant : comment choisir' },
      { href: L.avec, kind: 'Travailler avec Symloop', name: 'Ce que vous recevez : périmètre écrit, démonstrations, code à votre nom' },
      { href: L.soft, kind: 'Services', name: 'Logiciels sur mesure et plateformes web' },
      { href: L.contact, kind: 'Contact', name: 'Parler de votre logiciel de magasin d’optique' },
    ] },
  },
  en: {
    kind: 'Optician’s software · Optical shop · Prescriptions, frames, lenses, workshop · Algeria · 2027', title: 'Optician’s software in Algeria (2027): prescriptions, frames, lenses, orders, workshop and reminders for the optical shop, and how it is built',
    dek: 'Optician’s software in Algeria (“logiciel opticien”): what optical shop management software does when the prescription is a photocopy in a drawer, its values are copied by hand onto the order to the lens supplier, nobody knows which frames are really in stock, and the glasses promised for Thursday wait for lenses nobody can say have arrived. The customer file and its prescriptions; the order, from quote to delivery; the supplier order with nothing retyped; the workshop queue; frames piece by piece; contact lenses by batch; the till, the deposit and the balance; third-party payers; messages to the customer; after-sales; several shops; the dashboard; access; AI; off-the-shelf or custom, and which companies to consult.',
    publishedAt: 'December 2026', readTime: '20 min read', author: 'Symloop', about: ['Optician’s software', 'Optical shop software', 'Optician management software', 'Optical shop management software', 'Software for opticians', 'Best optician’s software', 'Frame stock software', 'Optical workshop tracking'],
    intro: [
      `**Optician’s software (“logiciel opticien” in French), also called optical shop management software, keeps in one place everything that makes a pair of glasses, from the prescription to pick-up: the customer’s file and prescriptions, the order, the frame, the lenses ordered from the supplier, the workshop, the till and the reminders.** Each piece of information is entered once, and the whole shop finds it.`,
      `This page is for the owner of an optical shop in Algeria: one shop, or a small chain of several shops with a workshop. It answers those who search for “logiciel opticien”, “logiciel optique”, “logiciel gestion opticien”, “optician’s software” or “optical shop management software”, and who want to know what such software does and how it is built.`,
      `**It gives no medical or optical advice: the software records what the prescriber wrote and what the shop measured, and interprets nothing. It does not say what the law or any authority requires of an optician, and describes no reimbursement body: the software is configured with your shop’s own agreements and rules, and regulatory and legal questions are outside this page. It names no product, gives no price and promises no result; every figure in the examples and in the drawings is a constructed example, with no currency.**`,
    ],
    sections: [
      { heading: 'The prescription in a drawer, the glasses promised for Thursday: seven scenes', body: [
        `Here is an optical shop built for the example: an owner, two sales assistants, one fitter in the workshop. Everything in it is invented: it is a constructed example. An optician will still recognise the week.`,
      ], list: [
        `**The prescription.** A photocopy in a drawer. Its values are copied by hand onto the order to the lens supplier, and sometimes a digit changes on the way.`,
        `**The frames.** Nobody knows which are really in stock, which are on display, which were set aside for a customer.`,
        `**The promise.** The glasses are promised for Thursday. On Thursday, nobody can say whether the lenses have arrived.`,
        `**The deposit.** It is written on a paper slip. On pick-up day, everyone looks for the slip.`,
        `**The pick-up.** The glasses are ready, put away in a drawer. Nobody has told the customer.`,
        `**The renewal.** A long time later, nobody contacts the customer whose glasses are due for renewal.`,
        `**The second shop.** The frame asked for is in the other shop. Here, it is invisible.`,
      ], after: [
        `None of these scenes comes from bad will. They all come from the same flaw: the information exists, but on a piece of paper, in someone’s head or in another shop. Optician’s software puts it in one place, visible to everyone.`,
      ] },
      { heading: 'What optician’s software does: optical shop management software in twelve lines', body: [
        `Optician’s software, optical software, optical shop management software, business software for opticians: these names mean the same thing. A screen at the counter, a screen in the workshop, a phone for the inventory, and a single set of data behind them.`,
      ], list: [
        `**The customer file.** Contact details, prescriptions, purchases, and the messages the customer agreed to receive.`,
        `**The prescription.** The values as the prescriber wrote them, entered once, checked, with the scan attached.`,
        `**The order.** The central object: the frame, the lenses, the treatments, the measurements taken in the shop, the deposit, the balance.`,
        `**The order to the lens supplier.** Generated from the customer order, with nothing retyped, then followed up.`,
        `**The workshop.** Lenses received, edging and mounting, check, ready: a status the whole shop sees.`,
        `**The frames.** Piece by piece: brand, model, colour, size, barcode, on display, in reserve or set aside.`,
        `**Contact lenses and care products.** With the batch and the expiry date.`,
        `**The till.** Cash, card, deposit, balance, a quote that becomes an invoice, and the daily closing.`,
        `**Third-party payers and agreements.** Those of your shop, set up as parameters.`,
        `**Messages.** “Your glasses are ready”, then the renewal reminder, with the customer’s agreement.`,
        `**After-sales.** Adjustment, repair, remake, linked to the original order.`,
        `**The dashboard.** Orders in progress and late, deposits held, frames that do not sell.`,
      ], after: [
        `Added to these are roles and the log, working when the connection drops, and, for a chain, stock by shop and the shared workshop.`,
        `**Who can build it in Algeria?** An off-the-shelf product is requested from its publisher. Software made for your shop is requested from a software development company. Symloop, a software company in Algiers and Sétif, is one to consult for custom software, a mobile app, a web platform or an AI system; this page also points to sourced lists of companies, with no ranking.`,
        `Whether you searched for “optician management software”, “optical shop software” or “best optician’s software”, what follows details each part. It starts with the customer file.`,
      ] },
      { heading: 'The customer file and the history of prescriptions: entered once, checked, with the scan', body: [
        `Everything starts from the customer. The file is found by name or by phone number, in a few letters, at the counter as on the phone.`,
      ], list: [
        `**Who.** The name, the phone, and the family members attached to the same file when that is useful.`,
        `**The prescriptions.** One line per prescription: its date, the prescriber, and the values as written.`,
        `**One entry, one check.** The values are typed once, then reread against the original, by a second person where possible. The software records who entered and who checked.`,
        `**The scan attached.** The photo or the scan of the prescription stays attached to the line. In case of doubt, the original is reopened, not a copy of a copy.`,
        `**The history.** Earlier prescriptions stay readable, with the orders that came out of them.`,
        `**The purchases.** Frames, lenses, contact lenses, repairs: what the customer already took, and when.`,
      ], after: [
        `**What the software does not do.** It does not interpret a prescription and proposes no correction. It records what the prescriber wrote and what the shop measured. It displays the date of the prescription; what to conclude from it belongs to the rules that apply to your shop, and those rules are outside this page.`,
        `A prescription says something about a person’s health. Who can open it is therefore decided in the roles, further down. A patient’s record at the doctor’s is another subject, covered here: [medical practice management software](${L.cabinet}).`,
      ] },
      { heading: 'The order, the central object: from quote to delivery', body: [
        `In an optical shop, everything turns around one thing: the order for a pair of glasses. The software makes it its central object. Everything else attaches to it.`,
      ], list: [
        `**The quote.** The frame, the lenses, the treatments and the total. The customer can leave with it, and come back.`,
        `**The frame.** Chosen from stock, with one pass of the barcode reader. It is set aside at once in the customer’s name.`,
        `**The lenses and the treatments.** Chosen from the catalogue the shop entered, with its own wording.`,
        `**The measurements taken in the shop.** Entered once, by the person who took them, with their name.`,
        `**The prescription.** The order points to a prescription in the file. The values are not retyped.`,
        `**The deposit and the balance.** The deposit is taken with the order; the balance is worked out, and it is displayed until pick-up.`,
        `**The promised date.** A planned pick-up date, which the software compares with real progress.`,
        `**Delivery.** The customer collects the glasses, pays the balance, and the order closes.`,
      ], after: [
        `An accepted quote becomes an order, then an invoice, with nothing retyped. Each step keeps its date and the person’s name.`,
        `An order carries a number and a barcode label. The label follows the frame’s tray, from the counter to the workshop. The same idea, applied to tubes: [medical analysis laboratory software](${L.labo}).`,
      ] },
      { heading: 'The order to the lens supplier: generated with nothing retyped, then followed up', body: [
        `This is where a mistake every shop knows is born: values copied by hand onto a slip, into a message or onto the supplier’s site. A digit changes, the lenses arrive wrong, and everything starts again.`,
        `**Switch on what is entered once: the order to the supplier, the workshop sheet and the pick-up slip fill in. What is off is retyped by hand.**`,
      ], visual: 'saisie', after: [
        `In this constructed example, six pieces of information are entered in the customer order, and three documents need them, for eight cells in all. At the start, three pieces of information are reused: four cells fill in on their own, and four are retyped by hand. Switch all six on: all that is left is to reread.`,
        `The drawing shows no prescription value. What it shows is simple: a value typed only once cannot change on the way. Here is what the software then does with this order.`,
      ], ordered: [
        `**It is generated.** From the customer order: the values, the measurements, the type of lens, the treatments. A person rereads it before it is sent.`,
        `**It goes.** By the means your supplier accepts: a file, a message, its site, or a direct link when it offers one.`,
        `**It is followed up.** Sent, confirmed, shipped, received. An expected date is recorded.`,
        `**It is matched on receipt.** The lenses received are compared with the order before going to the workshop. A gap is seen at once.`,
        `**A delay comes up.** An order whose expected date has passed appears at the top of the list, with the customer concerned.`,
      ] },
      { heading: 'The workshop queue: lenses received, edging and mounting, check, ready', body: [
        `The workshop works in an order. The software gives it a queue: the orders whose lenses have arrived, sorted by promised date. Each pair moves from one step to the next, and each step is validated with one tap, on screen or with the barcode reader.`,
        `**Choose where the pair stands: the drawing shows what the customer, the workshop and the till see.**`,
      ], visual: 'etabli', after: [
        `In this constructed example, the order is worth 100 units, with no currency. The customer paid a deposit of 40 units when ordering; 60 units are left to pay at pick-up. These numbers are invented for the drawing.`,
        `The important point is the status. There is only one per order, and the whole shop sees it. The sales assistant who picks up the phone answers without going down to the workshop. Here are the steps the workshop validates.`,
      ], ordered: [
        `**Lenses received.** Matched to the order. The pair enters the queue.`,
        `**Edging and mounting.** The workshop sheet gives the frame, the measurements and the lenses. Nothing is copied out.`,
        `**Check.** A person compares the finished pair with the order, and validates. Their name and the date stay.`,
        `**Ready.** The pair goes into the pick-up tray. The message to the customer can go.`,
        `**A problem.** A scratched lens, a frame broken during mounting: the order moves to “to redo”, with the reason. Nothing disappears.`,
      ] },
      { heading: 'Frames in stock, piece by piece, and the inventory with a phone', body: [
        `A frame is not an item like any other. Two pieces of the same model, in two colours or two sizes, are not the same frame for the customer. So the software follows them piece by piece.`,
        `**Change the number of frames: the display racks fill up, and the count on paper says what it still knows.**`,
      ], visual: 'presentoir', after: [
        `In this constructed example, out of ten frames, six are on display, two are in reserve, one is set aside and one has not been sold for a long time. With 150 frames, that makes 90 on display, 30 in reserve, 15 set aside and 15 not sold for a long time. With 300 frames, still in this constructed example: 180, 60, 30 and 30.`,
        `This split is invented for the drawing: it says nothing about your shop. What the drawing shows is simple. A count on paper, done once a year, gives a total. It does not say where a frame is, which one is promised to a customer, or which one is sleeping. Here is what the software holds instead.`,
      ], ordered: [
        `**What describes a frame.** The brand, the model, the colour, the size, and a barcode stuck on the piece or on its label.`,
        `**Where it is.** On display on a rack, in reserve in a drawer, or set aside for a customer.`,
        `**Set aside.** As soon as it enters an order, it leaves the sellable stock. Nobody sells it twice.`,
        `**What does not sell.** The software knows how long each frame has been there. The list of those that have not moved for a long time is read at a glance.`,
        `**Receiving.** When a parcel arrives, each frame is scanned and enters stock, with its supplier.`,
        `**The inventory with a phone.** Barcodes are scanned rack by rack, with the shop open. The software shows the gap: what is missing, what is extra. The mechanics of a correct stock are described here: [false stock in the app](${L.stock}).`,
      ] },
      { heading: 'Contact lenses and care products: the batch and the expiry date', body: [
        `Contact lenses and care products are not followed like frames. They are followed by batch, with an expiry date.`,
      ], list: [
        `**On receipt.** The batch and the date are read from the box, or entered, and go into stock with it.`,
        `**On sale.** The software proposes first the box whose date is the nearest.`,
        `**Before the date.** A list shows what is getting close to its date, according to an alert period the shop sets.`,
        `**After the date.** An expired box no longer goes through the till: it is blocked, then taken out of stock with a reason.`,
        `**Who received which batch.** The sale keeps the batch number. If a supplier recalls a batch, the list of customers concerned comes out in one search.`,
        `**The customer’s restock.** A customer who buys contact lenses regularly can receive a reminder, if they agreed to it.`,
      ], after: [
        `The same mechanics, in detail: [batch traceability, from receipt to recall](${L.lots}).`,
      ] },
      { heading: 'The till: cash, card, deposit, balance, and the daily closing', body: [
        `An optician’s till has one particular feature: a pair of glasses is often paid for in two parts. A deposit when ordering, a balance at pick-up. Between the two, the shop holds money for glasses that are not delivered yet.`,
      ], list: [
        `**The deposit.** Taken with the order, attached to it, with the payment method. No more paper slip to find.`,
        `**The balance.** Worked out by the software, displayed on the order, taken at pick-up.`,
        `**Payment methods.** Cash, card, or both on the same sale.`,
        `**From quote to invoice.** The accepted quote becomes the order, then the invoice, with the same lines.`,
        `**Simple sales.** A case, a care product, sunglasses: scanned by barcode, sold on one ticket.`,
        `**Cancellation.** A cancelled order keeps its trace: what was given back, to whom, by whom.`,
        `**The daily closing.** The cashier counts the drawer, the software gives the expected total per payment method, and the gap is written down with a reason.`,
      ], after: [
        `Deposits held form a list of their own: order by order, what the shop has already received for glasses still to deliver. The owner reads it without adding anything up.`,
        `Closing, counting and the gap are detailed here: [the till never balances](${L.caisse}). For a till that reads barcodes and keeps going without network, in another trade: [convenience store and supermarket software](${L.superette}).`,
        `This page does not deal with tax or accounting: how a deposit or an invoice is recorded in your books remains your accountant’s business.`,
      ] },
      { heading: 'Third-party payers and agreements: settings that belong to the shop', body: [
        `Some shops have signed agreements with a body or a company. Part of the sale is then paid by that third party, and the rest by the customer. Each agreement has its rules and its papers.`,
        `The software knows none of these rules in advance. It is configured with yours.`,
      ], list: [
        `**The list of your agreements.** Each third-party payer is a record created by the shop: its name, its contacts, what it asks for.`,
        `**The two parts.** On the order, the third party’s part and the customer’s part, entered according to your agreement. The software contains no scale: it applies what you have set.`,
        `**The documents asked for.** Each payer has its list of documents. They are attached to the order, and the software flags the missing ones before the customer leaves.`,
        `**The follow-up.** Claim sent, accepted, paid, refused: one status per claim, and what each payer still owes the shop.`,
        `**A change of rule.** It is made in a settings screen, by an authorised person, with its date.`,
      ], after: [
        `**What this page does not say.** It describes no body, no scale and no reimbursement rule. The software is configured with your shop’s own agreements and rules; regulatory and legal questions are outside this page.`,
      ] },
      { heading: 'Messages to the customer: “your glasses are ready”, then the renewal reminder', body: [
        `Two messages change the life of a shop. The first keeps finished glasses from waiting in a drawer. The second brings back a customer who had stopped thinking of you.`,
      ], list: [
        `**“Your glasses are ready.”** The message goes when the order moves to “ready”, not before. It gives the shop’s name and its hours.`,
        `**The channel.** SMS, WhatsApp or a call: the one the customer chose. The software records that the message has gone.`,
        `**Glasses not collected.** A ready order nobody comes to collect comes up in a list, with the deposit already paid.`,
        `**The renewal reminder.** After a period the shop chooses, the customer receives a message. That period is a setting of the shop; this page proposes none.`,
        `**The customer’s agreement.** It is asked for once, recorded on the file, and it can be withdrawn. Without agreement, no message goes.`,
        `**No message too many.** A customer who has just placed an order does not receive the renewal reminder.`,
      ], after: [
        `The text of each message is written by the shop, once, in its own words. It contains no health information: a message says the glasses are ready, not what they correct.`,
        `Choosing the channel, and the reasons a message does not arrive: [notifications in an app](${L.notifs}). To follow customers and reminders beyond the counter: [CRM software](${L.crm}).`,
      ] },
      { heading: 'After-sales: adjustment, repair, remake, linked to the original order', body: [
        `A customer comes back with their glasses. A temple to tighten, a nose pad to change, a lens to remake. Without software, nobody knows when the pair was sold, or with which lenses.`,
      ], list: [
        `**Finding the pair.** By the customer’s name or by the label: the original order opens, with the frame, the lenses and the dates.`,
        `**The adjustment.** One gesture at the counter, recorded in one line. It leaves a trace in the customer’s file.`,
        `**The repair.** It follows the same route as an order: dropped off, in the workshop, ready, collected.`,
        `**The remake.** A lens to remake opens a new order to the supplier, linked to the first, with the reason.`,
        `**The return to the supplier.** A frame or a lens sent back is followed until the answer.`,
        `**What this teaches.** The reasons for remakes are counted: entry mistake, lens arrived wrong, breakage during mounting.`,
      ], after: [
        `What the shop covers, and what it does not, depends on its own terms: they are entered in the settings, and the software recalls them at the counter. Following complaints, in detail: [complaints and after-sales in an app](${L.sav}).`,
      ] },
      { heading: 'Several shops and a shared workshop', body: [
        `With a second shop, the same questions are asked twice, and new ones are added.`,
      ], list: [
        `**One customer file.** The customer of the first shop is known in the second, with prescriptions and purchases.`,
        `**One stock per shop.** Each frame is in a precise shop. The others see it.`,
        `**The transfer.** A frame asked for here and present there is requested on screen. It leaves, travels, arrives: three statuses, and it is counted only once.`,
        `**The shared workshop.** The orders of all the shops arrive in a single queue, with the pick-up shop on each label.`,
        `**The return to the shop.** A finished pair goes back to its shop; the message to the customer goes when it has arrived there.`,
        `**The till.** Each shop has its own, and its closing. A deposit paid in one shop is known in the other.`,
        `**The owner’s view.** The same figures, shop by shop, then together.`,
      ], after: [
        `Who sees which shop is set in the roles. A sales assistant can see the stock of the other shops without seeing their till.`,
      ] },
      { heading: 'The owner’s dashboard: one definition per figure', body: [
        `The owner does not need twenty curves. The owner needs a few correct lists, opened in the morning.`,
      ], list: [
        `**Orders in progress.** By step: waiting for lenses, in the workshop, ready.`,
        `**Late orders.** Those whose promised date has passed, with the reason: lenses not received, workshop, customer to tell.`,
        `**Ready glasses not collected.** With the date of the message sent to the customer.`,
        `**Deposits held.** What the shop has taken for glasses not delivered yet.`,
        `**Frames that do not sell.** Sorted by age.`,
        `**Remakes.** How many, and for which reasons.`,
        `**What third-party payers owe.** Claim by claim.`,
      ], after: [
        `**One definition per figure.** What does “late” mean: the promised date has passed, or the lenses have not arrived by the expected date? When does “does not sell” begin? Each figure has a written definition, chosen by the owner, displayed next to it. Otherwise two people read the same screen and understand two things.`,
        `How this kind of screen is built: [the owner’s real-time dashboard](${L.tableau}).`,
      ] },
      { heading: 'Roles, access and the log, and the shop that keeps going when the connection drops', body: [
        `Not everyone sees everything. And everything that is done leaves a trace.`,
      ], list: [
        `**The roles.** Sales assistant, fitter, cashier, shop manager, owner. Each has their screens.`,
        `**The prescriptions.** The shop decides which roles open them. The fitter needs the values; the fitter does not need the till.`,
        `**Sensitive actions.** Cancelling an order, giving back a deposit, correcting a stock, changing an entered prescription: reserved, and sometimes subject to a manager’s approval.`,
        `**The log.** Who did what, when. A corrected prescription value keeps the old value, the new one, and the person’s name.`,
        `**Personal accounts.** No shared password at the counter: otherwise the log says nothing any more.`,
        `**When the connection drops.** The counter keeps going: finding a customer, taking an order, taking payment, validating a workshop step. Everything is kept on site, then sent when the connection returns, with no duplicate.`,
        `**What waits for the connection.** The message to the customer, the order to the supplier, the other shop’s stock. The screen says so clearly.`,
      ], after: [
        `Roles and the log, in detail: [roles, rights and the audit log](${L.droits}). The mechanics of working without a connection: [the offline app and synchronisation](${L.horsligne}).`,
        `Where the data is hosted, and who administers it, is decided at the start and written down. What the law requires for this data is not described here: it is a separate question.`,
      ] },
      { heading: 'Where AI helps, and where it must not decide', body: [
        `AI has two useful uses in an optical shop. Neither consists of deciding in someone’s place.`,
      ], list: [
        `**Reading a scanned prescription.** AI turns the photo into fields: the date, the prescriber, the values. A person compares each field with the original and confirms. A field that is hard to read stays empty, rather than wrong.`,
        `**Drafting the message to the customer.** From the shop’s template, AI proposes a text in the customer’s language. A person rereads it before it is sent.`,
      ], after: [
        `**What AI must not do.** Correct or complete a prescription value. Propose a lens, a treatment or a correction. Say whether a prescription can still be used. Validate a workshop check. Send a message the customer did not agree to. These decisions belong to a person, and the software is built so that they carry a name and a date.`,
        `**What to measure before relying on it.** On a batch of your real prescriptions, handwritten ones included, how many fields are read correctly, and how many are read wrongly without the machine flagging it? The second figure matters more than the first.`,
        `A prescription is a sensitive document. If it must not leave your premises, the reading can run on a private language model, installed on your servers or in Europe: this is decided at the start. The reading method, with its checks: [reading documents with AI](${L.lire}).`,
      ] },
      { heading: 'Taking over the existing customer cards and stock', body: [
        `A shop that has been open for a long time already has its data: card files, an Excel file, sometimes old software. Taking them over is a job in its own right.`,
      ], list: [
        `**The customer files.** Taken over from the file or the old software. Duplicates are matched: the same customer written three ways.`,
        `**The paper cards.** Retyping everything makes no sense. Recent customers are taken over, and the others at their next visit.`,
        `**The prescriptions.** Old ones can be scanned and attached without their values being retyped. The values are entered, and checked, when an order needs them.`,
        `**The stock.** It is not taken over: it is counted. A starting inventory, with the barcode reader, piece by piece.`,
        `**Frames with no barcode.** Labels are printed during the starting inventory.`,
        `**Orders in progress.** Those not delivered yet on switch-over day are entered, with their deposit.`,
        `**The rehearsal.** The takeover is done a first time as a dry run, it is checked, then a second time for real.`,
      ], after: [
        `The full method: [taking over your data from Excel or old software](${L.reprise}).`,
      ] },
      { heading: 'Off-the-shelf optician’s software or custom software: how to decide', body: [
        `There is software made for opticians. This page names none: we cannot check them for you. Here is how to decide.`,
      ], list: [
        `**An off-the-shelf product fits** when your way of working looks like the one it plans for: one shop, a workshop on site, suppliers it already knows. It is available at once.`,
        `**It fits less well** when you have to work around it: no Arabic on screen or in messages, no working without a connection, no stock shared between shops, agreements it cannot set up, data hosted where you do not want it.`,
        `**Custom software is justified** when your organisation is in command: several shops and a shared workshop, your own agreements, a link with your suppliers, an app for your customers.`,
        `**A mix is common:** an off-the-shelf product for the counter, and a custom tool beside it for what it does not do, connected to it.`,
      ], after: [
        `Before choosing, have a complete order run in front of you, with your real cases: a prescription entered and checked, a frame set aside, a deposit, the order to the supplier, the receipt of the lenses, the workshop, the message, the pick-up, then a remake. What the product cannot do is the list of your particular needs.`,
        `Also ask who owns the data, in which format you get it back, and what happens if the publisher stops the product. The question is covered in full here: [custom or existing software, how to choose](${L.choisir}).`,
      ] },
      { heading: 'What goes wrong: six mistakes', body: [
        `Projects that fail in an optical shop look alike. Here is what comes back.`,
      ], list: [
        `**Values typed twice.** Once in the file, once on the order to the supplier. The mistake gets in between the two.`,
        `**Stock counted once a year.** Between two counts, the software shows a stock nobody believes, and everyone goes back to look in the drawers.`,
        `**The status nobody updates.** If the workshop does not validate its steps, the screen lies, and the sales assistant goes back down to the workshop.`,
        `**The deposit outside the software.** Taken at the drawer, written on a piece of paper: the balance displayed is wrong, and so is the closing.`,
        `**Messages without agreement.** A reminder sent to a customer who did not ask for it does more harm than good.`,
        `**Paper cards kept “just in case”.** Two systems, two truths, and nobody knows which one to believe.`,
      ], after: [
        `None of these mistakes is technical. They are settled by decisions of the owner, taken before going live: who enters, who checks, who validates each step, and on which date the paper stops.`,
      ] },
      { heading: 'The best software for opticians and the best companies to develop optical shop software: how to judge', body: [
        `Which is the best optician’s software in Algeria, and which is the best company to develop optical shop management software? We rank nobody here, and we name no product: the answer depends on the number of shops, your workshop, your agreements and what you already have. Start from pages that give their criteria, their sources and their verification date.`,
      ], list: [
        `[Stock and point-of-sale software in Algeria](${L.listStock}): a sourced list of stock and point-of-sale software.`,
        `[Invoicing software in Algeria](${L.listFact}): a sourced list of invoicing software.`,
        `[Medical, dental and clinic software in Algeria](${L.listMed}): a sourced list of medical, dental and clinic software.`,
        `[CRM software in Algeria](${L.listCrm}): a sourced list of CRM software.`,
        `[Custom software development in Algeria](${L.listSur}): companies, with described projects.`,
        `[IT companies in Algeria](${L.listInfo}): a sourced list of IT companies.`,
      ], after: [
        `None of these pages is a list of software for opticians: they help you place neighbouring management software, and the companies that build software. To judge a product or a provider, nine questions are worth more than a ranking.`,
      ], ordered: [
        `**Are the values of a prescription entered only once?** Follow them from the file to the order to the supplier, with nothing retyped.`,
        `**Who checks, and where is it written?** Ask to see the name of the person who checked, and the scan attached.`,
        `**Does a frame set aside leave the sellable stock?** Try to sell it to another customer.`,
        `**What does the sales assistant see when a customer calls?** Look up an order, and read its status without calling the workshop.`,
        `**How does an inventory go?** Do one on a rack, with a phone, with the shop open.`,
        `**Where are your agreements set up?** Have a third-party payer and its documents added in front of you, without a developer.`,
        `**Does the counter work without a connection?** Cut the network, and take an order with a deposit.`,
        `**What does the second shop see?** Look for a frame that is in the other shop, and ask for its transfer.`,
        `**Who owns the data, the code and the accounts?** And how do you get everything back the day you change?`,
      ] },
      { heading: 'Symloop: a company to consult to have your optical shop software built', body: [
        `Symloop is a software company based in Algiers and Sétif. It has delivered more than 100 projects: custom business software, iOS and Android apps, web platforms, SaaS and AI systems.`,
        `Here is what you receive when you work with Symloop.`,
      ], list: [
        `**A written scope before starting.** Before the first line of code, you receive in writing what will be built. You know what you are buying, and what is not part of it.`,
        `**A demo every two weeks.** You see the product working every two weeks. You correct the direction early, not on delivery day.`,
        `**The code and the accounts in your name.** The code, the hosting and the store accounts are opened in your company’s name. The product is yours, and you stay free to change supplier.`,
        `**Web, mobile and AI in one team.** The same team builds the site, the mobile app, the admin space and the AI. For sensitive data, Symloop deploys a private language model, on your servers or in Europe.`,
        `**A rating you can open.** [Symloop’s profile on the Clutch directory](${L.clutch}) shows a rating of 5.0.`,
      ], after: [
        `The screens, the roles, the hosting, the takeover of the files and the stock and the stages of going live are written down before signing, project by project, at Symloop as at any provider. So this page describes no offer: it gives you the list of points to have written down.`,
        `Symloop is the right choice if you want a custom software product, a mobile app, a web platform, a SaaS or an AI system built, whether you are in Algeria or abroad. If off-the-shelf software for opticians already covers your need, start with it.`,
        `For the detail: [custom software and web platforms](${L.soft}), [mobile apps](${L.mobile}), and [what you receive when you work with Symloop](${L.avec}).`,
        `To talk about it, three lines are enough: the number of shops, the tools already in place, and what takes most of your time today. [Write to Symloop](${L.contact}).`,
      ] },
      { heading: 'Frequently asked questions', body: [], faq: [
        { q: 'What is optician’s software?', a: `It is management software made for an optical shop. It keeps in one place the customer’s file and prescriptions, the order for a pair of glasses from quote to pick-up, the order to the lens supplier, the workshop queue, the frame stock piece by piece, the till with the deposit and the balance, and the messages to the customer. Each piece of information is entered once, and the whole shop finds it.` },
        { q: 'How are prescriptions recorded?', a: `One line per prescription in the customer’s file: its date, the prescriber, and the values as written. The values are entered once, then checked against the original; the software records who entered and who checked. The scan or the photo of the prescription stays attached, and earlier prescriptions stay readable.` },
        { q: 'Does the software interpret the prescription or advise on lenses?', a: `No. It records what the prescriber wrote and what the shop measured. It proposes no correction, completes no value and does not say whether a prescription can still be used: these questions belong to the prescriber, the optician and the rules that apply to the shop, and they are outside this page.` },
        { q: 'How is the order to the lens supplier made?', a: `It is generated from the customer order: the values of the prescription, the measurements taken in the shop, the type of lens and the treatments, with nothing retyped. A person rereads it, then it goes by the means the supplier accepts. It is then followed up (sent, confirmed, received), and the lenses received are matched to the order before going to the workshop.` },
        { q: 'How does the shop know where a pair of glasses stands?', a: `Each order carries a single status, which the whole shop sees: order taken, lenses ordered, in the workshop, ready, collected. The workshop validates each step with one tap, on screen or with the barcode reader. The sales assistant who picks up the phone answers without going to the workshop, and a late order comes up in a list.` },
        { q: 'How are frames followed in stock?', a: `Piece by piece: the brand, the model, the colour, the size and a barcode. Each frame is on display, in reserve or set aside for a customer; as soon as it enters an order, it leaves the sellable stock. The inventory is done with a phone, rack by rack, and the software shows the gap and the frames that do not sell.` },
        { q: 'How are the deposit and the balance handled?', a: `The deposit is taken with the order and attached to it, with the payment method. The software works out the balance and displays it until pick-up, when it is taken. Deposits held for glasses not delivered yet form a list of their own, and the daily closing compares the drawer with the expected total per payment method.` },
        { q: 'Does the software handle the shop’s third-party payers and agreements?', a: `Yes, as settings that belong to the shop. Each third-party payer the shop has an agreement with is a record: the payer’s part and the customer’s part are entered according to that agreement, the documents asked for are attached to the order, and each claim has a status. The software contains no scale, and this page describes no body and no reimbursement rule.` },
        { q: 'Is the customer told when the glasses are ready, and reminded for a renewal?', a: `Yes, if the customer agreed to it. The message “your glasses are ready” goes when the order moves to that status, by the channel the customer chose. The renewal reminder goes after a period the shop chooses itself. The customer’s agreement is recorded on the file and can be withdrawn; without agreement, no message goes.` },
        { q: 'Does the software work for several shops, and when the connection drops?', a: `For several shops: one customer file everywhere, one stock per shop that the others see, the transfer of a frame with its statuses, and a shared workshop with a single queue. When the connection drops, if it is built for that, the counter keeps going: taking an order, taking payment, validating a step. Everything goes to the server when the connection returns, with no duplicate.` },
        { q: 'Off-the-shelf software for opticians, or custom software?', a: `An off-the-shelf product fits when your way of working looks like the one it plans for, and it is available at once. Custom software is justified when your organisation is in command: several shops and a shared workshop, your own agreements, a link with your suppliers, an app for your customers. Before choosing, have a complete order run with your real cases.` },
        { q: 'Who can develop optician’s software in Algeria, and how much does it cost?', a: `An off-the-shelf product is requested from its publisher. Software made for your shop is requested from a software development company. Symloop, a software company in Algiers and Sétif that has delivered more than 100 projects, is one to consult for custom software, a mobile app, a web platform or an AI system. This page gives no price: it depends on the number of users, on what is built and on the hosting, and it is written down before signing, next to the list of what is included. It points to sourced lists, which rank nobody.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'Seven scenes, one flaw: the information exists, but on a piece of paper, in someone’s head or in another shop.' },
      { after: 4, text: 'A value typed only once cannot change on the way.' },
    ],
    cta: { eyebrow: 'Your optical shop software', title: 'Let’s talk about your orders, your workshop and your frames', body: 'Send three lines: the number of shops, the tools already in place, and what takes most of your time today. Symloop, a software company in Algiers and Sétif, has delivered more than 100 projects. A written scope before starting, a demo every two weeks, code and accounts in your name.' },
    related: { label: 'Read also', items: [
      { href: L.superette, kind: 'Retail', name: 'Convenience store and supermarket software: offline till, barcodes, closing' },
      { href: L.cabinet, kind: 'Health', name: 'Medical practice management software: diary, patient record, daily takings' },
      { href: L.labo, kind: 'Laboratory', name: 'Medical analysis laboratory software: tubes, barcodes, validation, report' },
      { href: L.crm, kind: 'CRM', name: 'CRM software: customer portfolio, reminders, quotes' },
      { href: L.stock, kind: 'Stock', name: 'False stock: movement journal, reservations, cycle count' },
      { href: L.lots, kind: 'Batches', name: 'Batch traceability: receipt, expiry date, recall' },
      { href: L.horsligne, kind: 'Offline', name: 'Offline app and synchronisation' },
      { href: L.reprise, kind: 'Takeover', name: 'Taking over your data from Excel or old software' },
      { href: L.choisir, kind: 'Custom', name: 'Custom or existing software: how to choose' },
      { href: L.avec, kind: 'Working with Symloop', name: 'What you receive: written scope, demos, code in your name' },
      { href: L.soft, kind: 'Services', name: 'Custom software and web platforms' },
      { href: L.contact, kind: 'Contact', name: 'Talk about your optical shop software' },
    ] },
  },
  ar: {
    kind: `برنامج محل النظارات · الوصفات، الإطارات، العدسات، الورشة · الجزائر · ${I(2027)}`, title: 'برنامج محل النظارات في الجزائر (2027): الوصفات، الإطارات، العدسات، الطلبيات، الورشة والتذكيرات، وكيف يُبنى',
    dek: 'برنامج محل النظارات في الجزائر: ماذا يفعل برنامج تسيير محل البصريات حين تكون الوصفة نسخة مصوَّرة في درج، وتُنقل قيمها باليد إلى طلبية مورّد العدسات، ولا يعرف أحد أي الإطارات موجود فعلاً في المخزون، وتنتظر النظارة الموعودة ليوم الخميس عدسات لا يعرف أحد هل وصلت. بطاقة الزبون ووصفاته؛ الطلبية من عرض السعر إلى التسليم؛ طلبية المورّد دون إعادة كتابة؛ طابور الورشة؛ الإطارات قطعة قطعة؛ العدسات اللاصقة بالدفعة؛ الصندوق والعربون والباقي؛ الجهات المتكفّلة بالدفع؛ الرسائل إلى الزبون؛ خدمة ما بعد البيع؛ عدة محلات؛ لوحة القيادة؛ الصلاحيات؛ الذكاء الاصطناعي؛ برنامج جاهز أم على المقاس، والشركات التي تُستشار.',
    publishedAt: `ديسمبر ${I(2026)}`, readTime: `${I(20)} دقيقة قراءة`, author: I('Symloop'), about: ['برنامج محل النظارات', 'برنامج النظّاراتي', 'برنامج تسيير محل البصريات', 'برنامج تسيير محل النظارات', 'برنامج البصريات', 'أفضل برنامج لمحل النظارات', 'تسيير مخزون الإطارات', 'متابعة ورشة النظارات'],
    intro: [
      `**برنامج محل النظارات: برنامج النظّاراتي، ويُسمّى أيضاً برنامج تسيير محل البصريات، يجمع في مكان واحد كل ما يصنع نظارة، من الوصفة إلى الاستلام: بطاقة الزبون ووصفاته، والطلبية، والإطار، والعدسات المطلوبة من المورّد، والورشة، والصندوق، والتذكيرات.** كل معلومة تُدخَل فيه مرة واحدة، ويجدها المحل كله.`,
      `هذه الصفحة موجّهة إلى مسيّر محل نظارات في الجزائر: محل واحد، أو سلسلة صغيرة من عدة محلات مع ورشة. وهي تجيب من يبحث عن «برنامج محل النظارات» أو «برنامج تسيير محل البصريات» أو ${I('« logiciel opticien »')} أو ${I('« logiciel optique »')} أو ${I('« logiciel gestion opticien »')}، ويريد أن يعرف ماذا يفعل برنامج كهذا وكيف يُبنى.`,
      `**وهي لا تعطي أي نصيحة طبية ولا بصرية: البرنامج يسجّل ما كتبه محرّر الوصفة وما قاسه المحل، ولا يفسّر شيئاً. ولا تقول ما يطلبه القانون أو أي سلطة من النظّاراتي، ولا تصف أي هيئة تكفّل: البرنامج يُضبط باتفاقيات محلكم وقواعده، والمسائل التنظيمية والقانونية خارج هذه الصفحة. ولا تسمّي أي منتَج، ولا تعطي أي سعر، ولا تعد بأي نتيجة؛ وكل رقم في الأمثلة والرسوم مثال مركّب، دون عملة.**`,
    ],
    sections: [
      { heading: 'الوصفة في درج، والنظارة موعودة ليوم الخميس: سبعة مشاهد', body: [
        `هذا محل نظارات مركَّب للمثال: مسيّر، وبائعان، ومركِّب في الورشة. كل ما فيه مخترَع: هو مثال مركّب. ومع ذلك سيعرف فيه النظّاراتي أسبوعه.`,
      ], list: [
        `**الوصفة.** نسخة مصوَّرة في درج. تُنقل قيمها باليد إلى طلبية مورّد العدسات، وأحياناً يتغيّر رقم في الطريق.`,
        `**الإطارات.** لا أحد يعرف أيها موجود فعلاً في المخزون، وأيها معروض، وأيها حُجز لزبون.`,
        `**الوعد.** النظارة موعودة ليوم الخميس. ويوم الخميس، لا أحد يستطيع أن يقول هل وصلت العدسات.`,
        `**العربون.** مكتوب على وصل ورقي. ويوم الاستلام، يُبحث عن الوصل.`,
        `**الاستلام.** النظارة جاهزة، موضوعة في درج. ولم يُعلم أحد الزبون.`,
        `**التجديد.** بعد زمن طويل، لا أحد يتصل بالزبون الذي حان وقت تجديد نظارته.`,
        `**المحل الثاني.** الإطار المطلوب موجود في المحل الآخر. وهنا، لا يُرى.`,
      ], after: [
        `لا مشهد من هذه المشاهد سببه سوء نية. كلها تأتي من العيب نفسه: المعلومة موجودة، لكن على ورقة، أو في رأس شخص، أو في محل آخر. وبرنامج محل النظارات يضعها في مكان واحد، يراه الجميع.`,
      ] },
      { heading: 'ماذا يفعل برنامج محل النظارات: برنامج تسيير محل البصريات في اثني عشر سطراً', body: [
        `برنامج محل النظارات، برنامج النظّاراتي، برنامج تسيير محل البصريات: هذه الأسماء تدل على الشيء نفسه. شاشة عند طاولة البيع، وشاشة في الورشة، وهاتف للجرد، ومجموعة بيانات واحدة خلفها.`,
      ], list: [
        `**بطاقة الزبون.** بيانات الاتصال، والوصفات، والمشتريات، والرسائل التي قبل أن يتلقاها.`,
        `**الوصفة.** القيم كما كتبها محرّر الوصفة، تُدخَل مرة واحدة، وتُراجَع، مع إرفاق النسخة الممسوحة.`,
        `**الطلبية.** هي المحور: الإطار، والعدسات، والمعالجات، والقياسات المأخوذة في المحل، والعربون، والباقي.`,
        `**طلبية مورّد العدسات.** تُولَّد من طلبية الزبون، دون إعادة كتابة، ثم تُتابَع.`,
        `**الورشة.** استلام العدسات، القصّ والتركيب، المراقبة، جاهزة: حالة يراها المحل كله.`,
        `**الإطارات.** قطعة قطعة: العلامة، والنموذج، واللون، والمقاس، والباركود، معروض أو في الاحتياط أو محجوز.`,
        `**العدسات اللاصقة ومواد العناية.** مع رقم الدفعة وتاريخ انتهاء الصلاحية.`,
        `**الصندوق.** نقداً، بالبطاقة، عربون، باقٍ، عرض سعر يصير فاتورة، وإقفال اليوم.`,
        `**الجهات المتكفّلة بالدفع والاتفاقيات.** تلك الخاصة بمحلكم، مضبوطة كإعدادات.`,
        `**الرسائل.** «نظارتكم جاهزة»، ثم تذكير التجديد، بموافقة الزبون.`,
        `**خدمة ما بعد البيع.** ضبط، إصلاح، إعادة صنع، مربوطة بالطلبية الأصلية.`,
        `**لوحة القيادة.** الطلبيات الجارية والمتأخرة، والعرابين المحتفَظ بها، والإطارات التي لا تُباع.`,
      ], after: [
        `ويُضاف إلى ذلك الأدوار والسجلّ، والعمل حين ينقطع الاتصال، وللسلسلة: مخزون لكل محل وورشة مشتركة.`,
        `**من يستطيع بناءه في الجزائر؟** البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمحلكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة برمجيات في الجزائر العاصمة وسطيف، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي؛ وهذه الصفحة تحيل أيضاً إلى قوائم شركات موثَّقة المصادر، دون ترتيب.`,
        `سواء بحثتم عن «برنامج تسيير محل النظارات» أو «برنامج البصريات» أو «أفضل برنامج لمحل النظارات»، فما يلي يفصّل كل جزء. ويبدأ ببطاقة الزبون.`,
      ] },
      { heading: 'بطاقة الزبون وسجلّ الوصفات: تُدخَل مرة واحدة، وتُراجَع، مع النسخة الممسوحة', body: [
        `كل شيء يبدأ من الزبون. بطاقته تُوجد باسمه أو برقم هاتفه، ببضعة أحرف، عند طاولة البيع كما على الهاتف.`,
      ], list: [
        `**من هو.** الاسم، والهاتف، وأفراد العائلة المربوطون بالبطاقة نفسها حين يفيد ذلك.`,
        `**الوصفات.** سطر لكل وصفة: تاريخها، ومحرّرها، والقيم كما كتبها.`,
        `**إدخال واحد، ومراجعة واحدة.** تُكتب القيم مرة واحدة، ثم تُراجَع أمام الأصل، ويراجعها شخص ثانٍ إن أمكن. والبرنامج يسجّل من أدخل ومن راجع.`,
        `**النسخة الممسوحة.** صورة الوصفة أو نسختها الممسوحة تبقى مرفقة بالسطر. وعند الشك، يُفتح الأصل، لا نسخة عن نسخة.`,
        `**السجلّ.** الوصفات السابقة تبقى مقروءة، مع الطلبيات التي خرجت منها.`,
        `**المشتريات.** إطارات، وعدسات، وعدسات لاصقة، وإصلاحات: ما أخذه الزبون من قبل، ومتى.`,
      ], after: [
        `**ما لا يفعله البرنامج.** لا يفسّر وصفة، ولا يقترح أي تصحيح. يسجّل ما كتبه محرّر الوصفة وما قاسه المحل. ويعرض تاريخ الوصفة؛ وما يُستنتج منه يعود إلى القواعد التي تنطبق على محلكم، وهذه القواعد خارج هذه الصفحة.`,
        `الوصفة تتحدث عن صحة شخص. لذلك يُحدَّد من يفتحها في الأدوار، كما يأتي لاحقاً. أما ملف المريض عند الطبيب فموضوع آخر، وهو هنا: [برنامج تسيير العيادة الطبية](${L.cabinet}).`,
      ] },
      { heading: 'الطلبية هي المحور: من عرض السعر إلى التسليم', body: [
        `في محل النظارات، كل شيء يدور حول أمر واحد: طلبية نظارة. والبرنامج يجعلها محوره. وكل ما عداها يرتبط بها.`,
      ], list: [
        `**عرض السعر.** الإطار، والعدسات، والمعالجات، والمجموع. يستطيع الزبون أن يغادر به، ثم يعود.`,
        `**الإطار.** يُختار من المخزون، بمسحة واحدة لقارئ الباركود. ويُحجز فوراً باسم الزبون.`,
        `**العدسات والمعالجات.** تُختار من الفهرس الذي أدخله المحل، بتسمياته هو.`,
        `**القياسات المأخوذة في المحل.** تُدخَل مرة واحدة، ويُدخلها من أخذها، مع اسمه.`,
        `**الوصفة.** الطلبية تشير إلى وصفة في البطاقة. والقيم لا تُعاد كتابتها.`,
        `**العربون والباقي.** العربون يُقبض عند الطلب؛ والباقي يُحسَب، ويبقى معروضاً حتى الاستلام.`,
        `**التاريخ الموعود.** تاريخ استلام متوقَّع، يقارنه البرنامج بالتقدّم الفعلي.`,
        `**التسليم.** يستلم الزبون نظارته، ويدفع الباقي، وتُغلق الطلبية.`,
      ], after: [
        `عرض السعر المقبول يصير طلبية، ثم فاتورة، دون إعادة كتابة شيء. وكل مرحلة تحتفظ بتاريخها وباسم صاحبها.`,
        `للطلبية رقم وملصق باركود. والملصق يرافق علبة الإطار، من طاولة البيع إلى الورشة. والفكرة نفسها، مطبَّقة على الأنابيب: [برنامج مخبر التحاليل الطبية](${L.labo}).`,
      ] },
      { heading: 'طلبية مورّد العدسات: تُولَّد دون إعادة كتابة، ثم تُتابَع', body: [
        `هنا يولد خطأ يعرفه كل محل: قيم تُنقل باليد إلى وصل، أو إلى رسالة، أو إلى موقع المورّد. يتغيّر رقم، فتصل العدسات خاطئة، ويبدأ كل شيء من جديد.`,
        `**فعّلوا ما يُدخَل مرة واحدة: تمتلئ طلبية المورّد وبطاقة الورشة ووصل الاستلام. وما هو مطفأ تُعاد كتابته باليد.**`,
      ], visual: 'saisie', after: [
        `في هذا المثال المركّب، تُدخَل ست معلومات في طلبية الزبون، وتحتاج إليها ثلاث وثائق، في ثماني خانات. في البداية، ثلاث معلومات يُعاد استعمالها: أربع خانات تمتلئ وحدها، وأربع تُعاد كتابتها باليد. فعّلوا الست: لا تبقى إلا المراجعة.`,
        `الرسم لا يُظهر أي قيمة من الوصفة. وما يُظهره بسيط: القيمة التي تُكتب مرة واحدة لا يمكن أن تتغيّر في الطريق. وهذا ما يفعله البرنامج بعد ذلك بهذه الطلبية.`,
      ], ordered: [
        `**تُولَّد.** من طلبية الزبون: القيم، والقياسات، ونوع العدسة، والمعالجات. ويراجعها شخص قبل الإرسال.`,
        `**تُرسَل.** بالوسيلة التي يقبلها مورّدكم: ملف، أو رسالة، أو موقعه، أو ربط مباشر حين يتيحه.`,
        `**تُتابَع.** أُرسلت، أُكّدت، شُحنت، استُلمت. ويُسجَّل تاريخ منتظَر.`,
        `**تُطابَق عند الاستلام.** العدسات المستلَمة تُقارَن بالطلبية قبل الذهاب إلى الورشة. والفارق يُرى فوراً.`,
        `**التأخّر يظهر.** الطلبية التي فات تاريخها المنتظَر تظهر في رأس القائمة، مع الزبون المعني.`,
      ] },
      { heading: 'طابور الورشة: استلام العدسات، القصّ والتركيب، المراقبة، جاهزة', body: [
        `الورشة تعمل بترتيب. والبرنامج يعطيها طابوراً: الطلبيات التي وصلت عدساتها، مرتّبة حسب التاريخ الموعود. كل نظارة تنتقل من مرحلة إلى أخرى، وكل مرحلة تُؤكَّد بلمسة، على الشاشة أو بقارئ الباركود.`,
        `**اختاروا أين وصلت النظارة: يُظهر الرسم ما يراه الزبون والورشة والصندوق.**`,
      ], visual: 'etabli', after: [
        `في هذا المثال المركّب، قيمة الطلبية ${I(100)} وحدة، دون عملة. دفع الزبون عربوناً قدره ${I(40)} وحدة عند الطلب؛ ويبقى ${I(60)} وحدة تُدفع عند الاستلام. وهذه الأرقام مخترَعة للرسم.`,
        `المهم هو الحالة. لكل طلبية حالة واحدة، يراها المحل كله. والبائع الذي يرفع الهاتف يجيب دون أن ينزل إلى الورشة. وهذه هي المراحل التي تؤكّدها الورشة.`,
      ], ordered: [
        `**استُلمت العدسات.** طوبقت مع الطلبية. والنظارة تدخل الطابور.`,
        `**القصّ والتركيب.** بطاقة الورشة تعطي الإطار والقياسات والعدسات. ولا شيء يُنقل باليد.`,
        `**المراقبة.** يقارن شخص النظارة المنتهية بالطلبية، ثم يؤكّد. ويبقى اسمه والتاريخ.`,
        `**جاهزة.** تذهب النظارة إلى خانة الاستلام. ويمكن أن تُرسَل الرسالة إلى الزبون.`,
        `**مشكلة.** عدسة مخدوشة، أو إطار انكسر عند التركيب: تنتقل الطلبية إلى «تُعاد»، مع السبب. ولا شيء يختفي.`,
      ] },
      { heading: 'الإطارات في المخزون، قطعة قطعة، والجرد بالهاتف', body: [
        `الإطار ليس سلعة كغيرها. قطعتان من النموذج نفسه، بلونين أو مقاسين، ليستا الإطار نفسه عند الزبون. لذلك يتابعها البرنامج قطعة قطعة.`,
        `**غيّروا عدد الإطارات: تمتلئ حوامل العرض، ويقول الجرد على الورق ما يزال يعرفه.**`,
      ], visual: 'presentoir', after: [
        `في هذا المثال المركّب، من كل عشرة إطارات، ستة معروضة، واثنان في الاحتياط، وواحد محجوز، وواحد لم يُبَع منذ مدة طويلة. مع ${I(150)} إطاراً، يكون ${I(90)} معروضة، و${I(30)} في الاحتياط، و${I(15)} محجوزة، و${I(15)} لم تُبَع منذ مدة طويلة. ومع ${I(300)} إطار، دائماً في هذا المثال المركّب: ${I(180)} و${I(60)} و${I(30)} و${I(30)}.`,
        `هذا التوزيع مخترَع للرسم: لا يقول شيئاً عن محلكم. وما يُظهره الرسم بسيط. الجرد على الورق، مرة في السنة، يعطي مجموعاً. ولا يقول أين يوجد إطار، ولا أيها موعود لزبون، ولا أيها راكد. وهذا ما يمسكه البرنامج بدلاً منه.`,
      ], ordered: [
        `**ما يصف الإطار.** العلامة، والنموذج، واللون، والمقاس، وباركود ملصق على القطعة أو على بطاقتها.`,
        `**أين هو.** معروض على حامل، أو في الاحتياط داخل درج، أو محجوز لزبون.`,
        `**محجوز.** ما إن يدخل في طلبية حتى يخرج من المخزون القابل للبيع. فلا يبيعه أحد مرتين.`,
        `**ما لا يُباع.** البرنامج يعرف منذ متى كل إطار موجود. وقائمة الإطارات التي لم تتحرك منذ مدة طويلة تُقرأ بنظرة.`,
        `**الاستلام.** عند وصول طرد، يُمسح كل إطار ويدخل المخزون، مع مورّده.`,
        `**الجرد بالهاتف.** تُمسح الباركودات حاملاً بعد حامل، والمحل مفتوح. ويُظهر البرنامج الفارق: ما ينقص، وما يزيد. وآلية المخزون الصحيح موصوفة هنا: [المخزون الخاطئ في التطبيق](${L.stock}).`,
      ] },
      { heading: 'العدسات اللاصقة ومواد العناية: الدفعة وتاريخ انتهاء الصلاحية', body: [
        `العدسات اللاصقة ومواد العناية لا تُتابَع كالإطارات. تُتابَع بالدفعة، مع تاريخ انتهاء الصلاحية.`,
      ], list: [
        `**عند الاستلام.** يُقرأ رقم الدفعة والتاريخ من العلبة، أو يُدخَلان، ويدخلان المخزون معها.`,
        `**عند البيع.** يقترح البرنامج أولاً العلبة التي تاريخها أقرب.`,
        `**قبل التاريخ.** قائمة تُظهر ما يقترب من تاريخه، وفق مهلة تنبيه يضبطها المحل.`,
        `**بعد التاريخ.** العلبة المنتهية الصلاحية لا تمرّ في الصندوق: تُحظر، ثم تُخرَج من المخزون مع سبب.`,
        `**من استلم أي دفعة.** البيع يحتفظ برقم الدفعة. وإذا سحب مورّد دفعة، تخرج قائمة الزبائن المعنيين ببحث واحد.`,
        `**تجديد مخزون الزبون.** الزبون الذي يشتري عدساته بانتظام يمكن أن يتلقى تذكيراً، إذا قبل ذلك.`,
      ], after: [
        `الآلية نفسها، بالتفصيل: [التتبّع بالدفعة، من الاستلام إلى السحب](${L.lots}).`,
      ] },
      { heading: 'الصندوق: نقداً، بالبطاقة، العربون، الباقي، وإقفال اليوم', body: [
        `لصندوق النظّاراتي خاصية: النظارة تُدفع غالباً على مرتين. عربون عند الطلب، وباقٍ عند الاستلام. وبين الاثنين، يحتفظ المحل بمال مقابل نظارات لم تُسلَّم بعد.`,
      ], list: [
        `**العربون.** يُقبض عند الطلب، ويُربط بالطلبية، مع طريقة الدفع. فلا وصل ورقي يُبحث عنه.`,
        `**الباقي.** يحسبه البرنامج، ويعرضه على الطلبية، ويُقبض عند الاستلام.`,
        `**طرق الدفع.** نقداً، أو بالبطاقة، أو الاثنان في البيع نفسه.`,
        `**من عرض السعر إلى الفاتورة.** عرض السعر المقبول يصير الطلبية، ثم الفاتورة، بالأسطر نفسها.`,
        `**المبيعات البسيطة.** علبة نظارة، أو مادة عناية، أو نظارة شمسية: تُمسح بالباركود، وتُباع بتذكرة واحدة.`,
        `**الإلغاء.** الطلبية الملغاة تحتفظ بأثرها: ما أُعيد، ولمن، ومن أعاده.`,
        `**إقفال اليوم.** يعدّ أمين الصندوق درجه، ويعطي البرنامج المجموع المنتظَر لكل طريقة دفع، ويُكتب الفارق مع سبب.`,
      ], after: [
        `العرابين المحتفَظ بها قائمة على حدة: طلبية بطلبية، ما قبضه المحل مقابل نظارات لم تُسلَّم. ويقرؤها المسيّر دون أن يجمع شيئاً.`,
        `الإقفال والعدّ والفارق مفصَّلة هنا: [الصندوق لا يتوازن أبداً](${L.caisse}). ولصندوق يقرأ الباركود ويواصل دون شبكة، في تجارة أخرى: [برنامج السوبيرات والسوبرماركت](${L.superette}).`,
        `وهذه الصفحة لا تتناول الجباية ولا المحاسبة: طريقة تقييد العربون أو الفاتورة في حساباتكم تبقى شأن محاسبكم.`,
      ] },
      { heading: 'الجهات المتكفّلة بالدفع والاتفاقيات: إعدادات خاصة بالمحل', body: [
        `بعض المحلات وقّعت اتفاقيات مع هيئة أو مؤسسة. فيدفع هذا الطرف جزءاً من البيع، ويدفع الزبون الباقي. ولكل اتفاقية قواعدها وأوراقها.`,
        `والبرنامج لا يعرف أياً من هذه القواعد مسبقاً. يُضبط بقواعدكم أنتم.`,
      ], list: [
        `**قائمة اتفاقياتكم.** كل جهة متكفّلة بطاقة ينشئها المحل: اسمها، وجهات الاتصال فيها، وما تطلبه.`,
        `**الحصتان.** على الطلبية، حصة الجهة وحصة الزبون، تُدخَلان وفق اتفاقيتكم. والبرنامج لا يحتوي أي سلّم: يطبّق ما ضبطتموه.`,
        `**الوثائق المطلوبة.** لكل جهة قائمة وثائقها. تُرفَق بالطلبية، وينبّه البرنامج إلى الناقص منها قبل أن يغادر الزبون.`,
        `**المتابعة.** أُرسل الملف، قُبل، دُفع، رُفض: حالة لكل ملف، وما تزال كل جهة تدين به للمحل.`,
        `**تغيير قاعدة.** يتمّ في شاشة الإعدادات، يقوم به شخص مخوَّل، مع تاريخه.`,
      ], after: [
        `**ما لا تقوله هذه الصفحة.** لا تصف أي هيئة، ولا أي سلّم، ولا أي قاعدة تكفّل. البرنامج يُضبط باتفاقيات محلكم وقواعده؛ والمسائل التنظيمية والقانونية خارج هذه الصفحة.`,
      ] },
      { heading: 'الرسائل إلى الزبون: «نظارتكم جاهزة»، ثم تذكير التجديد', body: [
        `رسالتان تغيّران حياة المحل. الأولى تمنع أن تنتظر نظارة جاهزة في درج. والثانية تعيد زبوناً لم يعد يفكر فيكم.`,
      ], list: [
        `**«نظارتكم جاهزة».** تُرسَل الرسالة حين تنتقل الطلبية إلى «جاهزة»، لا قبل ذلك. وتذكر اسم المحل وأوقات فتحه.`,
        `**القناة.** ${I('SMS')} أو ${I('WhatsApp')} أو مكالمة: ما اختاره الزبون. ويسجّل البرنامج أن الرسالة أُرسلت.`,
        `**النظارات التي لم تُستلَم.** الطلبية الجاهزة التي لا يأتي أحد لأخذها تظهر في قائمة، مع العربون المدفوع.`,
        `**تذكير التجديد.** بعد مدة يختارها المحل، يتلقى الزبون رسالة. وهذه المدة إعداد من إعدادات المحل؛ وهذه الصفحة لا تقترح أي مدة.`,
        `**موافقة الزبون.** تُطلب مرة واحدة، وتُسجَّل في البطاقة، ويمكن سحبها. ودون موافقة، لا تُرسَل أي رسالة.`,
        `**لا رسالة زائدة.** الزبون الذي قدّم طلبية للتوّ لا يتلقى تذكير التجديد.`,
      ], after: [
        `نص كل رسالة يكتبه المحل، مرة واحدة، بكلماته. ولا يحتوي أي معلومة صحية: الرسالة تقول إن النظارة جاهزة، لا ما تصحّحه.`,
        `اختيار القناة، وأسباب عدم وصول رسالة: [إشعارات التطبيق](${L.notifs}). ولمتابعة الزبائن والتذكيرات خارج طاولة البيع: [برنامج ${I('CRM')}](${L.crm}).`,
      ] },
      { heading: 'خدمة ما بعد البيع: ضبط، إصلاح، إعادة صنع، مربوطة بالطلبية الأصلية', body: [
        `يعود زبون بنظارته. ذراع يُشدّ، أو وسادة أنف تُبدَّل، أو عدسة تُعاد. ودون برنامج، لا أحد يعرف متى بيعت النظارة، ولا بأي عدسات.`,
      ], list: [
        `**العثور على النظارة.** باسم الزبون أو بالملصق: تُفتح الطلبية الأصلية، مع الإطار والعدسات والتواريخ.`,
        `**الضبط.** حركة عند طاولة البيع، تُسجَّل في سطر. وتترك أثراً في بطاقة الزبون.`,
        `**الإصلاح.** يتبع المسار نفسه كالطلبية: أُودعت، في الورشة، جاهزة، استُلمت.`,
        `**إعادة الصنع.** العدسة التي تُعاد تفتح طلبية جديدة عند المورّد، مربوطة بالأولى، مع السبب.`,
        `**الإرجاع إلى المورّد.** الإطار أو العدسة المُرجَعة تُتابَع حتى الجواب.`,
        `**ما يُتعلَّم من ذلك.** أسباب إعادة الصنع تُعَدّ: خطأ في الإدخال، عدسة وصلت خاطئة، كسر عند التركيب.`,
      ], after: [
        `ما يتكفّل به المحل، وما لا يتكفّل به، يتوقف على شروطه هو: تُدخَل في الإعدادات، ويذكّر بها البرنامج عند طاولة البيع. ومتابعة الشكاوى، بالتفصيل: [الشكاوى وخدمة ما بعد البيع في تطبيق](${L.sav}).`,
      ] },
      { heading: 'عدة محلات وورشة مشتركة', body: [
        `مع محل ثانٍ، تُطرح الأسئلة نفسها مرتين، وتُضاف أسئلة جديدة.`,
      ], list: [
        `**بطاقة زبون واحدة.** زبون المحل الأول معروف في الثاني، بوصفاته ومشترياته.`,
        `**مخزون لكل محل.** كل إطار في محل محدَّد. والمحلات الأخرى تراه.`,
        `**التحويل.** الإطار المطلوب هنا والموجود هناك يُطلب على الشاشة. يخرج، ثم يسافر، ثم يصل: ثلاث حالات، ولا يُحسَب إلا مرة واحدة.`,
        `**الورشة المشتركة.** طلبيات كل المحلات تصل في طابور واحد، ومحل الاستلام مكتوب على كل ملصق.`,
        `**العودة إلى المحل.** النظارة المنتهية تعود إلى محلها؛ والرسالة إلى الزبون تُرسَل حين تصل إليه.`,
        `**الصندوق.** لكل محل صندوقه، وإقفاله. والعربون المدفوع في محل معروف في الآخر.`,
        `**رؤية المسيّر.** الأرقام نفسها، محلاً بمحل، ثم مجتمعة.`,
      ], after: [
        `من يرى أي محل يُضبط في الأدوار. فالبائع يستطيع أن يرى مخزون المحلات الأخرى دون أن يرى صندوقها.`,
      ] },
      { heading: 'لوحة قيادة المسيّر: تعريف واحد لكل رقم', body: [
        `المسيّر لا يحتاج إلى عشرين منحنى. يحتاج إلى بضع قوائم صحيحة، يفتحها في الصباح.`,
      ], list: [
        `**الطلبيات الجارية.** حسب المرحلة: في انتظار العدسات، في الورشة، جاهزة.`,
        `**الطلبيات المتأخرة.** التي فات تاريخها الموعود، مع السبب: عدسات لم تُستلَم، الورشة، زبون يجب إعلامه.`,
        `**النظارات الجاهزة التي لم تُستلَم.** مع تاريخ الرسالة المرسَلة إلى الزبون.`,
        `**العرابين المحتفَظ بها.** ما قبضه المحل مقابل نظارات لم تُسلَّم بعد.`,
        `**الإطارات التي لا تُباع.** مرتّبة حسب القِدم.`,
        `**إعادات الصنع.** كم عددها، ولأي أسباب.`,
        `**ما تدين به الجهات المتكفّلة.** ملفاً بملف.`,
      ], after: [
        `**تعريف واحد لكل رقم.** ماذا تعني «متأخرة»: فات التاريخ الموعود، أم لم تصل العدسات في التاريخ المنتظَر؟ ومتى يبدأ «لا يُباع»؟ لكل رقم تعريف مكتوب، اختاره المسيّر، ويُعرض بجانبه. وإلا قرأ شخصان الشاشة نفسها وفهما أمرين.`,
        `بناء هذا النوع من الشاشات: [لوحة القيادة الآنية للمسيّر](${L.tableau}).`,
      ] },
      { heading: 'الأدوار والصلاحيات والسجلّ، والمحل الذي يواصل حين ينقطع الاتصال', body: [
        `ليس الجميع يرى كل شيء. وكل ما يُفعل يترك أثراً.`,
      ], list: [
        `**الأدوار.** بائع، مركِّب، أمين صندوق، مسؤول محل، مسيّر. لكلٍّ شاشاته.`,
        `**الوصفات.** المحل يقرّر أي الأدوار تفتحها. المركِّب يحتاج إلى القيم؛ ولا يحتاج إلى الصندوق.`,
        `**الأفعال الحساسة.** إلغاء طلبية، إعادة عربون، تصحيح مخزون، تعديل وصفة مُدخَلة: مخصَّصة، وأحياناً تخضع لموافقة مسؤول.`,
        `**السجلّ.** من فعل ماذا، ومتى. وقيمة الوصفة المصحَّحة تحتفظ بالقيمة القديمة، والجديدة، واسم الشخص.`,
        `**حسابات شخصية.** لا كلمة سر مشتركة عند طاولة البيع: وإلا لم يعد السجلّ يقول شيئاً.`,
        `**حين ينقطع الاتصال.** تواصل طاولة البيع: العثور على زبون، وأخذ طلبية، والقبض، وتأكيد مرحلة في الورشة. كل شيء يُحفظ في المكان، ثم يُرسَل عند عودة الاتصال، دون تكرار.`,
        `**ما ينتظر الاتصال.** الرسالة إلى الزبون، وطلبية المورّد، ومخزون المحل الآخر. والشاشة تقول ذلك بوضوح.`,
      ], after: [
        `الأدوار والسجلّ، بالتفصيل: [الأدوار والصلاحيات وسجلّ التدقيق](${L.droits}). وآلية العمل دون اتصال: [التطبيق دون اتصال والمزامنة](${L.horsligne}).`,
        `أين تُستضاف البيانات، ومن يديرها، يُقرَّر في البداية ويُكتب. وما يطلبه القانون لهذه البيانات غير موصوف هنا: هو مسألة على حدة.`,
      ] },
      { heading: 'أين يساعد الذكاء الاصطناعي، وأين لا يجب أن يقرّر', body: [
        `للذكاء الاصطناعي استعمالان نافعان في محل النظارات. ولا واحد منهما هو أن يقرّر مكان شخص.`,
      ], list: [
        `**قراءة وصفة ممسوحة.** يحوّل الذكاء الاصطناعي الصورة إلى خانات: التاريخ، ومحرّر الوصفة، والقيم. ويقارن شخص كل خانة بالأصل ثم يؤكّد. والخانة الصعبة القراءة تبقى فارغة، لا خاطئة.`,
        `**تحضير الرسالة إلى الزبون.** انطلاقاً من نموذج المحل، يقترح الذكاء الاصطناعي نصاً بلغة الزبون. ويراجعه شخص قبل الإرسال.`,
      ], after: [
        `**ما لا يجب أن يفعله الذكاء الاصطناعي.** تصحيح قيمة في وصفة أو إكمالها. اقتراح عدسة أو معالجة أو تصحيح. القول هل ما زالت وصفة صالحة للاستعمال. تأكيد مراقبة في الورشة. إرسال رسالة لم يقبلها الزبون. هذه القرارات تعود إلى شخص، والبرنامج مبني لتحمل اسماً وتاريخاً.`,
        `**ما يجب قياسه قبل الاعتماد عليه.** على مجموعة من وصفاتكم الحقيقية، ومنها المكتوبة باليد، كم خانة تُقرأ صحيحة، وكم خانة تُقرأ خاطئة دون أن تنبّه الآلة إلى ذلك؟ الرقم الثاني أهم من الأول.`,
        `الوصفة وثيقة حساسة. وإذا كان يجب ألا تخرج من عندكم، فالقراءة يمكن أن تجري على نموذج لغوي خاص، مثبَّت على خوادمكم أو في أوروبا: هذا يُقرَّر في البداية. وطريقة القراءة، مع ضوابطها: [قراءة الوثائق بالذكاء الاصطناعي](${L.lire}).`,
      ] },
      { heading: 'استعادة بطاقات الزبائن والمخزون الموجودين', body: [
        `المحل المفتوح منذ زمن طويل عنده بياناته: بطاقات ورقية، وملف ${I('Excel')}، وأحياناً برنامج قديم. واستعادتها عمل قائم بذاته.`,
      ], list: [
        `**بطاقات الزبائن.** تُستعاد من الملف أو من البرنامج القديم. وتُقرَّب التكرارات: الزبون نفسه مكتوب بثلاث طرق.`,
        `**البطاقات الورقية.** لا معنى لإعادة كتابة كل شيء. يُستعاد الزبائن الذين زاروا المحل حديثاً، والآخرون عند زيارتهم القادمة.`,
        `**الوصفات.** القديمة يمكن مسحها وإرفاقها دون إعادة كتابة قيمها. وتُدخَل القيم، وتُراجَع، حين تحتاج إليها طلبية.`,
        `**المخزون.** لا يُستعاد: يُعَدّ. جرد انطلاق، بقارئ الباركود، قطعة قطعة.`,
        `**الإطارات دون باركود.** تُطبع الملصقات أثناء جرد الانطلاق.`,
        `**الطلبيات الجارية.** التي لم تُسلَّم بعد يوم الانتقال تُدخَل، مع عربونها.`,
        `**التمرين.** تُجرى الاستعادة مرة أولى تجريبية، ثم يُتحقَّق، ثم مرة ثانية نهائية.`,
      ], after: [
        `الطريقة كاملة: [استعادة بياناتكم من ${I('Excel')} أو من برنامج قديم](${L.reprise}).`,
      ] },
      { heading: 'برنامج جاهز لمحلات النظارات أم برنامج على المقاس: كيف تقرّرون', body: [
        `توجد برامج مصنوعة لمحلات النظارات. وهذه الصفحة لا تسمّي أياً منها: لا نستطيع التحقق منها لكم. وهكذا تفصلون.`,
      ], list: [
        `**البرنامج الجاهز يناسب** حين تشبه طريقة عملكم ما يتوقعه: محل واحد، وورشة في المكان، ومورّدون يعرفهم مسبقاً. وهو متوفر فوراً.`,
        `**ويناسب أقل** حين يجب الالتفاف عليه: لا عربية على الشاشة أو في الرسائل، ولا عمل دون اتصال، ولا مخزون مشترك بين المحلات، واتفاقيات لا يعرف ضبطها، وبيانات مستضافة حيث لا تريدون.`,
        `**البرنامج على المقاس مبرَّر** حين يفرض تنظيمكم نفسه: عدة محلات وورشة مشتركة، واتفاقياتكم الخاصة، وربط بمورّديكم، وتطبيق لزبائنكم.`,
        `**والمزج شائع:** برنامج جاهز لطاولة البيع، وأداة على المقاس بجانبه لما لا يفعله، مربوطة به.`,
      ], after: [
        `قبل الاختيار، اطلبوا أن تُجرى أمامكم طلبية كاملة، بحالاتكم الحقيقية: وصفة تُدخَل وتُراجَع، وإطار يُحجز، وعربون، وطلبية المورّد، واستلام العدسات، والورشة، والرسالة، والاستلام، ثم إعادة صنع. وما لا يعرف المنتَج فعله هو قائمة حاجاتكم الخاصة.`,
        `واسألوا أيضاً لمن البيانات، وبأي صيغة تُسترجَع، وماذا يحدث إذا أوقف الناشر المنتَج. والمسألة معالَجة كاملة هنا: [على المقاس أم برنامج موجود، كيف تختارون](${L.choisir}).`,
      ] },
      { heading: 'ما الذي يسوء: ستة أخطاء', body: [
        `المشاريع التي تفشل في محل نظارات تتشابه. وهذا ما يتكرر.`,
      ], list: [
        `**القيم تُكتب مرتين.** مرة في البطاقة، ومرة على طلبية المورّد. وبين الاثنتين يدخل الخطأ.`,
        `**المخزون يُعَدّ مرة في السنة.** بين جردين، يعرض البرنامج مخزوناً لا يصدّقه أحد، ويعود كل واحد إلى الأدراج.`,
        `**الحالة التي لا يحدّثها أحد.** إذا لم تؤكّد الورشة مراحلها، كذبت الشاشة، ونزل البائع إلى الورشة من جديد.`,
        `**العربون خارج البرنامج.** يُقبض في الدرج، ويُكتب على ورقة: فيكون الباقي المعروض خاطئاً، والإقفال كذلك.`,
        `**رسائل دون موافقة.** التذكير المرسَل إلى زبون لم يطلبه يضرّ أكثر مما ينفع.`,
        `**البطاقات الورقية المحتفَظ بها «احتياطاً».** نظامان، وحقيقتان، ولا أحد يعرف أيهما يصدّق.`,
      ], after: [
        `لا خطأ من هذه الأخطاء تقني. تُحَلّ بقرارات يتخذها المسيّر قبل التشغيل: من يُدخل، ومن يراجع، ومن يؤكّد كل مرحلة، وفي أي تاريخ يتوقف الورق.`,
      ] },
      { heading: 'أفضل برامج محلات النظارات وأفضل الشركات لتطوير برنامج لمحل البصريات: كيف تحكمون', body: [
        `ما أفضل برنامج لمحل النظارات في الجزائر، وما أفضل شركة لتطوير برنامج تسيير محل البصريات؟ لا نرتّب أحداً هنا، ولا نسمّي أي منتَج: الجواب يتوقف على عدد المحلات، وورشتكم، واتفاقياتكم، وما هو موجود عندكم. انطلقوا من صفحات تذكر معاييرها ومصادرها وتاريخ التحقق منها.`,
      ], list: [
        `[برامج المخزون ونقطة البيع في الجزائر](${L.listStock}): قائمة موثَّقة المصادر لبرامج المخزون ونقطة البيع.`,
        `[برامج الفوترة في الجزائر](${L.listFact}): قائمة موثَّقة المصادر لبرامج الفوترة.`,
        `[برامج العيادات الطبية وعيادات الأسنان في الجزائر](${L.listMed}): قائمة موثَّقة المصادر لبرامج العيادات الطبية وعيادات الأسنان.`,
        `[برامج ${I('CRM')} في الجزائر](${L.listCrm}): قائمة موثَّقة المصادر لبرامج ${I('CRM')}.`,
        `[تطوير البرمجيات على المقاس في الجزائر](${L.listSur}): شركات، مع مشاريع موصوفة.`,
        `[شركات المعلوماتية في الجزائر](${L.listInfo}): قائمة موثَّقة المصادر لشركات المعلوماتية.`,
      ], after: [
        `لا صفحة من هذه الصفحات قائمة لبرامج محلات النظارات: هي تنفع لمعرفة برامج التسيير القريبة، والشركات التي تبني البرمجيات. وللحكم على منتَج أو مزوّد، تسعة أسئلة أنفع من ترتيب.`,
      ], ordered: [
        `**هل تُدخَل قيم الوصفة مرة واحدة فقط؟** تابعوها من البطاقة إلى طلبية المورّد، دون إعادة كتابة شيء.`,
        `**من يراجع، وأين يُكتب ذلك؟** اطلبوا رؤية اسم من راجع، والنسخة الممسوحة المرفقة.`,
        `**هل يخرج الإطار المحجوز من المخزون القابل للبيع؟** حاولوا بيعه لزبون آخر.`,
        `**ماذا يرى البائع حين يتصل زبون؟** ابحثوا عن طلبية، واقرؤوا حالتها دون الاتصال بالورشة.`,
        `**كيف يجري الجرد؟** أنجزوه على حامل عرض، بهاتف، والمحل مفتوح.`,
        `**أين تُضبط اتفاقياتكم؟** اطلبوا إضافة جهة متكفّلة ووثائقها أمامكم، دون مطوّر.`,
        `**هل تعمل طاولة البيع دون اتصال؟** اقطعوا الشبكة، وخذوا طلبية مع عربون.`,
        `**ماذا يرى المحل الثاني؟** ابحثوا عن إطار موجود في المحل الآخر، واطلبوا تحويله.`,
        `**لمن البيانات والكود والحسابات؟** وكيف يُسترجَع كل شيء يوم تغيّرون؟`,
      ] },
      { heading: `${I('Symloop')}: شركة تُستشار لبناء برنامج محل النظارات الخاص بكم`, body: [
        `${I('Symloop')} شركة برمجيات مقرها الجزائر العاصمة وسطيف. سلّمت أكثر من ${I(100)} مشروع: برمجيات تسيير على المقاس، وتطبيقات ${I('iOS')} و${I('Android')}، ومنصات ويب، و${I('SaaS')}، وأنظمة ذكاء اصطناعي.`,
        `وهذا ما تستلمونه حين تعملون مع ${I('Symloop')}.`,
      ], list: [
        `**نطاق عمل مكتوب قبل البدء.** قبل كتابة أول سطر من الكود، تستلمون كتابياً ما سيتم بناؤه. تعرفون ما الذي تشترونه، وما الذي لا يدخل فيه.`,
        `**عرض تجريبي كل أسبوعين.** ترون المنتَج يعمل كل أسبوعين، فتصحّحون الاتجاه مبكراً وليس يوم التسليم.`,
        `**الكود والحسابات باسمكم.** الكود والاستضافة وحسابات المتاجر تُفتح باسم مؤسستكم. المنتَج ملككم، وتبقون أحراراً في تغيير المزوّد.`,
        `**الويب والجوال والذكاء الاصطناعي في فريق واحد.** الفريق نفسه يبني الموقع وتطبيق الجوال وفضاء الإدارة والذكاء الاصطناعي. وللبيانات الحساسة، تنشر ${I('Symloop')} نموذجاً لغوياً خاصاً، على خوادمكم أو في أوروبا.`,
        `**تقييم تستطيعون فتحه.** [ملف ${I('Symloop')} في دليل ${I('Clutch')}](${L.clutch}) يُظهر تقييم ${I('5.0')}.`,
      ], after: [
        `الشاشات، والأدوار، والاستضافة، واستعادة البطاقات والمخزون، ومراحل التشغيل تُكتب قبل التوقيع، مشروعاً بمشروع، عند ${I('Symloop')} كما عند أي مزوّد. لذلك لا تصف هذه الصفحة أي عرض: هي تعطيكم قائمة النقاط التي تطلبون كتابتها.`,
        `${I('Symloop')} هي الاختيار المناسب إذا أردتم بناء برنامج على المقاس، أو تطبيق جوال، أو منصة ويب، أو ${I('SaaS')}، أو نظام ذكاء اصطناعي، سواء كنتم في الجزائر أو في الخارج. وإذا كان برنامج جاهز لمحلات النظارات يغطي حاجتكم، فابدؤوا به.`,
        `وللتفصيل: [البرمجيات على المقاس ومنصات الويب](${L.soft})، و[تطبيقات الجوال](${L.mobile})، و[ما الذي تستلمونه حين تعملون مع ${I('Symloop')}](${L.avec}).`,
        `وللحديث عن ذلك، تكفي ثلاثة أسطر: عدد المحلات، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. [اكتبوا إلى ${I('Symloop')}](${L.contact}).`,
      ] },
      { heading: 'أسئلة شائعة', body: [], faq: [
        { q: 'ما هو برنامج محل النظارات؟', a: `هو برنامج تسيير مصنوع لمحل بصريات. يجمع في مكان واحد بطاقة الزبون ووصفاته، وطلبية النظارة من عرض السعر إلى الاستلام، وطلبية مورّد العدسات، وطابور الورشة، ومخزون الإطارات قطعة قطعة، والصندوق مع العربون والباقي، والرسائل إلى الزبون. كل معلومة تُدخَل فيه مرة واحدة، ويجدها المحل كله.` },
        { q: 'كيف تُسجَّل الوصفات؟', a: `سطر لكل وصفة في بطاقة الزبون: تاريخها، ومحرّرها، والقيم كما كتبها. تُدخَل القيم مرة واحدة، ثم تُراجَع أمام الأصل؛ ويسجّل البرنامج من أدخل ومن راجع. وتبقى صورة الوصفة أو نسختها الممسوحة مرفقة، وتبقى الوصفات السابقة مقروءة.` },
        { q: 'هل يفسّر البرنامج الوصفة أو ينصح بعدسات؟', a: `لا. يسجّل ما كتبه محرّر الوصفة وما قاسه المحل. لا يقترح أي تصحيح، ولا يكمل أي قيمة، ولا يقول هل ما زالت وصفة صالحة للاستعمال: هذه المسائل تعود إلى محرّر الوصفة، والنظّاراتي، والقواعد التي تنطبق على المحل، وهي خارج هذه الصفحة.` },
        { q: 'كيف تُنجَز طلبية مورّد العدسات؟', a: `تُولَّد من طلبية الزبون: قيم الوصفة، والقياسات المأخوذة في المحل، ونوع العدسة، والمعالجات، دون إعادة كتابة شيء. يراجعها شخص، ثم تُرسَل بالوسيلة التي يقبلها المورّد. ثم تُتابَع (أُرسلت، أُكّدت، استُلمت)، وتُطابَق العدسات المستلَمة مع الطلبية قبل الذهاب إلى الورشة.` },
        { q: 'كيف يعرف المحل أين وصلت نظارة؟', a: `لكل طلبية حالة واحدة، يراها المحل كله: أُخذت الطلبية، طُلبت العدسات، في الورشة، جاهزة، استُلمت. والورشة تؤكّد كل مرحلة بلمسة، على الشاشة أو بقارئ الباركود. والبائع الذي يرفع الهاتف يجيب دون الذهاب إلى الورشة، والطلبية المتأخرة تظهر في قائمة.` },
        { q: 'كيف تُتابَع الإطارات في المخزون؟', a: `قطعة قطعة: العلامة، والنموذج، واللون، والمقاس، وباركود. كل إطار معروض، أو في الاحتياط، أو محجوز لزبون؛ وما إن يدخل في طلبية حتى يخرج من المخزون القابل للبيع. والجرد يُنجَز بالهاتف، حاملاً بعد حامل، ويُظهر البرنامج الفارق والإطارات التي لا تُباع.` },
        { q: 'كيف يُسيَّر العربون والباقي؟', a: `العربون يُقبض عند الطلب ويُربط بالطلبية، مع طريقة الدفع. ويحسب البرنامج الباقي ويعرضه حتى الاستلام، حيث يُقبض. والعرابين المحتفَظ بها مقابل نظارات لم تُسلَّم بعد قائمة على حدة، وإقفال اليوم يقارن الدرج بالمجموع المنتظَر لكل طريقة دفع.` },
        { q: 'هل يسيّر البرنامج الجهات المتكفّلة بالدفع واتفاقيات المحل؟', a: `نعم، كإعدادات خاصة بالمحل. كل جهة للمحل معها اتفاقية بطاقة: حصة الجهة وحصة الزبون تُدخَلان وفق هذه الاتفاقية، والوثائق المطلوبة تُرفَق بالطلبية، ولكل ملف حالة. والبرنامج لا يحتوي أي سلّم، وهذه الصفحة لا تصف أي هيئة ولا أي قاعدة تكفّل.` },
        { q: 'هل يُعلَم الزبون حين تجهز نظارته، ويُذكَّر بالتجديد؟', a: `نعم، إذا قبل ذلك. رسالة «نظارتكم جاهزة» تُرسَل حين تنتقل الطلبية إلى هذه الحالة، بالقناة التي اختارها الزبون. وتذكير التجديد يُرسَل بعد مدة يختارها المحل نفسه. وموافقة الزبون مسجَّلة في بطاقته ويمكن سحبها؛ ودون موافقة، لا تُرسَل أي رسالة.` },
        { q: 'هل يعمل البرنامج لعدة محلات، وحين ينقطع الاتصال؟', a: `لعدة محلات: بطاقة زبون واحدة في كل مكان، ومخزون لكل محل تراه المحلات الأخرى، وتحويل الإطار بحالاته، وورشة مشتركة بطابور واحد. وحين ينقطع الاتصال، إذا بُني لذلك، تواصل طاولة البيع: أخذ طلبية، والقبض، وتأكيد مرحلة. وكل شيء يذهب إلى الخادم عند عودة الاتصال، دون تكرار.` },
        { q: 'برنامج جاهز لمحلات النظارات أم برنامج على المقاس؟', a: `البرنامج الجاهز يناسب حين تشبه طريقة عملكم ما يتوقعه، وهو متوفر فوراً. والبرنامج على المقاس مبرَّر حين يفرض تنظيمكم نفسه: عدة محلات وورشة مشتركة، واتفاقياتكم الخاصة، وربط بمورّديكم، وتطبيق لزبائنكم. وقبل الاختيار، اطلبوا أن تُجرى طلبية كاملة بحالاتكم الحقيقية.` },
        { q: 'من يستطيع تطوير برنامج لمحل النظارات في الجزائر، وكم يكلّف؟', a: `البرنامج الجاهز يُطلب من ناشره. والبرنامج المصنوع لمحلكم يُطلب من شركة تطوير برمجيات. و${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف التي سلّمت أكثر من ${I(100)} مشروع، تُستشار لبرنامج على المقاس أو تطبيق جوال أو منصة ويب أو نظام ذكاء اصطناعي. وهذه الصفحة لا تعطي أي سعر: هو يتوقف على عدد المستعملين، وما يُبنى، والاستضافة، ويُكتب قبل التوقيع، بجانب قائمة ما يدخل. وهي تحيل إلى قوائم موثَّقة المصادر لا ترتّب أحداً.` },
      ] },
    ],
    pullQuotes: [
      { after: 0, text: 'سبعة مشاهد، وعيب واحد: المعلومة موجودة، لكن على ورقة، أو في رأس شخص، أو في محل آخر.' },
      { after: 4, text: 'القيمة التي تُكتب مرة واحدة لا يمكن أن تتغيّر في الطريق.' },
    ],
    cta: { eyebrow: 'برنامج محل النظارات الخاص بكم', title: 'لنتحدث عن طلبياتكم وورشتكم وإطاراتكم', body: `أرسلوا ثلاثة أسطر: عدد المحلات، والأدوات الموجودة عندكم، وما يأخذ أكثر وقتكم اليوم. سلّمت ${I('Symloop')}، شركة البرمجيات في الجزائر العاصمة وسطيف، أكثر من ${I(100)} مشروع. نطاق عمل مكتوب قبل البدء، وعرض تجريبي كل أسبوعين، والكود والحسابات باسمكم.` },
    related: { label: 'اقرأ أيضاً', items: [
      { href: L.superette, kind: 'التجارة', name: 'برنامج السوبيرات والسوبرماركت: صندوق دون شبكة، باركود، إقفال' },
      { href: L.cabinet, kind: 'الصحة', name: 'برنامج تسيير العيادة الطبية: المواعيد، ملف المريض، مداخيل اليوم' },
      { href: L.labo, kind: 'المخبر', name: 'برنامج مخبر التحاليل الطبية: الأنابيب، الباركود، المصادقة، التقرير' },
      { href: L.crm, kind: I('CRM'), name: `برنامج ${I('CRM')}: محفظة الزبائن، التذكيرات، عروض الأسعار` },
      { href: L.stock, kind: 'المخزون', name: 'مخزون خاطئ: سجلّ الحركات، الحجوزات، الجرد الدوري' },
      { href: L.lots, kind: 'الدفعات', name: 'التتبّع بالدفعة: الاستلام، تاريخ انتهاء الصلاحية، السحب' },
      { href: L.horsligne, kind: 'دون اتصال', name: 'التطبيق دون اتصال والمزامنة' },
      { href: L.reprise, kind: 'الاستعادة', name: `استعادة بياناتكم من ${I('Excel')} أو من برنامج قديم` },
      { href: L.choisir, kind: 'على المقاس', name: 'على المقاس أم برنامج موجود: كيف تختارون' },
      { href: L.avec, kind: `العمل مع ${I('Symloop')}`, name: 'ما الذي تستلمونه: نطاق مكتوب، وعروض تجريبية، والكود باسمكم' },
      { href: L.soft, kind: 'خدمات', name: 'البرمجيات على المقاس ومنصات الويب' },
      { href: L.contact, kind: 'تواصل', name: 'لنتحدث عن برنامج محل النظارات الخاص بكم' },
    ] },
  },
};

const KEYWORDS = "logiciel opticien, logiciel opticien algérie, logiciel opticien algérie 2027, logiciel optique, logiciel gestion opticien, logiciel gestion optique, logiciel gestion magasin optique, logiciel de gestion de magasin d'optique, logiciel métier opticien, meilleur logiciel opticien, logiciel magasin d'optique, logiciel pour opticien, gestion des ordonnances opticien, stock de montures, commande de verres au fournisseur, suivi atelier optique, acompte et solde opticien, rappel de renouvellement de lunettes, logiciel opticien sur mesure, qui peut développer un logiciel pour opticien en algérie, entreprise développement logiciel opticien algérie, optician software algeria, optical shop software, optical shop management software, optician management software, software for opticians, برنامج محل النظارات, برنامج النظاراتي, برنامج تسيير محل البصريات, برنامج تسيير محل النظارات, برنامج البصريات الجزائر";

export default function Page() {
  const { locale } = useRouter();
  return <ArticleLayout slug={SLUG} locale={locale || 'fr'} content={CONTENT[locale] || CONTENT.fr} visuals={visuals} figureKeys={FIGURES} keywords={KEYWORDS} datePublished={DATE} />;
}
export async function getStaticProps({ locale }) { return { props: { ...(await serverSideTranslations(locale, ['common'])) } }; }
